/* Contact page. Copy buttons work everywhere (some computers have no email app set up, so mailto links do nothing).
   The message form stays hidden until /api/contact says it can deliver (Loops sending domain + contact email set up);
   until then the card shows our address to copy. */
(function () {
  var copyText = function (btn) {
    var text = btn.getAttribute('data-copy'), label = btn.textContent;
    var ok = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = label; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, function () {});
    else {
      var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { /* leave it */ }
      document.body.removeChild(t);
    }
  };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (b) copyText(b); });

  var form = document.getElementById('ct-form'), mail = document.getElementById('ct-mail'), msg = document.getElementById('ct-msg');
  if (!form) return;
  fetch('/api/contact', { headers: { Accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (j && j.ready) { form.hidden = false; mail.hidden = true; } })
    .catch(function () { /* keep the email card */ });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (form.name.value || '').trim(), email = (form.email.value || '').trim(), text = (form.message.value || '').trim(), btn = form.querySelector('.ea-go');
    if (!name) { msg.textContent = 'Add your name so we know who to reply to.'; form.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = 'Enter an email address, like you@email.com.'; form.email.focus(); return; }
    if (text.length < 2) { msg.textContent = 'Write a short message first.'; form.message.focus(); return; }
    if (btn.disabled) return;
    var t = form.querySelector('input[name="topic"]:checked');
    btn.disabled = true; msg.textContent = 'Sending…';
    var fail = function () {
      btn.disabled = false;
      msg.innerHTML = 'That didn’t send. Email us at <a href="mailto:hello@poolapp.co">hello@poolapp.co</a> instead.';
    };
    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name, email: email, topic: t ? t.value : '', message: text, company: form.company.value }) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) {
        if (!j.ok) return fail();
        form.hidden = true;
        var done = document.getElementById('ct-done'); done.hidden = false;
        document.getElementById('ct-ds').textContent = 'Thanks, ' + name.split(/\s+/)[0] + '. We’ll reply to ' + email + ' soon.';
        document.getElementById('ct-dt').focus({ preventScroll: true });
      }, fail);
  });
})();
