/* Round 13c · after the system (r13c2): the same Pool page, rebuilt to follow DESIGN.md (tokens in tokens.css, rules in CHANGES.md).
   Round 13c · the Pool page, merged. Loaded after r12.js (the liquid is R12.kit.Fluid). app.js hands the Pool page to R13B.render.
   One page: Messages-grade bubbles (option 1 of 13b, "people are used to it"), the photo moments as the big objects (option 2),
   money as receipt rows. The options this round are three backgrounds on the same page:
   ?opt=1 Sky (the website's sky as the page, white bubbles) · ?opt=2 Pool colour (a light warm tint of the Pool's colour)
   ?opt=3 Photo (the Pool's cover photo behind the header, fading to the page colour).
   The water sits at the bottom, 0.3pt per dollar, with the white bar floating fully inside it. A friend's add drops from their face.
   Stickers: face and object cut-outs plus Drippy; "+" in the tray makes your own from a photo (MediaPipe's selfie segmenter, on the
   phone); pick one up and drag it (it lifts, lags a little, tilts with speed), drop it on a photo and it slaps on, flick it and it flies.
   Deep links: ?opt=1|2|3&s=pool&p=fd&r13=friend|spend|drippy|approve|stickers|make. Names, photos, places and amounts are examples. */
(function () {
  'use strict';
  var html = document.documentElement, qs = new URLSearchParams(location.search);
  /* Round 14: the Pool page is the locked one (R13c option 2, the Pool's own light tint); ?opt= now picks the landing (r14.js) */
  var OPT = '2', L14 = '2'; /* option 2 locked 10 Dec. Round 15: ?opt= picks the card screen (r15.js); the landing is always the locked one */
  var X, S, D, K, KT, fmt, calm = false, still = false, reduced = false, ready = false;
  var BAR_H = 48, BAR_B = 32, BASE = 44, PER = 0.3, SLACK = 14;
  /* the bar rests 32pt above the bottom edge whatever the balance (the thumb's spot) and rides the surface above it; the water is
     44pt + 0.3pt per dollar deep ($240 → 116pt, +$40 → +12pt, −$60 → −18pt) and never drops below the bar's floating line */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; fmt = X.fmt; calm = X.calm; KT = window.R12.kit; ready = true;
    /* still (the judge's frozen stills) skips motion; reduced motion keeps the water still and shortens the drop and the slap */
    still = !!K.still; reduced = calm && !still;
    html.classList.add('r13b', 'r13c'); html.setAttribute('data-bopt', OPT);
    return true;
  }
  function pid() { return S.pool || 'fd'; }
  function sec() { return $('#s-pool'); }
  function pc() { var s = sec(); return (s && getComputedStyle(s).getPropertyValue('--t-pool').trim()) || '#D93042'; }
  function nm(id) { return id === 'drippy' ? 'Drippy' : D.people[id].name; }
  function face(id, cls) { return '<img class="' + (cls || '') + (id === 'drippy' ? ' is-dri' : '') + '" src="' + (id === 'drippy' ? D.drippyImg : D.people[id].face) + '" alt="' + esc(nm(id)) + '" draggable="false">'; }
  function added(p) { var m = D.pool(p).members; return m.filter(function (id) { return (KT.CONTR[id] || 0) > 0; }).length + ' of ' + m.length + ' deposited'; }
  function rgb(hex) { var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) { return null; } var n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(hex, base, k) { var a = rgb(hex), b = rgb(base); if (!a || !b) { return base; } return 'rgb(' + a.map(function (v, i) { return Math.round(b[i] + (v - b[i]) * k); }).join(',') + ')'; }
  function lighter(hex, k) { return mix(hex, '#FFFFFF', 1 - k); }
  /* the sign is drawn in Figtree: Titan One's minus has the same shape as its hyphen. The text is still U+2212. */
  function money(n, sign) { return (sign ? '<span class="b-sg' + (sign < 0 ? ' is-minus' : '') + '">' + (sign > 0 ? '+' : '\u2212') + '</span>' : '') + fmt(n); } /* R15: is-minus, drawn and kerned in r15.css */

  /* ---------- Example data for this round ---------- */
  var DAY = { Yesterday: '6:10 pm', Today: '7:42 pm' };
  var MSUB = { m1: 'Pool card · 7:42 pm', m4: 'Yesterday · 6:12 pm' };
  var PLAN = { vote: 'Friday 8 pm · Picking a spot', won: 'Friday 8 pm · Seoul Garden won', held: 'Friday 8 pm · Table held' };
  var POLL = [{ n: 'Seoul Garden', s: 'Korean BBQ · 10 min away', v: ['maya', 'leo'] }, { n: 'Pho 88', s: 'Pho · 6 min away', v: ['jo'] }, { n: 'Smoke & Co', s: 'BBQ · 12 min away', v: ['sam'] }];
  var COVER = 'hotpot'; /* the Pool's cover photo (option 3): its own group photo (data.js), a card at the top of the chat history */
  /* Stickers: face cut-outs of the Pool's members and object cut-outs from the app's photos (r13c/tools/make_stickers.py), plus Drippy,
     the existing image die-cut on its own outline. w = size on a photo (pt): the sticker part is 56; from = the photo it was cut out of (never offered back onto it). */
  var STK = {
    nia:      { src: 'img/stk-nia.png', w: 56, name: 'Nia', from: 'laugh' },
    hiker:    { src: 'img/stk-hiker.png', w: 56, name: 'a friend on the trail', from: 'trail' },
    drippy:   { src: 'img/drippy-die.png', w: 56, name: 'Drippy' },
    thermos:  { src: 'img/stk-thermos.png', w: 56, name: 'the thermos', from: 'hotpot' },
    backpack: { src: 'img/stk-backpack.png', w: 56, name: 'the backpack', from: 'trail' }
  };
  var TILT = { nia: 4, hiker: -6, drippy: -4, thermos: 6, backpack: -5 };
  var DEF = ['nia', 'hiker', 'drippy', 'thermos', 'backpack'], MINE = [], SLOTS = 5;
  function photoOfM(id) { var m = D.moment(id); return m && m.photo; }
  function trayFor(id) { var ph = photoOfM(id); return MINE.concat(DEF.filter(function (k) { return STK[k].from !== ph; })).slice(0, SLOTS); }
  /* stuck on a photo: [who stuck it, sticker, x %, y %, rotation] */
  var PLACED = { m1: [['leo', 'nia', 81, 17, 8]], m4: [['maya', 'drippy', 82, 16, -6]] };
  /* where a flicked sticker lands without covering a face (% of the photo) */
  var SPOTS = { m1: [[43, 15], [62, 14], [24, 16], [81, 17]], m4: [[18, 15], [50, 12], [82, 16]] };
  var NEED = 3;
  var AP = { by: ['maya'], open: false, done: false, paid: false };
  var ICON = { sticker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.2A8.4 8.4 0 1 1 12.8 3.6"/><path d="M8.6 14.2c.9 1.3 2 2 3.4 2s2.5-.7 3.4-2"/><path d="M9 9.6v.6M15 9.6v.6"/><path d="M18.5 2.8v5.4M15.8 5.5h5.4"/></svg>',
               drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4c3.4 4 5.8 7.3 5.8 10.3a5.8 5.8 0 0 1-11.6 0c0-3 2.4-6.3 5.8-10.3z"/></svg>',
               table: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M9 14.6l2 2 4-4.2"/></svg>',
               bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"/><path d="M10 20.5h4"/></svg>',
               dessert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14l-2 7.5a1.5 1.5 0 0 1-1.4 1H8.4a1.5 1.5 0 0 1-1.4-1z"/><path d="M6.5 12a5.5 5.5 0 0 1 11 0"/><path d="M12 6.5V4"/></svg>',
               make: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5v13M5.5 12h13"/></svg>' };
  function ic(n, cls) { return ICON[n] ? ICON[n].replace('<svg', '<svg class="b-i' + (cls ? ' ' + cls : '') + '"') : K.icon(n, 'b-i' + (cls ? ' ' + cls : '')); }
  function plan() { return AP.paid ? PLAN.held : AP.open ? PLAN.won : PLAN.vote; }
  function asks() {
    var a = [];
    if (!AP.open && !AP.paid) { a.push(['table', 'Hold a table at the winner']); }
    a.push(['bell', 'Remind everyone it’s at 8'], ['drop', 'What’s left in the Pool?']);
    if (AP.open || AP.paid) { a.push(['dessert', 'Ideas for after dinner']); }
    return a;
  }

  /* ---------- The page: one header for all three backgrounds ---------- */
  function head(p) {
    var P = D.pool(p);
    return '<header class="b-head" id="bhead">' +
      '<div class="b-bar"><button class="b-circ" data-back aria-label="Back to Pools">' + K.icon('back') + '</button>' +
      '<button class="b-circ" data-t="card" aria-label="The Pool card, ending ' + D.cards[p].last4 + '">' + K.icon('card') + '</button></div>' +
      '<div class="b-ctr"><h1 class="b-name">' + esc(P.name) + '</h1><p class="k-money b-bal" id="pbal">' + fmt(S.bal[p]) + '</p>' +
      '<p class="b-cline"><span id="bcnt">' + added(p) + '</span> · <span id="bplan">' + esc(plan()) + '</span> · Example</p></div></header>';
  }
  function composer(p) {
    var n = esc(D.pool(p).name);
    return '<div class="b-comp" id="bcomp"><form class="b-form" data-bform autocomplete="off">' +
      '<button type="button" class="b-plus" data-add="' + p + '" aria-label="Add money to ' + n + '">' + K.icon('plus') + '</button>' +
      '<input id="bin" type="text" placeholder="Message" aria-label="Message ' + n + '" enterkeyhint="send">' +
      '<button type="button" class="b-dri" id="bdri" aria-label="Ask Drippy" aria-haspopup="menu" aria-expanded="false" commandfor="basks" command="toggle-popover"><img src="' + D.drippyImg + '" alt="" draggable="false"></button>' +
      asksHTML() +
      '<button type="submit" class="b-send" aria-label="Send">' + K.icon('send') + '</button></form></div>';
  }
  function setBg(s) {
    /* 1 and 3 · sky 3; 2 · the Pool's own light tint (pool-red-tint for a red Pool): set in r13c.css by [data-bopt], read back for the browser bar */
    var meta = $('meta[name="theme-color"]'); if (meta) { meta.setAttribute('content', getComputedStyle(s).backgroundColor); }
  }
  function render(s, p) {
    if (!init()) { return; }
    var coming = S.screen && S.screen !== 'pool';
    s.classList.add('b-page'); s.setAttribute('data-bopt', OPT); setBg(s);
    s.innerHTML = head(p) + '<div class="b-scroll" id="bscroll" data-scroller><div class="b-stream" id="cstream" aria-live="polite">' + stream(p) + '</div></div>' +
      '<div class="b-fade" id="bfade" aria-hidden="true"></div><div class="b-sea" id="bsea"></div><canvas class="b-fx" id="bfx" aria-hidden="true"></canvas>' + composer(p) +
      '<input class="b-file" id="bfile" type="file" accept="image/*" tabindex="-1" aria-hidden="true">';
    regroup();
    var host = $('#bsea', s);
    host._F = KT.Fluid(host, { color: pc(), deep: deep(), deeper: deeper(), layer: layer, line: 'rgba(255,255,255,.62)', lineW: 1.2, head: 0, c: 440, damp: 0.45, tiltK: 0.3, depth: depthFor(p), men: 0, swell: 4.2, swellS: 0.55 });
    metrics(); requestAnimationFrame(metrics); setTimeout(metrics, 120);
    floatBar(s, host._F);
    toEnd(false);
    if (coming && !calm) { setTimeout(function () { if (host._F) { host._F.shove(-90); } }, 330); }
    wireComposer(s); wireAsks(s); wireHair(s);
    $('#bfile', s).addEventListener('change', function (e) { var f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) { make(f); } });
    $$('.b-hold', s).forEach(wireHold);
  }
  /* the level: 44pt + 0.3pt per dollar, so $240 is 116pt deep, +$40 is 12pt up and −$60 is 18pt down */
  function safeB() { var c = getComputedStyle(document.documentElement).getPropertyValue('--k-safe-b'); return parseFloat(c) || 0; }
  function deep() { return (KT.DEEP && KT.DEEP[pid()]) || mix(pc(), '#000000', 0.75); }
  /* Round 14: money on its way counts in the level (0.3pt per dollar) and shows as its own flat layer on top; HOLD keeps it back until
     it lands (the drop in option 2, arriving on the page in option 1) */
  var HOLD = {}, TWOS = {};
  function shownPend(p) { return HOLD[p] ? 0 : (S.pend[p] || 0); }
  function depthFor(p) { return cl(Math.max(BAR_B + BAR_H * 0.55, BASE + (S.bal[p] + shownPend(p)) * PER), 0, 230) + safeB(); }
  function layerB(p) { return cl(Math.max(BAR_B + BAR_H * 0.55, BASE + S.bal[p] * PER), 0, 230) + safeB(); }
  function layer() {
    var p = pid(), st = TWOS[p] || (TWOS[p] = { k: 0, t: 0 }), to = shownPend(p) > 0 ? 1 : 0, now = performance.now();
    st.k = calm ? to : st.k + (to - st.k) * (1 - Math.exp(-Math.max(0, now - (st.t || now)) / 120)); st.t = now;
    return st.k > 0.001 ? { b: layerB(p), k: st.k } : null;
  }
  function deeper() { return getComputedStyle(document.documentElement).getPropertyValue('--color-red-3').trim() || '#730816'; }
  function liquid() { var h = $('#bsea'); return h && h._F; }
  function relevel(rate) { var F = liquid(); if (F) { F.depth(depthFor(pid()), rate || 2.2); } }
  /* the white bar rests at the thumb's height whatever the balance and rides the water over it: it bobs with the surface and tilts
     with its slope (water on all four sides). It is placed by layout plus a small rotation, both set in the same frame as the water.
     The chat ends just above the water: it moves up only when the water rises past a little slack, and never slides down. */
  function floatBar(s, F) {
    var bar = $('#bcomp', s), sc = $('#bscroll', s), y = 0, v = 0, a = 0, va = 0, lastY = null, lastA = null, cut = null, cut0 = null, lastCut = -1;
    KT.anim(function (dt) {
      if (!s.isConnected || !bar.isConnected || !F.host.isConnected) { return false; }
      if (!F.W || F.lv < 0) { return true; }
      /* Round 14: the bar is a long float, so it follows the best-fit line under its whole length (short ripples cancel out), tilts at
         most 2° and is critically damped: after a drop it is level again within about a second */
      var xl = 44, xr = F.W - 44, rest = F.CH - F.lv, n = 15, sum = 0, sx = 0, sxy = 0, sxx = 0, mx = (xl + xr) / 2;
      for (var i = 0; i < n; i++) { var xx = xl + (xr - xl) * i / (n - 1), hh = rest - F.sy(xx); sum += hh; sx += xx - mx; sxy += (xx - mx) * hh; sxx += (xx - mx) * (xx - mx); }
      var tY = 0.5 * sum / n, tA = cl(Math.atan(sxy / sxx) * 57.3 * 0.45, -2, 2);
      /* level whenever the water is at rest (the swell, the hand sway and a settling slosh stay under 3.5pt) and always while you type */
      var ex = 0; if (F.h) { var mh = 0; for (var j = 0; j < F.N; j++) { mh += F.h[j]; } mh /= F.N; for (j = 0; j < F.N; j++) { ex = Math.max(ex, Math.abs(F.h[j] - mh)); } }
      var focus = document.activeElement && document.activeElement.id === 'bin';
      tA *= focus ? 0 : cl((ex - 3.5) / 4, 0, 1);
      if (calm) { y = 0; a = 0; } else if (dt) { v += (110 * (tY - y) - 15 * v) * dt; y += v * dt; va += (90 * (tA - a) - 19 * va) * dt; a += va * dt; }
      var b = BAR_B + safeB() + y, yr = Math.round(b * 2) / 2, ar = Math.round(-a * 20) / 20;
      if (yr !== lastY) { lastY = yr; bar.style.bottom = yr + 'px'; }
      if (ar !== lastA) { lastA = ar; bar.style.transform = ar ? 'rotate(' + ar + 'deg)' : ''; }
      s._barTop = b + BAR_H;
      var want = F.tg + 6;
      if (cut0 === null) { cut0 = cut = want; }
      cut0 = Math.max(cut0, want - SLACK);
      cut = dt && !calm ? cut + (cut0 - cut) * (1 - Math.exp(-5 * dt)) : cut0;
      var cr = Math.round(cut);
      if (cr !== lastCut) {
        var atEnd = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 48;
        lastCut = cr; s.style.setProperty('--b-cut', cr + 'px');
        if (atEnd && !s._lock && !sc._g) { sc.scrollTop = sc.scrollHeight; }
      }
      return true;
    });
  }
  /* the header's hairline shows once the chat is scrolled: a scroll-driven fade in r13c.css; where scroll-driven animations are
     missing, a passive scroll listener sets .is-top instead (Modern Web Guidance · shrinking-header-on-scroll fallback) */
  var HAS_SDA = !!(window.CSS && CSS.supports && CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)'));
  function wireHair(s) {
    if (HAS_SDA) { return; }
    var sc = $('#bscroll', s), h = $('#bhead', s), f = function () { h.classList.toggle('is-top', sc.scrollTop < 8); };
    sc.addEventListener('scroll', f, { passive: true }); f(); requestAnimationFrame(f);
  }
  function metrics() {
    var s = sec(), h = $('#bhead', s); if (!h) { return; }
    s.style.setProperty('--b-top', h.offsetHeight + 'px');
  }
  function toEnd(smooth) {
    var sc = $('#bscroll'); if (!sc) { return; }
    if (smooth && !calm) { glide(sc, null); return; }
    sc.scrollTop = sc.scrollHeight; requestAnimationFrame(function () { if (!sc._g) { sc.scrollTop = sc.scrollHeight; } });
  }
  /* the chat glides to a new place on a spring (never a jump): new rows arrive from below and the chat slides up to show them */
  function glide(sc, to) {
    var from = sc.scrollTop, id = (sc._gid || 0) + 1, end = function () { return to == null ? sc.scrollHeight - sc.clientHeight : to; };
    sc._gid = id; sc._g = true;
    KT.spring({ x0: 0, x1: 1, k: 110, c: 21, eps: 0.002, veps: 0.02, set: function (u) { if (sc._gid === id) { sc.scrollTop = from + (end() - from) * u; } }, done: function () { if (sc._gid === id) { sc._g = false; sc.scrollTop = end(); } } });
  }

  /* ---------- The chat: bubbles; money as receipt rows; a photo moment is the big object ---------- */
  function rows(it) {
    if (it.k === 'sys') { return []; }
    if (it.k === 'mine' && L14 === '2' && it.m && it.m.pend) { return [{ k: 'mb', who: 'you', m: it.m }]; }
    if (it.k === 'm' || it.k === 'mine') {
      var m = it.m || D.moment(it.id), out = [m.photo ? { k: 'pm', who: m.who, m: m } : { k: 'rc', who: m.who, m: m }];
      if (m.note) { out.push({ k: 'msg', who: m.who, t: m.note }); }
      return out;
    }
    if (it.k === 'dri') { return [{ k: 'dri', who: 'drippy', t: it.t, poll: it.poll }]; }
    if (it.k === 'ap') { return [{ k: 'ap', who: 'drippy' }]; }
    return [it];
  }
  function rich(t) { return esc(t).replace(/@Drippy/gi, '<b class="b-at">@Drippy</b>'); }
  function what(m) { return m.say || (m.kind === 'add' ? 'deposited' : 'spent on ' + m.what); }
  function sub(m) { return m.sub || MSUB[m.id] || (m.pend ? 'On its way' : m.kind === 'add' ? 'Just now' : 'Pool card · just now'); }
  function placed(s, mine) {
    var k = STK[s[1]] ? s[1] : 'drippy', w = STK[k].w;
    return '<span class="b-stk' + (mine ? ' is-mine' : '') + '" data-k="' + s[1] + '" style="left:' + s[2] + '%;top:' + s[3] + '%;--r:' + s[4] + 'deg;--w:' + w + 'px"><img src="' + STK[k].src + '" alt="" draggable="false"></span>';
  }
  function photoHTML(m) {
    return '<div class="b-ph" data-ph="' + m.id + '"><img src="' + D.photos[m.photo] + '" alt="' + esc(nm(m.who)) + '’s photo" draggable="false">' +
      (PLACED[m.id] || []).map(function (s) { return placed(s, s[0] === 'you'); }).join('') + '</div>';
  }
  function rcHTML(m, cls) {
    return '<div class="b-rc__r' + (cls || '') + '">' + face(m.who, 'b-rc__f b-face') + '<span class="b-rc__t"><span class="b-rc__l"><b>' + esc(nm(m.who)) + '</b> ' + esc(what(m)) + '</span><span class="b-rc__s">' + esc(sub(m)) + '</span></span>' +
      '<span class="k-money b-rc__a">' + money(m.amount, m.kind === 'add' ? 1 : -1) + '</span></div>';
  }
  function rowHTML(r) {
    if (r.k === 'day') { return '<p class="b-day"><b>' + esc(r.t) + '</b> ' + esc(DAY[r.t] || '') + '</p>'; }
    if (r.k === 'html') { return r.h; }
    var me = r.who === 'you', dri = r.who === 'drippy', m = r.m;
    var open = function (k, g, extra) { return '<div class="b-row b-' + k + (me ? ' is-me' : '') + (dri ? ' is-dri' : '') + '" data-who="' + r.who + '" data-g="' + (g ? 1 : 0) + '"' + (m ? ' data-m="' + m.id + '"' : '') + (extra || '') + '>'; };
    /* a receipt row: who, what, when, and the amount (Venmo's payment line, inside the chat) */
    if (r.k === 'rc') { return open('rc', false) + rcHTML(m) + '</div>'; }
    /* Round 14 option 2: your add as a full-colour moment on your side: the glossy card part as a bubble, your face at its foot */
    if (r.k === 'mb') {
      return '<div class="b-row b-mb is-me is-first is-last" data-who="you" data-g="0" data-m="' + m.id + '"><div class="b-col"><div class="r14-mb" role="group" aria-label="You deposited ' + fmt(m.amount) + ', on its way">' +
        '<span class="k-money">+' + fmt(m.amount) + '</span></div><p class="r14-mb__c">On its way · lands when your bank sends it</p></div>' + face('you', 'b-av r14-mb__f') + '</div>';
    }
    /* a photo moment, the big object: the receipt line, the photo across the chat, the caption and who stuck a sticker on */
    if (r.k === 'pm') {
      var n = stuckLine(m.id);
      return open('pm', false) + rcHTML(m, ' b-pm__h') + photoHTML(m) +
        '<div class="b-pm__f" data-acts="' + m.id + '"><div class="b-pm__t">' + (m.cap ? '<p class="b-pm__c">' + esc(m.cap) + '</p>' : '') +
        '<p class="b-pm__n"' + (n ? '' : ' hidden') + '>' + esc(n) + '</p></div>' +
        '<button class="b-side" data-b="tray" data-id="' + m.id + '" aria-label="Stickers for this photo" aria-expanded="false">' + ic('sticker') + '</button></div></div>';
    }
    var av = me ? '' : face(r.who, 'b-av');
    var name = me ? '' : '<p class="b-nm">' + esc(nm(r.who)) + '</p>';
    if (r.k === 'dri') { var tx = r.poll && (AP.open || AP.paid) ? r.t.replace(/\s*Tap one to vote\.?/, '') : r.t; return open('msg', true) + av + '<div class="b-col">' + name + '<div class="b-bub b-bub--dri"><p class="b-dtx">' + rich(tx) + '</p>' + (r.poll ? pollHTML() : '') + '</div></div></div>'; }
    if (r.k === 'ap') { return open('msg', true, ' data-k="ap"') + av + '<div class="b-col b-col--ap">' + name + apHTML() + '</div></div>'; }
    if (r.k === 'typing') { return open('msg', true) + av + '<div class="b-col">' + name + '<div class="b-bub b-bub--dri b-typing" aria-label="Drippy is typing"><i></i><i></i><i></i></div></div></div>'; }
    return open('msg', true) + av + '<div class="b-col">' + name + '<div class="b-bub">' + rich(r.t) + '</div></div></div>';
  }
  function stuckLine(id) {
    var l = (PLACED[id] || []).map(function (s) { return s[0]; }).filter(function (w, i, a) { return a.indexOf(w) === i; });
    if (!l.length) { return ''; }
    var n = l.map(function (w) { return w === 'you' ? 'you' : nm(w); });
    var t = (n.length > 2 ? n.slice(0, 2).join(', ') + ' and ' + (n.length - 2) + ' more' : n.join(' and ')) + ' stuck one on';
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function votes(i) { return POLL[i].v.concat(S.vote.fd === i ? ['you'] : []); }
  /* Drippy's vote: three plain lines; once a place has won, the radios go and the winner is marked */
  function pollHTML() {
    var closed = AP.open || AP.paid;
    return '<div class="b-poll' + (closed ? ' is-closed' : '') + '" role="group" aria-label="Vote">' + POLL.map(function (o, i) {
      var v = votes(i), on = S.vote.fd === i, win = closed && i === 0;
      var inner = (closed ? '' : '<span class="b-opt__c">' + K.icon('check') + '</span>') +
        '<span class="b-opt__m"><b>' + (win ? K.icon('check', 'b-opt__w') : '') + esc(o.n) + '</b><span>' + esc(o.s) + '</span></span>' +
        '<span class="b-opt__v"><span class="b-opt__f">' + v.slice(0, 3).map(function (w) { return face(w); }).join('') + '</span><span class="b-opt__n">' + v.length + '</span></span>';
      return closed ? '<div class="b-opt' + (win ? ' is-win' : '') + '">' + inner + '</div>' : '<button class="b-opt' + (on ? ' is-on' : '') + '" data-b="vote" data-i="' + i + '" aria-pressed="' + on + '">' + inner + '</button>';
    }).join('') + '</div>';
  }
  var AP_ORDER = ['maya', 'you', 'leo'];
  function apLabel() { var n = AP.by.length; return n >= NEED ? 'Approved · ' + n + ' of ' + NEED : AP.done ? 'You approved · ' + n + ' of ' + NEED : 'Hold to approve'; }
  function apStatus() { var n = AP.by.length; return n === 1 ? 'Kayla approved · 1 of ' + NEED : namesLine(); }
  function apFaces() { return AP_ORDER.map(function (id) { return '<span class="b-apf' + (AP.by.indexOf(id) >= 0 ? ' is-on' : '') + '" data-ap="' + id + '">' + face(id) + '</span>'; }).join(''); }
  function namesLine() { var n = AP.by.map(function (id) { return id === 'you' ? 'you' : nm(id); }); return n.length === 1 ? n[0] : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1]; }
  function holdHTML() {
    var lbl = apLabel();
    return '<button class="b-hold' + (AP.done ? ' is-done' : '') + '" id="bhold" aria-label="' + (AP.done ? 'You approved' : 'Hold to approve the $60 deposit') + '">' +
      '<span class="b-glass" id="bglass">' + K.icon('check', 'b-glass__k') + '</span>' +
      '<span class="b-hold__t"><b id="bholdl">' + lbl + '</b><span class="b-ap__w"><span class="b-ap__f" id="bapf">' + apFaces() + '</span><span class="b-ap__s" id="baps">' + apStatus() + '</span></span></span></button>';
  }
  function apHTML() {
    return '<div class="b-bub b-bub--dri b-ap" id="bap"><p>Seoul Garden won. Want me to hold the table for 6, Friday at 8?</p>' +
      '<p class="b-ap__m"><b>$60</b> deposit from the Pool card</p>' +
      '<div class="b-apx" id="bapx">' + holdHTML() + '</div></div>';
  }
  function coverHTML(p) {
    var P = D.pool(p);
    return '<div class="b-cov"><img src="' + D.photos[COVER] + '" alt="' + esc(P.name) + ', the group photo" draggable="false"><p class="b-cov__t"><b>' + esc(P.name) + '</b> · ' + P.members.length + ' in · Example</p></div>';
  }
  function stream(p) {
    var out = OPT === '3' ? coverHTML(p) : '';
    X.chatList(p).forEach(function (it) { rows(it).forEach(function (r) { out += rowHTML(r); }); });
    return out;
  }
  /* runs: one name on top, one face at the foot (Messages); Drippy's rows carry its name only */
  function regroup() {
    var st = $('#cstream'); if (!st) { return; }
    var same = function (a, b) { return a && b && a.classList.contains('b-row') && b.classList.contains('b-row') && a.getAttribute('data-g') === '1' && b.getAttribute('data-g') === '1' && a.getAttribute('data-who') === b.getAttribute('data-who'); };
    $$('.b-row', st).forEach(function (r) {
      r.classList.toggle('is-first', !same(r.previousElementSibling, r));
      r.classList.toggle('is-last', !same(r, r.nextElementSibling));
    });
  }
  function push(p, it, anim) {
    if (!init()) { return null; }
    var l = X.chatList(p); l.push(it);
    if (it.k === 'ap') { AP.open = true; refreshPoll(); setPlan(); }
    var st = $('#cstream'); if (!st || p !== pid()) { return null; }
    var el = null;
    rows(it).forEach(function (r) { st.insertAdjacentHTML('beforeend', rowHTML(r)); el = el || st.lastElementChild; });
    regroup(); toEnd(!!anim);
    if (anim && !calm) { var n = el; while (n) { if (!n.classList.contains('b-mb')) { rise(n); } n = n.nextElementSibling; } }
    $$('.b-hold', st).forEach(wireHold);
    return el;
  }
  function rise(el) {
    var y = 14; el.style.transform = 'translateY(' + y + 'px)'; el.style.opacity = '0';
    KT.spring({ x0: y, x1: 0, k: 260, c: 24, eps: 0.3, veps: 6, set: function (v) { el.style.transform = Math.abs(v) < 0.05 ? '' : 'translateY(' + v.toFixed(2) + 'px)'; el.style.opacity = String(cl(1 - v / y * 1.4, 0, 1)); }, done: function () { el.style.transform = ''; el.style.opacity = ''; } });
  }
  /* Round 14: your money moment is sent like a message (iMessage): the bubble leaves the bar, the chat glides up to make room and it
     flies to its place, never out of the water. Then the caption and your face come in, and the drop can fall. No fade on the red. */
  function sent(row, done) {
    var s = sec(), bub = $('.r14-mb', row), comp = $('#bcomp', s);
    var parts = [$('.r14-mb__c', row), $('.r14-mb__f', row)];
    var reveal = function () { parts.forEach(function (e) { if (e) { e.style.opacity = ''; } }); };
    if (calm || !bub || !comp) { if (done) { done(); } return; }
    parts.forEach(function (e) { if (e) { e.style.transition = 'none'; e.style.opacity = '0'; } });
    var fly = bub.cloneNode(true); fly.classList.add('r14-fly'); fly.setAttribute('aria-hidden', 'true'); s.appendChild(fly);
    bub.style.visibility = 'hidden';
    var sr = s.getBoundingClientRect(), cr = comp.getBoundingClientRect(), w = bub.offsetWidth, h = bub.offsetHeight;
    var x0 = cr.right - sr.left - 8 - w, y0 = cr.top - sr.top + (cr.height - h) / 2;
    var place = function (u) {
      var r = bub.getBoundingClientRect(), x1 = r.left - sr.left, y1 = r.top - sr.top, k = 0.84 + 0.16 * u;
      fly.style.transform = 'translate3d(' + (x0 + (x1 - x0) * u).toFixed(2) + 'px,' + (y0 + (y1 - y0) * u).toFixed(2) + 'px,0) scale(' + k.toFixed(4) + ')';
    };
    place(0);
    KT.spring({ x0: 0, x1: 1, k: 170, c: 26, eps: 0.002, veps: 0.02, set: function (u) { place(u); }, done: function () {
      bub.style.visibility = ''; fly.remove();
      parts.forEach(function (e) { if (e) { e.style.transition = 'opacity var(--duration) var(--ease)'; } }); reveal();
      if (done) { setTimeout(done, 200); }
    } });
  }
  /* Round 14: after the landing the chat ends at the bar and the header's edge falls between messages, never through a line of text */
  function tidy(smooth) {
    var run = function () {
      var s = sec(), sc = $('#bscroll', s), st = $('#cstream', s), h = $('#bhead', s); if (!sc || !st || !h) { return; }
      var old = sc.scrollTop; st.style.paddingBottom = ''; sc.scrollTop = sc.scrollHeight;
      var hb = h.getBoundingClientRect().bottom, extra = 0;
      for (var it = 0; it < 4; it++) {
        var hit = null;
        $$('.b-bub, .b-rc__r, .b-pm__f, .b-day, .b-nm, .b-opt, .r14-mb, .r14-mb__c', st).forEach(function (e) { var r = e.getBoundingClientRect(); if (r.height && r.top < hb - 1 && r.bottom > hb + 1 && !hit) { hit = r; } });
        if (!hit) { break; }
        var down = hb - hit.top + 6, up = hit.bottom - hb + 6;
        if (up <= 48 || down > 48) { extra += up; st.style.paddingBottom = extra + 'px'; sc.scrollTop = sc.scrollHeight; } else { sc.scrollTop -= down; }
      }
      if (smooth && !calm && Math.abs(sc.scrollTop - old) > 0.5) { var to = sc.scrollTop; sc.scrollTop = old; glide(sc, to); }
    };
    requestAnimationFrame(function () { requestAnimationFrame(run); });
  }
  function refreshPoll() { $$('.b-poll').forEach(function (el) { el.outerHTML = pollHTML(); }); if (AP.open || AP.paid) { $$('.b-dtx').forEach(function (e) { if (/Tap one to vote/.test(e.textContent)) { e.innerHTML = rich(e.textContent.replace(/\s*Tap one to vote\.?/, '')); } }); } }
  function setPlan() { var e = $('#bplan'); if (e) { e.textContent = plan(); } }

  /* ---------- Composer ---------- */
  function wireComposer(s) {
    var f = $('[data-bform]', s), i = $('#bin', s); if (!f || f._w) { return; } f._w = 1;
    i.addEventListener('input', function () { f.classList.toggle('has-text', !!i.value.trim()); });
    f.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); var t = i.value.trim(); if (!t) { return; } i.value = ''; f.classList.remove('has-text'); send(t); });
  }
  function send(t) {
    closeAsks();
    push(pid(), { k: 'msg', who: 'you', t: t }, true);
    if (/@drippy/i.test(t)) { answer(t.replace(/@drippy/ig, '').trim()); }
  }
  function answer(q) {
    var st = $('#cstream'); if (!st) { return; }
    st.insertAdjacentHTML('beforeend', rowHTML({ k: 'typing', who: 'drippy' })); var ty = st.lastElementChild; regroup(); toEnd(true);
    var p = pid(), P = D.pool(p), r = null;
    if (/table|winner/i.test(q)) { r = null; }
    else if (/remind/i.test(q)) { r = 'Done. Everyone gets a nudge Friday at 6: dinner at 8.'; }
    else if (/left/i.test(q)) { r = P.name + ' has ' + fmt(S.bal[p]) + '. ' + added(p).replace(' deposited', ' have deposited') + '.'; }
    else if (/after dinner/i.test(q)) { r = 'Two dessert spots are a short walk from Seoul Garden. I’ll put them up for a vote after dinner.'; }
    else { r = 'On it. I’ll bring a few options back here for everyone.'; }
    setTimeout(function () {
      if (ty.parentNode) { ty.parentNode.removeChild(ty); }
      if (r) { push(p, { k: 'dri', t: r }, true); } else if (!AP.paid && !$('#bap')) { push(p, { k: 'ap' }, true); }
    }, calm ? 0 : 1100);
  }

  /* ---------- Drippy: the button in the bar opens Drippy's popover (DESIGN.md: anchored, 254 wide, 12 radius, float shadow, no scrim,
     three plain rows). A native popover="auto" right after its trigger: the button is its command invoker (light dismiss, Esc, focus
     return come from the browser), CSS anchor positioning ties it to the button as the bar rides the water, and the rows are a menu
     (focusgroup, with arrow keys installed where focusgroup is missing). Modern Web Guidance · menu, natural-interactions. ---------- */
  var HAS_POP = Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover'), HAS_CMD = 'command' in HTMLButtonElement.prototype;
  var HAS_FG = 'focusGroup' in HTMLElement.prototype, HAS_ANCHOR = !!(window.CSS && CSS.supports && CSS.supports('position-area: block-start'));
  function askRows() { return asks().map(function (a) { return '<button type="button" class="b-ask" data-b="ask" data-q="' + esc(a[1]) + '">' + ic(a[0]) + '<span>' + esc(a[1]) + '</span></button>'; }).join(''); }
  function asksHTML() { return '<div class="b-asks" id="basks" popover="auto"><div focusgroup="menu nomemory" aria-labelledby="bdri">' + askRows() + '</div></div>'; }
  function asksOpen() { var m = $('#basks'); return !!m && (HAS_POP ? m.matches(':popover-open') : !m.hidden); }
  function wireAsks(s) {
    var m = $('#basks', s), b = $('#bdri', s), g = $('[focusgroup]', m), enter = false;
    if (!m || m._w) { return; } m._w = 1;
    if (!HAS_POP) { m.removeAttribute('popover'); m.hidden = true; s.appendChild(m); }
    if (!HAS_CMD) { b.removeAttribute('commandfor'); b.removeAttribute('command'); if (HAS_POP) { b.setAttribute('popovertarget', 'basks'); } else { b.setAttribute('data-b', 'drippy'); } }
    var items = function () { return $$('.b-ask', m); };
    var roles = function () { if (!HAS_FG) { g.setAttribute('role', 'menu'); items().forEach(function (i) { i.setAttribute('role', 'menuitem'); }); } };
    roles();
    if (!HAS_FG) {
      g.addEventListener('keydown', function (e) {
        if (['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(e.key) < 0) { return; }
        var l = items(), i = l.indexOf(document.activeElement); if (i < 0) { return; }
        var n = e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : (i + (e.key === 'ArrowUp' ? -1 : 1) + l.length) % l.length;
        e.preventDefault(); e.stopImmediatePropagation(); l[n].focus({ preventScroll: true });
      }, true);
    }
    /* a keyboard open enters the menu; a pointer open leaves focus on the button */
    b.addEventListener('pointerdown', function () { enter = false; });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { enter = !asksOpen(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); enter = true; if (asksOpen()) { items()[0].focus(); } else { openAsks(); } }
    });
    m.addEventListener('pointermove', function (e) { var it = e.target.closest && e.target.closest('.b-ask'); if (it && document.activeElement !== it && matchMedia('(hover: hover)').matches) { it.focus({ preventScroll: true }); } });
    var onOpen = function (open) {
      b.setAttribute('aria-expanded', String(open));
      if (!open) { return; }
      closeTray(true); KT.tick(true); place();
      if (enter) { enter = false; var f = items()[0]; if (f) { f.focus({ preventScroll: true }); } }
    };
    if (HAS_POP) {
      m.addEventListener('beforetoggle', function (e) { if (e.newState === 'open') { g.innerHTML = askRows(); roles(); } });
      m.addEventListener('toggle', function (e) { onOpen(e.newState === 'open'); });
    } else {
      m._fallback = onOpen;
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && asksOpen()) { closeAsks(); b.focus(); } });
    }
  }
  /* where anchor positioning is missing, place it from the button's box: above it, its right edge on the button's */
  function place() {
    var m = $('#basks'), b = $('#bdri'); if (!m || !b || HAS_ANCHOR) { return; }
    var r = b.getBoundingClientRect(), box = HAS_POP ? { left: 0, top: 0 } : appRect();
    m.style.left = Math.round(r.right - m.offsetWidth - box.left) + 'px'; m.style.top = Math.round(r.top - 8 - m.offsetHeight - box.top) + 'px';
  }
  function openAsks() {
    var m = $('#basks'), b = $('#bdri'); if (!m || asksOpen()) { return; }
    if (HAS_POP) { try { m.showPopover({ source: b }); } catch (e) { m.showPopover(); } return; }
    $('[focusgroup]', m).innerHTML = askRows(); m.hidden = false; m.classList.add('is-open'); m.style.position = 'absolute'; if (m._fallback) { m._fallback(true); }
  }
  function closeAsks() {
    var m = $('#basks'); if (!m || !asksOpen()) { return; }
    if (HAS_POP) { m.hidePopover(); return; }
    m.hidden = true; m.classList.remove('is-open'); if (m._fallback) { m._fallback(false); }
  }
  function drippy() { ensurePool(function () { openAsks(); }); }

  /* ---------- Money moving ---------- */
  function ensurePool(fn) {
    if (!init()) { return; }
    if (S.screen === 'pool' && $('#s-pool.b-page #cstream')) { fn(); return; }
    window.P8.showPool('fd'); setTimeout(fn, calm ? 30 : 760);
  }
  function moment(p, who, amt, kind, w) {
    S.n = (S.n || 0) + 1;
    var m = { id: 'b' + Date.now() + S.n, who: who, kind: kind, amount: amt, what: w, pool: p, when: 'Just now', ago: 'Just now', photo: null, cap: null, react: [], pend: false };
    S.live.unshift(m); return m;
  }
  function credit(p, who, amt) {
    var b0 = S.bal[p]; S.bal[p] += amt; KT.CONTR[who] = (KT.CONTR[who] || 0) + amt;
    relevel(3); var pb = $('#pbal'); if (pb) { pb.textContent = fmt(S.bal[p]); } slosh(1); /* R16 fix 13: no rolling digits (cut in R14); the balance updates once */
    var c = $('#bcnt'); if (c) { c.textContent = added(p); }
  }
  function debit(p, amt, rate) { S.bal[p] -= amt; relevel(rate || 2.4); var pb = $('#pbal'); if (pb) { pb.textContent = fmt(S.bal[p]); } slosh(-1); } /* R16: no rolling digits */
  function slosh(d) { var F = liquid(); if (F && !calm) { F.shove(d * 46); } }
  function fxCanvas() {
    var s = sec(), cv = $('#bfx', s), r = s.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return { c: c, W: r.width, H: r.height, r: r };
  }
  /* a bead swells under the face and necks; it lets go as a teardrop (its tail is the broken neck, pulled in as it falls) and falls
     straight down into the water. The chat holds still meanwhile. */
  function tear(c, x, y, r, L) {
    var tip = y - r - L;
    c.beginPath(); c.moveTo(x, tip);
    c.bezierCurveTo(x + r * 0.16, tip + L * 0.6, x + r, y - r * 0.95, x + r, y);
    c.arc(x, y, r, 0, Math.PI);
    c.bezierCurveTo(x - r, y - r * 0.95, x - r * 0.16, tip + L * 0.6, x, tip);
    c.closePath(); c.fill();
  }
  function drip(fromEl, amt, done) {
    var F = liquid(), sc = $('#bscroll'), s = sec(); if (!F || !fromEl) { done(null); return; }
    s._lock = true; sc.style.overflowY = 'hidden';
    var col = pc(), fx = fxCanvas(), t = 0, tf = 0, phase = 0, y = 0, vy = 0, R = cl(1.74 * Math.sqrt(amt), 6, 16), sat = null, G = reduced ? 5200 : 1900, x = 0, top = 0; /* $40 is a 22pt drop */
    var where = function () { var fr = fromEl.getBoundingClientRect(); x = fr.left + fr.width / 2 - fx.r.left; top = fr.bottom - fx.r.top - 3; };
    where();
    if (reduced) { phase = 1; y = top + R; vy = 900; } /* reduced motion: no bead, no satellite; it falls in about a fifth of a second */
    KT.anim(function (dt) {
      t += dt; var c = fx.c; c.clearRect(0, 0, fx.W, fx.H); c.fillStyle = col;
      var cr = F.cv.getBoundingClientRect(), lx = x - (cr.left - fx.r.left), surf = cr.top - fx.r.top + F.sy(lx);
      if (phase === 0) {
        where();
        /* it swells (0.55s), sags, and its neck thins to nothing */
        var k = Math.min(1, t / 0.55), r = R * (0.3 + 0.7 * (1 - Math.pow(1 - k, 2))), sag = t > 0.5 ? (t - 0.5) * 70 : 0, neck = Math.max(0, 4.4 * (1 - Math.max(0, t - 0.5) / 0.18));
        var cy = top + r * 0.95 + sag + 1;
        c.beginPath(); c.moveTo(x - neck - (neck > 0 ? r * 0.22 : 0), top);
        c.bezierCurveTo(x - neck, cy - r * 0.8, x - r, cy - r * 0.7, x - r, cy);
        c.arc(x, cy, r, Math.PI, 0, true);
        c.bezierCurveTo(x + r, cy - r * 0.7, x + neck, cy - r * 0.8, x + neck + (neck > 0 ? r * 0.22 : 0), top);
        c.closePath(); c.fill();
        if (t >= 0.68) { phase = 1; y = cy; vy = 60; tf = 0; KT.tick(); sat = { y: top + 2, vy: 0, r: 1.8 }; }
        return true;
      }
      tf += dt; vy += G * dt; y += vy * dt;
      window.R13B.dropAt = { y: y, top: top, surf: surf };
      tear(c, x, y, R, R * (1.25 * Math.exp(-tf * 7) + 0.18 + Math.min(0.35, vy / 2400)));
      if (sat) { sat.vy += G * dt * 0.93; sat.y += sat.vy * dt; if (sat.y < y - R * 2.2) { c.beginPath(); c.arc(x, sat.y, sat.r, 0, 2 * Math.PI); c.fill(); } else { sat = null; } }
      if (y + R * 0.4 >= surf) {
        c.clearRect(0, 0, fx.W, fx.H); window.R13B.dropAt = null;
        F.hit(lx, cl(vy / 700, 1, 1.5), R); KT.thump(); done(lx);
        setTimeout(function () { s._lock = false; sc.style.overflowY = ''; }, calm ? 0 : 700);
        return false;
      }
      return true;
    });
  }
  /* a friend's add: the receipt row slides in at the end of the chat, just above the water, and a drop falls from their face into it;
     the level rises 12pt with the count-up and the water sloshes */
  function friend() {
    ensurePool(function () {
      var p = pid(), who = 'sam', amt = 40;
      closeAsks(true); closeTray(true);
      var el = push(p, { k: 'm', m: moment(p, who, amt, 'add') }, true);
      if (still || !el) { credit(p, who, amt); return; }
      setTimeout(function () { drip($('.b-face', el) || el, amt, function () { credit(p, who, amt); }); }, reduced ? 120 : 560);
    });
  }
  function spend() {
    ensurePool(function () {
      var p = pid(); closeAsks(true); closeTray(true);
      push(p, { k: 'm', m: moment(p, 'ana', 36, 'spend', 'the Uber') }, true);
      setTimeout(function () { debit(p, 36, 0.9); KT.tick(true); }, calm ? 0 : 380);
    });
  }

  /* ---------- Hold to approve: a round glass that fills with the Pool's water as you hold; paid, the $60 lands as a receipt row ---------- */
  function approve() {
    ensurePool(function () {
      closeAsks(true); closeTray(true);
      if (AP.paid) { AP = { by: ['maya'], open: false, done: false, paid: false }; setPlan(); }
      var ap = $('#bap');
      if (!ap) { push(pid(), { k: 'ap' }, true); } else { var sc = $('#bscroll'); sc.scrollTop = sc.scrollHeight; }
    });
  }
  function wireHold(btn) {
    if (!btn || btn._w || btn.classList.contains('is-done')) { return; } btn._w = 1;
    var gl = $('.b-glass', btn), F = null, p = 0, down = false, run = false, lastT = 0;
    var REST = 14, mk = function () { if (!F) { F = btn._F = KT.Fluid(gl, { color: pc(), deep: deep(), line: 'rgba(255,255,255,.75)', lineW: 1.2, head: 0, c: 160, damp: 1.4, tiltK: 0.45, depth: REST, rate: 12, men: 0, swell: 1, swellS: 0.7 }); } };
    mk();
    var loop = function () {
      if (run) { return; } run = true;
      KT.anim(function (dt) {
        if (!btn.isConnected) { run = false; return false; }
        p = cl(p + (down ? dt / 1.0 : -dt / 0.45), 0, 1);
        F.depth(REST + p * (gl.offsetHeight + 4 - REST), down ? 10 : 14);
        var now = Date.now(); if (down && now - lastT > 160 - 130 * p) { KT.tick(); lastT = now; }
        if (p >= 1) { run = false; approved(btn); return false; }
        if (!down && p <= 0) { run = false; return false; }
        return true;
      });
    };
    btn.addEventListener('pointerdown', function (e) {
      if (AP.done) { return; } e.preventDefault(); mk(); down = true; btn.classList.add('is-down');
      try { btn.setPointerCapture(e.pointerId); } catch (er) {}
      loop();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { btn.addEventListener(ev, function () { if (!down) { return; } down = false; btn.classList.remove('is-down'); }); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !AP.done) { e.preventDefault(); mk(); approved(btn); } });
  }
  function addFace(id) { var f = $('#bapf [data-ap="' + id + '"]'); if (f) { f.classList.add('is-on'); } }
  function apText() { var l = $('#bholdl'); if (l) { l.textContent = apLabel(); } var st = $('#baps'); if (st) { st.textContent = apStatus(); } }
  function approved(btn) {
    if (AP.done) { return; }
    AP.done = true; AP.by.push('you'); KT.thump();
    var F = btn._F; if (F) { F.depth(80, 12); F.o.tiltK = 0.15; }
    btn.classList.add('is-done'); btn.setAttribute('aria-label', 'You approved');
    addFace('you'); apText();
    setTimeout(function () {
      AP.by.push('leo'); addFace('leo'); KT.tick(true); apText();
      /* everyone's in: Drippy pays, and the $60 lands as a receipt row like every other money row */
      setTimeout(function () {
        AP.paid = true; setPlan();
        var p = pid(), m = moment(p, 'drippy', 60, 'spend', 'the deposit'); m.say = 'paid the deposit'; m.sub = 'Seoul Garden · 3 approved';
        push(p, { k: 'm', m: m }, true);
        setTimeout(function () { debit(p, 60); KT.thump(); }, calm ? 0 : 380);
        setTimeout(function () { push(p, { k: 'dri', t: 'Table held at Seoul Garden for 6, Friday at 8.' }, true); }, calm ? 0 : 1500);
      }, calm ? 0 : 1000);
    }, calm ? 0 : 850);
  }

  /* ---------- Stickers: a compact row right under the photo (it takes the caption's place, so no face is covered and the chat
     never moves): "+" makes one, then the Pool's set ---------- */
  function slotHTML(k) {
    var st = STK[k];
    return '<button class="b-ts" data-k="' + k + '" style="--r:' + (TILT[k] || 0) + 'deg" aria-label="' + esc(st.name) + ' sticker. Tap to stick it on the photo, or drag it"><img src="' + st.src + '" alt="" draggable="false"></button>';
  }
  function trayHTML(id) {
    return '<div class="b-tray" id="btray" data-id="' + id + '" role="group" aria-label="Stickers"><button class="b-mk" data-b="make" aria-label="Make a sticker from a photo">' + ic('make') + '</button>' +
      '<div class="b-tray__r" id="btrayr">' + trayFor(id).map(slotHTML).join('') + '</div>' +
      '<button class="b-x" data-b="trayx" aria-label="Close stickers">' + K.icon('close') + '</button></div>';
  }
  /* R17: the Moments tab borrows the sticker tray. SCOPE (set by r17.js) names its stream, scroller, header edge, screen and file input while
     it is showing; with no SCOPE (or SCOPE.stream() null) everything is the Pool page's, as before. */
  var SCOPE = null;
  function streamEl() { return (SCOPE && SCOPE.stream()) || $('#cstream'); }
  function photoOf(id) { var st = streamEl(); return st ? $('[data-ph="' + id + '"]', st) : null; }
  function tray(id, now) {
    closeAsks(true); var ph = photoOf(id), ft = streamEl() && $('[data-acts="' + id + '"]', streamEl()); if (!ph || !ft) { return; }
    if ($('#btray')) { var same = $('#btray').getAttribute('data-id') === id; closeTray(true); if (same) { return; } }
    ft.insertAdjacentHTML('beforeend', trayHTML(id)); ft.classList.add('is-tray');
    var t = $('#btray'); $$('.b-ts', t).forEach(grabbable);
    var on = SCOPE && SCOPE.stream(), mo = ph.closest('.b-pm') || ph, sc = on ? SCOPE.scroll() : $('#bscroll'), hb = on ? SCOPE.headBottom() : $('#bhead').getBoundingClientRect().bottom, to = sc.scrollTop + mo.getBoundingClientRect().top - (hb + 12); /* the whole moment in view */
    if (calm || now) { sc.scrollTop = to; } else { glide(sc, to); }
    KT.tick(true);
    if (calm || now) { return; }
    t.style.opacity = '0'; t.style.transform = 'translateY(10px)';
    KT.spring({ x0: 0, x1: 1, k: 340, c: 28, eps: 0.002, veps: 0.02, set: function (v) { t.style.opacity = String(cl(v * 1.6, 0, 1)); t.style.transform = v > 0.999 ? '' : 'translateY(' + (10 * (1 - v)).toFixed(2) + 'px)'; } });
    $$('.b-ts, .b-mk', t).forEach(function (b, i) { b.style.transform = 'scale(.4)'; setTimeout(function () { pop(b); }, 40 + i * 28); });
  }
  function pop(b) { KT.spring({ x0: 0, x1: 1, k: 380, c: 17, eps: 0.003, veps: 0.03, set: function (v) { b.style.transform = v > 0.999 ? '' : 'scale(' + (0.4 + 0.6 * v).toFixed(4) + ')'; } }); }
  function closeTray(now) {
    var t = $('#btray'); if (!t) { return; }
    if (DR && !now) { DR.closeAfter = true; return; } /* never pull the tray out from under a finger */
    if (DR) { DR.live = false; DR.el.remove(); DR = null; }
    var ft = t.parentNode, back = function () { if (ft) { ft.classList.remove('is-tray'); } };
    t.removeAttribute('id'); t.style.pointerEvents = 'none';
    if (now || calm) { t.remove(); back(); return; }
    fade(t, 1, 0, 0.16, null, function () { t.remove(); back(); });
  }
  /* opacity by the frame loop (not CSS transitions), so it keeps time with every other motion on the page */
  function fade(el, a, b, dur, also, done) {
    var t = 0; el.style.opacity = String(a);
    KT.anim(function (dt) { t += dt; var u = cl(t / dur, 0, 1), v = a + (b - a) * (1 - Math.pow(1 - u, 2)); el.style.opacity = v.toFixed(3); if (also) { also(v); } if (u >= 1) { if (done) { done(); } return false; } return true; });
  }
  function appRect() { return $('#app').getBoundingClientRect(); }
  /* the photo under a point (app coordinates), only where it is actually visible (not under the header or the water) */
  function photoAt(x, y) {
    var ar = appRect(), el = document.elementFromPoint(ar.left + x, ar.top + y), ph = el && el.closest && el.closest('.b-ph');
    var st = streamEl(); return ph && st && st.contains(ph) ? ph : null;
  }
  function canStick(k, ph) { var m = D.moment(ph.getAttribute('data-ph')); return !(m && STK[k] && STK[k].from && STK[k].from === m.photo); }
  function paintFly(g) {
    g.el.style.transform = 'translate(' + g.x.toFixed(2) + 'px,' + g.y.toFixed(2) + 'px) translate(-50%,-50%) rotate(' + g.rot.toFixed(2) + 'deg) scale(' + g.s.toFixed(4) + ')';
    g.el.style.setProperty('--lift', g.lift.toFixed(3));
  }
  function flyEl(k, w, im) {
    var el = document.createElement('div'); el.className = 'b-fly'; el.style.width = w + 'px'; el.style.height = w + 'px';
    if (im) { var c = im.cloneNode(false); c.removeAttribute('style'); el.appendChild(c); } else { el.innerHTML = '<img src="' + STK[k].src + '" alt="" draggable="false">'; }
    $('#app').appendChild(el); return el;
  }
  /* pick a sticker up: it lifts (grows, its shadow spreads) and follows the finger on a spring, a touch behind it, tilting with its speed */
  var DR = null;
  function grabbable(b) {
    b.addEventListener('pointerdown', function (e) {
      if (DR || (e.button != null && e.button > 0)) { return; }
      e.preventDefault();
      var k = b.getAttribute('data-k'), w = STK[k].w, ar = appRect(), im = $('img', b), ir = im.getBoundingClientRect(), now = performance.now();
      var cx = ir.left + ir.width / 2 - ar.left, cy = ir.top + ir.height / 2 - ar.top, fx = e.clientX - ar.left, fy = e.clientY - ar.top, s0 = im.offsetWidth / w;
      /* the flying copy starts exactly where the tray's sticker is, at its size and tilt, then lifts to 1.15x on a quick spring */
      var g = DR = { k: k, src: b, w: w, el: flyEl(k, w, im), x: cx, y: cy, vx: 0, vy: 0, tx: cx, ty: cy, ox: fx - cx, oy: fy - cy, fx: fx, fy: fy, rot: TILT[k] || 0, s: s0, s0: s0, lift: 0, hist: [{ x: fx, y: fy, t: now }], t0: now, live: true, moved: 0 };
      paintFly(g); b.classList.add('is-out');
      try { b.setPointerCapture(e.pointerId); } catch (er) {}
      KT.tick();
      KT.spring({ x0: 0, x1: 1, k: 900, c: 44, eps: 0.002, veps: 0.02, set: function (v) { if (g.live) { g.lift = v; } } });
      follow(g);
    });
    b.addEventListener('pointermove', function (e) {
      var g = DR; if (!g || g.src !== b || !g.live) { return; }
      var ar = appRect(), now = performance.now(), fx = e.clientX - ar.left, fy = e.clientY - ar.top;
      g.moved = Math.max(g.moved, Math.hypot(fx - g.hist[0].x, fy - g.hist[0].y));
      g.fx = fx; g.fy = fy; g.hist.push({ x: fx, y: fy, t: now });
      while (g.hist.length > 2 && now - g.hist[0].t > 90) { g.hist.shift(); }
    });
    var up = function () { var g = DR; if (!g || g.src !== b || !g.live) { return; } release(g); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up);
    /* without dragging: Enter or Space sticks it onto the tray's photo, along the same arc as a tap (Modern Web Guidance · drag:
       a single-pointer and keyboard alternative to dragging) */
    b.addEventListener('click', function (e) {
      if (e.detail !== 0 || DR) { return; } e.preventDefault();
      var k = b.getAttribute('data-k'), w = STK[k].w, ar = appRect(), im = $('img', b), ir = im.getBoundingClientRect(), s0 = im.offsetWidth / w;
      var cx = ir.left + ir.width / 2 - ar.left, cy = ir.top + ir.height / 2 - ar.top;
      var g = { k: k, src: b, w: w, el: flyEl(k, w, im), x: cx, y: cy, rot: TILT[k] || 0, s: s0, s0: s0, lift: 0.6, hist: [{ x: cx, y: cy, t: performance.now() }], live: false, moved: 0 };
      paintFly(g); b.classList.add('is-out'); if (!tapStick(g)) { back(g); }
    });
  }
  /* a tap (or a key) on a tray sticker: it flies onto a clear spot of the tray's photo */
  function tapStick(g) {
    var t = $('#btray'), id = t && t.getAttribute('data-id'), ph = id && photoOf(id); if (!ph || !canStick(g.k, ph)) { return false; }
    var pr = ph.getBoundingClientRect(), ar = appRect();
    arc(g, ph, 0, -400, pr.left - ar.left + pr.width / 2, pr.top - ar.top + pr.height * 0.15); return true;
  }
  function follow(g) {
    KT.anim(function (dt) {
      if (!g.live) { return false; }
      /* the grab point stays under the finger, and the sticker rides up a little as it lifts so the finger never hides it */
      g.tx = g.fx - g.ox * (1 - 0.35 * g.lift); g.ty = g.fy - g.oy * (1 - 0.35 * g.lift) - 10 * g.lift;
      if (dt) {
        var Ks = 640, Cs = 2 * Math.sqrt(Ks) * 0.82, h = dt / 4;
        for (var i = 0; i < 4; i++) { g.vx += (Ks * (g.tx - g.x) - Cs * g.vx) * h; g.vy += (Ks * (g.ty - g.y) - Cs * g.vy) * h; g.x += g.vx * h; g.y += g.vy * h; }
        var rt = (TILT[g.k] || 0) * (1 - g.lift) + cl(g.vx * 0.03, -18, 18);
        g.rot += (rt - g.rot) * (1 - Math.exp(-16 * dt));
      }
      g.s = g.s0 * (1 + 0.15 * g.lift);
      paintFly(g); return true;
    });
  }
  function release(g) {
    g.live = false; DR = null;
    if (g.closeAfter) { setTimeout(function () { closeTray(); }, 400); }
    var now = performance.now(), h0 = g.hist[0], hl = g.hist[g.hist.length - 1], dtm = Math.max(16, hl.t - h0.t);
    var vx = (hl.x - h0.x) / dtm * 1000, vy = (hl.y - h0.y) / dtm * 1000;
    if (now - hl.t > 110) { vx = 0; vy = 0; }
    var sp = Math.hypot(vx, vy), t = $('#btray'), id = t && t.getAttribute('data-id'), home = id && photoOf(id);
    /* a tap (no travel, a short press): it sticks onto the tray's photo, a single-pointer alternative to dragging */
    if (g.moved < 8 && now - g.t0 < 350 && tapStick(g)) { return; }
    /* a flick: it flies in an arc onto a clear spot of the photo it is aimed at (the tray's photo by default) */
    if (sp > 520 && g.moved > 10) {
      var ax = g.x + vx * 0.16, ay = g.y + vy * 0.16, aim = photoAt(cl(ax, 4, 386), ay) || (vy < -200 ? home : null);
      if (aim && canStick(g.k, aim)) { arc(g, aim, vx, vy, ax, ay); return; }
    }
    /* a drop: on a photo it slaps on where you let go; anywhere else it springs back to its place in the tray */
    var ph = photoAt(g.x, g.y);
    if (ph && canStick(g.k, ph)) { var pr = ph.getBoundingClientRect(), ar = appRect(); slapAt(g, ph, (g.x - (pr.left - ar.left)) / pr.width * 100, (g.y - (pr.top - ar.top)) / pr.height * 100); return; }
    back(g);
  }
  function back(g) {
    var src = g.src, ar = appRect(), im = src.isConnected ? $('img', src).getBoundingClientRect() : null;
    if (!im) { var s1 = g.s; fade(g.el, 1, 0, 0.18, function (v) { g.s = s1 * (0.7 + 0.3 * v); paintFly(g); }, function () { g.el.remove(); }); return; }
    var x1 = im.left + im.width / 2 - ar.left, y1 = im.top + im.height / 2 - ar.top, x0 = g.x, y0 = g.y, r0 = g.rot, r1 = TILT[g.k] || 0, s0 = g.s, l0 = g.lift;
    KT.spring({ x0: 0, x1: 1, k: 300, c: 25, eps: 0.003, veps: 0.03, set: function (v) {
      g.x = x0 + (x1 - x0) * v; g.y = y0 + (y1 - y0) * v; g.rot = r0 + (r1 - r0) * v; g.s = s0 + (g.s0 - s0) * v; g.lift = l0 * (1 - cl(v, 0, 1)); paintFly(g);
    }, done: function () { g.el.remove(); src.classList.remove('is-out'); KT.tick(); } });
  }
  function arc(g, ph, vx, vy, ax, ay) {
    var id = ph.getAttribute('data-ph'), ar = appRect(), pr = ph.getBoundingClientRect(), P = { l: pr.left - ar.left, t: pr.top - ar.top, w: pr.width, h: pr.height };
    var taken = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === g.k); });
    var spots = (SPOTS[id] || [[50, 30]]).filter(function (q) { return !taken.some(function (s) { return Math.hypot(s[2] - q[0], s[3] - q[1]) < 18; }); }).map(function (q) { return { q: q, x: P.l + P.w * q[0] / 100, y: P.t + P.h * q[1] / 100 }; });
    if (!spots.length) { spots = [{ q: [50, 30], x: P.l + P.w / 2, y: P.t + P.h * 0.3 }]; }
    var aim = { x: cl(ax, P.l, P.l + P.w), y: cl(ay, P.t, P.t + P.h) }, T = null;
    spots.forEach(function (s) { if (!T || Math.hypot(s.x - aim.x, s.y - aim.y) < Math.hypot(T.x - aim.x, T.y - aim.y)) { T = s; } });
    /* up in an arc over the photo (it rises toward you, so it grows and its shadow spreads), then down onto the spot */
    var x0 = g.x, y0 = g.y, dist = Math.hypot(T.x - x0, T.y - y0), Dur = reduced ? 0.22 : 0.48 + Math.min(0.22, dist / 1500), tt = 0, r0 = g.rot, spin = reduced ? 0 : (vx >= 0 ? 1 : -1) * (14 + Math.random() * 10);
    var H = reduced ? 0 : cl(Math.min(y0, T.y) - (P.t + 10), 24, 140), s0 = g.s;
    KT.anim(function (dt) {
      tt += dt; var u = Math.min(1, tt / Dur), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      g.x = x0 + (T.x - x0) * e; g.y = y0 + (T.y - y0) * u - 4 * H * u * (1 - u);
      g.rot = r0 + spin * Math.sin(Math.PI * u); g.s = s0 + (1.04 - s0) * u + 0.22 * Math.sin(Math.PI * u); g.lift = Math.max(0.6, Math.sin(Math.PI * Math.min(1, u * 1.1))); paintFly(g);
      if (u >= 1) { slapAt(g, ph, T.q[0], T.q[1]); return false; }
      return true;
    });
  }
  /* the slap: it lands a touch big, presses past flat and settles; its shadow snaps tight; a haptic tick */
  function slapAt(g, ph, px, py) {
    var id = ph.getAttribute('data-ph'), w = g.w, pr = ph.getBoundingClientRect();
    var mx = (w * 0.38) / pr.width * 100, my = (w * 0.38) / pr.height * 100;
    px = Math.round(cl(px, mx, 100 - mx) * 10) / 10; py = Math.round(cl(py, my, 100 - my) * 10) / 10;
    var rot = Math.round(cl(((g.rot % 360) + 540) % 360 - 180, -14, 14));
    PLACED[id] = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === g.k); });
    var rec = ['you', g.k, px, py, rot]; PLACED[id].push(rec);
    $$('.b-stk.is-mine[data-k="' + g.k + '"]', ph).forEach(function (e) { e.remove(); });
    var tr = $('#btray', ph); if (tr) { tr.insertAdjacentHTML('beforebegin', placed(rec, true)); } else { ph.insertAdjacentHTML('beforeend', placed(rec, true)); }
    var el = $$('.b-stk.is-mine[data-k="' + g.k + '"]', ph)[0], s0 = g.s;
    g.el.remove(); KT.thump();
    var f = streamEl() && $('[data-acts="' + id + '"] .b-pm__n', streamEl()); if (f) { f.textContent = stuckLine(id); f.hidden = false; }
    var src = g.src; if (src && src.isConnected) { src.classList.remove('is-out'); if (!calm) { src.style.transform = 'scale(.4)'; pop(src); } }
    if (!still && el) {
      /* the slap: it presses a little past flat and snaps back within about 150ms; the shadow goes tight on contact.
         Reduced motion: half as long, straight to flat with no overshoot */
      var t0 = 0, a0 = cl(s0, 0.9, 1.12), SL = reduced ? 0.08 : 0.16;
      KT.anim(function (dt) {
        t0 += dt; var u = t0 / SL, v = u >= 1 ? 1 : reduced ? a0 + (1 - a0) * u : u < 0.35 ? a0 + (0.92 - a0) * (u / 0.35) : 0.92 + 0.08 * (1 - Math.pow(1 - (u - 0.35) / 0.65, 3)) + 0.025 * Math.sin(Math.PI * (u - 0.35) / 0.65);
        el.style.transform = 'translate(-50%,-50%) rotate(' + rot + 'deg) scale(' + v.toFixed(4) + ')'; el.style.setProperty('--lift', u < 0.35 ? (0.3 * (1 - u / 0.35)).toFixed(3) : '0');
        if (u >= 1) { el.style.transform = ''; el.style.removeProperty('--lift'); return false; }
        return true;
      });
    }
    setTimeout(function () { if (!DR) { closeTray(); } }, calm ? 0 : 900);
  }
  function stickers() { ensurePool(function () { if (photoOf('m1')) { tray('m1'); } }); }

  /* ---------- Make a sticker: pick a photo, cut the person out on the phone, lift it, and it flies into the tray ---------- */
  var MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0', MODEL = 'models/selfie_segmenter.tflite', SEG = null;
  function quietLogs() {
    if (console.error._b) { return; }
    var e0 = console.error, f = function () { var m = String(arguments[0] || ''); if (/^(INFO:|[IW]\d{4} )/.test(m)) { return console.info.apply(console, arguments); } return e0.apply(console, arguments); };
    f._b = 1; console.error = f;
  }
  function segmenter() {
    if (SEG) { return SEG; }
    quietLogs();
    var imp = new Function('u', 'return import(u)'); /* a dynamic import, kept out of the parser for old engines */
    SEG = imp(MP + '/vision_bundle.mjs').then(function (V) {
      return V.FilesetResolver.forVisionTasks(MP + '/wasm').then(function (fs) {
        return V.ImageSegmenter.createFromOptions(fs, { baseOptions: { modelAssetPath: new URL(MODEL, location.href).href, delegate: 'CPU' }, runningMode: 'IMAGE', outputCategoryMask: false, outputConfidenceMasks: true });
      });
    });
    SEG.catch(function () { SEG = null; });
    return SEG;
  }
  function within(p, ms) { return new Promise(function (ok, no) { var t = setTimeout(function () { no(new Error('timeout')); }, ms); p.then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); no(e); }); }); }
  function pick() {
    var f = (SCOPE && SCOPE.stream() && SCOPE.file()) || $('#bfile'); if (!f) { return; }
    try { segmenter(); } catch (e) {} /* start loading while the person picks */
    f.click();
  }
  function loadImg(file) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { ok({ im: im, url: u }); }; im.onerror = function () { URL.revokeObjectURL(u); no(new Error('decode')); }; im.src = u;
    });
  }
  /* box blur, run twice: a cheap Gaussian for smoothing the mask's contour */
  function blur(a, w, h, r) {
    var t = new Float32Array(a.length), o = new Float32Array(a.length), x, y, s, i, n = 2 * r + 1;
    for (var pass = 0; pass < 2; pass++) {
      var src = pass ? o : a;
      for (y = 0; y < h; y++) { s = 0; i = y * w; for (x = -r; x <= r; x++) { s += src[i + cl(x, 0, w - 1)]; } for (x = 0; x < w; x++) { t[i + x] = s / n; s += src[i + Math.min(w - 1, x + r + 1)] - src[i + Math.max(0, x - r)]; } }
      for (x = 0; x < w; x++) { s = 0; for (y = -r; y <= r; y++) { s += t[cl(y, 0, h - 1) * w + x]; } for (y = 0; y < h; y++) { o[y * w + x] = s / n; s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } }
    }
    return o;
  }
  /* keep the largest piece, fill its holes; returns null when the mask would make a broken sticker */
  function cleanMask(m, w, h) {
    var N = w * h, b = new Uint8Array(N), lab = new Int32Array(N), st = new Int32Array(N), i, k, fg = 0;
    for (i = 0; i < N; i++) { if (m[i] > 0.62) { b[i] = 1; fg++; } } /* a firm threshold: the model's soft edge is mostly background */
    if (fg < N * 0.03 || fg > N * 0.92) { return null; }
    var best = 0, bestN = 0, cur = 0;
    for (i = 0; i < N; i++) {
      if (!b[i] || lab[i]) { continue; }
      cur++; var sp = 0, n = 0; st[sp++] = i; lab[i] = cur;
      while (sp) { k = st[--sp]; n++; var x = k % w, y = (k - x) / w;
        if (x > 0 && b[k - 1] && !lab[k - 1]) { lab[k - 1] = cur; st[sp++] = k - 1; } if (x < w - 1 && b[k + 1] && !lab[k + 1]) { lab[k + 1] = cur; st[sp++] = k + 1; }
        if (y > 0 && b[k - w] && !lab[k - w]) { lab[k - w] = cur; st[sp++] = k - w; } if (y < h - 1 && b[k + w] && !lab[k + w]) { lab[k + w] = cur; st[sp++] = k + w; } }
      if (n > bestN) { bestN = n; best = cur; }
    }
    if (bestN < fg * 0.6) { return null; }
    /* holes: flood the background in from the edges; whatever it cannot reach is inside the person */
    var out = new Float32Array(N), seen = new Uint8Array(N), sp2 = 0;
    for (i = 0; i < N; i++) { out[i] = lab[i] === best ? 1 : 0; }
    var seed = function (j) { if (!out[j] && !seen[j]) { seen[j] = 1; st[sp2++] = j; } };
    for (i = 0; i < w; i++) { seed(i); seed(N - 1 - i); } for (i = 0; i < h; i++) { seed(i * w); seed(i * w + w - 1); }
    while (sp2) { k = st[--sp2]; var xx = k % w, yy = (k - xx) / w; if (xx > 0) { seed(k - 1); } if (xx < w - 1) { seed(k + 1); } if (yy > 0) { seed(k - w); } if (yy < h - 1) { seed(k + w); } }
    for (i = 0; i < N; i++) { if (!out[i] && !seen[i]) { out[i] = 1; } }
    var x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (i = 0; i < N; i++) { if (out[i]) { var cx = i % w, cy = (i - cx) / w; if (cx < x0) { x0 = cx; } if (cx > x1) { x1 = cx; } if (cy < y0) { y0 = cy; } if (cy > y1) { y1 = cy; } } }
    if (x1 - x0 < w * 0.15 || y1 - y0 < h * 0.15) { return null; }
    return out;
  }
  /* chamfer distance to the person, for the white die-cut edge */
  function dist(b, w, h) {
    var N = w * h, d = new Float32Array(N), i, x, y, INF = 1e9;
    for (i = 0; i < N; i++) { d[i] = b[i] > 0.5 ? 0 : INF; }
    for (y = 0; y < h; y++) { for (x = 0; x < w; x++) { i = y * w + x; if (!d[i]) { continue; } var v = d[i];
      if (x > 0) { v = Math.min(v, d[i - 1] + 1); } if (y > 0) { v = Math.min(v, d[i - w] + 1); if (x > 0) { v = Math.min(v, d[i - w - 1] + 1.414); } if (x < w - 1) { v = Math.min(v, d[i - w + 1] + 1.414); } } d[i] = v; } }
    for (y = h - 1; y >= 0; y--) { for (x = w - 1; x >= 0; x--) { i = y * w + x; if (!d[i]) { continue; } var u = d[i];
      if (x < w - 1) { u = Math.min(u, d[i + 1] + 1); } if (y < h - 1) { u = Math.min(u, d[i + w] + 1); if (x < w - 1) { u = Math.min(u, d[i + w + 1] + 1.414); } if (x > 0) { u = Math.min(u, d[i + w - 1] + 1.414); } } d[i] = u; } }
    return d;
  }
  /* compose: the person (soft 1px edge), a smooth white die-cut edge around them; returns the full-size layer and the cropped sticker */
  function compose(cv, alpha, w, h) {
    var ctx = cv.getContext('2d'), src = ctx.getImageData(0, 0, w, h), S0 = Math.max(w, h), e = Math.max(5, Math.round(S0 * 0.026));
    var body = blur(alpha, w, h, 1), d = dist(alpha, w, h), grow = new Float32Array(w * h), i;
    for (i = 0; i < grow.length; i++) { grow[i] = d[i] <= e ? 1 : 0; }
    var edge = blur(grow, w, h, Math.max(2, Math.round(e * 0.45))), out = ctx.createImageData(w, h), o = out.data, p = src.data;
    var x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (i = 0; i < w * h; i++) {
      var ea = cl((edge[i] - 0.5) * 3 + 0.5, 0, 1), ba = cl((body[i] - 0.5) * 2.2 + 0.5, 0, 1), a = Math.max(ea, ba), j = i * 4;
      o[j] = p[j] * ba + 255 * (1 - ba); o[j + 1] = p[j + 1] * ba + 255 * (1 - ba); o[j + 2] = p[j + 2] * ba + 255 * (1 - ba); o[j + 3] = Math.round(a * 255);
      if (a > 0.02) { var x = i % w, y = (i - x) / w; if (x < x0) { x0 = x; } if (x > x1) { x1 = x; } if (y < y0) { y0 = y; } if (y > y1) { y1 = y; } }
    }
    var full = document.createElement('canvas'); full.width = w; full.height = h; full.getContext('2d').putImageData(out, 0, 0);
    return { full: full, box: { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 } };
  }
  /* the fallback, never a broken mask: a clean rounded die-cut of the middle of the photo */
  function roundCut(cv, w, h) {
    var S0 = Math.min(w, h), x = (w - S0) / 2, y = (h - S0) / 2, e = Math.round(S0 * 0.035), r = S0 * 0.24;
    var full = document.createElement('canvas'); full.width = w; full.height = h; var c = full.getContext('2d');
    var rr = function (a, b, ww, hh, rad) { c.beginPath(); c.moveTo(a + rad, b); c.arcTo(a + ww, b, a + ww, b + hh, rad); c.arcTo(a + ww, b + hh, a, b + hh, rad); c.arcTo(a, b + hh, a, b, rad); c.arcTo(a, b, a + ww, b, rad); c.closePath(); };
    var inset = S0 * 0.06; c.fillStyle = '#fff'; rr(x + inset - e, y + inset - e, S0 - 2 * inset + 2 * e, S0 - 2 * inset + 2 * e, r + e); c.fill();
    c.save(); rr(x + inset, y + inset, S0 - 2 * inset, S0 - 2 * inset, r); c.clip(); c.drawImage(cv, 0, 0); c.restore();
    return { full: full, box: { x: Math.round(x + inset - e), y: Math.round(y + inset - e), w: Math.round(S0 - 2 * inset + 2 * e), h: Math.round(S0 - 2 * inset + 2 * e) } };
  }
  function cutOut(im) {
    var M = 560, k = Math.min(1, M / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(im, 0, 0, w, h);
    return within(segmenter(), 20000).then(function (seg) {
      var r = seg.segment(cv), cm = r.confidenceMasks && r.confidenceMasks[0], mask = null;
      if (cm) {
        var f = cm.getAsFloat32Array(), mw = cm.width, mh = cm.height, a = new Float32Array(w * h);
        for (var y = 0; y < h; y++) { for (var x = 0; x < w; x++) { a[y * w + x] = f[Math.min(mh - 1, Math.floor(y * mh / h)) * mw + Math.min(mw - 1, Math.floor(x * mw / w))]; } }
        a = blur(a, w, h, Math.max(2, Math.round(Math.max(w, h) * 0.006))); /* smooth the model's coarse edge before cutting */
        mask = cleanMask(a, w, h);
        if (mask) { var sm = blur(mask, w, h, Math.max(2, Math.round(Math.max(w, h) * 0.008))); for (var i = 0; i < sm.length; i++) { sm[i] = sm[i] > 0.58 ? 1 : 0; } mask = soften(sm, w, h); } /* smoothed, and pulled in a touch off the background */
      }
      if (r.close) { r.close(); }
      return mask ? { cut: compose(cv, mask, w, h), real: true, cv: cv } : { cut: roundCut(cv, w, h), real: false, cv: cv };
    }).catch(function () { return { cut: roundCut(cv, w, h), real: false, cv: cv }; });
  }
  /* where the photo's frame cuts the person (shoulders at the bottom edge), cut along a soft oval instead of a straight line */
  function soften(m, w, h) {
    var x, y, touch = function (get, n) { var c = 0; for (var i = 0; i < n; i++) { c += get(i); } return c / n; };
    var t = Math.max(touch(function (i) { return m[i]; }, w), touch(function (i) { return m[(h - 1) * w + i]; }, w), touch(function (i) { return m[i * w]; }, h), touch(function (i) { return m[i * w + w - 1]; }, h));
    if (t < 0.03) { return m; }
    var rx = w * 0.495, ry = h * 0.495, cx = w / 2, cy = h / 2;
    for (y = 0; y < h; y++) { for (x = 0; x < w; x++) { var dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry; if (dx * dx + dy * dy > 1) { m[y * w + x] = 0; } } }
    return m;
  }
  function crop(c, box) {
    var S0 = 360, k = Math.min(1, S0 / Math.max(box.w, box.h)), out = document.createElement('canvas');
    out.width = Math.max(1, Math.round(box.w * k)); out.height = Math.max(1, Math.round(box.h * k));
    var x = out.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, box.x, box.y, box.w, box.h, 0, 0, out.width, out.height);
    return out;
  }
  var MAKING = false;
  function make(file) {
    if (MAKING) { return; } MAKING = true;
    var s = (SCOPE && SCOPE.stream() && SCOPE.sec()) || sec(), t = $('#btray'), id = (t && t.getAttribute('data-id')) || 'm1';
    if (!t) { tray(id, true); t = $('#btray'); }
    s.insertAdjacentHTML('beforeend', '<div class="b-make" id="bmake" role="status" aria-live="polite"><div class="b-make__st" id="bmakest"></div><p class="b-make__t" id="bmaket"><progress class="b-spin" aria-labelledby="bmaketx"></progress><span id="bmaketx">Cutting you out…</span></p></div>');
    var veil = $('#bmake', s), stage = $('#bmakest', s);
    if (!calm) { fade(veil, 0, 1, 0.22); }
    var done = function () { MAKING = false; };
    loadImg(file).then(function (L) {
      var im = L.im, W = 232, Hm = 300, k = Math.min(W / im.naturalWidth, Hm / im.naturalHeight), dw = Math.round(im.naturalWidth * k), dh = Math.round(im.naturalHeight * k);
      stage.style.width = dw + 'px'; stage.style.height = dh + 'px';
      stage.innerHTML = '<img class="b-make__ph" src="' + L.url + '" alt="Your photo" draggable="false">';
      if (!calm) { stage.style.transform = 'scale(.9)'; KT.spring({ x0: 0.9, x1: 1, k: 300, c: 22, eps: 0.001, veps: 0.01, set: function (v) { stage.style.transform = 'scale(' + v.toFixed(4) + ')'; }, done: function () { stage.style.transform = ''; } }); }
      return cutOut(im).then(function (R) { reveal(R, stage, veil, id, dw / R.cv.width, L.url, done); });
    }).catch(function () {
      veil.remove(); done(); if (K.toast) { K.toast('That photo didn’t open. Try another one'); }
    });
  }
  function reveal(R, stage, veil, id, k, url, done) {
    var c = R.cut, sticker = crop(c.full, c.box), key = 'mine' + (MINE.length + 1), src = sticker.toDataURL('image/png');
    STK[key] = { src: src, w: 56, name: 'your', mine: true }; TILT[key] = -5;
    var lay = document.createElement('img'); lay.className = 'b-make__cut'; lay.alt = ''; lay.draggable = false; lay.src = c.full.toDataURL('image/png');
    var go = function () { stage.appendChild(lay); window.R13B.made = { real: R.real }; KT.thump(); if (calm) { finish(); } else { lift(); } };
    if (lay.decode) { lay.decode().then(go, go); } else { lay.onload = go; }
    var ph = $('.b-make__ph', stage), txt = $('#bmaket');
    function lift() {
    /* the background falls away and the person lifts off the photo with a white edge */
    var t0 = 0;
    KT.anim(function (dt) {
      t0 += dt; var u = cl(t0 / 0.42, 0, 1), e = 1 - Math.pow(1 - u, 3);
      ph.style.opacity = String(1 - e); lay.style.setProperty('--lift', e.toFixed(3)); lay.style.transform = 'scale(' + (1 + 0.05 * e).toFixed(4) + ')';
      if (txt) { txt.style.opacity = String(1 - e); }
      return u < 1;
    });
    setTimeout(finish, 1050);
    }
    function finish() {
      MINE.unshift(key);
      var t = $('#btray'), row = $('#btrayr');
      if (!t || !row) { veil.remove(); URL.revokeObjectURL(url); done(); return; }
      var tid = t.getAttribute('data-id');
      /* R17 lock: the Moments tab's sticker popover refills itself (its recent four, photo or row) */
      if (SCOPE && SCOPE.stream() && SCOPE.fill) { SCOPE.fill(row, tid); } else { row.innerHTML = trayFor(tid).map(slotHTML).join(''); $$('.b-ts', row).forEach(grabbable); }
      var slot = $('.b-ts[data-k="' + key + '"]', row);
      if (calm || !slot) { veil.remove(); URL.revokeObjectURL(url); done(); return; }
      slot.classList.add('is-out');
      /* it shrinks into its slot in the tray, just after the "+" */
      var ar = appRect(), lr = lay.getBoundingClientRect(), bx = c.box, sc = lr.width / c.full.width;
      var w = STK[key].w, g = { k: key, w: w, el: flyEl(key, w), lift: 1, rot: 0 };
      g.x = lr.left - ar.left + (bx.x + bx.w / 2) * sc; g.y = lr.top - ar.top + (bx.y + bx.h / 2) * sc; g.s = Math.max(bx.w, bx.h) * sc / w;
      paintFly(g); lay.style.visibility = 'hidden';
      fade(veil, 1, 0, 0.3);
      var ir = $('img', slot).getBoundingClientRect(), x0 = g.x, y0 = g.y, x1 = ir.left + ir.width / 2 - ar.left, y1 = ir.top + ir.height / 2 - ar.top, s0 = g.s, s1 = Math.max(ir.width, ir.height) / w, tt = 0, Dur = 0.55;
      KT.anim(function (dt) {
        tt += dt; var u = cl(tt / Dur, 0, 1), e = 1 - Math.pow(1 - u, 3), es = 1 - Math.pow(1 - u, 4);
        g.x = x0 + (x1 - x0) * e; g.y = y0 + (y1 - y0) * e - 36 * Math.sin(Math.PI * u); g.s = s0 + (s1 - s0) * es; g.rot = -5 * e; g.lift = 1 - e; paintFly(g);
        if (u >= 1) { g.el.remove(); slot.classList.remove('is-out'); slot.style.transform = 'scale(.5)'; pop(slot); KT.tick(true); veil.remove(); URL.revokeObjectURL(url); done(); return false; }
        return true;
      });
    }
  }
  function makeSticker() { ensurePool(function () { if (!$('#btray')) { tray('m1', true); } pick(); }); }

  /* ---------- Taps ---------- */
  document.addEventListener('click', function (e) {
    if (!ready || !e.target.closest || e.target.closest('.r12-hz')) { return; } /* the haptic tick's hidden switch */
    var t = e.target.closest('[data-b]');
    if (!t) {
      if (!HAS_POP && asksOpen() && !e.target.closest('#basks')) { closeAsks(); }
      if ($('#btray') && !e.target.closest('#btray') && !e.target.closest('.b-ph') && !e.target.closest('#r9p') && !e.target.closest('#r9h')) { closeTray(); }
      return;
    }
    e.preventDefault(); e.stopPropagation();
    var k = t.getAttribute('data-b');
    if (k === 'drippy') { if (asksOpen()) { closeAsks(); } else { openAsks(); } }
    else if (k === 'ask') { var q = t.getAttribute('data-q'); closeAsks(); setTimeout(function () { send('@Drippy ' + q); }, calm ? 0 : 140); }
    else if (k === 'vote') { var i = +t.getAttribute('data-i'); S.vote.fd = S.vote.fd === i ? null : i; refreshPoll(); KT.tick(true); }
    else if (k === 'tray') { tray(t.getAttribute('data-id')); }
    else if (k === 'trayx') { closeTray(); }
    else if (k === 'make') { pick(); }
  }, true);

  /* ---------- Wiring ---------- */
  window.R13B = window.R13C = { L14: L14, drip: drip, level: depthFor, layerB: layerB, sent: sent, tidy: tidy,
    layerNow: function (p) { TWOS[p] = { k: shownPend(p) > 0 ? 1 : 0, t: performance.now() }; },
    holdPend: function (p, on, rate) { HOLD[p] = !!on; if (!on && pid() === p && liquid()) { relevel(rate || 3); slosh(1); } },
    opt: OPT, render: function (s, p) { render(s, p); }, push: push, drippy: drippy, friend: friend, spend: spend, approve: approve, stickers: stickers, make: makeSticker, tray: tray, closeTray: closeTray, closeAsks: closeAsks, segmenter: segmenter, dropAt: null, made: null,
    /* R17: the Moments tab reuses the Pool page's stickers as they are (the set, the tray, drag, flick, slap, make one) */
    STK: STK, TILT: TILT, PLACED: PLACED, SPOTS: SPOTS, MINE: MINE, placed: placed, stuckLine: stuckLine, slotHTML: slotHTML, trayFor: trayFor, grabbable: grabbable, makeFile: make, pick: pick, ic: ic,
    scope: function (o) { SCOPE = o || null; } };
  window.R13 = window.R13B; /* the switcher's See it buttons */
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    window.addEventListener('resize', metrics);
    var r = qs.get('r13'), go = { friend: friend, spend: spend, drippy: drippy, approve: approve, stickers: stickers, make: stickers }[r];
    if (go) { setTimeout(go, calm ? 0 : 900); }
  });
})();
