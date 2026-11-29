// Lancer depuis la racine du portfolio :  node --test tests/site.test.js
// SITE_DIR permet d'indiquer un autre dossier.
const { test, before, after, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const DIR = path.resolve(process.env.SITE_DIR || '.');
const BASE = 'http://portfolio.test/';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml' };
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser.close(); });

// ouvre la page, exécute fn, puis vérifie qu'aucune erreur JS n'est survenue
async function withPage(fn, opts = {}) {
  const ctx = await browser.newContext({ colorScheme: 'dark', reducedMotion: 'reduce', ...opts });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.host !== 'portfolio.test') return route.abort();
    const file = path.join(DIR, url.pathname === '/' ? 'index.html' : url.pathname);
    if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
    route.fulfill({ body: fs.readFileSync(file), contentType: TYPES[path.extname(file)] });
  });
  try {
    await page.goto(BASE);
    await fn(page);
    assert.deepEqual(errors, []);
  } finally { await ctx.close(); }
}
const attr = (p, s, a) => p.getAttribute(s, a);
const text = (p, s) => p.textContent(s);

describe('theme.js', () => {
  test('suit le thème système (sombre)', () => withPage(async (p) => {
    assert.equal(await attr(p, 'html', 'data-theme'), 'dark');
  }));
  test('suit le thème système (clair)', () => withPage(async (p) => {
    assert.equal(await attr(p, 'html', 'data-theme'), 'light');
  }, { colorScheme: 'light' }));
  test('le bouton bascule et le choix persiste', () => withPage(async (p) => {
    await p.click('#theme-toggle');
    assert.equal(await attr(p, 'html', 'data-theme'), 'light');
    await p.reload();
    assert.equal(await attr(p, 'html', 'data-theme'), 'light');
  }));
  test('suit un changement système sans choix manuel', () => withPage(async (p) => {
    await p.emulateMedia({ colorScheme: 'light' });
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'light', null, { timeout: 3000 });
  }));
});

describe('liste des projets', () => {
  test('les 5 projets sont visibles, sans tuiles de sélection', () => withPage(async (p) => {
    assert.equal(await p.locator('.game:visible').count(), 5);
    assert.equal(await p.locator('.tile').count(), 0);
  }));
  test('les filtres masquent les projets de l’autre catégorie', () => withPage(async (p) => {
    for (const [filter, n] of [['company', 2], ['personal', 3], ['all', 5]]) {
      await p.click(`[data-filter="${filter}"]`);
      assert.equal(await p.locator('.game:visible').count(), n, filter);
    }
  }));
});

describe('bandeau technologies', () => {
  test('placé avant la bibliothèque, dupliqué, logos présents, défile vers la gauche', () => withPage(async (p) => {
    assert.equal(await p.evaluate(() => document.querySelector('.marquee').nextElementSibling.id), 'projects');
    assert.equal(await p.locator('.marquee-item').count(), 30);
    assert.equal(await p.locator('.marquee-item .mi-logo').count(), 30);
    const x = () => p.$eval('#marquee-track', (e) => e.getBoundingClientRect().x);
    const start = await x();
    await p.waitForTimeout(500);
    assert.ok((await x()) < start);
  }, { reducedMotion: 'no-preference' }));
});

describe('bandeau : tout afficher', () => {
  for (const width of [1280, 360]) {
    test(`un clic montre les 15 technologies, un second relance (${width} px)`, () => withPage(async (p) => {
      await p.click('.marquee-toggle');
      const inside = await p.$$eval('.marquee-item:not(.clone)', (all) => all.filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.left >= 0 && r.right <= innerWidth;
      }).length);
      assert.equal(inside, 15);
      assert.equal(await p.locator('.marquee-item:visible').count(), 15);
      assert.equal(await p.getAttribute('.marquee-toggle', 'aria-expanded'), 'true');
      await p.click('.marquee-view');
      assert.equal(await p.getAttribute('.marquee-toggle', 'aria-expanded'), 'false');
    }, { reducedMotion: 'no-preference', viewport: { width, height: 800 } }));
  }
});

