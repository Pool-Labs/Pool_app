/* The site's own behaviour: start the liquid, restart it when the window crosses the phone breakpoint,
   the phone menu, and the waitlist form. */
(function () {
  'use strict';
  var ctl = LFX.start(document);
  var mq = window.matchMedia ? window.matchMedia('(max-width: 759.98px)') : null;
  function restart() {
    ctl.stop();
    Array.prototype.forEach.call(document.querySelectorAll('canvas.lfx'), function (c) { c.__lfx = 0; });
    ctl = LFX.start(document);
  }
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', restart); else if (mq.addListener) mq.addListener(restart); }

  // the phone menu
  var mb = document.querySelector('.mb'), menu = document.getElementById('menu');
  function closeMenu(focus) { menu.hidden = true; mb.setAttribute('aria-expanded', 'false'); if (focus) mb.focus(); }
  if (mb && menu) {
    mb.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      mb.setAttribute('aria-expanded', String(open));
      if (open) { var a = menu.querySelector('a'); if (a) a.focus(); }
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) closeMenu(true); });
    document.addEventListener('pointerdown', function (e) { if (!menu.hidden && !e.target.closest('.nav')) closeMenu(false); });
  }

  // the waitlist: checks the address; the list itself is not connected yet, and the message says so
  var form = document.getElementById('waitlist'), msg = document.getElementById('wl-msg');
  if (form && msg) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = (form.email.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      msg.textContent = 'Enter an email address, like you@email.com.';
      form.email.focus();
      return;
    }
    msg.textContent = 'Thanks! This preview doesn’t save sign-ups yet; the real list opens before launch.';
    form.reset();
  });
})();
