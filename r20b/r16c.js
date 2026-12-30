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
   Words stay ≥ 4.5:1 (the frost is a pale pane under the header's words; nothing is ever drawn over a bubble).
   Lock fixes (16d): see PageIce below; the first version's hand-drawn frost, the filled sky header and the frozen water are gone. */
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
  /* Lock fixes (16d, FIXES-LOCK.md): the ice is the R15b pane itself, nothing hand-drawn, and it never touches the money.
     - The frost is a band of the card's Freeze pane (white 22% over a 14% sky-3 wash, a 6px backdrop blur, its faint grain), feathered over
       its whole width from the page's edges (gone by 20pt, before the first bubble or face), the top corners reaching a little further. In
       the header it lies over the Pool's own tint (no flip to sky) and never behind the $240. It's CSS: masks on two panes, their sizes set
       per frame as it grows.
     - Fronds: 1pt branching stems (0.75pt branches) at white 45% settling to 25%, at most 10 per edge, mostly in the corners, never across a
       button, the title, the balance or a bubble (they stay inside 17pt).
     - The water stays the Pool's saturated colour and keeps its slow swell; only a thin translucent ice skin (7pt, the same pane, a 1px white
       top edge) forms on its moving surface, growing in from the walls. No fronds or cracks in the water.
     - A faint glint in the pane moves with the tilt (R12's T).
     - The thaw: one feathered radial clearing from the middle of the page outward (the header's tint returns evenly), four drips running
       down the frost at the sides into the water, the skin breaking with a soft crack and a small wave. */
  /* 16e (his note: "exaggerate it", read at arm's length in a second): a band 40pt deep, white 55% at the edge, fronds as visible as on the
     card's Freeze (white 70% settling to 45%), a clearly visible skin on the water */
  var XA = { grow: 0.7, rest: 0.45 }, BAND = 40, CORNER = 104;
  function PageIce(page, o) {
    var KT = o.KT, head = page.querySelector('#bhead'), seaH = page.querySelector('#bsea'), F = seaH && seaH._F;
    if (!head || !seaH || !F || !F.W) { return null; }
    var r = rng(o.seed || 20261212), P = page.getBoundingClientRect(), W = Math.round(page.clientWidth), H = Math.round(page.clientHeight);
    var Hh = Math.round(head.getBoundingClientRect().bottom - P.top), seaTop = seaH.getBoundingClientRect().top - P.top, dpr = Math.min(2, window.devicePixelRatio || 1);
    var calm = !!o.calm, still = !!o.still;
    function surf(x) { return seaTop + F.sy(cl(x, 0, F.W)); }
    /* the water's highest point at rest (its level less the swell): the frost ends above it, feathered */
    var wTop = Math.floor(seaTop + F.CH - Math.max(F.lv, F.tg) - (F.o.swell || 0) * 1.1 - 6); /* its target level: it may still be settling */
    /* ---------- the panes ---------- */
    function pane(cls, parent, top, h, first) {
      var e = document.createElement('div'); e.className = 'r16-fz ' + cls; e.setAttribute('aria-hidden', 'true');
      e.style.top = top + 'px'; e.style.height = h + 'px';
      parent.insertBefore(e, first ? parent.firstChild : null); return e;
    }
    var PH = pane('r16-fz--head', head, 0, Hh, true), PB = pane('r16-fz--body', page, Hh, Math.max(0, wTop - Hh), false);
    /* the top band stops short of the title (on a phone it lies in the status bar) */
    var nm = head.querySelector('.b-name'), TT = nm ? Math.max(8, nm.getBoundingClientRect().top - P.top - 1) : BAND;
    var st = { fw: 0, fc: 0, R: null, gx: null, a: 1 };
    /* the masks: each edge a gradient that is full at the edge and gone at the band's width (feathered over all of it), the corners round;
       the thaw's clearing intersects them (CSS mask-composite) */
    /* full pane at the edge, eased out to nothing over the band's width (a smoothstep in five stops: no edge anywhere) */
    /* full at the edge, eased to nothing over the band's 40pt (most of it in the outer half: light by the first bubble at 20pt) */
    function band(dir, w) { return 'linear-gradient(' + dir + ',#000 0,rgba(0,0,0,.8) ' + (w * 0.12).toFixed(1) + 'px,rgba(0,0,0,.5) ' + (w * 0.28).toFixed(1) + 'px,rgba(0,0,0,.24) ' + (w * 0.46).toFixed(1) + 'px,rgba(0,0,0,.08) ' + (w * 0.66).toFixed(1) + 'px,transparent ' + w.toFixed(1) + 'px)'; }
    function corner(at, c) { return 'radial-gradient(circle at ' + at + ',#000 0,#000 ' + (c * 0.2).toFixed(1) + 'px,rgba(0,0,0,.55) ' + (c * 0.5).toFixed(1) + 'px,rgba(0,0,0,.16) ' + (c * 0.78).toFixed(1) + 'px,transparent ' + c.toFixed(1) + 'px)'; }
    function clearing(cy) { return st.R === null ? 'linear-gradient(#000,#000)' : 'radial-gradient(circle at ' + (W / 2) + 'px ' + cy.toFixed(1) + 'px,transparent ' + Math.max(0, st.R).toFixed(1) + 'px,#000 ' + (Math.max(0, st.R) + 120).toFixed(1) + 'px)'; }
    function setMask(e, layers, n) {
      var v = layers.join(','), wk = [], std = [];
      for (var i = 0; i < n; i++) { std.push(i < 2 ? 'intersect' : 'add'); wk.push(i < 2 ? 'source-in' : 'source-over'); }
      e.style.webkitMaskImage = v; e.style.maskImage = v; e.style.webkitMaskComposite = wk.join(','); e.style.maskComposite = std.join(',');
    }
    function paintPanes() {
      var fw = st.fw, fc = st.fc;
      /* the header: the top band and both sides, the top corners; nothing reaches the $240 */
      /* the header: its sides (the page's edges) and a soft wash in its top corners only; nothing reaches the title or the $240 */
      setMask(PH, [clearing(H / 2), 'linear-gradient(#000,#000)', band('to right', fw), band('to left', fw), corner('0 0', fc), corner('100% 0', fc)], 6);
      /* the sides down to the water, fading out just above it */
      /* (no corners down here: the chat's last rows come close to the water) */
      setMask(PB, [clearing(H / 2 - Hh), 'linear-gradient(to top,transparent 0,#000 18px)', band('to right', fw), band('to left', fw)], 4);
      [PH, PB].forEach(function (e) { e.style.opacity = st.a < 1 ? st.a.toFixed(3) : ''; });
      if (st.gx !== null) { PH.style.setProperty('--gx', st.gx.toFixed(1) + 'px'); PB.style.setProperty('--gx', (st.gx - Hh * 0.47).toFixed(1) + 'px'); }
    }
    /* ---------- fronds: a canvas over the page down to the water, at most 10 per edge, mostly in the corners ---------- */
    var cv = document.createElement('canvas'); cv.className = 'r16-pice'; cv.setAttribute('aria-hidden', 'true');
    cv.width = Math.round(W * dpr); cv.height = Math.round(wTop * dpr); cv.style.width = W + 'px'; cv.style.height = wTop + 'px';
    page.appendChild(cv); var x = cv.getContext('2d');
    var keepR = [], keepC = [];
    [].forEach.call(head.querySelectorAll('.b-name, .b-bal, .b-cline'), function (e) { var b = e.getBoundingClientRect(); keepR.push([b.left - P.left - 4, b.top - P.top - 4, b.right - P.left + 4, b.bottom - P.top + 4]); });
    [].forEach.call(head.querySelectorAll('.b-circ'), function (e) { var b = e.getBoundingClientRect(); keepC.push([(b.left + b.right) / 2 - P.left, (b.top + b.bottom) / 2 - P.top, b.width / 2 + 4]); });
    function okAt(px, py) {
      if (px < 0.5 || px > W - 0.5 || py < 0.5 || py > wTop - 4) { return false; }
      if (Math.min(px, W - px) > 17 && py > 13) { return false; } /* inside the band (bubbles start at 20pt) */
      for (var k = 0; k < keepR.length; k++) { var q = keepR[k]; if (px > q[0] && px < q[2] && py > q[1] && py < q[3]) { return false; } }
      for (k = 0; k < keepC.length; k++) { var c = keepC[k]; if (Math.hypot(px - c[0], py - c[1]) < c[2]) { return false; } }
      return true;
    }
    var SEG = [];
    function frond(x0, y0, ang, len, d0, lvl) {
      var step = lvl ? 1.4 : 1.9, n = Math.max(1, Math.round(len / step)), cx = x0, cy = y0, nextB = 1.6 + r() * 1.6, side = r() < 0.5 ? -1 : 1, d = d0;
      if (!okAt(cx, cy)) { return; }
      for (var k = 0; k < n; k++) {
        ang += (r() - 0.5) * 0.12;
        var nx = cx + Math.cos(ang) * step, ny = cy + Math.sin(ang) * step; if (!okAt(nx, ny)) { break; }
        SEG.push([cx, cy, nx, ny, d, d + step, lvl ? 0.75 : 1]); d += step; cx = nx; cy = ny;
        if (!lvl) { nextB -= step; if (nextB <= 0) { nextB = 2 + r() * 1.6; side = -side; var bl = Math.min(5, len * 0.3) * (0.4 + 0.6 * (1 - k / n)); if (bl > 1.3) { frond(cx, cy, ang + side * (0.95 + r() * 0.15), bl, d, 1); } } }
      }
    }
    /* d (distance grown) maps to the front: corners first */
    var T = Math.PI;
    [[3, 3, T / 4], [W - 3, 3, 3 * T / 4]].forEach(function (c) { [-0.42, 0, 0.42].forEach(function (da) { frond(c[0], c[1], c[2] + da + (r() - 0.5) * 0.1, 12 + r() * 6, 0, 0); }); }); /* top corners: 3 each */
    [70, 98, W - 98, W - 70].forEach(function (px) { frond(px + (r() - 0.5) * 8, 1, T / 2 + (r() - 0.5) * 0.7, 7 + r() * 4, 6, 0); }); /* the top edge, between the buttons and the title: 4 */
    [[1, 0], [W - 1, T]].forEach(function (s0) {
      [Hh + 18, Hh + 70, wTop - 150, wTop - 90, wTop - 40, wTop - 16].forEach(function (py, i) { frond(s0[0], py + (r() - 0.5) * 10, s0[1] + (s0[1] ? -1 : 1) * (0.25 + r() * 0.35) * (i < 2 ? -1 : 1), 8 + r() * 6, 8 + i * 2, 0); });
    }); /* down each side: 6, the most near the water's corners */
    var XAL = XA.grow, DR = [];
    function drawX(gk) {
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.lineCap = 'round';
      var grown = st.fw / BAND * 26, cyc = H / 2;
      [1, 0.75].forEach(function (wd) {
        SEG.forEach(function (sg) {
          if (sg[6] !== wd || sg[4] >= grown) { return; }
          var a = XAL; if (st.R !== null) { a *= sm((Math.hypot(sg[0] - W / 2, sg[1] - cyc) - st.R) / 120); } if (a < 0.01) { return; }
          var t2 = sg[5] > grown ? (grown - sg[4]) / Math.max(1e-3, sg[5] - sg[4]) : 1;
          x.strokeStyle = 'rgba(255,255,255,' + (a * st.a).toFixed(3) + ')'; x.lineWidth = wd; x.beginPath(); x.moveTo(sg[0], sg[1]); x.lineTo(sg[0] + (sg[2] - sg[0]) * t2, sg[1] + (sg[3] - sg[1]) * t2); x.stroke();
        });
      });
      /* drips: clear beads of melt water (darker than the frost, as water on frost is), a highlight, a wet streak behind */
      DR.forEach(function (d) {
        if (d.y - d.y0 > 1) {
          var tr = x.createLinearGradient(0, d.y0, 0, d.y); tr.addColorStop(0, 'rgba(134,203,235,0)'); tr.addColorStop(1, 'rgba(134,203,235,.5)');
          x.strokeStyle = tr; x.lineWidth = Math.max(1, d.r * 0.7); x.beginPath(); x.moveTo(d.x, d.y0); x.lineTo(d.x, d.y - d.r * 0.6); x.stroke();
        }
        var sv = Math.min(1, d.v / 90), R0 = d.r;
        x.beginPath(); x.moveTo(d.x, d.y - R0 * (1.25 + 0.7 * sv));
        x.bezierCurveTo(d.x + R0 * 0.55, d.y - R0 * 0.6, d.x + R0, d.y - R0 * 0.1, d.x + R0, d.y + R0 * 0.2); x.arc(d.x, d.y + R0 * 0.2, R0, 0, Math.PI, false);
        x.bezierCurveTo(d.x - R0, d.y - R0 * 0.1, d.x - R0 * 0.55, d.y - R0 * 0.6, d.x, d.y - R0 * (1.25 + 0.7 * sv));
        x.fillStyle = 'rgba(134,203,235,.88)'; x.fill(); x.lineWidth = 0.7; x.strokeStyle = 'rgba(31,107,148,.5)'; x.stroke();
        x.beginPath(); x.arc(d.x - R0 * 0.35, d.y - R0 * 0.1, R0 * 0.32, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,255,.95)'; x.fill();
      });
      void gk;
    }
    /* ---------- the water's skin: a canvas in the water, redrawn on the moving surface every frame ---------- */
    var sk = document.createElement('canvas'); sk.className = 'r16-skin'; sk.setAttribute('aria-hidden', 'true');
    seaH.appendChild(sk); var sx = sk.getContext('2d'), SW = 0, SH = 0;
    var sky3 = o.sky3 || [221, 244, 255], SA = 0.3292, SC = [0, 1, 2].map(function (i) { return Math.round((255 * 0.1892 + sky3[i] * 0.14) / SA); });
    var skin = { g: 0, a: 1, gaps: null }, SKIN = 10;
    /* two or three fronds in the skin, riding the surface: segments as [x, depth under the surface] */
    var SF = [];
    /* each: a stem from the surface running down across the skin at 25–35°, branches at ±60° every 3.5pt (an ice crystal, not a comb) */
    [0.27, 0.58, 0.83].forEach(function (fx, n) {
      var x0 = W * fx + (r() - 0.5) * 24, dir = n % 2 ? 1 : -1, ang = 0.3 + r() * 0.12, px0 = x0, pd = 1.2, run = 0, side = 1;
      while (pd < SKIN - 2.4 && run < 20) {
        var nx = px0 + Math.cos(ang) * 1.6 * dir, nd = pd + Math.sin(ang) * 1.6;
        SF.push([px0, pd, nx, nd, 1]); run += 1.6;
        if (run > 3 && run % 4.8 < 1.6) { var ba = ang + side * 0.95, bl = 2.4 + r() * 1.4; SF.push([nx, nd, nx + Math.cos(ba) * bl * dir, Math.max(0.8, Math.min(SKIN - 1.5, nd + Math.sin(ba) * bl)), 0.75]); side = -side; } /* sparse, alternating */
        px0 = nx; pd = nd; ang += (r() - 0.5) * 0.12;
      }
    });
    function drawSkin() {
      var w = F.W, h = F.CH; if (!w || !h) { return; }
      if (Math.abs(w - SW) > 0.5 || Math.abs(h - SH) > 0.5) { SW = w; SH = h; sk.width = Math.round(w * dpr); sk.height = Math.round(h * dpr); sk.style.width = w + 'px'; sk.style.height = h + 'px'; }
      sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, sk.width, sk.height); if (skin.g <= 0 || skin.a <= 0) { return; }
      sx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var cov = function (px) { var c = sm((skin.g - Math.min(px, w - px)) / 26); if (skin.gaps) { skin.gaps.forEach(function (gp) { c *= sm((Math.abs(px - gp[0]) - gp[1]) / 3); }); } return c * skin.a; };
      /* coverage across x as one horizontal gradient (it grows in from the walls, and splits where it breaks) */
      var hz = function (a0, rgb) { var g = sx.createLinearGradient(0, 0, w, 0); for (var gx = 0; gx <= w; gx += 6) { g.addColorStop(gx / w, 'rgba(' + rgb + ',' + (a0 * cov(gx)).toFixed(3) + ')'); } return g; };
      var band2 = function (d0) { sx.beginPath(); sx.moveTo(0, F.sy(0)); for (var q = 0; q <= w; q += 3) { sx.lineTo(q, F.sy(q)); } sx.lineTo(w, F.sy(w)); for (q = w; q >= 0; q -= 3) { sx.lineTo(q, F.sy(q) + d0); } sx.lineTo(0, F.sy(0) + d0); sx.closePath(); };
      /* a 10pt skin of white 30% (a breath of sky in it), softening in its lowest 3pt, a 1px white top edge, and its fronds */
      band2(SKIN * 0.7); sx.fillStyle = hz(0.3, '250,253,255'); sx.fill();
      band2(SKIN); sx.fillStyle = hz(0.12, '250,253,255'); sx.fill();
      sx.beginPath(); for (var q2 = 0; q2 <= w; q2 += 2) { sx[q2 ? 'lineTo' : 'moveTo'](q2, F.sy(q2) + 0.5); } sx.lineWidth = 1; sx.strokeStyle = hz(0.95, '255,255,255'); sx.stroke();
      sx.lineCap = 'round';
      SF.forEach(function (f) { var c2 = cov(f[0]); if (c2 < 0.02) { return; } sx.lineWidth = f[4]; sx.strokeStyle = 'rgba(255,255,255,' + (0.75 * c2).toFixed(3) + ')'; sx.beginPath(); sx.moveTo(f[0], F.sy(f[0]) + f[1]); sx.lineTo(f[2], F.sy(f[2]) + f[3]); sx.stroke(); });
    }
    /* ---------- the glint: the pane catches the tilt (R12's T); on a desk it rests ---------- */
    function glintAt() { var Tt = KT.T || { on: false, g: 0, b: 0 }; return Tt.on ? 210 + Tt.g * 560 + Tt.b * 220 : 210; }
    var I = { k: 0, frozen: false, busy: false, region: { head: Hh, water: wTop, W: W, band: BAND }, live: true };
    /* the water's highest point now (the skin rides on it) */
    I.surfaceTop = function () { var m = 1e9; for (var q = 0; q <= W; q += 4) { m = Math.min(m, surf(q)); } return m; };
    function render() { paintPanes(); drawX(); drawSkin(); }
    /* every frame while it lives: the skin follows the swell, the glint follows the tilt */
    KT.anim(function () { if (!I.live || !PB.isConnected) { return false; } if (I.frozen) { var g = glintAt(); if (st.gx === null || Math.abs(g - st.gx) > 0.5) { st.gx = g; paintPanes(); } } drawSkin(); return true; });
    I.set = function (k) { I.k = cl(k, 0, 1); st.fw = BAND * I.k; st.fc = CORNER * I.k; skin.g = (W / 2 + 30) * I.k; render(); };
    /* ---------- freeze: about 1.4s ---------- */
    I.freeze = function (done, now) {
      if (I.busy || I.frozen) { return; } I.busy = true; page.classList.add('r16-iced');
      var fin = function () { I.busy = false; I.frozen = true; st.gx = glintAt(); page.classList.add('r16-iced--on'); render(); if (done) { done(); } };
      if (still || now) { XAL = XA.rest; I.set(1); fin(); return; } /* already frozen (a deep link, a Pool opened while frozen): settled, silent */
      if (calm) {
        /* reduced motion: the whole ice as a 200ms crossfade; one crack and a firm haptic */
        XAL = XA.rest; I.set(1); st.a = 0; render(); Snd.crack(0.9); if (o.thump) { o.thump('frozen'); }
        var t0 = 0; KT.anim(function (dt) { t0 += dt; st.a = cl(t0 / 0.2, 0, 1); render(); if (st.a >= 1) { fin(); return false; } return true; });
        return;
      }
      Snd.crack(0.95); Snd.creak(0.6, 0.06); if (o.tick) { o.tick(true, 'crack'); }
      var t = 0, D = 1.35, beats = [0.16, 0.33, 0.5, 0.67, 0.84], bi = 0;
      KT.anim(function (dt) {
        if (!PB.isConnected) { return false; }
        t += dt; var u = cl(t / D, 0, 1);
        /* the corners first (by 0.8s), the band along the edges with them (by 1.35s), the water's skin in from its walls (0.2s → 1.2s) */
        st.fc = CORNER * (1 - Math.pow(1 - cl(t / 0.8, 0, 1), 2)); st.fw = BAND * (1 - Math.pow(1 - u, 1.6));
        skin.g = (W / 2 + 30) * sm((t - 0.2) / 1.0);
        while (bi < beats.length && u >= beats[bi]) { Snd.crack(0.38 + r() * 0.3); if (bi === 1 || bi === 3) { Snd.creak(0.45, 0.04); } if (o.tick) { o.tick(false, 'crack'); } bi++; }
        I.k = u; render();
        if (u >= 1) {
          Snd.crack(1); if (o.thump) { o.thump('frozen'); }
          var a0 = XAL, s2 = 0; KT.anim(function (d2) { s2 += d2; var k = cl(s2 / 0.3, 0, 1); XAL = a0 + (XA.rest - a0) * k; if (PB.isConnected) { drawX(); } return k < 1; });
          fin(); return false;
        }
        return true;
      });
    };
    /* ---------- the thaw: one feathered radial clearing from the middle out, four drips, the skin breaks; ticks as it goes ---------- */
    function addDrip(sideR) {
      var py = Math.max(Hh + 30, wTop - 90 - r() * 220), px = sideR ? W - 6 - r() * 4 : 6 + r() * 4; /* low in the band, so they reach the water */
      DR.push({ x: px, y: py, y0: py, v: 0, r: 2.6 + r() * 0.5, hold: 0.1 + r() * 0.2, slip: 0 });
    }
    I.thaw = function (done) {
      if (I.busy || !I.frozen) { if (done) { done(); } return; }
      I.busy = true; I.frozen = false; page.classList.remove('r16-iced--on');
      var end = function () { I.destroy(); if (done) { done(); } };
      if (calm || still) {
        Snd.crack(0.3); if (o.tick) { o.tick(false, 'thawed'); }
        if (still) { end(); return; }
        var t1 = 0; KT.anim(function (dt) { t1 += dt; st.a = 1 - cl(t1 / 0.2, 0, 1); render(); if (st.a <= 0) { end(); return false; } return true; });
        return;
      }
      var t = 0, D = 2.6, nt = 0, broke = false, drips = [0.05, 0.14, 0.24, 0.34], di = 0, sb = null, RMAX = Math.hypot(W / 2, H / 2) + 10;
      Snd.crack(0.28); if (o.tick) { o.tick(false, 'thaw'); }
      KT.anim(function (dt) {
        if (!PB.isConnected) { return false; }
        t += dt; var u = cl(t / D, 0, 1), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        st.R = -120 + (RMAX + 120) * e;
        while (di < drips.length && u >= drips[di]) { addDrip(di % 2 === 1); di++; }
        DR = DR.filter(function (d) {
          if (d.hold > 0) { d.hold -= dt; return true; }
          d.slip -= dt; if (d.slip <= 0) { if (d.v > 30) { d.v *= 0.25; } d.slip = 0.16 + r() * 0.26; }
          d.v = Math.min(240, d.v + 400 * dt); d.y += d.v * dt;
          if (d.y >= Math.min(wTop + 2, surf(d.x)) - d.r) { Snd.plink(); F.push(d.x, 240, 6); return false; }
          return true;
        });
        var k8 = Math.floor(u * 8); if (k8 > nt) { nt = k8; if (nt < 8 && o.tick) { o.tick(false, 'thaw'); } }
        /* the water's skin breaks: a soft crack, a rush, it splits in three places and fades, and a small wave */
        if (!broke && u >= 0.45) {
          broke = true; sb = 0; Snd.crack(0.45); Snd.rush(0.03); if (o.tick) { o.tick(true, 'break'); }
          skin.gaps = [[W * (0.22 + r() * 0.1), 0], [W * (0.48 + r() * 0.06), 0], [W * (0.7 + r() * 0.1), 0]];
          F.push(W * 0.5, 1600, 22);
        }
        if (sb !== null) { sb += dt; skin.gaps.forEach(function (gp) { gp[1] = 30 * sm(sb / 0.5); }); skin.a = 1 - sm(sb / 0.55); }
        I.k = 1 - e; render();
        if (u >= 1 && (!DR.length || t > D + 0.8)) { if (o.tick) { o.tick(false, 'thawed'); } end(); return false; }
        return true;
      });
    };
    I.destroy = function () { I.live = false; I.frozen = false; I.busy = false; [PH, PB, cv, sk].forEach(function (e) { e.remove(); }); page.classList.remove('r16-iced', 'r16-iced--on'); };
    I.drips = function () { return DR.length; };
    I.alive = function () { return I.live && PB.isConnected && PH.isConnected; };
    I.parts = function () { return [PH, PB, cv, sk]; };
    I.fronds = function () { return SEG.filter(function (q) { return q[6] === 1; }).length; };
    I.state = function () { return { fw: st.fw, fc: st.fc, R: st.R, gx: st.gx, skin: skin.g, a: skin.a }; };
    render();
    return I;
  }

  window.R16C = { Snd: Snd, PageIce: PageIce };
})();
