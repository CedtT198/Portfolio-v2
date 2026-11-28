/* Starfield, project library and galleries. No dependencies. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  $('#year').textContent = new Date().getFullYear();

  /* ---------- hide images that fail to load (the tile keeps its gradient) ---------- */
  $$('.tile img').forEach(function (img) {
    var hide = function () { img.hidden = true; };
    if (img.complete && !img.naturalWidth && img.loading !== 'lazy') hide();
    img.addEventListener('error', hide);
  });
  
  /* ---------- library: select a project, filter by kind ---------- */
  var tiles = $$('.tile');
  function select(tile) {
    tiles.forEach(function (t) { t.setAttribute('aria-pressed', String(t === tile)); });
    $$('.game').forEach(function (g) { g.classList.toggle('selected', g.id === tile.dataset.target); });
  }
  tiles.forEach(function (t) { t.addEventListener('click', function () { select(t); }); });
  $$('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.dataset.filter;
      $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      tiles.forEach(function (t) { t.hidden = kind !== 'all' && t.dataset.kind !== kind; });
      var current = tiles.filter(function (t) { return !t.hidden && t.getAttribute('aria-pressed') === 'true'; })[0];
      select(current || tiles.filter(function (t) { return !t.hidden; })[0]);
    });
  });