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

  // the waitlist: checks the address, then sends it to /api/join (a Vercel function, see site/api/join.js), which adds the
  // person to Loops and hands back their invite link. If that function isn't there (a local preview) or fails, the address
  // goes straight to the Loops form endpoint in the form's data-endpoint instead, so a sign-up is never lost.
  // An invite code arrives as ?ref=<code>; it is kept in localStorage until the person joins.
  var form = document.getElementById('waitlist'), msg = document.getElementById('wl-msg');
  var share = document.getElementById('wl-share'), refNote = document.getElementById('wl-ref');
  var REF = /^[a-z2-9]{8}$/, ref = '';
  try {
    var q = new URLSearchParams(location.search).get('ref');
    if (q && REF.test(q)) { ref = q; localStorage.setItem('pool_ref', q); }
    else { var kept = localStorage.getItem('pool_ref'); if (kept && REF.test(kept)) ref = kept; }
  } catch (e) { /* storage off: the code still works for this visit */ }
  if (ref && refNote) refNote.hidden = false;

  function showShare(code, already) {
    var link = location.origin + '/?ref=' + code, field = document.getElementById('wl-link');
    var copy = document.getElementById('wl-copy'), go = document.getElementById('wl-sharebtn'), t = document.getElementById('wl-share-t');
    t.textContent = already ? 'You’re already on the early access list.' : 'You’re on the early access list.';
    field.value = link;
    copy.onclick = function () {
      var ok = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy link'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(ok, function () { field.select(); });
      else { field.select(); try { document.execCommand('copy'); ok(); } catch (e) { /* the link stays selected to copy by hand */ } }
    };
    if (navigator.share) {
      go.hidden = false;
      go.onclick = function () {
        navigator.share({ title: 'Pool', text: 'Join me on Pool, the social layer of money. Get early access with my link:', url: link }).catch(function () {});
      };
    }
    form.hidden = true; share.hidden = false; msg.textContent = '';
    if (refNote) refNote.hidden = true;
    try { localStorage.removeItem('pool_ref'); } catch (e) { /* nothing kept */ }
    t.focus({ preventScroll: true });
  }

  if (form && msg) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = (form.email.value || '').trim(), url = form.getAttribute('data-endpoint') || '', btn = form.querySelector('button');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      msg.textContent = 'Enter an email address, like you@email.com.';
      form.email.focus();
      return;
    }
    if (form.getAttribute('aria-busy') === 'true') return;
    form.setAttribute('aria-busy', 'true'); if (btn) btn.disabled = true;
    msg.textContent = 'Adding you…';
    var done = function (text, ok) {
      msg.textContent = text; form.removeAttribute('aria-busy'); if (btn) btn.disabled = false;
      if (ok) form.reset();
    };
    var viaForm = function () {
      if (!url) { done('Thanks! This preview doesn’t save sign-ups yet; the real list opens before Pool launches.', true); return; }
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
    };
    fetch('/api/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: v, ref: ref, company: form.company ? form.company.value : '' })
    }).then(function (r) {
      if (r.status === 429) { done('Too many sign-ups from here just now. Try again in a minute.', false); return null; }
      if (r.status === 400) { done('Enter an email address, like you@email.com.', false); return null; }
      if (!r.ok) throw new Error('join ' + r.status);
      return r.json();
    }).then(function (j) {
      if (!j) return;
      if (j.ok && j.tracking && j.code) { done('', true); showShare(j.code, j.already); }
      else if (j.ok) {
        done(j.already ? 'You’re already on the early access list. We’ll email your invite when Pool launches.' : 'You’re on the early access list. We’ll email your invite when Pool launches.', true);
        try { localStorage.removeItem('pool_ref'); } catch (e) { /* nothing kept */ }
      }
      else throw new Error('join failed');
    }).catch(function () { viaForm(); });
  });
})();
