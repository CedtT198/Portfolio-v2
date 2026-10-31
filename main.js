/* ============================================================
   Cedric — portfolio scripts · v2
   plain ES2018, no dependencies:
   1. footer year + status bar clock
   2. hero typing effect
   3. reveal-on-scroll (+ count-up numbers)
   4. active-section tracking (nav + status bar) + scroll progress
   5. pointer effects: cursor glow, spotlight, tilt, magnetic buttons
   6. tech marquee (duplicated for a seamless loop)
   ============================================================ */

(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------------------------------------------- footer year + clock */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var clockEl = $('#sb-clock');
  if (clockEl) {
    var tick = function () {
      var d = new Date();
      clockEl.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
        .map(function (n) { return String(n).padStart(2, '0'); })
        .join(':');
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------------------------------------------- hero typing */
  var hero = $('.hero');
  var typeEl = $('.js-type');
  if (hero && typeEl) {
    var cmd = typeEl.getAttribute('data-text');
    if (reduced) {
      typeEl.textContent = cmd;
      hero.classList.add('done');
    } else {
      var i = 0;
      var step = function () {
        typeEl.textContent = cmd.slice(0, ++i);
        if (i < cmd.length) setTimeout(step, 65 + Math.random() * 90);
        else hero.classList.add('done');
      };
      setTimeout(step, 500);
    }
  }

  /* ---------------------------------------------------- count-up numbers */
  var countUp = function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduced) { el.textContent = target; return; }
    var dur = 1400, start = null;
    var frame = function (t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  /* ---------------------------------------------------- reveal on scroll */
  var revealables = $$('.reveal');
  var onShow = function (el) {
    el.classList.add('visible');
    $$('[data-count]', el).forEach(countUp);
    if (el.hasAttribute('data-count')) countUp(el);
  };
  if (reduced || !('IntersectionObserver' in window)) {
    revealables.forEach(onShow);
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { onShow(e.target); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------------------------------------------------- active section tracking */
  var SECTION_LABELS = { top: '~', about: 'about', skills: 'skills', projects: 'projects', contact: 'contact' };
  var navLinks = $$('.nav a');
  var sbSection = $('#sb-section');

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        if (sbSection) sbSection.textContent = SECTION_LABELS[id] || id;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    $$('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* ---------------------------------------------------- scroll progress bar */
  var bar = $('#progress');
  if (bar) {
    var ticking = false;
    var update = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ')';
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------------------------------------------------- tech marquee */
  var track = $('#marquee-track');
  if (track) {
    Array.prototype.slice.call(track.children).forEach(function (n) {
      track.appendChild(n.cloneNode(true));
    });
  }

  /* ---------------------------------------------------- pointer effects */
  if (reduced || !canHover) return;

  // soft glow that follows the cursor
  var glow = $('#cursor-glow');
  if (glow) {
    var gx = 0, gy = 0, raf = false;
    window.addEventListener('pointermove', function (e) {
      gx = e.clientX; gy = e.clientY;
      glow.classList.add('on');
      if (!raf) {
        raf = true;
        requestAnimationFrame(function () {
          glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
          raf = false;
        });
      }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { glow.classList.remove('on'); });
  }

  // spotlight: expose pointer position to each card (delegated, one listener)
  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.spot');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  // 3D tilt on project cards
  $$('.tilt').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      if (!card.classList.contains('visible')) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(900px) rotateX(' + (-py * 6).toFixed(2) + 'deg) rotateY(' + (px * 8).toFixed(2) + 'deg) translateY(-4px)';
    });
    card.addEventListener('pointerleave', function () { card.style.transform = ''; });
  });

  // magnetic buttons
  $$('.magnetic').forEach(function (btn) {
    btn.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
      var dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
      btn.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
    });
    btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
  });
})();