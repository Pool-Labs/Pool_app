/* Pool · Round 20e · Something to play with while it loads, and who are your 3 (1 Jan 2027). On top of r20d.js.
     1 · WAIT    a long first load: the real logo floats on the app's water. &play=1 pour liquid from your finger · 2 drop the money in · 3 pump it up
                 s=home&d=open&net=first&play=1|2|3 (&ms=14000 how long the pretend load takes, 0 = never ends, &quick=1 a normal fast one: no play)
     2 · THREE   Messages for a new person: "Who are your 3?", three seats on the water, one invite to all of them
   The logo is never redrawn: every piece is cut from the file (tools/cutlogo.py) and together they are the logo again.
   No score, no amounts, no reward: it's a wait, not a game to win. It stops the moment the Pools are ready. */
(function () {
  'use strict';
  var PARTS = {billl: [140, 30, 107, 138], coinr: [412, 37, 74, 80], coinl: [95, 123, 68, 82], billc: [265, 27, 120, 123], billr: [361, 165, 112, 118], liquid: [177, 120, 207, 242], d1: [241, 32, 22, 39], d2: [237, 83, 20, 27], d3: [370, 83, 29, 32], d4: [392, 132, 37, 25], d5: [219, 156, 37, 41], d6: [336, 186, 39, 35], d7: [143, 220, 37, 25], d8: [454, 224, 33, 25], d9: [192, 245, 32, 21], d10: [314, 235, 39, 45], pool: [59, 262, 480, 298], front: [59, 331, 480, 229], logo: [59, 26, 480, 534]}; /* x, y, w, h in the logo's 600 units (img/logo/parts.json) */
  var IM = {}, BIG = ['coinl', 'billl', 'coinr', 'billr'], DR = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'], INK = '#0b1b33', LIQ = ['#ff87c9', '#ffc91e', '#4fc3fc'];
  function load() { Object.keys(PARTS).forEach(function (k) { if (!IM[k]) { IM[k] = new Image(); IM[k].src = 'img/logo/' + k + '.webp'; } }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  if (/net=first/.test(location.search)) { load(); }
  var MX = 300, MY = 346, RX = 192; /* the pool's mouth, in the logo's own 600 units */

  /* host: the page; F: its water; waterTop: where the water's box starts. mode 1 pour, 2 drop, 3 pump */
  function Play(host, F, waterTop, mode, api) {
    var hap = api.hap, KT = api.KT, calm = api.calm, soft = api.soft, W = host.clientWidth, H = host.clientHeight, cv = document.createElement('canvas'), c = cv.getContext('2d'), dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.className = 'e-play'; cv.width = W * dpr; cv.height = H * dpr; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', ['', 'Hold to pour into the pool', 'Drop the money into the pool', 'Tap to pump up the pool'][mode]); host.insertBefore(cv, host.firstChild); load();
    var S = Math.min(W * .88, H * .46, 352), k = S / 600, t = 0, idle = 99, over = false, sink = 0, sv = 0;
    var B = { y: 0, v: 0, q: 0, qv: 0, th: 0, in: 0 }, air = mode === 3 ? .12 : 1, airS = air, airV = 0, g = mode === 1 ? .12 : 0, gt = g, gv = 0, fill = .12, n = 0;
    var items = [], ins = [], str = [], drops = [], fin = null, colr = 0, seg = 0, lastTick = 0, nextSpawn = .25, nextAuto = 1, auto = 0;
    var BU = { on: false, t: 0, hold: 0, whole: false, set: [] };
    function water(x) { return waterTop + F.sy(cl(x, 2, W - 2)); }
    function base() { return water(W / 2) + 12 + B.y + sink; } /* the pool's own bottom (552 of 600) sits just under the line */
    function pose() { var a = airS; return { x: W / 2, y: base(), sx: k * (1.05 - .05 * a) * (1 + .5 * B.q), sy: k * (.24 + .76 * a) * (1 - B.q), r: B.th }; }
    function at(u, v) { var p = pose(), x = (u - 300) * p.sx, y = (v - 552) * p.sy, co = Math.cos(p.r), si = Math.sin(p.r); return [p.x + x * co - y * si, p.y + x * si + y * co]; }
    function kick(q) { B.qv += q; } function bump(v) { B.v += v; }
    function part(nm, cx, cy, r, s, a) { var m = IM[nm]; if (!m || !m.complete || !m.naturalWidth) { return; } var w = m.naturalWidth * k * s, h = m.naturalHeight * k * s; c.save(); c.globalAlpha = a == null ? 1 : a; c.translate(cx, cy); c.rotate(r); c.drawImage(m, -w / 2, -h / 2, w, h); c.restore(); }
    function inPose(nm) { var m = IM[nm], q = PARTS[nm], p = pose(); if (!m || !m.naturalWidth) { return; } c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(p.sx, p.sy); c.drawImage(m, q[0] - 300, q[1] - 552); c.restore(); }
    /* the liquid comes up out of the money with the bill on top of it. They move as one: the logo hides the liquid's tip under that bill, so it's never shown bare */
    function rise(u) { var p = pose(), dy = Math.max(0, 1 - u) * 338; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.scale(p.sx, p.sy); c.translate(-300, -552); c.beginPath(); c.moveTo(60, -500); c.lineTo(60, 340); c.quadraticCurveTo(300, 388, 540, 340); c.lineTo(540, -500); c.closePath(); c.clip(); ['liquid', 'billc'].forEach(function (nm) { var m = IM[nm], q = PARTS[nm]; if (m && m.naturalWidth) { c.drawImage(m, q[0], q[1] + dy); } }); c.restore(); }
    function puff(x, y, m, sp) { for (var i = 0; i < m && drops.length < 40; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 1.9, v = sp * (.55 + Math.random() * .6); drops.push({ n: DR[(Math.random() * 10) | 0], x: x + (Math.random() - .5) * 46, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, s: .8 + Math.random() * .5 }); } }
    function inside(x) { var a = at(MX - RX, MY), b = at(MX + RX, MY); return x > a[0] && x < b[0]; }
    function mouthY(x) { var a = at(MX, MY); return a[1] + (x - W / 2) * Math.tan(B.th); }
    /* something lands in the pool: it sinks into the money, between the back of the pool and its front */
    function land(o) { o.st = 'in'; o.it = 0; o.u = (o.x - W / 2) / (pose().sx || 1); ins.push(o); kick(1.1); bump(60); puff(o.x, mouthY(o.x) - 4, 3, 300); hap('drop'); if (soft) { soft(.16); } api.log('play:in'); }
    /* the whole logo: the liquid shoots up, everything flies to its own place, and for a moment it is the logo, exactly */
    function burst() {
      if (BU.on || over) { return; } BU = { on: true, t: 0, hold: 0, whole: false, set: BIG.concat(DR).map(function (nm, i) { var q = PARTS[nm]; return { n: nm, hx: q[0] + q[2] / 2, hy: q[1] + q[3] / 2, u: 0, v: 0, d: .05 + i * .022, r: (Math.random() - .5) * 5 }; }) };
      gt = 1; items.forEach(function (o) { if (o.st !== 'held') { o.home = 1; o.st = 'thrown'; o.vx = (W / 2 - o.x) * 1.3; o.vy = o.y > mouthY(W / 2) - 40 ? -720 : -60; } }); kick(-2.4); bump(-90); hap('thump'); if (soft) { soft(.3); } api.log('play:logo');
    }
    function unburst() { BU.set.forEach(function (o) { var p = at(o.hx, o.hy); if (BIG.indexOf(o.n) >= 0) { items.push({ n: o.n, x: p[0], y: p[1], vx: (W / 2 - p[0]) * (1.1 + Math.random() * .4), vy: -150 - Math.random() * 90, r: 0, vr: (Math.random() - .5) * 5, st: 'thrown', home: 1, age: 0 }); } else { drops.push({ n: o.n, x: p[0], y: p[1], vx: (Math.random() - .5) * 60, vy: -40, r: 0, s: 1 }); } }); BU.on = false; BU.whole = false; fill = gt = mode === 1 ? .22 : .16; n = 0; hap('tap'); }
    function spawn(x) { var q = items.filter(function (o) { return !o.home; }).length; if (q >= 5) { return; } var m = at(MX, MY), pk = Math.max(40, m[1] - (top0 + 60 + Math.random() * 90)), vy = Math.sqrt(2 * 1500 * pk), sd = (nside = -nside); items.push({ n: BIG[bn++ % 4], x: m[0] + sd * 30, y: m[1] - 6, vx: sd * W * (.1 + Math.random() * .22) / (vy / 1500), vy: -vy, r: 0, vr: sd * 2.4, st: 'up', age: 0, ph: Math.random() * 6 }); kick(-1); puff(m[0], m[1], 2, 320); hap('tick'); } /* the pool throws it out, never above the words; it comes down slowly and you throw it back */
    function pump() { if (over) { return; } hap(air > .7 ? 'thump' : 'tap'); kick(-1.5); bump(30); if (air < 1) { air = Math.min(1, air + .135); api.log('play:pump'); if (air >= 1) { later(.2, burst); } } else if (!BU.on) { burst(); } else if (BU.whole) { kick(1.2); BU.set.forEach(function (o) { o.v -= 3.5; }); puff(W / 2, mouthY(W / 2), 5, 420); } }
    var nside = 1, bn = 0, top0 = api.top || 110; var Lt = []; function later(s, f) { Lt.push({ t: t + s, f: f }); }

    /* the finger */
    function xy(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
    cv.addEventListener('pointerdown', function (e) {
      if (fin || over) { return; } e.preventDefault(); var p = xy(e); idle = 0; try { cv.setPointerCapture(e.pointerId); } catch (er) {} fin = { x: p[0], y: p[1], o: null, vx: 0, vy: 0, tm: performance.now() }; api.used();
      if (mode === 1) { colr = (colr + 1) % 3; seg++; hap('tap'); } if (mode === 3) { pump(); }
      if (mode === 2) { var best = null, bd = 58; items.forEach(function (o) { var d = Math.hypot(o.x - p[0], o.y - p[1]); if (d < bd && o.st !== 'up') { bd = d; best = o; } }); if (best) { best.st = 'held'; fin.o = best; fin.gx = best.x - p[0]; fin.gy = best.y - p[1]; hap('tick'); } }
    });
    cv.addEventListener('pointermove', function (e) { if (!fin) { return; } var p = xy(e), now = performance.now(), dt = Math.max(8, now - fin.tm) / 1000; fin.vx += ((p[0] - fin.x) / dt - fin.vx) * .5; fin.vy += ((p[1] - fin.y) / dt - fin.vy) * .5; fin.x = p[0]; fin.y = p[1]; fin.tm = now; idle = 0; });
    var up = function () { if (!fin) { return; } var o = fin.o; if (o) { o.st = 'thrown'; o.age = 0; o.vx = cl(fin.vx, -1000, 1000); o.vy = cl(fin.vy, -820, 900); aim(o); o.vr = o.vx * .006; hap('tap'); } fin = null; idle = 0; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

    /* a throw toward the pool goes in: it lands where it was heading, pulled to the nearest spot inside the rim */
    function aim(o, sure) { var my = mouthY(W / 2), q = o.vy * o.vy + 3000 * (my - o.y); if (q <= 0) { return; } var T = (-o.vy + Math.sqrt(q)) / 1500, ex = o.x + o.vx * T, r = RX * k; if (!sure && (T < .06 || Math.abs(ex - W / 2) > r * 2.6)) { if (T < .06 || (ex - W / 2) * (o.x - W / 2) > 0) { return; } } o.vx = (cl(ex, W / 2 - r * .6, W / 2 + r * .6) - o.x) / T; }
    function pourAt(x, y, dt) { str.push({ x: x, y: y, vx: 0, vy: 70, s: seg, c: LIQ[colr], w: 24 + 5 * Math.sin(t * 9) + 3 * Math.sin(t * 23), p: t }); }
    /* poured liquid, drawn the way the logo draws its own: thick at the top, thinner as it falls, one ink line, one soft highlight. It goes in behind the splash */
    var pour = null; function stream() {
      var runs = [], i, o; for (i = 0; i < str.length; i++) { o = str[i]; var l = runs[runs.length - 1]; if (!l || l[0].s !== o.s || Math.abs(l[l.length - 1].y - o.y) > 110) { runs.push([o]); } else { l.push(o); } }
      runs.forEach(function (q) { if (q.length < 2) { return; } var L = [], R = []; q.forEach(function (o, j) { var h = (q.length - 1 - j) / 5, w = Math.max(5, (o.w - Math.min(11, o.vy / 90)) / 2) * Math.min(1, Math.sqrt(Math.min(1, (h + .25)))) , x = o.x + 2.6 * Math.sin(o.p * 15 + o.y * .02); L.push([x - w, o.y]); R.push([x + w, o.y]); });
        var z = q.length - 1, a = L[0], b = R[0], e = L[z], f = R[z]; c.beginPath(); c.moveTo(a[0], a[1]); for (var j = 1; j <= z; j++) { c.lineTo(L[j][0], L[j][1]); } c.quadraticCurveTo((e[0] + f[0]) / 2, e[1] - (f[0] - e[0]) * .8, f[0], f[1]); for (j = z; j >= 0; j--) { c.lineTo(R[j][0], R[j][1]); } c.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + (b[0] - a[0]) * .9, a[0], a[1]); c.closePath(); c.fillStyle = q[0].c; c.fill(); c.lineWidth = 2.400; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
        if (z > 7) { c.beginPath(); for (j = z - 3; j > z * .45; j--) { var hx = L[j][0] + (R[j][0] - L[j][0]) * .3; if (j === z - 3) { c.moveTo(hx, L[j][1]); } else { c.lineTo(hx, L[j][1]); } } c.lineWidth = 3; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.5)'; c.stroke(); } });
    }
    KT.anim(function (dt) {
      if (!cv.isConnected) { return false; } dt = Math.min(.034, dt || 0); t += dt; idle += dt; var i, o, tl = KT.T && KT.T.on && !calm ? cl(KT.T.g / .45, -1, 1) : 0;
      for (i = Lt.length - 1; i >= 0; i--) { if (t >= Lt[i].t) { var f = Lt[i].f; Lt.splice(i, 1); f(); } }
      /* the pool floats: it bobs when something lands, leans with the water under it and the phone */
      B.v += (-90 * B.y - 7 * B.v) * dt; B.y += B.v * dt; B.qv += (-420 * B.q - 17 * B.qv) * dt; B.q = cl(B.q + B.qv * dt, -.16, .16);
      var sl = (F.sy(W / 2 + 90) - F.sy(W / 2 - 90)) / 180; B.th += (cl(sl * .8 + tl * .07 + (calm ? 0 : .012 * Math.sin(t * 1.1)), -.12, .12) - B.th) * (1 - Math.exp(-5 * dt));
      airV += (160 * (air - airS) - 15 * airV) * dt; airS += airV * dt; gv += (130 * (gt - g) - 13 * gv) * dt; g = Math.max(0, g + gv * dt);
      if (over) { sv += 4200 * dt; sink += sv * dt; }
      /* on its own, it plays gently by itself */
      if (!over && !calm) {
        if (mode === 2) { nextSpawn -= dt; if (nextSpawn <= 0 && !BU.on) { spawn(); nextSpawn = 1.15; } }
        if (mode === 1 && idle > 1.6) { nextAuto -= dt; if (nextAuto <= 0) { auto = .85; nextAuto = 2.6; colr = (colr + 1) % 3; seg++; } }
        if (mode === 3 && idle > 1.5) { nextAuto -= dt; if (nextAuto <= 0) { nextAuto = air < 1 ? .62 : 2.2; if (air < 1 || !BU.on) { pump(); } } }
      } else if (calm && !BU.on && !over && t > .2) { air = airS = 1; burst(); }
      /* pouring */
      var src = null; if (mode === 1 && !over && !BU.on) { if (fin) { src = [fin.x, Math.min(fin.y, mouthY(fin.x) - 40)]; } else if (auto > 0) { auto -= dt; src = [W / 2 + 46 * Math.sin(t * 1.7), Math.max(150, at(300, 20)[1] - 30)]; } if (src) { pourAt(src[0], src[1], dt); } }
      var hit = false;
      for (i = str.length - 1; i >= 0; i--) { o = str[i]; o.vy += 1500 * dt; o.vx += tl * 420 * dt; o.x += o.vx * dt; o.y += o.vy * dt; if (inside(o.x) && o.y > mouthY(o.x)) { str.splice(i, 1); hit = o; } else if (o.y > water(o.x) + 6) { F.hit(cl(o.x, 4, W - 4), .1, 4); str.splice(i, 1); } }
      if (hit && !BU.on) { fill = Math.min(1, fill + .5 * dt); gt = fill; if (t - lastTick > .09) { lastTick = t; hap('tick'); kick(.16); puff(hit.x, mouthY(hit.x), 1, 260); } if (fill >= 1) { burst(); } }
      /* money in the air */
      for (i = items.length - 1; i >= 0; i--) {
        o = items[i]; o.age += dt; if (o.st === 'held' && fin) { var e = 1 - Math.exp(-26 * dt); o.x += (fin.x + fin.gx - o.x) * e; o.y += (Math.max(top0 + 30, fin.y + fin.gy) - o.y) * e; o.r += (cl(fin.vx * .0006, -.5, .5) - o.r) * .2; continue; }
        if (o.st === 'afloat') { var wy = water(o.x); o.y += (wy - 2 - o.y) * (1 - Math.exp(-7 * dt)); o.x = cl(o.x + (tl * 50 + 6 * Math.sin(t + o.ph)) * dt, 24, W - 24); o.r += (Math.sin(t * 1.4 + o.ph) * .2 - o.r) * .05; if (o.age > 1.5) { o.st = 'thrown'; o.age = 0; o.vy = -Math.sqrt(3000 * Math.max(60, o.y - mouthY(W / 2) + 70)); aim(o, 1); o.vr = (W / 2 - o.x) * .02; hap('tick'); } continue; } /* a miss hops back in by itself */
        o.vy += (o.st === 'slow' ? 380 : 1500) * dt; o.vx += tl * 520 * dt; if (o.st === 'slow') { o.vy *= Math.exp(-4.2 * dt); o.vx += Math.sin(t * 2 + (o.ph || 0)) * 50 * dt; o.vx *= Math.exp(-1.4 * dt); if (idle > 1.4) { o.vx += (W / 2 - o.x) * 2.6 * dt; if (o.y > mouthY(W / 2) - 130) { o.x += (cl(o.x, W / 2 - RX * k * .55, W / 2 + RX * k * .55) - o.x) * (1 - Math.exp(-9 * dt)); } } } if (o.st === 'up' && o.vy >= 0) { o.st = 'slow'; o.vx *= .25; o.vr *= .3; } var py = o.y; o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt;
        if (o.x < 34 || o.x > W - 34) { o.x = cl(o.x, 34, W - 34); o.vx *= -.5; } if (o.y < top0 + 34 && o.vy < 0) { o.y = Math.max(o.y, top0 + 20); o.vy *= -.25; } /* never over the words */
        if (o.st === 'thrown' && o.vy > 0 && Math.abs(o.x - W / 2) < RX * k * 1.7) { o.x += (W / 2 - o.x) * 3 * dt; } /* a throw that's nearly right goes in */
        var my = mouthY(o.x); if (o.home && o.vy > 0) { o.x += (W / 2 - o.x) * 2.2 * dt; }
        if (o.vy > 0 && py <= my && o.y > my && inside(o.x)) { items.splice(i, 1); land(o); if (mode === 2 && !o.home) { n++; if (!BU.on) { gt = Math.min(.9, .14 + n * .22); } if (n === 4) { later(.3, burst); } } continue; }
        var ed = at(o.x < W / 2 ? 62 : 538, 380); if (o.vy > 0 && o.y > ed[1] - 6 && Math.abs(o.x - W / 2) < Math.abs(ed[0] - W / 2) && !inside(o.x)) { o.vx = (o.x < W / 2 ? -1 : 1) * 120; o.vy = -170; kick(.5); hap('tick'); }
        if (o.y > water(o.x)) { F.hit(cl(o.x, 4, W - 4), .4, 7); hap('drop'); if (o.home) { items.splice(i, 1); } else { o.st = 'afloat'; o.age = 0; o.vx = o.vy = 0; o.ph = o.ph || 1; } }
      }
      for (i = ins.length - 1; i >= 0; i--) { ins[i].it += dt; if (ins[i].it > .5) { ins.splice(i, 1); } }
      for (i = drops.length - 1; i >= 0; i--) { o = drops[i]; o.vy += 1100 * dt; o.x += o.vx * dt; o.y += o.vy * dt; if (o.y > water(o.x) + 8 || (o.vy > 0 && inside(o.x) && o.y > mouthY(o.x) + 6)) { drops.splice(i, 1); } }
      if (BU.on) { BU.t += dt; var near = 0; BU.set.forEach(function (q) { if (BU.t < q.d) { return; } q.v += (120 * (1 - q.u) - 12.5 * q.v) * dt; q.u += q.v * dt; if (Math.abs(1 - q.u) < .012 && Math.abs(q.v) < .12) { near++; } }); var was = BU.whole; BU.whole = near === BU.set.length && Math.abs(g - 1) < .02; if (BU.whole && !was && !BU.done) { BU.done = true; hap('success'); } if (BU.whole) { BU.hold += dt; } if (!calm && !over && BU.hold > (mode === 3 ? 1.5 : 1)) { unburst(); } }

      /* draw: back of the pool, what's sinking into it, the liquid, its front, then the air */
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      pour = str.length > 1 ? stream : null; if (BU.on && BU.whole) { inPose('logo'); } else {
        inPose('pool'); ins.forEach(function (q) { var v = q.it / .5; part(q.n, W / 2 + q.u * pose().sx, mouthY(q.x) + 2 + 46 * k * v * 1.6, q.r, 1 - .25 * v, 1 - v * v); });
        if (pour) { pour(); } if (g > .02) { rise(g); } inPose('front');
        if (BU.on) { var mo = [MX, MY - 20]; BU.set.forEach(function (q) { if (BU.t < q.d) { return; } var w = at(mo[0] + (q.hx - mo[0]) * q.u, mo[1] + (q.hy - mo[1]) * q.u); part(q.n, w[0], w[1], q.r * (1 - q.u) + B.th, .3 + .7 * Math.min(1.1, q.u)); }); }
      }
      drops.forEach(function (q) { part(q.n, q.x, q.y, Math.atan2(q.vy, q.vx) * .3 + q.r * .1, q.s); }); items.forEach(function (q) { part(q.n, q.x, q.y, q.r, q.st === 'held' ? 1.12 : 1); });
      return true;
    });
    return { done: function (cb) { /* ready: everything drops in, the pool goes under, the Pools come up */
      if (over) { return; } up(); if (BU.on) { unburst(); } items.forEach(function (o) { o.st = 'thrown'; o.home = 1; o.vx = (W / 2 - o.x) * 1.6; o.vy = Math.min(o.vy, -60); }); hap('thump'); setTimeout(function () { over = true; drops = []; items = []; str = []; F.shove(-120); setTimeout(function () { cv.style.visibility = 'hidden'; cb(); }, calm ? 0 : 430); }, calm ? 0 : 340); },
      state: function () { return { n: n, fill: fill, air: air, whole: BU.whole, items: items.length, in: ins.length, g: g, mouth: at(MX, MY), it: items.map(function (o) { return [o.x, o.y, o.st]; }), box: [at(60, 26), at(538, 552)] }; } };
  }

  /* ---------- who are your 3: three seats on the water (the same water, sky and button as her other first screens) ---------- */
  function three(s, page, A) {
    var w = A.inv, all = w.length && w.every(function (x) { return x.sent; }), nm = w.map(function (x) { return A.name(A.con(x.c).n); });
    page.insertAdjacentHTML('beforeend', '<div class="d-ib e-3t"><h2 class="r18-np__h">' + (all ? 'Invited' : 'Who are your 3?') + '</h2><p>' + (all ? 'You’ll see ' + (w.length > 1 ? 'them' : A.esc(nm[0])) + ' here as they join.' : 'The 3 people you’d share money with first.') + '</p></div>');
    var seats = ''; for (var i = 0; i < 3; i++) { var x = w[i], c = x && A.con(x.c); seats += '<button type="button" class="e-seat' + (x ? ' is-on e-c' + i : '') + '" data-d20="contacts" data-for="inbox"' + (x && x.sent ? ' disabled' : '') + ' aria-label="' + (x ? A.esc(c.n) + (x.sent ? ', invited' : ', change') : 'Person ' + (i + 1) + ', choose') + '"><span class="e-seat__c">' + (x ? A.esc(c.i) : A.gl('plus')) + '</span>' + '</button>'; }
    s.insertAdjacentHTML('beforeend', '<div class="d-ibd e-3"><div class="e-3__s" role="group" aria-label="Your 3">' + seats + '</div><div class="e-3__w" aria-hidden="true"></div><div class="e-3__n" aria-hidden="true">' + [0, 1, 2].map(function (i) { var x = w[i]; return '<span>' + (x ? '<b>' + A.esc(A.name(A.con(x.c).n)) + '</b>' + '' : '') + '</span>'; }).join('') + '</div><div class="e-3__d">' + (all ? A.btn('r17-sun r20-sun', 'npthree', 'Start a Pool with ' + (w.length > 2 ? 'them' : A.esc(A.list(nm)))) : w.length ? A.btn('r17-sun r20-sun', 'composeall', 'Invite ' + A.esc(A.list(nm))) : A.btn('r17-sun r20-sun', 'contacts', 'Choose from contacts', ' data-for="inbox"')) + '</div></div>');
    var box = A.$('.e-3', s), host = A.$('.e-3__w', box), el = A.$$('.e-seat', box), F = A.water(host, { depth: host.offsetHeight - 26 }), W = box.clientWidth, t = 0, fresh = A.fresh || [];
    var pw = A.$('.e-3t p', page), up = pw ? cl(box.getBoundingClientRect().top + F.sy(W / 2) - 34 - el[0].offsetHeight / 2 - pw.getBoundingClientRect().bottom - 8, 24, 150) : 60; /* they drop from just under the words, never over them */
    var st = el.map(function (e, i) { var nw = fresh.indexOf(w[i] && w[i].c) >= 0; return { e: e, x: W * (i * 2 + 1) / 6, y: 0, v: 0, r: 0, in: nw && !A.calm ? 0 : 1, d: .12 + i * .16, h: nw && !A.calm ? -up : 0, hv: 0 }; });
    A.KT.anim(function (dt) {
      if (!box.isConnected) { return false; } if (s.hidden || !F.W) { return true; } dt = Math.min(.034, dt || 0); t += dt; var tl = A.KT.T && A.KT.T.on && !A.calm ? cl(A.KT.T.g / .45, -1, 1) : 0;
      st.forEach(function (o) {
        var wy = F.sy(o.x), sl = (F.sy(o.x + 30) - F.sy(o.x - 30)) / 60; o.v += (120 * (wy - 34 - o.y) - 12 * o.v) * dt; o.y += o.v * dt; if (!o.s) { o.s = 1; o.y = wy - 34; }
        o.r += (cl(sl * 40 + tl * 7, -9, 9) - o.r) * (1 - Math.exp(-6 * dt)); if (!o.in && t > o.d) { o.hv += 2100 * dt; o.h += o.hv * dt; if (o.h >= 0) { o.h = 0; o.in = 1; o.v += 90; F.hit(o.x - 54, .3, 3); F.hit(o.x + 54, .3, 3); A.hap('drop'); if (A.soft) { A.soft(.2); } } }
        o.e.style.opacity = !o.in && t < o.d ? '0' : ''; o.e.style.transform = 'translate(' + (o.x - W / 6).toFixed(1) + 'px,' + (o.y + o.h).toFixed(1) + 'px) rotate(' + o.r.toFixed(2) + 'deg)';
      }); return true; });
    A.log('three:' + w.length + (all ? ':sent' : ''));
  }
  window.E20 = { play: Play, three: three, parts: PARTS, im: IM };
})();
