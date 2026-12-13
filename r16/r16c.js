/* Round 16 · the lock (16c): the iced Pool page and its sounds. Loaded before r16.js, which drives it (opt 4 only).
   When a Pool's streak freezes, the whole Pool page ices over (his note: "exaggerate it more ... over the whole section of that pool"):
   - Frost creeps in from the page's edges and the header with the R15b ice: seeded nuclei along the edges (the top corners first and fastest),
     rounded lobes that meet unevenly, fronds at white 45% settling to 25%. In the header it fills the header (under its words); down the sides
     it stays in a lobed band 6–14pt deep (inside the outer 24pt, clear of every bubble, which start at 20pt).
   - The Pool's water freezes over: the swell slows and stops, and an ice skin grows over it from its surface and walls (the R15b pane: the
     Pool's colour under white 22% and a 14% sky-3 wash; a whiter skin under the surface and a 1px white rim on it).
   - About 1.4s, with ice cracking and creaking (Web Audio, synthesised: short band-passed noise snaps over a low knock, and stick-slip creaks;
     quiet; unlocked on the first tap) and a haptic tick on every crack, a firm one as it closes.
   - Frozen, the ice catches the tilt: a faint glint moves across it with the phone (the DeviceOrientation the water uses, R12's T).
   - The thaw (the melt variant's middle he liked): the ice melts slowly from the middle out, drips run down the frost at the sides, and the
     water's surface breaks free with a soft crack and a little wave; ticks as it goes. Nothing is ever lost: there is no melt to zero.
   Words stay ≥ 4.5:1 (the frost is a pale pane under the header's words; nothing is ever drawn over a bubble). */
