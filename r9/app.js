/* Pool app · Round 9 (built on the Round 8 core, p8- prefix). The Round 8 lock is fixed: tabs A, Sky day with the pool colour
   inside a pool, Landing 2 ("The pool fills", fill.js), playful voice. Two switches left to decide:
   ?motion=loud|subtle &dri=0|1|2 (Drippy in a pool: 0 Round 8 row + sheet, 1 posts in the feed, 2 replies under a moment)
   &s=<screen> (also &p=<pool id>, &amt=<n>, &still=1)
   Screens: home, pool, pick, amount, review, dupe, landed, moments, discover (+ dx-*), social, you, drippy, pool-drippy.
   Colours only through the --t-* tokens in app.css. Discover is mounted from discover.js (window.R8Discover).
   Names, photos and amounts are examples. */
(function () {
  'use strict';
  var D = window.POOL_DATA, K = window.K, R = D.r8;
  var html = document.documentElement;
  var qs = new URLSearchParams(location.search);
  function opt(k, list, d) { var v = String(qs.get(k) || '').toLowerCase(); return list.indexOf(v) >= 0 ? v : d; }
  var O = { tabs: 'a', look: '1', land: '2', voice: 'play', motion: opt('motion', ['loud', 'subtle'], 'loud'), dri: opt('dri', ['0', '1', '2'], '1') };
  var still = K.still, calm = still;
  try { calm = still || window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function setAttrs() { html.setAttribute('data-look', O.look); html.setAttribute('data-tabs', O.tabs); html.setAttribute('data-land', O.land); html.setAttribute('data-voice', O.voice); html.setAttribute('data-motion', O.motion); html.setAttribute('data-dri', O.dri); }
  setAttrs();
  if (still) { html.classList.add('r6-still'); }

  var esc = K.esc, DRIPPY = D.drippyImg, KEY = 'p8-last-add';
  var app = null;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function P(id) { return D.pool(id); }
  function V() { return R.voice[O.voice]; }
  function fmt(n) { return n % 1 ? '$' + Number(n).toFixed(2) : D.money(n); }
  function sec(n) { return document.getElementById('s-' + n); }

  /* ---------- Where each borrowed idea is from (also written out as sources.json) ---------- */
  var SRC = {
    fab:      ['tabs', 'R8-tabs-01', 'Cash App', 'the money action sits in the middle of the tab bar, always in the same place', 'f9cec454-e8b9-4ee5-aede-9ee842863eb9'],
    me:       ['tabs', 'R8-tabs-02', 'Cash App', 'your face in the corner of the money screen opens your profile', 'f9cec454-e8b9-4ee5-aede-9ee842863eb9'],
    stabs:    ['social', 'R7-social-tab-03', 'Meetup', 'plain text tabs above one area'],
    stack:    ['home', 'R7-home-04', 'Apple Wallet', 'one card in front, the others as tappable strips under it in a fixed order'],
    wash:     ['home', 'R8-home-01', 'Spotify', 'the screen takes one flat colour from the artwork in front (here, the front card)', 'ff9f0bbc-a1da-490e-b875-8ac01e9300c7'],
    one:      ['home', 'R7-home-01', 'Cash App', 'one action right under the money, naming where it goes'],
    recent:   ['home', 'R7-home-03', 'Revolut', 'recent activity as one short block that ends in See all'],
    ptint:    ['pool', 'R8-pool-01', 'Spotify', 'the header takes the colour of what you opened, like a playlist tinted from its cover', 'ff9f0bbc-a1da-490e-b875-8ac01e9300c7'],
    pcard:    ['pool', 'R7-card-03', 'Apple Wallet', 'the card on top as an object, its activity under it'],
    faces:    ['pool', 'R7-group-01', 'Numo', 'who is in as one row of faces under the header'],
    pdri:     ['pool', 'R7-assistant-02', 'Cleo', 'one specific sentence about this pool, then one ask'],
    firstm:   ['pool', 'R7-group-04', 'Cash App', 'the newest add or spend is the first moment of the pool'],
    padd:     ['pool', 'R8-pool-02', 'Google Pay', 'the one action docked low and full width, under your thumb', '7cb710c6-c02f-4fe5-bfc2-8cb69eab6d56'],
    sticker:  ['moments', 'A-06', 'Locket', 'caption sticker stuck on the photo'],
    people:   ['moments', 'A-11', 'Bump', 'big round faces with a ring when there is something new'],
    tag:      ['moments', 'R8-moments-01', 'Partiful', 'each post carries its event colour as a small tag (known pattern, not checked on Mobbin)'],
    pickq:    ['pick', 'R8-pick-01', 'Wealthfront', 'the question is the title, then big rows; the tap is the choice', 'f336465f-a1bc-4e66-937d-3b13e844433d'],
    pickrows: ['pick', 'R8-pick-02', 'Apple Pay', 'each choice shown by its own colour and picture, so the wrong one looks wrong (card art in the Apple Pay sheet; known pattern)'],
    amt:      ['amount', 'R8-amount-01', 'Cash App', 'the whole screen in one colour, starting at $0, keypad in the middle, one button under it', 'f9cec454-e8b9-4ee5-aede-9ee842863eb9'],
    to:       ['amount', 'R8-amount-02', 'Google Pay', 'who the money goes to stays pinned at the top while you type', '7cb710c6-c02f-4fe5-bfc2-8cb69eab6d56'],
    qk:       ['amount', 'R8-amount-03', 'Phantom', 'preset amounts right above the keypad', '42c80db1-3445-4f16-b664-4b8aa9573dcf'],
    rvhead:   ['review', 'R8-review-01', 'Phantom', 'a review screen of its own: Back, the amount big, then the rows', '29a970be-a332-44b3-9874-9955cfe3adc8'],
    facts:    ['review', 'R8-review-02', 'Neo Financial', 'the review is one fact per line, nothing else', 'de5a6c50-c6ef-46a7-ac96-c9d8320e0a73'],
    slide:    ['review', 'R8-review-03', 'Swiggy', 'slide to pay, with where the money comes from right above it', '08166b1d-70c8-4a03-8276-6dbd05686f57'],
    dupe:     ['dupe', 'R8-dupe-01', 'Venmo', 'a bottom sheet with one plain sentence, one filled button and one outlined one (here the safe choice is the filled one)', 'fc850883-a942-4c4a-919b-dedadc05ff47'],
    pend:     ['landed', 'R8-landed-03', 'Revolut', 'a bank top-up shows as pending; the balance only changes once it clears (known pattern)'],
    l1:       ['landed', 'E-08', 'Cash App', 'the money lands on the object itself'],
    l1b:      ['landed', 'R8-landed-01', 'Apple Wallet', 'the card itself shows the new balance when money arrives (known pattern)'],
    l2:       ['landed', 'R8-landed-02', 'Cash App', 'one bold colour fills the whole screen', 'f9cec454-e8b9-4ee5-aede-9ee842863eb9'],
    say:      ['landed', 'A-09', 'yope', 'a caption field right on the moment'],
    l3:       ['landed', 'A-05', 'BeReal', 'your post drops into the feed the moment you share it'],
    ldone:    ['landed', 'R7-landing-02', 'Zip', 'the success moment ends in one Done button'],
    ydri:     ['you', 'R7-assistant-02', 'Cleo', 'a greeting, then one specific sentence about your money'],
    bk:       ['you', 'R7-rewards-03', 'Burger King', 'the next unlock and how far away it is come first'],
    textnow:  ['you', 'R7-rewards-02', 'TextNow', 'uniform rows so only progress varies'],
    yrows:    ['you', 'R8-you-01', 'Cash App', 'account things as quiet rows at the bottom of the profile (known pattern)'],
    cleo:     ['drippy', 'R7-assistant-02', 'Cleo', 'a greeting, then one specific sentence about your money'],
    grok:     ['drippy', 'R7-assistant-01', 'Grok', 'an almost empty screen, a few suggestions and one composer'],
    pdctx:    ['pool-drippy', 'R8-pdrip-01', 'Notion', 'the context sits as a chip above the asks and the composer (known pattern)'],
    dpost:    ['pool', 'R9-dri-01', 'Discord', 'a helper posts in the channel like a member, with tappable choices under its message (known pattern)'],
    dreply:   ['pool', 'R9-dri-02', 'iMessage', 'an inline reply sits under the message it answers, joined by a thin thread line (known pattern)']
  };
  function F(k) { var s = SRC[k]; return ' data-from="' + esc(s[1] + ' ' + s[2] + ': ' + s[3]) + '"'; }

  /* ---------- Extra icons (added to the kit sprite, same style) ---------- */
  var ICONS = {
    people: '<circle cx="9" cy="8.8" r="3.3"/><path d="M3.3 19.2c.6-3.2 2.9-5.1 5.7-5.1s5.1 1.9 5.7 5.1"/><circle cx="16.6" cy="9.6" r="2.6"/><path d="M15.8 14.2c2.5 0 4.3 1.6 4.9 4.4"/>',
    bank: '<path d="M3.5 9.3L12 4.5l8.5 4.8"/><path d="M5.8 10.5v6.8M10 10.5v6.8M14 10.5v6.8M18.2 10.5v6.8"/><path d="M3.5 20h17"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    arrow: '<path d="M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5"/>',
    shield: '<path d="M12 3.5l7 2.8v5.3c0 4.3-3 7.5-7 8.9-4-1.4-7-4.6-7-8.9V6.3z"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.6a2.4 2.4 0 0 1 4.6.9c0 1.6-2.3 2-2.3 3.7"/><path d="M12 17v.1"/>',
    newpool: '<rect x="3.5" y="5.5" width="17" height="13" rx="3.5"/><path d="M12 9.2v5.6M9.2 12h5.6"/>',
    delete: '<path d="M9.2 5.5h9.3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9.2L3.5 12z"/><path d="M11.8 9.6l4.8 4.8M16.6 9.6l-4.8 4.8"/>'
  };
  function addIcons() {
    var first = document.querySelector('symbol[id^="k-i-"]'), svg = first && first.parentNode;
    if (!svg) { return; }
    Object.keys(ICONS).forEach(function (k) {
      if (document.getElementById('k-i-' + k)) { return; }
      var s = document.createElementNS('http://www.w3.org/2000/svg', 'symbol');
      s.setAttribute('id', 'k-i-' + k); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
      s.setAttribute('stroke-width', '1.9'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
      s.innerHTML = ICONS[k]; svg.appendChild(s);
    });
  }

  /* ---------- State ---------- */
  var S = {
    screen: '', tab: 'home', front: 'fd', bal: {}, pend: {}, mine: [], n: 0,
    pool: 'fd', poolFrom: 'home', add: { pid: null, amt: '0', via: 'pick', from: 'home' },
    land: null, social: 'friends', dxDeep: '', dxOn: false, drFrom: 'you', dctx: 'fd', ask: '', seen: {}, rx: {}, swallow: 0, sliding: false,
    live: [], liveN: 0, waiting: [], autoLive: false, fill: null, dth: {}
  };
  D.pools.forEach(function (p) { S.bal[p.id] = p.amount; S.pend[p.id] = 0; });

  /* ---------- Pool colour ---------- */
  function col(id) {
    var c = R.colour[id], light = c.ink === '#FFFFFF';
    return { c: O.look === '3' ? c.night : c.c, ink: c.ink, tint: c.tint,
      on: light ? 'rgba(0,0,0,.16)' : 'rgba(23,43,71,.08)', on2: light ? 'rgba(0,0,0,.26)' : 'rgba(23,43,71,.15)',
      rule: light ? 'rgba(255,255,255,.3)' : 'rgba(23,43,71,.16)', btn: light ? '#FFFFFF' : '#172B47', btnInk: light ? '#172B47' : '#FFFFFF',
      dis: light ? 'rgba(255,255,255,.45)' : 'rgba(23,43,71,.4)', deep: light ? 'rgba(0,0,0,.2)' : 'rgba(23,43,71,.14)',
      way: light ? 'rgba(0,0,0,.08)' : 'rgba(23,43,71,.06)', dash: light ? 'rgba(255,255,255,.75)' : 'rgba(23,43,71,.55)' };
  }
  function paint(el, id) {
    var c = col(id), st = el.style;
    if (el !== app) { el.classList.toggle('p8-sunpool', R.colour[id].c === '#FFD83A'); }
    st.setProperty('--t-pool', c.c); st.setProperty('--t-pool-ink', c.ink); st.setProperty('--t-pool-tint', c.tint);
    st.setProperty('--p8-on', c.on); st.setProperty('--p8-on2', c.on2); st.setProperty('--p8-rule', c.rule);
    st.setProperty('--p8-btn', c.btn); st.setProperty('--p8-btn-ink', c.btnInk); st.setProperty('--p8-dis', c.dis);
    st.setProperty('--p8-deep', c.deep); st.setProperty('--p8-way', c.way); st.setProperty('--p8-dash', c.dash);
  }
  function tint(id) { var c = col(id); return ' style="--c:' + c.c + ';--ci:' + c.ink + ';--co:' + c.on + '"'; }

  /* ---------- Small builders ---------- */
  function inLine(p) { return p.inCount + ' in'; }
  /* Adds come from the bank: they show as on their way and never change the balance early */
  function pendText(id) { return S.pend[id] ? '+' + fmt(S.pend[id]) + ' on its way' : ''; }
  function cover(p) { return p.cover ? D.photos[p.cover] : null; }
  function others(p) {
    var pri = { maya: 0, ana: 1 };
    return p.members.filter(function (m) { return m !== 'you'; }).sort(function (a, b) { return (a in pri ? pri[a] : 9) - (b in pri ? pri[b] : 9); });
  }
  function seeLine(p) {
    var o = others(p), names = o.slice(0, 2).map(function (id) { return D.people[id].name; }), rest = o.length - 2;
    return (rest > 0 ? names.join(', ') + ' and ' + rest + ' other' + (rest > 1 ? 's' : '') : names.join(' and ')) + ' can see it';
  }
  /* Every pool with a cover photo shows it on its card (Apartment 4B has none, so it stays navy). */
  function photoCard(p) { return !!p.cover; }
  function cardLook(p) { return photoCard(p) ? '' : ' k-card--' + p.look; }
  function cardPhoto(p) { return photoCard(p) ? '<img class="k-card__photo" src="' + D.photos[p.cover] + '" alt="">' : ''; }
  /* mode 'home': faces and "6 in" (plus the pending line); mode 'pool': no faces, the pending line or the plan */
  function cardIn(p, amtId, mode) {
    var pend = pendText(p.id), m = mode === 'pool' ? (pend || R.plan[p.id]) : inLine(p) + (pend ? ' · ' + pend : '');
    return '<span class="k-card__in"><span class="k-card__top"><span class="k-card__name">' + esc(p.name) + '</span><span class="k-card__brand">Pool</span></span>' +
      '<span class="p8-cbot"><span class="p8-cmoney"><span class="k-card__amt"' + (amtId ? ' id="' + amtId + '"' : '') + '>' + fmt(S.bal[p.id]) + '</span>' +
      '<span class="k-card__meta">' + esc(m) + '</span></span>' + (mode === 'pool' ? '' : K.faces(p.members, '', 4)) + '</span></span>';
  }
  function prevChip() { return '<span class="p8-prevchip">Preview</span>'; }
  function tile(p, cls) {
    var c = cover(p);
    return '<span class="p8-tile ' + (cls || '') + '"' + tint(p.id) + '>' + (c ? '<img src="' + c + '" alt="">' : '<span class="p8-tile__f">' + K.faces(p.members.filter(function (m) { return m !== 'you'; }), '', 2) + '</span>') + '</span>';
  }
  function backBtn(label) { return '<button class="p8-back" data-back>' + K.icon('back') + '<span>' + esc(label) + '</span></button>'; }
  var LABEL = { home: 'Pools', moments: 'Moments', social: 'Social', discover: 'Discover', you: 'You', drippy: 'Drippy' };

  /* ---------- Moments ---------- */
  function says(m) { var b = '<b>' + esc(D.people[m.who].name) + '</b> '; return m.kind === 'add' ? b + 'added ' + fmt(m.amount) + (m.pend ? ' · on its way' : '') : b + 'spent ' + fmt(m.amount) + ' on ' + esc(m.what); }
  function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function tag(id) {
    var c = col(id), bg = O.look === '3' ? rgba(c.c, 0.28) : c.tint, fg = O.look === '3' ? '#F4F7FB' : '#172B47';
    return '<span class="p8-tag" style="--c:' + bg + ';--ci:' + fg + '">' + esc(P(id).name) + '</span>';
  }
  var tagFrom = false;
  function meta(m, ctx) {
    if (ctx === 'pool') { return esc(m.when); }
    var t = tag(m.pool); if (tagFrom) { tagFrom = false; t = t.replace('<span class="p8-tag"', '<span class="p8-tag"' + F('tag')); }
    return t + ' · ' + esc(m.ago);
  }
  function allM() { return S.live.concat(S.mine, D.moments); }
  function poolM(id) { var f = function (m) { return m.pool === id; }; return S.live.filter(f).concat(S.mine.filter(f), P(id).moments.map(D.moment)); }
  function rx(m) { if (!S.rx[m.id]) { S.rx[m.id] = (m.react || []).map(function (r, i) { return { e: r[0], n: r[1], on: m.id === 'm1' && i === 0 }; }); } return S.rx[m.id]; }
  function rInner(id, row) {
    var list = S.rx[id], add = '<button class="k-react k-react--add" data-radd="' + id + '" aria-label="React">' + K.icon('plus') + '</button>';
    var btns = list.map(function (r, i) { return '<button class="k-react" data-r="' + id + '|' + i + '" aria-pressed="' + r.on + '">' + r.e + ' <span>' + r.n + '</span></button>'; }).join('');
    if (row) { return list.length ? btns : add; }
    return btns + add;
  }
  function rHTML(m, row) { rx(m); return '<div class="k-reacts" data-rx="' + m.id + '"' + (row ? ' data-row' : '') + '>' + rInner(m.id, row) + '</div>'; }
  function mineHTML(m, ctx) {
    var head = '<div class="k-moment__head">' + K.face('you') + '<div class="k-moment__who"><p class="k-moment__line">' + says(m) + '</p><p class="k-moment__meta">' + meta(m, ctx) + '</p></div></div>';
    return '<article class="k-moment p8-mine" data-who="you" data-mid="' + m.id + '">' + head + '<div class="p8-mtile"' + tint(m.pool) + '><span class="p8-mtile__m"><span class="k-money">+' + fmt(m.amount) + '</span>' + (m.pend ? '<span class="p8-mtile__w">on its way</span>' : '') + '</span>' +
      (m.note ? '<span class="k-sticker p8-mnote">' + esc(m.note) + '</span>' : '') +
      '<button class="p8-mtile__ph" data-t="photo">' + K.icon('camera') + 'Add a photo</button></div></article>';
  }
  function mHTML(m, ctx, tagged) {
    if (m.who === 'you') { return mineHTML(m, ctx); }
    var head = '<div class="k-moment__head">' + K.face(m.who) + '<div class="k-moment__who"><p class="k-moment__line">' + says(m) + '</p><p class="k-moment__meta">' + meta(m, ctx) + '</p></div></div>';
    if (m.photo) {
      return '<article class="k-moment" data-who="' + m.who + '">' + head + '<div class="k-moment__photo"><img src="' + D.photos[m.photo] + '" alt=""><span class="k-sticker"' +
        (tagged ? F('sticker') : '') + '>' + esc(m.cap) + '</span></div>' + rHTML(m) + '</article>';
    }
    return '<article class="p8-mrow" data-who="' + m.who + '">' + head + rHTML(m, true) + '</article>';
  }
  function feed(list, ctx, pid) {
    var t = false; tagFrom = ctx === 'feed';
    var out = list.map(function (m) { var on = !!m.photo && !t; if (on) { t = true; } return mHTML(m, ctx, on) + (pid && O.dri === '2' && DANCHOR[pid] === m.id ? driReply(pid) : ''); }).join('');
    return (pid && O.dri === '1' ? driPost(pid) : '') + out;
  }

  /* ---------- Drippy inside a pool's feed (Round 9). It talks like a member of the group, in the same anatomy as a moment. ---------- */
  var DANCHOR = { fd: 'm1', st: 'm3', ap: 'm7', bd: 'm2' };
  var DREPLY = {
    fd: 'Second hot pot this month. Want me to find a table for all 6 on Friday at 8?',
    st: 'That puts Spring trip at $1,180 of $1,800. Want me to look at places to stay in March?',
    ap: 'Groceries are the only spend this month so far. Want me to start the next list?',
    bd: 'Balloons are sorted and $95 of $150 is in. Want a plan for the rest?'
  };
  function dav(cls) { return '<span class="p9-dav' + (cls ? ' ' + cls : '') + '"><img src="' + DRIPPY + '" alt="Drippy"></span>'; }
  function dAsks(id) {
    return '<div class="p9-asks">' + R.asks[id].map(function (a) { return '<button class="p9-ask" data-dask="' + esc(a) + '" data-dpool="' + id + '">' + esc(a) + '</button>'; }).join('') +
      '<button class="p9-ask p9-ask--own" data-down="' + id + '">' + K.icon('drippy') + 'Ask something</button></div>';
  }
  function dThread(id) { return '<div class="p9-thread" data-dth="' + id + '">' + (S.dth[id] || '') + '</div>'; }
  function driPost(id) {
    return '<article class="k-moment p9-dri" data-who="drippy"' + F('dpost') + '><div class="k-moment__head">' + dav() + '<div class="k-moment__who"><p class="k-moment__line"><b>Drippy</b> ' + prevChip() + '</p>' +
      '<p class="k-moment__meta">Just now · everyone in ' + esc(P(id).name) + ' sees this</p></div></div>' +
      '<p class="p9-dri__l">' + esc(R.line(id, S.bal[id])) + '</p>' + (S.dth[id] ? '' : dAsks(id)) + dThread(id) + '</article>';
  }
  function driReply(id) {
    return '<div class="p9-reply" data-who="drippy"' + F('dreply') + '>' + dav('p9-dav--s') + '<div class="p9-reply__m"><p class="p9-reply__h"><b>Drippy</b> ' + prevChip() + '<span> · just now</span></p>' +
      '<p class="p9-dri__l">' + esc(DREPLY[id]) + '</p>' + (S.dth[id] ? '' : dAsks(id)) + dThread(id) + '</div></div>';
  }
  function dAsk(id, q) {
    var th = $('.k-screen:not([hidden]) [data-dth="' + id + '"]'); if (!th) { return; }
    var box = th.parentNode.querySelector('.p9-asks, .p9-comp'); if (box) { box.parentNode.removeChild(box); }
    var mine = '<div class="p9-msg">' + K.face('you', 'k-av--xs') + '<p><b>You</b> ' + esc(q) + '</p></div>';
    var r = R.reply[q] || 'On it. I’ll bring a few options back here for everyone.';
    var rep = '<div class="p9-msg">' + dav('p9-dav--xs') + '<p><b>Drippy</b> ' + esc(r) + '</p></div>';
    S.dth[id] = (S.dth[id] || '') + mine + rep + '<button class="p9-more" data-dagain="' + id + '">Ask Drippy something else</button>';
    var old = th.querySelector('.p9-more'); if (old) { old.parentNode.removeChild(old); }
    th.insertAdjacentHTML('beforeend', mine);
    if (!calm) { restart(th.lastElementChild, 'p9-in'); }
    th.insertAdjacentHTML('beforeend', '<div class="p9-msg p9-typing">' + dav('p9-dav--xs') + '<p><i></i><i></i><i></i></p></div>');
    setTimeout(function () {
      var ty = th.querySelector('.p9-typing'); if (ty) { ty.parentNode.removeChild(ty); }
      th.insertAdjacentHTML('beforeend', rep); if (!calm) { restart(th.lastElementChild, 'p9-in'); }
      th.insertAdjacentHTML('beforeend', '<button class="p9-more" data-dagain="' + id + '">Ask Drippy something else</button>');
    }, calm ? 0 : 900);
  }
  function dOwn(id) {
    var host = $('.k-screen:not([hidden]) [data-dth="' + id + '"]'); if (!host) { return; }
    var box = host.parentNode.querySelector('.p9-asks'); if (box) { box.parentNode.removeChild(box); }
    var more = host.querySelector('.p9-more'); if (more) { more.parentNode.removeChild(more); }
    if (host.parentNode.querySelector('.p9-comp')) { host.parentNode.querySelector('.p9-comp input').focus(); return; }
    host.insertAdjacentHTML('beforebegin', '<form class="p9-comp" data-dform="' + id + '" autocomplete="off"><label class="p8-field"><input type="text" placeholder="Ask Drippy, the whole pool sees it" aria-label="Ask Drippy" enterkeyhint="send"></label>' +
      '<button class="p8-send" type="submit" aria-label="Send">' + K.icon('send') + '</button></form>');
    var i = host.parentNode.querySelector('.p9-comp input'); if (i) { i.focus(); }
  }
  function person(id) { return '<button class="p8-person" data-person="' + id + '">' + K.face(id, 'k-av--l' + (S.seen[id] ? '' : ' k-av--new')) + '<span>' + esc(D.people[id].name) + '</span></button>'; }
  function momentsBody() {
    return '<div class="p8-people"' + F('people') + '>' + D.fresh.map(person).join('') + '</div>' +
      '<div class="p8-feed p8-mfeed" id="mfeed">' + feed(allM(), 'feed') + '</div>';
  }

  /* ---------- Screens ---------- */
  function stripHTML(p) {
    var ph = cover(p);
    return '<button class="p8-strip' + (ph ? ' p8-strip--photo' : ' p8-strip--' + p.look) + '" data-pid="' + p.id + '" aria-label="Bring ' + esc(p.name) + ' to the front, ' + fmt(S.bal[p.id]) + '">' +
      (ph ? '<img src="' + ph + '" alt="">' : '') + '<b>' + esc(p.name) + '</b><span class="k-money">' + fmt(S.bal[p.id]) + '</span></button>';
  }
  /* The stack keeps one fixed order: the front card, then the other pools as strips in Home order. Vertical drags scroll the page. */
  function stackHTML() {
    var f = P(S.front);
    return '<button class="k-card p8-front' + cardLook(f) + '" data-pid="' + f.id + '" aria-label="Open ' + esc(f.name) + ', ' + fmt(S.bal[f.id]) + '">' + cardPhoto(f) + cardIn(f, '', 'home') + '</button>' +
      '<div class="p8-strips">' + D.pools.filter(function (p) { return p.id !== S.front; }).map(stripHTML).join('') + '</div>';
  }
  function renderHome() {
    var s = sec('home'), f = P(S.front);
    var wash = '<div class="p8-wash" id="wash" aria-hidden="true"' + F('wash') + '>' + D.pools.map(function (p) { return '<i data-w="' + p.id + '" style="background:' + R.colour[p.id].tint + '"></i>'; }).join('') + '</div>';
    var head = '<div class="p8-head">' + (O.tabs === 'c' ? '<button class="p8-me" data-go="you" aria-label="You"' + F('me') + '>' + K.face('you') + '</button>' : '') +
      '<h1 class="k-title">Pools</h1><button class="k-ibtn p8-ibtn" data-t="newPool" aria-label="New pool">' + K.icon('newpool') + '</button></div>';
    var recent = D.moments.filter(function (m) { return m.who !== 'you'; }).slice(0, 2);
    s.innerHTML = wash + '<div class="k-scroll" data-scroller><div class="k-page">' + head +
      '<div class="p8-stack" id="stack"' + F('stack') + '>' + stackHTML() + '</div>' +
      '<button class="p8-pill p8-pill--ink p8-pill--block p8-addfront" data-add="front"' + F('one') + '>' + K.icon('plus') + '<span id="addlabel">Add to ' + esc(f.name) + '</span></button>' +
      '<div class="k-sec"' + F('recent') + '><span class="k-sec__t">' + esc(V().recent) + '</span><button class="k-sec__more" data-go="moments">See all</button></div>' +
      '<div class="p8-jn">' + recent.map(function (m) {
        return '<button class="k-row" data-open="' + m.pool + '">' + K.face(m.who) + '<span class="k-row__main"><span class="k-row__t">' + says(m) + '</span><span class="k-row__s">' + esc(P(m.pool).name) + ' · ' + esc(m.ago) + '</span></span></button>';
      }).join('') + '</div></div></div>';
    paintHome();
  }
  function paintHome() {
    var lab = $('#addlabel'); if (lab) { lab.textContent = 'Add to ' + P(S.front).name; }
    $$('#wash i').forEach(function (i) { i.classList.toggle('is-on', i.getAttribute('data-w') === S.front); });
    paint(app, S.front);
  }
  function setFront(id, dir) {
    if (id === S.front) { return; }
    S.front = id; var st = $('#stack'); if (!st) { return; }
    st.innerHTML = stackHTML(); paintHome();
    restart($('.p8-front', st), dir > 0 ? 'p8-in-l' : (dir < 0 ? 'p8-in-r' : 'p8-in-s'));
  }

  function renderPool() {
    var id = S.pool, p = P(id), s = sec('pool'), l1 = O.look === '1';
    paint(s, id); paint(app, id);
    var to = isRoot(S.poolFrom) ? S.poolFrom : 'home';
    var who = '<div class="p8-pwho"' + F('faces') + '>' + K.faces(p.members, 'k-av--s', 6) + '<span>' + esc(inLine(p)) + '</span></div>';
    var plan = '<p class="p8-plan">' + esc(R.plan[id]) + '</p>', pend = pendText(id);
    var pendL = pend ? '<p class="p8-pend"' + F('pend') + '>' + K.icon('clock') + esc(pend) + '</p>' : '';
    var more = '<div class="p8-psec"><button class="p8-chip2" data-t="card">' + K.icon('card') + 'Card •• ' + D.cards[id].last4 + '</button><button class="p8-chip2" data-t="members">' + K.icon('people') + 'Members</button></div>';
    var head = l1
      ? '<div class="p8-phead"' + F('ptint') + '><h1 class="k-title p8-phead__n">' + esc(p.name) + '</h1><p class="k-money p8-phead__bal" id="pbal">' + fmt(S.bal[id]) + '</p>' + pendL + who + plan + more + '</div>'
      : '<div class="p8-phead p8-phead--card"><div class="k-card p8-pcard' + cardLook(p) + '"' + F('pcard') + '>' + cardPhoto(p) + cardIn(p, 'pbal', 'pool') + '</div>' + who + (pend ? plan : '') + more + '</div>';
    s.innerHTML = '<header class="k-top p8-top' + (l1 ? ' p8-top--pool' : '') + '">' + backBtn(LABEL[to]) + '<span class="p8-top__t">' + esc(p.name) + '</span></header>' +
      '<div class="k-scroll p8-pscroll" data-scroller>' + head +
      '<div class="k-page p8-pbody">' + (O.dri !== '0' ? '' : '<div class="p8-drow"' + F('pdri') + '><span class="p8-dimg"><img src="' + DRIPPY + '" alt=""></span><div class="p8-drow__m"><p class="p8-dline">' + esc(R.line(id, S.bal[id])) + '</p>' +
      '<div class="p8-drow__a"><button class="p8-pill p8-pill--line p8-pill--s" data-pdrip>Ask Drippy</button>' + prevChip() + '</div></div></div>') +
      '<div class="k-sec"' + F('firstm') + '><span class="k-sec__t">Moments</span></div><div class="p8-feed' + (O.dri !== '0' ? ' p9-nodrow' : '') + '" id="pfeed">' + feed(poolM(id), 'pool', id) + '</div></div></div>' +
      '<div class="p8-dock"><button class="k-btn k-btn--block" data-add="' + id + '"' + F('padd') + '>' + K.icon('plus') + 'Add money</button></div>';
  }

  function renderMoments() {
    sec('moments').innerHTML = '<div class="k-scroll" data-scroller><div class="k-page"><div class="p8-head"><h1 class="k-title">Moments</h1></div>' +
      '<p class="k-sub p8-lede">' + esc(V().momentsSub) + '</p>' + momentsBody() + '</div></div>';
  }

  function renderSocial() {
    var s = sec('social'), v = S.social;
    s.classList.toggle('p8-social--tint', v !== 'friends'); s.classList.remove('is-scrolled');
    var head = '<div class="p8-shead"><div class="k-page"><div class="p8-head"><h1 class="k-title">Social</h1></div>' +
      '<div class="p8-stabs" role="tablist"' + F('stabs') + '>' + [['friends', 'Friends'], ['near', 'Near you'], ['ranks', 'Ranks']].map(function (t) {
        return '<button class="p8-stab" role="tab" data-stab="' + t[0] + '" aria-selected="' + (t[0] === v) + '">' + t[1] + '</button>';
      }).join('') + '</div></div></div>';
    s.innerHTML = head + (v === 'friends' ? '<div class="k-scroll p8-sscroll" data-scroller><div class="k-page">' + momentsBody() + '</div></div>' : '<div class="p8-dxfull" id="dx-social"></div>');
    if (v !== 'friends') { mountDx($('#dx-social'), v, S.dxDeep, 'calc(var(--k-safe-t) + 134px)'); } else { unmountDx(); }
  }

  function renderDiscover() {
    sec('discover').innerHTML = '<div class="p8-dxfull" id="dx-main"></div>';
    mountDx($('#dx-main'), 'all', S.dxDeep);
  }
  function mountDx(el, view, deep, padTop) {
    S.dxOn = true;
    var X = window.R8Discover;
    if (X && typeof X.mount === 'function') {
      try { if (typeof X.unmount === 'function') { X.unmount(); } } catch (e) {}
      var o = { tabs: O.tabs, look: O.look, view: view, deep: deep || '', app: app, at: dxAt, tabbar: tabbar };
      if (padTop) { o.padTop = padTop; }
      try { X.mount(el, o); return; }
      catch (e2) { if (window.console) { console.error(e2); } }
    }
    el.innerHTML = '<div class="k-scroll" data-scroller' + (padTop ? ' style="padding-top:' + padTop + '"' : '') + '><div class="k-page p8-dxph">' + (O.tabs === 'b' ? '' : '<div class="p8-head"><h1 class="k-title">Discover</h1></div>') +
      '<p class="k-sub">Ranks, the map and open pools show up here.</p></div></div>';
  }
  function dxAt(s) { s = String(s || ''); S.dxDeep = /^dx-/.test(s) ? s : ''; at(s || S.screen); }
  function unmountDx() {
    if (!S.dxOn) { return; }
    S.dxOn = false; S.dxDeep = '';
    try { if (window.R8Discover && typeof window.R8Discover.unmount === 'function') { window.R8Discover.unmount(); } } catch (e) {}
  }

  function renderYou() {
    var s = sec('you'), root = isRoot('you'), r = D.reward, path = r.path, ni = 0;
    path.forEach(function (x, i) { if (x.next) { ni = i; } });
    var nx = path[ni], pct = Math.round(r.have / nx.at * 100);
    var dcard = O.tabs === 'a' ? '<section class="p8-dcard"' + F('ydri') + '><div class="p8-dcard__h"><span class="p8-dimg"><img src="' + DRIPPY + '" alt=""></span><div class="p8-dcard__ht"><p class="p8-dcard__n">Drippy ' + prevChip() + '</p><p class="k-tiny">Full Drippy at ' + nx.at + ' ' + esc(r.name) + '</p></div></div>' +
      '<p class="p8-dcard__l">' + esc(R.me.line) + '</p><div>' + R.me.asks.slice(0, 2).map(function (a) {
        return '<button class="k-row" data-dri-ask="' + esc(a) + '"><span class="k-row__main"><span class="k-row__t">' + esc(a) + '</span></span>' + K.icon('chev', 'p8-chev') + '</button>';
      }).join('') + '</div></section>' : '';
    var rows = [['bank', 'Linked bank •• ' + R.bank, 'bank'], ['card', 'Cards', ''], ['shield', 'Privacy', 'soon'], ['help', 'Help', 'soon']];
    s.innerHTML = (root ? '' : '<header class="k-top p8-top">' + backBtn('Pools') + '<span class="p8-top__t">You</span></header>') +
      '<div class="k-scroll" data-scroller><div class="k-page">' +
      '<div class="p8-meh">' + K.face('you', 'k-av--l') + '<div class="p8-meh__t"><h1 class="k-h2">' + esc(D.people.you.full) + '</h1><span class="p8-badge">' + K.icon('star') + 'Founding member</span></div>' +
      '<div class="p8-drip"><span class="k-money">' + r.have + '</span><span class="k-tiny">' + esc(r.name) + '</span></div></div>' +
      '<div class="k-sec"' + F('bk') + '><span class="k-sec__t">Your path</span><span class="k-tiny">Next: ' + esc(nx.name) + ' at ' + nx.at + '</span></div>' +
      '<ol class="p8-path"' + F('textnow') + '>' + path.map(function (x) {
        var cls = x.done ? 'is-done' : (x.next ? 'is-next' : 'is-lock');
        var mark = x.done ? K.icon('check') : (x.next ? '' : K.icon('lock'));
        var extra = x.next ? '<span class="k-bar p8-pbar"><i style="width:' + pct + '%"></i></span><span class="k-tiny p8-pnote">' + (nx.at - r.have) + ' ' + esc(r.name) + ' to go · ' + r.have + ' of ' + nx.at + '</span>' : '';
        return '<li class="' + cls + '"><span class="p8-stop">' + mark + '</span><span><span class="p8-path__t">' + esc(x.name) + '</span><span class="p8-path__s">' + esc(x.what) + '</span>' + extra + '</span>' +
          '<span class="p8-path__at">' + (x.done ? 'Yours' : 'at ' + x.at.toLocaleString('en-US')) + '</span></li>';
      }).join('') + '</ol>' +
      '<p class="k-tiny">' + esc(r.how) + ' ' + esc(r.fine) + '</p>' + dcard +
      '<div class="p8-rows"' + F('yrows') + '>' + rows.map(function (x) {
        var act = x[2] ? ' data-t="' + x[2] + '"' : ' data-toast="Each pool has its own virtual card. Open a pool to see it"';
        return '<button class="k-row"' + act + '><span class="p8-ico">' + K.icon(x[0]) + '</span><span class="k-row__main"><span class="k-row__t">' + esc(x[1]) + '</span></span>' + K.icon('chev', 'p8-chev') + '</button>';
      }).join('') + '</div>' +
      '<p class="k-tiny p8-ex">' + esc(D.copy.examples) + '</p></div></div>';
  }

  function asksHTML(list) {
    return list.map(function (a) { return '<button class="p8-ask" data-ask="' + esc(a) + '"><span>' + esc(a) + '</span>' + K.icon('arrow') + '</button>'; }).join('');
  }
  function composer(id) {
    return '<form class="p8-comp' + (id === 'pcomp' ? ' p8-comp--sheet' : '') + '" id="' + id + '" autocomplete="off"' + (id === 'dcomp' ? F('grok') : '') + '><label class="p8-field"><input type="text" placeholder="Ask Drippy anything" aria-label="Ask Drippy anything" enterkeyhint="send"></label>' +
      '<button class="p8-send" type="submit" aria-label="Send">' + K.icon('send') + '</button></form>';
  }
  function renderDrippy() {
    var s = sec('drippy'), root = isRoot('drippy');
    var back = S.drFrom === 'pool' ? P(S.pool).name : 'You';
    s.innerHTML = (root ? '' : '<header class="k-top p8-top">' + backBtn(back) + '<span class="p8-top__t">Drippy</span></header>') +
      '<div class="k-scroll p8-dscroll" data-scroller><div class="k-page"><div class="p8-dri__top"><img class="p8-dri__img" src="' + DRIPPY + '" alt="Drippy">' + prevChip() + '</div>' +
      '<h1 class="k-title p8-dri__t"' + F('cleo') + '>' + esc(V().drippyHi) + '</h1><p class="p8-dri__l">' + esc(R.me.line) + '</p>' +
      '<div class="p8-asks">' + asksHTML(R.me.asks) + '</div><div class="p8-thread" id="dthread" aria-live="polite"></div></div></div>' +
      composer('dcomp') + '<p class="k-tiny p8-prev">Preview for everyone · Full Drippy at 400 Drip</p>';
    if (S.ask) { var q = S.ask; S.ask = ''; ask(q, $('#dthread')); }
  }

  function renderPick() {
    sec('pick').innerHTML = '<header class="k-top p8-top"><button class="k-ibtn p8-x" data-close-pick aria-label="Close">' + K.icon('close') + '</button></header>' +
      '<div class="k-scroll" data-scroller><div class="k-page"><h1 class="k-title p8-pick__t"' + F('pickq') + '>Add to which pool?</h1><div class="p8-prows"' + F('pickrows') + '>' +
      D.pools.map(function (p) {
        return '<button class="p8-prow" data-pick="' + p.id + '" aria-label="Add to ' + esc(p.name) + ', ' + fmt(S.bal[p.id]) + ' now">' + tile(p) +
          '<span class="p8-prow__m"><span class="p8-prow__n">' + esc(p.name) + '</span><span class="p8-prow__s">' + K.faces(p.members, 'p8-fav', 4) + '<span>' + esc(inLine(p)) + '</span></span></span>' +
          '<span class="k-money p8-prow__b">' + fmt(S.bal[p.id]) + '</span></button>';
      }).join('') + '</div></div></div>';
  }

  function renderAmount() {
    var id = S.add.pid, p = P(id), s = sec('amount'), c = cover(p);
    paint(s, id); paint(app, id);
    s.innerHTML = '<header class="k-top p8-top">' + backBtn('Back') + '</header>' +
      '<div class="p8-amt">' +
      '<button class="p8-to" data-change aria-label="To ' + esc(p.name) + '. Change pool"' + F('to') + '>' + (c ? '<img class="p8-to__img" src="' + c + '" alt="">' : tile(p, 'p8-tile--xs')) +
      '<span class="p8-to__m"><span class="p8-to__k">To' + K.faces(others(p), 'p8-fav', 3) + '</span><span class="p8-to__n">' + esc(p.name) + '</span></span><span class="p8-to__c">Change</span></button>' +
      '<div class="p8-amt__mid"' + F('amt') + '><p class="k-money p8-amt__v" id="amtv" aria-live="polite">$0</p></div>' +
      '<div class="p8-qk"' + F('qk') + '>' + D.add.amounts.map(function (a) { return '<button data-qa="' + a + '" aria-pressed="false">' + fmt(a) + '</button>'; }).join('') + '</div>' +
      '<div class="p8-keys">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map(function (k) {
        return '<button class="p8-key" data-key="' + k + '"' + (k === 'del' ? ' aria-label="Delete"' : '') + '>' + (k === 'del' ? K.icon('delete') : k) + '</button>';
      }).join('') + '</div>' +
      '<button class="p8-onbtn" id="amtgo" data-review>Review</button></div>';
    paintAmt(false);
  }
  function shown(a) { var i = a.indexOf('.'), w = i < 0 ? a : a.slice(0, i), d = i < 0 ? '' : a.slice(i); return '$' + Number(w || 0).toLocaleString('en-US') + d; }
  function num(a) { return Math.round(Number(a) * 100) / 100 || 0; }
  function paintAmt(bump) {
    var el = $('#amtv'); if (!el) { return; }
    var t = shown(S.add.amt), v = num(S.add.amt);
    el.textContent = t; el.style.fontSize = (t.length <= 4 ? 88 : t.length <= 6 ? 72 : 58) + 'px';
    $('#amtgo').disabled = !(v > 0);
    $$('#s-amount [data-qa]').forEach(function (b) { b.setAttribute('aria-pressed', String(S.add.amt === b.getAttribute('data-qa'))); });
    if (bump) { restart(el, 'p8-bump'); }
  }
  function restart(el, cls) { if (calm || !el) { return; } el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function nope() { var el = $('#amtv'); if (el) { el.classList.remove('p8-bump'); restart(el, 'p8-nope'); } }
  function key(k) {
    var a = S.add.amt, i = a.indexOf('.');
    if (k === 'del') { a = a.length > 1 ? a.slice(0, -1) : '0'; }
    else if (k === '.') { if (i >= 0) { nope(); return; } a += '.'; }
    else {
      if (i >= 0 && a.length - i > 2) { nope(); return; }
      a = a === '0' ? k : a + k;
      if (Number(a) > 5000) { nope(); return; }
    }
    S.add.amt = a; paintAmt(true);
  }

  function renderReview() {
    var id = S.add.pid, p = P(id), v = num(S.add.amt), s = sec('review');
    paint(s, id); paint(app, id);
    s.innerHTML = '<header class="k-top p8-top">' + backBtn('Back') + '</header>' +
      '<div class="p8-rv"' + F('rvhead') + '><div class="p8-rv__who">' + tile(p, 'p8-tile--l') + K.faces(p.members, '', 6) + '</div>' +
      '<h1 class="p8-rv__t">Add ' + fmt(v) + ' to<br>' + esc(p.name) + '</h1>' +
      '<ul class="p8-facts"' + F('facts') + '><li>' + K.icon('people') + '<span>' + p.members.length + ' members will see it</span></li>' +
      '<li>' + K.icon('bank') + '<span>From your bank •• ' + R.bank + '</span></li>' +
      '<li>' + K.icon('clock') + '<span>Arrives when your bank sends it</span></li></ul>' +
      '<div class="p8-rv__end"><p class="p8-rv__hint">Double-check the pool before you slide</p>' +
      '<div class="p8-slide" id="slide" aria-hidden="true"' + F('slide') + '><span class="p8-slide__l" id="slidel">Slide to add ' + fmt(v) + '</span><span class="p8-slide__k" id="knob">' + K.icon('arrow') + '</span></div>' +
      '<button class="p8-sr" data-confirm>Add ' + fmt(v) + ' to ' + esc(p.name) + '</button></div></div>';
  }

  function ago() { var l = lastAdd(), m = l ? Math.floor((Date.now() - l.t) / 60000) : 0; return m < 1 ? 'just now' : m + ' min ago'; }
  function renderDupe() {
    var p = P(S.add.pid), v = fmt(num(S.add.amt));
    $('#sh-dupe').innerHTML = '<div class="k-grab"></div><div class="p8-dupe"' + F('dupe') + '>' + tile(p, 'p8-tile--s') +
      '<h2 class="p8-dupe__t">You added ' + v + ' to ' + esc(p.name) + ' ' + ago() + '</h2>' +
      '<button class="p8-pill p8-pill--ink p8-pill--block" data-dupe-no>Don’t add</button><button class="p8-pill p8-pill--line p8-pill--block" data-dupe-yes>Add another ' + v + '</button></div>';
  }

  function renderPdrip() {
    var id = S.pool, p = P(id), sh = $('#sh-pdrip');
    sh.innerHTML = '<div class="k-grab"></div><div class="p8-pd__h"><span class="p8-dimg"><img src="' + DRIPPY + '" alt=""></span><div class="p8-pd__ht"><p class="p8-pd__n">Drippy ' + prevChip() + '</p><p class="k-tiny">Full Drippy at 400 Drip</p></div>' +
      '<button class="k-ibtn p8-ibtn" data-close-sheet aria-label="Close">' + K.icon('close') + '</button></div>' +
      '<p class="p8-pd__ctx"' + F('pdctx') + '>' + tag(id) + '<span>' + fmt(S.bal[id]) + ' · ' + esc(R.ctx[id]) + '</span></p>' +
      '<p class="p8-pd__l">What should I do for ' + esc(p.name) + '?</p>' +
      '<div class="p8-asks">' + asksHTML(R.asks[id]) + '</div><div class="p8-thread" id="pthread" aria-live="polite"></div>' + composer('pcomp');
  }

  /* ---------- Landings (axis land). Money from the bank is on its way: nothing claims the new balance. ---------- */
  function renderLanded() {
    var L = S.land, p = P(L.pid), s = sec('landed'), head = esc(V().landed(p, L.amt)), way = '+' + fmt(L.amt) + ' on its way';
    paint(s, L.pid); paint(app, L.pid);
    s.className = 'k-screen p8-scr p8-over p8-landed p8-land' + O.land + (R.colour[L.pid].c === '#FFD83A' ? ' p8-sunpool' : '');
    var photo = '<button class="p8-quiet" data-t="photo">' + K.icon('camera') + 'Add a photo</button>';
    if (O.land === '1') {
      /* The card in its colour; the current level is a deeper tone, the add is a lighter band above it, text always on top */
      var lv = 0.58, band = Math.max(0.1, Math.min(0.16, L.amt / Math.max(1, L.before) * lv)); /* the band's top stays below the name row */
      s.innerHTML = '<span class="k-ex p8-lex">Example</span><div class="p8-l1" role="status"' + F('l1') + '><h1 class="k-title p8-l1__t">' + head + '</h1>' +
        '<div class="p8-fcard"' + F('l1b') + '><span class="p8-fl p8-fl--now" id="flnow" style="transform:translateY(' + (calm ? Math.round((1 - lv) * 100) : 100) + '%)"></span>' +
        '<span class="p8-fl--way" style="bottom:' + Math.round(lv * 100) + '%;height:' + Math.round(band * 100) + '%"></span>' +
        '<span class="p8-fc"><span class="p8-fc__top"><span class="p8-fc__n">' + esc(p.name) + '</span><span class="k-card__brand">Pool</span></span>' +
        '<span><span class="k-money p8-fc__amt">' + fmt(L.before) + '</span><span class="p8-fc__way"' + F('pend') + '>' + K.icon('clock') + esc(way) + '</span></span></span></div>' +
        '<div class="p8-lfaces">' + others(p).map(function (id, i) { return '<span class="p8-lface" style="animation-delay:' + (1.3 + i * 0.09).toFixed(2) + 's">' + K.face(id, 'k-av--m') + '</span>'; }).join('') + '</div>' +
        '<p class="p8-lsee">' + esc(seeLine(p)) + '</p></div>' +
        '<div class="p8-ldock">' + photo + '<button class="k-btn k-btn--block" data-done' + F('ldone') + '>Done</button></div>';
      s._lv = lv;
    } else if (O.land === '2') {
      /* Round 9: "The pool fills". The liquid (fill.js) is the pool; the lighter layer is the money on its way. */
      var o2 = others(p);
      s.innerHTML = '<div class="p9-fillhost" id="fillhost" aria-hidden="true"></div><span class="k-ex p8-lex">Example</span>' +
        '<div class="p9-l2" role="status"' + F('l2') + '>' +
          '<p class="k-money p9-l2__amt">+' + fmt(L.amt) + '</p>' +
          '<p class="p9-l2__to"' + F('pend') + '>' + esc(V().to(p)) + '</p>' +
          '<p class="p9-l2__way">' + K.icon('clock') + 'Lands when your bank sends it</p>' +
          '<div class="p9-see"><span class="p9-see__f">' + o2.slice(0, 5).map(function (id, i) { return '<span class="p9-sf" data-sf="' + id + '" style="--i:' + i + '">' + K.face(id, 'k-av--s') + '</span>'; }).join('') + '</span>' +
          '<span class="p9-see__t">' + esc(seeLine(p)) + '</span></div>' +
        '</div>' +
        '<span class="p9-face" id="lface" aria-hidden="true">' + K.face('you') + '</span>' +
        '<div class="p8-ldock p9-ldock"><div class="p8-l2__row p9-row"><label class="p8-l2__say"' + F('say') + '><input id="lsay" type="text" maxlength="60" placeholder="Say something…" aria-label="Say something" enterkeyhint="done"></label>' + photo + '</div>' +
        '<button class="p8-onbtn" data-done' + F('ldone') + '>Done</button></div>';
      s._fill = fillOpts(L);
    } else {
      var mine = { id: L.mid || 'preview', who: 'you', kind: 'add', amount: L.amt, pool: L.pid, when: 'Just now', ago: 'Just now', note: '', pend: true };
      var rest = poolM(L.pid).filter(function (m) { return m.id !== L.mid; });
      s.innerHTML = '<header class="k-top p8-top"><span class="p8-top__t p8-top__t--on">' + esc(p.name) + '</span><span></span><span class="k-ex">Example</span></header>' +
        '<div class="k-scroll" data-scroller><div class="k-page" role="status"><h1 class="k-title p8-l3__t">' + head + '</h1>' +
        '<div class="p8-drop" id="drop"' + F('l3') + '>' + mineHTML(mine, 'pool') + '</div>' +
        '<div class="p8-feed p8-l3__rest" id="rest">' + feed(rest, 'pool') + '</div></div></div>' +
        '<div class="p8-ldock"><button class="k-btn k-btn--block" data-done' + F('ldone') + '>Done</button></div>';
    }
  }
  /* The pool's liquid: a deep tone of its colour, and the money on its way as a lighter layer on top */
  var DEEP = { '#D93042': '#A3101F', '#86CBEB': '#5DB0D8', '#172B47': '#0D1B2E', '#FFD83A': '#E8BE12' };
  function hx(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(a, b, w) { var x = hx(a), y = hx(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * w).toString(16)).slice(-2); }).join(''); }
  /* On its way = a middle tone between the pool colour and its deep tone (never a white mix: red + white reads pink). Navy lightens instead. */
  function fillOpts(L) {
    var p = P(L.pid), c = R.colour[L.pid].c, deep = DEEP[c] || '#0D1B2E', prog = p.goal ? Math.min(1, L.before / p.goal) : 0.5;
    var band = p.goal ? L.amt / p.goal * 1.5 : L.amt / Math.max(1, L.before) * 0.45;
    return { deep: deep, light: c === '#172B47' ? mix(c, '#FFFFFF', 0.16) : mix(c, deep, 0.45), level0: 0.3 + prog * 0.1, band: Math.max(0.1, Math.min(0.14, band)) };
  }
  /* A friend reacts while you're still on the landing (example; the real app shows only real reactions) */
  function liveReact(s, mode) {
    var f = s.querySelector('.p9-sf'); if (!f || f.querySelector('.p9-rx')) { return; }
    setTimeout(function () { if (S.screen !== 'landed' || !f.isConnected) { return; } f.insertAdjacentHTML('beforeend', '<span class="p9-rx p9-rx--' + mode + '">🙌</span>'); }, mode === 'loud' ? 1600 : 1200);
  }
  function playLanding() {
    var s = sec('landed');
    if (O.land === '2') {
      var mode = calm ? 'calm' : O.motion, f = s._fill, face = $('#lface');
      s.setAttribute('data-mode', mode);
      s.classList.remove('is-play'); void s.offsetWidth; s.classList.add('is-play');
      if (S.fill) { S.fill.stop(); S.fill = null; }
      requestAnimationFrame(function () {
        var host = $('#fillhost'); if (!host || !window.PoolFill || !f) { return; }
        S.fill = window.PoolFill.play(host, { deep: f.deep, light: f.light, level0: f.level0, band: f.band, mode: mode, face: face, faceX: 0.16, delay: 150,
          onFace: function () { liveReact(s, mode === 'calm' ? 'subtle' : mode); } });
        if (mode !== 'loud') { liveReact(s, 'subtle'); }
      });
      return;
    }
    if (calm) { return; }
    s.classList.remove('is-play'); void s.offsetWidth; s.classList.add('is-play');
    if (O.land === '1') {
      var now = $('#flnow'), lv = s._lv || 0.58;
      if (now) { void now.offsetWidth; requestAnimationFrame(function () { now.style.transition = 'transform .95s cubic-bezier(.45,0,.2,1) .3s'; now.style.transform = 'translateY(' + Math.round((1 - lv) * 100) + '%)'; }); }
    }
    else if (O.land === '3') { dropIn(); }
  }
  /* Landing 3: the feed makes room, then your moment falls into the gap (gravity, transform only) and settles */
  function dropIn() {
    var drop = $('#drop'), rest = $('#rest'); if (!drop || !rest) { return; }
    var h = drop.offsetHeight + 30, top = drop.getBoundingClientRect().bottom + 40;
    rest.style.transition = 'none'; rest.style.transform = 'translateY(' + (-h) + 'px)';
    drop.style.transition = 'none'; drop.style.transform = 'translateY(' + (-top) + 'px)'; drop.style.opacity = '0';
    void drop.offsetWidth;
    requestAnimationFrame(function () {
      rest.style.transition = 'transform .5s cubic-bezier(.2,.8,.25,1) .15s'; rest.style.transform = 'translateY(0px)';
      drop.style.transition = 'transform .5s cubic-bezier(.4,0,.9,.55) .5s, opacity .1s linear .5s'; drop.style.transform = 'translateY(0px)'; drop.style.opacity = '1';
      setTimeout(function () { drop.style.transition = ''; drop.style.transform = ''; rest.style.transition = ''; rest.style.transform = ''; drop.classList.add('p8-settle'); }, 1020);
    });
  }

  /* ---------- Someone else's moment arrives (Round 9, from Landing 3): it drops into the feed you're looking at ---------- */
  var LIVE = [{ who: 'jo', kind: 'add', amount: 40 }, { who: 'ana', kind: 'spend', amount: 24, what: 'tacos' }, { who: 'maya', kind: 'add', amount: 25 }, { who: 'sam', kind: 'add', amount: 40 }];
  function friendAdds(pid) {
    var onPool = S.screen === 'pool', onMom = S.screen === 'moments';
    pid = pid || (onPool ? S.pool : 'fd');
    var p = P(pid), c = LIVE[S.liveN % LIVE.length], ot = others(p); S.liveN += 1;
    var who = p.members.indexOf(c.who) >= 0 ? c.who : ot[S.liveN % ot.length];
    var m = { id: 'l' + S.liveN, who: who, kind: c.kind, amount: c.amount, what: c.what, pool: pid, when: 'Just now', ago: 'Just now', photo: null, cap: null, react: [], pend: c.kind === 'add' };
    if (m.kind === 'spend') { S.bal[pid] = Math.max(0, S.bal[pid] - m.amount); }
    S.live.unshift(m);
    var fe = onPool && S.pool === pid ? $('#pfeed') : (onMom ? $('#mfeed') : null);
    if (fe) { arrive(fe, m, onPool ? 'pool' : 'feed'); } else { banner(m); }
  }
  function arrive(fe, m, ctx) {
    var sc = fe.closest('.k-scroll');
    if (sc && sc.scrollTop > fe.offsetTop - 40) {
      /* You're reading further down: nothing moves under your thumb. A pill offers it instead. */
      S.waiting.push({ fe: fe, m: m, ctx: ctx }); newPill(sc.closest('.k-screen')); return;
    }
    fe.insertAdjacentHTML('afterbegin', mHTML(m, ctx, false));
    dropOther(fe, fe.firstElementChild);
  }
  function dropOther(fe, el) {
    if (calm) { return; }
    var rest = Array.prototype.slice.call(fe.children, 1), h = el.offsetHeight + 30, loud = O.motion === 'loud';
    rest.forEach(function (r) { r.style.transition = 'none'; r.style.transform = 'translateY(' + (-h) + 'px)'; });
    el.style.transition = 'none'; el.style.opacity = '0'; el.style.transform = loud ? 'translateY(-26px)' : 'translateY(-8px)';
    void el.offsetWidth;
    requestAnimationFrame(function () {
      rest.forEach(function (r) { r.style.transition = 'transform .3s cubic-bezier(.2,.9,.25,1)'; r.style.transform = 'translateY(0px)'; });
      if (loud) { el.style.transition = 'transform .34s cubic-bezier(.5,0,.9,.55) .24s, opacity .16s linear .24s'; }
      else { el.style.transition = 'transform .3s cubic-bezier(.2,.9,.25,1) .12s, opacity .3s linear .12s'; }
      el.style.transform = 'translateY(0px)'; el.style.opacity = '1';
      setTimeout(function () {
        rest.concat([el]).forEach(function (r) { r.style.transition = ''; r.style.transform = ''; r.style.opacity = ''; });
        if (loud) { el.classList.add('p8-settle'); }
      }, loud ? 680 : 460);
    });
  }
  function newPill(scr) {
    var old = scr.querySelector('.p9-newpill'), n = S.waiting.length, w = S.waiting[n - 1].m;
    var label = n > 3 ? n + ' new moments' : esc(D.people[w.who].name) + (w.kind === 'add' ? ' added ' + fmt(w.amount) : ' spent ' + fmt(w.amount)) + (n > 1 ? ' +' + (n - 1) : '');
    if (old) { old.querySelector('span').innerHTML = label; return; }
    scr.insertAdjacentHTML('beforeend', '<button class="p9-newpill" data-newpill>' + K.icon('back', 'p9-up') + '<span>' + label + '</span></button>');
  }
  function takePill(t) {
    var scr = t.closest('.k-screen'), sc = scr && $('.k-scroll', scr); t.parentNode.removeChild(t);
    try { sc.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); } catch (e) { sc.scrollTop = 0; }
    var list = S.waiting; S.waiting = [];
    setTimeout(function () { list.reverse().forEach(function (w, i) { setTimeout(function () { w.fe.insertAdjacentHTML('afterbegin', mHTML(w.m, w.ctx, false)); dropOther(w.fe, w.fe.firstElementChild); }, i * 150); }); }, calm ? 0 : 420);
  }
  function banner(m) {
    var old = $('#p9-banner'); if (old) { old.parentNode.removeChild(old); }
    var line = '<b>' + esc(D.people[m.who].name) + '</b> ' + (m.kind === 'add' ? 'added ' + fmt(m.amount) : 'spent ' + fmt(m.amount) + ' on ' + esc(m.what)) + ' in ' + esc(P(m.pool).name);
    app.insertAdjacentHTML('beforeend', '<button class="p9-banner" id="p9-banner" data-open="' + m.pool + '">' + K.face(m.who) + '<span>' + line + '</span></button>');
    var b = $('#p9-banner'); void b.offsetWidth; b.classList.add('is-on');
    setTimeout(function () { if (b.isConnected) { b.classList.remove('is-on'); setTimeout(function () { if (b.isConnected) { b.parentNode.removeChild(b); } }, 400); } }, 3400);
  }
  /* The first time you open a pool, a friend adds money a few seconds later, so you see it happen */
  function autoLive() {
    if (S.autoLive || K.still) { return; } S.autoLive = true;
    var pid = S.pool;
    setTimeout(function () { if (S.screen === 'pool' && S.pool === pid) { friendAdds(pid); } else { S.autoLive = false; } }, 3800);
  }

  var RENDER = { home: renderHome, moments: renderMoments, social: renderSocial, discover: renderDiscover, you: renderYou, drippy: renderDrippy,
                 pool: renderPool, pick: renderPick, amount: renderAmount, review: renderReview, landed: renderLanded };
  var ALL = ['home', 'moments', 'social', 'discover', 'you', 'drippy', 'pool', 'pick', 'amount', 'review', 'landed'];

  /* ---------- Tabs ---------- */
  var ROOTS = { a: ['home', 'moments', 'discover', 'you'], b: ['home', 'social', 'drippy', 'you'], c: ['home', 'discover', 'moments', 'drippy'] };
  var TABS = {
    a: [['home', 'pools', 'Pools'], ['moments', 'moments', 'Moments'], 0, ['discover', 'compass', 'Discover'], ['you', 'you', 'You']],
    b: [['home', 'pools', 'Pools'], ['social', 'people', 'Social'], 0, ['drippy', 'drippy', 'Drippy'], ['you', 'you', 'You']],
    c: [['home', 'pools', 'Pools'], ['discover', 'compass', 'Discover'], 0, ['moments', 'moments', 'Moments'], ['drippy', 'drippy', 'Drippy']]
  };
  function isRoot(n) { return ROOTS[O.tabs].indexOf(n) >= 0; }
  function buildTabbar() {
    $('#tabbar').innerHTML = TABS[O.tabs].map(function (t) {
      if (!t) { return '<button class="p8-fab" data-plus aria-label="Add money"' + F('fab') + '>' + K.icon('plus') + '</button>'; }
      return '<button class="k-tab" data-tab="' + t[0] + '">' + K.icon(t[1]) + '<span>' + t[2] + '</span></button>';
    }).join('');
  }
  function tabbar(on) {
    var tb = $('#tabbar'); tb.classList.toggle('is-hidden', !on); tb.setAttribute('aria-hidden', String(!on));
    if ('inert' in tb) { tb.inert = !on; }
  }
  function markTab(n) { $$('#tabbar [data-tab]').forEach(function (t) { if (t.getAttribute('data-tab') === n) { t.setAttribute('aria-current', 'page'); } else { t.removeAttribute('aria-current'); } }); }

  /* ---------- URL and the prototype switcher ---------- */
  function poolParam(s) {
    if (s === 'pool' || s === 'pool-drippy') { return S.pool; }
    if (s === 'landed') { return S.land ? S.land.pid : ''; }
    if (s === 'amount' || s === 'review' || s === 'dupe') { return S.add.pid || ''; }
    return '';
  }
  function at(s) {
    s = s || S.screen;
    if (s === 'social') { s = S.social === 'friends' ? 'moments' : (S.social === 'ranks' ? 'dx-ranks' : 'discover'); }
    var p = poolParam(s);
    var q = '?motion=' + O.motion + '&dri=' + O.dri + '&s=' + s + (p ? '&p=' + p : '') + (still ? '&still=1' : '');
    try { history.replaceState(null, '', q); } catch (e) {}
    K.at(s);
  }

  /* ---------- Navigation ---------- */
  function show(name, how) {
    var prev = S.screen, ps = prev ? sec(prev) : null, ns = sec(name);
    clearTimeout(ns._h); ns.classList.remove('p8-out-pop', 'p8-out-down', 'p8-out-fadeout', 'p8-in-push', 'p8-in-up', 'p8-in-fade');
    ns.hidden = false;
    if (name === 'you' || name === 'drippy') { ns.classList.toggle('p8-pushed', !isRoot(name)); }
    ALL.forEach(function (n) { sec(n).classList.toggle('p8-root', isRoot(n)); });
    if (ps && ps !== ns) {
      if (calm || !how) { ps.hidden = true; }
      else if (how === 'push' || how === 'up' || how === 'fade') {
        ns.classList.add('p8-in-' + how);
        ps._h = setTimeout(function () { ps.hidden = true; }, 440);
        ns._a = setTimeout(function () { ns.classList.remove('p8-in-' + how); }, 460);
      } else {
        ps.classList.add('p8-out-' + how);
        ps._h = setTimeout(function () { ps.hidden = true; ps.classList.remove('p8-out-' + how); }, 400);
      }
    }
    ALL.forEach(function (n) { var e = sec(n); if (e !== ns && e !== ps && !e.hidden) { e.hidden = true; } });
    if ((prev === 'discover' || prev === 'social') && name !== prev) { unmountDx(); }
    S.screen = name;
    if (isRoot(name)) { S.tab = name; }
    tabbar(isRoot(name)); markTab(isRoot(name) ? name : '');
    at(name);
  }
  function go(n) {
    if (n === 'moments' && O.tabs === 'b') { S.social = 'friends'; n = 'social'; }
    if (n === S.screen && isRoot(n)) {
      var sc = $('.k-scroll', sec(n));
      if (sc) { try { sc.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); } catch (e) { sc.scrollTop = 0; } }
      return;
    }
    if (n === 'drippy' && !isRoot('drippy')) { S.drFrom = S.screen === 'pool' ? 'pool' : 'you'; }
    if (n === 'discover' || n === 'social') { S.dxDeep = ''; }
    RENDER[n]();
    show(n, isRoot(n) ? null : 'push');
  }
  function back() {
    var n = S.screen, to;
    if (n === 'pool') { to = isRoot(S.poolFrom) ? S.poolFrom : 'home'; RENDER[to](); show(to, 'pop'); }
    else if (n === 'amount') {
      if (S.add.via === 'pick') { renderPick(); show('pick', 'pop'); }
      else { to = S.add.from; if (to === 'pool') { renderPool(); } else { RENDER[to](); } show(to, 'pop'); }
    }
    else if (n === 'review') { renderAmount(); show('amount', 'pop'); }
    else if (n === 'drippy') { to = S.drFrom === 'pool' ? 'pool' : (isRoot('you') ? 'you' : 'home'); RENDER[to](); show(to, 'pop'); }
    else if (n === 'you') { renderHome(); show('home', 'pop'); }
  }
  function openPool(id) {
    var b = $('#p9-banner'); if (b) { b.parentNode.removeChild(b); }
    S.pool = id; S.poolFrom = isRoot(S.screen) ? S.screen : S.tab;
    renderPool(); show('pool', 'push'); autoLive();
  }
  function stackTap(id) { if (id === S.front) { openPool(id); } else { setFront(id, 0); } }

  /* ---------- The add flow: + → pick → amount → (duplicate guard) → review → slide → landing ---------- */
  function openPick() {
    S.add = { pid: null, amt: '0', via: 'pick', from: S.screen || 'home' };
    renderPick(); show('pick', 'up');
  }
  function closePick() {
    var to = S.add.from && sec(S.add.from) ? S.add.from : 'home';
    if (to === 'pool') { renderPool(); } else { RENDER[to](); }
    show(to, 'down');
  }
  function openAmount(id, via) {
    if (via !== 'pick') { S.add.from = S.screen; }
    S.add.pid = id; S.add.via = via; S.add.amt = '0';
    renderAmount(); show('amount', 'push');
  }
  /* "Don't add" leaves the flow and returns to where the add started */
  function cancelAdd() { var to = S.add.from && sec(S.add.from) && S.add.from !== 'amount' ? S.add.from : 'home'; if (to === 'pool') { renderPool(); } else { RENDER[to](); } show(to, 'down'); }
  function change() { S.add.via = 'pick'; S.add.pid = null; renderPick(); show('pick', 'pop'); }
  function lastAdd() { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function isDupe(id, v) { var l = lastAdd(); return !!(l && l.pool === id && l.amt === v && Date.now() - l.t < 300000); }
  function toReview() {
    var v = num(S.add.amt); if (!(v > 0)) { nope(); return; }
    if (isDupe(S.add.pid, v)) { openDupe(); return; }
    renderReview(); show('review', 'push');
  }
  function openDupe() { renderDupe(); K.sheet($('#sh-dupe'), true); at('dupe'); }
  function commit(id, v, record) {
    var before = S.bal[id]; S.pend[id] = Math.round((S.pend[id] + v) * 100) / 100; S.n += 1;
    S.mine.unshift({ id: 'y' + S.n, who: 'you', kind: 'add', amount: v, pool: id, when: 'Just now', ago: 'Just now', photo: null, cap: null, note: '', react: [], pend: true });
    if (record) { try { sessionStorage.setItem(KEY, JSON.stringify({ pool: id, amt: v, t: Date.now() })); } catch (e) {} }
    return before;
  }
  function confirmAdd() {
    var id = S.add.pid, v = num(S.add.amt); if (!id || !(v > 0)) { return; }
    var before = commit(id, v, true);
    S.land = { pid: id, amt: v, before: before, mid: S.mine[0].id, preview: false };
    renderLanded(); show('landed', 'fade'); playLanding();
  }
  function done() {
    var L = S.land, say = $('#lsay');
    if (!L) { return; }
    if (S.fill) { S.fill.stop(); S.fill = null; }
    if (L.preview) { var r = L.ret && RENDER[L.ret] ? L.ret : 'home'; if (r === 'pool') { renderPool(); } else { RENDER[r](); } show(r, 'fadeout'); return; }
    if (say && say.value.trim() && S.mine[0] && S.mine[0].id === L.mid) { S.mine[0].note = say.value.trim(); K.toast(V().said); }
    S.pool = L.pid; S.poolFrom = S.tab; renderPool(); show('pool', 'fadeout');
    var first = $('#pfeed > :first-child'); if (first) { restart(first, 'p8-flash'); }
  }
  function tryLanding(n) {
    if (n === 'loud' || n === 'subtle') { O.motion = n; setAttrs(); }
    var ret = S.screen === 'landed' ? (S.land && S.land.ret) || 'home' : S.screen;
    var id = (ret === 'pool') ? S.pool : (S.add.pid || S.front);
    S.land = { pid: id, amt: 40, before: S.bal[id], mid: '', preview: true, ret: ret };
    closeSheets(); renderLanded(); show('landed', 'fade'); playLanding();
  }

  /* ---------- Slide to add (pointer events; release past 85% confirms, otherwise it springs back) ---------- */
  var drag = null;
  function slideDown(e) {
    var tr = e.target.closest && e.target.closest('#slide'); if (!tr || S.sliding) { return; }
    var k = $('#knob'); drag = { tr: tr, k: k, x0: e.clientX, max: tr.clientWidth - k.offsetWidth - 8, dx: 0, id: e.pointerId };
    try { tr.setPointerCapture(e.pointerId); } catch (er) {}
    k.classList.remove('is-back', 'is-go'); e.preventDefault();
  }
  function slideMove(e) {
    if (!drag || e.pointerId !== drag.id) { return; }
    var dx = Math.max(0, Math.min(drag.max, e.clientX - drag.x0)); drag.dx = dx;
    drag.k.style.transform = 'translateX(' + dx + 'px)';
    var l = $('#slidel'); if (l) { l.style.opacity = String(Math.max(0, 1 - dx / (drag.max * 0.7))); }
  }
  function slideUp(e) {
    if (!drag || e.pointerId !== drag.id) { return; }
    var d = drag; drag = null;
    if (d.dx >= d.max * 0.85) {
      d.k.classList.add('is-go'); d.k.style.transform = 'translateX(' + d.max + 'px)'; S.sliding = true;
      setTimeout(function () { S.sliding = false; confirmAdd(); }, calm ? 0 : 200);
    } else {
      d.k.classList.add('is-back'); d.k.style.transform = 'translateX(0px)';
      var l = $('#slidel'); if (l) { l.style.opacity = ''; }
    }
  }

  /* ---------- Home stack: a horizontal swipe on the front card goes to the next pool; vertical drags scroll ---------- */
  var sw = null;
  function stackDown(e) { var f = e.target.closest && e.target.closest('.p8-front'); if (!f) { return; } sw = { x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, id: e.pointerId, h: false, el: f }; }
  function stackMove(e) {
    if (!sw || e.pointerId !== sw.id) { return; }
    sw.dx = e.clientX - sw.x0; sw.dy = e.clientY - sw.y0;
    if (!sw.h && Math.abs(sw.dx) > 12 && Math.abs(sw.dx) > Math.abs(sw.dy) * 1.5) { sw.h = true; }
    if (sw.h && !calm) { sw.el.style.transition = 'none'; sw.el.style.transform = 'translateX(' + (sw.dx * 0.45) + 'px)'; }
  }
  function stackUp(e) {
    if (!sw || e.pointerId !== sw.id) { return; }
    var d = sw; sw = null; d.el.style.transition = ''; d.el.style.transform = '';
    if (!d.h || e.type === 'pointercancel') { return; }
    S.swallow = Date.now() + 350;
    if (Math.abs(d.dx) > 56) { var ids = D.pools.map(function (p) { return p.id; }), i = ids.indexOf(S.front), n = d.dx < 0 ? 1 : -1; setFront(ids[(i + n + ids.length) % ids.length], n); }
  }

  /* ---------- Small interactions ---------- */
  function toggleReact(k) { var c = k.lastIndexOf('|'), id = k.slice(0, c), r = S.rx[id][+k.slice(c + 1)]; r.on = !r.on; r.n += r.on ? 1 : -1; redrawReacts(id); }
  function addReact(id) {
    var list = S.rx[id], hit = -1;
    list.forEach(function (r, i) { if (r.e === '🙌') { hit = i; } });
    if (hit < 0) { list.push({ e: '🙌', n: 1, on: true }); redrawReacts(id); } else { toggleReact(id + '|' + hit); }
  }
  function redrawReacts(id) { $$('[data-rx="' + id + '"]').forEach(function (el) { el.innerHTML = rInner(id, el.hasAttribute('data-row')); }); }
  function personTap(id) {
    S.seen[id] = true;
    var b = $('.k-screen:not([hidden]) [data-person="' + id + '"] .k-av'); if (b) { b.classList.remove('k-av--new'); }
    var scr = sec(S.screen), hit = scr && $('#mfeed [data-who="' + id + '"]', scr), sc = scr && $('.k-scroll', scr);
    if (!hit || !sc) { return; }
    var y = sc.scrollTop + hit.getBoundingClientRect().top - sc.getBoundingClientRect().top - 24;
    try { sc.scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }); } catch (e) { sc.scrollTop = y; }
  }
  function ask(q, thread) {
    if (!thread) { return; }
    thread.insertAdjacentHTML('beforeend', '<p class="p8-bub">' + esc(q) + '</p>');
    var r = R.reply[q] || 'On it. I’ll bring a few options back here.';
    setTimeout(function () { thread.insertAdjacentHTML('beforeend', '<p class="p8-rep' + (calm ? '' : ' k-rise') + '">' + esc(r) + '</p>'); }, calm ? 0 : 420);
  }
  function closeSheets() { $$('.k-sheet.is-on').forEach(function (s) { K.sheet(s, false); }); }
  function openPdrip() { renderPdrip(); K.sheet($('#sh-pdrip'), true); at('pool-drippy'); }

  /* ---------- One tap handler ---------- */
  function onClick(e) {
    if (Date.now() < S.swallow && e.target.closest('#stack')) { e.preventDefault(); return; }
    var t = e.target.closest('button'); if (!t || !app.contains(t)) { return; }
    var a = function (n) { return t.getAttribute(n); }, h = function (n) { return t.hasAttribute(n); };
    if (h('data-tab')) { go(a('data-tab')); }
    else if (h('data-plus')) { openPick(); }
    else if (h('data-go')) { go(a('data-go')); }
    else if (h('data-pid')) { stackTap(a('data-pid')); }
    else if (h('data-open')) { openPool(a('data-open')); }
    else if (h('data-back')) { back(); }
    else if (h('data-add')) { openAmount(a('data-add') === 'front' ? S.front : a('data-add'), a('data-add') === 'front' ? 'home' : 'pool'); }
    else if (h('data-pick')) { openAmount(a('data-pick'), 'pick'); }
    else if (h('data-close-pick')) { closePick(); }
    else if (h('data-change')) { change(); }
    else if (h('data-key')) { key(a('data-key')); }
    else if (h('data-qa')) { S.add.amt = a('data-qa'); paintAmt(true); }
    else if (h('data-review')) { toReview(); }
    else if (h('data-confirm')) { confirmAdd(); }
    else if (h('data-dupe-yes')) { K.sheet($('#sh-dupe'), false); renderReview(); show('review', 'push'); }
    else if (h('data-dupe-no')) { K.sheet($('#sh-dupe'), false); cancelAdd(); }
    else if (h('data-done')) { done(); }
    else if (h('data-pdrip')) { openPdrip(); }
    else if (h('data-dask')) { dAsk(a('data-dpool'), a('data-dask')); }
    else if (h('data-down')) { dOwn(a('data-down')); }
    else if (h('data-dagain')) { dOwn(a('data-dagain')); }
    else if (h('data-newpill')) { takePill(t); }
    else if (h('data-close-sheet')) { closeSheets(); at(S.screen); }
    else if (h('data-dri-ask')) { S.ask = a('data-dri-ask'); S.dctx = 'fd'; go('drippy'); }
    else if (h('data-ask')) { ask(a('data-ask'), t.closest('.k-sheet') ? $('#pthread') : $('#dthread')); }
    else if (h('data-stab')) { S.social = a('data-stab'); S.dxDeep = ''; renderSocial(); at('social'); }
    else if (h('data-person')) { personTap(a('data-person')); }
    else if (h('data-r')) { toggleReact(a('data-r')); }
    else if (h('data-radd')) { addReact(a('data-radd')); }
    else if (h('data-t')) { K.toast(V()[a('data-t')] || V().soon); }
    else if (h('data-toast')) { K.toast(a('data-toast')); }
  }
  function onSubmit(e) {
    var f = e.target;
    if (f.classList && f.classList.contains('p9-comp')) {
      e.preventDefault(); var di = f.querySelector('input'), dq = di.value.trim(), id = f.getAttribute('data-dform');
      if (dq) { di.blur(); dAsk(id, dq); } else { K.toast('Ask anything, or tap an idea'); }
      return;
    }
    if (!f.classList || !f.classList.contains('p8-comp')) { return; }
    e.preventDefault();
    var i = f.querySelector('input'), q = i.value.trim();
    if (q) { ask(q, f.id === 'pcomp' ? $('#pthread') : $('#dthread')); i.value = ''; } else { K.toast('Ask anything, or tap an idea'); }
    i.blur();
  }

  /* ---------- Live option changes (used by the switcher) ---------- */
  function setOpts(o) {
    var oldTabs = O.tabs, cur = S.screen || 'home';
    ['motion', 'dri'].forEach(function (k) { if (o && o[k] != null) { O[k] = String(o[k]); } });
    setAttrs(); buildTabbar(); closeSheets();
    if (oldTabs !== O.tabs) {
      if (cur === 'moments' && O.tabs === 'b') { S.social = 'friends'; cur = 'social'; }
      else if (cur === 'discover' && O.tabs === 'b') { S.social = 'near'; cur = 'social'; }
      else if (cur === 'social') { cur = S.social === 'friends' ? 'moments' : 'discover'; }
      if (!isRoot(S.tab)) { S.tab = 'home'; }
      if (!isRoot(S.poolFrom)) { S.poolFrom = 'home'; }
      if ((cur === 'you' || cur === 'drippy') && !isRoot(cur) && !sec(cur).hidden) { /* stays, now as a pushed screen */ }
    }
    if (cur === 'discover' || cur === 'social') { unmountDx(); }
    S.screen = '';
    RENDER[cur](); show(cur);
    if (cur === 'landed') { playLanding(); }
  }

  /* ---------- Boot ---------- */
  function boot() {
    app = $('#app'); addIcons(); buildTabbar();
    app.addEventListener('click', onClick);
    app.addEventListener('submit', onSubmit);
    app.addEventListener('pointerdown', function (e) { slideDown(e); stackDown(e); });
    window.addEventListener('pointermove', function (e) { slideMove(e); stackMove(e); });
    window.addEventListener('pointerup', function (e) { slideUp(e); stackUp(e); });
    window.addEventListener('pointercancel', function (e) { slideUp(e); stackUp(e); });
    app.addEventListener('scroll', function (e) {
      var sc = e.target; if (!sc.classList || !(sc.classList.contains('k-scroll') || sc.classList.contains('dx-scroll'))) { return; }
      var scr = sc.closest('.k-screen'); if (scr) { scr.classList.toggle('is-scrolled', sc.scrollTop > (scr.id === 's-pool' && O.look === '1' ? 210 : 8)); }
    }, true);
    document.addEventListener('click', function (e) { if (e.target.classList && e.target.classList.contains('k-scrim')) { setTimeout(function () { at(S.screen); }, 0); } }, true);

    var s = K.screen(), pid = qs.get('p'), amt = qs.get('amt');
    if (!P(pid)) { pid = 'fd'; }
    var dx = /^dx-/.test(s);
    if (s === 'social') { s = O.tabs === 'b' ? 'social' : 'moments'; }
    if (O.tabs === 'b' && (s === 'moments' || s === 'discover' || dx)) {
      S.social = s === 'moments' ? 'friends' : (s === 'dx-ranks' ? 'ranks' : 'near'); S.dxDeep = dx ? s : ''; s = 'social';
    } else if (dx) { S.dxDeep = s; s = 'discover'; }

    if (s === 'pool' || s === 'pool-drippy') { S.pool = pid; renderPool(); show('pool'); if (s === 'pool-drippy') { openPdrip(); } }
    else if (s === 'pick') { S.add = { pid: null, amt: '0', via: 'pick', from: 'home' }; renderPick(); show('pick'); }
    else if (s === 'amount' || s === 'review' || s === 'dupe') {
      S.add = { pid: pid, amt: s === 'amount' ? (amt && num(amt) > 0 ? String(num(amt)) : '0') : String(amt && num(amt) > 0 ? num(amt) : 40), via: 'pick', from: 'home' };
      if (s === 'review') { renderReview(); show('review'); } else { renderAmount(); show('amount'); if (s === 'dupe') { openDupe(); } }
    }
    else if (s === 'landed') {
      var v = amt && num(amt) > 0 ? num(amt) : 40, b0 = commit(pid, v, false);
      S.land = { pid: pid, amt: v, before: b0, mid: S.mine[0].id, preview: false }; S.add.pid = pid;
      renderLanded(); show('landed'); playLanding();
    }
    else if (RENDER[s] && s !== 'landed') { RENDER[s](); show(s); }
    else { renderHome(); show('home'); }
  }

  window.P8 = {
    opts: function () { return { motion: O.motion, dri: O.dri }; },
    set: setOpts,
    tryLanding: tryLanding,
    friend: function () { friendAdds(); },
    showPool: function (id) { closeSheets(); S.pool = id || 'fd'; S.poolFrom = 'home'; S.tab = 'home'; renderPool(); show('pool', S.screen ? 'push' : ''); },
    showAmount: function () { closeSheets(); S.add = { pid: 'fd', amt: '0', via: 'pick', from: S.screen || 'home' }; renderAmount(); show('amount', 'push'); },
    showDupe: function () {
      closeSheets();
      try { sessionStorage.setItem(KEY, JSON.stringify({ pool: 'fd', amt: 40, t: Date.now() - 120000 })); } catch (e) {}
      S.add = { pid: 'fd', amt: '40', via: 'pick', from: S.screen || 'home' }; renderAmount(); show('amount', 'push');
      setTimeout(function () { toReview(); }, calm ? 0 : 520);
    },
    screen: function () { return S.screen; },
    sources: function () {
      var out = {};
      Object.keys(SRC).forEach(function (k) { var s = SRC[k], e = { ref: s[1], app: s[2], took: s[3] }; if (s[4]) { e.mobbin = 'https://mobbin.com/screens/' + s[4]; } (out[s[0]] = out[s[0]] || []).push(e); });
      return out;
    }
  };
  document.addEventListener('DOMContentLoaded', boot);
})();
