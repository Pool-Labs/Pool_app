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
    return true;
  }
  function sec(n) { return document.getElementById('s-' + n); }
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
  var OVER = 28, LAGK = 0.16, SPR = 0.0016, SLOSH = 0.55, TILTK = 0.46, DAMP = 3.2; /* LAGK: pt of lag per pt/s² of the card's upward acceleration */
  function Covered(el) {
    var sea = $('.r15-card__sea', el), W = el.offsetWidth || 350, H = el.offsetHeight || 221;
    var red = cssv('--color-red') || '#d93042', red3 = cssv('--color-red-3') || '#730816';
    var C = { el: el, W: W, H: H, lag: 0, lagV: 0, acc: 0, frozen: false };
    var F = C.F = window.R14.Fluid(sea, { manual: true, cls: 'r15-fl', color: red, deep: red3, line: 'rgba(255,255,255,.62)', lineW: 1.2, c: 430, damp: DAMP,
      tiltK: TILTK, depth: H + OVER, swell: 2.2, swellS: 0.55, amb: 1 });
    var o = F.o, base = { swell: 2.2, tiltK: TILTK, amb: 1, damp: DAMP };
    el.classList.add('is-live'); el._c = C;
    var frost = Frost($('.r15-frost', el), W, H);
    C.frame = function (dt) {
      if (!el.isConnected) { return false; }
      if (dt) {
        /* the card accelerating: the water lags (a damped offset driven by the acceleration), then catches up and sloshes */
        if (C.acc) { C.lagV += (-260 * C.lag - 14 * C.lagV - C.acc * LAGK) * dt; F.spread(C.acc * SPR * dt); C.lag += C.lagV * dt; C.acc = 0; }
        else if (C.lag || C.lagV) { C.lagV += (-260 * C.lag - 14 * C.lagV) * dt; C.lag += C.lagV * dt; if (Math.abs(C.lag) < 0.02 && Math.abs(C.lagV) < 0.2) { C.lag = C.lagV = 0; } }
      }
      F.lv = F.tg = H + OVER + C.lag;
      F.step(dt);
      return true;
    };
    /* the highest point of the surface, in card points (negative: above the top, so the card is covered); and the lowest over a span */
    C.surface = function () { var m = -1e9; for (var x = 0; x <= F.W; x += 5) { m = Math.max(m, F.sy(x)); } return m; };
    C.surfaceIn = function (a, b) { var m = -1e9; for (var x = a; x <= b; x += 2) { m = Math.max(m, F.sy(x)); } return m; };
    /* freeze: the swell and tilt stop over ~300ms (ice doesn't slosh), then the ice grows in from the four edges on a smooth, feathered front
       (~650ms) and rests as a frosted rim; the red stays saturated, so every white word keeps 4.5:1. One firm haptic when the ice closes.
       Unfreeze: it melts back to the edges (~500ms) and the water moves again with one small slosh. Reduced motion: a 200ms crossfade. */
    C.freeze = function (on, done, instant) {
      if (C.frozen === on) { if (done) { done(); } return; }
      C.frozen = on;
      if (instant) { o.still = on; frost.draw(on ? 1 : 0); if (done) { done(); } return; }
      if (calm) {
        o.still = on; frost.flat(on);
        if (on) { thump(); }
        if (done) { done(); } return;
      }
      if (on) {
        tween(0.3, function (k) { o.swell = base.swell * (1 - k); o.tiltK = base.tiltK * (1 - k); o.amb = base.amb * (1 - k); F.damp = base.damp + 6 * k; }, function () { o.still = true; }, function (u) { return u; });
        tween(0.65, function (k) { frost.draw(k); }, function () { thump(); if (done) { done(); } }, function (u) { return 1 - Math.pow(1 - u, 2); });
      } else {
        tween(0.5, function (k) { frost.draw(1 - k); }, function () {
          o.still = false; F.damp = base.damp;
          tween(0.3, function (k) { o.swell = base.swell * k; o.tiltK = base.tiltK * k; o.amb = base.amb * k; }, null, function (u) { return u; });
          /* one small slosh: a brief push runs the water to one side and back, so its surface shows in the high top corner for a moment */
          var tb = 0; KT.anim(function (dt) { tb += dt; var u = tb / 0.32; o.bias = u < 1 ? SLOSH * Math.sin(Math.PI * u) : 0; return u < 1; });
          if (done) { done(); }
        }, function (u) { return u * u * (3 - 2 * u); });
      }
    };
    KT.anim(C.frame);
    return C;
  }
  /* the ice (final polish): frosted glass on the rim. An element over the water with a 4px backdrop blur and white at 22%, masked to a rim
     18pt deep whose inner edge is feathered over 8pt (solid to 10, nothing past 18), so it reads as frosted glass, not an inner glow, and
     never reaches the words (16–20pt in). It closes in from the four edges on freeze (the rim grows 0 → 18) and melts back on unfreeze. The
     mask is drawn on a hidden canvas (1px per point) from each pixel's distance inside the card's rounded edge. No texture, no glow, no flakes. */
  var RIM = { depth: 18, feather: 8 };
  function Frost(cv, W, H) {
    var R = 22, w = Math.round(W), h = Math.round(H), ice = cv.parentNode.querySelector('.r15-ice');
    cv.width = w; cv.height = h;
    var c = cv.getContext('2d'), img = c.createImageData(w, h), px = img.data, N = w * h, d = new Float32Array(N), i, x, y;
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        i = y * w + x; var X0 = x + 0.5, Y0 = y + 0.5;
        var qx = Math.max(R - X0, X0 - (W - R), 0), qy = Math.max(R - Y0, Y0 - (H - R), 0);
        d[i] = qx > 0 && qy > 0 ? R - Math.hypot(qx, qy) : Math.min(X0, W - X0, Y0, H - Y0);
        px[i * 4] = 255; px[i * 4 + 1] = 255; px[i * 4 + 2] = 255; px[i * 4 + 3] = 0;
      }
    }
    var cur = -1;
    function paint(depth) {
      var FE = RIM.feather, in0 = depth - FE;
      for (var j = 0; j < N; j++) {
        var a = 0, dj = d[j];
        if (depth > 0 && dj < depth) { var u = cl((depth - dj) / FE, 0, 1); a = in0 > 0 ? u * u * (3 - 2 * u) : u * u * (3 - 2 * u) * (depth / FE); }
        px[j * 4 + 3] = Math.round(a * 255);
      }
      c.putImageData(img, 0, 0);
      if (depth <= 0) { ice.style.visibility = 'hidden'; return; }
      var url = 'url(' + cv.toDataURL('image/png') + ')';
      ice.style.webkitMaskImage = url; ice.style.maskImage = url; ice.style.visibility = 'visible';
    }
    return {
      /* k: 0 → 1, the rim's depth grows from the edges */
      draw: function (k) { k = cl(k, 0, 1); if (Math.abs(k - cur) < 1e-4) { return; } cur = k; ice.style.opacity = ''; paint(RIM.depth * k); },
      /* reduced motion: the resting rim as a 200ms crossfade, nothing moves */
      flat: function (on) {
        cur = -1; paint(RIM.depth);
        if (still) { ice.style.opacity = on ? '1' : '0'; return; }
        var a0 = parseFloat(ice.style.opacity || (on ? '0' : '1')), t = 0;
        KT.anim(function (dt) { t += dt; var u2 = Math.min(1, t / 0.2); ice.style.opacity = (a0 + ((on ? 1 : 0) - a0) * u2).toFixed(3); return u2 < 1; });
      }
    };
  }

  /* ---------- The card face (fix pass 1: one layout on every card): the Pool's name top left, "Pool" top right (Titan One, the card
     wordmark; the logo itself is never redrawn), the holder bottom left, the last four bottom right. Your card is the Pool's water with white
     words; a friend's card (option 3) is the Pool's tint with ink words. In the stack, a card behind shows its strip instead: the face, the
     name and (friends) the latest spend. The balance is on the screen, not the card. ---------- */
  function fidHTML() {
    return '<svg class="r15-fid" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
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
      return '<div class="r15-card is-me" data-who="you">' +
        '<span class="r15-card__ph" aria-hidden="true"><img src="' + D.photos.hotpot + '" alt="" draggable="false"></span><span class="r15-card__sea" aria-hidden="true"></span>' +
        mulHTML() + '<span class="r15-ice" aria-hidden="true"></span><canvas class="r15-frost" aria-hidden="true"></canvas>' +
        waterFace('you') + detHTML() + fidHTML() +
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
  function closeSheet(SH, after, quick) {
    var i = STACK.indexOf(SH); if (i < 0) { return; }
    STACK.splice(i, 1);
    var el = SH.el, ps = sec('pool'), tb = document.getElementById('tabbar'), app = document.getElementById('app');
    if (SH.o.onClose) { SH.o.onClose(); }
    SH.veil.remove(); el.inert = true;
    if (SH.under) { SH.under.el.inert = false; SH.under.el.classList.remove('is-under'); }
    else { ps.classList.remove('is-back'); [ps, tb].forEach(function (e) { if (e) { e.inert = false; } }); }
    var fin = function () {
      try { el.close(); } catch (e) {} el.remove();
      if (!SH.under) { ps.classList.remove('r14-back'); app.classList.remove('r14-behind'); ps.style.transition = ''; ps.style.transformOrigin = ''; }
      if (after) { after(); }
    };
    /* focus goes back where it came from (the card button, the ••• button, a row) */
    var back = SH.o.returnTo ? SH.o.returnTo() : SH.was;
    if (back && back.isConnected && !after) { back.focus({ preventScroll: true }); }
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
    e.preventDefault(); closeSheet(top());
  });

  /* =====================================================================================================================================
     The card screen
     ===================================================================================================================================== */
  var CARD = null, MY = null, DET = { on: false, busy: false, t: null }, FZ = { on: false, busy: false }, ST = { front: 'you' };
  function cardButton() { return $('#s-pool [data-t="card"]'); }
  function topRow() {
    var x = '<button type="button" class="r15-circ" data-r15="close" aria-label="Close">' + ic('close') + '</button>';
    if (OPT === '2') {
      /* fix pass 1: the two controls carry their names, as Apple Wallet's round card buttons do [0e2e86c6]; 44 targets */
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
  /* options 1 and 3: the sun "Show card details" low and wide, a 44 quiet round Freeze beside it */
  function dockHTML() {
    if (OPT === '2') { return ''; }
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
    var SH = CARD = openSheet({ cls: 'r15-sheet--card r15-sheet--o' + OPT, tall: true, html: sheetHTML(), labelledby: OPT === '2' ? 'r15t' : null, label: 'Your Friday dinners card',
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
    if (sun) {
      sun.hidden = friend;
      var t = FZ.on ? 'Unfreeze card' : (DET.on ? 'Hide details' : 'Show card details');
      if (sun.textContent !== t) { sun.textContent = t; }
      sun.setAttribute('data-r15', FZ.on ? 'freeze' : 'sun');
    }
    if (snow && OPT !== '2') { snow.hidden = friend || FZ.on; }
    if (mineB) { mineB.hidden = !friend; }
    var ctl = function (b, on, icon, label, aria) {
      b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', aria);
      var c = $('.r15-circ', b), l = $('.r15-ctl__l', b); if (c && c.getAttribute('data-i') !== icon) { c.innerHTML = ic(icon); c.setAttribute('data-i', icon); } if (l && l.textContent !== label) { l.textContent = label; }
    };
    if (snow && OPT === '2') { ctl(snow, FZ.on, 'snow', FZ.on ? 'Unfreeze' : 'Freeze', FZ.on ? 'Unfreeze card' : 'Freeze card'); }
    if (eye) { ctl(eye, DET.on, DET.on ? 'eyeoff' : 'eye', DET.on ? 'Hide' : 'Details', DET.on ? 'Hide card details' : 'Show card details'); }
    if (frz) { frz.hidden = !FZ.on; }
  }

  /* ---------- Show card details: a tap, Face ID (the iOS glyph, ~700ms), then the details printed on the card in place of the bottom row ---------- */
  function showDetails() {
    if (!MY || DET.on || DET.busy) { return; }
    if (OPT === '3' && ST.front !== 'you') { return; }
    DET.busy = true;
    var el = MY.el, bot = $('.r15-card__b', el), det = $('.r15-det', el), g = $('.r15-fid', el);
    var parts = function (cls) { return $$(cls, g); }, C = parts('.r15-fid__c'), Fc = parts('.r15-fid__f'), Kc = parts('.r15-fid__k');
    var dash = function (list, v) { list.forEach(function (p) { p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = String(v); }); };
    bot.classList.add('is-off');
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
    var el = MY.el, det = $('.r15-det', el), bot = $('.r15-card__b', el), g = $('.r15-fid', el);
    det.classList.remove('is-on'); bot.classList.remove('is-off'); if (g) { g.classList.remove('is-on'); }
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
    var h = b.offsetHeight + b.offsetTop + 8;
    tween(0.2, function (k) { b.style.transform = 'translateY(' + (-h * k).toFixed(2) + 'px)'; b.classList.remove('is-press'); }, function () { b.remove(); });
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
      if (kind === 'covered') { wait(500, rock); }
      else if (kind === 'details') { wait(calm ? 0 : 500, function () { showDetails(); wait(1600, function () { if (DET.on) { copyNumber(); } }); }); }
      else if (kind === 'freeze') { wait(calm ? 0 : 500, function () { setFrozen(true); wait(calm ? 0 : 2200, function () { setFrozen(false); }); }); }
    };
    if (!CARD) {
      if (S.screen !== 'pool') { S.pool = 'fd'; S.poolFrom = 'home'; X.renderPool(); X.show('pool', ''); }
      wait(calm ? 0 : 450, function () { var b = cardButton(); if (b) { b.click(); } wait(calm ? 0 : 400, after); });
    } else { after(); }
  }
  /* See it on a desktop: the phone rocked hard and levelled (on an iPhone, tilt it yourself after the first tap) */
  function rock() {
    var T = KT.T; if (T.on && !T.sim) { return; }
    var t = 0; T.on = true; T.sim = true;
    KT.anim(function (dt) { t += dt; T.g = 0.45 * Math.sin(t * 2 * Math.PI / 2.6) * Math.min(1, t / 0.5); if (t < 5.2) { return true; } T.g = 0; T.on = false; T.sim = false; return false; });
  }
  window.R15 = {
    opt: OPT, open: openCard, close: function () { while (STACK.length) { closeSheet(top(), null, true); } }, play: play, details: showDetails, hide: hideDetails,
    freeze: setFrozen, people: openPeople, front: bringForward, tap: tapFlow, card: function () { return MY; }, sheet: function () { return CARD; }, stack: function () { return STACK.slice(); },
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
        };
        if (still) { open(); } else { wait(400, open); }
      }
      if (r === 'tap' || r === 'nophoto') { TAP.auto = true; wait(calm ? 0 : 600, function () { tapFlow(true, r === 'tap'); }); }
    };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
  /* &still=1&r15=details: the details on the card, settled */
  function finishDetailsNow() { if (!MY) { return; } $('.r15-card__b', MY.el).classList.add('is-off'); $('.r15-det', MY.el).classList.add('is-on'); DET.on = true; paintControls(); }
})();