(function () {
  'use strict';
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rng(seed) { var s = seed % 2147483647 || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function sm(u) { u = cl(u, 0, 1); return u * u * (3 - 2 * u); }

  /* =====================================================================================================================================
     Sound. One AudioContext, made inside the first tap (iOS needs a gesture), with a silent buffer played in it. Everything is synthesised;
     the master is quiet (0.5 into a gentle compressor). Each call is logged, so the checks can see the sounds without hearing them.
     ===================================================================================================================================== */
  var SND = { ctx: null, master: null, noise: null, log: [] };
  function unlock() {
    var A = window.AudioContext || window.webkitAudioContext;
    if (SND.ctx) { if (SND.ctx.state === 'suspended') { try { SND.ctx.resume(); } catch (e) {} } return; }
    if (!A) { return; }
    try { SND.ctx = new A(); } catch (e) { return; }
    var c = SND.ctx, comp = c.createDynamicsCompressor();
    comp.threshold.value = -20; comp.ratio.value = 4; comp.attack.value = 0.002; comp.release.value = 0.12;
    SND.master = c.createGain(); SND.master.gain.value = 0.5; SND.master.connect(comp); comp.connect(c.destination);
    var len = Math.round(c.sampleRate), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0), r = rng(9707);
    for (var i = 0; i < len; i++) { d[i] = r() * 2 - 1; }
    SND.noise = b;
    try { var s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); } catch (e) {}
  }
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(function (n) { document.addEventListener(n, unlock, { capture: true, passive: true }); });
  function live() { return SND.ctx && SND.ctx.state === 'running' ? SND.ctx : null; }
  function env(g, t, peak, a, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  /* a crack: two to four snaps of band-passed noise a few ms apart (ice breaking is a cluster, never one click) over a low knock that drops
     in pitch (the plate of ice ringing dull). k 0–1 is how big. */
  function crack(k, when) {
    k = cl(k == null ? 0.6 : k, 0, 1); SND.log.push({ k: 'crack', v: k });
    var c = live(); if (!c) { return; }
    var t = c.currentTime + (when || 0), n = 2 + Math.round(k * 2);
    for (var i = 0; i < n; i++) {
      var s = c.createBufferSource(), bp = c.createBiquadFilter(), hp = c.createBiquadFilter(), g = c.createGain(), t0 = t + i * (0.01 + Math.random() * 0.028);
      s.buffer = SND.noise; bp.type = 'bandpass'; bp.frequency.value = 1500 + Math.random() * 2800; bp.Q.value = 0.8 + Math.random() * 0.6; hp.type = 'highpass'; hp.frequency.value = 480;
      env(g, t0, (0.3 + 0.55 * k) * (i ? 0.5 : 1), 0.0015, 0.04 + 0.08 * k);
      s.connect(bp); bp.connect(hp); hp.connect(g); g.connect(SND.master); s.start(t0, Math.random() * 0.8, 0.18);
    }
    var o = c.createOscillator(), og = c.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(120 + 70 * k, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.18);
    env(og, t, 0.05 + 0.16 * k, 0.004, 0.22); o.connect(og); og.connect(SND.master); o.start(t); o.stop(t + 0.3);
  }
  /* a creak: stick-slip, a buzzy low tone whose pitch wanders, through a resonant band, its grain from a fast tremolo; quiet */
  function creak(k, when) {
    k = cl(k == null ? 0.5 : k, 0, 1); SND.log.push({ k: 'creak', v: k });
    var c = live(); if (!c) { return; }
    var t = c.currentTime + (when || 0), dur = 0.32 + 0.3 * k, o = c.createOscillator(), bp = c.createBiquadFilter(), am = c.createGain(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(46 + Math.random() * 18, t);
    for (var i = 1; i <= 8; i++) { o.frequency.linearRampToValueAtTime(38 + Math.random() * 70, t + dur * i / 8); }
    bp.type = 'bandpass'; bp.Q.value = 5.5; bp.frequency.setValueAtTime(380 + Math.random() * 120, t); bp.frequency.linearRampToValueAtTime(650 + Math.random() * 350, t + dur);
    am.gain.value = 0.5; lfo.frequency.value = 18 + Math.random() * 14; lg.gain.value = 0.5; lfo.connect(lg); lg.connect(am.gain);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07 + 0.07 * k, t + 0.06); g.gain.setValueAtTime(0.07 + 0.07 * k, t + dur * 0.65); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(bp); bp.connect(am); am.connect(g); g.connect(SND.master); o.start(t); lfo.start(t); o.stop(t + dur + 0.02); lfo.stop(t + dur + 0.02);
  }
  /* a drip: a water drop's upward chirp, very quiet */
  function plink(when) {
    SND.log.push({ k: 'plink' });
    var c = live(); if (!c) { return; }
    var t = c.currentTime + (when || 0), o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(700 + Math.random() * 300, t); o.frequency.exponentialRampToValueAtTime(1500 + Math.random() * 500, t + 0.05);
    env(g, t, 0.05, 0.002, 0.06); o.connect(g); g.connect(SND.master); o.start(t); o.stop(t + 0.1);
  }
  /* the water breaking free: a soft rush of low noise opening up */
  function rush(when) {
    SND.log.push({ k: 'rush' });
    var c = live(); if (!c) { return; }
    var t = c.currentTime + (when || 0), s = c.createBufferSource(), lp = c.createBiquadFilter(), g = c.createGain();
    s.buffer = SND.noise; lp.type = 'lowpass'; lp.Q.value = 0.7; lp.frequency.setValueAtTime(260, t); lp.frequency.exponentialRampToValueAtTime(1300, t + 0.35); lp.frequency.exponentialRampToValueAtTime(400, t + 0.7);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    s.connect(lp); lp.connect(g); g.connect(SND.master); s.start(t, 0, 0.8);
  }
  var Snd = { unlock: unlock, crack: crack, creak: creak, plink: plink, rush: rush, log: SND.log, state: function () { return SND.ctx ? SND.ctx.state : 'none'; } };

  /* =====================================================================================================================================
     PageIce(page, o): the ice over one rendered Pool page. o: KT (R12's kit: anim, T), tick(strong, kind), thump(kind), calm, still,
     sky3 (the frost's colour), pool (the Pool's colour), seed. Returns { freeze(done), thaw(done), set(k), destroy(), frozen }.
     Coordinates are page points. Three regions share one front f (0 → FMAX): the header (filled, its lower edge lobed), the side bands, the
     water. Panes are worked out at 1pt into an offscreen canvas and drawn smooth at 2x; fronds, rims and cracks are drawn at 2x.
     ===================================================================================================================================== */
  var FE = 10, XA = { grow: 0.45, rest: 0.25 };
  function PageIce(page, o) {
    var KT = o.KT, head = page.querySelector('#bhead'), seaH = page.querySelector('#bsea'), F = seaH && seaH._F;
    if (!head || !seaH || !F || !F.W) { return null; }
    var r = rng(o.seed || 20261212), P = page.getBoundingClientRect(), W = Math.round(page.clientWidth), H = Math.round(page.clientHeight);
    var Hh = Math.round(head.getBoundingClientRect().bottom - P.top), seaTop = seaH.getBoundingClientRect().top - P.top, dpr = Math.min(2, window.devicePixelRatio || 1);
    var calm = !!o.calm, still = !!o.still, HB = H - Hh;
    /* the water stops: its swell eases out and its damping goes up (the water slows), then it is no longer stepped, so it holds its shape */
    var W0 = { step: F.step, swell: F.o.swell || 0, damp: F.damp };
    F.step = function (dt) { W0.step(F._r16hold ? 0 : dt); };
    function surf(x) { return seaTop + F.sy(cl(x, 0, F.W)); }
    /* ---------- the shapes ---------- */
    var p1 = r() * 6.3, p2 = r() * 6.3, p3 = r() * 6.3, p4 = r() * 6.3, p5 = r() * 6.3, p6 = r() * 6.3;
    function lobeH(x) { var n = 0.5 + 0.3 * Math.sin(x / 23 + p1) + 0.2 * Math.sin(x / 9.3 + p2); return (3 + 10 * n) * sm((Math.min(x, W - x) - 10) / 26); } /* the header frost's lower edge: up to 13pt up, none at the corners */
    function band(y, side) { var ph = side ? p3 : p4, n = 0.5 + 0.3 * Math.sin(y / 27 + ph) + 0.2 * Math.sin(y / 11.1 + ph * 1.7); return 6 + 8 * n; } /* 6–14pt deep */
    function wob(x, y) { return 5 * Math.sin(x * 0.11 + p5) * Math.sin(y * 0.13 + p6) + 3 * Math.sin((x + y) * 0.21 + p1); }
    function arrive(N, x, y) { var t = 1e9; for (var n = 0; n < N.length; n++) { var c = N[n], v = Math.hypot(x - c[0], y - c[1]) / c[3] + c[2]; if (v < t) { t = v; } } return Math.max(0, t + wob(x, y)); }
    /* a region's pixels (1pt): index, arrival, distance inside its own edge (the rim and the feather), kind, the glint's axis */
    function region(w, h, y0, test) {
      var idx = [], T = [], E = [], G = [], K = [], mx = 0;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var X = x + 0.5, Y = y + 0.5 + y0, t = test(X, Y); if (!t) { continue; }
          idx.push(y * w + x); T.push(t[0]); E.push(t[1]); K.push(t[2]); G.push(X * 0.42 + Y * 0.91); mx = Math.max(mx, t[0]);
        }
      }
      return { idx: new Int32Array(idx), T: new Float32Array(T), E: new Float32Array(E), G: new Float32Array(G), K: new Uint8Array(K), FM: mx + FE };
    }
    /* ---------- frost: the header and the side bands (one front, fA) ---------- */
    var NH = [[0, 0, 0, 1.45], [W, 0, 0, 1.45]], NL = [], NR = [], q;
    for (q = 14 + r() * 18; q < W - 14; q += 26 + r() * 18) { NH.push([q, 0, 3 + r() * 22, 0.75 + r() * 0.45]); }
    for (q = 18 + r() * 14; q < Hh; q += 28 + r() * 16) { NH.push([0, q, 4 + r() * 20, 0.75 + r() * 0.35]); NH.push([W, q + r() * 8, 4 + r() * 20, 0.75 + r() * 0.35]); }
    var ySea = Math.max(surf(6), surf(W - 6)) + 6; /* the bands run a little under the surface: the water's ice meets them */
    for (q = Hh + 6 + r() * 10; q < ySea; q += 24 + r() * 18) {
      var mid = Math.min(q - Hh, ySea - q); NL.push([0, q, 5 + r() * 18 + 0.05 * mid, 0.8 + r() * 0.4]);
      var q2 = q + r() * 12; mid = Math.min(q2 - Hh, ySea - q2); NR.push([W, q2, 5 + r() * 18 + 0.05 * mid, 0.8 + r() * 0.4]);
    }
    var RH = region(W, Hh, 0, function (X, Y) { var e = (Hh - lobeH(X)) - Y; return e < -1 ? null : [arrive(NH, X, Y), e, 0]; });
    var RS = region(W, Math.ceil(ySea - Hh), Hh, function (X, Y) {
      var eL = band(Y, 0) - X, eR = X - (W - band(Y, 1)); if (eL < -1 && eR < -1) { return null; }
      return [eL >= eR ? arrive(NL, X, Y) : arrive(NR, X, Y), Math.max(eL, eR), 1];
    });
    var FA = Math.max(RH.FM, RS.FM);
    /* ---------- the water's ice (its own front, fW): measured once the water has stopped, so it sits exactly on the frozen surface ---------- */
    var RW = null, FW = 1, NS = [], RIM = [];
    function buildSea() {
      if (RW) { return; }
      for (var x0 = 8 + r() * 14; x0 < W - 4; x0 += 22 + r() * 16) { NS.push([x0, surf(x0), r() * 14, 1 + r() * 0.5]); }
      [0, W].forEach(function (wx) { for (var yy = surf(wx) + 10; yy < H; yy += 30 + r() * 12) { NS.push([wx, yy, r() * 10, 1.2]); } });
      var top = Math.floor(Math.min(surf(0), surf(W / 2), surf(W)) - 8);
      RW = region(W, H - top, top, function (X, Y) { var e = Y - surf(X); return e < -0.5 ? null : [arrive(NS, X, Y), e, 2]; });
      RW.y0 = top; FW = RW.FM; I.region.water = top;
      for (var x1 = 8 + r() * 10; x1 < W - 8; x1 += 13 + r() * 14) {
        var sd = r() < 0.5 ? -1 : 1; frond(x1, surf(x1) + 2.2, Math.PI / 2 + sd * (0.5 + r() * 0.6), 8 + r() * r() * 34, 0, 1);
        if (r() < 0.35) { frond(x1 + 3, surf(x1 + 3) + 2.2, Math.PI / 2 - sd * (0.3 + r() * 0.5), 5 + r() * 12, 0, 1); }
      }
      [[2, 0], [W - 2, Math.PI]].forEach(function (w1) { for (var y1 = surf(w1[0]) + 8; y1 < H - 8; y1 += 14 + r() * 12) { frond(w1[0], y1, w1[1] + (r() - 0.5) * 1.1, 6 + r() * 16, 0, 1); } });
      RIM = []; for (var xr = 0; xr <= W; xr += 1) { RIM.push([xr, surf(xr), arrive(NS, xr, surf(xr) + 0.5)]); }
    }
    /* ---------- the canvases ---------- */
    function mk(cls, parent, w, h, top, first) {
      var c = document.createElement('canvas'); c.className = 'r16-pice ' + cls; c.setAttribute('aria-hidden', 'true');
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.width = w + 'px'; c.style.height = h + 'px'; c.style.top = top + 'px';
      parent.insertBefore(c, first ? parent.firstChild : null);
      var off = document.createElement('canvas'); off.width = w; off.height = h;
      var x = c.getContext('2d'), ox = off.getContext('2d');
      return { c: c, x: x, off: off, ox: ox, im: ox.createImageData(w, h), w: w, h: h, top: top };
    }
    var CH = mk('r16-pice--head', head, W, Hh, 0, true), CB = mk('r16-pice--body', page, W, HB, Hh, false);
    var sky3 = o.sky3 || [221, 244, 255], sky2 = o.sky2 || [169, 228, 255], sky = [0, 1, 2].map(function (i) { return Math.round(sky3[i] + (sky2[i] - sky3[i]) * 0.3); }); /* sky 3 a little toward sky 2, so white fronds read on it */
    /* the water's pane: the Pool's colour under a white 22% veil and a 14% sky-3 wash, as one overlay (it doesn't need the colour under it) */
    var SA = 0.3292, SC = [0, 1, 2].map(function (i) { return Math.round((255 * 0.1892 + sky3[i] * 0.14) / SA); });
    var GL = { at: null, k: 0 }, seaA = 1, fA = 0, fW = 0;
    function paint(R, C, f, dy) {
      if (!R) { return; }
      var px = C.im.data, idx = R.idx, T = R.T, E = R.E, G = R.G, K = R.K, n = idx.length, gk = GL.k, gc = GL.at, off = (dy || 0) * C.w, A2 = R === RW ? seaA : 1;
      if (A2 <= 0.001) { return; }
      for (var i = 0; i < n; i++) {
        var u = (f - T[i]) / FE + 0.5; if (u <= 0) { continue; } u = u >= 1 ? 1 : u * u * (3 - 2 * u);
        var j = (idx[i] + off) * 4, e = E[i], a, c0, c1, c2;
        if (K[i] === 2) {
          /* the water: the pane, a whiter skin in its top 5pt, a 1px white rim on the surface */
          a = SA + 0.16 * (1 - sm(e / 5)); c0 = SC[0]; c1 = SC[1]; c2 = SC[2];
          a *= A2;
        } else {
          /* the frost: sky 3, a soft 1.2pt edge and a 1px white rim where it ends */
          a = 0.88 * cl((e + 1) / 1.2, 0, 1); c0 = sky[0]; c1 = sky[1]; c2 = sky[2];
          if (e < 1.1 && e > -0.2) { a = 0.85; c0 = 246; c1 = 251; c2 = 255; }
        }
        if (gk > 0 && gc !== null) { var dg = (G[i] - gc) / 34, gl = gk * Math.exp(-dg * dg); if (gl > 0.004) { c0 += (255 - c0) * gl; c1 += (255 - c1) * gl; c2 += (255 - c2) * gl; a += (1 - a) * gl * 0.35; } }
        px[j] = c0; px[j + 1] = c1; px[j + 2] = c2; px[j + 3] = Math.round(a * u * 255);
      }
    }
    /* ---------- fronds (R15b): short, thin, branching, from the edges inward; never near a header word ---------- */
    var keep = [].slice.call(head.querySelectorAll('.b-name, .b-bal, .b-cline, .r16-trust:not([hidden]), .b-circ')).map(function (e) { var b = e.getBoundingClientRect(); return [b.left - P.left - 6, b.top - P.top - 6, b.right - P.left + 6, b.bottom - P.top + 6]; });
    function inside(x, y) {
      for (var k = 0; k < keep.length; k++) { var b = keep[k]; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) { return 0; } }
      if (x < 1 || x > W - 1 || y < 1 || y > H - 1) { return 0; }
      if (y < Hh) { return (Hh - lobeH(x)) - y > 2 ? 1 : 0; }
      if (RW && y > surf(x) + 1.5) { return 3; }
      if (y > ySea - 2) { return 0; }
      return (band(y, 0) - x > 1.5 || x - (W - band(y, 1)) > 1.5) ? 2 : 0;
    }
    function tAt(x, y) { if (y < Hh) { return arrive(NH, x, y); } if (RW && y > surf(x)) { return arrive(NS, x, y); } return x < W / 2 ? arrive(NL, x, y) : arrive(NR, x, y); }
    var SEG = [];
    function frond(x0, y0, ang, len, lvl, sea) {
      var step = lvl ? 1.6 : 2.2, n = Math.max(1, Math.round(len / step)), cx = x0, cy = y0, curve = (r() - 0.5) * 0.06, nextB = 1.4 + r() * 2, side = r() < 0.5 ? -1 : 1, reg = inside(cx, cy);
      if (!reg) { return; }
      for (var k = 0; k < n; k++) {
        ang += curve + (r() - 0.5) * 0.14;
        var nx = cx + Math.cos(ang) * step, ny = cy + Math.sin(ang) * step;
        if (inside(nx, ny) !== reg) { break; }
        SEG.push([cx, cy, nx, ny, tAt(cx, cy), tAt(nx, ny), lvl ? 0.75 : 1, sea ? 1 : 0]); cx = nx; cy = ny;
        if (!lvl) { nextB -= step; if (nextB <= 0) { nextB = 2 + r() * 1.8; side = -side; var bl = Math.min(6, len * 0.24) * (0.35 + 0.65 * (1 - k / n)) * (0.6 + r() * 0.5); if (bl > 1.4) { frond(cx, cy, ang + side * (0.9 + r() * 0.2), bl, 1, sea); } } }
      }
    }
    var p;
    for (p = 4 + r() * 5; p < W - 4; p += 5 + r() * 6) { frond(p, 1.5, Math.PI / 2 + (r() - 0.5) * 1.1, 8 + r() * r() * 34, 0); }                 /* the header's top edge */
    for (p = 4 + r() * 6; p < Hh - 4; p += 6 + r() * 6) { frond(1.5, p, (r() - 0.5) * 1.1, 8 + r() * 22, 0); frond(W - 1.5, p + 2, Math.PI + (r() - 0.5) * 1.1, 8 + r() * 22, 0); }
    [[3, 3, Math.PI / 4], [W - 3, 3, 3 * Math.PI / 4]].forEach(function (c) { for (var e = 0; e < 5; e++) { frond(c[0], c[1], c[2] + (e - 2) * 0.32 + (r() - 0.5) * 0.2, 22 + r() * 30, 0); } });
    for (p = Hh + 2 + r() * 6; p < ySea - 8; p += 6 + r() * 7) { frond(1.2, p, (r() - 0.5) * 1.3, 4 + r() * 9, 0); frond(W - 1.2, p + 3, Math.PI + (r() - 0.5) * 1.3, 4 + r() * 9, 0); } /* the sides */
    var XAL = XA.grow;
    /* cracks: a white line flashes where the ice cracks (with each sound), then stays faintly */
    var CR = [];
    function addCrack(big) {
      var x0, y0, a, L;
      if (RW && big) { x0 = W * (0.15 + r() * 0.7); y0 = surf(x0) + 10 + r() * 30; a = (r() - 0.5) * 0.9; L = 50 + r() * 50; }
      else { x0 = W * (0.12 + r() * 0.76); y0 = 3 + r() * 10; a = Math.PI / 2 + (r() - 0.5) * 0.8; L = 10 + r() * 14; }
      var pts = [[x0, y0]];
      /* ice cracks run straight and turn sharply: long steps, small turns, now and then a kink */
      for (var d = 0; d < L; ) { var lp = pts[pts.length - 1], st = 7 + r() * 7; a += (r() - 0.5) * 0.35 + (r() < 0.2 ? (r() - 0.5) * 1.2 : 0); pts.push([lp[0] + Math.cos(a) * st, lp[1] + Math.sin(a) * st]); d += st; }
      if (!big) { pts = pts.filter(function (pt) { return inside(pt[0], pt[1]) === 1; }); if (pts.length < 2) { return; } }
      CR.push({ pts: pts, t: 0, sea: y0 > Hh, ta: tAt(pts[0][0], pts[0][1]) });
    }
    var DR = [];
    function draw(C, y0) {
      var x = C.x; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, C.c.width, C.c.height); x.imageSmoothingEnabled = true; x.drawImage(C.off, 0, 0, C.c.width, C.c.height);
      x.setTransform(dpr, 0, 0, dpr, 0, -y0 * dpr); x.lineCap = 'round';
      [1, 0.75].forEach(function (wd) {
        x.lineWidth = wd; x.beginPath(); x.strokeStyle = 'rgba(255,255,255,' + XAL.toFixed(3) + ')';
        SEG.forEach(function (sg) {
          if (sg[6] !== wd) { return; }
          var f = sg[7] ? fW : fA; if (sg[4] >= f || (sg[7] && seaA < 0.02)) { return; }
          if ((sg[1] < Hh) !== (y0 === 0)) { return; }
          var t2 = sg[5] > f ? (f - sg[4]) / Math.max(1e-3, sg[5] - sg[4]) : 1; x.moveTo(sg[0], sg[1]); x.lineTo(sg[0] + (sg[2] - sg[0]) * t2, sg[1] + (sg[3] - sg[1]) * t2);
        });
        x.stroke();
      });
      /* the water's ice skin: a 1px white rim along the frozen surface, where the ice has reached it */
      if (y0 > 0 && RIM.length && seaA > 0.01) {
        x.strokeStyle = 'rgba(255,255,255,' + (0.88 * seaA).toFixed(3) + ')'; x.lineWidth = 1; x.beginPath(); var pen = false;
        RIM.forEach(function (q0) { var on = fW > q0[2] + FE * 0.5; if (on) { if (pen) { x.lineTo(q0[0], q0[1] + 0.5); } else { x.moveTo(q0[0], q0[1] + 0.5); } } pen = on; });
        x.stroke();
      }
      CR.forEach(function (c) {
        if ((c.pts[0][1] < Hh) !== (y0 === 0)) { return; }
        if ((c.sea ? fW : fA) < c.ta + FE) { return; } /* a crack shows only in ice */
        var a = c.t < 0.4 ? 0.9 - 0.6 * (c.t / 0.4) : 0.3; if (c.sea) { a *= seaA; } if (a < 0.01) { return; }
        x.strokeStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(c.pts[0][0], c.pts[0][1]);
        for (var i = 1; i < c.pts.length; i++) { x.lineTo(c.pts[i][0], c.pts[i][1]); } x.stroke();
      });
      if (y0 > 0) {
        /* a drip: a clear bead of melt water (darker than the frost, as water on frost is), a bright highlight, a wet streak behind it */
        DR.forEach(function (d) {
          var len = d.y - d.y0;
          if (len > 1) {
            var tr = x.createLinearGradient(0, d.y0, 0, d.y); tr.addColorStop(0, 'rgba(134,203,235,0)'); tr.addColorStop(1, 'rgba(134,203,235,' + (0.55 * d.a).toFixed(3) + ')');
            x.strokeStyle = tr; x.lineWidth = Math.max(1, d.r * 0.7); x.beginPath(); x.moveTo(d.x, d.y0); x.lineTo(d.x, d.y - d.r * 0.6); x.stroke();
          }
          var st = Math.min(1, d.v / 90), R = d.r;
          x.beginPath(); x.moveTo(d.x, d.y - R * (1.25 + 0.7 * st));
          x.bezierCurveTo(d.x + R * 0.55, d.y - R * 0.6, d.x + R, d.y - R * 0.1, d.x + R, d.y + R * 0.2);
          x.arc(d.x, d.y + R * 0.2, R, 0, Math.PI, false);
          x.bezierCurveTo(d.x - R, d.y - R * 0.1, d.x - R * 0.55, d.y - R * 0.6, d.x, d.y - R * (1.25 + 0.7 * st));
          x.fillStyle = 'rgba(134,203,235,' + (0.85 * d.a).toFixed(3) + ')'; x.fill();
          x.lineWidth = 0.7; x.strokeStyle = 'rgba(31,107,148,' + (0.5 * d.a).toFixed(3) + ')'; x.stroke();
          x.beginPath(); x.arc(d.x - R * 0.35, d.y - R * 0.1, R * 0.32, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,255,' + (0.95 * d.a).toFixed(3) + ')'; x.fill();
        });
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
    }
    function render() {
      CH.im.data.fill(0); CB.im.data.fill(0);
      paint(RH, CH, fA, 0); paint(RS, CB, fA, 0); if (RW) { paint(RW, CB, fW, RW.y0 - Hh); }
      CH.ox.putImageData(CH.im, 0, 0); CB.ox.putImageData(CB.im, 0, 0);
      draw(CH, 0); draw(CB, Hh);
    }
    var I = { k: 0, frozen: false, busy: false, FA: FA, seg: function () { return SEG.length; }, region: { head: Hh, sides: ySea, W: W } };
    I.set = function (k) { I.k = cl(k, 0, 1); fA = I.k * FA; fW = I.k * FW; render(); };
    /* ---------- the glint: the ice catches the tilt (R12's T, the same DeviceOrientation the water uses); on a desk it rests ---------- */
    var gLast = null;
    function glintAt() { var T = KT.T || { on: false, g: 0, b: 0 }; return T.on ? 250 + T.g * 520 + T.b * 260 : 250; }
    function glintLoop() {
      KT.anim(function () {
        if (!I.frozen || !CB.c.isConnected) { return false; }
        var g = glintAt(); if (gLast === null || Math.abs(g - gLast) > 1.5) { gLast = g; GL.at = g; render(); }
        return true;
      });
    }
    function stopWater() { F.o.swell = 0; F.damp = W0.damp + 14; F._r16hold = true; buildSea(); }
    /* ---------- freeze: about 1.4s ---------- */
    I.freeze = function (done, now) {
      if (I.busy || I.frozen) { return; } I.busy = true; page.classList.add('r16-iced');
      var fin = function () { I.busy = false; I.frozen = true; GL.k = 0.16; GL.at = glintAt(); render(); glintLoop(); if (done) { done(); } };
      if (still || now) { stopWater(); XAL = XA.rest; I.set(1); fin(); return; } /* already frozen (a deep link, a Pool opened while frozen): settled, silent */
      if (calm) {
        /* reduced motion: the whole ice as a 200ms crossfade; one crack and a firm haptic */
        stopWater(); XAL = XA.rest; I.set(1); [CH.c, CB.c].forEach(function (c) { c.style.opacity = '0'; });
        Snd.crack(0.9); if (o.thump) { o.thump('frozen'); }
        var t0 = 0; KT.anim(function (dt) { t0 += dt; var a = cl(t0 / 0.2, 0, 1); [CH.c, CB.c].forEach(function (c) { c.style.opacity = a < 1 ? a.toFixed(3) : ''; }); if (a >= 1) { fin(); return false; } return true; });
        return;
      }
      Snd.crack(0.95); Snd.creak(0.6, 0.06); if (o.tick) { o.tick(true, 'crack'); } addCrack(false);
      var t = 0, D = 1.35, beats = [0.16, 0.33, 0.5, 0.67, 0.84], bi = 0, sw0 = F.o.swell, dm0 = F.damp, tw = null;
      KT.anim(function (dt) {
        if (!CB.c.isConnected) { return false; }
        t += dt;
        /* the water slows and stops (0.3s), then its ice grows from the surface and the walls (1.05s) */
        if (tw === null) { var w = cl(t / 0.3, 0, 1); F.o.swell = sw0 * (1 - w); F.damp = dm0 + 14 * w * w; if (w >= 1) { stopWater(); tw = 0; } }
        else { tw += dt; var v = cl(tw / 1.05, 0, 1); fW = FW * (1 - Math.pow(1 - v, 1.5)); }
        var u = cl(t / D, 0, 1);
        while (bi < beats.length && u >= beats[bi]) { Snd.crack(0.38 + r() * 0.3); if (bi === 1 || bi === 3) { Snd.creak(0.45, 0.04); } if (o.tick) { o.tick(false, 'crack'); } addCrack(bi >= 2); bi++; }
        CR.forEach(function (c) { c.t += dt; });
        fA = FA * (1 - Math.pow(1 - u, 1.6)); I.k = u; render();
        if (u >= 1 && tw !== null && tw >= 1.05) {
          Snd.crack(1); if (o.thump) { o.thump('frozen'); } fW = FW;
          var a0 = XAL, s2 = 0; KT.anim(function (d2) { s2 += d2; var k = cl(s2 / 0.3, 0, 1); XAL = a0 + (XA.rest - a0) * k; CR.forEach(function (c) { c.t += d2; }); if (CB.c.isConnected) { render(); } return k < 1; });
          fin(); return false;
        }
        return true;
      });
    };
    /* ---------- the thaw: slowly, from the middle out; drips run down the frost at the sides; the water breaks free; ticks as it goes ---------- */
    function addDrip(sideR) {
      /* in the lower part of the side frost, its outer half (which melts last), so they reach the water */
      var y = Math.max(Hh + 20, ySea - 70 - r() * 230), x = sideR ? W - band(y, 1) * (0.35 + r() * 0.2) : band(y, 0) * (0.35 + r() * 0.2);
      DR.push({ x: x, y: y, y0: y, v: 0, r: 2.5 + r() * 0.6, a: 1, hold: 0.12 + r() * 0.25, slip: 0 });
    }
    I.thaw = function (done) {
      if (I.busy || !I.frozen) { if (done) { done(); } return; }
      I.busy = true; I.frozen = false;
      var end = function () { I.destroy(); if (done) { done(); } };
      if (calm || still) {
        Snd.crack(0.3); if (o.tick) { o.tick(false, 'thawed'); }
        F._r16hold = false; F.damp = W0.damp; F.o.swell = W0.swell;
        if (still) { end(); return; }
        var t1 = 0; KT.anim(function (dt) { t1 += dt; var a = 1 - cl(t1 / 0.2, 0, 1); [CH.c, CB.c].forEach(function (c) { c.style.opacity = a.toFixed(3); }); if (a <= 0) { end(); return false; } return true; });
        return;
      }
      var t = 0, D = 2.6, nt = 0, broke = false, drips = [0.06, 0.14, 0.22, 0.3, 0.38, 0.47, 0.56, 0.64], di = 0, sb = null;
      Snd.crack(0.28); if (o.tick) { o.tick(false, 'thaw'); }
      KT.anim(function (dt) {
        if (!CB.c.isConnected) { return false; }
        t += dt; var u = cl(t / D, 0, 1), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        GL.k = 0.16 * (1 - u);
        /* the drips: they hang a moment, then run down the frost at the sides in little slips, and drop into the water */
        while (di < drips.length && u >= drips[di]) { addDrip(di % 2 === 1); di++; }
        DR = DR.filter(function (d) {
          if (d.hold > 0) { d.hold -= dt; return true; }
          d.slip -= dt; if (d.slip <= 0) { if (d.v > 30) { d.v *= 0.2; } d.slip = 0.16 + r() * 0.3; }
          d.v = Math.min(220, d.v + 380 * dt); d.y += d.v * dt;
          if (d.y >= surf(d.x) - d.r) { Snd.plink(); if (broke) { F.push(d.x, 240, 6); } return false; }
          if (fA < tAt(d.x, d.y) - FE * 0.5) { d.a -= dt * 3; if (d.a <= 0) { return false; } } /* where the frost has gone, the bead goes with it */
          return true;
        });
        /* ticks as it goes */
        var k8 = Math.floor(u * 8); if (k8 > nt) { nt = k8; if (nt < 8 && o.tick) { o.tick(false, 'thaw'); } }
        /* the water's surface breaks free: a soft crack, a rush, its ice cracks and fades, and the swell comes back with a little wave */
        if (!broke && u >= 0.45) {
          broke = true; sb = 0; Snd.crack(0.45); Snd.rush(0.03); if (o.tick) { o.tick(true, 'break'); }
          for (var c3 = 0; c3 < 3; c3++) { addCrack(true); }
          F._r16hold = false; F.damp = W0.damp; F.push(W * 0.5, 2200, 22); F.shove(-28);
        }
        if (sb !== null) { sb += dt; seaA = 1 - sm(sb / 0.55); F.o.swell = W0.swell * sm(sb / 1.1); }
        CR.forEach(function (c) { c.t += dt; });
        fA = FA * (1 - e); I.k = 1 - e; render();
        if (u >= 1 && (!DR.length || t > D + 1.2)) { F.o.swell = W0.swell; if (o.tick) { o.tick(false, 'thawed'); } end(); return false; }
        return true;
      });
    };
    I.destroy = function () {
      I.frozen = false; I.busy = false; F._r16hold = false; F.step = W0.step; F.damp = W0.damp; F.o.swell = W0.swell;
      CH.c.remove(); CB.c.remove(); page.classList.remove('r16-iced');
    };
    I.drips = function () { return DR.length; };
    I.alive = function () { return CB.c.isConnected && CH.c.isConnected; };
    I.canvases = function () { return [CH.c, CB.c]; };
    render();
    return I;
  }

  window.R16C = { Snd: Snd, PageIce: PageIce };
})();
