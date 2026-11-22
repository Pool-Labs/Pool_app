/* Phone menu on the subpages (early access, contact): same behaviour as the home page's. */
(function () {
  var nav = document.querySelector('.nav'), mb = nav && nav.querySelector('.mb'), menu = document.getElementById('menu');
  if (mb && menu) {
    var setMenu = function (open) { menu.hidden = !open; mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mb.focus(); } });
    document.addEventListener('pointerdown', function (e) { if (!menu.hidden && !nav.contains(e.target)) setMenu(false); });
  }

})();
