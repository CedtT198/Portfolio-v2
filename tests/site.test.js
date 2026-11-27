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

