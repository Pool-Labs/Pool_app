/* Pool · Round 20f · His R20e ratings (1 Jan 2027). On top of r20d.js; r20e's three games are cut.
     WAIT    a long first load: the logo lets go, its money and liquid fly around, a touch puts each one back in the pool, and it's the logo again
             s=home&d=open&net=first&go=1&play=4 (&ms=14000 how long the pretend load takes, 0 = never ends, &quick=1 a normal fast one: no play)
     THREE   Messages for a new person: how many people would you share money with (a slider, 1 to 6), then name them one by one, then one invite
     sea()   the water on these screens: smooth rolling waves and round ripples from a formula (never from steps, so it can't kink), see-through, one even edge
   The logo's pieces are cut from the file (r20e/tools/cutlogo.py). No score, no amounts, no reward: it's a wait. It stops the moment the Pools are ready. */
(function () {
  'use strict';
  var PARTS = {billl: [140, 30, 107, 138], coinr: [412, 37, 74, 80], coinl: [95, 123, 68, 82], billc: [265, 27, 120, 123], billr: [361, 165, 112, 118], liquid: [177, 120, 207, 242], d1: [241, 32, 22, 39], d2: [237, 83, 20, 27], d3: [370, 83, 29, 32], d4: [392, 132, 37, 25], d5: [219, 156, 37, 41], d6: [336, 186, 39, 35], d7: [143, 220, 37, 25], d8: [454, 224, 33, 25], d9: [192, 245, 32, 21], d10: [314, 235, 39, 45], pool: [59, 262, 480, 298], front: [59, 331, 480, 229], logo: [59, 26, 480, 534]}; /* x, y, w, h in the logo's 600 units (img/logo/parts.json) */
  var IM = {}, BIG = ['coinl', 'billl', 'coinr', 'billr'], DR = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'], INK = '#0b1b33', LIQ = [['#ff87c9', '#e867b0'], ['#ffc91e', '#f0a914'], ['#4fc3fc', '#2b9fdc']], PI2 = Math.PI * 2;
  function load() { Object.keys(PARTS).forEach(function (k) { if (!IM[k]) { IM[k] = new Image(); IM[k].src = 'img/logo/' + k + '.webp'; } }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  if (/net=first/.test(location.search)) { load(); }
  var MX = 300, MY = 346, RX = 192; /* the pool's mouth, in the logo's own 600 units */

  /* ---------- the water. Same calls as the shared one (.sy .hit .shove .depth). o.back: an element behind what floats, for the far wave ---------- */
  function sea(host, KT, o) {
    var F = { W: 0, CH: 0, lv: o.depth, tg: o.depth, rate: 2.2, t: Math.random() * 20, rip: [], th: 0, thv: 0, tl: 0 }, calm = o.calm, WK = KT.WK, cv = document.createElement('canvas'), c = cv.getContext('2d'), bk = null, b = null, dpr = 1;
    cv.className = 'b-fl'; cv.setAttribute('aria-hidden', 'true'); host.insertBefore(cv, host.firstChild);
    if (o.back) { bk = document.createElement('canvas'); bk.className = 'f-back'; bk.setAttribute('aria-hidden', 'true'); b = bk.getContext('2d'); o.back.insertBefore(bk, o.back.firstChild); }
    function size() {
      var w = host.clientWidth, h = host.clientHeight; if (!w || !h) { return false; } if (w === F.W && h === F.CH) { return true; } F.W = w; F.CH = h; dpr = Math.min(3, window.devicePixelRatio || 1);
      [cv, bk].forEach(function (q) { if (q) { q.width = Math.round(w * dpr); q.height = Math.round(h * dpr); q.style.width = w + 'px'; q.style.height = h + 'px'; } }); if (bk) { bk.style.top = host.offsetTop + 'px'; } return true;
    }
    /* three long waves that pass through each other: always rolling, never a ruled line, never a short chop */
    function swell(x, t, A, p) { var W = Math.max(F.W, 360); return A * (.62 * Math.sin(PI2 * x / (W * 1.18) - t * .95 + p) + .3 * Math.sin(PI2 * x / (W * .66) + t * .8 + 1.3 + p * 2) + .13 * Math.sin(PI2 * x / (W * .41) - t * 1.3 + 4)); }
    /* something lands: one wide, low, round swell runs out from it. Never narrower than about half the screen, and together they stay low */
    function ring(x) {
      var y = 0; for (var i = 0; i < F.rip.length; i++) { var R = F.rip[i], r = 170 * R.t, s = 82 + 44 * R.t, a = R.a * Math.exp(-1.5 * R.t) * (1 - Math.exp(-R.t / .2)); for (var j = 0; j < 3; j++) { var d = Math.abs(x - (j ? j === 1 ? -R.x : 2 * F.W - R.x : R.x)), u = (d - r) / s; if (u < 3 && u > -3) { y += a * (j ? .5 : 1) * Math.exp(-u * u); } } var z = R.t < .9 ? Math.sin(Math.PI * Math.sqrt(R.t / .9)) : 0, v = (x - R.x) / 92; y -= R.a * .9 * Math.exp(-v * v) * z * z; }
      return 9 * Math.tanh(y / 9);
    }
    function top(x) { var k = .35 + .65 * WK.k; return F.CH - F.lv - swell(x, F.t, (o.swell || 6) * k, 0) - ring(x) - (x - F.W / 2) * F.th; }
    F.sy = function (x) { return F.W || size() ? top(x) : F.CH; };
    F.depth = function (px, rate) { F.tg = px; if (rate) { F.rate = rate; } if (calm) { F.lv = px; } };
    F.shove = function (p) { if (!calm) { F.thv += cl(p, -120, 120) * .0042; } };
    F.hit = function (x, k) { if (calm || !F.W) { return; } F.rip.push({ x: x, t: 0, a: 9 * Math.min(1.4, k || 1) }); if (F.rip.length > 9) { F.rip.shift(); } };
    function line(g, f) { var n = Math.ceil(F.W / 6), w = F.W / n, px = 0, py = f(0); g.moveTo(0, py); for (var i = 1; i <= n; i++) { var x = i * w, y = f(x); g.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2); px = x; py = y; } g.lineTo(px, py); }
    function fill(g, f, st) { g.beginPath(); line(g, f); g.lineTo(F.W, F.CH + 2); g.lineTo(0, F.CH + 2); g.closePath(); g.fillStyle = st; g.fill(); }
    function draw() {
      var W = F.W, H = F.CH, y0 = H - F.lv, gr;
      if (b) { b.setTransform(dpr, 0, 0, dpr, 0, 0); b.clearRect(0, 0, W, H); var far = function (x) { return y0 - 9 - swell(x, F.t * .82 + 9, (o.swell || 6) * .9 * (.35 + .65 * WK.k), 2.1) - ring(x) * .35 - (x - W / 2) * F.th * .6; }; fill(b, far, '#A3DAF4'); b.beginPath(); line(b, function (x) { return far(x) + 1; }); b.lineWidth = 2; b.strokeStyle = 'rgba(255,255,255,.55)'; b.stroke(); }
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); gr = c.createLinearGradient(0, y0 - 8, 0, Math.max(y0 + 60, H)); gr.addColorStop(0, 'rgba(134,203,235,.78)'); gr.addColorStop(Math.min(.9, 46 / Math.max(60, F.lv)), '#7BC2E5'); gr.addColorStop(1, '#5FAFD7');
      fill(c, top, gr); c.beginPath(); line(c, function (x) { return top(x) + 1.25; }); c.lineWidth = 2.500; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.9)'; c.stroke();
    }
    F.step = function (dt) {
      if (!size()) { return; } F.t += dt * (calm ? 0 : WK.k); F.lv += (F.tg - F.lv) * (1 - Math.exp(-F.rate * dt));
      var T = KT.T, want = T && T.on && !calm ? cl(T.g * .22, -.11, .11) : 0; F.thv += (34 * (want - F.th) - 3.2 * F.thv) * dt; F.th = cl(F.th + F.thv * dt, -.16, .16); /* it leans with the phone and settles, like a tray of water */
      F.rip = F.rip.filter(function (R) { R.t += dt; return R.t < 3; }); draw();
    };
    size(); draw(); KT.anim(function (dt) { if (!cv.isConnected) { return false; } F.step(Math.min(.034, dt || 0)); return true; }); return F;
  }

  /* ---------- the wait. host: the page; F: its water; waterTop: where the water's box starts ---------- */
  function Play(host, F, waterTop, mode, api) {
    var hap = api.hap, KT = api.KT, calm = api.calm, soft = api.soft, W = host.clientWidth, H = host.clientHeight, cv = document.createElement('canvas'), c = cv.getContext('2d'), dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.className = 'e-play'; cv.width = W * dpr; cv.height = H * dpr; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Money and liquid flying around the Pool logo. Touch them to put them back in the pool'); host.insertBefore(cv, host.querySelector('.d-first__sea')); load();
    var S = Math.min(W * .88, H * .44, 352), k = S / 600, t = 0, idle = 0, over = false, sink = 0, sv = 0, top0 = api.top || 110, B = { y: 0, v: 0, q: 0, qv: 0, th: 0 }, g = 1, gt = 1, gv = 0, O = [], ins = [], drops = [], n = 0, N = 0, auto = 0, down = {}, Lt = [], alpha = 1;
    var home = function (u) { return BIG.concat(DR).map(function (nm, i) { var q = PARTS[nm]; return { n: nm, hx: q[0] + q[2] / 2, hy: q[1] + q[3] / 2, u: u, v: 0, d: .05 + i * .022, r: (Math.random() - .5) * 5 }; }); }, BU = { on: true, t: 9, hold: .9, whole: true, set: home(1) };
    function later(s, f) { Lt.push({ t: t + s, f: f }); }
    function water(x) { return waterTop + F.sy(cl(x, 2, W - 2)); }
    function pose() { return { x: W / 2, y: water(W / 2) + 24 + B.y + sink, sx: k * (1 + .5 * B.q), sy: k * (1 - B.q), r: B.th }; }
    function at(u, v) { var p = pose(), x = (u - 300) * p.sx, y = (v - 552) * p.sy, co = Math.cos(p.r), si = Math.sin(p.r); return [p.x + x * co - y * si, p.y + x * si + y * co]; }
    function kick(q) { B.qv += q; } function bump(v) { B.v += v; }
    function part(nm, cx, cy, r, s, a) { var m = IM[nm]; if (!m || !m.naturalWidth) { return; } var w = m.naturalWidth * k * s, h = m.naturalHeight * k * s; c.save(); c.globalAlpha = (a == null ? 1 : a) * alpha; c.translate(cx, cy); c.rotate(r); c.drawImage(m, -w / 2, -h / 2, w, h); c.restore(); }
    function inPose(nm) { var m = IM[nm], q = PARTS[nm], p = pose(); if (!m || !m.naturalWidth) { return; } c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(p.sx, p.sy); c.drawImage(m, q[0] - 300, q[1] - 552); c.restore(); }
    /* the liquid comes up out of the money with the bill on top of it. They move as one: the logo hides the liquid's tip under that bill, so it's never shown bare */
    function rise(u) { var p = pose(), dy = Math.max(0, 1 - u) * 338; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(p.sx, p.sy); c.translate(-300, -552); c.beginPath(); c.moveTo(60, -500); c.lineTo(60, 340); c.quadraticCurveTo(300, 388, 540, 340); c.lineTo(540, -500); c.closePath(); c.clip(); ['liquid', 'billc'].forEach(function (nm) { var m = IM[nm], q = PARTS[nm]; if (m && m.naturalWidth) { c.drawImage(m, q[0], q[1] + dy); } }); c.restore(); }
    function puff(x, y, m, sp) { for (var i = 0; i < m && drops.length < 40; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 1.9, v = sp * (.55 + Math.random() * .6); drops.push({ n: DR[(Math.random() * 10) | 0], x: x + (Math.random() - .5) * 46, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, s: .8 + Math.random() * .5 }); } }
    function inside(x) { return x > at(MX - RX, MY)[0] && x < at(MX + RX, MY)[0]; }
    function mouthY(x) { return at(MX, MY)[1] + (x - W / 2) * Math.tan(B.th); }
    function waves(k2) { F.hit(W / 2, k2 * 1.3); } /* the pool bobs, and one swell leaves it */

    /* the logo lets go of everything */
    function scatter() {
      if (over) { return; } var tall = at(300, 262)[1] - top0 > 250, l = (tall ? ['coinl', 'billl', 'coinr', 'billr', 'coinr', 'billl'] : BIG).slice(), m = at(MX, MY), nl = 3; O = []; n = 0;
      l.forEach(function (nm, i) { var q = PARTS[nm], p = i < 4 ? at(q[0] + q[2] / 2, q[1] + q[3] / 2) : [m[0] + (i % 2 ? 30 : -30), m[1] - 20]; O.push({ n: nm, x: p[0], y: p[1], vx: (p[0] - W / 2) * 2.2, vy: -260 - Math.random() * 120, r: 0, R: 30, s: i < 4 ? 1 : .01, sz: 1 }); });
      for (var i = 0; i < nl; i++) { O.push({ liq: LIQ[i], x: m[0] + (i - 1) * 44, y: m[1] - 30, vx: (i - 1) * 190, vy: -420 - 60 * i, r: 0, R: [23, 27, 19][i] * (S / 340), s: .2, sz: 1 }); }
      N = O.length; O.forEach(function (o, j) { o.st = 'fly'; o.a = j * 2.399; o.w = .3 + .05 * (j % 3); o.f = .55 + .45 * ((j * 7) % 5) / 4; o.ph = j * 1.7; o.age = 0; });
      BU.set.forEach(function (q) { if (BIG.indexOf(q.n) < 0) { var p = at(q.hx, q.hy); drops.push({ n: q.n, x: p[0], y: p[1], vx: (p[0] - W / 2) * 1.4, vy: -120, r: 0, s: 1 }); } });
      BU.on = BU.whole = false; gt = 0; kick(-2); bump(70); waves(.7); hap('thump'); if (soft) { soft(.26); } auto = 3.4; api.log('play:fly:' + N);
    }
    /* a touch: it hops and drops into the pool from wherever it is */
    function back(o) { if (o.st !== 'fly') { return; } o.st = 'home'; o.age = 0; o.sq = .22; var my = mouthY(W / 2); o.vy = -Math.sqrt(Math.max(70000, 3000 * (o.y - my + 90))); var T = (-o.vy + Math.sqrt(Math.max(0, o.vy * o.vy + 3000 * (my - o.y)))) / 1500, r = RX * k * .55; o.vx = (cl(o.x, W / 2 - r, W / 2 + r) - o.x) / Math.max(.2, T); o.vr = (o.x < W / 2 ? 1 : -1) * 5; hap('tick'); api.log('play:touch'); }
    function land(o, i) { O.splice(i, 1); n++; if (!o.liq) { o.it = 0; o.u = (o.x - W / 2) / pose().sx; ins.push(o); } kick(1.1); bump(70); puff(o.x, mouthY(o.x) - 4, o.liq ? 5 : 3, 320); waves(.32); hap('drop'); if (soft) { soft(.16); } api.log('play:in'); if (!O.length && !over) { later(.22, burst); } }
    /* all back: the liquid shoots up, everything flies to its own place, and it is the logo, exactly */
    function burst() { if (BU.on || over) { return; } BU = { on: true, t: 0, hold: 0, whole: false, set: home(0) }; gt = 1; kick(-2.4); bump(-90); waves(.8); hap('thump'); if (soft) { soft(.3); } api.log('play:logo'); }

    function touch(e) { var b = cv.getBoundingClientRect(), x = (e.clientX - b.left) * W / b.width, y = (e.clientY - b.top) * H / b.height, best = null, bd = 1e9; O.forEach(function (o) { var d = Math.hypot(o.x - x, o.y - y); if (o.st === 'fly' && d < Math.max(44, o.R + 16) && d < bd) { bd = d; best = o; } }); if (best) { back(best); api.used(); } idle = 0; auto = 3.2; }
    cv.addEventListener('pointerdown', function (e) { if (over) { return; } e.preventDefault(); down[e.pointerId] = 1; try { cv.setPointerCapture(e.pointerId); } catch (er) {} if (BU.whole && BU.hold > .2) { kick(1.2); BU.hold = Math.max(BU.hold, 9); return; } touch(e); });
    cv.addEventListener('pointermove', function (e) { if (down[e.pointerId] && !over) { touch(e); } }); /* or sweep a finger through them */
    ['pointerup', 'pointercancel'].forEach(function (k2) { cv.addEventListener(k2, function (e) { delete down[e.pointerId]; }); });

    /* a blob of the logo's liquid: flat colour, its darker side, one shine, the logo's ink line. It wobbles, and stretches the way it's going */
    function blob(o) {
      var v = Math.hypot(o.vx, o.vy), s = o.st === 'home' ? Math.min(.34, v / 2200) : Math.min(.12, v / 2600), R = o.R * o.s, i, a, P = []; for (i = 0; i < 28; i++) { a = i / 28 * PI2; var q = R * (1 + .15 * Math.sin(2 * a + t * 1.7 + o.ph) + .085 * Math.sin(3 * a - t * 2.6 + o.ph) + .03 * Math.sin(5 * a + t * 3.3)); P.push([Math.cos(a) * q, Math.sin(a) * q]); }
      var path = function () { c.beginPath(); for (i = 0; i <= 28; i++) { var p = P[i % 28], z = P[(i + 1) % 28], mx = (p[0] + z[0]) / 2, my = (p[1] + z[1]) / 2; if (!i) { c.moveTo(mx, my); } else { c.quadraticCurveTo(p[0], p[1], mx, my); } } c.closePath(); };
      c.save(); c.globalAlpha = alpha; c.translate(o.x, o.y); a = Math.atan2(o.vy, o.vx); c.rotate(a); c.scale(1 + s + (o.sq || 0), 1 - s * .6 - (o.sq || 0) * .6); c.rotate(-a); path(); c.fillStyle = o.liq[1]; c.fill(); c.save(); path(); c.clip(); c.beginPath(); c.arc(-R * .2, -R * .22, R * 1.02, 0, PI2); c.fillStyle = o.liq[0]; c.fill(); c.restore();
      path(); c.lineWidth = Math.max(2, 5.5 * k); c.strokeStyle = INK; c.stroke(); c.beginPath(); for (i = 15; i <= 19; i++) { c[i === 15 ? 'moveTo' : 'lineTo'](P[i][0] * .66, P[i][1] * .66); } c.lineWidth = Math.max(2, R * .14); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke(); c.restore();
    }
    if (calm) { BU.hold = 0; }
    KT.anim(function (dt) {
      if (!cv.isConnected) { return false; } dt = Math.min(.034, dt || 0); t += dt; idle += dt; var i, j, o, tl = KT.T && KT.T.on && !calm ? cl(KT.T.g / .45, -1, 1) : 0;
      for (i = Lt.length - 1; i >= 0; i--) { if (t >= Lt[i].t) { var f = Lt[i].f; Lt.splice(i, 1); f(); } }
      B.v += (-90 * B.y - 6 * B.v) * dt; B.y += B.v * dt; B.qv += (-420 * B.q - 17 * B.qv) * dt; B.q = cl(B.q + B.qv * dt, -.16, .16);
      var sl = (F.sy(W / 2 + 90) - F.sy(W / 2 - 90)) / 180; B.th += (cl(sl * .8 + tl * .05, -.12, .12) - B.th) * (1 - Math.exp(-5 * dt)); gv += (130 * (gt - g) - 13 * gv) * dt; g = Math.max(0, g + gv * dt); if (over) { sv += 5200 * dt; sink += sv * dt; if (sink > 420) { cv.style.visibility = 'hidden'; } }
      /* in the air: each one keeps to its own slow loop around the sky, gives the others room, and drifts with the phone */
      var cx = W / 2, rim = at(300, 262)[1], lo = top0 + 32, hi = Math.max(lo + 60, rim - 34), cy = (lo + hi) / 2, rx = W / 2 - 42, ry = (hi - lo) / 2;
      for (i = O.length - 1; i >= 0; i--) {
        o = O[i]; o.age += dt; o.s += (1 - o.s) * (1 - Math.exp(-7 * dt)); if (o.sq) { o.sq *= Math.exp(-9 * dt); }
        if (o.st === 'fly') {
          var A = o.a + t * o.w, tx = cx + rx * (.5 + .5 * o.f) * Math.cos(A) + tl * 46, ty = cy + ry * (.35 + .65 * o.f) * Math.sin(A * 1.3 + o.ph), pull = Math.min(1, o.age / .9); o.vx += ((tx - o.x) * 3.2 * pull - 1.9 * o.vx) * dt; o.vy += ((ty - o.y) * 3.2 * pull - 1.9 * o.vy) * dt;
          for (j = 0; j < O.length; j++) { var q = O[j]; if (q !== o && q.st === 'fly') { var dx = o.x - q.x, dy = o.y - q.y, d = Math.hypot(dx, dy) || 1, mn = o.R + q.R + 20; if (d < mn) { var ps = (mn - d) * 9 * dt; o.vx += dx / d * ps; o.vy += dy / d * ps; } } }
          o.x += o.vx * dt; o.y += o.vy * dt; if (o.x < 30) { o.x = 30; o.vx = Math.abs(o.vx) * .6; } if (o.x > W - 30) { o.x = W - 30; o.vx = -Math.abs(o.vx) * .6; } if (o.y < lo) { o.y += (lo - o.y) * (1 - Math.exp(-14 * dt)); o.vy = Math.max(o.vy, -20); } o.r = .5 * Math.sin(t * .8 + o.ph) + o.vx * .0012;
        } else {
          var py = o.y, my = mouthY(o.x); o.vy += 1500 * dt; o.x += o.vx * dt; o.y += o.vy * dt; if (o.y < lo - 14 && o.vy < 0) { o.vy *= -.1; o.y = lo - 14; } o.r += (o.vr || 0) * dt; if (o.vy > 0) { o.x += (cl(o.x, cx - RX * k * .6, cx + RX * k * .6) - o.x) * (1 - Math.exp(-10 * dt)); } if (o.vy > 0 && o.y > my && (py <= my || inside(o.x))) { land(o, i); }
        }
      }
      if (!over && !calm && !BU.on && O.length) { auto -= dt; if (auto <= 0) { var fl = O.filter(function (x) { return x.st === 'fly'; }); if (fl.length) { back(fl[0]); } auto = .9; } } /* left alone, they find their own way back */
      for (i = ins.length - 1; i >= 0; i--) { ins[i].it += dt; if (ins[i].it > .5) { ins.splice(i, 1); } }
      for (i = drops.length - 1; i >= 0; i--) { o = drops[i]; o.vy += 1100 * dt; o.x += o.vx * dt; o.y += o.vy * dt; if (o.y > water(o.x) + 8 || (o.vy > 0 && inside(o.x) && o.y > mouthY(o.x) + 6)) { drops.splice(i, 1); } }
      if (BU.on) { BU.t += dt; var near = 0; BU.set.forEach(function (q) { if (BU.t < q.d) { return; } q.v += (120 * (1 - q.u) - 12.5 * q.v) * dt; q.u += q.v * dt; if (Math.abs(1 - q.u) < .012 && Math.abs(q.v) < .12) { near++; } }); var was = BU.whole; BU.whole = near === BU.set.length && Math.abs(g - 1) < .02; if (BU.whole && !was) { hap('success'); } if (BU.whole) { BU.hold += dt; } if (!calm && !over && BU.hold > 1.6) { scatter(); } }

      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      if (BU.on && BU.whole) { inPose('logo'); } else {
        inPose('pool'); ins.forEach(function (q) { var v = q.it / .5; part(q.n, W / 2 + q.u * pose().sx, mouthY(q.x) + 2 + 46 * k * v * 1.6, q.r, 1 - .25 * v, 1 - v * v); });
        if (g > .02) { rise(g); } inPose('front');
        if (BU.on) { var mo = [MX, MY - 20]; BU.set.forEach(function (q) { if (BU.t < q.d) { return; } var w = at(mo[0] + (q.hx - mo[0]) * q.u, mo[1] + (q.hy - mo[1]) * q.u); part(q.n, w[0], w[1], q.r * (1 - q.u) + B.th, .3 + .7 * Math.min(1.1, q.u)); }); }
      }
      drops.forEach(function (q) { part(q.n, q.x, q.y, Math.atan2(q.vy, q.vx) * .3 + q.r * .1, q.s); }); O.forEach(function (q) { if (q.liq) { blob(q); } else { part(q.n, q.x, q.y, q.r, q.s * (1 + (q.sq || 0))); } });
      return true;
    });
    return { done: function (cb) { /* ready: whatever's in the air drops, and the logo dives under the water, and the Pools come up in front before it's gone */
      if (over) { return; } over = true; cv.style.pointerEvents = 'none'; var n0 = O.length; O.forEach(back); O.forEach(function (o) { o.vy = Math.min(200, Math.max(o.vy, -120)); }); hap('thump'); var t1 = t; if (n0) { KT.anim(function () { alpha = cl(1 - (t - t1) / .22, 0, 1); return alpha > 0 && cv.isConnected; }); } setTimeout(cb, calm ? 0 : 230); },
      state: function () { return { n: n, N: N, whole: BU.whole, g: g, mouth: at(MX, MY), rim: at(300, 262)[1], top: top0, it: O.map(function (o) { return [o.x, o.y, o.st, o.liq ? 'liquid' : o.n]; }) }; } };
  }

  /* ---------- how many people, then who: floats on the water, a slider, one button ---------- */
  var CNT = 3, KEEP = []; /* KEEP: names typed before the slider went down, so going back up brings them back */
  function three(s, page, A) {
    var w = A.inv, all = w.length && w.every(function (x) { return x.sent; }), nm = w.map(function (x) { return A.name(A.con(x.c).n); }), few = nm.length < 4 ? A.list(nm) : 'all ' + nm.length; if (w.length > CNT || all) { CNT = Math.max(1, w.length); }
    page.insertAdjacentHTML('beforeend', '<div class="d-ib e-3t"><h2 class="r18-np__h">' + (all ? 'Invited' : 'Who would you share money with?') + '</h2><p>' + (all ? 'You’ll see ' + (w.length > 1 ? 'them' : A.esc(nm[0])) + ' here as they join.' : w.length ? 'Tap a name to change it.' : 'Pick how many people, then name them.') + '</p></div>');
    var go = all ? A.btn('r17-sun r20-sun', 'npthree', 'Start a Pool with ' + (w.length > 2 ? 'them' : A.esc(A.list(nm)))) : w.length ? A.btn('r17-sun r20-sun', 'composeall', 'Invite ' + A.esc(few)) : A.btn('r17-sun r20-sun', 'nameem', 'Name all ' + CNT);
    s.insertAdjacentHTML('beforeend', '<div class="d-ibd e-3' + (all ? ' is-all' : '') + (w.length ? ' is-named' : '') + '"><div class="e-3__s" role="group" aria-label="The people"></div><div class="e-3__w" aria-hidden="true"></div><div class="f-nms"></div>' + (all ? '' : '<div class="f-sl"><p class="f-sl__n" aria-hidden="true"></p><input type="range" class="f-sl__i" min="1" max="6" step="1" value="' + CNT + '" aria-label="How many people"><div class="f-sl__t" aria-hidden="true">' + '<span>1</span><span>6</span>' + '</div></div>') + '<div class="e-3__d">' + go + (w.length && !all ? '<button type="button" class="r18-textbtn d-tb f-more">Change how many</button>' : '') + '</div></div>');
    var box = A.$('.e-3', s), host = A.$('.e-3__w', box), row = A.$('.e-3__s', box), names = A.$('.f-nms', box), rg = A.$('.f-sl__i', box), F = sea(host, A.KT, { depth: host.offsetHeight - 26, back: box, calm: A.calm, swell: 5 }), W = box.clientWidth, t = 0, fresh = A.fresh || [], st = [], lab = A.$('.f-sl__n', box), cta = A.$('.e-3__d .r17-sun', box);
    var pw = A.$('.e-3t p', page), up = function () { return pw ? cl(box.getBoundingClientRect().top + F.sy(W / 2) - 34 - 46 - pw.getBoundingClientRect().bottom - 8, 20, 150) : 60; }; /* they drop from just under the words, never over them */
    function dia(n) { return n < 4 ? 92 : n === 4 ? 76 : n === 5 ? 62 : 52; }
    function face(e, i) { var x = w[i], c = x && A.con(x.c), on = !!x; e.className = 'e-seat' + (on ? ' is-on e-c' + i % 3 : ''); e.disabled = !!(x && x.sent); e.setAttribute('aria-label', on ? c.n + (x.sent ? ', invited' : ', change') : 'Person ' + (i + 1) + ', name them'); e.innerHTML = '<span class="e-seat__c">' + (on ? A.esc(c.i) : '<svg class="f-who" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.600" r="4.100"/><path d="M3.900 20.400c.7-4.200 4-6.300 8.100-6.300s7.400 2.100 8.100 6.300"/></svg>') + '</span>'; if (e._n) { e._n.textContent = on ? A.name(c.n) : ''; } }
    function add(i, drop, d) { var e = document.createElement('button'); e.type = 'button'; e.setAttribute('data-d20', 'nameem'); e.setAttribute('data-i', i); e._n = document.createElement('b'); e._n.className = 'f-nm'; e._n.setAttribute('aria-hidden', 'true'); face(e, i); row.appendChild(e); names.appendChild(e._n); st.push({ e: e, x: 20 + (W - 40) * (i + .5) / CNT, y: null, v: 0, xv: 0, r: 0, z: dia(CNT), zv: 0, in: drop ? 0 : 1, at: t + (d || 0), h: drop ? -up() : 0, hv: 0, out: 0 }); }
    function words() { if (lab) { lab.textContent = CNT === 1 ? '1 person' : CNT + ' people'; rg.style.setProperty('--p', (CNT - 1) / 5); rg.setAttribute('aria-valuetext', lab.textContent); } if (cta && !w.length) { cta.textContent = CNT === 1 ? 'Add their name' : 'Name all ' + CNT; } }
    function setN(n) {
      if (n === CNT) { return; } A.hap('tick'); var live = st.filter(function (o) { return !o.out; }); CNT = n; while (live.length > n) { var o = live.pop(); o.out = .001; o.e.disabled = true; } if (w.length > n) { KEEP = w.slice(n).concat(KEEP); A.inv.splice(n); A.sync(A.inv); } else if (w.length && KEEP.length && w.length < n && live.length === w.length) { while (KEEP.length && A.inv.length < n) { A.inv.push(KEEP.shift()); } A.sync(A.inv); }
      for (var i = live.length; i < n; i++) { add(i, !A.calm, (i - live.length) * .07); } words(); if (cta && w.length) { var q = w.map(function (x) { return A.name(A.con(x.c).n); }); cta.textContent = 'Invite ' + (q.length < 4 ? A.list(q) : 'all ' + q.length); } A.log('people:' + n);
    }
    for (var i = 0; i < CNT; i++) { var nw = w[i] && fresh.indexOf(w[i].c) >= 0; add(i, nw && !A.calm, .12 + i * .12); } words(); var mo = A.$('.f-more', box); if (mo) { mo.addEventListener('click', function () { A.hap('tap'); box.classList.remove('is-named'); mo.remove(); }); } if (rg) { rg.addEventListener('input', function () { setN(+rg.value); }); }
    A.KT.anim(function (dt) {
      if (!box.isConnected) { return false; } if (s.hidden || !F.W) { return true; } dt = Math.min(.034, dt || 0); t += dt; var tl = A.KT.T && A.KT.T.on && !A.calm ? cl(A.KT.T.g / .45, -1, 1) : 0, k = -1, D = dia(CNT);
      st = st.filter(function (o) {
        if (!o.out) { k++; } var tx = o.out ? o.x : 20 + (W - 40) * (k + .5) / CNT; if (A.calm) { o.x = tx; o.z = D; } o.xv += (170 * (tx - o.x) - 20 * o.xv) * dt; o.x += o.xv * dt; o.zv += (170 * (D - o.z) - 20 * o.zv) * dt; o.z += o.zv * dt;
        var wy = F.sy(o.x), fl = wy - o.z * .37, sl = (F.sy(o.x + 30) - F.sy(o.x - 30)) / 60; if (o.y == null) { o.y = fl; } o.v += (120 * (fl - o.y) - 11 * o.v) * dt; o.y += o.v * dt; o.r += (cl(sl * 50 + tl * 6 + o.xv * .03, -10, 10) - o.r) * (1 - Math.exp(-6 * dt));
        if (o.out) { o.out += dt; o.hv += 900 * dt; o.h += o.hv * dt; if (o.out > .5) { o.e.remove(); o.e._n.remove(); return false; } }
        if (!o.in && t > o.at) { o.hv += 2100 * dt; o.h += o.hv * dt; if (o.h >= 0) { o.h = 0; o.hv = 0; o.in = 1; o.v += 90; F.hit(o.x, .55); A.hap('drop'); if (A.soft) { A.soft(.18); } } }
        o.e.style.opacity = o.out ? String(Math.max(0, 1 - o.out * 5)) : !o.in && t < o.at ? '0' : ''; o.e.style.setProperty('--z', o.z.toFixed(1) + 'px'); o.e.style.transform = 'translate(' + (o.x - 48).toFixed(1) + 'px,' + (o.y + o.h).toFixed(1) + 'px)'; o.e.firstChild.style.transform = 'rotate(' + o.r.toFixed(2) + 'deg)'; o.e._n.style.transform = 'translate(' + (o.x - 48).toFixed(1) + 'px,' + (wy + 14).toFixed(1) + 'px)'; o.e._n.style.maxWidth = ((W - 40) / CNT - 2).toFixed(0) + 'px'; o.e._n.style.marginLeft = ((96 - Math.min(96, (W - 40) / CNT - 2)) / 2).toFixed(0) + 'px'; o.e._n.style.opacity = o.e.style.opacity; return true;
      }); return true; });
    A.log('three:' + w.length + (all ? ':sent' : ''));
  }

  /* ---------- name them: one field that stays put, the people filling up above it. Type a name; if it's in their contacts, one tap takes it ---------- */
  function naming(A, from) {
    var got = A.inv.slice(0, CNT), i = from != null && from < got.length ? from : got.length, edit = from != null && from < got.length, N = CNT;
    A.sheet({ id: 'fnms', cls: 'd-hgsh f-nmsh', fit: false, html: A.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody f-nmb"><h1 class="r18-np__h" id="fnms"></h1><div class="f-row" aria-hidden="true"></div><label class="r18-field f-fd"><input id="fnmi" type="text" placeholder="Name" aria-label="Name" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="24"></label><ul class="f-m" id="fnmm"></ul><label class="r18-field f-fd f-tel" hidden><input id="fnmt" type="tel" inputmode="tel" placeholder="Their phone number" aria-label="Their phone number" autocomplete="off" maxlength="18"></label>' + A.btn('r17-sun r20-sun f-nx', 'namenext', 'Add') + '<button type="button" class="r18-textbtn d-tb f-else" data-d20="nameelse"></button></div>', onClose: function () { done(); } });
    var sh = A.$('.f-nmsh'), inp = A.$('#fnmi', sh), ul = A.$('#fnmm', sh), nx = A.$('.f-nx', sh), tel = A.$('#fnmt', sh), el2 = A.$('.f-else', sh), other = false, closed = false;
    function done() { if (closed) { return; } closed = true; NM = null; got = got.filter(Boolean); var had = A.inv.map(function (x) { return x.c; }); A.sync(got); A.again(got.map(function (x) { return x.c; }).filter(function (c) { return had.indexOf(c) < 0; })); A.log('named:' + got.length); }
    function paint(pop) {
      A.$('#fnms', sh).textContent = edit ? 'Change who it is' : i === 0 ? N === 1 ? 'Who is it?' : 'Who’s first?' : i === N - 1 ? 'Who’s last?' : 'Who’s next?';
      A.$('.f-row', sh).innerHTML = Array.apply(null, { length: N }).map(function (_, j) { var x = got[j], c = x && A.con(x.c); return '<span class="f-p' + (x ? ' is-on e-c' + j % 3 : '') + (j === i ? ' is-now' : '') + (j === pop ? ' is-pop' : '') + '"><span class="e-seat__c">' + (x ? A.esc(c.i) : '') + '</span></span>'; }).join(''); find();
    }
    function first() { return inp.value.trim().split(/\s+/)[0]; }
    function find() {
      var v = inp.value.trim().toLowerCase(), used = got.filter(function (x, j) { return x && j !== i; }).map(function (x) { return x.c; }), m = v ? A.contacts.filter(function (c) { return used.indexOf(c.id) < 0 && c.n.toLowerCase().split(' ').some(function (p) { return p.indexOf(v) === 0; }); }).slice(0, 2) : [];
      ul.innerHTML = m.map(function (c) { return '<li><button type="button" class="f-mr" data-d20="namepick" data-id="' + c.id + '"><span class="f-mr__i">' + A.esc(c.i) + '</span><span><b>' + A.esc(c.n) + '</b><span>In your contacts</span></span></button></li>'; }).join(''); if (!v) { other = false; tel.value = ''; } var show = !!v && (other || !m.length); if (show) { ul.innerHTML = ''; } tel.parentNode.hidden = nx.hidden = !show; el2.hidden = !v || show; el2.textContent = 'Someone else named ' + first(); nx.textContent = 'Add ' + first(); nx.disabled = tel.value.replace(/\D/g, '').length < 10;
    }
    function put(c) { A.hap('success'); got[i] = { c: c, tel: /^n:/.test(c) ? tel.value.trim() : null, k: A.k, say: 'Want to start a Pool together?', sent: false }; var was = i; inp.value = ''; tel.value = ''; other = false; if (edit || i >= N - 1) { paint(was); A.close(done); return; } i++; paint(was); inp.focus({ preventScroll: true }); A.log('name:' + i); }
    var NM = { pick: function (id) { put(id); }, other: function () { other = true; find(); tel.focus({ preventScroll: true }); }, next: function () { var v = inp.value.trim().replace(/\s+/g, ' '); if (!v) { return; } if (!other) { var r0 = A.$('.f-mr', ul); if (r0) { put(r0.getAttribute('data-id')); return; } } if (tel.value.replace(/\D/g, '').length < 10) { tel.focus({ preventScroll: true }); return; } put('n:' + v); } };
    tel.addEventListener('input', find); tel.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); NM.next(); } });
    if (edit) { inp.value = A.con(got[i].c).n; } inp.addEventListener('input', find); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); NM.next(); } }); paint(); inp.focus({ preventScroll: true }); if (edit) { inp.select(); }
    window.E20.nm = NM; A.log('naming:' + i);
  }
  window.E20 = { play: Play, three: three, naming: naming, sea: sea, parts: PARTS, im: IM, count: function (n) { if (n) { CNT = n; } return CNT; }, nm: null };
})();
