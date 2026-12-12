/* Round 15 · the card. Loaded after r13c.js (it uses R14's water engine and the Pool page's R13B).
   The card screen is a sheet over the Pool page (R14 option 2's sheet, locked), reached from the Pool page header's card button with
   Card present (R14 option 1, kept: the card rides a beat ahead of the sheet on one spring, ω 21, ζ 0.8, its water lagging behind).
   The card is the covered card (fill-card, locked R14) at Home's proportion, 350 × 221. Three options differ in what the screen is built on:
     ?opt=1 Wallet: the card and your spends (Apple Wallet's Apple Card screen [a0767397], its ••• menu [4c236223], Card Information [717476ca])
     ?opt=2 Cash App: the card and its controls (Cash App's card tab [c9368d84] [0a8698a2]; Revolut's details on the card [97998372]; iOS Settings rows)
     ?opt=3 Everyone's cards: who can use it is the screen (Apple Wallet's stacked passes; Pool's own Home stack, locked R11)
   Shared: Show card details (Apple Wallet's Card Information behind Face ID [717476ca]; Revolut prints the details on the card and toasts
   "Card number copied" [97998372] [74f597f0]); Freeze (Cash App's lock [9142bf33], Revolut's Freeze [0566b7f8]; Pool's own: the water
   freezes); Who can use it; and a tap becomes a moment (an iOS notification banner, the snap, your moment rises, the water lowers).
   Deep links: ?opt=N&s=card&p=fd (Card present) · &still=1 settled · &r15=details|freeze|people|friend on the card ·
   &r15=tap (a tap at Seoul Garden) · &r15=nophoto (the same, posted without a photo).
   Names, photos, places, card numbers and amounts are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var OPT = ['1', '2', '3'].indexOf(qs.get('opt')) >= 0 ? qs.get('opt') : '1';
  var X, S, D, K, KT, fmt, calm = false, still = false, reduced = false, ready = false, TICKS = 0;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function cssv(n) { return getComputedStyle(html).getPropertyValue(n).trim(); }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12 || !window.R14 || !window.R13B) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; fmt = X.fmt; calm = X.calm; KT = window.R12.kit; still = !!K.still; reduced = calm && !still; ready = true;
    html.classList.add('r15'); html.setAttribute('data-card', OPT);
    grain();
    return true;
  }
  function sec(n) { return document.getElementById('s-' + n); }
  /* the ice's faint fine grain: sparse white specks on a 96pt tile (seeded, the same every time), drawn once */
  function grain() {
    try {
      var c = document.createElement('canvas'); c.width = c.height = 192; var x = c.getContext('2d'), sd = 77;
      var r = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
      for (var i = 0; i < 900; i++) { x.fillStyle = 'rgba(255,255,255,' + (0.05 + r() * 0.14).toFixed(3) + ')'; var z = r() < 0.85 ? 1 : 2; x.fillRect(Math.floor(r() * 192), Math.floor(r() * 192), z, z); }
      html.style.setProperty('--r15-grain', 'url(' + c.toDataURL('image/png') + ')');
    } catch (e) {}
  }
  /* haptics: R12's tick (the iOS switch trick) and thump. The trick clicks a hidden switch, which can take focus; focus is put back where it
     was, so a keyboard or screen reader user never loses their place */
  function keepFocus(fn) {
    var a = document.activeElement; fn();
    var n = document.activeElement; if (a && a !== n && n && n.closest && n.closest('.r12-hz') && a.isConnected) { a.focus({ preventScroll: true }); }
  }
  function tick(strong) { TICKS += 1; keepFocus(function () { KT.tick(!!strong); }); }
  function thump() { TICKS += 2; tick(true); setTimeout(function () { keepFocus(function () { KT.tick(true); }); }, 90); }
  function hx(h) { var n = parseInt(String(h).replace('#', ''), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(a, b, w) { var x = hx(a), y = hx(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * w).toString(16)).slice(-2); }).join(''); }
  /* the interface curve (DESIGN.md: ease-out cubic-bezier(.2,.9,.25,1)), solved for the frame loop so the sheet and the card share one clock */
  function bez(u) {
    if (u <= 0) { return 0; } if (u >= 1) { return 1; }
    var x1 = 0.2, y1 = 0.9, x2 = 0.25, y2 = 1, t = u;
    var cx = function (s) { return 3 * x1 * s * (1 - s) * (1 - s) + 3 * x2 * s * s * (1 - s) + s * s * s; };
    var cy = function (s) { return 3 * y1 * s * (1 - s) * (1 - s) + 3 * y2 * s * s * (1 - s) + s * s * s; };
    for (var i = 0; i < 12; i++) { var e = cx(t) - u, d = (cx(t + 1e-4) - cx(t - 1e-4)) / 2e-4; if (Math.abs(e) < 1e-5 || !d) { break; } t = cl(t - e / d, 0, 1); }
    return cy(t);
  }
  /* a frame-loop tween (so the judge's paused clock steps it): dur in seconds, ease, set(v), done */
  function tween(dur, set, done, ease) {
    if (calm || dur <= 0) { set(1); if (done) { done(); } return; }
    var t = 0; ease = ease || bez;
    KT.anim(function (dt) { t += dt; var u = cl(t / dur, 0, 1); set(ease(u)); if (u >= 1) { if (done) { done(); } return false; } return true; });
  }
  /* a pause on the frame loop (demo pacing keeps its time under reduced motion; only the judge's stills skip it) */
  function wait(ms, fn) { if (still) { fn(); return; } var t = 0; KT.anim(function (dt) { t += dt * 1000; if (t >= ms) { fn(); return false; } return true; }); }

  /* ---------- Example data ---------- */
  var ME = { name: 'Jordan', l4: '2048', num: '4242 8150 3378 2048', exp: '08/29', cvc: '314' };
  /* everyone in the Pool has their own card (the pitch: "each member gets a virtual card to spend from the pool"); last 4s are examples */
  var CARDS = [['you', '2048'], ['maya', '7319'], ['ana', '5502'], ['jo', '8846'], ['sam', '1190'], ['leo', '3627']];
  var L4 = {}; CARDS.forEach(function (c) { L4[c[0]] = c[1]; });
  /* each friend's latest spend with their card (examples); Owen hasn't tapped yet */
  var LATEST = { maya: { amt: 62, at: 'Smoke & Co', say: 'paid at Smoke & Co', when: 'Last Fri · 8:40 pm', photo: null },
                 ana: { amt: 86, at: 'hot pot', say: 'spent on hot pot', when: 'Today · 7:42 pm', photo: 'hotpot' }, /* her existing moment, m1 */
                 jo: { amt: 24, at: 'Dessert run', say: 'paid for the dessert run', when: 'Last Fri · 10:05 pm', photo: null },
                 sam: null,
                 leo: { amt: 38, at: 'Taco night', say: 'paid for taco night', when: 'Nov 28 · 9:10 pm', photo: 'flash' } };
  var SPENDS = [{ id: 'sg', at: 'Seoul Garden', when: 'Fri · 9:12 pm', amt: 64, photo: 'hotpot' },
                { id: 'pho', at: 'Pho 88', when: 'Nov 28 · 8:40 pm', amt: 54, icon: 'bowl' },
                { id: 'cm', at: 'Corner market', when: 'Nov 24 · 6:15 pm', amt: 31, icon: 'bag' }];
  var DRIPPY_LINE = 'Drippy pays with a one-time card when you all approve.';
  var RULE = 'Anyone can tap up to $100. Over that, 2 people hold to approve.';
  var FROZEN_LINE = 'Frozen. Your card won’t work until you unfreeze it. Friends’ cards still work.';
  var SPEND = { amt: 64, at: 'Seoul Garden' }; /* fix pass 1: $64, so it never reads as Nia's $86 hot pot */

  var ICON = {
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    dots: '<circle cx="5.5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    eyeoff: '<path d="M4 4l16 16"/><path d="M9.9 5.8A10.4 10.4 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-3 3.8M6.6 7.4A17.4 17.4 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.6 9.6 0 0 0 4.2-.9"/><path d="M10 10.1a2.8 2.8 0 0 0 3.9 3.9"/>',
    /* a plain line snowflake: three spokes with a small V near each end */
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.7 4.6L12 6.4l2.3-1.8M9.7 19.4L12 17.6l2.3 1.8M4.6 10.4l2.8-.3-1-2.6M19.4 13.6l-2.8.3 1 2.6M4.6 13.6l2.8.3-1 2.6M19.4 10.4l-2.8-.3 1-2.6"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.6"/><path d="M15.5 8.5V6.6a2.1 2.1 0 0 0-2.1-2.1H6.6a2.1 2.1 0 0 0-2.1 2.1v6.8a2.1 2.1 0 0 0 2.1 2.1h1.9"/>',
    people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.7-3 2.9-4.8 5.5-4.8s4.8 1.8 5.5 4.8"/><path d="M15.2 5.6a3.2 3.2 0 0 1 0 5.8M17.2 14.4c1.7.6 2.9 2.2 3.3 4.6"/>',
    wallet: '<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10h17"/><path d="M6.5 6l9-2.5"/><circle cx="16.3" cy="14.4" r="1" fill="currentColor" stroke="none"/>',
    tap: '<path d="M8.5 8.2a5 5 0 0 1 0 7.6M11.8 6a8.2 8.2 0 0 1 0 12M15.1 3.8a11.4 11.4 0 0 1 0 16.4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    bowl: '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M9 7.5c0-1.4 1-1.4 1-2.8M13 7.5c0-1.4 1-1.4 1-2.8"/>',
    bag: '<path d="M5.5 8.5h13l-1 11a1.5 1.5 0 0 1-1.5 1.4H8a1.5 1.5 0 0 1-1.5-1.4z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    chev: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    number: '<rect x="2.8" y="5.5" width="18.4" height="13" rx="3"/><path d="M6.5 13.5h1.5M10 13.5h1.5M13.5 13.5h1.5M17 13.5h.5"/>'
  };
  function ic(n, cls) { return '<svg class="r15-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICON[n] || '') + '</svg>'; }
  function nm(id) { return id === 'you' ? 'You' : D.people[id].name; }
  function face(id) { return D.people[id].face; }
  function money(n, sign) { return (sign ? '<span class="b-sg' + (sign < 0 ? ' is-minus' : '') + '">' + (sign > 0 ? '+' : '\u2212') + '</span>' : '') + fmt(n); }
  function lastLine(id) { var l = LATEST[id]; return l ? '−' + fmt(l.amt) + ' · ' + l.at.charAt(0).toUpperCase() + l.at.slice(1) : 'No taps yet'; }

  /* =====================================================================================================================================
     The covered card. R14's water engine fills the whole card, the surface 28pt above the top, so no waterline crosses the words. At rest it
     is still; tilt the phone hard and the surface peeks in at the high corner (the Pool's photo shows above it), then hides as you level it.
     Card present lets the water lag behind the card's acceleration (a damped offset, as in R14 option 1), so the surface dips into view at the
     top for a moment. Freeze stills the water and grows frost from the four edges inward.
     ===================================================================================================================================== */
  /* Fix pass 1: the card is a physical card (the float shadow, a 1px inner top edge at white 16%, the water deepening to red 3 at the
     bottom as on Home's front card, the Pool's photo faintly through it); the tilt peek is capped at about 20pt so it stays in the corner,
     clear of the words (heavier water and a lower tilt gain, so a hard tilt barely overshoots its level) */
  /* Lock (12 Dec): his notes, "have the level go lower when the phone tilts because only the edges is too little of a gap" and "make it more
     obvious that the liquid is being frozen".
     TILT: at rest the card stays covered (locked). Tilting drops the level as well as sloping the surface: a real gap opens at the top, growing
     with the tilt to a third of the card's height at a hard tilt (25°), and the Pool's cover photo shows in it at full strength under Home's top
     scrim. The slope is kept gentle (about ±20pt across the card at 25°), so the line stays clear of the words. Level the phone and the water
     flows back up and covers the card with one slosh (a spring, ζ 0.55). The same rule runs in Card present and in the Pay presentment.
     FREEZE: the water slows and stops mid-wave, frost crystals grow in from the edges and corners and meet in the middle, the water behind them
     turns to a frosted pane, the words turn ink as the ice reaches them. Frozen, nothing moves: a tilted card stays slanted. */
  var OVER = 28, LAGK = 0.2, SPR = 0.0016, SLOSH = 0.55, TILTK = 0.24, DAMP = 3.2, HARD = 0.436; /* HARD: 25° in radians */
  function Covered(el) {
    var sea = $('.r15-card__sea', el), W = el.offsetWidth || 350, H = el.offsetHeight || 221;
    var red = cssv('--color-red') || '#d93042', red3 = cssv('--color-red-3') || '#730816';
    var C = { el: el, W: W, H: H, lag: 0, lagV: 0, acc: 0, frozen: false, ice: false, drop: 0, dropV: 0, dip: 0, dipV: 0, spent: 0 };
    var F = C.F = window.R14.Fluid(sea, { manual: true, cls: 'r15-fl', color: red, deep: red3, line: 'rgba(255,255,255,.62)', lineW: 1.2, c: 430, damp: DAMP,
      tiltK: TILTK, depth: H + OVER, swell: 2.2, swellS: 0.55, amb: 1 });
    var o = F.o, base = { swell: 2.2, tiltK: TILTK, amb: 1, damp: DAMP };
    el.classList.add('is-live'); el._c = C;
    var ice = C.ice3 = Ice(el, W, H);
    /* the gap the tilt asks for: 0 level, a third of the card at 25° and past it */
    C.want = function () { var T = KT.T; if (!T.on || calm) { return 0; } var k = cl(Math.abs(T.g) / HARD, 0, 1); return k * (OVER + H / 3); };
    C.frame = function (dt) {
      if (!el.isConnected) { return false; }
      /* ice doesn't move: frozen, the water is not stepped at all, so it holds the shape it froze in (a slant included) */
      if (C.ice) { if (!F.N) { F.step(0); } return true; }
      if (dt) {
        /* the card accelerating: the water lags (a damped offset driven by the acceleration), then catches up and sloshes */
        if (C.acc) { C.lagV += (-260 * C.lag - 14 * C.lagV - C.acc * LAGK) * dt; F.spread(C.acc * SPR * dt); C.lag += C.lagV * dt; C.acc = 0; }
        else if (C.lag || C.lagV) { C.lagV += (-260 * C.lag - 14 * C.lagV) * dt; C.lag += C.lagV * dt; if (Math.abs(C.lag) < 0.02 && Math.abs(C.lagV) < 0.2) { C.lag = C.lagV = 0; } }
        /* the tilt's level: a spring with one slosh when it comes back (ω 8, ζ 0.55); the press dip on freeze: a quicker one */
        var tg = C.want(), w = 8, z = 0.55;
        for (var i = 0, h = dt / 4; i < 4; i++) { C.dropV += (w * w * (tg - C.drop) - 2 * z * w * C.dropV) * h; C.drop += C.dropV * h; C.dipV += (-170 * C.dip - C.dipK * C.dipV) * h; C.dip += C.dipV * h; }
        if (calm) { C.drop = tg; C.dropV = 0; C.dip = 0; C.dipV = 0; }
      }
      F.lv = F.tg = H + OVER + C.lag - C.drop - C.dip - C.spent;
      F.step(dt);
      return true;
    };
    C.dipK = 9;
    /* the highest point of the surface, in card points (negative: above the top, so the card is covered); and over a span */
    C.surface = function () { var m = -1e9; for (var x = 0; x <= F.W; x += 5) { m = Math.max(m, F.sy(x)); } return m; };
    C.surfaceIn = function (a, b) { var m = -1e9; for (var x = a; x <= b; x += 2) { m = Math.max(m, F.sy(x)); } return m; };
    /* the gap: how far the surface sits under the card's top, the mean across the card and the least */
    C.gap = function () { var s = 0, n = 0, lo = 1e9; for (var x = 2; x <= F.W - 2; x += 4) { var y = Math.max(0, F.sy(x)); s += y; n++; lo = Math.min(lo, y); } return { mean: s / n, min: lo }; };
    /* money left the card (the Pay presentment): the level drops by 0.3pt a dollar with one slosh */
    C.spend = function (pt) { C.spent += pt; if (!calm) { C.dipV += 420; F.shove(-170); } };
    C.freeze = function (on, done, instant) {
      if (C.frozen === on) { if (done) { done(); } return; }
      C.frozen = on;
      if (instant) { C.ice = on; ice.set(on ? 1 : 0); if (done) { done(); } return; }
      if (calm) {
        /* reduced motion: frozen appears in place, a 200ms crossfade of the ice; no fronts, no slosh */
        C.ice = on; ice.cut(on, done); if (on) { thump(); } else { tick(); }
        return;
      }
      if (on) {
        /* 1 · the water slows and stops: a small slosh from the press (the surface moves, a small gap opens like the tilt), then the motion
           damps out fast and the surface stops mid-wave, holding that shape */
        C.dipV += 1050; F.shove(-260); C.dipK = 9;
        tween(0.26, function (k) { o.swell = base.swell * (1 - k); F.damp = base.damp + 14 * k * k; C.dipK = 9 + 30 * k; }, function () { C.ice = true; }, function (u) { return u; });
        /* 2–4 · crystals grow in from the edges and corners and meet in the middle; behind them the water turns to a frosted pane and the
           words turn ink as the ice reaches them; ticks as the ice advances, one firm haptic when it closes (about 1.4s in all) */
        var lastT = 0;
        wait(300, function () {
          tween(1.05, function (k) { ice.set(k); if (k - lastT > 0.12 && k < 0.98) { lastT = k; tick(); } }, function () { thump(); if (done) { done(); } }, function (u) { return 1 - Math.pow(1 - u, 1.6); });
        });
      } else {
        /* unfreeze: the ice melts from the middle out (the pane and the crystals recede to the edges and vanish), the words go back to white,
           then the water moves again with one slosh; a soft haptic */
        tween(0.7, function (k) { ice.set(1 - k); }, function () {
          C.ice = false; o.swell = base.swell; F.damp = base.damp; C.dipK = 9; tick();
          var tb = 0; KT.anim(function (dt) { tb += dt; var u = tb / 0.32; o.bias = u < 1 ? SLOSH * Math.sin(Math.PI * u) : 0; return u < 1; });
          if (done) { done(); }
        }, function (u) { return u * u * (3 - 2 * u); });
      }
    };
    KT.anim(C.frame);
    return C;
  }

  /* The ice. Three layers over the water, all driven by one front f (pt in from the card's edge; 0 = no ice, FMAX = closed in the middle):
     - frost crystals (a canvas at 2x): fine, branching fronts, feathery like frost on a window, grown procedurally from a fixed seed (the same
       every time) along all four edges and thicker at the corners. A stem grows inward from the edge with a slight curve; side branches leave it
       at about 60° and branch once more, each shorter. A stroke appears when the front passes its distance from the edge: white 65% at the front,
       settling to 26% behind it, so the pattern stays faintly visible on the frosted pane;
     - the frosted pane (.r15-ice): a 6px backdrop blur and a pale icy veil (white cooled a little toward the Pool's tint), with a faint fine grain,
       masked to the region the front has passed (feathered 14pt). Like frost on glass it is thicker near the edges (55%) than in the middle (32%);
     - the words: an ink copy of the card face, revealed with the front (a wipe from the top edge down over the top row, from the bottom edge up
       over the bottom row), never a fade. Measured: white can't keep 4.5:1 on the pane; ink keeps 4.9:1 and more. */
  var FMAX = 146;
  function Ice(el, W, H) {
    var R = 22, w = Math.round(W), h = Math.round(H), dpr = Math.min(2, window.devicePixelRatio || 1);
    var seed = 20261212; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var pane = $('.r15-ice', el), xc = $('.r15-xtal', el), mc = $('.r15-frost', el), ink = $('.r15-inkface', el);
    var tops = $$('.r15-face', el).filter(function (e) { return !e.closest('.r15-inkface'); })[0], bots = $$('.r15-card__b', el).filter(function (e) { return !e.closest('.r15-inkface'); })[0];
    var inkTop = $('.r15-face', ink), inkBot = $('.r15-card__b', ink);
    mc.width = w; mc.height = h; xc.width = Math.round(w * dpr); xc.height = Math.round(h * dpr);
    var mx = mc.getContext('2d'), img = mx.createImageData(w, h), px = img.data, N = w * h, d = new Float32Array(N), prof = new Float32Array(N), i, x, y;
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        i = y * w + x; var X0 = x + 0.5, Y0 = y + 0.5;
        var qx = Math.max(R - X0, X0 - (W - R), 0), qy = Math.max(R - Y0, Y0 - (H - R), 0);
        d[i] = qx > 0 && qy > 0 ? R - Math.hypot(qx, qy) : Math.min(X0, W - X0, Y0, H - Y0);
        var t = cl((d[i] - 30) / 70, 0, 1); t = t * t * (3 - 2 * t);
        prof[i] = (0.40 + 0.15 * (1 - t)) / 0.55; /* the pane's whiteness, relative to its 55% colour: a little thicker at the edges */
        px[i * 4] = 255; px[i * 4 + 1] = 255; px[i * 4 + 2] = 255; px[i * 4 + 3] = 0;
      }
    }
    /* the crystals, from a fixed seed */
    var SEG = []; /* [x0, y0, x1, y1, arc distance from the edge at the start, at the end, width] */
    /* a feather of frost: a stem that curves a little, with short side branches every 2.5–4pt on alternating sides, leaning forward (50–60°)
       and shortening toward the tip; the longer side branches carry a few tiny ones of their own */
    function grow(x0, y0, ang, len, a0, lvl, wid) {
      var step = lvl ? 2.6 : 3.2, n = Math.max(1, Math.round(len / step)), cx = x0, cy = y0, a = a0, curve = (rnd() - 0.5) * (lvl ? 0.03 : 0.045);
      var nextB = 1.5 + rnd() * 2.5, side = rnd() < 0.5 ? -1 : 1;
      for (var k = 0; k < n; k++) {
        ang += curve + (rnd() - 0.5) * (lvl ? 0.1 : 0.12);
        var nx = cx + Math.cos(ang) * step, ny = cy + Math.sin(ang) * step;
        if (nx < 1 || ny < 1 || nx > W - 1 || ny > H - 1) { break; }
        SEG.push([cx, cy, nx, ny, a, a + step, wid]); cx = nx; cy = ny; a += step;
        if (lvl < 2) {
          nextB -= step;
          if (nextB <= 0) {
            nextB = (lvl ? 2.6 : 2.4) + rnd() * (lvl ? 2.4 : 1.8); side = -side;
            var rest = 1 - k / n, bl = len * (lvl ? 0.32 : 0.26) * (0.25 + 0.75 * rest) * (0.6 + rnd() * 0.5);
            if (bl > 2.2) { grow(cx, cy, ang + side * (0.88 + rnd() * 0.18), bl, a, lvl + 1, wid * 0.7); }
          }
        }
      }
    }
    var e, n2, pos;
    /* along each edge: stems every 13–24pt, growing inward ±25°; deeper ones reach the middle */
    [[0, 0, W, 0, Math.PI / 2], [0, H, W, H, -Math.PI / 2], [0, 0, 0, H, 0], [W, 0, W, H, Math.PI]].forEach(function (ed) {
      var L = Math.hypot(ed[2] - ed[0], ed[3] - ed[1]), p = 6 + rnd() * 10;
      while (p < L - 6) {
        var u = p / L, sx = ed[0] + (ed[2] - ed[0]) * u, sy = ed[1] + (ed[3] - ed[1]) * u;
        var near = Math.min(Math.hypot(sx, sy), Math.hypot(W - sx, sy), Math.hypot(sx, H - sy), Math.hypot(W - sx, H - sy));
        var horiz = Math.abs(Math.sin(ed[4])) > 0.5; /* stems from the top and bottom edges reach further: they meet in the middle */
        if (near > R * 1.4) { grow(sx + Math.cos(ed[4]) * 1.5, sy + Math.sin(ed[4]) * 1.5, ed[4] + (rnd() - 0.5) * 1.1, horiz ? 40 + rnd() * 80 : 26 + rnd() * rnd() * 100, 0, 0, 0.75 + rnd() * 0.25); }
        p += 16 + rnd() * 16;
      }
    });
    /* the corners: denser, fanning inward */
    [[R * 0.45, R * 0.45, Math.PI / 4], [W - R * 0.45, R * 0.45, 3 * Math.PI / 4], [R * 0.45, H - R * 0.45, -Math.PI / 4], [W - R * 0.45, H - R * 0.45, -3 * Math.PI / 4]].forEach(function (c) {
      for (e = 0; e < 4; e++) { grow(c[0], c[1], c[2] + (e - 1.5) * 0.38 + (rnd() - 0.5) * 0.2, 46 + rnd() * 60, 0, 0, 0.85); }
    });
    var xx = xc.getContext('2d'); xx.setTransform(dpr, 0, 0, dpr, 0, 0); xx.lineCap = 'round';
    /* the pane's front follows the crystals: the distance it compares is displaced by a slow seeded noise (±9pt, 70pt cells), so it comes in
       as frost does, not as a rectangle; feathered over 22pt */
    var G = function (cell) { var gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2, g = new Float32Array(gw * gh); for (var k2 = 0; k2 < g.length; k2++) { g[k2] = rnd() * 2 - 1; } return { g: g, gw: gw, c: cell }; };
    var smp = function (Gr, X1, Y1) { var u = X1 / Gr.c, v = Y1 / Gr.c, i0 = Math.floor(u), j0 = Math.floor(v), fu = u - i0, fv = v - j0; fu = fu * fu * (3 - 2 * fu); fv = fv * fv * (3 - 2 * fv);
      var a1 = Gr.g[j0 * Gr.gw + i0], b1 = Gr.g[j0 * Gr.gw + i0 + 1], c1 = Gr.g[(j0 + 1) * Gr.gw + i0], d1 = Gr.g[(j0 + 1) * Gr.gw + i0 + 1]; return a1 + (b1 - a1) * fu + (c1 - a1) * fv + (a1 - b1 - c1 + d1) * fu * fv; };
    var gN = G(70); for (i = 0; i < N; i++) { d[i] = Math.max(0, d[i] + 9 * smp(gN, (i % w) + 0.5, Math.floor(i / w) + 0.5) * cl(d[i] / 12, 0, 1)); }
    var cur = -1;
    function maskAt(f) {
      for (var j = 0; j < N; j++) {
        var dj = d[j], a = 0;
        if (f > 0) { var u2 = cl((f - dj) / 22, 0, 1); a = u2 * u2 * (3 - 2 * u2) * prof[j]; }
        px[j * 4 + 3] = Math.round(a * 255);
      }
      mx.putImageData(img, 0, 0);
      var url = 'url(' + mc.toDataURL('image/png') + ')';
      pane.style.webkitMaskImage = url; pane.style.maskImage = url;
    }
    function crystals(f) {
      xx.clearRect(0, 0, w, h); if (f <= 0) { return; }
      /* three passes by age: the newest strokes (at the front) brightest */
      var B = [[], [], []], k;
      for (k = 0; k < SEG.length; k++) {
        var sg = SEG[k]; if (sg[4] >= f) { continue; }
        var age = f - sg[5], b = age < 6 ? 0 : age < 18 ? 1 : 2; B[b].push(sg);
      }
      [[0.7, 1], [0.46, 0.95], [0.24, 0.9]].forEach(function (st, bi) {
        if (!B[bi].length) { return; }
        xx.strokeStyle = 'rgba(255,255,255,' + st[0] + ')';
        var byW = {};
        B[bi].forEach(function (sg) { var key = Math.round(sg[6] * st[1] * 10); (byW[key] = byW[key] || []).push(sg); });
        Object.keys(byW).forEach(function (key) {
          xx.lineWidth = key / 10; xx.beginPath();
          byW[key].forEach(function (sg) {
            var t2 = sg[5] > f ? (f - sg[4]) / (sg[5] - sg[4]) : 1;
            xx.moveTo(sg[0], sg[1]); xx.lineTo(sg[0] + (sg[2] - sg[0]) * t2, sg[1] + (sg[3] - sg[1]) * t2);
          });
          xx.stroke();
        });
      });
    }
    /* the words: ink as the front passes them (the top row from the top edge down, the bottom row from the bottom edge up) */
    function words(f) {
      var on = f > 0;
      ink.style.visibility = on ? 'visible' : 'hidden';
      if (!on) { tops.style.clipPath = ''; bots.style.clipPath = ''; return; }
      var tr = { t: tops.offsetTop, h: tops.offsetHeight }, br = { t: bots.offsetTop, h: bots.offsetHeight };
      var tIn = cl(f - tr.t, 0, tr.h), bIn = cl(f - (H - br.t - br.h), 0, br.h);
      inkTop.style.clipPath = 'inset(-4px -4px ' + (tr.h - tIn + (tIn >= tr.h ? -4 : 0)) + 'px -4px)';
      tops.style.clipPath = 'inset(' + (tIn >= tr.h ? tr.h + 4 : tIn) + 'px -4px -4px -4px)';
      inkBot.style.clipPath = 'inset(' + (br.h - bIn + (bIn >= br.h ? -4 : 0)) + 'px -4px -4px -4px)';
      bots.style.clipPath = 'inset(-4px -4px ' + (bIn >= br.h ? br.h + 4 : bIn) + 'px -4px)';
    }
    var I = {
      f: 0,
      /* k: 0 → 1, the front from the edges to the middle */
      set: function (k) {
        k = cl(k, 0, 1); if (Math.abs(k - cur) < 1e-4) { return; } cur = k; var f = k * FMAX; I.f = f;
        pane.style.opacity = ''; xc.style.opacity = ''; ink.style.opacity = '';
        pane.style.visibility = f > 0 ? 'visible' : 'hidden'; el.classList.toggle('is-frozen', k >= 1); el.classList.toggle('is-icing', f > 0);
        maskAt(f); crystals(f); words(f);
      },
      /* reduced motion: the whole ice as a 200ms crossfade; the words switch at the midpoint (a cut, never a fade on red) */
      cut: function (on, done) {
        I.set(1); var t = 0, layers = [pane, xc]; layers.forEach(function (l) { l.style.opacity = on ? '0' : '1'; });
        if (on) { ink.style.visibility = 'hidden'; tops.style.clipPath = ''; bots.style.clipPath = ''; }
        var fin = function () { if (!on) { I.set(0); } else { words(FMAX); } if (done) { done(); } };
        if (still) { layers.forEach(function (l) { l.style.opacity = on ? '1' : '0'; }); fin(); return; }
        KT.anim(function (dt) {
          t += dt; var u = Math.min(1, t / 0.2), v = on ? u : 1 - u;
          layers.forEach(function (l) { l.style.opacity = v.toFixed(3); });
          if (u >= 0.5 && !I._sw) { I._sw = 1; if (on) { words(FMAX); } else { ink.style.visibility = 'hidden'; tops.style.clipPath = ''; bots.style.clipPath = ''; } }
          if (u >= 1) { I._sw = 0; fin(); return false; }
          return true;
        });
      },
      segments: function () { return SEG.length; }
    };
    return I;
  }

  /* ---------- The card face (fix pass 1: one layout on every card): the Pool's name top left, "Pool" top right (Titan One, the card
     wordmark; the logo itself is never redrawn), the holder bottom left, the last four bottom right. Your card is the Pool's water with white
     words; a friend's card (option 3) is the Pool's tint with ink words. In the stack, a card behind shows its strip instead: the face, the
     name and (friends) the latest spend. The balance is on the screen, not the card. ---------- */
  function fidHTML(cls) {
    return '<svg class="' + (cls || 'r15-fid') + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<path class="r15-fid__c" pathLength="1" d="M4 20V12a8 8 0 0 1 8-8h8"/><path class="r15-fid__c" pathLength="1" d="M44 4h8a8 8 0 0 1 8 8v8"/>' +
      '<path class="r15-fid__c" pathLength="1" d="M60 44v8a8 8 0 0 1-8 8h-8"/><path class="r15-fid__c" pathLength="1" d="M20 60h-8a8 8 0 0 1-8-8v-8"/>' +
      '<path class="r15-fid__f" pathLength="1" d="M22 23v5"/><path class="r15-fid__f" pathLength="1" d="M42 23v5"/><path class="r15-fid__f" pathLength="1" d="M33 23v11h-2.6"/>' +
      '<path class="r15-fid__f" pathLength="1" d="M23.5 42.5c4.8 4.4 12.2 4.4 17 0"/><path class="r15-fid__k" pathLength="1" d="M20 33.5l8.5 8.5L45 25"/></svg>';
  }
  function detHTML() {
    return '<span class="r15-det" id="r15det"><button type="button" class="r15-num" data-r15="copy" aria-label="Copy card number, ' + ME.num + '"><span>' + ME.num + '</span>' + ic('copy') + '</button>' +
      '<span class="r15-exp"><span>Exp ' + ME.exp + '</span><span>CVC ' + ME.cvc + '</span></span></span>';
  }
  /* the covered water (as it rests: the Pool's red deepening to red 3, the cover photo faintly through it) and the card face in white words */
  function waterFace(who) {
    var P = D.pool('fd'), me = who === 'you', l4 = me ? ME.l4 : L4[who];
    var holder = me ? '<span>' + ME.name + '</span>' : '<span class="r15-fr r15-fr--b"><img src="' + face(who) + '" alt="" draggable="false"><span>' + esc(nm(who)) + '</span></span>';
    return '<span class="r15-card__t r15-face"><b>' + esc(P.name) + '</b><span class="r15-wm">Pool</span></span>' +
      '<span class="r15-card__b">' + holder + '<span class="r15-l4"><span aria-hidden="true">•• ' + l4 + '</span><span class="p8-sr">card ending ' + l4 + '</span></span></span>';
  }
  function mulHTML() { return '<span class="r15-card__mul" aria-hidden="true"><img src="' + D.photos.hotpot + '" alt="" draggable="false"></span>'; }
  /* a strip (a card behind in option 3's stack): on the Pool's tint, ink words: the face, the name, the latest spend */
  function stripHTML(who) {
    return '<span class="r15-card__t r15-strip"><span class="r15-fr"><img src="' + face(who) + '" alt="" draggable="false"><b>' + esc(nm(who)) + '</b></span>' +
      (who === 'you' ? '' : '<span class="r15-last">' + esc(lastLine(who)) + '</span>') + '</span>';
  }
  /* final polish: the card in front is always the covered water card in your face layout (one Pool, one colour); the tint is only for the
     strips behind. Your card drops into a tint strip reading "You" (the tint wipes down over it, the water draining); a friend's card fills
     with the water as it comes forward (the water wipes up). */
  function cardHTML(who, hit) {
    var me = who === 'you', l4 = me ? ME.l4 : L4[who];
    if (me) {
      /* the photo under the water carries Home's top scrim (it shows in the tilt's gap); over the water: the frosted pane, the crystals, and an
         ink copy of the face that the ice reveals */
      return '<div class="r15-card is-me" data-who="you">' +
        '<span class="r15-card__ph" aria-hidden="true"><img src="' + D.photos.hotpot + '" alt="" draggable="false"><span class="r15-scrim"></span></span><span class="r15-card__sea" aria-hidden="true"></span>' +
        mulHTML() + '<span class="r15-ice" aria-hidden="true"></span><canvas class="r15-xtal" aria-hidden="true"></canvas><canvas class="r15-frost" aria-hidden="true"></canvas>' +
        waterFace('you') + '<span class="r15-inkface" aria-hidden="true">' + waterFace('you').replace(/<span class="p8-sr">[^<]*<\/span>/g, '') + '</span>' + detHTML() + fidHTML() +
        (hit ? '<span class="r15-cov" aria-hidden="true">' + stripHTML('you') + '</span><button type="button" class="r15-hit" data-r15="front" data-who="you" aria-label="Bring your card back to the front"></button>' : '') +
        '</div>';
    }
    return '<div class="r15-card is-tint" data-who="' + who + '"><span class="p8-sr">' + esc(nm(who)) + '’s card, ending ' + l4 + '</span>' +
      '<span aria-hidden="true">' + stripHTML(who) + '</span>' +
      '<span class="r15-water" aria-hidden="true">' + mulHTML() + waterFace(who) + '</span>' +
      '<button type="button" class="r15-hit" data-r15="front" data-who="' + who + '" aria-label="Bring ' + esc(nm(who)) + '’s card forward. ' + esc(lastLine(who).replace('−', 'Spent ')) + '"></button></div>';
  }
  function balHTML(ex) {
    return '<p class="r15-bal"><span class="k-money" id="r15bal">' + fmt(S.bal.fd) + '</span><span class="r15-bal__in">in ' + esc(D.pool('fd').name) + '</span>' + (ex ? '<span class="r15-ex">Example</span>' : '') + '</p>' +
      '<p class="r15-frz" id="r15frz"' + (FZ.on ? '' : ' hidden') + '>' + FROZEN_LINE + '</p>';
  }

  /* =====================================================================================================================================
     Sheets: the locked R14 sheet, as a <dialog> opened with show() and the page behind made inert (not showModal(): the prototype's rating
     panel has to stay reachable over it; Modern Web Guidance · dialog). A second sheet (who can use it) stacks over the first.
     ===================================================================================================================================== */
  var STACK = [];
  function top() { return STACK[STACK.length - 1] || null; }
  function openSheet(o) {
    var app = document.getElementById('app'), ps = sec('pool'), under = top(), tb = document.getElementById('tabbar');
    var el = document.createElement('dialog'); el.className = 'r15-sheet ' + (o.cls || '');
    if (o.labelledby) { el.setAttribute('aria-labelledby', o.labelledby); } else { el.setAttribute('aria-label', o.label); }
    el.innerHTML = '<span class="r15-grab" aria-hidden="true"></span>' + o.html + '<p class="r15-toast" role="status" aria-live="polite"></p><p class="p8-sr r15-live" role="status"></p><span class="r15-dim" aria-hidden="true"></span>';
    X.paint(el, 'fd');
    var veil = document.createElement('div'); veil.className = 'r15-veil'; veil.setAttribute('aria-hidden', 'true');
    var z = 80 + STACK.length * 2; veil.style.zIndex = z - 1; el.style.zIndex = z;
    app.appendChild(veil); app.appendChild(el);
    var SH = { el: el, veil: veil, under: under, o: o, was: o.from || document.activeElement };
    veil.addEventListener('click', function () { if (top() === SH) { closeSheet(SH); } });
    el.show(); STACK.push(SH);
    if (under) { under.el.inert = true; under.el.style.transform = ''; under.el.classList.add('is-under'); }
    else {
      [ps, tb].forEach(function (e) { if (e) { e.inert = true; } });
      ps.classList.add('r14-back'); app.classList.add('r14-behind');
      /* the tall card sheet: the page steps back with its top 12pt above the sheet's, so a sliver of it shows (an iOS page sheet); the short
         sheets keep R14's origin at the bottom, so the Pool's header stays in view above them */
      if (o.tall) { var t0 = el.offsetTop || 24; ps.style.transformOrigin = '50% ' + Math.round(Math.max(0, t0 - 12) / 0.06) + 'px'; } else { ps.style.transformOrigin = ''; }
      if (calm) { ps.style.transition = 'none'; }
    }
    dragSheet(SH);
    return SH;
  }
  /* the sheet comes up (240ms ease-out); the page behind steps back with it */
  function riseSheet(SH, done) {
    var el = SH.el, ps = sec('pool');
    var back = function () { if (!SH.under) { ps.classList.add('is-back'); } };
    if (calm) { el.classList.add('is-up'); el.style.transform = 'none'; back(); if (done) { done(); } return; }
    var h = el.offsetHeight; el.style.transform = 'translateY(' + h + 'px)';
    requestAnimationFrame(back);
    tween(0.24, function (k) { el.style.transform = 'translateY(' + (h * (1 - k)).toFixed(2) + 'px)'; }, function () { el.classList.add('is-up'); el.style.transform = 'none'; if (done) { done(); } });
  }
  function closeSheet(SH, after, quick, keepBack) {
    var i = STACK.indexOf(SH); if (i < 0) { return; }
    STACK.splice(i, 1);
    var el = SH.el, ps = sec('pool'), tb = document.getElementById('tabbar'), app = document.getElementById('app');
    if (SH.o.onClose) { SH.o.onClose(); }
    SH.veil.remove(); el.inert = true;
    if (SH.under) { SH.under.el.inert = false; SH.under.el.classList.remove('is-under'); }
    else if (!keepBack) { ps.classList.remove('is-back'); [ps, tb].forEach(function (e) { if (e) { e.inert = false; } }); }
    var fin = function () {
      try { el.close(); } catch (e) {} el.remove();
      if (!SH.under && !keepBack) { ps.classList.remove('r14-back'); app.classList.remove('r14-behind'); ps.style.transition = ''; ps.style.transformOrigin = ''; }
      if (after) { after(); }
    };
    /* focus goes back where it came from (the card button, the ••• button, a row) */
    var back = SH.o.returnTo ? SH.o.returnTo() : SH.was;
    if (back && back.isConnected && !after && !keepBack) { back.focus({ preventScroll: true }); }
    if (calm || quick) { el.style.transform = 'translateY(100%)'; fin(); return; }
    var h = el.offsetHeight, m = /translateY\((-?[\d.]+)px\)/.exec(el.style.transform || ''), y0 = m ? +m[1] : 0;
    el.classList.remove('is-up');
    tween(0.24, function (k) { el.style.transform = 'translateY(' + (y0 + (h + 24 - y0) * k).toFixed(2) + 'px)'; }, fin);
  }
  /* the sheet's top (grabber, top row, anywhere that isn't a control) drags it down: past a third, or a flick, closes it; otherwise it springs
     back. A body that scrolls keeps its own vertical drag. */
  function dragSheet(SH) {
    var sh = SH.el, d = null, y = 0;
    var set = function (v) { y = Math.max(0, v); sh.style.transform = 'translateY(' + y.toFixed(1) + 'px)'; };
    sh.addEventListener('pointerdown', function (e) {
      if (top() !== SH || e.target.closest('button, a, input, .r15-card, .r15-vf, [popover]') || (e.pointerType === 'mouse' && e.button !== 0)) { return; }
      var b = e.target.closest('.r15-body'); if (b && b.scrollHeight > b.clientHeight + 1) { return; }
      d = { id: e.pointerId, y0: e.clientY, h: [[performance.now(), e.clientY]] }; sh.classList.add('is-drag');
      try { sh.setPointerCapture(e.pointerId); } catch (er) {}
    });
    sh.addEventListener('pointermove', function (e) {
      if (!d || e.pointerId !== d.id) { return; }
      var dy = e.clientY - d.y0; set(dy < 0 ? dy * 0.2 : dy);
      var now = performance.now(); d.h.push([now, e.clientY]); while (d.h.length > 2 && now - d.h[0][0] > 90) { d.h.shift(); }
    });
    var up = function (e) {
      if (!d || e.pointerId !== d.id) { return; }
      var a = d.h[0], b = d.h[d.h.length - 1], v = (b[1] - a[1]) / Math.max(0.016, (b[0] - a[0]) / 1000); d = null;
      if (y > sh.offsetHeight / 3 || (v > 600 && y > 12)) { sh.classList.remove('is-drag'); closeSheet(SH); return; }
      KT.spring({ x0: y, x1: 0, k: 420, c: 38, eps: 0.3, veps: 4, set: function (x) { set(x); }, done: function () { sh.style.transform = 'none'; sh.classList.remove('is-drag'); } });
    };
    sh.addEventListener('pointerup', up); sh.addEventListener('pointercancel', up);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !STACK.length) { return; }
    if (menuOpen()) { return; } /* the popover closes itself first */
    e.preventDefault();
    if (PAY.on && top() === CARD) { payCancel(); return; }
    closeSheet(top());
  });

  /* =====================================================================================================================================
     The card screen
     ===================================================================================================================================== */
  var CARD = null, MY = null, DET = { on: false, busy: false, t: null }, FZ = { on: false, busy: false }, ST = { front: 'you' };
  function cardButton() { return $('#s-pool [data-t="card"]'); }
  function topRow() {
    var x = '<button type="button" class="r15-circ" data-r15="close" aria-label="Close">' + ic('close') + '</button>';
    if (OPT === '1' || OPT === '2') {
      /* fix pass 1: the two controls carry their names, as Apple Wallet's round card buttons do [0e2e86c6]; 44 targets. Lock (12 Dec): option 1
         takes them (his note: "add the cash app elements of freeze and details") */
      return '<div class="r15-top r15-top--o2">' + x + '<h1 class="r15-title" id="r15t" tabindex="-1">Card</h1>' +
        '<div class="r15-ctls"><button type="button" class="r15-ctl" data-r15="details" id="r15eye" aria-pressed="false" aria-label="Show card details"><span class="r15-circ">' + ic('eye') + '</span><span class="r15-ctl__l">Details</span></button>' +
        '<button type="button" class="r15-ctl" data-r15="freeze" id="r15snow" aria-pressed="false" aria-label="Freeze card"><span class="r15-circ">' + ic('snow') + '</span><span class="r15-ctl__l">Freeze</span></button></div></div>';
    }
    /* option 3: one Example on screen in every state and at every height; option 1's ••• menu is gone (fix pass 1) */
    return '<div class="r15-top">' + x + '</div>'; /* option 3's Example sits on its balance line (final polish) */
  }
  function menuRows() { return ''; }
  function spendsHTML() {
    return '<h2 class="r15-h">Your spends</h2><ul class="r15-rcs">' + SPENDS.map(function (s) {
      var img = s.photo ? '<img src="' + D.photos[s.photo] + '" alt="" draggable="false">' : ic(s.icon);
      return '<li><button type="button" class="r15-rc" data-r15="spend" data-id="' + s.id + '"><span class="r15-rc__i">' + img + '</span><span class="r15-rc__t"><span class="r15-rc__l">' + esc(s.at) + '</span><span class="r15-rc__s">' + esc(s.when) + '</span></span>' +
        '<span class="k-money">' + money(s.amt, -1) + '</span></button></li>';
    }).join('') + '</ul>';
  }
  function facesHTML() { return '<span class="r15-faces" aria-hidden="true">' + CARDS.map(function (c) { return '<img src="' + face(c[0]) + '" alt="" draggable="false">'; }).join('') + '</span><span class="p8-sr">6 people</span>'; }
  /* option 1: who can use it as one 56 row under the balance, the six faces trailing, a chevron (it opens the small sheet) */
  function whoRowHTML() {
    return '<ul class="r15-set r15-set--who"><li><button type="button" class="r15-row" data-r15="people">' + ic('people') + '<span class="r15-set__l">Who can use it</span>' + facesHTML() + ic('chev', 'r15-chev') + '</button></li></ul>';
  }
  function setHTML() {
    return '<ul class="r15-set r15-set--o2">' +
      '<li>' + ic('wallet') + '<span class="r15-set__l">In Apple Wallet</span>' + ic('check', 'r15-ok') + '<span class="p8-sr">Added</span></li>' +
      '<li><button type="button" class="r15-row" data-r15="people">' + ic('people') + '<span class="r15-set__l">Who can use it</span>' + facesHTML() + ic('chev', 'r15-chev') + '</button></li>' +
      '<li>' + ic('tap') + '<span class="r15-set__l">Up to $100 a tap</span><span class="r15-ex">Example</span></li></ul>';
  }
  function stackHTML() {
    return '<div class="r15-stack" id="r15stack">' + CARDS.map(function (c) { return cardHTML(c[0], true); }).join('') + '</div>' +
      '<div class="r15-under" id="r15under"><div id="r15mine">' + balHTML(true) + '<p class="r15-cap">' + DRIPPY_LINE + ' ' + RULE + '</p></div><div id="r15fm" hidden></div></div>';
  }
  /* Lock (12 Dec): option 1's one main action is the sun Pay, low and wide ("the main yellow button is if they want to use it to pay"); option 3
     (cut) keeps its sun "Show card details" with the round Freeze beside it, for the record */
  function dockHTML() {
    if (OPT === '2') { return ''; }
    if (OPT === '1') { return '<div class="r15-dock"><button type="button" class="r15-sun" data-r15="pay" id="r15sun">Pay</button></div>'; }
    return '<div class="r15-dock"><button type="button" class="r15-sun" data-r15="sun" id="r15sun">Show card details</button>' +
      '<button type="button" class="r15-circ" data-r15="freeze" id="r15snow" aria-label="Freeze card">' + ic('snow') + '</button>' +
      (OPT === '3' ? '<button type="button" class="r15-quiet" data-r15="mine" id="r15mineb" hidden>Your card</button>' : '') + '</div>';
  }
  function sheetHTML() {
    if (OPT === '2') { return topRow() + '<div class="r15-body">' + cardHTML('you') + balHTML(false) + setHTML() + '</div>'; }
    if (OPT === '3') { return topRow() + '<div class="r15-body">' + stackHTML() + '</div>' + dockHTML(); }
    return topRow() + '<div class="r15-body">' + cardHTML('you') + balHTML(true) + whoRowHTML() + spendsHTML() + '</div>' + dockHTML();
  }
  /* open the card screen: 'present' plays Card present; '' (still, reduced motion) shows it settled */
  function openCard(how, from) {
    if (!init() || CARD) { return; }
    if (S.screen !== 'pool' || !$('#s-pool.b-page #cstream')) { S.pool = 'fd'; if (!S.poolFrom) { S.poolFrom = 'home'; } X.renderPool(); X.show('pool', ''); }
    DET = { on: false, busy: false, t: null }; ST.front = 'you';
    var SH = CARD = openSheet({ cls: 'r15-sheet--card r15-sheet--o' + OPT, tall: true, html: sheetHTML(), labelledby: OPT !== '3' ? 'r15t' : null, label: 'Your Friday dinners card',
      from: from || cardButton(), returnTo: function () { return cardButton(); }, onClose: function () { cardClosed(); } });
    var el = SH.el, card = $('.r15-card.is-me', el);
    if (OPT === '3') { fitStack(el); layoutStack(false); }
    MY = Covered(card);
    if (FZ.on) { MY.freeze(true, null, true); }
    wireMenu(el); paintControls();
    var focusIn = function () { var h = $('#r15t', el); if (h) { h.focus({ preventScroll: true }); } else { el.tabIndex = -1; el.focus({ preventScroll: true }); } };
    if (calm || how !== 'present') { el.classList.add('is-up'); el.style.transform = 'none'; sec('pool').classList.add('is-back'); focusIn(); return SH; }
    present(SH, OPT === '3' ? $('#r15stack', el) : card, MY, function () { focusIn(); });
    K.at && K.at('card');
    return SH;
  }
  function cardClosed() {
    if (DET.on || DET.busy) { hideDetails(true); }
    CARD = null; MY = null;
  }
  /* Card present (kept R14 from option 1; Apple Wallet presenting a card [a0767397]): the card rides a beat ahead of the sheet on one spring
     (ω 21, ζ 0.8: about 95% by 240ms, then a small settle) and grows 0.94 → 1.0 into its place. The sheet follows on its own 240ms ease-out,
     70ms later. The card is never behind its place in the sheet. Its water lags behind the card's acceleration and sloshes. */
  var PRESENT = { w: 21, z: 0.8, delay: 0.07, dur: 0.24 };
  function present(SH, card, C, done) {
    var el = SH.el, ps = sec('pool'), h = el.offsetHeight, lift = C ? C.el : card;
    el.style.transform = 'none';
    var slot = card.getBoundingClientRect().top; /* the card's place with the sheet up */
    el.classList.add('is-moving'); lift.classList.add('is-lifted');
    var k = 0, kv = 0, t = 0, yPrev = null, vPrev = null, w = PRESENT.w, z = PRESENT.z;
    var place = function () {
      var s = bez(cl((t - PRESENT.delay) / PRESENT.dur, 0, 1)), sheetY = h * (1 - s);
      var cardY = slot + h * (1 - k), inSheet = slot + sheetY, off = Math.min(0, cardY - inSheet);
      el.style.transform = 'translateY(' + sheetY.toFixed(2) + 'px)';
      card.style.transform = 'translateY(' + off.toFixed(2) + 'px) scale(' + (0.94 + 0.06 * k).toFixed(4) + ')';
      return inSheet + off; /* where the card actually is on screen */
    };
    yPrev = place(); vPrev = 0;
    requestAnimationFrame(function () { ps.classList.add('is-back'); });
    KT.anim(function (dt) {
      if (!el.isConnected) { return false; }
      if (!dt) { return true; }
      t += dt;
      for (var i = 0, s2 = dt / 4; i < 4; i++) { var a = w * w * (1 - k) - 2 * z * w * kv; kv += a * s2; k += kv * s2; }
      var y = place();
      /* the card's upward acceleration (pt/s²), from its actual path on screen */
      if (yPrev !== null) { var v = (y - yPrev) / dt; if (vPrev !== null && C) { C.acc = -(v - vPrev) / dt; } vPrev = v; }
      yPrev = y;
      if (t > PRESENT.delay + PRESENT.dur && Math.abs(1 - k) < 0.002 && Math.abs(kv) < 0.02) {
        el.style.transform = 'none'; card.style.transform = ''; el.classList.add('is-up'); el.classList.remove('is-moving');
        lift.classList.remove('is-lifted'); if (done) { done(); } return false;
      }
      return true;
    });
  }

  /* ---------- Option 1's ••• menu: a native popover="auto" right after its button (light dismiss, Esc and focus return from the browser),
     the button its command invoker, CSS anchor positioning, focusgroup rows with arrow keys installed where focusgroup is missing
     (Modern Web Guidance · menu; the same wiring as Drippy's popover in r13c.js) ---------- */
  var HAS_POP = Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover'), HAS_CMD = 'command' in HTMLButtonElement.prototype;
  var HAS_FG = 'focusGroup' in HTMLElement.prototype, HAS_ANCHOR = !!(window.CSS && CSS.supports && CSS.supports('position-area: block-start'));
  function menuOpen() { var m = $('#r15menu'); return !!m && (HAS_POP ? m.matches(':popover-open') : !m.hidden); }
  function closeMenu() { var m = $('#r15menu'); if (!m || !menuOpen()) { return; } if (HAS_POP) { m.hidePopover(); } else { m.hidden = true; m.classList.remove('is-open'); $('#r15more').setAttribute('aria-expanded', 'false'); } }
  function wireMenu(el) {
    var m = $('#r15menu', el), b = $('#r15more', el); if (!m || !b) { return; }
    var g = $('[focusgroup]', m), enter = false;
    var items = function () { return $$('.r15-mi', m); };
    var roles = function () { if (!HAS_FG) { g.setAttribute('role', 'menu'); items().forEach(function (i) { i.setAttribute('role', 'menuitem'); }); } };
    roles();
    if (!HAS_POP) { m.removeAttribute('popover'); m.hidden = true; }
    if (!HAS_CMD) { b.removeAttribute('commandfor'); b.removeAttribute('command'); if (HAS_POP) { b.setAttribute('popovertarget', 'r15menu'); } else { b.setAttribute('data-r15', 'more'); } }
    if (!HAS_FG) {
      g.addEventListener('keydown', function (e) {
        if (['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(e.key) < 0) { return; }
        var l = items(), i = l.indexOf(document.activeElement); if (i < 0) { return; }
        var n = e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : (i + (e.key === 'ArrowUp' ? -1 : 1) + l.length) % l.length;
        e.preventDefault(); e.stopImmediatePropagation(); l[n].focus({ preventScroll: true });
      }, true);
    }
    b.addEventListener('pointerdown', function () { enter = false; });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { enter = !menuOpen(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); enter = true; if (menuOpen()) { items()[0].focus(); } else if (HAS_POP) { m.showPopover({ source: b }); } }
    });
    m.addEventListener('pointermove', function (e) { var it = e.target.closest && e.target.closest('.r15-mi'); if (it && document.activeElement !== it && matchMedia('(hover: hover)').matches) { it.focus({ preventScroll: true }); } });
    var onOpen = function (open) {
      b.setAttribute('aria-expanded', String(open));
      if (!open) { return; }
      tick(); placeMenu();
      if (enter) { enter = false; var f = items()[0]; if (f) { f.focus({ preventScroll: true }); } }
    };
    if (HAS_POP) {
      m.addEventListener('beforetoggle', function (e) { if (e.newState === 'open') { g.innerHTML = menuRows(); roles(); } });
      m.addEventListener('toggle', function (e) { onOpen(e.newState === 'open'); });
    } else { m._fallback = onOpen; }
  }
  /* where anchor positioning is missing: below the button, its right edge on the button's */
  function placeMenu() {
    var m = $('#r15menu'), b = $('#r15more'); if (!m || !b || HAS_ANCHOR) { return; }
    var r = b.getBoundingClientRect(); m.style.left = Math.round(r.right - m.offsetWidth) + 'px'; m.style.top = Math.round(r.bottom + 8) + 'px';
  }

  /* ---------- Option 3: the stack. The order never changes (you, then the Pool's members); only the card in front does (Home's rule). Each
     card behind shows a strip of its top edge; tap one and it comes forward on the Card present spring. ---------- */
  function stripH() { var st = $('#r15stack'); return parseFloat(getComputedStyle(st || html).getPropertyValue('--r15-strip')) || 44; }
  function fitStack(el) {
    var body = $('.r15-body', el), st = $('#r15stack', el), bal = $('.r15-bal', el); if (!body || !st) { return; }
    var cardH = st.offsetWidth * 221 / 350, pad = function () { var c = getComputedStyle(body); return parseFloat(c.paddingTop) + parseFloat(c.paddingBottom); };
    var balH = function () { return bal ? bal.offsetHeight + parseFloat(getComputedStyle(bal).marginTop) : 58; };
    /* strips are 44 tall (fix pass 1), room allowing for your card, the balance line and the caption; on a short screen (Safari with its
       toolbar) the sheet's own margins close in and the strips go down to 36 (the 28 face still clear) so your card, the balance and the
       action stay in view; the caption then scrolls */
    var cap = $('.r15-cap', el), capH = cap ? cap.offsetHeight + parseFloat(getComputedStyle(cap).marginTop) : 60;
    var room = body.clientHeight - pad() - cardH - balH() - capH;
    /* short: keep the balance clear of the dock's 24pt scroll edge too */
    if (room < 5 * 44) { el.classList.add('is-short'); room = body.clientHeight - pad() - cardH - balH() - 16; }
    var sH = cl(Math.floor(room / 5), 36, 44);
    el.style.setProperty('--r15-strip', sH + 'px');
    st.style.height = (5 * sH + cardH).toFixed(2) + 'px';
  }
  function order() { return CARDS.map(function (c) { return c[0]; }); }
  function layoutStack(anim) {
    var st = $('#r15stack'); if (!st) { return; }
    var s = stripH(), ids = order(), back = ids.filter(function (id) { return id !== ST.front; }), tgt = {};
    back.forEach(function (id, i) { tgt[id] = { y: i * s, z: i + 1 }; });
    tgt[ST.front] = { y: back.length * s, z: 10 };
    $$('.r15-card', st).forEach(function (c) {
      var who = c.getAttribute('data-who'), T = tgt[who], y0 = c._y == null ? T.y : c._y;
      c.style.zIndex = T.z; c.classList.toggle('is-front', who === ST.front);
      var hit = $('.r15-hit', c); if (hit) { hit.tabIndex = who === ST.front ? -1 : 0; }
      if (!anim || calm || Math.abs(y0 - T.y) < 0.5) { c._y = T.y; c.style.transform = 'translateY(' + T.y + 'px)'; return; }
      var k = 0, kv = 0, w = PRESENT.w, z = PRESENT.z, pv = null, py = null, cc = c._c;
      KT.anim(function (dt) {
        if (!c.isConnected) { return false; }
        if (!dt) { return true; }
        for (var i = 0, h = dt / 4; i < 4; i++) { var a = w * w * (1 - k) - 2 * z * w * kv; kv += a * h; k += kv * h; }
        var y = y0 + (T.y - y0) * k; c._y = y; c.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
        if (cc) { if (py !== null) { var v = (y - py) / dt; if (pv !== null) { cc.acc = -(v - pv) / dt; } pv = v; } py = y; }
        if (Math.abs(1 - k) < 0.002 && Math.abs(kv) < 0.02) { c._y = T.y; c.style.transform = 'translateY(' + T.y + 'px)'; return false; }
        return true;
      });
    });
  }
  /* a friend's latest moment under the stack (fix pass 1): a photo moment (240 wide, radius 24) with the amount, the place and when, if they
     snapped one; otherwise the amount and the place only. Never your spend. */
  function fmHTML(id) {
    var l = LATEST[id];
    if (!l) { return '<div class="r15-fm"><p class="r15-fm__l"><span>' + esc(nm(id)) + ' hasn’t tapped yet</span><span class="r15-ex">Example</span></p></div>'; }
    var place = l.at.charAt(0).toUpperCase() + l.at.slice(1);
    return '<div class="r15-fm" role="group" aria-label="' + esc(nm(id)) + '’s latest">' +
      (l.photo ? '<div class="r15-fm__ph"><img src="' + D.photos[l.photo] + '" alt="' + esc(nm(id)) + '’s photo at ' + esc(l.at) + '" draggable="false"></div>' : '') +
      '<p class="r15-fm__l"><span class="k-money">' + money(l.amt, -1) + '</span><span>' + esc(place) + (l.photo ? ' · ' + esc(l.when) : '') + '</span><span class="r15-ex">Example</span></p></div>';
  }
  function bringForward(id) {
    if (OPT !== '3' || !CARD || id === ST.front) { return; }
    if (DET.on || DET.busy) { hideDetails(true); }
    ST.front = id; tick();
    layoutStack(true);
    var mine = $('#r15mine'), fm = $('#r15fm');
    if (id === 'you') { fm.hidden = true; fm.innerHTML = ''; mine.hidden = false; }
    else { mine.hidden = true; fm.innerHTML = fmHTML(id); fm.hidden = false; }
    paintControls();
    var f = id === 'you' ? $('#r15sun') : $('#r15mineb'); if (f && document.activeElement && document.activeElement.classList.contains('r15-hit')) { f.focus({ preventScroll: true }); }
  }

  /* ---------- The controls' words follow the state: Show card details / Hide details, Freeze card / Unfreeze card ---------- */
  function paintControls() {
    if (!CARD) { return; }
    var el = CARD.el, sun = $('#r15sun', el), snow = $('#r15snow', el), eye = $('#r15eye', el), frz = $('#r15frz', el), mineB = $('#r15mineb', el);
    var friend = OPT === '3' && ST.front !== 'you';
    if (sun && OPT === '1') {
      /* frozen, Pay reads "Unfreeze to pay": one tap unfreezes (the melt plays), then Pay goes on. No dead button, no hard no */
      var tp = FZ.on ? 'Unfreeze to pay' : 'Pay';
      if (sun.textContent !== tp) { sun.textContent = tp; }
    } else if (sun) {
      sun.hidden = friend;
      var t = FZ.on ? 'Unfreeze card' : (DET.on ? 'Hide details' : 'Show card details');
      if (sun.textContent !== t) { sun.textContent = t; }
      sun.setAttribute('data-r15', FZ.on ? 'freeze' : 'sun');
    }
    if (snow && OPT === '3') { snow.hidden = friend || FZ.on; }
    if (mineB) { mineB.hidden = !friend; }
    var ctl = function (b, on, icon, label, aria) {
      b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', aria);
      var c = $('.r15-circ', b), l = $('.r15-ctl__l', b); if (c && c.getAttribute('data-i') !== icon) { c.innerHTML = ic(icon); c.setAttribute('data-i', icon); } if (l && l.textContent !== label) { l.textContent = label; }
    };
    if (snow && OPT !== '3') { ctl(snow, FZ.on, 'snow', FZ.on ? 'Unfreeze' : 'Freeze', FZ.on ? 'Unfreeze card' : 'Freeze card'); }
    if (eye) { ctl(eye, DET.on, DET.on ? 'eyeoff' : 'eye', DET.on ? 'Hide' : 'Details', DET.on ? 'Hide card details' : 'Show card details'); }
    if (frz) { frz.hidden = !FZ.on; }
  }

  /* ---------- Show card details: a tap, Face ID (the iOS glyph, ~700ms), then the details printed on the card in place of the bottom row ---------- */
  function showDetails() {
    if (!MY || DET.on || DET.busy) { return; }
    if (OPT === '3' && ST.front !== 'you') { return; }
    DET.busy = true;
    var el = MY.el, bots = $$('.r15-card__b', el), det = $('.r15-det', el), g = $('.r15-fid', el);
    var parts = function (cls) { return $$(cls, g); }, C = parts('.r15-fid__c'), Fc = parts('.r15-fid__f'), Kc = parts('.r15-fid__k');
    var dash = function (list, v) { list.forEach(function (p) { p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = String(v); p.style.opacity = Math.abs(v) >= 0.999 ? '0' : ''; }); };
    bots.forEach(function (b) { b.classList.add('is-off'); });
    var finish = function () {
      g.classList.remove('is-on'); g.style.clipPath = '';
      det.classList.add('is-on'); DET.on = true; DET.busy = false; paintControls(); tick(); announce('Card details shown. They hide after a minute');
      clearTimeout(DET.t); DET.t = setTimeout(function () { hideDetails(); }, 60000); /* they hide by themselves after 60 seconds */
    };
    g.classList.add('is-on');
    if (calm) { dash(C, 0); dash(Fc, 1); dash(Kc, 0); wait(320, finish); return; }
    dash(C, 1); dash(Fc, 1); dash(Kc, 1);
    var T = 0;
    KT.anim(function (dt) {
      if (!g.isConnected) { return false; }
      T += dt * 1000;
      var u = function (a, b) { return cl((T - a) / (b - a), 0, 1); }, e = function (x) { return 1 - Math.pow(1 - x, 3); };
      dash(C, 1 - e(u(0, 150)));                                  /* the corner brackets draw in */
      dash(Fc, T < 440 ? 1 - e(u(70, 230)) : -e(u(440, 560)));   /* the face draws, holds while it looks, then goes */
      dash(Kc, 1 - e(u(470, 610)));                               /* and resolves into a check */
      if (T >= 640) { g.style.clipPath = 'inset(' + (100 * e(u(640, 720))).toFixed(1) + '% 0 0 0)'; } /* the glyph wipes away */
      if (T >= 720) { finish(); return false; }
      return true;
    });
  }
  function hideDetails(quick) {
    clearTimeout(DET.t); DET.t = null;
    if (!MY) { DET.on = false; DET.busy = false; return; }
    var el = MY.el, det = $('.r15-det', el), g = $('.r15-fid', el);
    det.classList.remove('is-on'); $$('.r15-card__b', el).forEach(function (b) { b.classList.remove('is-off'); }); if (g) { g.classList.remove('is-on'); }
    DET.on = false; DET.busy = false; paintControls(); if (!quick) { announce('Card details hidden'); }
  }
  function toggleDetails() { closeMenu(); if (DET.on) { hideDetails(); } else { showDetails(); } }
  /* copy: the Async Clipboard where it exists (a secure page), else the old selection copy inside the click; a toast and a tick haptic; the
     toast is a polite live region (Modern Web Guidance · copy-button, persistent-toast-notifications) */
  var LASTMSG = '';
  function legacyCopy(text, host) {
    var prev = document.activeElement, f = document.createElement('textarea'); f.value = text; f.setAttribute('readonly', ''); f.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    (host || document.body).appendChild(f); f.select();
    try { return document.execCommand('copy'); } catch (e) { return false; } finally { f.remove(); if (prev && prev.focus) { prev.focus({ preventScroll: true }); } }
  }
  function copyNumber() {
    var text = ME.num.replace(/ /g, ''), host = CARD && CARD.el;
    var ok = function () { toast('Card number copied'); tick(); };
    var bad = function () { toast('Couldn’t copy. Try again'); };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(ok, function () { if (legacyCopy(text, host)) { ok(); } else { bad(); } }); return; }
    if (legacyCopy(text, host)) { ok(); } else { bad(); }
  }
  function toast(msg) {
    var SH = top(); if (!SH) { return; }
    var t = $('.r15-toast', SH.el); if (!t) { return; }
    var m = msg === LASTMSG ? msg + ' ' : msg; LASTMSG = m; /* VoiceOver skips a message identical to the last one */
    t.innerHTML = ic('check') + '<span>' + esc(m) + '</span>'; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('is-on'); t._h = setTimeout(function () { t.textContent = ''; }, 260); }, 1800);
  }

  function announce(msg) { var SH = top(), l = SH && $('.r15-live', SH.el); if (!l) { return; } var m = msg === LASTMSG ? msg + '\u00A0' : msg; LASTMSG = m; l.textContent = m; }
  /* ---------- Freeze ---------- */
  function setFrozen(on) {
    closeMenu();
    if (!MY || FZ.busy || FZ.on === on) { return; }
    if (on && (DET.on || DET.busy)) { hideDetails(true); }
    FZ.busy = true; FZ.on = on; tick();
    MY.freeze(on, function () { FZ.busy = false; });
    paintControls();
    announce(on ? 'Card frozen. ' + FROZEN_LINE.replace('Frozen. ', '') : 'Card unfrozen');
  }

  /* =====================================================================================================================================
     Pay (Lock, 12 Dec; his note: "the main yellow button is if they want to use it to pay for something"). Your card, ready at the reader:
     Apple Pay's presentment in Apple Wallet (the card on top, Face ID, "Hold Near Reader", then "Done" with a check; Mobbin f6094101, and
     the "You paid" sheet 25fc692d). Tap Pay → the sheet's content steps back (fades, drops 12pt, 180ms) as a plain light screen comes up and
     Card present lifts the card to the top, its water lagging → Face ID resolves to a check → "Hold near reader" with a quiet breathing
     contactless glyph → the demo reader answers after 1.6s: a success haptic, an ink check in a circle, "Done", "$64 at Seoul Garden", and the
     card's water drops by the spend (0.3pt a dollar) with one slosh → after 900ms the presentment drops away and the snap sheet comes up over
     the Pool page (the locked tap moment from there, no banner, because you paid from inside Pool). Frozen, Pay reads "Unfreeze to pay".
     ===================================================================================================================================== */
  var PAY = { on: false, el: null, auto: false, stage: '' };
  var GLYPH = {
    waves: '<svg class="r15-pg r15-pg--w" viewBox="0 0 28 28" aria-hidden="true" focusable="false"><path d="M9.5 9.2a7 7 0 0 1 0 9.6M13.6 6.4a11 11 0 0 1 0 15.2M17.7 3.6a15 15 0 0 1 0 20.8"/><path d="M5.4 12a3 3 0 0 1 0 4"/></svg>',
    done: '<svg class="r15-pg r15-pg--d" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="28" pathLength="1"/><path pathLength="1" d="M20 33.5l8.5 8.5L45 25"/></svg>'
  };
  function payHTML() {
    return '<div class="r15-pay" id="r15pay"><div class="r15-pay__mid"><span class="r15-pay__g">' + fidHTML('r15-pg r15-pg--f') + GLYPH.waves + GLYPH.done + '</span>' +
      '<p class="r15-pay__t" id="r15payt" role="status" aria-live="polite"></p><p class="r15-pay__s" id="r15pays"></p></div>' +
      '<button type="button" class="r15-quiet r15-pay__x" data-r15="paycancel">Cancel</button></div>';
  }
  function safeTop() { return parseFloat(getComputedStyle(html).getPropertyValue('--k-safe-t')) || 0; }
  /* the card rides to a place on the presentment spring (Card present: ω 21, ζ 0.8), its water lagging behind its acceleration */
  function ride(card, C, y0, y1, done) {
    if (calm) { card.style.transform = 'translateY(' + y1.toFixed(2) + 'px)'; if (done) { done(); } return; }
    var k = 0, kv = 0, w = PRESENT.w, z = PRESENT.z, py = null, pv = null;
    card.style.transform = 'translateY(' + y0.toFixed(2) + 'px)';
    KT.anim(function (dt) {
      if (!card.isConnected) { return false; } if (!dt) { return true; }
      for (var i = 0, h = dt / 4; i < 4; i++) { var a = w * w * (1 - k) - 2 * z * w * kv; kv += a * h; k += kv * h; }
      var y = y0 + (y1 - y0) * k; card.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
      if (C) { if (py !== null) { var v = (y - py) / dt; if (pv !== null) { C.acc = -(v - pv) / dt; } pv = v; } py = y; }
      if (Math.abs(1 - k) < 0.002 && Math.abs(kv) < 0.02) { card.style.transform = 'translateY(' + y1.toFixed(2) + 'px)'; if (done) { done(); } return false; }
      return true;
    });
  }
  function pay(auto) {
    if (!init() || !CARD || !MY || PAY.on || OPT !== '1') { return; }
    if (FZ.on) {
      /* "Unfreeze to pay": one tap unfreezes (the melt plays), then Pay goes on */
      if (FZ.busy) { return; }
      setFrozen(false);
      var tries = 0; KT.anim(function () { if (FZ.busy && tries++ < 200) { return true; } wait(120, function () { pay(auto); }); return false; });
      return;
    }
    if (DET.on || DET.busy) { hideDetails(true); }
    PAY.on = true; PAY.auto = !!auto; PAY.stage = 'face';
    var el = CARD.el, card = MY.el, body = $('.r15-body', el), before = card.getBoundingClientRect().top;
    el.insertAdjacentHTML('beforeend', payHTML());
    var pe = PAY.el = $('#r15pay', el), mid = $('.r15-pay__mid', pe), t = $('#r15payt', pe), sub = $('#r15pays', pe);
    el.classList.add('is-paying'); /* the content steps back (CSS: 180ms fade and a 12pt drop); the body lets the card ride over the screen */
    var now = card.getBoundingClientRect(), topT = safeTop() + 56, y0 = before - now.top, y1 = topT - now.top;
    mid.style.top = (topT + now.height + 40) + 'px';
    PAY.y1 = y1;
    card.classList.add('is-lifted');
    requestAnimationFrame(function () { pe.classList.add('is-on'); });
    if (calm) { pe.classList.add('is-on'); }
    tick();
    ride(card, MY, y0, y1);
    /* Face ID under the card (the same glyph as Details, in ink), resolving to a check */
    var g = $('.r15-pg--f', pe), C2 = $$('.r15-fid__c', g), Fc = $$('.r15-fid__f', g), Kc = $$('.r15-fid__k', g);
    var dash = function (list, v) { list.forEach(function (q) { q.style.strokeDasharray = '1 1'; q.style.strokeDashoffset = String(v); q.style.opacity = Math.abs(v) >= 0.999 ? '0' : ''; }); };
    var ready = function () {
      if (!PAY.on) { return; }
      PAY.stage = 'ready';
      pe.classList.add('is-ready'); t.textContent = 'Hold near reader'; sub.textContent = 'Pay with your Pool card •• ' + ME.l4;
      tick();
      /* the demo reader answers after 1.6s */
      wait(1600, function () { if (PAY.on && PAY.stage === 'ready') { paid(); } });
    };
    g.classList.add('is-on');
    if (calm) { dash(C2, 0); dash(Fc, 1); dash(Kc, 0); wait(400, ready); return; }
    dash(C2, 1); dash(Fc, 1); dash(Kc, 1);
    wait(230, function () {
      var T = 0;
      KT.anim(function (dt) {
        if (!PAY.on || !g.isConnected) { return false; }
        T += dt * 1000;
        var u = function (a, b) { return cl((T - a) / (b - a), 0, 1); }, e = function (x) { return 1 - Math.pow(1 - x, 3); };
        dash(C2, 1 - e(u(0, 150))); dash(Fc, T < 440 ? 1 - e(u(70, 230)) : -e(u(440, 560))); dash(Kc, 1 - e(u(470, 610)));
        if (T >= 760) { ready(); return false; }
        return true;
      });
    });
  }
  function paid() {
    var pe = PAY.el, t = $('#r15payt', pe), sub = $('#r15pays', pe), d = $('.r15-pg--d', pe);
    PAY.stage = 'done'; pe.classList.add('is-done'); thump();
    t.textContent = 'Done'; sub.textContent = fmt(SPEND.amt) + ' at ' + SPEND.at;
    /* the check in a circle draws in (the same family as the Face ID check) */
    var parts = $$('circle, path', d), set = function (q, v) { q.style.strokeDasharray = '1 1'; q.style.strokeDashoffset = String(v); q.style.opacity = v >= 0.999 ? '0' : ''; };
    parts.forEach(function (q) { set(q, calm ? 0 : 1); });
    if (!calm) { tween(0.36, function (k) { set(parts[0], 1 - k); set(parts[1], 1 - cl(k * 1.6 - 0.6, 0, 1)); }); }
    /* the money left the Pool: the card's water drops by the spend, 0.3pt a dollar, with one slosh */
    if (MY) { MY.spend(SPEND.amt * 0.3); }
    wait(900, payAway);
  }
  /* the presentment drops away (the screen fades, the card slides down, 240ms ease-out), then the snap sheet comes up over the Pool page */
  function payAway() {
    if (!PAY.on || !CARD) { return; }
    var el = CARD.el, pe = PAY.el, card = MY && MY.el, y1 = PAY.y1, H2 = window.innerHeight;
    pe.classList.remove('is-on'); pe.classList.add('is-off');
    var fin = function () {
      PAY.on = false;
      /* you voted for Seoul Garden in Drippy's poll; the Pool page is drawn again with your vote before the snap comes up */
      S.vote.fd = 0; X.renderPool();
      closeSheet(CARD, null, true, true);
      TAP.busy = true; TAP.auto = PAY.auto; TAP.done = false; TAP.posting = false;
      openSnap(null, true);
    };
    if (calm || !card) { fin(); return; }
    tween(0.24, function (k) { card.style.transform = 'translateY(' + (y1 + (H2 - y1) * k).toFixed(2) + 'px)'; }, fin);
  }
  function payCancel() {
    if (!PAY.on || !CARD) { return; }
    var el = CARD.el, pe = PAY.el, card = MY.el;
    PAY.on = false; PAY.stage = '';
    pe.classList.remove('is-on'); pe.classList.add('is-off');
    var cur = /translateY\((-?[\d.]+)px\)/.exec(card.style.transform || ''), y0 = cur ? +cur[1] : 0;
    ride(card, MY, y0, 0, function () { card.style.transform = ''; card.classList.remove('is-lifted'); });
    el.classList.remove('is-paying');
    wait(calm ? 0 : 240, function () { if (pe.isConnected) { pe.remove(); } var b = $('#r15sun', el); if (b) { b.focus({ preventScroll: true }); } });
  }

  /* ---------- Who can use it: a small sheet over this one (options 1 and 2) ---------- */
  function whoHTML() {
    return '<div class="r15-who__h"><h1 class="r15-st" id="r15wt" tabindex="-1">Who can use it</h1><button type="button" class="r15-circ" data-r15="close" aria-label="Close">' + ic('close') + '</button></div>' +
      '<p class="r15-who__sub">Everyone in ' + esc(D.pool('fd').name) + ' has their own card.</p><ul class="r15-ppl">' + CARDS.map(function (c) {
        var me = c[0] === 'you';
        return '<li><img src="' + face(c[0]) + '" alt="" draggable="false"><span class="r15-ppl__n"><b>' + esc(nm(c[0])) + '</b>' + (me ? '<span>' + ME.name + '</span>' : '') + '</span>' +
          '<span class="r15-ppl__l"><span aria-hidden="true">•• ' + c[1] + '</span><span class="p8-sr">card ending ' + c[1] + '</span></span></li>';
      }).join('') + '<li class="is-dri"><img src="' + D.drippyImg + '" alt="Drippy" draggable="false"><span>' + DRIPPY_LINE + '</span></li></ul>' +
      '<p class="r15-rule">' + RULE + '<span class="r15-ex">Example</span></p>';
  }
  function openPeople(from) {
    closeMenu();
    if (OPT === '3') { return; }
    if (!CARD || top() !== CARD) { return; }
    var SH = openSheet({ cls: 'r15-sheet--fit r15-who', html: whoHTML(), labelledby: 'r15wt', from: from });
    riseSheet(SH, function () { var h = $('#r15wt', SH.el); if (h) { h.focus({ preventScroll: true }); } });
    if (calm) { var h = $('#r15wt', SH.el); if (h) { h.focus({ preventScroll: true }); } }
  }

  /* ---------- A spend row (option 1): open that moment in the chat ---------- */
  function openSpend(id) {
    if (id !== 'sg') { toast('Older moments are coming'); return; }
    var go = function () {
      var sc = $('#bscroll'), m = $('#cstream .b-ms') || $('#cstream [data-m="m1"]'), hb = $('#bhead'); if (!sc || !m) { return; }
      var to = sc.scrollTop + m.getBoundingClientRect().top - (hb.getBoundingClientRect().bottom + 12);
      if (calm) { sc.scrollTop = to; } else { var from = sc.scrollTop; tween(0.24, function (k) { sc.scrollTop = from + (to - from) * k; }); }
    };
    closeSheet(CARD, go);
  }

  /* =====================================================================================================================================
     A tap becomes a moment (all options; the plan: "a card tap becomes a moment (snap the table)")
     1 the banner (iOS standard) · 2 the snap (the sheet over the Pool page) · 3 the shot · 4 your moment rises from the composer · 5 the water
     lowers 0.3pt per dollar · 6 "Post without a photo" skips the shot
     ===================================================================================================================================== */
  var TAP = { ban: null, snap: null, busy: false };
  function tapFlow(auto, photo) {
    if (!init() || TAP.posting) { return; }
    if (TAP.ban && TAP.ban.isConnected) { TAP.ban.remove(); }
    TAP.busy = true; TAP.auto = !!auto; TAP.done = false;
    while (STACK.length) { closeSheet(top(), null, true); }
    /* final polish: the demo starts on the Pool page (its header carries "Example"), and you have voted for Seoul Garden in Drippy's poll:
       you voted, you went, you paid */
    S.vote.fd = 0; S.pool = 'fd'; S.poolFrom = 'home'; X.renderPool(); X.show('pool', '');
    banner(auto, photo);
  }
  /* the app icon is ../favicon.ico as is, on a 38 rounded tile; "?app" only gives the image its own cache entry apart from the tab's icon */
  function banner(auto, photo) {
    var app = document.getElementById('app'), b = document.createElement('button');
    b.type = 'button'; b.className = 'r15-ban'; TAP.ban = b;
    b.setAttribute('aria-label', 'Pool, now. You paid ' + fmt(SPEND.amt) + ' at ' + SPEND.at + '. Snap the table for Friday dinners');
    b.innerHTML = '<span class="r15-ban__i" aria-hidden="true"><img src="../favicon.ico?app" alt="" draggable="false"></span><span class="r15-ban__t" aria-hidden="true"><span class="r15-ban__h"><span>Pool</span><span>now</span></span>' +
      '<b>You paid ' + fmt(SPEND.amt) + ' at ' + SPEND.at + '</b><span class="r15-ban__s">Snap the table for ' + esc(D.pool('fd').name) + '</span></span>';
    app.appendChild(b);
    b.addEventListener('click', function () { if (!b._t) { b._t = 1; openSnap(b, photo); } });
    var h = b.offsetHeight + b.offsetTop + 8;
    tick();
    if (!calm) {
      /* it slides down from the top on a spring, as iOS banners do */
      b.style.transform = 'translateY(' + (-h) + 'px)';
      KT.spring({ x0: -h, x1: 0, k: 260, c: 30, eps: 0.3, veps: 6, set: function (x) { b.style.transform = Math.abs(x) < 0.05 ? '' : 'translateY(' + x.toFixed(2) + 'px)'; } });
    }
    /* it stays until tapped; the demo taps it after about 1.4 seconds */
    if (auto) { wait(1400, function () { if (b.isConnected && !b._t) { b.classList.add('is-press'); wait(140, function () { b.click(); }); } }); }
  }
  function openSnap(b, photo) {
    if (b) {
      var h = b.offsetHeight + b.offsetTop + 8;
      tween(0.2, function (k) { b.style.transform = 'translateY(' + (-h * k).toFixed(2) + 'px)'; b.classList.remove('is-press'); }, function () { b.remove(); });
    }
    if (S.screen !== 'pool' || !$('#s-pool.b-page #cstream')) { S.vote.fd = 0; S.pool = 'fd'; S.poolFrom = 'home'; X.renderPool(); X.show('pool', ''); }
    var SH = TAP.snap = openSheet({ cls: 'r15-sheet--fit r15-snap', labelledby: 'r15snapt', from: $('#s-pool .b-plus'),
      html: '<div class="r15-snap__h"><h1 class="r15-st" id="r15snapt" tabindex="-1">Snap the table</h1><p class="r15-snap__s">You paid ' + fmt(SPEND.amt) + ' at ' + SPEND.at + ' · ' + X.others(D.pool('fd')).length + ' friends will see it</p></div>' +
        '<div class="r15-vf"><img src="' + D.photos.hotpot + '" alt="The camera, pointed at the table" draggable="false"><span class="r15-blink" aria-hidden="true"></span>' +
        '<button type="button" class="r15-shutter" data-r15="shutter" aria-label="Take the photo"><i></i></button></div>' +
        '<button type="button" class="r15-quiet" data-r15="nophoto">Post without a photo</button>',
      onClose: function () { TAP.snap = null; if (!TAP.posting) { TAP.busy = false; } } });
    var go = function () { var t = $('#r15snapt', SH.el); if (t) { t.focus({ preventScroll: true }); } };
    wait(60, function () { riseSheet(SH, function () { go(); if (photo === false) { wait(700, function () { var q = $('[data-r15="nophoto"]', SH.el); if (q) { q.click(); } }); } else if (TAP.auto) { wait(900, function () { var s = $('.r15-shutter', SH.el); if (s) { s.classList.add('is-press'); s.click(); } }); } }); });
  }
  /* the shot: a 120ms dark blink over the viewfinder (iOS camera's shutter), a thump, the frame holds */
  function shoot() {
    if (!TAP.snap || TAP.posting) { return; }
    TAP.posting = true;
    var SH = TAP.snap, bl = $('.r15-blink', SH.el), sh = $('.r15-shutter', SH.el);
    thump();
    if (sh) { sh.classList.add('is-press'); }
    tween(0.12, function (k) { bl.style.opacity = (0.9 * Math.sin(Math.PI * k)).toFixed(3); }, function () { bl.style.opacity = '0'; if (sh) { sh.classList.remove('is-press'); } }, function (u) { return u; });
    wait(420, function () { post(true); });
  }
  function post(photo) {
    TAP.posting = true;
    var SH = TAP.snap;
    var land = function () { postMoment(photo); };
    if (SH) { closeSheet(SH, land); } else { land(); }
  }
  function msHTML(photo) {
    var m = 'ms' + Date.now();
    return '<div class="b-row b-mb b-ms is-me is-first is-last" data-who="you" data-g="0" data-m="' + m + '"><div class="b-col">' +
      (photo ? '<div class="r15-ms__ph"><img src="' + D.photos.hotpot + '" alt="Your photo of the table at ' + SPEND.at + '" draggable="false"></div>' : '') +
      '<div class="r14-mb" role="group" aria-label="You paid ' + fmt(SPEND.amt) + ' at ' + SPEND.at + ' with your card ending ' + ME.l4 + '"><span class="k-money">' + money(SPEND.amt, -1) + '</span></div>' +
      '<p class="r14-mb__c">' + SPEND.at + ' · your card •• ' + ME.l4 + '</p></div><img class="b-av r14-mb__f" src="' + face('you') + '" alt="You" draggable="false"></div>';
  }
  /* your moment rises from the bar into the end of the chat, on your side, like a sent message (no fade on the red); then the caption and
     your face come in, the water lowers under it, and your face goes about 600ms later (your own messages carry no face, as in Messages).
     Fix pass 1: the face sits in the right gutter over the bubble's corner (it never pushes the group), so nothing slides sideways */
  function postMoment(photo) {
    var row = window.R13B.push('fd', { k: 'html', h: msHTML(photo) }, !calm);
    if (!row) { TAP.busy = false; TAP.posting = false; return; }
    var lower = function () {
      var sea = $('#bsea'), F = sea && sea._F, b0 = S.bal.fd;
      S.bal.fd = Math.round((b0 - SPEND.amt) * 100) / 100;
      var pb = $('#pbal'); if (pb) { pb.textContent = fmt(S.bal.fd); } /* no rolling digits */
      if (F) { F.depth(window.R13B.level('fd'), 2.6); if (!calm) { F.shove(-46); } } /* 0.3pt per dollar, on a spring with one slosh */
      tick(true);
      var f = $('.r14-mb__f', row);
      wait(600, function () { if (f) { f.classList.add('is-gone'); } wait(260, function () { edgeTidy(); TAP.busy = false; TAP.posting = false; TAP.done = true; }); });
    };
    if (calm) { lower(); return; }
    flyCol(row, lower);
  }
  /* the rise (final polish; Messages' send): the photo and the bubble appear whole just above the bar's top edge at 0.92 and rise to their place
     at 1.0 as one group, right-aligned at the 20pt margin from the first frame (scaled about its bottom-right corner). Never clipped, never
     over the bar's field. */
  function flyCol(row, done) {
    var s = sec('pool'), col = $('.b-col', row), comp = $('#bcomp', s);
    var parts = [$('.r14-mb__c', row), $('.r14-mb__f', row)];
    parts.forEach(function (e) { if (e) { e.style.transition = 'none'; e.style.opacity = '0'; } });
    var sr = s.getBoundingClientRect(), cr = comp.getBoundingClientRect(), w = col.getBoundingClientRect().width;
    var fly = document.createElement('div'); fly.className = 'r15-fly'; fly.setAttribute('aria-hidden', 'true');
    var inner = col.cloneNode(true); var cap = $('.r14-mb__c', inner); if (cap) { cap.remove(); }
    fly.appendChild(inner); fly.style.width = w + 'px'; s.appendChild(fly);
    col.style.visibility = 'hidden';
    var hh = fly.offsetHeight, y0 = cr.top - sr.top - 8 - hh; /* its bottom 8pt above the bar */
    var sc = $('#bscroll', s);
    var place = function (u) {
      /* its place once the chat has glided up to make room (the chat glides to its end on its own spring), so the group rises straight there */
      var r = col.getBoundingClientRect(), x1 = r.left - sr.left, rest = sc ? Math.max(0, sc.scrollHeight - sc.clientHeight - sc.scrollTop) : 0;
      var y1 = Math.min(y0, r.top - sr.top - rest), k = 0.92 + 0.08 * Math.min(1, u);
      fly.style.transform = 'translate3d(' + x1.toFixed(2) + 'px,' + (y0 + (y1 - y0) * u).toFixed(2) + 'px,0) scale(' + k.toFixed(4) + ')';
    };
    place(0);
    KT.spring({ x0: 0, x1: 1, k: 170, c: 26, eps: 0.002, veps: 0.02, set: function (u) { place(u); }, done: function () {
      col.style.visibility = ''; fly.remove();
      parts.forEach(function (e) { if (e) { e.style.transition = 'opacity var(--duration) var(--ease)'; e.style.opacity = ''; } });
      wait(200, done);
    } });
  }
  /* after the landing the header's edge falls between messages (R14's rule), with at most 48pt of room added at the end, so the chat never
     glides far */
  var LINES = '.b-bub:not(:has(.b-poll)), .b-dtx, .b-rc__r, .b-pm__f, .b-day, .b-nm, .b-opt, .r14-mb, .r14-mb__c';
  function edgeTidy() {
    var s = sec('pool'), sc = $('#bscroll', s), st = $('#cstream', s), h = $('#bhead', s); if (!sc || !st || !h) { return; }
    var hb = h.getBoundingClientRect().bottom, used = 0, old = sc.scrollTop;
    for (var it = 0; it < 3; it++) {
      var hit = null;
      /* lines of text, the innermost ones (a bubble holding a vote is judged by its own lines) */
      $$(LINES, st).forEach(function (e) { var r = e.getBoundingClientRect(); if (!hit && r.height && r.top < hb - 1 && r.bottom > hb + 1) { hit = r; } });
      if (!hit) { break; }
      var up = Math.ceil(hit.bottom - hb + 6), down = Math.ceil(hb - hit.top + 6);
      if (used + up <= 48) { used += up; st.style.paddingBottom = used + 'px'; sc.scrollTop = sc.scrollHeight; } /* push it under the header */
      else if (down <= 48) { sc.scrollTop -= down; } /* or bring it out below the header */
      else { break; }
    }
    if (!calm && Math.abs(sc.scrollTop - old) > 0.5) { var to = sc.scrollTop; sc.scrollTop = old; tween(0.24, function (k) { sc.scrollTop = old + (to - old) * k; }); }
  }

  /* ---------- Taps ---------- */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) { return; }
    /* the Pool page header's card button opens the card screen */
    var cb = e.target.closest('#s-pool [data-t="card"]');
    if (cb) { if (!init()) { return; } e.preventDefault(); e.stopPropagation(); openCard('present', cb); return; }
    var t = e.target.closest('[data-r15]'); if (!t || !init()) { return; }
    e.preventDefault(); e.stopPropagation();
    var k = t.getAttribute('data-r15');
    if (k === 'close') { var SH = top(); if (SH) { closeSheet(SH); } }
    else if (k === 'details') { toggleDetails(); }
    else if (k === 'sun') { toggleDetails(); }
    else if (k === 'pay') { pay(false); }
    else if (k === 'paycancel') { payCancel(); }
    else if (k === 'freeze') { setFrozen(!FZ.on); }
    else if (k === 'people') { openPeople(t.closest('.r15-menu') ? $('#r15more') : t); }
    else if (k === 'copy') { copyNumber(); }
    else if (k === 'front') { bringForward(t.getAttribute('data-who')); }
    else if (k === 'mine') { bringForward('you'); }
    else if (k === 'spend') { openSpend(t.getAttribute('data-id')); }
    else if (k === 'shutter') { shoot(); }
    else if (k === 'nophoto') { if (!TAP.posting) { post(false); } }
    else if (k === 'more') { var m = $('#r15menu'); if (m) { var on = m.hidden; m.hidden = !on; m.classList.toggle('is-open', on); if (m._fallback) { m._fallback(on); } } }
  }, true);
  document.addEventListener('click', function (e) { if (!HAS_POP && menuOpen() && !e.target.closest('#r15menu, #r15more')) { closeMenu(); } });

  /* ---------- The switcher's See it, and deep links ---------- */
  function play(kind) {
    if (!init()) { return; }
    if (kind === 'tap' || kind === 'nophoto') { TAP.auto = true; tapFlow(true, kind === 'tap'); return; }
    var after = function () {
      if (kind === 'covered' || kind === 'tilt') { wait(500, tiltDemo); }
      else if (kind === 'pay') { wait(calm ? 0 : 600, function () { pay(true); }); }
      else if (kind === 'details') { wait(calm ? 0 : 500, function () { showDetails(); wait(1600, function () { if (DET.on) { copyNumber(); } }); }); }
      else if (kind === 'freeze') { wait(calm ? 0 : 500, function () { setFrozen(true); wait(calm ? 0 : 2200, function () { setFrozen(false); }); }); }
    };
    if (!CARD) {
      if (S.screen !== 'pool') { S.pool = 'fd'; S.poolFrom = 'home'; X.renderPool(); X.show('pool', ''); }
      wait(calm ? 0 : 450, function () { var b = cardButton(); if (b) { b.click(); } wait(calm ? 0 : 400, after); });
    } else { after(); }
  }
  /* See it on a desktop (no motion permission): a scripted hard tilt. The phone tilts to 25° over 600ms, holds 1.8s, levels over 600ms (on an
     iPhone, tilt it yourself after the first tap) */
  function tiltDemo(hold) {
    var T = KT.T; if (T.on && !T.sim) { return; }
    var t = 0, H2 = hold == null ? 1.8 : hold; T.on = true; T.sim = true;
    KT.anim(function (dt) {
      t += dt; var up = cl(t / 0.6, 0, 1), dn = cl((t - 0.6 - H2) / 0.6, 0, 1), e = function (u) { return u * u * (3 - 2 * u); };
      T.g = HARD * (e(up) - e(dn));
      if (dn < 1 || H2 === Infinity) { return true; }
      T.g = 0; T.on = false; T.sim = false; return false;
    });
  }
  /* the older See it: the phone rocked hard and levelled */
  function rock() {
    var T = KT.T; if (T.on && !T.sim) { return; }
    var t = 0; T.on = true; T.sim = true;
    KT.anim(function (dt) { t += dt; T.g = 0.45 * Math.sin(t * 2 * Math.PI / 2.6) * Math.min(1, t / 0.5); if (t < 5.2) { return true; } T.g = 0; T.on = false; T.sim = false; return false; });
  }
  window.R15 = {
    opt: OPT, open: openCard, close: function () { while (STACK.length) { closeSheet(top(), null, true); } }, play: play, details: showDetails, hide: hideDetails,
    freeze: setFrozen, people: openPeople, front: bringForward, tap: tapFlow, pay: pay, payCancel: payCancel, tilt: tiltDemo, pay_: function () { return { on: PAY.on, stage: PAY.stage }; }, HARD: HARD, card: function () { return MY; }, sheet: function () { return CARD; }, stack: function () { return STACK.slice(); },
    state: function () { return { det: DET.on, busy: DET.busy, frozen: FZ.on, front: ST.front, tap: { busy: TAP.busy, done: !!TAP.done } }; }, ticks: function () { return TICKS; }, PRESENT: PRESENT
  };
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    var s = qs.get('s'), r = qs.get('r15');
    var go = function () {
      if (s === 'card') {
        S.pool = 'fd'; S.poolFrom = 'home'; X.renderPool(); X.show('pool', '');
        var open = function () {
          openCard(still || calm ? '' : 'present');
          if (r === 'details') { if (still) { finishDetailsNow(); } else { wait(calm ? 0 : 600, showDetails); } }
          else if (r === 'freeze') { if (still) { FZ.on = true; MY.freeze(true); paintControls(); } else { wait(calm ? 0 : 600, function () { setFrozen(true); }); } }
          else if (r === 'people') { if (OPT === '3') { bringForward('ana'); } else { openPeople(); } }
          else if (r === 'friend') { bringForward('ana'); }
          else if (r === 'pay') { wait(calm ? 0 : 900, function () { pay(true); }); }
          else if (r === 'tilt') { if (still) { KT.T.on = true; KT.T.sim = true; KT.T.g = HARD; } else { wait(calm ? 0 : 700, function () { tiltDemo(Infinity); }); } }
        };
        if (still) { open(); } else { wait(400, open); }
      }
      if (r === 'tap' || r === 'nophoto') { TAP.auto = true; wait(calm ? 0 : 600, function () { tapFlow(true, r === 'tap'); }); }
    };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
  /* &still=1&r15=details: the details on the card, settled */
  function finishDetailsNow() { if (!MY) { return; } $$('.r15-card__b', MY.el).forEach(function (b) { b.classList.add('is-off'); }); $('.r15-det', MY.el).classList.add('is-on'); DET.on = true; paintControls(); }
})();
