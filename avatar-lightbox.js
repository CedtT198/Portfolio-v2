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
  modal.addEventListener('click', function () { modal.close(); });
  closeBtn.addEventListener('click', function (e) { e.stopPropagation(); modal.close(); });
  modal.addEventListener('close', function () { btn.focus({ preventScroll: true }); });
})();
