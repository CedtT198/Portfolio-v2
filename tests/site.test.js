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