describe('galeries', () => {
  test('suivant, précédent, boucle', () => withPage(async (p) => {
    const g = p.locator('#game-banou');
    await g.locator('.pg-stage .pg-prev').click();
    assert.equal(await g.locator('.pg-count').textContent(), '9 / 9');
    await g.locator('.pg-stage .pg-next').click();
    assert.equal(await g.locator('.pg-count').textContent(), '1 / 9');
  }));
  test('compteur, légende et texte alternatif corrects dans chaque galerie', () => withPage(async (p) => {
    const bad = await p.$$eval('[data-gallery]', (all) => all.filter((g) => {
      const t = g.querySelectorAll('.pg-thumb');
      return g.querySelector('.pg-count').textContent !== '1 / ' + t.length
        || g.querySelector('.pg-caption').textContent !== t[0].dataset.label
        || !g.querySelector('.pg-main').alt.startsWith(g.dataset.name);
    }).map((g) => g.dataset.name));
    assert.deepEqual(bad, []);
  }));
  test('plein écran : flèche et Échap', () => withPage(async (p) => {
    await p.locator('#game-banou .pg-expand').click();
    await p.keyboard.press('ArrowRight');
    assert.match(await p.textContent('#viewer figcaption'), /2 \/ 9$/);
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('#viewer').evaluate((d) => d.open), false);
  }));
});

describe('avatar-lightbox.js', () => {
  test('ouvre, ferme et rend le focus', () => withPage(async (p) => {
    await p.click('#avatar-btn');
    assert.equal(await p.locator('#photo-modal').evaluate((d) => d.open), true);
    assert.match(await attr(p, '#photo-big', 'src'), /assets\/photo\.png$/);
    await p.click('#photo-close');
    assert.equal(await p.locator('#photo-modal').evaluate((d) => d.open), false);
    await p.waitForFunction(() => document.activeElement.id === 'avatar-btn', null, { timeout: 3000 });
  }));
});

describe('contenu', () => {
  test('ancres valides et aucun lien vide', () => withPage(async (p) => {
    const bad = await p.$$eval('a[href^="#"]', (a) => a.map((x) => x.getAttribute('href')).filter((h) => h === '#' || !document.querySelector(h)));
    assert.deepEqual(bad, []);
  }));
  test('pas de débordement horizontal sur mobile', () => withPage(async (p) => {
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 360);
  }, { viewport: { width: 360, height: 740 } }));
  test('tous les fichiers locaux référencés existent', () => {
    const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const refs = [...html.matchAll(/(?:src|href|data-src)="(?!https?:|mailto:|#)([^"]+)"/g)].map((m) => m[1]);
    const missing = [...new Set(refs)].filter((r) => !fs.existsSync(path.join(DIR, r)));
    assert.deepEqual(missing, []);
  });
});

describe('cv-menu.js', () => {
  test('le menu s’ouvre et se ferme (Échap, clic extérieur)', () => withPage(async (p) => {
    assert.equal(await p.isHidden('#cv-list'), true);
    await p.click('#cv-toggle');
    assert.equal(await p.isVisible('#cv-list'), true);
    await p.keyboard.press('Escape');
    assert.equal(await p.isHidden('#cv-list'), true);
    await p.click('#cv-toggle');
    await p.click('h1');
    assert.equal(await p.isHidden('#cv-list'), true);
  }));
  test('propose un CV français et un CV anglais', () => withPage(async (p) => {
    const links = await p.$$eval('#cv-list a', (a) => a.map((x) => [x.getAttribute('href'), x.getAttribute('download')]));
    assert.deepEqual(links, [
      ['assets/cv-fr.pdf', 'Cedric-Tiavina-CV-FR.pdf'],
      ['assets/cv-eng.pdf', 'Cedric-Tiavina-CV-EN.pdf'],
    ]);
  }));
});