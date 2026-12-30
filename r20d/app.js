/* Pool app · Round 10 (built on Round 9, p8-/p9- core, p10- additions). Three switches: ?home=1..4 (the stacked cards), ?slide=0..3 (the swipe that confirms), ?chat=1..4 (pool chat with Drippy).
   Round 9 notes:  The Round 8 lock is fixed: tabs A, Sky day with the pool colour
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
  /* Round 12: ?opt=a|b|c picks the physics language; each option uses one Round 11 swipe (A fill the card, B the photo knob, C drop it in) unless ?slide= is given */
  var OPT = '1' /* Round 17: pinned to what the R16 lock rendered; ?opt= no longer read */, SL = { '1': '2', '2': '2', '3': '2' }; /* Round 13c: ?opt=1 Sky, ?opt=2 Pool colour, ?opt=3 Photo (the Pool page background); every option uses Fill the card */
  var O = { tabs: 'a', look: '1', land: '2', voice: 'play', motion: opt('motion', ['loud', 'subtle'], 'loud'), dri: '3', home: '1', slide: opt('slide', ['0', '1', '2'], SL[OPT]), chat: opt('chat', ['1', '2', '3', '4'], '1'), opt: OPT };
  var still = K.still, calm = still;
  try { calm = still || window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function setAttrs() { html.setAttribute('data-look', O.look); html.setAttribute('data-tabs', O.tabs); html.setAttribute('data-land', O.land); html.setAttribute('data-voice', O.voice); html.setAttribute('data-motion', O.motion); html.setAttribute('data-dri', O.dri); html.setAttribute('data-home', O.home); html.setAttribute('data-slide', O.slide); html.setAttribute('data-chat', O.chat); html.setAttribute('data-opt', 'a'); html.setAttribute('data-r13', O.opt); }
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
    stack1:   ['home', 'R10-home-01', 'Apple Wallet', 'cards stacked with only their tops showing; tap one and it slides forward (the Round 1b card stack)'],
    stack2:   ['home', 'R10-home-02', 'Apple Wallet', 'the front card with the others tucked under it as one object (the Round 7 Stack)'],
    stack3:   ['home', 'R10-home-03', 'Tinder', 'a deck you swipe through; the next cards wait behind the front one (known pattern)'],
    stack4:   ['home', 'R10-home-04', 'Apple Wallet', 'each pass shows its latest status right on the card, so Home needs nothing under the stack (known pattern)'],
    s1:       ['review', 'R10-slide-01', 'Swiggy', 'slide to pay with the destination written on the track; here the knob is the pool itself', '08166b1d-70c8-4a03-8276-6dbd05686f57'],
    s2:       ['review', 'R10-slide-02', 'Pool website', 'the pour: money falls into the pool and fills it (Pool’s own signature, carried into the confirm)'],
    s11a:     ['review', 'R11-slide-00', 'iOS', 'slide to unlock: the knob shows the way before you touch it (known pattern)'],
    s11b:     ['review', 'R11-slide-01', 'Pool website', 'the money drops into the pool: Swipe 1’s track, Swipe 2’s drop and splash'],
    s11c:     ['review', 'R11-slide-02', 'iOS Control Center', 'drag up to fill, like the volume slider; Swipe 3’s card holds Swipe 2’s liquid (known pattern)'],
    s3:       ['review', 'R10-slide-03', 'iOS', 'swipe a card up to send it on its way, like swiping up on the Lock Screen (known pattern)'],
    chat:     ['pool', 'R10-chat-01', 'Revolut', 'money cards sit right in the group chat stream, between messages', '61d50a5b-ccad-4936-9b7d-1a380171de8b'],
    cadd:     ['pool', 'R10-chat-02', 'Google Pay', 'the money button sits right next to the message field', 'bdf8121f-8486-448d-9de9-cc6dec3e4a99'],
    dbtn:     ['pool', 'R10-chat-03', 'WhatsApp', 'a button in the chat opens suggested asks for the helper (Meta AI)', '614e313c-9c8e-43f2-b9e9-30bf96be1b52'],
    mention:  ['pool', 'R10-chat-04', 'Slack', 'typing @ lists people and the app together, the app clearly labelled', '7a6a3a9d-c7f2-4d5e-8e0c-7cd41592b536'],
    sys:      ['pool', 'R10-chat-05', 'WhatsApp', 'the helper can only read messages that mention it; everyone sees its replies (Meta AI in groups)'],
    poll:     ['pool', 'R10-chat-06', 'Discord', 'a helper’s message carries buttons people tap, instead of typed commands (known pattern)'],
    pin:      ['pool', 'R10-chat-07', 'Microsoft Teams', 'Facilitator keeps live notes for the group and swaps the options for the choice once the group decides (known pattern)'],
    tabs2:    ['pool', 'R10-chat-08', 'Cal AI', 'Chat and a second tab sit side by side under the group header', '98948a79-0e54-4618-9707-eac44965d627'],
    sheet3:   ['pool', 'R10-chat-09', 'Apple Maps', 'a sheet you pull up over the page, with the latest line peeking (known pattern)'],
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
    live: [], liveN: 0, waiting: [], autoLive: false, fill: null, dth: {}, switched: false, ch: {}, vote: {}, ptab: 'chat', ac: null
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
  function says(m) { var b = '<b>' + esc(D.people[m.who].name) + '</b> '; return m.kind === 'add' ? b + 'deposited ' + fmt(m.amount) + (m.pend ? ' · ' + (m.who === 'you' && window.R19 && window.R19.pendWord && window.R19.pendWord() || 'on its way') : '') : b + 'spent ' + fmt(m.amount) + ' on ' + esc(m.what); }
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
  /* ---------- Home (Round 10): four ways to bring back the stacked cards. The order never changes; only the front card does.
     Back cards are solid pool colours; only the front card shows its photo. ---------- */
  function ordered() { return D.pools.filter(function (p) { return p.id !== S.front; }); }
  function solid(p) { return ' k-card--' + p.colour; }
  function lastMoment(id) { var l = poolM(id); return l.length ? l[0] : null; }
  function shortSays(m) { var n = m.who === 'you' ? 'You' : D.people[m.who].name; return n + (m.kind === 'add' ? ' deposited ' + fmt(m.amount) : ' spent ' + fmt(m.amount)) + ' · ' + m.ago; }
  function frontBtn(f, cls) {
    return '<button class="k-card p8-front ' + cls + cardLook(f) + '" data-pid="' + f.id + '" aria-label="Open ' + esc(f.name) + ', ' + fmt(S.bal[f.id]) + '">' + cardPhoto(f) + cardIn(f, '', 'home') + '</button>';
  }
  function wallet() {
    var back = ordered(), f = P(S.front);
    return '<div class="p10-wallet p11-wallet" style="--n:' + back.length + '">' + back.map(function (p, i) {
      var m = lastMoment(p.id);
      return '<button class="k-card p10-wcard' + solid(p) + '" data-pid="' + p.id + '" style="--i:' + i + ';z-index:' + (i + 1) + '" aria-label="Bring ' + esc(p.name) + ' forward, ' + fmt(S.bal[p.id]) + (m ? '. ' + esc(shortSays(m)) : '') + '">' +
        '<span class="p10-wtop"><span class="p11-wrow"><b>' + esc(p.name) + '</b><span class="k-money">' + fmt(S.bal[p.id]) + '</span></span>' +
        (m ? '<span class="p11-wm">' + K.face(m.who, 'p10-bf') + '<span>' + esc(shortSays(m)) + '</span></span>' : '') + '</span></button>';
    }).join('') + frontBtn(f, 'p10-wcard p10-wfront') + '</div>';
  }
  /* Just now skips any moment already showing on a back card, so nothing repeats on Home */
  function jnRows() {
    var onCards = ordered().map(function (p) { var m = lastMoment(p.id); return m ? m.id : ''; });
    return D.moments.filter(function (m) { return m.who !== 'you' && onCards.indexOf(m.id) < 0; }).slice(0, 2).map(function (m) {
      return '<button class="k-row" data-open="' + m.pool + '">' + K.face(m.who) + '<span class="k-row__main"><span class="k-row__t">' + says(m) + '</span><span class="k-row__s">' + esc(P(m.pool).name) + ' · ' + esc(m.ago) + '</span></span></button>';
    }).join('');
  }
  function bandIn(p, live) {
    var m = live ? lastMoment(p.id) : null;
    return '<span class="p10-band__in"><span class="p10-band__m"><b>' + esc(p.name) + '</b>' +
      (m ? '<span class="p10-band__l">' + K.face(m.who, 'p10-bf') + '<span>' + esc(shortSays(m)) + '</span></span>' : '') + '</span><span class="k-money">' + fmt(S.bal[p.id]) + '</span></span>';
  }
  function tucked(live) {
    var f = P(S.front), back = ordered();
    return '<div class="p10-tuck' + (live ? ' p10-tuck--live' : '') + '">' + frontBtn(f, 'p10-tfront') + back.map(function (p, i) {
      return '<button class="p10-band" data-pid="' + p.id + '" style="--c:' + R.colour[p.id].c + ';--ci:' + R.colour[p.id].ink + ';--z:' + (back.length - i) + '" aria-label="Bring ' + esc(p.name) + ' to the front, ' + fmt(S.bal[p.id]) + '">' + bandIn(p, live) + '</button>';
    }).join('') + '</div>';
  }
  function deck() {
    var ids = D.pools.map(function (p) { return p.id; }), i = ids.indexOf(S.front), f = P(S.front);
    var n1 = P(ids[(i + 1) % ids.length]), n2 = P(ids[(i + 2) % ids.length]);
    return '<div class="p10-deck"><span class="k-card p10-dk p10-dk--2' + solid(n2) + '" aria-hidden="true"><span class="p10-dk__n">' + esc(n2.name) + '</span></span>' +
      '<button class="k-card p10-dk p10-dk--1' + solid(n1) + '" data-next aria-label="Next pool: ' + esc(n1.name) + '"><span class="p10-dk__n">' + esc(n1.name) + '</span><span class="k-money p10-dk__b">' + fmt(S.bal[n1.id]) + '</span></button>' +
      frontBtn(f, 'p10-dkfront') + '</div>' +
      '<div class="p10-dots" aria-label="Your pools">' + D.pools.map(function (p) {
        return '<button class="p10-dot' + (p.id === S.front ? ' is-on' : '') + '" data-dot="' + p.id + '" style="--c:' + R.colour[p.id].c + '" aria-label="' + esc(p.name) + '"' + (p.id === S.front ? ' aria-current="true"' : '') + '><i></i></button>';
      }).join('') + '</div>';
  }
  function stackHTML() { return O.home === '1' ? wallet() : (O.home === '3' ? deck() : tucked(O.home === '4')); }
  function hintHTML() {
    if (O.home === '3') { return '<p class="p10-hint" id="p10hint">Swipe the card for your other pools</p>'; }
    if (S.switched) { return ''; }
    return '<p class="p10-hint" id="p10hint">' + (O.home === '1' ? 'Tap a card to bring it forward' : (D.pools.map(function (p) { return p.id; }).indexOf(S.front) + 1) + ' of ' + D.pools.length + ' · tap a card to switch') + '</p>';
  }
  function renderHome() {
    var s = sec('home');
    /* R19: a new person with no Pool yet (r19.js fills in the empty Wallet) */
    if (!D.pools.length || !P(S.front)) { if (D.pools.length) { S.front = D.pools[0].id; } else { s.innerHTML = '<div class="k-scroll" data-scroller><div class="k-page"></div></div>'; return; } }
    var head = '<div class="p8-head"><h1 class="k-title">Pools</h1><button class="k-ibtn p8-ibtn" data-t="newPool" aria-label="New pool">' + K.icon('newpool') + '</button></div>';
    var recent = O.home === '4' ? '' : '<div class="k-sec"' + F('recent') + '><span class="k-sec__t">' + esc(V().recent) + '</span><button class="k-sec__more" data-go="moments">See all</button></div>' +
      '<div class="p8-jn" id="p11jn">' + jnRows() + '</div>';
    s.innerHTML = '<div class="k-scroll" data-scroller><div class="k-page">' + head +
      '<div class="p8-stack p10-stack p10-h' + O.home + '" id="stack"' + F('stack' + O.home) + '>' + stackHTML() + '</div>' + hintHTML() + recent + '</div></div>';
    paint(app, S.front);
  }
  function paintHome() { paint(app, S.front); }
  /* FLIP: cards keep their identity (data-pid) and glide from where they were to where they are */
  function flip(box, fn) {
    var old = {};
    $$('[data-pid]', box).forEach(function (el) { old[el.getAttribute('data-pid')] = el.getBoundingClientRect().top; });
    fn();
    if (calm) { return; }
    $$('[data-pid]', box).forEach(function (el) {
      var o = old[el.getAttribute('data-pid')]; if (o == null) { return; }
      var d = o - el.getBoundingClientRect().top; if (Math.abs(d) < 1) { return; }
      el.style.transition = 'none'; el.style.transform = 'translateY(' + d.toFixed(1) + 'px)'; void el.offsetWidth;
      el.style.transition = 'transform .46s cubic-bezier(.2,.9,.25,1)'; el.style.transform = '';
      setTimeout(function () { el.style.transition = ''; }, 500);
    });
  }
  function setFront(id, dir) {
    if (id === S.front) { return; }
    var st = $('#stack'); S.switched = true;
    var h = $('#p10hint'); if (h && O.home !== '3') { h.parentNode.removeChild(h); }
    if (!st) { S.front = id; return; }
    if (O.home === '3') {
      S.front = id; st.innerHTML = stackHTML();
      restart($('.p8-front', st), dir > 0 ? 'p8-in-l' : (dir < 0 ? 'p8-in-r' : 'p10-up'));
    } else { flip(st, function () { S.front = id; st.innerHTML = stackHTML(); }); }
    var jn = $('#p11jn'); if (jn) { jn.innerHTML = jnRows(); }
    paint(app, S.front);
  }
  function deckStep(n) { var ids = D.pools.map(function (p) { return p.id; }), i = ids.indexOf(S.front); setFront(ids[(i + n + ids.length) % ids.length], n); }

  function renderPoolPage() {
    var id = S.pool, p = P(id), s = sec('pool'), l1 = true;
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
      '<div class="p8-dock">' + (O.chat === '3' ? cbar(id) : '') + '<button class="k-btn k-btn--block" data-add="' + id + '"' + F('padd') + '>' + K.icon('plus') + 'Add money</button></div>';
  }

  /* ---------- Pool chat (Round 10). Members talk; money moments sit in the same place; Drippy answers when called (@Drippy or its button). ---------- */
  var CH = {
    fd: [{ k: 'sys' }, { k: 'day', t: 'Yesterday' }, { k: 'm', id: 'm4' }, { k: 'msg', who: 'maya', t: 'friday 8 still on?' }, { k: 'msg', who: 'jo', t: 'yes!! same spot or somewhere new' },
         { k: 'day', t: 'Today' }, { k: 'm', id: 'm1' }, { k: 'msg', who: 'leo', t: 'ok that was elite' }, { k: 'msg', who: 'leo', t: 'but somewhere new friday pls' },
         { k: 'msg', who: 'maya', t: '@Drippy find us somewhere new for 6 on Friday, under $240' },
         { k: 'dri', t: 'Three spots for 6 on Friday at 8 that fit $240. Tap one to vote.', poll: 'fd' }],
    st: [{ k: 'sys' }, { k: 'day', t: 'Mon' }, { k: 'm', id: 'm6' }, { k: 'msg', who: 'kai', t: 'beach house or cabin??' }, { k: 'day', t: 'Today' }, { k: 'm', id: 'm3' }, { k: 'msg', who: 'ana', t: 'beach. obviously.' }],
    ap: [{ k: 'sys' }, { k: 'day', t: 'Nov 25' }, { k: 'm', id: 'm8' }, { k: 'day', t: 'Sun' }, { k: 'm', id: 'm7' }, { k: 'msg', who: 'sam', t: 'got eggs, coffee and the good paper towels' }],
    bd: [{ k: 'sys' }, { k: 'day', t: 'Yesterday' }, { k: 'm', id: 'm5' }, { k: 'day', t: 'Today' }, { k: 'm', id: 'm2' }, { k: 'msg', who: 'jo', t: 'nia can’t see this chat right' }, { k: 'msg', who: 'leo', t: 'she’s not in it lol. we’re good' }]
  };
  var POLL = { fd: [{ n: 'Seoul Garden', s: 'Korean BBQ · about $36 each', v: ['maya', 'leo'] }, { n: 'Pho 88', s: 'Pho · about $22 each', v: ['jo'] }, { n: 'Smoke & Co', s: 'BBQ · about $28 each', v: ['sam'] }] };
  var CASKS = { fd: ['Find a table for 6 on Friday at 8', 'Remind everyone it’s at 8', 'What’s left in the pool?'],
                st: ['Find places to stay in March', 'How close is Spring trip?'], ap: ['Start the grocery list', 'What did we spend this month?'],
                bd: ['Plan Nia’s birthday under $150', 'Ideas for a gift from all of us'] };
  var CREPLY = { 'What’s left in the pool?': function (id) { return P(id).name + ' has ' + fmt(S.bal[id]) + (S.pend[id] ? ', plus ' + fmt(S.pend[id]) + ' on its way' : '') + '. All ' + P(id).inCount + ' are in.'; } };
  function chatList(id) { if (!S.ch[id]) { S.ch[id] = (CH[id] || [{ k: 'sys' }]).slice(); } return S.ch[id]; }
  function rich(t) { return esc(t).replace(/@Drippy/gi, '<b class="p10-at">@Drippy</b>').replace(/@(Kayla|Nia|Jules|Owen|Imani|Tess)\b/g, '<b class="p10-at p10-at--p">@$1</b>'); }
  function votes(id, i) { var o = POLL[id][i]; return o.v.concat(S.vote[id] === i ? ['you'] : []); }
  function lead(id) { var b = 0, n = 0; POLL[id].forEach(function (o, i) { var c = votes(id, i).length; n += c; if (c > votes(id, b).length) { b = i; } }); return { o: POLL[id][b], c: votes(id, b).length, n: n }; }
  function pollHTML(id) {
    return '<div class="p10-poll"' + F('poll') + '>' + POLL[id].map(function (o, i) {
      var v = votes(id, i), on = S.vote[id] === i;
      return '<button class="p10-opt' + (on ? ' is-on' : '') + '" data-vote="' + id + '|' + i + '" aria-pressed="' + on + '"><span class="p10-opt__m"><b>' + esc(o.n) + '</b><span>' + esc(o.s) + '</span></span>' +
        K.faces(v, 'p10-fv', 4) + '<span class="p10-opt__n">' + v.length + '</span></button>';
    }).join('') + '<p class="p10-poll__f"><span class="k-ex">Example</span><span>Drippy books the winner once someone says go</span></p></div>';
  }
  function chatItem(it, id, prev) {
    if (it.k === 'html') { return it.h; }
    if (it.k === 'sys') { return '<p class="p10-sys"' + F('sys') + '>' + dav('p9-dav--xs') + '<span>Drippy only reads messages that call it. Everyone in ' + esc(P(id).name) + ' sees its replies.</span></p>'; }
    if (it.k === 'day') { return '<p class="p10-day">' + esc(it.t) + '</p>'; }
    if (it.k === 'm') { var m = it.m || D.moment(it.id); return '<div class="p10-row p10-row--m">' + mHTML(m, 'pool', false) + '</div>'; }
    if (it.k === 'mine') { return '<div class="p10-row p10-row--m p10-row--me">' + mineHTML(it.m, 'pool') + '</div>'; }
    if (it.k === 'dri') {
      return '<div class="p10-row p10-row--dri">' + dav('p9-dav--s') + '<div class="p10-bw"><p class="p10-nm"><b>Drippy</b>' + prevChip() + '</p>' +
        '<div class="p10-bub p10-bub--dri"><p>' + esc(it.t) + '</p>' + (it.poll ? pollHTML(it.poll) : '') + '</div></div></div>';
    }
    var me = it.who === 'you', same = prev && prev.k === 'msg' && prev.who === it.who;
    return '<div class="p10-row' + (me ? ' p10-row--me' : '') + (same ? ' p10-row--cont' : '') + '">' + (me ? '' : (same ? '<span class="p10-avs"></span>' : K.face(it.who, 'k-av--s p10-av'))) +
      '<div class="p10-bw">' + (me || same ? '' : '<p class="p10-nm">' + esc(D.people[it.who].name) + '</p>') + '<p class="p10-bub">' + rich(it.t) + '</p></div></div>';
  }
  function streamHTML(id) { var l = chatList(id); return '<div class="p10-stream" id="cstream" aria-live="polite">' + l.map(function (it, i) { return chatItem(it, id, l[i - 1]); }).join('') + '</div>'; }
  function composerHTML(id, money) {
    var n = esc(P(id).name);
    return '<div class="p10-comp" id="ccomp"><div class="p10-pick" id="mpick" hidden' + F('mention') + '></div><div class="p10-casks" id="casks" hidden></div>' +
      '<form class="p10-cform" data-cform="' + id + '" autocomplete="off">' +
      (money ? '<button type="button" class="p10-add" data-add="' + id + '" aria-label="Add money to ' + n + '"' + F('cadd') + '>' + K.icon('plus') + '<span>Add</span></button>' : '') +
      '<div class="p10-field"><input id="cin" type="text" placeholder="Message ' + n + '" aria-label="Message ' + n + '" enterkeyhint="send">' +
      '<button type="button" class="p10-dbtn" data-dbtn="' + id + '" aria-label="Call Drippy"' + F('dbtn') + '><img src="' + DRIPPY + '" alt=""></button></div>' +
      '<button class="p10-send" type="submit" aria-label="Send">' + K.icon('send') + '</button></form></div>';
  }
  function chatHead(id) {
    var p = P(id), pend = pendText(id), to = isRoot(S.poolFrom) ? S.poolFrom : 'home';
    return '<header class="p10-ch"' + F('ptint') + '><div class="p10-ch__top">' + backBtn(LABEL[to]) +
      '<button class="p10-ch__who" data-t="members" aria-label="Members">' + K.faces(p.members, 'k-av--s', 6) + '<span>' + esc(inLine(p)) + '</span></button></div>' +
      '<div class="p10-ch__row"><div class="p10-ch__l"><h1 class="p10-ch__n">' + esc(p.name) + '</h1><p class="p10-ch__plan">' + esc(R.plan[id]) + '</p></div>' +
      '<div class="p10-ch__r"><span class="k-money p10-ch__bal" id="pbal">' + fmt(S.bal[id]) + '</span>' +
      (pend ? '<span class="p10-ch__s">' + K.icon('clock') + esc(pend) + '</span>' : '<button class="p10-ch__s p10-ch__card" data-t="card">' + K.icon('card') + '•• ' + D.cards[id].last4 + '</button>') + '</div></div></header>';
  }
  function pinText(id) {
    if (!POLL[id]) { return R.plan[id]; }
    var L = lead(id), mine = S.vote[id] != null;
    return L.o.n + ' leads · ' + L.n + ' of 6 voted' + (mine ? '' : ' · you haven’t yet');
  }
  function planPin(id) {
    return '<div class="p10-pin"' + F('pin') + '>' + dav('p9-dav--xs') + '<div class="p10-pin__m"><p class="p10-pin__k">' + esc(R.plan[id].split(' · ')[0]) + ' · the plan, kept by Drippy</p><p class="p10-pin__t" id="pintext">' + esc(pinText(id)) + '</p></div>' + K.icon('chev', 'p8-chev') + '</div>';
  }
  function cbar(id) {
    var l = chatList(id), last = l[l.length - 1], who = last.k === 'dri' ? 'Drippy' : (last.who ? D.people[last.who].name : ''), t = last.t || '';
    return '<button class="p10-cbar" data-chatopen' + F('sheet3') + '>' + (last.k === 'dri' ? dav('p9-dav--xs') : K.face(last.who || 'maya', 'k-av--s')) +
      '<span class="p10-cbar__t"><b>' + esc(who) + '</b> ' + esc(t) + '</span><span class="p10-cbar__n">Chat</span></button>';
  }
  function renderPool() {
    var id = S.pool, s = sec('pool');
    if (window.R13B) { paint(s, id); paint(app, id); s.removeAttribute('data-chat'); window.R13B.render(s, id); return; } /* Round 13b owns the pool page */
    s.setAttribute('data-chat', O.chat); s.classList.remove('is-scrolled');
    if (O.chat === '3') { renderPoolPage(); return; }
    paint(s, id); paint(app, id);
    var tabs = O.chat === '2' ? '<div class="p10-tabs" role="tablist"' + F('tabs2') + '>' + [['chat', 'Chat'], ['moments', 'Moments']].map(function (t) {
      return '<button class="p10-tab" role="tab" data-ptab="' + t[0] + '" aria-selected="' + (S.ptab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' : '';
    var body = O.chat === '2' && S.ptab === 'moments'
      ? '<div class="k-scroll p10-mscroll" data-scroller><div class="k-page"><div class="p8-feed" id="pfeed">' + feed(poolM(id), 'pool') + '</div></div></div>' +
        '<div class="p8-dock p10-dock"><button class="k-btn k-btn--block" data-add="' + id + '"' + F('padd') + '>' + K.icon('plus') + 'Add money</button></div>'
      : '<div class="k-scroll p10-cscroll" data-scroller' + F('chat') + '><div class="k-page">' + streamHTML(id) + '</div></div>' + composerHTML(id, true);
    s.innerHTML = chatHead(id) + (O.chat === '4' ? planPin(id) : '') + tabs + body;
    toEnd(false);
  }
  function toEnd(smooth) {
    var sc = $('.k-screen:not([hidden]) .p10-cscroll') || $('#s-pool .p10-cscroll') || $('#sh-chat .p10-cscroll'); if (!sc) { return; }
    var go = function () { try { sc.scrollTo({ top: sc.scrollHeight, behavior: smooth && !calm ? 'smooth' : 'auto' }); } catch (e) { sc.scrollTop = sc.scrollHeight; } };
    go(); requestAnimationFrame(go);
  }
  function openChatSheet() {
    var id = S.pool, sh = $('#sh-chat'); paint(sh, id);
    sh.innerHTML = '<div class="k-grab"></div><div class="p10-shh"><p class="p10-shh__t">' + esc(P(id).name) + '</p><span class="k-faces">' + K.faces(P(id).members, 'k-av--s', 6) + '</span>' +
      '<button class="k-ibtn p8-ibtn" data-close-sheet aria-label="Close chat">' + K.icon('close') + '</button></div>' +
      '<div class="k-scroll p10-cscroll" data-scroller><div class="k-page">' + streamHTML(id) + '</div></div>' + composerHTML(id, false);
    K.sheet(sh, true); at('pool-chat'); setTimeout(function () { toEnd(false); }, 30);
  }
  function chatScope() { var sh = $('#sh-chat'); return sh && sh.classList.contains('is-on') ? sh : sec('pool'); }
  function pushChat(id, it, anim) {
    if (window.R13B) { return window.R13B.push(id, it, anim); }
    var l = chatList(id), prev = l[l.length - 1]; l.push(it);
    var st = $('#cstream', chatScope()); if (!st) { return null; }
    var sc = st.closest('.k-scroll'), near = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 140;
    st.insertAdjacentHTML('beforeend', chatItem(it, id, prev));
    var el = st.lastElementChild;
    if (near || it.who === 'you') { toEnd(true); if (anim) { dropChat(el); } } else { chatPill(it); }
    return el;
  }
  function dropChat(el) {
    if (calm || !el) { return; }
    var loud = O.motion === 'loud';
    el.style.transition = 'none'; el.style.opacity = '0'; el.style.transform = loud ? 'translateY(-38px)' : 'translateY(10px)'; void el.offsetWidth;
    requestAnimationFrame(function () {
      el.style.transition = loud ? 'transform .4s cubic-bezier(.5,0,.9,.55) .12s, opacity .14s linear .12s' : 'transform .3s cubic-bezier(.2,.9,.25,1), opacity .3s linear';
      el.style.transform = ''; el.style.opacity = '1';
      setTimeout(function () { el.style.transition = ''; if (loud) { el.classList.add('p8-settle'); } }, 620);
    });
  }
  function chatPill(it) {
    var scope = chatScope(), old = $('.p10-newbot', scope); if (old) { old.parentNode.removeChild(old); }
    var t = it.k === 'm' ? D.people[it.m.who].name + (it.m.kind === 'add' ? ' deposited ' + fmt(it.m.amount) : ' spent ' + fmt(it.m.amount)) : 'New message';
    var c = $('#ccomp', scope); if (c) { c.insertAdjacentHTML('afterbegin', '<button class="p10-newbot" data-cend>' + K.icon('down') + '<span>' + esc(t) + '</span></button>'); }
  }
  function sendChat(id, text) {
    text = String(text || '').trim(); if (!text) { return; }
    hideMention(); hideAsks();
    pushChat(id, { k: 'msg', who: 'you', t: text }, false);
    if (/@drippy/i.test(text)) { driAnswer(id, text.replace(/@drippy/ig, '').trim()); }
  }
  function driAnswer(id, q) {
    var st = $('#cstream', chatScope()); if (!st) { return; }
    st.insertAdjacentHTML('beforeend', '<div class="p10-row p10-row--dri p10-typing">' + dav('p9-dav--s') + '<p class="p10-bub p10-bub--dri"><i></i><i></i><i></i></p></div>'); toEnd(true);
    var bk = q.match(/book\s+(.+)/i);
    var r = CREPLY[q] ? CREPLY[q](id) : (R.reply[q] || (bk ? 'Holding ' + bk[1].replace(/[.!?]+$/, '') + ' for 6, Friday at 8. Booking uses the pool’s card, so a member confirms it with one slide.' : 'On it. I’ll bring a few options back here for everyone.'));
    setTimeout(function () { var ty = $('.p10-typing', st); if (ty) { ty.parentNode.removeChild(ty); } var el = pushChat(id, { k: 'dri', t: r }, false); if (el && !calm) { restart(el, 'p9-in'); } }, calm ? 0 : 1000);
  }
  function showAsks(id) {
    if (window.R13B) { window.R13B.drippy(); return; }
    var box = $('#casks', chatScope()), i = $('#cin', chatScope()); if (!box) { return; }
    hideMention();
    if (i && !/@drippy/i.test(i.value)) { i.value = '@Drippy ' + i.value.replace(/^\s+/, ''); }
    box.innerHTML = '<p class="p10-casks__k">' + dav('p9-dav--xs') + 'Ask Drippy · everyone sees the answer</p>' + (CASKS[id] || []).map(function (a) { return '<button class="p9-ask" data-cask="' + esc(a) + '">' + esc(a) + '</button>'; }).join('');
    box.hidden = false;
  }
  function hideAsks() { var b = $('#casks', chatScope()); if (b) { b.hidden = true; } }
  var MEMBERS = function (id) { return P(id).members.filter(function (m) { return m !== 'you'; }); };
  function mentionInput(inp) {
    var id = S.pool, v = inp.value.slice(0, inp.selectionStart == null ? inp.value.length : inp.selectionStart), m = v.match(/(^|\s)@(\w*)$/);
    if (!m) { hideMention(); return; }
    hideAsks();
    var q = m[2].toLowerCase(), box = $('#mpick', chatScope());
    var rows = [['drippy', 'Drippy', 'Pool’s helper · replies for everyone']].concat(MEMBERS(id).map(function (w) { return [w, D.people[w].name, 'In ' + P(id).name]; }))
      .filter(function (r) { return !q || r[1].toLowerCase().indexOf(q) === 0; });
    if (!rows.length) { hideMention(); return; }
    box.innerHTML = rows.map(function (r) {
      return '<button class="p10-mrow" data-mention="' + esc(r[1]) + '">' + (r[0] === 'drippy' ? dav('p9-dav--s') : K.face(r[0], 'k-av--s')) + '<span class="p10-mrow__m"><b>' + esc(r[1]) + '</b>' + (r[0] === 'drippy' ? prevChip() : '') + '<span>' + esc(r[2]) + '</span></span></button>';
    }).join('');
    box.hidden = false;
  }
  function hideMention() { var b = $('#mpick', chatScope()); if (b) { b.hidden = true; } }
  function pickMention(name) {
    var inp = $('#cin', chatScope()); if (!inp) { return; }
    var pos = inp.selectionStart == null ? inp.value.length : inp.selectionStart, before = inp.value.slice(0, pos).replace(/@(\w*)$/, '@' + name + ' ');
    inp.value = before + inp.value.slice(pos); hideMention();
    if (name === 'Drippy') { showAsks(S.pool); }
    try { inp.focus(); inp.setSelectionRange(before.length, before.length); } catch (e) {}
  }
  function vote(k) {
    var c = k.lastIndexOf('|'), id = k.slice(0, c), i = +k.slice(c + 1);
    S.vote[id] = S.vote[id] === i ? null : i;
    $$('.p10-poll').forEach(function (el) { el.outerHTML = pollHTML(id); });
    var pt = $('#pintext'); if (pt) { pt.textContent = pinText(id); restart(pt.closest('.p10-pin'), 'p10-pinflash'); }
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
      '<p class="k-sub">' + PN.empty + '</p></div></div>';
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
    if (window.R14) { window.R14.review(); return; } /* Round 14: Fill the card on the system (r14.js) */
    var id = S.add.pid, p = P(id), v = num(S.add.amt), s = sec('review'), c = cover(p);
    paint(s, id); paint(app, id);
    var facts = '<ul class="p8-facts"' + F('facts') + '><li>' + K.icon('people') + '<span>' + p.members.length + ' members will see it</span></li>' +
      '<li>' + K.icon('bank') + '<span>From your bank •• ' + R.bank + '</span></li>' +
      '<li>' + K.icon('clock') + '<span>Arrives when your bank sends it</span></li></ul>';
    var who = '<div class="p8-rv__who">' + tile(p, 'p8-tile--l') + K.faces(p.members, '', 6) + '</div>';
    var title = '<h1 class="p8-rv__t">Add ' + fmt(v) + ' to<br>' + esc(p.name) + '</h1>';
    var sr = '<button class="p8-sr" data-confirm>Add ' + fmt(v) + ' to ' + esc(p.name) + '</button>', end;
    var dp = ' style="--p11-deep:' + deepOf(id) + '"', knobFace = c ? '<img src="' + c + '" alt="">' : '<span class="p10-s1__f">' + K.faces(others(p), '', 2) + '</span>';
    if (O.slide === '0') {
      end = '<div class="p8-rv__end"><div class="p10-s1 p11-s0" id="slide" aria-hidden="true"' + F('s11a') + '><span class="p10-s1__fill" id="sfill"></span>' +
        '<span class="p10-s1__l" id="slidel"><small>Slide to add</small><b>' + fmt(v) + ' to ' + esc(p.name) + '</b></span><span class="p10-s1__go">Let go to add</span>' +
        '<span class="p11-chev" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<span class="p10-s1__k" id="knob">' + knobFace + '<i class="p10-s1__ok">' + K.icon('check') + '</i></span></div>' + sr + '</div>';
    } else if (O.slide === '1') {
      var amt = fmt(v), afs = amt.length <= 3 ? 20 : (amt.length <= 5 ? 16 : 13);
      end = '<div class="p8-rv__end"><div class="p11-in" id="slide" data-axis="in" aria-hidden="true"' + dp + F('s11b') + '>' +
        '<span class="p11-in__l" id="slidel"><small>Slide ' + amt + ' into</small><b>' + esc(p.name) + '</b></span><span class="p11-in__go">Let go to drop it in</span>' +
        '<span class="p11-in__pool" id="spool">' + knobFace + '<i class="p11-pring"></i><i class="p11-pring"></i><i class="p11-ok">' + K.icon('check') + '</i></span>' +
        '<span class="p11-in__k" id="knob"><span class="k-money" style="font-size:' + afs + 'px">' + amt + '</span></span><span class="p11-fx" id="sfx"></span></div>' + sr + '</div>';
    } else {
      end = '<div class="p8-rv__end"><div class="p11-f2" id="slide" data-axis="fill" aria-hidden="true"' + dp + F('s11c') + '>' +
        '<div class="p11-tank' + (c ? '' : ' p11-tank--flat') + '" id="knob">' +
        (c ? '<img class="p11-tank__ph" src="' + c + '" alt=""><span class="p11-tank__scrim"></span>' : '<span class="p11-tank__faces">' + K.faces(others(p), '', 4) + '</span>') +
        '<span class="p11-tank__top"><b>' + esc(p.name) + '</b><span class="k-money">' + fmt(S.bal[id]) + '</span></span>' +
        '<span class="p11-lq"><svg class="p11-lq__svg" viewBox="0 0 100 ' + TANK.H + '" preserveAspectRatio="none" aria-hidden="true"><path id="liqp" d="' + tankPath(TANK.L0, 0, 0) + '"/></svg>' +
        '<span class="p11-tank__amt" id="tamt"><span class="k-money">+' + fmt(v) + '</span><span class="p11-tank__how"><span class="p11-tank__say" id="slidel">Drag up to add</span><span class="p11-up" aria-hidden="true"><i></i><i></i></span><span class="p11-tank__go">Let go to add</span></span></span></span>' +
        '<span class="p11-fx" id="sfx"></span><i class="p11-ok">' + K.icon('check') + '</i></div></div>' + sr + '</div>';
    }
    s.innerHTML = '<header class="k-top p8-top">' + backBtn('Back') + '</header><div class="p8-rv p10-rv p11-rv' + O.slide + '"' + F('rvhead') + '>' +
      (O.slide === '2' ? title : who + title) + facts + end + '</div>';
  }

  function ago() { var l = lastAdd(), m = l ? Math.floor((Date.now() - l.t) / 60000) : 0; return m < 1 ? 'just now' : m + ' min ago'; }
  function renderDupe() {
    var p = P(S.add.pid), v = fmt(num(S.add.amt));
    $('#sh-dupe').innerHTML = '<div class="k-grab"></div><div class="p8-dupe"' + F('dupe') + '>' + tile(p, 'p8-tile--s') +
      '<h2 class="p8-dupe__t">You deposited ' + v + ' to ' + esc(p.name) + ' ' + ago() + '</h2>' +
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
    return { deep: deep, light: c === '#172B47' ? mix(c, '#FFFFFF', 0.16) : mix(c, deep, 0.45), level0: 0.3 + prog * 0.1, band: Math.max(0.12, Math.min(O.motion === 'loud' ? 0.2 : 0.14, band * 1.3)) };
  }
  /* A friend reacts while you're still on the landing (example; the real app shows only real reactions) */
  function liveReact(s, mode) {
    var f = s.querySelector('.p9-sf'); if (!f || f.querySelector('.p9-rx')) { return; }
    setTimeout(function () { if (S.screen !== 'landed' || !f.isConnected) { return; } f.insertAdjacentHTML('beforeend', '<span class="p9-rx p9-rx--' + mode + '">🙌</span>'); }, mode === 'loud' ? 1600 : 1200);
  }
  /* Loud: the amount counts up while it appears (the amount you added, never the balance) */
  function countUp(s) {
    var el = s.querySelector('.p9-l2__amt'), L = S.land; if (!el || !L) { return; }
    el.textContent = '+$0';
    setTimeout(function () { K.step(el, 0, L.amt, 520, function (n) { return '+' + fmt(n); }); }, 1250);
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
          onFace: function () { plop(); buzz(10); liveReact(s, mode === 'calm' ? 'subtle' : mode); } });
        if (mode === 'loud') { countUp(s); }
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
    var inChat = onPool && S.pool === pid && (O.chat === '1' || O.chat === '4' || (O.chat === '2' && S.ptab === 'chat'));
    var sheetOpen = $('#sh-chat') && $('#sh-chat').classList.contains('is-on');
    if (inChat || (sheetOpen && S.pool === pid)) { pushChat(pid, { k: 'm', m: m }, true); var b = $('#pbal'); if (b && m.kind === 'spend') { b.textContent = fmt(S.bal[pid]); } return; }
    if (onPool && S.pool === pid && O.chat === '3') { chatList(pid).push({ k: 'm', m: m }); }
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
    var label = n > 3 ? n + ' new moments' : esc(D.people[w.who].name) + (w.kind === 'add' ? ' deposited ' + fmt(w.amount) : ' spent ' + fmt(w.amount)) + (n > 1 ? ' +' + (n - 1) : '');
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
    var line = '<b>' + esc(D.people[m.who].name) + '</b> ' + (m.kind === 'add' ? 'deposited ' + fmt(m.amount) : 'spent ' + fmt(m.amount) + ' on ' + esc(m.what)) + ' in ' + esc(P(m.pool).name);
    app.insertAdjacentHTML('beforeend', '<button class="p9-banner" id="p9-banner" data-open="' + m.pool + '">' + K.face(m.who) + '<span>' + line + '</span></button>');
    var b = $('#p9-banner'); void b.offsetWidth; b.classList.add('is-on');
    setTimeout(function () { if (b.isConnected) { b.classList.remove('is-on'); setTimeout(function () { if (b.isConnected) { b.parentNode.removeChild(b); } }, 400); } }, 3400);
  }
  /* The first time you open a pool, a friend adds money a few seconds later, so you see it happen */
  function autoLive() {
    if (S.autoLive || K.still || window.R13B) { return; } S.autoLive = true;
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
    if (s === 'pool' || s === 'pool-drippy' || s === 'pool-chat') { return S.pool; }
    if (s === 'landed') { return S.land ? S.land.pid : ''; }
    if (s === 'amount' || s === 'review' || s === 'dupe') { return S.add.pid || ''; }
    return '';
  }
  function at(s) {
    s = s || S.screen;
    if (s === 'social') { s = S.social === 'friends' ? 'moments' : (S.social === 'ranks' ? 'dx-ranks' : 'discover'); }
    var p = poolParam(s);
    var q = '?opt=' + O.opt + '&home=' + O.home + '&slide=' + O.slide + '&chat=' + O.chat + '&motion=' + O.motion + '&s=' + s + (p ? '&p=' + p : '') + (still ? '&still=1' : '');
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
    if (window.R14) { window.R14.open('push'); return; }
    renderReview(); show('review', 'push');
  }
  function openDupe() { renderDupe(); K.sheet($('#sh-dupe'), true); at('dupe'); }
  function commit(id, v, record) {
    var before = S.bal[id]; S.pend[id] = Math.round((S.pend[id] + v) * 100) / 100; S.n += 1;
    S.mine.unshift({ id: 'y' + S.n, who: 'you', kind: 'add', amount: v, pool: id, when: 'Just now', ago: 'Just now', photo: null, cap: null, note: '', react: [], pend: true });
    chatList(id).push({ k: 'mine', m: S.mine[0] });
    if (record) { try { sessionStorage.setItem(KEY, JSON.stringify({ pool: id, amt: v, t: Date.now() })); } catch (e) {} }
    return before;
  }
  function confirmAdd() {
    if (window.R14) { window.R14.confirm(); return; }
    var id = S.add.pid, v = num(S.add.amt); if (!id || !(v > 0)) { return; }
    var before = commit(id, v, true);
    S.land = { pid: id, amt: v, before: before, mid: S.mine[0].id, preview: false };
    var land = function () { renderLanded(); show('landed', 'fade'); playLanding(); };
    if (window.R12 && window.R12.beforeLanding && window.R12.beforeLanding(id, land)) { return; }
    land();
  }
  function done() {
    var L = S.land, say = $('#lsay');
    if (!L) { return; }
    if (S.fill) { S.fill.stop(); S.fill = null; }
    if (L.preview) { var r = L.ret && RENDER[L.ret] ? L.ret : 'home'; if (r === 'pool') { renderPool(); } else { RENDER[r](); } show(r, 'fadeout'); return; }
    if (say && say.value.trim() && S.mine[0] && S.mine[0].id === L.mid) { S.mine[0].note = say.value.trim(); K.toast(V().said); }
    S.pool = L.pid; S.poolFrom = S.tab; renderPool(); show('pool', 'fadeout');
    var cs = $('#cstream'); if (cs) { toEnd(false); restart(cs.lastElementChild, 'p8-flash'); } else { var first = $('#pfeed > :first-child'); if (first) { restart(first, 'p8-flash'); } }
  }
  function tryLanding(n) {
    if (n === 'loud' || n === 'subtle') { O.motion = n; setAttrs(); }
    var ret = S.screen === 'landed' ? (S.land && S.land.ret) || 'home' : S.screen;
    var id = (ret === 'pool') ? S.pool : (S.add.pid || S.front);
    S.land = { pid: id, amt: 40, before: S.bal[id], mid: '', preview: true, ret: ret };
    closeSheets(); renderLanded(); show('landed', 'fade'); playLanding();
  }

  /* ---------- Round 11 swipe physics: real gravity and damped springs, one small loop each ---------- */
  var G = 2600; /* px per s², about how a drop falls at phone scale */
  var TANK = { H: 260, L0: 66, top: 66 }; /* option 2's card: height, the liquid at rest, the name band it stops under */
  function run(step) {
    var t0 = 0;
    function f(t) { var dt = t0 ? Math.min(0.033, (t - t0) / 1000) : 0; t0 = t; if (step(dt) !== false) { requestAnimationFrame(f); } }
    requestAnimationFrame(f);
  }
  function deepOf(id) { return DEEP[R.colour[id].c] || '#0D1B2E'; }
  var DROP = '<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M10 1.6C8 5 2.2 12.4 2.2 18.2a7.8 7.8 0 0 0 15.6 0C17.8 12.4 12 5 10 1.6Z"/></svg>';
  /* A few flat drops leave the surface, arc under gravity and fall back in; each points along its own path */
  function splash(layer, pts, power) {
    if (!layer || calm) { return; }
    var ds = pts.map(function (q, i) {
      var el = document.createElement('i'); el.className = 'p11-drop'; el.innerHTML = DROP; layer.appendChild(el);
      return { el: el, x: q[0], y: q[1], y0: q[1], vx: q[2] * (70 + (i % 3) * 45) * power, vy: -(420 + ((i * 7) % 4) * 60) * power };
    });
    run(function (dt) {
      var live = 0;
      ds.forEach(function (d) {
        if (d.gone) { return; }
        d.vy += G * dt; d.x += d.vx * dt; d.y += d.vy * dt;
        var sp = Math.sqrt(d.vx * d.vx + d.vy * d.vy), ang = Math.atan2(d.vy, d.vx) * 180 / Math.PI - 90;
        d.el.style.transform = 'translate(' + (d.x - 6).toFixed(1) + 'px,' + (d.y - 8).toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg) scaleY(' + Math.min(1.35, 1 + sp / 2400).toFixed(3) + ')';
        if (d.vy > 0 && d.y >= d.y0) { d.gone = true; d.el.parentNode.removeChild(d.el); } else { live++; }
      });
      return live > 0;
    });
  }
  /* Something dropped into it: a damped spring on its scale (dips, overshoots once, settles) */
  function bob(el) {
    var x = 1, v = -2.6; el.classList.add('is-bob');
    run(function (dt) {
      v += (-(x - 1) * 420 - v * 15) * dt; x += v * dt;
      el.style.transform = 'scale(' + x.toFixed(4) + ')';
      if (Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.02) { el.style.transform = ''; el.classList.remove('is-bob'); return false; }
    });
  }
  /* Option 1: the money glides onto the pool, sinks in, a few drops jump out and the pool bobs */
  function dropIn(d) {
    var tr = d.tr, k = d.k, pool = $('#spool', tr), fx = $('#sfx', tr);
    if (calm) { tr.classList.add('is-done'); S.sliding = false; confirmAdd(); return; }
    k.classList.add('is-go'); k.style.transform = 'translateX(' + d.max + 'px) scale(.9)';
    if (pool) { pool.style.transform = 'scale(1.08)'; }
    setTimeout(function () { k.classList.remove('is-go'); k.classList.add('is-sink'); k.style.transform = 'translateX(' + d.max + 'px) scale(.3)'; k.style.opacity = '0'; }, 150);
    setTimeout(function () {
      var w = tr.clientWidth, cx = w - 36, cy = 30;
      splash(fx, [[cx - 4, cy, -1], [cx + 4, cy, 0.45], [cx - 2, cy, -0.55], [cx + 2, cy, 0.15]], 1);
      $$('.p11-pring', tr).forEach(function (r) { restart(r, 'is-on'); });
      if (pool) { bob(pool); }
      plop(); buzz(10);
    }, 300);
    setTimeout(function () { tr.classList.add('is-done'); }, 640);
    setTimeout(function () { S.sliding = false; confirmAdd(); }, 1000);
  }
  /* Option 2: the card holds the pool's liquid. Your thumb raises it; let go and it keeps its momentum, settles, and sloshes */
  function tankPath(L, bulge, slosh) {
    var H = TANK.H, pts = [], i, x, y;
    for (i = 0; i <= 20; i++) { x = i * 5; y = H - L - bulge * Math.sin(Math.PI * x / 100) + slosh * Math.cos(Math.PI * x / 100); pts.push(x + ' ' + y.toFixed(1)); }
    return 'M0 ' + (H + 40) + ' L' + pts.join(' L') + ' L100 ' + (H + 40) + ' Z';
  }
  function tankSim(g) {
    var T = { L: TANK.L0, v: 0, b: 0, bv: 0, s: 0, sv: 0, peaked: false }, path = $('#liqp', g.tr), amt = $('#tamt', g.tr), fx = $('#sfx', g.tr), full = TANK.H - TANK.top;
    g.L = TANK.L0; g.mode = 'drag';
    function draw() { path.setAttribute('d', tankPath(T.L, T.b, T.s)); amt.style.transform = 'translateY(' + (-(T.L - TANK.L0) - Math.max(0, T.b) * 0.5).toFixed(1) + 'px)'; }
    run(function (dt) {
      if (!document.body.contains(path)) { return false; }
      if (!dt) { return true; }
      var pv = T.L, goal = g.mode === 'settle' ? full : TANK.L0;
      if (g.mode === 'drag') { T.L = g.L; T.v = T.v * 0.6 + ((T.L - pv) / dt) * 0.4; }
      else {
        T.v += (-(T.L - goal) * 170 - T.v * 15) * dt; T.L = Math.min(full + 16, T.L + T.v * dt);
        if (g.mode === 'settle' && !T.peaked && T.v <= 0) {
          T.peaked = true; T.sv += 95;
          var w = g.k.clientWidth, y = TANK.H - T.L;
          splash(fx, [[w * 0.3, y, -1], [w * 0.56, y, 0.5], [w * 0.74, y, 1]], 0.78); plop(); buzz(10);
        }
      }
      var bt = Math.max(-7, Math.min(10, T.v * 0.018));
      T.bv += ((bt - T.b) * 260 - T.bv * 22) * dt; T.b += T.bv * dt;
      T.sv += (-T.s * 140 - T.sv * 2.4) * dt; T.s += T.sv * dt;
      draw();
      if (g.mode !== 'drag' && Math.abs(T.L - goal) < 0.3 && Math.abs(T.v) < 2 && Math.abs(T.s) < 0.2 && Math.abs(T.b) < 0.2) { T.L = goal; T.b = T.s = 0; draw(); return false; }
    });
  }
  function fillDone(d) {
    if (calm) { d.tr.classList.add('is-done'); S.sliding = false; confirmAdd(); return; }
    d.mode = 'settle';
    setTimeout(function () { d.tr.classList.add('is-done'); }, 560);
    setTimeout(function () { S.sliding = false; confirmAdd(); }, 1000);
  }

  /* ---------- Slide to add (pointer events; release past 85% confirms, otherwise it springs back) ---------- */
  var drag = null;
  function buzz(ms) { try { if (navigator.vibrate) { navigator.vibrate(ms); } } catch (e) {} }
  function slideDown(e) {
    var tr = e.target.closest && e.target.closest('#slide'); if (!tr || S.sliding) { return; }
    var k = $('#knob'), ax = tr.getAttribute('data-axis') || 'x', max;
    if (ax !== 'x' && ax !== 'in' && !e.target.closest('#knob')) { return; }
    tr.classList.add('is-touched');
    if (ax === 'x') { max = tr.clientWidth - k.offsetWidth - 8; }
    else if (ax === 'in') { max = tr.clientWidth - 72; }
    else if (ax === 'fill') { max = TANK.H - TANK.top - TANK.L0; }
    else if (ax === 'y') { var pl = $('#spool'); max = pl.offsetTop - k.offsetTop - k.offsetHeight * 0.45; }
    else { max = Math.min(260, k.getBoundingClientRect().top - 40); }
    drag = { tr: tr, k: k, ax: ax, x0: e.clientX, y0: e.clientY, max: max, d: 0, id: e.pointerId, past: false };
    try { tr.setPointerCapture(e.pointerId); } catch (er) {}
    k.classList.remove('is-back', 'is-go'); tr.classList.add('is-drag'); e.preventDefault();
    if (ax === 'fill') { tankSim(drag); }
    ensureAudio();
  }
  function slideMove(e) {
    if (!drag || e.pointerId !== drag.id) { return; }
    var a = drag.ax, raw = (a === 'x' || a === 'in') ? e.clientX - drag.x0 : (a === 'y' ? e.clientY - drag.y0 : drag.y0 - e.clientY);
    var d = Math.max(0, Math.min(drag.max, raw)); if ((a === 'up' || a === 'fill') && raw > drag.max) { d = drag.max + Math.min(16, (raw - drag.max) * 0.25); }
    drag.d = d;
    var k = drag.k, pr = Math.min(1, d / drag.max), need = (a === 'x' || a === 'in' || a === 'fill') ? 0.85 : (a === 'y' ? 0.8 : 0.62);
    if (a === 'x') { k.style.transform = 'translateX(' + d + 'px)'; var f = $('#sfill'); if (f) { f.style.transform = 'scaleX(' + ((d + k.offsetWidth + 4) / drag.tr.clientWidth).toFixed(4) + ')'; } }
    else if (a === 'in') { var near = Math.max(0, (pr - 0.55) / 0.45), pl0 = $('#spool'); k.style.transform = 'translateX(' + d + 'px) scale(' + (1 - near * 0.1).toFixed(3) + ')'; if (pl0) { pl0.style.transform = 'scale(' + (1 + near * 0.08).toFixed(3) + ')'; } }
    else if (a === 'fill') { drag.L = TANK.L0 + d; }
    else if (a === 'y') { k.style.transform = 'translateY(' + d + 'px) scale(' + (1 - pr * 0.12).toFixed(3) + ')'; }
    else { k.style.transform = 'translateY(' + (-d) + 'px) rotate(' + (-pr * 2).toFixed(2) + 'deg) scale(' + (1 - pr * 0.05).toFixed(3) + ')'; }
    var l = $('#slidel'); if (l) { l.style.opacity = String(Math.max(0, 1 - pr * 1.4)); }
    var past = pr >= need;
    if (past !== drag.past) { drag.past = past; drag.tr.classList.toggle('is-past', past); if (past) { buzz(8); } }
  }
  function slideUp(e) {
    if (!drag || e.pointerId !== drag.id) { return; }
    var d = drag; drag = null; d.tr.classList.remove('is-drag');
    if (d.past) {
      S.sliding = true; buzz(14);
      try { if (S.ac) { S.ac.resume(); var sb = S.ac.createBufferSource(); sb.buffer = S.ac.createBuffer(1, 1, 22050); sb.connect(S.ac.destination); sb.start(0); } } catch (er) {}
      if (d.ax === 'in') { dropIn(d); return; }
      if (d.ax === 'fill') { fillDone(d); return; }
      d.tr.classList.add('is-done');
      if (d.ax === 'x') { d.k.classList.add('is-go'); d.k.style.transform = 'translateX(' + d.max + 'px)'; var f = $('#sfill'); if (f) { f.style.transform = 'scaleX(1)'; } }
      else if (d.ax === 'y') { d.k.classList.add('is-go'); d.k.style.transform = 'translateY(' + (d.max + d.k.offsetHeight * 0.7) + 'px) scale(.5)'; d.k.style.opacity = '0'; }
      else { d.k.classList.add('is-go'); d.k.style.transform = 'translateY(-120vh) rotate(-4deg)'; }
      setTimeout(function () { S.sliding = false; confirmAdd(); }, calm ? 0 : (d.ax === 'x' ? 220 : 360));
    } else {
      if (d.ax === 'fill') { d.mode = 'drain'; d.tr.classList.remove('is-past'); var l1 = $('#slidel'); if (l1) { l1.style.opacity = ''; } return; }
      if (d.ax === 'in') { var pl1 = $('#spool'); if (pl1) { pl1.style.transform = ''; } }
      d.k.classList.add('is-back'); d.k.style.transform = ''; d.tr.classList.remove('is-past');
      var f2 = $('#sfill'); if (f2) { f2.style.transform = ''; }
      var l = $('#slidel'); if (l) { l.style.opacity = ''; }
    }
  }
  /* One soft drop when your face meets the water (Loud only). Ambient audio follows the ring/silent switch. */
  function ensureAudio() {
    if (S.ac || calm) { return; }
    try { if (navigator.audioSession) { navigator.audioSession.type = 'ambient'; } var A = window.AudioContext || window.webkitAudioContext; if (A) { S.ac = new A(); } } catch (e) { S.ac = null; }
  }
  function plop() {
    var ac = S.ac; if (!ac || O.motion !== 'loud') { return; }
    try {
      if (ac.state === 'suspended') { ac.resume(); }
      var t = ac.currentTime + 0.01, o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(1050, t + 0.07);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.22);
    } catch (e) {}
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
    else if (h('data-dot')) { var ids = D.pools.map(function (p) { return p.id; }); setFront(a('data-dot'), ids.indexOf(a('data-dot')) > ids.indexOf(S.front) ? 1 : -1); }
    else if (h('data-next')) { deckStep(1); }
    else if (h('data-dbtn')) { var cb = $('#casks', chatScope()); if (cb && !cb.hidden) { hideAsks(); } else { showAsks(a('data-dbtn')); } }
    else if (h('data-cask')) { sendChat(S.pool, '@Drippy ' + a('data-cask')); var ci = $('#cin', chatScope()); if (ci) { ci.value = ''; } }
    else if (h('data-mention')) { pickMention(a('data-mention')); }
    else if (h('data-vote')) { vote(a('data-vote')); }
    else if (h('data-ptab')) { S.ptab = a('data-ptab'); renderPool(); at('pool'); }
    else if (h('data-chatopen')) { openChatSheet(); }
    else if (h('data-cend')) { t.parentNode.removeChild(t); toEnd(true); }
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
    else if (h('data-dupe-yes')) { K.sheet($('#sh-dupe'), false); if (window.R14) { window.R14.open('push'); } else { renderReview(); show('review', 'push'); } }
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
    if (f.classList && f.classList.contains('p10-cform')) {
      e.preventDefault(); var ci = f.querySelector('input'); sendChat(f.getAttribute('data-cform'), ci.value); ci.value = ''; return;
    }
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
    ['motion', 'home', 'slide', 'chat'].forEach(function (k) { if (o && o[k] != null) { O[k] = String(o[k]); } });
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
    app.addEventListener('input', function (e) { if (e.target && e.target.id === 'cin') { mentionInput(e.target); } });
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

    if (s === 'pool' || s === 'pool-drippy' || s === 'pool-chat' || s === 'pool-ask' || s === 'pool-at') {
      S.pool = pid; if (qs.get('tab') === 'moments') { S.ptab = 'moments'; } renderPool(); show('pool');
      if (s === 'pool-chat' && O.chat === '3') { openChatSheet(); }
      if (s === 'pool-ask') { if (O.chat === '3') { openChatSheet(); } setTimeout(function () { showAsks(pid); }, 60); }
      if (s === 'pool-at') { if (O.chat === '3') { openChatSheet(); } setTimeout(function () { var i = $('#cin', chatScope()); if (i) { i.value = '@'; mentionInput(i); } }, 60); }
      if (qs.get('vote') && POLL[pid]) { S.vote[pid] = +qs.get('vote'); renderPool(); }
    }
    else if (s === 'pick') { S.add = { pid: null, amt: '0', via: 'pick', from: 'home' }; renderPick(); show('pick'); }
    else if (s === 'amount' || s === 'review' || s === 'dupe') {
      S.add = { pid: pid, amt: s === 'amount' ? (amt && num(amt) > 0 ? String(num(amt)) : '0') : String(amt && num(amt) > 0 ? num(amt) : 40), via: 'pick', from: 'home' };
      if (s === 'review') { if (window.R14) { window.R14.open(''); } else { renderReview(); show('review'); } } else { renderAmount(); show('amount'); if (s === 'dupe') { openDupe(); } }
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
    opts: function () { return { motion: O.motion, home: O.home, slide: O.slide, chat: O.chat, opt: O.opt }; },
    x: function () { return { S: S, D: D, K: K, R: R, P: P, col: col, fmt: fmt, esc: esc, calm: calm, pushChat: pushChat, chatList: chatList, renderPool: renderPool, renderHome: renderHome, show: show, toEnd: toEnd, others: others, paint: paint, commit: commit, closeSheets: closeSheets, sendChat: sendChat, showAsks: showAsks, hideAsks: hideAsks, prevChip: prevChip }; },
    go: function (n) { closeSheets(); if (RENDER[n]) { RENDER[n](); show(n, S.screen && S.screen !== n ? 'fade' : ''); } },
    showReview: function () { closeSheets(); S.add = { pid: 'fd', amt: '40', via: 'pick', from: S.screen || 'home' }; if (window.R14) { window.R14.open('push'); } else { renderReview(); show('review', 'push'); } },
    callDrippy: function () { closeSheets(); S.pool = 'fd'; S.poolFrom = 'home'; S.tab = 'home'; renderPool(); show('pool', 'push');
      setTimeout(function () { if (O.chat === '3') { openChatSheet(); setTimeout(function () { showAsks('fd'); }, 300); } else { if (O.chat === '2' && S.ptab !== 'chat') { S.ptab = 'chat'; renderPool(); } showAsks('fd'); } }, 480); },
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
