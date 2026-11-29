/* ============================================================
   Avatar lightbox — click the small photo to enlarge it
   standalone, no dependencies (uses the native <dialog>)
   close: click anywhere, the ✕ button, or Escape
   The big image reuses the exact URL of the small one, so if the
   small photo displays, the big one displays too.
   ============================================================ */
(function () {
  'use strict';

  var btn = document.getElementById('avatar-btn');
  var small = document.getElementById('avatar-img');
  var modal = document.getElementById('photo-modal');
  var big = document.getElementById('photo-big');
  var closeBtn = document.getElementById('photo-close');
  if (!btn || !small || !modal || !big || typeof modal.showModal !== 'function') return;

  btn.addEventListener('click', function () {
    var url = small.currentSrc || small.src;
    if (big.getAttribute('src') !== url) big.src = url;
    modal.showModal();
  });

  // click on the backdrop, the photo or the close button closes it
  modal.addEventListener('click', function () { modal.close(); });
  closeBtn.addEventListener('click', function (e) { e.stopPropagation(); modal.close(); });

  // give the focus back to the small photo
  modal.addEventListener('close', function () { btn.focus({ preventScroll: true }); });
})();