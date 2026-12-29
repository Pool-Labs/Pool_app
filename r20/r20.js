/* Pool · Round 20a · money out and money rules (29 Dec 2026). Built on the R19 final (r19.js and everything under it, as locked; r19's
   switches pinned to his picks). The card partner's rules (r19/FLUZ.md, FLUZ-SANDBOX.md tests 3 and 6): every card draws on one Pool balance;
   the organiser sets per-card limits and where cards work; a decline says why; money leaves only to the member's own bank ($3.00 a
   withdrawal), capped at their share from Pool's ledger; ending a Pool runs one withdrawal per member unless they keep it for the next one.
     1 · LIMITS     Pool settings → Spending (&lim=1 one rule, &lim=2 each person's card); New Pool's How money works gets "Spending limit"
     2 · DECLINE    the Lock Screen notification, then the card screen's one quiet row and its one action (&why=limit|funds|place|frozen|pending);
                    the ask arrives written in the chat; Kayla raises it with the locked hold-to-approve glass (&as=kayla&r20=approve)
     3 · SHARE      "Your share · $85" and Withdraw (Cash App's Cash Out: the locked keypad, To, Fee, You'll receive, Face ID, done)
     4 · LEAVE      Leave Cabin weekend? (Withdraw $85, or leave it for the group); the organiser hands the Pool on first
     5 · ENDING     Kayla ends it; the recap (&end=1 the water drains, 2 story pages, 3 a pile you play with); keep it for the next Pool or withdraw
     6 · RETURNED    a deposit the bank sent back: private, the card paused until it's deposited again; the group sees only the total correct
     7 · CARD       R15's card with R19's Wallet rule: Details behind Face ID, the limit line, the share row; &lock=freeze (R15's ice) or lock
   The example (all labelled): Cabin weekend, organised by Kayla, 6 of you; $480 deposited, $140 spent, $340 left; you deposited $120 (25%),
   so your share is $85. Names, places, banks and amounts are examples. Reuses R12.kit (tick, thump, the frame loop, the tilt, Fluid), R15.kit
   (sheets), R18 (the card, the toast, the keypad's look), R19 (the card screen, Wallet, Face ID's look), R13B (the Pool page and its chat). */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cl = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sec(n) { return document.getElementById('s-' + n); }

  var NEW = qs.get('new') === '1', R20 = qs.get('r20') || '', ORG = qs.get('as') === 'kayla';
  var PICK = { LIMITS: qs.get('lim') === '2' ? '2' : '1', CARD: qs.get('lock') === 'lock' ? 'b' : 'a', ENDING: /^[123]$/.test(qs.get('end') || '') ? qs.get('end') : '1' };
  var WHY = /^(limit|funds|place|frozen|pending)$/.test(qs.get('why') || '') ? qs.get('why') : 'limit';
  var LOOP = qs.get('loop') || '', OPENQ = qs.get('open') === '1';
  var BASE = !NEW;
  var X, S, D, K, KT, R18, R19, ready = false, calm = false, still = false;
  var LOG = [];
  function log(k) { LOG.push([k, Math.round(performance.now())]); if (LOG.length > 600) { LOG.shift(); } }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12 || !window.R18 || !window.R19 || !window.R15 || !window.R13B) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; KT = window.R12.kit; R18 = window.R18; R19 = window.R19;
    calm = X.calm; still = !!K.still; ready = true; html.classList.add('r20');
    return true;
  }
  function K15() { return window.R15 && window.R15.kit; }
  function typingNow() { var a = document.activeElement; return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.type !== 'checkbox')); }
  function hap(kind) {
    if (!still && KT && !typingNow()) { if (kind === 'success') { KT.tick(true); setTimeout(function () { KT.tick(true); }, 110); } else if (kind === 'thump') { KT.thump(); } else { KT.tick(kind === 'tap'); } }
    log('hap:' + kind);
  }
  function wait(ms, fn) { if (still || ms <= 0) { fn(); return; } var t = 0; KT.anim(function (dt) { t += dt * 1000; if (t >= ms) { fn(); return false; } return true; }); }
  function tween(dur, set, done, ease) {
    if (calm || dur <= 0) { set(1); if (done) { done(); } return; }
    var t = 0; ease = ease || function (u) { return 1 - Math.pow(1 - u, 3); };
    KT.anim(function (dt) { t += dt; var u = cl(t / dur, 0, 1); set(ease(u)); if (u >= 1) { if (done) { done(); } return false; } return true; });
  }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function cents(n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function gl(n, cls) { return '<svg class="r18-i r20-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (GL[n] || '') + '</svg>'; }
  var GL = {
    back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M6 12.5l4 4 8-8.5"/>', chev: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    chevs: '<path d="M10 7.5l4.5 4.5-4.5 4.5"/>', plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.4-1.2"/>',
    eye: '<path d="M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z"/><circle cx="12" cy="12" r="2.8"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.7 4.6L12 6.4l2.3-1.8M9.7 19.4L12 17.6l2.3 1.8M4.6 10.4l2.8-.3-1-2.6M19.4 13.6l-2.8.3 1 2.6M4.6 13.6l2.8.3-1 2.6M19.4 10.4l-2.8-.3 1-2.6"/>',
    bank: '<path d="M3.5 9.5L12 4.5l8.5 5"/><path d="M5.5 10v7.5M9.8 10v7.5M14.2 10v7.5M18.5 10v7.5M3.5 19.5h17"/>',
    faceid: '<path d="M4 8.5V6.5A2.5 2.5 0 0 1 6.5 4h2M15.5 4h2A2.5 2.5 0 0 1 20 6.5v2M20 15.5v2a2.5 2.5 0 0 1-2.5 2.5h-2M8.5 20h-2A2.5 2.5 0 0 1 4 17.5v-2"/><path d="M9 9.5v1.2M15 9.5v1.2M12 9.5v3.6h-1"/><path d="M9.3 15.6c1.6 1.3 3.8 1.3 5.4 0"/>',
    share: '<path d="M12 4.5v10M8 8.2l4-3.7 4 3.7"/><path d="M7.5 11.5H6.2a1.2 1.2 0 0 0-1.2 1.2v6.1a1.2 1.2 0 0 0 1.2 1.2h11.6a1.2 1.2 0 0 0 1.2-1.2v-6.1a1.2 1.2 0 0 0-1.2-1.2h-1.3"/>',
    save: '<path d="M12 4.5v10M8 10.8l4 3.7 4-3.7"/><path d="M5 15.5v2.3A1.7 1.7 0 0 0 6.7 19.5h10.6a1.7 1.7 0 0 0 1.7-1.7v-2.3"/>',
    out: '<path d="M12 15V4.5M8 8.2l4-3.7 4 3.7"/><path d="M5 13.5v4.3a1.7 1.7 0 0 0 1.7 1.7h10.6a1.7 1.7 0 0 0 1.7-1.7v-4.3"/>',
    pause: '<path d="M9 6.5v11M15 6.5v11"/>', clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.6V12l3 2"/>',
    pencil: '<path d="M14.8 5.6l3.6 3.6M5 19l1-4.4 9.6-9.6a1.6 1.6 0 0 1 2.3 0l1.3 1.3a1.6 1.6 0 0 1 0 2.3L9.6 18z"/>',
    food: '<path d="M7 4v7.5M5 4v4.5a2 2 0 0 0 4 0V4M7 11.5V20"/><path d="M16.5 20V4c-1.9 1-3 3.3-3 6.4 0 1.4.9 2.4 2.2 2.6"/>',
    cart: '<path d="M3.5 5h2.2l2 10.2h9.6l1.9-7.2H7"/><circle cx="9.5" cy="18.8" r="1.3"/><circle cx="16.3" cy="18.8" r="1.3"/>',
    bed: '<path d="M3.5 18.5V6.5M3.5 14.5h17v4M20.5 14.5v-2.8a2.7 2.7 0 0 0-2.7-2.7H11v5.5"/><circle cx="7.3" cy="11.2" r="1.9"/>',
    car: '<path d="M5 16.5V12l1.8-4.6A1.5 1.5 0 0 1 8.2 6.5h7.6a1.5 1.5 0 0 1 1.4.9L19 12v4.5"/><path d="M5 12h14M4 16.5h16v2H4z"/><circle cx="8" cy="14.3" r=".6"/><circle cx="16" cy="14.3" r=".6"/>',
    star: '<path d="M12 4.5l2.2 4.7 5.1.6-3.8 3.5 1 5.1L12 15.9l-4.5 2.5 1-5.1-3.8-3.5 5.1-.6z"/>',
    bag: '<path d="M6 8.5h12l-1 11H7z"/><path d="M9.2 8.5V7a2.8 2.8 0 0 1 5.6 0v1.5"/>',
    dots: '<circle cx="6.5" cy="12" r="1.1"/><circle cx="12" cy="12" r="1.1"/><circle cx="17.5" cy="12" r="1.1"/>',
    flag: '<path d="M6 20.5V4.5"/><path d="M6 5h10.5l-2 3.6 2 3.6H6"/>', leave: '<path d="M14 5.5H7a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 7 18.5h7"/><path d="M11 12h9M17 9l3 3-3 3"/>',
    hand: '<path d="M8.5 12.5V6.8a1.3 1.3 0 0 1 2.6 0v4.7M11.1 11V5.6a1.3 1.3 0 0 1 2.6 0V11M13.7 11.2V6.8a1.3 1.3 0 0 1 2.6 0v6.4"/><path d="M16.3 10.5a1.3 1.3 0 0 1 2.6 0V14a6.5 6.5 0 0 1-6.5 6.5h-.6a5.6 5.6 0 0 1-4.3-2l-3-3.6a1.3 1.3 0 0 1 2-1.7l1.9 2.2"/>'
  };

  /* ---------- the example: Cabin weekend, organised by Kayla, 6 of you ---------- */
  /* &as=kayla: the same Pool on Kayla's phone (the organiser's screens). The prototype's viewer is always "you", so her phone swaps the two
     people: you are Kayla, and "maya" is Jordan. Both deposited $120, so every number stays the same */
  var PD = window.POOL_DATA;
  if (ORG && PD && PD.people) {
    var pY = PD.people.you, pM = PD.people.maya, fY = pY.face, fM = pM.face;
    pY.full = 'Kayla'; pY.face = fM; pM.name = 'Jordan'; pM.face = fY;
  }
  var MEMB = ['maya', 'leo', 'jo', 'ana', 'sam'];
  if (BASE && window.R18 && window.R18.CABIN) { window.R18.CABIN.members = MEMB.slice(); }
  function ME() { return ORG ? 'maya' : 'you'; }      /* Jordan */
  function KAY() { return ORG ? 'you' : 'maya'; }     /* Kayla, the organiser */
  function nm(id) { return id === 'you' ? 'You' : (D.people[id] ? D.people[id].name : id); }
  function face(id) { return D.people[id] ? D.people[id].face : ''; }
  var BANK = 'Example Bank •• 4321', FEE = 3;
  /* the deposits, from Pool's ledger: $480 in, so a share is what you put in over $480, of what's left */
  var DEP = { you: 120, maya: 120, sam: 100, leo: 60, jo: 40, ana: 40 };
  function depTotal() { var t = 0; Object.keys(DEP).forEach(function (k) { t += DEP[k]; }); return t; }
  function pct(id) { return Math.round(DEP[id] / depTotal() * 100); }
  function share(id) { return Math.round((S.bal.cabin || 0) * DEP[id] / depTotal()); }
  /* the rules Kayla sets (examples): one rule for every card, or each person's card */
  var WHERE = [['food', 'Food and drinks', 'food'], ['groc', 'Groceries', 'cart'], ['stay', 'Travel and stays', 'bed'], ['ride', 'Rides', 'car'], ['fun', 'Fun', 'star'], ['shop', 'Shopping', 'bag'], ['else', 'Everything else', 'dots']];
  function allWhere(off) { var o = {}; WHERE.forEach(function (w) { o[w[0]] = !off || off.indexOf(w[0]) < 0; }); return o; }
  var LIM = { amt: 50, per: 'week', where: allWhere(['shop']), ex: [['leo', 150, 'week'], ['sam', 25, 'week']], same: false, dirty: false,
              cards: {} };
  /* option 2's example cards: Tess books the stays (more, everywhere); Owen only food and groceries */
  var CARDW = { leo: allWhere(), sam: allWhere(['stay', 'ride', 'fun', 'shop', 'else']) };
  function cardOf(id) {
    if (!LIM.cards[id]) { var ex = LIM.ex.filter(function (e) { return e[0] === id; })[0]; LIM.cards[id] = { amt: ex ? ex[1] : LIM.amt, per: ex ? ex[2] : LIM.per, where: Object.assign({}, CARDW[id] || LIM.where) }; }
    return LIM.cards[id];
  }
  function perW(per) { return per === 'buy' ? 'a purchase' : 'a week'; }
  function limWords(a, per) { return a ? money(a) + ' ' + perW(per) : 'No limit'; }
  var SPENT_WK = 18; /* you spent $18 this week (Blue Bottle), so $32 of $50 is left */
  function myLim() { return ORG ? null : (LIM.mine || { amt: LIM.amt, per: LIM.per }); }
  function READY() { return (R19 && R19.ready) ? R19.ready() : 'Wed, Dec 30'; }

  function sys(t, who) { return { k: 'html', h: '<p class="r18-sys' + (who ? ' r18-sys--f' : '') + '">' + (who ? '<span class="r18-sys__f"><img src="' + face(who) + '" alt=""></span>' : '') + esc(t) + '</p>' }; }
  function rc(id, who, kind, amt, sub, what) { return { k: 'm', m: { id: id, who: who, kind: kind, amount: amt, pool: 'cabin', sub: sub, what: what, when: sub, ago: sub, react: [] } }; }
  function cabinChat() {
    var tess = '<div class="b-row b-pm r18-cph" data-who="leo" data-g="0"><div class="b-rc__r b-pm__h"><img class="b-rc__f b-face" src="' + face('leo') + '" alt="Tess" draggable="false"><span class="b-rc__t"><span class="b-rc__l"><b>Tess</b> shared a photo</span><span class="b-rc__s">Sun · 4:20 pm</span></span></div>' +
      '<div class="b-ph" data-ph="c3"><img src="../img/laugh.webp" alt="Tess’s photo" draggable="false"></div><div class="b-pm__f"><div class="b-pm__t"><p class="b-pm__c">last year’s trip</p></div></div></div>';
    var l = [sys((ORG ? 'You' : 'Kayla') + ' started Cabin weekend'),
      rc('c1', KAY(), 'add', 120, 'Sat · 2:10 pm'), rc('c2', 'sam', 'add', 100, 'Sat · 4:02 pm'), rc('c3', ME(), 'add', 70, 'Sun · 11:20 am'),
      rc('c4', 'leo', 'add', 60, 'Sun · 3:45 pm'), { k: 'html', h: tess }, rc('c5', 'jo', 'add', 40, 'Mon · 9:05 am'), rc('c6', 'ana', 'add', 40, 'Mon · 1:30 pm'),
      rc('c7', KAY(), 'spend', 52, 'Shell · Yesterday · 9:12 am', 'gas'), rc('c8', 'leo', 'spend', 70, 'Costco · Yesterday · 5:40 pm', 'groceries'),
      rc('c9', ME(), 'add', 50, 'Yesterday · 8:15 pm'), rc('c10', ME(), 'spend', 18, 'Blue Bottle · Today · 8:30 am', 'coffee')];
    l._r18 = 1; return l;
  }
  function base() {
    var p = D.pool('cabin');
    if (p) { p.members = ['maya', 'leo', 'jo', 'ana', 'sam', 'you']; p.inCount = 6; p.size = 6; }
    S.bal.cabin = 340; S.pend.cabin = 0;
    if (R18.JN) { R18.JN.first = false; }
    R19.U.inWallet = true; R19.U.first = R19.U.first || 'Jordan'; R19.U.last = R19.U.last || 'Lee';
    S.ch.cabin = cabinChat();
    if (window.R12 && window.R12.kit && window.R12.kit.CONTR) { var C = window.R12.kit.CONTR; Object.keys(DEP).forEach(function (k) { C[k] = DEP[k]; }); }
  }
  /* the app's lists are live arrays (D.pool looks in the same one), so a Pool comes off in place */
  function dropPool(id) { for (var i = D.pools.length - 1; i >= 0; i--) { if (D.pools[i].id === id) { D.pools.splice(i, 1); } } if (S.front === id) { S.front = D.pools[0] ? D.pools[0].id : null; } }
  function onPool() { return S.screen === 'pool' && S.pool === 'cabin'; }
  function rerender() { if (onPool()) { X.renderPool(); } }
  function chatPush(it, anim) { if (window.R13B && window.R13B.push) { return window.R13B.push('cabin', it, anim !== false); } X.chatList('cabin').push(it); return null; }
  function chatLine(t, who) { var el = chatPush(sys(t, who)); log('chat:' + t); return el; }

  /* the Pool's total and its water drop together (R13's 0.3pt a dollar), one slosh; no rolling digits (R16) */
  function sea() { var h = $('#bsea'); return h && h._F; }
  function setTotal(n, rate) {
    S.bal.cabin = n; var pb = $('#pbal'); if (pb) { pb.textContent = money(n); }
    var F = sea(); if (F && window.R13B.level) { F.depth(window.R13B.level('cabin'), rate || 2.4); if (!calm) { F.shove(-46); } }
    log('total:' + n);
  }

  /* ---------- sheets ---------- */
  function under() { var t = K15().top(); return t ? t.page : (sec(S.screen === 'social' ? 'moments' : S.screen) || sec('pool')); }
  function topHTML(act, glyph, label, right) {
    return '<div class="r15-top r16-top r20-top"><button type="button" class="r15-circ" data-r20="' + act + '" aria-label="' + label + '">' + gl(glyph) + '</button>' + (right || '<span class="r16-top__sp" aria-hidden="true"></span>') + '</div>';
  }
  function sheet(o) {
    var SH = K15().openSheet({ cls: (o.fit === false ? '' : 'r15-sheet--fit ') + 'r18-sheet r20-sh ' + (o.cls || ''), page: under(), labelledby: o.id, html: o.html, onClose: o.onClose, tall: o.fit === false });
    K15().riseSheet(SH, o.done); var h = document.getElementById(o.id); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) {} }
    hap('tap'); log('sheet:' + o.id); return SH;
  }
  function closeTop(after, quick) { var t = K15().top(); if (t) { K15().closeSheet(t, after || null, !!quick); } else if (after) { after(); } }
  function closeAll(after) { var n = 0; while (K15().top() && n++ < 9) { K15().closeSheet(K15().top(), null, true); } if (after) { wait(calm ? 0 : 60, after); } }
  function sun(label, act, extra) { return '<button type="button" class="r17-sun r20-sun" data-r20="' + act + '"' + (extra || '') + '>' + label + '</button>'; }
  function quiet(label, act, extra) { return '<button type="button" class="r17-quiet r20-q" data-r20="' + act + '"' + (extra || '') + '>' + label + '</button>'; }
  function row(o) {
    return '<li><' + (o.act ? 'button type="button" data-r20="' + o.act + '"' + (o.data || '') : 'div') + ' class="r18-set__r r20-row' + (o.cls ? ' ' + o.cls : '') + '">' + (o.lead || '') +
      '<span class="r18-set__t r18-set__t--row"><span>' + o.l + '</span>' + (o.v != null ? '<span class="r20-row__v">' + o.v + '</span>' : '') + '</span>' + (o.act && !o.nochev ? gl('chev', 'r18-chev') : '') + '</' + (o.act ? 'button' : 'div') + '></li>';
  }
  function faceImg(id, cls) { return '<img class="' + (cls || 'r20-f') + '" src="' + face(id) + '" alt="" draggable="false">'; }
  function facesRow(ids, cls) { return '<span class="r20-faces ' + (cls || '') + '" aria-hidden="true">' + ids.map(function (id) { return faceImg(id); }).join('') + '</span>'; }
  function everyone() { return [KAY(), ME(), 'sam', 'leo', 'jo', 'ana']; }

  /* ---------- Pool settings: from the Pool page's name (iMessage's group details) ---------- */
  var SET = null;
  function decoratePoolHead() {
    var s = sec('pool'); if (!s || !onPool()) { return; }
    var h = $('#bhead .b-name', s); if (!h || h._r20) { return; } h._r20 = 1;
    h.innerHTML = '<button type="button" class="r20-pname" data-r20="settings" aria-label="Cabin weekend, Pool settings">' + esc(h.textContent) + gl('chevs', 'r20-pname__c') + '</button>';
    var cl0 = $('#bhead .b-cline', s); if (cl0 && /Example/.test(cl0.textContent)) { cl0.textContent = 'Example · 6 of you'; }
  }
  function settingsHTML() {
    var org = ORG, my = ME(), mine = org ? 'you' : 'you';
    var limV = LIM.same || LIMO() === '1' ? limWords(LIM.amt, LIM.per) + ' each' : 'Set for each card';
    var people = everyone().map(function (id) {
      var isK = id === KAY();
      return '<li><div class="r18-set__r r20-prow">' + faceImg(id, 'r20-pf') + '<span class="r18-set__t"><span>' + esc(id === 'you' ? (org ? 'You' : 'You') : nm(id)) + '</span>' + (isK ? '<span>Organiser</span>' : '') + '</span></div></li>';
    }).join('');
    return topHTML('setx', 'close', 'Close') +
      '<div class="r18-sbody r20-setb"><div class="r20-sethd">' + facesRow(everyone(), 'r20-faces--hd') + '<h1 class="r18-np__h" id="r20sett">Cabin weekend</h1><p class="r20-sub">' + (org ? 'You organise it' : 'Kayla organises it') + ' · 6 of you · Example</p></div>' +
      '<h2 class="r18-sect r20-sect">Money</h2><ul class="r18-set r20-set">' +
        row({ l: 'In the Pool', v: money(S.bal.cabin) }) +
        row({ l: 'Your share', v: money(share('you')), act: 'share' }) +
        (org ? row({ l: 'Spending', v: esc(limV), act: 'spending' }) : row({ l: 'Each card can spend', v: esc(limWords(myLim().amt, myLim().per)), cls: 'r20-row--ro' })) +
      '</ul>' + (org ? '' : '<p class="r18-note r20-note">Kayla sets what cards can spend.</p>') +
      '<h2 class="r18-sect r20-sect">People</h2><ul class="r18-set r20-set r20-people">' + people + '</ul>' +
      '<ul class="r18-set r20-set r20-set--end">' + (org ? row({ l: 'End Cabin weekend', act: 'end', cls: 'r20-row--end', nochev: true }) : '') + row({ l: 'Leave Pool', act: 'leave', cls: 'r20-row--end', nochev: true }) + '</ul></div>';
  }
  function LIMO() { return PICK.LIMITS; }
  function openSettings(then) {
    if (!onPool()) { return; }
    SET = sheet({ id: 'r20sett', fit: false, cls: 'r20-setsh', html: settingsHTML(), onClose: function () { SET = null; }, done: then });
    log('settings:' + (ORG ? 'org' : 'member'));
    if (then && calm) { then(); }
  }
  function paintSettings() { if (!SET) { return; } var b = $('.r18-sbody', SET.el), y = b ? b.scrollTop : 0; SET.el.querySelector('.r20-setb').outerHTML = settingsHTML().replace(/^[\s\S]*?(<div class="r18-sbody r20-setb">)/, '$1'); var b2 = $('.r18-sbody', SET.el); if (b2) { b2.scrollTop = y; } }

  /* ---------- 1 · LIMITS: Pool settings → Spending (the organiser's) ---------- */
  var SP = null, SNAP = null;
  function spendHTML() {
    var o = LIMO();
    var h = topHTML('spx', 'back', 'Back to Pool settings') + '<div class="r18-sbody r20-spb"><h1 class="r18-np__h" id="r20spt">Spending</h1>';
    if (o === '1') {
      h += '<p class="r20-sub">One rule for every card in Cabin weekend.</p>' +
        '<div class="r20-rule"><p class="r20-rule__l">Each card can spend up to</p><button type="button" class="r20-rule__v" data-r20="limkeys" aria-label="Change the limit, now ' + esc(limWords(LIM.amt, LIM.per)) + '"><span class="k-money" id="r20limv">' + money(LIM.amt) + '</span>' + gl('pencil', 'r20-rule__p') + '</button>' +
        segHTML('per', [['week', 'A week'], ['buy', 'Each purchase']], LIM.per, 'How the limit counts') + '</div>' +
        '<h2 class="r18-sect r20-sect">Where cards work</h2><ul class="r18-set r20-set r20-where">' + whereRows(LIM.where, 'where') + '</ul>' +
        '<h2 class="r18-sect r20-sect">Exceptions</h2><ul class="r18-set r20-set">' + LIM.ex.map(function (e) {
          return row({ lead: faceImg(e[0], 'r20-pf r20-pf--s'), l: esc(nm(e[0])), v: esc(limWords(e[1], e[2])), act: 'exc', data: ' data-id="' + e[0] + '"' });
        }).join('') + row({ lead: '<span class="r20-plus" aria-hidden="true">' + gl('plus') + '</span>', l: 'Add someone', act: 'excadd', nochev: true }) + '</ul>';
    } else {
      h += '<p class="r20-sub">Each person’s card, and what it can spend.</p>' +
        '<ul class="r18-set r20-set r20-same"><li><button type="button" class="r18-set__r r18-swrow" role="switch" data-r20="same" aria-checked="' + LIM.same + '"><span class="r18-set__t"><span>Same for everyone</span><span>' + (LIM.same ? esc(limWords(LIM.amt, LIM.per)) + ' on every card' : 'Off: each card has its own') + '</span></span><span class="r17-sw" aria-hidden="true"><i></i></span></button></li></ul>' +
        '<div class="r20-cards" id="r20cards" role="list">' + MEMB.concat(['you']).filter(function (id) { return id !== KAY(); }).concat([KAY()]).map(function (id) {
          var c = LIM.same ? { amt: LIM.amt, per: LIM.per } : cardOf(id), n = WHERE.filter(function (w) { return (LIM.same ? LIM.where : cardOf(id).where)[w[0]]; }).length;
          return '<button type="button" class="r20-mc" role="listitem" data-r20="mcard" data-id="' + id + '" aria-label="' + esc(nm(id) === 'You' ? 'Your card' : nm(id) + '’s card') + ', ' + esc(limWords(c.amt, c.per)) + ', ' + esc(whereWords(LIM.same ? LIM.where : cardOf(id).where)) + '"><span class="r20-mc__c" data-id="' + id + '" data-amt="' + (c.amt || 0) + '" data-per="' + c.per + '"></span><span class="r20-mc__t"><span>' + esc(whereWords(LIM.same ? LIM.where : cardOf(id).where)) + '</span></span></button>';
        }).join('') + '</div>';
    }
    h += '<p class="r18-note r20-note">Only you can change these. Everyone sees their own card’s limit on their card.</p></div>' +
      '<div class="r15-dock r20-dock">' + sun('Save', 'spsave', LIM.dirty ? '' : ' disabled') + '</div>';
    return h;
  }
  function whereRows(w, act, id) {
    return WHERE.map(function (x) {
      return '<li><button type="button" class="r18-set__r r18-swrow r20-wrow" role="switch" data-r20="' + act + '" data-k="' + x[0] + '"' + (id ? ' data-id="' + id + '"' : '') + ' aria-checked="' + !!w[x[0]] + '"><span class="r20-wi" aria-hidden="true">' + gl(x[2]) + '</span><span class="r18-set__t"><span>' + x[1] + '</span></span><span class="r17-sw" aria-hidden="true"><i></i></span></button></li>';
    }).join('');
  }
  function segHTML(name, opts, v, label) {
    return '<div class="r18-seg r20-seg" role="radiogroup" aria-label="' + esc(label) + '" style="--n:' + opts.length + ';--i:' + Math.max(0, opts.map(function (o) { return o[0]; }).indexOf(v)) + '">' +
      opts.map(function (o) { return '<button type="button" class="r18-seg__b" role="radio" data-r20="seg" data-seg="' + name + '" data-v="' + o[0] + '" aria-checked="' + (o[0] === v) + '"><span>' + esc(o[1]) + '</span></button>'; }).join('') + '<i class="r18-seg__t" aria-hidden="true"></i></div>';
  }
  function setSeg(seg, v) {
    if (!seg) { return; } var bs = $$('.r18-seg__b', seg), i = bs.map(function (b) { return b.getAttribute('data-v'); }).indexOf(v);
    bs.forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-v') === v)); }); seg.classList.toggle('is-anim', !calm); seg.style.setProperty('--i', Math.max(0, i));
  }
  function whereWords(w) {
    var off = WHERE.filter(function (x) { return !w[x[0]]; });
    return !off.length ? 'Works everywhere' : off.length === 1 ? 'Everywhere but ' + off[0][1].toLowerCase() : (WHERE.length - off.length) + ' kinds of places';
  }
  /* each person's card is a small Pool card (R18's): their name where the Pool's goes, their limit where the money goes, their face */
  function paintCards(root) {
    $$('.r20-mc__c', root).forEach(function (h) {
      if (h._C) { return; } var id = h.getAttribute('data-id'), p = D.pool('cabin'), w = Math.round(h.getBoundingClientRect().width) || 160, a = +h.getAttribute('data-amt') || 0;
      var C = R18.Card(h, { name: id === 'you' ? 'You' : nm(id), col: 'sky', cover: p && p.cover ? D.photos[p.cover] : D.photos.r18trail, members: [id], amt: a, w: w, pool: true });
      h._C = C; var mt = $('.r18-card__meta', C.el); if (mt) { mt.textContent = a ? perW(h.getAttribute('data-per')) : 'no limit'; }
      if (!a) { var am = $('.r18-card__amt', C.el); if (am) { am.textContent = 'Any'; } }
    });
  }
  function openSpending() {
    if (SP) { return; }
    SNAP = snapLim(); SP = sheet({ id: 'r20spt', fit: false, cls: 'r20-spsh', html: spendHTML(), onClose: function () { SP = null; } });
    paintCards(SP.el); log('spending:' + LIMO());
  }
  function paintSpending(keepScroll) {
    if (!SP) { return; } var b = $('.r18-sbody', SP.el), y = b ? b.scrollTop : 0;
    var tmp = document.createElement('div'); tmp.innerHTML = spendHTML();
    var nb = $('.r18-sbody', tmp), nd = $('.r20-dock', tmp);
    b.replaceWith(nb); $('.r20-dock', SP.el).replaceWith(nd); paintCards(SP.el);
    if (keepScroll) { $('.r18-sbody', SP.el).scrollTop = y; }
  }
  function dirty() { LIM.dirty = true; var s = SP && $('[data-r20="spsave"]', SP.el); if (s) { s.disabled = false; } }
  /* the limit on the locked keypad (R18's goal sheet as it is), with the segment for how it counts */
  var LK = null;
  function limitKeys(o) {
    LK = { v: o.v ? String(o.v) : '', per: o.per || 'week', o: o };
    var SH = sheet({ id: 'r20lkt', cls: 'r18-gosh r18-amsh r20-lksh', html: topHTML('lkx', 'close', 'Close') +
      '<div class="r18-sbody r18-goal"><h1 class="r18-np__h r18-goal__h" id="r20lkt">' + esc(o.title || 'Each card can spend up to') + '</h1><p class="k-money r18-goal__v" id="r20lkv" aria-live="polite">$0</p>' +
      '<div class="r20-lkseg">' + segHTML('lkper', [['week', 'A week'], ['buy', 'Each purchase']], LK.per, 'How the limit counts') + '</div>' +
      '<div class="p8-keys r18-keys">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map(function (k) {
        return k === '' ? '<span aria-hidden="true"></span>' : '<button type="button" class="p8-key" data-r20="lkey" data-k="' + k + '"' + (k === 'del' ? ' aria-label="Delete"' : '') + '>' + (k === 'del' ? K.icon('delete') : k) + '</button>';
      }).join('') + '</div>' + sun('Set', 'lkset', ' id="r20lkset"') + quiet(o.none || 'No limit', 'lknone', ' data-plain="1"') + '</div>', onClose: function () { LK = null; } });
    LK.sheet = SH; paintLK(); log('limit:keys');
  }
  function paintLK() { if (!LK) { return; } var v = $('#r20lkv', LK.sheet.el), n = +LK.v || 0; v.textContent = money(n); v.classList.toggle('is-0', !n); $('#r20lkset', LK.sheet.el).disabled = !n; }
  function lkKey(k) { if (!LK) { return; } if (k === 'del') { LK.v = LK.v.slice(0, -1); } else if (LK.v.length < 4 && !(LK.v === '' && k === '0')) { LK.v += k; } hap('tick'); paintLK(); }
  function lkDone(n) { var A = LK; if (!A) { return; } LK = null; K15().closeSheet(A.sheet); hap('tap'); log('limit:set:' + n + ':' + A.per); if (A.o.onSet) { A.o.onSet(n, A.per); } }
  /* one person's card (option 2): their card, their limit, where it works */
  var MC = null;
  function openMember(id) {
    var c = cardOf(id), who = id === 'you' ? 'Your card' : nm(id) + '’s card';
    MC = { id: id, sh: sheet({ id: 'r20mct', fit: false, cls: 'r20-mcsh', html: topHTML('mcx', 'close', 'Close') +
      '<div class="r18-sbody"><h1 class="r18-np__h" id="r20mct">' + esc(who) + '</h1><div class="r20-mcbig"><span class="r20-mc__c" data-id="' + id + '" data-amt="' + (c.amt || 0) + '" data-per="' + c.per + '"></span></div>' +
      '<ul class="r18-set r20-set">' + row({ l: 'Can spend up to', v: '<span id="r20mcv">' + esc(limWords(c.amt, c.per)) + '</span>', act: 'mckeys' }) + '</ul>' +
      '<h2 class="r18-sect r20-sect">Where it works</h2><ul class="r18-set r20-set r20-where">' + whereRows(c.where, 'mwhere', id) + '</ul></div>' +
      '<div class="r15-dock r20-dock">' + sun('Done', 'mcx') + '</div>', onClose: function () { MC = null; } }) };
    paintCards(MC.sh.el); log('mcard:' + id);
  }
  function snapLim() { return JSON.stringify([LIM.amt, LIM.per, LIM.where, LIM.ex, LIM.same, LIM.cards]); }
  function saveSpending() {
    var was = SNAP ? JSON.parse(SNAP) : null, line;
    if (!was || was[0] !== LIM.amt || was[1] !== LIM.per || (LIM.same && !was[4])) { line = LIMO() === '1' || LIM.same ? 'set cards to ' + limWords(LIM.amt, LIM.per) : 'changed what cards can spend'; }
    else {
      var ch = WHERE.filter(function (w) { return !!was[2][w[0]] !== !!LIM.where[w[0]]; });
      line = ch.length === 1 ? (LIM.where[ch[0][0]] ? 'turned on ' : 'turned off ') + ch[0][1] + ' for cards' : ch.length ? 'changed where cards work' : 'changed what cards can spend';
    }
    SNAP = snapLim();
    LIM.dirty = false; closeAll(function () {
      chatLine((ORG ? 'You ' : 'Kayla ') + line, KAY()); hap('success');
    });
    log('spending:saved');
  }

  /* ---------- 7 · CARD: R19's card screen (R15's locked layout), now with the limit line, your share, and Freeze or Lock ---------- */
  var CS = { why: '', paused: false, frozen: false, raised: 0 };
  function cardEl() { return $('.r19-csh'); }
  function openCard(o) {
    o = o || {}; CS.why = o.why || ''; CS.paused = !!o.paused; CS.frozen = !!o.frozen;
    if (R19.cardSheet) { R19.cardSheet(); }
    decorateCard();
  }
  function limitHTML() {
    var L = myLim(); if (!L || !L.amt) { return ''; }
    var lft = Math.max(0, L.amt - SPENT_WK), k = cl(lft / L.amt, 0, 1);
    return '<div class="r20-lim" id="r20lim"><p class="r20-lim__t"><b id="r20limn">' + money(lft) + ' of ' + money(L.amt) + '</b> left ' + (L.per === 'buy' ? 'for each purchase' : 'this week') + '</p>' +
      '<span class="r20-bar" aria-hidden="true"><i id="r20bar" style="--k:' + k.toFixed(3) + '"></i></span><p class="r20-lim__s">Kayla sets this · resets Monday</p></div>';
  }
  function shareRow() {
    return '<ul class="r18-set r20-set r20-cset">' + row({ l: 'Your share', v: '<b class="r20-sharev">' + money(share('you')) + '</b>', act: 'share' }) + '</ul>';
  }
  var WHYT = {
    limit: { place: 'Trader Joe’s', amt: 64, b: 'Your card’s limit is $50 a week, and $32 is left.', act: ['Ask Kayla to raise it', 'ask'] },
    funds: { place: 'Trader Joe’s', amt: 64, b: 'Cabin weekend has $40 left.', act: ['Deposit', 'deposit'] },
    place: { place: 'Best Buy', amt: 129, b: 'Cards in Cabin weekend don’t work for shopping.', act: ['Ask Kayla', 'askplace'] },
    frozen: { place: 'Trader Joe’s', amt: 64, b: 'Your card is frozen.', act: ['Unfreeze', 'unfreeze'] },
    pending: { place: 'Trader Joe’s', amt: 64, b: 'Your $50 deposit is still clearing.', act: null }
  };
  function whyRow(k) {
    var w = WHYT[k]; if (!w) { return ''; }
    var act = w.act ? '<button type="button" class="r20-why__a" data-r20="' + w.act[1] + '">' + esc(w.act[0]) + '</button>' : '<p class="r20-why__d">' + gl('clock', 'r20-why__ci') + '<span>Works ' + esc(READY()) + '</span></p>';
    return '<div class="r20-why" id="r20why" role="status"><p class="r20-why__t"><b>Declined at ' + esc(w.place) + ' · ' + money(w.amt) + '</b><span>' + esc(w.b) + '</span></p>' + act + '</div>';
  }
  function pausedRow() {
    return '<div class="r20-why r20-why--ret" id="r20why" role="status"><p class="r20-why__t"><b>Your $50 deposit came back</b><span>Your bank sent it back. Your card is paused until you deposit $50 again.</span></p></div>';
  }
  function decorateCard() {
    var el = cardEl(); if (!el || el._r20) { return; } el._r20 = 1; el.classList.add('r20-csh');
    var body = $('.r19-cshb', el), cw = $('.r19-cw', el), cst = $('#r19cshs', el), cex = $('.r19-cex', el), acts = $('.r19-pf__acts', el), dock = $('.r19-cdock', el);
    if (CS.why) { cw.insertAdjacentHTML('beforebegin', whyRow(CS.why)); }
    if (CS.paused) { cw.insertAdjacentHTML('beforebegin', pausedRow()); }
    if (cst) { cst.hidden = true; cst.classList.add('r20-off'); }
    if (cex) { cex.insertAdjacentHTML('beforebegin', CS.paused ? '<p class="r20-lim__t r20-paused">' + gl('pause', 'r20-pi') + 'Paused until you deposit $50</p>' : limitHTML()); }
    var inw = $('.r19-inw', acts); if (inw) { inw.remove(); }
    acts.insertAdjacentHTML('afterend', shareRow());
    /* Freeze (a, R15's ice) or Lock (b, a padlock closes over the card); the control is Pool's, so R19's own handler never sees it */
    var fb = $('[data-r19="freeze"]', el); if (fb) { fb.setAttribute('data-r20', 'freeze'); fb.removeAttribute('data-r19'); paintFreezeBtn(fb); }
    var pay = $('[data-r19="pay"]', el); if (pay) { pay.setAttribute('data-r20', 'pay'); pay.removeAttribute('data-r19'); }
    if (CS.paused && dock) { dock.innerHTML = sun('Deposit $50', 'redeposit'); cw.classList.add('is-paused'); }
    if (CS.frozen) { setFrozen(true, true); }
    var ttl = $('#r19csht', el); if (ttl) { try { ttl.focus({ preventScroll: true }); } catch (e) {} }
    log('card:' + (CS.why || (CS.paused ? 'paused' : 'plain')) + ':' + PICK.CARD);
  }
  function paintFreezeBtn(fb) {
    fb = fb || $('[data-r20="freeze"]', cardEl()); if (!fb) { return; }
    var lock = PICK.CARD === 'b', on = CS.frozen;
    fb.setAttribute('aria-pressed', String(on)); fb.setAttribute('aria-label', lock ? (on ? 'Unlock card' : 'Lock card') : (on ? 'Unfreeze card' : 'Freeze card'));
    $('.r15-circ', fb).innerHTML = gl(lock ? (on ? 'lock' : 'unlock') : 'snow'); $('.r15-ctl__l', fb).textContent = lock ? (on ? 'Unlock' : 'Lock') : (on ? 'Unfreeze' : 'Freeze');
    var pay = $('[data-r20="pay"]', cardEl()); if (pay) { pay.textContent = on ? (lock ? 'Unlock to pay' : 'Unfreeze to pay') : 'Tap to pay'; }
  }
  /* R15's ice, drawn for this card: frost that starts in the corners and along the edges and creeps in, feathered, with fine crystals; the
     words turn ink as the ice reaches them (R15's lock fix 4). Lock: the card dims and a padlock drops onto it and its shackle closes */
  function setFrozen(on, now) {
    var el = cardEl(); if (!el) { return; } var cw = $('.r19-cw', el); CS.frozen = on; paintFreezeBtn();
    if (PICK.CARD === 'b') { lockCard(cw, on, now); } else { iceCard(cw, on, now); }
    var st = $('#r20lim .r20-lim__s', el); if (st) { st.textContent = on ? (PICK.CARD === 'b' ? 'Locked · your card won’t work until you unlock it' : 'Frozen · your card won’t work until you unfreeze it') : 'Kayla sets this · resets Monday'; }
    hap(on ? 'success' : 'tap'); log((PICK.CARD === 'b' ? 'lock:' : 'freeze:') + on);
  }
  function iceCard(cw, on, now) {
    var face = $('.r18-card', cw); if (!face) { return; }
    var cv = $('.r20-ice', cw);
    /* inside the card, under its words (R15: the words stay on top of the ice and turn ink) */
    if (!cv) { cv = document.createElement('canvas'); cv.className = 'r20-ice'; cv.setAttribute('aria-hidden', 'true'); var cov = $('.r18-card__cov', face); if (cov) { face.insertBefore(cv, cov); } else { face.appendChild(cv); } }
    var W = cw.offsetWidth, H = cw.offsetHeight, dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!cv._T) { cv._T = iceField(W, H); }
    var T = cv._T, k0 = cv._k || 0, k1 = on ? 1 : 0;
    cw.classList.toggle('is-ice', on);
    var draw = function (k) { cv._k = k; paintIce(c, T, W, H, k); face.classList.toggle('r20-inkw', k > 0.55); };
    if (now || calm) { draw(k1); return; }
    tween(on ? 1.3 : 0.7, function (v) { draw(k0 + (k1 - k0) * v); }, null, function (u) { return on ? 1 - Math.pow(1 - u, 2) : u; });
  }
  function iceField(W, H) {
    var seed = 20261229, rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var g = 3, gw = Math.ceil(W / g) + 1, gh = Math.ceil(H / g) + 1, A = new Float32Array(gw * gh), Nz = new Float32Array(gw * gh), NUC = [], max = 0;
    [[0, 0], [W, 0], [0, H], [W, H]].forEach(function (p) { NUC.push([p[0], p[1], 0, 1.5]); });
    [[0, 0, W, 0], [0, H, W, H], [0, 0, 0, H], [W, 0, W, H]].forEach(function (e) { var L = Math.hypot(e[2] - e[0], e[3] - e[1]), q = 14 + rnd() * 18; while (q < L - 14) { var u = q / L; NUC.push([e[0] + (e[2] - e[0]) * u, e[1] + (e[3] - e[1]) * u, 4 + rnd() * 22, 0.7 + rnd() * 0.5]); q += 26 + rnd() * 20; } });
    for (var j = 0; j < gh; j++) { for (var i = 0; i < gw; i++) { var x = i * g, y = j * g, t = 1e9; for (var n = 0; n < NUC.length; n++) { var c = NUC[n], v = Math.hypot(x - c[0], y - c[1]) / c[3] + c[2]; if (v < t) { t = v; } } t += (rnd() - 0.5) * 7; A[j * gw + i] = t; Nz[j * gw + i] = rnd(); if (t > max) { max = t; } } }
    var X2 = []; for (var m = 0; m < 46; m++) { var side = m % 4, s = rnd(), x0 = side === 0 ? s * W : side === 1 ? s * W : side === 2 ? 0 : W, y0 = side === 0 ? 0 : side === 1 ? H : s * H, ang = side === 0 ? Math.PI / 2 : side === 1 ? -Math.PI / 2 : side === 2 ? 0 : Math.PI; ang += (rnd() - 0.5) * 1.3; X2.push([x0, y0, ang, 12 + rnd() * 34, rnd()]); }
    var lo = document.createElement('canvas'); lo.width = gw; lo.height = gh;
    return { A: A, N: Nz, gw: gw, gh: gh, g: g, max: max, X: X2, lo: lo, lc: lo.getContext('2d'), img: lo.getContext('2d').createImageData(gw, gh) };
  }
  function paintIce(c, T, W, H, k) {
    c.clearRect(0, 0, W, H); if (k <= 0.001) { return; }
    /* the frost: a low-resolution alpha field (arrival time against the moving front, a fine mottle), scaled up smooth */
    var front = T.max * k * 1.05, feather = 26, px = T.img.data;
    for (var q = 0, n = T.gw * T.gh; q < n; q++) { var a = cl((front - T.A[q]) / feather, 0, 1), m = 0.64 + 0.12 * T.N[q]; px[q * 4] = 240; px[q * 4 + 1] = 248; px[q * 4 + 2] = 255; px[q * 4 + 3] = Math.round(a * m * 255); }
    T.lc.putImageData(T.img, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(T.lo, 0, 0, T.gw * T.g, T.gh * T.g);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 0.9; c.lineCap = 'round';
    T.X.forEach(function (x) { var L = x[3] * cl(k * 1.4 - x[4] * 0.4, 0, 1); if (L < 2) { return; } var ex = x[0] + Math.cos(x[2]) * L, ey = x[1] + Math.sin(x[2]) * L; c.beginPath(); c.moveTo(x[0], x[1]); c.lineTo(ex, ey);
      for (var b = 1; b < 4; b++) { var f = b / 4, bx = x[0] + (ex - x[0]) * f, by = x[1] + (ey - x[1]) * f, bl = L * 0.32 * (1 - f); c.moveTo(bx, by); c.lineTo(bx + Math.cos(x[2] + 0.75) * bl, by + Math.sin(x[2] + 0.75) * bl); c.moveTo(bx, by); c.lineTo(bx + Math.cos(x[2] - 0.75) * bl, by + Math.sin(x[2] - 0.75) * bl); }
      c.stroke(); });
  }
  function lockCard(cw, on, now) {
    var lk = $('.r20-lk', cw);
    if (!lk) { lk = document.createElement('span'); lk.className = 'r20-lk'; lk.setAttribute('aria-hidden', 'true'); lk.innerHTML = '<svg viewBox="0 0 64 64"><path class="r20-lk__s" d="M21 30V22a11 11 0 0 1 22 0v8"/><rect x="14" y="29" width="36" height="27" rx="7"/><circle cx="32" cy="41" r="3.2"/><path d="M32 43.5v4.5"/></svg>'; cw.appendChild(lk); }
    cw.classList.toggle('is-locked', on);
    if (now || calm) { lk.classList.toggle('is-on', on); lk.classList.toggle('is-shut', on); return; }
    if (on) { lk.classList.add('is-on'); wait(260, function () { if (CS.frozen) { lk.classList.add('is-shut'); hap('thump'); } }); }
    else { lk.classList.remove('is-shut'); wait(200, function () { if (!CS.frozen) { lk.classList.remove('is-on'); } }); }
  }

  /* ---------- 2 · DECLINE: the Lock Screen first (private: only on your phone), then the card screen ---------- */
  var LS = null;
  var NOTE = {
    limit: ['Declined at Trader Joe’s · $64', 'Your card’s limit is $50 a week. Ask Kayla to raise it.'],
    funds: ['Declined at Trader Joe’s · $64', 'Cabin weekend has $40 left. Deposit to cover it.'],
    place: ['Declined at Best Buy · $129', 'Cards in Cabin weekend don’t work for shopping. Ask Kayla.'],
    frozen: ['Declined at Trader Joe’s · $64', 'Your card is frozen. Unfreeze it to pay.'],
    pending: ['Declined at Trader Joe’s · $64', 'Your $50 deposit is still clearing. Your card works ' + 'READY' + '.'],
    ending: ['Cabin weekend is ending', 'Kayla ended it. See your recap and choose what happens to your $85.'],
    returned: ['Your $50 deposit came back', 'Your bank sent it back. Your card is paused until you deposit $50 again.']
  };
  function lockScreen(kind, onOpen) {
    var app = $('#app'), n = NOTE[kind]; if (!n) { return; }
    var now = new Date(Date.now()), t = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, ''), d = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    var el = document.createElement('div'); el.className = 'r20-ls'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Lock Screen (example)');
    el.innerHTML = '<span class="r20-ls__bg" aria-hidden="true"></span><div class="r20-ls__top"><span class="r20-ls__lk" aria-hidden="true">' + gl('lock') + '</span><p class="r20-ls__d">' + esc(d) + '</p><p class="r20-ls__t">' + esc(t) + '</p></div>' +
      '<button type="button" class="r17-ban r20-nb" data-r20="lsopen" aria-label="Notification from Pool: ' + esc(n[0]) + '. ' + esc(n[1].replace('READY', READY())) + '"><span class="r17-ban__h"><img class="r17-ban__ic" src="img/pool-icon-180.png" alt=""><span>Pool</span><span class="r17-ban__t">now</span></span><b class="r17-ban__ti">' + esc(n[0]) + '</b><p class="r17-ban__b">' + esc(n[1].replace('READY', READY())) + '</p></button>' +
      '<p class="r20-ls__ex">Example · only on your phone</p><div class="r20-ls__foot" aria-hidden="true"><span class="r20-ls__c"></span><span class="r20-ls__c"></span></div><span class="r20-ls__hi" aria-hidden="true"></span>';
    app.appendChild(el); LS = { el: el, open: onOpen, kind: kind };
    var nb = $('.r20-nb', el);
    if (!calm) { nb.style.transform = 'translateY(-24px) scale(.96)'; nb.style.opacity = '0'; wait(500, function () { tween(0.36, function (v) { nb.style.opacity = String(v); nb.style.transform = 'translateY(' + (-24 * (1 - v)).toFixed(1) + 'px) scale(' + (0.96 + 0.04 * v).toFixed(3) + ')'; }, function () { nb.style.transform = ''; nb.style.opacity = ''; hap('tap'); }); }); }
    log('lock:' + kind);
  }
  function lsOpen() {
    if (!LS) { return; } var L = LS; LS = null; hap('tap'); log('lock:open:' + L.kind);
    var el = L.el, go = function () { if (L.open) { L.open(); } };
    if (calm) { el.remove(); go(); return; }
    go(); el.classList.add('is-out'); tween(0.34, function (v) { el.style.transform = 'translateY(' + (-100 * v).toFixed(2) + '%)'; }, function () { el.remove(); });
  }

  /* the ask, written for you in the Pool's chat (one tap sends it); Kayla raises it from her phone */
  var ASKT = { limit: 'Can you raise my card to $100 a week? Trader Joe’s is $64 and it got declined.', place: 'Can you turn on Shopping for my card? Best Buy got declined, $129 for the speaker.' };
  function askArea(on) {
    var comp = $('#bcomp'), inp = $('#bin'), f = comp && $('[data-bform]', comp); if (!inp) { return null; }
    var ta = $('#r20askin', comp);
    if (!on) { if (ta) { ta.remove(); } inp.hidden = false; comp.classList.remove('r20-tall', 'r20-asking'); return null; }
    if (!ta) {
      ta = document.createElement('textarea'); ta.id = 'r20askin'; ta.className = 'r20-askin'; ta.rows = 1; ta.setAttribute('aria-label', inp.getAttribute('aria-label') || 'Message'); ta.setAttribute('enterkeyhint', 'send');
      inp.insertAdjacentElement('afterend', ta); inp.hidden = true; comp.classList.add('r20-tall');
      ta.addEventListener('input', function () { inp.value = ta.value; f.classList.toggle('has-text', !!ta.value.trim()); fitArea(ta); });
    }
    return ta;
  }
  function fitArea(ta) { ta.style.height = 'auto'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; }
  function writeAsk(kind, auto) {
    var comp = $('#bcomp'), inp = $('#bin'), f = comp && $('[data-bform]', comp); if (!inp) { return; }
    var ta = askArea(true), txt = ASKT[kind] || ASKT.limit, i = 0; ta.value = ''; inp.value = ''; f.classList.remove('has-text'); comp.classList.add('r20-asking'); log('ask:write:' + kind);
    var step = function () {
      if (!ta.isConnected) { return; }
      i = Math.min(txt.length, i + (calm ? txt.length : 2)); ta.value = inp.value = txt.slice(0, i); f.classList.toggle('has-text', i > 0); fitArea(ta);
      if (i < txt.length) { wait(16, step); } else { comp.classList.remove('r20-asking'); log('ask:written'); if (auto) { wait(900, function () { f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true })); }); } }
    };
    wait(calm ? 0 : 300, step);
  }
  function goAsk(kind) {
    closeAll(function () { if (!onPool()) { return; } var sc = $('#bscroll'); if (sc) { sc.scrollTop = sc.scrollHeight; } writeAsk(kind); ASKING = kind; });
  }
  var ASKING = '';
  /* after you send it: Kayla's answer, as she'd see it land (an example, 1.6s later): she raised it */
  function afterAsk() {
    askArea(false);
    var k = ASKING; ASKING = ''; if (!k) { return; }
    wait(calm ? 0 : 1600, function () {
      if (k === 'place') { chatLine('Kayla turned on Shopping for your card', KAY()); } else { LIM.mine = { amt: 100, per: 'week' }; chatLine('Kayla raised your card to $100 a week', KAY()); }
      hap('success'); R18.toast(k === 'place' ? 'Shopping is on for your card' : 'Your card can spend $100 a week');
    });
  }
  /* Kayla's phone: Jordan's ask, and the locked hold-to-approve glass under it */
  function approveHTML() {
    return '<div class="b-row r20-askrow" data-who="maya" data-g="0"><div class="r20-ask" id="r20ask"><p class="r20-ask__t"><b>Raise Jordan’s card to $100 a week?</b><span>Now $50 a week · declined at Trader Joe’s, $64</span></p>' +
      '<button type="button" class="r20-hold" id="r20hold" aria-label="Hold to raise Jordan’s card to $100 a week"><span class="b-glass">' + K.icon('check', 'b-glass__k') + '</span><span class="b-hold__t"><b id="r20holdl">Hold to raise it</b><span class="b-ap__s">Only you can change limits</span></span></button></div></div>';
  }
  function setupApprove() {
    var l = X.chatList('cabin');
    l.push({ k: 'msg', who: 'maya', t: ASKT.limit });
    l.push({ k: 'html', h: approveHTML() });
    rerender(); wait(50, wireApprove);
  }
  function wireApprove() {
    var btn = $('#r20hold'); if (!btn || btn._w) { return; } btn._w = 1;
    var gla = $('.b-glass', btn), F = null, p = 0, down = false, run = false, lastT = 0, done = false, REST = 14;
    var pc = (D.r8 && D.r8.colour && D.r8.colour.cabin && D.r8.colour.cabin.c) || '#86CBEB';
    var mk = function () { if (!F) { F = btn._F = KT.Fluid(gla, { color: pc, deep: '#4C98BE', line: 'rgba(255,255,255,.75)', lineW: 1.2, head: 0, c: 160, damp: 1.4, tiltK: 0.45, depth: REST, rate: 12, men: 0, swell: 1, swellS: 0.7 }); } };
    mk();
    var fin = function () {
      if (done) { return; } done = true; KT.thump(); btn.classList.add('is-done'); btn.setAttribute('aria-label', 'You raised it'); if (F) { F.depth(80, 12); }
      $('#r20holdl').textContent = 'Raised to $100 a week'; log('approve:done');
      wait(calm ? 0 : 700, function () { chatLine('You raised Jordan’s card to $100 a week', 'you'); hap('success'); });
    };
    var loop = function () {
      if (run) { return; } run = true;
      KT.anim(function (dt) {
        if (!btn.isConnected) { run = false; return false; }
        p = cl(p + (down ? dt / 1.0 : -dt / 0.45), 0, 1); F.depth(REST + p * (gla.offsetHeight + 4 - REST), down ? 10 : 14);
        var nw = Date.now(); if (down && nw - lastT > 160 - 130 * p) { KT.tick(); lastT = nw; }
        if (p >= 1) { run = false; fin(); return false; } if (!down && p <= 0) { run = false; return false; } return true;
      });
    };
    btn.addEventListener('pointerdown', function (e) { if (done) { return; } e.preventDefault(); down = true; btn.classList.add('is-down'); try { btn.setPointerCapture(e.pointerId); } catch (er) {} loop(); log('approve:hold'); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { btn.addEventListener(ev, function () { if (down) { down = false; btn.classList.remove('is-down'); } }); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !done) { e.preventDefault(); fin(); } });
  }

  /* ---------- 3 · SHARE and WITHDRAW (Cash App's Cash Out) ---------- */
  function openShare() {
    var my = share('you'), p = pct('you');
    sheet({ id: 'r20sht', cls: 'r20-shsh', html: topHTML('shx', 'close', 'Close') +
      '<div class="r18-sbody"><h1 class="r18-np__h" id="r20sht">Your share</h1><p class="k-money r20-big">' + money(my) + '</p>' +
      '<p class="r20-lede">What’s left comes back the way it came in. You deposited ' + p + '% of this Pool, so ' + p + '% of what’s left is yours.</p>' +
      '<ul class="r18-set r20-set r20-sum">' + row({ l: 'You deposited', v: money(DEP.you) + ' of ' + money(depTotal()) }) + row({ l: 'Left in Cabin weekend', v: money(S.bal.cabin) }) + row({ l: 'Your ' + p + '%', v: '<b>' + money(my) + '</b>' }) + '</ul>' +
      '<p class="r18-note r20-note">Example. It changes as the Pool spends.</p></div>' +
      '<div class="r15-dock r20-dock">' + sun('Withdraw', 'withdraw') + '</div>' });
  }
  var WD = null;
  function openWithdraw(o) {
    o = o || {}; var max = o.max || share('you');
    WD = { v: o.v ? String(o.v) : '', max: max, leave: !!o.leave, done: o.done };
    WD.sh = sheet({ id: 'r20wdt', cls: 'r18-gosh r18-amsh r20-wdsh', html: topHTML('wdx', 'close', 'Close') +
      '<div class="r18-sbody r18-goal"><h1 class="r18-np__h r18-goal__h" id="r20wdt">Withdraw</h1><p class="k-money r18-goal__v" id="r20wdv" aria-live="polite">$0</p><p class="r20-wdmax" id="r20wdm">Up to ' + money(max) + ', your share</p>' +
      '<div class="p8-keys r18-keys">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map(function (k) {
        return k === '' ? '<span aria-hidden="true"></span>' : '<button type="button" class="p8-key" data-r20="wkey" data-k="' + k + '"' + (k === 'del' ? ' aria-label="Delete"' : '') + '>' + (k === 'del' ? K.icon('delete') : k) + '</button>';
      }).join('') + '</div><ul class="r18-set r20-set r20-to">' + row({ lead: '<span class="r20-bk" aria-hidden="true">EB</span>', l: 'To', v: esc(BANK) }) + '</ul>' + sun('Review', 'wreview', ' id="r20wgo"') + '</div>', onClose: function () { WD = null; } });
    paintWD(); log('withdraw:keys');
  }
  function paintWD() {
    if (!WD) { return; } var v = $('#r20wdv', WD.sh.el), n = +WD.v || 0, over = n > WD.max; v.textContent = money(n); v.classList.toggle('is-0', !n);
    var m = $('#r20wdm', WD.sh.el); m.textContent = over ? 'Your share is ' + money(WD.max) + '. That’s the most you can withdraw.' : 'Up to ' + money(WD.max) + ', your share'; m.classList.toggle('is-over', over);
    $('#r20wgo', WD.sh.el).disabled = !n || over || n <= FEE;
  }
  function wKey(k) {
    if (!WD) { return; } if (k === 'del') { WD.v = WD.v.slice(0, -1); } else if (WD.v.length < 4 && !(WD.v === '' && k === '0')) { WD.v += k; }
    var over = (+WD.v || 0) > WD.max; hap(over ? 'tap' : 'tick'); paintWD();
    if (over && !calm) { var v = $('#r20wdv', WD.sh.el); v.classList.remove('is-shake'); void v.offsetWidth; v.classList.add('is-shake'); }
  }
  function arrives() { return READY(); }
  function confirmHTML(n, leave, solo) {
    return topHTML('wcx', leave || solo ? 'close' : 'back', leave || solo ? 'Close' : 'Back') +
      '<div class="r18-sbody"><h1 class="r18-np__h" id="r20wct">' + (leave ? 'Withdraw ' + money(n) + ' and leave' : 'Withdraw ' + money(n)) + '</h1>' +
      '<ul class="r18-set r20-set r20-rcpt">' + row({ l: 'From', v: 'Cabin weekend' }) + row({ l: 'To', v: esc(BANK) }) + row({ l: 'Amount', v: cents(n) }) + row({ l: 'Fee', v: cents(FEE) }) +
        row({ l: '<b>You’ll receive</b>', v: '<b class="r20-get">' + cents(n - FEE) + '</b>' }) + row({ l: 'Arrives by', v: esc(arrives()) }) + '</ul>' +
      '<p class="r18-note r20-note">The arrival date is an example until we test it with our card partner. Money only goes to your own bank.</p></div>' +
      '<div class="r15-dock r20-dock">' + sun('Withdraw ' + money(n), 'wgo', ' data-n="' + n + '"') + '</div>';
  }
  var WC = null;
  function openConfirm(n, leave) { var solo = !K15().top(); WC = { n: n, leave: !!leave, sh: sheet({ id: 'r20wct', cls: 'r20-wcsh', html: confirmHTML(n, leave, solo), onClose: function () { WC = null; } }) }; log('withdraw:confirm:' + n); }
  function faceIdThen(host, then) {
    var o = document.createElement('div'); o.className = 'r19-fidhud r20-fid'; o.innerHTML = '<span class="r19-fid__g">' + gl('faceid') + '</span><p>Face ID</p>'; host.appendChild(o); log('faceid:scan');
    wait(calm ? 0 : 900, function () { o.classList.add('is-ok'); $('.r19-fid__g', o).innerHTML = gl('check'); hap('success'); wait(calm ? 0 : 450, function () { o.remove(); then(); }); });
  }
  function doWithdraw(n) {
    var W = WC; if (!W) { return; }
    faceIdThen(W.sh.el, function () {
      var b = $('.r18-sbody', W.sh.el), d = $('.r20-dock', W.sh.el);
      b.innerHTML = '<div class="r20-done"><span class="r20-done__c" aria-hidden="true">' + gl('check') + '</span><h1 class="r18-np__h" id="r20wdone" tabindex="-1">On its way</h1><p class="r20-lede">' + cents(n - FEE) + ' arrives in ' + esc(BANK) + ' by ' + esc(arrives()) + '.</p>' +
        (W.leave ? '<p class="r20-lede">Your card is closed and off Apple Wallet. Thanks for being in Cabin weekend.</p>' : '') + '<p class="r18-note r20-note">Example</p></div>';
      d.innerHTML = sun('Done', W.leave ? 'leftdone' : 'wdone', ' data-n="' + n + '"');
      var tc = $('.r20-top .r15-circ', W.sh.el); if (tc) { tc.setAttribute('data-r20', W.leave ? 'leftdone' : 'wdone'); tc.setAttribute('data-n', String(n)); tc.setAttribute('aria-label', 'Close'); tc.innerHTML = gl('close'); }
      var t = $('#r20wdone'); if (t) { t.focus({ preventScroll: true }); } log('withdraw:done:' + n);
    });
  }
  function afterWithdraw(n) {
    closeAll(function () {
      if (!onPool()) { return; }
      wait(calm ? 0 : 200, function () { setTotal(S.bal.cabin - n); DEP.you = Math.max(0, DEP.you - Math.round(n * depTotal() / Math.max(1, S.bal.cabin + n))); wait(calm ? 0 : 350, function () { chatLine('You withdrew ' + money(n), 'you'); }); });
    });
  }

  /* ---------- 4 · LEAVE ---------- */
  function openLeave() {
    var my = share('you');
    if (ORG) {
      sheet({ id: 'r20lvt', cls: 'r20-lvsh', html: topHTML('lvx', 'close', 'Close') +
        '<div class="r18-sbody"><h1 class="r18-np__h" id="r20lvt">Hand Cabin weekend to someone first</h1><p class="r20-lede">Someone has to organise it. They set what cards can spend and can end it.</p>' +
        '<ul class="r18-set r20-set r20-hand">' + ['maya', 'leo', 'sam', 'jo', 'ana'].map(function (id) { return '<li><button type="button" class="r18-set__r r20-prow" role="radio" aria-checked="false" data-r20="handto" data-id="' + id + '">' + faceImg(id, 'r20-pf') + '<span class="r18-set__t"><span>' + esc(nm(id)) + '</span></span><span class="r20-radio" aria-hidden="true"></span></button></li>'; }).join('') + '</ul></div>' +
        '<div class="r15-dock r20-dock">' + sun('Continue', 'handgo', ' disabled id="r20handgo"') + '</div>' });
      return;
    }
    sheet({ id: 'r20lvt', cls: 'r20-lvsh', html: topHTML('lvx', 'close', 'Close') +
      '<div class="r18-sbody"><h1 class="r18-np__h" id="r20lvt">Leave Cabin weekend?</h1><p class="r20-lede">Your share is ' + money(my) + '. Withdraw it to your bank, or leave it for the group. Your card closes and comes off Apple Wallet.</p>' +
      '<ul class="r18-set r20-set r20-rcpt">' + row({ l: 'Your share', v: cents(my) }) + row({ l: 'Fee', v: cents(FEE) }) + row({ l: '<b>You’ll receive</b>', v: '<b class="r20-get">' + cents(my - FEE) + '</b>' }) + '</ul></div>' +
      '<div class="r15-dock r20-dock r20-dock--2">' + sun('Withdraw ' + money(my), 'lvwd', ' data-n="' + my + '"') + quiet('Leave it for the group', 'lvgift') + '</div>' });
  }
  var HAND = null;
  function leaveNow(gift) {
    closeAll(function () {
      var p = D.pool('cabin'); if (gift) { log('leave:gift'); }
      dropPool('cabin');
      window.P8.go('home'); wait(calm ? 0 : 300, function () { X.renderHome(); R18.toast('You left Cabin weekend', true); });
    });
  }

  /* ---------- 5 · ENDING: Kayla ends it, everyone gets the recap and makes one choice ---------- */
  function openEnd() {
    sheet({ id: 'r20ent', cls: 'r20-ensh', html: topHTML('enx', 'close', 'Close') +
      '<div class="r18-sbody"><h1 class="r18-np__h" id="r20ent">End Cabin weekend?</h1><p class="r20-lede">Everyone gets a recap of the weekend. Then each of you chooses: keep your share for your next Pool, or withdraw it. Cards stop working when it ends.</p>' +
      '<ul class="r18-set r20-set r20-sum">' + row({ l: 'Left in the Pool', v: money(S.bal.cabin) }) + row({ l: 'Your share', v: money(share('you')) }) + '</ul></div>' +
      '<div class="r15-dock r20-dock r20-dock--2">' + sun('End Cabin weekend', 'endgo') + quiet('Not now', 'enx') + '</div>' });
  }
  function ended() {
    closeAll(function () { chatLine('You ended Cabin weekend. Everyone has their recap.', 'you'); hap('success'); });
  }
  var PH = ['../img/r8/trail.webp', '../img/laugh.webp', '../img/peace.webp', '../img/r8/jam.webp', '../img/flash.webp', '../img/r8/games.webp'];
  var RC = null;
  function recapNums() { return '<p class="r20-rc__n"><b>$140</b> spent together · <b>14</b> moments · <b>6</b> of you</p>'; }
  function choiceHTML() {
    var my = share('you');
    return '<div class="r20-rc__ch">' + sun('Keep ' + money(my) + ' for our next Pool', 'rckeep') + quiet('Withdraw ' + money(my), 'rcwd', ' data-n="' + my + '"') +
      '<p class="r20-rc__fine">Keeping is free, and it waits in Next plan. Withdrawing costs $3.00, so you’d receive ' + cents(my - FEE) + '.</p></div>';
  }
  function rcTop() {
    return '<div class="r20-rc__top"><button type="button" class="r15-circ r20-rc__x" data-r20="rcx" aria-label="Close the recap">' + gl('close') + '</button><span class="r20-rc__acts"><button type="button" class="r15-circ" data-r20="rcsave" aria-label="Save as a picture">' + gl('save') + '</button><button type="button" class="r15-circ" data-r20="rcshare" aria-label="Share">' + gl('share') + '</button></span></div>';
  }
  function openRecap(opt) {
    closeRecap(true);
    var app = $('#app'), el = document.createElement('div'); el.className = 'r20-rc r20-rc--' + opt; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cabin weekend, your recap');
    app.appendChild(el); RC = { el: el, opt: opt, t: 0 }; log('recap:' + opt);
    if (opt === '2') { storyRecap(el); } else if (opt === '3') { pileRecap(el); } else { drainRecap(el); }
  }
  function closeRecap(now) { if (!RC) { return; } var el = RC.el; RC.dead = true; RC = null; if (now || calm) { el.remove(); return; } el.classList.add('is-out'); wait(260, function () { el.remove(); }); }
  /* option 1: the Pool's water with the weekend's photos in it; it drains, the photos float up and settle, and the empty Pool stays still
     under the line, your faces and the choice */
  function drainRecap(el) {
    /* the whole screen is the Pool's water at first, the photos in it; it drains to the bottom edge and the photos rise into the space above
       the line, the faces and the choice */
    el.innerHTML = rcTop() + '<div class="r20-rc__stage r20-rc__stage--full" id="r20rcst"><div class="r20-rc__sea" id="r20rcsea"></div></div>' +
      '<div class="r20-rc__foot r20-rc__foot--over"><h1 class="r18-np__h r20-rc__h" id="r20rch" tabindex="-1">Cabin weekend</h1>' + recapNums() + facesRow(everyone(), 'r20-faces--rc') + choiceHTML() + '</div>';
    var st = $('#r20rcst', el), hostW = $('#r20rcsea', el), foot = $('.r20-rc__foot', el), W = el.offsetWidth || 390, H = st.offsetHeight || 844;
    var top0 = ($('.r20-rc__top', el).getBoundingClientRect().bottom - el.getBoundingClientRect().top) + 8, room = Math.max(160, foot.offsetTop - top0 - 12);
    var F = KT.Fluid(hostW, { cls: 'r20-rc__fl', color: '#86CBEB', deep: '#4C98BE', line: 'rgba(255,255,255,.7)', lineW: 1.4, c: 300, damp: 1.1, tiltK: 0.3, depth: H * 0.8, swell: 2.2, swellS: 0.5 });
    var sp = [[0.26, 0.36, -6], [0.72, 0.3, 5], [0.5, 0.56, -2], [0.2, 0.72, 7], [0.78, 0.66, -5], [0.48, 0.86, 3]];
    var end = [[0.24, 0.22, -7], [0.53, 0.16, 3], [0.8, 0.3, 8], [0.3, 0.74, 4], [0.72, 0.8, -6], [0.5, 0.5, -1]];
    var pw = Math.round(Math.min(W, 430) * (room < 330 ? 0.25 : 0.3)), ph = pw * 1.25, it = PH.map(function (src, i) {
      var d = document.createElement('div'); d.className = 'r20-print'; d.style.width = pw + 'px'; d.innerHTML = '<img src="' + src + '" alt="" draggable="false">'; st.appendChild(d);
      return { el: d, x: sp[i][0] * W, y: sp[i][1] * H, r: sp[i][2], ex: end[i][0] * W, ey: top0 + ph * 0.5 + end[i][1] * Math.max(0, room - ph), er: end[i][2], ph: i * 1.3 };
    });
    foot.style.opacity = '0';
    var t = 0, drained = false, settle = 0;
    var place = function (o, k, bob) { var x = o.x + (o.ex - o.x) * k, y = o.y + (o.ey - o.y) * k + bob, r = o.r + (o.er - o.r) * k; o.el.style.transform = 'translate(' + (x - pw / 2).toFixed(1) + 'px,' + (y - ph / 2).toFixed(1) + 'px) rotate(' + r.toFixed(2) + 'deg)'; };
    var last = function () { F.depth(0, 99); it.forEach(function (o) { place(o, 1, 0); }); foot.style.opacity = ''; foot.classList.add('is-in'); log('recap:still'); };
    if (calm) { last(); return; }
    KT.anim(function (dt) {
      if (!RC || RC.el !== el) { return false; } t += dt;
      var k = cl((t - 1.2) / 2.6, 0, 1), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (t > 1.2 && !drained) { drained = true; F.depth(0, 1.1); hap('tap'); log('recap:drain'); }
      it.forEach(function (o) { place(o, e, (1 - e) * Math.sin(t * 1.6 + o.ph) * 4); });
      if (k >= 1) { settle += dt; if (settle > 0.2 && foot.style.opacity === '0') { foot.style.opacity = ''; foot.classList.add('is-in'); hap('success'); log('recap:still'); } if (settle > 1) { return false; } }
      return true;
    });
  }
  /* option 2: story pages you tap through (Instagram's stories, Spotify Wrapped): a progress bar, tap right for next, left for back */
  var PAGES2 = [
    function () { return '<div class="r20-pg r20-pg--cover"><img class="r20-pg__ph" src="' + PH[0] + '" alt="" draggable="false"><div class="r20-pg__ov"><p class="r20-pg__k">Your recap</p><h1 class="r20-pg__h" id="r20rch" tabindex="-1">Cabin weekend</h1><p class="r20-pg__s">Dec 18 to 21 · 6 of you · Example</p></div></div>'; },
    function () { return '<div class="r20-pg"><h2 class="r20-pg__h2">14 moments</h2><div class="r20-pg__grid">' + PH.map(function (s) { return '<img src="' + s + '" alt="" draggable="false">'; }).join('') + '</div></div>'; },
    function () { return '<div class="r20-pg"><h2 class="r20-pg__h2">$140 spent together</h2><ul class="r20-pg__list">' + [['maya', 'Gas · Shell', 52], ['leo', 'Groceries · Costco', 70], ['you', 'Coffee · Blue Bottle', 18]].map(function (r) { return '<li>' + faceImg(r[0], 'r20-pf') + '<span>' + esc(r[1]) + '</span><b class="k-money">' + money(r[2]) + '</b></li>'; }).join('') + '</ul></div>'; },
    function () { return '<div class="r20-pg"><h2 class="r20-pg__h2">6 of you</h2><div class="r20-pg__faces">' + everyone().map(function (id) { return '<span>' + faceImg(id, 'r20-pgf') + '<b>' + esc(id === 'you' ? 'You' : nm(id)) + '</b></span>'; }).join('') + '</div><p class="r20-pg__s">Kayla organised it</p></div>'; },
    function () { return '<div class="r20-pg r20-pg--end"><div class="r20-pg__pile" aria-hidden="true">' + PH.slice(0, 3).map(function (s2, j) { return '<span class="r20-print r20-print--s" style="--r:' + [-8, 4, 10][j] + 'deg;--x:' + [-64, 0, 64][j] + 'px"><img src="' + s2 + '" alt="" draggable="false"></span>'; }).join('') + '</div>' + facesRow(everyone(), 'r20-faces--rc') + '<h2 class="r20-pg__h2">What’s next for your ' + money(share('you')) + '?</h2>' + recapNums() + choiceHTML() + '</div>'; }
  ];
  function storyRecap(el) {
    RC.page = 0;
    el.innerHTML = '<div class="r20-bars" aria-hidden="true">' + PAGES2.map(function () { return '<span><i></i></span>'; }).join('') + '</div>' + rcTop() + '<div class="r20-rc__sea2" id="r20sea2" aria-hidden="true"></div><div class="r20-pgs" id="r20pgs"></div>' +
      '<button type="button" class="r20-tap r20-tap--l" data-r20="pgprev" aria-label="Back"></button><button type="button" class="r20-tap r20-tap--r" data-r20="pgnext" aria-label="Next"></button>';
    var sh = $('#r20sea2', el); RC.F = KT.Fluid(sh, { cls: 'r20-rc__fl', color: '#86CBEB', deep: '#4C98BE', line: 'rgba(255,255,255,.7)', lineW: 1.4, c: 300, damp: 1.1, tiltK: 0.3, depth: 0, swell: 2, swellS: 0.5 });
    showPage(0);
    KT.anim(function (dt) {
      if (!RC || RC.el !== el) { return false; } if (calm) { return false; }
      if (!RC.hold && RC.page < PAGES2.length - 1) { RC.t += dt / 4.2; if (RC.t >= 1) { showPage(RC.page + 1); } }
      var b = $$('.r20-bars i', el)[RC.page]; if (b) { b.style.transform = 'scaleX(' + (RC.page === PAGES2.length - 1 ? 1 : cl(RC.t, 0, 1)).toFixed(3) + ')'; }
      return true;
    });
    el.addEventListener('pointerdown', function (e) { if (RC && !e.target.closest('.r20-rc__top, .r20-rc__ch')) { RC.hold = true; } });
    ['pointerup', 'pointercancel'].forEach(function (k) { el.addEventListener(k, function () { if (RC) { RC.hold = false; } }); });
  }
  function showPage(i) {
    if (!RC) { return; } var el = RC.el; i = cl(i, 0, PAGES2.length - 1); RC.page = i; RC.t = 0;
    $('#r20pgs', el).innerHTML = PAGES2[i]();
    $$('.r20-bars i', el).forEach(function (b, j) { b.style.transform = 'scaleX(' + (j < i ? 1 : j === i && (calm || i === PAGES2.length - 1) ? 1 : 0) + ')'; });
    el.classList.toggle('is-last', i === PAGES2.length - 1); el.classList.toggle('is-cover', i === 0);
    if (RC.F) { RC.F.depth(i === 0 || i === PAGES2.length - 1 ? 0 : 64 + i * 22, calm ? 99 : 1.6); }
    $$('.r20-tap', el).forEach(function (b) { b.hidden = i === PAGES2.length - 1 && b.classList.contains('r20-tap--r'); });
    hap('tick'); log('story:' + i);
  }
  /* option 3: the weekend's photos in a pile you play with (the invite's locked physics: drag lifts one, a flick skims it, it bumps the
     edge with a tick and settles back), the numbers, your faces and the choice under it */
  function pileRecap(el) {
    el.innerHTML = rcTop() + '<div class="r20-rc__stage r20-pile" id="r20pile"></div><div class="r20-rc__foot is-in"><h1 class="r18-np__h r20-rc__h" id="r20rch" tabindex="-1">Cabin weekend</h1>' + recapNums() + facesRow(everyone(), 'r20-faces--rc') + choiceHTML() + '</div>';
    var st = $('#r20pile', el), W = st.offsetWidth || 390, H = st.offsetHeight || 360, pw = Math.round(Math.min(W, 430) * 0.42);
    var home = [[0.5, 0.52, -4], [0.32, 0.44, -11], [0.68, 0.42, 9], [0.4, 0.6, 6], [0.62, 0.62, -7], [0.5, 0.4, 2]];
    var it = PH.map(function (src, i) {
      var d = document.createElement('div'); d.className = 'r20-print r20-print--p'; d.style.width = pw + 'px'; d.innerHTML = '<img src="' + src + '" alt="" draggable="false">'; st.appendChild(d);
      return { el: d, hx: home[i][0] * W, hy: home[i][1] * H, r: home[i][2], x: home[i][0] * W, y: home[i][1] * H - (calm ? 0 : 260 + i * 40), vx: 0, vy: 0, rt: 0, mode: 'in', z: i, t0: i * 0.08 };
    });
    var hw = pw / 2, hh = pw * 0.62, drag = null, t = 0, zTop = 10;
    var put = function (o) { o.el.style.transform = 'translate(' + (o.x - hw).toFixed(1) + 'px,' + (o.y - hh).toFixed(1) + 'px) rotate(' + (o.r + o.rt).toFixed(2) + 'deg)' + (o.mode === 'drag' ? ' scale(1.04)' : ''); };
    it.forEach(function (o) {
      o.el.addEventListener('pointerdown', function (e) {
        e.preventDefault(); try { o.el.setPointerCapture(e.pointerId); } catch (er) {}
        o.mode = 'drag'; o.vx = 0; o.vy = 0; o.el.style.zIndex = String(++zTop); o.el.classList.add('is-lift'); drag = { o: o, dx: e.clientX - o.x, dy: e.clientY - o.y, lx: e.clientX, ly: e.clientY, lt: performance.now() }; hap('tap'); log('pile:lift');
      });
      o.el.addEventListener('pointermove', function (e) {
        if (!drag || drag.o !== o) { return; } var now = performance.now(), dt = Math.max(1, now - drag.lt) / 1000;
        o.vx += ((e.clientX - drag.lx) / dt - o.vx) * 0.5; o.vy += ((e.clientY - drag.ly) / dt - o.vy) * 0.5; drag.lx = e.clientX; drag.ly = e.clientY; drag.lt = now;
        o.x = e.clientX - drag.dx; o.y = e.clientY - drag.dy; o.rt += (cl(o.vx * 0.012, -6, 6) - o.rt) * 0.3; put(o);
      });
      var up = function () { if (!drag || drag.o !== o) { return; } drag = null; o.el.classList.remove('is-lift'); var sp = Math.hypot(o.vx, o.vy); o.mode = sp > 520 && !calm ? 'skim' : 'back'; o.vx = cl(o.vx, -1500, 1500); o.vy = cl(o.vy, -1500, 1500); log('pile:' + o.mode); };
      o.el.addEventListener('pointerup', up); o.el.addEventListener('pointercancel', up);
    });
    if (calm) { it.forEach(function (o) { o.mode = 'rest'; put(o); }); return; }
    KT.anim(function (dt) {
      if (!RC || RC.el !== el) { return false; } t += dt; var T = KT.T, gx = T && T.on ? cl(T.g || 0, -30, 30) : 0;
      it.forEach(function (o) {
        if (o.mode === 'in') { if (t < o.t0) { put(o); return; } o.vy += 2400 * dt; o.y += o.vy * dt; if (o.y >= o.hy) { o.y = o.hy; o.vy = 0; o.mode = 'rest'; hap('tick'); } put(o); return; }
        if (o.mode === 'drag') { return; }
        if (o.mode === 'skim') {
          o.x += o.vx * dt; o.y += o.vy * dt; var fx = Math.exp(-2.6 * dt); o.vx *= fx; o.vy *= fx; o.rt *= fx;
          if (o.x - hw < 0) { o.x = hw; o.vx = Math.abs(o.vx) * 0.5; hap('tick'); log('pile:bounce'); } if (o.x + hw > W) { o.x = W - hw; o.vx = -Math.abs(o.vx) * 0.5; hap('tick'); log('pile:bounce'); }
          if (o.y - hh < 0) { o.y = hh; o.vy = Math.abs(o.vy) * 0.5; hap('tick'); } if (o.y + hh > H) { o.y = H - hh; o.vy = -Math.abs(o.vy) * 0.5; hap('tick'); }
          if (Math.hypot(o.vx, o.vy) < 70) { o.mode = 'back'; }
          put(o); return;
        }
        /* back home (springy), with a lean from the tilt */
        var tx = o.hx + gx * 0.6, ty = o.hy, k = 1 - Math.exp(-6 * dt); o.x += (tx - o.x) * k; o.y += (ty - o.y) * k; o.rt += (gx * 0.05 - o.rt) * k; put(o);
      });
      return true;
    });
  }
  function keepForNext() {
    var my = share('you');
    closeRecap(); closeAll();
    dropPool('cabin');
    if (!D.pool('next')) {
      D.pools.unshift({ id: 'next', name: 'Next plan', short: 'Next', amount: my + 85 + 43, goal: null, goalLabel: null, members: ['you', 'maya', 'leo'], inCount: 3, size: 3, line: '', when: '', look: 'sky', cover: null, colour: 'sky', moments: [] });
      if (R18.MADE) { R18.MADE.next = { col: 'sky', l4: '4417' }; }
      try { var CO = R18.COLS.sky; if (D.r8) { D.r8.colour.next = { c: CO.c, ink: '#172B47', tint: CO.tint, night: CO.c }; D.r8.plan.next = 'Kept from Cabin weekend'; D.r8.ctx.next = 'Kept from Cabin weekend'; } D.cards = D.cards || {}; D.cards.next = { last4: '4417', look: 'sky' }; if (window.R12 && window.R12.kit) { window.R12.kit.DEEP.next = CO.deep; window.R12.kit.MARK.next = 300; } if (window.R16 && window.R16.POOLC) { window.R16.POOLC.next = { top: CO.c, deep: CO.dark, word: CO.word }; } } catch (e) {}
      S.bal.next = my + 85 + 43; S.pend.next = 0; S.ch.next = [sys('Kayla, Tess and you kept your shares from Cabin weekend. Anyone can rename it.')];
    }
    S.front = 'next'; window.P8.go('home'); wait(calm ? 0 : 250, function () { X.renderHome(); dropNext(); R18.toast('Your ' + money(my) + ' waits in Next plan', true); });
    log('keep:next');
  }
  /* the kept money lands in Next plan: its card drops onto the top of the Wallet with a small splash of weight (a thump) */
  function dropNext() {
    var c = $('#s-home .p10-wcard[data-pid="next"]'); if (!c) { return; }
    if (calm) { return; } c.style.transition = 'none'; c.style.translate = '0 -120px'; c.style.opacity = '0';
    wait(120, function () { tween(0.5, function (v) { c.style.translate = '0 ' + (-120 * (1 - v)).toFixed(1) + 'px'; c.style.opacity = String(Math.min(1, v * 2)); }, function () { c.style.translate = ''; c.style.opacity = ''; c.style.transition = ''; hap('thump'); }, function (u) { var s = 1.4; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); }); });
    log('nextplan:drop');
  }
  function saveRecap() { hap('success'); R18.toast('Saved to Photos (example)'); log('recap:save'); }
  function shareRecap() {
    log('recap:share');
    try { if (navigator.share && !still) { navigator.share({ title: 'Cabin weekend', text: 'Cabin weekend: $140 spent together, 14 moments, 6 of us.' }).catch(function () {}); return; } } catch (e) {}
    R18.toast('The share sheet opens here');
  }

  /* ---------- 6 · RETURNED: a deposit the bank sent back ---------- */
  function returned() {
    /* Pool's ledger corrects: your deposits are $70 now (the $50 never arrived), $430 in, $290 left; your share is what you deposited of it */
    DEP.you = 70; S.bal.cabin = 290; var pb = $('#pbal'); if (pb) { pb.textContent = money(290); } var F = sea(); if (F && window.R13B.level) { F.depth(window.R13B.level('cabin'), 99); }
    openCard({ paused: true });
  }
  function retGroup() {
    wait(calm ? 0 : 1400, function () { setTotal(290, 1.6); log('ret:group'); });
  }

  /* ---------- loops for the keep-or-cut pieces (each plays by itself) ---------- */
  function loopTotal() {
    var go = function () {
      if (!onPool()) { return; } S.bal.cabin = 340; setTotal(340, 99);
      wait(1500, function () { setTotal(280); wait(350, function () { chatLine('Owen withdrew $60', 'sam'); }); wait(3600, function () { var l = X.chatList('cabin'); l.pop(); rerender(); decoratePoolHead(); wait(400, go); }); });
    };
    wait(600, go);
  }
  function loopAsk() { var go = function () { if (!onPool()) { return; } writeAsk('limit'); wait(5200, function () { var i = $('#bin'); if (i) { i.value = ''; } askArea(false); wait(300, go); }); }; wait(400, go); }
  function loopLimit() {
    var go = function () {
      var el = cardEl(); if (!el) { return; } var n = $('#r20limn', el), b = $('#r20bar', el); if (!n || !b) { return; }
      SPENT_WK = 18; n.textContent = '$32 of $50'; b.style.setProperty('--k', '0.64');
      wait(1600, function () { SPENT_WK = 36; n.textContent = '$14 of $50'; b.style.setProperty('--k', '0.28'); hap('tick'); wait(2600, go); });
    };
    wait(900, go);
  }
  function loopNext() {
    var go = function () { dropNext(); wait(3200, go); };
    wait(700, go);
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (e) {
    if (!ready) { return; }
    var t = e.target.closest('[data-r20]'); if (!t || t.disabled) { return; }
    var k = t.getAttribute('data-r20');
    if (k === 'settings') { e.preventDefault(); openSettings(); return; }
    if (/^(setx|shx|lvx|enx|mcx|lkx|wdx)$/.test(k)) { hap('tap'); closeTop(); return; }
    if (k === 'spx') { hap('tap'); if (LIM.dirty) { LIM.dirty = false; } closeTop(); return; }
    if (k === 'wcx') { hap('tap'); closeTop(); return; }
    if (k === 'spending') { openSpending(); return; }
    if (k === 'share') { openShare(); return; }
    if (k === 'withdraw') { openWithdraw(); return; }
    if (k === 'wkey') { wKey(t.getAttribute('data-k')); return; }
    if (k === 'wreview') { if (WD) { var n = +WD.v || 0; openConfirm(n); } return; }
    if (k === 'wgo') { hap('tap'); doWithdraw(+t.getAttribute('data-n')); return; }
    if (k === 'wdone') { hap('tap'); afterWithdraw(+t.getAttribute('data-n')); return; }
    if (k === 'leave') { openLeave(); return; }
    if (k === 'lvwd') { openConfirm(+t.getAttribute('data-n'), true); return; }
    if (k === 'lvgift') { hap('tap'); leaveNow(true); return; }
    if (k === 'leftdone') { hap('tap'); leaveNow(false); return; }
    if (k === 'handto') { HAND = t.getAttribute('data-id'); $$('[data-r20="handto"]').forEach(function (b) { b.setAttribute('aria-checked', String(b === t)); }); var hg = $('#r20handgo'); if (hg) { hg.disabled = false; } hap('tick'); return; }
    if (k === 'handgo') { var hn = nm(HAND); closeTop(function () { R18.toast(hn + ' organises Cabin weekend now'); chatLine('You handed Cabin weekend to ' + hn, 'you'); ORG = false; KAYID = HAND; wait(calm ? 0 : 500, function () { openLeaveAsMember(); }); }); return; }
    if (k === 'end') { openEnd(); return; }
    if (k === 'endgo') { hap('tap'); ended(); return; }
    if (k === 'limkeys') { limitKeys({ v: LIM.amt, per: LIM.per, onSet: function (n, per) { LIM.amt = n; LIM.per = per; dirty(); paintSpending(true); } }); return; }
    if (k === 'lkey') { lkKey(t.getAttribute('data-k')); return; }
    if (k === 'lkset') { lkDone(+LK.v || 0); return; }
    if (k === 'lknone') { lkDone(0); return; }
    if (k === 'seg') {
      var sg = t.getAttribute('data-seg'), sv = t.getAttribute('data-v'); setSeg(t.parentNode, sv); hap('tick');
      if (sg === 'per') { LIM.per = sv; dirty(); } else if (sg === 'lkper' && LK) { LK.per = sv; }
      return;
    }
    if (k === 'where' || k === 'mwhere') {
      var on = t.getAttribute('aria-checked') !== 'true'; t.setAttribute('aria-checked', String(on)); hap('tap');
      if (k === 'where') { LIM.where[t.getAttribute('data-k')] = on; } else { cardOf(t.getAttribute('data-id')).where[t.getAttribute('data-k')] = on; }
      dirty(); return;
    }
    if (k === 'same') { LIM.same = t.getAttribute('aria-checked') !== 'true'; hap('tap'); dirty(); paintSpending(true); return; }
    if (k === 'mcard') { openMember(t.getAttribute('data-id')); return; }
    if (k === 'mckeys') { var mid = MC && MC.id, c0 = cardOf(mid); limitKeys({ title: (mid === 'you' ? 'Your card' : nm(mid) + '’s card') + ' can spend up to', v: c0.amt, per: c0.per, onSet: function (n, per) { c0.amt = n; c0.per = per; LIM.same = false; dirty(); var mv = $('#r20mcv'); if (mv) { mv.textContent = limWords(n, per); } paintSpending(true); } }); return; }
    if (k === 'exc') { var xid = t.getAttribute('data-id'), ex = LIM.ex.filter(function (q) { return q[0] === xid; })[0]; limitKeys({ title: nm(xid) + '’s card can spend up to', v: ex[1], per: ex[2], none: 'Remove the exception', onSet: function (n, per) { if (!n) { LIM.ex = LIM.ex.filter(function (q) { return q[0] !== xid; }); } else { ex[1] = n; ex[2] = per; } dirty(); paintSpending(true); } }); return; }
    if (k === 'excadd') { var who = ['jo', 'ana', 'you', 'maya'].filter(function (id) { return !LIM.ex.some(function (q) { return q[0] === id; }) && id !== KAY(); })[0]; if (!who) { return; } limitKeys({ title: nm(who) + '’s card can spend up to', v: '', per: 'week', onSet: function (n, per) { if (n) { LIM.ex.push([who, n, per]); dirty(); paintSpending(true); } } }); return; }
    if (k === 'spsave') { saveSpending(); return; }
    if (k === 'freeze') { if (!CS.frozen && R19.U) { var dt = $('[data-r19="details"][aria-pressed="true"]'); if (dt) { dt.click(); } } setFrozen(!CS.frozen); var wr = $('#r20why'); if (wr && CS.why === 'frozen' && !CS.frozen) { whyDone('Your card works again. Try Trader Joe’s again.'); } return; }
    if (k === 'pay') { if (CS.frozen) { hap('tap'); setFrozen(false); return; } if (CS.paused) { return; } if (R19.wallet && R19.wallet.go) { hap('tap'); R19.wallet.go('pay'); } return; }
    if (k === 'lsopen') { lsOpen(); return; }
    if (k === 'ask') { hap('tap'); goAsk('limit'); return; }
    if (k === 'askplace') { hap('tap'); goAsk('place'); return; }
    if (k === 'unfreeze') { hap('tap'); setFrozen(false); whyDone('Your card works again. Try Trader Joe’s again.'); return; }
    if (k === 'deposit') { hap('tap'); depositSheet(50, false); return; }
    if (k === 'redeposit') { hap('tap'); depositSheet(50, true); return; }
    if (k === 'depgo') { var dn = +t.getAttribute('data-n'), rd = t.getAttribute('data-re') === '1'; var tp = K15().top(); faceIdThen(tp.el, function () { closeTop(function () { depDone(dn, rd); }); }); return; }
    if (k === 'rcx') { hap('tap'); closeRecap(); return; }
    if (k === 'rcsave') { saveRecap(); return; }
    if (k === 'rcshare') { shareRecap(); return; }
    if (k === 'rckeep') { hap('success'); keepForNext(); return; }
    if (k === 'rcwd') { hap('tap'); var rn = +t.getAttribute('data-n'); closeRecap(); wait(calm ? 0 : 280, function () { openConfirm(rn, false); }); return; }
    if (k === 'pgnext') { showPage(RC.page + 1); return; }
    if (k === 'pgprev') { showPage(RC.page - 1); return; }
  }, true);
  var KAYID = null;
  function openLeaveAsMember() { openLeave(); }
  function whyDone(msg) { var w = $('#r20why'); if (!w) { return; } w.classList.add('is-ok'); w.innerHTML = '<p class="r20-why__t"><b>' + esc(msg) + '</b></p>'; CS.why = ''; log('why:done'); }
  /* a deposit (the R19 add, reduced to its confirm): from your bank, ready when it clears */
  function depositSheet(n, re) {
    sheet({ id: 'r20dpt', cls: 'r20-dpsh', html: topHTML('shx', 'close', 'Close') +
      '<div class="r18-sbody"><h1 class="r18-np__h" id="r20dpt">Deposit ' + money(n) + '</h1><ul class="r18-set r20-set r20-rcpt">' + row({ l: 'From', v: esc(BANK) }) + row({ l: 'To', v: 'Cabin weekend' }) + row({ l: 'Ready to spend', v: esc(READY()) }) + '</ul>' +
      '<p class="r18-note r20-note">Money from your bank takes 5 business days to clear. Everyone in the Pool sees your deposit right away.</p></div>' +
      '<div class="r15-dock r20-dock">' + sun('Deposit ' + money(n), 'depgo', ' data-n="' + n + '" data-re="' + (re ? 1 : 0) + '"') + '</div>' });
  }
  function depDone(n, re) {
    if (re) {
      CS.paused = false; DEP.you = 120; S.bal.cabin = 340; var pb = $('#pbal'); if (pb) { pb.textContent = money(340); }
      var w = $('#r20why'); if (w) { w.classList.add('is-ok'); w.innerHTML = '<p class="r20-why__t"><b>Deposit on its way</b><span>Your card works again ' + esc(READY()) + ', once it clears.</span></p>'; }
      var c = $('.r20-csh'); if (c) { $('.r19-cw', c).classList.remove('is-paused'); var pl = $('.r20-paused', c); if (pl) { pl.innerHTML = gl('clock', 'r20-pi') + 'Works ' + esc(READY()) + ', once it clears'; } var sv = $('.r20-sharev', c); if (sv) { sv.textContent = money(share('you')); } }
      var d = $('.r20-csh .r19-cdock'); if (d) { d.innerHTML = '<button type="button" class="r15-sun r20-sun-off" data-r20="pay" disabled>Works ' + esc(READY()) + '</button>'; }
    }
    else { whyDone('Deposit on its way · ready ' + READY()); }
    hap('success'); log('deposit:' + n);
  }

  /* the composer's send: after the written ask, Kayla's answer (example) */
  document.addEventListener('submit', function (e) { if (ready && ASKING && e.target && e.target.matches && e.target.matches('[data-bform]')) { wait(0, afterAsk); } }, true);

  /* ---------- the rating flow's hooks (rate/live.js): swap an option in place, and say which one is on screen ---------- */
  window.ROUND_RATE = {
    current: function (id) { return PICK[id] || null; },
    swap: function (id, pick, state) {
      if (pick && id === 'CARD' && cardEl()) { var was = CS.frozen; if (was) { setFrozen(false, true); } $$('.r20-lk, .r20-ice', cardEl()).forEach(function (x) { x.remove(); }); $('.r19-cw', cardEl()).classList.remove('is-locked', 'is-ice'); var f = $('.r18-card', cardEl()); if (f) { f.classList.remove('r20-inkw'); } PICK.CARD = pick; paintFreezeBtn(); urlPick('lock', pick === 'b' ? 'lock' : 'freeze'); wait(calm ? 0 : 200, function () { setFrozen(true); }); return true; }
      if (pick && id === 'LIMITS' && SP) { PICK.LIMITS = pick; urlPick('lim', pick); paintSpending(false); return true; }
      if (pick && id === 'ENDING' && RC) { PICK.ENDING = pick; urlPick('end', pick); openRecap(pick); return true; }
      return false;
    }
  };
  function urlPick(k, v) { try { var u = new URL(location.href); u.searchParams.set(k, v); history.replaceState(null, '', u.pathname + u.search); } catch (e) {} }

  /* ---------- deep links ---------- */
  function route() {
    var r = R20;
    if (r === 'settings') { openSettings(); }
    else if (r === 'spending') { openSettings(function () { openSpending(); }); }
    else if (r === 'spendkeys') { openSettings(function () { openSpending(); wait(calm ? 0 : 300, function () { var b = $('[data-r20="limkeys"]'); if (b) { b.click(); } }); }); }
    else if (r === 'spendcard') { PICK.LIMITS = '2'; openSettings(function () { openSpending(); wait(calm ? 0 : 300, function () { openMember('leo'); }); }); }
    else if (r === 'spendset') { chatPush(sys((ORG ? 'You' : 'Kayla') + ' set cards to $50 a week', KAY())); }
    else if (r === 'card') { openCard({ frozen: qs.get('frozen') === '1' }); }
    else if (r === 'decline') { if (WHY === 'funds') { S.bal.cabin = 40; rerender(); } if (OPENQ) { openCard({ why: WHY, frozen: WHY === 'frozen' }); } else { lockScreen(WHY, function () { openCard({ why: WHY, frozen: WHY === 'frozen' }); }); } }
    else if (r === 'ask') { writeAsk('limit'); ASKING = 'limit'; }
    else if (r === 'approve') { setupApprove(); }
    else if (r === 'share') { openCard(); }
    else if (r === 'shareinfo') { openCard(); wait(calm ? 0 : 400, openShare); }
    else if (r === 'withdraw') { openCard(); wait(calm ? 0 : 400, function () { openShare(); wait(calm ? 0 : 300, function () { openWithdraw({ v: qs.get('amt') || '' }); }); }); }
    else if (r === 'wconfirm') { openCard(); wait(calm ? 0 : 400, function () { openConfirm(60); }); }
    else if (r === 'leave') { openSettings(function () { openLeave(); }); }
    else if (r === 'end') { openSettings(function () { openEnd(); }); }
    else if (r === 'ending') { if (OPENQ) { openRecap(PICK.ENDING); } else { lockScreen('ending', function () { openRecap(PICK.ENDING); }); } }
    else if (r === 'recap') { openRecap(PICK.ENDING); }
    else if (r === 'nextplan') { S.bal.cabin = 340; keepForNext(); }
    else if (r === 'returned') { if (OPENQ) { returned(); } else { lockScreen('returned', returned); } }
    else if (r === 'retgroup') { retGroup(); }
    if (LOOP === 'totaldrop') { loopTotal(); }
    else if (LOOP === 'askwritten') { loopAsk(); }
    else if (LOOP === 'limitline') { openCard(); loopLimit(); }
    else if (LOOP === 'nextplan') { if (r !== 'nextplan') { S.bal.cabin = 340; keepForNext(); } loopNext(); }
    log('route:' + (r || '-') + (LOOP ? ':loop:' + LOOP : ''));
  }

  window.R20 = { log: LOG, LIM: LIM, DEP: DEP, share: share, pct: pct, PICK: PICK, limitKeys: function (o) { limitKeys({ title: 'Each card can spend up to', v: o.v, per: o.per, onSet: o.onSet }); }, card: openCard, settings: openSettings, spending: openSpending,
    lock: lockScreen, recap: openRecap, setFrozen: setFrozen, CS: CS, withdraw: openWithdraw, confirm: openConfirm, leave: openLeave, end: openEnd };

  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    if (BASE) { base(); rerender(); }
    var mo = new MutationObserver(function () { decoratePoolHead(); if ($('#r20hold')) { wireApprove(); } });
    mo.observe($('#app'), { childList: true, subtree: true });
    decoratePoolHead();
    var go = function () { wait(still ? 0 : 450, route); };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
