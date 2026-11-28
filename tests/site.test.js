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

describe('main.js', () => {
  test('année, horloge et texte tapé', () => withPage(async (p) => {
    assert.equal(await text(p, '#year'), String(new Date().getFullYear()));
    assert.match(await text(p, '#sb-clock'), /^\d\d:\d\d:\d\d$/);
    assert.equal(await text(p, '.js-type'), 'whoami');
  }));
  test('compteurs à leur valeur finale', () => withPage(async (p) => {
    assert.deepEqual(await p.$$eval('[data-count]', (e) => e.map((x) => x.textContent)), ['4', '9']);
  }));
  test('le bandeau techno est dupliqué', () => withPage(async (p) => {
    const items = await p.$$eval('#marquee-track > *', (e) => e.map((x) => x.textContent));
    assert.deepEqual(items.slice(0, items.length / 2), items.slice(items.length / 2));
  }));
});

describe('projects-tabs.js', () => {
  test('clic sur "personal"', () => withPage(async (p) => {
    await p.click('#tab-perso');
    assert.equal(await p.isHidden('#panel-pro'), true);
    assert.equal(await p.isHidden('#panel-perso'), false);
    assert.equal(await attr(p, '#tab-perso', 'aria-selected'), 'true');
  }));
  test('navigation clavier entre onglets', () => withPage(async (p) => {
    await p.focus('#tab-pro');
    for (const [key, id] of [['ArrowRight', 'tab-perso'], ['ArrowRight', 'tab-pro'], ['End', 'tab-perso'], ['Home', 'tab-pro']]) {
      await p.keyboard.press(key);
      assert.equal(await p.evaluate(() => document.activeElement.id), id, key);
    }
  }));
  test('galerie : suivant, précédent, boucle', () => withPage(async (p) => {
    const g = p.locator('#panel-pro [data-gallery]').first();
    const count = g.locator('.pg-count');
    await g.locator('.pg-next').click();
    assert.equal(await count.textContent(), '2 / 9');
    await g.locator('.pg-prev').click();
    await g.locator('.pg-prev').click();
    assert.equal(await count.textContent(), '9 / 9');
  }));
  test('plein écran : ouverture, flèche, Échap', () => withPage(async (p) => {
    await p.locator('#panel-pro .pg-expand').first().click();
    await p.keyboard.press('ArrowRight');
    assert.match(await text(p, '.pg-lb-cap'), /2 \/ 9$/);
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('.pg-lightbox').evaluate((d) => d.open), false);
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

describe('contenu (à corriger avant déploiement)', () => {
  test('chaque ancre interne a une cible', () => withPage(async (p) => {
    const broken = await p.$$eval('a[href^="#"]', (a) => a.map((x) => x.getAttribute('href'))
      .filter((h) => h.length > 1 && !document.querySelector(h)));
    assert.deepEqual(broken, []);
  }));
  test('aucun lien vide href="#"', () => withPage(async (p) => {
    assert.equal(await p.locator('a[href="#"]').count(), 0);
  }));
  test('un dépôt source distinct par projet', () => withPage(async (p) => {
    const urls = await p.$$eval('a.src-link:not(.live-link)', (a) => a.map((x) => x.href));
    assert.equal(new Set(urls).size, urls.length, urls.join('\n'));
  }));
  test('légende initiale = libellé de la première miniature', () => withPage(async (p) => {
    const bad = await p.$$eval('[data-gallery]', (g) => g.map((x) => [x.querySelector('.pg-caption').textContent, x.querySelector('.pg-thumb').dataset.label])
      .filter(([a, b]) => a !== b));
    assert.deepEqual(bad, []);
  }));
  test('le alt de l’image nomme le bon projet', () => withPage(async (p) => {
    const g = p.locator('#panel-pro [data-gallery]').nth(1);
    await g.locator('.pg-next').click();
    await p.waitForTimeout(300);
    assert.doesNotMatch(await g.locator('.pg-main').getAttribute('alt'), /Banou/);
  }));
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
    await p.click('#about');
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