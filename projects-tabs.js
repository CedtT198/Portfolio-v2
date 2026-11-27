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
   + fullscreen viewer: click the image or the ⤢ button
   ============================================================ */
(function () {
  'use strict';

  var galleries = Array.prototype.slice.call(document.querySelectorAll('[data-gallery]'));
  if (!galleries.length) return;

  /* ---------- fullscreen viewer (one shared <dialog>) ---------- */
  var dlg = null, lbImg = null, lbCap = null, lastFocus = null;
  var viewer = { thumbs: [], i: 0, token: 0 };

  function preload(src) { var im = new Image(); im.src = src; }

  function render(n, instant) {
    var len = viewer.thumbs.length;
    viewer.i = (n + len) % len;
    var t = viewer.thumbs[viewer.i];
    var src = t.getAttribute('data-src');
    var label = t.getAttribute('data-label') || '';
    var token = ++viewer.token;

    lbCap.textContent = label + ' · ' + (viewer.i + 1) + ' / ' + len;

    function apply() {
      if (token !== viewer.token) return; // a newer image was requested meanwhile
      lbImg.src = src;
      lbImg.alt = viewer.name + ' — ' + label;
      lbImg.classList.remove('is-fading');
    }

    if (instant) {
      apply();
    } else {
      lbImg.classList.add('is-fading');
      var pre = new Image();
      pre.onload = pre.onerror = function () { setTimeout(apply, 80); };
      pre.src = src;
    }

    // warm the neighbours so next/prev feels instant
    preload(viewer.thumbs[(viewer.i + 1) % len].getAttribute('data-src'));
    preload(viewer.thumbs[(viewer.i - 1 + len) % len].getAttribute('data-src'));

    // keep the small gallery in sync (reuses its own thumb click handler)
    if (!instant) t.click();
  }

  function step(d) { render(viewer.i + d, false); }

  function closeViewer() { if (dlg && dlg.open) dlg.close(); }

  function buildViewer() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.className = 'pg-lightbox';
    dlg.setAttribute('aria-label', 'Aperçu en plein écran');
    dlg.innerHTML =
      '<button class="pg-lb-close" type="button" aria-label="Fermer">✕</button>' +
      '<button class="pg-lb-nav pg-lb-prev" type="button" aria-label="Image précédente">‹</button>' +
      '<figure class="pg-lb-fig"><img class="pg-lb-img" alt="">' +
      '<figcaption class="pg-lb-cap"></figcaption></figure>' +
      '<button class="pg-lb-nav pg-lb-next" type="button" aria-label="Image suivante">›</button>';
    document.body.appendChild(dlg);

    lbImg = dlg.querySelector('.pg-lb-img');
    lbCap = dlg.querySelector('.pg-lb-cap');

    dlg.querySelector('.pg-lb-close').addEventListener('click', closeViewer);
    dlg.querySelector('.pg-lb-prev').addEventListener('click', function () { step(-1); });
    dlg.querySelector('.pg-lb-next').addEventListener('click', function () { step(1); });

    // click on the dark backdrop closes (Esc is handled natively by <dialog>)
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeViewer(); });

    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });

    // swipe on touch screens
    var x0 = null;
    dlg.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    dlg.addEventListener('close', function () {
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
  }

  function openViewer(thumbs, index, name) {
    buildViewer();
    viewer.name = name;
    viewer.thumbs = thumbs;
    lastFocus = document.activeElement;
    render(index, true);
    dlg.showModal();
  }

  /* ---------- each gallery ---------- */
  galleries.forEach(function (g) {
    var main = g.querySelector('.pg-main');
    var caption = g.querySelector('.pg-caption');
    var count = g.querySelector('.pg-count');
    var stage = g.querySelector('.pg-stage');
    var thumbs = Array.prototype.slice.call(g.querySelectorAll('.pg-thumb'));
    if (!main || !thumbs.length) return;
    var name = main.alt.split(' — ')[0]; // nom du projet, lu dans le alt initial
    var i = 0;

    function show(n) {
      i = (n + thumbs.length) % thumbs.length;
      var t = thumbs[i];

      main.classList.add('is-fading');
      setTimeout(function () {
        main.src = t.getAttribute('data-src');
        main.alt = name + ' — ' + t.getAttribute('data-label');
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

    // fullscreen: click on the big image, or on the ⤢ button
    var expand = document.createElement('button');
    expand.type = 'button';
    expand.className = 'pg-expand';
    expand.setAttribute('aria-label', 'Voir en plein écran');
    expand.textContent = '⤢';
    stage.appendChild(expand);

    function open() { openViewer(thumbs, i, name); }
    main.addEventListener('click', open);
    expand.addEventListener('click', open);
  });
})();