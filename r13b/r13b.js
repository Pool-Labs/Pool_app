/* Round 13b · the pool page, redone. Loaded after r12.js (the liquid is R12.kit.Fluid). app.js hands the pool page to R13B.render.
   ?opt=1  Water on top: the pool's water runs edge to edge along the bottom of the header, under the name, the plan and the balance.
           A friend's add: their face peeks just above the waterline, a drop forms under it and falls in.
   ?opt=2  Water at the bottom: a shallow, living layer of water at the bottom of the phone; the message bar sits in it.
           A friend's add: their moment arrives at the bottom of the chat and a drop falls from their face into the water.
   Identical otherwise. The level follows the balance (about half a point per dollar). Spends lower it quietly; Drippy is the button in
   the message bar and its asks pop up above it; hold to approve fills the button like a glass; face stickers (and Drippy) are thrown
   from a tray under the photo onto it. Deep links: ?opt=1|2&s=pool&p=fd&r13=friend|spend|drippy|approve|stickers.
   Names, photos, places and amounts are examples. */
(function () {
  'use strict';
  var html = document.documentElement, qs = new URLSearchParams(location.search);
  var OPT = qs.get('opt') === '2' ? '2' : '1';
  var X, S, D, K, KT, fmt, calm = false, ready = false;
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
  function face(id, cls) { return '<img class="' + (cls || '') + '" src="' + (id === 'drippy' ? D.drippyImg : D.people[id].face) + '" alt="' + esc(nm(id)) + '" draggable="false">'; }
  function added(p) { var m = D.pool(p).members; return m.filter(function (id) { return (KT.CONTR[id] || 0) > 0; }).length + ' of ' + m.length + ' added'; }
  function lighter(hex, k) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) { return 'rgba(255,255,255,.35)'; }
    var n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r + (255 - r) * k) + ',' + Math.round(g + (255 - g) * k) + ',' + Math.round(b + (255 - b) * k) + ')';
  }

  /* ---------- Example data for this round ---------- */
  var DAY = { Yesterday: '6:10 pm', Today: '7:42 pm' };
  var MSUB = { m1: 'Pool card · 7:42 pm', m4: 'Yesterday · 6:12 pm' };
  var PLAN = { vote: 'Friday 8 pm · Picking a spot', held: 'Friday 8 pm · Seoul Garden' };
  var POLL = [{ n: 'Seoul Garden', s: 'Korean BBQ · 10 min away', v: ['maya', 'leo'] }, { n: 'Pho 88', s: 'Pho · 6 min away', v: ['jo'] }, { n: 'Smoke & Co', s: 'BBQ · 12 min away', v: ['sam'] }];
  /* stickers stuck on a photo: [who stuck it, sticker, x %, y %, rotation] */
  var PLACED = { m1: [['leo', 'leo', 80, 16, 8], ['jo', 'jo', 18, 80, -9]], m4: [['maya', 'maya', 82, 18, 7]] };
  /* where a sticker can land without covering a face (% of the photo) */
  var SPOTS = { m1: [[40, 14], [60, 13], [50, 84], [74, 85], [30, 86]], m4: [[16, 16], [50, 12], [84, 84], [50, 88]] };
  var TRAY = ['you', 'maya', 'jo', 'sam', 'ana', 'drippy'];
  var DIE = '../r13b/img/drippy-die.png';
  var NEED = 3;
  var AP = { by: ['maya'], done: false, paid: false };
  var ASKS = [['search', 'Find a table for 6 on Friday at 8'], ['bell', 'Remind everyone it’s at 8'], ['drop', 'What’s left in the Pool?']];
  var ICON = {
    sticker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.2A8.4 8.4 0 1 1 12.8 3.6"/><path d="M8.6 14.2c.9 1.3 2 2 3.4 2s2.5-.7 3.4-2"/><path d="M9 9.6v.6M15 9.6v.6"/><path d="M18.5 2.8v5.4M15.8 5.5h5.4"/></svg>',
    drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4c3.4 4 5.8 7.3 5.8 10.3a5.8 5.8 0 0 1-11.6 0c0-3 2.4-6.3 5.8-10.3z"/></svg>'
  };
  function ic(n) { return ICON[n] ? ICON[n].replace('<svg', '<svg class="b-i"') : K.icon(n, 'b-i'); }
  function plan() { return AP.paid ? PLAN.held : PLAN.vote; }

  /* ---------- Stickers: real faces cut round with a die-cut white border (BeReal RealMojis), and Drippy die-cut along its own outline (Apple Live Stickers) ---------- */
  function stkInner(k) {
    if (k === 'drippy') { return '<img class="b-die" src="' + DIE + '" alt="" draggable="false">'; }
    return '<span class="b-rm"><img src="' + D.people[k].face + '" alt="" draggable="false"></span>';
  }
  function stkName(k) { return k === 'drippy' ? 'Drippy' : k === 'you' ? 'your face' : nm(k) + '’s face'; }
  function placed(s, mine) { return '<span class="b-stk' + (mine ? ' is-mine' : '') + '" data-k="' + s[1] + '" style="left:' + s[2] + '%;top:' + s[3] + '%;--r:' + s[4] + 'deg">' + stkInner(s[1]) + '</span>'; }

  /* ---------- The page ---------- */
  function head(p) {
    var P = D.pool(p);
    return '<header class="b-head" id="bhead">' +
      '<div class="b-bar"><button class="b-back" data-back>' + K.icon('back') + '<span>Pools</span></button>' +
      '<button class="b-ib" data-t="card" aria-label="The Pool card, ending ' + D.cards[p].last4 + '">' + K.icon('card') + '</button></div>' +
      '<div class="b-id"><div class="b-id__l"><h1 class="b-name">' + esc(P.name) + '</h1><p class="b-plan" id="bplan">' + esc(plan()) + '</p><p class="b-exl">Example</p></div>' +
      '<div class="b-id__r"><span class="k-money b-bal" id="pbal">' + fmt(S.bal[p]) + '</span><span class="b-cnt" id="bcnt">' + added(p) + '</span></div></div>' +
      (OPT === '1' ? '<div class="b-tide" id="btide"></div>' : '') +
      '</header>';
  }
  function composer(p) {
    var n = esc(D.pool(p).name);
    return '<div class="b-comp" id="bcomp"><form class="b-form" data-bform autocomplete="off">' +
      '<button type="button" class="b-plus" data-add="' + p + '" aria-label="Add money to ' + n + '">' + K.icon('plus') + '</button>' +
      '<div class="b-field"><input id="bin" type="text" placeholder="Message" aria-label="Message ' + n + '" enterkeyhint="send">' +
      '<button type="button" class="b-dri" data-b="drippy" aria-label="Ask Drippy" aria-expanded="false"><img src="' + D.drippyImg + '" alt="" draggable="false"></button></div>' +
      '<button type="submit" class="b-send" aria-label="Send">' + K.icon('send') + '</button></form></div>';
  }
  function render(s, p) {
    if (!init()) { return; }
    var coming = S.screen && S.screen !== 'pool';
    s.classList.add('b-page'); s.setAttribute('data-bopt', OPT); s._fol = 0; s._foot = 0;
    s.innerHTML = head(p) + '<div class="b-scroll" id="bscroll" data-scroller><div class="b-stream" id="cstream" aria-live="polite">' + stream(p) + '</div></div>' +
      (OPT === '2' ? '<div class="b-sea" id="bsea"></div>' : '') + composer(p) + '<canvas class="b-fx" id="bfx" aria-hidden="true"></canvas>';
    regroup();
    var host = OPT === '1' ? $('#btide', s) : $('#bsea', s);
    host._F = KT.Fluid(host, OPT === '1'
      ? { color: pc(), line: lighter(pc(), 0.42), head: 74, c: 430, damp: 0.55, tiltK: 0.34, depth: depthFor(p), men: 0, swell: 3.2 }
      : { color: pc(), line: lighter(pc(), 0.42), head: 0, c: 460, damp: 0.55, tiltK: 0.3, depth: depthFor(p), men: 0, swell: 3.6 });
    metrics(); requestAnimationFrame(metrics); setTimeout(metrics, 120);
    if (OPT === '2') { follow(); }
    toEnd(false);
    if (coming && !calm) { setTimeout(function () { if (host._F) { host._F.shove(-90); } }, 330); }
    wireComposer(s);
    $$('.b-hold', s).forEach(wireHold);
  }
  /* the level comes from the balance: about half a point per dollar, so +$40 or -$60 moves it 20 to 35 points */
  function safeB() { var c = $('#bcomp'); if (!c) { return 0; } return Math.max(0, parseFloat(getComputedStyle(c).paddingBottom) - 14); }
  function depthFor(p) {
    var b = S.bal[p];
    return OPT === '1' ? cl(24 + (b - 180) * 0.5, 12, 78) : cl(50 + (b - 180) * 0.55, 40, 150) + safeB();
  }
  function liquid() { var h = OPT === '1' ? $('#btide') : $('#bsea'); return h && h._F; }
  function relevel(rate) { var F = liquid(); if (F) { F.depth(depthFor(pid()), rate || 2.2); } if (OPT === '2') { follow(); } }
  /* 2: the chat always ends just above the water, wherever the water is */
  function follow() {
    var s = sec(), F = liquid(), sc = $('#bscroll'); if (!F || !sc) { return; }
    if (s._fol) { return; } s._fol = 1;
    KT.anim(function () {
      if (!s.isConnected || !F.host.isConnected) { s._fol = 0; return false; }
      var lv = F.lv < 0 ? F.tg : F.lv, want = Math.round(Math.max(lv, F.tg) + 46), cur = s._foot || 0; /* room for a drop to fall from a face into the water */
      if (Math.abs(want - cur) >= 1) {
        var atEnd = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 40;
        s.style.setProperty('--b-foot', want + 'px'); s._foot = want;
        if (atEnd) { sc.scrollTop = sc.scrollHeight; }
      }
      if (F.lv >= 0 && Math.abs(F.lv - F.tg) < 0.3) { s._fol = 0; return false; }
      return true;
    });
  }
  function metrics() {
    var s = sec(), h = $('#bhead', s), c = $('#bcomp', s); if (!h || !c) { return; }
    s.style.setProperty('--b-top', h.offsetHeight + 'px'); s.style.setProperty('--b-bar', c.offsetHeight + 'px');
    if (OPT === '1') { s.style.setProperty('--b-foot', c.offsetHeight + 'px'); }
  }
  function toEnd(smooth) {
    var sc = $('#bscroll'); if (!sc) { return; }
    var go = function () { try { sc.scrollTo({ top: sc.scrollHeight, behavior: smooth && !calm ? 'smooth' : 'auto' }); } catch (e) { sc.scrollTop = sc.scrollHeight; } };
    go(); requestAnimationFrame(go);
  }

  /* ---------- The chat ---------- */
  function rows(it) {
    if (it.k === 'sys') { return []; }
    if (it.k === 'm' || it.k === 'mine') {
      var m = it.m || D.moment(it.id), out = [{ k: 'mo', who: m.who, m: m }];
      if (m.cap) { out.push({ k: 'msg', who: m.who, t: m.cap }); }
      if (m.note) { out.push({ k: 'msg', who: m.who, t: m.note }); }
      return out;
    }
    if (it.k === 'dri') { return [{ k: 'dri', who: 'drippy', t: it.t, poll: it.poll }]; }
    if (it.k === 'ap') { return [{ k: 'ap', who: 'drippy' }]; }
    return [it];
  }
  function rich(t) { return esc(t).replace(/@Drippy/gi, '<b class="b-at">@Drippy</b>'); }
  function rowHTML(r) {
    if (r.k === 'day') { return '<p class="b-day"><b>' + esc(r.t) + '</b> ' + esc(DAY[r.t] || '') + '</p>'; }
    if (r.k === 'html') { return r.h; }
    var me = r.who === 'you', av = me ? '' : face(r.who, 'b-av'), body, extra = '';
    if (r.k === 'mo') { body = moHTML(r.m); if (r.m.photo) { extra = '<button class="b-side" data-b="tray" data-id="' + r.m.id + '" aria-label="Throw a sticker on this photo">' + ic('sticker') + '</button>'; } }
    else if (r.k === 'dri') { body = '<div class="b-bub b-bub--dri"><p>' + rich(r.t) + '</p>' + (r.poll ? pollHTML() : '') + '</div>'; }
    else if (r.k === 'ap') { body = apHTML(); }
    else if (r.k === 'typing') { body = '<div class="b-bub b-bub--dri b-typing" aria-label="Drippy is typing"><i></i><i></i><i></i></div>'; }
    else { body = '<div class="b-bub">' + rich(r.t) + '</div>'; }
    return '<div class="b-row ' + (me ? 'b-row--me' : 'b-row--in') + (r.k === 'mo' ? ' b-row--mo' : '') + '" data-who="' + r.who + '"' + (r.k === 'mo' ? ' data-m="' + r.m.id + '"' : '') + '>' +
      av + '<div class="b-col">' + (r.who === 'drippy' || me ? '' : '<p class="b-nm">' + esc(nm(r.who)) + '</p>') + body + '</div>' + extra + '</div>';
  }
  function moHTML(m) {
    var add = m.kind === 'add', amt = (add ? '+' : '') + fmt(m.amount);
    var t = add ? (m.who === 'you' ? 'You added' : 'Added to the Pool') : 'Spent on ' + m.what;
    var sub = MSUB[m.id] || (m.pend ? 'On its way' : add ? 'Just now' : 'Pool card · just now');
    var ph = m.photo ? '<div class="b-ph"><img src="' + D.photos[m.photo] + '" alt="' + esc(nm(m.who)) + '’s photo" draggable="false">' + (PLACED[m.id] || []).map(function (s) { return placed(s, s[0] === 'you'); }).join('') + '</div>' : '';
    return '<div class="b-mo' + (m.photo ? '' : ' b-mo--slim') + (add ? ' is-add' : '') + '">' + ph +
      '<div class="b-mo__f"><span class="k-money b-amt">' + amt + '</span><span class="b-mo__t"><b>' + esc(t) + '</b><span>' + esc(sub) + '</span></span></div></div>';
  }
  function votes(i) { return POLL[i].v.concat(S.vote.fd === i ? ['you'] : []); }
  /* Drippy's vote: three plain lines (tap one) */
  function pollHTML() {
    return '<div class="b-poll" role="group" aria-label="Vote">' + POLL.map(function (o, i) {
      var v = votes(i), on = S.vote.fd === i;
      return '<button class="b-opt' + (on ? ' is-on' : '') + '" data-b="vote" data-i="' + i + '" aria-pressed="' + on + '">' +
        '<span class="b-opt__c">' + K.icon('check') + '</span><span class="b-opt__m"><b>' + esc(o.n) + '</b><span>' + esc(o.s) + '</span></span>' +
        '<span class="b-opt__v"><span class="b-opt__f">' + v.slice(0, 3).map(function (w) { return face(w); }).join('') + '</span><span class="b-opt__n">' + v.length + '</span></span></button>';
    }).join('') + '</div>';
  }
  function apStatus() {
    if (AP.paid) { return 'Paid from the Pool card'; }
    var last = AP.by[AP.by.length - 1];
    return (last === 'you' ? 'You' : nm(last)) + ' approved · ' + AP.by.length + ' of ' + NEED;
  }
  function apFaces() { return AP.by.map(function (id) { return '<span class="b-apf" data-ap="' + id + '">' + face(id) + '<i>' + K.icon('check') + '</i></span>'; }).join(''); }
  /* Drippy asks; who approved shows as faces under the message; the button sits under it, on the page (not boxed in the bubble) */
  function apHTML() {
    var lbl = AP.paid ? 'Paid' : AP.done ? 'Approved' : 'Hold to approve';
    return '<div class="b-bub b-bub--dri b-apq" id="bap"><p>Seoul Garden won. Want me to hold the table for 6, Friday at 8?</p>' +
      '<div class="b-ap__m"><span class="k-money b-ap__amt">$60</span><span class="b-ap__t"><b>Deposit from the Pool card</b>' + (AP.paid ? '' : '<span class="b-ap__need">Needs ' + NEED + ' of 6 to approve</span>') + '</span></div></div>' +
      '<div class="b-apx"><div class="b-ap__w"><span class="b-ap__f" id="bapf">' + apFaces() + '</span><span class="b-ap__s" id="baps">' + apStatus() + '</span></div>' +
      '<button class="b-hold' + (AP.done ? ' is-done' : '') + '" id="bhold" aria-label="' + (AP.done ? lbl : 'Hold to approve the $60 deposit') + '"><span>' + (AP.done ? K.icon('check') : '') + lbl + '</span></button></div>';
  }
  function stream(p) {
    var out = '';
    X.chatList(p).forEach(function (it) { rows(it).forEach(function (r) { out += rowHTML(r); }); });
    return out;
  }
  function regroup() {
    var st = $('#cstream'); if (!st) { return; }
    $$('.b-row', st).forEach(function (r) {
      var w = r.getAttribute('data-who'), pr = r.previousElementSibling, nx = r.nextElementSibling;
      r.classList.toggle('is-first', !(pr && pr.classList.contains('b-row') && pr.getAttribute('data-who') === w));
      r.classList.toggle('is-last', !(nx && nx.classList.contains('b-row') && nx.getAttribute('data-who') === w));
    });
  }
  function push(p, it, anim) {
    if (!init()) { return null; }
    var l = X.chatList(p); l.push(it);
    var st = $('#cstream'); if (!st || p !== pid()) { return null; }
    var el = null;
    rows(it).forEach(function (r) { st.insertAdjacentHTML('beforeend', rowHTML(r)); el = el || st.lastElementChild; });
    regroup(); toEnd(true);
    if (anim && !calm) { var n = el; while (n) { rise(n); n = n.nextElementSibling; } }
    $$('.b-hold', st).forEach(wireHold);
    return el;
  }
  function rise(el) {
    var y = 16; el.style.transform = 'translateY(' + y + 'px)'; el.style.opacity = '0';
    KT.spring({ x0: y, x1: 0, k: 260, c: 24, eps: 0.3, veps: 6, set: function (v) { el.style.transform = Math.abs(v) < 0.05 ? '' : 'translateY(' + v.toFixed(2) + 'px)'; el.style.opacity = String(cl(1 - v / y * 1.4, 0, 1)); }, done: function () { el.style.transform = ''; el.style.opacity = ''; } });
  }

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
    var p = pid(), P = D.pool(p), r;
    if (/table/i.test(q)) { r = 'Seoul Garden has a table for 6 at 8. Holding it takes a $60 deposit from the Pool card, so 3 of you approve first.'; }
    else if (/remind/i.test(q)) { r = 'Done. Everyone gets a nudge Friday at 6: dinner at 8.'; }
    else if (/left/i.test(q)) { r = P.name + ' has ' + fmt(S.bal[p]) + '. ' + added(p).replace(' added', ' have added') + '.'; }
    else { r = 'On it. I’ll bring a few options back here for everyone.'; }
    setTimeout(function () {
      if (ty.parentNode) { ty.parentNode.removeChild(ty); }
      push(p, { k: 'dri', t: r }, true);
      if (/table/i.test(q) && !AP.paid && !$('#bap')) { setTimeout(function () { push(p, { k: 'ap' }, true); }, calm ? 0 : 700); }
    }, calm ? 0 : 1100);
  }

  /* ---------- Drippy: the button in the message bar; its asks pop up above it, solid, with the page dimmed (iOS context menu) ---------- */
  function asksHTML() {
    return '<div class="b-dim" id="bdim" data-b="dim" aria-hidden="true"></div><div class="b-asks" id="basks" role="menu" aria-label="Ask Drippy"><div class="b-asks__h"><img src="' + D.drippyImg + '" alt=""><span><b>Ask Drippy</b><span>Everyone here sees the answer</span></span></div>' +
      ASKS.map(function (a) { return '<button class="b-ask" role="menuitem" data-b="ask" data-q="' + esc(a[1]) + '">' + ic(a[0]) + '<span>' + esc(a[1]) + '</span></button>'; }).join('') + '</div>';
  }
  function openAsks() {
    var s = sec(); if (!s || $('#basks', s)) { return; }
    closeTray(true);
    s.insertAdjacentHTML('beforeend', asksHTML());
    var m = $('#basks', s), dm = $('#bdim', s), b = $('.b-dri', s); if (b) { b.setAttribute('aria-expanded', 'true'); b.classList.add('is-on'); }
    KT.tick(true);
    if (calm) { dm.style.opacity = '1'; return; }
    m.style.opacity = '0'; m.style.transform = 'scale(.5)'; dm.style.opacity = '0';
    KT.spring({ x0: 0, x1: 1, k: 420, c: 26, eps: 0.002, veps: 0.02, set: function (v) { m.style.transform = 'scale(' + (0.5 + 0.5 * v).toFixed(4) + ')'; m.style.opacity = String(cl(v * 1.6, 0, 1)); dm.style.opacity = String(cl(v, 0, 1)); } });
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
  function moment(p, who, amt, kind, what) {
    S.n = (S.n || 0) + 1;
    var m = { id: 'b' + Date.now() + S.n, who: who, kind: kind, amount: amt, what: what, pool: p, when: 'Just now', ago: 'Just now', photo: null, cap: null, react: [], pend: false };
    S.live.unshift(m); return m;
  }
  function credit(p, who, amt) {
    var b0 = S.bal[p]; S.bal[p] += amt; KT.CONTR[who] = (KT.CONTR[who] || 0) + amt;
    relevel(2.6); KT.count($('#pbal'), b0, S.bal[p], 0.9);
    var c = $('#bcnt'); if (c) { c.textContent = added(p); }
  }
  function debit(p, amt, rate) { var b0 = S.bal[p]; S.bal[p] -= amt; relevel(rate || 1.1); KT.count($('#pbal'), b0, S.bal[p], 1.1); }
  function fxCanvas() {
    var s = sec(), cv = $('#bfx', s), r = s.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return { c: c, W: r.width, H: r.height, r: r };
  }
  /* a bead swells under the face, necks, lets go, falls under gravity and hits the water */
  function drip(fromEl, done) {
    var F = liquid(); if (!F || !fromEl) { done(null); return; }
    var col = pc(), fx = fxCanvas(), fr = fromEl.getBoundingClientRect(), x = fr.left + fr.width / 2 - fx.r.left, top = fr.bottom - fx.r.top - 4;
    var t = 0, phase = 0, y = 0, vy = 0, R = 9, sat = null, G = 2600;
    KT.anim(function (dt) {
      t += dt; var c = fx.c; c.clearRect(0, 0, fx.W, fx.H); c.fillStyle = col;
      var cr = F.cv.getBoundingClientRect(), lx = x - (cr.left - fx.r.left), surf = cr.top - fx.r.top + F.sy(lx);
      if (phase === 0) {
        var k = Math.min(1, t / 0.55), r = R * (0.3 + 0.7 * (1 - Math.pow(1 - k, 2))), sag = t > 0.55 ? (t - 0.55) * 70 : 0, neck = Math.max(0, 5 * (1 - Math.max(0, t - 0.5) / 0.16));
        var cy = top + r * 0.95 + sag + 1;
        c.beginPath(); c.moveTo(x - neck - (neck > 0 ? r * 0.25 : 0), top);
        c.bezierCurveTo(x - neck, cy - r * 0.8, x - r, cy - r * 0.7, x - r, cy);
        c.arc(x, cy, r, Math.PI, 0, true);
        c.bezierCurveTo(x + r, cy - r * 0.7, x + neck, cy - r * 0.8, x + neck + (neck > 0 ? r * 0.25 : 0), top);
        c.closePath(); c.fill();
        if (t >= 0.66) { phase = 1; y = cy; vy = 60; KT.tick(); sat = { y: top + 3, vy: 0, r: 2 }; }
        return true;
      }
      vy += G * dt; y += vy * dt;
      window.R13B.dropAt = { y: y, top: top, surf: surf }; /* for the judge pack's mid-drop still */
      var st = 1 + Math.min(0.3, vy / 3600);
      c.beginPath(); c.ellipse(x, y, R / Math.sqrt(st), R * st, 0, 0, 2 * Math.PI); c.fill();
      if (sat) { sat.vy += G * dt * 0.92; sat.y += sat.vy * dt; if (sat.y < y - R - 4) { c.beginPath(); c.arc(x, sat.y, sat.r, 0, 2 * Math.PI); c.fill(); } else { sat = null; } }
      if (y + R * st * 0.6 >= surf) { c.clearRect(0, 0, fx.W, fx.H); window.R13B.dropAt = null; F.hit(lx, 1.25, R); KT.thump(); done(lx); return false; }
      return true;
    });
  }
  /* 1: the friend's face peeks just above the waterline (in the clear gap between the name and the balance), then drips */
  function peek(who) {
    var h = $('#bhead'), F = liquid(), hr = h.getBoundingClientRect(), n = $('.b-name', h), bl = $('#pbal', h), rn = document.createRange();
    rn.selectNodeContents(n); var a = rn.getBoundingClientRect().right, z = bl.getBoundingClientRect().left, x = (a + z) / 2 - hr.left;
    var cr = F.cv.getBoundingClientRect(), surf = cr.top - hr.top + F.sy(x + hr.left - cr.left);
    var el = document.createElement('span'); el.className = 'b-peek'; el.innerHTML = face(who);
    var size = 40, topY = cl(surf - 30 - size, 52, surf - size - 8);
    el.style.left = (x - size / 2) + 'px'; el.style.top = topY + 'px'; h.appendChild(el);
    if (calm) { return el; }
    el.style.transform = 'translateY(12px) scale(.3)'; el.style.opacity = '0';
    KT.spring({ x0: 0, x1: 1, k: 300, c: 19, eps: 0.002, veps: 0.02, set: function (v) { el.style.transform = 'translateY(' + (12 * (1 - v)).toFixed(2) + 'px) scale(' + (0.3 + 0.7 * v).toFixed(4) + ')'; el.style.opacity = String(cl(v * 2, 0, 1)); } });
    return el;
  }
  function unpeek(el) {
    if (!el) { return; } if (calm) { el.remove(); return; }
    KT.spring({ x0: 1, x1: 0, k: 320, c: 30, eps: 0.01, veps: 0.1, set: function (v) { el.style.transform = 'scale(' + Math.max(0, 0.4 + 0.6 * v).toFixed(4) + ')'; el.style.opacity = String(cl(v, 0, 1)); }, done: function () { el.remove(); } });
  }
  function friend() {
    ensurePool(function () {
      var p = pid(), who = 'sam', amt = 40;
      closeAsks(true); closeTray(true);
      if (OPT === '2') {
        /* the moment arrives at the bottom of the chat, just above the water; the drop falls a short clear way from the face */
        var el = push(p, { k: 'm', m: moment(p, who, amt, 'add') }, true);
        if (calm || !el) { credit(p, who, amt); return; }
        setTimeout(function () { drip($('.b-av', el), function () { credit(p, who, amt); }); }, 700);
      } else {
        if (calm) { credit(p, who, amt); push(p, { k: 'm', m: moment(p, who, amt, 'add') }, true); return; }
        var f = peek(who);
        setTimeout(function () {
          drip($('img', f), function () { credit(p, who, amt); setTimeout(function () { unpeek(f); }, 700); setTimeout(function () { push(p, { k: 'm', m: moment(p, who, amt, 'add') }, true); }, 500); });
        }, 380);
      }
    });
  }
  function spend() {
    ensurePool(function () {
      var p = pid(); closeAsks(true); closeTray(true);
      push(p, { k: 'm', m: moment(p, 'ana', 36, 'spend', 'the Uber') }, true);
      setTimeout(function () { debit(p, 36, 0.9); KT.tick(true); }, calm ? 0 : 380);
    });
  }

  /* ---------- Hold to approve: the button fills from the bottom like a glass (tilt and all); ink label above the water, white in it ---------- */
  function approve() {
    ensurePool(function () {
      closeAsks(true); closeTray(true);
      var ap = $('#bap');
      if (AP.paid || !ap) {
        if (AP.paid) { AP = { by: ['maya'], done: false, paid: false }; setPlan(); }
        push(pid(), { k: 'ap' }, true);
      } else { var sc = $('#bscroll'); sc.scrollTop += $('#bhold').getBoundingClientRect().bottom - $('#bcomp').getBoundingClientRect().top + 20; }
    });
  }
  function setPlan() { var e = $('#bplan'); if (e) { e.textContent = plan(); } }
  function wireHold(btn) {
    if (!btn || btn._w || btn.classList.contains('is-done')) { return; } btn._w = 1;
    var F = null, p = 0, down = false, run = false, lastT = 0;
    var mk = function () {
      if (F) { return; }
      F = btn._F = KT.Fluid(btn, { color: pc(), head: 0, c: 240, damp: 1.6, tiltK: 0.3, depth: 0, rate: 12, men: 0, swell: 0,
        label: { text: 'Hold to approve', font: '700 16px Figtree, sans-serif', fill: '#fff', ink: '#172B47', dy: 0.5 } });
      btn.classList.add('has-fl');
    };
    var loop = function () {
      if (run) { return; } run = true;
      KT.anim(function (dt) {
        if (!btn.isConnected) { run = false; return false; }
        p = cl(p + (down ? dt / 1.0 : -dt / 0.45), 0, 1);
        var H = btn.offsetHeight; F.depth(p * (H + 6), down ? 10 : 14);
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
  function addFace(id) {
    var f = $('#bapf'); if (!f || $('[data-ap="' + id + '"]', f)) { return; }
    f.insertAdjacentHTML('beforeend', '<span class="b-apf is-new" data-ap="' + id + '">' + face(id) + '<i>' + K.icon('check') + '</i></span>');
  }
  function approved(btn) {
    if (AP.done) { return; }
    AP.done = true; AP.by.push('you'); KT.thump();
    var F = btn._F; if (F) { F.o.label.text = ''; F.depth(btn.offsetHeight + 30, 12); F.o.tiltK = 0.12; }
    btn.classList.add('is-done'); var sp = $('span', btn); if (sp) { sp.innerHTML = K.icon('check') + 'Approved'; } btn.setAttribute('aria-label', 'You approved');
    addFace('you'); var st = $('#baps'); if (st) { st.textContent = apStatus(); }
    setTimeout(function () {
      AP.by.push('leo'); addFace('leo'); KT.tick(true); var s2 = $('#baps'); if (s2) { s2.textContent = apStatus(); }
      setTimeout(function () {
        AP.paid = true; var s3 = $('#baps'); if (s3) { s3.textContent = apStatus(); }
        var need = $('.b-ap__need'); if (need) { need.remove(); }
        var sp2 = $('span', btn); if (sp2) { sp2.innerHTML = K.icon('check') + 'Paid'; } btn.setAttribute('aria-label', 'Paid');
        debit(pid(), 60, 1.0); KT.thump(); setPlan();
        setTimeout(function () { push(pid(), { k: 'dri', t: 'Table held at Seoul Garden for 6, Friday at 8. The $60 deposit came from the Pool card.' }, true); }, calm ? 0 : 1300);
      }, calm ? 0 : 950);
    }, calm ? 0 : 850);
  }

  /* ---------- Stickers: a tray opens right under the photo; throw one up onto it; it lands on a clear spot (not on a face) with a slap ---------- */
  function trayHTML(id) {
    return '<div class="b-tray" id="btray" data-id="' + id + '" role="dialog" aria-label="Stickers"><div class="b-tray__h"><span>Throw one onto the photo</span><button class="b-x" data-b="trayx" aria-label="Close stickers">' + K.icon('close') + '</button></div>' +
      '<div class="b-tray__r">' + TRAY.map(function (k, i) { return '<button class="b-ts" data-k="' + k + '" style="--r:' + [-7, 5, -4, 7, -5, 4][i % 6] + 'deg" aria-label="Throw ' + esc(stkName(k)) + '">' + stkInner(k) + '</button>'; }).join('') + '</div></div>';
  }
  function photoOf(id) { var r = $('.b-row--mo[data-m="' + id + '"]'); return r && $('.b-ph', r); }
  function placeTray() {
    var t = $('#btray'); if (!t) { return; } var ph = photoOf(t.getAttribute('data-id')), s = sec(); if (!ph) { return; }
    var sr = s.getBoundingClientRect(), pr = ph.getBoundingClientRect(), w = t.offsetWidth;
    t.style.left = cl(pr.left - sr.left - 12, 8, sr.width - w - 8) + 'px'; t.style.top = (pr.bottom - sr.top - 14) + 'px';
  }
  function tray(id) {
    var s = sec(); closeAsks(true); if (!photoOf(id)) { return; }
    if ($('#btray')) { if ($('#btray').getAttribute('data-id') === id) { closeTray(); return; } closeTray(true); }
    /* bring the photo up so the photo and the tray under it are both in view */
    var ph = photoOf(id), sc = $('#bscroll'), hb = $('#bhead').getBoundingClientRect().bottom, dy = ph.getBoundingClientRect().top - (hb + 34);
    sc.scrollTop += dy;
    s.insertAdjacentHTML('beforeend', trayHTML(id));
    var t = $('#btray', s); $$('.b-ts', t).forEach(throwable); placeTray();
    s.classList.add('is-tray'); KT.tick(true);
    if (calm) { t.style.opacity = '1'; return; }
    t.style.opacity = '0'; t.style.transform = 'translateY(-10px) scale(.94)';
    KT.spring({ x0: 0, x1: 1, k: 380, c: 26, eps: 0.002, veps: 0.02, set: function (v) { t.style.opacity = String(cl(v * 1.5, 0, 1)); t.style.transform = v > 0.999 ? '' : 'translateY(' + (-10 * (1 - v)).toFixed(2) + 'px) scale(' + (0.94 + 0.06 * v).toFixed(4) + ')'; } });
    $$('.b-ts', t).forEach(function (b, i) { b.style.transform = 'scale(.5)'; setTimeout(function () { KT.spring({ x0: 0, x1: 1, k: 380, c: 17, eps: 0.003, veps: 0.03, set: function (v) { b.style.transform = v > 0.999 ? '' : 'scale(' + (0.5 + 0.5 * v).toFixed(4) + ')'; } }); }, 40 + i * 28); });
  }
  function closeTray(now) {
    var t = $('#btray'), s = sec(); if (s) { s.classList.remove('is-tray'); } if (!t) { return; }
    if (now || calm) { t.remove(); return; }
    t.style.transition = 'opacity .18s linear, transform .18s cubic-bezier(.4,0,1,1)'; t.style.opacity = '0'; t.style.transform = 'translateY(-6px) scale(.96)';
    setTimeout(function () { t.remove(); }, 200);
  }
  function throwable(b) {
    var g = null;
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); if (g) { return; }
      var app = $('#app'), ar = app.getBoundingClientRect(), r = b.getBoundingClientRect(), k = b.getAttribute('data-k');
      var el = document.createElement('div'); el.className = 'b-fly'; el.innerHTML = stkInner(k); app.appendChild(el);
      g = { el: el, k: k, ar: ar, x: r.left + r.width / 2 - ar.left, y: r.top + r.height / 2 - ar.top, ox: e.clientX - (r.left + r.width / 2), oy: e.clientY - (r.top + r.height / 2), hist: [], rot: 0, s: 0.8, lift: 0 };
      g.hist.push({ x: g.x, y: g.y, t: performance.now() });
      b.classList.add('is-out'); paintFly(g);
      try { b.setPointerCapture(e.pointerId); } catch (er) {}
      KT.spring({ x0: 0, x1: 1, k: 420, c: 22, eps: 0.002, veps: 0.02, set: function (v) { if (g) { g.lift = v; g.s = 0.8 + 0.2 * v; paintFly(g); } } });
      KT.tick();
    });
    b.addEventListener('pointermove', function (e) {
      if (!g) { return; } var now = performance.now();
      g.x = e.clientX - g.ar.left - g.ox; g.y = e.clientY - g.ar.top - g.oy;
      g.hist.push({ x: g.x, y: g.y, t: now }); while (g.hist.length > 2 && now - g.hist[0].t > 90) { g.hist.shift(); }
      var h0 = g.hist[0], dtm = Math.max(16, now - h0.t), vx = (g.x - h0.x) / dtm * 1000; g.rot += (cl(vx / 45, -18, 18) - g.rot) * 0.35;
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
    var s = g.s * (1 + 0.14 * g.lift);
    g.el.style.transform = 'translate(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + g.rot.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
    g.el.style.setProperty('--lift', g.lift.toFixed(3));
  }
  function fly(g, vx, vy, src) {
    var t = $('#btray'), id = t && t.getAttribute('data-id'), ph = id && photoOf(id);
    var back = function () {
      var b0 = src.getBoundingClientRect(), x1 = b0.left + b0.width / 2 - g.ar.left, y1 = b0.top + b0.height / 2 - g.ar.top, x0 = g.x, y0 = g.y, r0 = g.rot, s0 = g.s;
      KT.spring({ x0: 0, x1: 1, k: 280, c: 26, eps: 0.003, veps: 0.03, set: function (v) { g.x = x0 + (x1 - x0) * v; g.y = y0 + (y1 - y0) * v; g.rot = r0 * (1 - v); g.lift = 1 - v; g.s = s0 + (0.8 - s0) * v; paintFly(g); }, done: function () { g.el.remove(); src.classList.remove('is-out'); } });
    };
    if (!ph) { back(); return; }
    var pr = ph.getBoundingClientRect(), P = { l: pr.left - g.ar.left, t: pr.top - g.ar.top, w: pr.width, h: pr.height };
    var over = g.x > P.l && g.x < P.l + P.w && g.y > P.t && g.y < P.t + P.h, sp = Math.hypot(vx, vy);
    if (sp < 200 && !over) { back(); return; }
    /* clear spots (no faces, no other sticker), as points in the app */
    var taken = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === g.k); });
    var spots = (SPOTS[id] || [[50, 50]]).filter(function (q) { return !taken.some(function (s) { return Math.hypot(s[2] - q[0], s[3] - q[1]) < 20; }); }).map(function (q) { return { q: q, x: P.l + P.w * q[0] / 100, y: P.t + P.h * q[1] / 100 }; });
    if (!spots.length) { spots = [{ q: [50, 50], x: P.l + P.w / 2, y: P.t + P.h / 2 }]; }
    var T = null, aim = { x: g.x, y: g.y };
    if (sp >= 200) {
      /* the tray sits under the photo, so any flick upward goes onto it: aim where the flick points, kept inside the photo */
      if (vy > -120) { back(); return; }
      aim = { x: cl(g.x + vx * 0.14, P.l, P.l + P.w), y: cl(g.y + vy * 0.14, P.t, P.t + P.h) };
    }
    spots.forEach(function (s) { if (!T || Math.hypot(s.x - aim.x, s.y - aim.y) < Math.hypot(T.x - aim.x, T.y - aim.y)) { T = s; } });
    /* friction flight that comes to rest exactly on the spot */
    var f = 5.2, x0 = g.x, y0 = g.y, dx = T.x - x0, dy = T.y - y0, tt = 0, r0 = g.rot, spin = cl(vx / 30, -40, 40);
    KT.anim(function (dt) {
      tt += dt; var u = 1 - Math.exp(-f * tt);
      g.x = x0 + dx * u; g.y = y0 + dy * u; g.rot = r0 + spin * u; g.lift = cl(1 - u * 0.85, 0, 1); paintFly(g);
      if (u > 0.985) { g.x = T.x; g.y = T.y; stick(id, g, T.q); return false; }
      return true;
    });
  }
  function stick(id, g, q) {
    var ph = photoOf(id); if (!ph) { g.el.remove(); return; }
    var rot = Math.round(cl(((g.rot % 360) + 540) % 360 - 180, -14, 14));
    PLACED[id] = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === g.k); });
    var rec = ['you', g.k, q[0], q[1], rot]; PLACED[id].push(rec);
    $$('.b-stk.is-mine[data-k="' + g.k + '"]', ph).forEach(function (e) { e.remove(); });
    ph.insertAdjacentHTML('beforeend', placed(rec, true)); var el = ph.lastElementChild;
    g.el.remove(); KT.thump();
    var src = $('#btray .b-ts.is-out'); if (src) { src.classList.remove('is-out'); }
    if (!calm) {
      /* the slap: lands a touch big, presses flat past its size, settles; the shadow tightens as it goes down */
      el.style.setProperty('--lift', '1');
      KT.spring({ x0: 1.16, x1: 1, v0: -3.4, k: 560, c: 17, eps: 0.002, veps: 0.02, set: function (v) { el.style.transform = 'translate(-50%,-50%) rotate(' + rot + 'deg) scale(' + v.toFixed(4) + ')'; el.style.setProperty('--lift', cl((v - 1) / 0.16, 0, 1).toFixed(3)); }, done: function () { el.style.transform = ''; el.style.removeProperty('--lift'); } });
    }
    setTimeout(function () { closeTray(); }, calm ? 0 : 700);
  }
  function stickers() { ensurePool(function () { if (photoOf('m1')) { tray('m1'); } }); }

  /* ---------- Taps ---------- */
  document.addEventListener('click', function (e) {
    if (!ready || !e.target.closest || e.target.closest('.r12-hz')) { return; } /* the haptic tick's hidden switch */
    var t = e.target.closest('[data-b]');
    if (!t) {
      if ($('#btray') && !e.target.closest('#btray') && !e.target.closest('#r9p,#r9h')) { closeTray(); }
      return;
    }
    e.preventDefault(); e.stopPropagation();
    var k = t.getAttribute('data-b');
    if (k === 'drippy') { if ($('#basks')) { closeAsks(); } else { openAsks(); } }
    else if (k === 'dim') { closeAsks(); }
    else if (k === 'ask') { var q = t.getAttribute('data-q'); closeAsks(); setTimeout(function () { send('@Drippy ' + q); }, calm ? 0 : 140); }
    else if (k === 'vote') { var i = +t.getAttribute('data-i'); S.vote.fd = S.vote.fd === i ? null : i; $$('.b-poll').forEach(function (el) { el.outerHTML = pollHTML(); }); KT.tick(true); }
    else if (k === 'tray') { tray(t.getAttribute('data-id')); }
    else if (k === 'trayx') { closeTray(); }
  }, true);
  document.addEventListener('scroll', function (e) { if (e.target && e.target.id === 'bscroll') { placeTray(); } }, true);

  /* ---------- Wiring ---------- */
  window.R13B = { opt: OPT, render: function (s, p) { render(s, p); }, push: push, drippy: drippy, friend: friend, spend: spend, approve: approve, stickers: stickers, tray: tray, closeTray: closeTray, closeAsks: closeAsks };
  window.R13 = window.R13B; /* the switcher's See it buttons */
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    window.addEventListener('resize', function () { metrics(); placeTray(); });
    var r = qs.get('r13'), go = { friend: friend, spend: spend, drippy: drippy, approve: approve, stickers: stickers }[r];
    if (go) { setTimeout(go, calm ? 0 : 900); }
  });
})();
