/* Pool · Round 8 · Discover module (dx-). The core app mounts it:
     window.R8Discover.mount(el, { tabs, look, view: 'all'|'near'|'ranks', deep, app, at, tabbar })
   Optional extras the core may pass: base (screen name for at() when no layer is open), padTop (CSS length for the
   top padding in the 'near' and 'ranks' views, where the core draws the Social sub-tabs above el).
   - view 'all' (tabs A, C): one calm scroll: your rank, the top 3, one Near you card that opens the map, open pools.
   - view 'near' / 'ranks': the Near you and Ranks sub-tabs of Social in tabs B.
   - Pushed screens are .dx-layer elements inside opts.app (open pool page, start an open pool, and from 'all' the
     full map and full ranks). They hide the tab bar and always show a labelled Back.
   - deep: 'dx-ranks' | 'dx-map' | 'dx-open' | 'dx-start' opens that view on mount.
   - Every hook is a data-dx-* attribute, so the core's own click handler on .k-app never reacts to these buttons.
   Example content lives here as POOL_DATA.dx. Names, photos, places and plans are examples. */
(function () {
  'use strict';
  var D = window.POOL_DATA;
  var IMG = String(D.photos.hotpot).replace(/hotpot\.webp$/, '');

  /* ---------- Example content ---------- */
  D.dx = {
    note: 'Names, photos, places and plans are examples.',
    line: 'Open Pools are for plans. Money stays in private Pools.',
    me: 'fd',
    photos: {
      court: IMG + 'r8/court.webp', trail: IMG + 'r8/trail.webp', openmic: IMG + 'r8/openmic.webp',
      games: IMG + 'r8/games.webp', study: IMG + 'r8/study.webp', hotpot: D.photos.hotpot, laugh: D.photos.laugh
    },
    /* Vibes: what a plan is about. The glyph is the pin and tag icon for that vibe. */
    vibes: [['food', 'Food'], ['music', 'Music'], ['sports', 'Sports'], ['outdoors', 'Outdoors'], ['games', 'Games'], ['study', 'Study']],
    glyph: { food: 'food', music: 'mic', sports: 'sports', outdoors: 'outdoors', games: 'games', study: 'study' },
    metrics: [
      { id: 'plans', label: 'Plans done', one: 'plan', many: 'plans', how: 'A plan counts when the Pool card is used for an outing and someone posts a moment.' },
      { id: 'moments', label: 'Moments', one: 'moment', many: 'moments', how: 'Adds, spends and photos each Pool posted this month.' },
      { id: 'drip', label: 'Droplets', one: 'droplet', many: 'droplets', how: 'Droplets the members of each Pool got this month. Droplets have no cash value.' },
      { id: 'age', label: 'Longest going', how: 'How long each Pool has been going. It only grows, so there is nothing to lose.' }
    ],
    /* Pools on the leaderboard. Friends scope: your pools and pools your friends are in. Near scope: only pools that chose to be listed. */
    pools: {
      fd: { name: 'Friday dinners', photo: 'hotpot', mine: true, sub: 'Your Pool · 6 in' },
      st: { name: 'Spring trip', photo: 'laugh', mine: true, sub: 'Your Pool · 4 in' },
      sundays: { name: 'Soccer Sundays', colour: 'sky', icon: 'sports', sub: 'Kayla and Owen are in' },
      roomies: { name: 'Roomies 3B', colour: 'navy', icon: 'home', sub: 'Tess is in' },
      book: { name: 'Book club', colour: 'sun', icon: 'book', sub: 'Nia and Jules are in' },
      study: { name: 'Study group', colour: 'red', icon: 'study', sub: 'Imani is in' },
      run: { name: 'Run club', colour: 'sky', icon: 'outdoors', sub: 'Kayla is in' },
      movie: { name: 'Movie nights', colour: 'sun', icon: 'film', sub: 'Owen is in' },
      n1: { name: 'Tower Grove pickup', colour: 'red', icon: 'sports', sub: '14 members · Tower Grove' },
      n2: { name: 'South Grand supper club', colour: 'sun', icon: 'food', sub: '9 members · South Grand' },
      n3: { name: 'Cherokee St sketch night', colour: 'sky', icon: 'pencil', sub: '11 members · Cherokee St' },
      n4: { name: 'Forest Park runners', colour: 'navy', icon: 'outdoors', sub: '22 members · Forest Park' },
      n5: { name: 'The Grove game night', colour: 'red', icon: 'games', sub: '8 members · The Grove' },
      n6: { name: 'CWE study hall', colour: 'sky', icon: 'study', sub: '12 members · Central West End' }
    },
    board: {
      friends: {
        plans: [['sundays', 7], ['roomies', 5], ['fd', 4], ['book', 3], ['study', 2], ['run', 2], ['st', 1], ['movie', 1]],
        moments: [['roomies', 31], ['fd', 24], ['sundays', 22], ['study', 15], ['book', 12], ['st', 9], ['run', 8], ['movie', 5]],
        drip: [['sundays', 1240], ['fd', 980], ['book', 760], ['roomies', 720], ['study', 540], ['run', 400], ['st', 320], ['movie', 210]],
        age: [['book', 'Jan 2024'], ['roomies', 'Aug 2024'], ['sundays', 'Mar 2025'], ['fd', 'Aug 2025'], ['movie', 'Sep 2025'], ['study', 'Jan 2026'], ['run', 'Apr 2026'], ['st', 'Oct 2026']]
      },
      near: {
        plans: [['n1', 9], ['n4', 8], ['n2', 6], ['n5', 5], ['n3', 4], ['n6', 3]],
        moments: [['n4', 46], ['n1', 38], ['n2', 27], ['n5', 21], ['n6', 17], ['n3', 15]],
        drip: [['n4', 2100], ['n1', 1650], ['n2', 1180], ['n6', 940], ['n5', 820], ['n3', 610]],
        age: [['n4', 'May 2023'], ['n2', 'Feb 2024'], ['n1', 'Jun 2024'], ['n3', 'Nov 2024'], ['n6', 'Aug 2025'], ['n5', 'Jan 2026']]
      }
    },
    /* Map: neighbourhood level only. Coordinates are in the map's own units. */
    areas: { 'Tower Grove': [300, 486], 'South Grand': [500, 404], 'Cherokee St': [392, 640], 'Central West End': [456, 150], 'The Grove': [200, 262], 'Forest Park': [140, 58] },
    labels: [['Central West End', 420, 62, 'n'], ['The Grove', 332, 292, 'n'], ['South Grand', 432, 540, 'n'], ['Cherokee St', 488, 682, 'n'],
             ['Forest Park', 90, 184, 'p'], ['Tower Grove Park', 306, 404, 'p'], ['Mississippi River', 592, 420, 'w']],
    /* Open pools: plans only, no money. Strangers show as initials only; a friend who is going shows as their face, named as a friend. */
    open: [
      { id: 'mic', vibe: 'music', title: 'Open mic night', plan: 'Sign up for a slot or just come listen.', place: 'Open mic on Cherokee St', area: 'Cherokee St',
        day: 'Tonight', time: '8 pm', short: 'Tonight 8 pm', length: '8 to 10 pm', photo: 'openmic', host: ['Lea', 'Plays here most Fridays'],
        friends: ['ana'], others: ['Kofi', 'Mei', 'Eli', 'Zara', 'Omar', 'Ivy', 'Jae'], max: 14, x: 488, y: 622 },
      { id: 'games', vibe: 'games', title: 'Card game night', plan: 'Card games and a few party games. New people welcome.', place: 'Game table in The Grove', area: 'The Grove',
        day: 'Saturday, Dec 5', time: '7 pm', short: 'Sat 7 pm', length: 'About 3 hours', photo: 'games', host: ['Theo', 'Brings the decks'],
        friends: [], others: ['Noor', 'Luis'], max: 6, x: 300, y: 236 },
      { id: 'court', vibe: 'sports', title: 'Pickup basketball', plan: 'Easy pickup run. All levels, just bring shoes.', place: 'Courts at Tower Grove Park', area: 'Tower Grove',
        day: 'Saturday, Dec 5', time: '10 am', short: 'Sat 10 am', length: 'About 2 hours', photo: 'court', host: ['Dani', 'Hosts most Saturdays'],
        friends: ['sam'], others: ['Marcus', 'Ama', 'Rio', 'June', 'Ken'], max: 10, x: 166, y: 402 },
      { id: 'trail', vibe: 'outdoors', title: 'Morning trail loop', plan: 'An easy loop at a talking pace.', place: 'Trail loop in Forest Park', area: 'Forest Park',
        day: 'Sunday, Dec 6', time: '9 am', short: 'Sun 9 am', length: 'About 90 minutes', photo: 'trail', host: ['Marcus', 'Walks this loop every week'],
        friends: [], others: ['Tara', 'Eli', 'Priya'], max: 8, x: 76, y: 90 },
      { id: 'study', vibe: 'study', title: 'Finals study session', plan: 'Quiet focus blocks with short breaks. Finals week energy.', place: 'Study room in the Central West End', area: 'Central West End',
        day: 'Sunday, Dec 6', time: '2 pm', short: 'Sun 2 pm', length: '2 to 6 pm', photo: 'study', mine: true,
        friends: [], others: ['Ama', 'Ken'], requests: ['Lea', 'Theo'], max: 8, x: 338, y: 120 },
      { id: 'soccer', vibe: 'sports', title: 'Pickup soccer', plan: 'Small-sided games, rotating teams.', place: 'Fields in Forest Park', area: 'Forest Park',
        day: 'Sunday, Dec 6', time: '4 pm', short: 'Sun 4 pm', length: 'About 2 hours', photo: null, host: ['Sol', 'Hosted 6 plans'],
        friends: [], others: ['Ken', 'Rio', 'Noor', 'Marcus', 'Jae', 'Luis', 'Zara', 'Kofi'], max: 14, x: 206, y: 118 },
      { id: 'food', vibe: 'food', title: 'Hot pot night', plan: 'One long table and a lot of hot pot.', place: 'Shared table on South Grand', area: 'South Grand',
        day: 'Wednesday, Dec 9', time: '7 pm', short: 'Wed 7 pm', length: 'About 2 hours', photo: 'hotpot', host: ['Priya', 'Hosted 4 plans'],
        friends: [], others: ['Mei', 'Omar', 'Ivy', 'Tara'], max: 8, x: 432, y: 482 }
    ],
    days: [['Tonight', 'Tonight', 'Tonight', 'Tonight'], ['Tomorrow', 'Tomorrow', 'Saturday, Dec 5', 'Sat'], ['Sun', 'Sun, Dec 6', 'Sunday, Dec 6', 'Sun'], ['Mon', 'Mon, Dec 7', 'Monday, Dec 7', 'Mon']],
    times: ['8 am', '9 am', '10 am', '11 am', '12 pm', '1 pm', '2 pm', '3 pm', '4 pm', '5 pm', '6 pm', '7 pm', '8 pm', '9 pm', '10 pm']
  };
  var DX = D.dx, PH = DX.photos;

  /* Borrowed ideas, labelled for the "Where it's from" view. Full list in r8/sources.json. */
  var F = {
    board: 'R8-dx-01 Strava: the leaderboard as plain numbered rows under one filter control',
    you: 'R8-dx-02 Duolingo: your own row highlighted in place inside the list (without promotion zones or streaks)',
    rank: 'R8-dx-03 Tonal: your position first, as one big figure with what it is out of',
    pins: 'R8-dx-04 Snap Map: places as round glyph pins in a white ring, small uppercase neighbourhood labels (places only)',
    card: 'R8-dx-05 Meetup: a small card at the bottom of the map for the tapped pin, the only place the photo shows',
    base: 'R8-dx-06 Artsy: a quiet, mostly neutral base map so the pins carry the colour',
    page: 'R8-dx-07 Luma: event page order: big cover, title, date and place, host, then one action',
    faces: 'R8-dx-08 Partiful: who is going as one row with a count',
    form: 'R8-dx-09 Partiful: create form as short labelled fields: where, spots, guest approval',
    chips: 'R8-dx-10 Bumble BFF: vibes as pill chips you tap (with icons, never emoji)',
    approve: 'R8-dx-11 Luma: a status line that says the host approves who joins',
    full: 'R8-dx-12 Snap Map: the map opens full screen with the filter floating on top',
    sort: 'R8-dx-13 StubHub: a filter as one small button with a down arrow that opens a sheet'
  };

  /* Extra 24px stroke icons (kit icons are used where they exist). */
  var ICON = {
    food: '<path d="M7 3.5v7.5M4.8 3.5v4.8a2.2 2.2 0 0 0 4.4 0V3.5M7 11v9.5"/><path d="M17.5 20.5v-17c-2.3 1.4-3.5 4-3.5 7v3.3h3.5"/>',
    music: '<path d="M9 17.5V6l10-2.5v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
    sports: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5v17"/><path d="M6 6.2c1.9 1.5 3.1 3.5 3.1 5.8S7.9 16.3 6 17.8M18 6.2c-1.9 1.5-3.1 3.5-3.1 5.8s1.2 4.3 3.1 5.8"/>',
    outdoors: '<path d="M12 3.5l5 7h-2.8l3.8 5.8H6l3.8-5.8H7z"/><path d="M12 16.3v4.2"/>',
    games: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r=".9" fill="currentColor"/><circle cx="15" cy="15" r=".9" fill="currentColor"/><circle cx="15" cy="9" r=".9" fill="currentColor"/><circle cx="9" cy="15" r=".9" fill="currentColor"/>',
    study: '<path d="M12 6.8C10.4 5.4 8.2 4.8 4 4.8v12.6c4.2 0 6.4.6 8 2 1.6-1.4 3.8-2 8-2V4.8c-4.2 0-6.4.6-8 2z"/><path d="M12 6.8v12.6"/>',
    book: '<path d="M5.5 4.5A1.5 1.5 0 0 1 7 3h11.5v15H7a1.5 1.5 0 0 0-1.5 1.5z"/><path d="M5.5 19.5A1.5 1.5 0 0 0 7 21h11.5v-3"/><path d="M9 7h6"/>',
    home: '<path d="M4 11l8-6.5 8 6.5"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
    film: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.5 9.5h17M8 5l1.5 4.5M13 5l1.5 4.5"/>',
    pencil: '<path d="M15.5 4.5l4 4L8.5 19.5H4.5v-4z"/><path d="M13 7l4 4"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.7-3 2.9-4.8 5.5-4.8s4.8 1.8 5.5 4.8"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 6M17 14.4c1.9.4 3.2 2 3.6 4.6"/>',
    flag: '<path d="M5.5 21V4.5M5.5 4.5h11l-2 4 2 4h-11"/>',
    block: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
    minus: '<path d="M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2"/><circle cx="12" cy="7.9" r=".95" fill="currentColor" stroke="none"/>',
    map: '<path d="M3.5 6.5l5.5-2.5 6 2.5 5.5-2.5v13.5L15 20l-6-2.5-5.5 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'
  };
  var KIT = { back: 1, chev: 1, close: 1, plus: 1, check: 1, lock: 1, down: 1, mic: 1 };
  var TINT = ['sky', 'sun', 'red', 'navy'];
  var BOUNDS = { x0: 20, y0: 40, x1: 610, y1: 700 };
  var ROADS = [
    ['M262 -400 L262 230 C262 252 268 264 272 284 L282 1200', 9],
    ['M404 -400 L404 1200', 9],
    ['M-400 226 L120 234 L262 246 L404 256 L560 264', 8],
    ['M-400 442 L560 446', 8],
    ['M236 1200 C300 1000 360 800 430 650 C470 570 510 520 560 470', 8],
    ['M-400 300 C0 300 150 300 262 306 C330 310 380 318 404 320 C460 324 520 316 560 296', 12, 1],
    ['M322 -400 L322 246', 5],
    ['M246 112 L560 120', 5],
    ['M262 350 L560 350', 5],
    ['M500 -400 L496 1200', 5],
    ['M404 612 L560 612', 5],
    ['M206 446 L210 1200', 5],
    ['M-400 -150 L560 -140', 8],
    ['M-400 -60 L246 -54 L560 -50', 5],
    ['M-400 760 L560 756', 5],
    ['M-400 870 L560 862', 8],
    ['M90 214 L96 1200', 5],
    ['M-400 560 L560 560', 5]
  ];

  var K = null, S = null;

  /* ---------- Small helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(n, cls) { return '<svg class="dx-ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true" focusable="false"><use href="#' + (KIT[n] ? 'k-i-' : 'dx-i-') + n + '"/></svg>'; }
  function gl(v) { return ic(DX.glyph[v] || v); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function fmt(n) { return typeof n === 'number' ? n.toLocaleString('en-US') : n; }
  function metric(id) { for (var i = 0; i < DX.metrics.length; i++) { if (DX.metrics[i].id === id) { return DX.metrics[i]; } } return DX.metrics[0]; }
  function vibeLabel(id) { for (var i = 0; i < DX.vibes.length; i++) { if (DX.vibes[i][0] === id) { return DX.vibes[i][1]; } } return id; }
  function find(id) { for (var i = 0; i < DX.open.length; i++) { if (DX.open[i].id === id) { return DX.open[i]; } } return null; }
  function visible() { return DX.open.filter(function (o) { return !S.blocked[o.id]; }); }
  function months(s) { var m = 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(s.slice(0, 3)) / 3 + 1, y = +s.slice(-4); return (2026 - y) * 12 + (12 - m); }
  function tint(n) { var h = 0; for (var i = 0; i < n.length; i++) { h += n.charCodeAt(i); } return TINT[h % 4]; }
  function mono(n, cls) { return '<span class="dx-mono dx-mono--' + tint(n) + (cls ? ' ' + cls : '') + '" role="img" aria-label="' + esc(n) + '">' + esc(n.charAt(0)) + '</span>'; }
  function face(id, cls) { var p = D.people[id]; return '<img class="dx-av' + (cls ? ' ' + cls : '') + '" src="' + p.face + '" alt="' + esc(p.name) + '">'; }
  /* Who is going: you or friends as faces, everyone else (strangers) as initials only. */
  function crowd(o) {
    var a = [];
    (o.friends || []).forEach(function (id) { a.push({ f: id }); });
    if (o.mine) { a.unshift({ f: 'you' }); } else if (o.host) { a.push({ m: o.host[0] }); }
    (o.others || []).forEach(function (n) { a.push({ m: n }); });
    return a;
  }
  function stack(list, max, cls) {
    var shown = list.slice(0, max), more = list.length - shown.length;
    return '<span class="dx-faces">' + shown.map(function (x) { return x.f ? face(x.f, cls) : mono(x.m, cls); }).join('') +
      (more > 0 ? '<span class="dx-mono dx-mono--n' + (cls ? ' ' + cls : '') + '">+' + more + '</span>' : '') + '</span>';
  }
  function friendLine(o) {
    if (o.mine) { var n = crowd(o).length; return n === 1 ? 'Just you so far' : 'You and ' + (n - 1) + ' other' + (n === 2 ? '' : 's') + ' you let in'; }
    var f = (o.friends || []).map(function (id) { return D.people[id].name; });
    if (!f.length) { return 'People you haven’t met show as initials.'; }
    return f.join(' and ') + (f.length === 1 ? ', your friend, is going' : ', your friends, are going');
  }
  function store(get) {
    try {
      if (get) { return JSON.parse(sessionStorage.getItem('dx-asked') || '{}'); }
      sessionStorage.setItem('dx-asked', JSON.stringify(S.asked));
    } catch (e) { /* storage can be off in private mode */ }
    return {};
  }
  function toast(m) { if (K && K.toast) { K.toast(m); } }
  function later(fn, ms) { var h = setTimeout(fn, ms); S.timers.push(h); return h; }
  function sprite() {
    if (document.getElementById('dx-sprite')) { return; }
    var s = '<svg id="dx-sprite" xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">' +
      Object.keys(ICON).map(function (k) { return '<symbol id="dx-i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + ICON[k] + '</symbol>'; }).join('') + '</svg>';
    document.body.insertAdjacentHTML('afterbegin', s);
  }

  /* ---------- Your rank ---------- */
  function rankInner() {
    var m = S.metric, list = DX.board.friends[m], M = metric(m), i = 0;
    while (i < list.length && list[i][0] !== DX.me) { i++; }
    var r = list[i], up = list[i - 1], p = DX.pools[DX.me];
    var stat = m === 'age' ? 'Going since ' + r[1] : fmt(r[1]) + ' ' + (r[1] === 1 ? M.one : M.many) + (m === 'plans' ? ' done' : '');
    var h = esc(p.name) + ' is <mark class="dx-mark">#' + (i + 1) + '</mark> among your friends’ Pools ' + (m === 'age' ? 'by time going' : 'this month');
    var more;
    if (m === 'age') { more = '<p class="dx-fine">It only grows. Nothing to lose here.</p>'; }
    else if (!up) { more = '<p class="dx-fine">Top of your friends’ Pools this month.</p>'; }
    else {
      var goal = up[1] + 1, need = goal - r[1];
      more = '<div class="dx-prog"><span>' + fmt(need) + ' more ' + (need === 1 ? M.one : M.many) + ' to pass ' + esc(DX.pools[up[0]].name) + '</span><span class="dx-prog__n">' + fmt(r[1]) + ' of ' + fmt(goal) + '</span></div>' +
        '<div class="dx-bar" aria-hidden="true"><i style="transform:scaleX(' + (r[1] / goal).toFixed(3) + ')"></i></div>';
    }
    return '<div class="dx-rank__top"><img class="dx-rank__img" src="' + PH[p.photo] + '" alt=""><span class="dx-pill">' + esc(stat) + '</span></div>' +
      '<h2 class="dx-rank__h">' + h + '</h2>' + more;
  }
  function rankHTML() { return '<section class="dx-rank dx-card" data-dx-rank data-from="' + F.rank + '" aria-live="polite">' + rankInner() + '</section>'; }

  /* ---------- Leaderboard: one scope control, one "Ranked by" button ---------- */
  function boardRows(limit) {
    var list = DX.board[S.scope][S.metric], M = metric(S.metric), rows = list.slice(0, limit || list.length);
    return rows.map(function (r, i) {
      var p = DX.pools[r[0]], age = S.metric === 'age', v = age ? months(r[1]) : r[1];
      var tile = p.photo ? '<span class="dx-tile"><img src="' + PH[p.photo] + '" alt=""></span>' : '<span class="dx-tile dx-tile--' + p.colour + '">' + ic(p.icon) + '</span>';
      var unit = age ? (v === 1 ? 'month' : 'months') : (v === 1 ? M.one : M.many);
      return '<div class="dx-lrow' + (p.mine ? ' is-you' : '') + '"' + (p.mine ? ' data-from="' + F.you + '"' : '') + '><span class="dx-rk">' + (i + 1) + '</span>' + tile +
        '<span class="dx-main"><span class="dx-t">' + esc(p.name) + '</span><span class="dx-s">' + esc(age ? 'Going since ' + r[1] : p.sub) + '</span></span>' +
        '<span class="dx-v"><b>' + fmt(v) + '</b><small>' + unit + '</small></span></div>';
    }).join('');
  }
  function boardFoot(limit) {
    var n = DX.board[S.scope][S.metric].length;
    var note = S.scope === 'near' && !limit ? '<p class="dx-lnote">Only Pools that choose to be listed show here, by name and cover. Your Pools aren’t listed.</p>' : '';
    return note + (limit && n > limit ? '<button class="dx-lrow dx-seeall" data-dx-seeall><span>See all ' + n + '</span>' + ic('chev') + '</button>' : '');
  }
  function boardHTML(limit, title) {
    return '<div class="dx-sec"><h2 class="dx-sec__t">' + title + '</h2><div class="dx-seg" role="group" aria-label="Which Pools">' +
      [['friends', 'Friends'], ['near', 'Near you']].map(function (s) { return '<button data-dx-scope="' + s[0] + '" aria-pressed="' + (S.scope === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="dx-sortrow" data-from="' + F.sort + '"><button class="dx-sort" data-dx-sortby aria-haspopup="dialog"><span>Ranked by <b data-dx-sortlabel>' + esc(metric(S.metric).label) + '</b></span>' + K.icon('down') + '</button>' +
      '<button class="dx-info" data-dx-info aria-label="How this ranking works">' + ic('info') + '</button></div>' +
      '<div class="dx-card dx-list" data-from="' + F.board + '"><div class="dx-rows" data-dx-board="' + (limit || 0) + '">' + boardRows(limit) + '</div><div data-dx-foot="' + (limit || 0) + '">' + boardFoot(limit) + '</div></div>';
  }
  function refreshBoards() {
    each(all('[data-dx-board]'), function (b) { b.innerHTML = boardRows(+b.getAttribute('data-dx-board')); });
    each(all('[data-dx-foot]'), function (b) { b.innerHTML = boardFoot(+b.getAttribute('data-dx-foot')); });
    each(all('[data-dx-rank]'), function (r) { r.innerHTML = rankInner(); });
    each(all('[data-dx-sortlabel]'), function (p) { p.textContent = metric(S.metric).label; });
    each(all('[data-dx-scope]'), function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-dx-scope') === S.scope)); });
  }
  function sortSheet() {
    sheet('<h2 class="dx-sheet__h">Rank Pools by</h2><div class="dx-opts">' + DX.metrics.map(function (m) {
      return '<button class="dx-opt" data-dx-metric="' + m.id + '" aria-pressed="' + (S.metric === m.id) + '"><span class="dx-main"><span class="dx-t">' + esc(m.label) + '</span><span class="dx-s dx-s--wrap">' + esc(m.how) + '</span></span>' +
        '<span class="dx-opt__ck">' + K.icon('check') + '</span></button>';
    }).join('') + '</div>');
  }
  function infoSheet() {
    var M = metric(S.metric);
    sheet('<h2 class="dx-sheet__h">' + esc(M.label) + '</h2><p class="dx-sheet__p">' + esc(M.how) + '</p>' +
      '<p class="dx-sheet__p">Ranks never show money. Only Pools that choose to be listed show near you.</p>' +
      '<button class="dx-btn dx-btn--soft dx-btn--block" data-dx-close-sheet>Got it</button>');
  }

  /* ---------- Map: a calm flat neighbourhood map, drawn here. Pins are places with open plans, as vibe glyphs. ---------- */
  function svgHTML(sfx) {
    var cas = '', fil = '';
    ROADS.forEach(function (r) {
      var hw = r[2] ? ' class="dx-m-hw"' : '';
      cas += '<path d="' + r[0] + '" stroke-width="' + (r[1] + 2.5) + '"' + hw + '/>';
      fil += '<path d="' + r[0] + '" stroke-width="' + r[1] + '"' + hw + '/>';
    });
    return '<svg class="dx-msvg" id="dx-msvg-' + sfx + '" viewBox="0 0 600 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect class="dx-m-land" x="-600" y="-600" width="1900" height="2000"/>' +
      '<path class="dx-m-park" d="M32 50 C32 40 40 34 52 34 L226 30 C238 30 246 38 246 50 L250 188 C250 200 242 208 230 208 L48 214 C36 214 28 206 28 194 Z"/>' +
      '<rect class="dx-m-park" x="136" y="378" width="262" height="50" rx="12"/>' +
      '<rect class="dx-m-park" x="112" y="776" width="74" height="60" rx="10"/><rect class="dx-m-park" x="430" y="-120" width="60" height="44" rx="9"/>' +
      '<path class="dx-m-drive" stroke-width="3" d="M44 192 C70 150 118 98 232 80"/>' +
      '<path class="dx-m-drive" stroke-width="3" d="M226 380 L226 426 M392 380 L392 426"/>' +
      '<g class="dx-m-case">' + cas + '</g><g class="dx-m-road">' + fil + '</g>' +
      '<path class="dx-m-water" d="M146 160 C154 148 180 148 188 160 C194 172 180 186 164 184 C150 182 140 172 146 160 Z"/>' +
      '<path class="dx-m-water" d="M554 -400 C558 -100 566 40 557 160 C548 280 540 360 549 460 C558 560 586 640 581 760 C577 860 590 1000 596 1200 L1300 1200 L1300 -400 Z"/>' +
      '</svg>';
  }
  function pinsHTML(only, inert) {
    return visible().filter(function (o) { return !only || o.id === only; }).map(function (o) {
      var at = ' data-dx-vibe="' + o.vibe + '" data-dx-x="' + o.x + '" data-dx-y="' + o.y + '"';
      return inert ? '<span class="dx-pin"' + at + '>' + gl(o.vibe) + '</span>'
        : '<button class="dx-pin" data-dx-pin="' + o.id + '"' + at + ' aria-label="' + esc(o.title + ', ' + o.place + ', ' + o.short) + '">' + gl(o.vibe) + '</button>';
    }).join('');
  }
  function labelsHTML() {
    return DX.labels.map(function (l) { return '<span class="dx-lab dx-lab--' + l[3] + '" data-dx-x="' + l[1] + '" data-dx-y="' + l[2] + '">' + esc(l[0]) + '</span>'; }).join('');
  }
  function mapHTML(kind, only) {
    S.n += 1;
    var o = only ? find(only) : null, inert = kind === 'mini' || kind === 'cover';
    return '<div class="dx-map dx-map--' + kind + '" data-dx-kind="' + kind + '"' + (o ? ' data-dx-fx="' + o.x + '" data-dx-fy="' + o.y + '"' : '') +
      (inert ? ' aria-hidden="true"' : ' role="group" aria-label="Map of places with open plans near you"') + ' data-from="' + F.base + '">' +
      '<div class="dx-world">' + svgHTML(S.n) + labelsHTML() + '<div data-from="' + F.pins + '">' + pinsHTML(only, inert) + '</div></div>' +
      (inert ? '' : '<div class="dx-pcard" hidden data-from="' + F.card + '"></div>') + '</div>';
  }
  function vibeBtn(float) {
    var v = S.vibe;
    return '<button class="dx-sort' + (float ? ' dx-sort--float' : '') + '" data-dx-vibes aria-haspopup="dialog" data-from="' + F.sort + '">' + (v ? gl(v) : ic('map')) +
      '<span data-dx-vibelabel>' + (v ? esc(vibeLabel(v)) : 'All vibes') + '</span>' + K.icon('down') + '</button>';
  }
  function vibeSheet() {
    var list = [['', 'All vibes']].concat(DX.vibes);
    sheet('<h2 class="dx-sheet__h">Show plans for</h2><div class="dx-opts">' + list.map(function (x) {
      return '<button class="dx-opt dx-opt--row" data-dx-vibe-pick="' + x[0] + '" aria-pressed="' + (S.vibe === x[0]) + '"><span class="dx-opt__ic">' + (x[0] ? gl(x[0]) : ic('map')) + '</span>' +
        '<span class="dx-main"><span class="dx-t">' + esc(x[1]) + '</span></span><span class="dx-opt__ck">' + K.icon('check') + '</span></button>';
    }).join('') + '</div>');
  }
  function insets(m) {
    if (m.kind === 'cover') { return { t: 40, b: 60, l: 20, r: 20 }; }
    if (m.kind === 'mini') { return { t: 10, b: 10, l: 12, r: 12 }; }
    if (m.kind !== 'layer') { return { t: 18, b: 18, l: 16, r: 16 }; }
    var L = m.el.closest('.dx-layer'), fl = L && L.querySelector('.dx-mfloat'), top = m.el.getBoundingClientRect().top;
    var t = fl ? fl.getBoundingClientRect().bottom - top + 14 : 130;
    return { t: Math.max(70, t), b: 104, l: 22, r: 22 };
  }
  function layoutMap(m) {
    var W = m.el.clientWidth, H = m.el.clientHeight;
    if (!W || !H) { return; }
    var n = insets(m), aw = W - n.l - n.r, ah = H - n.t - n.b, b = BOUNDS;
    if (m.focus) { b = { x0: m.focus[0] - 210, x1: m.focus[0] + 210, y0: m.focus[1] - 150, y1: m.focus[1] + 150 }; }
    if (m.kind === 'mini') { b = { x0: 40, x1: 560, y0: 66, y1: 270 }; }
    var s = Math.min(aw / (b.x1 - b.x0), ah / (b.y1 - b.y0));
    var vx = (b.x0 + b.x1) / 2 - (n.l + aw / 2) / s, vy = (b.y0 + b.y1) / 2 - (n.t + ah / 2) / s;
    m.svg.setAttribute('viewBox', vx.toFixed(1) + ' ' + vy.toFixed(1) + ' ' + (W / s).toFixed(1) + ' ' + (H / s).toFixed(1));
    m.svg.setAttribute('preserveAspectRatio', 'none');
    each(m.el.querySelectorAll('[data-dx-x]'), function (e) {
      e.style.left = ((+e.getAttribute('data-dx-x') - vx) * s).toFixed(1) + 'px';
      e.style.top = ((+e.getAttribute('data-dx-y') - vy) * s).toFixed(1) + 'px';
    });
    m.el.classList.add('is-ready');
    if (m.sel) { pan(m); }
  }
  function initMaps(scope) {
    each(scope.querySelectorAll('.dx-map'), function (el) {
      if (el._dx) { return; }
      var m = { el: el, kind: el.getAttribute('data-dx-kind'), world: el.querySelector('.dx-world'), svg: el.querySelector('svg'), card: el.querySelector('.dx-pcard'), sel: null,
                focus: el.hasAttribute('data-dx-fx') ? [+el.getAttribute('data-dx-fx'), +el.getAttribute('data-dx-fy')] : null };
      el._dx = m; S.maps.push(m);
      if (S.ro) { S.ro.observe(el); }
      layoutMap(m);
    });
  }
  function pruneMaps() {
    S.maps = S.maps.filter(function (m) { if (document.documentElement.contains(m.el)) { return true; } if (S.ro) { S.ro.unobserve(m.el); } return false; });
  }
  function pcardHTML(o) {
    var img = o.photo ? '<img class="dx-pcard__img" src="' + PH[o.photo] + '" alt="">' : '<span class="dx-pcard__ic">' + gl(o.vibe) + '</span>';
    return img + '<span class="dx-main"><span class="dx-t">' + esc(o.title) + '</span><span class="dx-s">' + esc(o.short + ' · ' + crowd(o).length + ' going') + '</span></span>' +
      '<button class="dx-btn dx-btn--ink dx-btn--s" data-dx-open="' + o.id + '">See plan</button>';
  }
  function select(m, id) {
    var o = find(id); if (!o || !m.card) { return; }
    m.sel = id;
    each(m.el.querySelectorAll('.dx-pin'), function (p) { p.classList.toggle('is-sel', p.getAttribute('data-dx-pin') === id); });
    var c = m.card; clearTimeout(c._h); c.innerHTML = pcardHTML(o); c.hidden = false;
    if (S.still) { c.classList.add('is-on'); } else { c.getBoundingClientRect(); requestAnimationFrame(function () { c.classList.add('is-on'); }); }
    var L = m.el.closest('.dx-layer'); if (L) { L.classList.add('has-sel'); }
    pan(m);
  }
  function deselect(m) {
    if (!m || !m.sel) { return; }
    m.sel = null;
    each(m.el.querySelectorAll('.dx-pin.is-sel'), function (p) { p.classList.remove('is-sel'); });
    var c = m.card; c.classList.remove('is-on'); c._h = setTimeout(function () { if (!m.sel) { c.hidden = true; } }, S.still ? 0 : 240);
    m.world.style.transform = '';
    var L = m.el.closest('.dx-layer'); if (L) { L.classList.remove('has-sel'); }
  }
  function pan(m) {
    var p = m.el.querySelector('.dx-pin[data-dx-pin="' + m.sel + '"]'); if (!p) { return; }
    var top = parseFloat(p.style.top), H = m.el.clientHeight, ch = m.card.offsetHeight || 78;
    var cb = m.kind === 'layer' ? H - m.card.getBoundingClientRect().bottom + m.el.getBoundingClientRect().top : 10;
    var d = Math.max(0, top - (H - cb - ch - 40));
    m.world.style.transform = d ? 'translateY(' + (-Math.round(d)) + 'px)' : '';
  }

  /* ---------- Open pools list and the vibe filter ---------- */
  function orowHTML(o) {
    var thumb = o.photo ? '<img class="dx-thumb" src="' + PH[o.photo] + '" alt="">' : '<span class="dx-thumb">' + gl(o.vibe) + '</span>';
    var end = o.mine ? '<span class="dx-tag dx-tag--you dx-tag--s">Hosting</span>' : (S.asked[o.id] ? '<span class="dx-tag dx-tag--s">Asked</span>' : '<span class="dx-going">' + crowd(o).length + ' going</span>');
    return '<button class="dx-orow" data-dx-open="' + o.id + '" data-dx-vibe="' + o.vibe + '">' + thumb +
      '<span class="dx-main"><span class="dx-t">' + esc(o.title) + '</span><span class="dx-s">' + esc(o.short + ' · ' + o.area) + '</span></span>' + end + '</button>';
  }
  function openListHTML(filtered) {
    return '<div class="dx-card dx-list"' + (filtered ? '' : ' data-dx-nofilter') + '><div class="dx-rows">' + visible().map(orowHTML).join('') + '</div><p class="dx-empty" data-dx-empty hidden></p></div>';
  }
  function applyFilter() {
    var v = S.vibe, on = function (x) { return !v || x === v; };
    each(all('[data-dx-vibes]'), function (b) { b.outerHTML = vibeBtn(b.classList.contains('dx-sort--float')); });
    each(all('.dx-pin'), function (p) { p.classList.toggle('is-off', !on(p.getAttribute('data-dx-vibe'))); });
    each(all('.dx-orow'), function (r) { r.hidden = !r.closest('[data-dx-nofilter]') && !on(r.getAttribute('data-dx-vibe')); });
    each(all('[data-dx-empty]'), function (e) {
      var shown = e.parentNode.querySelectorAll('.dx-orow:not([hidden])').length;
      e.hidden = shown > 0; e.textContent = 'No open ' + (v ? vibeLabel(v) + ' ' : '') + 'plans nearby yet. Start one and people can ask to join.';
    });
    each(all('[data-dx-count]'), function (e) { e.textContent = visible().filter(function (o) { return on(o.vibe); }).length + ' this week'; });
    S.maps.forEach(function (m) { if (m.sel) { var o = find(m.sel); if (!o || !on(o.vibe)) { deselect(m); } } });
  }

  /* ---------- Views ---------- */
  function nearCardHTML() {
    var list = visible().filter(function (o) { return !o.mine; }), areas = [];
    list.forEach(function (o) { if (areas.indexOf(o.area) < 0) { areas.push(o.area); } });
    return '<button class="dx-ncard dx-card" data-dx-expand aria-label="Open the map of plans near you">' + mapHTML('mini') +
      '<span class="dx-ncard__row"><span class="dx-main"><span class="dx-t">' + list.length + ' plans near you this week</span>' +
      '<span class="dx-s">' + esc(areas.slice(0, 2).join(', ') + ' and more') + '</span></span><span class="dx-ncard__go">' + ic('chev') + '</span></span></button>';
  }
  function openSecHTML(filtered) {
    return '<div class="dx-sec"><h2 class="dx-sec__t">Open Pools</h2><span class="dx-sec__r"' + (filtered ? ' data-dx-count' : '') + '>' + visible().length + ' this week</span></div>' +
      '<p class="dx-rule dx-rule--inline">' + K.icon('lock') + DX.line + '</p>' + openListHTML(filtered) +
      '<button class="dx-btn dx-btn--ink dx-btn--block dx-startbtn" data-dx-start>' + K.icon('plus') + 'Start an open Pool</button>';
  }
  function viewHTML() {
    var ex = '<p class="dx-ex">' + DX.note + '</p>';
    if (S.view === 'near') {
      return '<div class="dx-scroll" style="--dx-pt:' + S.padTop + '"><div class="dx-page"><div class="dx-sortrow dx-sortrow--top">' + vibeBtn() + '</div>' +
        mapHTML('near') + openSecHTML(true) + ex + '</div></div>';
    }
    if (S.view === 'ranks') { return '<div class="dx-scroll" style="--dx-pt:' + S.padTop + '"><div class="dx-page">' + rankHTML() + boardHTML(0, 'Leaderboard') + ex + '</div></div>'; }
    return '<header class="dx-top"><span class="dx-top__t">Discover</span></header>' +
      '<div class="dx-scroll dx-scroll--root"><div class="dx-page">' +
      '<div class="dx-head"><h1 class="k-title">Discover</h1></div>' +
      rankHTML() + boardHTML(3, 'Top Pools') +
      '<div class="dx-sec"><h2 class="dx-sec__t dx-sec__t--mark">Near you</h2></div>' + nearCardHTML() +
      openSecHTML(false) + ex + '</div></div>';
  }
  function render() {
    var sc = S.root.querySelector('.dx-scroll'), y = sc ? sc.scrollTop : 0;
    S.root.innerHTML = viewHTML();
    pruneMaps(); initMaps(S.root);
    sc = S.root.querySelector('.dx-scroll');
    if (sc) { sc.scrollTop = y; sc.addEventListener('scroll', onScroll, { passive: true }); }
    onScroll(); applyFilter();
  }
  function onScroll() {
    if (!S || S.view !== 'all') { return; }
    var sc = S.root.querySelector('.dx-scroll'); S.root.classList.toggle('is-scrolled', !!sc && sc.scrollTop > 44);
  }

  /* ---------- Pushed layers ---------- */
  var NAMES = { all: 'Discover', near: 'Near you', ranks: 'Ranks' };
  var SCREEN = { open: 'dx-open', start: 'dx-start', ranks: 'dx-ranks', map: 'dx-map' };
  function base() { return S.opts.base || (S.view === 'near' ? 'dx-map' : S.view === 'ranks' ? 'dx-ranks' : 'discover'); }
  function at(name) { if (S.opts.at) { try { S.opts.at(name); } catch (e) { /* the core may not track screens */ } } }
  function tabbar(show) { if (S.opts.tabbar) { try { S.opts.tabbar(show); } catch (e) { /* ignore */ } } }
  function top() { return S.layers[S.layers.length - 1] || null; }
  function topbar(back, clear, title) {
    return '<div class="dx-ltop' + (clear ? ' dx-ltop--clear' : '') + '"><button class="dx-back" data-dx-back>' + K.icon('back') + '<span>' + esc(back) + '</span></button>' +
      (title ? '<span class="dx-ltop__t">' + esc(title) + '</span>' : '') + '<span class="dx-exchip">Example</span></div>';
  }
  function layerHTML(L) {
    if (L.type === 'open') { return openHTML(find(L.arg), L.back); }
    if (L.type === 'start') { return startHTML(L.back); }
    if (L.type === 'ranks') {
      return topbar(L.back, false, 'Ranks') + '<div class="dx-lscroll dx-lscroll--top dx-lscroll--plain"><div class="dx-page">' + rankHTML() + boardHTML(0, 'Leaderboard') + '<p class="dx-ex">' + DX.note + '</p></div></div>';
    }
    return '<div data-from="' + F.full + '">' + mapHTML('layer') + '</div>' + topbar(L.back, true) +
      '<div class="dx-mfloat">' + vibeBtn(true) + '</div>' +
      '<div class="dx-act"><button class="dx-btn dx-btn--ink dx-btn--block" data-dx-start>' + K.icon('plus') + 'Start an open Pool</button></div>';
  }
  function push(type, arg, now) {
    var prev = top();
    var L = { type: type, arg: arg, el: document.createElement('section'), back: prev ? (prev.type === 'map' ? 'Map' : prev.type === 'ranks' ? 'Ranks' : 'Back') : NAMES[S.view] };
    L.el.className = 'dx-layer dx-layer--' + type + (S.still ? ' dx-still' : '');
    L.el.setAttribute('role', 'region');
    L.el.setAttribute('aria-label', type === 'open' ? find(arg).title : type === 'start' ? 'Start an open Pool' : type === 'ranks' ? 'Ranks' : 'Map');
    S.layers.push(L);
    L.el.innerHTML = layerHTML(L);
    S.app.appendChild(L.el);
    L.el.addEventListener('click', onClick);
    L.el.addEventListener('input', onInput);
    L.el.addEventListener('change', onInput);
    if (S.layers.length === 1) { tabbar(false); }
    if (now || S.still) { L.el.classList.add('is-in'); } else { L.el.getBoundingClientRect(); requestAnimationFrame(function () { L.el.classList.add('is-in'); }); }
    initMaps(L.el); applyFilter(); watchTop(L);
    at(SCREEN[type]);
    return L;
  }
  function pop(now) {
    var L = S.layers.pop(); if (!L) { return; }
    var el = L.el;
    if (now || S.still) { el.remove(); } else { el.classList.remove('is-in'); later(function () { el.remove(); }, 400); }
    pruneMaps();
    if (!S.layers.length) { tabbar(true); }
    at(top() ? SCREEN[top().type] : base());
  }
  function watchTop(L) {
    var sc = L.el.querySelector('.dx-lscroll'), bar = L.el.querySelector('.dx-ltop--clear');
    if (!sc || !bar) { return; }
    var cv = L.el.querySelector('.dx-cover'), fn = function () { bar.classList.toggle('is-solid', sc.scrollTop > (cv ? cv.offsetHeight - 90 : 10)); };
    sc.addEventListener('scroll', fn, { passive: true }); fn();
  }
  function refreshLayer(L) {
    var sc = L.el.querySelector('.dx-lscroll'), y = sc ? sc.scrollTop : 0;
    L.el.innerHTML = layerHTML(L);
    sc = L.el.querySelector('.dx-lscroll'); if (sc) { sc.scrollTop = y; }
    pruneMaps(); initMaps(L.el); applyFilter(); watchTop(L);
  }
  function refreshOpen(id) { S.layers.forEach(function (L) { if (L.type === 'open' && L.arg === id) { refreshLayer(L); } }); }

  /* ---------- Open pool page ---------- */
  function fact(icon, t, s, extra) {
    return '<li class="dx-fact"><span class="dx-fact__ic">' + ic(icon) + '</span><span class="dx-main"><span class="dx-t">' + esc(t) + '</span>' +
      (s ? '<span class="dx-s">' + esc(s) + '</span>' : '') + (extra || '') + '</span></li>';
  }
  function actHTML(o) {
    if (o.mine) {
      if (o.invited) { return '<div class="dx-sent" role="status"><span class="dx-sent__ic">' + K.icon('check') + '</span><p>Invites sent. Each person chooses if they join.</p></div>'; }
      if ((o.others || []).length) { return '<p class="dx-act__note">Clicked with the group? Keep it going.</p><button class="dx-btn dx-btn--sun dx-btn--block" data-dx-private>Start a private Pool with them</button>'; }
      return '<p class="dx-act__note">Let people in, then you can start a private Pool with them.</p>';
    }
    if (S.asked[o.id]) {
      return '<div class="dx-sent" role="status"><span class="dx-sent__ic">' + K.icon('check') + '</span><p>Request sent. The host will let you know.</p>' +
        '<button class="dx-quiet" data-dx-unask="' + o.id + '">Cancel</button></div>';
    }
    return '<p class="dx-act__note" data-from="' + F.approve + '">The host approves everyone who joins.</p><button class="dx-btn dx-btn--sun dx-btn--block" data-dx-ask="' + o.id + '">Ask to join</button>';
  }
  function hostPart(o) {
    if (!o.mine) {
      return '<div class="dx-host">' + mono(o.host[0], 'dx-av--l') + '<span class="dx-main"><span class="dx-t">Hosted by ' + esc(o.host[0]) + '</span><span class="dx-s">' + esc(o.host[1]) + '</span></span></div>';
    }
    var req = o.requests || [];
    return '<h2 class="dx-subh">' + (req.length ? req.length + ' asked to join' : 'No one has asked yet') + '</h2>' +
      (req.length ? '<div class="dx-reqs">' + req.map(function (n) {
        return '<div class="dx-req">' + mono(n, 'dx-av--l') + '<span class="dx-main"><span class="dx-t">' + esc(n) + '</span><span class="dx-s">Wants to join</span></span>' +
          '<button class="dx-quiet" data-dx-decline="' + esc(n) + '">Not now</button><button class="dx-btn dx-btn--ink dx-btn--s" data-dx-approve="' + esc(n) + '">Let in</button></div>';
      }).join('') + '</div>' : '<p class="dx-fine">People nearby can ask to join. You choose who’s in.</p>');
  }
  function openHTML(o, back) {
    var n = crowd(o).length, left = Math.max(0, o.max - n);
    var cover = o.photo ? '<img src="' + PH[o.photo] + '" alt="">' : mapHTML('cover', o.id);
    return topbar(back, true) +
      '<div class="dx-lscroll" data-from="' + F.page + '"><div class="dx-cover">' + cover + '</div><div class="dx-opage">' +
      '<div class="dx-tags"><span class="dx-tag">' + gl(o.vibe) + esc(vibeLabel(o.vibe)) + '</span><span class="dx-tag">18+</span>' + (o.mine ? '<span class="dx-tag dx-tag--you">You’re hosting</span>' : '') + '</div>' +
      '<h1 class="dx-otitle">' + esc(o.title) + '</h1>' +
      '<p class="dx-rule dx-rule--title">' + K.icon('lock') + DX.line + '</p>' +
      '<p class="dx-oplan">' + esc(o.plan) + '</p>' +
      '<ul class="dx-facts">' +
        fact('cal', o.day + ' · ' + o.time, o.length) +
        fact('pin', o.place, o.mine ? 'Exact spot goes only to people you let in' : o.area + ' · exact spot shared once you’re in') +
        fact('people', n + ' going · ' + left + ' spot' + (left === 1 ? '' : 's') + ' left', friendLine(o), '<span data-from="' + F.faces + '">' + stack(crowd(o), 6, 'dx-av--m') + '</span>') +
      '</ul>' + hostPart(o) +
      '<p class="dx-fine dx-chatline">' + (o.mine ? 'The group chat is open to everyone you let in.' : 'The group chat opens once the host lets you in.') + '</p>' +
      '<div class="dx-safety"><button data-dx-report="' + o.id + '">' + ic('flag') + 'Report</button><button data-dx-block="' + o.id + '">' + ic('block') + 'Block</button></div>' +
      '<p class="dx-ex">' + DX.note + '</p></div></div>' +
      '<div class="dx-act">' + actHTML(o) + '</div>';
  }

  /* ---------- Start an open pool ---------- */
  function fchips(key, list, cur, withIcon) {
    return '<div class="dx-chips dx-chips--wrap" role="group">' + list.map(function (x) {
      return '<button class="dx-chip" data-dx-f="' + key + '" data-dx-v="' + esc(x[0]) + '" aria-pressed="' + (cur === x[0]) + '">' + (withIcon ? gl(x[0]) : '') + esc(x[1]) + '</button>';
    }).join('') + '</div>';
  }
  function startHTML(back) {
    var f = S.form, id = 'dx-f' + S.n;
    return topbar(back, false) +
      '<div class="dx-lscroll dx-lscroll--top"><div class="dx-page" data-from="' + F.form + '">' +
      '<h1 class="dx-otitle">Start an open Pool</h1><p class="dx-oplan">Post a plan. People nearby ask to join, and you choose who’s in.</p>' +
      '<p class="dx-rule dx-rule--title">' + K.icon('lock') + DX.line + '</p>' +
      '<div class="dx-field"><span class="dx-label">Vibe</span><span data-from="' + F.chips + '">' + fchips('vibe', DX.vibes, f.vibe, true) + '</span></div>' +
      '<div class="dx-field"><label class="dx-label" for="' + id + 'p">Plan</label><input class="dx-input" id="' + id + 'p" data-dx-plan maxlength="48" autocomplete="off" placeholder="Pickup run at the courts" value="' + esc(f.plan) + '"></div>' +
      '<div class="dx-field"><span class="dx-label">Where</span>' + fchips('area', Object.keys(DX.areas).map(function (a) { return [a, a]; }), f.area) +
        '<p class="dx-hint">Area only. The exact spot goes to people you let in.</p></div>' +
      '<div class="dx-field"><span class="dx-label">When</span>' + fchips('day', DX.days, f.day) +
        '<div class="dx-selectw"><select class="dx-select" data-dx-time aria-label="Time">' + DX.times.map(function (t) { return '<option' + (t === f.time ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>' + K.icon('down') + '</div></div>' +
      '<div class="dx-field"><span class="dx-label">How many people</span><div class="dx-step"><button data-dx-size="-1" aria-label="Fewer people">' + ic('minus') + '</button><output data-dx-sizev>' + f.size + '</output>' +
        '<button data-dx-size="1" aria-label="More people">' + K.icon('plus') + '</button><span>including you</span></div></div>' +
      '<p class="dx-fine dx-chatline">Open Pools are 18+. You approve everyone who asks.</p>' +
      '<p class="dx-ex">' + DX.note + '</p></div></div>' +
      '<div class="dx-act"><button class="dx-btn dx-btn--sun dx-btn--block" data-dx-post>Post</button></div>';
  }
  function post(L) {
    var f = S.form, miss = !f.vibe ? 'Pick a vibe first' : !f.plan.trim() ? 'Add the plan' : !f.area ? 'Pick where' : '';
    if (miss) { toast(miss); var inp = L.el.querySelector('[data-dx-plan]'); if (miss === 'Add the plan' && inp) { inp.focus(); } return; }
    var d = DX.days.filter(function (x) { return x[0] === f.day; })[0] || DX.days[0], xy = DX.areas[f.area];
    S.made += 1;
    var o = { id: 'new' + S.made, vibe: f.vibe, title: f.plan.trim(), plan: 'Posted by you just now.', place: f.area, area: f.area, day: d[2], time: f.time,
      short: d[3] + ' ' + f.time, length: 'Up to ' + f.size + ' people', photo: null, mine: true, fresh: true,
      friends: [], others: [], requests: [], max: f.size, x: xy[0] + (S.made - 1) * 14, y: xy[1] };
    DX.open.unshift(o);
    S.form = { vibe: '', plan: '', area: '', day: 'Tomorrow', time: '7 pm', size: 6 };
    S.layers.splice(S.layers.indexOf(L), 1); L.el.remove();
    render();
    S.layers.forEach(function (x) { if (x.type === 'map') { refreshLayer(x); } });
    push('open', o.id, true);
    toast('Posted. People nearby can ask to join.');
    if (!S.still) {
      later(function () {
        if (!S || !find(o.id)) { return; }
        o.requests.push('Ama'); refreshOpen(o.id); toast('Ama asked to join');
      }, 2800);
    }
  }

  /* ---------- One sheet at a time, over everything (tab bar included) ---------- */
  function sheet(html, L) {
    closeSheet(true);
    var w = document.createElement('div');
    w.className = 'dx-sheetwrap' + (S.still ? ' dx-still' : '');
    w.innerHTML = '<div class="dx-scrim" data-dx-close-sheet></div><div class="dx-sheet" role="dialog" aria-modal="true"><div class="dx-grab"></div>' + html + '</div>';
    S.app.appendChild(w); S.sheet = { el: w, layer: L || null };
    w.addEventListener('click', onClick);
    var sc = w.firstChild, sh = w.lastChild;
    if (S.still) { sc.classList.add('is-on'); sh.classList.add('is-on'); } else { sh.getBoundingClientRect(); requestAnimationFrame(function () { sc.classList.add('is-on'); sh.classList.add('is-on'); }); }
  }
  function closeSheet(now) {
    if (!S.sheet) { return; }
    var w = S.sheet.el; S.sheet = null;
    if (now || S.still) { w.remove(); return; }
    w.firstChild.classList.remove('is-on'); w.lastChild.classList.remove('is-on');
    setTimeout(function () { w.remove(); }, 360);
  }
  function names(list) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }

  /* ---------- Events ---------- */
  function all(sel) {
    var out = [];
    if (S.root) { each(S.root.querySelectorAll(sel), function (e) { out.push(e); }); }
    S.layers.forEach(function (L) { each(L.el.querySelectorAll(sel), function (e) { out.push(e); }); });
    if (S.sheet) { each(S.sheet.el.querySelectorAll(sel), function (e) { out.push(e); }); }
    return out;
  }
  function layerOf(el) {
    if (S.sheet && S.sheet.el.contains(el)) { return S.sheet.layer; }
    for (var i = 0; i < S.layers.length; i++) { if (S.layers[i].el.contains(el)) { return S.layers[i]; } }
    return null;
  }
  function onInput(e) {
    var t = e.target;
    if (t.hasAttribute('data-dx-plan')) { S.form.plan = t.value; }
    else if (t.hasAttribute('data-dx-time')) { S.form.time = t.value; }
  }
  function onClick(e) {
    if (!S) { return; }
    var L = layerOf(e.target);
    if (e.target.hasAttribute && e.target.hasAttribute('data-dx-close-sheet')) { closeSheet(); return; }
    var t = e.target.closest('button');
    var mapEl = e.target.closest('.dx-map--page, .dx-map--near, .dx-map--layer');
    if (mapEl && !t && e.target.closest('.dx-pcard') && mapEl._dx.sel) { push('open', mapEl._dx.sel); return; }
    if (mapEl && (!t || !mapEl.contains(t))) { deselect(mapEl._dx); return; }
    if (!t) { return; }
    var a = function (n) { return t.getAttribute(n); };
    var o;
    if (a('data-dx-pin')) {
      var m = mapEl._dx;
      if (m.sel === a('data-dx-pin')) { push('open', a('data-dx-pin')); } else { select(m, a('data-dx-pin')); }
    }
    else if (a('data-dx-open')) { push('open', a('data-dx-open')); }
    else if (t.hasAttribute('data-dx-back')) { pop(); }
    else if (t.hasAttribute('data-dx-start')) { push('start'); }
    else if (t.hasAttribute('data-dx-expand')) { push('map'); }
    else if (t.hasAttribute('data-dx-seeall')) { push('ranks'); }
    else if (t.hasAttribute('data-dx-sortby')) { sortSheet(); }
    else if (t.hasAttribute('data-dx-info')) { infoSheet(); }
    else if (t.hasAttribute('data-dx-vibes')) { vibeSheet(); }
    else if (a('data-dx-metric')) { S.metric = a('data-dx-metric'); closeSheet(); refreshBoards(); }
    else if (t.hasAttribute('data-dx-vibe-pick')) { S.vibe = a('data-dx-vibe-pick'); closeSheet(); applyFilter(); }
    else if (a('data-dx-scope')) { S.scope = a('data-dx-scope'); refreshBoards(); }
    else if (a('data-dx-ask')) { S.asked[a('data-dx-ask')] = true; store(); refreshOpen(a('data-dx-ask')); render(); }
    else if (a('data-dx-unask')) { delete S.asked[a('data-dx-unask')]; store(); refreshOpen(a('data-dx-unask')); render(); toast('Request cancelled'); }
    else if (a('data-dx-approve') && L) {
      o = find(L.arg); o.requests = o.requests.filter(function (n) { return n !== a('data-dx-approve'); }); o.others.push(a('data-dx-approve'));
      refreshLayer(L); toast(a('data-dx-approve') + ' is in');
    }
    else if (a('data-dx-decline') && L) { o = find(L.arg); o.requests = o.requests.filter(function (n) { return n !== a('data-dx-decline'); }); refreshLayer(L); }
    else if (t.hasAttribute('data-dx-private') && L) {
      o = find(L.arg);
      sheet('<h2 class="dx-sheet__h">Start a private Pool with ' + esc(names(o.others)) + '?</h2>' + stack(o.others.map(function (n) { return { m: n }; }), 6, 'dx-av--m') +
        '<p class="dx-sheet__p">Each person gets an invite and chooses if they join. Money only moves inside private Pools, never in open Pools.</p>' +
        '<button class="dx-btn dx-btn--sun dx-btn--block" data-dx-invite>Send invites</button><button class="dx-btn dx-btn--soft dx-btn--block" data-dx-close-sheet>Not now</button>', L);
    }
    else if (t.hasAttribute('data-dx-invite') && L) { o = find(L.arg); o.invited = true; closeSheet(); later(function () { refreshLayer(L); }, S.still ? 0 : 300); toast('Invites sent'); }
    else if (t.hasAttribute('data-dx-close-sheet')) { closeSheet(); }
    else if (a('data-dx-report')) { toast('Thanks for telling us. We’ll take a look.'); }
    else if (a('data-dx-block')) {
      o = find(a('data-dx-block'));
      if (o.mine) { toast('Tap Not now to keep someone out. Blocking people is coming.'); return; }
      S.blocked[o.id] = true; toast('Blocked. You won’t see ' + o.host[0] + '’s plans.');
      pop(); render(); S.layers.forEach(function (x) { if (x.type === 'map') { refreshLayer(x); } });
    }
    else if (a('data-dx-f') && L) {
      var key = a('data-dx-f'), v = a('data-dx-v'); S.form[key] = S.form[key] === v && key !== 'day' ? '' : v;
      each(L.el.querySelectorAll('[data-dx-f="' + key + '"]'), function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-dx-v') === S.form[key])); });
    }
    else if (a('data-dx-size') && L) {
      S.form.size = Math.max(2, Math.min(20, S.form.size + +a('data-dx-size')));
      L.el.querySelector('[data-dx-sizev]').textContent = S.form.size;
    }
    else if (t.hasAttribute('data-dx-post') && L) { post(L); }
  }

  /* ---------- Mount ---------- */
  function mount(el, opts) {
    if (S) { unmount(); }
    K = window.K; opts = opts || {};
    sprite();
    var view = opts.view === 'near' || opts.view === 'ranks' ? opts.view : 'all';
    var deep = opts.deep || '';
    S = { el: el, opts: opts, view: view, app: opts.app || el.closest('.k-app') || document.body, padTop: opts.padTop || '16px',
          still: !!(K && K.still) || /[?&]still=1/.test(location.search), layers: [], maps: [], timers: [], n: 0, made: 0, sheet: null,
          metric: 'plans', scope: 'friends', vibe: '', blocked: {}, asked: {}, form: { vibe: '', plan: '', area: '', day: 'Tomorrow', time: '7 pm', size: 6 } };
    S.asked = store(true);
    el.innerHTML = '<div class="dx-root' + (S.still ? ' dx-still' : '') + '" data-view="' + view + '"></div>';
    S.root = el.firstChild;
    S.root.addEventListener('click', onClick);
    if (window.ResizeObserver) { S.ro = new ResizeObserver(function (en) { en.forEach(function (x) { if (x.target._dx) { layoutMap(x.target._dx); } }); }); }
    S.onResize = function () { S.maps.forEach(layoutMap); };
    window.addEventListener('resize', S.onResize);
    render();
    if (deep === 'dx-open') { push('open', 'court', true); }
    else if (deep === 'dx-start') { push('start', null, true); }
    else if (deep === 'dx-ranks' && view === 'all') { push('ranks', null, true); }
    else if (deep === 'dx-map' && view === 'all') { push('map', null, true); }
  }
  function unmount() {
    if (!S) { return; }
    S.timers.forEach(clearTimeout);
    closeSheet(true);
    var had = S.layers.length;
    S.layers.forEach(function (L) { L.el.remove(); });
    S.layers = [];
    if (had) { tabbar(true); }
    if (S.ro) { S.ro.disconnect(); }
    window.removeEventListener('resize', S.onResize);
    S.root.removeEventListener('click', onClick);
    S.el.replaceChildren(); /* r13c2: Modern Web Guidance · js (replace-children-innerhtml) */
    S = null;
  }

  /* R17: the open Pool page's small map crop and the radar's pin without a photo use the same map art */
  window.R8Discover = { mount: mount, unmount: unmount, svg: svgHTML, push: function (t, a, now) { return S ? push(t, a, now) : null; }, pop: function (now) { if (S) { pop(now); } }, state: function () { return S; } };
})();
