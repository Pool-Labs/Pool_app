/* Round 16 · rewards and unlocks. Loaded after r15.js (it reuses R15's covered card, sheet and Card present as they are, R12's water and
   haptics, R14's water engine and Fill the card, and the R13c Pool page).
   Rewards have no cash value: no coins, points, credits or balances. Progress counts real things you're part of (an add, a spend, a photo, a
   plan done) and weeks together, never dollars. Unlocks are reached, never spent. Surprises are fair and visible.
     ?opt=1 In the Pool: earned together (the streak in the Pool header; a sealed look arrives as a moment in the chat; anyone opens it)
     ?opt=2 In your Wallet: yours to wear (a sealed card at the back of your Wallet stack, like a new pass in Apple Wallet)
     ?opt=3 On You: a path you climb (a sun dot on the You tab; sealed looks wait on the path)
     ?opt=4 The lock (16c, his ratings in RATINGS.md, LOCK.md): options 1 and 3 together. The group's rewards in the Pool (the streak in the
       meta line, the sealed look as a chat moment anyone opens), yours on You (the path, the tab dot), group moments count on everyone's path.
       Named Droplets. Streaks are about doing things together, never money: no copy asks anyone to add or spend to keep, save or thaw one.
       A frozen streak ices the whole Pool page over (r16c.js, with sounds) and thaws slowly when anyone shares a moment; it is never lost.
       The path is plain circles on a thin line. After the peel: Wear it or Keep it for later. Your looks on You, with Your photo.
       Options 1–3 stay as they were rated, for the record. The default is 4.
   Shared: the name (&name=drip|drops|floaties|waves), the Summer set of six looks (the Pool's own water, each a different behaviour), putting
   one on (the sheet, Card present, the peel with a haptic build-up, Put it on), weekly streaks per Pool (&streak=thaw|melt), the path on You.
   Borrowed patterns (structure only, never the look): Apple Fitness awards, unearned as quiet outlines [eb8d00f1], close to earning [385c1711];
   Duolingo's path [a13f2a69] and streak with its freeze [801382ea] [1755644a] [3b18d128]; Snapchat's streak count beside the name; Apple
   Wallet's new pass at the back of the stack; Burger King's next unlock first (R7-rewards-03).
   Deep links: ?opt=N&s=you|home|pool&p=fd · &name= · &streak= · &r16=unlock|peel|freeze|thaw|melt|rise|sealed · &look=<look> · &still=1.
   Names, photos and amounts are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var OPT = '4'; /* Round 17: pinned to the R16 lock (options 1 and 3 together); R17 has no ?opt= */
  /* the lock is options 1 and 3 together: what lives in the Pool (option 1's) and what lives on You (option 3's) */
  var L4 = OPT === '4', IN_POOL = OPT === '1' || L4, ON_YOU = OPT === '3' || L4;
  var X, S, D, K, KT, R15K, fmt, calm = false, still = false, reduced = false, ready = false;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function cssv(n) { return getComputedStyle(html).getPropertyValue(n).trim(); }
  function hx(h) { var n = parseInt(String(h).replace('#', ''), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(a, b, w) { var x = hx(a), y = hx(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * w).toString(16)).slice(-2); }).join(''); }
  function sec(n) { return document.getElementById('s-' + n); }
  function rng(seed) { var s = seed % 2147483647 || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  /* ---------- 1 · The name, in context: one table, so nothing is hard-coded ---------- */
  var NAMES = {
    drip: { place: 'Your Drip', unlock: 'New Drip', next: function (n) { return n + (n === 1 ? ' moment' : ' moments') + ' to your next Drip'; }, cap: 'Drip has no cash value.', one: 'Drip' },
    drops: { place: 'Your Drops', unlock: 'New drop', next: function (n) { return n + (n === 1 ? ' moment' : ' moments') + ' to your next drop'; }, cap: 'Drops have no cash value.', one: 'drop' },
    floaties: { place: 'Your Floaties', unlock: 'New floatie', next: function (n) { return n + (n === 1 ? ' moment' : ' moments') + ' to your next floatie'; }, cap: 'Floaties have no cash value.', one: 'floatie' },
    waves: { place: 'Your Waves', unlock: 'New wave', next: function (n) { return n + (n === 1 ? ' moment' : ' moments') + ' to your next wave'; }, cap: 'Waves have no cash value.', one: 'wave' },
    /* the lock: his pick ("let's do droplets for now") */
    droplets: { place: 'Your Droplets', unlock: 'New droplet', next: function (n) { return n + (n === 1 ? ' moment' : ' moments') + ' to your next droplet'; }, cap: 'Droplets have no cash value.', one: 'droplet' }
  };
  var NK = NAMES[qs.get('name')] ? qs.get('name') : L4 ? 'droplets' : 'drip', NM = NAMES[NK];
  /* the lock: thaw is the rule; there is no melt (a streak is never lost) */
  var MODE = !L4 && (qs.get('streak') === 'melt' || qs.get('r16') === 'melt') ? 'melt' : 'thaw';

  /* ---------- 2 · The looks: the Summer set (example), six behaviours of the Pool's own water in its own colour ---------- */
  var LOOKS = [
    { id: 'caustics', name: 'Caustics', what: 'The light net of a pool floor' },
    { id: 'fizz', name: 'Fizz', what: 'Fine bubbles rising' },
    { id: 'clear', name: 'Clear', what: 'Clear enough to see the photo' },
    { id: 'ripple', name: 'Ripple', what: 'A ring every few seconds' },
    { id: 'tide', name: 'Tide', what: 'The level breathes' },
    { id: 'deep', name: 'Deep', what: 'Deeper, down to the darkest red' }
  ];
  function lk(id) { for (var i = 0; i < LOOKS.length; i++) { if (LOOKS[i].id === id) { return LOOKS[i]; } } return null; }

  /* ---------- Example state (one per option; see STRUCTURE.md) ----------
     You: 46 moments you're part of. Looks come every 10 moments: Fizz (10), Tide (20) and Deep (30) are yours.
     Option 3: the look at 40 waits sealed on the path. Options 1 and 2: the look at 40 is Clear (opened), so the next one comes at 50. */
  var ST = {
    moments: 46,
    own: ON_YOU ? ['fizz', 'tide', 'deep'] : ['fizz', 'tide', 'deep', 'clear'],
    sealed40: ON_YOU,                  /* options 3 and 4: the 40 look waits on the path */
    photo: null,                       /* the lock: Your photo (a picked image's URL) */
    poolNext: 1,                       /* option 1: moments to Friday dinners' next look (your add opens it) */
    wallet: { toGo: 4, ready: false }, /* option 2: the sealed card at the back of the Wallet */
    on: {},                            /* the look on each Pool's card */
    chatSealed: null                   /* option 1: the sealed moment in the chat */
  };
  var ql = qs.get('look'); if (lk(ql)) { ST.on.fd = ql; if (ST.own.indexOf(ql) < 0) { ST.own.push(ql); } }
  /* streaks: weeks in a row that anyone in the Pool added money or posted a moment */
  var STK = { fd: { n: 7, state: 'ok' }, st: { n: 3, state: 'risk' }, ap: { n: 12, state: 'ok' }, bd: { n: 2, state: 'ok' } };

  /* ---------- Haptics: R12's tick (the iOS 18 Safari switch trick; navigator.vibrate on Android) and thump. The trick clicks a hidden switch,
     which can take focus: focus goes back where it was. A log of every tick for the checks. ---------- */
  var LOG = [];
  function keepFocus(fn) { var a = document.activeElement; fn(); var n = document.activeElement; if (a && a !== n && n && n.closest && n.closest('.r12-hz') && a.isConnected) { a.focus({ preventScroll: true }); } }
  function tick(strong, kind) { LOG.push({ t: performance.now(), k: kind || (strong ? 'strong' : 'tick') }); keepFocus(function () { KT.tick(!!strong); }); }
  function dbl(kind) { tick(true, kind || 'dbl'); setTimeout(function () { tick(true, (kind || 'dbl') + '2'); }, 40); }
  function thump(kind) { LOG.push({ t: performance.now(), k: kind || 'thump' }); keepFocus(function () { KT.tick(true); }); setTimeout(function () { keepFocus(function () { KT.tick(true); }); }, 90); }
  /* the build-up near a line: a tick every 10% of the way, closing in to every 3% from 75%, doubles (two ticks 40ms apart) in the last 8% */
  var TH = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.78, 0.81, 0.84, 0.87, 0.9, 0.93, 0.96, 0.99];
  function Build(kind) {
    var i = 0;
    return {
      feed: function (u) {
        while (i < TH.length && u >= TH[i]) { if (TH[i] >= 0.92) { dbl(kind); } else { tick(TH[i] >= 0.75, kind); } i++; }
        while (i > 0 && u < TH[i - 1] - 0.04) { i--; } /* backed off: the same ticks come again on the way back up */
      },
      reset: function () { i = 0; }
    };
  }

  /* a frame-loop tween and pause (the judge's paused clock steps them) */
  function tween(dur, set, done, ease) {
    if (calm || dur <= 0) { set(1); if (done) { done(); } return; }
    var t = 0; ease = ease || R15K.bez;
    KT.anim(function (dt) { t += dt; var u = cl(t / dur, 0, 1); set(ease(u)); if (u >= 1) { if (done) { done(); } return false; } return true; });
  }
  function wait(ms, fn) { if (still) { fn(); return; } var t = 0; KT.anim(function (dt) { t += dt * 1000; if (t >= ms) { fn(); return false; } return true; }); }
  var easeIO = function (u) { return u * u * (3 - 2 * u); };

  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12 || !window.R14 || !window.R15 || !window.R15.kit) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; fmt = X.fmt; calm = X.calm; KT = window.R12.kit; R15K = window.R15.kit;
    still = !!K.still; reduced = calm && !still; ready = true;
    html.classList.add('r16'); html.setAttribute('data-r16', OPT);
    return true;
  }

  /* =====================================================================================================================================
     The looks engine. Each look is a behaviour of the Pool's own water, built on the covered card's fluid, in the Pool's own colour (never a
     new colour, never a texture image). On the real card the moving layers are masked away from the card's words (8pt clear, a soft edge),
     so every word keeps its 4.5:1 and nothing crosses a word. Reduced motion: each look as a still.
     ===================================================================================================================================== */
  var CAU = null;
  /* the light net of a pool floor: a seamless 160pt tile of a softly warped cell net (thin 1pt lines), drawn once */
  function causticTile() {
    if (CAU) { return CAU; }
    var T0 = 160, d = 2, N = T0 * d, c = document.createElement('canvas'); c.width = c.height = N;
    var x = c.getContext('2d'), im = x.createImageData(N, N), px = im.data, r = rng(1612), G = 3, cell = T0 / G, P = [];
    for (var j = 0; j < G; j++) { for (var i = 0; i < G; i++) { P.push([(i + 0.15 + r() * 0.7) * cell, (j + 0.15 + r() * 0.7) * cell]); } }
    var TAU = Math.PI * 2;
    for (var py = 0; py < N; py++) {
      for (var pxx = 0; pxx < N; pxx++) {
        var X0 = pxx / d, Y0 = py / d;
        /* a soft warp, periodic on the tile, so the cells' edges curve like light on a pool floor */
        var wx = X0 + 5.5 * Math.sin(TAU * Y0 / T0 * 2 + 1.3) + 2.2 * Math.sin(TAU * (X0 + Y0) / T0 * 3 + 0.4);
        var wy = Y0 + 5.5 * Math.sin(TAU * X0 / T0 * 2 + 0.7) + 2.2 * Math.sin(TAU * (X0 - Y0) / T0 * 3 + 2.1);
        var d1 = 1e9, d2 = 1e9;
        for (var k = 0; k < P.length; k++) {
          var dx = Math.abs(wx - P[k][0]), dy = Math.abs(wy - P[k][1]); dx = Math.min(dx, T0 - dx); dy = Math.min(dy, T0 - dy);
          var dd = Math.sqrt(dx * dx + dy * dy); if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) { d2 = dd; }
        }
        /* a fine bright core with a soft halo, brighter in some stretches than others, as light focused by a moving surface is */
        var e = (d2 - d1) / 2, core = cl(1 - (e - 0.15) / 0.45, 0, 1), halo = 0.22 * cl(1 - e / 2.4, 0, 1);
        var mod = 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(TAU * X0 / T0 * 3 + 2 * Math.sin(TAU * Y0 / T0 * 2)));
        var a = Math.max(core, halo) * mod;
        var q = (py * N + pxx) * 4; px[q] = px[q + 1] = px[q + 2] = 255; px[q + 3] = Math.round(a * 255);
      }
    }
    x.putImageData(im, 0, 0);
    CAU = c.toDataURL('image/png');
    return CAU;
  }
  /* the mask for the moving layers on the real card: white everywhere, clear around each word (8pt, then a 6pt soft edge) */
  function wordMask(W, H, boxes) {
    var c = document.createElement('canvas'), d = 2; c.width = W * d; c.height = H * d;
    var x = c.getContext('2d'); x.scale(d, d); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'destination-out'; x.filter = 'blur(3px)'; x.fillStyle = '#000';
    boxes.forEach(function (b) { x.fillRect(b.l - 11, b.t - 11, b.r - b.l + 22, b.b - b.t + 22); });
    return 'url(' + c.toDataURL('image/png') + ')';
  }
  var LIVE = [], LCLOCK = 0, lrun = false;
  function loop() {
    if (lrun) { return; } lrun = true;
    KT.anim(function (dt) {
      LIVE = LIVE.filter(function (L) { return L.host.isConnected && !L.dead; });
      if (!LIVE.length) { lrun = false; return false; }
      LCLOCK += dt; LIVE.forEach(function (L) { L.frame(dt, LCLOCK); });
      return true;
    });
  }
  /* the Pool colours of each card (the covered water as it rests); "me" is the neutral card of your own path (ink), since a Pool's colour
     shows only inside that Pool */
  var POOLC = {
    fd: { top: '#D93042', deep: '#730816', word: '#fff' }, st: { top: '#86CBEB', deep: '#3F86A9', word: '#172B47' },
    ap: { top: '#172B47', deep: '#0B1626', word: '#fff' }, bd: { top: '#FFD83A', deep: '#D9A900', word: '#172B47' },
    me: { top: '#172B47', deep: '#0B1626', word: '#fff' }
  };
  /* Look(host, id, o): o.W, o.H (the card's size in pt), o.C (a Covered card: Tide moves its own water), o.mask (word boxes), o.mini, o.pid
     (its colours), o.t0 (where a still lands). Fix 6: each look recognisable as a still at 104 × 66. */
  function Look(host, id, o) {
    o = o || {};
    var W = o.W || host.offsetWidth || 350, H = o.H || host.offsetHeight || 221, k = W / 350, rnd = rng(o.seed || (id.length * 977 + Math.round(W)));
    var pc = POOLC[o.pid || host.getAttribute('data-pid') || 'fd'] || POOLC.fd;
    var fx = document.createElement('span'); fx.className = 'r16-fx r16-fx--' + id; fx.setAttribute('aria-hidden', 'true');
    var before = host.querySelector(o.before || '.r15-ice, .r16-mc__fx-at');
    host.insertBefore(fx, before || null);
    /* only the layers that lighten the water are kept clear of the words; Deep and Clear only deepen it, so they run edge to edge */
    if (o.mask && /caustics|fizz|ripple|tide/.test(id)) { var m = wordMask(W, H, o.mask); fx.style.webkitMaskImage = m; fx.style.maskImage = m; }
    var L = { host: host, id: id, fx: fx, dead: false, t: 0 }, cv = null, cx = null, dpr = Math.min(2, window.devicePixelRatio || 1);
    function canvas() { cv = document.createElement('canvas'); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); fx.appendChild(cv); cx = cv.getContext('2d'); cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    var mul = host.querySelector('.r15-card__mul, .r16-mc__mul'), mul0 = mul ? mul.getAttribute('style') : null;
    if (id === 'caustics') {
      /* fewer, wider cells at about 10%, so it reads as light on a pool floor, not cracked glass */
      var url = causticTile(), a = document.createElement('i'), b = document.createElement('i');
      a.className = 'r16-cau'; b.className = 'r16-cau r16-cau--2';
      [a, b].forEach(function (e) { e.style.backgroundImage = 'url(' + url + ')'; fx.appendChild(e); });
      var s1 = 230 * Math.max(0.5, k), s2 = s1 * 1.4; a.style.backgroundSize = s1 + 'px ' + s1 + 'px'; b.style.backgroundSize = s2 + 'px ' + s2 + 'px';
      L.frame = function (dt, T) { a.style.backgroundPosition = (T * 5.2 * k).toFixed(2) + 'px ' + (T * 2.6 * k).toFixed(2) + 'px'; b.style.backgroundPosition = (-T * 3.4 * k).toFixed(2) + 'px ' + (T * 4.1 * k).toFixed(2) + 'px'; };
    } else if (id === 'fizz') {
      /* bubbles 3–4pt across with a white 35% rim (and a faint fill), rising slowly; at most 12 */
      /* 8–12 bubbles of 4pt, rims at white 35% */
      canvas(); var B = [], spawn = 0, MAXB = o.mini ? 10 : 12;
      var add = function (y0) { B.push({ x: W * (0.07 + rnd() * 0.86), y: y0 == null ? H + 3 : y0, r: 1.8 + rnd() * 0.3, v: (10 + rnd() * 8) * Math.max(0.5, k), ph: rnd() * 6.3, top: H * (0.03 + rnd() * 0.12), a: 0 }); };
      for (var n0 = 0; n0 < MAXB; n0++) { add(H * (0.14 + n0 / MAXB * 0.82 + rnd() * 0.05)); }
      L.frame = function (dt) {
        spawn -= dt; if (spawn <= 0 && B.length < MAXB) { add(); spawn = 0.2 + rnd() * 0.25; }
        cx.clearRect(0, 0, W, H);
        B = B.filter(function (q) {
          q.y -= q.v * dt; q.x += Math.sin(q.ph + q.y * 0.07) * 0.12; var fade = cl((q.y - q.top) / 14, 0, 1); q.a = Math.min(1, q.a + dt * 2.5) * fade;
          if (q.y < q.top) { return false; }
          cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
          cx.globalAlpha = 0.1 * q.a; cx.fillStyle = '#fff'; cx.fill();
          cx.globalAlpha = 0.35 * q.a; cx.strokeStyle = '#fff'; cx.lineWidth = o.mini ? 0.8 : 1; cx.stroke(); return true;
        });
        cx.globalAlpha = 1;
      };
    } else if (id === 'ripple') {
      /* a ring every 4s and a second behind it; at rest two rings show at about 20% */
      canvas(); var PTS = [[0.44, 0.52], [0.62, 0.46], [0.34, 0.58]], RMAX = 150 * Math.max(0.55, k);
      L.frame = function (dt, T) {
        cx.clearRect(0, 0, W, H);
        var cyc = Math.floor(T / 4), age = T - cyc * 4, p = PTS[cyc % PTS.length];
        [[0, 1], [0.5, 0.88]].forEach(function (rg) {
          var u = (age - rg[0]) / 2.8; if (u <= 0 || u >= 1) { return; }
          /* 1.5pt rings at white 20–25% for most of their life, fading only at the end */
          var r = RMAX * (1 - Math.pow(1 - u, 2.2)), al = 0.25 * rg[1] * Math.min(1, (1 - u) / 0.3) * Math.min(1, u / 0.06);
          cx.strokeStyle = 'rgba(255,255,255,' + al.toFixed(3) + ')'; cx.lineWidth = 1.5; cx.beginPath(); cx.arc(W * p[0], H * p[1], r, 0, Math.PI * 2); cx.stroke();
        });
      };
    } else if (id === 'clear' || id === 'photo') {
      /* the water turns clear: the photo shows through the Pool's colour (multiplied into the water, so it only deepens it: the words keep
         4.5:1). The lock (his note on the set: "the image of the pool, but with the colour of the card ... almost like an outline"): 50%,
         sharp, so the photo reads as a print in the Pool's colour. Your photo is the same with the picture you chose. */
      var im0 = mul && mul.querySelector('img'), src0 = im0 ? im0.getAttribute('src') : null;
      if (mul) { mul.classList.add('is-clear'); if (id === 'photo' && o.src && im0) { im0.src = o.src; } }
      L.src0 = src0; L.im0 = im0;
      /* Your photo: lighter (a brighter picture under a lighter multiply), so faces read as they do in Clear */
      var CA = id === 'photo' ? 0.42 : L4 ? 0.5 : 0.35; if (mul && id === 'photo') { mul.classList.add('is-photo'); }
      L.frame = function (dt, T) { if (mul) { mul.style.opacity = (CA + 0.03 * Math.sin(T * Math.PI * 2 / 7)).toFixed(3); } };
    } else if (id === 'deep') {
      /* clearly darker: the deepening reaches the Pool's deepest colour (red 3) by the middle */
      var dp = document.createElement('i'); dp.className = 'r16-deep'; dp.style.setProperty('--dp', pc.deep); fx.appendChild(dp);
      L.frame = function (dt, T) { dp.style.opacity = (0.9 + 0.1 * Math.sin(T * Math.PI * 2 / 8)).toFixed(3); };
    } else if (id === 'tide') {
      if (o.C) {
        /* the level breathes over 6s; for a moment at the low point the surface shows near the top, never across a word */
        var C = o.C;
        /* rests at full level (covered); at the low point the surface dips at most 6pt into the card */
        L.frame = function (dt, T) { var s = Math.pow(Math.sin(Math.PI * (T % 6) / 6), 6); C.spent = R15K.OVER - 10 + 12.5 * s; }; /* with the swell, at most about 6pt */
      } else {
        /* a small card: the level's soft edge breathes near the top, the water above it a lighter tint of its own colour; no photo, no hard line */
        canvas(); var lite = mix(pc.top, '#ffffff', 0.14);
        L.frame = function (dt, T) {
          cx.clearRect(0, 0, W, H);
          var s = Math.pow(Math.sin(Math.PI * (T % 6) / 6), 2), base = H * (0.08 + 0.1 * s);
          [[2.2, 0.35], [1.1, 0.6], [0, 1]].forEach(function (pass) {
            cx.globalAlpha = pass[1]; cx.fillStyle = lite; cx.beginPath(); cx.moveTo(0, 0);
            for (var x = 0; x <= W; x += 2) { cx.lineTo(x, base + pass[0] + 1.3 * Math.sin(x * 0.11 + T * 1.4)); }
            cx.lineTo(W, 0); cx.closePath(); cx.fill();
          });
          cx.globalAlpha = 1;
        };
      }
    }
    L.stop = function () {
      L.dead = true; fx.remove(); if (mul) { mul.classList.remove('is-clear'); if (mul0 == null) { mul.removeAttribute('style'); } else { mul.setAttribute('style', mul0); } }
      if (id === 'photo' && L.im0 && L.src0) { L.im0.setAttribute('src', L.src0); } if (mul) { mul.classList.remove('is-photo'); }
      if (o.C && id === 'tide') { o.C.spent = 0; }
    };
    /* reduced motion and stills: one frame, representative, then still */
    var t0 = o.t0 != null ? o.t0 : (id === 'tide' ? (o.C ? 0 : 1.6) : id === 'ripple' ? 1.35 : 2.4);
    if (calm || o.still) { if (L.frame) { if (id === 'fizz') { for (var w2 = 0; w2 < 30; w2++) { L.frame(0.1, w2 * 0.1); } } else { L.frame(0, t0); } } return L; }
    if (L.frame) { L.frame(0, LCLOCK + (id === 'ripple' ? 1 : 0)); LIVE.push(L); loop(); }
    return L;
  }

  /* a mini card: the covered water in a Pool's colour (or the neutral card) as it rests, the cover photo under it, a look on top.
     Sizes: the set's tile (104 × 66, radius 12), the path's node (56 × 36), the picker (76 × 48), the photo-moment width (350 × 221) */
  function miniHTML(pid, cls, label, look) {
    var c = POOLC[pid] || POOLC.fd, top = mix(c.top, c.deep, 0.11), P = pid === 'me' ? null : D.pool(pid);
    var ph = P && P.cover ? D.photos[P.cover] : null;
    return '<span class="r16-mc ' + (cls || '') + '" data-pid="' + pid + '"' + (look ? ' data-look="' + look + '"' : '') + ' style="--mc-a:' + top + ';--mc-b:' + c.deep + ';--mc-w:' + c.word + '"' + (label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"') + '>' +
      '<span class="r16-mc__w"></span>' + (ph ? '<span class="r16-mc__mul"><img src="' + ph + '" alt="" draggable="false"></span>' : '') + '<i class="r16-mc__fx-at"></i></span>';
  }
  function liveMini(el, id, still1) { if (!el || el._lk) { return; } var r = el.getBoundingClientRect(); if (!r.width && !el.offsetWidth) { return; } el._lk = Look(el, id, { W: el.offsetWidth || r.width, H: el.offsetHeight || r.height, mini: true, still: still1, src: id === 'photo' ? (ST.photo || exPhoto()) : null }); }
  /* Your photo's example in the tile until you pick one: the first of the example photos that isn't the Pool's own cover (Clear shows that) */
  function exPhoto() { return D.photos.flash; }
  function liveAll(root) { $$('.r16-mc[data-look]', root).forEach(function (e) { liveMini(e, e.getAttribute('data-look')); }); }

  /* the set: a 3 × 2 grid. The looks you have are live and in colour with their names; the unopened ones are quiet outlines in the card's
     shape (1px ink 12%) with the name under them in 13 ink 3 (Apple Fitness awards [eb8d00f1]). Fix 7: the line counts what's left. */
  var WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six'];
  function tileHTML(L, own, pid) {
    return '<li class="r16-tile' + (own ? ' is-own' : '') + '" data-look-id="' + L.id + '">' +
      (own ? miniHTML(pid || 'fd', 'r16-mc--tile', L.name + ', yours', L.id) : '<span class="r16-out" aria-hidden="true"><i></i></span>') +
      '<span class="r16-tile__n">' + esc(L.name) + (own ? '' : '<span class="p8-sr">, not opened yet</span>') + '</span></li>';
  }
  function fairLine() {
    var n = LOOKS.filter(function (L) { return ST.own.indexOf(L.id) < 0; }).length;
    if (n <= 1) { return 'The last one in this set. You never get one twice.'; }
    return 'One of these ' + WORDS[n] + '. Each is equally likely, and you never get one twice.';
  }
  function setHTML(pid) {
    return '<div class="r16-set"><div class="r16-set__h"><h2 class="r16-h">Summer set</h2><span class="r16-ex">Example</span></div>' +
      '<ul class="r16-grid" id="r16grid">' + LOOKS.map(function (L) { return tileHTML(L, ST.own.indexOf(L.id) >= 0, pid); }).join('') + '</ul>' +
      '<p class="r16-fair" id="r16fair">' + esc(fairLine()) + '</p>' +
      '<p class="r16-cash">' + esc(NM.cap) + '</p></div>';
  }
  function fillTile(id, pid) {
    var t = $('#r16grid [data-look-id="' + id + '"]'); if (!t || t.classList.contains('is-own')) { return; }
    var L = lk(id); t.outerHTML = tileHTML(L, true, pid);
    t = $('#r16grid [data-look-id="' + id + '"]'); t.classList.add('is-new'); liveAll(t);
  }

  /* =====================================================================================================================================
     The peel (R12's fold-line peel from the lab, the only way to put on an unlock), with its cover rebuilt in DESIGN.md's language: a plain
     white sheet over the card with the sticker part's even white edge and a soft edge shadow; its back (the flap) a slightly darker white
     with the fold's shading only; on it, centred, "A new look" and "Peel from the corner". At rest its corner is turned up about 24pt
     (fix 5), so the corner and the colour under it show in the first second. The haptic build-up is fired from inside the drag's pointer
     handlers (WebKit wants user activation).
     ===================================================================================================================================== */
  var REL = 0.42; /* the release line: the fold has travelled 42% of the card's diagonal */
  /* fix pass 2: the cover is inset 3pt, so the card's colour shows as a rim all round (a sticker on a card); its shadow is a drop shadow on a
     wrapper, so it follows the clipped, rounded shape (no square corner) */
  function coverHTML(text) {
    return '<div class="r16-cw" aria-hidden="true"><div class="r16-cov">' + (text == null ? '<b>A new look</b><small>Peel from the corner</small>' : text) + '</div></div><div class="r16-fw" aria-hidden="true"><div class="r16-flap"></div></div>';
  }
  /* a sealed look: a covered card under the white cover, its corner turned up at rest (the sealed moment, the path's node, the Wallet pass) */
  function sealedCardHTML(pid, cls, text, label) {
    return '<span class="r16-pw r16-pw--still ' + (cls || '') + '"' + (label ? ' role="img" aria-label="' + esc(label) + '"' : '') + '>' + miniHTML(pid, 'r16-mc--fill') + coverHTML(text) + '</span>';
  }
  function Peel(el, o) {
    var top = $('.r16-cov', el), flap = $('.r16-flap', el), W = 0, H = 0, pd = null, busy = false, Pk = { done: false, u: 0 }, B = Build('peel');
    var REST = o.rest || 24, TR = o.corner === 'tr';
    /* measured on the cover itself (it overlaps the card by a hair on every side), so its clip reaches its own edges */
    function size() { W = top.offsetWidth || el.clientWidth; H = top.offsetHeight || el.clientHeight; }
    function half(pts, M, n, pos) {
      var out = [];
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length], da = (a[0] - M[0]) * n[0] + (a[1] - M[1]) * n[1], db = (b[0] - M[0]) * n[0] + (b[1] - M[1]) * n[1];
        var ia = pos ? da > 0 : da <= 0, ib = pos ? db > 0 : db <= 0;
        if (ia) { out.push(a); } if (ia !== ib) { var t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
      }
      return out;
    }
    function fy(p) { return TR ? [p[0], H - p[1]] : p; } /* the top-right corner is the bottom-right one, flipped */
    function poly(a) { return a.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + a.map(function (p) { p = fy(p); return p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px'; }).join(',') + ')'; }
    function set(Pr) {
      if (!W) { size(); }
      var P = fy(Pr);
      var dx = W - P[0], dy = H - P[1], Ln = Math.hypot(dx, dy) || 1, n = [dx / Ln, dy / Ln], M = [(W + P[0]) / 2, (H + P[1]) / 2], R = [[0, 0], [W, 0], [W, H], [0, H]];
      var keep = half(R, M, n, false), cut = half(R, M, n, true);
      top.style.clipPath = top.style.webkitClipPath = poly(keep); flap.style.clipPath = flap.style.webkitClipPath = poly(cut);
      /* the flap is the cover's own corner (its radius included), reflected across the fold line, so the curl is curved, never a square */
      var Mr = fy(M), nr = TR ? [n[0], -n[1]] : n, md = Mr[0] * nr[0] + Mr[1] * nr[1];
      flap.style.transform = 'matrix(' + [1 - 2 * nr[0] * nr[0], -2 * nr[0] * nr[1], -2 * nr[0] * nr[1], 1 - 2 * nr[1] * nr[1], 2 * md * nr[0], 2 * md * nr[1]].map(function (q) { return q.toFixed(4); }).join(',') + ')';
      /* the fold's shading (in the flap's own space): darker along the crease, lighter toward the corner, which lands at your finger */
      var Cr = TR ? [W, 0] : [W, H], c = [W / 2, H / 2], Lh = (Math.abs(W * nr[0]) + Math.abs(H * nr[1])) / 2;
      var at = function (Pt) { return (Pt[0] - c[0]) * nr[0] + (Pt[1] - c[1]) * nr[1] + Lh; };
      var ang = Math.atan2(nr[0], -nr[1]) * 180 / Math.PI, a0 = at(Mr), a1 = Math.max(a0 + 1, at(Cr));
      flap.style.background = 'linear-gradient(' + ang.toFixed(1) + 'deg, var(--r16-fold) ' + a0.toFixed(1) + 'px, var(--r16-flap) ' + (a0 + (a1 - a0) * 0.55).toFixed(1) + 'px, var(--r16-tip) ' + a1.toFixed(1) + 'px)';
      Pk.P = Pr;
    }
    function frac(P) { return Math.hypot(W - P[0], H - P[1]) / Math.hypot(W, H); }
    function prog(P) { var f0 = Math.hypot(REST, REST) / Math.hypot(W, H); return cl((frac(P) - f0) / (REL - f0), 0, 1.2); }
    function away(from) {
      busy = true; Pk.done = true; thump('peel-thump');
      var s = from.slice(), Tg = [-W * 0.95, -H * 0.95], t = 0;
      if (calm) { set(Tg); fin(); return; }
      KT.anim(function (dt) { t += dt; var p = Math.min(1, t / 0.42), e = p * p * (1.6 - 0.6 * p); set([s[0] + (Tg[0] - s[0]) * e, s[1] + (Tg[1] - s[1]) * e]); if (p >= 1) { fin(); return false; } return true; });
    }
    function fin() { busy = false; el.classList.add('is-peeled'); if (o.onDone) { o.onDone(); } }
    function pos(e) { var r = top.getBoundingClientRect(), z = r.width / (top.offsetWidth || r.width); return [cl((e.clientX - r.left) / z, -W * 0.3, W - 4), cl((e.clientY - r.top) / z, -H * 0.3, H - 4)]; }
    el.addEventListener('pointerdown', function (e) {
      if (Pk.done || busy || !o.armed()) { return; } size(); var p = pos(e);
      e.stopPropagation(); /* the sheet's own drag never starts on the card */
      if (Math.hypot(W - p[0], H - p[1]) > 170) { return; }
      pd = { id: e.pointerId, P: p }; try { el.setPointerCapture(e.pointerId); } catch (er) {} el.classList.add('is-peeling'); B.reset();
      set(p); tick(false, 'peel'); if (o.onStart) { o.onStart(); } e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (!pd || e.pointerId !== pd.id) { return; }
      pd.P = pos(e); set(pd.P); var u = prog(pd.P); Pk.u = u; B.feed(u);
      if (u >= 1) { var P = pd.P; pd = null; el.classList.remove('is-peeling'); away(P); } /* past the line the cover comes away */
    });
    var up = function (e) {
      if (!pd || e.pointerId !== pd.id) { return; }
      var s = pd.P.slice(), Tg = [W - REST, H - REST], t = 0; pd = null; busy = true; el.classList.remove('is-peeling');
      KT.anim(function (dt) { t += dt; var p = Math.min(1, t / 0.28), k = 1 - Math.pow(1 - p, 3); set([s[0] + (Tg[0] - s[0]) * k, s[1] + (Tg[1] - s[1]) * k]); if (p >= 1) { busy = false; B.reset(); return false; } return true; });
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    /* a scripted peel (the deep link and the keyboard): the corner drawn along the same path, the same build-up */
    Pk.auto = function (dur, done2) {
      if (Pk.done || busy) { return; } size(); busy = true; B.reset();
      var s = [W - REST, H - REST], Tg = [W * 0.36, H * 0.22], t = 0;
      if (calm) { busy = false; away(s); return; }
      if (o.onStart) { o.onStart(); }
      el.classList.add('is-peeling');
      KT.anim(function (dt) {
        t += dt; var p = Math.min(1, t / dur), e2 = p < 0.15 ? 0 : easeIO((p - 0.15) / 0.85), P = [s[0] + (Tg[0] - s[0]) * e2, s[1] + (Tg[1] - s[1]) * e2];
        set(P); var u = prog(P); Pk.u = u; B.feed(u);
        if (u >= 1 || p >= 1) { el.classList.remove('is-peeling'); busy = false; away(P); if (done2) { done2(); } return false; }
        return true;
      });
    };
    Pk.rest = function () { size(); set(TR ? [W - REST, REST] : [W - REST, H - REST]); };
    Pk.at = function (u) { size(); var f0 = Math.hypot(REST, REST) / Math.hypot(W, H), f = f0 + (REL - f0) * u, L0 = Math.hypot(W, H) * f, a = Math.atan2(H, W) * 0.8; set([W - L0 * Math.cos(a), H - L0 * Math.sin(a)]); Pk.u = u; };
    Pk.rest();
    return Pk;
  }
  /* covers at rest (sealed moments, path nodes, the Wallet pass): the corner turned up, as on the sheet before you peel */
  function restCovers(root) {
    $$('.r16-pw--still', root).forEach(function (w) {
      if (w._pk || !w.offsetWidth) { return; }
      var tr = w.classList.contains('r16-pw--pass'), node = w.classList.contains('r16-pw--node'), dot = w.classList.contains('r16-pw--dot');
      w._pk = Peel(w, { armed: function () { return false; }, rest: tr ? 16 : node ? 10 : dot ? Math.round(w.offsetWidth * 0.5) : Math.max(24, Math.round(w.offsetWidth * 0.15)), corner: tr ? 'tr' : 'br' });
    });
  }

  /* =====================================================================================================================================
     3 · Putting one on: the sheet (R15's, as is: white, radius 30, grabber, the page behind at 0.94 with an ink 10% dim, drag down / Esc / X),
     the card by Card present with the white cover on it (option 1: the Pool's card; option 2: the card you picked first; option 3: your
     card), the set under it, the peel, then one sun: Put it on.
     ===================================================================================================================================== */
  var UN = null;
  function pageNow() { var s = S.screen; return sec(s && sec(s) ? s : 'home'); }
  function pickLook(want) {
    var left = LOOKS.filter(function (L) { return ST.own.indexOf(L.id) < 0; }).map(function (L) { return L.id; });
    if (want && left.indexOf(want) >= 0) { return want; }
    if (!left.length) { return null; }
    var r = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 : Math.random(); /* each unopened look equally likely */
    return left[Math.floor(r * left.length)];
  }
  var XI = '<svg class="r15-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function unlockHTML(pid) {
    var face = R15K.cardHTML('you');
    return '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r16="close" aria-label="Close">' + XI + '</button><h1 class="r15-title" id="r16t" tabindex="-1">' + esc(NM.unlock) + '</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
      '<div class="r15-body r16-ubody"><div class="r16-pw" id="r16pw">' + face + coverHTML() + '</div>' +
      '<p class="p8-sr" id="r16say" role="status"></p><button type="button" class="p8-sr" data-r16="peelkey">Peel the cover</button>' + setHTML(pid) + '</div>' +
      (L4 ? '<div class="r15-dock r16-dock r16-dock--two"><button type="button" class="r15-sun" data-r16="wearit" id="r16sun" hidden>Wear it</button><button type="button" class="r15-quiet" data-r16="keep" id="r16keep" hidden>Keep it for later</button></div>'
        : '<div class="r15-dock r16-dock"><button type="button" class="r15-sun" data-r16="puton" id="r16sun" hidden>Put it on</button></div>');
  }
  /* R15's covered card in another Pool's colours and name (option 2's picked card); before the water mounts, so its word boxes are right */
  function preCard(card, pid) {
    if (pid === 'fd') { return; }
    var c = POOLC[pid], P = D.pool(pid), ph = P.cover ? D.photos[P.cover] : null;
    card.style.background = 'linear-gradient(to bottom,' + c.top + ',' + c.deep + ')'; card.style.color = c.word; card.setAttribute('data-pid', pid);
    $$('.r15-face b', card).forEach(function (b) { b.textContent = P.name; });
    $$('.r15-card__ph img, .r15-card__mul img', card).forEach(function (im) { if (ph) { im.src = ph; } else { im.parentNode.style.display = 'none'; } });
  }
  function postCard(C, pid) { if (pid === 'fd' || !C || !C.F) { return; } var c = POOLC[pid]; C.F.o.color = c.top; C.F.o.deep = c.deep; }
  function openUnlock(o) {
    if (!init() || UN) { return; }
    o = o || {};
    var page = o.page || pageNow(), app = $('#app'), pick = pickLook(o.pick), pid = o.pid || 'fd';
    if (!pick) { toast('You have the whole Summer set'); return; }
    var plain = page.id !== 's-pool'; if (plain) { app.classList.add('r16-behind'); }
    var SH = R15K.openSheet({ cls: 'r15-sheet--card r16-sheet', tall: true, page: page, html: unlockHTML(pid), labelledby: 'r16t', from: o.from || document.activeElement,
      onClose: function () { var u = UN; UN = null; if (plain) { app.classList.remove('r16-behind'); } if (u && u.look) { u.look.stop(); } if (u && u.onClose) { u.onClose(); } } });
    var el = SH.el, wrap = $('#r16pw', el), card = $('.r15-card', wrap);
    preCard(card, pid);
    var C = R15K.Covered(card); postCard(C, pid);
    UN = { SH: SH, C: C, pick: pick, pid: pid, where: o.where || 'path', at: o.at || 40, opened: false, look: null, onClose: o.onClose };
    liveAll(el);
    UN.peel = Peel(wrap, { rest: Math.round(wrap.offsetWidth * 0.15), armed: function () { return !!UN && UN.armed; }, onDone: revealed });
    UN.look = Look(card, pick, { C: C, mask: C.words, pid: pid });
    var arm = function () { if (!UN) { return; } UN.armed = true; var h = $('#r16t', el); if (h) { h.focus({ preventScroll: true }); } if (o.auto) { wait(calm ? 0 : 500, function () { if (UN) { UN.peel.auto(1.7); } }); } };
    if (calm || still) { el.classList.add('is-up'); el.style.transform = 'none'; page.classList.add('is-back'); arm(); return UN; }
    R15K.present(SH, wrap, C, arm);
    return UN;
  }
  function revealed() {
    if (!UN) { return; }
    var L = lk(UN.pick); UN.opened = true;
    if (ST.own.indexOf(L.id) < 0) { ST.own.push(L.id); }
    var say = $('#r16say', UN.SH.el); if (say) { say.textContent = 'It’s ' + L.name + '. ' + L.what + '.'; }
    wait(calm ? 0 : 260, function () {
      if (!UN) { return; }
      fillTile(L.id, UN.pid); tick(false, 'tile');
      var fl = $('#r16fair', UN.SH.el); if (fl) { fl.textContent = L.name + ' is yours · ' + ST.own.length + ' of ' + LOOKS.length + ' in the Summer set'; }
      /* the lock: more choice, nothing forced: Wear it (sun) or Keep it for later (quiet) */
      [$('#r16sun', UN.SH.el), $('#r16keep', UN.SH.el)].forEach(function (b) {
        if (!b) { return; } b.hidden = false;
        if (!calm) { b.style.opacity = '0'; b.style.transform = 'translateY(8px)'; tween(0.24, function (k) { b.style.opacity = String(k); b.style.transform = 'translateY(' + (8 * (1 - k)).toFixed(2) + 'px)'; }, function () { b.style.opacity = ''; b.style.transform = ''; }); }
      });
    });
  }
  /* Put it on: on the card it was peeled on (option 2 asked which card first, fix 12) */
  function putOn() { if (!UN || !UN.opened) { return; } finishPut(UN.pid); }
  function finishPut(pid) {
    var L = lk(UN.pick), where = UN.where, at = UN.at || 40;
    ST.on[pid] = L.id;
    var msg = OPT === '1' ? L.name + ' is on everyone’s cards in ' + D.pool(pid).name : L.name + ' is on your ' + D.pool(pid).name + ' card';
    while (R15K.top()) { R15K.closeSheet(R15K.top(), null, false); }
    if (where === 'pool') { ST.chatSealed = { opened: true, by: 'you', look: L.id }; refreshSealedMoment(); }
    if (where === 'wallet') { ST.wallet = { toGo: 10, ready: false }; decoHome(true); }
    if (where === 'path') { LOOKAT[at] = L.id; ST.sealed40 = false; paintDot(); if (S.screen === 'you') { renderYou(true); } }
    wait(calm ? 0 : 260, function () { toast(msg); thump('puton'); });
  }
  /* the lock: Wear it or Keep it for later. A group look opened in the Pool goes into everyone's set (each person wears it or not); a look from
     your path is yours. Either way it's in Your looks on You, to wear any time. */
  function choose(wear) {
    if (!UN || !UN.opened) { return; }
    var L = lk(UN.pick), where = UN.where, at = UN.at || 40, pid = UN.pid, P0 = D.pool(pid).name;
    if (wear) { ST.on[pid] = L.id; }
    var msg = where === 'pool' ? L.name + ' is in everyone’s set in ' + P0 : wear ? L.name + ' is on your ' + P0 + ' card' : L.name + ' is in Your looks';
    while (R15K.top()) { R15K.closeSheet(R15K.top(), null, false); }
    if (where === 'pool') { ST.chatSealed = { opened: true, by: 'you', look: L.id }; refreshSealedMoment(); }
    if (where === 'path') { LOOKAT[at] = L.id; ST.sealed40 = false; paintDot(); if (S.screen === 'you') { renderYou(true); } }
    wait(calm ? 0 : 260, function () { toast(msg); if (wear) { thump('wear'); } else { tick(false, 'keep'); } });
  }
  /* the lock: wear a look you own (Your looks on You): one tap, a haptic, and the card presents with it on (Card present, R14/R15) */
  var WR = null;
  /* cand: a photo you just picked, shown on the card before you wear it (lock fixes 16d: its sheet asks, Wear it or Pick another) */
  function openWear(id, from, cand) {
    if (!init() || R15K.top()) { return; }
    var page = pageNow(), app = $('#app'), name = id === 'photo' ? 'Your photo' : lk(id).name;
    if (!cand) { ST.on.fd = id; } tick(false, 'wear');
    app.classList.add('r16-behind');
    var dock = cand ? '<div class="r15-dock r16-dock r16-dock--two"><button type="button" class="r15-sun" data-r16="wearphoto" id="r16sun">Wear it</button><label class="r15-quiet r16-again">Pick another<input type="file" accept="image/*" class="r16-file" data-r16file></label></div>' : '';
    var SH = R15K.openSheet({ cls: 'r15-sheet--fit r16-sheet r16-sheet--wear', page: page, from: from, labelledby: 'r16wt',
      html: '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r16="close" aria-label="Close">' + XI + '</button><h1 class="r15-title" id="r16wt" tabindex="-1">' + esc(name) + '</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
        '<div class="r16-wbody' + (cand ? ' r16-wbody--ask' : '') + '"><div class="r16-pw r16-pw--wear" id="r16ww">' + R15K.cardHTML('you') + '</div><p class="r16-wline">' + (cand ? 'Your picture through the Pool’s colour, on your Friday dinners card' : 'On your Friday dinners card · change it any time') + '</p></div>' + dock,
      onClose: function () { app.classList.remove('r16-behind'); var w = WR; if (w && w.look) { w.look.stop(); } WR = null; if (w && w.cand && w.cand !== ST.photo) { try { URL.revokeObjectURL(w.cand); } catch (e) {} } if (S.screen === 'you') { paintLooks(); } } });
    var card = $('.r15-card', SH.el), C = R15K.Covered(card);
    WR = { SH: SH, C: C, cand: cand || null, look: Look(card, id, { C: C, mask: C.words, src: id === 'photo' ? (cand || ST.photo || exPhoto()) : null }) };
    var fin = function () { thump('wear'); var h = $('#r16wt', SH.el); if (h) { h.focus({ preventScroll: true }); } };
    if (calm || still) { SH.el.classList.add('is-up'); SH.el.style.transform = 'none'; page.classList.add('is-back'); fin(); return SH; }
    R15K.present(SH, $('#r16ww', SH.el), C, fin);
    return SH;
  }
  /* Your photo: a real file input (the iPhone photo picker); the picture becomes your card's cover, showing through the Pool's colour */
  function pickedPhoto(file, from) {
    if (!file) { return; }
    var url = URL.createObjectURL(file);
    /* Pick another, from the sheet: the card takes the new picture in place */
    if (WR && WR.cand) { if (WR.cand !== ST.photo) { try { URL.revokeObjectURL(WR.cand); } catch (e) {} } WR.cand = url; WR.look.stop(); WR.look = Look(WR.C.el, 'photo', { C: WR.C, mask: WR.C.words, src: url }); return; }
    openWear('photo', from, url);
  }
  /* Wear it: your picture becomes your card's cover */
  function wearPhoto() {
    if (!WR || !WR.cand) { return; }
    if (ST.photo && ST.photo !== WR.cand && /^blob:/.test(ST.photo)) { try { URL.revokeObjectURL(ST.photo); } catch (e) {} }
    ST.photo = WR.cand; ST.on.fd = 'photo';
    R15K.closeSheet(R15K.top());
    wait(calm ? 0 : 260, function () { toast('Your photo is on your Friday dinners card'); thump('wear'); });
  }

  /* option 2: which card first, then the peel happens on that card (fix 12) */
  function openPicker(from) {
    if (!init() || R15K.top()) { return; }
    var page = pageNow(), app = $('#app');
    var rows = D.pools.map(function (p) {
      return '<li><button type="button" class="r16-pick" data-r16="pick" data-pid="' + p.id + '">' + miniHTML(p.id, 'r16-mc--pick') + '<span class="r16-pick__n">' + esc(p.name) + '</span></button></li>';
    }).join('');
    app.classList.add('r16-behind');
    var SH2 = R15K.openSheet({ cls: 'r15-sheet--fit r16-sheet r16-sheet--pick', page: page, from: from, labelledby: 'r16pt',
      html: '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r16="close" aria-label="Close">' + XI + '</button><h1 class="r15-title" id="r16pt" tabindex="-1">Which card?</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
        '<div class="r16-pbody"><p class="r16-plead">Your new ' + esc(NM.one) + ' goes on the card you pick. You can move it any time.</p><ul class="r16-picks">' + rows + '</ul></div>',
      onClose: function () { if (!UN) { app.classList.remove('r16-behind'); } } });
    R15K.riseSheet(SH2, function () { var h = $('#r16pt', SH2.el); if (h) { h.focus({ preventScroll: true }); } });
    return SH2;
  }
  function picked(pid, from, auto) {
    var SH = R15K.top(); if (!SH) { return; }
    R15K.closeSheet(SH, function () { openUnlock({ where: 'wallet', pid: pid, from: from, auto: auto, pick: auto ? 'caustics' : null }); }, true, true);
  }

  /* the toast (DESIGN.md): an ink pill, 44 tall, 16 bold white, at the top; it is also the polite live region */
  function toast(msg) {
    var app = $('#app'), t = $('.r16-toast', app);
    if (!t) { t = document.createElement('p'); t.className = 'r16-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); app.appendChild(t); }
    t.textContent = msg; t.classList.remove('is-tight'); t.classList.add('is-on'); clearTimeout(t._h);
    if (t.scrollWidth > t.clientWidth + 1) { t.classList.add('is-tight'); }
    t._h = setTimeout(function () { t.classList.remove('is-on'); }, still ? 600000 : 2600);
  }

  /* =====================================================================================================================================
     4 · Streaks, weekly, per Pool. The mark: a small drop glyph, the number in Titan One 20 and its unit, "weeks" (fix 9: a number never
     stands alone). The drop is the Pool's colour inside its Pool and ink outside it (fix 9). One quiet warning at a time (fix 10).
     Freeze: the R15b ice grows over the drop glyph and the number only (fix 2): no tile, no fill around them.
     ===================================================================================================================================== */
  var DROP = 'M8 1.4C9.7 5.9 14.2 8.6 14.2 12.9A6.2 6.2 0 0 1 1.8 12.9C1.8 8.6 6.3 5.9 8 1.4Z';
  var MKN = 0;
  /* ice: 0 none; 1 the lock's ice layer, clear; 2 the lock's ice layer, frozen through. 16e: in the lock the drop glyph itself turns to ice (sky 3,
     a 1px white rim, a tiny frond) and the number stays ink: no pane, no box */
  function dropSVG(cls, ice) {
    MKN += 1; var id = 'r16dc' + MKN;
    var ic = ice ? '<g class="r16-drop__ice" clip-path="url(#' + id + 'i)"><path class="r16-drop__ib" d="' + DROP + '"/><path class="r16-drop__ic" d="' + DROP + '"/><path class="r16-drop__ifr" d="M8 7.6v7M8 9.8l2.2-1.6M8 12.2l-2.1-1.5M8 14.3l1.6-1"/></g>' : '';
    return '<svg class="r16-drop ' + (cls || '') + '" viewBox="0 0 16 20" aria-hidden="true" focusable="false"><defs><clipPath id="' + id + '"><rect class="r16-drop__lv" x="0" y="0" width="16" height="20"/></clipPath>' +
      (ice ? '<clipPath id="' + id + 'i"><rect class="r16-drop__ivl" x="-2" y="' + (ice === 2 ? -2 : 21) + '" width="20" height="24"/></clipPath>' : '') + '</defs>' +
      '<path class="r16-drop__o" d="' + DROP + '"/><path class="r16-drop__f" d="' + DROP + '" clip-path="url(#' + id + ')"/>' + ic + '</svg>';
  }
  /* the lock: the drop freezes from the bottom up (k 0 → 1), or melts from the top down (1 → 0) */
  function iceDrop(mk, k) { var lv = $('.r16-mk__v .r16-drop__ivl', mk); if (lv) { lv.setAttribute('y', (21 - 23 * cl(k, 0, 1)).toFixed(2)); } }
  function weeksWord(n) { return n === 1 ? 'week' : 'weeks'; }
  /* LOCK-COPY · the lock's streak copy, the only streak words option 4 shows (his rule, RATINGS.md: streaks are about doing things together,
     never money, "too extractive"). A week counts when anyone in the Pool does something with it: a photo moment, a plan made or done, a
     vote, a check-in, a sticker; an add still counts, but nothing here asks anyone to add or spend to keep, save or thaw a streak. The checks
     grep this table and every streak line the lock shows for "add", "$" and "+". */
  /* lock fixes (16d): the header stays three lines; "share a moment" is said once on the Pool page, in the chat's frozen row, with the trust
     line under it */
  var LK = {
    risk: 'ends tonight · a photo or a plan keeps it',
    riskShort: 'ends tonight',
    frozenMeta: 'frozen',
    frozenRow: 'Frozen · share a moment to thaw it',
    trust: 'Your money and cards work as normal.',
    froze: function (pool, n) { return pool + ' froze at ' + n + ' ' + weeksWord(n) + '. Share a moment to thaw it.'; },
    back: function (pool, n) { return pool + ' thawed · ' + n + ' ' + weeksWord(n) + ' in a row'; },
    by: function (who) { return who === 'you' ? 'Your moment thawed it.' : who + '’s photo thawed it.'; }
  };
  /* END-LOCK-COPY */
  /* which one Pool's line shows on a screen: a frozen or melted streak first, else the first that ends tonight */
  function linePid() {
    var ids = D.pools.map(function (p) { return p.id; }), hit = null;
    ids.forEach(function (id) { if (!hit && (STK[id].state === 'frozen' || STK[id].state === 'melted')) { hit = id; } });
    ids.forEach(function (id) { if (!hit && STK[id].state === 'risk') { hit = id; } });
    return hit;
  }
  function lineRaw(pid) {
    var s = STK[pid];
    /* the lock: the reminder lives in the Pool's meta line only; on You a frozen row says how it thaws */
    if (L4) { return s.state === 'frozen' ? LK.frozenRow : ''; }
    if (s.state === 'risk') { return 'Ends tonight · add anything to keep it'; }
    if (s.state === 'frozen') { return MODE === 'melt' ? 'Frozen · add anything or it melts' : 'Frozen · add anything to thaw it'; }
    if (s.state === 'melted') { return 'Melted · add anything to start again'; }
    return '';
  }
  function lineFor(pid) { return linePid() === pid ? lineRaw(pid) : ''; }
  /* ctx: row (You: drop in ink, Titan One 20, "weeks" 13 ink 3) · head (the Pool header beside the name: the Pool's colour, Titan One 20) ·
     card (a Home card label: the drop in the label's colour, "7 weeks" in 14 600; the warning takes the unit's place: "3 · ends tonight") */
  function markHTML(pid, ctx) {
    var s = STK[pid], n = s.state === 'melted' ? 0 : s.n, c = POOLC[pid] || POOLC.fd, on = linePid() === pid;
    var col = ctx === 'row' ? 'var(--color-ink)' : ctx === 'meta' ? c.top : null, body;
    if (ctx === 'card') {
      var tail = on && s.state === 'risk' ? n + ' · ends tonight' : s.state === 'frozen' ? n + ' · frozen' : s.state === 'melted' ? '0 · melted' : n + ' ' + weeksWord(n);
      body = dropSVG() + '<span class="r16-mk__n r16-mk__t">' + (tail.split(' ')[0]) + '</span><span class="r16-mk__t">' + tail.slice(tail.indexOf(' ')) + '</span>';
    } else if (ctx === 'meta') {
      /* option 1's meta line leads with it (fix 3): the drop in the Pool's colour, "7 weeks"; a warning takes the unit's place */
      body = dropSVG('', L4 ? (s.state === 'frozen' ? 2 : 1) : 0) + '<span class="r16-mk__n">' + n + '</span><span class="r16-mk__w">' + (on && s.state === 'risk' ? (L4 ? ' ' + weeksWord(n) : ' · ends tonight') : ' ' + weeksWord(n)) + '</span>';
    } else {
      body = dropSVG('', L4 ? (s.state === 'frozen' ? 2 : 1) : 0) + '<b class="r16-mk__n">' + n + '</b><span class="r16-mk__w">' + weeksWord(n) + '</span>';
    }
    return '<span class="r16-mk r16-mk--' + ctx + (s.state === 'frozen' ? ' is-frozen' : '') + (s.state === 'melted' ? ' is-empty' : '') + '" data-pid="' + pid + '"' + (col ? ' style="--mk-c:' + col + '"' : '') + '>' +
      '<span class="r16-mk__v" aria-hidden="true">' + body + '</span><canvas class="r16-mk__x" aria-hidden="true"></canvas>' +
      '<span class="p8-sr">' + (s.state === 'frozen' ? 'Frozen at ' : '') + n + ' ' + weeksWord(n) + ' in a row</span></span>';
  }
  /* the ice at the mark's scale (fix pass 2): a frost pane over the drop and the number, its edge lobed (never a rounded box): the glyphs'
     shapes grown 3pt with a seeded wobble. The R15b nucleation plays on it as it freezes: frost starts at points along the pane's edge and
     grows inward in lobes (2pt feather). Sky 3 at 85% over the pane, a 1px white rim on its edge, two or three fronds at white 45%; the drop
     keeps its colour under a lighter pane (42%), the number reads in ink under a white 50% veil (covered, as the words are on R15's ice). On a
     card label the pane covers the drop only. Nothing outside the mark's own box plus 3pt. */
  function MiniIce(mk) {
    var v = $('.r16-mk__v', mk), cv = $('.r16-mk__x', mk); if (!v || !cv) { return null; }
    if (mk._ice) { return mk._ice; }
    var W0 = v.offsetWidth, H0 = v.offsetHeight; if (!W0 || !H0) { return null; }
    var PAD = 4, W = W0 + PAD * 2, H = H0 + PAD * 2, vr = v.getBoundingClientRect(), z = (vr.width / W0) || 1, d = 2, w = Math.ceil(W * d), h = Math.ceil(H * d), card = mk.classList.contains('r16-mk--card');
    cv.width = w; cv.height = h; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.style.left = -PAD + 'px'; cv.style.top = -PAD + 'px';
    var x = cv.getContext('2d'), r = rng(W * 31 + H * 7 + (mk.getAttribute('data-pid') || 'x').charCodeAt(0));
    var box = function (e) { var q = e.getBoundingClientRect(); return { l: (q.left - vr.left) / z + PAD, t: (q.top - vr.top) / z + PAD, w: q.width / z, h: q.height / z }; };
    var dropEl = $('svg.r16-drop', v), num = card ? null : $('.r16-mk__n', v), db = box(dropEl), nb = num ? box(num) : null, path = new Path2D(DROP);
    /* the glyphs' coverage: drop (red channel) and number (green) */
    var sil = document.createElement('canvas'); sil.width = w; sil.height = h; var sx = sil.getContext('2d'); sx.setTransform(d, 0, 0, d, 0, 0);
    var dropPath = function (ctx, fillIt, lw) { ctx.save(); ctx.translate(db.l, db.t); ctx.scale(db.w / 16, db.h / 20); if (fillIt) { ctx.fill(path); } if (lw) { ctx.lineWidth = lw / (db.w / 16); ctx.stroke(path); } ctx.restore(); };
    sx.globalCompositeOperation = 'lighter'; sx.fillStyle = '#ff0000'; dropPath(sx, true, 0);
    if (num) {
      var cs = getComputedStyle(num), fs = parseFloat(cs.fontSize); sx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      var mt = sx.measureText(num.textContent), asc = mt.fontBoundingBoxAscent || fs * 0.9, des = mt.fontBoundingBoxDescent || fs * 0.25, base = nb.t + (nb.h - (asc + des)) / 2 + asc;
      sx.fillStyle = '#00ff00'; sx.textBaseline = 'alphabetic'; sx.fillText(num.textContent, nb.l, base);
    }
    var sd = sx.getImageData(0, 0, w, h).data, N = w * h, i, xx, yy, GD = new Float32Array(N), GN = new Float32Array(N), D2 = new Float32Array(N);
    for (i = 0; i < N; i++) { GD[i] = sd[i * 4] / 255; GN[i] = sd[i * 4 + 1] / 255; D2[i] = (GD[i] + GN[i]) > 0.35 ? 0 : 1e9; }
    /* distance from the glyphs (two-pass chamfer, px), then the lobed pane: within 3pt, the edge wobbling ±1.2pt */
    var a1 = 1, a2 = 1.414;
    for (yy = 0; yy < h; yy++) { for (xx = 0; xx < w; xx++) { i = yy * w + xx; var m = D2[i];
      if (xx > 0) { m = Math.min(m, D2[i - 1] + a1); } if (yy > 0) { m = Math.min(m, D2[i - w] + a1); if (xx > 0) { m = Math.min(m, D2[i - w - 1] + a2); } if (xx < w - 1) { m = Math.min(m, D2[i - w + 1] + a2); } } D2[i] = m; } }
    for (yy = h - 1; yy >= 0; yy--) { for (xx = w - 1; xx >= 0; xx--) { i = yy * w + xx; var m2 = D2[i];
      if (xx < w - 1) { m2 = Math.min(m2, D2[i + 1] + a1); } if (yy < h - 1) { m2 = Math.min(m2, D2[i + w] + a1); if (xx < w - 1) { m2 = Math.min(m2, D2[i + w + 1] + a2); } if (xx > 0) { m2 = Math.min(m2, D2[i + w - 1] + a2); } } D2[i] = m2; } }
    var ph1 = r() * 6.3, ph2 = r() * 6.3, IN = new Uint8Array(N), EDGE = [];
    /* lock fixes (16d): in the lock the pane is crisp: one small rounded rectangle 2pt round the drop and the number (the R16 mark spec), a
       1px white edge, no lobes and no fronds (the judges read the lobed pane as a fuzzy halo) */
    var crisp = L4 && !card, bx = crisp ? { l: Math.min(db.l, nb ? nb.l : db.l) - 2, t: Math.min(db.t, nb ? nb.t : db.t) - 1.5, r: Math.max(db.l + db.w, nb ? nb.l + nb.w : 0) + 2, b: Math.max(db.t + db.h, nb ? nb.t + nb.h : 0) + 1.5 } : null;
    for (i = 0; i < N; i++) {
      var X0 = (i % w) / d, Y0 = Math.floor(i / w) / d, rad = (card ? 2.6 : 3) + 1.2 * Math.sin(X0 * 0.9 + ph1) * Math.sin(Y0 * 1.1 + ph2) + 0.5 * Math.sin(X0 * 2.3 + Y0 * 1.7);
      if (crisp) { var qx = Math.max(bx.l + 4 - X0, 0, X0 - (bx.r - 4)), qy = Math.max(bx.t + 4 - Y0, 0, Y0 - (bx.b - 4)); if (X0 >= bx.l && X0 <= bx.r && Y0 >= bx.t && Y0 <= bx.b && Math.hypot(qx, qy) <= 4) { IN[i] = 1; } continue; }
      if (D2[i] / d <= rad && X0 > 0.5 && Y0 > 0.5 && X0 < W - 0.5 && Y0 < H - 0.5) { IN[i] = 1; }
    }
    if (card) { for (i = 0; i < N; i++) { if (IN[i] && GN[i] > 0.1) { IN[i] = 0; } } }
    for (yy = 1; yy < h - 1; yy++) { for (xx = 1; xx < w - 1; xx++) { i = yy * w + xx; if (IN[i] && (!IN[i - 1] || !IN[i + 1] || !IN[i - w] || !IN[i + w])) { EDGE.push(i); } } }
    /* the arrival map: nuclei along the pane's edge (R15b), growing inward */
    var NUC = []; EDGE.forEach(function (j) { if (r() < 0.05) { NUC.push([(j % w) / d, Math.floor(j / w) / d, r() * 2, 0.75 + r() * 0.5]); } });
    if (!NUC.length && EDGE.length) { NUC.push([(EDGE[0] % w) / d, Math.floor(EDGE[0] / w) / d, 0, 1]); }
    var T = new Float32Array(N), TMAX = 0, FE = 2;
    for (i = 0; i < N; i++) { if (!IN[i]) { continue; } var X1 = (i % w + 0.5) / d, Y1 = (Math.floor(i / w) + 0.5) / d, t = 1e9;
      for (var n = 0; n < NUC.length; n++) { var c = NUC[n], vv = Math.hypot(X1 - c[0], Y1 - c[1]) / c[3] + c[2]; if (vv < t) { t = vv; } } T[i] = t; TMAX = Math.max(TMAX, t); }
    var FMAX = TMAX + FE;
    /* two or three fronds, from the edge inward */
    var SEG = [], fr = [], k0;
    for (k0 = 0; k0 < 3 && EDGE.length && !crisp; k0++) { fr.push(EDGE[Math.floor((k0 + 0.3 + r() * 0.4) / 3 * EDGE.length)]); }
    var cx0 = (db.l + (nb ? nb.l + nb.w : db.l + db.w)) / 2, cy0 = db.t + db.h * 0.55;
    fr.forEach(function (j) {
      var px0 = (j % w) / d, py0 = Math.floor(j / w) / d, ang = Math.atan2(cy0 - py0, cx0 - px0) + (r() - 0.5) * 0.6, len = 3 + r() * 3;
      for (var s2 = 0; s2 < len; s2 += 0.6) { var nx = px0 + Math.cos(ang) * 0.6, ny = py0 + Math.sin(ang) * 0.6; var q = cl(Math.floor(ny * d), 0, h - 1) * w + cl(Math.floor(nx * d), 0, w - 1); if (!IN[q]) { break; } SEG.push([px0, py0, nx, ny, T[cl(Math.floor(py0 * d), 0, h - 1) * w + cl(Math.floor(px0 * d), 0, w - 1)], T[q]]); px0 = nx; py0 = ny; ang += (r() - 0.5) * 0.25; }
      if (s2 > 1.5) { var b0 = SEG[SEG.length - Math.max(1, Math.floor(s2 / 1.2))]; if (b0) { SEG.push([b0[2], b0[3], b0[2] + Math.cos(ang + 0.9) * 1.6, b0[3] + Math.sin(ang + 0.9) * 1.6, b0[5], b0[5] + 0.5]); } }
    });
    var img = x.createImageData(w, h), px = img.data, alpha = 1, crack = 0;
    var SKY = [200, 236, 255]; /* sky 3 deepened a little toward sky 2, so the frost reads on a white page */
    function draw() {
      var f = I.f;
      for (var j = 0; j < N; j++) {
        var A = 0, R0 = SKY[0], G0 = SKY[1], B0 = SKY[2];
        if (IN[j]) {
          var u = cl((f - T[j]) / FE + 0.5, 0, 1); u = u * u * (3 - 2 * u);
          if (u > 0) {
            var cd = GD[j], cn = GN[j], base2 = 0.92;
            A = base2 * (1 - cd - cn) + 0.42 * cd + 0.25 * cn; /* the drop keeps its colour; the number under a white 25% veil (ink stays about 5:1 on the frost, 6.5:1 on white; 50% fell to 2.9:1) */
            if (cn > 0) { R0 = Math.round(SKY[0] + (255 - SKY[0]) * cn); G0 = Math.round(SKY[1] + (255 - SKY[1]) * cn); B0 = 255; }
            A *= u;
            var e2 = (j % w) > 0 && (j % w) < w - 1 && (!IN[j - 1] || !IN[j + 1] || !IN[j - w] || !IN[j + w]); /* the 1px white rim */
            if (e2) { R0 = G0 = B0 = 255; A = 0.9 * u; }
          }
        }
        px[j * 4] = R0; px[j * 4 + 1] = G0; px[j * 4 + 2] = B0; px[j * 4 + 3] = Math.round(A * alpha * 255);
      }
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); x.putImageData(img, 0, 0);
      x.setTransform(d, 0, 0, d, 0, 0); x.lineCap = 'round';
      if (f > 0) {
        x.strokeStyle = 'rgba(255,255,255,' + (0.45 * alpha).toFixed(3) + ')'; x.lineWidth = 0.75; x.beginPath();
        SEG.forEach(function (s) { if (s[4] >= f) { return; } var t2 = s[5] > f ? (f - s[4]) / Math.max(1e-3, s[5] - s[4]) : 1; x.moveTo(s[0], s[1]); x.lineTo(s[0] + (s[2] - s[0]) * t2, s[1] + (s[3] - s[1]) * t2); });
        x.stroke();
      }
      if (crack > 0) {
        x.strokeStyle = 'rgba(255,255,255,' + (0.9 * crack * alpha).toFixed(3) + ')'; x.lineWidth = 0.8; x.beginPath();
        x.moveTo(db.l + db.w * 0.2, db.t + db.h * 0.4); x.lineTo(db.l + db.w * 0.5, db.t + db.h * 0.6); x.lineTo(db.l + db.w * 0.42, db.t + db.h * 0.8); x.lineTo(db.l + db.w * 0.75, db.t + db.h * 0.95);
        x.moveTo(db.l + db.w * 0.5, db.t + db.h * 0.6); x.lineTo(db.l + db.w * 0.85, db.t + db.h * 0.52);
        if (nb) { x.moveTo(nb.l - 1, nb.t + nb.h * 0.3); x.lineTo(nb.l + nb.w * 0.55, nb.t + nb.h * 0.55); x.lineTo(nb.l + nb.w * 0.45, nb.t + nb.h * 0.9); }
        x.stroke();
      }
    }
    var I = mk._ice = {
      f: 0, k: 0,
      set: function (k2) { k2 = cl(k2, 0, 1); I.k = k2; I.f = k2 * FMAX; mk.classList.toggle('is-icing', I.f > 0); mk.classList.toggle('is-frozen', k2 >= 1); draw(); },
      settle: function () {},
      /* melt: the ice cracks and fades in one move */
      fade: function (a, c2) { alpha = a; crack = c2 || 0; draw(); }
    };
    return I;
  }
  function marks(pid) { return $$('.r16-mk[data-pid="' + pid + '"]').filter(function (m) { return m.getClientRects().length; }); }
  function paintFrozen(root) {
    if (L4) { return; } /* the lock's ice is the drop's own (16e) */
    $$('.r16-mk.is-frozen', root || document).forEach(function (mk) { if (mk._ice) { return; } var I = MiniIce(mk); if (I) { I.set(1, true); } });
  }
  function setLines() {
    D.pools.forEach(function (p) { $$('[data-mkline="' + p.id + '"]').forEach(function (l) { var t = lineFor(p.id); l.textContent = t; l.hidden = !t; }); });
    $$('.r16-mk--card').forEach(function (mk) { var pid = mk.getAttribute('data-pid'); if (STK[pid].state === 'ok' || STK[pid].state === 'risk') { var t = document.createElement('span'); t.innerHTML = markHTML(pid, 'card'); if (t.firstChild.outerHTML !== mk.outerHTML) { mk.replaceWith(t.firstChild); } } });
    if (IN_POOL) { paintMeta(); }
    if (OPT === '2') { homeMarks(); }
  }
  /* freeze: a missed week. The warning comes first ("Ends tonight"), then the week passes and the ice grows over the mark */
  function freeze(pid, instant) {
    pid = pid || 'fd'; var s = STK[pid]; if (s.state === 'frozen') { return; }
    var go = function () {
      s.state = 'frozen'; repaintMarks(pid); setLines();
      /* the lock: the whole Pool page ices over with it (r16c.js: its cracks carry the sounds and the haptics) */
      var PI0 = L4 ? iceUp(pid, instant) : null; if (L4 && !PI0) { iceLater(); }
      var ms = marks(pid);
      ms.forEach(function (mk) {
        if (L4) { if (instant || calm) { iceDrop(mk, 1); return; } iceDrop(mk, 0); tween(0.95, function (k) { iceDrop(mk, k); }, null, function (u) { return 1 - Math.pow(1 - u, 1.6); }); return; }
        mk.classList.remove('is-frozen'); var I = MiniIce(mk); if (!I) { mk.classList.add('is-frozen'); return; }
        if (instant || calm) { I.set(1, true); return; }
        var last = 0; tween(0.95, function (k) { I.set(k); if (!PI0 && k - last > 0.2 && k < 0.98) { last = k; tick(false, 'ice'); } }, function () { if (!PI0) { thump('frozen'); } I.settle(); }, function (u) { return 1 - Math.pow(1 - u, 1.6); });
      });
      if (OPT !== '3') { chatFrozen(pid, instant); }
    };
    if (instant || still) { go(); return; }
    s.state = 'risk'; repaintMarks(pid); setLines(); wait(calm ? 400 : 1300, go);
  }
  /* thaw: one add from anyone. The ice melts from the middle out (a soft haptic) and the streak carries on: this week counts, 7 becomes 8 */
  function thaw(pid, who) {
    pid = pid || 'fd'; var s = STK[pid]; if (s.state !== 'frozen') { return; }
    if (L4) { thawLock(pid, who || 'you'); return; }
    var done = function () { s.state = 'ok'; s.n += 1; repaintMarks(pid); setLines(); tick(false, 'thawed'); };
    var ms = marks(pid); if (!ms.length || calm) { done(); return; }
    ms.forEach(function (mk, i) { var I = MiniIce(mk); if (!I) { return; } tween(0.7, function (k) { I.set(1 - k); }, i ? null : function () { done(); }, easeIO); });
    if (!ms.some(function (mk) { return mk._ice; })) { done(); }
  }
  /* melt: a second missed week (fix 3). In one move the ice cracks and fades while the drop empties under it; the line says "Melted" as
     the drain starts; then the number is 0 (no rolling digits) and a firm haptic */
  function melt(pid) {
    if (L4) { return; } /* the lock: a streak is never lost */
    pid = pid || 'fd'; var s = STK[pid]; if (s.state !== 'frozen') { return; }
    var ms = marks(pid);
    s.state = 'melted'; setLines();
    var fin = function () { repaintMarks(pid); setLines(); thump('melted'); if (OPT !== '3') { chatMelted(pid); } };
    if (!ms.length || calm) { fin(); return; }
    ms.forEach(function (mk, i) {
      var I = MiniIce(mk), lv = $('.r16-mk__v .r16-drop__lv', mk);
      tween(0.95, function (k) {
        if (I) { I.fade(1 - easeIO(cl((k - 0.12) / 0.88, 0, 1)), k < 0.12 ? k / 0.12 : 1 - (k - 0.12) / 0.88); }
        if (lv) { lv.setAttribute('y', (20 * easeIO(k)).toFixed(2)); }
        if (!i && Math.floor(k * 4) > Math.floor((k - 0.05) * 4)) { tick(false, 'drain'); }
      }, i ? null : fin, function (u) { return u; });
    });
  }
  /* the lock's thaw (the melt variant's middle he liked): any moment from anyone. On the Pool page the ice melts slowly from the middle out,
     drips run down the frost, the water breaks free with a soft crack and a little wave; the mark's ice melts as it ends; this week counts
     (7 becomes 8) and the Pool's chat says who thawed it. Never lost, never a melt to zero. */
  function thawLock(pid, who) {
    var s = STK[pid], P = pageIce(pid), ms = marks(pid), fired = false;
    var meltMarks = function () { ms.forEach(function (mk) { tween(calm ? 0 : 0.7, function (k) { iceDrop(mk, 1 - k); }, null, easeIO); }); };
    var done = function () { if (fired) { return; } fired = true; s.state = 'ok'; s.n += 1; repaintMarks(pid); setLines(); chatBack(pid, who); if (!P) { tick(false, 'thawed'); } };
    if (P) { if (!calm) { wait(1500, meltMarks); } else { meltMarks(); } P.thaw(done); return; }
    meltMarks(); wait(calm ? 0 : 760, done);
  }
  /* the lock: build the ice on the Pool page that's showing (this example: Friday dinners). Nothing in the header moves (no layout shift);
     the trust line rides in the chat's frozen row ("Your money and cards work as normal."), so nobody reads the ice as their money locked */
  var PICE = null;
  function pageIce(pid) { return (pid || 'fd') === 'fd' && PICE && PICE.alive() ? PICE : null; }
  function iceUp(pid, instant) {
    var pg = sec('pool'); if (!L4 || pid !== 'fd' || !pg || pg.hidden || S.screen !== 'pool' || S.pool !== pid || !window.R16C) { return null; }
    if (pageIce(pid)) { return PICE; }
    var I = window.R16C.PageIce(pg, { KT: KT, tick: tick, thump: thump, calm: calm, still: still, sky3: hx(cssv('--color-sky-3') || '#DDF4FF'), sky2: hx(cssv('--color-sky-2') || '#A9E4FF'), seed: 20261216 });
    if (!I) { return null; }
    PICE = I; I.freeze(null, !!instant);
    return I;
  }
  /* a Pool page rendered while its streak is frozen comes up iced (its water sized first) */
  function iceLater(n) {
    requestAnimationFrame(function () { if (STK.fd.state !== 'frozen' || pageIce('fd')) { return; } if (!iceUp('fd', true) && (n || 0) < 40) { iceLater((n || 0) + 1); } });
  }
  function repaintMarks(pid) {
    $$('.r16-mk[data-pid="' + pid + '"]').forEach(function (mk) { var c = mk.className.match(/r16-mk--(\w+)/), t = document.createElement('span'); t.innerHTML = markHTML(pid, c ? c[1] : 'row'); mk.replaceWith(t.firstChild); });
    requestAnimationFrame(function () { paintFrozen(); });
  }
  function chatMelted(pid) {
    if (!window.R13B) { return; }
    var P = D.pool(pid), h = '<div class="b-row b-rc r16-frow r16-frow--m" data-who="pool" data-g="0"><div class="b-rc__r"><span class="r16-frow__i" aria-hidden="true">' + dropSVG('is-empty') + '</span>' +
      '<span class="b-rc__t"><span class="b-rc__l">' + esc(P.name) + (/s$/.test(P.name) ? '’' : '’s') + ' streak melted.</span><span class="b-rc__s">Add anything to start again.</span></span></div></div>';
    if (S.screen === 'pool' && S.pool === pid) { window.R13B.push(pid, { k: 'html', h: h }, !calm); } else { X.chatList(pid).push({ k: 'html', h: h }); }
  }
  /* your friends see it too: one line in the Pool's chat (receipt-row style, no box) */
  function chatFrozen(pid, instant) {
    if (!window.R13B) { return; }
    var P = D.pool(pid), l1 = L4 ? LK.froze(P.name, STK[pid].n) : P.name + ' froze at ' + STK[pid].n + ' ' + weeksWord(STK[pid].n) + '.', l2 = L4 ? LK.trust : 'Add anything to thaw it.';
    var h = '<div class="b-row b-rc r16-frow" data-who="pool" data-g="0"><div class="b-rc__r"><span class="r16-frow__i" aria-hidden="true">' + dropSVG('is-iced', L4 ? 2 : 0) + '</span>' +
      '<span class="b-rc__t"><span class="b-rc__l">' + esc(l1) + '</span><span class="b-rc__s">' + esc(l2) + '</span></span></div></div>';
    if (S.screen === 'pool' && S.pool === pid) { window.R13B.push(pid, { k: 'html', h: h }, !instant && !calm); }
    else { X.chatList(pid).push({ k: 'html', h: h }); }
  }
  /* the lock: thawed, the chat says who did it and the run carries on (the drop in the Pool's colour on its light tint) */
  function chatBack(pid, who) {
    if (!window.R13B) { return; }
    var P = D.pool(pid), h = '<div class="b-row b-rc r16-frow r16-frow--ok" data-who="pool" data-g="0" style="--mk-c:' + (POOLC[pid] || POOLC.fd).top + '"><div class="b-rc__r"><span class="r16-frow__i" aria-hidden="true">' + dropSVG() + '</span>' +
      '<span class="b-rc__t"><span class="b-rc__l">' + esc(LK.back(P.name, STK[pid].n)) + '</span><span class="b-rc__s">' + esc(LK.by(who)) + '</span></span></div></div>';
    if (S.screen === 'pool' && S.pool === pid) { window.R13B.push(pid, { k: 'html', h: h }, !calm); } else { X.chatList(pid).push({ k: 'html', h: h }); }
  }
  /* the lock: a friend shares a photo moment (no money in it): any moment from anyone thaws a frozen streak */
  function shareMoment(who, pid) {
    pid = pid || 'fd'; who = who || 'leo';
    var F0 = D.people[who], h = '<div class="b-row b-pm r16-share" data-who="' + who + '" data-g="0"><div class="b-rc__r b-pm__h"><img class="b-rc__f b-face" src="' + F0.face + '" alt="' + esc(F0.name) + '" draggable="false">' +
      '<span class="b-rc__t"><span class="b-rc__l"><b>' + esc(F0.name) + '</b> shared a photo</span><span class="b-rc__s">Just now</span></span></div>' +
      '<div class="b-ph"><img src="' + D.photos.laugh + '" alt="' + esc(F0.name) + '’s photo" draggable="false"></div><div class="b-pm__f"><div class="b-pm__t"><p class="b-pm__c">thursday warm-up</p></div></div></div>';
    if (S.screen === 'pool' && S.pool === pid && window.R13B) { window.R13B.push(pid, { k: 'html', h: h }, !calm); } else { X.chatList(pid).push({ k: 'html', h: h }); }
    if (STK[pid].state === 'frozen') { wait(calm ? 200 : 1100, function () { thaw(pid, F0.name); }); }
  }

  /* =====================================================================================================================================
     5 · The path on You (Pool's own version of Duolingo's path [a13f2a69]): one vertical path of unlocks that the water fills from the bottom;
     your level is the water's surface. Reached unlocks sit under the water in full colour; the next sits just above the surface (Burger King's
     next unlock first); the rest above as quiet outlines (Apple Fitness [eb8d00f1]). The axis is moments you're part of. Fix 4: no column of
     bare numbers (they read as prices); each row's second line says it, and rows that share a count are one row.
     ===================================================================================================================================== */
  var PI = {
    star: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.5l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>',
    card: '<rect x="3" y="6" width="18" height="12.5" rx="3"/><path d="M3 15c3.2-2.6 6.2-2.6 9 0s5.8 2.6 9 0"/>',
    app: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M12 7.6c1.4 2.2 3 3.4 3 5.4a3 3 0 0 1-6 0c0-2 1.6-3.2 3-5.4z"/>',
    ticket: '<path d="M4 7.5h16v3a1.8 1.8 0 0 0 0 3.6v3H4v-3a1.8 1.8 0 0 0 0-3.6z"/><path d="M14.5 7.5v9.6" stroke-dasharray="1.6 1.8"/>',
    tee: '<path d="M9 4.5c.6 1.3 1.6 2 3 2s2.4-.7 3-2l4.5 2.2-1.8 3.8-1.9-.8V19.5H8.2V9.7l-1.9.8L4.5 6.7z"/>',
    vote: '<path d="M5 12.5l4.3 4.3L19 7.2"/><rect x="3" y="3" width="18" height="18" rx="4.5"/>'
  };
  function pi(n) { return '<svg class="r16-pi" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + PI[n] + '</svg>'; }
  /* one row per count: at 50 Full Drippy and a new look, at 60 an app icon and a new look (the water reaches them together) */
  var FIXED = [
    { at: 0, t: 'Founding badge', ic: 'star' }, { at: 25, t: 'Custom card looks', ic: 'card' },
    { at: 50, t: 'Full Drippy and a new look', img: 'img/drippy-die.png' }, { at: 60, t: 'A Pool app icon and a new look', ic: 'app' },
    { at: 75, t: 'Members-only events', ic: 'ticket' }, { at: 100, t: 'Pool Club tee', ic: 'tee' }, { at: 150, t: 'A say in what’s next', ic: 'vote' }
  ];
  var LOOKAT = { 10: 'fizz', 20: 'tide', 30: 'deep', 40: ON_YOU ? null : 'clear' };
  /* option 1 (fix pass 2): looks come from each Pool, so the path shows only your personal unlocks, and You has a row per Pool for its next look */
  var PERSONAL = { 0: 'Founding badge', 50: 'Full Drippy', 60: 'A Pool app icon', 75: 'Members-only events', 100: 'Pool Club tee', 150: 'A say in what’s next' };
  var POOLNEXT = { st: 6, ap: 9, bd: 3 };
  function nodes() {
    var out = FIXED.filter(function (f) { return OPT !== '1' || PERSONAL[f.at]; }).map(function (f) { return { at: f.at, k: 'fixed', f: OPT === '1' ? { at: f.at, t: PERSONAL[f.at], ic: f.ic, img: f.img } : f }; });
    if (OPT !== '1') { [10, 20, 30, 40].forEach(function (a) { out.push({ at: a, k: 'look' }); }); }
    out.sort(function (a, b) { return b.at - a.at; }); /* far at the top */
    return out;
  }
  var ROW = 84; /* fix pass 2: wider gutters, so the surface and its count rest between rows */
  function nextNode() { var n = nodes().slice().reverse(); for (var i = 0; i < n.length; i++) { if (n[i].at > ST.moments) { return n[i]; } } return null; }
  function same(a, b) { return !!a && !!b && a.at === b.at && a.k === b.k; }
  function togo(n) { var m = n.at - ST.moments; return m + (m === 1 ? ' moment' : ' moments') + ' to go'; }
  /* the lock (his note: "just circles and a thin line between them, like progress ... more premier"; the R12-era You, review/c-you-before):
     reached, a filled ink circle with a white check; the next, a ring with its progress (from the last count to its own); ahead, a quiet
     outline. No icons; Drippy's face only in the Full Drippy circle. A sealed look waiting is a circle with the white cover and its curl, the
     Pool's colour as its rim. */
  var CHECK = '<svg class="r16-cn__k" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 8.4l2.6 2.6L12 5.6"/></svg>', RC = 2 * Math.PI * 20.5;
  function prevAt(n) { var v = nodes().map(function (q) { return q.at; }).filter(function (a) { return a < n.at; }); return v.length ? Math.max.apply(null, v) : 0; }
  function ringHTML(p) { return '<svg class="r16-ring" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><circle class="r16-ring__t" cx="22" cy="22" r="20.5"/><circle class="r16-ring__a" cx="22" cy="22" r="20.5" style="stroke-dasharray:' + RC.toFixed(2) + ';stroke-dashoffset:' + (RC * (1 - p)).toFixed(2) + '"/></svg>'; }
  function circleHTML(n, reached, isNext) {
    var img = n.k === 'fixed' && n.f.img ? '<img src="' + n.f.img + '" alt="" draggable="false">' : '';
    if (n.k === 'look' && reached && !LOOKAT[n.at]) { return sealedCardHTML('fd', 'r16-pw--dot', '', NM.unlock); }
    if (isNext) { var a0 = prevAt(n); return '<span class="r16-cn r16-cn--next' + (img ? ' r16-cn--img' : '') + '">' + ringHTML(cl((ST.moments - a0) / Math.max(1, n.at - a0), 0, 1)) + img + '</span>'; }
    if (reached) { return '<span class="r16-cn r16-cn--in' + (img ? ' r16-cn--img' : '') + '">' + (img ? ringHTML(1) + img : CHECK) + '</span>'; }
    return '<span class="r16-cn r16-cn--out' + (img ? ' r16-cn--img' : '') + '">' + img + '</span>';
  }
  function rowHTML(n, idx) {
    var reached = n.at <= ST.moments, nx = nextNode(), isNext = same(nx, n), cls = 'r16-row' + (reached ? ' is-in' : '') + (isNext ? ' is-next' : ''), node, t, s, tag = 'div', act = '';
    if (L4) {
      node = circleHTML(n, reached, isNext);
      if (n.k === 'fixed') { t = n.f.t; s = isNext ? togo(n) : reached ? 'Yours' : 'At ' + n.at + ' moments'; }
      else {
        var id4 = LOOKAT[n.at];
        if (reached && id4) { t = lk(id4).name; s = ST.on.fd === id4 ? 'Yours · on your Friday dinners card' : 'Yours'; }
        else if (reached) { t = NM.unlock; s = 'Ready to peel'; cls += ' is-sealed'; tag = 'button'; act = ' type="button" data-r16="opensealed"'; }
        else { t = NM.unlock; s = isNext ? togo(n) : 'At ' + n.at + ' moments'; }
      }
      return '<' + tag + act + ' class="' + cls + ' r16-row--c" data-at="' + n.at + '" data-i="' + idx + '">' + '<span class="r16-row__n">' + node + '</span><span class="r16-row__t"><b>' + esc(t) + '</b><span class="r16-row__s">' + esc(s) + '</span></span></' + tag + '>';
    }
    if (n.k === 'fixed') {
      var f = n.f;
      node = '<span class="r16-node' + (f.img ? ' r16-node--img' : '') + '">' + (f.img ? '<img src="' + f.img + '" alt="" draggable="false">' : pi(f.ic)) + '</span>';
      t = f.t; s = isNext ? togo(n) : reached ? 'Yours' : 'At ' + n.at + ' moments';
    } else {
      var id = LOOKAT[n.at];
      if (reached && id) { node = miniHTML('fd', 'r16-mc--node', lk(id).name, id); t = lk(id).name; s = 'Yours · on your Friday dinners card'; }
      else if (reached) {
        node = sealedCardHTML('fd', 'r16-pw--node', '', NM.unlock); t = NM.unlock;
        s = OPT === '3' ? 'Ready to peel' : OPT === '2' ? 'Waiting in your Wallet' : 'Waiting in Friday dinners';
        cls += ' is-sealed'; tag = 'button'; act = ' type="button" data-r16="opensealed"';
      } else { node = '<span class="r16-out r16-out--node" aria-hidden="true"><i></i></span>'; t = NM.unlock; s = isNext ? togo(n) : 'At ' + n.at + ' moments'; }
    }
    return '<' + tag + act + ' class="' + cls + '" data-at="' + n.at + '" data-i="' + idx + '">' + '<span class="r16-row__n">' + node + '</span><span class="r16-row__t"><b>' + esc(t) + '</b><span class="r16-row__s">' + esc(s) + '</span></span></' + tag + '>';
  }
  /* a streak row: the Pool's tile, its name with the mark beside it on the first line, the one quiet line under them spanning the row */
  function streakRowHTML(p) {
    var line = lineFor(p.id);
    return '<li><button type="button" class="r16-srow" data-r16="openpool" data-pid="' + p.id + '">' + tileOf(p) + '<span class="r16-srow__m"><span class="r16-srow__top"><b>' + esc(p.name) + '</b>' + markHTML(p.id, 'row') + '</span>' +
      '<span class="r16-srow__l" data-mkline="' + p.id + '"' + (line ? '' : ' hidden') + '>' + esc(line) + '</span></span></button></li>';
  }
  function tileOf(p) { var c = p.cover ? D.photos[p.cover] : null; return '<span class="r16-tile40" style="--c:' + (POOLC[p.id] || POOLC.fd).top + '">' + (c ? '<img src="' + c + '" alt="" draggable="false">' : '<span class="r16-tile40__k">' + K.faces(p.members.filter(function (m) { return m !== 'you'; }), '', 2) + '</span>') + '</span>'; }
  /* the lock: Your looks on You. The set (the six of the Summer set: yours live, tap one to wear it; the rest quiet outlines) and a seventh,
     always there: Your photo · always yours (a real file input: the iPhone photo picker) */
  var PHOTOI = '<svg class="r16-yp__i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.8 16.2l4.6-4.4 3.6 3.2 2.6-2.2 5.6 4.8"/><circle cx="15.6" cy="9.4" r="1.5"/></svg>';
  function looksHTML() {
    var tiles = LOOKS.map(function (L) {
      if (ST.own.indexOf(L.id) < 0) { return tileHTML(L, false); }
      var on = ST.on.fd === L.id;
      return '<li class="r16-tile is-own' + (on ? ' is-on' : '') + '" data-look-id="' + L.id + '"><button type="button" class="r16-tile__b" data-r16="wear" data-look="' + L.id + '" aria-pressed="' + on + '" aria-label="' + esc(L.name) + (on ? ', wearing' : ', wear it') + '">' +
        miniHTML('fd', 'r16-mc--tile', null, L.id) + '<span class="r16-tile__n" aria-hidden="true">' + esc(L.name) + '</span>' + (on ? '<span class="r16-tile__w" aria-hidden="true">Wearing</span>' : '') + '</button></li>';
    }).join('');
    /* lock fixes (16d): the fair line sits right under the six (so "One of these…" can't include Your photo); a hairline, then Your photo,
       its tile a real photo through the Pool's colour (the example until you pick one) */
    var on = ST.on.fd === 'photo';
    var photo = '<div class="r16-yp-w' + (on ? ' is-on' : '') + '"><label class="r16-yp">' + miniHTML('fd', 'r16-mc--tile', null, 'photo') + '<span class="r16-yp__t"><b>Your photo · always yours</b><span>' + (on ? 'Wearing' : 'Pick one from your photos') + '</span></span>' +
      '<input type="file" accept="image/*" class="r16-file" data-r16file aria-label="Your photo: pick one from your photos"></label></div>';
    return '<h2 class="r16-h r16-sh" id="r16lkh">Your looks</h2><div class="r16-set r16-set--you" id="r16looks"><p class="r16-plead r16-plead--set">Summer set. Tap one of yours to wear it on your Friday dinners card.</p>' +
      '<ul class="r16-grid" id="r16ygrid">' + tiles + '</ul><p class="r16-fair">' + esc(fairLine()) + '</p>' + photo + '</div>';
  }
  function paintLooks() {
    var box = $('#r16looks'); if (!box || !L4) { return; }
    var t = document.createElement('div'); t.innerHTML = looksHTML(); box.replaceWith(t.children[1]); liveAll($('#r16looks'));
  }
  function youHTML() {
    var ns = nodes();
    return '<div class="r16-ybar" id="r16ybar" aria-hidden="true"><span>' + esc(NM.place) + '</span></div>' +
      '<div class="k-scroll r16-yscroll" id="r16ysc" data-scroller><div class="r16-you">' +
      '<div class="r16-yhead"><h1 class="r16-title" id="r16yt">' + esc(NM.place) + '</h1><p class="r16-ylead">' + (L4 ? 'Moments you’re part of: photos, plans, votes, adds and spends. Each one counts the same.' : 'Moments you’re part of: adds, spends, photos and plans. A $5 add counts the same as $500.') + '</p></div>' +
      '<div class="r16-set__h r16-sh"><h2 class="r16-h">Streaks</h2><span class="r16-ex">Example</span></div>' + (L4 ? '<p class="r16-plead r16-plead--sk">A week counts when anyone in the Pool shares a moment.</p>' : '') + '<ul class="r16-srows">' + D.pools.map(streakRowHTML).join('') + '</ul>' +
      (L4 ? looksHTML() + '<h2 class="r16-h r16-sh">Your path</h2><p class="r16-plead r16-plead--path">Moments with your Pools count for everyone in them.</p>' : '') +
      (OPT === '1' ? '<h2 class="r16-h r16-sh">New looks</h2><ul class="r16-srows">' + D.pools.map(function (p) { var n = p.id === 'fd' ? ST.poolNext : POOLNEXT[p.id];
        return '<li><button type="button" class="r16-srow" data-r16="openpool" data-pid="' + p.id + '">' + tileOf(p) + '<span class="r16-srow__m"><span class="r16-srow__top"><b>' + esc(p.name) + '</b></span><span class="r16-srow__l r16-srow__x">' + n + (n === 1 ? ' moment' : ' moments') + ' to a new look</span></span></button></li>'; }).join('') + '</ul>' : '') +
      '<div class="r16-path' + (L4 ? ' r16-path--c' : '') + '" id="r16path" style="--n:' + ns.length + '"><span class="r16-spine" aria-hidden="true"></span>' + (L4 ? spineIn(ns) : '') + '<div class="r16-sea" id="r16sea"></div>' +
      '<span class="r16-lvl" id="r16lvl" aria-hidden="true"><span id="r16lvn">' + ST.moments + '</span> moments</span>' +
      '<p class="p8-sr">You’re at ' + ST.moments + ' moments.</p><ol class="r16-rows">' + ns.map(function (n, i) { return '<li>' + rowHTML(n, i) + '</li>'; }).join('') + '</ol>' +
      '<p class="r16-pfoot">' + esc(NM.cap) + '</p></div></div></div><div class="r16-yfloor" id="r16floor" aria-hidden="true"></div>';
  }
  /* the lock: the reached part of the line in ink, from the first count to the last one reached */
  function spineIn(ns) {
    var top = null; ns.forEach(function (n, i) { if (n.at <= ST.moments && top === null) { top = i; } });
    if (top === null) { return ''; }
    return '<span class="r16-spine__in" aria-hidden="true" style="top:' + (top * ROW + ROW / 2) + 'px;height:' + ((ns.length - 1 - top) * ROW) + 'px"></span>';
  }
  /* the words' band of each row (pt from the path's top), and where the count sits: in the gutter under the surface, or over it if a row's
     words are there */
  function bands() { return nodes().map(function (n, i) { var c = i * ROW + ROW / 2; return [c - 20, c + 20]; }); }
  function placeLvl(lv, y) {
    var over = function (a) { return bands().reduce(function (m, b) { return Math.max(m, Math.min(a[1], b[1]) - Math.max(a[0], b[0])); }, 0); };
    var below = [y + 2, y + 24], above = [y - 24, y - 2];
    lv.style.top = (over(below) <= over(above) ? y + 2 : y - 24) + 'px';
  }
  function SEACOL() { var a = cssv('--color-sky-2') || '#a9e4ff'; return { top: a, deep: mix(a, cssv('--color-sky') || '#86cbeb', 0.3) }; }
  function paintFloor() {
    var s = sec('you'), fl = $('#r16floor', s), sc = $('#r16ysc', s), path = $('#r16path', s); if (!fl || !sc || !path || !YOU.F) { return; }
    var F = YOU.F, yS = path.offsetTop + (YOU.H - F.lv), yB = sc.scrollTop + sc.clientHeight, c = SEACOL(), seaTop = path.offsetTop + YOU.top, seaBot = path.offsetTop + YOU.H;
    if (yB <= yS) { fl.style.background = ''; fl.classList.remove('is-wet'); return; }
    var k = cl((yB - (yS - 4)) / Math.max(1, seaBot - (yS - 4)), 0, 1);
    fl.style.background = mix(c.top, c.deep, k); fl.classList.add('is-wet');
  }
  /* the level (pt from the top of the path) for a count of moments. At rest the surface never sits across a row's words: at a node's own count
     it rests just above that node's words; between two counts it moves from there to just under the words of the next node, so 46 sits in
     the gap under "Full Drippy and a new look · 4 moments to go" (Burger King's next unlock first) */
  function centers(v) { var ns = nodes(); return ns.map(function (n, i) { return n.at === v ? i * ROW + ROW / 2 : null; }).filter(function (y) { return y !== null; }); }
  var CLR = 26; /* half a row's words (36) plus 8 */
  function levelY(m) {
    var vals = nodes().map(function (n) { return n.at; }).sort(function (a, b) { return a - b; });
    var lo = null, hi = null; vals.forEach(function (v) { if (v <= m) { lo = v; } else if (hi === null) { hi = v; } });
    if (lo === null) { return Math.max.apply(null, centers(vals[0])) + ROW / 2; }
    var y0 = Math.min.apply(null, centers(lo)) - CLR; if (m === lo || hi === null) { return y0; }
    var y1 = Math.max.apply(null, centers(hi)) + CLR;
    return y0 + (y1 - y0) * (m - lo) / (hi - lo);
  }
  var YOU = { F: null, m: 46 };
  function renderYou(keep) {
    if (!init()) { return; }
    var s = sec('you'), sc0 = keep && $('#r16ysc', s) ? $('#r16ysc', s).scrollTop : null;
    s.classList.add('r16-yous'); s.innerHTML = youHTML(); if (window.C20) { window.C20.you(s, keep); } YOU.m = ST.moments;
    var sc = $('#r16ysc', s), path = $('#r16path', s), sea = $('#r16sea', s), bar = $('#r16ybar', s);
    liveAll(s); restCovers(s); paintFrozen(s);
    var tb = document.getElementById('tabbar'), sr = s.getBoundingClientRect(), tr = tb ? tb.getBoundingClientRect() : null;
    var floorH = tr && tr.height ? Math.max(0, Math.round(sr.bottom - tr.top + 8)) : 0; s.style.setProperty('--r16-floor', floorH + 'px');
    var y = levelY(ST.moments), H = path.offsetHeight, top = y - 60;
    /* room under the surface, so the list can open with it a third up from the bottom */
    var vh0 = sc.clientHeight || innerHeight, need = vh0 / 3 - (H - y) + 8; if (need > 0) { path.style.paddingBottom = 'calc(var(--spacing-xl) + ' + Math.ceil(need) + 'px)'; H = path.offsetHeight; }
    sea.style.top = top + 'px'; sea.style.height = Math.max(120, H - top) + 'px';
    var lv = $('#r16lvl', s); placeLvl(lv, y);
    var sc0c = SEACOL();
    YOU.F = KT.Fluid(sea, { color: sc0c.top, deep: sc0c.deep, line: 'rgba(255,255,255,.75)', lineW: 1.4, c: 300, damp: 0.6, tiltK: 0.35, depth: H - y, swell: 2.6, swellS: 0.4, men: 0 });
    YOU.sea = sea; YOU.path = path; YOU.top = top; YOU.H = H;
    sc.addEventListener('scroll', paintFloor, { passive: true });
    var fk = 0; KT.anim(function () { if (!sea.isConnected) { return false; } if (++fk % 6 === 0) { paintFloor(); } return true; });
    /* opens scrolled so the surface sits a third up from the bottom of the screen */
    var vh = sc.clientHeight || innerHeight, at = path.offsetTop + y - vh * 2 / 3;
    sc.scrollTop = sc0 != null ? sc0 : window.C20 && window.C20.top() ? 0 : Math.max(0, at);
    /* lock fixes (16d): under the collapsed title the list fades out over 8pt (the R15 header rule), so nothing reads through its blur */
    var hd = $('#r16yt', s), onS = function () { var past = sc.scrollTop > (hd.offsetTop + hd.offsetHeight - 8); bar.classList.toggle('is-on', past); sc.classList.toggle('r16-under', past); };
    sc.addEventListener('scroll', onS, { passive: true }); onS();
    requestAnimationFrame(function () { restCovers(s); paintFrozen(s); paintFloor(); });
  }
  /* near the line (fix pass 2): coming back to You, the surface rises the last moments in the gutter under the next row, never across its
     words: ticks closing in (every 10%, every 3% from 75%, doubles in the last 8%), the count riding with the surface (47, 48, 49) and the
     row counting down (3, 2, 1 moments to go). At the row's line the water crosses its words in one frame with a thump, settles in the gutter
     above with one slosh, and the row says "Yours" (the R15 rule: the line holds at a word's edge and crosses in a single frame). */
  function rise(to) {
    if (!YOU.F || !init()) { return; }
    var s = sec('you'), path = $('#r16path', s), F = YOU.F, m0 = ST.moments, nx = nextNode(), m1 = to || (nx ? nx.at : m0 + 4), H = path.offsetHeight, B = Build('rise');
    var lv = $('#r16lvl', s), num = $('#r16lvn', s), rows = $$('.r16-row', s), row = $('.r16-row.is-next', s), cap = row && $('.r16-row__s', row);
    /* the lock: the next circle's ring fills with the water, closing as the line is crossed */
    var ring = row && $('.r16-ring__a', row), ra0 = nx ? prevAt(nx) : m0, setRing = function (m) { if (ring) { ring.style.strokeDashoffset = (RC * (1 - cl((m - ra0) / Math.max(1, m1 - ra0), 0, 1))).toFixed(2); } };
    var cN = Math.max.apply(null, centers(m1)), y0 = levelY(m0), yHold = cN + 23, y1 = levelY(m1), shown = m1 - m0, cnt = m0;
    var setY = function (y) { F.depth(H - y, 60); placeLvl(lv, y); rows.forEach(function (r) { var c = +r.getAttribute('data-i') * ROW + ROW / 2; if (c >= y - 0.5 && !r.classList.contains('is-in')) { r.classList.add('is-in', 'is-reach'); } }); };
    var end = function () { ST.moments = m1; num.textContent = m1; if (cap) { cap.textContent = 'Yours'; } if (row) { row.classList.remove('is-next'); } };
    if (calm) { setY(y1); end(); thump('rise-thump'); wait(600, function () { renderYou(true); }); return; }
    var t = 0, dur = 2.0;
    KT.anim(function (dt) {
      t += dt; var p = Math.min(1, t / dur), e = 1 - Math.pow(1 - p, 1.25);
      setY(y0 + (yHold - y0) * e); B.feed(e - 1e-6); setRing(m0 + (m1 - m0) * e * 0.985);
      var m = Math.min(m1 - 1, Math.floor(m0 + (m1 - m0) * e + 1e-6)); if (m !== cnt) { cnt = m; num.textContent = m; }
      var left = Math.max(1, m1 - m); if (left !== shown && p < 1) { shown = left; if (cap) { cap.textContent = left + (left === 1 ? ' moment' : ' moments') + ' to go'; } }
      if (p < 1) { return true; }
      end(); thump('rise-thump'); setRing(m1); F.lv = H - (cN - 23); F.tg = F.lv; setY(cN - 23); F.shove(-50);
      KT.spring({ x0: cN - 23, x1: y1, k: 120, c: 22, eps: 0.2, veps: 3, set: function (y) { setY(Math.min(y, cN - 23)); }, done: function () { wait(900, function () { renderYou(true); }); } });
      return false;
    });
  }

  /* ---------- Option 3: one sun dot on the You tab when something's ready (a 1px ink 12% rim, so it reads on white) ---------- */
  function paintDot() {
    var t = $('#tabbar [data-tab="you"]'); if (!t) { return; }
    var on = ON_YOU && ST.sealed40, d = $('.r16-dot', t);
    if (on && !d) { t.insertAdjacentHTML('beforeend', '<i class="r16-dot" aria-hidden="true"></i><span class="p8-sr r16-dot-sr">, a new look is ready</span>'); }
    if (!on && d) { d.remove(); var sr = $('.r16-dot-sr', t); if (sr) { sr.remove(); } }
  }

  /* =====================================================================================================================================
     Option 1 · In the Pool: earned together. Fix 8: the header keeps three lines under the bar: the Pool's name with its streak beside it
     (Snapchat), the balance, one meta line. Progress joins the meta line only when it's 3 or fewer moments away; a warning or a frozen
     streak takes the meta line's place while it lasts. The sealed look arrives as a moment in the chat; anyone opens it for everyone. Fill
     the card says when your add is the one that opens it ("This add opens a new look"), and its closing-in ticks get the doubles.
     ===================================================================================================================================== */
  function nextLine() { return ST.poolNext === 1 ? '1 moment to a new look' : ST.poolNext + ' moments to a new look'; }
  /* the meta line (fix pass 2): the mark first ("7 weeks"), then a state, the progress (3 or fewer moments away) or who has added, then
     "Example". The plan stays in the chat. At 0 the mark goes (a grey 0 reads as a pill). */
  function paintMeta() {
    var c1 = $('#s-pool .r16-c1'), c2 = $('#s-pool .r16-c2'), m = $('#r16meta'), mw = $('#s-pool .r16-mkw'); if (!m) { return; }
    var st = STK.fd.state, on = linePid() === 'fd', prog = ST.poolNext <= 3 ? nextLine() : '';
    var w = !on ? '' : L4 ? (st === 'risk' ? LK.risk : st === 'frozen' ? LK.frozenMeta : '') :
      st === 'risk' ? 'add anything to keep it' : st === 'frozen' ? (MODE === 'melt' ? 'Frozen · add anything or it melts' : 'Frozen · add anything to thaw it') : st === 'melted' ? 'Melted · add anything to start again' : '';
    if (mw) { mw.hidden = st === 'melted'; }
    c1.hidden = !!(w || prog); c2.hidden = true;
    m.textContent = w ? w + ' · ' : prog ? prog + ' · ' : '';
    /* the lock: "a photo or a plan keeps it" only if the line still fits on one line inside the page margins */
    if (L4 && w === LK.risk) { var ln = m.closest('.b-cline'), pw = (sec('pool') && sec('pool').clientWidth) || innerWidth; if (ln && ln.getBoundingClientRect().width > pw - 40) { m.textContent = LK.riskShort + ' · '; } }
  }
  function decoPool() {
    if (!IN_POOL) { return; }
    var h = $('#s-pool #bhead'); if (!h || h._r16) { return; }
    if (S.pool !== 'fd') { return; }
    h._r16 = 1;
    var nm = $('.b-name', h), cl2 = $('.b-cline', h);
    if (cl2 && !$('#r16meta', cl2)) {
      var cnt = $('#bcnt', cl2), pl = $('#bplan', cl2);
      cl2.innerHTML = '<span class="r16-mkw">' + markHTML('fd', 'meta') + ' · </span><span class="r16-c1"><span id="bcnt">' + (cnt ? cnt.innerHTML : '') + '</span> · </span><span class="r16-c2" hidden><span id="bplan">' + (pl ? pl.innerHTML : '') + '</span> · </span><span id="r16meta"></span>Example';
    }
    if (L4 && STK.fd.state === 'frozen') { iceLater(); }
    paintMeta();
    requestAnimationFrame(function () { paintFrozen(h); });
  }
  /* the sealed moment: the Pool's covered card under the white cover at the photo-moment width, its corner turned up (fix 5) */
  function sealedHTML() {
    var c = ST.chatSealed, L = c && c.look ? lk(c.look) : null;
    var obj = L ? miniHTML('fd', 'r16-mc--moment', L.name, L.id) : sealedCardHTML('fd', 'r16-pw--moment');
    var who = c && c.opened ? (c.by === 'you' ? 'You' : D.people[c.by].name) + ' opened it · ' + L.name : 'Anyone can open it';
    return '<div class="b-row b-pm r16-sm" data-who="pool" data-g="0" id="r16sm">' + (L ? '<div class="r16-sm__o">' + obj + '</div>' : '<button type="button" class="r16-sm__o" data-r16="opensealed" aria-label="Open the new look for Friday dinners">' + obj + '</button>') +
      '<div class="b-pm__f"><div class="b-pm__t"><p class="b-pm__c">Friday dinners unlocked a new look</p><p class="b-pm__n">' + esc(who) + '</p></div></div></div>';
  }
  function pushSealed(anim) {
    ST.chatSealed = { opened: false, by: null, look: null };
    var it = { k: 'html', h: sealedHTML(), r16: 'sealed' };
    if (S.screen === 'pool' && S.pool === 'fd' && window.R13B) { window.R13B.push('fd', it, anim && !calm); } else { X.chatList('fd').push(it); }
    ST.poolNext = 10; paintMeta();
    var sm = $('#r16sm'); if (sm) { restCovers(sm); }
    if (anim && !calm) { thump('sealed'); }
  }
  function refreshSealedMoment() {
    var l = X.chatList('fd'), h = sealedHTML(); l.forEach(function (it) { if (it.r16 === 'sealed') { it.h = h; } });
    var el = $('#r16sm'); if (el) { el.outerHTML = h; liveAll($('#r16sm')); restCovers($('#r16sm')); }
  }
  /* Fill the card: your add is the one that crosses the line */
  function decoFill() {
    if (!IN_POOL || ST.poolNext !== 1) { return; }
    var c = $('#r14card'); if (!c || c._r16) { return; }
    var pid = S.add && S.add.pid ? S.add.pid : (S.pool || 'fd'); if (pid !== 'fd') { return; }
    c._r16 = 1;
    var a = $('.r14-amt', c); if (a) { a.insertAdjacentHTML('beforeend', '<span class="r16-opens">This add opens a new look</span>'); }
    var tries = 0; (function arm() { var C = window.R14.card && window.R14.card(); if (C) { C.dbl = true; } else if (tries++ < 30) { requestAnimationFrame(arm); } })();
  }
  /* an add lands: it counts as a moment; in a frozen Pool it thaws the streak; in option 1 the add that crosses the line opens the look */
  var LASTN = null;
  function watchAdds() {
    setInterval(function () {
      if (!ready || LASTN === S.n) { return; }
      var was = LASTN; LASTN = S.n; if (was === null) { return; }
      var m = S.mine && S.mine[0]; if (!m || m.pool == null) { return; }
      wait(calm ? 300 : 2600, function () {
        if (STK[m.pool] && STK[m.pool].state === 'frozen') { thaw(m.pool, 'you'); }
        if (IN_POOL && m.pool === 'fd' && ST.poolNext === 1) { pushSealed(true); }
      });
    }, 250);
  }

  /* =====================================================================================================================================
     Option 2 · In your Wallet: yours to wear. A sealed pass at the back of your Wallet stack, like a new pass in Apple Wallet (fix 12): the
     neutral covered card under the white cover, only its top edge showing, its top corner turned up so the card under it shows, "4 moments
     to your next Drip" on it. It rises a little with each moment; ready, it reads "Ready to peel". Tap it: which card first, then the peel
     happens on that card. The streak sits beside each Pool's name on its card label with its unit (fix 9). Home is locked (R11).
     ===================================================================================================================================== */
  /* fix pass 2: only 14–16pt of the pass's top edge shows, above the stack, so nothing on Home moves */
  function peek() { return ST.wallet.ready ? 16 : 15 + (4 - Math.min(4, ST.wallet.toGo)) * 0.25; }
  function walletText() { return ST.wallet.ready ? 'Ready to peel' : NM.next(ST.wallet.toGo); }
  function passHTML() {
    return '<button type="button" class="r16-wpass' + (ST.wallet.ready ? ' is-ready' : '') + '" data-r16="wallet" aria-label="' + esc(NM.unlock + '. ' + walletText()) + '">' +
      sealedCardHTML('fd', 'r16-pw--pass', '<span class="r16-wpass__t">' + esc(walletText()) + '</span>') + '</button>';
  }
  function decoHome(force) {
    var w = $('#s-home .p11-wallet'); if (!w) { return; }
    if (OPT === '2') {
      var sc = $('.r16-wpass', w);
      if (!sc || force) { if (sc) { sc.remove(); } w.insertAdjacentHTML('afterbegin', passHTML()); requestAnimationFrame(function () { restCovers(w); }); }
      w.style.setProperty('--r16-peek', peek() + 'px'); w.classList.add('r16-wl');
      homeMarks();
    }
  }
  /* the streak on the front card's label, and on another card only while its line shows (ending, frozen, melted) (fix pass 2) */
  function homeMarks() {
    var w = $('#s-home .p11-wallet'); if (!w || OPT !== '2') { return; }
    $$(':scope > .k-card[data-pid]', w).forEach(function (c) {
      var pid = c.getAttribute('data-pid'), want = c.classList.contains('p10-wfront') || linePid() === pid, mk = c.querySelector('.r16-mk');
      if (!want) { if (mk) { mk.remove(); } return; }
      var nmEl = c.querySelector(':scope .p11-wrow > b, :scope .k-card__name'); if (!nmEl || mk) { return; }
      nmEl.insertAdjacentHTML('afterend', markHTML(pid, 'card'));
    });
    requestAnimationFrame(function () { paintFrozen(w); });
  }
  /* the pass rises a little with each moment (&r16=sealed): 4, 3, 2, 1, then Ready to peel */
  function walletRise() {
    if (OPT !== '2') { return; }
    var step = function () {
      if (ST.wallet.toGo <= 1) { ST.wallet = { toGo: 0, ready: true }; ST.moments += 1; repaintWallet(true); thump('ready'); return; }
      ST.wallet.toGo -= 1; ST.moments += 1; repaintWallet(); tick(false, 'rise');
      wait(calm ? 200 : 700, step);
    };
    wait(calm ? 200 : 900, step);
  }
  function repaintWallet(ready2) {
    var w = $('#s-home .p11-wallet'), sc = w && $('.r16-wpass', w); if (!sc) { return; }
    var from = parseFloat(getComputedStyle(w).getPropertyValue('--r16-peek')) || 46, to = peek();
    $('.r16-wpass__t', sc).textContent = walletText(); sc.setAttribute('aria-label', NM.unlock + '. ' + walletText()); sc.classList.toggle('is-ready', !!ready2 || ST.wallet.ready);
    if (calm) { w.style.setProperty('--r16-peek', to + 'px'); return; }
    KT.spring({ x0: from, x1: to, k: 260, c: 22, eps: 0.1, veps: 2, set: function (v) { w.style.setProperty('--r16-peek', v.toFixed(2) + 'px'); } });
  }

  /* =====================================================================================================================================
     The card screen (R15, locked): the look you put on is on your card from then
     ===================================================================================================================================== */
  function decoCard() {
    var SH = window.R15.sheet && window.R15.sheet(), MY = window.R15.card && window.R15.card(); if (!SH || !MY || MY._r16 || !ST.on.fd) { return; }
    MY._r16 = Look(MY.el, ST.on.fd, { C: MY, mask: MY.words, src: ST.on.fd === 'photo' ? ST.photo : null });
  }

  /* =====================================================================================================================================
     Wiring: the app renders its screens; Round 16 decorates them as they appear (a MutationObserver, before paint)
     ===================================================================================================================================== */
  function decorate() {
    if (!init()) { return; }
    var you = sec('you'); if (you && !you.hidden && !$('#r16path', you) && $('.p8-meh, .k-scroll', you)) { renderYou(); }
    decoHome(); decoPool(); decoFill(); decoCard(); paintDot();
    var sm = $('#r16sm'); if (sm) { liveAll(sm); restCovers(sm); }
    var hm = sec('home'); if (hm && !hm.hidden) { restCovers(hm); }
  }
  /* the app's URL rewrite keeps our parameters */
  function keepParams() {
    if (!K || K._r16) { return; } K._r16 = 1; var at = K.at;
    K.at = function (s) {
      try { var u = new URL(location.href); ['name', 'streak'].forEach(function (k) { if (qs.get(k)) { u.searchParams.set(k, qs.get(k)); } }); if (qs.get('v')) { u.searchParams.set('v', qs.get('v')); } history.replaceState(null, '', u.pathname + u.search); } catch (e) {}
      return at.apply(this, arguments);
    };
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest || !init()) { return; }
    /* R17 fix: <html> carries data-r16 (the option), so closest() matched it and every tap in the app was swallowed here (the tab bar did nothing) */
    var t = e.target.closest('[data-r16]:not(html)'); if (!t) { return; }
    var k = t.getAttribute('data-r16'); e.preventDefault(); e.stopPropagation();
    if (k === 'close') { var SH = R15K.top(); if (SH) { R15K.closeSheet(SH); } }
    else if (k === 'puton') { putOn(); }
    else if (k === 'wearit') { choose(true); }
    else if (k === 'keep') { choose(false); }
    else if (k === 'wear') { openWear(t.getAttribute('data-look'), t); }
    else if (k === 'wearphoto') { wearPhoto(); }
    else if (k === 'pick') { picked(t.getAttribute('data-pid'), t); }
    else if (k === 'peelkey') { if (UN && UN.peel && UN.armed) { UN.peel.auto(0.9); } }
    else if (k === 'opensealed') {
      if (ON_YOU || t.closest('#r16sm')) { openUnlock({ from: t, where: t.closest('#r16sm') ? 'pool' : 'path', at: +(t.closest('[data-at]') ? t.closest('[data-at]').getAttribute('data-at') : 40) }); }
      else if (OPT === '2') { goHome(); }
      else { openPool(); }
    }
    else if (k === 'wallet') { if (ST.wallet.ready) { openPicker(t); } else { goYou(); } }
    else if (k === 'openpool') { openPool(t.getAttribute('data-pid')); }
  }, true);
  /* Your photo: the picker's choice */
  document.addEventListener('change', function (e) {
    var f = e.target; if (!f || !f.matches || !f.matches('[data-r16file]') || !init()) { return; }
    var file = f.files && f.files[0]; f.value = ''; if (file) { tick(false, 'photo'); pickedPhoto(file, f.closest('label')); }
  });
  /* the tabs (the Pool page is pushed, with no tab bar: from there the app's own go) */
  function goYou() { var b = $('#tabbar [data-tab="you"]'); if (S.screen !== 'pool' && b) { b.click(); } else if (window.P8 && window.P8.go) { window.P8.go('you'); } }
  function goHome() { var b = $('#tabbar [data-tab="home"]'); if (S.screen !== 'pool' && b) { b.click(); } else if (window.P8 && window.P8.go) { window.P8.go('home'); } }
  function openPool(pid) { if (window.P8 && window.P8.showPool) { window.P8.showPool(pid || 'fd'); } else { S.pool = pid || 'fd'; S.poolFrom = S.screen || 'home'; X.renderPool(); X.show('pool', 'push'); } }

  /* ---------- the switcher and the judge ---------- */
  function play(kind) {
    if (!init()) { return; }
    while (R15K.top()) { R15K.closeSheet(R15K.top(), null, true); }
    var on = function (scr, fn) { if (S.screen !== scr) { if (scr === 'you') { goYou(); } else if (scr === 'home') { goHome(); } else { openPool('fd'); } wait(calm ? 0 : 450, fn); } else { fn(); } };
    var home = IN_POOL ? 'pool' : OPT === '2' ? 'home' : 'you';
    var toLooks = function () { var h = $('#r16lkh'), sc = $('#r16ysc'); if (h && sc) { sc.scrollTop = Math.max(0, h.offsetTop - 64); } };
    /* the lock's own: the look waiting on your path, Your looks, Your photo, a friend's photo moment that thaws a frozen streak */
    if (L4 && (kind === 'pathunlock' || kind === 'pathpeel')) { on('you', function () { ST.sealed40 = true; LOOKAT[40] = null; paintDot(); wait(calm ? 0 : 300, function () { openUnlock({ where: 'path', at: 40, auto: kind === 'pathpeel', pick: kind === 'pathpeel' ? 'caustics' : null }); }); }); return; }
    if (L4 && (kind === 'yourlooks' || kind === 'wear')) { on('you', function () { toLooks(); if (kind === 'wear') { wait(calm ? 0 : 500, function () { var b = $('#r16ygrid [data-r16="wear"]'); openWear(b ? b.getAttribute('data-look') : 'fizz', b); }); } }); return; }
    if (L4 && kind === 'photo') { on('you', function () { toLooks(); var f = $('[data-r16file]'); if (f) { try { f.click(); } catch (e) {} } }); return; }
    if (L4 && kind === 'share') { on('pool', function () { shareMoment('leo', 'fd'); }); return; }
    if (L4 && (kind === 'thaw' || kind === 'melt')) { on('pool', function () { if (STK.fd.state !== 'frozen') { freeze('fd', true); } wait(calm ? 200 : 900, function () { shareMoment('leo', 'fd'); }); }); return; }
    if (L4 && kind === 'skip') { on('pool', function () { if (STK.fd.state !== 'frozen') { freeze('fd'); } }); return; }
    if (kind === 'unlock' || kind === 'peel') {
      var auto = kind === 'peel';
      if (IN_POOL) { on('pool', function () { if (!ST.chatSealed || ST.chatSealed.opened) { pushSealed(false); } wait(200, function () { openUnlock({ where: 'pool', auto: auto, pick: auto ? 'caustics' : null }); }); }); }
      else if (OPT === '2') { on('home', function () { ST.wallet = { toGo: 0, ready: true }; decoHome(true); wait(200, function () { openPicker($('.r16-wpass')); if (auto) { wait(calm ? 0 : 900, function () { picked('st', null, true); }); } }); }); }
      else { on('you', function () { ST.sealed40 = true; openUnlock({ where: 'path', auto: auto, pick: auto ? 'caustics' : null }); }); }
    }
    else if (kind === 'freeze') { on(home, function () { freeze('fd'); }); }
    else if (kind === 'thaw') { on(home, function () { if (STK.fd.state !== 'frozen') { freeze('fd', true); } wait(calm ? 200 : 900, function () { addTwenty(); }); }); }
    else if (kind === 'melt') {
      /* "Skip another week" only drains a streak under melt; under thaw it stays frozen, never lost: open the melt version */
      if (MODE !== 'melt') { var u = new URL(location.href); u.searchParams.set('streak', 'melt'); u.searchParams.set('r16', 'melt'); location.href = u.pathname + u.search; return; }
      on(home, function () { if (STK.fd.state !== 'frozen') { freeze('fd', true); } wait(calm ? 200 : 900, function () { melt('fd'); }); });
    }
    else if (kind === 'skip') { on(home, function () { if (STK.fd.state === 'frozen') { if (MODE === 'melt') { melt('fd'); } } else { freeze('fd'); } }); }
    else if (kind === 'add') { on(home, addTwenty); }
    else if (kind === 'rise') { on('you', function () { wait(calm ? 0 : 700, function () { rise(); }); }); }
    else if (kind === 'dot' && L4) { on('home', function () { ST.sealed40 = false; paintDot(); wait(calm ? 200 : 900, function () { ST.sealed40 = true; paintDot(); tick(false, 'dot'); }); }); }
    else if (kind === 'moment' || kind === 'wallet' || kind === 'dot') { play('sealed'); }
    else if (kind === 'looks') {
      if (!ST.on.fd) { ST.on.fd = 'caustics'; }
      var openC = function () { var b = $('#s-pool [data-t="card"]'); if (b) { b.click(); } };
      if (S.screen !== 'pool') { openPool('fd'); wait(calm ? 0 : 500, openC); } else { openC(); }
    }
    else if (kind === 'fill') { on('pool', function () { S.add.pid = 'fd'; S.add.amt = '40'; S.add.from = 'pool'; if (window.R14 && window.R14.open) { window.R14.open(''); } }); }
    else if (kind === 'sealed') {
      if (L4) { on('pool', function () { if (window.R13B && window.R13B.friend) { window.R13B.friend(); wait(calm ? 300 : 2400, function () { pushSealed(true); }); } else { pushSealed(true); } }); }
      else if (OPT === '1') { on('pool', function () { if (window.R13B && window.R13B.friend) { window.R13B.friend(); wait(calm ? 300 : 2400, function () { pushSealed(true); }); } else { pushSealed(true); } }); }
      else if (OPT === '2') { on('home', function () { ST.wallet = { toGo: 4, ready: false }; decoHome(true); walletRise(); }); }
      else { on('home', function () { ST.sealed40 = false; paintDot(); wait(calm ? 200 : 900, function () { ST.sealed40 = true; paintDot(); tick(false, 'dot'); }); }); }
    }
  }
  /* Add $20: through the locked add flow on the Pool page (option 1); elsewhere a direct demo of what it does */
  function addTwenty() {
    if (IN_POOL && window.R14 && window.R14.open && S.screen === 'pool') {
      S.add.pid = 'fd'; S.add.amt = '20'; S.add.from = 'pool';
      window.R14.open('');
      /* the fill plays itself (the locked sheet's own keyboard path, R14.confirm) */
      var tries = 0; (function auto() { if (window.R14.card && window.R14.card()) { wait(calm ? 100 : 800, function () { window.R14.confirm(); }); } else if (tries++ < 60) { requestAnimationFrame(auto); } })();
      return;
    }
    /* a direct demo: the add counts at once (the watcher sees it and does nothing more) */
    S.n += 1; S.mine.unshift({ id: 'y' + S.n, who: 'you', kind: 'add', amount: 20, pool: 'fd', when: 'Just now', ago: 'Just now', pend: true }); LASTN = S.n;
    toast('You added $20 to Friday dinners'); wait(calm ? 200 : 700, function () { thaw('fd'); });
  }

  window.R16 = {
    opt: OPT, name: NK, mode: MODE, _pick: pickLook, _mini: miniHTML, picked: picked, openPicker: openPicker, paintFrozen: paintFrozen, fairLine: fairLine, NAMES: NAMES, LOOKS: LOOKS, ST: ST, STK: STK, log: LOG, play: play, unlock: openUnlock, putOn: putOn, freeze: freeze, thaw: thaw, melt: melt, rise: rise,
    LK: LK, choose: choose, wear: openWear, share: shareMoment, ice: function () { return pageIce('fd'); }, snd: function () { return window.R16C ? window.R16C.Snd.log : []; }, looks: paintLooks, LOOKAT: LOOKAT,
    fillExtra: function (pid) { return IN_POOL && ST.poolNext === 1 && (pid || 'fd') === 'fd' ? 22 : 0; },
    renderYou: renderYou, levelY: levelY, un: function () { return UN; }, you: function () { return YOU; }, Look: Look, toast: toast, ROW: ROW, REL: REL, TH: TH, pushSealed: pushSealed, walletRise: walletRise,
    /* R17: the Moments tab shows the sealed look moment and the friend's page the streak mark, as they are */
    sealedCard: sealedCardHTML, restCovers: restCovers, mark: markHTML, POOLC: POOLC, Peel: Peel, coverHTML: coverHTML, Build: Build, /* R19: your card under the cover (option 3) */
    feel: function () { var B = Build('feel'), u = 0; KT.anim(function (dt) { u += dt / 1.4; B.feed(Math.min(1, u)); if (u >= 1) { thump('feel'); return false; } return true; }); },
    /* the panel's Feel it: the freeze's cracks and creaks with their ticks, without the page (sound on) */
    feelIce: function () {
      var Sd = window.R16C && window.R16C.Snd; if (!Sd) { return; } Sd.unlock(); var t = 0, beats = [0, 0.16, 0.33, 0.5, 0.67, 0.84, 1.35], i = 0;
      KT.anim(function (dt) { t += dt; while (i < beats.length && t >= beats[i]) { if (i === beats.length - 1) { Sd.crack(1); thump('feel-ice'); } else { Sd.crack(i ? 0.4 + 0.08 * i : 0.95); if (i === 0 || i === 2 || i === 4) { Sd.creak(0.5, 0.04); } tick(!i, 'feel-ice'); } i++; } return i < beats.length; });
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    keepParams();
    var mo = new MutationObserver(function () { decorate(); });
    mo.observe($('#app'), { childList: true, subtree: true });
    decorate(); watchAdds();
    var r = qs.get('r16');
    var go = function () {
      if (qs.get('s') === 'you' && S.screen !== 'you') { goYou(); }
      if (!r) { return; }
      var t0 = still ? 0 : 700;
      if (r === 'unlock' || r === 'peel' || r === 'sealed' || r === 'rise') { wait(t0, function () { play(r); }); }
      else if (r === 'freeze') { if (still) { freeze('fd', true); } else { wait(t0, function () { play('freeze'); }); } }
      else if (L4 && (r === 'thaw' || r === 'share')) { freeze('fd', true); if (!still) { wait(t0 + 500, function () { shareMoment('leo', 'fd'); }); } }
      else if (L4 && (r === 'pathunlock' || r === 'pathpeel' || r === 'yourlooks' || r === 'wear')) { wait(t0, function () { play(r); }); }
      else if (r === 'thaw' || r === 'melt') { freeze('fd', true); if (!still) { wait(t0 + 500, function () { if (r === 'thaw') { addTwenty(); } else { melt('fd'); } }); } else if (r === 'melt') { STK.fd.state = 'melted'; repaintMarks('fd'); setLines('fd'); } else { thaw('fd'); } }
    };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
