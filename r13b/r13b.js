/* Round 13b v3 · the pool page. Loaded after r12.js (the liquid is R12.kit.Fluid). app.js hands the pool page to R13B.render.
   Both options keep the pool's water at the bottom, where gravity puts it: a shallow, living layer whose level follows the balance,
   with the message bar as a frosted glass capsule floating on it (it rides the waves). The options differ in how the chat is built:
   ?opt=1  Messages: Messages-grade bubbles; money moments are clean receipt rows (face, what, amount); photos are image bubbles.
   ?opt=2  Moments first: photos and money are the big objects (Partiful's activity, Locket, BeReal); plain messages are quiet lines.
   Same in both: a friend's add arrives just above the water and a drop falls from their face into it; spends lower it quietly; Drippy is
   the button in the bar and its asks pop up above it; hold to approve fills like a glass, then folds into one receipt line; die-cut
   photo stickers are flicked up from a row under the photo. Deep links: ?opt=1|2&s=pool&p=fd&r13=friend|spend|drippy|approve|stickers.
   Names, photos, places and amounts are examples. */
(function () {
  'use strict';
  var html = document.documentElement, qs = new URLSearchParams(location.search);
  var OPT = qs.get('opt') === '2' ? '2' : '1';
  var X, S, D, K, KT, fmt, calm = false, ready = false;
  var BAR_H = 48, ABOVE = 52; /* the bar is 48pt tall and floats in the lower part of the water: about 44pt of water above it at $240 */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; fmt = X.fmt; calm = X.calm; KT = window.R12.kit; ready = true;
    html.classList.add('r13b'); html.setAttribute('data-bopt', OPT);
    return true;
  }
  function pid() { return S.pool || 'fd'; }
  function sec() { return $('#s-pool'); }
  function pc() { var s = sec(); return (s && getComputedStyle(s).getPropertyValue('--t-pool').trim()) || '#D93042'; }
  function nm(id) { return id === 'drippy' ? 'Drippy' : D.people[id].name; }
  function face(id, cls) { return '<img class="' + (cls || '') + '" src="' + D.people[id].face + '" alt="' + esc(nm(id)) + '" draggable="false">'; }
  function added(p) { var m = D.pool(p).members; return m.filter(function (id) { return (KT.CONTR[id] || 0) > 0; }).length + ' of ' + m.length + ' added'; }
  function lighter(hex, k) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) { return 'rgba(255,255,255,.4)'; }
    var n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r + (255 - r) * k) + ',' + Math.round(g + (255 - g) * k) + ',' + Math.round(b + (255 - b) * k) + ')';
  }
  function money(n, sign) { return (sign > 0 ? '+' : sign < 0 ? '−' : '') + fmt(n); }

  /* ---------- Example data for this round ---------- */
  var DAY = { Yesterday: '6:10 pm', Today: '7:42 pm' };
  var MSUB = { m1: 'Pool card · 7:42 pm', m4: 'Yesterday · 6:12 pm' };
  var PLAN = { vote: 'Friday 8 pm · Picking a spot', won: 'Friday 8 pm · Seoul Garden won', held: 'Friday 8 pm · Table held' };
  var POLL = [{ n: 'Seoul Garden', s: 'Korean BBQ · 10 min away', v: ['maya', 'leo'] }, { n: 'Pho 88', s: 'Pho · 6 min away', v: ['jo'] }, { n: 'Smoke & Co', s: 'BBQ · 12 min away', v: ['sam'] }];
  /* die-cut photo stickers: cut out of the app's own photos (rembg), white die-cut edge; Drippy is the existing image, die-cut on its own outline */
  var STK = { cards: 'img/stk-cards.png', backpack: 'img/stk-backpack.png', thermos: 'img/stk-thermos.png', pot: 'img/stk-pot.png', drippy: 'img/drippy-die.png' };
  var STK_NAME = { cards: 'the cards', backpack: 'the backpack', thermos: 'the thermos', pot: 'the hot pot', drippy: 'Drippy' };
  var CUT_FROM = { thermos: 'm1', pot: 'm1' }; /* the thermos and the pot come out of the hot pot photo, so they never go back onto it */
  var TRAY = ['cards', 'backpack', 'thermos', 'pot', 'drippy'];
  function trayFor(id) { return TRAY.filter(function (k) { return CUT_FROM[k] !== id; }).slice(0, 4); }
  /* stuck on a photo: [who stuck it, sticker, x %, y %, rotation] */
  var PLACED = { m1: [['leo', 'drippy', 80, 15, 8]], m4: [['maya', 'pot', 82, 16, -6]] };
  /* where a sticker can land without covering a face (% of the photo) */
  var SPOTS = { m1: [[43, 14], [61, 13], [24, 15]], m4: [[18, 15], [50, 12]] }; /* face-free, and above the sticker row */
  var NEED = 3;
  var AP = { by: ['maya'], open: false, done: false, paid: false };
  var ICON = { sticker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.2A8.4 8.4 0 1 1 12.8 3.6"/><path d="M8.6 14.2c.9 1.3 2 2 3.4 2s2.5-.7 3.4-2"/><path d="M9 9.6v.6M15 9.6v.6"/><path d="M18.5 2.8v5.4M15.8 5.5h5.4"/></svg>',
               drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4c3.4 4 5.8 7.3 5.8 10.3a5.8 5.8 0 0 1-11.6 0c0-3 2.4-6.3 5.8-10.3z"/></svg>',
               table: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M9 14.6l2 2 4-4.2"/></svg>',
               bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"/><path d="M10 20.5h4"/></svg>',
               dessert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14l-2 7.5a1.5 1.5 0 0 1-1.4 1H8.4a1.5 1.5 0 0 1-1.4-1z"/><path d="M6.5 12a5.5 5.5 0 0 1 11 0"/><path d="M12 6.5V4"/></svg>' };
  function ic(n, cls) { return ICON[n] ? ICON[n].replace('<svg', '<svg class="b-i' + (cls ? ' ' + cls : '') + '"') : K.icon(n, 'b-i' + (cls ? ' ' + cls : '')); }
  function plan() { return AP.paid ? PLAN.held : AP.open ? PLAN.won : PLAN.vote; }
  function asks() {
    var a = [];
    if (!AP.open && !AP.paid) { a.push(['table', 'Hold a table at the winner']); }
    a.push(['bell', 'Remind everyone it’s at 8'], ['drop', 'What’s left in the Pool?']);
    if (AP.open || AP.paid) { a.push(['dessert', 'Ideas for after dinner']); }
    return a;
  }

  /* ---------- The page ---------- */
  function head(p) {
    var P = D.pool(p), bar = '<div class="b-bar"><button class="b-back" data-back aria-label="Back to Pools">' + K.icon('back') + '<span>Pools</span></button>' +
      '<button class="b-ib" data-t="card" aria-label="The Pool card, ending ' + D.cards[p].last4 + '">' + K.icon('card') + '</button></div>';
    if (OPT === '1') {
      /* Messages: the group's name centred under the nav, the balance and the plan on one quiet line under it */
      return '<header class="b-head b-head--c" id="bhead">' + bar + '<div class="b-ctr"><h1 class="b-name">' + esc(P.name) + '</h1>' +
        '<p class="b-cline"><span class="k-money b-bal" id="pbal">' + fmt(S.bal[p]) + '</span><span class="b-dot">·</span><span id="bcnt">' + added(p) + '</span></p>' +
        '<p class="b-plan"><span id="bplan">' + esc(plan()) + '</span> · Example</p></div></header>';
    }
    /* Moments first: the balance is the hero, the name above it */
    return '<header class="b-head" id="bhead">' + bar + '<div class="b-id"><div><h1 class="b-name">' + esc(P.name) + '</h1><p class="b-plan" id="bplan">' + esc(plan()) + '</p></div>' +
      '<div class="b-id__r"><span class="k-money b-bal" id="pbal">' + fmt(S.bal[p]) + '</span><span class="b-cnt"><span id="bcnt">' + added(p) + '</span> · Example</span></div></div></header>';
  }
  function composer(p) {
    var n = esc(D.pool(p).name);
    return '<div class="b-comp" id="bcomp"><form class="b-form" data-bform autocomplete="off">' +
      '<button type="button" class="b-plus" data-add="' + p + '" aria-label="Add money to ' + n + '">' + K.icon('plus') + '</button>' +
      '<input id="bin" type="text" placeholder="Message" aria-label="Message ' + n + '" enterkeyhint="send">' +
      '<button type="button" class="b-dri" data-b="drippy" aria-label="Ask Drippy" aria-expanded="false"><img src="' + D.drippyImg + '" alt="" draggable="false"></button>' +
      '<button type="submit" class="b-send" aria-label="Send">' + K.icon('send') + '</button></form></div>';
  }
  function render(s, p) {
    if (!init()) { return; }
    var coming = S.screen && S.screen !== 'pool';
    s.classList.add('b-page'); s.setAttribute('data-bopt', OPT);
    s.innerHTML = head(p) + '<div class="b-scroll" id="bscroll" data-scroller><div class="b-stream" id="cstream" aria-live="polite">' + stream(p) + '</div></div>' +
      '<div class="b-fade" id="bfade" aria-hidden="true"></div><div class="b-sea" id="bsea"></div><canvas class="b-fx" id="bfx" aria-hidden="true"></canvas>' + composer(p);
    regroup();
    var host = $('#bsea', s);
    host._F = KT.Fluid(host, { color: pc(), line: lighter(pc(), 0.42), head: 0, c: 440, damp: 0.45, tiltK: 0.3, depth: depthFor(p), men: 0, swell: 3.2 });
    metrics(); requestAnimationFrame(metrics); setTimeout(metrics, 120);
    floatBar(s, host._F);
    toEnd(false);
    if (coming && !calm) { setTimeout(function () { if (host._F) { host._F.shove(-90); } }, 330); }
    wireComposer(s);
    $$('.b-hold', s).forEach(wireHold);
  }
  /* the level is honest about volume: 0.42pt per dollar, so $240 is about 100pt deep, +$40 is 17pt up and -$60 is 25pt down */
  function safeB() { var c = getComputedStyle(document.documentElement).getPropertyValue('--k-safe-b'); return parseFloat(c) || 0; }
  function depthFor(p) { return cl(S.bal[p] * 0.42, 30, 170) + safeB(); }
  function liquid() { var h = $('#bsea'); return h && h._F; }
  function relevel(rate) { var F = liquid(); if (F) { F.depth(depthFor(pid()), rate || 2.2); } }
  /* the white bar floats in the lower part of the water and bobs with the surface; it is positioned by layout (no compositor layer),
     so it never tears while the water moves; the chat ends just above the water under a white fade */
  function floatBar(s, F) {
    var bar = $('#bcomp', s), fade = $('#bfade', s), sc = $('#bscroll', s), y = null, v = 0, lastCut = -1, lastY = -1;
    KT.anim(function (dt) {
      if (!s.isConnected || !bar.isConnected || !F.host.isConnected) { return false; }
      if (!F.W || F.lv < 0) { return true; }
      var x0 = 40, x1 = F.W - 40, sum = 0, n = 7;
      for (var i = 0; i < n; i++) { sum += F.CH - F.sy(x0 + (x1 - x0) * i / (n - 1)); }
      var avg = sum / n, minB = safeB() + 8, t = Math.max(minB, F.lv - ABOVE - BAR_H) + (avg - F.lv) * 0.6;
      if (y === null || calm) { y = t; v = 0; } else if (dt) { v += (90 * (t - y) - 14 * v) * dt; y += v * dt; }
      var yr = Math.round(y * 2) / 2;
      if (yr !== lastY) { lastY = yr; bar.style.bottom = yr + 'px'; }
      s._barTop = y + BAR_H;
      var cut = Math.round(F.lv + 6);
      if (cut !== lastCut) {
        var atEnd = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 48;
        lastCut = cut; s.style.setProperty('--b-cut', cut + 'px');
        if (atEnd && !s._lock) { sc.scrollTop = sc.scrollHeight; }
      }
      return true;
    });
  }
  function metrics() {
    var s = sec(), h = $('#bhead', s); if (!h) { return; }
    s.style.setProperty('--b-top', h.offsetHeight + 'px');
  }
  function toEnd(smooth) {
    var sc = $('#bscroll'); if (!sc) { return; }
    var go = function () { try { sc.scrollTo({ top: sc.scrollHeight, behavior: smooth && !calm ? 'smooth' : 'auto' }); } catch (e) { sc.scrollTop = sc.scrollHeight; } };
    go(); requestAnimationFrame(go);
  }

  /* ---------- The chat: one list of items, drawn two ways ---------- */
  function rows(it) {
    if (it.k === 'sys') { return []; }
    if (it.k === 'm' || it.k === 'mine') {
      var m = it.m || D.moment(it.id), out;
      if (OPT === '2') { return [{ k: 'card', who: m.who, m: m }].concat(m.note ? [{ k: 'msg', who: m.who, t: m.note }] : []); }
      out = [{ k: 'rc', who: m.who, m: m }];
      if (m.photo) { out.push({ k: 'ph', who: m.who, m: m }); }
      if (m.cap) { out.push({ k: 'msg', who: m.who, t: m.cap }); }
      if (m.note) { out.push({ k: 'msg', who: m.who, t: m.note }); }
      return out;
    }
    if (it.k === 'dri') { return [{ k: 'dri', who: 'drippy', t: it.t, poll: it.poll }]; }
    if (it.k === 'ap') { return [{ k: 'ap', who: 'drippy' }]; }
    return [it];
  }
  function rich(t) { return esc(t).replace(/@Drippy/gi, '<b class="b-at">@Drippy</b>'); }
  function what(m) { return m.kind === 'add' ? 'added to the Pool' : 'spent on ' + m.what; }
  function sub(m) { return MSUB[m.id] || (m.pend ? 'On its way' : m.kind === 'add' ? 'Just now' : 'Pool card · just now'); }
  function photoHTML(m) {
    return '<div class="b-ph" data-ph="' + m.id + '"><img src="' + D.photos[m.photo] + '" alt="' + esc(nm(m.who)) + '’s photo" draggable="false">' +
      (PLACED[m.id] || []).map(function (s) { return placed(s, s[0] === 'you'); }).join('') + '</div>';
  }
  function stkBtn(m) { return '<button class="b-side" data-b="tray" data-id="' + m.id + '" aria-label="Throw a sticker on this photo">' + ic('sticker') + '</button>'; }
  function rowHTML(r) {
    if (r.k === 'day') { return '<p class="b-day"><b>' + esc(r.t) + '</b> ' + esc(DAY[r.t] || '') + '</p>'; }
    if (r.k === 'html') { return r.h; }
    var me = r.who === 'you', dri = r.who === 'drippy', m = r.m;
    var open = function (k, g, extra) { return '<div class="b-row b-' + k + (me ? ' is-me' : '') + (dri ? ' is-dri' : '') + '" data-who="' + r.who + '" data-g="' + (g ? 1 : 0) + '"' + (m ? ' data-m="' + m.id + '"' : '') + (extra || '') + '>'; };
    /* a receipt row: who, what, when, and the amount (Venmo's payment line, inside the chat) */
    if (r.k === 'rc') {
      return open('rc', false) + face(m.who, 'b-rc__f b-face') + '<span class="b-rc__t"><span class="b-rc__l"><b>' + esc(nm(m.who)) + '</b> ' + esc(what(m)) + '</span><span class="b-rc__s">' + esc(sub(m)) + '</span></span>' +
        '<span class="k-money b-rc__a' + (m.kind === 'add' ? ' is-add' : '') + '">' + money(m.amount, m.kind === 'add' ? 1 : -1) + '</span></div>';
    }
    /* Moments first: the moment is the big object (Partiful's activity, Locket) */
    if (r.k === 'card') {
      var big = !m.photo;
      return open('card', false, big ? ' data-big="1"' : '') + face(m.who, 'b-card__f b-face') + '<div class="b-card__b">' +
        (big ? '<span class="k-money b-card__amt">' + money(m.amount, m.kind === 'add' ? 1 : -1) + '</span><p class="b-card__l"><b>' + esc(nm(m.who)) + '</b> ' + esc(what(m)) + ' · ' + esc(sub(m).toLowerCase() === 'just now' ? 'just now' : sub(m)) + '</p>'
             : '<p class="b-card__l"><b>' + esc(nm(m.who)) + '</b> ' + esc(m.kind === 'add' ? 'added' : 'spent') + ' <span class="k-money">' + fmt(m.amount) + '</span> ' + esc(m.kind === 'add' ? 'to the Pool' : 'on ' + m.what) + '</p><p class="b-card__s">' + esc(sub(m)) + '</p>' +
               (m.cap ? '<p class="b-card__c">' + esc(m.cap) + '</p>' : '') + photoHTML(m) + '<div class="b-card__a" data-acts="' + m.id + '">' + stkBtn(m) + '<span class="b-card__n">' + esc(stuckLine(m.id)) + '</span></div>') +
        '</div></div>';
    }
    var av = me ? '' : dri ? '<span class="b-av b-av--none"></span>' : face(r.who, 'b-av');
    var name = me ? '' : '<p class="b-nm">' + esc(nm(r.who)) + '</p>';
    if (r.k === 'ph') { return open('phr', true) + av + '<div class="b-col">' + name + '<div class="b-img">' + photoHTML(m) + '</div></div>' + stkBtn(m) + '</div>'; }
    if (r.k === 'dri') { var tx = r.poll && (AP.open || AP.paid) ? r.t.replace(/\s*Tap one to vote\.?/, '') : r.t; return open('msg', true) + av + '<div class="b-col">' + name + '<div class="b-bub b-bub--dri"><p class="b-dtx">' + rich(tx) + '</p>' + (r.poll ? pollHTML() : '') + '</div></div></div>'; }
    if (r.k === 'ap') { return open('msg', true, ' data-k="ap"') + av + '<div class="b-col b-col--ap">' + name + apHTML() + '</div></div>'; }
    if (r.k === 'typing') { return open('msg', true) + av + '<div class="b-col">' + name + '<div class="b-bub b-bub--dri b-typing" aria-label="Drippy is typing"><i></i><i></i><i></i></div></div></div>'; }
    return open('msg', true) + av + '<div class="b-col">' + name + '<div class="b-bub">' + rich(r.t) + '</div></div></div>';
  }
  function stuckLine(id) {
    var l = (PLACED[id] || []).map(function (s) { return s[0]; }).filter(function (w, i, a) { return a.indexOf(w) === i; });
    if (!l.length) { return ''; }
    var n = l.map(function (w) { return w === 'you' ? 'you' : nm(w); });
    return (n.length > 2 ? n.slice(0, 2).join(', ') + ' and ' + (n.length - 2) + ' more' : n.join(' and ')) + ' stuck one on';
  }
  function placed(s, mine) { return '<span class="b-stk' + (mine ? ' is-mine' : '') + (s[1] === 'drippy' ? ' is-drippy' : '') + '" data-k="' + s[1] + '" style="left:' + s[2] + '%;top:' + s[3] + '%;--r:' + s[4] + 'deg"><img src="' + STK[s[1]] + '" alt="" draggable="false"></span>'; }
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
  function apLabel() { var n = AP.by.length; return AP.paid ? 'Paid' : n >= NEED ? 'Approved · ' + n + ' of ' + NEED : AP.done ? 'You approved · ' + n + ' of ' + NEED : 'Hold to approve'; }
  function apStatus() { var n = AP.by.length; return n === 1 ? 'Kayla approved · 1 of ' + NEED : namesLine(); }
  function apFaces() { return AP_ORDER.map(function (id) { return '<span class="b-apf' + (AP.by.indexOf(id) >= 0 ? ' is-on' : '') + '" data-ap="' + id + '">' + face(id) + '</span>'; }).join(''); }
  function namesLine() { var n = AP.by.map(function (id) { return id === 'you' ? 'you' : nm(id); }); return n.length === 1 ? n[0] : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1]; }
  function paidLine() { return '<p class="b-paid">' + K.icon('check', 'b-paid__i') + '<span>Paid $60 deposit · ' + esc(namesLine()) + ' approved</span></p>'; }
  function holdHTML() {
    var lbl = apLabel();
    return '<button class="b-hold' + (AP.done ? ' is-done' : '') + '" id="bhold" aria-label="' + (AP.done ? 'You approved' : 'Hold to approve the $60 deposit') + '">' +
      '<span class="b-glass" id="bglass">' + K.icon('check', 'b-glass__k') + '</span>' +
      '<span class="b-hold__t"><b id="bholdl">' + lbl + '</b><span class="b-ap__w"><span class="b-ap__f" id="bapf">' + apFaces() + '</span><span class="b-ap__s" id="baps">' + apStatus() + '</span></span></span></button>';
  }
  function apHTML() {
    return '<div class="b-bub b-bub--dri b-ap" id="bap"><p>Seoul Garden won. Want me to hold the table for 6, Friday at 8?</p>' +
      '<p class="b-ap__m"><span class="k-money">$60</span> deposit from the Pool card</p>' +
      '<div class="b-apx" id="bapx">' + (AP.paid ? paidLine() : holdHTML()) + '</div></div>';
  }
  function stream(p) {
    var out = '';
    X.chatList(p).forEach(function (it) { rows(it).forEach(function (r) { out += rowHTML(r); }); });
    return out;
  }
  /* runs: one name on top, one face at the foot (Messages); Drippy's rows carry its name only, never a face */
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
    regroup(); toEnd(anim !== 'now');
    if (anim && anim !== 'now' && !calm) { var n = el; while (n) { rise(n); n = n.nextElementSibling; } }
    $$('.b-hold', st).forEach(wireHold);
    return el;
  }
  function rise(el) {
    var y = 14; el.style.transform = 'translateY(' + y + 'px)'; el.style.opacity = '0';
    KT.spring({ x0: y, x1: 0, k: 260, c: 24, eps: 0.3, veps: 6, set: function (v) { el.style.transform = Math.abs(v) < 0.05 ? '' : 'translateY(' + v.toFixed(2) + 'px)'; el.style.opacity = String(cl(1 - v / y * 1.4, 0, 1)); }, done: function () { el.style.transform = ''; el.style.opacity = ''; } });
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
    else if (/left/i.test(q)) { r = P.name + ' has ' + fmt(S.bal[p]) + '. ' + added(p).replace(' added', ' have added') + '.'; }
    else if (/after dinner/i.test(q)) { r = 'Two dessert spots are a short walk from Seoul Garden. I’ll put them up for a vote after dinner.'; }
    else { r = 'On it. I’ll bring a few options back here for everyone.'; }
    setTimeout(function () {
      if (ty.parentNode) { ty.parentNode.removeChild(ty); }
      if (r) { push(p, { k: 'dri', t: r }, true); } else if (!AP.paid && !$('#bap')) { push(p, { k: 'ap' }, true); }
    }, calm ? 0 : 1100);
  }

  /* ---------- Drippy: the button in the bar; its asks pop up above it, solid; the chat dims, the water does not ---------- */
  function asksHTML() {
    return '<div class="b-asks" id="basks" role="menu" aria-label="Ask Drippy"><div class="b-asks__h">Ask Drippy · everyone sees the answer</div>' +
      asks().map(function (a) { return '<button class="b-ask" role="menuitem" data-b="ask" data-q="' + esc(a[1]) + '">' + ic(a[0]) + '<span>' + esc(a[1]) + '</span></button>'; }).join('') + '</div>';
  }
  function openAsks() {
    var s = sec(); if (!s || $('#basks', s)) { return; }
    closeTray(true);
    s.insertAdjacentHTML('beforeend', asksHTML());
    var m = $('#basks', s), b = $('.b-dri', s);
    m.style.bottom = Math.round((s._barTop || 70) + 8) + 'px';
    if (b) { b.setAttribute('aria-expanded', 'true'); b.classList.add('is-on'); }
    KT.tick(true);
    if (calm) { return; }
    m.style.opacity = '0'; m.style.transform = 'scale(.4)';
    KT.spring({ x0: 0, x1: 1, k: 440, c: 27, eps: 0.002, veps: 0.02, set: function (v) { m.style.transform = 'scale(' + (0.4 + 0.6 * v).toFixed(4) + ')'; m.style.opacity = String(cl(v * 1.8, 0, 1)); } });
  }
  function closeAsks(now) {
    var m = $('#basks'), dm = $('#bdim'), b = $('.b-dri'); if (b) { b.setAttribute('aria-expanded', 'false'); b.classList.remove('is-on'); }
    if (!m) { return; }
    if (now || calm) { m.remove(); if (dm) { dm.remove(); } return; }
    m.style.transition = 'transform .16s cubic-bezier(.4,0,1,1), opacity .16s linear'; m.style.transform = 'scale(.7)'; m.style.opacity = '0';
    if (dm) { dm.style.transition = 'opacity .18s linear'; dm.style.opacity = '0'; }
    setTimeout(function () { m.remove(); if (dm) { dm.remove(); } }, 190);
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
    relevel(2.4); KT.count($('#pbal'), b0, S.bal[p], 0.9);
    var c = $('#bcnt'); if (c) { c.textContent = added(p); }
  }
  function debit(p, amt, rate) { var b0 = S.bal[p]; S.bal[p] -= amt; relevel(rate || 1.1); KT.count($('#pbal'), b0, S.bal[p], 1.1); }
  function fxCanvas() {
    var s = sec(), cv = $('#bfx', s), r = s.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return { c: c, W: r.width, H: r.height, r: r };
  }
  /* a bead swells under the face, necks, lets go and falls under gravity into open water beside the glass; the chat holds still meanwhile */
  function drip(fromEl, amt, done) {
    var F = liquid(), sc = $('#bscroll'), s = sec(); if (!F || !fromEl) { done(null); return; }
    s._lock = true; sc.style.overflowY = 'hidden';
    var col = pc(), fx = fxCanvas(), t = 0, phase = 0, y = 0, vy = 0, R = cl(1.74 * Math.sqrt(amt), 6, 16), sat = null, G = 1700, x = 0, top = 0; /* $40 is a 22pt drop */
    var where = function () { var fr = fromEl.getBoundingClientRect(); x = fr.left + fr.width / 2 - fx.r.left; top = fr.bottom - fx.r.top - 3; };
    where();
    KT.anim(function (dt) {
      t += dt; var c = fx.c; c.clearRect(0, 0, fx.W, fx.H); c.fillStyle = col;
      var cr = F.cv.getBoundingClientRect(), lx = x - (cr.left - fx.r.left), surf = cr.top - fx.r.top + F.sy(lx);
      if (phase === 0) {
        where();
        var k = Math.min(1, t / 0.6), r = R * (0.3 + 0.7 * (1 - Math.pow(1 - k, 2))), sag = t > 0.6 ? (t - 0.6) * 60 : 0, neck = Math.max(0, 4.6 * (1 - Math.max(0, t - 0.55) / 0.16));
        var cy = top + r * 0.95 + sag + 1;
        c.beginPath(); c.moveTo(x - neck - (neck > 0 ? r * 0.25 : 0), top);
        c.bezierCurveTo(x - neck, cy - r * 0.8, x - r, cy - r * 0.7, x - r, cy);
        c.arc(x, cy, r, Math.PI, 0, true);
        c.bezierCurveTo(x + r, cy - r * 0.7, x + neck, cy - r * 0.8, x + neck + (neck > 0 ? r * 0.25 : 0), top);
        c.closePath(); c.fill();
        if (t >= 0.71) { phase = 1; y = cy; vy = 40; KT.tick(); sat = { y: top + 3, vy: 0, r: 1.8 }; }
        return true;
      }
      vy += G * dt; y += vy * dt;
      window.R13B.dropAt = { y: y, top: top, surf: surf };
      c.beginPath(); c.arc(x, y, R, 0, 2 * Math.PI); c.fill();
      if (sat) { sat.vy += G * dt * 0.93; sat.y += sat.vy * dt; if (sat.y < y - R - 3) { c.beginPath(); c.arc(x, sat.y, sat.r, 0, 2 * Math.PI); c.fill(); } else { sat = null; } }
      if (y + R * 0.4 >= surf) {
        c.clearRect(0, 0, fx.W, fx.H); window.R13B.dropAt = null;
        F.hit(lx, cl(vy / 900, 1, 1.5), R); KT.thump(); done(lx);
        setTimeout(function () { s._lock = false; sc.style.overflowY = ''; }, calm ? 0 : 700);
        return false;
      }
      return true;
    });
  }
  /* a friend's add: the moment arrives just above the water and a drop falls from their face into it; the level rises with the count-up */
  function friend() {
    ensurePool(function () {
      var p = pid(), who = 'sam', amt = 40;
      closeAsks(true); closeTray(true);
      var s = sec(), sc = $('#bscroll');
      if (!calm) { s.style.setProperty('--b-gap', '112px'); }
      var el = push(p, { k: 'm', m: moment(p, who, amt, 'add') }, 'now');
      if (calm || !el) { credit(p, who, amt); return; }
      rise(el);
      setTimeout(function () {
        drip($('.b-face', el) || el, amt, function () {
          credit(p, who, amt);
          setTimeout(function () { KT.spring({ x0: 112, x1: 0, k: 120, c: 22, eps: 0.5, veps: 4, set: function (v) { s.style.setProperty('--b-gap', Math.max(0, v).toFixed(1) + 'px'); sc.scrollTop = sc.scrollHeight; } }); }, 500);
        });
      }, 420);
    });
  }
  function spend() {
    ensurePool(function () {
      var p = pid(); closeAsks(true); closeTray(true);
      push(p, { k: 'm', m: moment(p, 'ana', 36, 'spend', 'the Uber') }, true);
      setTimeout(function () { debit(p, 36, 0.9); KT.tick(true); }, calm ? 0 : 380);
    });
  }

  /* ---------- Hold to approve: an empty glass (a tint of the Pool's colour, ink label) that fills with the Pool's colour as you hold;
     the label is drawn twice and clipped by the liquid (ink above it, white in it). Paid, it folds into one receipt line. ---------- */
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
    var REST = 6, mk = function () { if (!F) { F = btn._F = KT.Fluid(gl, { color: pc(), line: lighter(pc(), 0.42), head: 0, c: 160, damp: 1.4, tiltK: 0.45, depth: REST, rate: 12, men: 0, swell: 0.8 }); } };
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
      setTimeout(function () {
        AP.paid = true; fold(); setPlan();
        debit(pid(), 60, 1.0); KT.thump();
        setTimeout(function () { push(pid(), { k: 'dri', t: 'Table held at Seoul Garden for 6, Friday at 8.' }, true); }, calm ? 0 : 1100);
      }, calm ? 0 : 1000);
    }, calm ? 0 : 850);
  }
  /* the faces and the full button fold into one quiet receipt line */
  function fold() {
    var x = $('#bapx'); if (!x) { return; }
    if (calm) { x.innerHTML = paidLine(); return; }
    var h0 = x.offsetHeight; x.style.height = h0 + 'px'; x.style.overflow = 'hidden';
    var old = x.innerHTML; x.innerHTML = '<div class="b-apx__old">' + old + '</div>' + paidLine();
    var o = $('.b-apx__old', x), line = $('.b-paid', x); o.style.position = 'absolute'; o.style.left = '0'; o.style.right = '0'; o.style.top = '0';
    line.style.opacity = '0';
    var h1 = line.offsetHeight + 4;
    KT.spring({ x0: 0, x1: 1, k: 210, c: 26, eps: 0.002, veps: 0.02, set: function (v) {
      x.style.height = (h0 + (h1 - h0) * v).toFixed(1) + 'px'; o.style.opacity = String(cl(1 - v * 2.2, 0, 1)); o.style.transform = 'scale(' + (1 - 0.06 * v).toFixed(4) + ')';
      line.style.opacity = String(cl((v - 0.35) * 1.8, 0, 1));
    }, done: function () { o.remove(); x.style.height = ''; x.style.overflow = ''; line.style.opacity = ''; } });
  }

  /* ---------- Stickers: a row right under the photo; flick one up and it lands on a clear spot of the photo with a slap ---------- */
  function trayHTML(id) {
    return '<div class="b-tray" id="btray" data-id="' + id + '" role="group" aria-label="Stickers"><div class="b-tray__r">' +
      trayFor(id).map(function (k, i) { return '<button class="b-ts" data-k="' + k + '" style="--r:' + [-6, 5, -4, 6][i % 4] + 'deg" aria-label="Throw ' + esc(STK_NAME[k]) + ' onto the photo"><img src="' + STK[k] + '" alt="" draggable="false"></button>'; }).join('') +
      '</div><button class="b-x" data-b="trayx" aria-label="Close stickers">' + K.icon('close') + '</button></div>';
  }
  function photoOf(id) { return $('#cstream [data-ph="' + id + '"]'); }
  function tray(id) {
    closeAsks(true); var ph = photoOf(id); if (!ph) { return; }
    if ($('#btray')) { var same = $('#btray').getAttribute('data-id') === id; closeTray(true); if (same) { return; } }
    ph.insertAdjacentHTML('beforeend', trayHTML(id));
    var t = $('#btray'); $$('.b-ts', t).forEach(throwable);
    var sc = $('#bscroll'), hb = $('#bhead').getBoundingClientRect().bottom, dy = ph.getBoundingClientRect().top - (hb + 28);
    sc.scrollTop += dy;
    KT.tick(true);
    if (calm) { return; }
    t.style.opacity = '0'; t.style.transform = 'translateY(10px)';
    KT.spring({ x0: 0, x1: 1, k: 340, c: 28, eps: 0.002, veps: 0.02, set: function (v) { t.style.opacity = String(cl(v * 1.6, 0, 1)); t.style.transform = v > 0.999 ? '' : 'translateY(' + (10 * (1 - v)).toFixed(2) + 'px)'; } });
    $$('.b-ts', t).forEach(function (b, i) { b.style.transform = 'scale(.4)'; setTimeout(function () { pop(b); }, 40 + i * 30); });
  }
  function pop(b) { KT.spring({ x0: 0, x1: 1, k: 380, c: 17, eps: 0.003, veps: 0.03, set: function (v) { b.style.transform = v > 0.999 ? '' : 'scale(' + (0.4 + 0.6 * v).toFixed(4) + ')'; } }); }
  function closeTray(now) {
    var t = $('#btray'); if (!t) { return; }
    if (now || calm) { t.remove(); return; }
    t.style.transition = 'opacity .18s linear, transform .18s cubic-bezier(.4,0,1,1)'; t.style.opacity = '0'; t.style.transform = 'translateY(8px)';
    setTimeout(function () { t.remove(); }, 200);
  }
  function throwable(b) {
    var g = null;
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); if (g) { return; }
      var app = $('#app'), ar = app.getBoundingClientRect(), r = b.getBoundingClientRect(), k = b.getAttribute('data-k');
      var el = document.createElement('div'); el.className = 'b-fly'; el.innerHTML = '<img src="' + STK[k] + '" alt="" draggable="false">'; app.appendChild(el);
      g = { el: el, k: k, ar: ar, x: r.left + r.width / 2 - ar.left, y: r.top + r.height / 2 - ar.top, ox: e.clientX - (r.left + r.width / 2), oy: e.clientY - (r.top + r.height / 2), hist: [], rot: 0, s: 0.86, lift: 0 };
      g.hist.push({ x: g.x, y: g.y, t: performance.now() });
      b.classList.add('is-out'); paintFly(g);
      try { b.setPointerCapture(e.pointerId); } catch (er) {}
      KT.spring({ x0: 0, x1: 1, k: 420, c: 22, eps: 0.002, veps: 0.02, set: function (v) { if (g) { g.lift = v; g.s = 0.86 + 0.14 * v; paintFly(g); } } });
      KT.tick();
    });
    b.addEventListener('pointermove', function (e) {
      if (!g) { return; } var now = performance.now();
      g.x = e.clientX - g.ar.left - g.ox; g.y = e.clientY - g.ar.top - g.oy;
      g.hist.push({ x: g.x, y: g.y, t: now }); while (g.hist.length > 2 && now - g.hist[0].t > 90) { g.hist.shift(); }
      var h0 = g.hist[0], dtm = Math.max(16, now - h0.t), vx = (g.x - h0.x) / dtm * 1000; g.rot += (cl(vx / 45, -16, 16) - g.rot) * 0.35;
      paintFly(g);
    });
    var up = function () {
      if (!g) { return; } var G0 = g; g = null;
      var now = performance.now(), h0 = G0.hist[0], dtm = Math.max(16, now - h0.t), vx = (G0.x - h0.x) / dtm * 1000, vy = (G0.y - h0.y) / dtm * 1000;
      if (now - G0.hist[G0.hist.length - 1].t > 120) { vx = 0; vy = 0; }
      fly(G0, vx, vy, b);
    };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  }
  function paintFly(g) {
    var s = g.s * (1 + 0.12 * g.lift);
    g.el.style.transform = 'translate(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + g.rot.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
    g.el.style.setProperty('--lift', g.lift.toFixed(3));
  }
  function fly(g, vx, vy, src) {
    var t = $('#btray'), id = t && t.getAttribute('data-id'), ph = id && photoOf(id);
    var back = function () {
      var b0 = src.getBoundingClientRect(), x1 = b0.left + b0.width / 2 - g.ar.left, y1 = b0.top + b0.height / 2 - g.ar.top, x0 = g.x, y0 = g.y, r0 = g.rot, s0 = g.s;
      KT.spring({ x0: 0, x1: 1, k: 280, c: 26, eps: 0.003, veps: 0.03, set: function (v) { g.x = x0 + (x1 - x0) * v; g.y = y0 + (y1 - y0) * v; g.rot = r0 * (1 - v); g.lift = 1 - v; g.s = s0 + (0.86 - s0) * v; paintFly(g); }, done: function () { g.el.remove(); src.classList.remove('is-out'); } });
    };
    if (!ph) { back(); return; }
    var pr = ph.getBoundingClientRect(), P = { l: pr.left - g.ar.left, t: pr.top - g.ar.top, w: pr.width, h: pr.height };
    var over = g.x > P.l && g.x < P.l + P.w && g.y > P.t && g.y < P.t + P.h, sp = Math.hypot(vx, vy);
    if (!over && (sp < 200 || vy > -120)) { back(); return; }
    var taken = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === g.k); });
    var spots = (SPOTS[id] || [[50, 50]]).filter(function (q) { return !taken.some(function (s) { return Math.hypot(s[2] - q[0], s[3] - q[1]) < 20; }); }).map(function (q) { return { q: q, x: P.l + P.w * q[0] / 100, y: P.t + P.h * q[1] / 100 }; });
    if (!spots.length) { spots = [{ q: [50, 50], x: P.l + P.w / 2, y: P.t + P.h / 2 }]; }
    var aim = over ? { x: g.x, y: g.y } : { x: cl(g.x + vx * 0.14, P.l, P.l + P.w), y: cl(g.y + vy * 0.14, P.t, P.t + P.h) }, T = null;
    spots.forEach(function (s) { if (!T || Math.hypot(s.x - aim.x, s.y - aim.y) < Math.hypot(T.x - aim.x, T.y - aim.y)) { T = s; } });
    /* a real throw: up in an arc over the photo (it rises toward you, so it grows and its shadow spreads), then down onto the spot */
    var x0 = g.x, y0 = g.y, dist = Math.hypot(T.x - x0, T.y - y0), D = 0.5 + Math.min(0.25, dist / 1400), tt = 0, r0 = g.rot, spin = (vx >= 0 ? 1 : -1) * (14 + Math.random() * 10);
    var H = cl(Math.min(y0, T.y) - (P.t + 10), 24, 150), s0 = g.s;
    KT.anim(function (dt) {
      tt += dt; var u = Math.min(1, tt / D), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      g.x = x0 + (T.x - x0) * e; g.y = y0 + (T.y - y0) * u - 4 * H * u * (1 - u);
      g.rot = r0 + spin * Math.sin(Math.PI * u); g.s = s0 + (1 - s0) * u + 0.3 * Math.sin(Math.PI * u); g.lift = Math.sin(Math.PI * Math.min(1, u * 1.1)); paintFly(g);
      if (u >= 1) { g.x = T.x; g.y = T.y; stick(id, g, T.q, src); return false; }
      return true;
    });
  }
  function stick(id, g, q, src) {
    var ph = photoOf(id); if (!ph) { g.el.remove(); return; }
    var rot = Math.round(cl(((g.rot % 360) + 540) % 360 - 180, -12, 12));
    PLACED[id] = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === g.k); });
    var rec = ['you', g.k, q[0], q[1], rot]; PLACED[id].push(rec);
    $$('.b-stk.is-mine[data-k="' + g.k + '"]', ph).forEach(function (e) { e.remove(); });
    ph.insertAdjacentHTML('beforeend', placed(rec, true)); var el = ph.lastElementChild;
    g.el.remove(); KT.thump();
    var n = $('[data-acts="' + id + '"] .b-card__n'); if (n) { n.textContent = stuckLine(id); }
    if (src) { src.classList.remove('is-out'); if (!calm) { src.style.transform = 'scale(.4)'; pop(src); } }
    if (!calm) {
      /* the slap: lands a touch big, presses past flat, settles; its shadow tightens as it goes down */
      /* impact: it squashes past flat and springs back; the shadow snaps tight the moment it lands */
      el.style.setProperty('--lift', '.55');
      KT.spring({ x0: 1.2, x1: 1, v0: -4.2, k: 620, c: 15, eps: 0.002, veps: 0.02, set: function (v) { el.style.transform = 'translate(-50%,-50%) rotate(' + rot + 'deg) scale(' + v.toFixed(4) + ')'; el.style.setProperty('--lift', cl((v - 1) / 0.36, 0, 0.55).toFixed(3)); }, done: function () { el.style.transform = ''; el.style.removeProperty('--lift'); } });
    }
    setTimeout(function () { closeTray(); }, calm ? 0 : 750);
  }
  function stickers() { ensurePool(function () { if (photoOf('m1')) { tray('m1'); } }); }

  /* ---------- Taps ---------- */
  document.addEventListener('click', function (e) {
    if (!ready || !e.target.closest || e.target.closest('.r12-hz')) { return; } /* the haptic tick's hidden switch */
    var t = e.target.closest('[data-b]');
    if (!t) { if ($('#basks') && !e.target.closest('#basks')) { closeAsks(); } return; }
    e.preventDefault(); e.stopPropagation();
    var k = t.getAttribute('data-b');
    if (k === 'drippy') { if ($('#basks')) { closeAsks(); } else { openAsks(); } }
    else if (k === 'dim') { closeAsks(); }
    else if (k === 'ask') { var q = t.getAttribute('data-q'); closeAsks(); setTimeout(function () { send('@Drippy ' + q); }, calm ? 0 : 140); }
    else if (k === 'vote') { var i = +t.getAttribute('data-i'); S.vote.fd = S.vote.fd === i ? null : i; refreshPoll(); KT.tick(true); }
    else if (k === 'tray') { tray(t.getAttribute('data-id')); }
    else if (k === 'trayx') { closeTray(); }
  }, true);

  /* ---------- Wiring ---------- */
  window.R13B = { opt: OPT, render: function (s, p) { render(s, p); }, push: push, drippy: drippy, friend: friend, spend: spend, approve: approve, stickers: stickers, tray: tray, closeTray: closeTray, closeAsks: closeAsks, dropAt: null };
  window.R13 = window.R13B; /* the switcher's See it buttons */
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    window.addEventListener('resize', metrics);
    var r = qs.get('r13'), go = { friend: friend, spend: spend, drippy: drippy, approve: approve, stickers: stickers }[r];
    if (go) { setTimeout(go, calm ? 0 : 900); }
  });
})();
