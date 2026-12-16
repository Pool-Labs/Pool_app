/* Pool · Round 18 · New Pool, joining and DMs (16 Dec 2026). Built on the R17 final (17h/17i): r17.js and everything under it, as locked.
   Three things, one round (BRIEF.md; the design is decided there):
     1 · Starting a Pool: a sheet over the current screen, three steps, and the card is the progress (name it, make it yours, who's in), from
         Home, from New message, from a DM's + and from Drippy in a DM; an open Pool from Discover asks How often (once, weekly, monthly)
     2 · The other end of the invite: the link in Messages (?s=imsg), the invite sheet (?s=invite, &app=0 the web page), Jump in (your face
         joins, your card fills), and a new member's first minute (?s=pool&p=cabin&first=1)
     3 · DMs: the thread (the Pool chat's locked parts, no money, no water), New message, requests, starting a Pool from a DM, and where the
         inbox lives: ?msg=1 Messages on Moments · ?msg=2 every chat behind one button on Pools · ?msg=3 Chats right on Pools (default 1)
   Familiar patterns come from shipped apps (r18/REFS.md, Mobbin), named where they're used. Reuses: R12.kit (tick, thump, springs, the frame
   loop, the gyroscope, the water engine Fluid), R15.kit (the sheet, stacked sheets), R16 (the toast, the covered card colours), R17 (the friend's
   page, the sticker popover's look, Your plans), R13B (the Pool page and its chat, the stickers). Names, photos, places and amounts are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cl = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sec(n) { return document.getElementById('s-' + n); }

  /* ---------- the option: where messages live. ?msg=, never ?opt= (R16 lesson: older rounds' copied files read opt) ---------- */
  var MSG = /^[123]$/.test(qs.get('msg') || '') ? qs.get('msg') : '1';
  html.setAttribute('data-msg', MSG);
  var VQ = qs.get('v') || '';
  var BOOT = { s: qs.get('s') || '', who: qs.get('who') || 'nia', step: +(qs.get('step') || 1), r: qs.get('r18') || '', p: qs.get('p') || '', first: qs.get('first') === '1',
               app: qs.get('app') !== '0', often: qs.get('often') || '' };
  /* the app rewrites the address on every screen (app.js at()), dropping what it doesn't know: keep ?msg= and ?v= on every rewrite */
  (function () {
    var RS0 = history.replaceState.bind(history);
    history.replaceState = function (st, t, url) {
      try { if (url != null) { var u = new URL(url, location.href); if (!u.searchParams.has('msg')) { u.searchParams.set('msg', MSG); } if (VQ && !u.searchParams.has('v')) { u.searchParams.set('v', VQ); } url = u.pathname + u.search + u.hash; } } catch (e) {}
      return RS0(st, t, url);
    };
  })();

  /* ---------- example data, set before the app boots ---------- */
  var ME = { name: 'Jordan', l4: '4417' };
  /* the four Pool colours (DESIGN.md): the water's colour, its deepening on a card (words keep 4.5:1 on both ends), the deep colour of the
     Pool page's water and of a crown, the Pool's light tint, and the word colour on its water (sky and sun take ink) */
  var COLS = {
    red: { name: 'Red', c: '#D93042', band: '#A3101F', deep: '#A3101F', dark: '#730816', tint: '#FCE7E9', word: '#FFFFFF', look: 'red' },
    sky: { name: 'Sky', c: '#86CBEB', band: '#5FAFD7', deep: '#4C98BE', dark: '#3F86A9', tint: '#E4F5FC', word: '#172B47', look: 'sky' },
    ink: { name: 'Ink', c: '#172B47', band: '#0B1626', deep: '#0B1626', dark: '#0B1626', tint: '#E6EAF0', word: '#FFFFFF', look: 'navy' },
    sun: { name: 'Sun', c: '#FFD83A', band: '#F2C80F', deep: '#E3B50C', dark: '#D9A900', tint: '#FFF6CF', word: '#172B47', look: 'sun' }
  };
  var COLK = ['red', 'sky', 'ink', 'sun'];
  var MADE = {}; /* pid → { col, l4 } for every Pool made or joined in Round 18 */
  var IMG = '../img/';
  /* example covers for a new Pool (Monzo's and Partiful's cover pickers): the repo's own photos */
  var COVERS = [['trail', IMG + 'r8/trail.webp', 'On the trail'], ['laugh', IMG + 'laugh.webp', 'Golden hour'], ['peace', IMG + 'peace.webp', 'Couch day'],
                ['court', IMG + 'r8/court.webp', 'The courts'], ['jam', IMG + 'r8/jam.webp', 'Jam night'], ['study', IMG + 'r8/study.webp', 'Study break']];
  /* the Pool you're invited to: Kayla's Cabin weekend (sky, the trail photo); $340 when you're invited */
  var CABIN = { id: 'cabin', name: 'Cabin weekend', col: 'sky', cover: 'r18trail', members: ['maya', 'leo', 'jo'], amount: 340, l4: '4417' };
  /* the example a creator made (?s=pool&p=mine&first=1, for the judges' stills): Cabin weekend, sky, the trail cover, Nia, Tess and Kayla in */
  var MINE = { id: 'mine', name: 'Cabin weekend', col: 'sky', cover: 'r18trail', people: ['ana', 'leo', 'maya'] };
  (function (D0) {
    if (!D0) { return; }
    D0.people.dani = { id: 'dani', name: 'Dani', face: 'img/go-dani.webp' };
    D0.people.marcus = { id: 'marcus', name: 'Marcus', face: 'img/go-marcus.webp' };
    D0.photos.r18trail = IMG + 'r8/trail.webp';
    COVERS.forEach(function (c) { D0.photos['r18' + c[0]] = c[1]; });
    /* Start an open Pool: the When pills follow the example's today (Wed, Dec 16; R17h), so a weekly or monthly line reads true */
    if (D0.dx) { D0.dx.days = [['Tonight', 'Tonight', 'Wednesday, Dec 16', 'Tonight'], ['Tomorrow', 'Tomorrow', 'Thursday, Dec 17', 'Thu'], ['Fri', 'Fri, Dec 18', 'Friday, Dec 18', 'Fri'], ['Sat', 'Sat, Dec 19', 'Saturday, Dec 19', 'Sat']]; }
    /* the new member's first minute (?s=pool&p=cabin&first=1): you're in Cabin weekend, so it's in your Wallet too */
    if (BOOT.s === 'pool' && BOOT.p === 'cabin') { addCabinData(D0, true); }
    if (BOOT.s === 'pool' && BOOT.p === 'mine') { addMineData(D0); }
  })(window.POOL_DATA);
  function addCabinData(D0, joined) {
    if (D0.pool('cabin')) { return; }
    D0.pools.push({ id: 'cabin', name: CABIN.name, short: 'Cabin', amount: CABIN.amount, goal: null, goalLabel: null, members: CABIN.members.concat(joined ? ['you'] : []), inCount: CABIN.members.length + (joined ? 1 : 0),
      size: 4, line: '', when: 'Cabin weekend', look: 'sky', cover: 'r18trail', colour: 'sky', moments: [] });
    regColours(D0, 'cabin', 'sky', CABIN.l4);
  }
  function addMineData(D0) {
    if (D0.pool('mine')) { return; }
    D0.pools.unshift({ id: 'mine', name: MINE.name, short: 'Cabin', amount: 0, goal: null, goalLabel: null, members: ['you'].concat(MINE.people), inCount: 4, size: 4, line: '', when: '', look: 'sky', cover: 'r18trail', colour: 'sky', moments: [] });
    regColours(D0, 'mine', 'sky', ME.l4);
  }
  /* a Pool made this round needs what every Pool has: its colour (R8), its plan line, its card, its water's deep colour (R12), its
     card colours (R16), its contribution marks; set before it renders anywhere */
  function regColours(D0, id, col, l4) {
    var C = COLS[col] || COLS.red;
    MADE[id] = MADE[id] || {}; MADE[id].col = col; MADE[id].l4 = l4 || ME.l4;
    if (D0.r8) { D0.r8.colour[id] = { c: C.c, ink: C.word === '#FFFFFF' ? '#FFFFFF' : '#172B47', tint: C.tint, night: C.c }; D0.r8.plan[id] = 'Just started'; D0.r8.ctx[id] = 'Just started'; }
    D0.cards = D0.cards || {}; D0.cards[id] = { last4: l4 || ME.l4, look: col };
    if (window.R12 && window.R12.kit) { var KK = window.R12.kit; KK.DEEP[id] = C.deep; KK.MARK[id] = 300; }
    if (window.R16 && window.R16.POOLC) { window.R16.POOLC[id] = { top: C.c, deep: C.dark, word: C.word }; }
  }

  /* ---------- deep links the app doesn't know: rewrite them to the screen underneath before its boot, play them after it ---------- */
  var BASE = { inbox: MSG === '1' ? 'moments' : 'home', newmsg: MSG === '1' ? 'moments' : 'home', dm: MSG === '1' ? 'moments' : 'home', requests: MSG === '1' ? 'moments' : 'home',
               'new': 'home', invite: 'home', imsg: 'home', og: 'home', web: 'home' };
  (function () {
    var b = BASE[BOOT.s]; if (!b) { return; }
    try { var u = new URL(location.href); u.searchParams.set('s', b); history.replaceState(null, '', u.pathname + u.search); } catch (e) {}
  })();

  var X, S, D, K, KT, R, R13, R16, ready = false, calm = false, still = false, reduced = false;
  function R15K() { return window.R15 && window.R15.kit; }
  function R17() { return window.R17; }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12 || !window.R13B || !window.R16 || !window.R15) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; KT = window.R12.kit; R = X.R; R13 = window.R13B; R16 = window.R16;
    calm = X.calm; still = !!K.still; reduced = calm && !still; ready = true;
    html.classList.add('r18');
    Object.keys(MADE).forEach(function (id) { regColours(D, id, MADE[id].col, MADE[id].l4); if (S.bal[id] == null) { var p = D.pool(id); S.bal[id] = p ? p.amount : 0; S.pend[id] = 0; } });
    return true;
  }
  function typingNow() { var a = document.activeElement; return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.type !== 'checkbox' && a.type !== 'file')); }
  function tick(force) { if (!still && !typingNow()) { KT.tick(force); } log('tick'); }
  function thump() { if (!still && !typingNow()) { KT.thump(); } log('thump'); }
  /* the toast (R16's); low: just above the tab bar (18b: "Posted" covered Discover's title) */
  function toast(m, low) {
    if (R16 && R16.toast) { R16.toast(m); }
    var t = $('#app .r16-toast'), tb = $('#tabbar');
    if (t) { clearTimeout(t._r18); if (low && tb) { var top = $$('*', tb).concat([tb]).reduce(function (m, e) { var r = e.getBoundingClientRect(); return r.height ? Math.min(m, r.top) : m; }, 1e9); t.classList.add('r18-low'); t.style.bottom = (appRect().bottom - top + 8) + 'px'; t._r18 = setTimeout(function () { t.classList.remove('r18-low'); t.style.bottom = ''; }, still ? 600000 : 2900); } else { t.classList.remove('r18-low'); t.style.bottom = ''; } }
    log('toast:' + m);
  }
  function wait(ms, fn) { if (still || ms <= 0) { fn(); return; } var t = 0; KT.anim(function (dt) { t += dt * 1000; if (t >= ms) { fn(); return false; } return true; }); }
  function tween(dur, set, done, ease) {
    if (calm || dur <= 0) { set(1); if (done) { done(); } return; }
    var t = 0; ease = ease || function (u) { return 1 - Math.pow(1 - u, 3); };
    KT.anim(function (dt) { t += dt; var u = cl(t / dur, 0, 1); set(ease(u)); if (u >= 1) { if (done) { done(); } return false; } return true; });
  }
  /* Card present's spring (R15: ω 21, ζ 0.8, about 95% by 240ms) on a 0 → 1 progress */
  function present(set, done, w, z) {
    if (calm) { set(1); if (done) { done(); } return; }
    var k = 0, kv = 0; w = w || 21; z = z || 0.8;
    KT.anim(function (dt) { if (!dt) { return true; } for (var i = 0, h = dt / 4; i < 4; i++) { var a = w * w * (1 - k) - 2 * z * w * kv; kv += a * h; k += kv * h; } set(k); if (Math.abs(1 - k) < 0.002 && Math.abs(kv) < 0.02) { set(1); if (done) { done(); } return false; } return true; });
  }
  function nm(id) { return id === 'you' ? 'You' : (D.people[id] ? D.people[id].name : id); }
  function faceSrc(id) { return D.people[id].face; }
  function P(id) { return D.pool(id); }
  function appRect() { return $('#app').getBoundingClientRect(); }
  var LOG = [];
  function log(k) { LOG.push([k, Math.round(performance.now())]); if (LOG.length > 400) { LOG.shift(); } }
  function names(list) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }

  /* line glyphs (22, the tab icons' stroke), drawn here; the app's own come from the kit sprite */
  var GL = {
    chat: '<path d="M4.5 11.6c0-3.9 3.4-6.9 7.5-6.9s7.5 3 7.5 6.9-3.4 6.9-7.5 6.9c-1.1 0-2.1-.2-3-.6L5 19.4l1.1-3.6c-1-1.2-1.6-2.6-1.6-4.2z"/>',
    pencil: '<path d="M11.2 4.6H7.1a2.6 2.6 0 0 0-2.6 2.6v9.7a2.6 2.6 0 0 0 2.6 2.6h9.7a2.6 2.6 0 0 0 2.6-2.6v-4.1"/><path d="M17.4 3.9a1.9 1.9 0 0 1 2.7 2.7l-7.2 7.2-3.4.8.8-3.4z"/>',
    link: '<path d="M10.3 13.7a3.9 3.9 0 0 0 5.5 0l3-3a3.9 3.9 0 0 0-5.5-5.5l-1 1"/><path d="M13.7 10.3a3.9 3.9 0 0 0-5.5 0l-3 3a3.9 3.9 0 0 0 5.5 5.5l1-1"/>',
    photo: '<rect x="3.5" y="4.5" width="17" height="15" rx="3.2"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17l4.8-4.3 3.9 3.3 2.9-2.4 4.4 3.4"/>',
    flag: '<path d="M5.5 20.5V4.5"/><path d="M5.5 5h11.2l-2.2 4 2.2 4H5.5"/>',
    person: '<circle cx="12" cy="8.6" r="3.7"/><path d="M5 19.8c.9-3.5 3.7-5.4 7-5.4s6.1 1.9 7 5.4"/>',
    newpool: '<rect x="3.5" y="5.5" width="17" height="13" rx="3.5"/><path d="M12 9.2v5.6M9.2 12h5.6"/>',
    drop: '<path d="M12 3.4c3.4 4 5.8 7.3 5.8 10.3a5.8 5.8 0 0 1-11.6 0c0-3 2.4-6.3 5.8-10.3z"/>',
    time: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    plan: '<rect x="4.5" y="4" width="15" height="16.5" rx="3"/><path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4"/>',
    spot: '<path d="M12 20.8s6.3-5.5 6.3-10.6a6.3 6.3 0 0 0-12.6 0c0 5.1 6.3 10.6 6.3 10.6z"/><circle cx="12" cy="10.2" r="2.3"/>',
    sticker: '<path d="M20 11.2A8.4 8.4 0 1 1 12.8 3.6"/><path d="M8.6 14.2c.9 1.3 2 2 3.4 2s2.5-.7 3.4-2"/><path d="M9 9.6v.6M15 9.6v.6"/><path d="M18.5 2.8v5.4M15.8 5.5h5.4"/>',
    check: '<path d="M6 12.5l4 4 8-8.5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    chev: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    share: '<path d="M12 15V4M8 7.5l4-4 4 4"/><path d="M6 11.5v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7"/>',
    repeat: '<path d="M17 4.5l2.5 2.5L17 9.5"/><path d="M4.5 12V10a3 3 0 0 1 3-3h12"/><path d="M7 19.5L4.5 17 7 14.5"/><path d="M19.5 12v2a3 3 0 0 1-3 3h-12"/>'
  };
  function gl(n, cls) { return '<svg class="r18-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (GL[n] || '') + '</svg>'; }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }

  /* =====================================================================================================================================
     DMs: the threads, the inbox rows (examples)
     ===================================================================================================================================== */
  /* the threads: k 'in' (theirs) or 'me' (yours); 'ph' a photo with its caption; 'stk' a sticker message (96, no bubble) */
  var TH = {
    ana: { msgs: [['in', 'ph', IMG + 'r8/trail.webp', 'this trail is 20 min from the cabin'], ['me', 'we HAVE to go in march'], ['in', 'start a Pool for it?']], at: '2 min', unread: true,
           stuck: { at: 0, k: 'drippy' } },
    leo: { msgs: [['in', 'that hot pot was elite'], ['me', 'tess you ate the whole tray'], ['in', 'send me the hot pot pic']], at: '1 h' },
    sam: { msgs: [['in', 'courts at 10?'], ['me', 'see you saturday']], at: 'Sun' },
    jo: { msgs: [['me', 'thanks for covering the balloons'], ['in', 'you’re welcome']], at: 'Fri' },
    dani: { msgs: [['in', 'hey! you’re at pickup most saturdays right? we need one more on saturday']], at: '20 min', request: true }
  };
  var REQ = { on: true, accepted: false };
  var PEOPLE_IN = ['ana', 'leo', 'maya', 'jo', 'sam'];                /* New message · In your Pools */
  var PEOPLE_PLANS = ['dani', 'marcus'];                               /* New message · From your plans (Pickup basketball's regulars) */
  var PEOPLE_ALL = ['ana', 'leo', 'maya', 'jo', 'sam', 'kai', 'dani', 'marcus'];
  function sharedPools(id) { return D.pools.filter(function (p) { return p.members.indexOf(id) >= 0 && p.members.indexOf('you') >= 0; }); }
  /* the most recent Pool you share (for a person's second line): the one whose latest moment is newest */
  var LATEST = { ana: 'st', leo: 'bd', maya: 'st', jo: 'bd', sam: 'ap', kai: null };
  function inLine(id) {
    if (id === 'dani' || id === 'marcus') { return 'Regular at Pickup basketball'; }
    var pid = LATEST[id], p = pid && sharedPools(id).filter(function (x) { return x.id === pid; })[0];
    if (!p) { var l = sharedPools(id); p = l[0]; }
    return p ? 'In ' + p.name : 'No Pools together yet';
  }
  function poolsWith(id) { var n = sharedPools(id).length; return n ? 'In ' + n + ' Pool' + (n === 1 ? '' : 's') + ' with you' : ''; }
  function lastOf(id) {
    var t = TH[id]; if (!t || !t.msgs.length) { return ''; }
    var m = t.msgs[t.msgs.length - 1], txt = m[1] === 'ph' ? 'Sent a photo' : m[1] === 'stk' ? 'Sent a sticker' : m[1];
    return (m[0] === 'me' ? 'You: ' : '') + txt;
  }
  /* the Pools' last lines, from their own chats (the last thing said in each) */
  var POOLROWS = [['fd', '12 min'], ['bd', '40 min'], ['st', '1 h'], ['ap', 'Sun']];
  function poolLast(pid) {
    var l = X.chatList(pid), it = null;
    for (var i = l.length - 1; i >= 0; i--) { if (l[i].k === 'msg' || l[i].k === 'dri' || l[i].k === 'm') { it = l[i]; break; } }
    if (!it) { return ''; }
    if (it.k === 'dri') { return 'Drippy: ' + it.t; }
    if (it.k === 'm') { var m = it.m || D.moment(it.id); return nm(m.who) + (m.kind === 'add' ? ' added ' + money(m.amount) : ' spent ' + money(m.amount) + ' on ' + m.what); }
    return (it.who === 'you' ? 'You' : nm(it.who)) + ': ' + it.t;
  }
  /* newest first: Nia (DM), Friday dinners, Nia's birthday, Spring trip, Tess (DM), Owen (DM), Apartment 4B, Jules (DM) */
  var ORDER = [['dm', 'ana'], ['pool', 'fd'], ['pool', 'bd'], ['pool', 'st'], ['dm', 'leo'], ['dm', 'sam'], ['pool', 'ap'], ['dm', 'jo']];
  var EXTRA = []; /* rows that arrive this session: a DM you start, a Pool you make, Dani once accepted */
  /* option 1 lists people only (Pool chats stay in their Pools); options 2 and 3 list every Pool and every DM */
  function rows() {
    var l = EXTRA.concat(ORDER).filter(function (r, i, a) { return a.findIndex(function (q) { return q[0] === r[0] && q[1] === r[1]; }) === i; });
    l = l.filter(function (r) { return r[0] === 'dm' ? !(r[1] === 'dani' && !REQ.accepted) : !!P(r[1]); });
    return MSG === '1' ? l.filter(function (r) { return r[0] === 'dm'; }) : l;
  }
  function rowTime(r) { if (r[0] === 'dm') { return (TH[r[1]] && TH[r[1]].at) || 'Now'; } var q = POOLROWS.filter(function (x) { return x[0] === r[1]; })[0]; return q ? q[1] : 'Now'; }
  function unread(r) { return r[0] === 'dm' && TH[r[1]] && TH[r[1]].unread; }
  function anyUnread() { return rows().some(unread); }
  function hl(text, q) {
    if (!q) { return esc(text); }
    var i = text.toLowerCase().indexOf(q.toLowerCase()); if (i < 0) { return esc(text); }
    return esc(text.slice(0, i)) + '<strong>' + esc(text.slice(i, i + q.length)) + '</strong>' + esc(text.slice(i + q.length));
  }
  /* the covered card at 44 × 28 (R17's .r17-cf: the water's deepening, a 1px white 16% top edge), in the avatar slot of a Pool's row */
  function cf(pid, cls) { var c = (R16.POOLC && R16.POOLC[pid]) || { top: '#D93042', deep: '#730816' }; return '<span class="r17-cf' + (cls ? ' ' + cls : '') + '" style="--mc-a:' + c.top + ';--mc-b:' + c.deep + '" aria-hidden="true"></span>'; }
  /* a Pool's avatar (Messages' group avatar): two of its people as overlapping faces (30, a 2pt white ring, the second down-right), and the
     mini Pool card (fill-card-mini, as is: the locked "which Pool" mark from Moments) as a badge at the slot's bottom right */
  function gavHTML(pid) {
    var p = P(pid), two = p.members.filter(function (m) { return m !== 'you'; }).slice(0, 2), c = (R16.POOLC && R16.POOLC[pid]) || { top: '#D93042', deep: '#730816' };
    return '<span class="r18-row__f r18-gav" aria-hidden="true">' + two.map(function (m, i) { return '<img class="r18-gav__f r18-gav__f--' + i + '" src="' + faceSrc(m) + '" alt="" draggable="false">'; }).join('') +
      '<span class="r17-mini r18-gav__m" style="--mc-a:' + c.top + ';--mc-b:' + c.deep + '"><i></i></span></span>';
  }
  /* a row (list-row at 64, hairlines between, no boxes; WhatsApp's Chats [fd4810a9]) */
  function rowHTML(r, q) {
    var dm = r[0] === 'dm', id = r[1], un = unread(r), name = dm ? nm(id) : P(id).name, last = dm ? lastOf(id) : poolLast(id);
    return '<li><button type="button" class="r18-row' + (un ? ' is-unread' : '') + '" data-r18="open" data-k="' + r[0] + '" data-id="' + id + '" aria-label="' + esc(name + '. ' + last + '. ' + rowTime(r) + (un ? '. Unread' : '')) + '">' +
      (dm ? '<img class="r18-row__f" src="' + faceSrc(id) + '" alt="" draggable="false">' : gavHTML(id)) +
      '<span class="r18-row__t"><span class="r18-row__n">' + hl(name, q) + '</span><span class="r18-row__l">' + esc(last) + '</span></span>' +
      '<span class="r18-row__e"><span class="r18-row__at">' + esc(rowTime(r)) + '</span>' + (un ? '<i class="r18-row__dot" aria-hidden="true"></i>' : '') + '</span></button></li>';
  }
  function reqRowHTML() {
    if (!REQ.on) { return ''; }
    return '<button type="button" class="r18-row r18-row--req" data-r18="requests"><span class="r18-row__f r18-soft">' + gl('person') + '</span>' +
      '<span class="r18-row__t"><span class="r18-row__n"><b>Requests</b></span><span class="r18-row__l">Dani from Pickup basketball</span></span>' + gl('chev', 'r18-chev') + '</button>';
  }
  function dotHTML() { return anyUnread() ? '<i class="r18-dot" aria-hidden="true"></i>' : ''; }
  function msgBtnHTML(cls) {
    return '<button type="button" class="r18-msgbtn ' + (cls || '') + '" data-r18="inbox" aria-label="' + (MSG === '1' ? 'Messages' : 'Chats') + (anyUnread() ? ', 1 unread' : '') + '">' + gl('chat') + dotHTML() + '</button>';
  }
  function refreshDots() {
    $$('.r18-msgbtn').forEach(function (b) { var d = $('.r18-dot', b); if (anyUnread() && !d) { b.insertAdjacentHTML('beforeend', '<i class="r18-dot" aria-hidden="true"></i>'); } else if (!anyUnread() && d) { d.remove(); } b.setAttribute('aria-label', (MSG === '1' ? 'Messages' : 'Chats') + (anyUnread() ? ', 1 unread' : '')); });
    var l = $('#r18ibl'); if (l) { l.innerHTML = rows().map(function (r) { return rowHTML(r, IB.q); }).join(''); }
    var h = $('#r18chats'); if (h) { h.outerHTML = chatsHTML(); }
  }

  /* =====================================================================================================================================
     Where messages live: the three options
     ===================================================================================================================================== */
  /* option 3 · Chats right on Pools: Home's "Just now" becomes "Chats" (WhatsApp, Messages: one list of every conversation) */
  function chatsHTML() {
    return '<section class="r18-chats" id="r18chats" aria-labelledby="r18cht"><div class="r18-chats__h"><h2 class="r18-sect" id="r18cht">Chats</h2>' +
      '<button type="button" class="r18-ib r18-ib--soft" data-r18="newmsg" aria-label="New message">' + gl('pencil') + '</button></div>' +
      reqRowHTML() + '<ul class="r18-rows">' + rows().slice(0, 6).map(function (r) { return rowHTML(r); }).join('') + '</ul>' +
      '<button type="button" class="r18-seeall" data-r18="inbox">See all chats</button></section>';
  }
  function decorateHome() {
    var s = sec('home'); if (!s || s.hidden) { return; }
    var head = $('.p8-head', s); if (!head) { return; }
    /* every option: Home's New Pool button opens the New Pool sheet (below) */
    if (MSG === '2' && !$('.r18-msgbtn', head)) {
      var np = $('[data-t="newPool"]', head);
      var w = document.createElement('span'); w.className = 'r18-hbtns'; head.insertBefore(w, np); w.insertAdjacentHTML('beforeend', msgBtnHTML('k-ibtn p8-ibtn')); w.appendChild(np);
    }
    if (MSG === '3' && !$('#r18chats', s)) {
      var sc = $('.k-sec', s), jn = $('#p11jn', s);
      if (sc && jn) { sc.insertAdjacentHTML('beforebegin', chatsHTML()); sc.remove(); jn.remove(); }
    }
    homeBand();
  }
  /* option 1 · Messages on Moments: one round white button at the right of Moments' title (Instagram's feed, inbox at its top right) */
  function decorateMoments() {
    if (MSG !== '1') { return; }
    var s = sec('moments'); if (!s || s.hidden) { return; }
    var head = $('#r17mb .p8-head', s); if (!head || $('.r18-msgbtn', head)) { return; }
    head.insertAdjacentHTML('beforeend', msgBtnHTML('k-ibtn p8-ibtn')); /* 18b: icon-button-soft, like Home's New Pool button */
  }

  /* =====================================================================================================================================
     The inbox: Messages (option 1, people only) or Chats (options 2 and 3, every Pool and DM). Pushed: ‹ Moments or ‹ Pools, swipe-back
     ===================================================================================================================================== */
  var IB = { q: '' }, STACK = []; /* the pushed pages of this round, in order */
  function inboxTitle() { return MSG === '1' ? 'Messages' : 'Chats'; }
  function rootName() { return MSG === '1' ? 'moments' : 'home'; }
  function inboxHTML() {
    return '<header class="r17-ftop r18-ptop"><button type="button" class="r17-back" data-r18="pop" aria-label="Back to ' + (MSG === '1' ? 'Moments' : 'Pools') + '">' + gl('back') + '<span>' + (MSG === '1' ? 'Moments' : 'Pools') + '</span></button></header>' +
      '<div class="r18-psc" id="r18ibsc"><div class="k-page">' +
      '<div class="p8-head"><h1 class="k-title" id="r18ibt" tabindex="-1">' + inboxTitle() + '</h1><button type="button" class="r18-ib r18-ib--soft" data-r18="newmsg" aria-label="New message">' + gl('pencil') + '</button></div>' +
      '<label class="r17-srch r18-srch"><span class="r17-srch__f">' + gl('search', 'r17-srch__i') + '<input type="search" id="r18ibq" placeholder="Search" aria-label="Search ' + inboxTitle().toLowerCase() + '" autocomplete="off" enterkeyhint="search"></span></label>' +
      '<div id="r18ibreq">' + reqRowHTML() + '</div>' +
      '<ul class="r18-rows" id="r18ibl">' + rows().map(function (r) { return rowHTML(r); }).join('') + '</ul>' +
      '<p class="r18-none" id="r18ibnone" hidden></p>' +
      '<p class="r17-cap r18-foot">Names, photos and messages are examples.</p></div></div>';
  }
  function filterInbox(q) {
    IB.q = q; var l = rows().filter(function (r) { var n = r[0] === 'dm' ? nm(r[1]) : P(r[1]).name; return !q || n.toLowerCase().indexOf(q.toLowerCase()) >= 0; });
    $('#r18ibl').innerHTML = l.map(function (r) { return rowHTML(r, q); }).join('');
    var none = $('#r18ibnone'); none.hidden = !!l.length; none.textContent = l.length ? '' : 'No chats with “' + q + '” yet';
    $('#r18ibreq').hidden = !!q;
  }
  /* a pushed page of this round: it slides in from the right over the page under it (240ms), the tab bar steps aside; ‹ back, swipe-back and Esc */
  function pushPage(id, cls, htmlStr, label, now) {
    var app = $('#app'), s = sec(id);
    if (!s) { s = document.createElement('section'); s.id = 's-' + id; app.insertBefore(s, $('#tabbar')); }
    s.className = 'k-screen p8-scr p8-pushed r18-page ' + cls; s.setAttribute('aria-label', label); s.innerHTML = htmlStr; s.hidden = false; s.style.transform = ''; s.style.opacity = '';
    var under = STACK.length ? sec(STACK[STACK.length - 1]) : sec(S.screen); STACK = STACK.filter(function (x) { return x !== id; }); STACK.push(id);
    s.style.zIndex = String(13 + STACK.length);
    tabs(false); if (under && under !== s) { under.inert = true; s._under = under; }
    wireSwipe(s);
    var sc = $('.r18-psc', s); if (sc) { sc.addEventListener('scroll', function () { s.classList.toggle('is-scrolled', sc.scrollTop > 8); }, { passive: true }); }
    log('push:' + id);
    if (now || calm) { if (reduced && !now) { s.style.opacity = '0'; tween(0.2, function (v) { s.style.opacity = String(v); }, function () { s.style.opacity = ''; }, function (u) { return u; }); } return s; }
    s.style.transform = 'translateX(100%)'; s.getBoundingClientRect();
    tween(0.24, function (v) { s.style.transform = v >= 1 ? '' : 'translateX(' + (100 * (1 - v)).toFixed(2) + '%)'; if (s._under) { s._under.style.transform = v >= 1 ? '' : 'translateX(' + (-30 * v).toFixed(2) + '%)'; } }, function () { if (s._under) { s._under.style.transform = ''; } });
    return s;
  }
  function popPage(now, after) {
    var id = STACK.pop(), s = id && sec(id); if (!s) { if (after) { after(); } return; }
    var under = s._under; if (under) { under.inert = false; }
    if (!STACK.length) { var fp = sec('friend'); tabs(!(fp && !fp.hidden)); } /* back onto a friend's page: it has no tab bar */
    log('pop:' + id);
    var fin = function () { s.hidden = true; s.style.transform = ''; s.style.opacity = ''; if (under) { under.style.transform = ''; } urlNow(); if (after) { after(); } };
    if (now || calm) { if (reduced && !now) { tween(0.2, function (v) { s.style.opacity = String(1 - v); }, fin, function (u) { return u; }); } else { fin(); } return; }
    var x0 = s._dx || 0; s._dx = 0;
    tween(0.24, function (v) { var x = x0 + (390 - x0) * v; s.style.transform = 'translateX(' + x.toFixed(1) + 'px)'; if (under) { under.style.transform = 'translateX(' + (-117 * (1 - x / 390)).toFixed(1) + 'px)'; } }, fin);
  }
  function popAll(now) { while (STACK.length) { popPage(true); } if (!now) { urlNow(); } }
  /* swipe-back from the left edge (iOS): the page follows the finger; past a third (or a flick) it pops, else it springs back */
  function wireSwipe(s) {
    if (s._sw) { return; } s._sw = 1;
    var G = null;
    s.addEventListener('pointerdown', function (e) { if (e.clientX - appRect().left > 20 || calm || (e.target.closest && e.target.closest('button, input'))) { return; } G = { x: e.clientX, t: performance.now(), dx: 0, v: 0 }; try { s.setPointerCapture(e.pointerId); } catch (er) {} });
    s.addEventListener('pointermove', function (e) {
      if (!G) { return; } var dx = Math.max(0, e.clientX - G.x), now = performance.now(); G.v = (dx - G.dx) / Math.max(1, now - G.t) * 1000; G.t = now; G.dx = dx;
      s.style.transform = 'translateX(' + dx + 'px)'; var u = s._under; if (u) { u.style.transform = 'translateX(' + (-117 * (1 - dx / 390)).toFixed(1) + 'px)'; }
    });
    var up = function () {
      if (!G) { return; } var g = G; G = null;
      if (g.dx > 130 || g.v > 600) { s._dx = g.dx; popPage(); return; }
      KT.spring({ x0: g.dx, x1: 0, k: 400, c: 2 * 0.9 * 20, eps: 0.3, veps: 3, set: function (v) { s.style.transform = v < 0.3 ? '' : 'translateX(' + v.toFixed(1) + 'px)'; var u = s._under; if (u) { u.style.transform = v < 0.3 ? '' : 'translateX(' + (-117 * (1 - v / 390)).toFixed(1) + 'px)'; } } });
    };
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
  }
  function tabs(on) { var tb = $('#tabbar'); if (!tb) { return; } tb.classList.toggle('is-hidden', !on); tb.setAttribute('aria-hidden', String(!on)); if ('inert' in tb) { tb.inert = !on; } }
  /* the address follows the top page (so a refresh comes back to it) */
  function urlNow() {
    try {
      var u = new URL(location.href), top = STACK[STACK.length - 1];
      ['who', 'step', 'r18', 'first', 'app', 'often'].forEach(function (k) { u.searchParams.delete(k); });
      if (top === 'inbox') { u.searchParams.set('s', 'inbox'); }
      else if (top === 'requests') { u.searchParams.set('s', 'requests'); }
      else if (top === 'r18dm') { u.searchParams.set('s', 'dm'); u.searchParams.set('who', keyOf(DM.who)); }
      else if (S.screen) { u.searchParams.set('s', S.screen === 'social' ? 'moments' : S.screen); }
      history.replaceState(null, '', u.pathname + u.search);
    } catch (e) {}
  }
  var WHO = { nia: 'ana', tess: 'leo', kayla: 'maya', jules: 'jo', owen: 'sam', imani: 'kai', dani: 'dani', marcus: 'marcus' };
  function keyOf(id) { return Object.keys(WHO).filter(function (k) { return WHO[k] === id; })[0] || id; }
  function pushInbox(now) {
    if (!init()) { return; }
    IB.q = '';
    var s = pushPage('inbox', 'r18-inbox', inboxHTML(), inboxTitle(), now);
    var q = $('#r18ibq', s); q.addEventListener('input', function () { filterInbox(q.value.trim()); });
    urlNow(); tick();
  }
  /* Requests (Instagram's message requests [d477bd3c]): people you share no Pool with land here, their own list */
  function pushRequests(now) {
    var h = '<header class="r17-ftop r18-ptop"><button type="button" class="r17-back" data-r18="pop" aria-label="Back to ' + inboxTitle() + '">' + gl('back') + '<span>' + inboxTitle() + '</span></button></header>' +
      '<div class="r18-psc"><div class="k-page"><div class="p8-head"><h1 class="k-title" tabindex="-1">Requests</h1></div>' +
      '<p class="r17-lede">From people you don’t share a Pool with. They won’t know you’ve seen it until you accept.</p>' +
      '<ul class="r18-rows r18-rows--req">' + (REQ.on ? '<li><button type="button" class="r18-row is-unread" data-r18="open" data-k="dm" data-id="dani"><img class="r18-row__f" src="' + faceSrc('dani') + '" alt="" draggable="false">' +
        '<span class="r18-row__t"><span class="r18-row__n">Dani</span><span class="r18-row__l">' + esc(lastOf('dani')) + '</span></span><span class="r18-row__e"><span class="r18-row__at">20 min</span><i class="r18-row__dot" aria-hidden="true"></i></span></button></li>' : '') + '</ul>' +
      (REQ.on ? '' : '<p class="r18-none">No requests</p>') + '<p class="r17-cap r18-foot">Example</p></div></div>';
    pushPage('requests', 'r18-reqs', h, 'Requests', now); urlNow(); tick();
  }

  /* =====================================================================================================================================
     A DM: the Pool chat's locked parts with no money and no water. The app's sky day page, the header in the page colour blurred, white
     bubbles for theirs (a face at the foot of their run, Messages), ink for yours; the composer floating with the float shadow
     ===================================================================================================================================== */
  var DM = { who: null, stk: {} };
  function dmMsgs(id) { return (TH[id] && TH[id].msgs) || []; }
  function stkSrc(k) { var st = R13.STK[k] || R13.STK.drippy; return st.src; }
  function msgHTML(m, i, id) {
    var me = m[0] === 'me', who = me ? 'you' : id, inner;
    var stuck = DM.stk[id + ':' + i];
    var stk = stuck ? '<span class="r18-tb" style="--r:' + (R13.TILT[stuck] || 0) + 'deg"><img src="' + stkSrc(stuck) + '" alt="" draggable="false"></span>' : '';
    if (m[1] === 'ph') {
      /* a photo moment: the locked photo moment, 240 wide in a DM, radius 24, the caption under it */
      var ph = TH[id] && TH[id].stuck && TH[id].stuck.at === i ? TH[id].stuck.k : null;
      inner = '<div class="r18-ph" data-i="' + i + '"><img src="' + m[2] + '" alt="' + esc(nm(who)) + '’s photo" draggable="false">' +
        (ph ? '<span class="b-stk is-mine r18-phstk" style="left:86%;top:15%;--r:-6deg;--w:56px"><img src="' + stkSrc(ph) + '" alt="" draggable="false"></span>' : '') + '</div>' +
        (m[3] ? '<p class="r18-cap">' + esc(m[3]) + '</p>' : '');
      return '<div class="b-row r18-m r18-m--ph' + (me ? ' is-me' : '') + '" data-who="' + who + '" data-g="1" data-i="' + i + '">' + (me ? '' : '<img class="b-av" src="' + faceSrc(id) + '" alt="" draggable="false">') + '<div class="b-col">' + inner + '</div></div>';
    }
    if (m[1] === 'stk') {
      return '<div class="b-row r18-m r18-m--stk' + (me ? ' is-me' : '') + '" data-who="' + who + '" data-g="1" data-i="' + i + '">' + (me ? '' : '<img class="b-av" src="' + faceSrc(id) + '" alt="" draggable="false">') +
        '<div class="b-col"><img class="r18-stkm" src="' + stkSrc(m[2]) + '" alt="' + esc(R13.STK[m[2]] ? R13.STK[m[2]].name : 'a') + ' sticker" draggable="false" style="--r:' + (R13.TILT[m[2]] || 0) + 'deg"></div></div>';
    }
    if (m[1] === 'card') { return dmCardRowHTML(m[2], i); }
    return '<div class="b-row r18-m' + (me ? ' is-me' : '') + '" data-who="' + who + '" data-g="1" data-i="' + i + '">' + (me ? '' : '<img class="b-av" src="' + faceSrc(id) + '" alt="" draggable="false">') +
      '<div class="b-col"><div class="b-bub r18-bub">' + esc(m[1]) + stk + '</div></div></div>';
  }
  function regroup(st) {
    var same = function (a, b) { return a && b && a.classList.contains('b-row') && b.classList.contains('b-row') && a.getAttribute('data-g') === '1' && b.getAttribute('data-g') === '1' && a.getAttribute('data-who') === b.getAttribute('data-who'); };
    $$('.b-row', st).forEach(function (r) { r.classList.toggle('is-first', !same(r.previousElementSibling, r)); r.classList.toggle('is-last', !same(r, r.nextElementSibling)); });
  }
  /* a new DM: the two faces, who you are to each other, then "Say hi with a sticker" above the sticker pill (Instagram's new chat
     [f82185a1], with Pool's own stickers) and a quiet "Start a Pool together" */
  function recentFour() { var l = (R13.MINE || []).concat(['drippy', 'nia', 'thermos', 'hiker', 'backpack']); return l.filter(function (k, i) { return l.indexOf(k) === i && R13.STK[k]; }).slice(0, 4); }
  function pillHTML(ctx) {
    return '<div class="r18-pill" role="group" aria-label="Stickers">' + recentFour().map(function (k) {
      return '<button type="button" class="r18-pill__s" data-r18="hi" data-ctx="' + ctx + '" data-k="' + k + '" aria-label="Send ' + esc(R13.STK[k].name) + ' sticker" style="--r:' + (R13.TILT[k] || 0) + 'deg"><img src="' + R13.STK[k].src + '" alt="" draggable="false"></button>';
    }).join('') + '</div>';
  }
  function introHTML(id) {
    var shared = sharedPools(id);
    return '<div class="r18-intro" id="r18intro"><span class="r17-dmf r18-dmf"><img src="' + faceSrc('you') + '" alt=""><img src="' + faceSrc(id) + '" alt=""></span>' +
      '<p class="r18-empty__t">You and ' + esc(nm(id)) + '</p></div>'; /* 18c: said once: the header carries "No Pools together yet" */
  }
  function emptyHTML(id) {
    var stranger = id === 'dani' || id === 'marcus';
    return '<div class="r18-empty" id="r18empty"><p class="r18-empty__k">Say hi with a sticker</p>' + pillHTML('dm') +
      (stranger ? '<p class="r18-empty__n">' + esc(nm(id)) + ' gets your first message as a request.</p>' : '') +
      '<button type="button" class="r17-quiet r18-empty__go" data-r18="nptogether">Start a Pool together</button></div>';
  }
  function dmHTML(id) {
    var msgs = dmMsgs(id), req = id === 'dani' && REQ.on && !REQ.accepted, sub = poolsWith(id) || inLine(id), n = esc(nm(id));
    var head = '<header class="b-head r18-dmhead" id="r18dmh"><div class="b-bar"><button type="button" class="b-circ" data-r18="pop" aria-label="Back">' + gl('back') + '</button><span></span></div>' +
      '<div class="b-ctr r18-dmwho"><button type="button" class="r18-dmname" data-r18="dmwho" aria-label="' + n + '’s page"><span class="b-name">' + n + '</span>' + '<span class="b-cline">' + esc(sub) + '</span></button></div></header>';
    var body = (msgs.length ? '' : introHTML(id)) + '<p class="r18-ex" id="r18dmex">Example</p>' + (msgs.length ? msgs.map(function (m, i) { return msgHTML(m, i, id); }).join('') : emptyHTML(id));
    var dock = req ? reqBarHTML() : composerHTML(id);
    return head + '<div class="b-scroll r18-dmsc" id="r18dmsc"><div class="b-stream r18-dmst" id="r18dmst" aria-live="polite">' + body + '</div></div>' +
      '<div class="r18-dmfade" aria-hidden="true"></div>' + '<div class="r18-dmdock" id="r18dmdock">' + dock + '</div>' + '<canvas class="r18-fx" id="r18dmfx" aria-hidden="true"></canvas>';
  }
  function composerHTML(id) {
    var n = esc(nm(id));
    return '<div class="b-comp r18-comp" id="r18comp"><form class="b-form" data-r18form autocomplete="off">' +
      '<button type="button" class="b-plus" id="r18plus" data-r18="plus" aria-label="More: start a Pool, a photo, a sticker" aria-haspopup="menu" aria-expanded="false">' + gl('plus') + '</button>' +
      '<input id="r18in" type="text" placeholder="Message" aria-label="Message ' + n + '" enterkeyhint="send">' +
      '<button type="button" class="b-dri" id="r18dri" data-r18="dri" aria-label="Ask Drippy" aria-haspopup="menu" aria-expanded="false"><img src="' + D.drippyImg + '" alt="" draggable="false"></button>' +
      '<button type="submit" class="b-send" aria-label="Send">' + K.icon('send') + '</button></form></div>';
  }
  /* a request (Instagram's): the composer is replaced by who they are to you, Accept (sun) and Delete (quiet) */
  function reqBarHTML() {
    return '<div class="r18-reqbar" id="r18reqbar"><p>Dani wants to message you.</p>' +
      '<button type="button" class="r17-sun" data-r18="accept">Accept</button><button type="button" class="r17-quiet" data-r18="delete">Delete</button></div>';
  }
  function pushDM(id, now) {
    if (!init()) { return; }
    id = WHO[id] || id; if (!D.people[id] || id === 'you') { return; }
    closePops(true);
    if (STACK[STACK.length - 1] === 'r18dm') { popPage(true); }
    DM.who = id;
    var s = pushPage('r18dm', 'r18-dm', dmHTML(id), 'Message ' + nm(id), now);
    if (TH[id] && TH[id].unread) { TH[id].unread = false; refreshDots(); }
    wireDM(s); urlNow(); log('dm:' + id);
    return s;
  }
  function dmScrollEnd(smooth) {
    var sc = $('#r18dmsc'); if (!sc) { return; }
    if (!smooth || calm) { sc.scrollTop = sc.scrollHeight; requestAnimationFrame(function () { sc.scrollTop = sc.scrollHeight; }); return; }
    var from = sc.scrollTop; KT.spring({ x0: 0, x1: 1, k: 110, c: 21, eps: 0.002, veps: 0.02, set: function (u) { sc.scrollTop = from + (sc.scrollHeight - sc.clientHeight - from) * u; } });
  }
  function dmMetrics(s) { var h = $('#r18dmh', s), d = $('#r18dmdock', s), c = d && d.firstElementChild; if (h) { s.style.setProperty('--b-top', h.offsetHeight + 'px'); } if (c) { s.style.setProperty('--r18-dock', (c.classList.contains('b-comp') ? 48 + 16 + 16 : d.offsetHeight) + 'px'); } }
  function wireDM(s) {
    mountCards(s);
    var sc = $('#r18dmsc', s); if (sc) { sc.addEventListener('scroll', function () { s.classList.toggle('is-scrolled', sc.scrollHeight > sc.clientHeight + 4 && sc.scrollTop > 8); }, { passive: true }); }
    regroup($('#r18dmst', s)); dmMetrics(s); requestAnimationFrame(function () { dmMetrics(s); dmScrollEnd(false); }); dmScrollEnd(false);
    wireComposer(s);
    wireStickers(s);
  }
  function wireComposer(s) {
    var f = $('form[data-r18form]', s), inp = $('#r18in', s); if (!f) { return; }
    inp.addEventListener('input', function () { f.classList.toggle('has-text', !!inp.value.trim()); });
    f.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); var t = inp.value.trim(); if (!t) { return; } inp.value = ''; f.classList.remove('has-text'); sendText(t); });
  }
  function appendMsg(m, anim) {
    var id = DM.who, l = dmMsgs(id); if (!TH[id]) { TH[id] = { msgs: [], at: 'Now' }; l = TH[id].msgs; }
    var st = $('#r18dmst'); if (!st) { l.push(m); return null; }
    var e = $('#r18empty', st); if (e) { e.remove(); }
    l.push(m); TH[id].at = 'Now'; addExtra(['dm', id]);
    st.insertAdjacentHTML('beforeend', msgHTML(m, l.length - 1, id));
    var el = st.lastElementChild; mountCards(el); regroup(st); dmScrollEnd(!!anim);
    if (anim && !calm && m[1] !== 'stk' && m[1] !== 'card') {
      var y = 14; el.style.transform = 'translateY(' + y + 'px)'; el.style.opacity = '0';
      KT.spring({ x0: y, x1: 0, k: 260, c: 24, eps: 0.3, veps: 6, set: function (v) { el.style.transform = Math.abs(v) < 0.05 ? '' : 'translateY(' + v.toFixed(2) + 'px)'; el.style.opacity = String(cl(1 - v / y * 1.4, 0, 1)); }, done: function () { el.style.transform = ''; el.style.opacity = ''; } });
    }
    return el;
  }
  function addExtra(r) { EXTRA = EXTRA.filter(function (q) { return !(q[0] === r[0] && q[1] === r[1]); }); EXTRA.unshift(r); }
  function sendText(t) { appendMsg(['me', t], true); log('dm:sent'); }

  /* ---------- the DM's + and Drippy's button: the drippy-popover part as it is (anchored above its button, 254 wide, radius 12, the float
     shadow, no scrim, three plain rows with a 22 line glyph). iMessage's + is where Apple Cash lives: the money path of a conversation ---------- */
  var POP = null;
  function closePops(now) {
    if (!POP) { return; } var p = POP; POP = null;
    var b = $('#' + p.btn); if (b) { b.setAttribute('aria-expanded', 'false'); }
    if (now || calm) { p.el.remove(); return; }
    p.el.classList.remove('is-open'); setTimeout(function () { p.el.remove(); }, 150);
  }
  function openPop(kind) {
    var btnId = kind === 'plus' ? 'r18plus' : 'r18dri', b = $('#' + btnId); if (!b) { return; }
    if (POP && POP.kind === kind) { closePops(); return; }
    closePops(true); closeStk(true);
    var who = nm(DM.who), items = kind === 'plus'
      ? [['newpool', 'Start a Pool with ' + who, 'np'], ['photo', 'Photo', 'photo'], ['sticker', 'Make a sticker', 'mk']]
      : [['time', 'Find a time for you two', 'time'], ['spot', 'Find a spot near you both', 'spot'], ['plan', 'Plan something together', 'plan']];
    var el = document.createElement('div'); el.className = 'b-asks r18-pop is-' + kind; el.setAttribute('role', 'menu'); el.setAttribute('aria-label', kind === 'plus' ? 'More' : 'Drippy');
    el.innerHTML = items.map(function (it) { return '<button type="button" class="b-ask" role="menuitem" data-r18="popi" data-a="' + it[2] + '">' + gl(it[0]) + '<span>' + esc(it[1]) + '</span></button>'; }).join('');
    $('#app').appendChild(el);
    var ar = appRect(), r = b.getBoundingClientRect(), w = 254, x = kind === 'plus' ? r.left - ar.left : r.right - ar.left - w;
    el.style.left = Math.round(cl(x, 8, ar.width - w - 8)) + 'px'; el.style.top = Math.round(r.top - ar.top - 8 - el.offsetHeight) + 'px';
    el.style.transformOrigin = (kind === 'plus' ? '22px' : 'calc(100% - 22px)') + ' 100%';
    POP = { kind: kind, el: el, btn: btnId }; b.setAttribute('aria-expanded', 'true');
    tick(); log('pop:' + kind);
    if (calm) { el.classList.add('is-open'); } else { el.getBoundingClientRect(); requestAnimationFrame(function () { el.classList.add('is-open'); }); }
  }
  function popItem(a) {
    closePops();
    if (a === 'np') { openNewPool({ from: 'dm', who: DM.who }); return; }
    if (a === 'photo') { toast('Example · your photos open here'); return; }
    if (a === 'mk') { toast('Example · make a sticker from a photo'); return; }
    if (a === 'time') { toast('Example · Drippy finds a time for you two'); return; }
    if (a === 'spot') { toast('Example · Drippy finds a spot near you both'); return; }
    if (a === 'plan') { toast('Example · Drippy plans it with you two'); return; }
  }

  /* ---------- stickers in a DM: double-tap any bubble or photo and your latest sticker slaps on (R17's double-tap); long-press opens the
     sticker popover (R17's look: the rest dims to white 60%, the message stays sharp, a white pill with the float shadow, your recent four
     and "+"). A pick flies onto the bubble's corner as a 28 die-cut, or onto a free spot of the photo at 56 ---------- */
  var SK = null;
  function msgOf(el) { return el && el.closest ? el.closest('#r18dmst .r18-m:not(.r18-m--stk):not(.r18-m--card)') : null; }
  function wireStickers(s) {
    var last = null, H = null;
    s.addEventListener('pointerup', function (e) {
      if (H) { clearTimeout(H.t); H = null; }
      var m = msgOf(e.target); if (!m || SK || (e.button != null && e.button > 0) || e.target.closest('.r18-pill, button')) { return; }
      var now = performance.now();
      if (last && last.m === m && now - last.t < 320 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30) { last = null; stickOn(m, latest(), e.clientX, e.clientY, false); return; }
      last = { m: m, t: now, x: e.clientX, y: e.clientY };
    });
    s.addEventListener('pointerdown', function (e) {
      if (SK && SK.eat) { SK.eat = false; }
      var m = msgOf(e.target); if (!m || SK || (e.button != null && e.button > 0)) { return; }
      H = { m: m, x: e.clientX, y: e.clientY, t: setTimeout(function () { if (H && H.m === m) { H = null; openStk(m); if (SK) { SK.eat = true; } } }, 450) };
    });
    s.addEventListener('pointermove', function (e) { if (H && Math.hypot(e.clientX - H.x, e.clientY - H.y) > 8) { clearTimeout(H.t); H = null; } });
    s.addEventListener('pointercancel', function () { if (H) { clearTimeout(H.t); H = null; } });
    s.addEventListener('contextmenu', function (e) { var m = msgOf(e.target); if (m) { e.preventDefault(); if (!SK) { openStk(m); } } });
    s.addEventListener('dblclick', function (e) { if (msgOf(e.target)) { e.preventDefault(); } });
  }
  function latest() { return recentFour()[0]; }
  function openStk(m) {
    closeStk(true); closePops(true);
    var st = $('#r18dmst'), sc = $('#r18dmsc'), s = sec('r18dm'); if (!st || !s) { return; }
    tick(true); log('stk:open');
    var dim = document.createElement('div'); dim.className = 'r17-dim r18-dim'; dim.setAttribute('aria-hidden', 'true'); s.appendChild(dim);
    m.classList.add('r18-held');
    var pop = document.createElement('div'); pop.className = 'r17-tb r18-stkpop'; pop.setAttribute('role', 'menu'); pop.setAttribute('aria-label', 'Stickers');
    pop.innerHTML = '<div class="r17-tb__r">' + recentFour().map(function (k) { return '<button type="button" class="b-ts" role="menuitem" data-r18="stkpick" data-k="' + k + '" style="--r:' + (R13.TILT[k] || 0) + 'deg" aria-label="' + esc(R13.STK[k].name) + ' sticker"><img src="' + R13.STK[k].src + '" alt="" draggable="false"></button>'; }).join('') + '</div>' +
      '<button type="button" class="b-mk" data-r18="stkmake" aria-label="Make a sticker from a photo">' + R13.ic('make') + '</button>';
    s.appendChild(pop);
    var sr = s.getBoundingClientRect(), tgt = $('.b-bub, .r18-ph', m), br = tgt.getBoundingClientRect(), w = pop.offsetWidth, me = m.classList.contains('is-me');
    /* 18b: above the held bubble's white plate (8pt around it), never over it; under it only when there's no room above */
    var top = br.top - sr.top - 8 - 8 - 56, under = top < (($('#r18dmh', s) || s).getBoundingClientRect().bottom - sr.top + 4);
    pop.style.top = (under ? br.bottom - sr.top + 8 + 8 : top) + 'px';
    pop.style.left = Math.round(cl(me ? br.right - sr.left - w : br.left - sr.left, 12, sr.width - w - 12)) + 'px';
    pop.style.transformOrigin = (me ? '90% ' : '10% ') + (under ? '0%' : '100%');
    if (sc) { sc.style.overflowY = 'hidden'; }
    SK = { m: m, el: pop, dim: dim };
    if (calm) { dim.style.opacity = '1'; return; }
    tween(0.18, function (v) { dim.style.opacity = String(v); });
    pop.style.opacity = '0'; pop.style.transform = 'translateY(' + (under ? -6 : 8) + 'px) scale(.9)';
    KT.spring({ x0: 0, x1: 1, k: 420, c: 2 * 0.8 * Math.sqrt(420), eps: 0.002, veps: 0.02, set: function (v) { pop.style.opacity = String(cl(v * 1.6, 0, 1)); pop.style.transform = v > 0.999 ? '' : 'translateY(' + ((under ? -6 : 8) * (1 - v)).toFixed(2) + 'px) scale(' + (0.9 + 0.1 * v).toFixed(4) + ')'; } });
  }
  function closeStk(now) {
    var o = SK; if (!o) { return; } SK = null;
    var sc = $('#r18dmsc'); if (sc) { sc.style.overflowY = ''; }
    var gone = function () { o.el.remove(); o.dim.remove(); o.m.classList.remove('r18-held'); };
    if (now || calm) { gone(); return; }
    o.el.style.pointerEvents = 'none';
    tween(0.18, function (v) { o.el.style.opacity = String(1 - v); o.dim.style.opacity = String(1 - v); }, gone);
  }
  /* a sticker slaps onto a message: on a bubble, its corner as a 28 die-cut (Messages' tapback place); on a photo, where you tapped (56) */
  function stickOn(m, k, x, y, fromPop, src) {
    var ph = $('.r18-ph', m), i = +m.getAttribute('data-i'), id = DM.who, ar = appRect();
    var land = function () {
      var el;
      if (ph) {
        var r = ph.getBoundingClientRect(), px = cl((x - r.left) / r.width * 100, 14, 86), py = cl((y - r.top) / r.height * 100, 14, 86);
        $$('.b-stk.is-new', ph).forEach(function (e) { e.remove(); });
        ph.insertAdjacentHTML('beforeend', '<span class="b-stk is-mine is-new" style="left:' + px.toFixed(1) + '%;top:' + py.toFixed(1) + '%;--r:' + (R13.TILT[k] || 0) + 'deg;--w:56px"><img src="' + stkSrc(k) + '" alt="" draggable="false"></span>');
        el = $('.b-stk.is-new', ph);
      } else {
        DM.stk[id + ':' + i] = k;
        var bub = $('.b-bub', m), old = $('.r18-tb', bub); if (old) { old.remove(); }
        bub.insertAdjacentHTML('beforeend', '<span class="r18-tb" style="--r:' + (R13.TILT[k] || 0) + 'deg"><img src="' + stkSrc(k) + '" alt="" draggable="false"></span>'); el = $('.r18-tb', bub);
      }
      thump(); log('stuck:' + i + ':' + k + ':' + (ph ? 'photo' : 'bubble'));
      if (el && !calm) { var rot = R13.TILT[k] || 0; var base = ph ? 'translate(-50%,-50%) ' : ''; KT.spring({ x0: 1.25, x1: 1, k: 520, c: 2 * 0.5 * Math.sqrt(520), eps: 0.002, veps: 0.02, set: function (v) { el.style.transform = base + 'rotate(' + rot + 'deg) scale(' + v.toFixed(4) + ')'; }, done: function () { el.style.transform = ''; } }); }
    };
    if (!fromPop || calm) { land(); return; }
    /* from the popover: the sticker flies on an arc to its place (as R17's tapback), then slaps */
    var tgt = ph ? { x: x, y: y } : (function () { var b = $('.b-bub', m).getBoundingClientRect(); return m.classList.contains('is-me') ? { x: b.left + 4, y: b.top + 4 } : { x: b.right - 4, y: b.top + 4 }; })();
    var fly = document.createElement('div'); fly.className = 'r17-fly'; fly.innerHTML = '<img src="' + stkSrc(k) + '" alt="">'; fly.style.width = '44px'; fly.style.height = '44px'; $('#app').appendChild(fly);
    var x0 = src.x - ar.left, y0 = src.y - ar.top, x1 = tgt.x - ar.left, y1 = tgt.y - ar.top, t = 0, s1 = ph ? 56 / 44 : 28 / 44;
    KT.anim(function (dt) {
      t += dt; var u = cl(t / 0.36, 0, 1), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      var xx = x0 + (x1 - x0) * e, yy = y0 + (y1 - y0) * e - 46 * Math.sin(Math.PI * u), sc = (1 + (s1 - 1) * e) * (1 + 0.15 * Math.sin(Math.PI * u));
      fly.style.transform = 'translate(' + (xx - 22).toFixed(2) + 'px,' + (yy - 22).toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')';
      if (u >= 1) { fly.remove(); land(); return false; } return true;
    });
  }
  /* "Say hi with a sticker": the sticker flies up from the pill and slaps into the thread as your first message (96, right-aligned, no
     bubble), a thump; the empty state fades */
  function sayHi(btn, ctx) {
    var k = btn.getAttribute('data-k'), ar = appRect(), im = $('img', btn).getBoundingClientRect();
    if (ctx === 'pool') { sayHiPool(btn, k); return; }
    var e = $('#r18empty'); log('hi:' + k);
    var fin = function () {
      var el = appendMsg(['me', 'stk', k], false); if (!el) { return; }
      var img = $('.r18-stkm', el); thump(); log('hi:landed');
      if (img && !calm) { KT.spring({ x0: 1.18, x1: 1, k: 520, c: 2 * 0.5 * Math.sqrt(520), eps: 0.002, veps: 0.02, set: function (v) { img.style.transform = 'rotate(' + (R13.TILT[k] || 0) + 'deg) scale(' + v.toFixed(4) + ')'; }, done: function () { img.style.transform = ''; } }); }
    };
    if (calm) { fin(); return; }
    if (e) { e.style.pointerEvents = 'none'; tween(0.2, function (v) { e.style.opacity = String(1 - v); }); }
    var sc = $('#r18dmsc'), stb = $('#r18dmdock').getBoundingClientRect();
    var tx = ar.right - 20 - 48 - ar.left, ty = stb.top - 24 - 48 - ar.top; /* where the 96 sticker sits: right-aligned at the foot of the thread */
    flyTo(k, im, tx, ty, 96, fin);
  }
  function flyTo(k, im, tx, ty, size, done) {
    var ar = appRect(), fly = document.createElement('div'); fly.className = 'r17-fly r18-fly'; fly.innerHTML = '<img src="' + stkSrc(k) + '" alt="">'; fly.style.width = size + 'px'; fly.style.height = size + 'px'; $('#app').appendChild(fly);
    var x0 = im.left + im.width / 2 - ar.left, y0 = im.top + im.height / 2 - ar.top, s0 = im.width / size, t = 0, rot = R13.TILT[k] || 0;
    tick(true);
    KT.anim(function (dt) {
      t += dt; var u = cl(t / 0.42, 0, 1), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      var x = x0 + (tx - x0) * e, y = y0 + (ty - y0) * e - 60 * Math.sin(Math.PI * u), sc = s0 + (1 - s0) * e;
      fly.style.transform = 'translate(' + (x - size / 2).toFixed(2) + 'px,' + (y - size / 2).toFixed(2) + 'px) rotate(' + rot + 'deg) scale(' + (sc * (1 + 0.12 * Math.sin(Math.PI * u))).toFixed(4) + ')';
      fly.style.setProperty('--lift', (Math.sin(Math.PI * u) * 0.8).toFixed(3));
      if (u >= 1) { fly.remove(); done(); return false; } return true;
    });
  }

  /* =====================================================================================================================================
     New message (Instagram's and Messages' "To:" [f82185a1]; XChat's new chat as a sheet [3c481bf6]): the sheet over the current screen
     ===================================================================================================================================== */
  var NM = { sheet: null };
  function personRow(id, q, kind) {
    return '<li><button type="button" class="r18-prow" data-r18="nmto" data-id="' + id + '"><img class="r18-row__f" src="' + faceSrc(id) + '" alt="" draggable="false">' +
      '<span class="r18-row__t"><span class="r18-row__n">' + hl(nm(id), q) + '</span><span class="r18-row__l">' + esc(inLine(id)) + '</span></span></button></li>';
  }
  function nmListHTML(q) {
    var m = function (id) { return !q || nm(id).toLowerCase().indexOf(q.toLowerCase()) >= 0; };
    if (q) {
      var l = PEOPLE_ALL.filter(m);
      return (l.length ? '<ul class="r18-rows">' + l.map(function (id) { return personRow(id, q); }).join('') + '</ul>' : '<p class="r18-none">No one called “' + esc(q) + '” on Pool yet</p>');
    }
    return '<button type="button" class="r18-row r18-row--np" data-r18="nmnew"><span class="r18-row__f r18-soft">' + gl('newpool') + '</span><span class="r18-row__t"><span class="r18-row__n"><b>New Pool</b></span><span class="r18-row__l">Chat and money together</span></span></button>' +
      '<h2 class="r18-sect r18-sect--l">In your Pools</h2><ul class="r18-rows">' + PEOPLE_IN.map(function (id) { return personRow(id, ''); }).join('') + '</ul>' +
      '<h2 class="r18-sect r18-sect--l">From your plans</h2><ul class="r18-rows">' + PEOPLE_PLANS.map(function (id) { return personRow(id, ''); }).join('') + '</ul>' +
      '<p class="r17-cap r18-foot">Anyone can message anyone. Someone you share no Pool with gets yours as a request.</p>';
  }
  function pageUnder() { var t = STACK[STACK.length - 1]; return t ? sec(t) : sec(S.screen === 'social' ? 'moments' : S.screen) || sec('home'); }
  function openNewMsg() {
    var K15 = R15K(); if (!K15 || K15.top()) { return; }
    closePops(true);
    $('#app').classList.add('r16-behind');
    var SH = K15.openSheet({ cls: 'r18-sheet r18-nmsh', page: pageUnder(), labelledby: 'r18nmt', tall: true,
      html: '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r18="nmx" aria-label="Close">' + gl('close') + '</button><span class="r18-ttl"><h1 class="r15-title" id="r18nmt" tabindex="-1">New message</h1><span class="r18-ttl__s">Example</span></span><span class="r16-top__sp" aria-hidden="true"></span></div>' +
        '<div class="r18-sbody" id="r18nmb"><label class="r17-srch r18-srch r18-srch--to"><span class="r17-srch__f"><input type="search" id="r18nmq" placeholder="To: name or @username" aria-label="To" autocomplete="off" enterkeyhint="search"></span></label>' +
        '<div id="r18nml">' + nmListHTML('') + '</div></div>',
      onClose: function () { NM.sheet = null; setTimeout(function () { if (!R15K().top()) { $('#app').classList.remove('r16-behind'); } }, calm ? 0 : 450); } });
    NM.sheet = SH; K15.riseSheet(SH);
    var q = $('#r18nmq', SH.el); q.addEventListener('input', function () { $('#r18nml', SH.el).innerHTML = nmListHTML(q.value.trim()); });
    focusTitle(SH, 'r18nmt'); if (!still) { q.focus({ preventScroll: true }); }
    log('newmsg:open');
  }
  /* focus goes to the sheet's title (R15's focusIn), never a ring on its first button */
  function focusTitle(SH, id) { var h = document.getElementById(id); if (h) { h.focus({ preventScroll: true }); } else { SH.el.tabIndex = -1; SH.el.focus({ preventScroll: true }); } }
  function closeNewMsg(after, quick) { var SH = NM.sheet; NM.sheet = null; if (SH) { R15K().closeSheet(SH, after || null, !!quick); } else if (after) { after(); } }

  /* =====================================================================================================================================
     New Pool: the sheet over the current screen, three steps, and the card is the progress (no step dots, no bar): one card at the top of
     every step that you build as you go. Monzo's Create Pot (the image on top, rows for the photo and the goal) [ba5aef17]; Instagram's new
     group chat (the link row first, round checks) [bd63ad6a]
     ===================================================================================================================================== */
  var NP = null;
  var IDEAS = ['Cabin weekend', 'Friday dinners', 'House stuff'];
  var NPPEOPLE = ['ana', 'leo', 'maya', 'jo', 'sam', 'kai'];
  function npCardW() { var short = window.innerHeight < 700; return NP && NP.step === 3 ? (short ? 168 : 240) : (short ? 280 : 350); } /* 18c: step 3 at 168 × 106 under 700 tall (four friends and Start show) */
  function npS3Short() { return !!NP && NP.step === 3 && window.innerHeight < 700; }
  /* the water band's depth; 18d: a card under 130 tall (the step 3 sticky card, step 1's with the keyboard up) keeps half of it for the
     photo, so the name sits wholly on the photo, well above the water */
  function bandH(h) { return h < 130 ? Math.max(56, Math.round(h * 0.5)) : Math.max(80, Math.round(h * 0.41)); }
  function tinyCls(el, w) { el.classList.toggle('is-tiny', w / 1.586 < 130); }
  /* ---------- the card being made: Home's front card as it will look in your Wallet (k-card: the cover above, its top scrim, the Pool's
     water band at the bottom with the name, the amount in Titan One and the faces stack with "1 in"). No photo yet: the card is the Pool's
     colour with the water's deepening. The water is R14's engine (the Pool page's own), so it tilts with the phone and takes the drop ---------- */
  function Card(host, o) {
    var C = { o: o, col: o.col || 'red', cover: o.cover || null, members: o.members || ['you'], name: o.name || '', amt: o.amt || 0, covered: false };
    host.innerHTML = '<div class="r18-card k-card' + (C.cover ? '' : ' is-solid') + '" style="--w:' + (o.w || 350) + 'px">' +
      '<span class="r18-card__bg" aria-hidden="true"></span><img class="k-card__photo r18-card__ph" alt="" draggable="false"' + (C.cover ? ' src="' + C.cover + '"' : ' hidden') + '>' +
      '<span class="r18-card__sea" aria-hidden="true"></span><span class="r18-card__mul" aria-hidden="true"><img alt="" draggable="false"' + (C.cover ? ' src="' + C.cover + '"' : '') + '></span>' +
      '<canvas class="r18-card__fx" aria-hidden="true"></canvas>' +
      '<span class="k-card__in r18-card__in"><span class="k-card__top"><span class="k-card__name r18-card__name"></span></span>' +
      '<span class="p8-cbot"><span class="p8-cmoney"><span class="k-card__amt k-money r18-card__amt"></span><span class="k-card__meta r18-card__meta"></span></span><span class="k-faces r18-card__faces"></span></span></span>' +
      (o.pool ? '' : '<span class="r18-card__cov" aria-hidden="true"><span class="r18-card__ct"><b class="r18-card__cn r18-w" data-w="name"></b><span class="r18-card__wm r18-w" data-w="pool">Pool</span></span><span class="r18-card__cb"><span class="r18-w" data-w="holder">' + ME.name + '</span><span class="r18-w" data-w="l4">•• ' + (o.l4 || ME.l4) + '</span></span></span>') +
      '</div>';
    var el = C.el = $('.r18-card', host), sea = $('.r18-card__sea', el), fx = $('.r18-card__fx', el);
    el.classList.toggle('is-small', (o.w || 350) <= 240); /* 18c: a small card's cover is cropped faces-first */
    tinyCls(el, o.w || 350); el._r18C = C; /* 18d: under 130 tall: 10/14 padding, money-row amount, smaller faces */
    C.paint = function () {
      var c = COLS[C.col];
      el.style.setProperty('--c', c.c); el.style.setProperty('--cd', c.band); el.style.setProperty('--ck', c.dark); el.style.setProperty('--cw', c.word);
      el.classList.toggle('is-light', c.word !== '#FFFFFF');
      $('.r18-card__name', el).textContent = C.name || 'New Pool';
      if (!o.pool) { $('.r18-card__cn', el).textContent = C.name || 'New Pool'; }
      $('.r18-card__amt', el).textContent = money(C.amt);
      $('.r18-card__meta', el).textContent = C.members.length + ' in';
      C.faces();
    };
    C.faces = function () { $('.r18-card__faces', el).innerHTML = C.members.slice(0, 4).map(function (id) { return '<img class="k-av" src="' + faceSrc(id) + '" alt="" data-f="' + id + '" draggable="false">'; }).join(''); };
    C.F = KT.Fluid(sea, { cls: 'r18-card__fl', color: COLS[C.col].c, deep: COLS[C.col].band, line: 'rgba(255,255,255,.42)', lineW: 1.1, c: 430, damp: 2.4, tiltK: 0.1, depth: bandH(el.offsetHeight || 221), swell: 1.4, swellS: 0.55, amb: 1 });
    C.size = function (w, anim, done) {
      var w0 = el.offsetWidth || w, h1 = Math.round(w / 1.586);
      var go = function (v) { var ww = w0 + (w - w0) * v; el.style.setProperty('--w', ww.toFixed(2) + 'px'); el.classList.toggle('is-small', ww <= 240.5); tinyCls(el, ww); if (!C.covered) { C.F.depth(bandH(ww / 1.586)); C.F.lv = C.F.tg; } };
      if (!anim || calm) { go(1); if (done) { done(); } return; }
      present(go, done, 21, 0.8);
    };
    C.setName = function (n) { C.name = n; $('.r18-card__name', el).textContent = n || 'New Pool'; if (!o.pool) { $('.r18-card__cn', el).textContent = n || 'New Pool'; } };
    C.setCover = function (src, anim) {
      var im = $('.r18-card__ph', el), mul = $('.r18-card__mul img', el); C.cover = src;
      mul.src = src; im.hidden = false;
      if (!anim || calm) { im.src = src; el.classList.remove('is-solid'); im.style.opacity = ''; return; }
      im.style.opacity = '0'; im.src = src; el.classList.remove('is-solid');
      tween(0.2, function (v) { im.style.opacity = String(v); }, function () { im.style.opacity = ''; }, function (u) { return u; });
    };
    /* tap a colour, and it drops in: the locked teardrop in the new colour falls from the card's top edge onto the band's surface (gravity,
       about 300ms), crowns, and the colour blooms out through the band from where it landed (a radial reveal, 420ms, ease-out) under one slosh.
       A tick as it lets go, a soft thump as it lands. The photo above is untouched; with no photo the card's own colour blooms too */
    C.setColour = function (col, xf, done) {
      if (col === C.col && !C.busy) { if (done) { done(); } return; }
      var c1 = COLS[col], F = C.F;
      var finish = function () { C.col = col; F.o.color = c1.c; F.o.deep = c1.band; F.o.drop = null; C.paint(); var c = fx.getContext('2d'); c.clearRect(0, 0, fx.width, fx.height); C.busy = false; log('color:' + col); if (done) { done(); } };
      if (calm) {
        /* reduced motion: a 200ms crossfade, no drop */
        C.busy = true; el.style.transition = 'opacity 100ms linear'; el.style.opacity = '.4'; setTimeout(function () { finish(); el.style.opacity = ''; setTimeout(function () { el.style.transition = ''; }, 120); }, still ? 0 : 100); return;
      }
      C.busy = true;
      var W = el.offsetWidth, H = el.offsetHeight, d = Math.min(2, window.devicePixelRatio || 1);
      fx.width = Math.round(W * d); fx.height = Math.round(H * d); var c = fx.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
      /* 18b: the drop is about 20pt (a 7.5 bead and its tail), so it reads over the photo */
      var x = W * (xf == null ? 0.62 : xf), R = 7.5, y = -R, vy = 0, G = 2900, phase = 0, t = 0, rMax = 0, land = 0, bx = x;
      log('drop:start'); tick(); log('drop:fall');
      KT.anim(function (dt) {
        if (!el.isConnected) { return false; }
        t += dt;
        if (phase === 0) {
          c.clearRect(0, 0, W, H);
          vy += G * dt; y += vy * dt;
          var sy = F.sy(x);
          c.save(); c.fillStyle = c1.c; c.translate(x, y); tear(c, 0, 0, R, R * (0.6 + Math.min(0.4, vy / 1300))); c.restore();
          if (y + R * 0.5 >= sy) {
            phase = 1; t = 0; land = sy; log('drop:land'); thump(); c.clearRect(0, 0, W, H);
            F.o.drop = c1.c; F.hit(x, 0.62, 7); F.spread(70);
            rMax = Math.max(Math.hypot(x, land), Math.hypot(W - x, land), Math.hypot(x, H - land), Math.hypot(W - x, H - land)) + 4;
          }
          return true;
        }
        /* the bloom: the new colour spreads like dye through the band (and the card's own colour if there's no photo) from where it landed, a
           soft front (18pt feather). 18b: drawn into the water's own canvas, after the water, so it is clipped to the band's own rounded
           shape (no sliver of the old colour at its corner) */
        var u = cl(t / 0.42, 0, 1), e = 1 - Math.pow(1 - u, 3), r = rMax * e, g2 = F.x, Wd = F.W || W, Hd = F.CH || H;
        if (!C.logged) { C.logged = 1; log('bloom:start'); }
        g2.save();
        var top = F.CH - F.lv - 6, fe = 18;
        /* paint the new water (and the card's colour if there's no photo) off screen, keep it only inside the soft front, lay it on the water */
        var off = C._off || (C._off = document.createElement('canvas'));
        if (off.width !== g2.canvas.width || off.height !== g2.canvas.height) { off.width = g2.canvas.width; off.height = g2.canvas.height; }
        var o2 = off.getContext('2d'); o2.setTransform(1, 0, 0, 1, 0, 0); o2.clearRect(0, 0, off.width, off.height); o2.setTransform(d, 0, 0, d, 0, 0);
        if (!C.cover) { var gb = o2.createLinearGradient(0, 0, Wd * 0.6, Hd); gb.addColorStop(0, c1.c); gb.addColorStop(1, c1.dark); o2.fillStyle = gb; o2.fillRect(0, 0, Wd, Hd); }
        var g = o2.createLinearGradient(0, top, 0, Hd); g.addColorStop(0, c1.c); g.addColorStop(1, c1.band);
        o2.beginPath(); o2.moveTo(0, Hd + 2); for (var xx = 0; xx <= Wd; xx += 3) { o2.lineTo(xx, F.sy(xx)); } o2.lineTo(Wd, F.sy(Wd)); o2.lineTo(Wd, Hd + 2); o2.closePath(); o2.fillStyle = g; o2.fill();
        var rg2 = o2.createRadialGradient(bx, land, 0, bx, land, Math.max(1, r + fe)); rg2.addColorStop(0, 'rgba(0,0,0,1)'); rg2.addColorStop(cl(r / (r + fe), 0, 0.999), 'rgba(0,0,0,1)'); rg2.addColorStop(1, 'rgba(0,0,0,0)');
        o2.globalCompositeOperation = 'destination-in'; o2.fillStyle = rg2; o2.fillRect(0, 0, Wd, Hd); o2.globalCompositeOperation = 'source-over';
        g2.setTransform(1, 0, 0, 1, 0, 0); g2.drawImage(off, 0, 0); g2.restore();
        if (u >= 1) { finish(); return false; }
        return true;
      });
    };
    /* the covered words (Pool, the holder, the last four; the Pool's name over the band's): each writes in (the locked 120ms wipe) once the
       water covers its place */
    function covWords() { return $$('.r18-card__cov .r18-w', el); }
    function wordTop(w) { var r = w.getBoundingClientRect(), cr = el.getBoundingClientRect(), k = (cr.height / (el.offsetHeight || cr.height)) || 1; return (r.top - cr.top) / k; }
    /* Fill the card's locked surge: the water rises from its band and covers the whole card (your card). "Cabin weekend" stays the whole way;
       only the amount and the faces fade as the water passes them; "Pool", the holder and the last four write in as the water covers their
       places. Ticks every 10% of the rise, a thump at the top; then one R15b tilt slosh, then the card follows the phone's tilt */
    C.fill = function (done) {
      var F = C.F, H = el.offsetHeight, d0 = F.lv, d1 = H + 28, lastQ = 0, t = 0;
      el.classList.add('is-filling');
      var end = function () { C.covered = true; covWords().forEach(function (w) { w.classList.add('is-on'); }); el.classList.add('is-covered'); el.classList.remove('is-filling'); log('fill:covered'); thump();
        if (calm) { if (done) { done(); } return; }
        C.slosh(function () { C.live(); if (done) { done(); } }); };
      if (calm) { F.depth(d1); F.lv = F.tg = d1; end(); return; }
      log('fill:start');
      F.o.swell = 0.8;
      var k = 0, kv = 0, w = 9, z = 0.62, ws = covWords();
      KT.anim(function (dt) {
        if (!el.isConnected) { return false; }
        if (!dt) { return true; }
        t += dt;
        for (var i = 0, h = dt / 4; i < 4; i++) { var a = w * w * (1 - k) - 2 * z * w * kv; kv += a * h; k += kv * h; }
        var dv = d0 + (d1 - d0) * k; F.lv = F.tg = dv;
        var surf = H - dv; /* the surface, from the card's top */
        ws.forEach(function (wd) { if (!wd.classList.contains('is-on') && t > 0.14 && surf < wordTop(wd) - 2) { wd.classList.add('is-on'); log('fill:word:' + (wd.getAttribute('data-w') || '')); if (wd.getAttribute('data-w') === 'name') { el.classList.add('is-named'); } } });
        var q = Math.floor(cl(k, 0, 1) * 10); if (q > lastQ) { lastQ = q; if (q < 10) { tick(); log('fill:tick:' + q); } }
        if (k > 0.98 && !C.topped) { C.topped = 1; F.shove(-60); }
        if (Math.abs(1 - k) < 0.004 && Math.abs(kv) < 0.03) { F.lv = F.tg = d1; end(); return false; }
        return true;
      });
    };
    /* the gap at the top (R15b's tilt): the level drops to show the Pool's cover; the words over the gap turn white over Home's top scrim */
    C.gap = 0;
    C.setGap = function (dp) {
      var F = C.F, H = el.offsetHeight; C.gap = dp;
      F.lv = F.tg = H + 28 - dp;
      var open = dp > 32; if (open !== el.classList.contains('is-gap')) { el.classList.toggle('is-gap', open); log(open ? 'slosh:open' : 'slosh:close'); }
    };
    /* one R15b tilt slosh, played once: the level drops on one side to show the cover for about 400ms, then flows back over */
    C.slosh = function (done) {
      var H = el.offsetHeight, D = 28 + H / 3, t = 0, F = C.F;
      log('slosh:start');
      KT.anim(function (dt) {
        if (!el.isConnected) { return false; }
        t += dt;
        var dp = t < 0.16 ? D * (1 - Math.pow(1 - t / 0.16, 3)) : t < 0.26 ? D : t < 0.56 ? D * (1 - (function (u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; })((t - 0.26) / 0.3)) : 0;
        F.o.bias = (t < 0.56 ? 0.09 * Math.sin(Math.PI * Math.min(1, t / 0.56)) : 0);
        C.setGap(dp);
        if (t >= 0.56) { F.o.bias = 0; C.setGap(0); F.shove(40); log('slosh:end'); if (done) { done(); } return false; }
        return true;
      });
    };
    /* then the card follows the phone's tilt as the card screen's does (R15b): tilt hard and the level drops up to a third of the card */
    C.live = function () {
      var H = el.offsetHeight, D = 28 + H / 3, g = 0, gv = 0;
      KT.anim(function (dt) {
        if (!el.isConnected) { return false; }
        if (!dt) { return true; }
        var T = KT.T, want = T.on ? cl(Math.abs(T.g) / 0.436, 0, 1) * D : 0;
        for (var i = 0, h = dt / 4; i < 4; i++) { gv += (100 * (want - g) - 2 * 0.8 * 10 * gv) * h; g += gv * h; }
        if (Math.abs(g - C.gap) > 0.05) { C.setGap(Math.max(0, g)); }
        return true;
      });
    };
    C.paint();
    return C;
  }
  /* the locked drop's shape (R17's tear: a bead with a pointed top) */
  function tear(c, x, y, r, L) {
    var tip = y - r - L;
    c.beginPath(); c.moveTo(x, tip);
    c.bezierCurveTo(x + r * 0.16, tip + L * 0.6, x + r, y - r * 0.95, x + r, y);
    c.arc(x, y, r, 0, Math.PI);
    c.bezierCurveTo(x - r, y - r * 0.95, x - r * 0.16, tip + L * 0.6, x, tip);
    c.closePath(); c.fill();
  }

  function npTop() {
    var back = NP.step > 1;
    return '<div class="r15-top r16-top r18-nptop"><button type="button" class="r15-circ" data-r18="' + (back ? 'npback' : 'npx') + '" aria-label="' + (back ? 'Back' : 'Close') + '">' + gl(back ? 'back' : 'close') + '</button>' +
      '<span class="r18-ttl"><h1 class="r15-title" id="r18npt" tabindex="-1">' + (npS3Short() ? 'Who’s in?' : 'New Pool') + '</h1><span class="r18-ttl__s">Example</span></span><span class="r16-top__sp" aria-hidden="true"></span></div>'; /* 18c: under 700 tall, step 3's question takes the title slot */
  }
  function step1HTML() {
    return '<div class="r18-step" data-step="1"><h2 class="r18-np__h" id="r18nph1">Name your Pool</h2>' +
      '<label class="r18-field"><input id="r18npname" type="text" maxlength="28" placeholder="Pool name" aria-labelledby="r18nph1" autocomplete="off" enterkeyhint="next" value="' + esc(NP.name) + '"></label>' +
      '<div class="r18-ideas" role="group" aria-label="Ideas">' + IDEAS.map(function (n) { return '<button type="button" class="r18-idea" data-r18="idea" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div></div>';
  }
  function coverName() { if (!NP.cover) { return 'Choose one'; } var c = COVERS.filter(function (x) { return x[1] === NP.cover; })[0]; return c ? c[2] : 'Your photo'; }
  function step2HTML() {
    return '<div class="r18-step" data-step="2"><h2 class="r18-np__h">Make it yours</h2><ul class="r18-set">' +
      '<li class="r18-set__r r18-set__r--col">' + gl('drop', 'r18-set__i') + '<span class="r18-set__l" id="r18coll">Color</span><span class="r18-sws" role="radiogroup" aria-labelledby="r18coll">' + COLK.map(function (k, i) {
        return '<button type="button" class="r18-sw" role="radio" aria-checked="' + (NP.col === k) + '" data-r18="col" data-c="' + k + '" data-i="' + i + '" aria-label="' + COLS[k].name + '" style="--c:' + COLS[k].c + ';--cd:' + COLS[k].band + '"></button>';
      }).join('') + '</span></li>' +
      '<li><button type="button" class="r18-set__r" data-r18="cover">' + gl('photo', 'r18-set__i') + '<span class="r18-set__t"><span>Cover photo</span><span id="r18covv">' + esc(coverName()) + '</span></span>' + gl('chev', 'r18-chev') + '</button></li>' +
      '<li><button type="button" class="r18-set__r" data-r18="goal">' + gl('flag', 'r18-set__i') + '<span class="r18-set__t"><span>Goal</span><span id="r18goalv">' + (NP.goal ? money(NP.goal) : 'Optional') + '</span></span>' + gl('chev', 'r18-chev') + '</button></li></ul></div>';
  }
  function peopleRow(id, q) {
    var on = NP.people.indexOf(id) >= 0;
    return '<li><button type="button" class="r18-prow r18-prow--pick" role="checkbox" aria-checked="' + on + '" data-r18="tick" data-id="' + id + '"><img class="r18-row__f" src="' + faceSrc(id) + '" alt="" draggable="false">' +
      '<span class="r18-row__t"><span class="r18-row__n">' + hl(nm(id), q || '') + '</span><span class="r18-row__l">' + esc(inLine(id)) + '</span></span><span class="r18-chk" aria-hidden="true">' + gl('check') + '</span></button></li>';
  }
  function step3HTML() {
    var list = NPPEOPLE.slice(); if (NP.who && list.indexOf(NP.who) > 0) { list.splice(list.indexOf(NP.who), 1); list.unshift(NP.who); }
    return '<div class="r18-step" data-step="3"><h2 class="r18-np__h">Who’s in?</h2>' +
      '<label class="r17-srch r18-srch"><span class="r17-srch__f">' + gl('search', 'r17-srch__i') + '<input type="search" id="r18npq" placeholder="Search people" aria-label="Search people" autocomplete="off" enterkeyhint="search"></span></label>' +
      '<h3 class="r18-sect r18-sect--l">Friends on Pool</h3><ul class="r18-rows" id="r18npl">' + list.map(function (id) { return peopleRow(id); }).join('') + '</ul>' +
      '<button type="button" class="r18-row r18-row--link" data-r18="share"><span class="r18-row__f r18-soft">' + gl('link') + '</span><span class="r18-row__t"><span class="r18-row__n"><b>Invite with a link</b></span><span class="r18-row__l">Anyone with it can join · turn it off any time</span></span></button></div>'; /* 18c: the friends first, the link after them */
  }
  function npDock() {
    var t = NP.step < 3 ? 'Next' : 'Start ' + (NP.name || 'New Pool'), off = NP.step === 1 && !NP.name.trim();
    return '<button type="button" class="r17-sun r18-npgo" id="r18npgo" data-r18="npnext"' + (off ? ' disabled' : '') + '>' + esc(t) + '</button>';
  }
  function npHTML() {
    return npTop() + '<div class="r18-npb" id="r18npb"><div class="r18-npcw" id="r18npcw"></div><div class="r18-steps" id="r18steps">' + stepHTML(NP.step) + '</div></div>' +
      '<div class="r18-npdock" id="r18npdock">' + npDock() + '</div>';
  }
  function stepHTML(n) { return n === 1 ? step1HTML() : n === 2 ? step2HTML() : step3HTML(); }
  function openNewPool(o) {
    if (!init()) { return; }
    o = o || {};
    var K15 = R15K(); if (!K15) { return; }
    if (K15.top()) { var t = K15.top(); if (NM.sheet === t) { closeNewMsg(null, true); } else { return; } }
    closePops(true); closeStk(true);
    NP = { step: o.step || 1, name: o.name || '', col: o.col || 'red', cover: o.cover || null, coverKey: null, goal: o.goal || 0, people: [], from: o.from || 'home', who: o.who || null, sheet: null };
    if (NP.who) { NP.people.push(NP.who); }
    (o.people || []).forEach(function (id) { if (NP.people.indexOf(id) < 0) { NP.people.push(id); } });
    $('#app').classList.add('r16-behind');
    var SH = K15.openSheet({ cls: 'r18-sheet r18-npsh', page: pageUnder(), labelledby: 'r18npt', tall: true, html: npHTML(),
      onClose: function () { if (NP && NP.sheet === SH) { NP.sheet = null; } setTimeout(function () { if (!R15K().top()) { $('#app').classList.remove('r16-behind'); } }, calm ? 0 : 450); } });
    NP.sheet = SH; SH.el.classList.toggle('is-s3', NP.step === 3); /* 18b: a deep link to step 3 gets step 3's sticky card too */
    NP.card = Card($('#r18npcw', SH.el), { name: NP.name, col: NP.col, cover: NP.cover, members: ['you'].concat(NP.people), amt: 0, w: npCardW() });
    fit(); K15.riseSheet(SH, function () { fit(); });
    wireStep(); log('np:open:' + NP.from + ':' + NP.step);
    focusTitle(SH, 'r18npt');
    if (NP.step === 1 && !still) { var i = $('#r18npname', SH.el); if (i) { i.focus({ preventScroll: true }); } }
    kbWatch();
    return SH;
  }
  /* the keyboard (visualViewport, as R17's --r17-kb): the sun sits above it; on a short view the title steps aside and the card shrinks */
  function kbWatch() {
    var vv = window.visualViewport; if (!vv || kbWatch.on) { return; } kbWatch.on = 1;
    var f = function () { if (!NP || !NP.sheet) { return; } var kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop); NP.sheet.el.style.setProperty('--r18-kb', kb + 'px'); fit(); };
    vv.addEventListener('resize', f); vv.addEventListener('scroll', f);
  }
  /* 18b: on a short view (the keyboard up), the card scales to fit whole (down to 200 × 126); the ideas go when there's no room for them
     above the keyboard, then the title, so the field, the whole card and Next all show */
  function fit() {
    if (!NP || !NP.sheet) { return; }
    var el = NP.sheet.el, b = $('#r18npb', el), steps = $('#r18steps', el), base = npCardW();
    if (NP.step !== 1) { el.classList.remove('is-short', 'is-noideas'); if (NP.card && Math.abs((NP.card.el.offsetWidth || 0) - base) > 1 && !NP.sizing) { NP.card.size(base, false); } return; }
    var room = function () { var cs = getComputedStyle(b); return b.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - steps.offsetHeight - 4; };
    el.classList.remove('is-short', 'is-noideas');
    if (room() < base / 1.586) { if (room() < 126) { el.classList.add('is-noideas'); } if (room() < 126) { el.classList.add('is-short'); } }
    var w = Math.round(cl(room() * 1.586, 200, base));
    if (NP.card && Math.abs((NP.card.el.offsetWidth || 0) - w) > 1 && !NP.sizing) { NP.card.size(w, false); }
    b.scrollTop = 0;
  }
  function wireStep() {
    var el = NP.sheet.el, i = $('#r18npname', el), q = $('#r18npq', el);
    if (i) {
      i.addEventListener('input', function () { NP.name = i.value; NP.card.setName(i.value.trim()); var g = $('#r18npgo', el); g.disabled = !i.value.trim(); });
      i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && i.value.trim()) { e.preventDefault(); npNext(); } });
      i.addEventListener('focus', function () { setTimeout(fit, 60); });
    }
    if (q) { q.addEventListener('input', function () { var v = q.value.trim().toLowerCase(); $$('#r18npl li', el).forEach(function (li) { var b = $('[data-id]', li), id = b.getAttribute('data-id'); li.hidden = !!v && nm(id).toLowerCase().indexOf(v) < 0; $('.r18-row__n', li).innerHTML = hl(nm(id), v); }); }); }
  }
  /* the steps move like pages inside the sheet (iOS push, 240ms); the card stays where it is: it is the progress */
  function goStep(n, dir) {
    var el = NP.sheet.el, box = $('#r18steps', el), old = box.firstElementChild;
    NP.step = n; log('np:step:' + n);
    $('.r15-top', el).outerHTML = npTop(); $('#r18npdock', el).innerHTML = npDock();
    var nu = document.createElement('div'); nu.innerHTML = stepHTML(n); nu = nu.firstElementChild;
    var w = npCardW();
    if (calm) { box.innerHTML = ''; box.appendChild(nu); NP.card.size(w, false); el.classList.toggle('is-s3', n === 3); wireStep(); fit(); focusStep(); return; }
    box.appendChild(nu); nu.style.position = 'absolute'; nu.style.top = '0'; nu.style.left = '0'; nu.style.right = '0';
    var W = box.offsetWidth || 350, sgn = dir < 0 ? -1 : 1;
    nu.style.transform = 'translateX(' + (sgn * W) + 'px)';
    tween(0.24, function (v) { nu.style.transform = 'translateX(' + (sgn * W * (1 - v)).toFixed(1) + 'px)'; old.style.transform = 'translateX(' + (-sgn * W * 0.3 * v).toFixed(1) + 'px)'; old.style.opacity = String(1 - v); },
      function () { old.remove(); nu.style.position = ''; nu.style.transform = ''; wireStep(); fit(); focusStep(); });
    /* step 3: the card shrinks to 240 × 151 on Card present's spring (ζ 0.8) to make room; back from 3, it grows again */
    el.classList.toggle('is-s3', n === 3);
    if (Math.abs((NP.card.el.offsetWidth || 0) - w) > 1) { NP.sizing = true; NP.card.size(w, true, function () { NP.sizing = false; }); }
  }
  function focusStep() { if (NP.step === 1 && !still) { var i = $('#r18npname', NP.sheet.el); if (i) { i.focus({ preventScroll: true }); } } }
  function npNext() {
    if (!NP) { return; }
    if (NP.step === 1) { if (!NP.name.trim()) { return; } var i = $('#r18npname', NP.sheet.el); if (i) { i.blur(); } NP.name = NP.name.trim(); tick(); goStep(2, 1); return; }
    if (NP.step === 2) { tick(); goStep(3, 1); return; }
    startPool();
  }
  function npBack() { if (!NP || NP.step < 2) { return; } tick(); goStep(NP.step - 1, -1); }
  function npClose() { var SH = NP && NP.sheet; if (SH) { R15K().closeSheet(SH); } NP = null; log('np:close'); }
  /* the colour: a tick on a swatch; it drops in */
  function pickColour(b) {
    var k = b.getAttribute('data-c'); if (!NP || NP.card.busy) { return; }
    $$('.r18-sw', NP.sheet.el).forEach(function (s) { s.setAttribute('aria-checked', String(s === b)); });
    if (k === NP.col) { return; }
    NP.col = k; tick(true); log('swatch:' + k);
    NP.card.setColour(k, [0.38, 0.46, 0.54, 0.62][+b.getAttribute('data-i')] || 0.5);
  }
  /* ---------- Cover photo: a small sheet (Monzo's and Partiful's cover pickers): Your photos (the system photo picker) and Examples ---------- */
  var CV = null;
  function openCover() {
    var K15 = R15K(); if (!K15 || !NP) { return; }
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r18-sheet r18-cvsh', page: pageUnder(), labelledby: 'r18cvt',
      html: '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r18="cvx" aria-label="Close">' + gl('close') + '</button><h1 class="r15-title" id="r18cvt" tabindex="-1">Cover photo</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
        '<div class="r18-sbody"><label class="r18-row r18-row--file"><span class="r18-row__f r18-soft">' + gl('photo') + '</span><span class="r18-row__t"><span class="r18-row__n"><b>Your photos</b></span><span class="r18-row__l">Pick one from your library</span></span>' + gl('chev', 'r18-chev') +
        '<input type="file" accept="image/*" id="r18cvf" aria-label="Your photos"></label>' +
        '<h2 class="r18-sect r18-sect--l">Examples</h2><div class="r17-grid r18-grid">' + COVERS.map(function (c) {
          return '<button type="button" class="r17-tile r18-tile" data-r18="cvpick" data-src="' + c[1] + '" aria-label="' + esc(c[2]) + '"' + (NP.cover === c[1] ? ' aria-pressed="true"' : '') + '><img src="' + c[1] + '" alt="" draggable="false"></button>';
        }).join('') + '</div></div>',
      onClose: function () { CV = null; } });
    CV = SH; K15.riseSheet(SH); focusTitle(SH, 'r18cvt'); tick(); log('cover:open');
    $('#r18cvf', SH.el).addEventListener('change', function (e) { var f = e.target.files && e.target.files[0]; if (f) { setCover(URL.createObjectURL(f), 'Your photo'); } });
  }
  function setCover(src) {
    if (!NP) { return; }
    NP.cover = src; var v = $('#r18covv'); if (v) { v.textContent = coverName(); }
    var go = function () { NP.card.setCover(src, true); log('cover:set'); };
    if (CV) { R15K().closeSheet(CV, go); CV = null; } else { go(); }
    tick();
  }
  /* ---------- Goal: a sheet with the locked Amount screen's keypad as it is (R9; Cash App's amount entry) ---------- */
  var GO = null;
  function openGoal() {
    var K15 = R15K(); if (!K15 || !NP) { return; }
    GO = { v: NP.goal ? String(NP.goal) : '' };
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r18-sheet r18-gosh', page: pageUnder(), labelledby: 'r18got',
      html: '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r18="gox" aria-label="Close">' + gl('close') + '</button><span class="r16-top__sp" aria-hidden="true"></span></div>' +
        '<div class="r18-sbody r18-goal"><h1 class="r18-np__h r18-goal__h" id="r18got" tabindex="-1">Saving for something?</h1><p class="k-money r18-goal__v" id="r18gov" aria-live="polite">$0</p>' +
        '<div class="p8-keys r18-keys">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map(function (k) {
          return k === '' ? '<span aria-hidden="true"></span>' : '<button type="button" class="p8-key" data-r18="key" data-k="' + k + '"' + (k === 'del' ? ' aria-label="Delete"' : '') + '>' + (k === 'del' ? K.icon('delete') : k) + '</button>';
        }).join('') + '</div>' +
        '<button type="button" class="r17-sun" data-r18="goset" id="r18goset">Set goal</button><button type="button" class="r17-quiet r18-nogoal" data-r18="gonone">No goal</button></div>',
      onClose: function () { GO = null; } });
    GO.sheet = SH; K15.riseSheet(SH); focusTitle(SH, 'r18got'); paintGoal(); tick(); log('goal:open');
  }
  function paintGoal() { if (!GO) { return; } var v = $('#r18gov', GO.sheet.el), n = +GO.v || 0; v.textContent = money(n); v.classList.toggle('is-0', !n); $('#r18goset', GO.sheet.el).disabled = !n; }
  function goalKey(k) { if (!GO) { return; } if (k === 'del') { GO.v = GO.v.slice(0, -1); } else if (GO.v.length < 6 && !(GO.v === '' && k === '0')) { GO.v += k; } paintGoal(); }
  function setGoal(n) {
    if (!NP) { return; } NP.goal = n; var v = $('#r18goalv'); if (v) { v.textContent = n ? money(n) : 'Optional'; }
    if (GO) { R15K().closeSheet(GO.sheet); GO = null; } tick(); log('goal:' + n);
  }
  /* ---------- Who's in: ticking a person drops their face onto the card (Instagram's round checks) ---------- */
  function toggle(b) {
    if (!NP || NP.flying) { return; }
    var id = b.getAttribute('data-id'), on = NP.people.indexOf(id) < 0, C = NP.card;
    b.setAttribute('aria-checked', String(on));
    if (on) { NP.people.push(id); faceOn(id, b); } else { NP.people = NP.people.filter(function (x) { return x !== id; }); faceOff(id, b); }
  }
  /* their face (from the row's avatar) lifts (1.1, the float shadow, a tick), flies on gravity in an arc to the card's faces stack and lands
     in the next slot with a small bounce (ζ 0.6); the count ticks ("2 in"), a thump */
  function faceOn(id, b) {
    var C = NP.card, av = $('.r18-row__f', b), ar = appRect(), r0 = av.getBoundingClientRect();
    var fin = function () { C.members = ['you'].concat(NP.people); C.paint(); var f = $('.r18-card__faces [data-f="' + id + '"]', C.el); bump(f, 1.18); bump($('.r18-card__meta', C.el), 1.15); thump(); log('face:land:' + id); };
    if (calm) { fin(); return; }
    /* the slot opens first: the stack is drawn with the new face hidden, so the others move aside as it comes */
    C.members = ['you'].concat(NP.people); C.faces(); var slot = $('.r18-card__faces [data-f="' + id + '"]', C.el) || $('.r18-card__faces img:last-child', C.el); if (slot) { slot.style.visibility = 'hidden'; }
    var r1 = slot.getBoundingClientRect();
    var fly = document.createElement('img'); fly.className = 'r18-ff'; fly.src = faceSrc(id); fly.alt = ''; $('#app').appendChild(fly);
    var x0 = r0.left + r0.width / 2 - ar.left, y0 = r0.top + r0.height / 2 - ar.top, x1 = r1.left + r1.width / 2 - ar.left, y1 = r1.top + r1.height / 2 - ar.top;
    var s0 = r0.width / 44, s1 = r1.width / 44, t = 0, phase = 0, T = 0.48, G = 2200, vx = (x1 - x0) / T, vy = ((y1 - y0) - 0.5 * G * T * T) / T, x = x0, y = y0;
    var put = function (xx, yy, sc, lift) { fly.style.transform = 'translate(' + (xx - 22).toFixed(2) + 'px,' + (yy - 22).toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')'; fly.style.setProperty('--lift', lift.toFixed(3)); };
    put(x0, y0, s0, 0); NP.flying = true; tick(true); log('face:lift:' + id);
    KT.anim(function (dt) {
      t += dt;
      if (phase === 0) { var u = cl(t / 0.12, 0, 1); put(x0, y0, s0 * (1 + 0.1 * u), u); if (u >= 1) { phase = 1; t = 0; log('face:fly:' + id); } return true; }
      var u1 = cl(t / T, 0, 1); x = x0 + vx * T * u1; y = y0 + vy * T * u1 + 0.5 * G * (T * u1) * (T * u1);
      put(x, y, s0 * 1.1 + (s1 - s0 * 1.1) * u1, 1 - u1 * 0.8);
      if (u1 >= 1) { fly.remove(); if (slot) { slot.style.visibility = ''; } NP.flying = false; fin(); return false; }
      return true;
    });
  }
  /* unticking: the face lifts off the stack and fades back to the row (200ms) */
  function faceOff(id, b) {
    var C = NP.card, f = $('.r18-card__faces [data-f="' + id + '"]', C.el), av = $('.r18-row__f', b), ar = appRect();
    var fin = function () { C.members = ['you'].concat(NP.people); C.paint(); bump($('.r18-card__meta', C.el), 1.12); log('face:off:' + id); };
    if (calm || !f) { fin(); tick(); return; }
    var r0 = f.getBoundingClientRect(), r1 = av.getBoundingClientRect();
    var fly = document.createElement('img'); fly.className = 'r18-ff'; fly.src = faceSrc(id); fly.alt = ''; $('#app').appendChild(fly);
    var x0 = r0.left + r0.width / 2 - ar.left, y0 = r0.top + r0.height / 2 - ar.top, x1 = r1.left + r1.width / 2 - ar.left, y1 = r1.top + r1.height / 2 - ar.top, s0 = r0.width / 44;
    fin(); tick();
    tween(0.2, function (v) { var x = x0 + (x1 - x0) * v, y = y0 + (y1 - y0) * v - 10 * Math.sin(Math.PI * v); fly.style.transform = 'translate(' + (x - 22).toFixed(2) + 'px,' + (y - 22).toFixed(2) + 'px) scale(' + (s0 * (1.1 + 0.3 * v)).toFixed(4) + ')'; fly.style.opacity = String(1 - v); fly.style.setProperty('--lift', (1 - v).toFixed(3)); }, function () { fly.remove(); });
  }
  function bump(el, s) { if (!el || calm) { return; } KT.spring({ x0: s, x1: 1, k: 420, c: 2 * 0.6 * Math.sqrt(420), eps: 0.002, veps: 0.02, set: function (v) { el.style.transform = 'scale(' + v.toFixed(4) + ')'; }, done: function () { el.style.transform = ''; } }); }
  /* ---------- Invite with a link: the share sheet (navigator.share), or the link copied ---------- */
  function shareLink(name, from) {
    var url = location.origin + location.pathname.replace(/[^/]*$/, '') + 'j/?v=18d', data = { title: 'Join ' + (name || 'my Pool') + ' on Pool', text: 'Jump in on Pool', url: url };
    tick(); log('share');
    if (navigator.share && !still) { navigator.share(data).catch(function () {}); return; }
    try { if (navigator.clipboard) { navigator.clipboard.writeText(url).catch(function () {}); } } catch (e) {}
    toast('Invite link copied');
  }

  /* ---------- Starting it ---------- */
  var NEWN = 0;
  function makePool(o) {
    NEWN += 1; var id = o.id || 'np' + NEWN, c = COLS[o.col] || COLS.red;
    var coverKey = null; if (o.cover) { coverKey = 'r18c' + id; D.photos[coverKey] = o.cover; }
    var members = o.members;
    var p = { id: id, name: o.name, short: o.name, amount: 0, goal: o.goal || null, goalLabel: null, members: members.concat(['you']), inCount: members.length + 1, size: members.length + 1,
      line: '', when: '', look: o.cover ? 'photo' : c.look, cover: coverKey, colour: o.col, moments: [] };
    D.pools.unshift(p); S.bal[id] = 0; S.pend[id] = 0;
    regColours(D, id, o.col, ME.l4); MADE[id].fresh = true;
    /* the creator's first minute: centred system lines, who's in, then the invite row (Instagram's new group chat: "Invite link · Add people") */
    S.ch[id] = firstItems(id, o.name, members);
    addExtra(['pool', id]);
    log('made:' + id);
    return p;
  }
  /* the creator's first minute: "You started …", the Pool's card (240, centred) as the first moment, who's in, then the invite row
     (Instagram's new group chat: "Invite link · Add people") */
  function firstItems(id, name, members) {
    /* 18c: said once: the card's own faces carry who's in; the caption under it names them (as the DM card's) */
    var cap = members.length ? names(members.map(nm)) + (members.length === 1 ? ' is in' : ' are in') : 'Just you so far';
    var out = [{ k: 'html', h: '<p class="r18-sys">You started ' + esc(name) + '</p>' }, { k: 'html', h: '<div class="r18-firstcard">' + poolCardSlot(id, 240) + '<p class="r18-firstcard__c">' + esc(cap) + '</p></div>' }];
    out.push({ k: 'html', h: inviteRowHTML(id) });
    return out;
  }
  function inviteRowHTML(id) {
    return '<div class="r18-invrow"><span class="r18-row__f r18-soft r18-soft--w">' + gl('link') + '</span><span class="r18-row__t"><span class="r18-row__n"><b>Invite link</b></span><span class="r18-row__l">Anyone with it can join</span></span>' +
      '<button type="button" class="r18-share" data-r18="invshare" data-id="' + id + '">Share</button></div>';
  }
  function startPool() {
    if (!NP || NP.starting) { return; }
    NP.starting = true; tick(true);
    var p = makePool({ name: NP.name || 'New Pool', col: NP.col, cover: NP.cover, goal: NP.goal, members: NP.people.slice() });
    log('np:start:' + NP.from);
    if (NP.from === 'dm') { intoDM(p); } else { intoWallet(p); }
  }
  /* a fixed copy of the card that rides over everything while the sheet drops away */
  function lift(C) {
    var ar = appRect(), r = C.el.getBoundingClientRect(), app = $('#app');
    var ghost = document.createElement('div'); ghost.className = 'r18-ghost'; app.appendChild(ghost);
    var G = Card(ghost, { name: C.name, col: C.col, cover: C.cover, members: C.members, amt: 0, w: r.width });
    ghost.style.left = (r.left - ar.left) + 'px'; ghost.style.top = (r.top - ar.top) + 'px';
    G.el.classList.add('is-lifted'); C.el.style.visibility = 'hidden';
    G.ghost = ghost; return G;
  }
  /* 18c: while the moving card passes, the words of the cards behind dim to 25% only where it overlaps them (a mask band that follows its
     edges), and come back as it leaves; never blank slabs */
  function veil(G, off) {
    var g = G && G.ghost && G.ghost.getBoundingClientRect();
    $$('#s-home #stack [data-pid]').forEach(function (c) {
      var w = $('.p10-wtop', c) || $('.k-card__in', c); if (!w) { return; }
      var r = w.getBoundingClientRect(), hit = !off && g && r.bottom > g.top && r.top < g.bottom && r.right > g.left && r.left < g.right;
      if (!hit) { if (w._r18v) { w._r18v = 0; w.style.webkitMaskImage = w.style.maskImage = ''; c.classList.remove('r18-veiled'); } return; }
      var a = Math.max(0, g.top - r.top), b = Math.min(r.height, g.bottom - r.top), D = 'rgba(0,0,0,.25)';
      var m = 'linear-gradient(to bottom, #000 0, #000 ' + a.toFixed(1) + 'px, ' + D + ' ' + a.toFixed(1) + 'px, ' + D + ' ' + b.toFixed(1) + 'px, #000 ' + b.toFixed(1) + 'px, #000 100%)';
      w._r18v = 1; w.style.webkitMaskImage = m; w.style.maskImage = m; c.classList.add('r18-veiled');
    });
  }
  function placeGhost(G, x, y, w) { G.ghost.style.left = x.toFixed(2) + 'px'; G.ghost.style.top = y.toFixed(2) + 'px'; G.el.style.setProperty('--w', w.toFixed(2) + 'px'); tinyCls(G.el, w); if (!G.covered) { G.F.depth(bandH(w / 1.586)); G.F.lv = G.F.tg; } }
  /* from Home: the card grows to 350 × 221 and lifts (Card present's spring) while the sheet drops away (240ms); Home is behind with its
     Wallet; the card glides into the front slot while the old front card folds back into the stack (Home's FLIP), a thump. 500ms later the
     new Pool opens, Home's own way into a Pool (Apple Wallet adding a card: it drops into the stack) */
  function intoWallet(p) {
    var C = NP.card, G = lift(C), ar = appRect(), gr = G.ghost.getBoundingClientRect(), x0 = gr.left - ar.left, y0 = gr.top - ar.top, w0 = gr.width;
    var cx = ar.width / 2 - 175, cy = Math.max(60, y0 - 30);
    var SH = NP.sheet; NP.sheet = null; R15K().closeSheet(SH, null, false);
    log('wallet:lift');
    present(function (k) { placeGhost(G, x0 + (cx - x0) * k, y0 + (cy - y0) * k, w0 + (350 - w0) * k); veil(G); });
    wait(calm ? 0 : 300, function () {
      if (S.screen !== 'home') { popAll(true); window.P8.go('home'); }
      popAll(true);
      /* 1 · it glides onto the front card's place (it covers the old front card exactly), a thump */
      var of = $('#s-home .p10-wfront'), ofr = of ? of.getBoundingClientRect() : { left: ar.left + 20, top: ar.top + 300, width: 350 };
      var gr2 = G.ghost.getBoundingClientRect(), xa = gr2.left - ar.left, ya = gr2.top - ar.top, wa = gr2.width, xb = ofr.left - ar.left, yb = ofr.top - ar.top, wb = ofr.width;
      present(function (k) { placeGhost(G, xa + (xb - xa) * k, ya + (yb - ya) * k, wa + (wb - wa) * k); veil(G); }, function () {
        veil(null, true);
        /* 2 · the stack settles (Home's FLIP): the old front card folds back into the stack, the new one takes the front slot */
        var st = $('#stack'), old = {}, oldFront = of ? of.getBoundingClientRect().top : 0;
        $$('[data-pid]', st).forEach(function (el) { old[el.getAttribute('data-pid')] = el.getBoundingClientRect().top; });
        old[p.id] = oldFront;
        S.front = p.id; S.switched = true; X.renderHome(); decorateHome();
        G.ghost.remove(); thump(); log('wallet:front:' + p.id);
        $$('[data-pid]', $('#stack')).forEach(function (el) {
          var o = old[el.getAttribute('data-pid')]; if (o == null || calm) { return; }
          var d = o - el.getBoundingClientRect().top; if (Math.abs(d) < 1) { return; }
          el.style.transition = 'none'; el.style.transform = 'translateY(' + d.toFixed(1) + 'px)'; void el.offsetWidth;
          el.style.transition = 'transform .46s cubic-bezier(.2,.9,.25,1)'; el.style.transform = '';
          setTimeout(function () { el.style.transition = ''; }, 500);
        });
        log('wallet:flip');
        wait(500 + (calm ? 0 : 460), function () { openFirst(p.id); });
      }, 15, 0.8);
    });
  }
  /* from a DM: the card presents, then shrinks into the DM as your newest message (right-aligned, the covered card at 240 × 151, radius 22),
     with "You started Cabin weekend · Nia is in" under it. 1.2s later Nia answers with a sticker (a thump). Tap the card: the Pool opens */
  function intoDM(p) {
    var C = NP.card, G = lift(C), ar = appRect(), gr = G.ghost.getBoundingClientRect(), x0 = gr.left - ar.left, y0 = gr.top - ar.top, w0 = gr.width;
    var cx = ar.width / 2 - 175, cy = Math.max(70, y0 - 20), who = NP.who || DM.who;
    var SH = NP.sheet; NP.sheet = null; R15K().closeSheet(SH, null, false);
    present(function (k) { placeGhost(G, x0 + (cx - x0) * k, y0 + (cy - y0) * k, w0 + (350 - w0) * k); }, function () {
      log('dmcard:present');
      /* it shrinks into the thread as your newest message: the Pool's own card (Home's front-card look at 240), never yours */
      var el = appendMsg(['me', 'card', p.id], false), slot = el && $('.r18-dmc', el);
      if (!slot) { G.ghost.remove(); return; }
      slot.style.visibility = 'hidden'; var cap = $('.r18-dmc__c', el); if (cap) { cap.style.opacity = '0'; }
      dmScrollEnd(false);
      wait(calm ? 0 : 80, function () {
        var sr = slot.getBoundingClientRect(), g2 = G.ghost.getBoundingClientRect(), xa = g2.left - ar.left, ya = g2.top - ar.top, wa = g2.width;
        present(function (k) { placeGhost(G, xa + (sr.left - ar.left - xa) * k, ya + (sr.top - ar.top - ya) * k, wa + (sr.width - wa) * k); }, function () {
          slot.style.visibility = ''; G.ghost.remove(); thump(); log('dmcard:land');
          if (cap) { tween(0.2, function (v) { cap.style.opacity = String(v); }, function () { cap.style.opacity = ''; }); }
          wait(1200, function () { if (DM.who === who && sec('r18dm') && !sec('r18dm').hidden) { var e2 = appendMsg(['in', 'stk', 'nia'], false); var img = e2 && $('.r18-stkm', e2); thump(); log('dmcard:reply'); if (img) { bump(img, 1.2); } } });
        }, 15, 0.8);
      });
    });
  }
  /* the Pool's card, small (Home's front-card look: the cover, the water band with the name, the amount, the faces and "N in"); it says who
     started it and who's in, never a holder or a card number */
  function poolCardSlot(pid, w) { return '<span class="r18-mount" data-pid="' + pid + '" data-w="' + w + '"></span>'; }
  function mountCards(root) {
    $$('.r18-mount:not(.is-on)', root || document).forEach(function (m) {
      var pid = m.getAttribute('data-pid'), p = P(pid); if (!p) { return; }
      m.classList.add('is-on');
      var mm = MADE[pid] || { col: 'red' };
      Card(m, { name: p.name, col: mm.col, cover: p.cover ? D.photos[p.cover] : null, members: p.members.filter(function (x) { return x !== 'you'; }).concat(['you']), amt: S.bal[pid] || 0, w: +m.getAttribute('data-w') || 240, pool: true }); /* the Pool's card: no holder, no card number, not even hidden */
    });
  }
  function inLineOf(p) { var others = p.members.filter(function (m) { return m !== 'you'; }); return others.length ? names(others.map(nm)) + (others.length === 1 ? ' is in' : ' are in') : 'Just you so far'; }
  function dmCardRowHTML(pid, i) {
    var p = P(pid); if (!p) { return ''; }
    return '<div class="b-row r18-m r18-m--card is-me" data-who="you" data-g="0" data-i="' + i + '"><div class="b-col">' +
      '<button type="button" class="r18-dmc" data-r18="openpool" data-id="' + pid + '" aria-label="Open ' + esc(p.name) + '">' + poolCardSlot(pid, 240) + '</button>' +
      '<p class="r18-dmc__c">You started ' + esc(p.name) + ' · ' + esc(inLineOf(p)) + '</p></div></div>';
  }
  /* the creator's (or the new member's) first minute: the Pool page, Home's own way in */
  function openFirst(pid) {
    popAll(true);
    window.P8.showPool(pid); S.poolFrom = 'home'; S.tab = 'home';
    log('first:' + pid);
  }

  /* =====================================================================================================================================
     The Pool page for a Pool made or joined this round: the meta line says only "Example"; the composer and the card button stay locked
     ===================================================================================================================================== */
  function decoratePool() {
    var s = sec('pool'); if (!s || s.hidden) { return; }
    var pid = S.pool; if (!MADE[pid]) { return; }
    mountCards(s);
    var h = $('#bhead', s); if (!h || h._r18) { return; } h._r18 = 1;
    var cl2 = $('.b-cline', h); if (cl2) { cl2.textContent = 'Example'; }
    if (pid === 'cabin' && JN.first) { firstMinuteCabin(); }
  }

  /* =====================================================================================================================================
     The invite: the link in Messages, the invite sheet, Jump in, the new member's first minute
     ===================================================================================================================================== */
  var JN = { sheet: null, done: false, first: false };
  /* the card on the invite (Home's front-card look: the trail cover, the sky band, "Cabin weekend", "$340", the faces stack "3 in") */
  function inviteBody(web) {
    var who = CABIN.members;
    return '<div class="r18-inv' + (web ? ' r18-inv--web' : '') + '">' + (web ? '<p class="r18-web__logo">Pool</p>' : '') +
      '<div class="r18-inv__who"><img src="' + faceSrc('maya') + '" alt=""><p>Kayla invited you · Example</p></div>' +
      '<div class="r18-inv__cw" id="r18invcw"></div>' +
      '<div class="r18-going" id="r18going"><span class="r18-going__f" id="r18gf">' + who.map(function (id) { return '<img class="r18-gf" src="' + faceSrc(id) + '" alt="" data-f="' + id + '">'; }).join('') + '</span>' +
      '<span class="r18-going__t" id="r18gt">' + esc(names(who.map(nm))) + ' are in</span></div>' +
      '<div class="r18-inv__slot"><p class="r18-inv__trust">You get your own card. Your money moves only when you add it, and you can leave any time.</p>' + (web ? '' : '<p class="r18-inv__yours" id="r18yours" hidden>Your card for Cabin weekend</p>') + '</div>' + /* 18c: one slot, so the sheet keeps its height */
      '<div class="r18-inv__dock" id="r18invdock">' + (web ? '<button type="button" class="r17-sun" data-r18="getpool">Get Pool to jump in</button>' :
        '<button type="button" class="r17-sun" data-r18="jump" id="r18jump">Jump in</button><button type="button" class="r18-textbtn" data-r18="notnow">Not now</button>') + '</div></div>';
  }
  function openInvite() {
    if (!init()) { return; }
    var K15 = R15K(); if (!K15 || K15.top()) { return; }
    popAll(true); if (S.screen !== 'home') { window.P8.go('home'); }
    JN.done = false;
    $('#app').classList.add('r16-behind');
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r18-sheet r18-invsh', page: sec('home'), label: 'Kayla invited you to Cabin weekend', html: inviteBody(false),
      onClose: function () { JN.sheet = null; setTimeout(function () { if (!R15K().top()) { $('#app').classList.remove('r16-behind'); } }, calm ? 0 : 450); } });
    JN.sheet = SH;
    JN.card = Card($('#r18invcw', SH.el), { name: CABIN.name, col: 'sky', cover: D.photos.r18trail, members: CABIN.members, amt: CABIN.amount, w: window.innerHeight < 700 ? 280 : 350, l4: CABIN.l4 });
    K15.riseSheet(SH); SH.el.tabIndex = -1; SH.el.focus({ preventScroll: true }); log('invite:open');
    return SH;
  }
  /* Jump in: one continuous beat in the sheet, then the Pool */
  function jumpIn(btn) {
    if (!JN.sheet || JN.busy || JN.done) { return; }
    JN.busy = true; log('join:tap');
    var el = JN.sheet.el, gf = $('#r18gf', el), C = JN.card, ar = appRect();
    var land = function () {
      var me = $('.r18-gf--gap', gf);
      if (!me) { me = document.createElement('img'); me.src = faceSrc('you'); me.alt = ''; gf.insertBefore(me, gf.firstChild); }
      me.className = 'r18-gf is-me'; me.setAttribute('data-f', 'you'); me.style.marginRight = '';
      $('#r18gt', el).textContent = 'You, ' + names(CABIN.members.map(nm)) + ' are in';
      thump(); log('join:land'); bump(me, 1.1); crown(me);
      /* 2 · your card fills: 250ms later the card's water rises from its band and covers the whole card */
      wait(250, function () {
        C.fill(function () {
          var y = $('#r18yours', el);
          /* 3 · the buttons cross-fade (160ms); the trust line goes with them and "Your card for Cabin weekend" takes its place (18c) */
          var dock = $('#r18invdock', el), nu = '<button type="button" class="r17-sun" data-r18="openpool" data-id="cabin" data-first="1">Open Cabin weekend</button><button type="button" class="r17-quiet" data-r18="wallet">Add to Apple Wallet</button>';
          /* 18b: the trust line goes with the old buttons (160ms): "Your card for Cabin weekend" and the going row are enough */
          var tr = $('.r18-inv__trust', el);
          var h0 = dock.offsetHeight;
          var swap = function () { dock.innerHTML = nu; dock.style.minHeight = h0 + 'px'; if (tr) { tr.style.opacity = '0'; tr.style.visibility = 'hidden'; } y.hidden = false; JN.done = true; JN.busy = false; log('join:buttons'); };
          if (calm) { swap(); return; }
          tween(0.08, function (v) { dock.style.opacity = String(1 - v); if (tr) { tr.style.opacity = String(1 - v); } }, function () { swap(); y.style.opacity = '0'; tween(0.08, function (v) { dock.style.opacity = String(v); y.style.opacity = String(v); }, function () { dock.style.opacity = ''; y.style.opacity = ''; }); }, function (u) { return u; });
        });
      });
    };
    if (calm) { tick(true); land(); return; }
    /* 1 · your face joins (R17's locked join, as is): it lifts from the button's centre (1.1, the float shadow, a tick), comes up the left
       gutter into a gap that opens at the front of the going row, lands with the small crown in the Pool's deep colour, a thump */
    /* the gap opens at the front of the row on a spring (the row stays centred, so the faces and the line make room together); your face
       aims for where the gap ends up */
    var br = btn.getBoundingClientRect();
    var gap = document.createElement('img'); gap.className = 'r18-gf r18-gf--gap'; gap.src = faceSrc('you'); gap.alt = ''; gf.insertBefore(gap, gf.firstChild);
    gap.style.marginRight = '-8px'; var f0 = gap.getBoundingClientRect(); gap.style.marginRight = '-28px';
    KT.spring({ x0: -28, x1: -8, k: 300, c: 2 * 0.62 * Math.sqrt(300), eps: 0.05, veps: 1, set: function (v) { gap.style.marginRight = v.toFixed(2) + 'px'; } });
    var fly = document.createElement('img'); fly.className = 'r18-ff r18-ff--28'; fly.src = faceSrc('you'); fly.alt = ''; $('#app').appendChild(fly);
    var x0 = br.left + br.width / 2 - ar.left, y0 = br.top + br.height / 2 - ar.top, gx = f0.left - ar.left + 14, gy = f0.top - ar.top + 14;
    var P0 = [x0, y0], C1 = [8, y0 - 10], C2 = [8, gy], P3 = [gx, gy], t = 0, phase = 0;
    var bez = function (u) { var a = 1 - u; return [a * a * a * P0[0] + 3 * a * a * u * C1[0] + 3 * a * u * u * C2[0] + u * u * u * P3[0], a * a * a * P0[1] + 3 * a * a * u * C1[1] + 3 * a * u * u * C2[1] + u * u * u * P3[1]]; };
    var put = function (x, y, s, l) { fly.style.transform = 'translate(' + (x - 14).toFixed(2) + 'px,' + (y - 14).toFixed(2) + 'px) scale(' + s.toFixed(4) + ')'; fly.style.setProperty('--lift', l.toFixed(3)); };
    put(x0, y0, 1, 0); tick(true); log('join:lift');
    KT.anim(function (dt) {
      t += dt;
      if (phase === 0) { var u = cl(t / 0.16, 0, 1); put(x0, y0 - 10 * u, 1 + 0.1 * u, u); if (u >= 1) { phase = 1; t = 0; } return true; }
      var u1 = cl(t / 0.62, 0, 1), e = u1 < 0.5 ? 2 * u1 * u1 : 1 - Math.pow(-2 * u1 + 2, 2) / 2, q = bez(e);
      put(q[0], q[1] - 10 * (1 - e), 1.1 - 0.1 * Math.max(0, (e - 0.7) / 0.3), 1 - 0.6 * Math.max(0, (e - 0.6) / 0.4));
      if (u1 >= 1) { fly.remove(); land(); return false; }
      return true;
    });
  }
  /* the small crown in the Pool's deep colour where your face lands */
  function crown(me) {
    if (calm || !JN.sheet) { return; }
    var el = JN.sheet.el, cv = document.createElement('canvas'); cv.className = 'r18-fx r18-fx--sheet'; el.appendChild(cv);
    var r = el.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
    var fr = me.getBoundingClientRect(), gx = fr.left - r.left + 14, gy = fr.top - r.top;
    var drops = [-1, -0.4, 0.4, 1].map(function (k) { return { x: gx + k * 6, y: gy + 2, vx: k * 50, vy: -120 - (1 - Math.abs(k)) * 50 }; });
    KT.anim(function (dt) {
      c.clearRect(0, 0, r.width, r.height); c.fillStyle = COLS.sky.dark; var any = false;
      drops.forEach(function (q) { q.vy += 1900 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.y < gy + 6) { any = true; c.beginPath(); c.arc(q.x, q.y, 1.8, 0, 2 * Math.PI); c.fill(); } });
      if (!any) { cv.remove(); return false; } return true;
    });
  }
  /* "Open Cabin weekend": the Pool, the new member's first minute */
  function joinCabin() {
    addCabinData(D, true); var p = P('cabin');
    if (p.members.indexOf('you') < 0) { p.members.push('you'); p.inCount += 1; }
    if (S.bal.cabin == null) { S.bal.cabin = CABIN.amount; S.pend.cabin = 0; }
    MADE.cabin = MADE.cabin || { col: 'sky', l4: CABIN.l4 };
    cabinChat(); JN.first = true;
  }
  function cabinChat() {
    if (S.ch.cabin && S.ch.cabin._r18) { return; }
    var tess = '<div class="b-row b-pm r18-cph" data-who="leo" data-g="0"><div class="b-rc__r b-pm__h"><img class="b-rc__f b-face" src="' + faceSrc('leo') + '" alt="Tess" draggable="false"><span class="b-rc__t"><span class="b-rc__l"><b>Tess</b> shared a photo</span><span class="b-rc__s">Yesterday · 4:20 pm</span></span></div>' +
      '<div class="b-ph" data-ph="c3"><img src="' + IMG + 'laugh.webp" alt="Tess’s photo" draggable="false"></div><div class="b-pm__f"><div class="b-pm__t"><p class="b-pm__c">last year’s trip</p></div></div></div>';
    S.ch.cabin = [
      { k: 'html', h: '<p class="r18-sys">Kayla started Cabin weekend</p>' },
      { k: 'm', m: { id: 'c1', who: 'maya', kind: 'add', amount: 200, pool: 'cabin', sub: 'Sat · 2:10 pm' } },
      { k: 'html', h: tess },
      { k: 'm', m: { id: 'c2', who: 'jo', kind: 'add', amount: 140, pool: 'cabin', sub: 'Yesterday · 6:05 pm' } },
      { k: 'html', h: '<p class="r18-sys r18-sys--f"><span class="r18-sys__f"><img src="' + faceSrc('you') + '" alt=""></span>You jumped in</p>' },
      { k: 'html', h: '<div class="r18-hi" id="r18hi"><p>Say hi with a sticker</p>' + pillHTML('pool') + '</div>' }];
    S.ch.cabin._r18 = 1;
  }
  function firstMinuteCabin() { log('first:cabin'); }
  /* the first minute's sticker: it flies up and slaps into the chat as your first message (96, right-aligned), thump; the pill and its line
     fade. 1.4s later Kayla's bubble: "JORDAN" (an example reply), a tick */
  function sayHiPool(btn, k) {
    var hi = $('#r18hi'), im = $('img', btn).getBoundingClientRect(), ar = appRect();
    if (!hi || hi._sent) { return; } hi._sent = 1; log('hi:pool:' + k);
    var it = { k: 'html', h: '<div class="b-row is-me r18-m--stk r18-stkrow" data-who="you" data-g="0"><div class="b-col"><img class="r18-stkm" src="' + stkSrc(k) + '" alt="' + esc(R13.STK[k].name) + ' sticker" draggable="false" style="--r:' + (R13.TILT[k] || 0) + 'deg"></div></div>' };
    var land = function () {
      var l = X.chatList('cabin'), i = l.findIndex(function (x) { return x.h && x.h.indexOf('r18hi') >= 0; }); if (i >= 0) { l.splice(i, 1); }
      var h2 = $('#r18hi'); if (h2) { h2.remove(); }
      var el = R13.push('cabin', it, false); var img = el && $('.r18-stkm', el); thump(); log('hi:pool:landed');
      if (img) { bump(img, 1.18); }
      wait(1400, function () { if (S.pool === 'cabin') { R13.push('cabin', { k: 'msg', who: 'maya', t: 'JORDAN' }, true); tick(); log('hi:reply'); } });
    };
    if (calm) { land(); return; }
    tween(0.2, function (v) { hi.style.opacity = String(1 - v); });
    var comp = $('#bcomp'), cr = comp ? comp.getBoundingClientRect() : { top: ar.bottom - 90 };
    flyTo(k, im, ar.width - 20 - 48, cr.top - ar.top - 70, 96, land);
  }

  /* ---------- the link in Messages (iMessage's rich link, system look: a white page, the sender's grey bubbles, the Open Graph image on
     top, the title and the domain under it) ---------- */
  function imsgHTML() {
    return '<header class="r18-im__top"><button type="button" class="r18-im__back" aria-label="Back to Messages" data-r18="imback">' + gl('back') + '</button>' +
      '<span class="r18-im__who"><img src="' + faceSrc('maya') + '" alt=""><span>Kayla</span></span><span class="r18-im__sp"></span></header>' +
      '<div class="r18-im__sc"><p class="r18-im__cap">Example · how the invite arrives</p><p class="r18-im__time">Today 7:41 PM</p>' +
      '<button type="button" class="r18-im__link" data-r18="imlink" aria-label="Kayla invited you to Cabin weekend, poolapp.co"><img src="img/og-cabin.png" alt="" draggable="false"><span class="r18-im__lt"><b>Kayla invited you to Cabin weekend</b><span>poolapp.co</span></span></button>' +
      '<p class="r18-im__bub">made us a Pool for the cabin, get\u00a0in</p></div>' +
      '<div class="r18-im__comp" aria-hidden="true"><span class="r18-im__plus">' + gl('plus') + '</span><span class="r18-im__field">iMessage</span></div>';
  }
  function showImsg() {
    var app = $('#app'), s = sec('r18im');
    if (!s) { s = document.createElement('section'); s.id = 's-r18im'; s.className = 'k-screen r18-im'; s.setAttribute('aria-label', 'Messages'); app.appendChild(s); }
    s.innerHTML = imsgHTML(); s.hidden = false; s.style.opacity = ''; tabs(false); log('imsg');
  }
  function imsgTap() {
    var s = sec('r18im'); tick(); log('imsg:tap');
    var next = function () { if (s) { s.hidden = true; } tabs(true); if (BOOT.app) { openInvite(); } else { showWeb(); } };
    if (calm || !s) { next(); return; }
    tween(0.2, function (v) { s.style.opacity = String(1 - v); }, next);
  }
  /* without Pool: the web page at poolapp.co (the website's type: "Pool" in Titan One), the same card, the going row and the trust line */
  function showWeb() {
    var app = $('#app'), s = sec('r18web');
    if (!s) { s = document.createElement('section'); s.id = 's-r18web'; s.className = 'k-screen r18-web'; s.setAttribute('aria-label', 'Kayla invited you to Cabin weekend'); app.appendChild(s); }
    s.innerHTML = '<div class="r18-web__sc">' + inviteBody(true) + '</div>'; s.hidden = false; tabs(false);
    Card($('#r18invcw', s), { name: CABIN.name, col: 'sky', cover: D.photos.r18trail, members: CABIN.members, amt: CABIN.amount, w: window.innerHeight < 700 ? 280 : 350 });
    log('web');
  }
  /* the og image's stage (?s=og): 18b, the card edge to edge (1200 × 630 at 2x): the cover fills the frame, the Pool's water band at the
     bottom with the name and the amount big enough to read at bubble width; no white ground and no "Kayla invited you" (Messages prints the
     title under the image) */
  function showOg() {
    var app = $('#app'), s = document.createElement('section'); s.id = 's-r18og'; s.className = 'k-screen r18-og'; app.appendChild(s);
    s.innerHTML = '<div class="r18-og__st" id="r18og" style="--c:' + COLS.sky.c + ';--cd:' + COLS.sky.band + '"><img class="r18-og__ph" src="' + D.photos.r18trail + '" alt=""><span class="r18-og__sea" id="r18ogsea"></span>' +
      '<span class="r18-og__w"><b class="r18-og__n">Cabin weekend</b><span class="r18-og__a">$340</span></span></div>';
    tabs(false);
    KT.Fluid($('#r18ogsea', s), { cls: 'r18-card__fl', color: COLS.sky.c, deep: COLS.sky.band, line: 'rgba(255,255,255,.5)', lineW: 1.4, c: 430, damp: 2.4, tiltK: 0, tilt: false, depth: 150, swell: 2.2, swellS: 0.55, amb: 0, still: true });
  }

  /* =====================================================================================================================================
     An open Pool from Discover (R8's start screen as conformed in R17): How often, an iOS segmented control
     ===================================================================================================================================== */
  var OF = { v: BOOT.often === 'weekly' || BOOT.often === 'monthly' ? BOOT.often : 'once', wd: 'Sat', posted: 0 };
  var WD = [['Sun', 'Sunday', 'S'], ['Mon', 'Monday', 'M'], ['Tue', 'Tuesday', 'T'], ['Wed', 'Wednesday', 'W'], ['Thu', 'Thursday', 'T'], ['Fri', 'Friday', 'F'], ['Sat', 'Saturday', 'S']];
  function ordinal(n) { return ['1st', '2nd', '3rd', '4th', '5th'][n - 1] || n + 'th'; }
  function startLayer() { return $$('.dx-layer').filter(function (L) { return $('[data-dx-post]', L); })[0] || null; }
  function dayOf(L) { var on = $('.dx-chip[data-dx-f="day"][aria-pressed="true"]', L); return on ? on.getAttribute('data-dx-v') : 'Tomorrow'; }
  function dayFull(v) { var d = (D.dx.days || []).filter(function (x) { return x[0] === v; })[0]; return d ? d[2] : 'Thursday, Dec 17'; }
  function oftenLine(L) {
    if (OF.v === 'weekly') { return 'Every ' + WD.filter(function (w) { return w[0] === OF.wd; })[0][1]; }
    if (OF.v === 'monthly') { var full = dayFull(dayOf(L)), m = /^(\w+), \w+ (\d+)/.exec(full); return m ? 'Every month on the ' + ordinal(Math.ceil(+m[2] / 7)) + ' ' + m[1] : 'Every month'; }
    return '';
  }
  function decorateStart() {
    var L = startLayer(); if (!L || L._r18) { return; } L._r18 = 1; L.classList.add('r18-startl');
    var plan = $('[data-dx-plan]', L), pf = plan && plan.closest('.dx-field'); if (!pf) { return; }
    pf.insertAdjacentHTML('afterend', '<div class="dx-field r18-often"><span class="dx-label" id="r18ofl">How often</span><div class="r18-seg" role="radiogroup" aria-labelledby="r18ofl">' +
      [['once', 'Once'], ['weekly', 'Weekly'], ['monthly', 'Monthly']].map(function (o) { return '<button type="button" class="r18-seg__b" role="radio" data-r18="often" data-v="' + o[0] + '" aria-checked="' + (OF.v === o[0]) + '"><span>' + o[1] + '</span></button>'; }).join('') +
      '<i class="r18-seg__t" aria-hidden="true"></i></div></div>');
    var when = $$('.dx-field', L).filter(function (f) { return $('[data-dx-f="day"]', f); })[0];
    if (when) {
      var chips = $('.dx-chips', when);
      chips.insertAdjacentHTML('afterend', '<div class="r18-wd" role="radiogroup" aria-label="Day of the week">' + WD.map(function (w) { return '<button type="button" class="r18-wdc" role="radio" data-r18="wd" data-v="' + w[0] + '" aria-checked="' + (OF.wd === w[0]) + '" aria-label="' + w[1] + '">' + w[2] + '</button>'; }).join('') + '</div>' +
        '<p class="r18-every" id="r18every"></p>');
    }
    paintOften(L, false);
    L.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-dx-f="day"]')) { setTimeout(function () { paintOften(L, false); }, 0); } });
  }
  function paintOften(L, anim) {
    var seg = $('.r18-seg', L); if (!seg) { return; }
    $$('.r18-seg__b', seg).forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-v') === OF.v)); });
    var i = ['once', 'weekly', 'monthly'].indexOf(OF.v); seg.style.setProperty('--i', i); seg.classList.toggle('is-anim', !!anim && !calm);
    var when = $$('.dx-field', L).filter(function (f) { return $('[data-dx-f="day"]', f); })[0]; if (!when) { return; }
    var dates = $('.dx-chips', when), wd = $('.r18-wd', when), ev = $('#r18every', L);
    dates.hidden = OF.v === 'weekly'; wd.hidden = OF.v !== 'weekly';
    $$('.r18-wdc', wd).forEach(function (c) { c.setAttribute('aria-checked', String(c.getAttribute('data-v') === OF.wd)); });
    ev.textContent = oftenLine(L); ev.hidden = OF.v === 'once';
  }
  /* Post: back to Discover, the toast "Posted · Example", and Your plans now holds it (R17's carried note: plans you host show there) */
  function postOpen(L) {
    var X8 = window.R8Discover, st = X8 && X8.state && X8.state(); if (!st) { return false; }
    var f = st.form, miss = !f.vibe ? 'Pick a vibe first' : !String(f.plan || '').trim() ? 'Add the plan' : !f.area ? 'Pick where' : '';
    if (miss) { toast(miss); return true; }
    OF.posted += 1;
    var day = dayOf(L), full = dayFull(day), wd = WD.filter(function (w) { return w[0] === OF.wd; })[0], t = f.time || '7 pm';
    var o = { id: 'host' + OF.posted, vibe: f.vibe, title: f.plan.trim(), plan: 'Posted by you just now.', place: f.area, area: f.area, time: t, length: 'Up to ' + f.size + ' people', photo: null, mine: true, hosting: true,
      friends: [], others: [], requests: [], max: f.size, ints: [f.vibe], x: 300, y: 400 };
    if (OF.v === 'weekly') { o.repeat = 'weekly'; o.every = wd[1]; o.ev = 'Every ' + wd[0]; o.next = nextWeekday(wd[0]); o.day = o.next; }
    else if (OF.v === 'monthly') { o.repeat = 'monthly'; o.every = oftenLine(L).replace('Every month on the ', ''); o.ev = 'Monthly'; o.next = full; o.day = full; }
    else { o.repeat = 'once'; o.day = full; o.short = (D.dx.days.filter(function (x) { return x[0] === day; })[0] || [0, 0, 0, day])[3] + ' ' + t; }
    D.dx.open.unshift(o);
    var R7 = R17(); if (R7 && R7.DX) { R7.DX.asked[o.id] = 2; }
    st.form = { vibe: '', plan: '', area: '', day: 'Tomorrow', time: '7 pm', size: 6 }; OF.v = 'once';
    log('posted:' + o.id + ':' + (o.repeat || 'once'));
    X8.pop();
    setTimeout(function () { toast('Posted · Example', true); if (R7 && R7.refreshPlans) { R7.refreshPlans(); } }, calm ? 0 : 280);
    return true;
  }
  function nextWeekday(k) { var map = { Thu: 'Thu, Dec 17', Fri: 'Fri, Dec 18', Sat: 'Sat, Dec 19', Sun: 'Sun, Dec 20', Mon: 'Mon, Dec 21', Tue: 'Tue, Dec 22', Wed: 'Wed, Dec 23' }; return map[k] || 'Sat, Dec 19'; }

  /* =====================================================================================================================================
     Home's front card for a Pool made this round: the same water band as the card it was made on (so the card that glides in is the card
     that stays)
     ===================================================================================================================================== */
  function homeBand() {
    var f = $('#s-home .p10-wfront'); if (!f) { return; }
    var pid = f.getAttribute('data-pid'); if (!MADE[pid] || f._r18) { return; }
    f._r18 = 1; f.classList.add('r18-hfront');
    var c = COLS[MADE[pid].col] || COLS.red, host = document.createElement('span'); host.className = 'r18-card__sea'; host.setAttribute('aria-hidden', 'true');
    var ph = $('.k-card__photo', f); if (ph && ph.nextSibling) { f.insertBefore(host, ph.nextSibling); } else { f.insertBefore(host, f.firstChild); }
    f.style.setProperty('--c', c.c); f.style.setProperty('--cd', c.band); f.style.setProperty('--cw', c.word); f.classList.toggle('is-light', c.word !== '#FFFFFF');
    KT.Fluid(host, { cls: 'r18-card__fl', color: c.c, deep: c.band, line: 'rgba(255,255,255,.42)', lineW: 1.1, c: 430, damp: 2.4, tiltK: 0.1, depth: bandH(f.offsetHeight || 221), swell: 1.4, swellS: 0.55, amb: 1 });
  }

  /* =====================================================================================================================================
     Wiring
     ===================================================================================================================================== */
  /* window capture: before the app's, R12's and R17's own handlers (a friend's "Message Nia" opens this round's DM; Home's New Pool opens
     the sheet; Start an open Pool's Post is this round's) */
  window.addEventListener('click', function (e) {
    if (!e.target.closest || !init()) { return; }
    if (e.target.closest('.r12-hz, #r9p, #r9h')) { return; }
    /* while the DM's sticker popover is open, a tap anywhere else only closes it */
    if (SK && SK.eat) { SK.eat = false; if (!e.target.closest('.r18-stkpop')) { e.stopImmediatePropagation(); e.preventDefault(); return; } } /* the click made by lifting the finger that held it open */
    if (SK && !e.target.closest('.r18-stkpop')) { e.stopImmediatePropagation(); e.preventDefault(); closeStk(); return; }
    if (POP && !e.target.closest('.r18-pop') && !e.target.closest('#' + POP.btn)) { closePops(); }
    var t = e.target.closest('[data-r18], [data-r17="dm"], [data-t="newPool"], [data-dx-post]');
    if (!t) { return; }
    if (t.hasAttribute('data-dx-post')) { var L = startLayer(); if (L && L._r18) { e.preventDefault(); e.stopImmediatePropagation(); postOpen(L); } return; }
    if (t.getAttribute('data-t') === 'newPool') { e.preventDefault(); e.stopImmediatePropagation(); tick(); openNewPool({ from: 'home' }); return; }
    if (t.getAttribute('data-r17') === 'dm') {
      e.preventDefault(); e.stopImmediatePropagation(); tick();
      var fw = R17() && R17().FR && R17().FR.who;
      if (fw && DM.who === fw && STACK[STACK.length - 1] === 'r18dm' && sec('friend') && sec('friend').classList.contains('r18-over')) { R17().back(); }
      else { pushDM(fw || 'ana'); }
      return;
    }
    var k = t.getAttribute('data-r18');
    if (t.tagName === 'LABEL' || (t.tagName === 'INPUT')) { return; }
    e.preventDefault(); e.stopImmediatePropagation();
    act(k, t, e);
  }, true);
  function act(k, t, e) {
    log('tap:' + k);
    if (k === 'inbox') { pushInbox(); }
    else if (k === 'pop') { tick(); popPage(); }
    else if (k === 'requests') { pushRequests(); }
    else if (k === 'open') {
      var id = t.getAttribute('data-id');
      if (t.getAttribute('data-k') === 'pool') { tick(); popAll(true); window.P8.showPool(id); S.poolFrom = rootName() === 'moments' ? 'moments' : 'home'; }
      else { tick(); pushDM(id); }
    }
    else if (k === 'newmsg') { tick(); openNewMsg(); }
    else if (k === 'nmx') { closeNewMsg(); }
    else if (k === 'nmnew') { tick(); openNewPool({ from: 'home' }); }
    else if (k === 'nmto') { var who = t.getAttribute('data-id'); tick(); closeNewMsg(function () { pushDM(who); }); }
    else if (k === 'dmwho') { if (R17() && DM.who && !/^(dani|marcus)$/.test(DM.who)) { tick(); R17().friend(DM.who); var f = sec('friend'); if (f) { f.classList.add('r18-over'); } } }
    else if (k === 'plus' || k === 'dri') { openPop(k); }
    else if (k === 'popi') { popItem(t.getAttribute('data-a')); }
    else if (k === 'hi') { sayHi(t, t.getAttribute('data-ctx')); }
    else if (k === 'nptogether') { tick(); openNewPool({ from: 'dm', who: DM.who }); }
    else if (k === 'stkpick') { var o = SK; if (!o) { return; } var b = t.getBoundingClientRect(), m = o.m, ph = $('.r18-ph', m), tr = ph ? ph.getBoundingClientRect() : null; closeStk(); stickOn(m, t.getAttribute('data-k'), tr ? tr.left + tr.width * 0.5 : 0, tr ? tr.top + tr.height * 0.18 : 0, true, { x: b.left + b.width / 2, y: b.top + b.height / 2 }); }
    else if (k === 'stkmake') { closeStk(); toast('Example · make a sticker from a photo'); }
    else if (k === 'accept') { REQ.accepted = true; REQ.on = false; tick(true); addExtra(['dm', 'dani']); var dock = $('#r18dmdock'); log('accept');
      var sw = function () { dock.innerHTML = composerHTML('dani'); wireComposer(sec('r18dm')); refreshDots(); var rr = $('#r18ibreq'); if (rr) { rr.innerHTML = ''; } var ch = $('#r18chats'); if (ch) { ch.outerHTML = chatsHTML(); } };
      if (calm) { sw(); } else { tween(0.12, function (v) { dock.style.opacity = String(1 - v); }, function () { sw(); tween(0.12, function (v) { dock.style.opacity = String(v); }, function () { dock.style.opacity = ''; }); }, function (u) { return u; }); } }
    else if (k === 'delete') { REQ.on = false; tick(); toast('Request deleted'); popPage(false, function () { if (STACK[STACK.length - 1] === 'requests') { popPage(); } var rr = $('#r18ibreq'); if (rr) { rr.innerHTML = ''; } var ch = $('#r18chats'); if (ch) { ch.outerHTML = chatsHTML(); } }); }
    /* New Pool */
    else if (k === 'npx') { npClose(); }
    else if (k === 'npback') { npBack(); }
    else if (k === 'npnext') { if (!t.disabled) { npNext(); } }
    else if (k === 'idea') { var i = $('#r18npname'); if (i) { i.value = t.getAttribute('data-n'); i.dispatchEvent(new Event('input')); } tick(); log('idea'); }
    else if (k === 'col') { pickColour(t); }
    else if (k === 'cover') { openCover(); }
    else if (k === 'cvx') { if (CV) { R15K().closeSheet(CV); CV = null; } }
    else if (k === 'cvpick') { setCover(t.getAttribute('data-src')); }
    else if (k === 'goal') { openGoal(); }
    else if (k === 'gox') { if (GO) { R15K().closeSheet(GO.sheet); GO = null; } }
    else if (k === 'key') { goalKey(t.getAttribute('data-k')); }
    else if (k === 'goset') { if (!t.disabled && GO) { setGoal(+GO.v || 0); } }
    else if (k === 'gonone') { setGoal(0); }
    else if (k === 'tick') { toggle(t); }
    else if (k === 'share') { shareLink(NP && NP.name); }
    else if (k === 'invshare') { var pp = P(t.getAttribute('data-id')); shareLink(pp && pp.name); }
    else if (k === 'openpool') { var pid = t.getAttribute('data-id'); tick(); if (pid === 'cabin') { joinCabin(); if (JN.sheet) { var SH = JN.sheet; JN.sheet = null; R15K().closeSheet(SH, null, true); } } openFirst(pid); }
    /* the invite */
    else if (k === 'imlink') { imsgTap(); }
    else if (k === 'imback') { tick(); }
    else if (k === 'jump') { jumpIn(t); }
    else if (k === 'notnow') { tick(); if (JN.sheet) { R15K().closeSheet(JN.sheet); } }
    else if (k === 'wallet') { tick(); toast('Example · opens Apple Wallet'); }
    else if (k === 'getpool') { tick(); toast('Example · sign-up is Round 19'); }
    /* Start an open Pool */
    else if (k === 'often') { OF.v = t.getAttribute('data-v'); tick(); paintOften(startLayer(), true); log('often:' + OF.v); }
    else if (k === 'wd') { OF.wd = t.getAttribute('data-v'); tick(); paintOften(startLayer(), false); }
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') { return; }
    if (R15K() && R15K().top()) { return; }
    if (SK) { closeStk(); return; } if (POP) { closePops(); return; }
    if (STACK.length && !(sec('friend') && !sec('friend').hidden && sec('friend').classList.contains('r18-over'))) { popPage(); }
  });
  /* R13's sheet-closing click on a sheet's veil, and the app's back from a Pool: after a friend's page pops over a DM, the tab bar stays away */
  function watch() {
    var f = sec('friend'); if (!f || f._r18w) { return; } f._r18w = 1;
    new MutationObserver(function () { if (f.hidden) { f.classList.remove('r18-over'); if (STACK.length) { tabs(false); } } }).observe(f, { attributes: true, attributeFilter: ['hidden'] });
  }
  function decorate() {
    if (!init()) { return; }
    decorateHome(); decorateMoments(); decoratePool(); decorateStart(); watch();
  }

  /* =====================================================================================================================================
     The review panel and the judge: play(kind) runs each piece with example input
     ===================================================================================================================================== */
  function typeInto(inp, text, per, done) {
    if (!inp) { if (done) { done(); } return; }
    var i = 0; inp.value = '';
    var go = function () { if (i >= text.length) { if (done) { done(); } return; } inp.value += text[i++]; inp.dispatchEvent(new Event('input')); wait(per, go); };
    go();
  }
  function clickEl(el) { if (el) { el.click(); } }
  function home(fn) { popAll(true); if (R15K() && R15K().top()) { R15K().closeSheet(R15K().top(), null, true); } if (S.screen !== 'home') { window.P8.go('home'); wait(calm ? 0 : 400, fn); } else { fn(); } }
  /* the whole Home flow with example input: New Pool → "Cabin weekend" → sky (it drops in) → the trail cover → Nia, Tess and Kayla → Start */
  function playCreate(fromDM) {
    var steps = function () {
      var SH = NP && NP.sheet; if (!SH) { return; }
      typeInto($('#r18npname', SH.el), 'Cabin weekend', calm ? 0 : 70, function () {
        wait(500, function () { npNext(); wait(700, function () {
          clickEl($('.r18-sw[data-c="sky"]', NP.sheet.el)); wait(1300, function () {
            setCover(D.photos.r18trail); wait(900, function () {
              npNext(); wait(800, function () {
                var pick = fromDM ? [] : ['ana', 'leo', 'maya'], n = 0;
                var nx = function () { if (n >= pick.length) { wait(700, startPool); return; } clickEl($('#r18npl [data-id="' + pick[n++] + '"]', NP.sheet.el)); wait(calm ? 0 : 900, nx); };
                nx();
              });
            });
          });
        }); });
      });
    };
    if (fromDM) { home(function () { pushDM('ana', true); wait(calm ? 0 : 500, function () { openPop('plus'); wait(calm ? 0 : 700, function () { popItem('np'); wait(calm ? 0 : 500, steps); }); }); }); }
    else { home(function () { openNewPool({ from: 'home' }); wait(calm ? 0 : 500, steps); }); }
  }
  function playJoin() {
    var go = function () { wait(calm ? 0 : 600, function () { var b = JN.sheet && $('#r18jump', JN.sheet.el); if (b) { jumpIn(b); } KT.anim(function () { if (!JN.done) { return true; } wait(calm ? 300 : 900, function () { var o = JN.sheet && $('[data-r18="openpool"]', JN.sheet.el); if (o) { o.click(); } }); return false; }); }); };
    if (!JN.sheet) { home(function () { openInvite(); go(); }); } else { go(); }
  }
  function play(kind) {
    if (!init()) { return; }
    log('play:' + kind);
    if (kind === 'create' || kind === 'intowallet' || kind === 'np-home') { playCreate(false); }
    else if (kind === 'dmpool' || kind === 'dmcard' || kind === 'plusmenu') { if (kind === 'plusmenu') { home(function () { pushDM('ana', true); wait(calm ? 0 : 500, function () { openPop('plus'); }); }); } else { playCreate(true); } }
    else if (kind === 'colourdrop') { home(function () { openNewPool({ from: 'home', step: 2, name: 'Cabin weekend' }); wait(calm ? 0 : 900, function () { clickEl($('.r18-sw[data-c="sky"]', NP.sheet.el)); wait(1500, function () { clickEl($('.r18-sw[data-c="sun"]', NP.sheet.el)); }); }); }); }
    else if (kind === 'facesdrop') { home(function () { openNewPool({ from: 'home', step: 3, name: 'Cabin weekend', col: 'sky', cover: D.photos.r18trail }); var n = 0, pick = ['ana', 'leo', 'maya']; var nx = function () { if (n >= pick.length) { return; } clickEl($('#r18npl [data-id="' + pick[n++] + '"]', NP.sheet.el)); wait(900, nx); }; wait(calm ? 0 : 800, nx); }); }
    else if (kind === 'invite' || kind === 'imsg') { home(function () { showImsg(); }); }
    else if (kind === 'join' || kind === 'cardfill') { playJoin(); }
    else if (kind === 'sayhi') { home(function () { joinCabin(); openFirst('cabin'); wait(calm ? 0 : 900, function () { var b = $('#r18hi .r18-pill__s'); if (b) { b.click(); } }); }); }
    else if (kind === 'newdm') { home(function () { pushDM('kai', true); wait(calm ? 0 : 700, function () { var b = $('#r18empty .r18-pill__s'); if (b) { b.click(); } }); }); }
    else if (kind === 'requests') { home(function () { pushInbox(true); wait(calm ? 0 : 400, function () { pushRequests(); wait(calm ? 0 : 600, function () { pushDM('dani'); }); }); }); }
    else if (kind === 'inbox') { home(function () { if (MSG === '1') { window.P8.go('moments'); wait(calm ? 0 : 400, function () { pushInbox(); }); } else { pushInbox(); } }); }
    else if (kind === 'newmsg') { home(function () { openNewMsg(); }); }
    else if (kind === 'dm') { home(function () { pushDM('ana'); }); }
    else if (kind === 'often' || kind === 'openpool') {
      popAll(true); var X8 = window.R8Discover;
      var go2 = function () { if (X8 && X8.push) { X8.push('start'); } wait(calm ? 0 : 500, function () { var L = startLayer(); if (!L) { return; } clickEl($('[data-r18="often"][data-v="weekly"]', L)); wait(600, function () { clickEl($('[data-r18="wd"][data-v="Fri"]', L)); }); }); };
      if (S.screen !== 'discover') { window.P8.go('discover'); wait(calm ? 0 : 500, go2); } else { go2(); }
    }
  }
  window.R18 = {
    get msg() { return MSG; }, play: play, log: LOG, NP: function () { return NP; }, JN: JN, DM: DM, TH: TH, OF: OF, STACK: STACK, MADE: MADE, COLS: COLS,
    inbox: pushInbox, dm: pushDM, newmsg: openNewMsg, newpool: openNewPool, invite: openInvite, imsg: showImsg, web: showWeb, jump: function () { var b = JN.sheet && $('#r18jump', JN.sheet.el); if (b) { jumpIn(b); } },
    start: startPool, next: npNext, colour: function (k) { var b = NP && $('.r18-sw[data-c="' + k + '"]', NP.sheet.el); if (b) { pickColour(b); } }, cover: setCover, pop: popPage, popAll: popAll,
    feel: function () { var i = 0; var go = function () { tick(true); if (++i < 4) { setTimeout(go, 400); } }; go(); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    var mo = new MutationObserver(function () { decorate(); });
    mo.observe($('#app'), { childList: true, subtree: true });
    decorate();
    var go = function () {
      var s = BOOT.s, r = BOOT.r;
      if (s === 'og') { showOg(); return; }
      if (s === 'inbox') { pushInbox(true); }
      else if (s === 'requests') { pushInbox(true); pushRequests(true); }
      else if (s === 'dm') { if (MSG !== '3') { pushInbox(true); } if (BOOT.who === 'dani') { pushRequests(true); } pushDM(BOOT.who, true); }
      else if (s === 'newmsg') { if (MSG !== '3') { pushInbox(true); } openNewMsg(); }
      else if (s === 'new') {
        var st = cl(BOOT.step, 1, 3);
        openNewPool({ from: 'home', step: st, name: st > 1 ? 'Cabin weekend' : '', col: st > 1 ? 'sky' : 'red', cover: st > 1 ? D.photos.r18trail : null, people: st === 3 ? ['ana', 'leo', 'maya'] : [] });
      }
      else if (s === 'imsg') { showImsg(); }
      else if (s === 'invite') { if (BOOT.app) { openInvite(); } else { showWeb(); } }
      else if (s === 'web') { showWeb(); }
      else if (s === 'pool' && BOOT.p === 'cabin') { cabinChat(); JN.first = true; if (S.screen === 'pool') { X.renderPool(); } }
      else if (s === 'pool' && BOOT.p === 'mine' && S.screen === 'pool') { S.ch.mine = firstItems('mine', MINE.name, MINE.people); X.renderPool(); }
      if (r) { wait(still ? 0 : 700, function () { play(r); }); }
    };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
