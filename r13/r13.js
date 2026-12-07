/* Round 13 · the pool page. Loaded after r12.js (which keeps Home, Fill the card and the landing as R12 A).
   ?opt=a  The rim on top: a light header, faces float on a water band (rings = what each added), a friend cannonballs in;
           Drippy is the composer button; approval is a card in the stream (hold your face, your ring fills); stickers from a tray fly onto the photo.
   ?opt=b  The pool at your thumb: the water sits at the bottom with the balance and Add; a friend's drop falls from their face in the stream
           all the way down; Drippy floats on the water as a pill; approval rises out of the water (hold the button, it fills); double-tap a photo to stick.
   ?opt=c  The waterline: a slim header with a thin line of water; pull it down (or money moving opens it) to see the pool; Drippy's pill shows
           only when it has something; approval in the pill (hold your face, it fills with water); throw stickers onto the photo.
   Deep links: &r13=friend|spend|drippy|approve|stickers. Names, photos, places and amounts are examples. */
(function () {
  'use strict';
  var html = document.documentElement, OPT = html.getAttribute('data-r13') || 'a', qs = new URLSearchParams(location.search);
  var X, S, D, K, fmt, calm = false, KT;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function img(id, cls) { return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + D.people[id].face + '" alt="' + esc(D.people[id].name) + '" draggable="false">'; }
  function nm(id) { return D.people[id].name; }
  function pc() { var s = $('#s-pool'); return (s && getComputedStyle(s).getPropertyValue('--t-pool').trim()) || '#D93042'; }
  function pid() { return S.pool || 'fd'; }
  function share(id) { return (KT.CONTR[id] || 0) / KT.totalC(pid()); }
  function fill() { return Math.min(1, S.bal[pid()] / KT.MARK[pid()]); }

  /* ---------- Example data for this round ---------- */
  var STK = [['W', 'sun'], ['elite', 'red'], ['so back', 'sky'], ['say less', 'ink'], ['need this', 'white']];
  var PLACED = { m1: [['leo', 'elite', 'red', 76, 15, 7], ['jo', 'W', 'sun', 16, 60, -8]], m4: [['maya', 'so back', 'sky', 70, 18, 6]] };
  var RX = { m1: ['leo', 'jo', 'maya', 'sam', 'ana', 'you'], m4: ['maya', 'leo', 'ana'] };
  var LAST = 'W', HINT = false;
  var ORDER = ['maya', 'you', 'leo', 'ana', 'jo', 'sam'], NEED = 3;
  var AP = { on: false, done: false, ok: { maya: 1 } };
  var TANK = { open: false };

  /* ---------- Shared header bits ---------- */
  function cardBtn(p) { return '<button class="r13-card" data-t="card">' + K.icon('card') + '<span>•• ' + D.cards[p].last4 + '</span></button>'; }
  function back() { return '<button class="p8-back" data-back>' + K.icon('back') + '<span>Pools</span></button>'; }
  function ringed(id, cls) { return '<span class="' + cls + '" data-who="' + id + '">' + KT.ringSVG(share(id)) + img(id) + '</span>'; }
  function floats(p) { return D.pool(p).members.map(function (id) { return ringed(id, 'r13-f'); }).join(''); }
  function setRings(host) { $$('[data-who]', host).forEach(function (e) { KT.setRing(e, share(e.getAttribute('data-who'))); }); }
  function slope(L, x) { return Math.atan2(L.sy(Math.min(L.W, x + 6)) - L.sy(Math.max(0, x - 6)), 12); }

  /* things that float: each frame they sit on the surface at their x */
  function floatOn(host, L, items) {
    KT.anim(function () {
      if (!host.isConnected) { return false; }
      if (!L.W) { return true; }
      items().forEach(function (f) {
        var x = f._x(L.W), y = L.sy(x) + (f._jy || 0) + (f._dy || 0), a = slope(L, x) * 0.7;
        f.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + a.toFixed(3) + 'rad)';
      });
      return true;
    });
  }

  /* ---------- A · the rim on top ---------- */
  function lvA() { return 0.24 + 0.38 * fill(); }
  function headA(h, p) {
    var P = D.pool(p);
    h.innerHTML = '<div class="r13-top">' + back() + cardBtn(p) + '</div>' +
      '<div class="r13-id"><div class="r13-id__l"><h1 class="r13-n">' + esc(P.name) + '</h1><p class="r13-plan">' + esc(X.R.plan[p]) + '</p></div><div class="r13-id__r"><span class="k-money r13-bal" id="pbal">' + fmt(S.bal[p]) + '</span><span class="r13-sub r13-sub--a" id="r13cnt">' + KT.added(p) + '</span></div></div>' +
      '<div class="r13-band" id="r13band">' + floats(p) + '</div>';
    var band = $('#r13band', h), fs = $$('.r13-f', band), n = fs.length;
    fs.forEach(function (f, i) { f._x = function (W) { return 30 + i * (W - 60) / (n - 1); }; });
    band._L = KT.Liquid(band, { color: pc(), level: lvA(), ds: 0.8, sp: 0.75 });
    floatOn(band, band._L, function () { return fs; });
    if (!calm) { band._L.slosh(26); }
  }

  /* ---------- B · the pool at your thumb ---------- */
  function surfB() { return 38 - 16 * fill(); }
  function headB(h, p) {
    var P = D.pool(p);
    h.innerHTML = '<div class="r13-top">' + back() + '<button class="r13-who" data-t="members" aria-label="Who’s in">' + P.members.map(function (id) { return ringed(id, 'r13-wf'); }).join('') + '</button></div>' +
      '<div class="r13-id r13-id--b"><div class="r13-id__l"><h1 class="r13-n">' + esc(P.name) + '</h1><p class="r13-plan">' + esc(X.R.plan[p]) + '</p></div></div>';
  }
  function dockB(sec, p) {
    var comp = $('#ccomp', sec); if (!comp || comp.parentNode.classList.contains('r13-dock')) { return; }
    var d = document.createElement('div'); d.className = 'r13-dock'; d.id = 'r13dock';
    d.innerHTML = '<div class="r13-money"><div class="r13-money__l"><span class="k-money r13-bal r13-bal--w" id="pbal">' + fmt(S.bal[p]) + '</span><span class="r13-sub"><span id="r13cnt">' + KT.added(p) + '</span> · <button class="r13-sub__c" data-t="card">•• ' + D.cards[p].last4 + '</button></span></div>' +
      '<button class="r13-add" data-add="' + p + '">' + K.icon('plus') + '<span>Add</span></button></div>' +
      '<button class="r13-dpill" id="r13dp" aria-label="Ask Drippy"><img src="' + D.drippyImg + '" alt="">Drippy</button>';
    comp.parentNode.insertBefore(d, comp); d.appendChild(comp);
    var L = d._L = KT.Liquid(d, { color: pc(), level: 0.8, ds: 0.85, sp: 0.8, rate: 2 });
    var fit = function () { var H = d.getBoundingClientRect().height; if (H) { L.tg = 1 - surfB() / H; if (!d._lv) { L.lv = L.tg; d._lv = 1; } } };
    fit(); requestAnimationFrame(fit); d._fit = fit;
    var dp = $('#r13dp', d); dp._x = function (W) { return W - 82; }; dp._dy = -2;
    floatOn(d, L, function () { return [dp]; });
    if (!calm) { L.slosh(22); }
  }

  /* ---------- C · the waterline you pull down ---------- */
  var TH = 210, TC = 18;
  function lvC() { return 0.16 + 0.46 * fill(); }
  function headC(h, p) {
    var P = D.pool(p);
    h.innerHTML = '<div class="r13-top r13-top--c">' + back() + '<span class="k-money r13-bal r13-bal--c" id="pbal">' + fmt(S.bal[p]) + '</span></div>' +
      '<div class="r13-id r13-id--c"><div class="r13-id__l"><h1 class="r13-n r13-n--c">' + esc(P.name) + '</h1><p class="r13-plan">' + esc(X.R.plan[p]) + '</p></div><span class="r13-sub r13-sub--c" id="r13cnt">' + KT.added(p) + '</span></div>' +
      '<div class="r13-tank' + (TANK.open ? ' is-open' : '') + '" id="r13tank" style="height:' + (TANK.open ? TH : TC) + 'px" role="button" aria-label="Open the pool" tabindex="0">' +
        '<div class="r13-rim">' + P.members.map(function (id) { return ringed(id, 'r13-rf'); }).join('') + '</div>' +
        '<div class="r13-mark" id="r13mark"><span>Sunset look at ' + fmt(KT.MARK[p]) + '</span></div>' +
        '<div class="r13-tin"><span class="r13-tin__t" id="r13tin">' + tinText(p) + '</span>' + cardBtn(p) + '</div>' +
        '<i class="r13-grab" aria-hidden="true"></i></div>';
    var t = $('#r13tank', h);
    t._L = KT.Liquid(t, { color: pc(), level: lvC(), ds: 0.8, sp: 0.8 });
    placeMark(t);
    if (!calm) { t._L.slosh(16); }
    dragTank(t);
  }
  function tinText(p) { var left = KT.MARK[p] - S.bal[p]; return left > 0 ? fmt(left) + ' to the Sunset look' : 'Sunset is ready to peel'; }
  function placeMark(t) { var m = $('#r13mark', t); if (m) { m.style.bottom = (0.16 + 0.46 * 1) * 100 + '%'; } }
  function setTank(open, now) {
    var t = $('#r13tank'); if (!t) { return; }
    TANK.open = open; t.classList.toggle('is-open', open);
    var h0 = t.getBoundingClientRect().height, h1 = open ? TH : TC;
    if (now || calm) { t.style.height = h1 + 'px'; return; }
    KT.spring({ x0: h0, x1: h1, k: 190, c: 20, eps: 0.4, veps: 8, set: function (v) { t.style.height = v.toFixed(1) + 'px'; } });
    KT.tick(true);
  }
  function dragTank(t) {
    var d = null;
    t.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) { return; } d = { y: e.clientY, h: t.getBoundingClientRect().height, moved: false }; try { t.setPointerCapture(e.pointerId); } catch (er) {} });
    t.addEventListener('pointermove', function (e) {
      if (!d) { return; } var dy = e.clientY - d.y; if (Math.abs(dy) > 4) { d.moved = true; }
      var h = d.h + dy; h = h > TH ? TH + (h - TH) * 0.25 : h < TC ? TC : h; t.style.height = h + 'px'; t.classList.toggle('is-open', h > TC + 30);
    });
    var up = function () { if (!d) { return; } var h = t.getBoundingClientRect().height, was = d; d = null; if (!was.moved) { setTank(!TANK.open); return; } setTank(h > (TANK.open ? TH - 60 : TC + 60)); };
    t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up);
  }

  /* ---------- Decorate the page whenever the app renders it ---------- */
  function deco() {
    var sec = $('#s-pool'), h = sec && $('.p10-ch', sec); if (!h) { return; }
    var p = pid();
    if (!h._r13) {
      h._r13 = 1; h.classList.add('r13-h');
      if (OPT === 'a') { headA(h, p); } else if (OPT === 'b') { headB(h, p); } else { headC(h, p); }
    }
    if (OPT === 'b') { dockB(sec, p); }
    if (OPT === 'c') { cpill(sec); }
    var dbtn = $('.p10-dbtn', sec); if (dbtn && OPT !== 'a') { dbtn.remove(); }
    var inp = $('#cin', sec); if (inp && OPT === 'c' && !inp._r13) { inp._r13 = 1; inp.placeholder = 'Message · @Drippy to ask'; }
    if (OPT === 'b') { var ad = $('.p10-add', sec); if (ad) { ad.remove(); } }
    moments(sec);
    var apEl = $('#r13ap', sec); if (apEl && !apEl._r13) { wireAP(apEl); }
  }

  /* ---------- Money moving: a friend adds or spends ---------- */
  function liq() { var e = OPT === 'a' ? $('#r13band') : OPT === 'b' ? $('#r13dock') : $('#r13tank'); return e && e._L ? e : null; }
  function relevel() {
    var e = liq(); if (!e) { return; }
    if (OPT === 'a') { e._L.tg = lvA(); } else if (OPT === 'b') { e._fit(); } else { e._L.tg = lvC(); var ti = $('#r13tin'); if (ti) { ti.textContent = tinText(pid()); } }
  }
  function moment(p, who, amt, kind, what) {
    S.n = (S.n || 0) + 1;
    var m = { id: 'r13m' + Date.now() + S.n, who: who, kind: kind, amount: amt, what: what, pool: p, when: 'Just now', ago: 'Just now', photo: null, cap: null, react: [], pend: false };
    S.live.unshift(m); return m;
  }
  function post(p, who, amt, kind, what) { return X.pushChat(p, { k: 'm', m: moment(p, who, amt, kind, what) }, true); }
  function credit(p, who, amt) {
    var b0 = S.bal[p]; S.bal[p] += amt; KT.CONTR[who] = (KT.CONTR[who] || 0) + amt;
    relevel(); KT.count($('#pbal'), b0, S.bal[p]);
    setRings($('#s-pool .r13-h')); var c = $('#r13cnt'); if (c) { c.textContent = KT.added(p); }
  }
  function debit(p, amt) { var b0 = S.bal[p]; S.bal[p] -= amt; relevel(); KT.count($('#pbal'), b0, S.bal[p]); var e = liq(); if (e && !calm) { e._L.slosh(-14); } }
  function ensurePool(fn) {
    if (S.screen === 'pool' && $('#s-pool .r13-h')) { fn(); return; }
    window.P8.showPool('fd'); setTimeout(fn, calm ? 30 : 750);
  }

  /* A: Owen cannonballs: his face jumps out of the water and lands with a splash */
  function friendA() {
    var band = $('#r13band'); if (!band) { return; }
    var L = band._L, p = pid(), who = 'sam', amt = 40, f = $('.r13-f[data-who="' + who + '"]', band);
    if (calm) { credit(p, who, amt); post(p, who, amt, 'add'); return; }
    var vy = -520, y = 0, t0 = 0;
    KT.anim(function (dt) {
      t0 += dt; if (t0 < 0.12) { f._jy = 3 * Math.sin(t0 / 0.12 * Math.PI); return true; }
      vy += 2600 * dt; y += vy * dt; f._jy = y;
      if (y >= 0 && vy > 0) {
        f._jy = 0; var x = f._x(L.W); L.kick(x, 330); L.splash(x, 4, 1.05); KT.thump(); credit(p, who, amt);
        setTimeout(function () { post(p, who, amt, 'add'); }, 380); return false;
      }
      return true;
    });
  }
  /* B: Owen's add posts in the stream, then a drop falls from his face, all the way down into the water at your thumb */
  function friendB() {
    var p = pid(), who = 'sam', amt = 40, el = post(p, who, amt, 'add');
    var d = $('#r13dock'); if (!d) { return; }
    if (calm || !el) { credit(p, who, amt); return; }
    setTimeout(function () {
      var av = $('.k-av', el) || el, r = av.getBoundingClientRect();
      fall(r.left + r.width / 2, r.bottom - 4, d, function () { KT.thump(); credit(p, who, amt); });
    }, 700);
  }
  function fall(x, y, host, hit) {
    var L = host._L, dr = document.createElement('div'); dr.className = 'r13-fall';
    dr.innerHTML = '<svg viewBox="-11 -16 22 32" aria-hidden="true"><path d="M0,-14 C4,-6 9,-1 9,5 A9,9 0 0 1 -9,5 C-9,-1 -4,-6 0,-14 Z" fill="' + pc() + '"/></svg>';
    document.body.appendChild(dr);
    var vy = 0, sc = 0, hang = 0, hr = host.getBoundingClientRect();
    KT.anim(function (dt) {
      if (sc < 1) { sc = Math.min(1, sc + dt / 0.3); hang = 0; } else if (hang < 0.08) { hang += dt; if (hang >= 0.08) { KT.tick(); } } else { vy += 2600 * dt; y += vy * dt; }
      hr = host.getBoundingClientRect();
      var sy = hr.top + L.sy(x - hr.left);
      dr.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (y + 12 * sc).toFixed(1) + 'px,0) scale(' + sc.toFixed(2) + ',' + (sc * (1 + Math.min(0.25, vy / 6000))).toFixed(2) + ')';
      if (y >= sy) { dr.remove(); L.kick(x - hr.left, 300); L.splash(x - hr.left, 4, 1.1); hit(); return false; }
      return true;
    });
  }
  /* C: the waterline opens by itself, a drop falls from Owen's face on the rim, then it closes */
  function friendC() {
    var p = pid(), who = 'sam', amt = 40, t = $('#r13tank'); if (!t) { return; }
    if (calm) { credit(p, who, amt); post(p, who, amt, 'add'); return; }
    var wasOpen = TANK.open; setTank(true);
    setTimeout(function () {
      var f = $('.r13-rf[data-who="' + who + '"]', t), fr = f.getBoundingClientRect(), tr = t.getBoundingClientRect();
      f.classList.remove('is-hop'); void f.offsetWidth; f.classList.add('is-hop');
      setTimeout(function () {
        t._L.drop(fr.left + fr.width / 2 - tr.left, fr.bottom - tr.top - 4, function () {
          KT.thump(); credit(p, who, amt);
          setTimeout(function () { post(p, who, amt, 'add'); }, 300);
          if (!wasOpen) { setTimeout(function () { setTank(false); }, 1900); }
        });
      }, 180);
    }, 560);
  }
  function friend() { ensurePool(function () { ({ a: friendA, b: friendB, c: friendC })[OPT](); }); }
  /* A friend spends: the level drops, the moment posts */
  function spend() {
    ensurePool(function () {
      var p = pid(), go = function () { debit(p, 36); KT.tick(true); setTimeout(function () { post(p, 'ana', 36, 'spend', 'the Uber'); }, calm ? 0 : 420); };
      if (OPT === 'c' && !TANK.open) { setTank(true); setTimeout(function () { go(); setTimeout(function () { setTank(false); }, 2000); }, calm ? 0 : 560); } else { go(); }
    });
  }

  /* ---------- Drippy ---------- */
  var ASKS = ['Find a table for 6 on Friday at 8', 'Remind everyone it’s at 8', 'What’s left in the pool?'];
  /* B: the pill floats on the water; tap it and Drippy's card rises out of the pool */
  function rise(inner, cls) {
    var sec = $('#s-pool'), d = $('#r13dock'); if (!sec || !d) { return null; }
    sink(true);
    var c = document.createElement('div'); c.className = 'r13-rise ' + (cls || ''); c.id = 'r13rise';
    c.innerHTML = '<button class="r13-x" data-r13x aria-label="Close">' + K.icon('close') + '</button>' + inner;
    sec.appendChild(c);
    var dr = d.getBoundingClientRect(), sr = sec.getBoundingClientRect();
    c.style.bottom = (sr.bottom - dr.top - 4) + 'px';
    var H = c.getBoundingClientRect().height + 30;
    if (calm) { c.style.transform = 'none'; return c; }
    KT.spring({ x0: H, x1: 0, k: 170, c: 17, eps: 0.4, veps: 8, set: function (v) { c.style.transform = 'translateY(' + v.toFixed(1) + 'px)'; c.style.clipPath = 'inset(0 0 ' + Math.max(0, v).toFixed(1) + 'px 0 round 24px)'; } });
    d._L.kick(d.getBoundingClientRect().width / 2, -160); KT.tick(true);
    return c;
  }
  function sink(now) {
    var c = $('#r13rise'); if (!c) { return; }
    if (now || calm) { c.remove(); return; }
    var H = c.getBoundingClientRect().height + 30;
    KT.spring({ x0: 0, x1: H, k: 200, c: 24, eps: 1, veps: 20, set: function (v) { c.style.transform = 'translateY(' + v.toFixed(1) + 'px)'; c.style.clipPath = 'inset(0 0 ' + Math.max(0, v).toFixed(1) + 'px 0 round 24px)'; }, done: function () { c.remove(); var d = $('#r13dock'); if (d) { d._L.kick(d.getBoundingClientRect().width / 2, 140); } } });
  }
  function drippyB() {
    rise('<p class="r13-rise__h"><img src="' + D.drippyImg + '" alt="">Drippy <span>· everyone sees the answer</span></p>' +
      ASKS.map(function (a) { return '<button class="r13-ask" data-r13ask="' + esc(a) + '">' + esc(a) + '</button>'; }).join(''), 'r13-rise--asks');
  }
  /* C: Drippy's pill shows only when it has something for the group */
  function cpill(sec) {
    var comp = $('#ccomp', sec); if (!comp || $('#r13cp', comp)) { return; }
    var t = AP.done ? '<b>Table held</b> · Seoul Garden, Friday 8 pm' : '<b>Seoul Garden won</b> · hold the table?';
    comp.insertAdjacentHTML('afterbegin', '<div class="r13-cp' + (AP.done ? ' is-done' : '') + '" id="r13cp"><button class="r13-cp__b" data-r13cp><img src="' + D.drippyImg + '" alt=""><span>' + t + '</span>' + (AP.done ? '' : K.icon('chev', 'r13-cp__c')) + '</button></div>');
  }
  function drippy() {
    ensurePool(function () {
      if (OPT === 'a') { var b = $('#s-pool .p10-dbtn'); if (b) { b.click(); } }
      else if (OPT === 'b') { drippyB(); }
      else { var cp = $('#r13cp'); if (cp) { cp.classList.remove('is-pulse'); void cp.offsetWidth; cp.classList.add('is-pulse'); KT.tick(true); } }
    });
  }

  /* ---------- Hold to approve ---------- */
  function okCount() { return ORDER.filter(function (id) { return AP.ok[id]; }).length; }
  function apStatus() {
    if (AP.paid) { return 'Paid · $60 from the pool’s card'; }
    if (AP.done) { return okCount() + ' of ' + NEED + ' approved'; }
    return OPT === 'b' ? 'Kayla approved · ' + okCount() + ' of ' + NEED : 'Kayla approved · hold your face to approve';
  }
  function apFace(id) {
    var ok = !!AP.ok[id], mode = OPT === 'a' ? 'ring' : OPT === 'b' ? 'tick' : 'fill';
    var inner = mode === 'ring' ? KT.ringSVG(ok ? 1 : 0) : mode === 'fill' ? '<i class="r13-wf__i" style="transform:scaleY(' + (ok ? 1 : 0) + ')"></i>' : '';
    return '<span class="r13-apf r13-apf--' + mode + (ok ? ' is-ok' : '') + (id === 'you' ? ' is-you' : '') + '" data-ap="' + id + '">' + inner + img(id) + (mode === 'tick' ? '<i class="r13-apf__k">' + K.icon('check') + '</i>' : '') + '</span>';
  }
  function apHTML() {
    return '<div class="r13-ap r13-ap--' + OPT + '" id="r13ap"><p class="r13-ap__h"><b>Hold the table at Seoul Garden?</b><span>$60 deposit from the pool’s card · 3 of 6 approve</span></p>' +
      '<div class="r13-ap__f">' + ORDER.map(apFace).join('') + '</div>' +
      (OPT === 'b' ? '<button class="r13-hold" id="r13hold"><span>Hold to approve</span></button>' : '') +
      '<p class="r13-ap__s" id="r13aps">' + apStatus() + '</p></div>';
  }
  function approve() {
    ensurePool(function () {
      if (AP.paid) { AP = { on: false, done: false, ok: { maya: 1 } }; }
      if (OPT === 'a') {
        var el = X.pushChat(pid(), { k: 'html', h: '<div class="p10-row p10-row--dri r13-aprow"><span class="p9-dav p9-dav--s"><img src="' + D.drippyImg + '" alt="Drippy"></span><div class="p10-bw"><p class="p10-nm"><b>Drippy</b></p><div class="p10-bub p10-bub--dri">' + apHTML() + '</div></div></div>' }, true);
        if (el) { wireAP($('#r13ap', el)); }
      } else if (OPT === 'b') { var c = rise(apHTML(), 'r13-rise--ap'); if (c) { wireAP($('#r13ap', c)); } }
      else {
        var cp = $('#r13cp'); if (!cp) { return; }
        cp.classList.add('is-open'); cp.innerHTML = '<button class="r13-x" data-r13x aria-label="Close">' + K.icon('close') + '</button>' + apHTML(); wireAP($('#r13ap', cp));
        X.toEnd(true); KT.tick(true);
      }
    });
  }
  function wireAP(ap) {
    if (!ap || ap._r13) { return; } ap._r13 = 1;
    var you = $('.r13-apf.is-you', ap), tgt = OPT === 'b' ? $('#r13hold', ap) : you; if (!tgt || AP.done) { return; }
    tgt.classList.add('is-holdable');
    var p = 0, down = false, run = false, lastT = 0, L = null;
    if (OPT === 'b') { L = KT.Liquid(tgt, { color: pc(), level: 0, tilt: true, ds: 0.6, sp: 0.5, rate: 14 }); }
    var paint = function () {
      if (OPT === 'a') { KT.setRing(you, p); }
      else if (OPT === 'b') { L.tg = p * 1.04; }
      else { var i = $('.r13-wf__i', you); if (i) { i.style.transform = 'scaleY(' + p.toFixed(3) + ')'; } }
      tgt.style.setProperty('--p', p.toFixed(3));
    };
    var loop = function () {
      if (run) { return; } run = true;
      KT.anim(function (dt) {
        if (!tgt.isConnected) { run = false; return false; }
        p = cl(p + (down ? dt / 0.95 : -dt / 0.4), 0, 1); paint();
        var now = Date.now(); if (down && now - lastT > 150 - 125 * p) { KT.tick(); lastT = now; }
        if (p >= 1) { run = false; done(); return false; }
        if (!down && p <= 0) { run = false; return false; }
        return true;
      });
    };
    tgt.addEventListener('pointerdown', function (e) { if (AP.done) { return; } e.preventDefault(); down = true; try { tgt.setPointerCapture(e.pointerId); } catch (er) {} loop(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { tgt.addEventListener(ev, function () { down = false; }); });
    tgt.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    var done = function () {
      AP.done = true; AP.ok.you = 1; KT.thump(); tgt.classList.remove('is-holdable'); you.classList.add('is-ok');
      if (OPT === 'b') { tgt.classList.add('is-done'); $('span', tgt).textContent = 'You approved'; }
      var st = $('#r13aps', ap); st.textContent = apStatus();
      setTimeout(function () {
        var t = $('.r13-apf[data-ap="leo"]', ap); AP.ok.leo = 1;
        if (t) { t.classList.add('is-ok'); if (OPT === 'a') { var k = 0; KT.anim(function (dt) { k = Math.min(1, k + dt / 0.7); KT.setRing(t, k); return k < 1; }); } else if (OPT === 'c') { var i = $('.r13-wf__i', t); if (i) { i.style.transition = 'transform .7s cubic-bezier(.3,.8,.3,1)'; i.style.transform = 'scaleY(1)'; } } }
        KT.tick(true); st.textContent = 'Tess approved · ' + okCount() + ' of ' + NEED;
        setTimeout(paid, 900);
      }, 800);
    };
    var paid = function () {
      AP.paid = true; var st = $('#r13aps', ap); if (st) { st.textContent = apStatus(); }
      ap.classList.add('is-paid'); debit(pid(), 60); KT.thump();
      setTimeout(function () {
        if (OPT === 'b') { sink(); } else if (OPT === 'c') { var cp = $('#r13cp'); if (cp) { cp.remove(); } cpill($('#s-pool')); }
        X.pushChat(pid(), { k: 'dri', t: 'Table held at Seoul Garden for 6, Friday at 8. $60 deposit paid from the pool’s card.' }, true);
      }, 1100);
    };
  }

  /* ---------- Stickers on moments ---------- */
  function stkHTML(w, s, x, y, r, mine) { return '<span class="r13-stk r13-stk--' + s + (mine ? ' is-mine' : '') + '" style="left:' + x + '%;top:' + y + '%;--r:' + r + 'deg">' + esc(w) + '</span>'; }
  function styleOf(w) { for (var i = 0; i < STK.length; i++) { if (STK[i][0] === w) { return STK[i][1]; } } return 'white'; }
  function rxText(id) {
    var l = RX[id] || []; if (!l.length) { return 'Be the first to react'; }
    var names = l.slice(0, 2).map(nm); return names.join(', ') + (l.length > 2 ? ' and ' + (l.length - 2) + ' more' : '');
  }
  function rxRow(id) {
    var l = RX[id] || [];
    return '<div class="r13-rx" data-r13rx="' + id + '"><span class="r13-rx__f">' + l.slice(0, 3).map(function (w) { return img(w); }).join('') + '</span><span class="r13-rx__t">' + esc(rxText(id)) + '</span>' +
      '<button class="r13-rb" data-r13react="' + id + '" aria-label="React with a sticker">' + K.icon('plus') + '<span>Sticker</span></button></div>';
  }
  function moments(sec) {
    $$('#cstream .k-moment', sec).forEach(function (m) {
      if (m._r13) { return; } var rx = $('.k-reacts', m), ph = $('.k-moment__photo', m); if (!ph || !rx) { return; } m._r13 = 1;
      var id = rx.getAttribute('data-rx'); m.setAttribute('data-r13m', id);
      (PLACED[id] || []).forEach(function (s) { ph.insertAdjacentHTML('beforeend', stkHTML(s[1], s[2], s[3], s[4], s[5], s[0] === 'you')); });
      rx.outerHTML = rxRow(id);
    });
  }
  function addRx(id) { RX[id] = RX[id] || []; if (RX[id].indexOf('you') < 0) { RX[id].unshift('you'); } var r = $('[data-r13rx="' + id + '"]'); if (r) { r.outerHTML = rxRow(id); } }
  function spot(id) {
    var used = PLACED[id] || [], best = null, bd = -1;
    for (var k = 0; k < 14; k++) {
      var x = 16 + Math.random() * 68, y = 12 + Math.random() * 56, d = used.reduce(function (m, s) { return Math.min(m, Math.hypot(s[3] - x, (s[4] - y) * 1.2)); }, 999);
      if (d > bd) { bd = d; best = [x, y]; }
    }
    return best;
  }
  function stick(id, w, x, y, from) {
    var art = $('[data-r13m="' + id + '"]'), ph = art && $('.k-moment__photo', art); if (!ph) { return; }
    PLACED[id] = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === w); });
    var mine = PLACED[id].filter(function (s) { return s[0] === 'you'; }); if (mine.length >= 3) { PLACED[id].splice(PLACED[id].indexOf(mine[0]), 1); var o = $$('.r13-stk.is-mine', ph)[0]; if (o) { o.remove(); } }
    $$('.r13-stk.is-mine', ph).forEach(function (e) { if (e.textContent === w) { e.remove(); } });
    var r = Math.round((Math.random() * 2 - 1) * 9); PLACED[id].push(['you', w, styleOf(w), x, y, r]); LAST = w;
    ph.insertAdjacentHTML('beforeend', stkHTML(w, styleOf(w), x.toFixed(1), y.toFixed(1), r, true));
    var el = ph.lastElementChild;
    if (!calm) {
      var pr = ph.getBoundingClientRect(), ex = pr.left + pr.width * x / 100, ey = pr.top + pr.height * y / 100;
      var dx = from ? from.x - ex : 0, dy = from ? from.y - ey : 0, s0 = from ? 0.8 : 1.7;
      el.style.transition = 'none'; el.style.transform = 'translate(-50%,-50%) translate(' + dx + 'px,' + dy + 'px) rotate(' + (r - 24) + 'deg) scale(' + s0 + ')'; void el.offsetWidth;
      el.style.transition = 'transform ' + (from ? '.5s cubic-bezier(.3,1.35,.45,1)' : '.32s cubic-bezier(.3,1.6,.5,1)');
      el.style.transform = '';
      setTimeout(function () { KT.thump(); el.style.transition = ''; }, from ? 420 : 140);
    } else { KT.tick(true); }
    addRx(id);
  }
  function tray(id) {
    closeTray();
    var art = $('[data-r13m="' + id + '"]'); if (!art) { return; }
    var t = document.createElement('div'); t.className = 'r13-tray r13-tray--' + OPT; t.id = 'r13tray';
    t.innerHTML = '<div class="r13-tray__r">' + STK.map(function (s) { return '<button class="r13-stk r13-stk--' + s[1] + ' r13-ts" data-r13stk="' + esc(s[0]) + '">' + esc(s[0]) + '</button>'; }).join('') + '</div>' +
      '<p class="r13-tray__h">' + (OPT === 'a' ? 'Tap one to stick it on the photo' : OPT === 'b' ? 'Tap one, or double-tap the photo to stick ' + esc(LAST) : 'Throw one onto the photo') + '</p>';
    art.appendChild(t); t._id = id;
    if (!calm) { t.style.transform = 'translateY(10px) scale(.96)'; t.style.opacity = '0'; void t.offsetWidth; t.style.transition = 'transform .3s cubic-bezier(.3,1.3,.5,1), opacity .18s linear'; t.style.transform = ''; t.style.opacity = '1'; }
    if (OPT === 'c') { $$('.r13-ts', t).forEach(throwable); }
    setTimeout(function () { try { t.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); } catch (e) {} }, 60);
    KT.tick();
  }
  function closeTray() { var t = $('#r13tray'); if (t) { t.remove(); } }
  /* C: drag a sticker out of the tray and throw it; it bounces off the photo's edges and sticks where it stops */
  function throwable(b) {
    var g = null;
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); var r = b.getBoundingClientRect();
      var cl2 = document.createElement('span'); cl2.className = b.className.replace('r13-ts', '') + ' r13-drag'; cl2.textContent = b.textContent; document.body.appendChild(cl2);
      g = { el: cl2, ox: e.clientX - r.left - r.width / 2, oy: e.clientY - r.top - r.height / 2, x: e.clientX, y: e.clientY, vx: 0, vy: 0, t: performance.now(), w: b.getAttribute('data-r13stk') };
      move(e.clientX, e.clientY); try { b.setPointerCapture(e.pointerId); } catch (er) {} KT.tick();
    });
    var move = function (x, y) { var now = performance.now(), dt = Math.max(8, now - g.t) / 1000; g.vx = g.vx * 0.4 + (x - g.x) / dt * 0.6; g.vy = g.vy * 0.4 + (y - g.y) / dt * 0.6; g.x = x; g.y = y; g.t = now; g.el.style.transform = 'translate(' + (x - g.ox) + 'px,' + (y - g.oy) + 'px) translate(-50%,-50%) rotate(' + cl(g.vx / 60, -25, 25) + 'deg)'; };
    b.addEventListener('pointermove', function (e) { if (g) { move(e.clientX, e.clientY); } });
    var up = function () {
      if (!g) { return; } var G0 = g; g = null;
      var id = $('#r13tray') && $('#r13tray')._id, art = $('[data-r13m="' + id + '"]'), ph = art && $('.k-moment__photo', art);
      if (!ph) { G0.el.remove(); return; }
      var pr = ph.getBoundingClientRect(), x = G0.x - G0.ox, y = G0.y - G0.oy, vx = cl(G0.vx, -2400, 2400), vy = cl(G0.vy, -2400, 2400), a = 0, va = vx / 8, hw = 40, hh = 18, t = 0;
      if (Math.hypot(vx, vy) < 120 && !(x > pr.left && x < pr.right && y > pr.top && y < pr.bottom)) { G0.el.remove(); return; }
      KT.anim(function (dt) {
        t += dt; x += vx * dt; y += vy * dt; a += va * dt; vx *= Math.pow(0.015, dt); vy *= Math.pow(0.015, dt); va *= Math.pow(0.05, dt);
        if (x < pr.left + hw) { x = pr.left + hw; vx = Math.abs(vx) * 0.55; KT.tick(); } if (x > pr.right - hw) { x = pr.right - hw; vx = -Math.abs(vx) * 0.55; KT.tick(); }
        if (y < pr.top + hh) { y = pr.top + hh; vy = Math.abs(vy) * 0.55; KT.tick(); } if (y > pr.bottom - hh) { y = pr.bottom - hh; vy = -Math.abs(vy) * 0.55; KT.tick(); }
        G0.el.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%) rotate(' + cl(a, -30, 30) + 'deg)';
        if ((Math.hypot(vx, vy) < 70 && t > 0.12) || t > 1.1) {
          G0.el.remove(); pr = ph.getBoundingClientRect(); closeTray();
          stick(id, G0.w, cl((x - pr.left) / pr.width * 100, 10, 90), cl((y - pr.top) / pr.height * 100, 8, 92), null); return false;
        }
        return true;
      });
    };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  }
  /* B: double-tap a photo to stick your last sticker where your finger is */
  var lastTap = { t: 0, x: 0, y: 0 };
  document.addEventListener('pointerup', function (e) {
    if (OPT !== 'b') { return; }
    var ph = e.target.closest && e.target.closest('#s-pool .k-moment__photo'); if (!ph) { return; }
    var now = Date.now(), near = Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40;
    if (now - lastTap.t < 320 && near) {
      var art = ph.closest('[data-r13m]'), pr = ph.getBoundingClientRect(); lastTap.t = 0;
      if (art) { stick(art.getAttribute('data-r13m'), LAST, cl((e.clientX - pr.left) / pr.width * 100, 10, 90), cl((e.clientY - pr.top) / pr.height * 100, 8, 92), null); }
      return;
    }
    lastTap = { t: now, x: e.clientX, y: e.clientY };
  });
  function stickers() {
    ensurePool(function () {
      var art = $('#s-pool [data-r13m="m1"]'); if (!art) { return; }
      art.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
      setTimeout(function () { tray('m1'); }, calm ? 0 : 450);
    });
  }

  /* ---------- Clicks ---------- */
  document.addEventListener('click', function (e) {
    if (!e.target.closest || e.target.closest('.r12-hz')) { return; } /* the haptic tick's hidden switch */
    var t = e.target.closest && e.target.closest('[data-r13react],[data-r13stk],[data-r13x],[data-r13ask],[data-r13cp],#r13dp');
    if (!t) { if (!(e.target.closest && e.target.closest('#r13tray'))) { closeTray(); } return; }
    e.preventDefault(); e.stopPropagation();
    if (t.id === 'r13dp') { drippyB(); return; }
    if (t.hasAttribute('data-r13react')) { var id = t.getAttribute('data-r13react'); if ($('#r13tray') && $('#r13tray')._id === id) { closeTray(); } else { tray(id); } return; }
    if (t.hasAttribute('data-r13stk')) {
      if (OPT === 'c') { return; }
      var tr = $('#r13tray'), r = t.getBoundingClientRect(), sp = spot(tr._id); closeTray();
      stick(tr._id, t.getAttribute('data-r13stk'), sp[0], sp[1], { x: r.left + r.width / 2, y: r.top + r.height / 2 }); return;
    }
    if (t.hasAttribute('data-r13x')) { if (OPT === 'b') { sink(); } else { var cp = $('#r13cp'); if (cp) { cp.remove(); cpill($('#s-pool')); } } return; }
    if (t.hasAttribute('data-r13ask')) { var q = t.getAttribute('data-r13ask'); sink(); setTimeout(function () { X.sendChat(pid(), '@Drippy ' + q); }, calm ? 0 : 260); return; }
    if (t.hasAttribute('data-r13cp')) { if (!AP.done) { approve(); } }
  }, true);

  /* ---------- Wiring ---------- */
  window.R13 = { opt: OPT, friend: friend, spend: spend, drippy: drippy, approve: approve, stickers: stickers, tank: function (o) { setTank(o !== false); } };
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.P8 || !window.P8.x || !window.R12) { return; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; fmt = X.fmt; calm = X.calm; KT = window.R12.kit;
    html.classList.add('r13');
    var sec = document.getElementById('s-pool'), busy = false;
    new MutationObserver(function () { if (busy) { return; } busy = true; try { deco(); } finally { busy = false; } }).observe(sec, { childList: true, subtree: true });
    deco();
    window.addEventListener('resize', function () { var d = $('#r13dock'); if (d && d._fit) { d._fit(); } });
    var r = qs.get('r13'), go = { friend: friend, spend: spend, drippy: drippy, approve: approve, stickers: stickers }[r];
    if (go) { setTimeout(go, calm ? 0 : 900); }
    if (qs.get('tank') === '1') { setTimeout(function () { setTank(true, true); }, 50); }
  });
})();
