/* Round 12 · the physics language. Loaded after app.js; decorates the Round 11 screens and adds an unlock screen.
   ?opt=a  The pool is water (liquid on the front card, a rim of faces over a liquid band in the pool, Fill the card + a landing that continues, the liquid crosses a marker)
   ?opt=b  The card is the object (tilt parallax, swipe up to flip with a detent, a friend's add arrives as a card, peel-off looks and a deck)
   ?opt=c  Momentum (a sealed card per pool, the last 20% speeds up, three adds stack into one moment, peel together, streaks with a soft crack)
   Deep links: &r12=friend (on s=pool) · &r12=unlock · &r12=crack. Names, photos and amounts are examples. */
(function () {
  'use strict';
  var html = document.documentElement, OPT = html.getAttribute('data-opt') || 'a', qs = new URLSearchParams(location.search);
  var X, S, D, K, fmt, calm = false;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Example data for this round */
  var DEEP = { fd: '#A3101F', st: '#4C98BE', ap: '#0B1626', bd: '#E3B50C' };
  var MARK = { fd: 300, st: 1500, ap: 200, bd: 150 }, NEXT = { fd: 'Sunset', st: 'Tide', ap: 'Ink', bd: 'Lemon' };
  var CONTR = { maya: 80, ana: 40, jo: 40, sam: 0, leo: 40, you: 40 };
  var LOOKS = [['Sunset', '#FFD83A', '#D93042', 1], ['Lemon', '#FFF3A8', '#FFD83A', 0], ['Tide', '#DDF4FF', '#86CBEB', 0], ['Cherry', '#FCE7E9', '#D93042', 1], ['Cloud', '#FFFFFF', '#A9E4FF', 0], ['Ink', '#86CBEB', '#172B47', 1]];
  var STREAK = 4, cracked = qs.get('r12') === 'crack';

  /* ---------- Haptics: iOS Safari ticks when a switch checkbox toggles; vibrate() covers Android ---------- */
  var hz = null, lastTick = 0;
  function tick(force) {
    var now = Date.now(); if (!force && now - lastTick < 34) { return; } lastTick = now;
    try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) { navigator.vibrate(force ? 16 : 7); } } catch (e) {} /* Chrome refuses (and logs) vibrate before the first tap */
    if (document.documentElement.classList.contains('pr-desk')) { return; } /* 20e: on the Mac's rating page there is nothing to feel, and the switch took the cursor out of his note */
    if (!hz) { hz = document.createElement('label'); hz.className = 'r12-hz'; hz.setAttribute('aria-hidden', 'true'); hz.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.appendChild(hz); }
    var fa = document.activeElement; hz.click(); /* 19i: the switch trick must not take focus (VoiceOver and the step's own action keep it) */
    if (fa && fa !== document.activeElement && fa !== document.body && fa.focus) { try { fa.focus({ preventScroll: true }); } catch (e) {} }
  }
  function thump() { tick(true); setTimeout(function () { tick(true); }, 90); }

  /* ---------- Tilt: the gyroscope is asked for on the first tap (iOS), never on load ---------- */
  var T = { on: false, g: 0, b: 0, asked: false };
  function listenTilt() {
    window.addEventListener('deviceorientation', function (e) {
      if (e.gamma == null) { return; }
      T.on = true; T.g = Math.max(-0.45, Math.min(0.45, e.gamma * Math.PI / 180)); T.b = Math.max(-0.5, Math.min(0.5, ((e.beta || 45) - 45) * Math.PI / 180));
    });
  }
  function askTilt() {
    if (T.asked || OPT === 'c') { return; } T.asked = true;
    var DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') { DOE.requestPermission().then(function (r) { if (r === 'granted') { listenTilt(); } }, function () {}); }
  }
  if (!(window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission === 'function')) { T.asked = true; listenTilt(); }

  /* ---------- One frame loop for every liquid and spring ---------- */
  var LQ = [], ANIM = [], running = false, G = 2600;
  /* R20c: still water. WK.k is how alive every liquid is (1 moving, 0 still): the swell, the sway and the tilt all take it. It eases in the loop */
  var WK = { k: 1, to: 1, t: performance.now() / 1000 };
  function loopStart() {
    if (running) { return; } running = true; var t0 = 0;
    requestAnimationFrame(function f(t) {
      var dt = t0 ? Math.min(0.033, (t - t0) / 1000) : 0; t0 = t;
      LQ = LQ.filter(function (L) { return L.host.isConnected; });
      if (!LQ.length && !ANIM.length) { running = false; return; }
      LQ.forEach(function (L) { if (L.step) { L.step(dt); } else { step(L, dt); } });
      WK.t += dt * WK.k; /* the swell's own clock: it stops where it is, so resting water keeps a gentle curve */
      if (WK.k !== WK.to) { WK.k += (WK.to - WK.k) * (1 - Math.exp(-4 * dt)); if (Math.abs(WK.to - WK.k) < 0.004) { WK.k = WK.to; } }
      var cur = ANIM; ANIM = []; ANIM = cur.filter(function (a) { return a(dt) !== false; }).concat(ANIM); /* keeps animations started during this frame */
      requestAnimationFrame(f);
    });
  }
  function anim(fn) { ANIM.push(fn); loopStart(); }
  function spring(o) {
    var x = o.x0, v = o.v0 || 0, t = 0;
    anim(function (dt) {
      if (!dt) { return true; }
      for (var i = 0, h = dt / 4; i < 4; i++) { v += (-o.k * (x - o.x1) - o.c * v) * h; x += v * h; }
      t += dt; o.set(x, v);
      if (t > 0.12 && Math.abs(x - o.x1) < (o.eps || 0.4) && Math.abs(v) < (o.veps || 4)) { o.set(o.x1, 0); if (o.done) { o.done(); } return false; }
      return true;
    });
  }
  function count(el, a, b, dur) {
    if (!el) { return; } if (calm) { el.textContent = fmt(b); return; }
    var t = 0; dur = dur || 0.7;
    anim(function (dt) { t += dt; var p = Math.min(1, t / dur), v = Math.round(a + (b - a) * (1 - Math.pow(1 - p, 3))); el.textContent = fmt(v); return p < 1; });
  }

  /* ---------- Liquid: a flat surface on springs (lab vessel), tilts with the phone, takes drops under gravity ---------- */
  function Liquid(host, o) {
    var L = { host: host, o: o, N: 30, lv: o.level, tg: o.level, th: 0, drops: [], spl: [], W: 0, H: 0, rate: o.rate || 2.4 };
    L.h = new Float32Array(L.N + 1); L.v = new Float32Array(L.N + 1);
    var cv = document.createElement('canvas'); cv.className = 'r12-lq'; cv.setAttribute('aria-hidden', 'true');
    if (o.after && o.after.parentNode === host) { host.insertBefore(cv, o.after.nextSibling); } else { host.insertBefore(cv, host.firstChild); }
    L.cv = cv; L.x = cv.getContext('2d');
    L.size = function () {
      var r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      if (!r.width || !r.height) { return false; }
      if (Math.abs(r.width - L.W) > 1 || Math.abs(r.height - L.H) > 1) { L.W = r.width; L.H = r.height; cv.width = Math.round(L.W * d); cv.height = Math.round(L.H * d); L.x.setTransform(d, 0, 0, d, 0, 0); }
      return true;
    };
    L.sy = function (x) { var i = Math.max(0, Math.min(L.N, Math.round(x / L.W * L.N))); return L.H * (1 - L.lv) - Math.tan(L.th) * (x - L.W / 2) + L.h[i]; };
    L.kick = function (x, p) { var i = Math.round(x / L.W * L.N); for (var j = -3; j <= 3; j++) { var k = i + j; if (k >= 0 && k <= L.N) { L.v[k] += p * (1 - Math.abs(j) / 4); } } };
    L.slosh = function (p) { for (var e = 0; e < 5; e++) { L.v[e] += p * (1 - e / 5); L.v[L.N - e] -= p * (1 - e / 5); } };
    L.drop = function (x, y, onHit) { if (calm) { if (onHit) { onHit(); } return; } L.drops.push({ x: x, y: y, vy: 0, hit: onHit }); };
    L.splash = function (x, n, pw) { var y = L.sy(x), s = o.ds || 1; [[-1, 300], [0.25, 390], [1, 280], [-0.4, 250]].slice(0, n || 3).forEach(function (q) { L.spl.push({ x: x, y: y - 2, vx: q[0] * 110 * s, vy: -q[1] * s * (pw || 1) }); }); };
    LQ.push(L); loopStart(); return L;
  }
  /* ---------- Fluid (Round 13b): the liquid, more physically liquid. Used by the pool page only (Home and Fill the card keep Liquid).
     Linear shallow water in flux form on a column grid: volume is conserved exactly, waves travel at c and reflect off the walls.
     Tilt enters as a body force (the surface reaches its new slope through the walls, so it lags, overshoots and settles).
     A drop pushes water outward (a crater with a rim), the crater rebounds into a jet that pinches off a droplet, and
     crown droplets fall back and ripple. Flat: one colour plus a thin lighter surface line. ---------- */
  function Fluid(host, o) {
    o = o || {};
    var F = { host: host, o: o, W: 0, CH: 0, VH: 0, N: 0, dx: 3.2, h: null, q: null, lv: -1, tg: o.depth || 0, rate: o.rate || 2.2,
              c: o.c || 520, damp: o.damp == null ? 1.05 : o.damp, head: o.head || 0, parts: [], jets: [], rings: [], stream: null, s: 0, still: 0 };
    var cv = document.createElement('canvas'); cv.className = 'b-fl'; cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild); F.cv = cv; F.x = cv.getContext('2d');
    F.size = function () {
      var r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      if (!r.width || !r.height) { return false; }
      if (Math.abs(r.width - F.W) > 0.5 || Math.abs(r.height - F.CH) > 0.5) {
        F.W = r.width; F.CH = r.height; F.VH = F.CH - F.head; cv.width = Math.round(F.W * d); cv.height = Math.round(F.CH * d); F.x.setTransform(d, 0, 0, d, 0, 0);
        var N = Math.max(8, Math.round(F.W / 3.2)); if (N !== F.N) { F.N = N; F.h = new Float32Array(N); F.q = new Float32Array(N + 1); F.q2 = new Float32Array(N + 1); }
        F.dx = F.W / F.N; if (F.lv < 0) { F.lv = F.tg; }
      }
      return true;
    };
    function col(x) { return Math.max(0, Math.min(F.N - 1, Math.floor(x / F.dx))); }
    /* surface height (px from the canvas top) at x, without the meniscus */
    F.sy = function (x) {
      if (!F.N) { return F.CH; }
      var u = x / F.dx - 0.5, i = Math.floor(u), f = u - i, H0 = F.hs || F.h, a = H0[Math.max(0, Math.min(F.N - 1, i))], b = H0[Math.max(0, Math.min(F.N - 1, i + 1))];
      return F.CH - F.lv - (a + (b - a) * f) - swell(x);
    };
    /* the idle swell: two slow travelling waves, a few points high, so the surface is never a ruled line */
    function swell(x) {
      var A = (o.swell || 0) * (0.4 + 0.6 * WK.k); if (!A || !F.W) { return 0; }
      var t = calm ? 0 : WK.t, W = F.W;
      var k = o.swellS || 1;
      return A * (0.62 * Math.sin(2 * Math.PI * x / (W * 0.92) - t * 1.7 * k) + 0.38 * Math.sin(2 * Math.PI * x / (W * 0.46) + t * 2.6 * k + 1.3));
    }
    F.swell = swell;
    F.depth = function (px, rate) { F.tg = px; if (rate) { F.rate = rate; } if (calm || F.lv < 0) { F.lv = px; } };
    /* the container moves sideways (a page sliding in, a shove): the water keeps going and piles up at one wall */
    F.shove = function (p) { if (!F.N || calm) { return; } for (var i = 1; i < F.N; i++) { F.q[i] += p; } };
    /* outward push at x: a crater with a rim; the waves run to the walls and come back */
    F.push = function (x, A, sg) {
      if (!F.N) { return; } sg = sg || 9;
      for (var i = 1; i < F.N; i++) { var d = i * F.dx - x; if (Math.abs(d) < sg * 4) { F.q[i] += A * (d / sg) * Math.exp(-d * d / (2 * sg * sg)); } }
    };
    F.hit = function (x, k, R) {
      if (calm || !F.N) { return; } k = k || 1; R = R || 6;
      /* the crater: water pushed out from where the drop went in, a rim on each side; both rims run to the walls and come back */
      F.push(x, 3600 * k * (R / 9), Math.max(9, R * 1.25));
      var sy = F.sy(x), n = k > 0.6 ? 7 : 3;
      for (var j = 0; j < n; j++) {
        var side = j % 2 ? 1 : -1, sp = 0.55 + Math.random() * 0.7, big = j < 2 ? 1.25 : 0.8 + Math.random() * 0.5;
        F.parts.push({ x: x + side * (R * 0.6 + Math.random() * R), y: sy - 2, vx: side * (40 + 130 * Math.random()) * k, vy: -(170 + 170 * sp) * Math.sqrt(k), r: Math.max(1.6, R * 0.24 * big) });
      }
      if (k > 0.5) { F.jets.push({ x: x, j: 0, v: 0, t: -0.14, v0: (380 + 50 * Math.random()) * Math.sqrt(k), k: k * Math.min(1.4, R / 7), rb: Math.max(2.6, R * 0.38), pinched: false }); }
    };
    F.pour = function (x) { if (x == null) { if (F.stream) { F.stream.off = true; } return; } if (!F.stream || F.stream.off) { F.stream = { x: x, top: 0, bot: 0, v: 0, off: false, t: 0 }; } else { F.stream.x = x; } };
    F.step = function (dt) {
      if (!F.size()) { return; }
      var N = F.N, h = F.h, q = F.q, q2 = F.q2, dx = F.dx;
      if (dt) {
        var tilt = o.tilt === false ? 0 : (T.on ? Math.tan(T.g) * (o.tiltK || 0.5) : 0);
        /* without a gyroscope (a desk, a laptop) the phone still sits in a hand: a slow, small sway keeps the water alive */
        if (!T.on && !calm && o.amb !== 0) {
          var tn = performance.now() / 1000, am = o.amb == null ? 1 : o.amb; tilt += am * (0.011 * Math.sin(tn * 0.9 + 0.6) + 0.006 * Math.sin(tn * 1.7 + 1.9));
        }
        tilt *= WK.k;
        F.lv += (F.tg - F.lv) * (1 - Math.exp(-F.rate * dt));
        var c2 = F.c * F.c, n = Math.max(1, Math.ceil(F.c * dt / (0.45 * dx))), ds = dt / n, keep = Math.exp(-(F.damp + 5 * (1 - WK.k)) * ds), cap = Math.max(10, F.lv * 0.9);
        for (var it = 0; it < n; it++) {
          for (var i = 1; i < N; i++) { q[i] += ds * (-c2 * ((h[i] - h[i - 1]) / dx - tilt)); }
          for (i = 1; i < N; i++) { q2[i] = (q[i] + 0.06 * (q[i - 1] - 2 * q[i] + q[i + 1])) * keep; }
          q2[0] = 0; q2[N] = 0;
          for (i = 0; i < N; i++) { h[i] -= ds * (q2[i + 1] - q2[i]) / dx; if (h[i] > cap) { h[i] = cap; } else if (h[i] < -cap) { h[i] = -cap; } }
          var tmp = q; q = q2; q2 = tmp;
        }
        F.q = q; F.q2 = q2;
        /* jets: the crater closes and throws up a column; its tip pinches into a droplet */
        F.jets = F.jets.filter(function (J) {
          J.t += dt; if (J.t < 0) { return true; }
          if (!J.go) { J.go = 1; J.v = J.v0; F.push(J.x, -380 * J.k, 7); }
          J.v -= G * dt; J.j += J.v * dt;
          if (!J.pinched && J.v < 110 && J.j > 8) {
            /* the tip pinches off: a round droplet and a smaller satellite under it, both thrown up and falling back */
            J.pinched = true; var top = F.sy(J.x) - J.j, rb = J.rb || 3.4;
            F.parts.push({ x: J.x, y: top + rb, vx: (Math.random() - 0.5) * 16, vy: -(J.v + 110), r: rb });
            F.parts.push({ x: J.x, y: top + rb * 3.2, vx: (Math.random() - 0.5) * 10, vy: -(J.v + 40), r: rb * 0.5 });
            J.j -= rb * 3.6;
          }
          if (J.j <= 0 && J.v < 0) { F.push(J.x, 260 * J.k, 7); return false; }
          return true;
        });
        F.rings = F.rings.filter(function (Q) { Q.t += dt; return Q.t < 0.75; });
        /* droplets fly under gravity and ripple where they fall back */
        F.parts = F.parts.filter(function (P) {
          P.vy += G * dt; P.x += P.vx * dt; P.y += P.vy * dt;
          if (P.x < P.r) { P.x = P.r; P.vx = Math.abs(P.vx) * 0.4; } else if (P.x > F.W - P.r) { P.x = F.W - P.r; P.vx = -Math.abs(P.vx) * 0.4; }
          if (P.vy > 0 && P.y >= F.sy(P.x)) { F.push(P.x, 120 + 80 * P.r, 7); return false; }
          return P.y < F.CH + 20;
        });
        /* a poured stream (hold to approve): falls from the top to the surface and stirs it */
        var S = F.stream;
        if (S) {
          S.t += dt; var surf = F.sy(S.x);
          if (!S.off) { S.bot = Math.min(surf, S.bot + (380 + G * S.t) * dt); if (S.bot >= surf - 1 && Math.random() < dt * 30) { F.push(S.x + (Math.random() - 0.5) * 6, 90 + Math.random() * 110, 6); } }
          else { S.v += G * dt; S.top += S.v * dt; S.bot = Math.min(surf, S.bot + 600 * dt); if (S.top >= S.bot) { F.stream = null; } }
        }
      }
      draw();
    };
    function draw() {
      var c = F.x, W = F.W, CH = F.CH, N = F.N, dx = F.dx, base = CH - F.lv, men = o.men == null ? 3 : o.men;
      /* 20f: what is drawn is the surface without its steps (six light passes) and joined by curves, so a wave is round and the white edge stays even */
      var hs = F.hs && F.hs.length === N ? F.hs : (F.hs = new Float32Array(N)), hm = F.hm && F.hm.length === N ? F.hm : (F.hm = new Float32Array(N)), z; hs.set(F.h);
      for (var pa = 0; pa < 6; pa++) { for (z = 0; z < N; z++) { hm[z] = (hs[z ? z - 1 : 0] + 2 * hs[z] + hs[z < N - 1 ? z + 1 : z]) / 4; } hs.set(hm); }
      function curve() { c.moveTo(0, ys[0]); for (var j = 1; j < N; j++) { c.quadraticCurveTo(j * dx, ys[j], (j + .5) * dx, (ys[j] + ys[j + 1]) / 2); } c.lineTo(W, ys[N]); }
      c.clearRect(0, 0, W, CH);
      c.save();
      if (o.r != null) { c.beginPath(); rrect(c, 0, F.head, W, F.VH, o.r); c.clip(); }
      c.beginPath();
      var ys = [];
      for (var i = 0; i <= N; i++) {
        var x = i * dx, a = hs[Math.max(0, i - 1)], b = hs[Math.min(N - 1, i)], y = base - (a + b) / 2 - swell(x);
        y -= men * (Math.exp(-x / 4) + Math.exp(-(W - x) / 4));
        ys.push(y);
      }
      curve(); c.lineTo(W, CH + 2); c.lineTo(0, CH + 2); c.closePath();
      if (o.deep) { var top = base - (o.swell || 0) - 4, gr = c.createLinearGradient(0, top, 0, Math.max(top + 1, CH)); gr.addColorStop(0, o.color); gr.addColorStop(1, o.deep); c.fillStyle = gr; } else { c.fillStyle = o.color; }
      c.fill();
      if (o.line) { var lw = (o.lineW || 1.8) / 2; for (i = 0; i <= N; i++) { ys[i] += lw; } c.beginPath(); curve(); c.lineWidth = o.lineW || 1.8; c.lineJoin = 'round'; c.strokeStyle = o.line; c.stroke(); }
      c.restore();
      c.fillStyle = o.color;
      F.jets.forEach(function (J) {
        if (J.t < 0 || J.j < 1) { return; }
        /* a tapered column: wide where the crater closes, a thin neck, a round bulb on top */
        var x = J.x, s0 = F.sy(x), j = J.j, rb = (J.rb || 3.4) * (J.pinched ? 0.62 : Math.min(1, 0.45 + j / 30)), wb = 9 * Math.min(1.2, J.k), wn = Math.max(0.9, rb * 0.42), ty = s0 - j + rb;
        c.beginPath(); c.moveTo(x - wb, s0 + 3);
        c.bezierCurveTo(x - wb * 0.25, s0 + 1, x - wn, s0 - j * 0.35, x - wn, ty + rb * 1.4);
        c.bezierCurveTo(x - wn, ty + rb * 0.6, x - rb, ty + rb * 0.5, x - rb, ty);
        c.arc(x, ty, rb, Math.PI, 0);
        c.bezierCurveTo(x + rb, ty + rb * 0.5, x + wn, ty + rb * 0.6, x + wn, ty + rb * 1.4);
        c.bezierCurveTo(x + wn, s0 - j * 0.35, x + wb * 0.25, s0 + 1, x + wb, s0 + 3); c.closePath(); c.fill();
      });
      F.parts.forEach(function (P) { c.beginPath(); c.arc(P.x, P.y, P.r, 0, 2 * Math.PI); c.fill(); });
      var S = F.stream;
      if (S && S.bot > S.top) {
        var w = o.streamW || 3.2; c.beginPath(); rrect(c, S.x - w / 2, S.top, w, S.bot - S.top + 4, w / 2); c.fill();
      }
      if (o.label && o.label.text) {
        /* one label, two inks: white where the liquid is, ink above it (both drawn here so they line up exactly) */
        var lx = W / 2, ly = F.head + F.VH / 2 + (o.label.dy || 0);
        c.save(); c.font = o.label.font; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.globalCompositeOperation = 'source-atop'; c.fillStyle = o.label.fill || '#fff'; c.fillText(o.label.text, lx, ly);
        c.globalCompositeOperation = 'destination-over'; c.fillStyle = o.label.ink || '#172B47'; c.fillText(o.label.text, lx, ly);
        c.restore();
      }
    }
    LQ.push(F); loopStart(); return F;
  }
  function rrect(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function dropShape(c, x, y, s, a, fill) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.beginPath();
    c.moveTo(0, -14); c.bezierCurveTo(4, -6, 9, -1, 9, 5); c.arc(0, 5, 9, 0, Math.PI, false); c.bezierCurveTo(-9, -1, -4, -6, 0, -14); c.closePath();
    c.fillStyle = fill; c.fill(); c.lineWidth = 2.2 / s; c.strokeStyle = '#172B47'; c.stroke(); c.restore();
  }
  function step(L, dt) {
    if (!L.size()) { return; }
    var N = L.N, h = L.h, v = L.v, o = L.o;
    if (dt) {
      var thT = (o.tilt === false ? 0 : (T.on ? T.g * 0.8 : 0)) * WK.k, prev = L.th;
      L.th += (thT - L.th) * Math.min(1, dt * 6);
      var d = L.th - prev; if (Math.abs(d) > 1e-5) { L.slosh(d * 7 * L.H); }
      L.lv += (L.tg - L.lv) * Math.min(1, dt * L.rate);
      for (var i = 0; i <= N; i++) { var l = i > 0 ? h[i - 1] - h[i] : 0, r = i < N ? h[i + 1] - h[i] : 0; v[i] += (-h[i] * 40 - v[i] * 1.8 + (l + r) * 230) * dt; }
      for (i = 0; i <= N; i++) { h[i] += v[i] * dt; var cap = L.H * 0.12; if (h[i] > cap) { h[i] = cap; } else if (h[i] < -cap) { h[i] = -cap; } }
      L.drops = L.drops.filter(function (q) { q.vy += G * dt; q.y += q.vy * dt; if (q.y >= L.sy(q.x)) { L.kick(q.x, 170 * (o.ds || 1)); L.splash(q.x, 3, o.sp || 1); if (q.hit) { q.hit(); } return false; } return true; });
      L.spl = L.spl.filter(function (s) { s.vy += G * dt; s.x += s.vx * dt; s.y += s.vy * dt; return !(s.vy > 0 && s.y > L.sy(s.x)); });
    }
    var c = L.x; c.clearRect(0, 0, L.W, L.H); c.beginPath(); c.moveTo(0, L.H + 2);
    for (var k = 0; k <= N; k++) { var x = k / N * L.W; c.lineTo(x, L.H * (1 - L.lv) - Math.tan(L.th) * (x - L.W / 2) + h[k]); }
    c.lineTo(L.W, L.H + 2); c.closePath(); c.fillStyle = o.color; c.fill();
    var ds = o.ds || 1;
    L.drops.forEach(function (q) { dropShape(c, q.x, q.y, ds, 0, o.color); });
    L.spl.forEach(function (s) { dropShape(c, s.x, s.y, ds * 0.46, Math.atan2(s.vy, s.vx) - Math.PI / 2, o.color); });
  }

  /* ---------- Small builders ---------- */
  function face(id, cls) { return '<img class="' + (cls || '') + '" src="' + D.people[id].face + '" alt="' + esc(D.people[id].name) + '">'; }
  function nm(id) { return D.people[id].name; }
  function ringSVG(p) { var C = 2 * Math.PI * 17; return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle class="rb" cx="20" cy="20" r="17"/><circle class="rf" cx="20" cy="20" r="17" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + (C * (1 - p)).toFixed(2) + '"/></svg>'; }
  function setRing(el, p) { var c = $('.rf', el); if (c) { c.setAttribute('stroke-dashoffset', (2 * Math.PI * 17 * (1 - Math.max(0, Math.min(1, p)))).toFixed(2)); } }
  function lookHTML(i, pid, bal, cls) {
    var L = LOOKS[i], p = D.pool(pid);
    return '<span class="r12-look' + (cls ? ' ' + cls : '') + '" style="--a:' + L[1] + ';--b:' + L[2] + ';--tb:' + (L[3] ? '#FFFFFF' : '#172B47') + '" data-look="' + L[0] + '">' +
      '<span class="r"><b>' + esc(p.name) + '</b><span class="r12-wm">Pool</span></span>' +
      '<span class="r"><span class="k-money">' + fmt(bal) + '</span><em>' + L[0] + '</em></span></span>';
  }
  var dropIcon = '<svg class="r12-dropi" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1C7.2 5 11 7.2 11 10.6A5 5 0 0 1 1 10.6C1 7.2 4.8 5 6 1Z"/><path class="r12-crack" d="M3.2 8.6 5.4 10.4 4.6 12 7.6 14"/></svg>';
  function streakChip(extra) { return '<span class="r12-streak' + (cracked ? ' is-cracked' : '') + (extra || '') + '">' + dropIcon + (cracked ? 'Streak cracked' : STREAK + ' Fridays') + '</span>'; }
  function added(pid) { var m = D.pool(pid).members; return m.filter(function (id) { return (CONTR[id] || 0) > 0; }).length + ' of ' + m.length + ' deposited'; }
  function totalC(pid) { return D.pool(pid).members.reduce(function (a, id) { return a + (CONTR[id] || 0); }, 0) || 1; }

  /* ================= Home ================= */
  function lvCard(pid, b) { return Math.max(0.08, Math.min(0.7, 0.5 * b / MARK[pid])); }
  function decoHome() {
    var f = $('#s-home .p10-wfront'); if (!f || f._r12) { return; } f._r12 = 1;
    var pid = f.getAttribute('data-pid'), b = S.bal[pid];
    if (OPT === 'a') {
      f._L = Liquid(f, { color: DEEP[pid], level: lvCard(pid, b), after: $('.k-card__photo', f) });
      if (!calm) { f._L.slosh(70); }
      f.insertAdjacentHTML('beforeend', '<span class="r12-mark" style="bottom:' + (lvCard(pid, MARK[pid]) * 100).toFixed(1) + '%"><i></i><em>' + (b >= MARK[pid] ? NEXT[pid] + ' look is yours' : fmt(MARK[pid] - b) + ' to the ' + NEXT[pid] + ' look') + '</em></span>');
    }
    if (OPT === 'b') {
      f.classList.add('r12-flipcard');
      var p = D.pool(pid), amts = [40, 25, 40, 0, 20, 40];
      f.insertAdjacentHTML('beforeend', '<span class="r12-back" aria-hidden="true"><span class="r12-bk__h"><b>Who’s in</b><span>Adds this month</span></span><span class="r12-bk__g">' +
        p.members.map(function (id, i) { var a = pid === 'fd' ? CONTR[id] : amts[i % amts.length]; return '<span>' + face(id, 'r12-bk__f') + '<em>' + esc(nm(id)) + '</em><b' + (a ? '' : ' class="is-0"') + '>' + (a ? fmt(a) : 'Not yet') + '</b></span>'; }).join('') +
        '</span><span class="r12-bk__ft"><span>Virtual card •• ' + D.cards[pid].last4 + '</span><span>Swipe to turn back</span></span></span>');
      var img = $('.k-card__photo', f);
      if (img) { anim(function () { if (!f.isConnected) { return false; } img.style.transform = 'translate3d(' + (T.g * 18).toFixed(2) + 'px,' + (T.b * 12).toFixed(2) + 'px,0) scale(1.08)'; return true; }); }
    }
    if (OPT === 'c') {
      var st = $('#stack'), nx = $('#r12next');
      var html1 = '<button class="r12-next" id="r12next" data-r12="pool" aria-label="' + esc(D.pool(pid).name) + ', ' + fmt(Math.max(0, MARK[pid] - b)) + ' to open its sealed look">' +
        '<span class="r12-sc"><i></i></span><span class="r12-sb"><span class="r12-sb__t"><b>' + (b >= MARK[pid] ? 'Ready to peel' : fmt(MARK[pid] - b) + ' to open a sealed look') + '</b>' + streakChip() + '</span>' +
        '<span class="r12-bar"><i style="transform:scaleX(' + Math.min(1, b / MARK[pid]).toFixed(3) + ')"></i></span>' +
        (cracked ? '<span class="r12-fix">Friday was missed. One add in Friday dinners by Sunday 8 pm fixes it.</span>' : '') + '</span></button>';
      if (nx) { nx.outerHTML = html1; } else if (st) { st.insertAdjacentHTML('afterend', html1); }
    }
  }

  /* B: swipe up on the front card flips it, with a detent at halfway */
  var fl = null, flipBlock = 0;
  function setAng(f, a) {
    var n = ((a % 360) + 360) % 360, back = n > 90 && n < 270, near = Math.abs(n - 90) < 12 || Math.abs(n - 270) < 12;
    var shown = near ? a + ((Math.abs(n - 90) < 12 ? 90 - n : 270 - n) * 0.55) : a;
    f.style.transform = 'perspective(1100px) rotateX(' + shown.toFixed(1) + 'deg)';
    if (back !== f.classList.contains('is-back')) { f.classList.toggle('is-back', back); tick(true); }
  }
  if (OPT === 'b') {
    document.addEventListener('pointerdown', function (e) {
      var f = e.target.closest && e.target.closest('#s-home .p10-wfront'); if (!f) { return; }
      fl = { f: f, y0: e.clientY, x0: e.clientX, id: e.pointerId, on: false, a0: f.classList.contains('is-back') ? 180 : 0, a: 0, t: Date.now(), y1: e.clientY };
    }, true);
    window.addEventListener('pointermove', function (e) {
      if (!fl || e.pointerId !== fl.id) { return; }
      var dy = e.clientY - fl.y0, dx = e.clientX - fl.x0;
      if (!fl.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.3) { fl.on = true; fl.f.style.transition = 'none'; } else { return; } }
      fl.a = fl.a0 + Math.max(-220, Math.min(220, -dy * 1.05)); fl.vy = e.clientY - fl.y1; fl.y1 = e.clientY;
      setAng(fl.f, fl.a);
    }, true);
    var flUp = function (e) {
      if (!fl || e.pointerId !== fl.id) { return; }
      var d = fl; fl = null; if (!d.on) { return; }
      flipBlock = Date.now();
      var fling = (d.vy || 0) < -6 ? 60 : ((d.vy || 0) > 6 ? -60 : 0), to = Math.round((d.a + fling) / 180) * 180;
      if (calm) { setAng(d.f, to); return; }
      spring({ x0: d.a, x1: to, k: 150, c: 15, eps: 0.3, veps: 6, set: function (x) { setAng(d.f, x); }, done: function () { var n = ((to % 360) + 360) % 360; d.f.style.transform = n === 180 ? 'perspective(1100px) rotateX(180deg)' : ''; } });
    };
    window.addEventListener('pointerup', flUp, true); window.addEventListener('pointercancel', flUp, true);
    document.addEventListener('click', function (e) {
      var f = e.target.closest && e.target.closest('#s-home .p10-wfront'); if (!f) { return; }
      if (Date.now() - flipBlock < 400 || f.classList.contains('is-back')) {
        e.stopPropagation(); e.preventDefault();
        if (Date.now() - flipBlock >= 400 && !calm) { spring({ x0: 180, x1: 360, k: 150, c: 15, eps: 0.3, veps: 6, set: function (x) { setAng(f, x); }, done: function () { f.style.transform = ''; } }); }
      }
    }, true);
  }

  /* ================= The pool page ================= */
  function lvRim(pid, b) { return 0.1 + 0.36 * Math.min(1, b / MARK[pid]); }
  function decoPool() {
    if (html.hasAttribute('data-r13')) { return; } /* Round 13 owns the pool page */
    var h = $('#s-pool .p10-ch'); if (!h || h._r12) { return; } h._r12 = 1;
    var pid = S.pool, p = D.pool(pid), who = $('.p10-ch__who', h);
    if (OPT === 'a') {
      if (who) { who.innerHTML = '<span id="r12who">' + added(pid) + '</span>'; }
      var tot = totalC(pid), n = p.members.length;
      h.insertAdjacentHTML('beforeend', '<div class="r12-rim" id="r12rim">' + p.members.map(function (id, i) {
        return '<span class="r12-rf" data-who="' + id + '" style="left:' + ((i + 0.5) / n * 100).toFixed(2) + '%">' + ringSVG((CONTR[id] || 0) / tot) + face(id) + '</span>'; }).join('') + '</div>');
      var rim = $('#r12rim', h); rim._L = Liquid(rim, { color: DEEP[pid], level: lvRim(pid, S.bal[pid]), ds: 0.72, sp: 0.62 });
      if (!calm) { rim._L.slosh(30); }
    }
    if (OPT === 'c') {
      h.insertAdjacentHTML('beforeend', '<div class="r12-seal" id="r12seal"><button class="r12-sc" data-r12="unlock" aria-label="The sealed look"><i></i></button><div class="r12-sb"><span class="r12-sb__t"><b id="r12left">' + sealText(pid) + '</b>' + streakChip() + '</span>' +
        '<span class="r12-bar"><i id="r12fill" style="transform:scaleX(' + Math.min(1, S.bal[pid] / MARK[pid]).toFixed(3) + ')"></i></span></div></div>');
    }
  }
  function sealText(pid) { var b = S.bal[pid]; return b >= MARK[pid] ? 'Opened · peel it together' : fmt(MARK[pid] - b) + ' to open the sealed look'; }
  function moment(pid, who, amt) {
    S.n = (S.n || 0) + 1;
    var m = { id: 'r12m' + Date.now() + S.n, who: who, kind: 'add', amount: amt, pool: pid, when: 'Just now', ago: 'Just now', photo: null, cap: null, react: [], pend: false };
    S.live.unshift(m); return m;
  }
  function post(pid, who, amt) { X.pushChat(pid, { k: 'm', m: moment(pid, who, amt) }, true); }
  function ensurePool(fn) {
    if (X.S.screen === 'pool' && $('#s-pool .p10-ch')) { fn(); return; }
    window.P8.showPool('fd'); setTimeout(fn, calm ? 30 : 700);
  }

  /* A: a drop falls from Owen's face on the rim into the band; ripple, the level rises, his ring fills */
  function friendA() {
    var rim = $('#r12rim'); if (!rim) { return; }
    var L = rim._L, pid = S.pool, who = 'sam', amt = 40, f = $('[data-who="' + who + '"]', rim) || $('.r12-rf', rim);
    who = f.getAttribute('data-who');
    f.classList.remove('is-hop'); void f.offsetWidth; f.classList.add('is-hop');
    setTimeout(function () {
      var fr = f.getBoundingClientRect(), cr = rim.getBoundingClientRect();
      L.drop(fr.left + fr.width / 2 - cr.left, fr.bottom - cr.top - 6, function () {
        tick(true); var b0 = S.bal[pid]; S.bal[pid] += amt; CONTR[who] = (CONTR[who] || 0) + amt;
        L.tg = lvRim(pid, S.bal[pid]); count($('#pbal'), b0, S.bal[pid]);
        var tot = totalC(pid); $$('.r12-rf', rim).forEach(function (e) { setRing(e, (CONTR[e.getAttribute('data-who')] || 0) / tot); });
        var w = $('#r12who'); if (w) { w.textContent = added(pid); }
        setTimeout(function () { post(pid, who, amt); }, calm ? 0 : 420);
      });
    }, calm ? 0 : 190);
  }

  /* B: a card-sized moment drops in from the top, settles on a spring, then tucks into the balance */
  function friendB() {
    var s = $('#s-pool'), h = $('.p10-ch', s), pid = S.pool, who = 'sam', amt = 40; if (!h) { return; }
    var top = h.getBoundingClientRect().bottom - s.getBoundingClientRect().top + 14;
    s.insertAdjacentHTML('beforeend', '<div class="r12-mc" id="r12mc" style="top:' + top + 'px"><span class="r12-mc__t">' + face(who, 'r12-mc__f') + '<span><b>' + esc(nm(who)) + '</b><em>Just now</em></span></span>' +
      '<span class="k-money r12-mc__amt">+' + fmt(amt) + '</span><span class="r12-mc__b"><span>into ' + esc(D.pool(pid).name) + '</span><span>' + face(who, 'r12-mc__s') + '</span></span></div>');
    var mc = $('#r12mc'), hgt = mc.offsetHeight, y0 = -(top + hgt + 30), hit = false;
    function finish() {
      var bal = $('#pbal'), br = bal.getBoundingClientRect(), mr = mc.getBoundingClientRect();
      mc.style.transition = 'transform .46s cubic-bezier(.55,0,.7,.2), opacity .38s linear .08s';
      mc.style.transform = 'translate(' + (br.left + br.width / 2 - (mr.left + mr.width / 2)).toFixed(0) + 'px,' + (br.top + br.height / 2 - (mr.top + mr.height / 2)).toFixed(0) + 'px) scale(.1)'; mc.style.opacity = '0';
      setTimeout(function () {
        mc.remove(); tick(true); var b0 = S.bal[pid]; S.bal[pid] += amt; count(bal, b0, S.bal[pid]);
        bal.classList.remove('r12-bump'); void bal.offsetWidth; bal.classList.add('r12-bump');
        setTimeout(function () { post(pid, who, amt); }, 300);
      }, calm ? 0 : 470);
    }
    if (calm) { finish(); return; }
    spring({ x0: y0, x1: 0, k: 210, c: 15, v0: 600, eps: 0.6, veps: 10, set: function (y) { mc.style.transform = 'translateY(' + y.toFixed(1) + 'px)'; if (!hit && y >= 0) { hit = true; tick(true); } }, done: function () { setTimeout(finish, 1150); } });
  }

  /* C: three adds in one night stack into one group moment; the last 20% of the bar speeds up and the ticks close in */
  var bar = { p: null, t: 0, run: false };
  function barTo(pid, b, onFull) {
    var fill = $('#r12fill'); if (!fill) { return; }
    var target = Math.min(1, b / MARK[pid]); if (bar.p == null) { bar.p = Math.min(1, (b - 1) / MARK[pid]); }
    if (calm) { bar.p = target; fill.style.transform = 'scaleX(' + target + ')'; if (target >= 1 && onFull) { onFull(); } return; }
    bar.tg = target; bar.full = onFull; if (bar.run) { return; } bar.run = true;
    anim(function (dt) {
      var p = bar.p, v = 0.09 * (p > 0.8 ? 1 + Math.pow((p - 0.8) / 0.2, 2) * 5 : 1);
      var np = Math.min(bar.tg, p + v * dt);
      if (p > 0.8) { var a = Math.floor((p - 0.8) / 0.025), c = Math.floor((np - 0.8) / 0.025); if (c > a) { tick(); } }
      bar.p = np; if (fill.isConnected) { fill.style.transform = 'scaleX(' + np.toFixed(4) + ')'; }
      var l = $('#r12left'); if (l && np < 1) { l.textContent = fmt(Math.max(0, Math.ceil((1 - np) * MARK[pid] / 5) * 5)) + ' to open the sealed look'; }
      if (np >= 1 && bar.full) { var f2 = bar.full; bar.full = null; bar.run = false; f2(); return false; }
      if (np >= bar.tg) { bar.run = false; return false; }
      return true;
    });
  }
  function groupHTML(list) {
    var t = list.reduce(function (a, x) { return a + x[1]; }, 0), names = list.map(function (x) { return nm(x[0]); });
    var said = names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
    return '<div class="r12-gm"><span class="r12-gm__f">' + list.map(function (x) { return face(x[0]); }).join('') + '</span><span class="r12-gm__m"><span><b>' + esc(said) + '</b> deposited ' + fmt(t) + (list.length > 1 ? ' tonight' : '') + '</span><em>' + (list.length > 1 ? list.length + ' adds, stacked into one moment' : 'Just now') + '</em></span><span class="k-money">+' + fmt(t) + '</span></div>';
  }
  function friendC() {
    var pid = S.pool, adds = [['maya', 20], ['ana', 20], ['jo', 20]], got = [], row = null;
    bar.p = Math.min(1, S.bal[pid] / MARK[pid]);
    adds.forEach(function (a, i) {
      setTimeout(function () {
        var b0 = S.bal[pid]; S.bal[pid] += a[1]; got.push(a); count($('#pbal'), b0, S.bal[pid]); moment(pid, a[0], a[1]);
        var st = $('#cstream');
        if (!row || !row.isConnected) { st.insertAdjacentHTML('beforeend', '<div class="p10-row p10-row--m r12-gmrow">' + groupHTML(got) + '</div>'); row = st.lastElementChild; X.toEnd(true); }
        else { row.innerHTML = groupHTML(got); if (!calm) { row.classList.remove('r12-grow'); void row.offsetWidth; row.classList.add('r12-grow'); } }
        tick(true);
        var crossed = b0 < MARK[pid] && S.bal[pid] >= MARK[pid];
        barTo(pid, S.bal[pid], crossed ? function () { opened(pid, a[0]); } : null);
      }, i * (calm ? 0 : 1250));
    });
  }
  function opened(pid, who) {
    thump();
    var sl = $('#r12seal'); if (sl) { sl.classList.add('is-open'); var l = $('#r12left'); if (l) { l.textContent = nm(who) + ' opened it for everyone'; } }
    var st = $('#cstream'); if (!st) { return; }
    st.insertAdjacentHTML('beforeend', '<div class="r12-open"><span class="r12-sc r12-sc--s"><i></i></span><span><b>' + esc(nm(who)) + ' opened it for everyone.</b> The sealed look is ready.</span><button data-r12="unlock">Peel it</button></div>');
    X.toEnd(true);
  }

  /* ================= Unlock screens ================= */
  function closeOv(now) { var o = $('#r12ov'); if (!o) { return; } if (now || calm) { o.remove(); return; } o.classList.remove('is-on'); setTimeout(function () { o.remove(); }, 420); }
  function openOv(inner, cls) {
    closeOv(true);
    var o = document.createElement('div'); o.id = 'r12ov'; o.className = 'r12-ov ' + cls; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Unlock');
    o.innerHTML = '<div class="r12-ov__top"><button class="r12-ov__x" type="button" data-r12="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><span class="r12-ov__k">Friday dinners</span></div>' + inner;
    document.body.appendChild(o);
    if (calm) { o.classList.add('is-on'); } else { requestAnimationFrame(function () { requestAnimationFrame(function () { o.classList.add('is-on'); }); }); }
    return o;
  }
  function say(h, s) { var a = $('#r12h'), b = $('#r12s'); if (a) { a.textContent = h; } if (b) { b.textContent = s; } }

  /* A: drag the card up; the ticks close in near the marker; past it, the next look rises from under the surface */
  function unlockA() {
    var pid = 'fd', p = D.pool(pid), b0 = 280, M = MARK[pid];
    function lv(b) { return Math.max(0.05, Math.min(0.97, (b - 220) / 160)); }
    openOv('<h2 id="r12h">Almost at the Sunset look</h2><p class="r12-sub" id="r12s">Friday dinners is ' + fmt(M - b0) + ' away. Drag the card up to add $40 and take it over the line.</p>' +
      '<div class="r12-ov__mid"><div class="r12-big" id="r12big"><img class="r12-big__ph" src="' + D.photos[p.cover] + '" alt="">' +
      '<span class="r12-mark r12-mark--big" id="r12mk" style="bottom:' + (lv(M) * 100).toFixed(1) + '%"><i></i><em>Sunset look · ' + fmt(M) + '</em></span>' +
      '<span class="r12-big__in"><span class="r"><b>' + esc(p.name) + '</b><span class="r12-wm">Pool</span></span><span class="r"><span class="k-money" id="r12bb">' + fmt(b0) + '</span><span class="r12-plus" id="r12plus"></span></span></span></div>' +
      '<div class="r12-foot" id="r12foot"><p class="r12-hint"><span class="r12-up" aria-hidden="true"><i></i><i></i></span>Drag up on the card</p></div></div>', 'r12-ov--a');
    var big = $('#r12big'), L = Liquid(big, { color: DEEP[pid], level: lv(b0), after: $('.r12-big__ph', big), ds: 1.1 }), d = null, done = false, last = 0, over = false;
    if (!calm) { L.slosh(50); }
    function setAdd(a) {
      var b = b0 + a; L.tg = lv(b); $('#r12plus').textContent = a >= 1 ? '+' + fmt(Math.min(40, Math.round(a))) : '';
      var dist = lv(M) - L.lv, now = Date.now();
      if (dist > 0 && dist < 0.2 && now - last > 40 + 520 * dist / 0.2) { last = now; tick(); }
      var isOver = L.lv >= lv(M);
      if (isOver !== over) { over = isOver; $('#r12mk').classList.toggle('is-hit', over); if (over) { thump(); } }
    }
    big.addEventListener('pointerdown', function (e) { if (done) { return; } d = { y: e.clientY, id: e.pointerId, a: 0 }; L.rate = 14; try { big.setPointerCapture(e.pointerId); } catch (er) {} e.preventDefault(); });
    big.addEventListener('pointermove', function (e) {
      if (!d || e.pointerId !== d.id) { return; }
      var r = Math.max(0, (d.y - e.clientY) / (big.offsetHeight * 0.75)); r = r > 1 ? 1 + (r - 1) * 0.18 : r;
      d.a = 40 * r; setAdd(d.a);
    });
    function up(e) {
      if (!d || e.pointerId !== d.id) { return; }
      var a = d.a; d = null; L.rate = 3;
      if (a < 34) { L.rate = 4; spring({ x0: a, x1: 0, k: 120, c: 18, set: function (x) { setAdd(x); } }); return; }
      done = true; L.rate = 6; spring({ x0: a, x1: 40, k: 160, c: 11, set: function (x) { setAdd(x); } });
      L.splash(big.offsetWidth * 0.35, 3, 1.1); L.splash(big.offsetWidth * 0.7, 2, 0.9); thump();
      count($('#r12bb'), b0, b0 + 40); $('#r12plus').textContent = '';
      setTimeout(rise, calm ? 0 : 760);
    }
    big.addEventListener('pointerup', up); big.addEventListener('pointercancel', up);
    function rise() {
      big.insertAdjacentHTML('beforeend', lookHTML(0, pid, b0 + 40, 'r12-look--rise'));
      var lk = $('.r12-look--rise', big); L.rate = 2; L.tg = 1.05;
      spring({ x0: 104, x1: 0, k: 95, c: 13, v0: -40, eps: 0.2, veps: 3, set: function (y) { lk.style.transform = 'translateY(' + y.toFixed(2) + '%)'; }, done: function () { tick(true); } });
      setTimeout(function () {
        say('Sunset is unlocked', 'You took Friday dinners past ' + fmt(M) + '. The look is for everyone in the Pool.');
        $('#r12foot').innerHTML = '<button class="r12-btn r12-btn--sun" data-r12="puton">Put it on</button>';
      }, calm ? 0 : 520);
    }
  }

  /* Peel along a real fold line (from the lab) */
  function Peel(el, onDone) {
    var top = $('.r12-cover', el), flap = $('.r12-flap', el), W = 0, H = 0, pd = null, busy = false, T0 = 0, Pk = { done: false };
    function size() { W = el.clientWidth; H = el.clientHeight; }
    function half(pts, M, n, pos) {
      var out = [];
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length], da = (a[0] - M[0]) * n[0] + (a[1] - M[1]) * n[1], db = (b[0] - M[0]) * n[0] + (b[1] - M[1]) * n[1];
        var ia = pos ? da > 0 : da <= 0, ib = pos ? db > 0 : db <= 0;
        if (ia) { out.push(a); } if (ia !== ib) { var t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
      }
      return out;
    }
    function poly(a) { return a.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + a.map(function (p) { return p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px'; }).join(',') + ')'; }
    function set(P) {
      if (!W) { size(); }
      var dx = W - P[0], dy = H - P[1], Ln = Math.hypot(dx, dy) || 1, n = [dx / Ln, dy / Ln], M = [(W + P[0]) / 2, (H + P[1]) / 2], R = [[0, 0], [W, 0], [W, H], [0, H]];
      var keep = half(R, M, n, false), cut = half(R, M, n, true).map(function (q) { var d = (q[0] - M[0]) * n[0] + (q[1] - M[1]) * n[1]; return [q[0] - 2 * d * n[0], q[1] - 2 * d * n[1]]; });
      top.style.clipPath = top.style.webkitClipPath = poly(keep); flap.style.clipPath = flap.style.webkitClipPath = poly(cut);
    }
    function frac(P) { return Math.hypot(W - P[0], H - P[1]) / Math.hypot(W, H); }
    Pk.auto = function (dur) {
      busy = true; size(); var s = [W - 26, H - 26], Tg = [-W * 0.9, -H * 0.9], t = 0, lastF = 0;
      anim(function (dt) { t += dt; var p = Math.min(1, t / dur), k = p * p; var P = [s[0] + (Tg[0] - s[0]) * k, s[1] + (Tg[1] - s[1]) * k]; set(P); var f = Math.floor(frac(P) * 10); if (f > lastF) { lastF = f; tick(); } if (p >= 1) { el.classList.add('is-peeled'); Pk.done = true; busy = false; onDone(); return false; } return true; });
    };
    Pk.drag = function () {
      function pos(e) { var r = el.getBoundingClientRect(); return [Math.max(-W * 0.3, Math.min(W - 4, e.clientX - r.left)), Math.max(-H * 0.3, Math.min(H - 4, e.clientY - r.top))]; }
      el.addEventListener('pointerdown', function (e) { if (Pk.done || busy) { return; } size(); var p = pos(e); if (Math.hypot(W - p[0], H - p[1]) > 150) { return; } pd = { id: e.pointerId, P: p, f: 0 }; try { el.setPointerCapture(e.pointerId); } catch (er) {} set(p); tick(); e.preventDefault(); });
      el.addEventListener('pointermove', function (e) { if (pd && e.pointerId === pd.id) { pd.P = pos(e); set(pd.P); var f = Math.floor(frac(pd.P) * 8); if (f !== pd.f) { pd.f = f; tick(); } } });
      function up(e) {
        if (!pd || e.pointerId !== pd.id) { return; }
        var P = pd.P, f = frac(P); pd = null; busy = true;
        var go2 = f > 0.4, Tg = go2 ? [-W * 0.9, -H * 0.9] : [W - 26, H - 26], s = P.slice(), t = 0;
        anim(function (dt) { t += dt; var p = Math.min(1, t / (go2 ? 0.42 : 0.3)), k = go2 ? p * p : 1 - Math.pow(1 - p, 3); set([s[0] + (Tg[0] - s[0]) * k, s[1] + (Tg[1] - s[1]) * k]); if (p >= 1) { busy = false; if (go2) { el.classList.add('is-peeled'); Pk.done = true; thump(); onDone(); } return false; } return true; });
      }
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    };
    Pk.hint = function () { anim(function (dt) { if (!el.isConnected || Pk.done) { return false; } T0 += dt; if (!pd && !busy) { if (!W) { size(); } var w = calm ? 0 : Math.max(0, Math.sin(T0 * 2.2)) * 12; set([W - 26 - w, H - 26 - w * 0.7]); } return true; }); };
    return Pk;
  }

  /* B: peel the cover off the card; collected looks sit in a deck you flip through */
  function unlockB() {
    var pid = 'fd', b = S.bal[pid];
    openOv('<h2 id="r12h">A new look</h2><p class="r12-sub" id="r12s">Friday dinners hit 10 Fridays together. Peel it off to put it on.</p>' +
      '<div class="r12-ov__mid"><div class="r12-peel" id="r12peel">' + lookHTML(0, pid, b) + '<div class="r12-cover"><b>Sunset look</b><small>Peel from the corner</small></div><div class="r12-fw"><div class="r12-flap"></div></div></div>' +
      '<div class="r12-foot" id="r12foot"><p class="r12-hint">Drag the bottom-right corner</p></div></div>', 'r12-ov--b');
    var pk = Peel($('#r12peel'), function () {
      say('Sunset is on', 'It’s on the Friday dinners card for everyone. Your looks live on You.');
      var order = [0, 2, 1];
      $('#r12foot').innerHTML = '<p class="r12-dk__k"><b>Your looks · 3</b><span>Tap to flip through</span></p><div class="r12-deck" id="r12deck">' + order.map(function (i) { return lookHTML(i, pid, b, 'r12-dk'); }).join('') + '</div>';
      var deck = $('#r12deck'); function lay() { $$('.r12-dk', deck).forEach(function (c, i) { c.style.zIndex = 10 - i; c.style.transform = 'translateY(' + (i * -12) + 'px) scale(' + (1 - i * 0.05) + ')'; c.classList.toggle('is-new', c.getAttribute('data-look') === 'Sunset'); }); }
      lay(); deck.classList.add('is-in');
      deck.addEventListener('click', function () {
        var c = deck.firstElementChild; if (!c || deck._busy) { return; } deck._busy = true; tick(true);
        c.style.transform = 'translate(-118%,-10px) rotate(-9deg)';
        setTimeout(function () { deck.appendChild(c); c.style.transition = 'none'; lay(); void c.offsetWidth; c.style.transition = ''; deck._busy = false; }, calm ? 0 : 300);
      });
    });
    pk.drag(); pk.hint();
  }

  /* C: everyone holds together; the seal peels by itself and reveals a surprise look from a set everyone can see */
  function unlockC() {
    var pid = 'fd', b = Math.max(S.bal[pid], MARK[pid]), found = [2], pick = [1, 3, 4, 5, 0][Math.floor(Math.random() * 5)];
    var here = ['maya', 'ana', 'jo'];
    openOv('<h2 id="r12h">Jules opened it for everyone</h2><p class="r12-sub" id="r12s">Hold the card with whoever’s here. The look is a surprise from this set of six.</p>' +
      '<div class="r12-ov__mid"><div class="r12-peel r12-peel--seal" id="r12peel">' + lookHTML(pick, pid, b) + '<div class="r12-cover r12-cover--seal"><i class="r12-bigseal"></i><b>Sealed look</b><small>Friday dinners · Hold to peel together</small></div><div class="r12-fw"><div class="r12-flap"></div></div></div>' +
      '<div class="r12-here"><span class="r12-hf" data-h="you">' + ringSVG(0) + face('you') + '<em>You</em></span>' + here.map(function (id) { return '<span class="r12-hf" data-h="' + id + '">' + ringSVG(0) + face(id) + '<em>' + esc(nm(id)) + '</em></span>'; }).join('') + '<span class="r12-here__k">4 here now</span></div>' +
      '<div class="r12-set" id="r12set">' + LOOKS.map(function (L, i) { return '<span class="r12-sw' + (found.indexOf(i) >= 0 ? ' is-got' : '') + '" data-i="' + i + '"><i style="--a:' + L[1] + ';--b:' + L[2] + '"></i>' + L[0] + '</span>'; }).join('') + '</div>' +
      '<p class="r12-streakline">' + streakChip(' r12-streak--ink') + '<span>Miss a Friday and the badge cracks. One add in 48 hours fixes it.</span></p></div>', 'r12-ov--c');
    /* Everyone here holds at once: your ring fills as you hold, theirs join a beat later (simulated here); let go and they all drain */
    var el = $('#r12peel'), pk = Peel(el, reveal), H = { you: 0 }, holding = false, tH = 0, fin = false;
    var delay = { maya: 0.15, ana: 0.35, jo: 0.55 };
    here.forEach(function (id) { H[id] = 0; });
    anim(function (dt) {
      if (!el.isConnected || fin) { return false; }
      tH = holding ? tH + dt : Math.max(0, tH - dt * 2);
      H.you = Math.min(1, tH / 0.9); here.forEach(function (id) { H[id] = Math.max(0, Math.min(1, (tH - delay[id]) / 0.8)); });
      $$('.r12-hf', el.parentNode).forEach(function (e) { var k = e.getAttribute('data-h'); setRing(e, H[k]); e.classList.toggle('is-full', H[k] >= 1); });
      var sum = Object.keys(H).reduce(function (a, k) { return a + H[k]; }, 0) / 4;
      if (holding && sum > 0.15 && Math.random() < 0.08 + sum * 0.45) { tick(); }
      if (sum >= 1) { fin = true; thump(); pk.auto(calm ? 0.01 : 0.55); return false; }
      return true;
    });
    el.addEventListener('pointerdown', function (e) { holding = true; el.classList.add('is-hold'); try { el.setPointerCapture(e.pointerId); } catch (er) {} e.preventDefault(); tick(); });
    function rel() { holding = false; el.classList.remove('is-hold'); }
    el.addEventListener('pointerup', rel); el.addEventListener('pointercancel', rel);
    if (calm) { holding = true; tH = 9; }
    function reveal() {
      var sw = $('.r12-sw[data-i="' + pick + '"]'); if (sw) { sw.classList.add('is-got', 'is-pop'); }
      say('It’s ' + LOOKS[pick][0], '2 of 6 looks found for Friday dinners. It’s on the card for everyone now.');
    }
  }

  /* ================= Wiring ================= */
  function decorate() { if (!X) { return; } decoHome(); decoPool(); }
  var R12 = window.R12 = {
    opt: OPT,
    kit: { water: function (alive, now) { WK.to = alive ? 1 : 0; if (now || calm) { WK.k = WK.to; } loopStart(); }, WK: WK, Liquid: Liquid, Fluid: Fluid, tick: tick, thump: thump, T: T, anim: anim, spring: spring, count: count, ringSVG: ringSVG, setRing: setRing, CONTR: CONTR, DEEP: DEEP, MARK: MARK, dropShape: dropShape, askTilt: askTilt, totalC: totalC, added: added },
    friend: function () { ensurePool(function () { ({ a: friendA, b: friendB, c: friendC })[OPT](); }); },
    unlock: function () { ({ a: unlockA, b: unlockB, c: unlockC })[OPT](); },
    crack: function (on) { cracked = on !== false; var f = $('#s-home .p10-wfront'); if (f) { f._r12 = 0; } decoHome(); },
    /* A: the card's liquid grows into the landing's, so the landing continues instead of starting over */
    beforeLanding: function (pid, land) {
      if (OPT !== 'a' || calm) { return false; }
      var tank = $('#s-review .p11-tank'), path = $('#liqp'); if (!tank) { return false; }
      var r = tank.getBoundingClientRect(), pr = path ? path.getBoundingClientRect() : r, colr = path ? getComputedStyle(path).fill : DEEP[pid];
      var top = Math.max(r.top, Math.min(r.bottom - 20, pr.top)), b = document.createElement('div');
      b.className = 'r12-bridge'; b.style.cssText = 'left:' + r.left + 'px;top:' + top + 'px;width:' + r.width + 'px;height:' + (r.bottom - top) + 'px;background:' + colr;
      document.body.appendChild(b); void b.offsetWidth;
      var H = window.innerHeight, W = window.innerWidth, e = 'cubic-bezier(.3,.9,.3,1)';
      b.style.transition = ['left', 'top', 'width', 'height', 'border-radius'].map(function (k) { return k + ' .5s ' + e; }).join(',');
      b.style.left = '0px'; b.style.top = Math.round(H * 0.59) + 'px'; b.style.width = W + 'px'; b.style.height = Math.round(H * 0.41 + 2) + 'px'; b.style.borderRadius = '0px';
      tick(true);
      setTimeout(function () { land(); setTimeout(function () { b.style.transition = 'opacity .35s linear'; b.style.opacity = '0'; setTimeout(function () { b.remove(); }, 380); }, 280); }, 500);
      return true;
    }
  };
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-r12]'); if (t) {
      var k = t.getAttribute('data-r12'); e.preventDefault(); e.stopPropagation();
      if (k === 'close') { closeOv(); }
      else if (k === 'unlock') { R12.unlock(); }
      else if (k === 'pool') { window.P8.showPool($('#s-home .p10-wfront') ? $('#s-home .p10-wfront').getAttribute('data-pid') : 'fd'); }
      else if (k === 'puton') { closeOv(); if (K && K.toast) { K.toast('Sunset is on Friday dinners'); } }
      return;
    }
    if (!(e.target.closest && e.target.closest('#r9p,#r9h,.r12-hz'))) { askTilt(); }
  }, true);
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.P8 || !window.P8.x) { return; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; fmt = X.fmt; calm = X.calm;
    var mo = new MutationObserver(function () { decorate(); });
    ['home', 'pool'].forEach(function (n) { var s = document.getElementById('s-' + n); if (s) { mo.observe(s, { childList: true, subtree: true }); } });
    decorate();
    var r = qs.get('r12');
    if (r === 'friend') { setTimeout(function () { R12.friend(); }, calm ? 0 : 900); }
    if (r === 'unlock') { setTimeout(function () { R12.unlock(); }, calm ? 0 : 200); }
  });
})();
