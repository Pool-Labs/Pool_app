/* Pool test · the rating sheet inside the real prototype. Loaded by each round's page; it does nothing unless the page was opened from
   /rate/ (?rate=<item>). The prototype runs as itself, top level, full size: its tilt, haptics and sounds work exactly as on its own link
   (the motion permission and the haptic switch belong to the page that's showing, so the flow runs inside the page, not in a frame).
   His device check (29 Dec): the rating's controls sit in one strip at the TOP; the prototype's top inset grows by it, so nothing of the
   prototype is ever under them.
   Judge pass 1 (29 Dec): one row, always: the i (opens the sheet), the pill ("3 of 7 · Rate", or "Quick 2 of 4 · Keep or cut"), a pick's
   option switch (numbered dots: 1 2 3), the screens (two as a small segmented control, more as a "Screen ▾" menu), "Before" (held) and
   "Turn on tilt". What to try is the sheet's second line, never a line over the prototype. The sheet: the item, what to try, Which one?,
   Ship it? Yes / No, How good, 1 to 10 (two rows of five, every button 44pt or more), a note, Back and Next. A keep-or-cut docks as a short
   bar (its name, Keep and Cut) and the prototype's bottom inset grows by it, so the piece stays in view. */
(function () {
  var qs = new URLSearchParams(location.search), I = qs.get('rate'), PEEK = qs.get('peek'), html = document.documentElement, R = window.PoolRate;
  /* 20b: inside the Mac's phone (rate/desk.js, &desk=1) nothing is drawn here; the mouse does what a finger and the tilt would */
  if (html.classList.contains('pr-desk') || (qs.get('desk') === '1' && window.parent !== window)) { inDesk(); return; }
  if (!R) { return; }
  /* a Mac opened an item's own link: the desk shows it beside its rating instead of stretching the page */
  if ((I !== null || PEEK) && R.wide && R.wide()) { location.replace(PEEK ? '/rate/?tab=screens&id=' + encodeURIComponent(PEEK) : '/rate/?i=' + encodeURIComponent(I)); return; }
  if (PEEK) { peekBar(); return; }
  if (I === null || !/^\d+$/.test(I)) { return; }
  I = +I;
  html.classList.add('pr-live');
  var RJ = null, IT = null, ST = null, SH = null, BAR = null, MENU = null, OPEN = false, KEEP = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function log(k) { (window.PR_LOG = window.PR_LOG || []).push(k); }
  function ans() { ST.a = ST.a || {}; ST.a[IT.id] = ST.a[IT.id] || {}; return ST.a[IT.id]; }
  function save() { ST.i = I; R.write(RJ.round, ST); }
  function curState() { var s = qs.get('rstate'); return s && /^\d+$/.test(s) ? +s : 0; }
  function bef() { var s = IT.states && IT.states[curState()]; return (s && s.before) || IT.before || null; }
  function curPick() { return (window.ROUND_RATE && ROUND_RATE.current && ROUND_RATE.current(IT.id)) || ans().pick || (IT.opts && IT.opts[0].v); }
  function navTo(i, extra) {
    save();
    if (i < 0) { location.href = '/rate/'; return; }
    if (i >= RJ.items.length) { location.href = '/rate/?end=1'; return; }
    var it = RJ.items[i], v = (ST.a && ST.a[it.id]) || {}; location.href = R.itemUrl(it, i, v.pick) + (extra || '');
  }
  /* ---------- the top strip ---------- */
  var I_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 11v5.5M12 7.6v.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var TILT_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7.5" y="3.5" width="9" height="17" rx="2.2" transform="rotate(-18 12 12)" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4 16.5a8.5 8.5 0 0 0 3 3.5M20 7.5a8.5 8.5 0 0 0-3-3.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  var DOWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var AGAIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12a6.5 6.5 0 1 0 2-4.7M7.3 3.8v3.8h3.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function optsHTML() {
    if (IT.kind !== 'pick') { return ''; }
    var p = curPick();
    return '<div class="pr-opt" role="radiogroup" aria-label="Option">' + IT.opts.map(function (o) {
      return '<button type="button" class="pr-opt__b" role="radio" data-opt="' + esc(o.v) + '" aria-checked="' + (o.v === p) + '" aria-label="Option ' + esc(o.label) + '">' + esc(o.v) + '</button>';
    }).join('') + '</div>';
  }
  function statesHTML(asMenu) {
    if (!IT.states) { return ''; }
    var c = curState();
    if (IT.states.length > 2 || asMenu) {
      return '<button type="button" class="pr-chip2 pr-menu" id="prmenu" aria-haspopup="menu" aria-expanded="false" aria-label="Screen: ' + esc(IT.states[c].label) + '"><span>' + esc(IT.states[c].label) + '</span>' + DOWN + '</button>';
    }
    return '<div class="pr-seg2" role="radiogroup" aria-label="' + esc(IT.statesLabel || 'Screen') + '">' + IT.states.map(function (s, k) {
      return '<button type="button" class="pr-seg2__b' + (k === c ? ' is-on' : '') + '" role="radio" aria-checked="' + (k === c) + '" data-state="' + k + '">' + esc(s.label) + '</button>';
    }).join('') + '</div>';
  }
  function barHTML(asMenu) {
    return '<div class="pr-bar__r">' + (KEEP ? '' : '<button type="button" class="pr-ib" id="prinfo" aria-label="Rate this, and what to try">' + I_SVG + '</button>') +
      '<button type="button" class="pr-pill" id="prpill" aria-haspopup="dialog"><span>' + esc(R.count(RJ, I)) + '</span><i aria-hidden="true"></i><b>' + (KEEP ? 'Keep or cut' : 'Rate') + '</b></button>' +
      optsHTML() + statesHTML(asMenu) +
      (IT.replay ? '<button type="button" class="pr-chip2 pr-again" id="pragain" aria-label="Play it again">' + AGAIN + '</button>' : '') + /* 20d: a thing that plays once can be played again (the Mac has Start over) */
      (bef() ? '<button type="button" class="pr-chip2 pr-bef2" id="prbefore" aria-label="Hold to see the screen before">Before</button>' : '') +
      '<button type="button" class="pr-chip2 pr-tilt" id="prtilt" hidden>' + TILT_SVG + 'Turn on tilt</button></div>';
  }
  /* one row at every width: when the two-screen control doesn't fit, it folds into the Screen menu */
  function packBar() {
    var r = BAR.querySelector('.pr-bar__r'); if (!r) { return; }
    if (r.scrollWidth > innerWidth - 4 && BAR.querySelector('.pr-seg2')) { BAR.innerHTML = barHTML(true); wireBar(); log('bar:menu'); }
  }
  function openMenu(on) {
    var b = document.getElementById('prmenu'); if (!b) { return; }
    if (on == null) { on = !MENU; }
    if (!on) { if (MENU) { MENU.remove(); MENU = null; } b.setAttribute('aria-expanded', 'false'); return; }
    var c = curState(), r = b.getBoundingClientRect();
    MENU = document.createElement('div'); MENU.className = 'pr-pop'; MENU.setAttribute('role', 'menu'); MENU.setAttribute('aria-label', IT.statesLabel || 'Screen');
    MENU.innerHTML = '<p class="pr-pop__h">' + esc(IT.statesLabel || 'Screen') + '</p>' + IT.states.map(function (s, k) { return '<button type="button" class="pr-pop__b' + (k === c ? ' is-on' : '') + '" role="menuitemradio" aria-checked="' + (k === c) + '" data-state="' + k + '">' + esc(s.label) + '</button>'; }).join('');
    document.body.appendChild(MENU);
    var w = MENU.offsetWidth, left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2));
    MENU.style.left = left + 'px'; MENU.style.top = (r.bottom + 8) + 'px';
    b.setAttribute('aria-expanded', 'true'); R.tick(); log('menu:open');
    MENU.addEventListener('click', function (e) { var x = e.target.closest('.pr-pop__b'); if (!x) { return; } var s = +x.getAttribute('data-state'); openMenu(false); if (s === curState()) { return; } R.tick(); log('state:' + s); swap(null, s, false); });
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
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#prbar, .pr-sheet, .pr-pop')) { return; } once(); }, { capture: true, once: true });
    tiltBtn();
  }
  /* ---------- the sheet ---------- */
  function seg(name, opts, v, label) {
    return '<div class="pr-seg" role="radiogroup" aria-label="' + esc(label) + '" style="--n:' + opts.length + ';--i:' + Math.max(0, opts.map(function (o) { return o[0]; }).indexOf(v)) + '"' + (v == null || opts.map(function (o) { return o[0]; }).indexOf(v) < 0 ? ' data-none="1"' : '') + '>' +
      opts.map(function (o) { return '<button type="button" class="pr-seg__b" role="radio" data-' + name + '="' + esc(o[0]) + '" aria-checked="' + (o[0] === v) + '"><span>' + esc(o[1]) + '</span></button>'; }).join('') + '<i class="pr-seg__t" aria-hidden="true"></i></div>';
  }
  function sheetHTML() {
    var v = ans();
    if (KEEP) {
      return '<div class="pr-kbar__h"><p class="pr-kick2" id="prq" tabindex="-1">' + esc(R.count(RJ, I)) + ' · ' + esc(IT.short) + '</p><button type="button" class="pr-tb" data-nav="back">Back</button></div>' +
        '<div class="pr-kc"><button type="button" class="pr-big' + (v.kc === 'keep' ? ' is-on' : '') + '" data-kc="keep" aria-pressed="' + (v.kc === 'keep') + '">Keep</button><button type="button" class="pr-big' + (v.kc === 'cut' ? ' is-on' : '') + '" data-kc="cut" aria-pressed="' + (v.kc === 'cut') + '">Cut</button></div>';
    }
    var h = '<span class="pr-grab" aria-hidden="true"></span><div class="pr-sb">';
    h += '<p class="pr-kick2">' + esc(R.count(RJ, I)) + '</p><h2 class="pr-q" id="prq" tabindex="-1">' + esc(IT.short) + '</h2>' + ((IT.states && IT.states[curState()] && IT.states[curState()].look) || IT.look ? '<p class="pr-look">' + esc((IT.states && IT.states[curState()] && IT.states[curState()].look) || IT.look) + '</p>' : '');
    if (IT.kind === 'pick') { h += '<p class="pr-lab">Which one?</p>' + seg('pick', IT.opts.map(function (o) { return [o.v, o.label]; }), v.pick || curPick(), 'Which one'); }
    h += '<p class="pr-lab">Ship it?</p>' + seg('yn', [['yes', 'Yes'], ['no', 'No']], v.yn || null, 'Ship it');
    h += '<p class="pr-lab">How good, 1 to 10</p><div class="pr-ten" role="radiogroup" aria-label="How good, 1 to 10">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button type="button" class="pr-n10' + (+v.n === n ? ' is-on' : '') + '" role="radio" aria-checked="' + (+v.n === n) + '" data-n="' + n + '">' + n + '</button>'; }).join('') + '</div>';
    h += '<label class="pr-note"><span class="pr-vh">Note</span><textarea id="prnote" rows="1" placeholder="Note (tap the mic to talk)" enterkeyhint="done">' + esc(v.note || '') + '</textarea></label>';
    h += '</div><div class="pr-nav"><button type="button" class="pr-quiet" data-nav="back">Back</button><button type="button" class="pr-sun" data-nav="next">' + (I === RJ.items.length - 1 ? 'Done' : 'Next') + '</button></div>';
    return h;
  }
  function setSeg(segEl, v) {
    var bs = [].slice.call(segEl.querySelectorAll('.pr-seg__b')), k = bs.map(function (b) { return b.getAttribute('data-pick') || b.getAttribute('data-yn'); }).indexOf(v);
    bs.forEach(function (b, j) { b.setAttribute('aria-checked', String(j === k)); }); segEl.style.setProperty('--i', String(Math.max(0, k))); segEl.removeAttribute('data-none');
  }
  function paintOpt(p) { [].forEach.call(document.querySelectorAll('.pr-opt__b'), function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-opt') === p)); }); var sg = SH && SH.querySelector('[data-pick]'); if (sg) { setSeg(sg.parentNode, p); } }
  function open(now) {
    if (OPEN) { return; } OPEN = true; R.tick(); log('sheet:open'); openMenu(false);
    /* a pick: the option on screen is preset (he swaps to compare and leaves it on his choice) */
    if (IT.kind === 'pick' && !ans().pick) { ans().pick = curPick(); save(); }
    SH.innerHTML = sheetHTML(); SH.hidden = false; if (!KEEP) { html.classList.add('pr-on'); }
    requestAnimationFrame(function () { SH.classList.toggle('is-now', !!now); SH.classList.add('is-up'); var q = document.getElementById('prq'); if (q && !KEEP) { try { q.focus({ preventScroll: true }); } catch (e) {} } });
    wire();
  }
  function close() { if (!OPEN || KEEP) { return; } OPEN = false; var n = document.getElementById('prnote'); if (n) { ans().note = n.value.trim(); save(); } SH.classList.remove('is-up', 'is-now'); html.classList.remove('pr-on'); setTimeout(function () { if (!OPEN) { SH.hidden = true; } }, 240); log('sheet:close'); }
  function pick(p) { ans().pick = p; save(); paintOpt(p); R.tick(); log('pick:' + p); swap(p, null, OPEN); }
  function wire() {
    SH.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) { return; }
      var v = ans();
      if (b.hasAttribute('data-yn')) { v.yn = b.getAttribute('data-yn'); setSeg(b.parentNode, v.yn); R.tick(); save(); log('yn:' + v.yn); return; }
      if (b.hasAttribute('data-n')) { v.n = +b.getAttribute('data-n'); [].forEach.call(SH.querySelectorAll('.pr-n10'), function (x) { var on = +x.getAttribute('data-n') === v.n; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', String(on)); }); R.tick(); save(); log('n:' + v.n); return; }
      if (b.hasAttribute('data-pick')) { pick(b.getAttribute('data-pick')); return; }
      if (b.hasAttribute('data-kc')) { v.kc = b.getAttribute('data-kc'); save(); R.tick(); log('kc:' + v.kc); [].forEach.call(SH.querySelectorAll('[data-kc]'), function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); }); setTimeout(function () { navTo(I + 1); }, 260); return; }
      if (b.hasAttribute('data-nav')) { var n = document.getElementById('prnote'); if (n) { v.note = n.value.trim(); } save(); R.tick(); navTo(I + (b.getAttribute('data-nav') === 'next' ? 1 : -1)); return; }
    };
    var note = document.getElementById('prnote');
    if (note) {
      var fit = function () { note.style.height = 'auto'; note.style.height = Math.min(96, note.scrollHeight) + 'px'; };
      note.addEventListener('input', function () { ans().note = note.value.trim(); save(); fit(); }); fit();
    }
    if (KEEP) { return; }
    /* drag the sheet down to peek at the live screen; let go and it comes back, or past a third it closes */
    var y0 = null;
    SH.onpointerdown = function (e) { if (e.target.closest('button,textarea,input')) { return; } y0 = e.clientY; SH.classList.add('is-drag'); };
    SH.onpointermove = function (e) { if (y0 === null) { return; } SH.style.transform = 'translateY(' + Math.max(0, e.clientY - y0) + 'px)'; };
    SH.onpointerup = SH.onpointercancel = function (e) { if (y0 === null) { return; } var dy = e.clientY - y0; y0 = null; SH.classList.remove('is-drag'); SH.style.transform = ''; if (dy > SH.offsetHeight / 3) { close(); } };
  }
  /* the before, while held: R19's screen where the live one is (under the strip), its label in the strip, on nothing; let go and it's back */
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
    location.href = u + (st != null ? '&rstate=' + st : '') + (sheet ? '&sheet=1' : '');
  }
  function wireBar() {
    document.getElementById('prpill').addEventListener('click', function () { if (KEEP) { return; } if (OPEN) { close(); } else { open(); } });
    var ib = document.getElementById('prinfo'); if (ib) { ib.addEventListener('click', function () { if (OPEN) { close(); } else { open(); } }); }
    var tb = document.getElementById('prtilt'); tb.addEventListener('click', function () { var p = R.askMotion('button'); R.tick(); if (p) { p.then(tiltBtn, tiltBtn); } });
    var mb = document.getElementById('prmenu'); if (mb) { mb.addEventListener('click', function () { openMenu(); }); }
    BAR.querySelector('.pr-bar__r').addEventListener('click', function (e) {
      var o = e.target.closest('.pr-opt__b'); if (o) { var p = o.getAttribute('data-opt'); if (p !== curPick()) { pick(p); } return; }
      var b = e.target.closest('.pr-seg2__b'); if (!b) { return; } var s = +b.getAttribute('data-state'); if (s === curState()) { return; } R.tick(); log('state:' + s); swap(null, s, false);
    });
    var ag = document.getElementById('pragain'); if (ag) { ag.addEventListener('click', function () { R.tick(); log('again'); swap(curPick(), curState(), false); }); }
    var bf = document.getElementById('prbefore'); if (bf) { holdBefore(bf); }
    tiltBtn();
  }
  R.load().then(function (rj) {
    RJ = rj; IT = rj.items[I]; if (!IT) { return; }
    KEEP = IT.kind === 'keep'; html.classList.toggle('pr-keep', KEEP);
    ST = R.read(rj.round); ST.i = I; R.write(rj.round, ST);
    BAR = document.createElement('div'); BAR.className = 'pr-bar'; BAR.id = 'prbar'; BAR.innerHTML = barHTML(false); document.body.appendChild(BAR);
    SH = document.createElement('section'); SH.className = 'pr-sheet' + (KEEP ? ' pr-kbar' : ''); SH.setAttribute('role', 'dialog'); SH.setAttribute('aria-labelledby', 'prq'); SH.hidden = true; document.body.appendChild(SH);
    var scrim = document.createElement('div'); scrim.className = 'pr-scrim'; scrim.addEventListener('click', close); document.body.appendChild(scrim);
    wireBar();
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (MENU) { openMenu(false); } else if (OPEN) { close(); } } });
    document.addEventListener('pointerdown', function (e) { if (MENU && !e.target.closest('.pr-pop, #prmenu')) { openMenu(false); } }, true);
    window.PR_LIVE = { open: open, close: close, item: IT, index: I, rj: RJ, menu: openMenu };
    R.diag(); wireMotion(); packBar(); if (document.fonts && document.fonts.ready) { document.fonts.ready.then(packBar); }
    log('live:' + IT.id);
    if (KEEP) { open(true); var inset = function () { var hgt = Math.ceil(SH.getBoundingClientRect().height); if (hgt) { html.style.setProperty('--k-safe-b', hgt + 'px'); window.dispatchEvent(new Event('resize')); } }; requestAnimationFrame(inset); setTimeout(inset, 300); }
    else if (qs.get('sheet') === '1') { setTimeout(function () { open(true); }, 30); }
  }).catch(function (e) { window.PR_ERR = String(e); });

  /* ---------- 20b: a screen from the Screens tab: only the way back and its name; nothing to rate ---------- */
  function peekBar() {
    html.classList.add('pr-live');
    var bar = document.createElement('div'); bar.className = 'pr-bar'; bar.id = 'prbar';
    bar.innerHTML = '<div class="pr-bar__r"><a class="pr-pill pr-back" href="/rate/?tab=screens"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Screens</b></a><button type="button" class="pr-chip2 pr-tilt" id="prtilt" hidden>Turn on tilt</button></div>';
    document.body.appendChild(bar);
    var D = window.DeviceOrientationEvent, ask = !!(D && typeof D.requestPermission === 'function'), tb = document.getElementById('prtilt'), paint = function () { tb.hidden = !ask || R.motion() === 'granted'; };
    if (ask) { R.feedTilt(); tb.addEventListener('click', function () { var p = R.askMotion('peek'); R.tick(); if (p) { p.then(paint, paint); } }); } paint(); R.diag();
  }
  /* ---------- 20b: the phone on the Mac ---------- */
  function inDesk() {
    html.classList.add('pr-desk');
    var up = null; try { up = window.parent !== window && window.parent.PR_KEY ? window.parent : null; } catch (e) {}
    if (up) { document.addEventListener('keydown', function (e) { up.PR_KEY(e); }); document.addEventListener('pointerdown', function () { if (up.PR_USED) { up.PR_USED(); } }, true); }
    /* the pointer tilts the water: still in the middle third, up to about 15° at the edges, level again when it leaves or while dragging */
    var K = window.R12 && window.R12.kit, T = K && K.T, to = 0, run = false, down = false;
    function step() { T.g += (to - T.g) * 0.14; if (to === 0 && Math.abs(T.g) < 0.004) { T.g = 0; T.on = false; run = false; return; } requestAnimationFrame(step); }
    function lean(v) { if (!T || matchMedia('(prefers-reduced-motion: reduce)').matches) { return; } to = v; if (!run && v !== 0) { run = true; T.on = true; requestAnimationFrame(step); } }
    document.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || down) { return; } var u = e.clientX / innerWidth * 2 - 1, k = Math.max(0, Math.abs(u) - 0.34) / 0.66; lean((u < 0 ? -1 : 1) * k * 0.26); }, { passive: true, capture: true });
    html.addEventListener('mouseleave', function () { lean(0); });
    /* the mouse drags a list the way a finger does, wherever the browser would have scrolled for a finger (touch-action), with a little glide */
    var g = null;
    function scroller(el, ax) { for (; el && el !== document.documentElement; el = el.parentElement) { var c = getComputedStyle(el), ta = c.touchAction; if (ta === 'none' || (ta !== 'auto' && ta !== 'manipulation' && ta.indexOf(ax === 'y' ? 'pan-y' : 'pan-x') < 0)) { return null; } if (ax === 'y' ? /auto|scroll/.test(c.overflowY) && el.scrollHeight > el.clientHeight + 1 : /auto|scroll/.test(c.overflowX) && el.scrollWidth > el.clientWidth + 1) { return el; } } return null; }
    document.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button) { return; } down = true; lean(0); if (g && g.raf) { cancelAnimationFrame(g.raf); }
      g = e.target.closest('input,textarea,select,[role="slider"]') ? null : { x: e.clientX, y: e.clientY, t: e.target, on: null, v: 0, l: 0, at: e.timeStamp };
    }, true);
    document.addEventListener('pointermove', function (e) {
      if (!g || !down || e.pointerType !== 'mouse') { return; }
      if (g.on === null) {
        var dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.abs(dx) < 6 && Math.abs(dy) < 6) { return; }
        g.ax = Math.abs(dy) >= Math.abs(dx) ? 'y' : 'x'; g.on = scroller(g.t, g.ax) || false; g.l = g.ax === 'y' ? e.clientY : e.clientX; if (!g.on) { return; }
      }
      if (!g.on) { return; } var p = g.ax === 'y' ? e.clientY : e.clientX, d = p - g.l, dt = Math.max(1, e.timeStamp - g.at); g.l = p; g.at = e.timeStamp; g.v = 0.7 * d / dt + 0.3 * g.v; g.on[g.ax === 'y' ? 'scrollTop' : 'scrollLeft'] -= d;
    }, true);
    var end = function (e) {
      down = false; if (!g || !g.on || (e.pointerType && e.pointerType !== 'mouse')) { g = null; return; } var h = g;
      /* a drag isn't a tap on what it started from */
      var eat = function (c) { c.stopPropagation(); c.preventDefault(); }; window.addEventListener('click', eat, { capture: true, once: true }); setTimeout(function () { window.removeEventListener('click', eat, true); }, 60);
      var last = performance.now(), glide = function (n) { var dt = Math.min(32, n - last); last = n; h.v *= Math.pow(0.996, dt); if (Math.abs(h.v) < 0.03) { return; } h.on[h.ax === 'y' ? 'scrollTop' : 'scrollLeft'] -= h.v * dt; h.raf = requestAnimationFrame(glide); }; if (e.timeStamp - h.at < 60) { h.raf = requestAnimationFrame(glide); }
    };
    document.addEventListener('pointerup', end, true); document.addEventListener('pointercancel', end, true);
    document.addEventListener('dragstart', function (e) { e.preventDefault(); });
    window.PR_INDESK = { T: T };
  }
})();
