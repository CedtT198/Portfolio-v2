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