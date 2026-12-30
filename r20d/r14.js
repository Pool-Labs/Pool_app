/* Round 14 · the landing, continuing from Fill the card. Loaded after r12.js and before r13c.js.
   It replaces R12.kit.Fluid with the same shallow-water engine plus what this round needs (a volume source, the crown, two flat layers,
   a canvas that can be resized every frame), so the card, the Pool page and the landing all run one water.
   Shared: Fill the card on the system (the review). ?opt=1 In the card · 2 In the Pool · 3 The whole screen picks where the money lands.
   Deep links: ?opt=N&s=review&p=fd&amt=40 · &r14=land plays the landing straight away · &still=1 no motion.
   Names, photos and amounts are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var OPT = '2'; /* option 2 locked 10 Dec. Round 15: ?opt= now picks the card screen (r15.js), so the landing is always the locked one */
  var KT = window.R12 && window.R12.kit, T = KT.T, G = 2600;
  var X, S, D, K, R, fmt, calm = false, still = false, ready = false;
  var KEY = 'p8-last-add';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function cssv(n) { return getComputedStyle(html).getPropertyValue(n).trim(); }
  function num(n) { return parseFloat(n) || 0; }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; R = X.R; fmt = X.fmt; calm = X.calm; still = !!K.still; ready = true;
    html.classList.add('r14'); html.setAttribute('data-landing', OPT);
    return true;
  }
  function sec(n) { return document.getElementById('s-' + n); }
  function hx(h) { var n = parseInt(String(h).replace('#', ''), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(a, b, w) { var x = hx(a), y = hx(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * w).toString(16)).slice(-2); }).join(''); }
  /* the Pool's water: its colour at the surface deepening down (red: #D93042 → #A3101F); money on its way: the new layer flat in the Pool's
     colour, the settled water below deepening one step further (red-2 → red-3). Never mixed with white. */
  function colours(pid) {
    var c = (X && X.col ? X.col(pid).c : '#D93042').toUpperCase();
    if (c === '#D93042') { return { top: cssv('--color-red') || '#d93042', deep: cssv('--color-red-2') || '#a3101f', deeper: cssv('--color-red-3') || '#730816' }; }
    var d = (KT.DEEP && KT.DEEP[pid]) || mix(c, '#000000', 0.3);
    return { top: c, deep: d, deeper: mix(d, '#000000', 0.32) };
  }

  /* ---------- Haptics and sound: R12's tick (the iOS switch trick) and thump; one soft plop (ambient audio follows the silent switch) ---------- */
  var TICKS = 0, AC = null;
  function tick(strong) { TICKS += 1; KT.tick(!!strong); }
  function thump() { TICKS += 1; KT.thump(); }
  function ensureAudio() {
    if (AC || still) { return; }
    try { if (navigator.audioSession) { navigator.audioSession.type = 'ambient'; } var A = window.AudioContext || window.webkitAudioContext; if (A) { AC = new A(); } } catch (e) { AC = null; }
  }
  function plop(loud) {
    if (!AC) { return; }
    try {
      if (AC.state === 'suspended') { AC.resume(); }
      var t = AC.currentTime + 0.01, g = AC.createGain(), o = AC.createOscillator(), b = AC.createOscillator(), gb = AC.createGain();
      /* a water drop: a short sine that rises in pitch (the cavity closing), over a soft low body */
      o.type = 'sine'; o.frequency.setValueAtTime(380, t); o.frequency.exponentialRampToValueAtTime(980, t + 0.075);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud ? 0.2 : 0.12, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
      b.type = 'sine'; b.frequency.setValueAtTime(150, t); b.frequency.exponentialRampToValueAtTime(70, t + 0.16);
      gb.gain.setValueAtTime(0.0001, t); gb.gain.exponentialRampToValueAtTime(loud ? 0.16 : 0.08, t + 0.01); gb.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g); g.connect(AC.destination); b.connect(gb); gb.connect(AC.destination);
      o.start(t); o.stop(t + 0.21); b.start(t); b.stop(t + 0.22);
    } catch (e) {}
  }

  /* =====================================================================================================================================
     The water. R12's shallow-water engine (columns of height h and fluxes q between them; waves run to the walls and reflect; tilt is a
     body force; the idle swell is two slow travelling waves). Added here:
       add(x, V)   a volume source at x (V in pt², negative drains): the surface mounds there and the mound runs out to the walls
       crown(x)    a few flat droplets thrown up from the surface; they fall back under gravity and ripple where they land
       layer()     two flat layers while money is on its way: the new layer on top, a single soft edge, the settled water deepening below;
                   the edge moves with the surface in proportion to its depth (linear shallow-water motion)
       fixed N     the canvas can be resized every frame (the card opening into the screen) without the water starting over
     ===================================================================================================================================== */
  function Fluid(host, o) {
    o = o || {};
    var F = { host: host, o: o, W: 0, CH: 0, N: 0, dx: 3.2, h: null, q: null, q2: null, lv: -1, tg: o.depth || 0, rate: o.rate || 2.2,
              c: o.c || 520, damp: o.damp == null ? 1.05 : o.damp, head: o.head || 0, parts: [], jets: [], rings: [], stream: null };
    var cv = document.createElement('canvas'); cv.className = o.cls || 'b-fl'; cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild); F.cv = cv; F.x = cv.getContext('2d');
    var ys = null, ds = null;
    function quiet() { return calm || !!o.still; }
    F.size = function () {
      var w = cv.offsetWidth, hh = cv.offsetHeight, d = Math.min(2, window.devicePixelRatio || 1);
      if (!w || !hh) { return false; }
      if (!F.N || Math.abs(w - F.W) > 0.01 || Math.abs(hh - F.CH) > 0.01) {
        /* droplets in the air keep their place relative to the water when the container grows */
        if (F.N && F.CH) { var dy = hh - F.CH; F.parts.forEach(function (P) { P.y += dy; }); }
        F.W = w; F.CH = hh; F.VH = hh; cv.width = Math.round(w * d); cv.height = Math.round(hh * d); F.x.setTransform(d, 0, 0, d, 0, 0);
        if (!F.N) { var N = Math.max(8, Math.round(w / 3.2)); F.N = N; F.h = new Float32Array(N); F.q = new Float32Array(N + 1); F.q2 = new Float32Array(N + 1); ys = new Float32Array(N + 1); ds = new Float32Array(N + 1); }
        F.dx = w / F.N; if (F.lv < 0) { F.lv = F.tg; }
      }
      return true;
    };
    function swell(x) {
      var A = (o.swell || 0) * (KT.WK ? 0.4 + 0.6 * KT.WK.k : 1); if (!A || !F.W) { return 0; } /* R20c: still water */
      var t = quiet() ? 0 : KT.WK ? KT.WK.t : performance.now() / 1000, W = F.W, k = o.swellS || 1;
      return A * (0.62 * Math.sin(2 * Math.PI * x / (W * 0.92) - t * 1.7 * k) + 0.38 * Math.sin(2 * Math.PI * x / (W * 0.46) + t * 2.6 * k + 1.3));
    }
    F.swell = swell;
    /* surface height (pt from the canvas top) at x */
    F.sy = function (x) {
      if (!F.N) { return F.CH; }
      var u = x / F.dx - 0.5, i = Math.floor(u), f = u - i, a = F.h[cl(i, 0, F.N - 1)], b = F.h[cl(i + 1, 0, F.N - 1)];
      return F.CH - F.lv - (a + (b - a) * f) - swell(x);
    };
    F.depth = function (px, rate) { F.tg = px; if (rate) { F.rate = rate; } if (quiet() || F.lv < 0) { F.lv = px; } };
    F.shove = function (p) { if (!F.N || quiet()) { return; } for (var i = 1; i < F.N; i++) { F.q[i] += p; } };
    F.push = function (x, A, sg) {
      if (!F.N) { return; } sg = sg || 9;
      for (var i = 1; i < F.N; i++) { var d = i * F.dx - x; if (Math.abs(d) < sg * 4) { F.q[i] += A * (d / sg) * Math.exp(-d * d / (2 * sg * sg)); } }
    };
    /* symmetric slosh: water runs from the middle to the walls (p > 0) or back (p < 0); the volume stays the same */
    F.spread = function (p) { if (!F.N || quiet()) { return; } for (var i = 1; i < F.N; i++) { F.q[i] += p * Math.sin(2 * Math.PI * (i * F.dx - F.W / 2) / F.W); } };
    /* a volume source: V pt² of water enters (or leaves) at x, spread over a Gaussian of width sg; the mean level rises by V / W */
    F.add = function (x, V, sg) {
      if (!F.N || !V) { return; } sg = sg || 24;
      var w = 0, i, g, h = F.h, dx = F.dx, N = F.N;
      for (i = 0; i < N; i++) { g = Math.exp(-Math.pow(((i + 0.5) * dx - x) / sg, 2) / 2); w += g; }
      if (!w) { return; } var k = V / (w * dx);
      for (i = 0; i < N; i++) { g = Math.exp(-Math.pow(((i + 0.5) * dx - x) / sg, 2) / 2); h[i] += k * g; }
    };
    F.mean = function () { var s = 0; for (var i = 0; i < F.N; i++) { s += F.h[i]; } return F.N ? s / F.N : 0; };
    F.crown = function (x, n, v) {
      if (quiet() || !F.N) { return; }
      var sy = F.sy(x);
      for (var j = 0; j < n; j++) {
        var side = j % 2 ? 1 : -1, s = (j + 1) / n;
        F.parts.push({ x: x + side * (3 + 9 * s), y: sy - 1, vx: side * (24 + 64 * s) * (0.85 + 0.3 * Math.random()), vy: -v * (0.78 + 0.22 * Math.random()) * (1 - 0.25 * s), r: 1.9 + 1.4 * (1 - s) });
      }
    };
    F.hit = function (x, k, R) {
      if (quiet() || !F.N) { return; } k = k || 1; R = R || 6;
      F.push(x, 3600 * k * (R / 9), Math.max(9, R * 1.25));
      var sy = F.sy(x), n = k > 0.6 ? 7 : 3;
      for (var j = 0; j < n; j++) {
        var side = j % 2 ? 1 : -1, sp = 0.55 + Math.random() * 0.7, big = j < 2 ? 1.25 : 0.8 + Math.random() * 0.5;
        F.parts.push({ x: x + side * (R * 0.6 + Math.random() * R), y: sy - 2, vx: side * (40 + 130 * Math.random()) * k, vy: -(170 + 170 * sp) * Math.sqrt(k), r: Math.max(1.6, R * 0.24 * big) });
      }
      if (k > 0.5) { F.jets.push({ x: x, j: 0, v: 0, t: -0.14, v0: (380 + 50 * Math.random()) * Math.sqrt(k), k: k * Math.min(1.4, R / 7), rb: Math.max(2.6, R * 0.38), pinched: false }); }
    };
    F.pour = function () {};
    F.step = function (dt) {
      if (!F.size()) { return; }
      var N = F.N, h = F.h, q = F.q, q2 = F.q2, dx = F.dx, i;
      if (dt) {
        var tilt = 0;
        if (!quiet()) {
          tilt = o.tilt === false ? 0 : (T.on ? Math.tan(T.g) * (o.tiltK || 0.5) : 0);
          if (!T.on && o.amb !== 0) { var tn = performance.now() / 1000, am = o.amb == null ? 1 : o.amb; tilt += am * (0.011 * Math.sin(tn * 0.9 + 0.6) + 0.006 * Math.sin(tn * 1.7 + 1.9)); }
          if (KT.WK) { tilt *= KT.WK.k; }
          if (o.bias) { tilt += o.bias; } /* Round 15: a brief push from outside (the card's water moving again after it unfreezes) */
        }
        F.lv += (F.tg - F.lv) * (1 - Math.exp(-F.rate * dt));
        var c2 = F.c * F.c, n = Math.max(1, Math.ceil(F.c * dt / (0.45 * dx))), st = dt / n, keep = Math.exp(-(F.damp + (KT.WK ? 5 * (1 - KT.WK.k) : 0)) * st), cap = Math.max(10, F.lv * 0.9);
        for (var it = 0; it < n; it++) {
          for (i = 1; i < N; i++) { q[i] += st * (-c2 * ((h[i] - h[i - 1]) / dx - tilt)); }
          for (i = 1; i < N; i++) { q2[i] = (q[i] + 0.06 * (q[i - 1] - 2 * q[i] + q[i + 1])) * keep; }
          q2[0] = 0; q2[N] = 0;
          for (i = 0; i < N; i++) { h[i] -= st * (q2[i + 1] - q2[i]) / dx; if (h[i] > cap) { h[i] = cap; } else if (h[i] < -cap) { h[i] = -cap; } }
          var tmp = q; q = q2; q2 = tmp;
        }
        F.q = q; F.q2 = q2;
        /* a managed level (the card): what the source added is folded into the level, so the level is the volume */
        if (o.fold) { var m = F.mean(); if (m) { for (i = 0; i < N; i++) { h[i] -= m; } F.lv += m; F.tg += m; } }
        F.jets = F.jets.filter(function (J) {
          J.t += dt; if (J.t < 0) { return true; }
          if (!J.go) { J.go = 1; J.v = J.v0; F.push(J.x, -380 * J.k, 7); }
          J.v -= G * dt; J.j += J.v * dt;
          if (!J.pinched && J.v < 110 && J.j > 8) {
            J.pinched = true; var top = F.sy(J.x) - J.j, rb = J.rb || 3.4;
            F.parts.push({ x: J.x, y: top + rb, vx: (Math.random() - 0.5) * 16, vy: -(J.v + 110), r: rb });
            F.parts.push({ x: J.x, y: top + rb * 3.2, vx: (Math.random() - 0.5) * 10, vy: -(J.v + 40), r: rb * 0.5 });
            J.j -= rb * 3.6;
          }
          if (J.j <= 0 && J.v < 0) { F.push(J.x, 260 * J.k, 7); return false; }
          return true;
        });
        F.parts = F.parts.filter(function (P) {
          P.vy += G * dt; P.x += P.vx * dt; P.y += P.vy * dt;
          if (P.x < P.r) { P.x = P.r; P.vx = Math.abs(P.vx) * 0.4; } else if (P.x > F.W - P.r) { P.x = F.W - P.r; P.vx = -Math.abs(P.vx) * 0.4; }
          if (P.y < P.r && P.vy < 0) { P.y = P.r; P.vy = -P.vy * 0.3; } /* the card's top is a wall too */
          if (P.vy > 0 && P.y >= F.sy(P.x)) { F.push(P.x, 110 + 70 * P.r, 7); return false; }
          return P.y < F.CH + 20;
        });
      }
      draw();
    };
    function draw() {
      var c = F.x, W = F.W, CH = F.CH, N = F.N, dx = F.dx, base = CH - F.lv, i, x;
      c.clearRect(0, 0, W, CH);
      for (i = 0; i <= N; i++) { x = i * dx; var a = F.h[Math.max(0, i - 1)], b = F.h[Math.min(N - 1, i)]; ds[i] = (a + b) / 2 + swell(x); ys[i] = base - ds[i]; }
      var body = function () { c.beginPath(); c.moveTo(0, CH + 2); for (var k = 0; k <= N; k++) { c.lineTo(k * dx, ys[k]); } c.lineTo(W, CH + 2); c.closePath(); };
      var L = o.layer ? o.layer() : null, k2 = L ? cl(L.k, 0, 1) : 0, top = base - (o.swell || 0) - 4;
      /* R19f: with o.band, the settled water keeps its own colour in both states and only the incoming band is lighter; as it clears the
         band fades into that same water (no darkening, no colour jump) */
      if (o.band) {
        var grb = c.createLinearGradient(0, top, 0, Math.max(top + 1, CH)); grb.addColorStop(0, o.color); grb.addColorStop(1, o.deep || o.color);
        body(); c.fillStyle = grb; c.fill();
        if (k2 > 0) {
          c.save(); body(); c.clip();
          var lbb = Math.max(0, L.b), frb = F.lv > 0 ? Math.min(1, lbb / F.lv) : 0, ybb = CH - lbb;
          /* the band: only above the settled water's own surface (which follows the top one in proportion to its depth) */
          c.beginPath(); c.moveTo(0, -2); c.lineTo(W, -2);
          for (var kb = N; kb >= 0; kb--) { c.lineTo(kb * dx, ybb - ds[kb] * frb); }
          c.closePath(); c.clip();
          c.globalAlpha = k2; c.fillStyle = o.band; c.fillRect(0, 0, W, CH);
          c.restore(); c.globalAlpha = 1;
        }
      } else {
      if (k2 < 1) {
        var gr = c.createLinearGradient(0, top, 0, Math.max(top + 1, CH)); gr.addColorStop(0, o.color); gr.addColorStop(1, o.deep || o.color);
        body(); c.fillStyle = gr; c.fill();
      }
      if (k2 > 0) {
        c.save(); body(); c.clip();
        c.globalAlpha = k2; c.fillStyle = o.color; c.fillRect(0, 0, W, CH);
        /* the settled water: its own surface follows the top one in proportion to its depth; one soft edge (three passes, 3pt) */
        var lb = Math.max(0, L.b), fr = F.lv > 0 ? Math.min(1, lb / F.lv) : 0, yb = CH - lb;
        var g2 = c.createLinearGradient(0, yb - 4, 0, Math.max(yb, CH)); g2.addColorStop(0, o.deep); g2.addColorStop(1, o.deeper || o.deep);
        c.fillStyle = g2;
        [[-3, 0.25], [-1.5, 0.5], [0, 1]].forEach(function (pass) {
          c.globalAlpha = k2 * pass[1]; c.beginPath(); c.moveTo(0, CH + 2);
          for (var k = 0; k <= N; k++) { c.lineTo(k * dx, yb - ds[k] * fr + pass[0]); }
          c.lineTo(W, CH + 2); c.closePath(); c.fill();
        });
        c.restore(); c.globalAlpha = 1;
      }
      }
      if (o.line) { c.beginPath(); for (i = 0; i <= N; i++) { c[i ? 'lineTo' : 'moveTo'](i * dx, ys[i] + (o.lineW || 1.8) / 2); } c.lineWidth = o.lineW || 1.8; c.strokeStyle = o.line; c.stroke(); }
      c.fillStyle = o.drop || o.color;
      F.jets.forEach(function (J) {
        if (J.t < 0 || J.j < 1) { return; }
        var x0 = J.x, s0 = F.sy(x0), j = J.j, rb = (J.rb || 3.4) * (J.pinched ? 0.62 : Math.min(1, 0.45 + j / 30)), wb = 9 * Math.min(1.2, J.k), wn = Math.max(0.9, rb * 0.42), ty = s0 - j + rb;
        c.beginPath(); c.moveTo(x0 - wb, s0 + 3);
        c.bezierCurveTo(x0 - wb * 0.25, s0 + 1, x0 - wn, s0 - j * 0.35, x0 - wn, ty + rb * 1.4);
        c.bezierCurveTo(x0 - wn, ty + rb * 0.6, x0 - rb, ty + rb * 0.5, x0 - rb, ty);
        c.arc(x0, ty, rb, Math.PI, 0);
        c.bezierCurveTo(x0 + rb, ty + rb * 0.5, x0 + wn, ty + rb * 0.6, x0 + wn, ty + rb * 1.4);
        c.bezierCurveTo(x0 + wn, s0 - j * 0.35, x0 + wb * 0.25, s0 + 1, x0 + wb, s0 + 3); c.closePath(); c.fill();
      });
      F.parts.forEach(function (P) { c.beginPath(); c.arc(P.x, P.y, P.r, 0, 2 * Math.PI); c.fill(); });
    }
    F.draw = draw;
    if (!o.manual) { KT.anim(function (dt) { if (!host.isConnected) { return false; } F.step(dt); return true; }); }
    return F;
  }
  KT.Fluid = Fluid; /* r13c.js (the Pool page, the hold glass) now runs on this engine too */

  /* =====================================================================================================================================
     Fill the card. Put a thumb anywhere on the card and drag up (iOS Control Center's slider): the level follows the thumb on a critically
     damped spring (about 80ms behind) and the water enters under the thumb. Past the line, let go: the surge overshoots, throws a small
     crown, thumps, settles. Short: the source reverses, the water drains back and sloshes.
     ===================================================================================================================================== */
  /* the cover's own landmarks, in source pixels (the hot pot photo, 480 square): the table line under the front row's chins, the top of the
     standing friends' heads, the front row's eyes */
  var PHOTO = { n: 480, table: 320, heads: 100, eyes: 258, sit: 345 };
  var LOCAL = 0.17; /* the share of each pour that mounds under the thumb (the rest spreads at once); waves carry the mound to the walls */
  function Card(el, opt) {
    var sea = $('.r14-card__sea', el), grab = $('.r14-grab', el), amtEl = $('.r14-amt', el), nEl = $('.r14-amt__n', el), hEl = $('.r14-amt__h', el), marksEl = $$('.r14-mark', el);
    var H = el.offsetHeight || 300, W = el.offsetWidth || 350, AMT = opt.amt, col = colours(opt.pid);
    /* locked 10 Dec (his note: "not all pool pics will have faces … the liquid can just cover the whole card"): the water fills the whole
       card. Rest is deep enough for the amount under the surface. The thumb moves the water 1:1 to the marks, at most 160pt; on a phone-height
       card (an iPhone 15's 264) the marks are at the brim, 12pt under the top. Let go past them and the surge carries the water over the top
       (FULL, 28pt above it), so the card is covered and no waterline is left across the card's name and balance. */
    var TOP = H - 12, FULL = H + 28, L0 = Math.max(96, Math.round(H * 0.22)) + (window.R16 && window.R16.fillExtra ? window.R16.fillExtra(opt.pid) : 0), LL = Math.min(TOP, L0 + 160); /* R16 option 1: room for "This add opens a new look" */
    if (TOP - LL < 20) { LL = TOP; }
    var C = { el: el, mode: 'rest', L: L0, v: 0, Lt: L0, x: W / 2, amt: 0, best: 0, two: 0, twoTo: 0, Lb: L0, lag: 0, lagV: 0, t: 0, held: false, done: false, surgeT: 0, peaked: false, onTop: null, still: false, local: LOCAL };
    el.style.setProperty('--r14-line', LL + 'px');
    /* the cover is a plain centred crop (cover), with no faces to keep dry: any Pool's photo works, with or without people */
    var phs = $$('.r14-card__ph img', el);
    C.place = function (g) {
      if (!phs.length) { return; }
      var w = PHOTO.n * g.s, l = ((el.offsetWidth || W) - w) / 2, css = 'left:' + l.toFixed(2) + 'px;width:' + w.toFixed(2) + 'px;height:' + w.toFixed(2) + 'px;top:';
      phs[0].style.cssText = css + g.top.toFixed(2) + 'px'; if (phs[1]) { phs[1].style.cssText = css + (g.top + w).toFixed(2) + 'px'; }
      C.ph = g;
    };
    C.cover = function (Wc, Hc) { var s = Math.max(Wc / PHOTO.n, Hc / PHOTO.n); return { s: s, top: (Hc - PHOTO.n * s) / 2 }; };
    C.place(C.cover(W, H));
    var F = C.F = Fluid(sea, { manual: true, cls: 'r14-fl', color: col.top, deep: col.deep, deeper: col.deeper, line: 'rgba(255,255,255,.62)', lineW: 1.2, c: 430, damp: 0.85,
      tiltK: 0.5, depth: L0, men: 0, swell: 2.2, swellS: 0.55, fold: true, layer: function () { return C.two > 0.001 ? { b: C.Lb, k: C.two } : null; } });
    C.L0 = L0; C.LL = LL; C.FULL = FULL;
    function amountAt(L) { return cl(Math.round((L - L0) / (LL - L0) * AMT), 0, AMT); }
    /* ticks: one per $10 crossed; from 85% they close in (every $2) and get a little stronger: the haptic crescendo near the line */
    function marks(a) { return a >= AMT * 0.85 ? 100 + Math.floor((a - Math.ceil(AMT * 0.85)) / 2) : Math.floor(a / 10); }
    var lastMark = 0;
    /* "+$40" is there from the start, solid white on the water (4.7:1 on #D93042). The number filling with the water was cut (10 Dec,
       count=cut); the ticks still carry the count, closing in near the marks, and within $4 the marks brighten */
    var hint = true, near = false;
    function setAmt(a, lv) {
      var p = cl((lv - L0) / (LL - L0), 0, 1);
      var nr = a >= AMT - 4; if (nr !== near) { near = nr; marksEl.forEach(function (m) { m.classList.toggle('is-near', nr); }); }
      if (hint && p > 0.2) { hint = false; hEl.classList.add('is-off'); } else if (!hint && p < 0.02 && C.mode !== 'drag' && !C.done) { hint = true; hEl.classList.remove('is-off'); }
      if (a === C.amt) { return; }
      var m = marks(a);
      if (a > C.amt && m > lastMark && a > 0) { tick(a >= AMT * 0.85); if (C.dbl && a >= AMT * 0.92) { setTimeout(function () { tick(true); }, 40); } } /* R16 option 1: when this add opens a new look, doubles in the last 8% */
      lastMark = m; C.amt = a;
    }
    var SK = 150, SC = 10.5; /* the surge spring: settles in under a second */
    function peakFor(L, v, c) { var x = L, u = v, pk = -1e9, up = v > 0, h = 1 / 600; for (var i = 0; i < 900; i++) { u += (-SK * (x - FULL) - c * u) * h; x += u * h; if (u > 0) { up = true; } if (up && x > pk) { pk = x; } if (up && u < 0) { break; } } return pk; }
    /* the thumb's velocity carries on; the spring's damping is chosen so the level runs 6–10pt past the line (a faster release runs
       further), then settles. A release with almost no speed at the line still gets the smallest surge. */
    function surge(L, v) {
      var want = cl(6.5 + (Math.max(0, v) - 150) / 160, 6.5, 10), v0 = Math.max(0, v), lo, hi, i, mid;
      if (peakFor(L, v0, 4) - FULL >= want) {
        lo = 4; hi = 80; for (i = 0; i < 24; i++) { mid = (lo + hi) / 2; if (peakFor(L, v0, mid) - FULL > want) { lo = mid; } else { hi = mid; } }
        return { v: v0, c: (lo + hi) / 2 };
      }
      lo = v0; hi = 4000; for (i = 0; i < 24; i++) { mid = (lo + hi) / 2; if (peakFor(L, mid, SC) - FULL < want) { lo = mid; } else { hi = mid; } }
      return { v: (lo + hi) / 2, c: SC };
    }
    C.apply = function (dt) {
      /* the level the controller wants (C.L, plus the inertial lag when the card itself moves); the change enters as a volume source at x */
      var want = C.L + C.lag, dL = want - F.lv;
      if (Math.abs(dL) > 1e-4) {
        var f = (calm || C.still) ? 0 : C.local;
        F.lv += (1 - f) * dL; F.tg = F.lv;
        if (f) { F.add(C.x, f * dL * F.W, C.mode === 'flood' ? 64 : 24); }
      }
      F.tg = F.lv;
    };
    C.frame = function (dt) {
      if (!el.isConnected) { return false; }
      C.t += dt;
      if (dt) {
        if (C.mode === 'drag' || C.mode === 'auto') {
          if (calm) { C.L += (C.Lt - C.L) * (1 - Math.exp(-dt / 0.05)); C.v = 0; }
          else { var w = 25, n = 4, h = dt / n; for (var i = 0; i < n; i++) { var a = w * w * (C.Lt - C.L) - 2 * w * C.v; C.v += a * h; C.L += C.v * h; } }
        } else if (C.mode === 'surge') {
          if (calm) { C.L += (FULL - C.L) * (1 - Math.exp(-dt / 0.05)); C.v = 0; if (!C.peaked && Math.abs(C.L - FULL) < 2) { onPeak(); } }
          else {
            var pv = C.v, sc = C.peaked ? SC : C.sc; for (var j = 0, hh = dt / 4; j < 4; j++) { C.v += (-SK * (C.L - FULL) - sc * C.v) * hh; C.L += C.v * hh; }
            if (!C.peaked && pv > 0 && C.v <= 0) { onPeak(); }
          }
          C.surgeT += dt;
          if (C.peaked && !C.settled && (C.surgeT > 0.8 || (Math.abs(C.L - FULL) < 0.25 && Math.abs(C.v) < 3))) { C.settled = true; if (opt.onSettle) { opt.onSettle(C); } }
        } else if (C.mode === 'drain') {
          if (calm) { C.L += (L0 - C.L) * (1 - Math.exp(-dt / 0.05)); C.v = 0; }
          else { for (var k = 0, h2 = dt / 4; k < 4; k++) { C.v += (-95 * (C.L - L0) - 12.5 * C.v) * h2; C.L += C.v * h2; } }
          if (Math.abs(C.L - L0) < 0.3 && Math.abs(C.v) < 2) { C.L = L0; C.v = 0; C.mode = 'rest'; el.classList.remove('is-touched'); }
        }
        if (C.onBefore) { C.onBefore(dt); }
        /* the card itself accelerating (option 1): the water lags, then catches up */
        if (C.acc) { C.lagV += (-260 * C.lag - 14 * C.lagV - C.acc * 0.016) * dt; F.spread(C.acc * 0.0045 * dt); C.lag += C.lagV * dt; C.acc = 0; }
        else if (C.lag || C.lagV) { C.lagV += (-260 * C.lag - 14 * C.lagV) * dt; C.lag += C.lagV * dt; if (Math.abs(C.lag) < 0.02 && Math.abs(C.lagV) < 0.2) { C.lag = C.lagV = 0; } }
        C.two += (C.twoTo - C.two) * (calm ? 1 : 1 - Math.exp(-dt / 0.08));
      }
      C.apply(dt);
      F.step(dt);
      if (!C.done) { setAmt(amountAt(C.L), C.L); }
      place();
      if (C.onAfter) { C.onAfter(dt); }
      return true;
    };
    /* the grabber floats 9pt under the surface at the middle; the amount rides under it, never crossed by the surface */
    var lastG = '', lastA = '';
    function place() {
      if (!F.N) { return; }
      var mx = F.W / 2, y = F.sy(mx), ang = Math.atan2(F.sy(mx + 18) - F.sy(mx - 18), 36) * 57.3;
      var g = 'translate3d(' + (mx - 18).toFixed(1) + 'px,' + (y + 7).toFixed(1) + 'px,0) rotate(' + ang.toFixed(2) + 'deg)';
      if (g !== lastG) { grab.style.transform = g; lastG = g; }
      var aw = amtEl.offsetWidth || 120, lo = y; for (var x = mx - aw / 2 - 8; x <= mx + aw / 2 + 8; x += 8) { lo = Math.max(lo, F.sy(x)); }
      /* it rides under the surface up to the card's middle and stays there as the water covers the card */
      var ay = Math.max(lo + 22, ((el.offsetHeight || H) - (amtEl.offsetHeight || 56)) / 2);
      var t = 'translate3d(' + (mx - aw / 2).toFixed(1) + 'px,' + ay.toFixed(1) + 'px,0)';
      if (t !== lastA) { amtEl.style.transform = t; lastA = t; }
    }
    function onPeak() {
      C.peaked = true; C.done = true; setAmt(AMT, LL);
      thump(); plop(true);
      if (!calm) { F.crown(C.x, 4, 330); }
      /* one colour in the card: the two layers live on the Pool page's water only */
      el.classList.add('is-done'); /* the grabber goes; the amount stays on the surface until the landing takes over */
      if (opt.onPeak) { opt.onPeak(C); }
    }
    /* ---- the thumb ---- */
    var P = null;
    function local(e) { var r = el.getBoundingClientRect(), s = r.width / (el.offsetWidth || r.width); return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s }; }
    el.addEventListener('pointerdown', function (e) {
      if (C.done || C.mode === 'surge' || (e.pointerType === 'mouse' && e.button !== 0)) { return; }
      ensureAudio(); KT.askTilt();
      var p = local(e);
      P = { id: e.pointerId, y0: p.y, L0: C.L, hist: [[performance.now(), p.y]], moved: false };
      C.x = cl(p.x, 14, F.W - 14); C.mode = 'drag'; C.Lt = C.L;
      el.classList.add('is-held', 'is-touched');
      try { el.setPointerCapture(e.pointerId); } catch (er) {}
      e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (!P || e.pointerId !== P.id) { return; }
      var p = local(e), raw = P.L0 + (P.y0 - p.y), now = performance.now();
      if (Math.abs(P.y0 - p.y) > 4) { P.moved = true; }
      /* past the line the water resists (a quarter of the thumb's travel, at most 16pt) */
      C.Lt = raw > LL ? LL + Math.min(16, (raw - LL) * 0.25) : Math.max(L0, raw);
      C.x = cl(p.x, 14, F.W - 14);
      P.hist.push([now, p.y]); while (P.hist.length > 2 && now - P.hist[0][0] > 90) { P.hist.shift(); }
    });
    function up(e) {
      if (!P || e.pointerId !== P.id) { return; }
      var p = P; P = null; el.classList.remove('is-held');
      var h = p.hist, a = h[0], b = h[h.length - 1], dtm = (b[0] - a[0]) / 1000, vth = dtm > 0.012 ? (a[1] - b[1]) / dtm : 0; /* the thumb's last velocity, pt/s upward */
      if (!p.moved) { hint(); return; }
      release(vth);
    }
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', function (e) { if (P && e.pointerId === P.id) { up(e); } });
    function release(vth) {
      /* past the line, or a flick from beyond half way whose speed carries it there (the thumb is where the water is going) */
      var v = Math.max(C.v, vth || 0), lvl = Math.max(C.L, C.Lt);
      var past = lvl >= LL - 3 || (lvl >= L0 + (LL - L0) * 0.55 && lvl + v * 0.14 >= LL);
      if (past) { var sg = surge(C.L, v); C.mode = 'surge'; C.surgeT = 0; C.v = calm ? 0 : sg.v; C.sc = sg.c; if (opt.onCommit) { opt.onCommit(C); } return; }
      /* short: the source reverses; the water drains back to the balance and sloshes */
      C.mode = 'drain'; C.v = Math.min(C.v, 0);
      if (!calm) { F.shove(C.x < F.W / 2 ? -40 : 40); }
    }
    C.release = release;
    /* a tap teaches the gesture: the water lifts a little under the thumb and falls back */
    function hint() { if (calm) { C.mode = 'rest'; el.classList.remove('is-touched'); return; } C.mode = 'drain'; C.L = C.L; C.v = 120; tick(); }
    /* scripted thumb (keyboard confirm, the switcher's See it, deep links): a path of [t, level, x] */
    C.auto = function (path, done) {
      ensureAudio(); C.mode = 'auto'; el.classList.add('is-touched'); var t = 0, i = 0;
      KT.anim(function (dt) {
        if (!el.isConnected) { return false; }
        t += dt; while (i < path.length - 1 && path[i + 1][0] <= t) { i++; }
        var a = path[i], b = path[Math.min(path.length - 1, i + 1)], u = b[0] > a[0] ? cl((t - a[0]) / (b[0] - a[0]), 0, 1) : 1;
        C.Lt = a[1] + (b[1] - a[1]) * u; if (a[2] != null) { C.x = a[2] + ((b[2] == null ? a[2] : b[2]) - a[2]) * u; }
        if (t >= path[path.length - 1][0]) { var v = (path[path.length - 1][1] - path[Math.max(0, path.length - 2)][1]) / Math.max(0.01, path[path.length - 1][0] - path[Math.max(0, path.length - 2)][0]); if (done) { done(v); } else { release(v); } return false; }
        return true;
      });
    };
    KT.anim(C.frame);
    return C;
  }

  /* =====================================================================================================================================
     The review (shared): the page (options 1 and 3) or a sheet over the Pool page (option 2)
     ===================================================================================================================================== */
  function P(id) { return D.pool(id); }
  function others(p) { return X.others(p); }
  /* one people line everywhere: the friends in the Pool (not you), with their faces where there is room */
  function seeLine(p) { var n = others(p).length; return n + (n === 1 ? ' friend' : ' friends') + ' will see it'; }
  function cover(p) { return p.cover ? D.photos[p.cover] : null; }
  function rowsHTML(p) {
    return '<ul class="r14-rows">' + [['people', seeLine(p)], ['bank', 'From your bank •• ' + R.bank], ['clock', 'Lands when your bank sends it']].map(function (r) {
      return '<li>' + K.icon(r[0]) + '<span>' + esc(r[1]) + '</span></li>';
    }).join('') + '</ul>';
  }
  function cardHTML(p, id) {
    var c = cover(p);
    return '<div class="r14-card" id="r14card">' +
      (c ? '<span class="r14-card__ph" aria-hidden="true"><img src="' + c + '" alt="" draggable="false"><img class="r14-ph-m" src="' + c + '" alt="" draggable="false"></span><span class="r14-card__scrim" aria-hidden="true"></span>' : '') +
      '<span class="r14-card__top"><span class="r14-card__n"><b>' + esc(p.name) + '</b><span class="r14-card__ex">Example</span></span><span class="k-money" aria-label="Balance ' + fmt(S.bal[id]) + '">' + fmt(S.bal[id]) + '</span></span>' +
      '<i class="r14-mark" aria-hidden="true"></i><i class="r14-mark r14-mark--r" aria-hidden="true"></i><span class="r14-card__sea" aria-hidden="true"></span>' +
      '<i class="r14-grab" aria-hidden="true"></i>' +
      '<span class="r14-amt" aria-hidden="true"><span class="k-money r14-amt__n"><span>+' + fmt(num(S.add.amt)) + '</span></span><span class="r14-amt__h">Drag up to add</span></span></div>';
  }
  function confirmHTML(p, v) {
    return '<button type="button" class="p8-sr" data-confirm>Add ' + fmt(v) + ' to ' + esc(p.name) + '</button><p class="p8-sr" aria-live="polite" id="r14live"></p>';
  }
  var CUR = null; /* the card in play */
  function review() {
    if (!init()) { return; }
    var id = S.add.pid, p = P(id), v = num(S.add.amt), s = sec('review');
    X.paint(s, id); X.paint(document.getElementById('app'), id);
    s.className = 'k-screen p8-scr p8-over p8-review r14-page';
    s.innerHTML = '<div class="r14-bar"><button class="b-circ" data-back aria-label="Back">' + K.icon('back') + '</button><span class="r14-ex">Example</span></div>' +
      '<div class="r14-head"><h1 class="r14-t">Add ' + fmt(v) + ' to ' + esc(p.name) + '</h1>' + rowsHTML(p) + '</div>' +
      cardHTML(p, id) + confirmHTML(p, v);
    var go = function () { fitCard(s); mountCard($('#r14card', s), id, v); };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); requestAnimationFrame(go); }
  }
  /* the card fills the room under the rows (24 below them) down to its place in the thumb zone: 300 to 500 tall */
  function fitCard(s) {
    var el = $('#r14card', s), head = $('.r14-head', s); if (!el || el._c || !head || !s.offsetHeight) { return; }
    var sr = s.getBoundingClientRect(), hb = head.getBoundingClientRect().bottom - sr.top, sb = num(getComputedStyle(el).bottom);
    el.style.height = Math.round(cl(sr.height - sb - hb - 24, 300, 500)) + 'px';
  }
  function mountCard(el, id, v) {
    if (!el || el._c || !el.offsetHeight) { return; }
    var c = el._c = Card(el, { pid: id, amt: v, onCommit: function () { committing(id, v); }, onPeak: function (C) { commit(id, v); landStart(C); }, onSettle: function (C) { landSettled(C); } });
    CUR = c;
    if (still) { c.still = true; }
  }
  /* option 2: the review is a sheet over the Pool page: a <dialog> opened with show(), the page behind made inert, Esc and a tap above
     it close it, focus goes in and comes back. Not showModal(): the prototype's rating panel has to stay reachable over the sheet. */
  var SH = null;
  function sheetOpen(how) {
    if (!init()) { return; }
    var id = S.add.pid, p = P(id), v = num(S.add.amt);
    S.pool = id; if (!S.poolFrom) { S.poolFrom = 'home'; }
    if (S.screen !== 'pool' || !$('#s-pool.b-page #cstream')) { X.renderPool(); X.show('pool', ''); }
    var ps = sec('pool'); ps.classList.add('r14-back');
    if (SH) { SH.remove(); }
    SH = document.createElement('dialog'); SH.className = 'r14-sheet'; SH.setAttribute('aria-labelledby', 'r14st');
    SH.innerHTML = '<span class="r14-sheet__grab" aria-hidden="true"></span><div class="r14-sheet__h"><h1 class="r14-t" id="r14st">Add ' + fmt(v) + ' to ' + esc(p.name) + '</h1></div>' +
      rowsHTML(p) + cardHTML(p, id) + confirmHTML(p, v);
    X.paint(SH, id);
    var app = document.getElementById('app'), veil = document.createElement('div');
    veil.className = 'r14-veil'; veil.setAttribute('aria-hidden', 'true'); app.appendChild(veil); app.appendChild(SH); SH._veil = veil;
    veil.addEventListener('click', function () { sheetClose(); });
    SH._esc = function (e) { if (e.key === 'Escape') { e.preventDefault(); sheetClose(); } };
    document.addEventListener('keydown', SH._esc);
    SH.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-confirm]'); if (t) { e.preventDefault(); e.stopPropagation(); confirm(); } });
    SH._was = document.activeElement;
    [ps, document.getElementById('tabbar')].forEach(function (e) { if (e) { e.inert = true; } });
    SH.show(); var h1 = $('#r14st', SH); if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
    document.getElementById('app').classList.add('r14-behind');
    var up = function () { SH.classList.add('is-up'); ps.classList.add('is-back'); };
    if (calm || !how) { SH.style.transition = 'none'; up(); requestAnimationFrame(function () { if (SH) { SH.style.transition = ''; } }); } else { requestAnimationFrame(function () { requestAnimationFrame(up); }); }
    var card = $('#r14card', SH);
    mountCard(card, id, v); requestAnimationFrame(function () { mountCard(card, id, v); });
    dragSheet(SH);
    K.at('review');
  }
  /* the sheet's top (grabber, title, rows) drags it down; let go past a third, or flick down, and it closes; otherwise it springs back */
  function dragSheet(sh) {
    var d = null, y = 0;
    var set = function (v) { y = Math.max(0, v); sh.style.transform = y ? 'translateY(' + y.toFixed(1) + 'px)' : ''; };
    sh.addEventListener('pointerdown', function (e) {
      if (e.target.closest('#r14card, button') || (e.pointerType === 'mouse' && e.button !== 0)) { return; }
      d = { id: e.pointerId, y0: e.clientY, t: performance.now(), h: [[performance.now(), e.clientY]] };
      sh.style.transition = 'none'; try { sh.setPointerCapture(e.pointerId); } catch (er) {}
    });
    sh.addEventListener('pointermove', function (e) {
      if (!d || e.pointerId !== d.id) { return; }
      var dy = e.clientY - d.y0; set(dy < 0 ? dy * 0.2 : dy); /* up is resisted */
      var now = performance.now(); d.h.push([now, e.clientY]); while (d.h.length > 2 && now - d.h[0][0] > 90) { d.h.shift(); }
    });
    var up = function (e) {
      if (!d || e.pointerId !== d.id) { return; }
      var a = d.h[0], b = d.h[d.h.length - 1], v = (b[1] - a[1]) / Math.max(0.016, (b[0] - a[0]) / 1000); d = null;
      if (y > sh.offsetHeight / 3 || (v > 600 && y > 12)) { sh.style.transition = ''; set(0); sheetClose(); return; }
      var y0 = y; KT.spring({ x0: y0, x1: 0, k: 420, c: 38, eps: 0.3, veps: 4, set: function (x) { set(x); }, done: function () { sh.style.transition = ''; } });
    };
    sh.addEventListener('pointerup', up); sh.addEventListener('pointercancel', up);
  }
  function sheetClose(after) {
    if (!SH) { return; }
    var sh = SH, ps = sec('pool'); SH = null;
    sh.style.transform = ''; sh.classList.remove('is-up'); ps.classList.remove('is-back');
    document.removeEventListener('keydown', sh._esc); if (sh._veil) { sh._veil.remove(); }
    [ps, document.getElementById('tabbar')].forEach(function (e) { if (e) { e.inert = false; } });
    if (ps.id === 's-pool' && !after) { var b = $('.b-plus', ps); if (b) { b.focus({ preventScroll: true }); } }
    setTimeout(function () { try { sh.close(); } catch (e) {} sh.remove(); ps.classList.remove('r14-back'); document.getElementById('app').classList.remove('r14-behind'); if (after) { after(); } }, calm ? 0 : 250);
  }
  /* open the review the way this option shows it */
  function open(how) {
    if (!init()) { return; }
    CUR = null;
    if (OPT === '2') { sheetOpen(how); return; }
    review(); X.show('review', how || '');
  }

  /* the money: on its way, never arrived. The balance figure stays; the Pool's water shows the new layer. */
  function commit(id, v) {
    if (S.land && S.land.c === CUR) { return; }
    var before = S.bal[id];
    S.pend[id] = Math.round((S.pend[id] + v) * 100) / 100; S.n += 1;
    var m = { id: 'y' + S.n, who: 'you', kind: 'add', amount: v, pool: id, when: 'Just now', ago: 'Just now', photo: null, cap: null, note: '', react: [], pend: true };
    S.mine.unshift(m);
    if (OPT !== '2') { X.chatList(id).push({ k: 'mine', m: m }); }
    try { sessionStorage.setItem(KEY, JSON.stringify({ pool: id, amt: v, t: Date.now() })); } catch (e) {}
    S.land = { pid: id, amt: v, before: before, mid: m.id, m: m, c: CUR };
    var live = $('#r14live'); if (live) { live.textContent = fmt(v) + ' is on its way to ' + P(id).name + '.'; }
  }
  function committing() {}
  /* the hidden button (keyboard and screen readers): the same fill, played for you */
  function confirm() {
    if (!init()) { return; }
    var c = CUR; if (!c || c.done || c.mode === 'surge') { return; }
    var a = c.L0, b = c.LL, x = c.F.W * 0.5;
    if (calm) { c.auto([[0, a, x], [0.2, b, x]]); return; }
    c.auto([[0, a, x], [0.12, a + (b - a) * 0.1, x], [0.46, a + (b - a) * 0.86, x], [0.54, b - 1, x]]);
  }

  /* =====================================================================================================================================
     The landings. Each continues from the settled card, without a restart.
     ===================================================================================================================================== */
  var HOLD = false; /* the judge's clips of single pieces stop before the landing */
  function landStart(C) { if (HOLD) { return; } if (OPT === '3') { setTimeout(function () { flood(C); }, calm ? 0 : 150); } }
  function landSettled(C) { if (HOLD) { return; } if (OPT === '1') { present(C); } else if (OPT === '2') { inPool(C); } }

  /* ---------- 1 · In the card (Apple Wallet presenting a card; Cash App's receipt with one Done) ---------- */
  function present(C) {
    var s = sec('review'), el = C.el, L = S.land, p = P(L.pid), F = C.F;
    s.classList.add('is-land'); el.classList.add('is-in', 'is-lifted');
    var safeB = num(getComputedStyle(html).getPropertyValue('--k-safe-b')) || 0;
    s.insertAdjacentHTML('beforeend', '<div class="r14-l1" role="status">' +
      '<p class="r14-l1__amt r14-in"><span class="k-money">+' + fmt(L.amt) + '</span><span>on its way</span></p>' +
      '<p class="r14-l1__s r14-in">Lands when your bank sends it</p>' +
      '<div class="r14-see r14-in"><span class="r14-faces">' + others(p).slice(0, 5).map(function (id) { return '<img src="' + D.people[id].face + '" alt="">'; }).join('') + '</span><span>' + esc(seeLine(p)) + '</span></div></div>' +
      '<div class="r14-dock"><button type="button" class="r14-quiet r14-in" data-r14="photo">' + K.icon('camera') + 'Add a photo</button>' +
      '<button type="button" class="r14-btn r14-in" data-r14="done">Done</button></div>');
    /* laid out from the bottom: Done and Add a photo low, the words 24 above them, the card 24 above the words. The card goes back to its
       Wallet size (Home's front card, full width × 300): it never stretches; its bottom edge rises with the card covered in the Pool's water */
    var l1 = $('.r14-l1', s), dock = $('.r14-dock', s), Hs = s.offsetHeight;
    var dockTop = Hs - safeB - 32 - dock.offsetHeight, textTop = dockTop - 24 - l1.offsetHeight, h1 = 300, y1 = textTop - 24 - h1;
    l1.style.top = textTop + 'px';
    var h0 = el.offsetHeight, y0 = el.offsetTop, ph0 = C.ph || { s: 1, top: 0 }, Wc = el.offsetWidth;
    /* the photo re-crops to cover the new size; the card stays covered (locked 10 Dec) */
    var ph1 = C.cover(Wc, h1);
    var surf0 = h0 - C.L, surf1 = -28; /* the card stays covered: the surface rides above its top */
    el.style.bottom = 'auto'; el.style.top = y0 + 'px';
    var ins = $$('.r14-in', s);
    /* the words are there from the first frame of the lift (a 200ms fade); the faces and the buttons follow by a beat */
    ins.forEach(function (e, i) { var d = i < 2 ? 0 : 80 + 40 * (i - 2); if (calm || !d) { e.classList.add('is-on'); } else { setTimeout(function () { e.classList.add('is-on'); }, d); } });
    var at = function (k) {
      var h = h0 + (h1 - h0) * k;
      el.style.top = (y0 + (y1 - y0) * k).toFixed(2) + 'px'; el.style.height = h.toFixed(2) + 'px';
      C.place({ s: ph0.s + (ph1.s - ph0.s) * k, top: ph0.top + (ph1.top - ph0.top) * k });
      C.L = h - (surf0 + (surf1 - surf0) * k);
    };
    C.local = 0; C.mode = 'present'; C.present = { y: y1, h: h1 };
    if (calm) { at(1); return; }
    /* the lift: one spring with a small overshoot (ζ 0.8): about 95% there by 240ms, then it settles; the water lags behind the card */
    var k = 0, kv = 0, t = 0, w = 21, z = 0.8, pv = 0;
    C.onBefore = function (dt) {
      if (!dt) { return; }
      t += dt; pv = kv;
      for (var i = 0, s2 = dt / 4; i < 4; i++) { var a = w * w * (1 - k) - 2 * z * w * kv; kv += a * s2; k += kv * s2; }
      C.acc = ((kv - pv) / dt) * (y0 - y1); /* the card's upward acceleration, pt/s² */
      at(k);
      if (t > 1.2 && Math.abs(1 - k) < 0.002 && Math.abs(kv) < 0.01) { at(1); C.onBefore = null; }
    };
  }
  /* Done (option 1): the card slides down into the Pool page, which comes in under it; the Pool's water rises 12pt as it lands */
  function slideDone() {
    var s = sec('review'), L = S.land, el = $('#r14card', s), C = el && el._c; if (!C || !L) { toPool(); return; }
    var id = L.pid, ps = sec('pool');
    if (window.R13B && window.R13B.holdPend) { window.R13B.holdPend(id, true); }
    S.pool = id; S.poolFrom = S.tab || 'home'; X.renderPool(); ps.hidden = false;
    if (window.R13B && window.R13B.tidy) { window.R13B.tidy(); }
    $$('.r14-l1, .r14-dock, .r14-bar', s).forEach(function (e) { e.classList.add('r14-fadeout'); });
    s.classList.add('is-clear');
    var fin = function () { X.show('pool', ''); s.innerHTML = ''; s.className = 'k-screen p8-scr p8-over p8-review'; if (window.R13B) { window.R13B.holdPend(id, false, 3); } tick(); };
    if (calm) { fin(); return; }
    var y = el.offsetTop, end = s.offsetHeight + 24 - y, t = 0;
    C.onBefore = function (dt) {
      if (!dt) { return; }
      t += dt; var u = cl(t / 0.24, 0, 1), e = 1 - Math.pow(1 - u, 3); /* 240ms ease-out, like a sheet going down */
      el.style.transform = 'translateY(' + (end * e).toFixed(2) + 'px)';
      C.acc = 0;
      if (u >= 1) { C.onBefore = null; fin(); }
    };
  }

  /* ---------- 2 · In the Pool (Apple Pay's sheet over the app; Revolut's payment bubble in the chat) ---------- */
  function inPool(C) {
    var L = S.land, id = L.pid;
    if (window.R13B && window.R13B.holdPend) { window.R13B.holdPend(id, true); }
    sheetClose(function () {
      var row = window.R13B && window.R13B.push(id, { k: 'mine', m: L.m }, true);
      if (!row) { if (window.R13B) { window.R13B.holdPend(id, false); } return; }
      var say = $('#bin');
      /* sent like a message from the bar; then a bead swells under your face and falls into the water */
      window.R13B.sent(row, function () {
        var f = $('.r14-mb__f', row) || $('.b-av', row);
        window.R13B.drip(f, L.amt, function () {
          window.R13B.holdPend(id, false, 3);
          setTimeout(function () { if (f) { f.classList.add('is-gone'); } setTimeout(function () { if (window.R13B.tidy) { window.R13B.tidy(true); } }, calm ? 0 : 260); }, calm ? 0 : 600);
          if (say && !say.value) { say.placeholder = 'Say something about it…'; setTimeout(function () { if (say.placeholder !== 'Message' && document.activeElement !== say) { say.placeholder = 'Message'; } }, calm ? 4000 : 6000); }
        });
      });
    });
  }

  /* ---------- 3 · The whole screen (Wise "It all adds up"; R9 "The pool fills"): the card opens into the screen, the surge floods it ---------- */
  function flood(C) {
    var s = sec('review'), el = C.el, L = S.land, p = P(L.pid), F = C.F;
    s.classList.add('is-land'); el.classList.add('is-in');
    var sr = s.getBoundingClientRect(), r = el.getBoundingClientRect(), W = sr.width, H = sr.height;
    var g0 = { l: r.left - sr.left, t: r.top - sr.top, w: r.width, h: r.height, r: 22 }, g1 = { l: 0, t: 0, w: W, h: H, r: 0 };
    el.classList.add('is-open');
    el.style.left = g0.l + 'px'; el.style.top = g0.t + 'px'; el.style.width = g0.w + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto'; el.style.height = g0.h + 'px';
    /* the photo block ends at most 300 down, cropped to the faces (the standing friends' heads to the table); the water fills the rest */
    var safeB = num(getComputedStyle(html).getPropertyValue('--k-safe-b')) || 0;
    var Lend = Math.round(H - Math.min(300, H * 0.4)), bottom0 = g0.t + g0.h, t = 0, D0 = 0.28, gone = false;
    var ph0 = C.ph || { s: 1, top: 0 }, ph1s = Math.max(W / PHOTO.n, (H - Lend) / (PHOTO.sit + 25 - 50)), A0 = (g0.h - C.L - ph0.top) / ph0.s, A1 = PHOTO.sit + 25;
    var ease = function (u) { return 1 - Math.pow(1 - u, 3); };
    var fin = { amt: '+' + fmt(L.amt) };
    /* the words sit 32 above Done */
    s.insertAdjacentHTML('beforeend', '<div class="r14-l3" role="status" style="bottom:' + Math.round(safeB + 32 + 52 + 32) + 'px">' +
      '<p class="k-money r14-l3__amt r14-in">' + fin.amt + '</p>' +
      '<p class="r14-l3__to r14-in">heading to ' + esc(p.name) + '</p>' +
      '<p class="r14-l3__s r14-in">Lands when your bank sends it</p>' +
      '<div class="r14-see r14-in"><span class="r14-faces">' + others(p).slice(0, 5).map(function (id) { return '<img src="' + D.people[id].face + '" alt="">'; }).join('') + '</span><span>' + esc(seeLine(p)) + '</span></div></div>' +
      '<div class="r14-dock r14-dock--l3"><button type="button" class="r14-btn r14-btn--ink r14-in" data-r14="done3">Done</button></div>');
    var ins = $$('.r14-in', s), shown = false;
    var show = function () { ins.forEach(function (e, i) { setTimeout(function () { e.classList.add('is-on'); }, calm ? 0 : 70 * i); }); };
    C.local = 0.13; C.mode = 'flood'; C.v = Math.max(C.v, 0);
    /* one layer: the Pool's colour, flat to the bottom edge, so the ink Done keeps 3:1 against it (any deepening drops it below) */
    var deep0 = C.F.o.deep, deep1 = C.F.o.color;
    var ex = $('.r14-bar .r14-ex', s); if (ex) { ex.classList.add('r14-fadeout'); }
    if (calm) {
      el.style.left = '0px'; el.style.top = '0px'; el.style.width = W + 'px'; el.style.height = H + 'px'; el.style.setProperty('--r', '0px');
      C.place({ s: ph1s, top: (H - Lend) - A1 * ph1s });
      C.F.o.deep = deep1; C.L = Lend; s.classList.add('is-clear'); show(); return;
    }
    /* the level: the surge keeps pouring at the thumb's x; one big wave runs up to about 60%, reflects off the walls, settles */
    var Lpk = Math.round(H * 0.6), Lstart = C.L + (H - bottom0), lv = Lstart, lvV = 260, k = 60, c = 9.5;
    C.onBefore = function (dt) {
      if (!dt) { return; }
      t += dt;
      var u = cl(t / D0, 0, 1), e = ease(u), l = g0.l + (g1.l - g0.l) * e, tp = g0.t + (g1.t - g0.t) * e, w = g0.w + (g1.w - g0.w) * e, h = g0.h + (g1.h - g0.h) * e, rr = g0.r * (1 - e);
      el.style.left = l.toFixed(2) + 'px'; el.style.top = tp.toFixed(2) + 'px'; el.style.width = w.toFixed(2) + 'px'; el.style.height = h.toFixed(2) + 'px'; el.style.setProperty('--r', rr.toFixed(2) + 'px');
      /* the level is held where it is on screen while the card's bottom moves down to the screen's, then the surge carries it up */
      for (var i = 0, s2 = dt / 4; i < 4; i++) { lvV += (-k * (lv - Lend) - c * lvV) * s2; lv += lvV * s2; }
      var bottom = tp + h; C.L = lv - (H - bottom);
      /* the photo rides on the water: its table line stays at the surface, it never comes away from the card's top edge, and it zooms
         from the card's crop to the faces' crop as the card opens */
      var sc = ph0.s + (ph1s - ph0.s) * e, an = A0 + (A1 - A0) * e;
      C.place({ s: sc, top: Math.min(0, (h - C.L) - an * sc) });
      C.F.o.deep = mix(deep0, deep1, e);
      if (!shown && t > 0.62) { shown = true; show(); }
      if (u >= 1 && !gone) { gone = true; s.classList.add('is-clear'); }
      if (t > 2.6 && Math.abs(lv - Lend) < 0.3 && Math.abs(lvV) < 1) { C.L = Lend; C.onBefore = null; }
    };
    C.mode = 'flood';
  }
  /* Done (option 3): the water drains down to the Pool page's level as the page's tint comes in above it; one motion, then the Pool page */
  function floodDone() {
    var s = sec('review'), L = S.land, el = $('#r14card', s), C = el && el._c; if (!C) { toPool(); return; }
    var id = L.pid, H = s.offsetHeight;
    $$('.r14-l3, .r14-dock', s).forEach(function (e) { e.classList.add('r14-fadeout'); });
    /* the Pool page is drawn underneath; its own water and bar wait until ours hands over */
    S.pool = id; X.renderPool(); var ps = sec('pool'); ps.hidden = false; ps.classList.add('r14-hide-sea');
    if (window.R13B && window.R13B.tidy) { window.R13B.tidy(); }
    var ph = $('.r14-card__ph', el), top = $('.r14-card__top', el), scrim = $('.r14-card__scrim', el);
    [ph, top, scrim].forEach(function (e) { if (e) { e.classList.add('r14-fadeout'); e.style.transition = 'opacity ' + (calm ? 0 : 240) + 'ms var(--ease)'; } });
    el.style.background = 'transparent';
    var target = window.R13B && window.R13B.level ? window.R13B.level(id) : 128, bTarget = window.R13B && window.R13B.layerB ? window.R13B.layerB(id) : 116;
    var L0 = C.L, lv = C.L, v = 0, t = 0, col = colours(id), o = C.F.o;
    var end = function () {
      C.onBefore = null; if (window.R13B && window.R13B.layerNow) { window.R13B.layerNow(id); } ps.classList.remove('r14-hide-sea');
      var comp = $('#bcomp', ps); if (comp && !calm) { comp.classList.add('r14-comp-in'); }
      X.show('pool', ''); s.innerHTML = ''; s.className = 'k-screen p8-scr p8-over p8-review'; s.hidden = true;
    };
    if (calm) { C.L = target; C.Lb = bTarget; C.two = 1; o.deep = col.deep; o.deeper = col.deeper; setTimeout(end, 30); return; }
    C.onBefore = function (dt) {
      if (!dt) { return; }
      t += dt;
      for (var i = 0, s2 = dt / 4; i < 4; i++) { v += (-64 * (lv - target) - 13.5 * v) * s2; lv += v * s2; }
      /* the Pool page's water comes in as it drains: the deep tone, and your $40 as the 12pt layer on top */
      C.L = lv; var u = cl((L0 - lv) / Math.max(1, L0 - target), 0, 1); C.Lb = lv - (target - bTarget); C.two = u; C.twoTo = u; C.local = 0;
      o.deep = mix(o.color, col.deep, u); o.deeper = mix(o.color, col.deeper, u);
      /* the swell grows to the Pool page's (same speed, so its phase already matches) for a seamless hand-over */
      C.F.o.swell = 2.2 + 2 * u;
      if (t > 0.8 && Math.abs(lv - target) < 1 && Math.abs(v) < 8) { C.L = target; C.Lb = bTarget; end(); }
    };
    C.mode = 'flood';
  }

  /* Done (option 1): the Pool page, where your add is a receipt row and the water rises 12pt with the new layer on top */
  function toPool() {
    var L = S.land; if (!L) { return; }
    var id = L.pid;
    if (window.R13B && window.R13B.holdPend) { window.R13B.holdPend(id, true); }
    S.pool = id; S.poolFrom = S.tab || 'home'; X.renderPool(); X.show('pool', calm ? '' : 'fadeout');
    setTimeout(function () { if (window.R13B) { window.R13B.holdPend(id, false, 3); } tick(); }, calm ? 0 : 520);
  }

  /* ---------- taps inside the landings ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('button[data-r14]'); if (!t || !init()) { return; }
    e.preventDefault(); e.stopPropagation();
    var k = t.getAttribute('data-r14');
    if (k === 'done') { slideDone(); }
    else if (k === 'done3') { floodDone(); }
    else if (k === 'photo') { K.toast('Photos are coming'); }
  }, true);

  /* ---------- the switcher's See it, and deep links ---------- */
  function fresh() { S.add = { pid: 'fd', amt: '40', via: 'pick', from: S.screen || 'home' }; }
  function play(kind) {
    if (!init()) { return; }
    var go = function () {
      var c = CUR; if (!c) { return; }
      var a = c.L0, b = c.LL, x = c.F.W * 0.62;
      if (kind === 'fill') { c.auto([[0, a, x], [0.5, a + (b - a) * 0.62, x - 30], [1.1, a + (b - a) * 0.8, x - 10], [1.25, a + (b - a) * 0.8, x - 10]], function () { c.release(0); }); }
      else { c.auto([[0, a, x], [0.42, a + (b - a) * 0.7, x - 20], [0.62, b + 6, x - 24], [0.66, b + 8, x - 24]]); }
    };
    if (S.screen === 'review' || (OPT === '2' && SH)) { if (CUR && !CUR.done && CUR.mode === 'rest') { go(); return; } }
    fresh(); open(S.screen ? 'push' : '');
    setTimeout(go, calm ? 60 : 700);
  }
  window.R14 = {
    opt: OPT, review: review, open: open, confirm: confirm, play: play, Fluid: Fluid,
    ticks: function () { return TICKS; }, card: function () { return CUR; }, sheet: function () { return SH; },
    toPool: toPool, floodDone: floodDone, hold: function (on) { HOLD = on !== false; }
  };
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    var r = qs.get('r14');
    if (r === 'land' && qs.get('s') === 'review') {
      var tries = 0;
      var go = function () {
        var c = CUR; if (!c) { if (tries++ < 60) { requestAnimationFrame(go); } return; }
        if (still) { c.L = c.FULL; c.done = true; stillLand(c); return; }
        setTimeout(function () { play('land'); }, 400);
      };
      go();
    }
  });
  /* &still=1&r14=land: the settled landing without motion */
  function stillLand(c) {
    commit(S.add.pid, num(S.add.amt)); c.el.classList.add('is-done', 'is-in');
    if (OPT === '1') { present(c); } else if (OPT === '2') { inPool(c); } else { flood(c); }
  }
})();
