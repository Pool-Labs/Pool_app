/* Pool · Round 20d · Never empty, opening Pool, the notification in the Pool's colour (30 Dec 2026). On top of r20c.js.
     1 · START     a new person's tabs, matched to R19's "What do you share money for?" (&new=1&s=home&picks=trips,nights&d=moments|inbox|discover)
                   Moments: &start=1 your photos start it (prints on the water, the iPhone's own photo picker) · &start=2 the feed is already there
                   (examples, pushed away by your first moment). &on=next shows what comes after. Messages: ready messages. Discover: three to start.
     2 · OPENING   &d=open (&net=ok|slow|first|before): a phone's Home Screen, tap Pool, the last thing you saw with its water resting, then it wakes
     3 · LIQUID    &c=lock: press and hold a money notification and it opens on the Pool's own water (&hold=spend|add opens it) · &live=1 the plan
                   tonight as a Live Activity
   Honest by rule: an example says Example, never names a friend, never counts anywhere. The water engine is R12's (KT.Fluid), sheets are R20's.
   Names, contacts, photos, places and amounts are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var DD = qs.get('d') || '', NEW = qs.get('new') === '1' && qs.get('path') !== 'invited', START = qs.get('start') === '2' ? '2' : '1', NEXT = qs.get('on') === 'next', NET = qs.get('net') || 'ok', LIVE = qs.get('live') === '1', HOLD = qs.get('hold') || '';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function sec(n) { return document.getElementById('s-' + n); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var X, S, D, Q, KT, R18, esc, hap, wait, tween, calm = false, still = qs.get('still') === '1', ready = false, LOG = [];
  function log(k) { LOG.push(k); if (LOG.length > 400) { LOG.shift(); } }
  /* a link that lands on a tab of a new person's app: nothing of the old one shows first */
  if ((NEW && DD) || DD === 'open') { html.classList.add('d-wait'); }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R20 || !window.R20.kit || !window.R12 || !window.R18 || !window.R19 || !window.C20) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; calm = X.calm; Q = window.R20.kit; KT = window.R12.kit; R18 = window.R18; esc = Q.esc; hap = Q.hap; wait = Q.wait; tween = Q.tween;
    ready = true; html.classList.add('r20d'); return true;
  }
  var out = function (u) { return 1 - Math.pow(1 - u, 3); };
  var GL = {
    plus: '<path d="M12 5.5v13M5.500 12h13"/>', check: '<path d="M5 12.600l4.600 4.600L19 7.500"/>', send: '<path d="M12 19V5.500M6 11.500l6-6 6 6"/>',
    sticker: '<path d="M19.500 12.500A7.700 7.700 0 1 1 11.500 4.500c0 4.500 3.500 8 8 8z"/><path d="M8.800 14.200c.9 1.200 2 1.700 3.200 1.700"/>', open: '<path d="M8 16L16.500 7.500M9.500 7.500h7v7"/>',
    chev: '<path d="M9.500 6l6 6-6 6"/>', search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>'
  };
  function gl(n, cls) { return '<svg class="r18-i r20-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + GL[n] + '</svg>'; }
  var COL = { red: { c: '#D93042', d: '#A3101F', dd: '#730816', ink: '#fff' }, sky: { c: '#86CBEB', d: '#5FAFD7', dd: '#4C98BE', ink: '#172B47' }, ink: { c: '#172B47', d: '#0B1626', dd: '#0B1626', ink: '#fff' }, sun: { c: '#FFD83A', d: '#F2C80F', dd: '#F2C80F', ink: '#172B47' } };
  function mini(col) { return '<span class="r17-mini" style="--mc-a:' + COL[col].c + ';--mc-b:' + COL[col].dd + ';--lv:.72" aria-hidden="true"><i></i></span>'; }
  function name(n) { return n.split(' ')[0]; }
  function list(a) { return a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }

  /* ---------- what they said they share money for, and what each answer puts on the page ----------
     Photos: the nearest we have. Still missing: family, roommates, a real trip (r20d/STRUCTURE.md) */
  var IMG = '../img/', IM8 = '../img/r8/';
  var ANS = {
    nights: { ideas: ['Taco Tuesday', 'Sunday brunch', 'Birthday dinner'], q: 'Which nights would you do again?', ph: [IMG + 'hotpot.webp', IMG + 'flash.webp'], ex: { what: '$86 hot pot', by: 'Friday dinners', col: 'red', img: IMG + 'hotpot.webp', cap: 'One card paid. Everyone saw it.' },
              who: 'Your dinner people', say: 'Want one Pool for our dinners?', hang: { v: 'music', t: 'Open mic night', s: 'an open mic night', g: 'Saturday nights', w: 'Sat', h: '8 pm', a: 'Cherokee St', img: IM8 + 'openmic.webp', n: 6 }, col: 'red', like: 'Friday dinners' },
    trips: { ideas: ['Spring trip', 'Beach house', 'Lake days'], q: 'Which trips would you do again?', ph: [IM8 + 'trail.webp', IMG + 'laugh.webp'], ex: { what: '$64 gas and snacks', by: 'Cabin weekend', col: 'sky', img: IM8 + 'trail.webp', cap: 'Paid on the road, nobody kept receipts.' },
             who: 'Your trip people', say: 'Next trip, one Pool for all of it?', hang: { v: 'outdoors', t: 'Trail walk', s: 'a trail walk', g: 'Saturday mornings', w: 'Sat', h: '9 am', a: 'Forest Park', img: IM8 + 'trail.webp', n: 8 }, col: 'sky', like: 'Cabin weekend' },
    home: { ideas: ['Groceries', 'House stuff', 'Movie nights'], q: 'Which nights in would you do again?', ph: [IMG + 'peace.webp', IM8 + 'games.webp'], ex: { what: '$18 movie snacks', by: 'Apartment 4B', col: 'ink', img: IMG + 'peace.webp', cap: 'Bills in one place, and the fun ones too.' },
            who: 'Your roommates', say: 'One Pool for the apartment?', hang: { v: 'games', t: 'Board game night', s: 'a board game night', g: 'Sunday evenings', w: 'Sun', h: '6 pm', a: 'South Grand', img: IM8 + 'games.webp', n: 6 }, col: 'ink', like: 'Apartment 4B' },
    clubs: { ideas: ['Team trip', 'Season kit', 'Away games'], q: 'Which games would you play again?', ph: [IM8 + 'court.webp', IM8 + 'pickleball.webp'], ex: { what: '$40 court time', by: 'Saturday runs', col: 'sky', img: IM8 + 'court.webp', cap: 'Court booked from the Pool.' },
             who: 'Your team', say: 'One Pool for the team?', hang: { v: 'sports', t: 'Pickup basketball', s: 'pickup basketball', g: 'Saturday mornings', w: 'Sat', h: '10 am', a: 'Tower Grove', img: IM8 + 'court.webp', n: 10 }, col: 'sky', like: 'Saturday runs' },
    family: { ideas: ['Mom’s birthday', 'Family trip', 'Holiday dinner'], q: 'Which family days would you do again?', ph: [IMG + 'laugh.webp', IM8 + 'games.webp'], ex: { what: '$52 picnic', by: 'Family Sundays', col: 'red', img: IMG + 'laugh.webp', cap: 'Everyone brought something. The Pool got the rest.' },
              who: 'Your family', say: 'One Pool for family stuff?', hang: { v: 'outdoors', t: 'Picnic in the park', s: 'a picnic in the park', g: 'Sunday afternoons', w: 'Sun', h: '1 pm', a: 'Tower Grove', img: IMG + 'laugh.webp', n: 8 }, col: 'red', like: 'Family Sundays' },
    other: { ideas: ['Weekend plans', 'Birthday', 'Road trip'], q: 'Which days do you want to keep?', ph: [IM8 + 'jam.webp', IM8 + 'games.webp'], ex: { what: '$24 new strings', by: 'Sunday jam', col: 'ink', img: IM8 + 'jam.webp', cap: 'Anything a group does together.' },
             who: 'Your people', say: 'One Pool for our plans?', hang: { v: 'music', t: 'Acoustic jam', s: 'an acoustic jam', g: 'Sunday afternoons', w: 'Sun', h: '4 pm', a: 'The Grove', img: IM8 + 'jam.webp', n: 5 }, col: 'ink', like: 'Sunday jam' }
  };
  var REST = ['nights', 'trips', 'clubs', 'home'];
  function picks() { var u = (window.R19 && window.R19.U && window.R19.U.share) || []; return u.filter(function (k) { return ANS[k]; }); }
  /* n answers: theirs first, then the common ones, never the same photo twice */
  function answers(n) { var l = picks().slice(0, n); REST.forEach(function (k) { if (l.length < n && l.indexOf(k) < 0) { l.push(k); } }); return l; }
  /* only what they said (examples, messages); the common ones step in when they skipped the question or picked just one */
  function mineOr(n) { var p = picks(); return p.length >= n ? p.slice(0, 3) : answers(n); }
  function lead() { return ANS[picks()[0] || 'nights']; }

  /* ---------- the people in the phone (examples): initials, as the iPhone's own list shows them, never a face that looks like a member ---------- */
  var CONTACTS = ['Bri Coleman', 'Dev Patel', 'Ella Novak', 'Marcus Hill', 'Mom', 'Priya Shah', 'Sofia Reyes', 'Theo Park'].map(function (n, i) { return { id: 'k' + i, n: n, i: n.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2) }; });
  function con(id) { if (/^n:/.test(id)) { var tn = id.slice(2); return { id: id, n: tn, i: tn.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase() }; } /* typed, not in their contacts */ return CONTACTS.filter(function (c) { return c.id === id; })[0]; }
  function mono(c, cls) { return '<span class="d-mono' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + esc(c.i) + '</span>'; }
  var INV = []; /* the ready messages: { c: id, k: answer, say, pool, sent } */
  var MY = [], FIRST = null; /* the photos they picked; the first real moment once a Pool exists */

  function btn(cls, act, label, extra) { return '<button type="button" class="' + cls + '" data-d20="' + act + '"' + (extra || '') + '>' + label + '</button>'; }
  function water(host, o) { return KT.Fluid(host, Object.assign({ cls: 'r19-fl', color: '#86CBEB', deep: '#5FAFD7', deeper: '#4C98BE', line: 'rgba(255,255,255,.66)', lineW: 2, head: 0, c: 440, damp: 0.6, tiltK: 0.1, swell: 2.6, swellS: 0.5 }, o)); }

  /* =====================================================================================================================================
     1 · START, option 1: photo prints on the water (the invite's physics, locked R19: drift with the tilt, drag, a flick skims, a splash)
     ===================================================================================================================================== */
  /* where each print sits: x (of the width, from the centre), how far its foot is above the water (of the free height), width, angle. The first is in front */
  var SLOTS = { 1: [[0, 0, .62, -3]], 2: [[-.12, 0, .54, -5], [.17, .34, .46, 6]], 3: [[-.10, 0, .5, -4], [.23, .2, .42, 7], [-.2, .47, .4, -8]],
                4: [[-.08, 0, .46, -4], [.25, .13, .4, 6], [-.25, .4, .37, -8], [.17, .52, .36, 4]], 5: [[-.06, 0, .44, -3], [.27, .1, .36, 7], [-.28, .3, .34, -8], [.23, .47, .34, -4], [-.12, .58, .33, 5]],
                6: [[-.04, 0, .42, -3], [.28, .06, .34, 7], [-.29, .2, .33, -8], [.27, .4, .32, -5], [-.25, .55, .32, 6], [.05, .62, .32, -3]] };
  var PR = null;
  function startView(s) {
    var mine = MY.length > 0, L = lead();
    s.insertAdjacentHTML('beforeend', '<div class="d-start" id="dstart"><div class="d-start__t"><h2 class="r18-np__h">' + (mine ? 'These are keepers' : 'Which memories would you create again?') + '</h2><p>' + (mine ? 'Say who’s in one. Start a Pool for the next.' : 'Choose photos. Start a Pool to pay for the next.') + '</p></div>' +
      '<div class="d-fan" id="dfan" role="group" aria-label="' + (mine ? 'Your photos' : 'Example photos') + '"></div><div class="d-sea" id="dsea" aria-hidden="true"></div>' +
      '<p class="d-start__ex" id="dsex">' + (mine ? 'Only you see these for now' : 'Example photos · yours go here') + '</p>' +
      '<div class="d-dock" id="ddock">' + (mine ? btn('r17-sun r20-sun', 'who', 'Say who’s in it') + pickBtn('r18-textbtn d-tb', 'Add more photos') : pickBtn('r17-sun r20-sun', 'Choose photos')) + '</div></div>');
    prints(s, mine ? MY : exPhotos(), mine);
  }
  function exPhotos() { var a = mineOr(2), l = a.map(function (k) { return ANS[k].ph[0]; }).concat(a.map(function (k) { return ANS[k].ph[1]; })); return l.filter(function (x, i) { return l.indexOf(x) === i; }).slice(0, 3).map(function (x) { return { src: x }; }); }
  /* the button is the iPhone's own photo picker (several at once, no permission): a real file input laid over the label */
  function pickBtn(cls, label) { return '<label class="' + cls + ' d-pick"><span>' + label + '</span><input type="file" accept="image/*" multiple data-d20in="photos" aria-label="' + label + '"></label>'; }
  function prints(s, ph, mine) {
    var st = $('#dstart', s), fan = $('#dfan', st), host = $('#dsea', st), dock = $('#ddock', st), tx = $('.d-start__t', st), ex = $('#dsex', st), hd = $('.p8-head', s);
    var r0 = st.getBoundingClientRect(), W = r0.width, H = r0.height; if (!W || !H) { return; }
    var short = H < 700; tx.style.top = Math.round(hd.getBoundingClientRect().bottom - r0.top + (short ? 10 : 20)) + 'px';
    var txB = tx.getBoundingClientRect().bottom - r0.top, goT = dock.getBoundingClientRect().top - r0.top, surf = Math.round(Math.min(H * (short ? .64 : .655), goT - 46));
    host.style.top = (surf - 40) + 'px'; ex.style.top = (surf + 18) + 'px';
    var F = water(host, { depth: H - surf }), n = Math.min(6, ph.length), sl = SLOTS[n], free = surf - txB - 18;
    /* each print keeps its photo's own shape (between 4:5 and 4:3), a 5pt white edge; the whole pile shrinks until it fits under the words */
    var it = ph.slice(0, n).map(function (p, i) {
      var el = document.createElement('button'); el.type = 'button'; el.className = 'd-print'; el.setAttribute('aria-label', mine ? 'Photo ' + (i + 1) + ' of ' + n + '. Say who’s in it' : 'An example photo. Choose your own');
      el.innerHTML = '<img src="' + p.src + '" alt="" draggable="false">'; fan.insertBefore(el, fan.firstChild);
      return { el: el, i: i, p: p, asp: cl(p.asp || (/r8|laugh/.test(p.src) ? 1.25 : 1), .8, 1.34), r: sl[i][3], ox: 0, oy: 0, dr: 0, bob: 0, bv: 0, cy: 0, cv: 0, rt: 0, lift: 0, mode: 'rest', px: 0, py: 0, vx: 0, vy: 0, rate: 3.4 - i * .35, per: 3.4 + i * .5, ph: i * 1.7 };
    });
    var fit = function (k) {
      var top = 0; it.forEach(function (o) { var q = sl[o.i], w = q[2] * W * k * (o.asp > 1 ? 1.1 : .92), h = w / o.asp, a = Math.abs(o.r) * Math.PI / 180; o.w = w + 10; o.h = h + 10; o.x = q[0] * W; o.y = 9 - q[1] * free - o.h / 2; o.hw = (o.w * Math.cos(a) + o.h * Math.sin(a)) / 2; o.hh = (o.h * Math.cos(a) + o.w * Math.sin(a)) / 2;
        o.x = cl(o.x, -W / 2 + 12 + o.hw, W / 2 - 12 - o.hw); top = Math.max(top, -(o.y - o.hh)); }); return top; };
    var k = 1.3; while (fit(k) > free && k > .5) { k -= .02; }
    it.forEach(function (o) { o.el.style.width = o.w + 'px'; o.el.style.height = o.h + 'px'; o.z = o.el; });
    fan.style.top = surf + 'px';
    var drag = null, t = 0, dirty = true, arrive = !(calm || still);
    if (arrive) { it.forEach(function (o) { o.at = .08 + (n - 1 - o.i) * .13; o.el.style.opacity = '0'; }); }
    function splash(o, soft) {
      F.hit(cl(W / 2 + o.x + o.ox + o.dr, 6, W - 6), soft ? .25 : .5, soft ? 5 : 8); o.bv = calm ? 0 : 42; hap('drop'); if (R18.splashSoft && !still) { R18.splashSoft(soft ? .14 : .24); } log('print:splash');
    }
    function front(o) { fan.appendChild(o.el); it.splice(it.indexOf(o), 1); it.unshift(o); }
    function bounds(o, x, y) { return [cl(x, -W / 2 + 8 + o.hw, W / 2 - 8 - o.hw), cl(y, -(surf - txB) + 6 + o.hh, 14 - o.hh)]; }
    it.slice().forEach(function (o) {
      o.el.addEventListener('pointerdown', function (e) {
        if (drag || e.button) { return; } drag = { o: o, x0: e.clientX, y0: e.clientY, gx: o.x + o.ox + o.dr - e.clientX, gy: o.y + o.oy - e.clientY, d: 0, lx: e.clientX, ly: e.clientY, t: performance.now() };
        o.mode = 'drag'; o.px = o.x + o.ox + o.dr; o.py = o.y + o.oy; o.vx = o.vy = 0; try { o.el.setPointerCapture(e.pointerId); } catch (er) {} hap('tap');
      });
      o.el.addEventListener('pointermove', function (e) {
        if (!drag || drag.o !== o) { return; } var now = performance.now(), dt = Math.max(8, now - drag.t) / 1000; drag.d = Math.max(drag.d, Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0));
        o.vx += ((e.clientX - drag.lx) / dt - o.vx) * .5; o.vy += ((e.clientY - drag.ly) / dt - o.vy) * .5; drag.lx = e.clientX; drag.ly = e.clientY; drag.t = now; if (drag.d > 6 && fan.lastChild !== o.el) { fan.appendChild(o.el); }
        var q = bounds(o, e.clientX + drag.gx, e.clientY + drag.gy); drag.tx = q[0]; drag.ty = q[1];
      });
      var end = function () {
        if (!drag || drag.o !== o) { return; } var g = drag; drag = null;
        if (g.d <= 6) { o.mode = 'rest'; log('print:tap'); if (mine) { front(o); PR.sel = o; hap('tick'); setTimeout(function () { photoSheet(o.p); }, 90); } /* after the browser's own click, or that click lands on the sheet's scrim and shuts it */ else { hap('tick'); var inp = $('.d-pick input', dock); if (inp) { inp.click(); } } return; }
        front(o); if (!calm && Math.abs(o.vx) > 420) { o.mode = 'skim'; o.vx = cl(o.vx, -1500, 1500); hap('tap'); log('print:skim'); } else { o.mode = 'fall'; o.vy = 0; }
      };
      o.el.addEventListener('pointerup', end); o.el.addEventListener('pointercancel', end);
      o.el.addEventListener('click', function (e) { if (e.detail === 0) { if (mine) { photoSheet(o.p); } else { $('.d-pick input', dock).click(); } } }); /* the keyboard */
    });
    KT.anim(function (dt) {
      if (!st.isConnected) { return false; } if (s.hidden || !F.W || F.lv < 0) { return true; } dt = dt || 0; t += dt;
      var tg = KT.T && KT.T.on && !calm ? cl(KT.T.g / .45, -1, 1) : 0;
      it.forEach(function (o) {
        var x, y, r = o.r, sc = 1, d0 = o.dr;
        if (arrive && t < o.at) { return; }
        if (arrive && !o.in) { o.in = 1; o.mode = 'fall'; o.px = o.x; o.py = o.y - 90; o.vy = 0; o.el.style.opacity = ''; }
        o.dr += (12 * tg - o.dr) * (1 - Math.exp(-o.rate * dt)); if (Math.abs(tg) > .15 && Math.abs(d0) < 6 && Math.abs(o.dr) >= 6) { hap('tick'); }
        /* rides the swell under it, and bobs by itself */
        var lift = (F.CH - F.lv) - F.sy(cl(W / 2 + o.x + o.ox + o.dr, 0, F.W)); if (!calm && !still && dt) { o.cv += (110 * (lift - o.cy) - 17 * o.cv) * dt; o.cy += o.cv * dt; o.bv += (-150 * o.bob - 13 * o.bv) * dt; o.bob += o.bv * dt; }
        var own = calm || still ? 0 : .9 * Math.sin(2 * Math.PI * t / o.per + o.ph);
        o.lift += ((o.mode === 'drag' ? 1 : 0) - o.lift) * (1 - Math.exp(-18 * dt)); sc = 1 + .05 * o.lift;
        if (o.mode === 'drag' && drag) { var kk = 1 - Math.exp(-24 * (dt || .016)); if (drag.tx != null) { o.px += (drag.tx - o.px) * kk; o.py += (drag.ty - o.py) * kk; } o.rt += (cl(o.vx * .012, -7, 7) - o.rt) * kk; x = o.px; y = o.py; }
        else if (o.mode === 'fall') { o.vy += 2100 * dt; o.py += o.vy * dt; o.rt *= Math.exp(-6 * dt); var ty = o.y; o.ox = cl(o.px - o.x - o.dr, -W, W); if (o.py >= ty || calm) { o.py = ty; o.oy = 0; o.mode = 'rest'; splash(o, false); } x = o.px; y = o.py; }
        else if (o.mode === 'skim') {
          o.px += o.vx * dt; o.vx *= Math.exp(-2.2 * dt); o.py += (o.y - o.py) * (1 - Math.exp(-7 * dt)); o.rt = cl(o.vx * .01, -8, 8);
          if (o.px - o.hw < -W / 2 + 8 || o.px + o.hw > W / 2 - 8) { o.px = cl(o.px, -W / 2 + 8 + o.hw, W / 2 - 8 - o.hw); o.vx *= -.5; hap('tick'); splash(o, true); }
          if (Math.abs(o.vx) < 60) { o.ox = o.px - o.x - o.dr; o.oy = 0; o.mode = 'rest'; splash(o, true); } x = o.px; y = o.py;
        } else { o.rt *= Math.exp(-6 * dt); x = o.x + o.ox + o.dr; y = o.y + o.oy - o.cy - own + o.bob * .16; }
        x = cl(x, -W / 2 + 4 + o.hw, W / 2 - 4 - o.hw);
        o.el.style.transform = 'translate(' + (W / 2 + x - o.w / 2).toFixed(2) + 'px,' + (y - o.h / 2).toFixed(2) + 'px) rotate(' + (r + o.rt + (calm || still ? 0 : .8 * Math.sin(t / 1.3 + o.ph))).toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        o.el.classList.toggle('is-lift', o.lift > .3);
      });
      if (arrive && t > .1 + n * .13 + .5) { arrive = false; } dirty = false; return true;
    });
    PR = { it: it, F: F, mine: mine, sel: it[0] }; log('start:1:' + (mine ? 'mine' : 'ex') + ':' + n);
  }
  /* what the picker gives back: made small on the phone; nothing leaves it */
  function takeFiles(files) {
    var fs = [].slice.call(files || []).filter(function (f) { return /^image\//.test(f.type) || /\.hei[cf]$/i.test(f.name); }); if (!fs.length) { return; } var more = MY.length + fs.length > 6; fs = fs.slice(0, 6 - MY.length); var left = fs.length, got = [];
    if (!left) { R18.toast('Six is the most for now'); return; }
    var done = function () { if (--left) { return; } got = got.filter(Boolean); if (!got.length) { R18.toast('Those photos didn’t open. Try others.'); return; } MY = got.concat(MY); log('photos:' + got.length); hap('success'); redo(); if (more) { R18.toast('Kept the first six'); } };
    fs.forEach(function (f, i) {
      var u = URL.createObjectURL(f), im = new Image();
      im.onload = function () { try { var m = Math.min(1, 1100 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * m); c.height = Math.round(im.naturalHeight * m); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); got[i] = { src: c.toDataURL('image/jpeg', .86), asp: c.width / c.height, mine: true }; } catch (e) { got[i] = null; } URL.revokeObjectURL(u); done(); };
      im.onerror = function () { got[i] = null; URL.revokeObjectURL(u); done(); }; im.src = u;
    });
  }
  function redo() { var s = sec('moments'); if (s) { clearStart(s); decoMoments(); } }
  function clearStart(s) { $$('.d-start, .d-feed', s).forEach(function (e) { e.remove(); }); }

  /* one photo: who's in it, then it starts a Pool (its cover) */
  var PS = null;
  function photoSheet(p) {
    PS = { p: p, sh: null }; p.who = p.who || [];
    PS.sh = Q.sheet({ id: 'dphs', cls: 'd-phsh', onClose: function () { PS = null; }, html: Q.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody"><div class="d-phs__p"><img src="' + p.src + '" alt="Your photo"></div><h1 class="r18-np__h" id="dphs">Who’s in this one?</h1><div class="d-who" id="dwho"></div></div><div class="r15-dock r20-dock" id="dphd"></div>' }); paintWho();
  }
  function paintWho() {
    if (!PS) { return; } var w = PS.p.who;
    $('#dwho').innerHTML = w.map(function (id) { var c = con(id); return '<span class="d-who__p">' + mono(c, 'd-mono--l') + '<span>' + esc(name(c.n)) + '</span></span>'; }).join('') + (w.length ? '<button type="button" class="d-who__p d-who__add" data-d20="contacts" data-for="photo"><span class="d-mono d-mono--l d-mono--add">' + gl('plus') + '</span><span>Add</span></button>' : '<p class="d-who__e">Pick them from your contacts. Pool only sees who you pick.</p>');
    $('#dphd').innerHTML = w.length ? '<p class="d-dockl">Their invites wait in Messages. You send them.</p>' + btn('r17-sun r20-sun', 'npphoto', 'Start a Pool with ' + (w.length > 2 ? 'them' : esc(list(w.map(function (i) { return name(con(i).n); }))))) :
      btn('r17-sun r20-sun', 'contacts', 'Add friends', ' data-for="photo"') + btn('r17-quiet d-plain', 'npphoto', 'Start a Pool without them'); /* the judges: one lead action until someone's in */
  }
  function npPhoto() {
    var p = PS && PS.p; if (!p) { return; } var L = lead(), k = picks()[0] || 'nights', who = p.who.slice(); FIRST = { p: p, who: who };
    who.forEach(function (id) { if (!INV.some(function (x) { return x.c === id; })) { INV.push({ c: id, k: k, say: L.say, sent: false }); } });
    Q.closeAll(function () { R18.newpool({ from: 'home', step: 1, name: '', col: L.col, cover: p.src, pre: { tile: k, ideas: ANS[k].ideas } }); log('photo:newpool'); });
  }

  /* the iPhone's own contact picker (no permission; the app gets only who is picked). Apple draws it: a system list, Cancel and Done */
  var CP = null;
  function contacts(forWhat, k) {
    CP = { f: forWhat, k: k || null, on: forWhat === 'photo' && PS ? PS.p.who.slice() : forWhat === 'inbox' ? INV.slice(0, 3).map(function (x) { return x.c; }) : [] };
    Q.sheet({ id: 'dcts', cls: 'd-ctsh', fit: false, html: '<div class="d-ct__top"><button type="button" class="d-ct__b" data-r20="shx">Cancel</button><h1 id="dcts">Contacts</h1><button type="button" class="d-ct__b d-ct__b--d" data-d20="ctdone" id="dctd"' + (CP.on.length ? '' : ' disabled') + '>Done</button></div>' +
      '<div class="r18-sbody d-ct"><p class="d-ct__s">' + gl('search') + '<span>Search</span></p><ul class="d-ct__l">' + CONTACTS.map(function (c) { return '<li><button type="button" role="checkbox" aria-checked="' + (CP.on.indexOf(c.id) >= 0) + '" class="d-ct__r" data-d20="ct" data-id="' + c.id + '"><span class="d-ct__c">' + gl('check') + '</span><span>' + (c.n.indexOf(' ') > 0 ? esc(c.n.split(' ')[0]) + ' <b>' + esc(c.n.split(' ').slice(1).join(' ')) + '</b>' : '<b>' + esc(c.n) + '</b>') + '</span></button></li>'; }).join('') + '</ul><p class="d-ct__f">Your iPhone’s contact picker. Example names.</p></div>' });
    log('contacts:' + forWhat);
  }
  function ctDone() {
    var c = CP; if (!c || !c.on.length) { return; } CP = null; hap('success');
    if (c.f === 'photo') { if (PS) { PS.p.who = c.on.slice(); } Q.closeTop(function () {}); paintWho(); return; }
    var k0 = answers(1)[0], had = INV.map(function (x) { return x.c; }); INV = c.on.map(function (id) { return INV.filter(function (x) { return x.c === id; })[0] || { c: id, k: k0, say: 'Want to start a Pool together?', sent: false }; }); FRESH3 = c.on.filter(function (id) { return had.indexOf(id) < 0; });
    Q.closeTop(function () { decoInbox(true); }); log('contacts:done:' + c.on.length);
  }

  /* =====================================================================================================================================
     1 · START, option 2: the feed in its real layout, every one marked Example (where the amount goes, so it never reads as money)
     ===================================================================================================================================== */
  function exHTML(k, i) {
    var e = ANS[k].ex; return '<article class="d-ex" data-k="' + k + '"><div class="r17-rr d-ex__h"><span class="r17-t"><span class="r17-l1"><b>' + esc(e.what) + '</b>, paid by the Pool</span><span class="r17-l2">' + mini(e.col) + '<span>' + esc(e.by) + '</span></span></span><span class="d-ex__x">Example</span></div>' +
      '<div class="d-ex__p"><img src="' + e.img + '" alt="An example photo" draggable="false"' + (i ? ' loading="lazy"' : '') + '></div><div class="d-ex__f"><p>' + esc(e.cap) + '</p>' + btn('d-like' + (i ? '' : ' d-like--sun'), 'like', 'Start one like this', ' data-k="' + k + '"') + '</div></article>';
  }
  function feedView(s) {
    var l = mineOr(2); s.classList.add('d-feedon');
    $('#r17m', s).insertAdjacentHTML('beforeend', '<div class="d-feed" id="dfeed"><p class="d-feed__l">This is what moments look like.</p><div class="d-feed__s" id="dfs">' + l.map(exHTML).join('') + '</div></div>'); log('start:2:' + l.join('+'));
    if (NEXT && !FIRST) { NEXT = false; wait(calm ? 0 : 1500, function () { FIRST = { p: null, who: [], demo: true }; firstLands(s); }); }
  }
  function firstHTML(f) {
    var p = D.pools[0], n = p ? p.name : lead().like, col = p ? p.colour || p.col || lead().col : lead().col; if (col === 'navy') { col = 'ink'; } if (!COL[col]) { col = 'sky'; }
    var ph = f.p ? f.p.src : lead().ph[1];
    return '<article class="d-real"><div class="r17-rr"><span class="r17-avw"><img class="r17-av" src="' + D.people.you.face + '" alt=""></span><span class="r17-t"><span class="r17-l1"><b>You</b> started ' + esc(n) + '</span><span class="r17-l2">' + mini(col) + '<span>Just now</span></span></span></div><div class="d-ex__p"><img src="' + ph + '" alt="Your photo" draggable="false"></div></article>';
  }
  /* the first real moment opens a slot at the top and pushes the examples down and out, for good */
  function firstLands(s) {
    var fs = $('#dfs', s), ln = $('.d-feed__l', s); if (!fs) { return; } s.querySelector('.k-scroll').scrollTop = 0;
    var slot = document.createElement('div'); slot.className = 'd-slot'; slot.innerHTML = firstHTML(FIRST); fs.parentNode.insertBefore(slot, fs);
    var h = slot.firstChild.offsetHeight + 28, H = innerHeight; slot.style.height = '0px'; hap('tap');
    var fin = function () { slot.style.height = ''; slot.classList.add('is-in'); fs.remove(); if (ln) { ln.remove(); } $('#dfeed', s).insertAdjacentHTML('beforeend', endHTML()); endSea(s); hap('success'); log('first:landed'); };
    if (calm) { fin(); return; }
    KT.spring({ x0: 0, x1: 1, k: 150, c: 2 * .86 * Math.sqrt(150), eps: .002, veps: .02, set: function (v) { slot.style.height = (h * v).toFixed(1) + 'px'; slot.firstChild.style.opacity = String(cl(v * 1.5, 0, 1)); }, done: function () { hap('drop'); } });
    wait(420, function () { if (ln) { tween(.2, function (v) { ln.style.opacity = String(1 - v); }); }
      $$('.d-ex', fs).forEach(function (e, i) { wait(90 * (2 - i), function () { hap('tick'); tween(.62, function (v) { e.style.transform = 'translateY(' + (H * v).toFixed(1) + 'px)'; e.style.opacity = String(1 - v * .7); }, null, function (u) { return u * u * u; }); }); }); });
    wait(1300, fin);
  }
  function endHTML() { return '<div class="d-end"><h2 class="r18-np__h">Your first moment</h2><p>Friends show up here as they jump in.</p>' + btn('r17-sun r20-sun d-end__b', 'invite', 'Invite friends') + '<div class="d-end__sea" id="dend" aria-hidden="true"></div></div>'; }
  function endSea(s) { var h = $('#dend', s), en = h && h.parentNode; if (h) { en.style.minHeight = Math.max(300, s.getBoundingClientRect().bottom - en.getBoundingClientRect().top) + 'px'; var fit = function () { return h.offsetHeight - 26; }, F = water(h, { depth: fit() }); F.shove(60); } }

  function decoMoments() {
    var s = sec('moments'); if (!ready || !NEW || !s || s.hidden || !$('#r17m', s) || $('.d-start, .d-feed', s)) { return; }
    if (S.live && S.live.length) { return; }
    var TH = R18.TH || {}; Object.keys(TH).forEach(function (k) { TH[k].unread = false; }); $$('.r18-cnt', s).forEach(function (c) { c.remove(); });
    ['#r17faces', '#r17feed', '#r17m > .r17-ex', '.r17-mbody .r17-ex', '.c-end', '.r17-lede'].forEach(function (q) { var e = $(q, s); if (e) { e.remove(); } });
    s.classList.add('d-new'); $('#r17msc', s).classList.toggle('c-none', false); s.classList.remove('d-feedon', 'd-starton');
    if (D.pools.length) { /* a Pool exists: the first real moment is there, the examples never come back */
      FIRST = FIRST || { p: MY[0] || null, who: [] }; if (!FIRST.p) { var cv = D.pools[0].cover; FIRST.p = cv && D.photos[cv] ? { src: D.photos[cv] } : null; } s.classList.add('d-feedon');
      $('#r17m', s).insertAdjacentHTML('beforeend', '<div class="d-feed" id="dfeed"><div class="d-slot is-in">' + firstHTML(FIRST) + '</div>' + endHTML() + '</div>'); endSea(s); log('first:real'); return;
    }
    if (START === '2') { feedView(s); return; }
    if (NEXT) { NEXT = false; MY = [{ src: IMG + 'flash.webp', asp: 1 }, { src: IMG + 'peace.webp', asp: 1 }, { src: IMG + 'laugh.webp', asp: 1.5 }]; }
    s.classList.add('d-starton'); startView(s);
  }

  function peopleKit() { return { inv: INV, con: con, name: name, esc: esc, gl: gl, btn: btn, list: list, $: $, $$: $$, KT: KT, hap: hap, calm: calm || still, soft: still ? null : R18.splashSoft, fresh: FRESH3, log: log, contacts: CONTACTS, k: answers(1)[0], sheet: Q.sheet, topHTML: Q.topHTML, close: Q.closeTop, sync: function (l) { INV = l; }, again: function (f) { FRESH3 = f; decoInbox(true); } }; }
  /* ---------- Messages: people first. A ready message for each group they named; pick who it's for and it's ready to send ---------- */
  function decoInbox(force) {
    var s = sec('inbox'); if (!ready || !NEW || !s || s.hidden) { return; } if ($('.d-ib', s) && !force) { return; }
    var b = $('.r18-psc .k-page', s); if (!b) { return; }
    ['.p8-head [data-r18="newmsg"]', '#r18ibl', '.r18-foot', '.r18-srch', '#r18ibnone', '.d-ib', '.d-ibd'].forEach(function (q) { var e = $(q, s); if (e) { e.remove(); } }); var rq = $('#r18ibreq', s); if (rq && rq.firstChild) { rq.innerHTML = ''; } /* the Pool team stays pinned above it */
window.E20.three(s, b, peopleKit());
    FRESH3 = [];
    log('inbox:' + INV.length);
  }
  /* the iPhone's own message sheet, filled in (the app can't send by itself; they press the arrow) */
  /* once there's a Pool, the message names it */
  function sayOf(x) { return D.pools[0] && !x.sent ? 'I started ' + D.pools[0].name + '. Jump in.' : x.said || x.say; }
  var FRESH3 = [];
  function compose(i) {
    var x = INV[i === 'all' ? 0 : i], p = D.pools[0]; if (!x) { return; } var c = { n: i === 'all' ? list(INV.map(function (y) { return name(con(y.c).n); })) : con(x.c).n };
    Q.sheet({ id: 'dcms', cls: 'd-cmsh', fit: false, html: '<div class="d-ct__top"><span class="d-ct__b" aria-hidden="true"></span><h1 id="dcms">New Message</h1><button type="button" class="d-ct__b d-ct__b--d" data-r20="shx">Cancel</button></div><div class="r18-sbody d-cm"><p class="d-cm__to"><span>To:</span> <b>' + esc(c.n) + '</b></p><div class="d-cm__th" id="dcmt"></div></div>' +
      '<div class="d-cm__c"><div class="d-cm__f"><span class="d-cm__card"><img src="img/pool-icon-180.png" alt=""><span><b>' + (p ? 'Jordan invited you to ' + esc(p.name) : 'Jordan wants to start a Pool with you') + '</b><span>poolapp.co</span></span></span><span class="d-cm__w">' + esc(sayOf(x)) + '</span></div><button type="button" class="d-cm__s" data-d20="send" data-i="' + i + '" aria-label="Send">' + gl('send') + '</button></div>' }); log('compose');
  }
  function sendIt(i) {
    var x = INV[i === 'all' ? 0 : i], f = $('.d-cm__f'), th = $('#dcmt'); if (!x || x.sent) { return; } (i === 'all' ? INV : [x]).forEach(function (y) { y.said = sayOf(y); y.sent = true; }); hap('success'); th.innerHTML = '<div class="d-cm__b">' + f.innerHTML + '</div><p class="d-cm__d">Delivered</p>'; $('.d-cm__c').style.visibility = 'hidden';
    var b = $('.d-cm__b', th); tween(.32, function (v) { b.style.transform = 'translateY(' + (180 * (1 - v)).toFixed(1) + 'px)'; });
    wait(calm ? 0 : 900, function () { Q.closeTop(function () { decoInbox(true); }); log('sent'); });
  }

  /* ---------- Discover: nobody nearby yet, so three to start, from the same answers. A tap fills in Start a hangout ---------- */
  function decoDiscover() {
    var s = sec('discover'); if (!ready || !NEW || !s || s.hidden || !$('#r17radar', s) || $('.d-dx', s)) { return; }
    $$('.r17-pin', s).forEach(function (p) { p.remove(); }); s.classList.add('d-newdx');
    var n = $('#r17rnone', s); if (n) { n.hidden = true; } ['.r17-rl', '#r17dxsum', '.r17-sech', '#r17ol', '#r17empty', '#r17save', '#r17start', '.r17-ex', '#r17qrest', '.r17-lede', '.r17-srch', '.r17-dx .r17-srch'].forEach(function (q) { $$(q, s).forEach(function (e) { e.remove(); }); });
    $('#r17radar', s).insertAdjacentHTML('afterend', '<div class="dx-page d-dx"><h2 class="r18-np__h">' + (POSTED.length ? 'Your plan is up' : 'Be the first nearby') + '</h2><p>' + (POSTED.length ? 'People nearby can ask to join. Want another?' : 'Start one. People nearby can ask to join.') + '</p><ul class="r17-olist">' + answers(3).filter(function (k) { return POSTED.indexOf(k) < 0; }).map(function (k) { var h = ANS[k].hang;
      return '<li><button type="button" class="r17-orow d-orow" data-d20="hang" data-k="' + k + '"><span class="r17-orow__ph"><img src="' + h.img + '" alt=""></span><span class="r17-t"><span class="r17-orow__top"><b>Start ' + h.s + '</b></span><span class="r17-orow__s">Good for ' + h.g + '</span></span>' + gl('chev', 'r18-chev') + '</button></li>'; }).join('') + '</ul><button type="button" class="r18-textbtn d-tb d-else" data-dx-start>Something else</button></div>');
    if (html.classList.contains('pr-keep')) { wait(calm ? 0 : 1100, function () { var sc = $('#r17dxsc', s); if (sc) { sc.scrollTo({ top: 170, behavior: 'smooth' }); } }); } /* rated as a keep-or-cut: the three are what he's asked about */
    log('discover:' + answers(3).join('+'));
  }
/* a picked idea is already a plan: a short summary with Post, and the whole form only if they want to change it (the judges, all three) */
  var HK = null, POSTED = [];
  function hangSheet(k) {
    var h = ANS[k].hang; HK = k;
    Q.sheet({ id: 'dhgs', cls: 'd-hgsh', html: Q.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody"><div class="d-phs__p d-hg__p"><img src="' + h.img + '" alt="An example photo"></div><h1 class="r18-np__h" id="dhgs">' + esc(h.t) + '</h1><ul class="r18-set r20-set">' + Q.row({ l: 'When', v: 'Every ' + ({ Sat: 'Saturday', Sun: 'Sunday' })[h.w] + ', ' + h.h }) + Q.row({ l: 'Where', v: esc(h.a) }) + Q.row({ l: 'How many', v: 'Up to ' + h.n }) + '</ul><p class="d-hg__n">You choose who joins. The exact spot goes only to them.</p></div>' +
      '<div class="r15-dock r20-dock">' + btn('r17-sun r20-sun', 'hangpost', 'Post it') + btn('r17-quiet d-plain', 'hangedit', 'Change something') + '</div>' }); log('hang:' + k);
  }
  function hang(k, post) {
    var h = ANS[k].hang, st = window.R8Discover && window.R8Discover.state(); if (!st) { return; } st.form = { vibe: h.v, plan: h.t, area: h.a, day: 'Tomorrow', time: h.h, size: h.n }; if (R18.OF) { R18.OF.v = 'weekly'; R18.OF.wd = h.w; }
    if (post) { POSTED.push(k); window.R8Discover.push('start', null, true); wait(calm ? 0 : 60, function () { var b = $('[data-dx-post]'); if (b) { b.click(); } Q.closeTop(); hap('success'); window.P8.go('discover'); log('hang:post'); }); return; }
    Q.closeTop(function () { window.R8Discover.push('start'); });
  }

  /* =====================================================================================================================================
     2 · OPENING. No grey shapes: the last thing you saw, its water resting; the new numbers wake it
     ===================================================================================================================================== */
  var OP = null;
  function opening() {
    var app = $('#app'), t = Q.clock(), H = document.createElement('div'); H.className = 'd-ios'; H.setAttribute('role', 'group'); H.setAttribute('aria-label', 'An iPhone Home Screen (example)');
    var cells = ''; for (var i = 0; i < 24; i++) { cells += i === 17 ? '<button type="button" class="d-ios__a d-ios__p" id="dicon" aria-label="Open Pool"><img src="img/pool-icon-180.png" alt=""><span>Pool</span></button>' : '<span class="d-ios__a" aria-hidden="true"><i></i></span>'; }
    H.innerHTML = '<span class="r20-ls__bg" aria-hidden="true"></span><p class="d-ios__t" aria-hidden="true">' + esc(t[0]) + '</p><div class="d-ios__g">' + cells + '</div><p class="d-ios__h">Tap Pool</p>';
    app.parentNode.insertBefore(H, app); app.classList.add('d-shut'); html.classList.remove('d-wait'); OP = { H: H, app: app };
    $('#dicon').addEventListener('click', function () { if (OP.on) { return; } OP.on = true; hap('tap'); launch(); });
    if (!calm) { var ic = $('#dicon img'); wait(700, function () { KT.spring({ x0: 1, x1: 1, v0: 1.6, k: 220, c: 11, eps: .002, veps: .02, set: function (v) { if (!OP.on) { ic.style.transform = 'scale(' + v.toFixed(3) + ')'; } } }); }); }
    if (qs.get('go') === '1') { wait(calm ? 50 : 650, function () { $('#dicon').click(); }); }
    log('open:ios:' + NET);
  }
  function prep() { /* what the phone kept from last time (ten minutes ago): Friday dinners before Jules's deposit */
    if (NET === 'ok' || NET === 'slow') {
      var i = D.moments.map(function (m) { return m.id; }).indexOf('m4'); if (i >= 0) { D.moments.splice(i, 1); } S.bal.fd = 200; X.renderHome(); var up = function (n) { var f0 = $('#s-home .p10-wfront'), l0 = f0 && f0._L; if (l0) { l0.lv = l0.tg = Math.max(l0.tg, .4); } else if (n) { requestAnimationFrame(function () { up(n - 1); }); } }; up(30); KT.water(false, true); /* the resting line stays clear of the figure */ hint('Updated 10 min ago');
    }
  }
  function hint(tx) { var h = $('#p10hint'); if (!h) { return; } if (h._d == null) { h._d = h.textContent; } h.textContent = tx == null ? h._d : tx; }
  function launch() {
    var app = OP.app, r = $('#dicon img').getBoundingClientRect(), a = app.getBoundingClientRect(), W = a.width, H = a.height, s0 = r.width / W, ov = document.createElement('div');
    if (NET === 'before') { spinner(); } else if (NET === 'first') { firstOpen(); } else { prep(); }
    ov.className = 'd-splash'; ov.innerHTML = '<img src="img/pool-icon-180.png" alt="">'; app.appendChild(ov); app.classList.remove('d-shut');
    var set = function (v) {
      var s = s0 + (1 - s0) * v, x = (r.left - a.left) * (1 - v), y = (r.top - a.top) * (1 - v), h = W + (H - W) * v; /* the icon's square opens into the screen */
      app.style.transform = v >= 1 ? '' : 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + s.toFixed(4) + ')'; app.style.clipPath = v >= 1 ? '' : 'inset(0 0 ' + (H - h).toFixed(1) + 'px 0 round ' + (W * .22 * (1 - v) + 44 * v).toFixed(1) + 'px)';
      ov.style.opacity = String(1 - cl(v / .45, 0, 1)); OP.H.style.setProperty('--z', (1 + .12 * v).toFixed(3)); OP.H.style.setProperty('--f', (1 - v).toFixed(3));
    };
    app.style.transformOrigin = '0 0'; $('#dicon').style.visibility = 'hidden';
    var opened = function () { set(1); ov.remove(); app.style.transformOrigin = ''; OP.H.hidden = true; log('open:in'); after(); };
    if (calm) { opened(); return; } set(0); tween(.46, set, opened, function (u) { return 1 - Math.pow(1 - u, 4); });
  }
  function after() {
    if (NET === 'before' || NET === 'first') { return; }
    if (NET === 'slow') { wait(calm ? 200 : 2800, function () { hint('Slow connection. Still loading.'); log('open:slow'); }); wait(calm ? 600 : 6400, fresh); return; }
    wait(calm ? 200 : 1200, fresh);
  }
  /* the fresh numbers: the water wakes, and what's new drops in (Jules's $40, from his face into the card) */
  function fresh() {
    KT.water(true); var f = $('#s-home .p10-wfront'), L = f && f._L; if (!f || !L) { return; } if (!calm) { L.slosh(150); } hap('tap'); log('open:wake');
    var land = function () {
      S.bal.fd = 240; D.moments.unshift({ id: 'd1', who: 'jo', kind: 'add', amount: 40, pool: 'fd', when: 'Just now', ago: 'Just now', photo: null, cap: null, react: [] });
      L.tg = Math.min(.96, L.tg + .045); (function walk(n) { [].forEach.call(n.childNodes, function (x) { if (x.nodeType === 3) { if (/\$200/.test(x.data)) { x.data = x.data.replace('$200', '$240'); } } else { walk(x); } }); })(f); f.setAttribute('aria-label', 'Open Friday dinners, $240'); hap('drop'); hint(null); log('open:drop');
      var j = $('#p11jn'); if (j) { j.insertAdjacentHTML('afterbegin', '<button class="k-row" data-open="fd">' + X.K.face('jo') + '<span class="k-row__main"><span class="k-row__t"><b>Jules</b> deposited $40</span><span class="k-row__s">Friday dinners · Just now</span></span></button>');
        var row = j.firstElementChild, h = row.offsetHeight; if (!calm) { row.style.overflow = 'hidden'; row.style.minHeight = '0'; tween(.3, function (v) { row.style.height = (h * v).toFixed(1) + 'px'; row.style.opacity = String(v); }, function () { row.style.cssText = ''; }); } }
    };
    if (calm) { land(); return; }
    var c = document.createElement('img'); c.className = 'd-face'; c.src = D.people.jo.face; c.alt = ''; f.appendChild(c); var fr = f.getBoundingClientRect(), cr;
    wait(260, function () { tween(.2, function (v) { c.style.opacity = String(v); c.style.transform = 'scale(' + (.6 + .4 * v).toFixed(3) + ')'; }); });
    wait(620, function () { cr = c.getBoundingClientRect(); L.drop(cr.left + cr.width / 2 - fr.left, cr.bottom - fr.top, function () { L.splash(cr.left + cr.width / 2 - fr.left, 4, 1); land(); }); });
    wait(1700, function () { tween(.25, function (v) { c.style.opacity = String(1 - v); }, function () { c.remove(); }); });
  }
  /* a new phone, nothing saved: the sky, still water, one line; the Pools rise out of the water */
  function firstOpen() {
    var s = sec('home'), el = document.createElement('div'), PLAY = +(qs.get('play') || 4), QUICK = qs.get('quick') === '1', MS = qs.get('ms') == null ? 14000 : +qs.get('ms'), done = false, P = null; el.className = 'd-first';
    el.innerHTML = '<div class="d-first__sea" aria-hidden="true"></div>'; s.appendChild(el); s.classList.add('d-hold'); KT.water(false, true);
    var h = $('.d-first__sea', el), F = window.E20.sea(h, KT, { depth: innerHeight * .36, back: el, calm: calm, swell: 7 }), hd = $('.p8-head h1, .p8-head .p8-title', s) || $('.p8-head', s).firstElementChild, was = hd.textContent, arrive = function () {
      KT.water(true); el.classList.add('is-under'); hap('tap'); log('open:first'); hd.textContent = was; var pg = $('.k-page', s), kids = $$('#stack, .k-sec, #p11jn, #p10hint', pg), hp = $('.e-hint', el); if (hp) { hp.remove(); } s.classList.remove('d-hold'); F.depth(-40, 2.9);
      tween(.6, function (v) { kids.forEach(function (k, i) { k.style.transform = 'translateY(' + ((90 + 30 * i) * (1 - v)).toFixed(1) + 'px)'; k.style.opacity = String(cl(v * 3, 0, 1)); }); }, function () { kids.forEach(function (k) { k.style.transform = k.style.opacity = ''; }); hap('success'); });
      wait(calm ? 0 : 1500, function () { el.remove(); });
    };
    /* under a second nothing is said at all: the Pools just come up */
    wait(calm ? 100 : 1000, function () {
      if (done) { return; } hd.textContent = 'Getting your Pools'; hd.setAttribute('role', 'status'); if (!calm) { tween(.24, function (v) { hd.style.opacity = String(v); }); }
      if (!PLAY) { return; } KT.water(true); el.classList.add('is-play'); el.insertAdjacentHTML('beforeend', '<p class="e-hint" style="top:' + Math.round(h.offsetTop + F.sy(innerWidth / 2) + 30) + 'px">' + 'Touch them to put them back' + '</p>');
      P = window.E20.play(el, F, h.offsetTop, PLAY, { hap: hap, KT: KT, calm: calm, soft: still ? null : R18.splashSoft, log: log, used: function () { var q = $('.e-hint', el); if (q) { q.classList.add('is-off'); } }, top: $('.p8-head', s).getBoundingClientRect().bottom - s.getBoundingClientRect().top + 24 }); window.E20.now = P; log('play:' + PLAY);
    });
    var fin = function () { if (done) { return; } done = true; hd.removeAttribute('role'); if (P) { P.done(arrive); } else { arrive(); } }; window.E20.finish = fin;
    if (QUICK) { wait(700, fin); } else if (MS) { wait(MS, fin); }
  }
  function spinner() { var el = document.createElement('div'); el.className = 'd-spin'; el.innerHTML = '<svg viewBox="0 0 28 28" aria-label="Loading">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="12.800" y="2" width="2.400" height="7" rx="1.200" opacity="' + (.2 + .1 * i) + '" transform="rotate(' + i * 45 + ' 14 14)"/>'; }).join('') + '</svg>'; $('#app').appendChild(el); wait(calm ? 300 : 2600, function () { el.remove(); log('open:before'); }); }

  /* =====================================================================================================================================
     3 · LIQUID. Press and hold a money notification: iOS opens the app's own card (a notification content extension), so it's the Pool's water
     over the photo. The money leaves, the water drops, the photo comes out. The small card stays Apple's; its one picture carries the water
     ===================================================================================================================================== */
  var NOTE = { spend: { col: 'red', pool: 'Friday dinners', from: 326, to: 240, amt: '−$86', l: 'Nia spent on hot pot', img: '../img/hotpot.webp', who: 'ana', go: 'spend' },
               add: { col: 'sky', pool: 'Spring trip', from: 1140, to: 1180, amt: '+$40', l: 'Kayla deposited', img: '../img/laugh.webp', who: 'maya', go: 'trip' } };
  function picHTML(src, col) { var c = COL[col]; return '<span class="d-pic"><img src="' + src + '" alt=""><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M0 28.500C7 25.500 12 26.500 20 28.800S33 31 40 27.600V40H0Z" fill="' + c.c + '"/><path d="M0 28.500C7 25.500 12 26.500 20 28.800S33 31 40 27.600" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.200"/></svg></span>'; }
  function decoLock() {
    var ls = $('.c-ls'); if (!ls || ls._d) { return; } ls._d = 1;
    $$('.c-nb', ls).forEach(function (b) {
      var go = window.C20.note(+b.getAttribute('data-i')).go, k = go === 'spend' ? 'spend' : go === 'trip' ? 'add' : ''; if (!k) { return; }
      var im = $('.c-nb__p', b); if (im) { im.outerHTML = picHTML(im.getAttribute('src'), NOTE[k].col); } wireHold(b, k);
    });
    if (LIVE) { liveCard(ls); }
    if (HOLD) { wait(calm ? 0 : 900, function () { expand(NOTE[HOLD] ? HOLD : 'spend'); }); }
  }
  function wireHold(b, k) {
    var tm = null, x0, y0, stop = function () { clearTimeout(tm); tm = null; b.style.transform = ''; };
    b.classList.add('d-hold-ok'); b.setAttribute('aria-description', 'Press and hold to open it here');
    b.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; b._ate = false; b.style.transform = calm ? '' : 'scale(.965)'; tm = setTimeout(function () { stop(); b._ate = true; expand(k); }, 380); });
    b.addEventListener('pointermove', function (e) { if (tm && Math.hypot(e.clientX - x0, e.clientY - y0) > 9) { stop(); } }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (q) { b.addEventListener(q, stop); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); if (!NX) { stop(); b._ate = true; expand(k); } });
    b.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); expand(k); } });
  }
  var NX = null;
  function expand(k) {
    var ls = $('.c-ls'), n = NOTE[k], c = COL[n.col]; if (!ls || NX) { return; } hap('thump');
    var el = document.createElement('div'); el.className = 'd-nx'; el.style.setProperty('--on', c.ink); el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', n.pool + '. ' + n.l + ' ' + n.amt);
    el.innerHTML = '<button type="button" class="d-nx__bg" data-d20="nxx" aria-label="Close"></button><div class="d-nx__in"><div class="d-nx__c" data-col="' + n.col + '"><img class="d-nx__p" id="dnxp" src="' + n.img + '" alt="' + (k === 'spend' ? 'Nia’s photo of dinner' : 'Kayla’s photo') + '"><img class="d-nx__f" src="' + D.people[n.who].face + '" alt=""><div class="d-nx__w" id="dnxw" aria-hidden="true"></div><div class="d-nx__t"><p class="d-nx__n">' + esc(n.pool) + '</p><p class="k-money">' + n.amt + '</p><p>' + esc(n.l) + '</p><p>' + Q.money(n.to) + ' in the Pool</p></div></div>' +
      '<div class="d-nx__a" id="dnxa"><button type="button" data-d20="nxs"><span>Send a sticker</span>' + window.R13.ic('sticker', 'r20-i') + '</button><button type="button" data-d20="nxo"><span>Open</span>' + gl('open') + '</button></div></div>';
    ls.appendChild(el); var cd = $('.d-nx__c', el), H = cd.offsetHeight, tB = $('.d-nx__t', el).offsetHeight + 36, hi = Math.round(H * .8);
    var F = KT.Fluid($('#dnxw'), { cls: 'r19-fl', color: c.c, deep: c.d, deeper: c.dd, line: 'rgba(255,255,255,.7)', lineW: 2, c: 420, damp: .8, tiltK: .16, swell: 2.4, swellS: .6, depth: k === 'spend' ? hi : tB });
    NX = { el: el, k: k, F: F }; log('hold:' + k);
    var inn = $('.d-nx__in', el);
    if (!calm) { KT.spring({ x0: .82, x1: 1, k: 300, c: 2 * .78 * Math.sqrt(300), eps: .002, veps: .02, set: function (v) { inn.style.transform = 'scale(' + v.toFixed(4) + ')'; el.style.setProperty('--o', cl((v - .82) / .14, 0, 1).toFixed(3)); } }); } else { el.style.setProperty('--o', '1'); }
    if (k === 'spend') { wait(calm ? 0 : 620, function () { F.depth(tB, 2.1); F.shove(-150); hap('drop'); var q = 0; (function tk() { if (q++ < 5 && NX) { hap('tick'); wait(130, tk); } })(); wait(calm ? 0 : 1300, function () { if (NX) { hap('tap'); log('hold:down'); } }); }); }
    else { /* a deposit: the drop falls from her face and the water comes up */
      var fc = $('.d-nx__f', el); wait(calm ? 0 : 620, function () { var cr = cd.getBoundingClientRect(), fr = fc.getBoundingClientRect(), x = fr.left + fr.width / 2 - cr.left, y = fr.bottom - cr.top, d = document.createElement('i'); d.className = 'd-tear'; d.style.background = c.c; cd.insertBefore(d, $('#dnxw')); var v = 0, a = y, hit = false;
        if (calm) { d.remove(); F.depth(tB + 26); return; }
        KT.anim(function (dt) { if (hit || !NX) { d.remove(); return false; } v += 1700 * dt; a += v * dt; d.style.transform = 'translate(' + (x - 7) + 'px,' + a.toFixed(1) + 'px) rotate(45deg)'; if (a > F.sy(x) - 6) { hit = true; F.hit(x, 1, 9); F.depth(tB + 26, 1.8); hap('drop'); log('hold:up'); } return true; }); }); }
  }
  function nxClose(then) { var n = NX; if (!n) { return; } NX = null; hap('tap'); if (calm) { n.el.remove(); if (then) { then(); } return; } tween(.2, function (v) { n.el.style.setProperty('--o', String(1 - v)); $('.d-nx__in', n.el).style.transform = 'scale(' + (1 - .08 * v).toFixed(3) + ')'; }, function () { n.el.remove(); }); if (then) { then(); } }
  var ST4 = [['Drippy', 'drippy-die.png'], ['thermos', 'stk-thermos.png'], ['hiker', 'stk-hiker.png']];
  function nxStick() { $('#dnxa').innerHTML = '<div class="d-nx__s" role="group" aria-label="Pick a sticker">' + ST4.map(function (s) { return '<button type="button" data-d20="nxp" data-s="' + s[1] + '" aria-label="Send the ' + s[0] + ' sticker"><img src="img/' + s[1] + '" alt=""></button>'; }).join('') + '</div>'; log('hold:stickers'); }
  function nxPut(b) {
    if ($('.d-nx__k')) { return; } var cd = $('.d-nx__c'), cr = cd.getBoundingClientRect(), a = $('img', b).getBoundingClientRect(), im = document.createElement('img'); im.className = 'd-nx__k'; im.src = 'img/' + b.getAttribute('data-s'); im.alt = 'Your sticker'; cd.appendChild(im);
    var x1 = cr.width - 78, y1 = 16, x0 = a.left - cr.left, y0 = a.top - cr.top; $('img', b).style.visibility = 'hidden';
    tween(.34, function (v) { im.style.transform = 'translate(' + (x0 + (x1 - x0) * v).toFixed(1) + 'px,' + (y0 + (y1 - y0) * v - 70 * Math.sin(Math.PI * v)).toFixed(1) + 'px) rotate(' + (-14 + 22 * v).toFixed(1) + 'deg) scale(' + (1 + .25 * Math.sin(Math.PI * v)).toFixed(3) + ')'; }, function () { hap('thump'); if (NX) { NX.F.shove(50); } $('#dnxa').innerHTML = '<button type="button" data-d20="nxsent" disabled><span>Sticker sent</span>' + gl('check') + '</button><button type="button" data-d20="nxo"><span>Open</span>' + gl('open') + '</button>'; log('hold:sent'); });
  }

  /* the plan tonight: a Live Activity can be the Pool's whole colour. iOS only moves it when something changes, so the water steps up as people arrive */
  var HERE = ['ana', 'jo', 'sam', 'maya'], ALL6 = 6;
  function liveCard(ls) {
    $('.r20-ls__d', ls).textContent = 'Friday, January 1'; $('.r20-ls__t', ls).textContent = '6:42'; var fd = $('.c-st[data-g="fd"]', ls); if (fd) { fd.remove(); } /* the story: it's Friday, dinner is at eight */
    var l = $('.c-ls__l', ls); l.insertAdjacentHTML('afterbegin', '<section class="d-la" id="dla" aria-label="Friday dinners tonight, a Live Activity"><div class="d-la__w" id="dlaw" aria-hidden="true"><svg viewBox="0 0 480 90" preserveAspectRatio="none"><defs><linearGradient id="dlag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A3101F"/><stop offset="1" stop-color="#730816"/></linearGradient></defs><path d="M0 9C40 3 78 3 120 8S200 14 240 8S320 3 360 8S440 14 480 8V90H0Z" fill="url(#dlag)"/><path d="M0 9C40 3 78 3 120 8S200 14 240 8S320 3 360 8S440 14 480 8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.600" vector-effect="non-scaling-stroke"/></svg></div>' +
      '<div class="d-la__h"><div><p class="d-la__n">Friday dinners</p><p>Seoul Garden · 8 pm</p></div><p class="d-la__c" id="dlac" role="status"></p></div><div class="d-la__f"><span id="dlaf"></span><span id="dlab">' + btn('d-la__b', 'here', 'I’m in') + '</span></div></section>');
    paintLive(); log('live');
  }
  function paintLive(who) { var n = HERE.length; $('#dlac').innerHTML = '<b class="k-money">' + n + '</b> of ' + ALL6 + ' in'; $('#dlaf').innerHTML = HERE.map(function (id) { return '<img' + (id === who ? ' class="is-in"' : '') + ' src="' + D.people[id].face + '" alt="' + (id === 'you' ? 'You' : D.people[id].name) + '">'; }).join(''); $('#dlaw').style.setProperty('--lv', String(n / ALL6)); }
  function here() {
    if (HERE.indexOf('you') >= 0) { return; } HERE.push('you'); $('#dlab').innerHTML = '<span class="d-la__ok">' + gl('check') + 'You’re in</span>'; paintLive('you'); $('#dlaw').classList.add('is-up'); hap('thump'); if (R18.splashSoft && !still) { R18.splashSoft(.2); } log('live:here');
    wait(calm ? 0 : 3200, function () { if ($('#dla') && HERE.indexOf('leo') < 0) { HERE.push('leo'); paintLive('leo'); $('#dlab').innerHTML = '<span class="d-la__ok">' + gl('check') + 'Everyone’s in</span>'; hap('success'); log('live:all'); } });
  }

  /* ---------- taps ---------- */
  window.addEventListener('click', function (e) {
    if (!ready || !e.target.closest) { return; }
    var nb = e.target.closest('.c-nb'); if (nb && nb._ate) { nb._ate = false; e.preventDefault(); e.stopImmediatePropagation(); return; }
    var t = e.target.closest('[data-d20]'); if (!t || t.disabled) { return; } var k = t.getAttribute('data-d20'); e.preventDefault(); e.stopImmediatePropagation();
    if (k === 'who') { hap('tap'); photoSheet((PR && PR.sel && PR.it.indexOf(PR.sel) >= 0 ? PR.it[0] : PR.it[0]).p); return; }
    if (k === 'contacts') { contacts(t.getAttribute('data-for'), t.getAttribute('data-k')); return; }
    if (k === 'ct') { var id = t.getAttribute('data-id'), i = CP.on.indexOf(id); if (i < 0 && CP.f === 'inbox' && CP.on.length >= 3) { R18.toast('Just 3 for now'); return; } if (i < 0) { CP.on.push(id); } else { CP.on.splice(i, 1); } t.setAttribute('aria-checked', String(i < 0)); $('#dctd').disabled = !CP.on.length; hap('tick'); return; }
    if (k === 'ctdone') { ctDone(); return; } if (k === 'npphoto') { hap('tap'); npPhoto(); return; }
    if (k === 'like') { var a = ANS[t.getAttribute('data-k')]; hap('tap'); R18.newpool({ from: 'home', step: 1, name: a.like, col: a.col, cover: null, pre: { tile: t.getAttribute('data-k'), ideas: a.ideas } }); log('like'); return; }
    if (k === 'invite') { hap('tap'); R18.inbox(); return; }
    if (k === 'compose') { compose(+t.getAttribute('data-i')); return; } if (k === 'send') { var di = t.getAttribute('data-i'); sendIt(di === 'all' ? di : +di); return; } if (k === 'composeall') { hap('tap'); compose('all'); return; }
    if (k === 'nameem') { hap('tap'); var ni = t.getAttribute('data-i'); window.E20.naming(peopleKit(), ni == null ? null : +ni); return; } if (k === 'nameelse') { if (window.E20.nm) { window.E20.nm.other(); } return; } if (k === 'namepick' || k === 'namenext') { var NMg = window.E20.nm; if (NMg) { if (k === 'namepick') { NMg.pick(t.getAttribute('data-id')); } else { NMg.next(); } } return; }
    if (k === 'npthree') { hap('tap'); R18.newpool({ from: 'home', step: 1, name: '', col: lead().col, cover: null, pre: { tile: answers(1)[0], ideas: lead().ideas } }); return; }
    if (k === 'hang') { hangSheet(t.getAttribute('data-k')); return; } if (k === 'hangpost') { hang(HK, true); return; } if (k === 'hangedit') { hap('tap'); hang(HK); return; }
    if (k === 'nxx') { nxClose(); return; } if (k === 'nxs') { hap('tap'); nxStick(); return; } if (k === 'nxp') { hap('tap'); nxPut(t); return; }
    if (k === 'nxo') { var g = NX && NOTE[NX.k].go; nxClose(function () { window.C20.lockGo(g); }); return; } if (k === 'here') { here(); return; }
  }, true);
  document.addEventListener('change', function (e) { var i = e.target; if (i && i.getAttribute && i.getAttribute('data-d20in') === 'photos') { takeFiles(i.files); i.value = ''; } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && NX) { nxClose(); } });

  function decorate() { if (NEW) { if (S.screen === 'moments') { decoMoments(); } decoInbox(); if (S.screen === 'discover') { decoDiscover(); } } decoLock(); }
  function route() {
    if (DD === 'open') { opening(); }
    else if (NEW && DD) { if (DD === 'inbox') { window.P8.go('moments'); R18.inbox(true); if (NEXT) { INV = ['k0', 'k1', 'k6'].map(function (c) { return { c: c, k: answers(1)[0], say: 'Want to start a Pool together?', sent: false }; }); FRESH3 = ['k0', 'k1', 'k6']; } } else { window.P8.go(DD); } html.classList.remove('d-wait'); decorate(); if (DD === 'moments' && qs.get('sheet1') === '1') { wait(calm ? 0 : 900, function () { photoSheet(MY[0] || { src: lead().ph[0] }); }); } }
    log('route:' + (DD || '-'));
  }
  window.D20 = { log: LOG, prints: function () { return PR; }, inv: function () { return INV; }, my: function () { return MY; }, take: takeFiles, expand: expand, nx: function () { return NX; }, here: function () { return HERE; }, op: function () { return OP; }, ans: ANS, answers: answers };
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { html.classList.remove('d-wait'); return; }
    new MutationObserver(function () { decorate(); }).observe($('#app'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    var go = function () { wait(still ? 0 : NEW ? 420 : 60, function () { route(); decorate(); }); }; if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
