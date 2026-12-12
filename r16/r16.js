/* Round 16 · rewards and unlocks. Loaded after r15.js (it reuses R15's covered card, sheet and Card present as they are, R12's water and
   haptics, R14's water engine and Fill the card, and the R13c Pool page).
   Rewards have no cash value: no coins, points, credits or balances. Progress counts real things you're part of (an add, a spend, a photo, a
   plan done) and weeks together, never dollars. Unlocks are reached, never spent. Surprises are fair and visible.
     ?opt=1 In the Pool: earned together (the streak in the Pool header; a sealed look arrives as a moment in the chat; anyone opens it)
     ?opt=2 In your Wallet: yours to wear (a sealed card at the back of your Wallet stack, like a new pass in Apple Wallet)
     ?opt=3 On You: a path you climb (a sun dot on the You tab; sealed looks wait on the path)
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
  var OPT = ['1', '2', '3'].indexOf(qs.get('opt')) >= 0 ? qs.get('opt') : '1';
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
    waves: { place: 'Your Waves', unlock: 'New wave', next: function (n) { return n + (n === 1 ? ' moment' : ' moments') + ' to your next wave'; }, cap: 'Waves have no cash value.', one: 'wave' }
  };
  var NK = NAMES[qs.get('name')] ? qs.get('name') : 'drip', NM = NAMES[NK];
  var MODE = qs.get('streak') === 'melt' || qs.get('r16') === 'melt' ? 'melt' : 'thaw';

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
    own: OPT === '3' ? ['fizz', 'tide', 'deep'] : ['fizz', 'tide', 'deep', 'clear'],
    sealed40: OPT === '3',             /* option 3: the 40 look waits on the path */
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
    var x = c.getContext('2d'), im = x.createImageData(N, N), px = im.data, r = rng(1612), G = 4, cell = T0 / G, P = [];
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
  /* Look(host, id, o): o.W, o.H (the card's size in pt), o.C (a Covered card: Tide and Deep move its own water), o.mask (word boxes),
     o.mini (a small card: scale the behaviours down), o.t0 (where a still lands) */
  function Look(host, id, o) {
    o = o || {};
    var W = o.W || host.offsetWidth || 350, H = o.H || host.offsetHeight || 221, k = W / 350, rnd = rng(o.seed || (id.length * 977 + Math.round(W)));
    var fx = document.createElement('span'); fx.className = 'r16-fx r16-fx--' + id; fx.setAttribute('aria-hidden', 'true');
    var before = host.querySelector(o.before || '.r15-ice, .r16-mc__fx-at');
    host.insertBefore(fx, before || null);
    /* only the layers that lighten the water are kept clear of the words; Deep and Clear only deepen it, so they run edge to edge */
    if (o.mask && /caustics|fizz|ripple/.test(id)) { var m = wordMask(W, H, o.mask); fx.style.webkitMaskImage = m; fx.style.maskImage = m; }
    var L = { host: host, id: id, fx: fx, dead: false, t: 0 }, cv = null, cx = null, dpr = Math.min(2, window.devicePixelRatio || 1);
    function canvas() { cv = document.createElement('canvas'); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); fx.appendChild(cv); cx = cv.getContext('2d'); cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    var mul = host.querySelector('.r15-card__mul, .r16-mc__mul'), mul0 = mul ? mul.getAttribute('style') : null;
    if (id === 'caustics') {
      var url = causticTile(), a = document.createElement('i'), b = document.createElement('i');
      a.className = 'r16-cau'; b.className = 'r16-cau r16-cau--2';
      [a, b].forEach(function (e) { e.style.backgroundImage = 'url(' + url + ')'; fx.appendChild(e); });
      var s1 = 160 * Math.max(0.55, k), s2 = s1 * 1.45; a.style.backgroundSize = s1 + 'px ' + s1 + 'px'; b.style.backgroundSize = s2 + 'px ' + s2 + 'px';
      L.frame = function (dt, T) { a.style.backgroundPosition = (T * 5.2 * k).toFixed(2) + 'px ' + (T * 2.6 * k).toFixed(2) + 'px'; b.style.backgroundPosition = (-T * 3.4 * k).toFixed(2) + 'px ' + (T * 4.1 * k).toFixed(2) + 'px'; };
    } else if (id === 'fizz') {
      canvas(); var B = [], spawn = 0, MAXB = o.mini ? 6 : 12;
      var add = function (y0) { B.push({ x: W * (0.08 + rnd() * 0.84), y: y0 == null ? H + 3 : y0, r: (o.mini ? 0.8 : 1) + rnd() * (o.mini ? 0.7 : 1), v: (10 + rnd() * 9) * Math.max(0.5, k), ph: rnd() * 6.3, top: H * (0.05 + rnd() * 0.25), a: 0 }); };
      for (var n0 = 0; n0 < MAXB - 1; n0++) { add(H * (0.2 + rnd() * 0.8)); }
      L.frame = function (dt) {
        spawn -= dt; if (spawn <= 0 && B.length < MAXB) { add(); spawn = 0.3 + rnd() * 0.35; }
        cx.clearRect(0, 0, W, H);
        B = B.filter(function (q) {
          q.y -= q.v * dt; q.x += Math.sin(q.ph + q.y * 0.07) * 0.12; var fade = cl((q.y - q.top) / 18, 0, 1); q.a = Math.min(1, q.a + dt * 2.5) * fade;
          if (q.y < q.top) { return false; }
          cx.globalAlpha = 0.35 * q.a; cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, Math.PI * 2); cx.fill(); return true;
        });
        cx.globalAlpha = 1;
      };
    } else if (id === 'ripple') {
      canvas(); var PTS = [[0.42, 0.52], [0.66, 0.46], [0.3, 0.6]], RMAX = 150 * Math.max(0.45, k);
      L.frame = function (dt, T) {
        cx.clearRect(0, 0, W, H);
        var cyc = Math.floor(T / 4), age = T - cyc * 4, p = PTS[cyc % PTS.length];
        [[0, 1], [0.38, 0.55]].forEach(function (rg) {
          var u = (age - rg[0]) / 2.8; if (u <= 0 || u >= 1) { return; }
          var r = RMAX * (1 - Math.pow(1 - u, 2.2)), al = 0.34 * rg[1] * Math.pow(1 - u, 1.4);
          cx.strokeStyle = 'rgba(255,255,255,' + al.toFixed(3) + ')'; cx.lineWidth = 1; cx.beginPath(); cx.arc(W * p[0], H * p[1], r, 0, Math.PI * 2); cx.stroke();
        });
      };
    } else if (id === 'clear') {
      /* the water turns clear: the cover photo shows through at 35% (multiplied into the water, so it only deepens it: the words keep 4.5:1) */
      if (mul) { mul.classList.add('is-clear'); }
      L.frame = function (dt, T) { if (mul) { mul.style.opacity = (0.35 + 0.03 * Math.sin(T * Math.PI * 2 / 7)).toFixed(3); } };
    } else if (id === 'deep') {
      var dp = document.createElement('i'); dp.className = 'r16-deep'; fx.appendChild(dp);
      L.frame = function (dt, T) { dp.style.opacity = (0.72 + 0.16 * Math.sin(T * Math.PI * 2 / 8)).toFixed(3); };
    } else if (id === 'tide') {
      /* the level breathes over 6s; for a moment at the low point the surface shows near the top, never across a word */
      if (o.C) {
        var C = o.C;
        L.frame = function (dt, T) { var s = Math.pow(Math.sin(Math.PI * (T % 6) / 6), 6); C.spent = R15K.OVER - 8 + 17 * s; };
      } else {
        var wv = host.querySelector('.r16-mc__w'), dip = H * 0.16;
        L.frame = function (dt, T) { var s = Math.pow(Math.sin(Math.PI * (T % 6) / 6), 6); if (wv) { wv.style.transform = 'translateY(' + (-3 + (dip + 3) * s).toFixed(2) + 'px)'; } };
      }
    }
    L.stop = function () {
      L.dead = true; fx.remove(); if (mul) { mul.classList.remove('is-clear'); if (mul0 == null) { mul.removeAttribute('style'); } else { mul.setAttribute('style', mul0); } }
      if (o.C && id === 'tide') { o.C.spent = 0; }
      var wv2 = host.querySelector('.r16-mc__w'); if (wv2) { wv2.style.transform = ''; }
    };
    /* reduced motion and stills: one frame, representative, then still */
    var t0 = o.t0 != null ? o.t0 : (id === 'tide' ? 3 : id === 'ripple' ? 1.1 : 2.4);
    if (calm || o.still) { if (L.frame) { if (id === 'fizz') { for (var w = 0; w < 30; w++) { L.frame(0.1, w * 0.1); } } else { L.frame(0, t0); } } return L; }
    if (L.frame) { L.frame(0, LCLOCK); LIVE.push(L); loop(); }
    return L;
  }

  /* a mini card: the covered water in the Pool's colour (a still gradient, as the card rests), the cover photo under it, and a look on top.
     Sizes: the set's tile (104 × 66, radius 12), the path's node (56 × 36), the picker (76 × 48), the sealed moment (the photo-moment width). */
  var POOLC = {
    fd: { top: '#D93042', deep: '#730816', word: '#fff' }, st: { top: '#86CBEB', deep: '#4C98BE', word: '#172B47' },
    ap: { top: '#172B47', deep: '#0B1626', word: '#fff' }, bd: { top: '#FFD83A', deep: '#E3B50C', word: '#172B47' }
  };
  function miniHTML(pid, cls, label) {
    var c = POOLC[pid] || POOLC.fd, top = mix(c.top, c.deep, 0.11), P = D.pool(pid);
    var ph = P.cover ? '<span class="r16-mc__ph"><img src="' + D.photos[P.cover] + '" alt="" draggable="false"></span>' : '';
    return '<span class="r16-mc ' + (cls || '') + '" data-pid="' + pid + '" style="--mc-a:' + top + ';--mc-b:' + c.deep + ';--mc-w:' + c.word + '"' + (label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"') + '>' + ph +
      '<span class="r16-mc__w"></span>' + (P.cover ? '<span class="r16-mc__mul"><img src="' + D.photos[P.cover] + '" alt="" draggable="false"></span>' : '') + '<i class="r16-mc__fx-at"></i></span>';
  }
  function liveMini(el, id, still1) { if (!el || el._lk) { return; } var r = el.getBoundingClientRect(); el._lk = Look(el, id, { W: el.offsetWidth || r.width, H: el.offsetHeight || r.height, mini: true, still: still1 }); }
  function liveAll(root) { $$('.r16-mc[data-look]', root).forEach(function (e) { liveMini(e, e.getAttribute('data-look')); }); }

  /* the set: a 3 × 2 grid. The looks you have are live and in colour with their names; the unopened ones are quiet outlines in the card's
     shape (1px ink 12%) with the name under them in 13 ink 3 (Apple Fitness awards [eb8d00f1]) */
  function tileHTML(L, own) {
    return '<li class="r16-tile' + (own ? ' is-own' : '') + '" data-look-id="' + L.id + '">' +
      (own ? miniHTML('fd', 'r16-mc--tile', L.name + ', yours').replace('class="r16-mc ', 'data-look="' + L.id + '" class="r16-mc ') : '<span class="r16-out" aria-hidden="true"></span>') +
      '<span class="r16-tile__n">' + esc(L.name) + (own ? '' : '<span class="p8-sr">, not opened yet</span>') + '</span></li>';
  }
  function setHTML(cls) {
    return '<div class="r16-set ' + (cls || '') + '"><div class="r16-set__h"><h2 class="r16-h">Summer set</h2><span class="r16-ex">Example</span></div>' +
      '<ul class="r16-grid" id="r16grid">' + LOOKS.map(function (L) { return tileHTML(L, ST.own.indexOf(L.id) >= 0); }).join('') + '</ul>' +
      '<p class="r16-fair">One of these six. Each is equally likely, and you never get one twice.</p>' +
      '<p class="r16-cash">' + esc(NM.cap) + '</p></div>';
  }
  function fillTile(id) {
    var t = $('#r16grid [data-look-id="' + id + '"]'); if (!t || t.classList.contains('is-own')) { return; }
    var L = lk(id); t.outerHTML = tileHTML(L, true);
    t = $('#r16grid [data-look-id="' + id + '"]'); t.classList.add('is-new'); liveAll(t);
  }

  /* =====================================================================================================================================
     The peel (R12's fold-line peel from the lab, the only way to put on an unlock), with its cover rebuilt in DESIGN.md's language: a plain
     white sheet over the card with the sticker part's even white edge and soft shadow; its back (the flap) a slightly darker white with the
     fold's shading only; on it, centred, "A new look" and "Peel from the corner". Peel from the bottom-right corner along the fold line.
     The haptic build-up as you near the release line is fired from inside the drag's pointer handlers (WebKit wants user activation).
     ===================================================================================================================================== */
  var REL = 0.42; /* the release line: the fold has travelled 42% of the card's diagonal */
  function coverHTML() {
    return '<div class="r16-cov" aria-hidden="true"><b>A new look</b><small>Peel from the corner</small></div><div class="r16-fw" aria-hidden="true"><div class="r16-flap"></div></div>';
  }
  function Peel(el, o) {
    var top = $('.r16-cov', el), flap = $('.r16-flap', el), W = 0, H = 0, pd = null, busy = false, Pk = { done: false, u: 0 }, B = Build('peel'), REST = 22;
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
    function poly(a) { return a.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + a.map(function (p) { return p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px'; }).join(',') + ')'; }
    function set(P) {
      if (!W) { size(); }
      var dx = W - P[0], dy = H - P[1], Ln = Math.hypot(dx, dy) || 1, n = [dx / Ln, dy / Ln], M = [(W + P[0]) / 2, (H + P[1]) / 2], R = [[0, 0], [W, 0], [W, H], [0, H]];
      var keep = half(R, M, n, false), cut = half(R, M, n, true).map(function (q) { var d = (q[0] - M[0]) * n[0] + (q[1] - M[1]) * n[1]; return [q[0] - 2 * d * n[0], q[1] - 2 * d * n[1]]; });
      top.style.clipPath = top.style.webkitClipPath = poly(keep); flap.style.clipPath = flap.style.webkitClipPath = poly(cut);
      /* the fold's shading: darker along the crease, lighter toward the flap's tip (the corner you hold) */
      var u = [-n[0], -n[1]], c = [W / 2, H / 2], Lh = (Math.abs(W * u[0]) + Math.abs(H * u[1])) / 2, at = function (Pt) { return (Pt[0] - c[0]) * u[0] + (Pt[1] - c[1]) * u[1] + Lh; };
      var ang = Math.atan2(u[0], -u[1]) * 180 / Math.PI, a0 = at(M), a1 = Math.max(a0 + 1, at(P));
      flap.style.background = 'linear-gradient(' + ang.toFixed(1) + 'deg, var(--r16-fold) ' + a0.toFixed(1) + 'px, var(--r16-flap) ' + (a0 + (a1 - a0) * 0.55).toFixed(1) + 'px, var(--r16-tip) ' + a1.toFixed(1) + 'px)';
      Pk.P = P;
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
    Pk.rest = function () { size(); set([W - REST, H - REST]); };
    Pk.at = function (u) { size(); var f0 = Math.hypot(REST, REST) / Math.hypot(W, H), f = f0 + (REL - f0) * u, L0 = Math.hypot(W, H) * f, a = Math.atan2(H, W) * 0.8; set([W - L0 * Math.cos(a), H - L0 * Math.sin(a)]); Pk.u = u; };
    Pk.rest();
    return Pk;
  }

  /* =====================================================================================================================================
     3 · Putting one on: the sheet (R15's, as is: white, radius 30, grabber, the page behind at 0.94 with an ink 10% dim, drag down / Esc / X),
     your card (or the Pool's card in option 1) by Card present with the white cover on it, the set under it, the peel, then one sun: Put it on.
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
  function unlockHTML() {
    var face = R15K.cardHTML('you');
    return '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r16="close" aria-label="Close">' + XI + '</button><h1 class="r15-title" id="r16t" tabindex="-1">' + esc(NM.unlock) + '</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
      '<div class="r15-body r16-ubody"><div class="r16-pw" id="r16pw">' + face + coverHTML() + '</div>' +
      '<p class="p8-sr" id="r16say" role="status"></p><button type="button" class="p8-sr" data-r16="peelkey">Peel the cover</button>' + setHTML() + '</div>' +
      '<div class="r15-dock r16-dock"><button type="button" class="r15-sun" data-r16="puton" id="r16sun" hidden>Put it on</button></div>';
  }
  var XI = '<svg class="r15-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function openUnlock(o) {
    if (!init() || UN) { return; }
    o = o || {};
    var page = o.page || pageNow(), app = $('#app'), pick = pickLook(o.pick);
    if (!pick) { toast('You have the whole Summer set'); return; }
    app.classList.add('r16-behind');
    var SH = R15K.openSheet({ cls: 'r15-sheet--card r16-sheet', tall: true, page: page, html: unlockHTML(), labelledby: 'r16t', from: o.from || document.activeElement,
      onClose: function () { var u = UN; UN = null; app.classList.remove('r16-behind'); if (u && u.look) { u.look.stop(); } if (u && u.onClose) { u.onClose(); } } });
    var el = SH.el, wrap = $('#r16pw', el), card = $('.r15-card', wrap);
    var C = R15K.Covered(card);
    UN = { SH: SH, C: C, pick: pick, where: o.where || 'path', at: o.at || 40, opened: false, look: null, onClose: o.onClose };
    liveAll(el);
    UN.peel = Peel(wrap, { armed: function () { return !!UN && UN.armed; }, onStart: function () { if (!UN.look) { UN.look = Look(card, pick, { C: C, mask: C.words }); } }, onDone: revealed });
    UN.look = Look(card, pick, { C: C, mask: C.words });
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
      fillTile(L.id); tick(false, 'tile');
      var b = $('#r16sun', UN.SH.el); b.hidden = false; b.classList.add('is-in');
      $('.r16-ubody', UN.SH.el).classList.add('is-open');
      if (!calm) { b.style.opacity = '0'; b.style.transform = 'translateY(8px)'; tween(0.24, function (k) { b.style.opacity = String(k); b.style.transform = 'translateY(' + (8 * (1 - k)).toFixed(2) + 'px)'; }, function () { b.style.opacity = ''; b.style.transform = ''; }); }
    });
  }
  /* Put it on: options 1 and 3 put it straight on; option 2 asks which card (your cards in your Pools, as a row of small covered cards, one tap) */
  function putOn() {
    if (!UN || !UN.opened) { return; }
    if (OPT === '2') { openPicker(); return; }
    finishPut('fd');
  }
  function finishPut(pid) {
    var L = lk(UN.pick), where = UN.where, at = UN.at || 40;
    ST.on[pid] = L.id;
    /* option 1: "on everyone's cards in Friday dinners" is 352pt at 16 bold, wider than the toast; "all 6" says the same and fits */
    var msg = OPT === '1' ? L.name + ' is on all ' + D.pool(pid).members.length + ' ' + D.pool(pid).name + ' cards' : L.name + ' is on your ' + D.pool(pid).name + ' card';
    while (R15K.top()) { R15K.closeSheet(R15K.top(), null, false); }
    if (where === 'pool') { ST.chatSealed = { opened: true, by: 'you', look: L.id }; refreshSealedMoment(); }
    if (where === 'wallet') { ST.wallet = { toGo: 10, ready: false }; decoHome(true); }
    if (where === 'path') { LOOKAT[at] = L.id; ST.sealed40 = false; paintDot(); if (S.screen === 'you') { renderYou(true); } }
    wait(calm ? 0 : 260, function () { toast(msg); thump('puton'); });
  }
  function openPicker() {
    var L = lk(UN.pick);
    var rows = D.pools.map(function (p) {
      return '<li><button type="button" class="r16-pick" data-r16="pick" data-pid="' + p.id + '">' + miniHTML(p.id, 'r16-mc--pick') + '<span class="r16-pick__n">' + esc(p.name) + '</span></button></li>';
    }).join('');
    var SH2 = R15K.openSheet({ cls: 'r15-sheet--fit r16-sheet r16-sheet--pick', html: '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r16="close" aria-label="Close">' + XI + '</button><h1 class="r15-title" id="r16pt" tabindex="-1">Which card?</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
      '<div class="r16-pbody"><p class="r16-plead">Put ' + esc(L.name) + ' on one of your cards. You can move it any time.</p><ul class="r16-picks">' + rows + '</ul></div>', labelledby: 'r16pt', from: $('#r16sun') });
    R15K.riseSheet(SH2, function () { var h = $('#r16pt', SH2.el); if (h) { h.focus({ preventScroll: true }); } });
  }

  /* the toast (DESIGN.md): an ink pill, 44 tall, 16 bold white, at the top; it is also the polite live region */
  function toast(msg) {
    var app = $('#app'), t = $('.r16-toast', app);
    if (!t) { t = document.createElement('p'); t.className = 'r16-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); app.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove('is-on'); }, still ? 600000 : 2600);
  }

  /* =====================================================================================================================================
     4 · Streaks, weekly, per Pool. The mark: a small drop glyph (the Pool's colour, flat) and the number in Titan One 20, "weeks" in 13 ink 3
     where there is room (Snapchat's count beside the name; Duolingo's streak [801382ea]). One quiet warning, never a chip. Freeze: the R15b
     ice grows over the mark (nucleating lobes from the corners and edges, fronds, the even pane, the words turning ink by a wipe), scaled
     to the mark (Duolingo's freeze [1755644a] [3b18d128]). Thaw melts it from the middle out.
     ===================================================================================================================================== */
  var DROP = 'M8 1.4C9.7 5.9 14.2 8.6 14.2 12.9A6.2 6.2 0 0 1 1.8 12.9C1.8 8.6 6.3 5.9 8 1.4Z';
  var MKN = 0;
  function dropSVG(cls) {
    MKN += 1; var id = 'r16dc' + MKN;
    return '<svg class="r16-drop ' + (cls || '') + '" viewBox="0 0 16 20" aria-hidden="true" focusable="false"><defs><clipPath id="' + id + '"><rect class="r16-drop__lv" x="0" y="0" width="16" height="20"/></clipPath></defs>' +
      '<path class="r16-drop__o" d="' + DROP + '"/><path class="r16-drop__f" d="' + DROP + '" clip-path="url(#' + id + ')"/></svg>';
  }
  function weeksWord(n) { return n === 1 ? 'week' : 'weeks'; }
  function markHTML(pid, ctx) {
    var s = STK[pid], n = s.state === 'melted' ? 0 : s.n, c = POOLC[pid] || POOLC.fd;
    var body = dropSVG() + '<b class="r16-mk__n">' + n + '</b>' + (ctx === 'card' ? '' : '<span class="r16-mk__w">' + weeksWord(n) + '</span>');
    return '<span class="r16-mk r16-mk--' + ctx + (s.state === 'frozen' ? ' is-frozen' : '') + (s.state === 'melted' ? ' is-empty' : '') + '" data-pid="' + pid + '"' + (ctx === 'card' ? '' : ' style="--mk-c:' + c.top + '"') + '>' +
      '<span class="r16-mk__v">' + body + '</span><span class="r16-mk__ice" aria-hidden="true"></span><canvas class="r16-mk__x" aria-hidden="true"></canvas>' +
      '<span class="r16-mk__k" aria-hidden="true">' + body.replace(/r16dc(\d+)/g, 'r16dk$1') + '</span><span class="p8-sr">' + (s.state === 'frozen' ? 'Frozen at ' : '') + n + ' ' + weeksWord(n) + ' streak</span></span>';
  }
  function lineFor(pid) {
    var s = STK[pid];
    if (s.state === 'risk') { return 'Ends tonight · add anything to keep ' + s.n + ' ' + weeksWord(s.n); }
    if (s.state === 'frozen') { return MODE === 'melt' ? 'Frozen · add anything this week or it melts' : 'Frozen at ' + s.n + ' ' + weeksWord(s.n) + ' · add anything to thaw it'; }
    if (s.state === 'melted') { return 'Melted · add anything to start again'; }
    return '';
  }
  /* the ice at the mark's scale: one seeded arrival map, frost from the corners (first, fastest) and along the edges, lobes that meet
     unevenly, a 5pt feather, fronds (0.75 and 0.5pt), then the words switch whole by a wipe once the ice has covered them */
  function MiniIce(mk) {
    if (mk._ice) { return mk._ice; }
    var W = Math.round(mk.offsetWidth), H = Math.round(mk.offsetHeight), d = 2, w = W * d, h = H * d, FE = 5, R = 12;
    if (!W || !H) { return null; }
    var pane = $('.r16-mk__ice', mk), xc = $('.r16-mk__x', mk), ink = $('.r16-mk__k', mk), r = rng(W * 31 + H * 7 + (mk.getAttribute('data-pid') || 'x').charCodeAt(0));
    var mc = document.createElement('canvas'); mc.width = w; mc.height = h; var mx = mc.getContext('2d'), img = mx.createImageData(w, h), px = img.data, T = new Float32Array(w * h), TMAX = 0;
    var NUC = [[0, 0, 0, 1.4], [W, 0, 0, 1.4], [0, H, 0, 1.4], [W, H, 0, 1.4]];
    [[0, 0, W, 0], [0, H, W, H], [0, 0, 0, H], [W, 0, W, H]].forEach(function (e) { var L = Math.hypot(e[2] - e[0], e[3] - e[1]), q = 5 + r() * 6; while (q < L - 5) { var u = q / L; NUC.push([e[0] + (e[2] - e[0]) * u, e[1] + (e[3] - e[1]) * u, 1 + r() * 7, 0.72 + r() * 0.5]); q += 9 + r() * 6; } });
    for (var y = 0; y < h; y++) { for (var x = 0; x < w; x++) {
      var X0 = (x + 0.5) / d, Y0 = (y + 0.5) / d, t = 1e9;
      for (var n = 0; n < NUC.length; n++) { var c = NUC[n], v = Math.hypot(X0 - c[0], Y0 - c[1]) / c[3] + c[2]; if (v < t) { t = v; } }
      t += 1.4 * Math.sin(X0 * 0.9 + Y0 * 0.4) + 1.1 * Math.sin(Y0 * 1.3 - X0 * 0.5);
      var i = y * w + x; T[i] = Math.max(0, t); TMAX = Math.max(TMAX, T[i]); px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = 255; px[i * 4 + 3] = 0;
    } }
    var FMAX = TMAX + FE;
    xc.width = w; xc.height = h; var xx = xc.getContext('2d'); xx.scale(d, d); xx.lineCap = 'round';
    /* the words: their boxes (mark points) and when the ice has covered each */
    var mr = mk.getBoundingClientRect(), z = mr.width / (mk.offsetWidth || mr.width);
    var WD = $$('.r16-mk__v > *', mk).map(function (e, j) {
      var q = e.getBoundingClientRect(), b = { l: (q.left - mr.left) / z, t: (q.top - mr.top) / z, r: (q.right - mr.left) / z, b: (q.bottom - mr.top) / z }, tm = 0;
      for (var yy = Math.max(0, Math.floor(b.t * d)); yy <= Math.min(h - 1, Math.ceil(b.b * d)); yy++) { for (var xq = Math.max(0, Math.floor(b.l * d)); xq <= Math.min(w - 1, Math.ceil(b.r * d)); xq++) { tm = Math.max(tm, T[yy * w + xq]); } }
      return { box: b, el: ink.children[j], at: tm + FE / 2, p: 0, to: 0, run: false };
    });
    var KEEP = WD.map(function (q) { return { l: q.box.l - 3, t: q.box.t - 3, r: q.box.r + 3, b: q.box.b + 3 }; });
    function clear(X1, Y1) { for (var k = 0; k < KEEP.length; k++) { var b = KEEP[k]; if (X1 > b.l && X1 < b.r && Y1 > b.t && Y1 < b.b) { return false; } } return X1 > 0.5 && Y1 > 0.5 && X1 < W - 0.5 && Y1 < H - 0.5; }
    function at(X1, Y1) { return T[cl(Math.floor(Y1 * d), 0, h - 1) * w + cl(Math.floor(X1 * d), 0, w - 1)]; }
    var SEG = [];
    function frond(x0, y0, ang, len, lvl) {
      var step = 1.1, nn = Math.max(1, Math.round(len / step)), cx2 = x0, cy2 = y0, nb = 1 + r() * 1.2, side = 1;
      if (!clear(cx2, cy2)) { return; }
      for (var k = 0; k < nn; k++) {
        ang += (r() - 0.5) * 0.14; var nx = cx2 + Math.cos(ang) * step, ny = cy2 + Math.sin(ang) * step; if (!clear(nx, ny)) { break; }
        SEG.push([cx2, cy2, nx, ny, at(cx2, cy2), at(nx, ny), lvl ? 0.5 : 0.75]); cx2 = nx; cy2 = ny;
        if (!lvl) { nb -= step; if (nb <= 0) { nb = 1.2 + r() * 1.2; side = -side; var bl = 1.4 + r() * 1.6; frond(cx2, cy2, ang + side * 0.95, bl, 1); } }
      }
    }
    [[0, 0, W, 0, Math.PI / 2], [0, H, W, H, -Math.PI / 2], [0, 0, 0, H, 0], [W, 0, W, H, Math.PI]].forEach(function (e) {
      var L = Math.hypot(e[2] - e[0], e[3] - e[1]), q = 3 + r() * 3;
      while (q < L - 3) { var u = q / L, sx = e[0] + (e[2] - e[0]) * u, sy = e[1] + (e[3] - e[1]) * u; if (Math.min(sx, W - sx) > R * 0.55 || Math.min(sy, H - sy) > R * 0.55) { frond(sx + Math.cos(e[4]) * 1.5, sy + Math.sin(e[4]) * 1.5, e[4] + (r() - 0.5) * 1.1, 5 + r() * 9, 0); } q += 9 + r() * 9; }
    });
    [[R * 0.35, R * 0.35, Math.PI / 4], [W - R * 0.35, R * 0.35, 3 * Math.PI / 4], [R * 0.35, H - R * 0.35, -Math.PI / 4], [W - R * 0.35, H - R * 0.35, -3 * Math.PI / 4]].forEach(function (c2) { for (var e = 0; e < 3; e++) { frond(c2[0], c2[1], c2[2] + (e - 1) * 0.35, 5 + r() * 7, 0); } });
    var XAL = 0.55;
    function crystals(f) {
      xx.clearRect(0, 0, W, H); if (f <= 0) { return; }
      xx.strokeStyle = mk.classList.contains('r16-mk--card') ? 'rgba(255,255,255,' + XAL.toFixed(3) + ')' : 'rgba(134,203,235,' + XAL.toFixed(3) + ')';
      [0.75, 0.5].forEach(function (wd) { xx.lineWidth = wd; xx.beginPath(); SEG.forEach(function (s) { if (s[6] !== wd || s[4] >= f) { return; } var t2 = s[5] > f ? (f - s[4]) / Math.max(1e-3, s[5] - s[4]) : 1; xx.moveTo(s[0], s[1]); xx.lineTo(s[0] + (s[2] - s[0]) * t2, s[1] + (s[3] - s[1]) * t2); }); xx.stroke(); });
    }
    function maskAt(f) {
      for (var j = 0; j < w * h; j++) { var u2 = cl((f - T[j]) / FE + 0.5, 0, 1); px[j * 4 + 3] = f > 0 ? Math.round(u2 * u2 * (3 - 2 * u2) * 255) : 0; }
      mx.putImageData(img, 0, 0); var url = 'url(' + mc.toDataURL('image/png') + ')'; pane.style.webkitMaskImage = url; pane.style.maskImage = url;
    }
    function paintWord(q) { var bw = q.box.r - q.box.l, cut = q.p * (bw + 6) - 3; q.el.style.clipPath = 'inset(-3px ' + (bw - cut).toFixed(2) + 'px -3px -3px)'; }
    function wipe(q, to, now) {
      if (q.to === to && (q.run || q.p === to)) { return; } q.to = to;
      if (now || calm || still) { q.p = to; paintWord(q); return; } if (q.run) { return; } q.run = true;
      KT.anim(function (dt) { q.p = cl(q.p + (q.to > q.p ? 1 : -1) * dt / 0.12, 0, 1); paintWord(q); if (q.p === q.to) { q.run = false; return false; } return true; });
    }
    var I = mk._ice = {
      f: 0, k: 0,
      set: function (k2, now) {
        k2 = cl(k2, 0, 1); var f = k2 * FMAX; I.f = f; I.k = k2;
        if (now) { XAL = k2 >= 1 ? 0.35 : 0.55; }
        mk.classList.toggle('is-icing', f > 0); mk.classList.toggle('is-frozen', k2 >= 1);
        maskAt(f); crystals(f); WD.forEach(function (q) { wipe(q, f >= q.at ? 1 : 0, now); });
      },
      settle: function () { var a0 = XAL; tween(0.3, function (k3) { XAL = a0 + (0.35 - a0) * k3; crystals(I.f); }); }
    };
    WD.forEach(function (q) { paintWord(q); });
    return I;
  }
  function marks(pid) { return $$('.r16-mk[data-pid="' + pid + '"]').filter(function (m) { return m.offsetParent !== null || m.getClientRects().length; }); }
  function setLines(pid) {
    $$('[data-mkline="' + pid + '"]').forEach(function (l) { var t = lineFor(pid); l.textContent = t; l.hidden = !t; });
    if (OPT === '1') { paintHeaderNext(); }
  }
  /* freeze: a missed week. The warning comes first ("Ends tonight"), then the week passes and the ice grows over the mark */
  function freeze(pid, instant) {
    pid = pid || 'fd'; var s = STK[pid]; if (s.state === 'frozen') { return; }
    var go = function () {
      s.state = 'frozen'; setLines(pid);
      marks(pid).forEach(function (mk) {
        var I = MiniIce(mk); if (!I) { mk.classList.add('is-frozen'); return; }
        if (instant || calm) { I.set(1, true); return; }
        var last = 0; tween(0.95, function (k) { I.set(k); if (k - last > 0.2 && k < 0.98) { last = k; tick(false, 'ice'); } }, function () { thump('frozen'); I.settle(); }, function (u) { return 1 - Math.pow(1 - u, 1.6); });
      });
      if (instant || calm) { $$('.r16-mk[data-pid="' + pid + '"]').forEach(function (mk) { mk.classList.add('is-frozen'); }); }
      if (OPT !== '3') { chatFrozen(pid, instant); }
    };
    if (instant || still) { go(); return; }
    s.state = 'risk'; setLines(pid); wait(calm ? 400 : 1300, go);
  }
  /* thaw: one add from anyone. The ice melts from the middle out (a soft haptic) and the streak carries on: this week counts */
  function thaw(pid) {
    pid = pid || 'fd'; var s = STK[pid]; if (s.state !== 'frozen') { return; }
    var done = function () { s.state = 'ok'; s.n += 1; repaintMarks(pid); setLines(pid); tick(false, 'thawed'); };
    var ms = marks(pid); if (!ms.length || calm) { $$('.r16-mk[data-pid="' + pid + '"]').forEach(function (mk) { if (mk._ice) { mk._ice.set(0, true); } mk.classList.remove('is-frozen'); }); done(); return; }
    ms.forEach(function (mk, i) { var I = MiniIce(mk); if (!I) { return; } tween(0.7, function (k) { I.set(1 - k); }, i ? null : function () { done(); }, easeIO); });
  }
  /* melt: a second missed week. The ice melts away, the number drains to 0 and the drop empties (a firm haptic) */
  function melt(pid) {
    pid = pid || 'fd'; var s = STK[pid]; if (s.state !== 'frozen') { return; }
    var ms = marks(pid), n0 = s.n;
    var fin = function () { s.state = 'melted'; repaintMarks(pid); setLines(pid); thump('melted'); };
    if (!ms.length || calm) { fin(); return; }
    ms.forEach(function (mk, i) {
      var I = MiniIce(mk);
      tween(0.6, function (k) { if (I) { I.set(1 - k); } }, function () {
        mk.classList.remove('is-frozen');
        var lv = $('.r16-mk__v .r16-drop__lv', mk), num = $('.r16-mk__v .r16-mk__n', mk), last = n0;
        tween(0.9, function (k) {
          if (lv) { lv.setAttribute('y', (20 * k).toFixed(2)); }
          var v = Math.round(n0 * (1 - k)); if (v !== last) { last = v; if (num) { num.textContent = v; } if (!i) { tick(false, 'drain'); } }
        }, i ? null : fin, function (u) { return u * u; });
      }, easeIO);
    });
  }
  function repaintMarks(pid) { $$('.r16-mk[data-pid="' + pid + '"]').forEach(function (mk) { var c = mk.className.match(/r16-mk--(\w+)/), t = document.createElement('span'); t.innerHTML = markHTML(pid, c ? c[1] : 'row'); mk.replaceWith(t.firstChild); }); }
  /* your friends see it too: one line in the Pool's chat (receipt-row style, no box) */
  function chatFrozen(pid, instant) {
    if (!window.R13B) { return; }
    var P = D.pool(pid), h = '<div class="b-row b-rc r16-frow" data-who="pool" data-g="0"><div class="b-rc__r"><span class="r16-frow__i" aria-hidden="true">' + dropSVG('is-iced') + '</span>' +
      '<span class="b-rc__t"><span class="b-rc__l">' + esc(P.name) + ' froze at ' + STK[pid].n + ' ' + weeksWord(STK[pid].n) + '.</span><span class="b-rc__s">Add anything to thaw it.</span></span></div></div>';
    if (S.screen === 'pool' && S.pool === pid) { window.R13B.push(pid, { k: 'html', h: h }, !instant && !calm); }
    else { X.chatList(pid).push({ k: 'html', h: h }); }
  }

  /* =====================================================================================================================================
     5 · The path on You (Pool's own version of Duolingo's path [a13f2a69]): one vertical path of unlocks that the water fills from the bottom;
     your level is the water's surface. Reached unlocks sit under the water in full colour; the next sits just above the surface (Burger King's
     next unlock first); the rest above as quiet outlines (Apple Fitness [eb8d00f1]). The axis is moments you're part of.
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
  var FIXED = [
    { at: 0, id: 'badge', t: 'Founding badge', s: 'On your profile, forever', ic: 'star' },
    { at: 25, id: 'looks', t: 'Custom card looks', s: 'Choose the look on each of your cards', ic: 'card' },
    { at: 50, id: 'drippy', t: 'Full Drippy', s: 'Plans, books and pays for your Pools', img: 'img/drippy-die.png' },
    { at: 60, id: 'icon', t: 'A Pool app icon', s: 'For your home screen', ic: 'app' },
    { at: 75, id: 'events', t: 'Members-only events', s: 'Pool nights near you', ic: 'ticket' },
    { at: 100, id: 'tee', t: 'Pool Club tee', s: 'The first clothing drop', ic: 'tee' },
    { at: 150, id: 'say', t: 'A say in what’s next', s: 'Vote on what Pool builds next', ic: 'vote' }
  ];
  var LOOKAT = { 10: 'fizz', 20: 'tide', 30: 'deep', 40: OPT === '3' ? null : 'clear' };
  function nodes() {
    var out = FIXED.map(function (f) { return { at: f.at, k: 'fixed', f: f, o: 0 }; });
    [10, 20, 30, 40, 50, 60].forEach(function (a) { out.push({ at: a, k: 'look', o: 0.1 }); });
    out.sort(function (a, b) { return (b.at + b.o) - (a.at + a.o); }); /* far at the top */
    return out;
  }
  var ROW = 76;
  function nextNode() { var n = nodes().slice().reverse(); for (var i = 0; i < n.length; i++) { if (n[i].at > ST.moments) { return n[i]; } } return null; }
  function same(a, b) { return !!a && !!b && a.at === b.at && a.k === b.k; }
  function rowHTML(n, idx) {
    var reached = n.at <= ST.moments, nx = nextNode(), isNext = same(nx, n), cls = 'r16-row' + (reached ? ' is-in' : '') + (isNext ? ' is-next' : ''), node, t, s, tag = 'div', act = '';
    if (n.k === 'fixed') {
      var f = n.f;
      node = '<span class="r16-node' + (f.img ? ' r16-node--img' : '') + '">' + (f.img ? '<img src="' + f.img + '" alt="" draggable="false">' : pi(f.ic)) + '</span>';
      t = f.t; s = isNext ? (nx.at - ST.moments) + ' ' + (nx.at - ST.moments === 1 ? 'moment' : 'moments') + ' to go' : f.s;
    } else {
      var id = LOOKAT[n.at];
      if (reached && id) { node = miniHTML('fd', 'r16-mc--node', lk(id).name).replace('class="r16-mc ', 'data-look="' + id + '" class="r16-mc '); t = lk(id).name; s = 'Summer set · yours'; }
      else if (reached) {
        node = '<span class="r16-seal" aria-hidden="true"><i></i></span>'; t = NM.unlock;
        s = OPT === '3' ? 'Ready to peel' : OPT === '2' ? 'Waiting in your Wallet' : 'Waiting in Friday dinners';
        cls += ' is-sealed'; tag = 'button'; act = ' type="button" data-r16="opensealed"';
      } else { node = '<span class="r16-out r16-out--node" aria-hidden="true"></span>'; t = NM.unlock; s = isNext ? (n.at - ST.moments) + ' moments to go' : 'A look from the Summer set'; }
    }
    return '<' + tag + act + ' class="' + cls + '" data-at="' + n.at + '" data-i="' + idx + '">' + '<span class="r16-row__n">' + node + '</span><span class="r16-row__t"><b>' + esc(t) + '</b><span>' + esc(s) + '</span></span>' +
      '<span class="r16-row__at"' + (reached ? ' hidden' : '') + '><span class="p8-sr">at </span>' + n.at + '<span class="p8-sr"> moments</span></span></' + tag + '>';
  }
  function streakRowHTML(p) {
    var line = lineFor(p.id);
    return '<li><button type="button" class="r16-srow" data-r16="openpool" data-pid="' + p.id + '">' + tileOf(p) + '<span class="r16-srow__t"><b>' + esc(p.name) + '</b><span class="r16-srow__l" data-mkline="' + p.id + '"' + (line ? '' : ' hidden') + '>' + esc(line) + '</span></span>' + markHTML(p.id, 'row') + '</button></li>';
  }
  function tileOf(p) { var c = p.cover ? D.photos[p.cover] : null; return '<span class="r16-tile40" style="--c:' + (POOLC[p.id] || POOLC.fd).top + '">' + (c ? '<img src="' + c + '" alt="" draggable="false">' : '<span class="r16-tile40__k">' + K.faces(p.members.filter(function (m) { return m !== 'you'; }), '', 2) + '</span>') + '</span>'; }
  function youHTML() {
    var ns = nodes();
    return '<div class="r16-ybar" id="r16ybar" aria-hidden="true"><span>' + esc(NM.place) + '</span></div>' +
      '<div class="k-scroll r16-yscroll" id="r16ysc" data-scroller><div class="r16-you">' +
      '<div class="r16-yhead"><h1 class="r16-title" id="r16yt">' + esc(NM.place) + '</h1><p class="r16-ylead">Moments you’re part of: adds, spends, photos and plans. A $5 add counts the same as $500.</p></div>' +
      '<div class="r16-set__h r16-sh"><h2 class="r16-h">Streaks</h2><span class="r16-ex">Example</span></div><ul class="r16-srows">' + D.pools.map(streakRowHTML).join('') + '</ul>' +
      '<div class="r16-path" id="r16path" style="--n:' + ns.length + '"><span class="r16-spine" aria-hidden="true"></span><div class="r16-sea" id="r16sea"></div>' +
      '<span class="r16-lvl" id="r16lvl" aria-hidden="true"><b id="r16lvn">' + ST.moments + '</b> moments</span>' +
      '<p class="p8-sr">You’re at ' + ST.moments + ' moments.</p><ol class="r16-rows">' + ns.map(function (n, i) { return '<li>' + rowHTML(n, i) + '</li>'; }).join('') + '</ol>' +
      '<p class="r16-pfoot">' + esc(NM.cap) + '</p></div></div></div>';
  }
  /* the level (pt from the top of the path) for a count of moments. At rest the surface never sits across a row's words: at a node's own count
     it rests just above that node's words (above the top row when two unlocks share a count); between two counts it moves from there to
     just under the words of the next node, so 46 sits under "Full Drippy · 4 moments to go" (Burger King's next unlock first) */
  function centers(v) { var ns = nodes(); return ns.map(function (n, i) { return n.at === v ? i * ROW + ROW / 2 : null; }).filter(function (y) { return y !== null; }); }
  var CLR = 26; /* half a row's words (36) plus 8 */
  function levelY(m) {
    var vals = nodes().map(function (n) { return n.at; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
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
    s.classList.add('r16-yous'); s.innerHTML = youHTML(); YOU.m = ST.moments;
    var sc = $('#r16ysc', s), path = $('#r16path', s), sea = $('#r16sea', s), bar = $('#r16ybar', s);
    liveAll(s);
    var y = levelY(ST.moments), H = path.offsetHeight, top = y - 60;
    sea.style.top = top + 'px'; sea.style.height = Math.max(120, H - top) + 'px';
    var lv = $('#r16lvl', s); lv.style.top = (y + 10) + 'px';
    var F = YOU.F = KT.Fluid(sea, { color: cssv('--color-sky-2') || '#a9e4ff', deep: mix(cssv('--color-sky-2') || '#a9e4ff', cssv('--color-sky') || '#86cbeb', 0.3), line: 'rgba(255,255,255,.75)', lineW: 1.4, c: 300, damp: 0.6, tiltK: 0.35, depth: H - y, swell: 3.2, swellS: 0.4, men: 0 });
    YOU.sea = sea; YOU.path = path; YOU.top = top;
    /* opens scrolled so the surface sits a third up from the bottom of the screen */
    var vh = sc.clientHeight || innerHeight, at = path.offsetTop + y - vh * 2 / 3;
    sc.scrollTop = sc0 != null ? sc0 : Math.max(0, at);
    var hd = $('#r16yt', s), onS = function () { var past = sc.scrollTop > (hd.offsetTop + hd.offsetHeight - 8); bar.classList.toggle('is-on', past); };
    sc.addEventListener('scroll', onS, { passive: true }); onS();
  }
  /* near the line: coming back to You, the surface rises the last moments to the next node, ticks closing in as it nears the node's line
     (a tick every 10%, every 3% from 75%, doubles in the last 8%), a thump when it reaches it; then the water swells over the node and
     settles above its words */
  function rise(to) {
    if (!YOU.F || !init()) { return; }
    var s = sec('you'), path = $('#r16path', s), F = YOU.F, m0 = ST.moments, nx = nextNode(), m1 = to || (nx ? nx.at : m0 + 4), H = path.offsetHeight, B = Build('rise');
    var lv = $('#r16lvl', s), num = $('#r16lvn', s), rows = $$('.r16-row', s);
    var y0 = levelY(m0), yN = Math.max.apply(null, centers(m1)), y1 = levelY(m1);
    var setY = function (y) { F.depth(H - y, 40); lv.style.top = (y + 10) + 'px'; rows.forEach(function (r) { var c = +r.getAttribute('data-i') * ROW + ROW / 2; if (c >= y - 0.5 && !r.classList.contains('is-in')) { r.classList.add('is-in', 'is-reach'); var a = $('.r16-row__at', r); if (a) { a.hidden = true; } } }); };
    if (calm) { ST.moments = m1; setY(y1); num.textContent = m1; thump('rise-thump'); wait(300, function () { renderYou(true); }); return; }
    var t = 0, dur = 2.0;
    KT.anim(function (dt) {
      t += dt; var p = Math.min(1, t / dur), e = 1 - Math.pow(1 - p, 1.25);
      setY(y0 + (yN - y0) * e); num.textContent = Math.floor(m0 + (m1 - m0) * e + 1e-6); B.feed(e - 1e-6);
      if (p < 1) { return true; }
      ST.moments = m1; num.textContent = m1; thump('rise-thump'); F.shove(-50);
      KT.spring({ x0: yN, x1: y1, k: 90, c: 13, eps: 0.3, veps: 4, set: function (y) { setY(y); }, done: function () { wait(700, function () { renderYou(true); }); } });
      return false;
    });
  }

  /* ---------- Option 3: one sun dot on the You tab when something's ready ---------- */
  function paintDot() {
    var t = $('#tabbar [data-tab="you"]'); if (!t) { return; }
    var on = OPT === '3' && ST.sealed40, d = $('.r16-dot', t);
    if (on && !d) { t.insertAdjacentHTML('beforeend', '<i class="r16-dot" aria-hidden="true"></i><span class="p8-sr r16-dot-sr">, a new look is ready</span>'); }
    if (!on && d) { d.remove(); var sr = $('.r16-dot-sr', t); if (sr) { sr.remove(); } }
  }

  /* =====================================================================================================================================
     Option 1 · In the Pool: earned together. The streak in the Pool page header under the name; the progress to the Pool's next look once,
     as the last line; the sealed look arrives as a moment in the chat; anyone opens it for everyone. Fill the card says when your add is the
     one that opens it ("This add opens a new look"), and its closing-in ticks get the doubles.
     ===================================================================================================================================== */
  function nextLine() { return ST.poolNext === 1 ? '1 moment to a new look' : ST.poolNext + ' moments to a new look'; }
  function paintHeaderNext() { var l = $('#r16hnext'); if (!l) { return; } var w = lineFor('fd'); l.textContent = w || nextLine(); l.classList.toggle('is-warn', !!w); }
  function decoPool() {
    if (OPT !== '1') { return; }
    var h = $('#s-pool #bhead'); if (!h || h._r16) { return; }
    if (S.pool !== 'fd') { return; }
    h._r16 = 1;
    var nm = $('.b-name', h), cl2 = $('.b-cline', h);
    if (nm) { nm.insertAdjacentHTML('afterend', '<p class="r16-hmk">' + markHTML('fd', 'head') + '</p>'); }
    if (cl2) { cl2.insertAdjacentHTML('afterend', '<p class="r16-hnext" id="r16hnext"></p>'); }
    paintHeaderNext();
    if (STK.fd.state === 'frozen') { var mk = $('.r16-mk', h); requestAnimationFrame(function () { var I = MiniIce(mk); if (I) { I.set(1, true); } }); }
  }
  function sealedHTML() {
    var c = ST.chatSealed, L = c && c.look ? lk(c.look) : null;
    var obj = L ? miniHTML('fd', 'r16-mc--moment', L.name).replace('class="r16-mc ', 'data-look="' + L.id + '" class="r16-mc ') : '<span class="r16-pw r16-pw--still">' + miniHTML('fd', 'r16-mc--moment') + coverHTML().replace('<small>Peel from the corner</small>', '') + '</span>';
    var who = c && c.opened ? (c.by === 'you' ? 'You' : D.people[c.by].name) + ' opened it · ' + L.name : 'Anyone can open it';
    return '<div class="b-row b-pm r16-sm" data-who="pool" data-g="0" id="r16sm">' + (L ? '<div class="r16-sm__o">' + obj + '</div>' : '<button type="button" class="r16-sm__o" data-r16="opensealed" aria-label="Open the new look for Friday dinners">' + obj + '</button>') +
      '<div class="b-pm__f"><div class="b-pm__t"><p class="b-pm__c">Friday dinners unlocked a new look</p><p class="b-pm__n">' + esc(who) + '</p></div></div></div>';
  }
  function pushSealed(anim) {
    ST.chatSealed = { opened: false, by: null, look: null };
    var it = { k: 'html', h: sealedHTML(), r16: 'sealed' };
    if (S.screen === 'pool' && S.pool === 'fd' && window.R13B) { window.R13B.push('fd', it, anim && !calm); } else { X.chatList('fd').push(it); }
    ST.poolNext = 10; paintHeaderNext();
    if (anim && !calm) { thump('sealed'); }
  }
  function refreshSealedMoment() {
    var l = X.chatList('fd'), h = sealedHTML(); l.forEach(function (it) { if (it.r16 === 'sealed') { it.h = h; } });
    var el = $('#r16sm'); if (el) { el.outerHTML = h; liveAll($('#r16sm')); }
  }
  /* a cover at rest (the sealed moment): the corner turned up, as on the sheet before you peel */
  function restCovers(root) { $$('.r16-pw--still', root).forEach(function (w) { if (w._pk || !w.offsetWidth) { return; } w._pk = Peel(w, { armed: function () { return false; } }); }); }
  /* Fill the card: your add is the one that crosses the line */
  function decoFill() {
    if (OPT !== '1' || ST.poolNext !== 1) { return; }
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
        if (STK[m.pool] && STK[m.pool].state === 'frozen') { thaw(m.pool); }
        if (OPT === '1' && m.pool === 'fd' && ST.poolNext === 1) { pushSealed(true); }
      });
    }, 250);
  }

  /* =====================================================================================================================================
     Option 2 · In your Wallet: yours to wear. A sealed card at the back of your Wallet stack, like a new pass in Apple Wallet: its white top
     edge shows behind your cards, it rises a little with each moment, and when ready it reads "Ready to peel". The streak sits beside each
     Pool's name on its Wallet card label (Snapchat). Home is locked (R11): nothing else changes.
     ===================================================================================================================================== */
  function peek() { return ST.wallet.ready ? 72 : 36 + (10 - Math.min(10, ST.wallet.toGo)) * 3; }
  function walletText() { return ST.wallet.ready ? 'Ready to peel' : NM.next(ST.wallet.toGo); }
  function decoHome(force) {
    var w = $('#s-home .p11-wallet'); if (!w) { return; }
    if (OPT === '2') {
      var sc = $('.r16-wseal', w);
      if (!sc || force) {
        if (sc) { sc.remove(); }
        w.insertAdjacentHTML('afterbegin', '<button type="button" class="r16-wseal' + (ST.wallet.ready ? ' is-ready' : '') + '" data-r16="wallet" aria-label="' + esc(NM.unlock + '. ' + walletText()) + '"><span class="r16-wseal__t">' + esc(walletText()) + '</span></button>');
      }
      w.style.setProperty('--r16-peek', peek() + 'px'); w.classList.add('r16-wl');
      /* the streak beside each Pool's name on its card label */
      $$(':scope > .k-card[data-pid]', w).forEach(function (c) {
        var pid = c.getAttribute('data-pid'), nmEl = c.querySelector(':scope .p11-wrow > b, :scope .k-card__name'); if (!nmEl || c.querySelector('.r16-mk')) { return; }
        nmEl.insertAdjacentHTML('afterend', markHTML(pid, 'card'));
        if (STK[pid].state === 'frozen') { var mk = $('.r16-mk', c); requestAnimationFrame(function () { var I = MiniIce(mk); if (I) { I.set(1, true); } }); }
        var line = lineFor(pid), m = $('.p11-wm > span:last-child, .k-card__meta', c);
        if (m && line && !c.classList.contains('p10-wfront')) { m.setAttribute('data-mkline', pid); m.textContent = line; }
      });
    }
  }
  /* the card rises a little with each moment (&r16=sealed): 4, 3, 2, 1, then Ready to peel */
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
    var w = $('#s-home .p11-wallet'), sc = w && $('.r16-wseal', w); if (!sc) { return; }
    var from = parseFloat(getComputedStyle(w).getPropertyValue('--r16-peek')) || 40, to = peek();
    $('.r16-wseal__t', sc).textContent = walletText(); sc.setAttribute('aria-label', NM.unlock + '. ' + walletText()); sc.classList.toggle('is-ready', !!ready2 || ST.wallet.ready);
    if (calm) { w.style.setProperty('--r16-peek', to + 'px'); return; }
    KT.spring({ x0: from, x1: to, k: 260, c: 22, eps: 0.1, veps: 2, set: function (v) { w.style.setProperty('--r16-peek', v.toFixed(2) + 'px'); } });
  }

  /* =====================================================================================================================================
     The card screen (R15, locked): the look you put on is on your card from then
     ===================================================================================================================================== */
  function decoCard() {
    var SH = window.R15.sheet && window.R15.sheet(), MY = window.R15.card && window.R15.card(); if (!SH || !MY || MY._r16 || !ST.on.fd) { return; }
    MY._r16 = Look(MY.el, ST.on.fd, { C: MY, mask: MY.words });
  }

  /* =====================================================================================================================================
     Wiring: the app renders its screens; Round 16 decorates them as they appear (a MutationObserver, before paint)
     ===================================================================================================================================== */
  function decorate() {
    if (!init()) { return; }
    var you = sec('you'); if (you && !you.hidden && !$('#r16path', you) && $('.p8-meh, .k-scroll', you)) { renderYou(); }
    decoHome(); decoPool(); decoFill(); decoCard(); paintDot();
    var sm = $('#r16sm'); if (sm) { liveAll(sm); restCovers(sm); }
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
    var t = e.target.closest('[data-r16]'); if (!t) { return; }
    var k = t.getAttribute('data-r16'); e.preventDefault(); e.stopPropagation();
    if (k === 'close') { var SH = R15K.top(); if (SH) { R15K.closeSheet(SH); } }
    else if (k === 'puton') { putOn(); }
    else if (k === 'pick') { finishPut(t.getAttribute('data-pid')); }
    else if (k === 'peelkey') { if (UN && UN.peel && UN.armed) { UN.peel.auto(0.9); } }
    else if (k === 'opensealed') {
      if (OPT === '3' || t.closest('#r16sm')) { openUnlock({ from: t, where: t.closest('#r16sm') ? 'pool' : 'path', at: +(t.getAttribute('data-at') || 40) }); }
      else if (OPT === '2') { goHome(); }
      else { openPool(); }
    }
    else if (k === 'wallet') { if (ST.wallet.ready) { openUnlock({ from: t, where: 'wallet' }); } else { goYou(); } }
    else if (k === 'openpool') { openPool(t.getAttribute('data-pid')); }
  }, true);
  function goYou() { var b = $('#tabbar [data-tab="you"]'); if (b) { b.click(); } }
  function goHome() { var b = $('#tabbar [data-tab="home"]'); if (b) { b.click(); } }
  function openPool(pid) { if (window.P8 && window.P8.showPool) { window.P8.showPool(pid || 'fd'); } else { S.pool = pid || 'fd'; S.poolFrom = S.screen || 'home'; X.renderPool(); X.show('pool', 'push'); } }

  /* ---------- the switcher and the judge ---------- */
  function play(kind) {
    if (!init()) { return; }
    while (R15K.top()) { R15K.closeSheet(R15K.top(), null, true); }
    var on = function (scr, fn) { if (S.screen !== scr) { if (scr === 'you') { goYou(); } else if (scr === 'home') { goHome(); } else { openPool('fd'); } wait(calm ? 0 : 450, fn); } else { fn(); } };
    var home = OPT === '1' ? 'pool' : OPT === '2' ? 'home' : 'you';
    if (kind === 'unlock' || kind === 'peel') {
      var auto = kind === 'peel';
      if (OPT === '1') { on('pool', function () { if (!ST.chatSealed || ST.chatSealed.opened) { pushSealed(false); } wait(200, function () { openUnlock({ where: 'pool', auto: auto, pick: auto ? 'caustics' : null }); }); }); }
      else if (OPT === '2') { on('home', function () { ST.wallet = { toGo: 0, ready: true }; decoHome(true); wait(200, function () { openUnlock({ where: 'wallet', auto: auto, pick: auto ? 'caustics' : null }); }); }); }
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
    else if (kind === 'moment' || kind === 'wallet' || kind === 'dot') { play('sealed'); }
    else if (kind === 'looks') {
      if (!ST.on.fd) { ST.on.fd = 'caustics'; }
      var openC = function () { var b = $('#s-pool [data-t="card"]'); if (b) { b.click(); } };
      if (S.screen !== 'pool') { openPool('fd'); wait(calm ? 0 : 500, openC); } else { openC(); }
    }
    else if (kind === 'fill') { on('pool', function () { S.add.pid = 'fd'; S.add.amt = '40'; S.add.from = 'pool'; if (window.R14 && window.R14.open) { window.R14.open(''); } }); }
    else if (kind === 'sealed') {
      if (OPT === '1') { on('pool', function () { if (window.R13B && window.R13B.friend) { window.R13B.friend(); wait(calm ? 300 : 2400, function () { pushSealed(true); }); } else { pushSealed(true); } }); }
      else if (OPT === '2') { on('home', function () { ST.wallet = { toGo: 4, ready: false }; decoHome(true); walletRise(); }); }
      else { on('home', function () { ST.sealed40 = false; paintDot(); wait(calm ? 200 : 900, function () { ST.sealed40 = true; paintDot(); tick(false, 'dot'); }); }); }
    }
  }
  /* Add $20: through the locked add flow on the Pool page (option 1); elsewhere a direct demo of what it does */
  function addTwenty() {
    if (OPT === '1' && window.R14 && window.R14.open && S.screen === 'pool') {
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
    opt: OPT, name: NK, mode: MODE, _pick: pickLook, NAMES: NAMES, LOOKS: LOOKS, ST: ST, STK: STK, log: LOG, play: play, unlock: openUnlock, putOn: putOn, freeze: freeze, thaw: thaw, melt: melt, rise: rise,
    fillExtra: function (pid) { return OPT === '1' && ST.poolNext === 1 && (pid || 'fd') === 'fd' ? 22 : 0; },
    renderYou: renderYou, levelY: levelY, un: function () { return UN; }, you: function () { return YOU; }, Look: Look, toast: toast, ROW: ROW, REL: REL, TH: TH, pushSealed: pushSealed, walletRise: walletRise,
    feel: function () { var B = Build('feel'), u = 0; KT.anim(function (dt) { u += dt / 1.4; B.feed(Math.min(1, u)); if (u >= 1) { thump('feel'); return false; } return true; }); }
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
      else if (r === 'thaw' || r === 'melt') { freeze('fd', true); if (!still) { wait(t0 + 500, function () { if (r === 'thaw') { addTwenty(); } else { melt('fd'); } }); } else if (r === 'melt') { STK.fd.state = 'melted'; repaintMarks('fd'); setLines('fd'); } else { thaw('fd'); } }
    };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
