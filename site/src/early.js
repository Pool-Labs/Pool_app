/* Early access page. The phone menu works like the home page's. The form: name and email are required, the rest optional.
   It sends to /api/join (a Vercel function that saves the person in Loops and returns their invite code); without that
   function (a local preview) it falls back to the Loops form endpoint with the email and name only. An invite code from
   ?ref= or the home page (localStorage) is passed along. The pass beside the form shows the name as it is typed. */
(function () {
  var nav = document.querySelector('.nav'), mb = nav && nav.querySelector('.mb'), menu = document.getElementById('menu');
  if (mb && menu) {
    var setMenu = function (open) { menu.hidden = !open; mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mb.focus(); } });
    document.addEventListener('pointerdown', function (e) { if (!menu.hidden && !nav.contains(e.target)) setMenu(false); });
  }

  var form = document.getElementById('ea-form'), msg = document.getElementById('ea-msg');
  if (!form) return;
  var REF = /^[a-z2-9]{8}$/, ref = '', qs;
  try { qs = new URLSearchParams(location.search); } catch (e) { qs = { get: function () { return null; } }; }
  try {
    var q = qs.get('ref');
    if (q && REF.test(q)) { ref = q; localStorage.setItem('pool_ref', q); }
    else { var kept = localStorage.getItem('pool_ref'); if (kept && REF.test(kept)) ref = kept; }
  } catch (e) { /* storage off */ }
  if (ref) document.getElementById('ea-ref').hidden = false;
  var pre = qs.get('email');
  if (pre && pre.length < 255) form.email.value = pre;

  var passName = document.getElementById('ea-pass-nm');
  var showName = function () {
    var n = (form.name.value || '').trim();
    passName.textContent = n || 'Your name';
    passName.classList.toggle('ph', !n);
  };
  form.name.addEventListener('input', showName);
  showName();

  function done(code, already, tracking) {
    form.hidden = true;
    var box = document.getElementById('ea-done'); box.hidden = false;
    var t = document.getElementById('ea-dt');
    t.textContent = already ? 'You’re already on the early access list.' : 'You’re on the early access list.';
    try { localStorage.removeItem('pool_ref'); } catch (e) { /* nothing kept */ }
    if (!tracking || !code) {
      document.getElementById('ea-ds').textContent = 'We’ll email your invite when Pool launches.';
      document.getElementById('ea-pill').hidden = true;
    } else {
      var link = location.origin + '/?ref=' + code, field = document.getElementById('ea-link'), copy = document.getElementById('ea-copy'), share = document.getElementById('ea-share');
      field.value = link;
      copy.onclick = function () {
        var ok = function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy link'; }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(ok, function () { field.select(); });
        else { field.select(); try { document.execCommand('copy'); ok(); } catch (e) { /* stays selected */ } }
      };
      if (navigator.share) {
        share.hidden = false;
        share.onclick = function () { navigator.share({ title: 'Pool', text: 'Join me on Pool, the social layer of money. Get early access with my link:', url: link }).catch(function () {}); };
      }
    }
    var card = document.querySelector('.ea-formwrap');
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' });
    t.focus({ preventScroll: true });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (form.name.value || '').trim(), email = (form.email.value || '').trim(), btn = form.querySelector('.ea-go');
    if (!name) { msg.textContent = 'Add your name so we know who to save a spot for.'; form.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = 'Enter an email address, like you@email.com.'; form.email.focus(); return; }
    if (btn.disabled) return;
    var pick = function (n) { var c = form.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ''; };
    var body = { email: email, name: name, age: pick('age'), school: (form.school.value || '').trim(), often: pick('often'), monthly: pick('monthly'), groups: pick('groups'), wish: (form.wish.value || '').trim(), ref: ref, company: form.company.value };
    btn.disabled = true; msg.textContent = 'Saving your spot…';
    var fail = function (t) { msg.textContent = t; btn.disabled = false; };
    var viaForm = function () {
      var parts = name.split(/\s+/);
      fetch('https://app.loops.so/api/newsletter-form/cmwl3l3fe00og0jyopp1idia0', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'email=' + encodeURIComponent(email) + '&firstName=' + encodeURIComponent(parts[0] || '') + '&lastName=' + encodeURIComponent(parts.slice(1).join(' ')) + '&source=' + encodeURIComponent('Website waitlist')
      }).then(function (r) { return r.json().catch(function () { return { success: r.ok }; }); })
        .then(function (j) {
          if (j.success) done('', false, false);
          else if (/already/i.test(j.message || '')) done('', true, false);
          else fail('That didn’t go through. Check the address and try again.');
        }, function () { fail('That didn’t go through. Check your connection and try again.'); });
    };
    fetch('/api/join', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) {
        if (r.status === 429) { fail('Too many sign-ups from here just now. Try again in a minute.'); return null; }
        if (r.status === 400) { fail('Enter an email address, like you@email.com.'); return null; }
        if (!r.ok) throw new Error('join ' + r.status);
        return r.json();
      })
      .then(function (j) { if (!j) return; if (j.ok) done(j.code, j.already, j.tracking); else throw new Error('join'); })
      .catch(function () { viaForm(); });
  });
})();
