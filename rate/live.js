/* Pool test · the rating sheet inside the real prototype. Loaded by each round's page; it does nothing unless the page was opened from
   /rate/ (?rate=<item>). The prototype runs as itself, top level, full size: its tilt, haptics and sounds work exactly as on its own link
   (the motion permission and the haptic switch belong to the page that's showing, so the flow runs inside the page, not in a frame).
   20a (his device check, 29 Dec): the rating's own controls live in a strip at the TOP of the screen, above the prototype (the prototype's top
   inset grows by the strip, so nothing of it sits under them): the pill "2 of 11 · Rate", an i that brings back what to try, the item's
   states as small chips, "Before" (held) where something he rated changed, and "Turn on tilt" until the phone allows motion. What to try
   shows as a small line under the strip for a few seconds. The sheet asks only: which one (picks), Yes / No, 1 to 10, a note, Back and Next,
   and fits one screen with the live screen showing above it. */
(function () {
  var qs = new URLSearchParams(location.search), I = qs.get('rate'); if (I === null || !/^\d+$/.test(I)) { return; }
  I = +I;
  var R = window.PoolRate; if (!R) { return; }
  var html = document.documentElement; html.classList.add('pr-live');
  var RJ = null, IT = null, ST = null, SH = null, BAR = null, HINT = null, OPEN = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function log(k) { (window.PR_LOG = window.PR_LOG || []).push(k); }
  function ans() { ST.a = ST.a || {}; ST.a[IT.id] = ST.a[IT.id] || {}; return ST.a[IT.id]; }
  function save() { ST.i = I; R.write(RJ.round, ST); }
  function curState() { var s = qs.get('rstate'); return s && /^\d+$/.test(s) ? +s : 0; }
  function bef() { var s = IT.states && IT.states[curState()]; return (s && s.before) || IT.before || null; }
  function navTo(i, extra) {
    save();
    if (i < 0) { location.href = '/rate/'; return; }
    if (i >= RJ.items.length) { location.href = '/rate/?end=1'; return; }
    var it = RJ.items[i], v = (ST.a && ST.a[it.id]) || {}; location.href = R.itemUrl(it, i, v.pick) + (extra || '');
  }
  /* ---------- the top strip ---------- */
  var I_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 11v5.5M12 7.6v.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  function barHTML() {
    var h = '<div class="pr-bar__r"><button type="button" class="pr-ib" id="prinfo" aria-label="What to try" aria-expanded="false">' + I_SVG + '</button>' +
      '<button type="button" class="pr-pill" id="prpill" aria-haspopup="dialog"><span>' + (I + 1) + ' of ' + RJ.items.length + '</span><i aria-hidden="true"></i><b>' + (IT.kind === 'keep' ? 'Keep or cut' : 'Rate') + '</b></button>' +
      (bef() ? '<button type="button" class="pr-chip2 pr-bef2" id="prbefore">Before <span>(hold)</span></button>' : '') +
      '<button type="button" class="pr-chip2 pr-tilt" id="prtilt" hidden>Turn on tilt</button></div>';
    if (IT.states) {
      var c = curState();
      h += '<div class="pr-bar__s" role="radiogroup" aria-label="' + esc(IT.statesLabel || 'Screen') + '">' + IT.states.map(function (s, k) {
        return '<button type="button" class="pr-chip2' + (k === c ? ' is-on' : '') + '" role="radio" aria-checked="' + (k === c) + '" data-state="' + k + '">' + esc(s.label) + '</button>';
      }).join('') + '</div>';
    }
    return h;
  }
  function hint(on) {
    if (!HINT) { return; } clearTimeout(HINT._t);
    HINT.classList.toggle('is-on', on); var ib = document.getElementById('prinfo'); if (ib) { ib.setAttribute('aria-expanded', String(on)); }
    if (on) { HINT._t = setTimeout(function () { hint(false); }, 6000); }
    log('hint:' + on);
  }
  /* the motion permission: asked on the start screen's tap; if the phone didn't give it there, the first tap on the live screen asks again
     (synchronously, inside the tap), and "Turn on tilt" stays in the strip until it's granted */
  function needsAsk() { var D = window.DeviceOrientationEvent; return !!(D && typeof D.requestPermission === 'function'); }
  function tiltBtn() { var b = document.getElementById('prtilt'); if (b) { b.hidden = !needsAsk() || R.motion() === 'granted'; } }
  function wireMotion() {
    if (!needsAsk()) { return; }
    R.feedTilt(); /* already granted on this origin: Pool's water reads the phone from here */
    var once = function () {
      if (R.motion() === 'granted' && R.DG.ev > 0) { return; }
      var p = R.askMotion('live'); if (p) { p.then(tiltBtn, tiltBtn); }
    };
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#prbar, .pr-sheet')) { return; } once(); }, { capture: true, once: true });
    tiltBtn();
  }
  /* ---------- the sheet ---------- */
  function seg(name, opts, v, label) {
    return '<div class="pr-seg" role="radiogroup" aria-label="' + esc(label) + '" style="--n:' + opts.length + ';--i:' + Math.max(0, opts.map(function (o) { return o[0]; }).indexOf(v)) + '"' + (v == null || opts.map(function (o) { return o[0]; }).indexOf(v) < 0 ? ' data-none="1"' : '') + '>' +
      opts.map(function (o) { return '<button type="button" class="pr-seg__b" role="radio" data-' + name + '="' + esc(o[0]) + '" aria-checked="' + (o[0] === v) + '"><span>' + esc(o[1]) + '</span></button>'; }).join('') + '<i class="pr-seg__t" aria-hidden="true"></i></div>';
  }
  function question() { return IT.q || (IT.kind === 'keep' ? 'Keep it or cut it?' : IT.kind === 'pick' ? 'Which one, and how good?' : 'Is it right, and how good?'); }
  function sheetHTML() {
    var v = ans(), keep = IT.kind === 'keep';
    var h = '<span class="pr-grab" aria-hidden="true"></span><div class="pr-sb">';
    h += '<p class="pr-kick2">' + (I + 1) + ' of ' + RJ.items.length + ' · ' + esc(IT.kick || IT.short) + '</p><h2 class="pr-q" id="prq" tabindex="-1">' + esc(question()) + '</h2>';
    if (IT.kind === 'pick') { h += seg('pick', IT.opts.map(function (o) { return [o.v, o.label]; }), v.pick || IT.opts[0].v, 'Which option'); }
    if (keep) {
      h += '<div class="pr-kc"><button type="button" class="pr-big' + (v.kc === 'keep' ? ' is-on' : '') + '" data-kc="keep" aria-pressed="' + (v.kc === 'keep') + '">Keep</button><button type="button" class="pr-big' + (v.kc === 'cut' ? ' is-on' : '') + '" data-kc="cut" aria-pressed="' + (v.kc === 'cut') + '">Cut</button></div>';
    } else {
      h += seg('yn', [['yes', 'Yes, it’s right'], ['no', 'No']], v.yn || null, 'Is it right');
      h += '<div class="pr-ten" role="radiogroup" aria-label="How good, 1 to 10">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button type="button" class="pr-n10' + (+v.n === n ? ' is-on' : '') + '" role="radio" aria-checked="' + (+v.n === n) + '" data-n="' + n + '">' + n + '</button>'; }).join('') + '</div>';
      h += '<label class="pr-note"><span class="pr-vh">Note</span><textarea id="prnote" rows="1" placeholder="Note (tap the mic to talk)" enterkeyhint="done">' + esc(v.note || '') + '</textarea></label>';
    }
    h += '</div><div class="pr-nav"><button type="button" class="pr-quiet" data-nav="back">Back</button>' + (keep ? '<button type="button" class="pr-quiet pr-skip" data-nav="next">Skip</button>' : '<button type="button" class="pr-sun" data-nav="next">' + (I === RJ.items.length - 1 ? 'Done' : 'Next') + '</button>') + '</div>';
    return h;
  }
  function setSeg(segEl, v) {
    var bs = [].slice.call(segEl.querySelectorAll('.pr-seg__b')), k = bs.map(function (b) { return b.getAttribute('data-pick') || b.getAttribute('data-yn'); }).indexOf(v);
    bs.forEach(function (b, j) { b.setAttribute('aria-checked', String(j === k)); }); segEl.style.setProperty('--i', String(Math.max(0, k))); segEl.removeAttribute('data-none');
  }
  function open(now) {
    if (OPEN) { return; } OPEN = true; R.tick(); log('sheet:open'); hint(false);
    /* a pick: the option on screen when he taps Next is his pick (he swaps to compare and leaves it on his choice) */
    if (IT.kind === 'pick' && !ans().pick) { ans().pick = (window.ROUND_RATE && ROUND_RATE.current && ROUND_RATE.current(IT.id)) || IT.opts[0].v; save(); }
    SH.innerHTML = sheetHTML(); SH.hidden = false; html.classList.add('pr-on');
    requestAnimationFrame(function () { SH.classList.toggle('is-now', !!now); SH.classList.add('is-up'); var q = document.getElementById('prq'); if (q) { try { q.focus({ preventScroll: true }); } catch (e) {} } });
    wire();
  }
  function close() { if (!OPEN) { return; } OPEN = false; var n = document.getElementById('prnote'); if (n) { ans().note = n.value.trim(); save(); } SH.classList.remove('is-up', 'is-now'); html.classList.remove('pr-on'); setTimeout(function () { if (!OPEN) { SH.hidden = true; } }, 240); log('sheet:close'); }
  function wire() {
    SH.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) { return; }
      var v = ans();
      if (b.hasAttribute('data-yn')) { v.yn = b.getAttribute('data-yn'); setSeg(b.parentNode, v.yn); R.tick(); save(); log('yn:' + v.yn); return; }
      if (b.hasAttribute('data-n')) { v.n = +b.getAttribute('data-n'); [].forEach.call(SH.querySelectorAll('.pr-n10'), function (x) { var on = +x.getAttribute('data-n') === v.n; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', String(on)); }); R.tick(); save(); log('n:' + v.n); return; }
      if (b.hasAttribute('data-pick')) { var p = b.getAttribute('data-pick'); v.pick = p; setSeg(b.parentNode, p); R.tick(); save(); log('pick:' + p); swap(p, null); return; }
      if (b.hasAttribute('data-kc')) { v.kc = b.getAttribute('data-kc'); save(); R.tick(); log('kc:' + v.kc); [].forEach.call(SH.querySelectorAll('[data-kc]'), function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); }); setTimeout(function () { navTo(I + 1); }, 260); return; }
      if (b.hasAttribute('data-nav')) { var n = document.getElementById('prnote'); if (n) { v.note = n.value.trim(); } save(); R.tick(); navTo(I + (b.getAttribute('data-nav') === 'next' ? 1 : -1)); return; }
    };
    var note = document.getElementById('prnote');
    if (note) {
      var fit = function () { note.style.height = 'auto'; note.style.height = Math.min(96, note.scrollHeight) + 'px'; };
      note.addEventListener('input', function () { ans().note = note.value.trim(); save(); fit(); }); fit();
    }
    /* drag the sheet down to peek at the live screen; let go and it comes back, or past a third it closes */
    var y0 = null;
    SH.onpointerdown = function (e) { if (e.target.closest('button,textarea,input')) { return; } y0 = e.clientY; SH.classList.add('is-drag'); };
    SH.onpointermove = function (e) { if (y0 === null) { return; } SH.style.transform = 'translateY(' + Math.max(0, e.clientY - y0) + 'px)'; };
    SH.onpointerup = SH.onpointercancel = function (e) { if (y0 === null) { return; } var dy = e.clientY - y0; y0 = null; SH.classList.remove('is-drag'); SH.style.transform = ''; if (dy > SH.offsetHeight / 3) { close(); } };
  }
  /* the before, while held: the before still covers the live screen; let go and it's back */
  function holdBefore(btn) {
    var img = null;
    var on = function (e) {
      e.preventDefault(); R.tick(); log('before:on');
      var B = bef(); if (!img) { img = document.createElement('div'); img.className = 'pr-bef'; img.innerHTML = '<img src="' + esc(B.img) + '" alt="Before: ' + esc(B.label || 'the last round') + '"><span class="pr-bef__l">Before · ' + esc(B.label || 'last round') + '</span>'; document.body.appendChild(img); }
      img.hidden = false; requestAnimationFrame(function () { img.classList.add('is-on'); });
      try { btn.setPointerCapture(e.pointerId); } catch (er) {}
    };
    var off = function () { if (!img || img.hidden) { return; } img.classList.remove('is-on'); setTimeout(function () { if (!img.classList.contains('is-on')) { img.hidden = true; } }, 160); log('before:off'); };
    btn.addEventListener('pointerdown', on); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (k) { btn.addEventListener(k, off); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); on(e); setTimeout(off, 1200); } });
  }
  /* swap the live screen: the round's own API when it has one (no reload), else the option's or the state's link */
  function swap(pick, state, sheet) {
    var api = window.ROUND_RATE;
    if (state == null && api && api.swap && api.swap(IT.id, pick, state)) { log('swap:live'); return; }
    save(); var st = state != null ? state : (IT.states && curState() ? curState() : null); var u = R.itemUrl(IT, I, pick || ans().pick, st);
    location.href = u + (st != null ? '&rstate=' + st : '') + (sheet === false ? '' : '&sheet=1');
  }
  R.load().then(function (rj) {
    RJ = rj; IT = rj.items[I]; if (!IT) { return; }
    ST = R.read(rj.round); ST.i = I; R.write(rj.round, ST);
    html.classList.toggle('pr-live--s', !!IT.states);
    BAR = document.createElement('div'); BAR.className = 'pr-bar'; BAR.id = 'prbar'; BAR.innerHTML = barHTML(); document.body.appendChild(BAR);
    HINT = document.createElement('p'); HINT.className = 'pr-hint2'; HINT.id = 'prhint'; HINT.setAttribute('role', 'status'); HINT.textContent = IT.look || ''; document.body.appendChild(HINT);
    SH = document.createElement('section'); SH.className = 'pr-sheet'; SH.setAttribute('role', 'dialog'); SH.setAttribute('aria-labelledby', 'prq'); SH.hidden = true; document.body.appendChild(SH);
    var scrim = document.createElement('div'); scrim.className = 'pr-scrim'; scrim.addEventListener('click', close); document.body.appendChild(scrim);
    document.getElementById('prpill').addEventListener('click', function () { if (OPEN) { close(); } else { open(); } });
    document.getElementById('prinfo').addEventListener('click', function () { R.tick(); hint(!HINT.classList.contains('is-on')); });
    var tb = document.getElementById('prtilt'); tb.addEventListener('click', function () { var p = R.askMotion('button'); R.tick(); if (p) { p.then(tiltBtn, tiltBtn); } });
    BAR.addEventListener('click', function (e) { var b = e.target.closest('[data-state]'); if (!b) { return; } var s = +b.getAttribute('data-state'); if (s === curState()) { return; } R.tick(); log('state:' + s); swap(null, s, false); });
    var bf = document.getElementById('prbefore'); if (bf) { holdBefore(bf); }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && OPEN) { close(); } });
    window.PR_LIVE = { open: open, close: close, item: IT, index: I, rj: RJ, hint: hint };
    R.diag(); wireMotion();
    log('live:' + IT.id);
    if (qs.get('sheet') === '1') { setTimeout(function () { open(true); }, 30); }
    else if (IT.look) { setTimeout(function () { hint(true); }, 500); }
  }).catch(function (e) { window.PR_ERR = String(e); });
})();
