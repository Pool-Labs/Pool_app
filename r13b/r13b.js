/* Round 13b · the pool page, redone. Loaded after r12.js (the liquid is R12.kit.Fluid). app.js hands the pool page to R13B.render.
   ?opt=1  Water on top: the header holds the name, the plan, the balance and the pool's water under them.
   ?opt=2  Water at the bottom: the water fills the bottom of the phone and the message bar floats in it.
   Identical otherwise: a friend's add arrives at the top and a drop falls from their face into the water (in 2 it falls the length of
   the chat); a friend's spend lowers it quietly; Drippy is the button in the message bar and its asks pop up above it; hold to approve
   fills the button with the pool's water; throw a sticker onto a photo, it bounces off the edges and sticks.
   Deep links: ?opt=1|2&s=pool&p=fd&r13=friend|spend|drippy|approve|stickers. Names, photos, places and amounts are examples. */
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
    document.body.insertAdjacentHTML('afterbegin', DEFS);
    return true;
  }
  function pid() { return S.pool || 'fd'; }
  function sec() { return $('#s-pool'); }
  function pc() { var s = sec(); return (s && getComputedStyle(s).getPropertyValue('--t-pool').trim()) || '#D93042'; }
  function nm(id) { return id === 'drippy' ? 'Drippy' : D.people[id].name; }
  function face(id, cls) { return '<img class="' + (cls || '') + '" src="' + (id === 'drippy' ? D.drippyImg : D.people[id].face) + '" alt="' + esc(nm(id)) + '" draggable="false">'; }
  function added(p) { var m = D.pool(p).members; return m.filter(function (id) { return (KT.CONTR[id] || 0) > 0; }).length + ' of ' + m.length + ' added'; }
  function fill(p) { return cl(S.bal[p] / KT.MARK[p], 0, 1); }
  /* a lighter line for the water's surface: the pool colour mixed toward white */
  function lighter(hex, k) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) { return 'rgba(255,255,255,.35)'; }
    var n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 'rgb(' + Math.round(r + (255 - r) * k) + ',' + Math.round(g + (255 - g) * k) + ',' + Math.round(b + (255 - b) * k) + ')';
  }

  /* ---------- Example data for this round ---------- */
  var DAY = { Yesterday: '6:10 pm', Today: '7:42 pm' };
  var MSUB = { m1: 'Pool card · 7:42 pm', m4: 'Yesterday · 6:12 pm' };
  var POLL = [{ n: 'Seoul Garden', s: 'Korean BBQ · about $36 each', v: ['maya', 'leo'] }, { n: 'Pho 88', s: 'Pho · about $22 each', v: ['jo'] }, { n: 'Smoke & Co', s: 'BBQ · about $28 each', v: ['sam'] }];
  var PLACED = { m1: [['leo', 'heart', 79, 16, 9], ['jo', 'rm', 20, 74, -8]], m4: [['maya', 'sparkle', 77, 19, 8]] };
  var TRAY = ['rm', 'heart', 'flame', 'sun', 'sparkle', 'drop'];
  var ORDER = ['maya', 'you', 'leo', 'ana', 'jo', 'sam'], NEED = 3;
  var AP = { ok: { maya: 1 }, done: false, paid: false };
  var ASKS = [['search', 'Find a table for 6 on Friday at 8'], ['bell', 'Remind everyone it’s at 8'], ['drop', 'What’s left in the pool?']];
  var ICON = {
    sticker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.2A8.4 8.4 0 1 1 12.8 3.6"/><path d="M8.6 14.2c.9 1.3 2 2 3.4 2s2.5-.7 3.4-2"/><path d="M9 9.6v.6M15 9.6v.6"/><path d="M18.5 2.8v5.4M15.8 5.5h5.4"/></svg>',
    drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4c3.4 4 5.8 7.3 5.8 10.3a5.8 5.8 0 0 1-11.6 0c0-3 2.4-6.3 5.8-10.3z"/></svg>'
  };
  function ic(n) { return ICON[n] ? ICON[n].replace('<svg', '<svg class="b-i"') : K.icon(n, 'b-i'); }

  /* ---------- Stickers: flat shapes in the website's colours with a die-cut white border (Apple Messages stickers),
     plus a RealMoji: your own face as a sticker (BeReal). Gradients live once in DEFS so a removed sticker never breaks another. ---------- */
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<linearGradient id="b-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E23A4E"/><stop offset="1" stop-color="#A3101F"/></linearGradient>' +
    '</defs></svg>';
  var HEART = 'M32 55C30 53.4 9 40.6 9 24.6 9 16.4 15 10 22.6 10c4.4 0 7.6 2.2 9.4 5.6C33.8 12.2 37 10 41.4 10 49 10 55 16.4 55 24.6 55 40.6 34 53.4 32 55z';
  var FLAME = 'M32 57c-11.6 0-20-8.2-20-19 0-8.6 5.4-13.8 9.4-19.4 1.6 3.4 2.2 6.4 1.8 9.6C27 24 31.6 16 31 6c9.6 5.4 21 17.6 21 31.2C52 48.6 43.8 57 32 57z';
  var FLAME_IN = 'M32.4 52.6c-5.6 0-9.6-3.8-9.6-9 0-4.6 3.2-7.6 5.8-11 .9 2 1.2 3.8.9 5.8 2.4-1.8 4.6-5.2 4.6-9 4.6 3.4 8.4 8.4 8.4 13.8 0 5.6-4.2 9.4-10.1 9.4z';
  var SPARK = 'M27 7c1.7 12.6 5.4 17.3 18 19-12.6 1.7-16.3 6.4-18 19-1.7-12.6-5.4-17.3-18-19 12.6-1.7 16.3-6.4 18-19z';
  var SPARK2 = 'M47.5 37c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z';
  var DROP = 'M32 6S13 27.6 13 40.6C13 51 21.4 58 32 58s19-7 19-17.4C51 27.6 32 6 32 6z';
  function rays() { var o = ''; for (var k = 0; k < 8; k++) { o += '<rect x="29" y="3.5" width="6" height="11" rx="3" transform="rotate(' + k * 45 + ' 32 32)"/>'; } return o; }
  function cut(inner) { return '<g fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round">' + inner + '</g>'; }
  var ART = {
    heart: cut('<path d="' + HEART + '"/>') + '<path d="' + HEART + '" fill="url(#b-red)"/><path d="M16.6 21.6c.6-3.6 3-6 6.2-6.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>',
    flame: cut('<path d="' + FLAME + '"/>') + '<path d="' + FLAME + '" fill="url(#b-red)"/><path d="' + FLAME_IN + '" fill="#FFD83A"/>',
    sun: cut(rays() + '<circle cx="32" cy="32" r="14"/>') + '<g fill="#FFD83A">' + rays() + '<circle cx="32" cy="32" r="14"/></g>',
    sparkle: cut('<path d="' + SPARK + '"/><path d="' + SPARK2 + '"/>') + '<path d="' + SPARK + '" fill="#86CBEB"/><path d="' + SPARK2 + '" fill="#FFD83A"/>',
    drop: cut('<path d="' + DROP + '"/>') + '<path d="' + DROP + '" fill="#86CBEB"/><path d="M21.6 41.6c.3-4.2 2.1-7.6 4.6-10.4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>'
  };
  var STK_NAME = { rm: 'your face', heart: 'heart', flame: 'flame', sun: 'sun', sparkle: 'sparkle', drop: 'drop' };
  function stkInner(k, who) {
    if (k === 'rm') { return '<span class="b-rm"><img src="' + D.people[who || 'you'].face + '" alt="" draggable="false"></span>'; }
    return '<svg viewBox="0 0 64 64" aria-hidden="true">' + ART[k] + '</svg>';
  }
  function placed(s, mine) { return '<span class="b-stk' + (mine ? ' is-mine' : '') + '" data-k="' + s[1] + '" style="left:' + s[2] + '%;top:' + s[3] + '%;--r:' + s[4] + 'deg">' + stkInner(s[1], s[0]) + '</span>'; }

  /* ---------- The page ---------- */
  function head(p) {
    var P = D.pool(p);
    return '<header class="b-head" id="bhead">' +
      '<div class="b-bar"><button class="b-back" data-back>' + K.icon('back') + '<span>Pools</span></button>' +
      '<button class="b-ib" data-t="card" aria-label="The pool’s card, ending ' + D.cards[p].last4 + '">' + K.icon('card') + '</button></div>' +
      '<div class="b-id"><div class="b-id__l"><h1 class="b-name">' + esc(P.name) + '</h1><p class="b-plan">' + esc(X.R.plan[p]) + '</p></div>' +
      '<div class="b-id__r"><span class="k-money b-bal" id="pbal">' + fmt(S.bal[p]) + '</span><span class="b-cnt" id="bcnt">' + added(p) + '</span></div></div>' +
      (OPT === '1' ? '<div class="b-ves" id="bves"></div>' : '') +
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
    s.classList.add('b-page'); s.setAttribute('data-bopt', OPT);
    s.innerHTML = head(p) + '<div class="b-scroll" id="bscroll" data-scroller><div class="b-stream" id="cstream" aria-live="polite">' + stream(p) + '</div></div>' +
      (OPT === '2' ? '<div class="b-sea" id="bsea"></div>' : '') + composer(p) + '<canvas class="b-fx" id="bfx" aria-hidden="true"></canvas>';
    regroup();
    var host = OPT === '1' ? $('#bves', s) : $('#bsea', s);
    host._F = KT.Fluid(host, OPT === '1'
      ? { color: pc(), line: lighter(pc(), 0.42), r: 24, head: 44, c: 460, damp: 1.0, tiltK: 0.42, depth: depthFor(p) }
      : { color: pc(), line: lighter(pc(), 0.42), head: 0, c: 520, damp: 0.95, tiltK: 0.36, depth: depthFor(p), men: 2.5 });
    metrics(); requestAnimationFrame(metrics); setTimeout(metrics, 120);
    toEnd(false);
    if (coming && !calm) { setTimeout(function () { if (host._F) { host._F.shove(-90); } }, 330); }
    wireComposer(s);
    $$('.b-hold', s).forEach(wireHold);
  }
  function depthFor(p) { var f = fill(p); return OPT === '1' ? 96 * (0.1 + 0.62 * f) : 74 + 58 * f; }
  function liquid() { var h = OPT === '1' ? $('#bves') : $('#bsea'); return h && h._F; }
  function relevel(rate) { var F = liquid(); if (F) { F.depth(depthFor(pid()), rate || 2.2); } }
  function metrics() {
    var s = sec(), h = $('#bhead', s), c = $('#bcomp', s); if (!h || !c) { return; }
    s.style.setProperty('--b-top', h.offsetHeight + 'px'); s.style.setProperty('--b-bar', c.offsetHeight + 'px');
    s.style.setProperty('--b-foot', (OPT === '2' ? 74 + 58 + 16 : c.offsetHeight) + 'px'); /* 2: the chat ends above the highest the water goes */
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
      av + '<div class="b-col"><p class="b-nm">' + esc(nm(r.who)) + '</p>' + body + '</div>' + extra + '</div>';
  }
  function moHTML(m) {
    var add = m.kind === 'add', amt = (add ? '+' : '') + fmt(m.amount);
    var t = add ? (m.who === 'you' ? 'You added' : 'Added to the pool') : 'Spent on ' + m.what;
    var sub = MSUB[m.id] || (m.pend ? 'On its way' : add ? 'Just now' : 'Pool card · just now');
    var ph = m.photo ? '<div class="b-ph"><img src="' + D.photos[m.photo] + '" alt="' + esc(nm(m.who)) + '’s photo (example)" draggable="false">' + (PLACED[m.id] || []).map(function (s) { return placed(s, s[0] === 'you'); }).join('') + '</div>' : '';
    return '<div class="b-mo' + (m.photo ? '' : ' b-mo--slim') + (add ? ' is-add' : '') + '">' + ph +
      '<div class="b-mo__f"><span class="k-money b-amt">' + amt + '</span><span class="b-mo__t"><b>' + esc(t) + '</b><span>' + esc(sub) + '</span></span></div></div>';
  }
  function votes(i) { return POLL[i].v.concat(S.vote.fd === i ? ['you'] : []); }
  function pollHTML() {
    var tot = POLL.reduce(function (a, o, i) { return a + votes(i).length; }, 0) || 1;
    return '<div class="b-poll" role="group" aria-label="Vote">' + POLL.map(function (o, i) {
      var v = votes(i), on = S.vote.fd === i;
      return '<button class="b-opt' + (on ? ' is-on' : '') + '" data-b="vote" data-i="' + i + '" aria-pressed="' + on + '">' +
        '<span class="b-opt__c">' + K.icon('check') + '</span><span class="b-opt__m"><b>' + esc(o.n) + '</b><span>' + esc(o.s) + '</span></span>' +
        '<span class="b-opt__v"><span class="b-opt__f">' + v.slice(0, 3).map(function (w) { return face(w); }).join('') + '</span><span class="b-opt__n">' + v.length + '</span></span>' +
        '<span class="b-opt__bar"><i style="width:' + Math.round(v.length / tot * 100) + '%"></i></span></button>';
    }).join('') + '<p class="b-poll__f">Example · Drippy books the winner when you say go</p></div>';
  }
  function okN() { return ORDER.filter(function (id) { return AP.ok[id]; }).length; }
  function apStatus() {
    if (AP.paid) { return 'Paid from the pool’s card'; }
    if (okN() >= NEED) { return NEED + ' of ' + NEED + ' · paying'; }
    return okN() + ' of ' + NEED + ' approved';
  }
  function apFaces() { return ORDER.map(function (id) { return '<span class="b-apf' + (AP.ok[id] ? ' is-ok' : '') + '" data-ap="' + id + '">' + face(id) + '<i>' + K.icon('check') + '</i></span>'; }).join(''); }
  function apHTML() {
    return '<div class="b-bub b-bub--dri b-ap' + (AP.paid ? ' is-paid' : '') + '" id="bap"><p>Seoul Garden won. Want me to hold the table for 6, Friday at 8?</p>' +
      '<div class="b-ap__m"><span class="k-money b-ap__amt">$60</span><span class="b-ap__t"><b>Deposit from the pool’s card</b><span>Needs ' + NEED + ' of 6 to approve</span></span></div>' +
      '<div class="b-ap__w"><span class="b-ap__f">' + apFaces() + '</span><span class="b-ap__s" id="baps">' + apStatus() + '</span></div>' +
      (AP.done ? '<div class="b-hold is-done"><span>' + K.icon('check') + 'Approved</span></div>' : '<button class="b-hold" id="bhold" aria-label="Hold to approve the $60 deposit"><span>Hold to approve</span></button>') + '</div>';
  }
  function stream(p) {
    var out = '<p class="b-ex">Names, photos, places and amounts are examples</p>';
    X.chatList(p).forEach(function (it) { rows(it).forEach(function (r) { out += rowHTML(r); }); });
    return out;
  }
  /* runs: one name on top, one face at the bottom, tighter corners inside a run (Messenger, Luma) */
  function regroup() {
    var st = $('#cstream'); if (!st) { return; }
    var list = $$('.b-row', st);
    list.forEach(function (r, i) {
      var w = r.getAttribute('data-who'), pr = r.previousElementSibling, nx = r.nextElementSibling;
      var first = !(pr && pr.classList.contains('b-row') && pr.getAttribute('data-who') === w);
      var last = !(nx && nx.classList.contains('b-row') && nx.getAttribute('data-who') === w);
      r.classList.toggle('is-first', first); r.classList.toggle('is-last', last);
    });
  }
  function push(p, it, anim) {
    if (!init()) { return null; }
    var l = X.chatList(p); l.push(it);
    var st = $('#cstream'); if (!st || p !== pid()) { return null; }
    var rs = rows(it), el = null;
    rs.forEach(function (r) { st.insertAdjacentHTML('beforeend', rowHTML(r)); el = el || st.lastElementChild; });
    regroup(); toEnd(true);
    if (anim && !calm) { var n = el; while (n) { rise(n); n = n.nextElementSibling; } }
    $$('.b-hold', st).forEach(wireHold);
    return el;
  }
  function rise(el) {
    var y = 18; el.style.transform = 'translateY(' + y + 'px)'; el.style.opacity = '0';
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
    if (/table/i.test(q)) { r = 'Seoul Garden has a table for 6 at 8. Holding it takes a $60 deposit from the pool’s card, so 3 of you approve first.'; }
    else if (/remind/i.test(q)) { r = 'Done. Everyone gets a nudge Friday at 6: dinner at 8.'; }
    else if (/left/i.test(q)) { r = P.name + ' has ' + fmt(S.bal[p]) + '. ' + added(p).replace(' added', ' have added') + '.'; }
    else { r = 'On it. I’ll bring a few options back here for everyone.'; }
    setTimeout(function () {
      if (ty.parentNode) { ty.parentNode.removeChild(ty); }
      push(p, { k: 'dri', t: r }, true);
      if (/table/i.test(q) && !AP.paid && !$('#bap')) { setTimeout(function () { push(p, { k: 'ap' }, true); }, calm ? 0 : 700); }
    }, calm ? 0 : 1100);
  }

  /* ---------- Drippy: the button in the message bar; its asks pop up above it (the iOS context menu, Instagram's long-press menu) ---------- */
  function asksHTML() {
    return '<div class="b-asks" id="basks" role="menu" aria-label="Ask Drippy"><div class="b-asks__h"><img src="' + D.drippyImg + '" alt=""><span><b>Ask Drippy</b><span>Everyone here sees the answer</span></span></div>' +
      ASKS.map(function (a) { return '<button class="b-ask" role="menuitem" data-b="ask" data-q="' + esc(a[1]) + '">' + ic(a[0]) + '<span>' + esc(a[1]) + '</span></button>'; }).join('') + '</div>';
  }
  function openAsks() {
    var s = sec(); if (!s || $('#basks', s)) { return; }
    closeTray(true);
    s.insertAdjacentHTML('beforeend', asksHTML());
    var m = $('#basks', s), b = $('.b-dri', s); if (b) { b.setAttribute('aria-expanded', 'true'); b.classList.add('is-on'); }
    KT.tick(true);
    if (calm) { return; }
    m.style.opacity = '0'; m.style.transform = 'scale(.5)';
    KT.spring({ x0: 0, x1: 1, k: 420, c: 26, eps: 0.002, veps: 0.02, set: function (v) { m.style.transform = 'scale(' + (0.5 + 0.5 * v).toFixed(4) + ')'; m.style.opacity = String(cl(v * 1.6, 0, 1)); } });
    $$('.b-ask', m).forEach(function (r, i) { r.style.opacity = '0'; setTimeout(function () { r.style.transition = 'opacity .18s linear'; r.style.opacity = ''; }, 50 + i * 35); });
  }
  function closeAsks(now) {
    var m = $('#basks'), b = $('.b-dri'); if (b) { b.setAttribute('aria-expanded', 'false'); b.classList.remove('is-on'); }
    if (!m) { return; }
    if (now || calm) { m.remove(); return; }
    m.style.transition = 'transform .16s cubic-bezier(.4,0,1,1), opacity .16s linear'; m.style.transform = 'scale(.7)'; m.style.opacity = '0';
    setTimeout(function () { m.remove(); }, 170);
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
    relevel(2.4); KT.count($('#pbal'), b0, S.bal[p], 0.9);
    var c = $('#bcnt'); if (c) { c.textContent = added(p); }
  }
  function debit(p, amt, rate) { var b0 = S.bal[p]; S.bal[p] -= amt; relevel(rate || 1.1); KT.count($('#pbal'), b0, S.bal[p], 1.1); }

  /* the friend's moment arrives at the top (Snapchat's in-app banner), a drop forms under their face, pinches off and falls into the water */
  function banner(who, amt) {
    var s = sec(), b = document.createElement('div'); b.className = 'b-ban'; b.setAttribute('role', 'status');
    b.innerHTML = '<span class="b-ban__t"><b>' + esc(nm(who)) + '</b> added <span class="k-money">' + fmt(amt) + '</span></span>' + face(who, 'b-ban__f');
    s.appendChild(b); s.classList.add('is-ban');
    /* the face sits where its drop has a clear path: 1, the gap between the pool's name and the balance; 2, the right edge of the chat */
    var sr = s.getBoundingClientRect(), bw = b.offsetWidth, fx;
    if (OPT === '1') { var n = $('.b-name', s), bl = $('#pbal', s), rn = document.createRange(); rn.selectNodeContents(n); var a = rn.getBoundingClientRect().right - sr.left, z = bl.getBoundingClientRect().left - sr.left; fx = (a + z) / 2; }
    else { fx = sr.width - 40; }
    var left = cl(fx + 23 - bw, 8, sr.width - bw - 8); b.style.left = left + 'px';
    if (calm) { b.style.transform = 'translate(0,0)'; return b; }
    KT.spring({ x0: -90, x1: 0, k: 300, c: 22, eps: 0.2, veps: 4, set: function (v) { b.style.transform = 'translate(0,' + v.toFixed(2) + 'px)'; } });
    return b;
  }
  function bannerOut(b) {
    if (!b) { return; } var s = sec(); if (s) { s.classList.remove('is-ban'); } if (calm) { b.remove(); return; }
    KT.spring({ x0: 0, x1: -100, k: 260, c: 30, eps: 1, veps: 30, set: function (v) { b.style.transform = 'translate(0,' + v.toFixed(2) + 'px)'; b.style.opacity = String(cl(1 + v / 110, 0, 1)); }, done: function () { b.remove(); } });
  }
  function fxCanvas() {
    var s = sec(), cv = $('#bfx', s), r = s.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return { c: c, W: r.width, H: r.height, r: r };
  }
  function drip(fromEl, done) {
    var F = liquid(); if (!F || !fromEl) { done(null); return; }
    var col = pc(), fx = fxCanvas(), fr = fromEl.getBoundingClientRect(), x = fr.left + fr.width / 2 - fx.r.left, top = fr.bottom - fx.r.top - 3;
    var t = 0, phase = 0, y = 0, vy = 0, R = 6.2, sat = null, G = 2600;
    KT.anim(function (dt) {
      t += dt; var c = fx.c; c.clearRect(0, 0, fx.W, fx.H); c.fillStyle = col;
      var cr = F.cv.getBoundingClientRect(), lx = x - (cr.left - fx.r.left), surf = cr.top - fx.r.top + F.sy(lx);
      if (phase === 0) {
        /* grow: a bead swells under the face, then necks and lets go */
        var k = Math.min(1, t / 0.5), r = R * (0.35 + 0.65 * (1 - Math.pow(1 - k, 2))), sag = t > 0.5 ? (t - 0.5) * 60 : 0, neck = Math.max(0, 4.2 * (1 - Math.max(0, t - 0.45) / 0.16));
        var cy = top + r * 0.95 + sag + 1;
        c.beginPath(); c.moveTo(x - Math.max(neck, 0.01) - r * 0.2 * (neck > 0 ? 1 : 0), top);
        c.bezierCurveTo(x - neck, cy - r * 0.8, x - r, cy - r * 0.7, x - r, cy);
        c.arc(x, cy, r, Math.PI, 0, true);
        c.bezierCurveTo(x + r, cy - r * 0.7, x + neck, cy - r * 0.8, x + Math.max(neck, 0.01) + r * 0.2 * (neck > 0 ? 1 : 0), top);
        c.closePath(); c.fill();
        if (t >= 0.61) { phase = 1; y = cy; vy = 40; KT.tick(); sat = { y: top + 2, vy: 0, r: 1.5 }; }
        return true;
      }
      vy += G * dt; y += vy * dt;
      var st = 1 + Math.min(0.32, vy / 3800);
      c.beginPath(); c.ellipse(x, y, R / Math.sqrt(st), R * st, 0, 0, 2 * Math.PI); c.fill();
      if (sat) { sat.vy += G * dt * 0.9; sat.y += sat.vy * dt; if (sat.y < y - 10) { c.beginPath(); c.arc(x, sat.y, sat.r, 0, 2 * Math.PI); c.fill(); } else { sat = null; } }
      if (y + R * st >= surf) {
        c.clearRect(0, 0, fx.W, fx.H);
        F.hit(lx, cl(vy / 1250, 0.85, 1.5)); KT.thump(); done(lx); return false;
      }
      return true;
    });
  }
  function friend() {
    ensurePool(function () {
      var p = pid(), who = 'sam', amt = 40;
      closeAsks(true); closeTray(true);
      var post = function () { push(p, { k: 'm', m: moment(p, who, amt, 'add') }, true); };
      if (calm) { credit(p, who, amt); post(); return; }
      var b = banner(who, amt);
      setTimeout(function () {
        drip($('.b-ban__f', b), function () { credit(p, who, amt); setTimeout(function () { bannerOut(b); }, 420); setTimeout(post, 620); });
      }, 520);
    });
  }
  /* a friend's spend: the moment posts and the level goes down quietly, no splash */
  function spend() {
    ensurePool(function () {
      var p = pid(); closeAsks(true); closeTray(true);
      push(p, { k: 'm', m: moment(p, 'ana', 36, 'spend', 'the Uber') }, true);
      setTimeout(function () { debit(p, 36, 0.9); KT.tick(true); }, calm ? 0 : 380);
    });
  }

  /* ---------- Hold to approve: the button fills with the pool's water, poured from your finger ---------- */
  function approve() {
    ensurePool(function () {
      closeAsks(true); closeTray(true);
      var ap = $('#bap');
      if (AP.paid || !ap) {
        if (AP.paid) { AP = { ok: { maya: 1 }, done: false, paid: false }; }
        push(pid(), { k: 'ap' }, true);
      } else { var r = ap.closest('.b-row'); var sc = $('#bscroll'); sc.scrollTop += r.getBoundingClientRect().bottom - $('#bcomp').getBoundingClientRect().top + 16; }
    });
  }
  function wireHold(btn) {
    if (!btn || btn._w || btn.classList.contains('is-done')) { return; } btn._w = 1;
    var F = null, p = 0, down = false, run = false, lastT = 0, px = 0;
    var mk = function () {
      if (F) { return; }
      F = KT.Fluid(btn, { color: pc(), head: 0, c: 260, damp: 2.2, tiltK: 0.5, depth: 0, rate: 16, men: 0, streamW: 3.4,
        label: { text: 'Hold to approve', font: '700 16px Figtree, sans-serif', fill: '#fff', ink: '#172B47', dy: 0.5 } });
      btn.classList.add('has-fl');
    };
    var loop = function () {
      if (run) { return; } run = true;
      KT.anim(function (dt) {
        if (!btn.isConnected) { run = false; return false; }
        p = cl(p + (down ? dt / 1.05 : -dt / 0.45), 0, 1);
        var H = btn.offsetHeight; F.depth(p * (H + 8), down ? 9 : 14);
        btn.style.setProperty('--p', p.toFixed(3));
        var now = Date.now(); if (down && now - lastT > 160 - 130 * p) { KT.tick(); lastT = now; }
        if (p >= 1) { run = false; F.pour(null); approved(btn); return false; }
        if (!down && p <= 0) { run = false; return false; }
        return true;
      });
    };
    var at = function (e) { var r = btn.getBoundingClientRect(); px = cl(e.clientX - r.left, 14, r.width - 14); return px; };
    btn.addEventListener('pointerdown', function (e) {
      if (AP.done) { return; } e.preventDefault(); mk(); down = true; btn.classList.add('is-down');
      try { btn.setPointerCapture(e.pointerId); } catch (er) {}
      F.pour(at(e)); loop();
    });
    btn.addEventListener('pointermove', function (e) { if (down && F) { F.pour(at(e)); } });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { btn.addEventListener(ev, function () { if (!down) { return; } down = false; btn.classList.remove('is-down'); if (F) { F.pour(null); } }); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !AP.done) { e.preventDefault(); approved(btn); } });
  }
  function setFace(id) { var f = $('.b-apf[data-ap="' + id + '"]'); if (f) { f.classList.add('is-ok', 'is-new'); } }
  function approved(btn) {
    if (AP.done) { return; }
    AP.done = true; AP.ok.you = 1; KT.thump();
    btn.classList.add('is-done'); btn.innerHTML = '<span>' + K.icon('check') + 'Approved</span>'; btn.setAttribute('aria-label', 'You approved');
    var cv = $('canvas', btn); if (cv) { cv.remove(); }
    setFace('you'); var st = $('#baps'); if (st) { st.textContent = apStatus(); }
    setTimeout(function () {
      AP.ok.leo = 1; setFace('leo'); KT.tick(true); var s2 = $('#baps'); if (s2) { s2.textContent = apStatus(); }
      setTimeout(function () {
        AP.paid = true; var s3 = $('#baps'); if (s3) { s3.textContent = apStatus(); } var a = $('#bap'); if (a) { a.classList.add('is-paid'); }
        debit(pid(), 60, 1.0); KT.thump();
        setTimeout(function () { push(pid(), { k: 'dri', t: 'Table held at Seoul Garden for 6, Friday at 8. The $60 deposit came from the pool’s card.' }, true); }, calm ? 0 : 1300);
      }, calm ? 0 : 950);
    }, calm ? 0 : 850);
  }

  /* ---------- Stickers: throw one onto a photo; it flies, bounces off the photo's edges and sticks where it stops ---------- */
  function trayHTML(id) {
    return '<div class="b-tray" id="btray" data-id="' + id + '" role="dialog" aria-label="Stickers"><i class="b-tray__g" aria-hidden="true"></i>' +
      '<div class="b-tray__h"><b>Stickers</b><span>Throw one onto the photo</span><button class="b-x" data-b="trayx" aria-label="Close stickers">' + K.icon('close') + '</button></div>' +
      '<div class="b-tray__r">' + TRAY.map(function (k) { return '<button class="b-ts" data-k="' + k + '" aria-label="Throw ' + STK_NAME[k] + '">' + stkInner(k, 'you') + '</button>'; }).join('') + '</div></div>';
  }
  function photoOf(id) { var r = $('.b-row--mo[data-m="' + id + '"]'); return r && $('.b-ph', r); }
  function tray(id) {
    var s = sec(); closeAsks(true); if (!photoOf(id)) { return; }
    if ($('#btray')) { if ($('#btray').getAttribute('data-id') === id) { closeTray(); return; } closeTray(true); }
    s.insertAdjacentHTML('beforeend', trayHTML(id));
    var t = $('#btray', s); $$('.b-ts', t).forEach(throwable);
    s.classList.add('is-tray');
    /* bring the photo into view above the tray */
    var ph = photoOf(id), sc = $('#bscroll'), hb = $('#bhead').getBoundingClientRect().bottom, want = hb + 30;
    var dy = ph.getBoundingClientRect().top - want;
    try { sc.scrollTo({ top: sc.scrollTop + dy, behavior: calm ? 'auto' : 'smooth' }); } catch (e) { sc.scrollTop += dy; }
    KT.tick(true);
    if (calm) { t.style.transform = 'none'; return; }
    var H = t.offsetHeight + 20;
    KT.spring({ x0: H, x1: 0, k: 300, c: 28, eps: 0.3, veps: 6, set: function (v) { t.style.transform = 'translateY(' + v.toFixed(2) + 'px)'; } });
    $$('.b-ts', t).forEach(function (b, i) { b.style.transform = 'translateY(26px) scale(.6)'; setTimeout(function () { KT.spring({ x0: 0, x1: 1, k: 360, c: 18, eps: 0.003, veps: 0.03, set: function (v) { b.style.transform = v > 0.999 ? '' : 'translateY(' + (26 * (1 - v)).toFixed(2) + 'px) scale(' + (0.6 + 0.4 * v).toFixed(3) + ')'; } }); }, 60 + i * 30); });
  }
  function closeTray(now) {
    var t = $('#btray'), s = sec(); if (s) { s.classList.remove('is-tray'); } if (!t) { return; }
    if (now || calm) { t.remove(); return; }
    var H = t.offsetHeight + 20;
    KT.spring({ x0: 0, x1: H, k: 320, c: 34, eps: 2, veps: 40, set: function (v) { t.style.transform = 'translateY(' + v.toFixed(2) + 'px)'; }, done: function () { t.remove(); } });
  }
  function throwable(b) {
    var g = null;
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); if (g) { return; }
      var app = $('#app'), ar = app.getBoundingClientRect(), r = b.getBoundingClientRect(), k = b.getAttribute('data-k');
      var el = document.createElement('div'); el.className = 'b-fly'; el.innerHTML = stkInner(k, 'you'); app.appendChild(el);
      g = { el: el, k: k, ar: ar, x: r.left + r.width / 2 - ar.left, y: r.top + r.height / 2 - ar.top, ox: e.clientX - (r.left + r.width / 2), oy: e.clientY - (r.top + r.height / 2), hist: [], rot: 0, s: 1, lift: 0 };
      g.hist.push({ x: g.x, y: g.y, t: performance.now() });
      b.classList.add('is-out'); paintFly(g);
      try { b.setPointerCapture(e.pointerId); } catch (er) {}
      KT.spring({ x0: 0, x1: 1, k: 420, c: 22, eps: 0.002, veps: 0.02, set: function (v) { if (g) { g.lift = v; paintFly(g); } } });
      KT.tick();
    });
    b.addEventListener('pointermove', function (e) {
      if (!g) { return; } var now = performance.now();
      g.x = e.clientX - g.ar.left - g.ox; g.y = e.clientY - g.ar.top - g.oy;
      g.hist.push({ x: g.x, y: g.y, t: now }); while (g.hist.length > 2 && now - g.hist[0].t > 90) { g.hist.shift(); }
      var h0 = g.hist[0], dtm = Math.max(16, now - h0.t), vx = (g.x - h0.x) / dtm * 1000; g.rot += (cl(vx / 45, -22, 22) - g.rot) * 0.35;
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
    var s = (g.s || 1) * (1 + 0.16 * g.lift);
    g.el.style.transform = 'translate(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + g.rot.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
    g.el.style.setProperty('--lift', g.lift.toFixed(3));
  }
  function fly(g, vx, vy, src) {
    var t = $('#btray'), id = t && t.getAttribute('data-id'), ph = id && photoOf(id);
    var back = function () {
      var b0 = src.getBoundingClientRect(), x1 = b0.left + b0.width / 2 - g.ar.left, y1 = b0.top + b0.height / 2 - g.ar.top, x0 = g.x, y0 = g.y, r0 = g.rot;
      KT.spring({ x0: 0, x1: 1, k: 260, c: 24, eps: 0.003, veps: 0.03, set: function (v) { g.x = x0 + (x1 - x0) * v; g.y = y0 + (y1 - y0) * v; g.rot = r0 * (1 - v); g.lift = 1 - v; paintFly(g); }, done: function () { g.el.remove(); src.classList.remove('is-out'); } });
    };
    if (!ph) { back(); return; }
    var pr0 = ph.getBoundingClientRect(), P = { l: pr0.left - g.ar.left, t: pr0.top - g.ar.top, r: pr0.right - g.ar.left, b: pr0.bottom - g.ar.top };
    var hw = 25, over = g.x > P.l && g.x < P.r && g.y > P.t && g.y < P.b, sp = Math.hypot(vx, vy);
    if (sp < 260 && !over) { back(); return; }
    if (sp >= 260) {
      /* a little aim: a throw toward the photo bends onto it (the way a thrown puck finds the table) */
      var cx = (P.l + P.r) / 2, cy = (P.t + P.b) / 2, a = Math.atan2(vy, vx), a2 = Math.atan2(cy - g.y, cx - g.x), da = Math.atan2(Math.sin(a2 - a), Math.cos(a2 - a));
      if (over) { a += da * 0.5; } else if (Math.abs(da) < 1.3) { a += da * 0.85; } else { back(); return; }
      var dist = Math.hypot(cx - g.x, cy - g.y), want = cl(sp, 1.6 * dist + 500, 3000);
      vx = Math.cos(a) * want; vy = Math.sin(a) * want;
    }
    var x = g.x, y = g.y, inside = over, tt = 0, va = vx / 7, hits = 0, fr = 2.1;
    KT.anim(function (dt) {
      tt += dt; x += vx * dt; y += vy * dt; g.rot += va * dt; va *= Math.exp(-3 * dt);
      var k = Math.exp(-fr * dt); vx *= k; vy *= k;
      if (!inside && x > P.l + hw && x < P.r - hw && y > P.t + hw && y < P.b - hw) { inside = true; }
      if (inside) {
        if (x < P.l + hw) { x = P.l + hw; vx = Math.abs(vx) * 0.5; va = -va * 0.6; hits++; KT.tick(); }
        if (x > P.r - hw) { x = P.r - hw; vx = -Math.abs(vx) * 0.5; va = -va * 0.6; hits++; KT.tick(); }
        if (y < P.t + hw) { y = P.t + hw; vy = Math.abs(vy) * 0.5; hits++; KT.tick(); }
        if (y > P.b - hw) { y = P.b - hw; vy = -Math.abs(vy) * 0.5; hits++; KT.tick(); }
        fr = 3.6;
      }
      var s2 = Math.hypot(vx, vy);
      g.x = x; g.y = y; g.lift = inside ? cl(s2 / 700, 0, 1) : 1; paintFly(g);
      if (inside && s2 < 90) { stick(id, g, P); return false; }
      if (tt > 1.4) { if (inside) { stick(id, g, P); } else { back(); } return false; }
      return true;
    });
  }
  function stick(id, g, P) {
    var ph = photoOf(id); if (!ph) { g.el.remove(); return; }
    var pr = ph.getBoundingClientRect(), ax = g.ar.left, ay = g.ar.top;
    var fx = cl((g.x + ax - pr.left) / pr.width * 100, 9, 91), fy = cl((g.y + ay - pr.top) / pr.height * 100, 9, 91), rot = Math.round(cl(((g.rot % 360) + 540) % 360 - 180, -18, 18));
    PLACED[id] = (PLACED[id] || []).filter(function (s) { return !(s[0] === 'you' && s[1] === g.k); });
    var mine = PLACED[id].filter(function (s) { return s[0] === 'you'; }); if (mine.length >= 3) { PLACED[id].splice(PLACED[id].indexOf(mine[0]), 1); }
    var rec = ['you', g.k, +fx.toFixed(1), +fy.toFixed(1), rot]; PLACED[id].push(rec);
    $$('.b-stk.is-mine[data-k="' + g.k + '"]', ph).forEach(function (e) { e.remove(); });
    var mineEls = $$('.b-stk.is-mine', ph); if (mineEls.length >= 3) { mineEls[0].remove(); }
    ph.insertAdjacentHTML('beforeend', placed(rec, true)); var el = ph.lastElementChild;
    g.el.remove(); KT.thump();
    var src = $('#btray .b-ts.is-out'); if (src) { src.classList.remove('is-out'); }
    if (!calm) {
      /* the slap: it lands a touch big, presses flat, settles */
      KT.spring({ x0: 1.14, x1: 1, v0: -3, k: 520, c: 16, eps: 0.002, veps: 0.02, set: function (v) { el.style.transform = 'translate(-50%,-50%) rotate(' + rot + 'deg) scale(' + v.toFixed(4) + ')'; }, done: function () { el.style.transform = ''; } });
    }
    setTimeout(function () { closeTray(); }, calm ? 0 : 650);
  }
  function stickers() {
    ensurePool(function () {
      var ph = photoOf('m1'); if (!ph) { return; }
      tray('m1');
    });
  }

  /* ---------- Taps ---------- */
  document.addEventListener('click', function (e) {
    if (!ready || !e.target.closest || e.target.closest('.r12-hz')) { return; } /* the haptic tick's hidden switch */
    var t = e.target.closest('[data-b]');
    if (!t) {
      if ($('#basks') && !e.target.closest('#basks')) { closeAsks(); }
      if ($('#btray') && !e.target.closest('#btray') && !e.target.closest('#r9p,#r9h')) { closeTray(); }
      return;
    }
    e.preventDefault(); e.stopPropagation();
    var k = t.getAttribute('data-b');
    if (k === 'drippy') { if ($('#basks')) { closeAsks(); } else { openAsks(); } }
    else if (k === 'ask') { var q = t.getAttribute('data-q'); closeAsks(); setTimeout(function () { send('@Drippy ' + q); }, calm ? 0 : 140); }
    else if (k === 'vote') { var i = +t.getAttribute('data-i'); S.vote.fd = S.vote.fd === i ? null : i; $$('.b-poll').forEach(function (el) { el.outerHTML = pollHTML(); }); KT.tick(true); }
    else if (k === 'tray') { tray(t.getAttribute('data-id')); }
    else if (k === 'trayx') { closeTray(); }
  }, true);

  /* ---------- Wiring ---------- */
  window.R13B = { opt: OPT, render: function (s, p) { render(s, p); }, push: push, drippy: drippy, friend: friend, spend: spend, approve: approve, stickers: stickers, tray: tray, closeTray: closeTray, closeAsks: closeAsks };
  window.R13 = window.R13B; /* the switcher's See it buttons */
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    window.addEventListener('resize', metrics);
    var r = qs.get('r13'), go = { friend: friend, spend: spend, drippy: drippy, approve: approve, stickers: stickers }[r];
    if (go) { setTimeout(go, calm ? 0 : 900); }
  });
})();
