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