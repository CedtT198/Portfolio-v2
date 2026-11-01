/* ============================================================
   Avatar lightbox — click the small photo to enlarge it
   standalone, no dependencies (uses the native <dialog>)
   close: click anywhere, the ✕ button, or Escape
   ============================================================ */
(function () {
  'use strict';

  var btn = document.getElementById('avatar-btn');
  var modal = document.getElementById('photo-modal');
  var closeBtn = document.getElementById('photo-close');
  if (!btn || !modal || typeof modal.showModal !== 'function') return;

  btn.addEventListener('click', function () { modal.showModal(); });

  // click on the backdrop, the photo or the close button closes it
  modal.addEventListener('click', function () { modal.close(); });
  closeBtn.addEventListener('click', function (e) { e.stopPropagation(); modal.close(); });

  // give the focus back to the small photo
  modal.addEventListener('close', function () { btn.focus({ preventScroll: true }); });
})();