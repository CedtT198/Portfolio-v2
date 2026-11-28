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
  
  /* ---------- galleries + shared full screen viewer ---------- */
  var viewer = $('#viewer');
  var active = null; // gallery shown in the viewer

  var galleries = $$('[data-gallery]').map(function (root) {
    var thumbs = $$('.pg-thumb', root);
    var main = $('.pg-main', root);
    var g = { index: 0 };
    g.show = function (n) {
      g.index = (n + thumbs.length) % thumbs.length;
      var t = thumbs[g.index];
      g.src = t.dataset.src;
      g.alt = root.dataset.name + ' — ' + t.dataset.label;
      g.text = t.dataset.label + ' · ' + (g.index + 1) + ' / ' + thumbs.length;
      main.src = g.src;
      main.alt = g.alt;
      $('.pg-caption', root).textContent = t.dataset.label;
      $('.pg-count', root).textContent = (g.index + 1) + ' / ' + thumbs.length;
      thumbs.forEach(function (b, i) {
        b.classList.toggle('active', i === g.index);
        b.setAttribute('aria-pressed', String(i === g.index));
      });
      var strip = t.parentNode;
      strip.scrollLeft = t.offsetLeft - (strip.clientWidth - t.clientWidth) / 2;
      if (active === g) paint();
    };
    $('.pg-prev', root).addEventListener('click', function () { g.show(g.index - 1); });
    $('.pg-next', root).addEventListener('click', function () { g.show(g.index + 1); });
    thumbs.forEach(function (b, i) { b.addEventListener('click', function () { g.show(i); }); });
    var open = function () { active = g; g.show(g.index); viewer.showModal(); };
    $('.pg-expand', root).addEventListener('click', open);
    main.addEventListener('click', open);
    return g;
  });
  
  function paint() {
    $('img', viewer).src = active.src;
    $('img', viewer).alt = active.alt;
    $('figcaption', viewer).textContent = active.text;
  }
  $('.pg-prev', viewer).addEventListener('click', function () { active.show(active.index - 1); });
  $('.pg-next', viewer).addEventListener('click', function () { active.show(active.index + 1); });
  $('.close', viewer).addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') active.show(active.index + 1);
    if (e.key === 'ArrowLeft') active.show(active.index - 1);
  });
  viewer.addEventListener('close', function () { active = null; });
  
  /* ---------- starry sky ---------- */
  var canvas = $('#stars');
  var ctx = canvas.getContext('2d');
  var stars = [], frame = 0;
  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    var w = window.innerWidth, h = window.innerHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = [];
    for (var i = 0; i < Math.min(320, w * h / 3800); i++) {
      stars.push({ x: Math.random() * w, y: Math.random() * h, r: Math.pow(Math.random(), 3) * 1.6 + 0.35, p: Math.random() * 6.3 });
    }
  }
  function draw(time) {
    cancelAnimationFrame(frame);
    var h = window.innerHeight;
    ctx.clearRect(0, 0, window.innerWidth, h);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--star').trim();
    stars.forEach(function (s) {
      var y = reduced.matches ? s.y : (s.y + h - (time * 0.004 * s.r) % h) % h; // slow drift
      ctx.globalAlpha = reduced.matches ? 0.7 : 0.55 + 0.4 * Math.sin(time / 900 + s.p); // twinkle
      ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.3); ctx.fill();
    });
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  }
  window.addEventListener('resize', function () { resize(); draw(performance.now()); });
  new MutationObserver(function () { draw(performance.now()); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  reduced.addEventListener('change', function () { draw(performance.now()); });
  resize(); draw(0);
})();
