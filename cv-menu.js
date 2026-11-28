/* CV menu : choose French or English before downloading */
(function () {
  'use strict';

  var menu = document.getElementById('cv-menu');
  var btn = document.getElementById('cv-toggle');
  var list = document.getElementById('cv-list');
  if (!menu || !btn || !list) return;

  function setOpen(open) {
    list.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btn.addEventListener('click', function () { setOpen(list.hidden); });

  // close after a choice, on outside click, on Escape, or when focus leaves
  list.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !list.hidden) { setOpen(false); btn.focus(); }
  });
  menu.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) setOpen(false);
  });
})();
