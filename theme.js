/* ============================================================
   Cedric — portfolio · light / dark theme
   - respects the saved choice, else the system preference
   - injects its own toggle button in the top bar
   - load it in <head> (no defer) so the theme applies before first paint
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'theme';
  var root = document.documentElement;

  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}

  var systemLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  var current = (stored === 'light' || stored === 'dark') ? stored : (systemLight ? 'light' : 'dark');

  function apply(theme) {
    current = theme;
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f9fd' : '#02040a');
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      var toLight = theme === 'dark';
      btn.setAttribute('aria-label', toLight ? 'Passer en mode clair' : 'Passer en mode sombre');
      btn.setAttribute('title', toLight ? 'Mode clair' : 'Mode sombre');
      btn.querySelector('.tt-icon').textContent = toLight ? '☀' : '☾';
      btn.querySelector('.tt-label').textContent = toLight ? 'light' : 'dark';
    }
  }

  apply(current); // before first paint

  document.addEventListener('DOMContentLoaded', function () {
    var inner = document.querySelector('.topbar-inner');
    if (!inner) return;

    var btn = document.createElement('button');
    btn.id = 'theme-toggle';
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.innerHTML = '<span class="tt-icon" aria-hidden="true"></span><span class="tt-label hide-sm"></span>';

    // sits right after the nav, before the contact button
    var nav = inner.querySelector('.nav');
    if (nav && nav.nextSibling) inner.insertBefore(btn, nav.nextSibling);
    else inner.appendChild(btn);

    btn.addEventListener('click', function () {
      var next = current === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });

    apply(current); // sync label/icon now that the button exists
  });

  // follow the system if the visitor never chose manually
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)');
    var onChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem(KEY); } catch (err) {}
      if (!saved) apply(e.matches ? 'light' : 'dark');
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
  }
})();