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

  // the waitlist: checks the address, then sends it to the Loops form endpoint named in the form's data-endpoint
  // (Loops > Forms > Settings). With no endpoint set, nothing is saved, and the message says so honestly.
  var form = document.getElementById('waitlist'), msg = document.getElementById('wl-msg');
  if (form && msg) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = (form.email.value || '').trim(), url = form.getAttribute('data-endpoint') || '', btn = form.querySelector('button');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      msg.textContent = 'Enter an email address, like you@email.com.';
      form.email.focus();
      return;
    }
    if (!url) {
      msg.textContent = 'Thanks! This preview doesn’t save sign-ups yet; the real list opens before Pool launches.';
      form.reset();
      return;
    }
    if (form.getAttribute('aria-busy') === 'true') return;
    form.setAttribute('aria-busy', 'true'); if (btn) btn.disabled = true;
    msg.textContent = 'Adding you…';
    var done = function (text, ok) {
      msg.textContent = text; form.removeAttribute('aria-busy'); if (btn) btn.disabled = false;
      if (ok) form.reset();
    };
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'email=' + encodeURIComponent(v) + '&source=' + encodeURIComponent('Website waitlist')
    }).then(function (r) {
      if (r.status === 429) { done('Too many sign-ups from here just now. Try again in a minute.', false); return null; }
      return r.json().catch(function () { return { success: r.ok }; });
    }).then(function (j) {
      if (!j) return;
      if (j.success) done('You’re on the early access list. We’ll email your invite when Pool launches.', true);
      else if (/already/i.test(j.message || '')) done('You’re already on the early access list. We’ll email your invite when Pool launches.', true);
      else done('That didn’t go through. Check the address and try again.', false);
    }, function () { done('That didn’t go through. Check your connection and try again.', false); });
  });
})();
