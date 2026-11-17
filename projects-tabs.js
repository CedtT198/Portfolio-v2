/* ============================================================
   Projects tabs — click + keyboard (arrows / Home / End)
   standalone, no dependencies
   ============================================================ */
(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.ptab'));
  if (!tabs.length) return;

  function activate(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;

      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      panel.hidden = !on;

      // make sure the cards of the newly shown panel are visible
      if (on) {
        Array.prototype.forEach.call(panel.querySelectorAll('.reveal'), function (el) {
          el.classList.add('visible');
        });
      }
    });
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { activate(tab, false); });

    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); activate(next, true); }
    });
  });
})();


/* ============================================================
   Project preview gallery (Banou Creation)
   first thumb = first image shown (welcome.webp)
   ============================================================ */
(function () {
    'use strict';

    Array.prototype.forEach.call(document.querySelectorAll('[data-gallery]'), function (g) {
    var main = g.querySelector('.pg-main');
    var caption = g.querySelector('.pg-caption');
    var count = g.querySelector('.pg-count');
    var thumbs = Array.prototype.slice.call(g.querySelectorAll('.pg-thumb'));
    if (!main || !thumbs.length) return;
    var i = 0;
 
    function show(n) {
      i = (n + thumbs.length) % thumbs.length;
      var t = thumbs[i];
 
      main.classList.add('is-fading');
      setTimeout(function () {
        main.src = t.getAttribute('data-src');
        main.alt = 'Banou Creation — ' + t.getAttribute('data-label');
        main.classList.remove('is-fading');
      }, 120);
 
      caption.textContent = t.getAttribute('data-label');
      count.textContent = (i + 1) + ' / ' + thumbs.length;
 
      thumbs.forEach(function (b, k) {
        var on = k === i;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
 
      // scroll only the thumbs strip, never the page
      var strip = t.parentNode;
      strip.scrollTo({
        left: t.offsetLeft - (strip.clientWidth - t.clientWidth) / 2,
        behavior: 'smooth'
      });
    }
 
    g.querySelector('.pg-prev').addEventListener('click', function () { show(i - 1); });
    g.querySelector('.pg-next').addEventListener('click', function () { show(i + 1); });
    thumbs.forEach(function (b, k) {
      b.addEventListener('click', function () { show(k); });
    });
 
    // arrows work when focus is inside the gallery
    g.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    });
  });
})();