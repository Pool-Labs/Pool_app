/* Pool · Round 17 · Moments and Discover, a light review (12 Dec 2026). Built on the R16 lock (r16.js OPT 4, app.js OPT 1).
   One version each, on DESIGN.md, with the locked physics folded in:
     1 · the Moments tab (?s=moments): Home's page and header, the faces row, photo moments with the receipt-row header and the mini Pool card,
         the Pool page's caption row and stickers as the reactions (drag, flick, double-tap, tilt sheen), money rows with a long-press tapback,
         a friend's add arriving with the locked drop (&r17=live, or pull to refresh), the sealed look moment from R16
     2 · a friend's page (?s=friend&who=nia): pushed from Moments, the Pools you share with the streak mark, the moments grid, one sun action
     3 · Discover (?s=discover): the light radar (the drop, ripples, pins that bob like buoys, tilt drift), one pull-down filter, the list, one rank row
     4 · an open Pool (?s=dx-open or ?s=open&id=court) on its own light tint, and joining it (the face falls as the locked drop into the going faces)
   The app renders its screens; Round 17 replaces Moments' and Discover's content as they appear (a MutationObserver, before paint) and adds the
   friend's page and the open Pool page as its own pushed layers. Reuses: R13B's stickers (the set, the tray, grab, flick, slap, make one),
   R12.kit (tick, thump, spring, anim, the gyroscope T), R16 (the sealed card, its resting curl, the streak mark, the toast), R8Discover (the map
   art, the start and ranks screens). Familiar patterns are from Mobbin (r17/REFS.md), named where they're used.
   Names, photos, places, amounts and plans are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cl = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sec(n) { return document.getElementById('s-' + n); }

  /* ---------- the lock (17d): example data, set before the app boots ----------
     Imani is the smart rule's example (a friend you share no Pool with): she leaves Spring trip and her Monday add there becomes Kayla's.
     Open Pools repeat or happen once (his note: "those hangouts could be continuous or once"). */
  (function (D0) {
    if (!D0) { return; }
    var st = D0.pool('st'); if (st) { st.members = st.members.filter(function (x) { return x !== 'kai'; }); }
    var m6 = D0.moment('m6'); if (m6) { m6.who = 'maya'; }
    /* 17e/17g: more example open Pools, so a filter has something to show. 17g: no two may use the same photo, so eight in all; the two new
       photos come from Unsplash like the others (img/r8/CREDITS.md). Each open Pool is about one or two things */
    if (D0.dx && D0.dx.open && !D0.dx.open.some(function (o) { return o.id === 'pickle'; })) {
      var PH0 = D0.dx.photos; PH0.pickle = String(PH0.court).replace('court.webp', 'pickleball.webp'); PH0.jam = String(PH0.court).replace('court.webp', 'jam.webp');
      D0.dx.open.push(
        { id: 'pickle', vibe: 'sports', title: 'Pickleball', plan: 'Rotating doubles, paddles to share. New players welcome.', place: 'Courts off South Grand', area: 'South Grand',
          day: 'Sunday, Dec 6', time: '11 am', short: 'Sun 11 am', length: 'About 2 hours', photo: 'pickle', host: ['Ama', 'Brings extra paddles'], friends: [], others: ['Ken', 'Luis', 'June', 'Rio'], max: 8, x: 520, y: 430 },
        { id: 'jam', vibe: 'music', title: 'Acoustic jam', plan: 'Bring a guitar or just a voice. Songs everyone knows.', place: 'Back room on Cherokee St', area: 'Cherokee St',
          day: 'Friday, Dec 11', time: '9 pm', short: 'Fri 9 pm', length: 'About 2 hours', photo: 'jam', host: ['Kofi', 'Leads the jam'], friends: [], others: ['Zara', 'Ivy', 'Noor'], max: 10, x: 470, y: 650 });
    }
    var INTOF = { mic: ['music'], games: ['games'], court: ['sports', 'basketball'], trail: ['outdoors'], study: ['study'], food: ['food'], soccer: ['sports', 'soccer'],
                  pickle: ['sports', 'pickleball'], jam: ['music'] };
    var REP = { court: ['weekly', 'Saturday', 'Every Sat', 'Sat, Dec 19'], trail: ['weekly', 'Sunday', 'Every Sun', 'Sun, Dec 20'], food: ['monthly', '2nd Wednesday', 'Monthly', 'Wed, Jan 13'] };
    ((D0.dx && D0.dx.open) || []).forEach(function (o) { var r = REP[o.id]; if (r) { o.repeat = r[0]; o.every = r[1]; o.ev = r[2]; o.next = r[3]; } else { o.repeat = 'once'; } o.ints = INTOF[o.id] || [o.vibe]; });
  })(window.POOL_DATA);

  /* ---------- deep links the app doesn't know: rewritten before its boot, played after it ---------- */
  var WHO = { nia: 'ana', tess: 'leo', kayla: 'maya', jules: 'jo', owen: 'sam', imani: 'kai' };
  var BOOT = { s: qs.get('s') || '', who: qs.get('who') || 'nia', id: qs.get('id') || 'court', r: qs.get('r17') || '' };
  (function () {
    if (BOOT.s !== 'friend' && BOOT.s !== 'open') { return; }
    try { var u = new URL(location.href); u.searchParams.set('s', BOOT.s === 'friend' ? 'moments' : 'dx-open'); history.replaceState(null, '', u.pathname + u.search); } catch (e) {}
  })();

  var X, S, D, K, KT, R13, R16, ready = false, calm = false, still = false, reduced = false;
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12 || !window.R13B || !window.R16) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; KT = window.R12.kit; R13 = window.R13B; R16 = window.R16;
    calm = X.calm; still = !!K.still; reduced = calm && !still; ready = true;
    /* fix 1-6: Pickup soccer is gone from the examples (it had no photo; its map tile read as missing) */
    if (D.dx && D.dx.open) { D.dx.open = D.dx.open.filter(function (o) { return o.id !== 'soccer'; }); }
    if (D.dx) { D.dx.line = 'Plans only. Money stays in private Pools.'; } /* the same line on the start screen as on an open Pool */
    /* the lock: Imani's line in the Spring trip chat is Kayla's now; Imani has no new moments in your Pools, so no ring */
    X.chatList('st').forEach(function (it) { if (it.who === 'kai') { it.who = 'maya'; } }); S.seen.kai = true;
    html.classList.add('r17');
    return true;
  }
  /* 17e: no tick while a text field has focus: the haptic switch would take the focus (and on iOS the keyboard) */
  function typingNow() { var a = document.activeElement; return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.type !== 'checkbox')); }
  function tick(force) { if (!still && !typingNow()) { KT.tick(force); } }
  function thump() { if (!still && !typingNow()) { KT.thump(); } }
  function toast(m) { if (R16 && R16.toast) { R16.toast(m); } }
  function wait(ms, fn) { if (still || ms <= 0) { fn(); return; } var t = 0; KT.anim(function (dt) { t += dt * 1000; if (t >= ms) { fn(); return false; } return true; }); }
  function tween(dur, set, done, ease) {
    if (calm || dur <= 0) { set(1); if (done) { done(); } return; }
    var t = 0; ease = ease || function (u) { return 1 - Math.pow(1 - u, 3); };
    KT.anim(function (dt) { t += dt; var u = cl(t / dur, 0, 1); set(ease(u)); if (u >= 1) { if (done) { done(); } return false; } return true; });
  }
  function nm(id) { return id === 'you' ? 'You' : D.people[id].name; }
  function faceSrc(id) { return D.people[id].face; }
  function P(id) { return D.pool(id); }
  function pc(id) { return (R16.POOLC && R16.POOLC[id]) || { top: '#D93042', deep: '#730816' }; }
  function appRect() { return $('#app').getBoundingClientRect(); }
  var LOG = [];
  function log(k) { LOG.push([k, Math.round(performance.now())]); if (LOG.length > 200) { LOG.shift(); } }

  /* the true minus, drawn in Figtree (Titan One's minus is its hyphen): the Pool page's money() */
  /* fix 2-9: Titan One has U+2212 (the same bar as its plus's, at the digits' middle), so the sign is the font's own glyph, in Titan One */
  function money(n, sign) { return '<span class="r17-sg">' + (sign > 0 ? '+' : '\u2212') + '</span>' + X.fmt(n); }
  function ico(n, cls) { return '<svg class="' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="#k-i-' + n + '"/></svg>'; }
  function dxi(n, cls) { return '<svg class="' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="#dx-i-' + n + '"/></svg>'; }
  function mini(pid, lv) { var c = pc(pid); return '<span class="r17-mini" data-mini="' + pid + '" style="--mc-a:' + c.top + ';--mc-b:' + c.deep + (lv ? ';--lv:' + lv : '') + '" aria-hidden="true"><i></i></span>'; }

  /* =====================================================================================================================================
     1 · The Moments tab
     ===================================================================================================================================== */
  var M = { live: [], tb: {}, lv: {}, held: null, ptr: null, busy: false, n: 0 };
  /* where a flicked sticker lands without covering a face (% of the photo) for the photos the Pool page doesn't carry */
  var SPOTS17 = { m2: [[12, 15], [88, 16], [50, 84], [86, 84]], m3: [[82, 16], [66, 12], [90, 74]] };
  function lvOf(pid) { return M.lv[pid] || 0.8; }
  function allMoments() { return M.live.concat(S.live || [], S.mine || [], D.moments); }
  function says(m) {
    var who = '<b>' + esc(nm(m.who)) + '</b>';
    return m.kind === 'add' ? who + ' added' : who + ' spent on ' + esc(m.what || 'the Pool');
  }
  function headInner(m) {
    var me = m.who === 'you', p = P(m.pool);
    return '<span class="r17-avw">' + (me ? '<img class="r17-av" src="' + faceSrc('you') + '" alt="">' : '<img class="r17-av" src="' + faceSrc(m.who) + '" alt="">') + tbHTML(m.id) + '</span>' +
      '<span class="r17-t"><span class="r17-l1">' + says(m) + '</span><span class="r17-l2">' + mini(m.pool, lvOf(m.pool)) + '<span>' + esc(p ? p.name : '') + ' · ' + esc(m.ago || 'Just now') + '</span></span></span>' +
      '<span class="k-money r17-amt">' + money(m.amount, m.kind === 'add' ? 1 : -1) + '</span>';
  }
  function label(m) { var p = P(m.pool); return nm(m.who) + (m.kind === 'add' ? ' added ' : ' spent ') + '$' + m.amount + (m.what && m.kind !== 'add' ? ' on ' + m.what : '') + ' in ' + (p ? p.name : '') + ', ' + (m.ago || 'just now') + '. Open ' + nm(m.who) + '’s page'; }
  function tbHTML(id) { var k = M.tb[id], st = k && R13.STK[k]; return st ? '<span class="r17-tbk" style="--r:' + (R13.TILT[k] || 0) + 'deg"><img src="' + st.src + '" alt="" draggable="false"></span>' : ''; }
  /* the lock: one quiet sticker button per moment (the Pool page's icon, ink 3, 44 to touch), the only way into stickers: it opens the popover */
  function stkBtn(m, photo) { return '<button type="button" class="r17-stk' + (photo ? '' : ' r17-stk--row') + '" data-r17="stk" data-m="' + m.id + '" aria-label="Stickers for ' + esc(nm(m.who)) + '’s ' + (photo ? 'photo' : 'moment') + '" aria-haspopup="menu" aria-expanded="false">' + R13.ic('sticker') + '</button>'; }
  /* a photo moment: the receipt-row header, the photo with its stickers, then the caption with the sticker button at its right. The lock removes
     "… stuck one on" (the stickers say it). */
  function pmHTML(m) {
    var me = m.who === 'you';
    return '<article class="b-pm r17-pm" data-m="' + m.id + '">' +
      (me ? '<div class="r17-rr">' + headInner(m) + '</div>' : '<button type="button" class="r17-rr" data-r17="friend" data-who="' + m.who + '" aria-label="' + esc(label(m)) + '">' + headInner(m) + '</button>') +
      '<div class="b-ph" data-ph="' + m.id + '"><img src="' + D.photos[m.photo] + '" alt="' + esc(nm(m.who)) + '’s photo" draggable="false">' +
        (R13.PLACED[m.id] || []).map(function (s) { return R13.placed(s, s[0] === 'you'); }).join('') + '</div>' +
      '<div class="b-pm__f" data-acts="' + m.id + '"><div class="b-pm__t">' + (m.cap ? '<p class="b-pm__c">' + esc(m.cap) + '</p>' : '') + '</div>' + stkBtn(m, true) + '</div></article>';
  }
  /* money moments without a photo: plain receipt rows (56), hairlines between, no box; the sticker button at the far right of the second line */
  function rowHTML(m) {
    var me = m.who === 'you';
    return '<div class="r17-row" data-pid="' + m.pool + '" data-who="' + m.who + '" data-m="' + m.id + '"><button type="button" class="r17-rowb" data-r17="' + (me ? 'pool' : 'friend') + '" data-pid="' + m.pool + '" data-who="' + m.who + '" aria-label="' + esc(label(m)) + '">' + headInner(m) + '</button>' + stkBtn(m, false) + '</div>';
  }
  /* the one group moment from R16 (fix 1-5): the receipt-row header (the Pool's own photo as its avatar, "Friday dinners unlocked a new look", the
     mini card and "Anyone in it can open it" 13 ink 3), then the Pool's covered card under the white peel cover, 240 wide, its corner up 15% */
  function sealedHTML() {
    var p = P('fd');
    return '<article class="r17-sl" data-m="sealed"><button type="button" class="r17-rr" data-r17="sealed" aria-label="Friday dinners unlocked a new look. Anyone in it can open it. Open it in Friday dinners">' +
      '<span class="r17-avw"><img class="r17-av" src="' + D.photos[p.cover] + '" alt=""></span>' +
      '<span class="r17-t"><span class="r17-l1"><b>Friday dinners</b> unlocked a new look</span><span class="r17-l2">' + mini('fd', lvOf('fd')) + '<span>Anyone in it can open it</span></span></span></button>' +
      '<button type="button" class="r17-sl__o" data-r17="sealed" tabindex="-1" aria-hidden="true">' + R16.sealedCard('fd', 'r16-pw--moment') + '</button></article>';
  }
  function feedHTML() {
    var out = '', ph = 0;
    allMoments().forEach(function (m) {
      if (m.photo && D.photos[m.photo]) { out += pmHTML(m); ph += 1; if (ph === 2) { out += sealedHTML(); } }
      else { out += rowHTML(m); }
    });
    return out;
  }
  /* faces row: people with new moments (newest first), a 2.5pt sky ring while new, none once seen; a tap opens their page */
  function freshOrder() {
    var seen = {}, out = [];
    allMoments().forEach(function (m) { if (m.who !== 'you' && !seen[m.who]) { seen[m.who] = 1; out.push(m.who); } });
    (D.fresh || []).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } });
    return out;
  }
  function faceHTML(id) {
    return '<button type="button" class="r17-face' + (S.seen[id] ? '' : ' is-new') + '" data-r17="friend" data-who="' + id + '" aria-label="' + esc(nm(id)) + (S.seen[id] ? '' : ', new moments') + '">' +
      '<img src="' + faceSrc(id) + '" alt="" draggable="false"><span aria-hidden="true">' + esc(nm(id)) + '</span></button>';
  }
  var SPIN = '<svg viewBox="0 0 28 28">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
    return '<rect x="12.8" y="2" width="2.4" height="7" rx="1.2" fill="currentColor" opacity="' + (0.25 + 0.75 * (1 - i / 8)).toFixed(2) + '" transform="rotate(' + (-i * 45) + ' 14 14)"/>';
  }).join('') + '</svg>';
  function renderMoments() {
    var s = sec('moments'); if (!s) { return; }
    s.classList.add('r17-m');
    s.innerHTML = '<div class="r17-ptr" id="r17ptr" aria-hidden="true">' + SPIN + '</div>' +
      '<div class="k-scroll" data-scroller id="r17msc"><div class="k-page r17-mpage" id="r17m"><div class="r17-mbody" id="r17mb">' +
      '<div class="p8-head"><h1 class="k-title">Moments</h1></div><p class="r17-lede">Only friends. Only Pools you’re in.</p>' +
      '<div class="r17-faces" id="r17faces" aria-label="Friends with new moments">' + freshOrder().map(faceHTML).join('') + '</div>' +
      '<div class="r17-feed" id="r17feed">' + feedHTML() + '</div>' +
      '<p class="r17-ex">Names, photos and amounts are examples.</p></div></div></div>' +
      '<canvas class="r17-fx" id="r17mfx" aria-hidden="true"></canvas>' +
      '<p class="r17-sr" role="status" aria-live="polite" id="r17mlive"></p>' +
      '<input class="b-file" id="r17file" type="file" accept="image/*" tabindex="-1" aria-hidden="true">';
    wireMoments(s);
  }
  /* the white cover at rest, its corner turned up 15% of its width (the R16 cover at rest), once it has a size */
  function restSealed(s) {
    var n = 0; (function go() { var w = $('.r17-sl .r16-pw--still', s); if (!w) { return; } if (!w.offsetWidth) { if (n++ < 60) { requestAnimationFrame(go); } return; } R16.restCovers(w.parentNode); })();
  }
  function scopeMoments() {
    R13.scope({
      stream: function () { var m = sec('moments'), f = sec('friend'); return m && !m.hidden && !(f && !f.hidden) ? $('#r17feed') : null; },
      scroll: function () { return $('#r17msc'); },
      headBottom: function () { var sc = $('#r17msc'); return sc ? sc.getBoundingClientRect().top + 12 : 12; },
      sec: function () { return sec('moments'); },
      file: function () { return $('#r17file'); },
      fill: fillPop
    });
  }
  function wireMoments(s) {
    scopeMoments();
    Object.keys(SPOTS17).forEach(function (k) { if (!R13.SPOTS[k]) { R13.SPOTS[k] = SPOTS17[k]; } });
    var f = $('#r17file', s); if (f) { f.addEventListener('change', function (e) { var file = e.target.files && e.target.files[0]; e.target.value = ''; if (file) { R13.makeFile(file); } }); }
    decorateStickers(s);
    restSealed(s);
    M.pullC = wirePullOn($('#r17msc', s), $('#r17mb', s), $('#r17ptr', s), function (back) { wait(calm ? 300 : 800, function () { back(live); }); });
    wireHolds(s); wireDouble(s);
    tiltLoop();
  }

  /* ---------- the vinyl sheen: each stuck sticker carries a faint diagonal white band that slides with the phone's tilt; its shadow shifts up to
     1.5pt. Nothing else on the page moves with tilt. ---------- */
  function decorateStickers(root) {
    $$('.r17-pm .b-stk', root || document).forEach(function (st) {
      if ($('.r17-sh', st)) { return; }
      var im = $('img', st); if (!im) { return; }
      var sh = document.createElement('i'); sh.className = 'r17-sh'; sh.setAttribute('aria-hidden', 'true');
      sh.style.webkitMaskImage = 'url("' + im.getAttribute('src') + '")'; sh.style.maskImage = 'url("' + im.getAttribute('src') + '")';
      st.appendChild(sh);
    });
  }
  var TL = { on: false, g: 0, b: 0 };
  function tiltLoop() {
    if (TL.on) { return; } TL.on = true;
    KT.anim(function (dt) {
      var s = sec('moments'); if (!s || !s.classList.contains('r17-m')) { TL.on = false; return false; }
      if (s.hidden || calm) { return true; }
      var T = KT.T, g = T.on ? cl(T.g / 0.45, -1, 1) : 0, b = T.on ? cl(T.b / 0.5, -1, 1) : 0, k = Math.min(1, (dt || 0) * 7);
      TL.g += (g - TL.g) * k; TL.b += (b - TL.b) * k;
      s.style.setProperty('--shx', (50 + TL.g * 60).toFixed(1) + '%');
      s.style.setProperty('--sx', (-TL.g).toFixed(3)); s.style.setProperty('--sy', (-TL.b * 0.6 + 0.4 * Math.abs(TL.g)).toFixed(3));
      return true;
    });
  }

  /* ---------- double-tap the photo: your most recent sticker (Drippy by default, your own once you've made one) slaps where you tapped, from 1.25
     to 1 on a spring with its tilt, thump (Instagram's double-tap, done as a Pool sticker) ---------- */
  function wireDouble(s) {
    var last = null;
    s.addEventListener('pointerup', function (e) {
      var ph = e.target.closest && e.target.closest('#r17feed .b-ph'); if (!ph || (e.button != null && e.button > 0)) { return; }
      if (M.pop || performance.now() - (M.popAt || 0) < 600) { last = null; return; }
      var now = performance.now();
      if (last && last.ph === ph && now - last.t < 320 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30) {
        last = null; var r = ph.getBoundingClientRect();
        stickAt(ph, (e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
        return;
      }
      last = { ph: ph, t: now, x: e.clientX, y: e.clientY };
    });
    s.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.b-ph')) { e.preventDefault(); } });
  }
  function recentSticker(ph) {
    var id = ph.getAttribute('data-ph'), m = D.moment(id) || {}, list = (R13.MINE || []).concat(['drippy']);
    for (var i = 0; i < list.length; i++) { var k = list[i], st = R13.STK[k]; if (st && !(st.from && st.from === m.photo)) { return k; } }
    return 'drippy';
  }
  function stickAt(ph, px, py) {
    var id = ph.getAttribute('data-ph'), k = recentSticker(ph), st = R13.STK[k], w = st.w || 56, pr = ph.getBoundingClientRect();
    var mx = (w * 0.38) / pr.width * 100, my = (w * 0.38) / pr.height * 100;
    px = Math.round(cl(px, mx, 100 - mx) * 10) / 10; py = Math.round(cl(py, my, 100 - my) * 10) / 10;
    var rot = R13.TILT[k] || 0, rec = ['you', k, px, py, rot];
    R13.PLACED[id] = (R13.PLACED[id] || []).filter(function (x) { return !(x[0] === 'you' && x[1] === k); }); R13.PLACED[id].push(rec);
    $$('.b-stk.is-mine[data-k="' + k + '"]', ph).forEach(function (e) { e.remove(); });
    ph.insertAdjacentHTML('beforeend', R13.placed(rec, true));
    var el = $$('.b-stk.is-mine[data-k="' + k + '"]', ph)[0]; decorateStickers(ph.parentNode);
    thump(); log('dbl:' + id + ':' + k);
    var lv = $('#r17mlive'); if (lv) { lv.textContent = 'You stuck ' + (st.name === 'your' ? 'your sticker' : st.name) + ' on ' + nm((D.moment(id) || { who: 'you' }).who) + '’s photo'; }
    if (!el || still) { return; }
    if (reduced) { el.style.opacity = '0'; tween(0.2, function (v) { el.style.opacity = String(v); }, function () { el.style.opacity = ''; }, function (u) { return u; }); return; }
    /* 1.25 → 1 on a spring (ζ about 0.5), the shadow lifted at first and snapping tight */
    KT.spring({ x0: 1.25, x1: 1, k: 520, c: 2 * 0.5 * Math.sqrt(520), eps: 0.002, veps: 0.02, set: function (v) {
      el.style.transform = 'translate(-50%,-50%) rotate(' + rot + 'deg) scale(' + v.toFixed(4) + ')'; el.style.setProperty('--lift', cl((v - 1) * 2.4, 0, 0.6).toFixed(3));
    }, done: function () { el.style.transform = ''; el.style.removeProperty('--lift'); } });
  }

  /* ---------- the sticker popover (the lock; his note: "one option for stickers, then if it's selected it shows options"): the sticker button
     or a long-press (450ms, a tick; Messages tapback) opens it as iOS's context-menu focus (Messages): nothing moves, the rest of the feed dims
     (white 60%), the moment stays sharp on a white plate, and a white pill with the float shadow floats above the button (under the moment when
     words sit above it) with your recent four and "+" to make one. On a photo, tap one and it flies onto a free spot, or drag it on, or flick it
     (the Pool page's own grab, lift, slap and flick); on a row, tap one and it slaps onto the avatar as a 28 die-cut. Tap anywhere to close. ---------- */
  function itemOf(el) { return el && el.closest ? el.closest('#r17feed .r17-pm, #r17feed .r17-row') : null; }
  function wireHolds(s) {
    var H = null;
    s.addEventListener('pointerdown', function (e) {
      var t = e.target.closest && e.target.closest('#r17feed .r17-rowb, #r17feed .b-ph'); if (!t || (e.button != null && e.button > 0) || M.pop) { return; }
      if (t.closest('#btray')) { return; }
      var item = itemOf(t);
      H = { item: item, x: e.clientX, y: e.clientY, t: setTimeout(function () { if (H && H.item === item) { H = null; openStickers(item, false, 'hold'); } }, 450) };
    });
    var stop = function () { if (H) { clearTimeout(H.t); H = null; } };
    s.addEventListener('pointermove', function (e) { if (H && Math.hypot(e.clientX - H.x, e.clientY - H.y) > 8) { stop(); } });
    s.addEventListener('pointerup', stop); s.addEventListener('pointercancel', stop);
    s.addEventListener('scroll', stop, true);
    s.addEventListener('contextmenu', function (e) { var item = itemOf(e.target); if (item && !e.target.closest('#btray')) { e.preventDefault(); if (!M.pop) { stop(); openStickers(item, false, 'hold'); } } });
    s.addEventListener('keydown', function (e) {
      var item = itemOf(e.target);
      if (item && (e.key === 'ContextMenu' || (e.key === 'F10' && e.shiftKey))) { e.preventDefault(); openStickers(item, true, 'key'); }
    });
  }
  function textHits(rect, root, skip) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), t;
    while ((t = w.nextNode())) {
      if (!t.textContent.trim() || (skip && skip.contains(t))) { continue; }
      var rg = document.createRange(); rg.selectNodeContents(t);
      var rs = rg.getClientRects();
      for (var i = 0; i < rs.length; i++) { var q = rs[i]; if (q.width && q.right > rect.left && q.left < rect.right && q.bottom > rect.top && q.top < rect.bottom) { return true; } }
    }
    return false;
  }
  /* the popover's recent four: on a photo they are the Pool page's own grabbable stickers; on a row, a tap sticks one on the avatar */
  function fillPop(row, id) {
    var item = $('#r17feed [data-m="' + id + '"]'), photo = !!(item && item.classList.contains('r17-pm')), keys = (R13.trayFor(id) || []).slice(0, 4);
    if (photo) { row.innerHTML = keys.map(R13.slotHTML).join(''); $$('.b-ts', row).forEach(R13.grabbable); }
    else { row.innerHTML = keys.map(function (k) { return '<button type="button" class="b-ts" role="menuitem" data-r17="tb" data-k="' + k + '" style="--r:' + (R13.TILT[k] || 0) + 'deg" aria-label="' + esc(R13.STK[k].name) + ' sticker"><img src="' + R13.STK[k].src + '" alt="" draggable="false"></button>'; }).join(''); }
  }
  function openStickers(item, kb, by) {
    if (!item) { return; }
    var same = M.pop && M.pop.item === item; closeStickers(true); if (same && by === 'btn') { return; }
    var body = $('#r17mb'), sc = $('#r17msc'), id = item.getAttribute('data-m'), btn = $('.r17-stk', item), photo = item.classList.contains('r17-pm');
    if (!body || !btn) { return; }
    tick(true); log('pop:' + id + ':' + (by || 'btn'));
    var dim = document.createElement('div'); dim.className = 'r17-dim'; dim.setAttribute('aria-hidden', 'true'); body.appendChild(dim);
    item.classList.add('r17-held'); btn.setAttribute('aria-expanded', 'true');
    body.insertAdjacentHTML('beforeend', '<div class="r17-tb" id="btray" data-id="' + id + '" role="' + (photo ? 'group' : 'menu') + '" aria-label="Stickers for ' + esc(nm(item.getAttribute('data-who') || (D.moment(id) || {}).who || 'you')) + '’s ' + (photo ? 'photo' : 'moment') + '">' +
      '<div class="r17-tb__r" id="btrayr"></div><button type="button" class="b-mk" data-b="make" aria-label="Make a sticker from a photo">' + R13.ic('make') + '</button></div>');
    var pop = $('#btray'); fillPop($('#btrayr', pop), id);
    var br = body.getBoundingClientRect(), bb = btn.getBoundingClientRect(), ir = item.getBoundingClientRect(), w = pop.offsetWidth, right = br.right;
    /* a photo: above its button, over the photo; a money row: above the row (as iMessage's tapbacks, the held row stays readable); under it when there's no room */
    var top0 = (sc || body).getBoundingClientRect().top + 8, under, at;
    if (photo) { var above = { left: right - w, right: right, top: bb.top - 8 - 56, bottom: bb.top - 4 }; under = textHits(above, body, item) || above.top < top0; at = bb.top - br.top - 64; }
    else { under = ir.top - 8 - 56 < top0; at = ir.top - br.top - 8 - 56; }
    pop.style.top = (under ? ir.bottom - br.top + 8 : at) + 'px';
    pop.style.left = (right - br.left - w) + 'px';
    pop.style.transformOrigin = '90% ' + (under ? '0%' : '100%');
    if (sc) { sc.style.overflowY = 'hidden'; }
    M.pop = { item: item, el: pop, dim: dim, btn: btn, photo: photo }; M.popAt = performance.now(); M.popBy = by || 'btn'; M.holdDown = by === 'hold'; M.eat = false;
    /* the Pool page's tray code closes it after a slap (900ms) or on an outside tap: follow it */
    KT.anim(function () { if (!M.pop || M.pop.el !== pop) { return false; } if (pop.id !== 'btray' || !pop.isConnected) { closeStickers(); return false; } return true; });
    if (kb) { var b0 = $('button', pop); if (b0) { b0.focus(); } }
    if (calm) { dim.style.opacity = '1'; return; }
    tween(0.18, function (v) { dim.style.opacity = String(v); });
    pop.style.opacity = '0'; pop.style.transform = 'translateY(' + (under ? -6 : 8) + 'px) scale(.9)';
    KT.spring({ x0: 0, x1: 1, k: 420, c: 2 * 0.8 * Math.sqrt(420), eps: 0.002, veps: 0.02, set: function (v) { pop.style.opacity = String(cl(v * 1.6, 0, 1)); pop.style.transform = v > 0.999 ? '' : 'translateY(' + ((under ? -6 : 8) * (1 - v)).toFixed(2) + 'px) scale(' + (0.9 + 0.1 * v).toFixed(4) + ')'; } });
    $$('.b-ts, .b-mk', pop).forEach(function (b, i) { b.style.transform = 'scale(.4)'; setTimeout(function () { KT.spring({ x0: 0, x1: 1, k: 380, c: 17, eps: 0.003, veps: 0.03, set: function (v) { b.style.transform = v > 0.999 ? '' : 'scale(' + (0.4 + 0.6 * v).toFixed(4) + ')'; } }); }, 30 + i * 26); });
  }
  function closeStickers(now) {
    var o = M.pop; if (!o) { return; } M.pop = null;
    var sc = $('#r17msc'); if (sc) { sc.style.overflowY = ''; }
    o.el.removeAttribute('id'); var r = $('#btrayr', o.el); if (r) { r.removeAttribute('id'); } o.el.style.pointerEvents = 'none';
    o.btn.setAttribute('aria-expanded', 'false');
    var gone = function () { o.el.remove(); o.dim.remove(); o.item.classList.remove('r17-held'); };
    if (now || calm) { gone(); return; }
    var a0 = +getComputedStyle(o.el).opacity || 1;
    tween(0.18, function (v) { o.el.style.opacity = String(a0 * (1 - v)); o.dim.style.opacity = String(1 - v); }, gone);
  }
  function pickTapback(btn) {
    var o = M.pop; if (!o || o.photo) { return; }
    var k = btn.getAttribute('data-k'), row = o.item, id = row.getAttribute('data-m'), avw = $('.r17-avw', row), ar = appRect();
    var im = $('img', btn).getBoundingClientRect(), aw = avw.getBoundingClientRect();
    /* to the avatar's bottom-right, where the 28 die-cut sits (right −6, bottom −7) */
    var x0 = im.left + im.width / 2 - ar.left, y0 = im.top + im.height / 2 - ar.top, x1 = aw.right - ar.left + 6 - 14, y1 = aw.bottom - ar.top + 7 - 14;
    var fly = document.createElement('div'); fly.className = 'r17-fly'; fly.innerHTML = '<img src="' + R13.STK[k].src + '" alt="">';
    fly.style.width = '44px'; fly.style.height = '44px'; $('#app').appendChild(fly);
    btn.style.visibility = 'hidden';
    var rot0 = R13.TILT[k] || 0, done = function () {
      fly.remove(); M.tb[id] = k;
      var old = $('.r17-tbk', avw); if (old) { old.remove(); }
      avw.insertAdjacentHTML('beforeend', tbHTML(id));
      var el = $('.r17-tbk', avw); thump(); log('tapped:' + id + ':' + k);
      var lv = $('#r17mlive'); if (lv) { lv.textContent = 'You stuck ' + R13.STK[k].name + ' on ' + nm(row.getAttribute('data-who')) + '’s moment'; }
      if (el && !calm) { KT.spring({ x0: 1.3, x1: 1, k: 520, c: 2 * 0.5 * Math.sqrt(520), eps: 0.002, veps: 0.02, set: function (v) { el.style.transform = 'rotate(' + rot0 + 'deg) scale(' + v.toFixed(4) + ')'; }, done: function () { el.style.transform = ''; } }); }
      closeStickers();
    };
    if (calm) { done(); return; }
    var t = 0, Dur = 0.36;
    KT.anim(function (dt) {
      t += dt; var u = cl(t / Dur, 0, 1), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      var x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e - 46 * Math.sin(Math.PI * u), sc1 = (44 + (28 - 44) * e) / 44 * (1 + 0.15 * Math.sin(Math.PI * u));
      fly.style.transform = 'translate(' + (x - 22).toFixed(2) + 'px,' + (y - 22).toFixed(2) + 'px) rotate(' + rot0 + 'deg) scale(' + sc1.toFixed(4) + ')';
      fly.style.setProperty('--lift', Math.sin(Math.PI * u).toFixed(3));
      if (u >= 1) { done(); return false; }
      return true;
    });
  }

  /* ---------- pull to refresh (the familiar iOS spinner): pull past 64pt at the top and let go; the spinner turns, then a friend's add arrives ---------- */
  function wirePullOn(sc, body, sp, act) {
    if (!sc || !body || !sp) { return null; }
    var C = { pull: 0, busy: false }, P0 = null;
    C.setPull = function (d) {
      C.pull = d; body.style.transform = d ? 'translateY(' + d.toFixed(1) + 'px)' : '';
      var u = cl(d / 64, 0, 1); sp.style.opacity = String(u); sp.style.transform = 'translateY(' + Math.max(0, d / 2 - 22).toFixed(1) + 'px) rotate(' + (u * 180).toFixed(0) + 'deg)';
    };
    C.settle = function (from, to, done) { if (calm) { C.setPull(to); if (done) { done(); } return; } KT.spring({ x0: from, x1: to, k: 300, c: 2 * 0.9 * Math.sqrt(300), eps: 0.3, veps: 3, set: function (v) { C.setPull(Math.max(0, v)); }, done: done }); };
    C.refresh = function (from) {
      C.busy = true; log('refresh');
      var hold = function () {
        sp.classList.add('is-spin'); sp.style.opacity = '1';
        act(function (after) { C.settle(C.pull || 56, 0, function () { sp.classList.remove('is-spin'); sp.style.opacity = '0'; C.busy = false; if (after) { after(); } }); });
      };
      if (calm) { C.setPull(56); hold(); return; }
      C.settle(from, 56, hold);
    };
    var start = function (y) { if (sc.scrollTop > 0 || C.busy || M.pop) { return; } P0 = { y: y, d: 0, armed: false }; };
    var move = function (y, e) {
      if (!P0) { return false; }
      var dy = y - P0.y; if (dy <= 0) { if (P0.d) { C.setPull(0); } P0.d = 0; return false; }
      if (sc.scrollTop > 0) { P0 = null; C.setPull(0); return false; }
      var d = 120 * (1 - Math.exp(-dy / 200)); P0.d = d; C.setPull(d);
      if (!P0.armed && d >= 64) { P0.armed = true; tick(); }
      if (P0.armed && d < 56) { P0.armed = false; }
      if (e && e.cancelable) { e.preventDefault(); }
      return true;
    };
    var end = function () { if (!P0) { return; } var go = P0.armed, d0 = P0.d; P0 = null; if (go) { C.refresh(d0); } else if (d0) { C.settle(d0, 0); } };
    sc.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { start(e.touches[0].clientY); } }, { passive: true });
    sc.addEventListener('touchmove', function (e) { if (P0 && e.touches.length === 1) { move(e.touches[0].clientY, e); } }, { passive: false });
    sc.addEventListener('touchend', end); sc.addEventListener('touchcancel', end);
    sc.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && e.button === 0 && !(e.target.closest && e.target.closest('.b-tray, .r17-tb, .r17-vb, .r17-pin'))) { start(e.clientY); } });
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && P0) { move(e.clientY); } });
    window.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') { end(); } });
    return C;
  }

  /* ---------- a friend's add arrives (&r17=live, or pull to refresh), fix 1-3: the slot at the top of the feed opens from 0 to the row's height
     as the row fades in (the rows under it move down with it, nothing draws over them); in the faces row the faces ahead of Kayla spring aside
     and her face comes in at the front once there's room. Then the locked drop (12pt) forms on the new row's avatar and lets go within
     150ms (it never rests there: fix 2-4), falls on gravity under the name into the row's mini Pool card: a tiny crown and a white ripple at
     its surface, and its water rises 0.80 → 0.95 with a lighter surface line for 600ms. A tick as it lets go, a soft thump as it lands. ---------- */
  function live() {
    var feed = $('#r17feed'), sc = $('#r17msc'); if (!feed || M.living) { return; }
    M.living = true; M.n += 1;
    var m = { id: 'r17l' + M.n, who: 'maya', kind: 'add', amount: 20, pool: 'fd', ago: 'Just now', photo: null };
    var lv0 = lvOf('fd'), lv1 = Math.min(0.95, lv0 + 0.15);
    M.live.unshift(m); S.seen.maya = false;
    if (sc && sc.scrollTop > 0 && !calm) { sc.scrollTop = 0; }
    var say = $('#r17mlive'); if (say) { say.textContent = 'Kayla added $20 to Friday dinners'; }
    var fr = $('#r17faces'), old = {};
    if (fr) { fr.scrollLeft = 0; $$('.r17-face', fr).forEach(function (f) { old[f.getAttribute('data-who')] = f.getBoundingClientRect().left; }); fr.innerHTML = freshOrder().map(faceHTML).join(''); }
    feed.insertAdjacentHTML('afterbegin', '<div class="r17-slot">' + rowHTML(m) + '</div>');
    var slot = feed.firstElementChild, row = slot.firstElementChild, h = row.offsetHeight, card = $('.r17-mini', row);
    if (card) { card.style.setProperty('--lv', lv0); }
    var unslot = function () { if (slot.parentNode) { slot.parentNode.replaceChild(row, slot); } row.style.opacity = ''; };
    if (calm) {
      unslot(); M.lv.fd = lv1; if (card) { card.style.setProperty('--lv', lv1); } M.living = false; log('live:calm');
      if (reduced) { row.style.opacity = '0'; tween(0.2, function (v) { row.style.opacity = String(v); }, null, function (u) { return u; }); }
      return;
    }
    if (fr) {
      var kf = $('.r17-face[data-who="maya"]', fr);
      $$('.r17-face', fr).forEach(function (f) {
        var x0 = old[f.getAttribute('data-who')]; if (f === kf || x0 == null) { return; }
        var dx = x0 - f.getBoundingClientRect().left; if (Math.abs(dx) < 1) { return; }
        f.style.transform = 'translateX(' + dx + 'px)';
        KT.spring({ x0: dx, x1: 0, k: 300, c: 2 * 0.9 * Math.sqrt(300), eps: 0.3, veps: 3, set: function (v) { f.style.transform = Math.abs(v) < 0.3 ? '' : 'translateX(' + v.toFixed(2) + 'px)'; } });
      });
      if (kf && old.maya != null && Math.abs(old.maya - kf.getBoundingClientRect().left) > 1) {
        kf.style.opacity = '0'; kf.style.transform = 'scale(.6)';
        wait(170, function () {
          tween(0.2, function (v) { kf.style.opacity = String(v); }, function () { kf.style.opacity = ''; });
          KT.spring({ x0: 0.6, x1: 1, k: 420, c: 2 * 0.7 * Math.sqrt(420), eps: 0.002, veps: 0.02, set: function (v) { kf.style.transform = 'scale(' + v.toFixed(4) + ')'; }, done: function () { kf.style.transform = ''; } });
        });
      }
    }
    slot.style.height = '0px'; slot.style.marginBottom = '-24px'; row.style.opacity = '0';
    tween(0.24, function (v) { row.style.opacity = String(v); });
    KT.spring({ x0: 0, x1: 1, k: 260, c: 2 * 0.9 * Math.sqrt(260), eps: 0.002, veps: 0.02, set: function (v) {
      var u = Math.max(0, v); slot.style.height = (h * u).toFixed(2) + 'px'; slot.style.marginBottom = (-24 * (1 - Math.min(1, u))).toFixed(2) + 'px';
    }, done: unslot });
    log('live:row');
    wait(420, function () {
      var av = $('.r17-av', row);
      if (!av || !card) { M.lv.fd = lv1; M.living = false; return; }
      dropInto(av, card, pc('fd'), function () { M.lv.fd = lv1; riseMini(card, lv0, lv1); M.living = false; log('live:landed'); });
    });
  }
  /* the rise reads at arm's length: the level eases up over 0.6s with a lighter surface line that shows for 600ms */
  function riseMini(card, a, b) {
    card.classList.add('is-rise'); clearTimeout(card._rh); card._rh = setTimeout(function () { card.classList.remove('is-rise'); }, still ? 0 : 600);
    tween(0.6, function (v) { card.style.setProperty('--lv', (a + (b - a) * v).toFixed(4)); });
  }
  /* the locked drop (the Pool page's: a bead swells and necks, a teardrop falls under gravity, about 11pt) */
  function tear(c, x, y, r, L) {
    var tip = y - r - L;
    c.beginPath(); c.moveTo(x, tip);
    c.bezierCurveTo(x + r * 0.16, tip + L * 0.6, x + r, y - r * 0.95, x + r, y);
    c.arc(x, y, r, 0, Math.PI);
    c.bezierCurveTo(x - r, y - r * 0.95, x - r * 0.16, tip + L * 0.6, x, tip);
    c.closePath(); c.fill();
  }
  function fxCanvas(cv) {
    var host = cv.parentNode, r = host.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return { c: c, W: r.width, H: r.height, r: r };
  }
  function dropInto(av, card, col, done) {
    var cv = $('#r17mfx'); if (!cv) { done(); return; }
    var fx = fxCanvas(cv), ar = av.getBoundingClientRect(), cr = card.getBoundingClientRect(), R = 6, G = 1900, ox = fx.r.left, oy = fx.r.top;
    /* it forms on the avatar's right rim, just under the middle (under the name's baseline), and lets go at once; it falls on gravity
       (rising about 3pt first) into the middle of the card's surface, so it crosses no word */
    var rad = ar.width / 2, my = 5, bx = ar.left + ar.width / 2 + Math.sqrt(rad * rad - my * my) - ox, by = ar.top + ar.height / 2 + my - oy;
    var xs = cr.left + cr.width / 2 - ox, surf = cr.top + cr.height * (1 - lvOf('fd')) - oy;
    var t = 0, phase = 0, x = 0, y = 0, vx = 0, vy = 0, crown = null, ring = null;
    KT.anim(function (dt) {
      t += dt; var c = fx.c; c.clearRect(0, 0, fx.W, fx.H); c.fillStyle = col.top;
      if (phase === 0) {
        /* 0 → 150ms: the bead swells off the rim and necks; then it goes */
        var k = Math.min(1, t / 0.15), r = R * (0.35 + 0.65 * k), neck = 2.6 * (1 - k), cx0 = bx + r * 0.95;
        c.beginPath(); c.moveTo(bx - 1, by - neck - (neck > 0 ? r * 0.3 : 0));
        c.bezierCurveTo(cx0 - r * 0.8, by - neck, cx0 - r * 0.7, by - r, cx0, by - r);
        c.arc(cx0, by, r, -Math.PI / 2, Math.PI / 2, false);
        c.bezierCurveTo(cx0 - r * 0.7, by + r, cx0 - r * 0.8, by + neck, bx - 1, by + neck + (neck > 0 ? r * 0.3 : 0));
        c.closePath(); c.fill();
        if (t >= 0.15) {
          phase = 1; x = cx0; y = by; tick(); log('drop:fall');
          var T = 0.2; vx = (xs - x) / T; vy = ((surf - R * 0.4 - y) - 0.5 * G * T * T) / T;
        }
        return true;
      }
      if (phase === 1) {
        vy += G * dt; x += vx * dt; y += vy * dt;
        c.save(); c.translate(x, y); c.rotate(Math.atan2(vy, vx) - Math.PI / 2); tear(c, 0, 0, R, R * (0.45 + Math.min(0.45, Math.hypot(vx, vy) / 1300))); c.restore();
        if (x >= xs - 0.5 || (vy > 0 && y + R * 0.4 >= surf)) {
          phase = 2; t = 0; thump(); log('drop:land'); done();
          crown = [-1, -0.35, 0.35, 1].map(function (q) { return { x: xs + q * 4, y: surf, vx: q * 34, vy: -105 - (1 - Math.abs(q)) * 25, r: 1.4 }; });
          ring = { t: 0 };
        }
        return true;
      }
      /* the crown (a few flat droplets thrown up from the surface, falling back) and a white ripple, inside the card's width */
      var any = false;
      crown.forEach(function (d) { d.vy += G * 0.8 * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.y < surf + 1) { any = true; c.beginPath(); c.arc(d.x, d.y, d.r, 0, 2 * Math.PI); c.fill(); } });
      ring.t += dt; var u = cl(ring.t / 0.5, 0, 1);
      if (u < 1) { any = true; c.save(); c.globalAlpha = 0.9 * (1 - u); c.strokeStyle = '#FFFFFF'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(xs, surf + 1.5, 2 + 8 * u, 0.8 + 1.6 * u, 0, 0, 2 * Math.PI); c.stroke(); c.restore(); }
      if (!any) { c.clearRect(0, 0, fx.W, fx.H); return false; }
      return true;
    });
  }
  /* =====================================================================================================================================
     2 · A friend's page (pushed from Moments: a face, an avatar or a name in the feed)
     ===================================================================================================================================== */
  var FR = { who: null, from: null };
  function shared(id) { return D.pools.filter(function (p) { return p.members.indexOf(id) >= 0 && p.members.indexOf('you') >= 0; }); }
  /* square crops of a 350 × 296 frame: where a sticker stuck on the feed's photo sits on the square tile (object-fit: cover both ways) */
  var AR = { hotpot: 1, flash: 1, peace: 1, laugh: 640 / 427 };
  /* older photo moments from the same Pools (examples), so the grid shows two rows (fix 1-9); they live only on friends' pages */
  /* fix 2-6: only moments from the Pools you share, never photos that show up as strangers' open Pools in Discover. The repo has three such
     photos plus a closer one from the Spring trip afternoon (an example), so the grid is four in a 2 × 2 */
  var OLDER = [{ id: 'g1', who: 'kai', pool: 'st', src: 'img/st-close.webp', cap: 'a closer one' }];
  function tileSrc(m) { return m.src || D.photos[m.photo]; }
  /* the covered card face at 44 × 28 (radius 6): the Pool's water with its deepening and a 1px white 16% top edge, no words */
  function cardFace(top, deep, cls) { return '<span class="r17-cf' + (cls ? ' ' + cls : '') + '" style="--mc-a:' + top + ';--mc-b:' + deep + '" aria-hidden="true"></span>'; }
  function toTile(photo, px, py) {
    var a = AR[photo] || 1, fa = 350 / 296;
    var fw = a > fa ? fa / a : 1, fh = a > fa ? 1 : a / fa; /* the frame's visible part of the image (fractions) */
    var tw = a > 1 ? 1 / a : 1, th = a > 1 ? 1 : a;          /* the square's visible part */
    var ix = (1 - fw) / 2 + fw * px / 100, iy = (1 - fh) / 2 + fh * py / 100;
    return [((ix - (1 - tw) / 2) / tw) * 100, ((iy - (1 - th) / 2) / th) * 100];
  }
  function tileHTML(m, withSticker) {
    var st = !withSticker ? '' : (R13.PLACED[m.id] || []).slice(0, 1).map(function (s) {
      var k = R13.STK[s[1]] ? s[1] : 'drippy', q = toTile(m.photo, s[2], s[3]); if (q[0] < 4 || q[0] > 96 || q[1] < 4 || q[1] > 96) { return ''; }
      return '<span class="r17-ts" style="left:' + q[0].toFixed(1) + '%;top:' + q[1].toFixed(1) + '%;--r:' + s[4] + 'deg"><img src="' + R13.STK[k].src + '" alt="" draggable="false"></span>';
    }).join('');
    var p = P(m.pool);
    return '<button type="button" class="r17-tile" data-r17="tile" data-pid="' + m.pool + '" data-mid="' + m.id + '" aria-label="' + esc(nm(m.who) + '’s photo in ' + (p ? p.name : '') + (m.cap ? ', ' + m.cap : '')) + '">' +
      '<img src="' + tileSrc(m) + '" alt="" draggable="false">' + st + '</button>';
  }
  /* 17f · the friend's actions, locked (his 17d ratings: Make a plan yes 8, Message yes 7, Start a Pool no, the no-shared-Pool rule no). The sun
     "Make a plan with Nia" opens the sheet of the Pools you share; Message is the quiet second action on its left in the same dock, a 52 round
     white button with a speech bubble (Instagram's profile: Follow, then Message), and opens the Pool of two. Everyone gets the same two;
     with no shared Pool (Imani) the sheet lists only "A new Pool with Imani". */
  var BUBBLE = '<svg class="r17-msg__i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4.5c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-1 0-1.9-.1-2.8-.4L5 19.5l1.2-3.6C4.5 14.6 3.5 13.1 3.5 11.5c0-3.9 3.8-7 8.5-7z"/></svg>';
  function actHTML(id) {
    var name = esc(nm(id));
    return '<button type="button" class="r17-msg" data-r17="dm" aria-label="Message ' + name + '">' + BUBBLE + '</button>' +
      '<button type="button" class="r17-sun" data-r17="plan" aria-haspopup="dialog">Make a plan with ' + name + '</button>';
  }
  function friendHTML(id) {
    var pools = shared(id), ids = pools.map(function (p) { return p.id; }), name = nm(id);
    var ms = allMoments().filter(function (m) { return m.photo && D.photos[m.photo] && ids.indexOf(m.pool) >= 0; })
      .concat(OLDER.filter(function (m) { return ids.indexOf(m.pool) >= 0; }));
    ms = ms.slice(0, ms.length >= 6 ? 6 : ms.length >= 4 ? 4 : ms.length);
    var stuck = -1; ms.forEach(function (m, i) { if (stuck < 0 && !m.src && (R13.PLACED[m.id] || []).length) { stuck = i; } }); /* one tile carries a small stuck sticker */
    var body = pools.length ?
      '<section class="r17-fsec"><h2 class="r17-h">Pools you share</h2><ul class="r17-prows">' + pools.map(function (p) {
        var c = pc(p.id);
        return '<li><button type="button" class="r17-prow" data-r17="pool" data-pid="' + p.id + '">' + cardFace(c.top, c.deep) +
          '<span class="r17-t"><b>' + esc(p.name) + '</b><span class="r17-mkl">' + R16.mark(p.id, 'meta') + '</span></span>' + ico('chev', 'r17-chev') + '</button></li>';
      }).join('') + '</ul></section>' +
      '<section class="r17-fsec"><h2 class="r17-h">Moments together</h2><div class="r17-grid' + (ms.length <= 4 ? ' r17-grid--2' : '') + '">' + ms.map(function (m, i) { return tileHTML(m, i === stuck); }).join('') + '</div>' +
      '<p class="r17-cap">Only moments from Pools you’re both in · Example</p></section>'
      : '<p class="r17-none">No Pools together yet</p><p class="r17-cap r17-cap--c">Example</p>';
    return '<header class="r17-ftop"><button type="button" class="r17-back" data-r17="back" aria-label="Back to Moments">' + ico('back') + '<span>Moments</span></button></header>' +
      '<div class="r17-fsc" id="r17fsc"><div class="k-page">' +
      '<div class="r17-fhead"><img src="' + faceSrc(id) + '" alt=""><h1 class="r17-fname">' + esc(name) + '</h1>' + (pools.length ? '<p>In ' + pools.length + ' Pool' + (pools.length === 1 ? '' : 's') + ' with you</p>' : '') + '</div>' +
      body + '</div></div>' +
      '<div class="r17-dock r17-dock--two">' + actHTML(id) + '</div>';
  }
  function pushFriend(id, now) {
    if (!init()) { return; }
    id = WHO[id] || id; if (!D.people[id] || id === 'you') { return; }
    closeStickers(true); if (R13.closeTray) { R13.closeTray(true); }
    S.seen[id] = true; $$('#r17faces .r17-face[data-who="' + id + '"]').forEach(function (f) { f.classList.remove('is-new'); });
    var app = $('#app'), s = sec('friend');
    if (!s) { s = document.createElement('section'); s.id = 's-friend'; s.className = 'k-screen p8-scr p8-pushed r17-fr'; app.insertBefore(s, $('#tabbar')); }
    s.setAttribute('aria-label', nm(id)); s.innerHTML = friendHTML(id); s.hidden = false; s.classList.remove('is-scrolled');
    FR.who = id; FR.url = FR.url || location.pathname + location.search;
    var sc = $('#r17fsc', s); sc.addEventListener('scroll', function () { s.classList.toggle('is-scrolled', sc.scrollTop > 8); }, { passive: true });
    tabs(false); urlFriend(id); log('friend:' + id);
    wireSwipe(s);
    var under = sec('moments');
    if (now || calm) { s.style.transform = ''; if (reduced && !now) { s.style.opacity = '0'; tween(0.2, function (v) { s.style.opacity = String(v); }, function () { s.style.opacity = ''; }, function (u) { return u; }); } if (under) { under.inert = true; } return; }
    s.style.transform = 'translateX(100%)'; s.getBoundingClientRect();
    tween(0.24, function (v) { s.style.transform = v >= 1 ? '' : 'translateX(' + (100 * (1 - v)).toFixed(2) + '%)'; if (under) { under.style.transform = v >= 1 ? 'translateX(-30%)' : 'translateX(' + (-30 * v).toFixed(2) + '%)'; } },
      function () { if (under) { under.style.transform = ''; under.inert = true; } });
  }
  function popFriend(now, after) {
    popDM(true); if (FR.sheet) { closePlan(); }
    var s = sec('friend'); if (!s || s.hidden) { if (after) { after(); } return; }
    var under = sec('moments'); if (under) { under.inert = false; }
    var fin = function () { s.hidden = true; s.style.transform = ''; s.style.opacity = ''; if (under) { under.style.transform = ''; } FR.who = null; if (after) { after(); } };
    if (!after) { tabs(true); urlBack(); }
    if (now || calm) { if (reduced && !now) { tween(0.2, function (v) { s.style.opacity = String(1 - v); }, fin, function (u) { return u; }); } else { fin(); } return; }
    var x0 = s._dx || 0; s._dx = 0;
    tween(0.24, function (v) { var x = x0 + (390 - x0) * v; s.style.transform = 'translateX(' + x.toFixed(1) + 'px)'; if (under) { under.style.transform = 'translateX(' + (-117 * (1 - x / 390)).toFixed(1) + 'px)'; } }, fin);
  }
  /* swipe-back from the left edge (iOS): the page follows the finger; let go past a third (or flick) and it pops, else it springs back */
  function wireSwipe(s) {
    if (s._sw) { return; } s._sw = 1;
    var G = null, under = function () { return sec('moments'); };
    s.addEventListener('pointerdown', function (e) { if (e.clientX - appRect().left > 20 || calm || (e.target.closest && e.target.closest('button'))) { return; } G = { x: e.clientX, t: performance.now(), dx: 0, v: 0 }; try { s.setPointerCapture(e.pointerId); } catch (er) {} });
    s.addEventListener('pointermove', function (e) {
      if (!G) { return; } var dx = Math.max(0, e.clientX - G.x), now = performance.now(); G.v = (dx - G.dx) / Math.max(1, now - G.t) * 1000; G.t = now; G.dx = dx;
      s.style.transform = 'translateX(' + dx + 'px)'; var u = under(); if (u) { u.inert = false; u.style.transform = 'translateX(' + (-117 * (1 - dx / 390)).toFixed(1) + 'px)'; }
    });
    var up = function () {
      if (!G) { return; } var g = G; G = null;
      if (g.dx > 130 || g.v > 600) { s._dx = g.dx; popFriend(); return; }
      var d0 = g.dx; KT.spring({ x0: d0, x1: 0, k: 400, c: 2 * 0.9 * 20, eps: 0.3, veps: 3, set: function (v) { s.style.transform = v < 0.3 ? '' : 'translateX(' + v.toFixed(1) + 'px)'; var u = under(); if (u) { u.style.transform = v < 0.3 ? '' : 'translateX(' + (-117 * (1 - v / 390)).toFixed(1) + 'px)'; } }, done: function () { var u = under(); if (u) { u.inert = true; } } });
    };
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
  }
  /* option 1 · "Plan with Nia in…": the R15 sheet (as is) listing the Pools you share (the 44 × 28 card, the name) and, last, a new Pool */
  function openPlan(from) {
    var id = FR.who, R15K = window.R15 && window.R15.kit; if (!id || !R15K || R15K.top()) { return; }
    var name = esc(nm(id)), page = sec('friend');
    var html = '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r17="planx" aria-label="Close"><svg class="r15-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h1 class="r15-title" id="r17pt" tabindex="-1">Plan with ' + name + ' in…</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
      '<ul class="r17-plan">' + shared(id).map(function (p) { var c = pc(p.id); return '<li><button type="button" class="r17-prow" data-r17="planin" data-pid="' + p.id + '">' + cardFace(c.top, c.deep) + '<span class="r17-t"><b>' + esc(p.name) + '</b></span>' + ico('chev', 'r17-chev') + '</button></li>'; }).join('') +
      '<li><button type="button" class="r17-prow" data-r17="plannew"><span class="r17-cf r17-cf--new" aria-hidden="true">' + ico('plus') + '</span><span class="r17-t"><b>A new Pool with ' + name + '</b></span>' + ico('chev', 'r17-chev') + '</button></li></ul>';
    /* the page behind steps back as an iOS page sheet, on R16's neutral frame; Moments under it stays out of sight */
    $('#app').classList.add('r16-behind', 'r17-planning');
    var SH = R15K.openSheet({ cls: 'r15-sheet--fit r17-sheet', page: page, from: from, labelledby: 'r17pt', html: html, onClose: function () { FR.sheet = null; /* the page scales back first (its transition), then Moments may show again */ setTimeout(function () { if (!R15K.top()) { $('#app').classList.remove('r16-behind', 'r17-planning'); } }, calm ? 0 : 450); } });
    FR.sheet = SH; R15K.riseSheet(SH); tick(); log('plan:open');
  }
  function closePlan(after) { var R15K = window.R15 && window.R15.kit, SH = FR.sheet; FR.sheet = null; if (R15K && SH) { R15K.closeSheet(SH, after); } else if (after) { after(); } }
  /* option 2 · "Message Nia": a Pool of two with no money needed (a Pool page shell: the header, an empty state, the composer with Drippy’s button) */
  function pushDM(now) {
    var id = FR.who; if (!id) { return; }
    var app = $('#app'), s = sec('dm'), name = esc(nm(id));
    if (!s) { s = document.createElement('section'); s.id = 's-dm'; s.className = 'k-screen p8-scr p8-pushed r17-dm'; app.insertBefore(s, $('#tabbar')); }
    s.setAttribute('aria-label', 'You and ' + nm(id));
    s.innerHTML = '<header class="b-head r17-dmhead"><div class="b-bar"><button class="b-circ" data-r17="dmback" aria-label="Back to ' + name + '">' + ico('back') + '</button><span></span></div>' +
      '<div class="b-ctr"><h1 class="b-name">You and ' + name + '</h1><p class="b-cline">A Pool of two · Example</p></div></header>' +
      '<div class="r17-dmbody"><span class="r17-dmf"><img src="' + faceSrc(id) + '" alt=""><img src="' + faceSrc('you') + '" alt=""></span>' +
      '<p class="r17-dmempty">Say hi, share a moment or plan something. Money is optional here.</p></div>' +
      '<div class="b-comp r17-dmcomp"><form class="b-form" data-r17form autocomplete="off">' +
      '<button type="button" class="b-plus" data-r17="dmplus" aria-label="Add money to this Pool">' + ico('plus') + '</button>' +
      '<input type="text" placeholder="Message ' + name + '" aria-label="Message ' + name + '" enterkeyhint="send">' +
      '<button type="button" class="b-dri" data-r17="dmdri" aria-label="Ask Drippy"><img src="' + D.drippyImg + '" alt="" draggable="false"></button>' +
      '<button type="submit" class="b-send" aria-label="Send">' + ico('send') + '</button></form></div>';
    var f = $('form', s), inp = $('input', s);
    inp.addEventListener('input', function () { f.classList.toggle('has-text', !!inp.value.trim()); });
    f.addEventListener('submit', function (e) { e.preventDefault(); if (inp.value.trim()) { toast('Example · messages send in the app'); inp.value = ''; f.classList.remove('has-text'); } });
    s.hidden = false; log('dm:' + id);
    var under = sec('friend'); if (under) { under.inert = true; }
    if (now || calm) { return; }
    s.style.transform = 'translateX(100%)'; s.getBoundingClientRect();
    tween(0.24, function (v) { s.style.transform = v >= 1 ? '' : 'translateX(' + (100 * (1 - v)).toFixed(2) + '%)'; });
  }
  function popDM(now) {
    var s = sec('dm'); if (!s || s.hidden) { return; }
    var under = sec('friend'); if (under) { under.inert = false; }
    var fin = function () { s.hidden = true; s.style.transform = ''; };
    if (now || calm) { fin(); return; }
    tween(0.24, function (v) { s.style.transform = 'translateX(' + (100 * v).toFixed(2) + '%)'; }, fin);
  }
  function tabs(on) { var tb = $('#tabbar'); if (!tb) { return; } tb.classList.toggle('is-hidden', !on); tb.setAttribute('aria-hidden', String(!on)); if ('inert' in tb) { tb.inert = !on; } }
  function urlFriend(id) {
    var key = Object.keys(WHO).filter(function (k) { return WHO[k] === id; })[0] || id;
    try { history.replaceState(null, '', location.pathname + '?s=friend&who=' + key + (qs.get('v') ? '&v=' + qs.get('v') : '') + (still ? '&still=1' : '')); } catch (e) {}
    if (window.R6SW) { window.R6SW.at('friend'); }
  }
  function urlBack() { if (FR.url) { try { history.replaceState(null, '', FR.url.replace(/s=friend(&who=[a-z]+)?/, 's=moments')); } catch (e) {} } FR.url = null; if (window.R6SW) { window.R6SW.at('moments'); } }
  /* open a Pool from Moments or a friend's page; its back comes home to Moments */
  function openPool(pid, at) {
    var fs = sec('friend'), fromFriend = fs && !fs.hidden;
    closeStickers(true); if (R13.closeTray) { R13.closeTray(true); }
    /* from a friend's page the Pool slides in over it (the friend's page drops under the pushed Pool), then it goes */
    if (fromFriend) { FR.leaving = true; fs.style.zIndex = '9'; }
    window.P8.showPool(pid || 'fd'); S.poolFrom = 'moments'; S.tab = 'moments';
    if (fromFriend) { wait(calm ? 0 : 460, function () { FR.leaving = false; fs.style.zIndex = ''; popFriend(true, function () { FR.url = null; }); }); }
    if (at) {
      wait(calm ? 60 : 520, function () {
        var sc = $('#bscroll'), el = at === 'sealed' ? $('#r16sm') : $('#cstream [data-m="' + at + '"]');
        if (at === 'sealed' && !el && R16.pushSealed) { R16.pushSealed(false); el = $('#r16sm'); }
        if (sc && el) { var hb = $('#bhead') ? $('#bhead').getBoundingClientRect().bottom : 120; sc.scrollTop = sc.scrollTop + el.getBoundingClientRect().top - hb - 16; }
      });
    }
  }

  /* =====================================================================================================================================
     3 · Discover: the light radar, one filter, the list, one rank row
     ===================================================================================================================================== */
  /* example positions on the radar: pt from you at the centre (1 mi = 84pt); the distance in the list is read from the same numbers. Laid out
     by a search (fix 2-1): nothing between 5 and 7 o'clock, Finals study session in the top quarter, Pickup basketball at about 8 o'clock, Hot
     pot night at 9; every name inside the page padding, 8pt off the rings, the field's 40pt bottom blend and the filter; "0.5 mi" and "1 mi" stand
     alone under their rings, 24pt clear of every pin; every pin inside the ripples' reach. Morning trail loop shows only under Outdoors.
     Each open Pool has one of the Pool colours, shown only inside its page: sky or red for now (fix 2-8; the ink tint reads grey and the sun
     tint cream as full pages, both at the gate). */
  var MI = 84;
  var RAD = { court: [-103, 71, 'sky'], games: [104, 53, 'red'], study: [35, -136, 'sky'], food: [-133, -10, 'red'], mic: [-79, -130, 'red'], trail: [-90, -135, 'sky'],
              /* 17e: the four new ones, each held to the same rules on its own. A place never moves; where two would sit on one spot they never
                 show together (the radar shows the nearest five that match, skipping one that would cover a nearer one) */
              pickle: [118, 28, 'sky'], jam: [130, -74, 'red'] };
  var NEAR = 5;
  var TINT = { red: '--color-pool-red-tint', sky: '--color-pool-sky-tint', ink: '--color-pool-ink-tint', sun: '--color-pool-sun-tint' };
  var WCOL = { red: '#D93042', sky: '#86CBEB', ink: '#172B47', sun: '#FFD83A' };
  var DX = { vibe: '', R: null, opts: null, asked: {} };
  function dxData() { return D.dx; }
  function miOf(id) { var r = RAD[id]; return r ? Math.round(Math.hypot(r[0], r[1]) / MI * 10) / 10 : 1; }
  function openList() { return (dxData().open || []).filter(function (o) { return RAD[o.id]; }); }
  /* the nearest five, shown at All vibes */
  function nearest() { return openList().map(function (o) { return [o.id, Math.hypot(RAD[o.id][0], RAD[o.id][1])]; }).sort(function (a, b) { return a[1] - b[1]; }).slice(0, NEAR).map(function (x) { return x[0]; }); }
  function vibeName(v) { var l = dxData().vibes.filter(function (x) { return x[0] === v; })[0]; return l ? l[1] : 'All vibes'; }
  function photoOf(o, cls) {
    if (o.photo && dxData().photos[o.photo]) { return '<img src="' + dxData().photos[o.photo] + '" alt="" draggable="false"' + (cls ? ' class="' + cls + '"' : '') + '>'; }
    return mapCrop(o, 'xMidYMid slice');
  }
  function mapCrop(o, par) {
    var X8 = window.R8Discover; if (!X8 || !X8.svg) { return ''; }
    return X8.svg('r17' + o.id + Math.round(Math.random() * 1e6)).replace(/viewBox="[^"]*"/, 'viewBox="' + (o.x - 100 * (o.z || 1)) + ' ' + (o.y - 75 * (o.z || 1)) + ' ' + 200 * (o.z || 1) + ' ' + 150 * (o.z || 1) + '"').replace(/preserveAspectRatio="[^"]*"/, 'preserveAspectRatio="' + (par || 'xMidYMid slice') + '"');
  }
  function going(o) { return (o.friends || []).length + (o.mine ? 1 : 0) + (o.host ? 1 : 0) + (o.others || []).length + (DX.asked[o.id] ? 1 : 0); }
  function pinHTML(o) {
    var r = RAD[o.id];
    return '<button type="button" class="r17-pin" data-r17="open" data-id="' + o.id + '" data-vibe="' + o.vibe + '" style="left:calc(50% + ' + (r[0] * SC).toFixed(1) + 'px);top:calc(50% + ' + (r[1] * SC).toFixed(1) + 'px)" aria-label="' + esc(o.title + ', ' + miOf(o.id) + ' miles away, ' + o.short) + '">' +
      '<span class="r17-pin__in"><span class="r17-pin__c">' + photoOf(o) + '</span><span class="r17-pin__n">' + esc(o.title) + '</span></span></button>';
  }
  /* the lock: an open Pool repeats (weekly, monthly) or happens once. A repeating one reads "Every Sat · 10 am", with the iOS repeat glyph */
  var REPEAT = '<svg class="r17-rep" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2.5 7.5V6.5a2.5 2.5 0 0 1 2.5-2.5h8"/><path d="M11 1.8L13.2 4 11 6.2"/><path d="M13.5 8.5v1a2.5 2.5 0 0 1-2.5 2.5H3"/><path d="M5 14.2L2.8 12 5 9.8"/></svg>';
  function rep(o) { return o.repeat === 'weekly' || o.repeat === 'monthly'; }
  function whoWord(o) { return rep(o) ? 'regulars' : 'going'; }
  function orowHTML(o) {
    var when = rep(o) ? REPEAT + esc(o.ev + ' · ' + o.time + ' · ' + o.area + ' · ' + miOf(o.id) + ' mi') : esc(o.short + ' · ' + o.area + ' · ' + miOf(o.id) + ' mi');
    return '<li><button type="button" class="r17-orow" data-r17="open" data-id="' + o.id + '">' +
      '<span class="r17-orow__ph">' + photoOf(o) + '</span><span class="r17-t"><span class="r17-orow__top"><b>' + esc(o.title) + '</b><span>' + going(o) + ' ' + whoWord(o) + '</span></span>' +
      '<span class="r17-orow__s">' + when + '</span></span></button></li>';
  }
  function rankLine() {
    var b = dxData().board.friends.plans, i = 0; while (i < b.length && b[i][0] !== 'fd') { i++; }
    return 'Friday dinners is #' + (i + 1) + ' by plans done';
  }
  function rankRowHTML(link) {
    var inner = '<span class="r17-t"><span class="r17-h">Friends’ Pools this month</span><span>' + esc(rankLine()) + '</span></span>';
    return link ? '<button type="button" class="r17-rank" data-dx-seeall>' + inner + ico('chev', 'r17-chev') + '</button>' : '<div class="r17-rank">' + inner + '</div>';
  }
  function dxHTML() {
    var list = openList(), n = list.length;
    return '<div class="r17-ptr" id="r17dptr" aria-hidden="true">' + SPIN + '</div>' +
      '<div class="dx-scroll dx-scroll--root r17-dxsc" id="r17dxsc"><div class="r17-dxb" id="r17dxb"><div class="dx-page"><div class="p8-head"><h1 class="k-title">Discover</h1></div>' +
      '<p class="r17-lede">Plans near you. Money stays in private Pools.</p>' + (FL.opt === '2' ? srchHTML() : '') + '</div>' + (FL.opt === '1' ? pillsHTML() : '') +
      '<div class="r17-radar" id="r17radar" role="group" aria-label="Open Pools around you">' +
        '<div class="r17-field" aria-hidden="true"><span class="r17-ring" style="width:' + (MI * SC) + 'px;height:' + (MI * SC) + 'px"></span><span class="r17-ring" style="width:' + (2 * MI * SC) + 'px;height:' + (2 * MI * SC) + 'px"></span></div>' +
        '<span class="r17-rl" style="top:calc(50% + ' + (MI * SC / 2 + 3) + 'px)" aria-hidden="true">0.5 mi</span><span class="r17-rl" style="top:calc(50% + ' + (MI * SC + 3) + 'px)" aria-hidden="true">1 mi</span>' +
        '<p class="r17-rnone" id="r17rnone" aria-live="polite" hidden></p>' +
        '<canvas class="r17-rcv" id="r17rcv" aria-hidden="true"></canvas>' +
        '<span class="r17-me"><img src="' + faceSrc('you') + '" alt="You"></span>' +
        list.map(pinHTML).join('') +
      '</div>' +
      '<div class="dx-page">' + (FL.opt === '3' ? fyHTML() : '') + '<div class="r17-sech"><h2 class="r17-h">This week near you</h2><span id="r17cnt" aria-live="polite">' + n + ' open Pool' + (n === 1 ? '' : 's') + '</span></div>' +
      '<ul class="r17-olist" id="r17ol">' + list.map(orowHTML).join('') + '</ul>' +
      '<div class="r17-empty" id="r17empty" hidden><button type="button" class="r17-quiet" data-r17="startk"></button></div>' +
      (FL.opt === '2' ? '<button type="button" class="r17-save" id="r17save" data-r17="qsave" hidden></button>' : '') +
      '<button type="button" class="r17-quiet" id="r17start" data-dx-start>Start an open Pool</button>' + rankRowHTML(true) +
      '<p class="r17-ex">Names, photos, places and plans are examples.</p></div></div></div>';
  }
  function paintDx(root) {
    if (!root) { return; }
    if (FL.opt === '2' && typeof FL.sel === 'object') { FL.sel = 'foryou'; FL.q = ''; }
    root.classList.add('r17-dx'); root.classList.toggle('r17-f1', FL.opt === '1'); root.classList.toggle('r17-f2', FL.opt === '2'); root.classList.toggle('r17-f3', FL.opt === '3'); root.innerHTML = dxHTML();
    if (FL.opt === '2') { root.insertAdjacentHTML('beforeend', sgHTML()); wireSearch(root); }
    if (FL.opt === '1') { wirePills(root); }
    applyFilter(FL.sel, { now: true }); Radar($('#r17radar', root));
    DX.pullC = wirePullOn($('#r17dxsc', root), $('#r17dxb', root), $('#r17dptr', root), function (back) { ripple(); log('dx:refresh'); wait(calm ? 300 : 800, function () { back(); }); });
  }
  /* the lock: the vibe filter is cut. The radar shows the nearest five; the list shows them all */
  function showNearest() {
    var near = nearest();
    $$('#r17radar .r17-pin').forEach(function (p) { var on = near.indexOf(p.getAttribute('data-id')) >= 0; p.classList.toggle('is-out', !on); p.tabIndex = on ? 0 : -1; p.setAttribute('aria-hidden', String(!on)); });
  }

  /* ---------- 17e · a better filter (FILTER.md; his note: "we would want to have one, just not in that way ... and then we need something a bit
     custom as well"). Three options, switchable with &flt=1|2|3, each with your own one the person types and keeps:
       1 · a row of what you’re into under the subtitle (Google Maps’ category row, Airbnb’s filter row)
       2 · one search that understands anything (Apple Maps’ search, Airbnb’s "Where?")
       3 · set it on you: one quiet line under the radar and a sheet of tiles of what you’re into (Plike’s and Zalando’s pickers of what you’re into)
     For you is the default: plans matched to your likes (example: Sports, Food, Music; onboarding sets them first in R19). Applying a
     filter: one ripple from you, pins that don’t match sink and fade (160ms, down 6pt, like going under water), matching ones rise in, the
     list and its count follow, a tick. Your own one with no match yet is never a dead end: "Nothing for karaoke nearby yet. Be the
     first?" and a quiet "Start a karaoke Pool" (the start screen, the name filled in). ---------- */
  var INTS = [['sports', 'Sports'], ['food', 'Food'], ['music', 'Music'], ['outdoors', 'Outdoors'], ['games', 'Games'], ['study', 'Study']];
  var INTPH = { sports: 'court', food: 'hotpot', music: 'openmic', outdoors: 'trail', games: 'games', study: 'study' };
  var IDEAS = ['pickleball', 'run club', 'karaoke'];
  var FL = { opt: /^[123]$/.test(qs.get('flt') || '') ? qs.get('flt') : '1', sel: 'foryou', on: ['sports', 'food', 'music'], custom: [], every: false, q: '', sheet: null, draft: null, sig: '' };
  FL.vis = [];
  /* 17g · option 1 trims the radar field to 300 (so the list starts above the fold at 390×664). The places stay where they are (a uniform
     scale brought names onto the rings); the ripple still reaches every pin (it grows as if the field were 340 tall, and the field’s top and
     bottom blends fade it out) */
  var SC = 1;
  try { var FL0 = JSON.parse(sessionStorage.getItem('r17e-ints') || 'null'); if (FL0 && FL0.on) { FL.on = FL0.on; FL.custom = FL0.custom || []; } } catch (e) {}
  function keepInts() { try { sessionStorage.setItem('r17e-ints', JSON.stringify({ on: FL.on, custom: FL.custom })); } catch (e) {} }
  function intName(k) { var b = INTS.filter(function (x) { return x[0] === k; })[0]; return b ? b[1] : k.charAt(0).toUpperCase() + k.slice(1); }
  function builtin(k) { return INTS.some(function (x) { return x[0] === k || x[1].toLowerCase() === k; }) ? INTS.filter(function (x) { return x[0] === k || x[1].toLowerCase() === k; })[0][0] : ''; }
  function words(t) { return String(t).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }
  function hitsInt(o, k) { k = String(k).toLowerCase().trim(); return !!k && ((o.ints || []).indexOf(k) >= 0 || (k.length >= 3 && o.title.toLowerCase().indexOf(k) >= 0)); }
  function hay(o) { return words(o.title + ' ' + o.area + ' ' + (o.ints || []).join(' ') + ' ' + (o.ints || []).map(intName).join(' ')); }
  function matchFn(sel) {
    if (sel === 'all') { return function () { return true; }; }
    if (sel === 'foryou') { return function (o) { return FL.on.some(function (k) { return hitsInt(o, k); }); }; }
    if (sel && typeof sel === 'object') { var tk = words(sel.q); return function (o) { var h = hay(o); return tk.length > 0 && tk.every(function (t) { return h.some(function (w) { return w.indexOf(t) === 0; }); }); }; }
    return function (o) { return hitsInt(o, sel); };
  }
  function selName(sel) { return sel && typeof sel === 'object' ? sel.q.trim() : sel === 'foryou' ? FL.on.map(function (k) { return builtin(k) ? intName(k) : k; }).join(' or ') : builtin(sel) ? intName(sel) : sel; }
  /* a pin’s rest box in radar points (the 44 circle, then the name under it), for "never two on one spot" */
  var MEAS = null;
  function nameW(t) { if (!MEAS) { MEAS = document.createElement('canvas').getContext('2d'); } MEAS.font = '600 13px Figtree, system-ui, sans-serif'; return Math.min(128, MEAS.measureText(t).width); }
  function boxOf(o) { var r = RAD[o.id], x = r[0] * SC, y = r[1] * SC, w = nameW(o.title) / 2; return { l: x - Math.max(22, w), r: x + Math.max(22, w), t: y - 22, b: y + 22 + 4 + 18 }; }
  function shownOf(on) {
    var out = [], bx = [];
    on.slice().sort(function (a, b) { return Math.hypot(RAD[a.id][0], RAD[a.id][1]) - Math.hypot(RAD[b.id][0], RAD[b.id][1]); }).forEach(function (o) {
      if (out.length >= NEAR) { return; }
      var q = boxOf(o); if (bx.some(function (z) { return q.l < z.r + 6 && q.r > z.l - 6 && q.t < z.b + 6 && q.b > z.t - 6; })) { return; }
      out.push(o.id); bx.push(q);
    });
    return out;
  }
  function hl(title, q) {
    var tk = words(q);
    return title.split(/(\s+)/).map(function (w) { var lw = w.toLowerCase(), t = tk.filter(function (x) { return lw.indexOf(x) === 0; }).sort(function (a, b) { return b.length - a.length; })[0];
      return t ? '<strong>' + esc(w.slice(0, t.length)) + '</strong>' + esc(w.slice(t.length)) : esc(w); }).join('');
  }
  /* 17g: the answer is timed to the ripple. As the ring reaches each pin it bobs 3pt; then a pin that doesn't match sinks 8pt, scales to 0.92
     and fades on a spring (about 300ms), leaving a small ring at its spot, and a match rises from 8pt below as the ring passes, 40ms apart */
  function pinSet(p, v) { p.classList.toggle('is-out', !v); p.tabIndex = v ? 0 : -1; p.setAttribute('aria-hidden', String(!v)); }
  function sunkRing(p) {
    var rad = $('#r17radar'); if (!rad || calm) { return; }
    var c = $('.r17-pin__c', p), rr = rad.getBoundingClientRect(), b = c.getBoundingClientRect(), ring = document.createElement('span');
    ring.className = 'r17-sunk'; ring.setAttribute('aria-hidden', 'true'); ring.style.left = (b.left - rr.left + b.width / 2) + 'px'; ring.style.top = (b.top - rr.top + b.height / 2) + 'px';
    rad.appendChild(ring); setTimeout(function () { ring.remove(); }, 800);
  }
  function answerPin(p, q) {
    var want = FL.vis.indexOf(p.id) >= 0, out = p.el.classList.contains('is-out');
    if (!want && !out) { setTimeout(function () { if (FL.vis.indexOf(p.id) < 0) { pinSet(p.el, false); sunkRing(p.el); log('sink:' + p.id); } }, 120); }
    else if (want && out) { var d = 40 * (q.k++); setTimeout(function () { if (FL.vis.indexOf(p.id) >= 0) { pinSet(p.el, true); log('rise:' + p.id); } }, d); }
  }
  function applyFilter(sel, how) {
    how = how || {};
    FL.sel = sel;
    var m = matchFn(sel), on = openList().filter(m), ids = on.map(function (o) { return o.id; }), vis = shownOf(on), q = sel && typeof sel === 'object' ? sel.q : '';
    FL.vis = vis;
    var sig = ids.join(',') + '|' + vis.join(','), change = !how.now && (sig !== FL.sig || how.force), R = DX.R, timed = change && !calm && R && R.el && R.el.isConnected && R.pins;
    if (timed) {
      /* the ring carries the answer: pins change only as it reaches them (any it never reaches change when it ends) */
      var job = {}; $$('#r17radar .r17-pin').forEach(function (p) { var id = p.getAttribute('data-id'); if ((vis.indexOf(id) >= 0) === p.classList.contains('is-out')) { job[id] = 1; } });
      R.ripples.push({ t: 0, job: job, k: 0 }); R.sent += 1; log('ripple');
    } else { $$('#r17radar .r17-pin').forEach(function (p) { pinSet(p, vis.indexOf(p.getAttribute('data-id')) >= 0); }); if (change) { ripple(); } }
    $$('#r17ol > li').forEach(function (li) {
      var row = $('.r17-orow', li), id = row.getAttribute('data-id'), v = ids.indexOf(id) >= 0, t = $('.r17-orow__top b', row), o = findOpen(id);
      t.classList.toggle('r17-q', !!q); t.innerHTML = q ? hl(o.title, q) : esc(o.title);
      clearTimeout(li._t);
      if (v) { if (li.classList.contains('is-gone')) { li.classList.remove('is-gone'); if (!how.now && !calm) { row.classList.add('is-out'); row.getBoundingClientRect(); } } row.classList.remove('is-out'); }
      else if (!li.classList.contains('is-gone')) {
        if (how.now || calm || q) { li.classList.add('is-gone'); row.classList.remove('is-out'); } /* typing: results update at once (Apple Maps) */
        else { row.classList.add('is-out'); li._t = setTimeout(function () { li.classList.add('is-gone'); row.classList.remove('is-out'); }, 170); }
      }
    });
    /* no match: "Nothing for karaoke nearby yet" (13, ink 2) inside the radar under your face; the quiet "Start a karaoke Pool" under the radar */
    var n = ids.length, cnt = $('#r17cnt'), em = $('#r17empty'), st = $('#r17start'), sv = $('#r17save'), rn = $('#r17rnone'), rad = $('#r17radar');
    if (cnt) { cnt.textContent = n ? n + ' open Pool' + (n === 1 ? '' : 's') : ''; }
    var nm0 = selName(sel), lower = builtin(nm0.toLowerCase()) ? nm0 : nm0.toLowerCase();
    if (rn) { rn.hidden = n > 0; rn.textContent = n ? '' : 'Nothing for ' + lower + ' nearby yet'; }
    if (rad) { rad.classList.toggle('is-none', !n); }
    if (em) { em.hidden = n > 0; if (st) { st.hidden = n === 0; } if (!n) { var bt = $('button', em); bt.textContent = 'Start a ' + lower + ' Pool'; bt.setAttribute('data-name', lower); } }
    if (sv) { saveRow(q); }
    if (change) { tick(); log('flt:' + (typeof sel === 'object' ? 'q:' + q : sel)); }
    FL.sig = sig;
  }
  function addCustom(raw) {
    var k = String(raw || '').trim().toLowerCase().replace(/\s+/g, ' '); if (!k) { return ''; }
    var b = builtin(k); if (b) { if (FL.on.indexOf(b) < 0) { FL.on.push(b); } keepInts(); return b; }
    if (FL.custom.indexOf(k) < 0) { FL.custom.unshift(k); }
    if (FL.on.indexOf(k) < 0) { FL.on.push(k); }
    keepInts(); log('custom:' + k); return k;
  }
  function startWith(name) {
    var X8 = window.R8Discover, st = X8 && X8.state && X8.state(); if (!st) { return; }
    st.form.plan = name.charAt(0).toUpperCase() + name.slice(1); X8.push('start'); log('start:' + name);
  }
  function sheetOn(SH) { FL.sheet = SH; $('#app').classList.add('r16-behind'); }
  function sheetOff() { FL.sheet = null; setTimeout(function () { var R15K = window.R15 && window.R15.kit; if (!R15K || !R15K.top()) { $('#app').classList.remove('r16-behind'); } }, calm ? 0 : 450); }
  function closeFl(after) { var R15K = window.R15 && window.R15.kit, SH = FL.sheet; if (R15K && SH) { R15K.closeSheet(SH, after); } else if (after) { after(); } }
  var XI = '<svg class="r15-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* option 1 · the row (17g): For you, a 44 round "+", then yours (your own first, then Sports, Food, Music), then More. "+" and More
     both open a medium sheet with every category and "Add your own" (its label above the field). One choice at a time; the chosen pill stays
     in view; a 24pt fade at the right edge while there is more */
  function rowKeys() {
    var mine = FL.custom.filter(function (k) { return FL.on.indexOf(k) >= 0; }).concat(FL.on.filter(function (k) { return builtin(k); }));
    if (typeof FL.sel === 'string' && FL.sel !== 'foryou' && FL.sel !== 'all' && mine.indexOf(FL.sel) < 0) { mine.unshift(FL.sel); } /* a category picked in the sheet joins the row while chosen */
    return mine;
  }
  function pillHTML(k, label) { var on = FL.sel === k; return '<button type="button" class="r17-pill" role="radio" aria-checked="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-r17="flt" data-k="' + esc(k) + '"><span>' + esc(label) + '</span></button>'; }
  function pillsHTML() {
    return '<div class="r17-ints" id="r17ints" role="radiogroup" aria-label="Show plans for">' + pillHTML('foryou', 'For you') +
      '<button type="button" class="r17-plus" data-r17="fltadd" aria-label="Add your own"><span>' + ico('plus') + '</span></button>' +
      rowKeys().map(function (k) { return pillHTML(k, intName(k)); }).join('') +
      '<button type="button" class="r17-pill r17-pill--more" data-r17="fltmore" aria-haspopup="dialog"><span>More' + ico('down') + '</span></button></div>';
  }
  function edgeFade(row) { if (row) { row.classList.toggle('is-end', row.clientWidth > 0 && row.scrollLeft + row.clientWidth >= row.scrollWidth - 2); } }
  function inView(b) { var row = b && b.parentNode; if (!row || !row.clientWidth) { return; } var l = b.offsetLeft - 20, r = b.offsetLeft + b.offsetWidth + 28; if (l < row.scrollLeft) { row.scrollLeft = l; } else if (r > row.scrollLeft + row.clientWidth) { row.scrollLeft = r - row.clientWidth; } edgeFade(row); }
  function wirePills(root) {
    var row = $('#r17ints', root); if (!row) { return; }
    row.addEventListener('scroll', function () { edgeFade(row); }, { passive: true }); edgeFade(row);
    if (window.ResizeObserver) { new ResizeObserver(function () { edgeFade(row); }).observe(row); } /* laid out only once Discover shows */
    row.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') { return; }
      var rs = $$('.r17-pill[role=radio]', row), i = rs.indexOf(document.activeElement); if (i < 0) { return; }
      e.preventDefault(); var nx = rs[(i + (e.key === 'ArrowRight' ? 1 : -1) + rs.length) % rs.length]; nx.focus(); pickPill(nx.getAttribute('data-k'));
    });
  }
  function pickPill(k) {
    var inRow = !!$('#r17ints .r17-pill[data-k="' + k + '"]');
    if (!inRow) { FL.sel = k; repaintPills(k); applyFilter(k); return; }
    $$('#r17ints .r17-pill[role=radio]').forEach(function (b) { var on = b.getAttribute('data-k') === k; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    applyFilter(k); inView($('#r17ints .r17-pill[data-k="' + k + '"]'));
  }
  function repaintPills(k) {
    var row = $('#r17ints'); if (!row) { return; }
    var sl = row.scrollLeft; FL.sel = k; row.outerHTML = pillsHTML(); row = $('#r17ints'); row.scrollLeft = sl; wirePills($('#s-discover')); inView($('#r17ints .r17-pill[data-k="' + k + '"]'));
  }
  function openAdd(from, focus) {
    var R15K = window.R15 && window.R15.kit; if (!R15K || R15K.top()) { return; }
    var cats = INTS.map(function (x) { return x[0]; }).concat(FL.custom);
    var html = '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r17="addx" aria-label="Close">' + XI + '</button><h1 class="r15-title" id="r17at" tabindex="-1">Show plans for</h1>' +
      '<button type="button" class="r17-done" data-r17="adddone">Done</button></div>' +
      '<div class="r17-addb"><div class="r17-cats" role="radiogroup" aria-label="Every category">' + cats.map(function (k) { return pillHTML(k, intName(k)).replace('data-r17="flt"', 'data-r17="addcat"'); }).join('') + '</div>' +
      '<form class="r17-addf" id="r17addf" autocomplete="off"><label class="r17-lbl" for="r17ai">Add your own</label><input type="text" id="r17ai" placeholder="What are you into?" maxlength="24" enterkeyhint="done" spellcheck="false"></form>' +
      '<div class="r17-ideas" aria-label="Ideas">' + IDEAS.map(function (k) { return '<button type="button" class="r17-idea" data-r17="addsug" data-k="' + k + '">' + esc(k) + '</button>'; }).join('') + '</div></div>';
    var SH = R15K.openSheet({ cls: 'r15-sheet--fit r17-sheet r17-addsh', page: sec('discover'), from: from, labelledby: 'r17at', html: html, onClose: sheetOff });
    sheetOn(SH); R15K.riseSheet(SH); tick(); log('add:open');
    $('#r17addf', SH.el).addEventListener('submit', function (e) { e.preventDefault(); addDone(); });
    if (focus) { try { $('#r17ai', SH.el).focus({ preventScroll: true }); } catch (e) {} }
  }
  function addDone() {
    var inp = FL.sheet && $('#r17ai', FL.sheet.el), v = inp && inp.value.trim();
    if (!v) { closeFl(); return; }
    var k = addCustom(v); closeFl(); repaintPills(k); applyFilter(k, { force: true });
  }

  /* option 2 · one search: a 48 field under the subtitle. Tap it and the field moves up (the title folds away), the keyboard comes in, and the
     search state shows what you’re into, three popular near you and recent searches. Typing narrows the radar and the list live (the words that
     match in bold). Anything typed is a search; "Save to what you’re into" is the last row when it isn’t one of yours yet */
  var CLOCK = '<svg class="r17-sp__i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  function srchHTML() {
    return '<form class="r17-srch" id="r17srch" role="search" autocomplete="off"><label class="r17-srch__f">' + ico('search', 'r17-srch__i') +
      '<input type="search" id="r17q" placeholder="Find a plan" aria-label="Find a plan" enterkeyhint="search" spellcheck="false" autocomplete="off">' +
      '<button type="button" class="r17-qx" data-r17="qclear" aria-label="Clear" hidden><span>' + XI + '</span></button></label>' +
      '<button type="button" class="r17-cancel" data-r17="qcancel">Cancel</button></form>' +
      '<p class="r17-qrest" id="r17qrest">For you · ' + esc(FL.on.map(intName).join(', ')) + '</p>';
  }
  /* 17g: "Save as one of yours" offers a whole word: what you typed once you press Return, or the known word it starts ("pick" offers
     "pickleball", never "pick"). Saving says so: "Karaoke is in For you" */
  function vocab() {
    var w = IDEAS.concat(INTS.map(function (x) { return x[0]; }));
    openList().forEach(function (o) { (o.ints || []).forEach(function (k) { if (w.indexOf(k) < 0) { w.push(k); } }); });
    return w;
  }
  function saveWord(q) {
    var qq = String(q || '').trim().toLowerCase(); if (qq.length < 2) { return ''; }
    if (FL.ret) { return qq; }
    var hit = vocab().filter(function (w) { return w === qq || w.indexOf(qq) === 0; }).sort(function (a, b) { return a.length - b.length; })[0];
    return hit || '';
  }
  function saveRow(q) {
    var sv = $('#r17save'); if (!sv) { return; }
    var w = saveWord(q), mine = w && FL.on.some(function (k) { return k === w || intName(k).toLowerCase() === w; });
    sv.hidden = !w || mine; sv.disabled = false; sv.setAttribute('data-w', w || '');
    if (!sv.hidden) { sv.innerHTML = ico('plus', 'r17-save__i') + '<span>Save “' + esc(w) + '” as one of yours</span>'; }
  }
  function sgRows() {
    var row = function (attr, label, icon) { return '<li><button type="button" class="r17-sprow" ' + attr + '>' + icon + '<span>' + esc(label) + '</span></button></li>'; };
    return '<h2 class="r17-h">What you’re into</h2><ul>' + FL.on.map(function (k) { return row('data-r17="qpick" data-k="' + esc(k) + '"', intName(k), ico('search', 'r17-sp__i')); }).join('') + '</ul>' +
      '<h2 class="r17-h">Popular near you</h2><ul>' + ['Pickleball', 'Open mic', 'Run club'].map(function (t) { return row('data-r17="qq" data-q="' + t + '"', t, ico('search', 'r17-sp__i')); }).join('') + '</ul>' +
      '<h2 class="r17-h">Recent</h2><ul>' + ['study', 'hot pot'].map(function (t) { return row('data-r17="qq" data-q="' + t + '"', t, CLOCK); }).join('') + '</ul>';
  }
  function sgHTML() { return '<div class="r17-sp" id="r17sg" hidden><div class="r17-spsc" id="r17sgsc">' + sgRows() + '</div></div>'; }
  /* the panel starts under the field and continues the page's own background, so there is no band edge (its gradient is laid out on the whole screen) */
  function placeSg() { var sg = $('#r17sg'), f = $('#r17srch'), root = $('#s-discover .r17-dx'); if (!sg || !f || !root) { return; } var rr = root.getBoundingClientRect(), top = f.getBoundingClientRect().bottom - rr.top + 8; sg.style.top = top + 'px'; sg.style.backgroundSize = '100% ' + rr.height + 'px'; sg.style.backgroundPosition = '0 ' + (-top) + 'px'; }
  function srchOn(on) {
    var root = $('#s-discover .r17-dx'); if (!root) { return; }
    if (on === root.classList.contains('r17-srching')) { return; }
    root.classList.toggle('r17-srching', on); tabs(!on);
    if (on) { var sc = $('#r17dxsc'); if (sc) { sc.scrollTop = 0; } }
    log('search:' + (on ? 'on' : 'off'));
  }
  function showSg(on) { var sg = $('#r17sg'); if (!sg) { return; } if (on) { $('#r17sgsc').innerHTML = sgRows(); } sg.hidden = !on; if (on) { placeSg(); requestAnimationFrame(placeSg); setTimeout(placeSg, 260); } }
  function setQ(v, sel) {
    var inp = $('#r17q'); if (!inp) { return; }
    inp.value = v; FL.q = v; FL.ret = false; $('.r17-qx').hidden = !v;
    if (sel) { applyFilter(sel); } else if (v.trim()) { applyFilter({ q: v }); } else { applyFilter('foryou'); }
  }
  function wireSearch(root) {
    var inp = $('#r17q', root), f = $('#r17srch', root); if (!inp) { return; }
    inp.addEventListener('focus', function () { srchOn(true); showSg(!inp.value.trim()); });
    inp.addEventListener('input', function () { var v = inp.value; FL.q = v; FL.ret = false; $('.r17-qx', root).hidden = !v; showSg(!v.trim()); if (v.trim()) { applyFilter({ q: v }); } else { applyFilter('foryou'); } });
    f.addEventListener('submit', function (e) { e.preventDefault(); FL.ret = true; showSg(false); inp.blur(); if (!inp.value.trim()) { srchOn(false); } else { saveRow(inp.value); } });
  }
  /* the keyboard: the search state and the list keep clear of it (visualViewport; on iOS the layout doesn’t shrink) */
  if (window.visualViewport) { (function () { var vv = window.visualViewport, kb = function () { document.documentElement.style.setProperty('--r17-kb', Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) + 'px'); }; vv.addEventListener('resize', kb); vv.addEventListener('scroll', kb); })(); }
  function qCancel() { var inp = $('#r17q'); showSg(false); if (inp) { inp.blur(); } setQ('', null); srchOn(false); }

  /* option 3 · set it on you (17g): "For you | Everything" as a segmented control, Edit at its right; under it your list, "Sports, Food,
     Music", each name tappable to show just that one (your list stays as it is). Edit opens "What are you into?": the choices as large tiles,
     two columns, a check when on, and "+ Add your own" last (it becomes a field; adding never unticks the others). Done closes it and the radar
     ripples to the new set */
  var CHK = '<span class="r17-tk" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
  function fyHTML() {
    var ev = FL.every, seg = function (v, label) { var on = (v === 'all') === ev; return '<button type="button" role="radio" aria-checked="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-r17="fyseg" data-v="' + v + '"><span>' + label + '</span></button>'; };
    return '<div class="r17-fy" id="r17fy"><div class="r17-fy__top"><div class="r17-seg" role="radiogroup" aria-label="Show">' + seg('foryou', 'For you') + seg('all', 'Everything') + '</div>' +
      '<button type="button" class="r17-fy__e" data-r17="edit">Edit</button></div>' +
      (ev ? '' : '<p class="r17-fy__n">' + FL.on.map(function (k, i, a) { var on = FL.sel === k; return '<button type="button" class="r17-fyn" data-r17="fyname" data-k="' + esc(k) + '" aria-pressed="' + on + '" aria-label="' + esc(intName(k)) + '"><span class="r17-fyn__w">' + esc(intName(k)) + '</span>' + (i < a.length - 1 ? '<span aria-hidden="true">,</span>' : '') + '</button>'; }).join('') + '</p>') + '</div>';
  }
  function repaintFy() { var f = $('#r17fy'); if (f) { f.outerHTML = fyHTML(); } }
  function itTileHTML(k) {
    var on = FL.draft.indexOf(k) >= 0, ph = INTPH[k], src = ph && dxData().photos[ph];
    if (!src) { /* your own: a white tile with the hairline shadow, the word inside in 16 body-strong */
      return '<button type="button" class="r17-it r17-it--own" data-r17="itile" data-k="' + esc(k) + '" aria-pressed="' + on + '"><span class="r17-it__p r17-it__p--w"><b>' + esc(intName(k)) + '</b>' + CHK + '</span></button>';
    }
    return '<button type="button" class="r17-it" data-r17="itile" data-k="' + esc(k) + '" aria-pressed="' + on + '"><span class="r17-it__p"><img src="' + src + '" alt="" draggable="false">' + CHK + '</span><span class="r17-it__n">' + esc(intName(k)) + '</span></button>';
  }
  function itTilesHTML() {
    var keys = INTS.map(function (x) { return x[0]; }).concat(FL.custom);
    return keys.map(itTileHTML).join('') + '<div class="r17-it r17-it--add" id="r17itadd"><button type="button" class="r17-it__p r17-it__p--add" data-r17="tileadd" aria-label="Add your own">' + ico('plus') + '</button><span class="r17-it__n">Add your own</span></div>';
  }
  function openEdit(from) {
    var R15K = window.R15 && window.R15.kit; if (!R15K || R15K.top()) { return; }
    FL.draft = FL.on.slice();
    var html = '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r17="editx" aria-label="Close">' + XI + '</button><h1 class="r15-title" id="r17et" tabindex="-1">What are you into?</h1>' +
      '<button type="button" class="r17-done" data-r17="editdone">Done</button></div><div class="r17-its" id="r17its" role="group" aria-label="What you’re into">' + itTilesHTML() + '</div>';
    var SH = R15K.openSheet({ cls: 'r15-sheet--fit r17-sheet r17-editsh', page: sec('discover'), from: from, labelledby: 'r17et', html: html, onClose: sheetOff });
    sheetOn(SH); R15K.riseSheet(SH); tick(); log('edit:open');
  }
  function tileAdd() {
    var box = FL.sheet && $('#r17itadd', FL.sheet.el); if (!box || $('input', box)) { return; }
    box.classList.add('is-typing'); box.innerHTML = '<form class="r17-it__p r17-it__p--w r17-it__p--f" id="r17itf" autocomplete="off"><input type="text" id="r17iti" placeholder="What are you into?" aria-label="Add your own" maxlength="24" enterkeyhint="done" spellcheck="false"></form>';
    var inp = $('#r17iti', box); try { inp.focus({ preventScroll: true }); } catch (e) {}
    $('#r17itf', box).addEventListener('submit', function (e) { e.preventDefault(); tileCommit(); });
  }
  function tileCommit() {
    var inp = FL.sheet && $('#r17iti', FL.sheet.el), v = inp && inp.value.trim(); if (!v) { return; }
    var had = FL.on.slice(), k = addCustom(v); FL.on = had; keepInts(); /* kept on your list now; it joins For you when you tap Done */
    if (FL.draft.indexOf(k) < 0) { FL.draft.push(k); }
    var g = $('#r17its', FL.sheet.el); g.innerHTML = itTilesHTML(); doneState(); tick(); /* the others stay as they were */
  }
  function doneState() { var d = FL.sheet && $('[data-r17="editdone"]', FL.sheet.el); if (d) { d.disabled = !(FL.draft && FL.draft.length); } }
  function tileToggle(t) {
    var k = t.getAttribute('data-k'), i = FL.draft.indexOf(k);
    if (i >= 0) { FL.draft.splice(i, 1); } else { FL.draft.push(k); }
    t.setAttribute('aria-pressed', String(i < 0)); doneState(); tick();
  }
  function editDone() {
    if (FL.sheet && $('#r17iti', FL.sheet.el) && $('#r17iti', FL.sheet.el).value.trim()) { tileCommit(); }
    if (!FL.draft || !FL.draft.length) { return; }
    FL.on = FL.draft.slice(); FL.draft = null; FL.every = false; keepInts();
    closeFl(); repaintFy(); applyFilter('foryou', { force: true });
  }

  /* ---------- the radar: it is water (fix 1-7: no idle loop). On arrival the locked drop falls onto your face and three ripples leave it; after
     that it is still. A filter change or a pull to refresh sends one ripple. Each ripple is a 2pt sky ring at 70%, fading to 0 as it grows to
     the field’s corners (2.4s, ease-out). Each fades out before the field’s edge (fix 2-2). A ripple passing a pin bobs it like a buoy (down about 3pt and back on a spring, ζ 0.5) with a tick (at
     most one per 400ms); pins only bob then. Tilt: pins drift up to 6pt toward the low side, each a little differently (it answers the phone, so
     it isn’t idle); you stay put. Reduced motion: no drop, no ripples, no drift. ---------- */
  function ripple() { var R = DX.R; if (!R || calm || !R.el.isConnected) { return; } R.ripples.push({ t: 0 }); R.sent += 1; log('ripple'); }
  function Radar(el) {
    if (!el) { return; }
    var cv = $('#r17rcv', el), pins = $$('.r17-pin', el).map(function (p, i) {
      var id = p.getAttribute('data-id'), r = RAD[id];
      return { el: p, in: $('.r17-pin__in', p), id: id, d: Math.hypot(r[0], r[1]) * SC, y: 0, v: 0, dx: 0, dy: 0, w: 0.62 + 0.38 * ((i * 37) % 10) / 10, k: 2.2 + ((i * 53) % 10) / 10 * 1.6 };
    });
    var R = DX.R = { el: el, cv: cv, pins: pins, ripples: [], t: 0, queue: [], lastTick: -1, drop: null, alive: true, ticks: 0, bobs: 0, sent: 0 };
    if (calm) { return; }
    var W = 0, H = 0, c = null, dpr = Math.min(2, window.devicePixelRatio || 1);
    var size = function () { var r = el.getBoundingClientRect(); if (Math.round(r.width) !== W || Math.round(r.height) !== H) { W = Math.round(r.width); H = Math.round(r.height); cv.width = W * dpr; cv.height = H * dpr; } c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    var Rmax = function () { return Math.min(W, Math.max(H, 340)) / 2 - 6; }; /* fix 2-2: it fades to 0 before it reaches the field's sides, so no arc is cut */
    R.drop = { y: -20, vy: 0, t: 0, hit: false, crown: null };
    var G = 1900, face = 28;
    var kick = function (p) {
      if (p.el.classList.contains('is-out')) { return; }
      p.v += 70; R.bobs += 1;
      if (R.t - R.lastTick >= 0.4) { R.lastTick = R.t; R.ticks += 1; tick(); log('bob:' + p.id); }
    };
    KT.anim(function (dt) {
      if (!el.isConnected) { R.alive = false; return false; }
      /* paused (no ripples, no ticks) while it isn't showing: another tab, or a page pushed over it */
      var scr = el.closest('.k-screen'); if ((scr && scr.hidden) || OP.el || $('.dx-layer.is-in')) { return true; }
      dt = dt || 0; R.t += dt; size(); c.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2;
      if (R.drop) {
        var d = R.drop; d.t += dt;
        if (!d.hit) {
          d.vy += G * dt; d.y += d.vy * dt; var rr = 7;
          c.fillStyle = '#86CBEB'; tear(c, cx, d.y, rr, rr * (0.6 + Math.min(0.5, d.vy / 2000)));
          if (d.y + rr * 0.4 >= cy - face) {
            d.hit = true; d.t = 0; thump(); log('radar:drop'); ripple(); R.queue = [R.t + 0.8, R.t + 1.6];
            d.crown = [-1, -0.45, 0.45, 1].map(function (s) { return { x: cx + s * 6, y: cy - face, vx: s * 60, vy: -150 - (1 - Math.abs(s)) * 60 }; });
          }
        } else {
          var any = false; c.fillStyle = '#86CBEB';
          d.crown.forEach(function (q) { q.vy += G * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.y < cy - face + 6) { any = true; c.beginPath(); c.arc(q.x, q.y, 2, 0, 2 * Math.PI); c.fill(); } });
          if (!any) { R.drop = null; }
        }
      }
      while (R.queue.length && R.t >= R.queue[0]) { R.queue.shift(); ripple(); }
      R.ripples = R.ripples.filter(function (q) {
        var u0 = cl(q.t / 2.4, 0, 1); q.t += dt; var u = cl(q.t / 2.4, 0, 1), e = 1 - Math.pow(1 - u, 3), e0 = 1 - Math.pow(1 - u0, 3), rad = face + (Rmax() - face) * e, rad0 = face + (Rmax() - face) * e0;
        if (u >= 1) { if (q.job) { pins.forEach(function (p) { if (q.job[p.id]) { delete q.job[p.id]; answerPin(p, q); } }); } return false; }
        c.save(); c.globalAlpha = 0.7 * (1 - u); c.strokeStyle = '#86CBEB'; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, rad, 0, 2 * Math.PI); c.stroke(); c.restore();
        pins.forEach(function (p) { if (p.d > rad0 && p.d <= rad) { kick(p); if (q.job && q.job[p.id]) { delete q.job[p.id]; answerPin(p, q); } } });
        return true;
      });
      var T = KT.T, gx = T.on ? cl(T.g / 0.45, -1, 1) : 0, gy = T.on ? cl(T.b / 0.5, -1, 1) : 0;
      pins.forEach(function (p) {
        if (dt) { var k = 190, cc = 2 * 0.5 * Math.sqrt(k), h = dt / 4; for (var i = 0; i < 4; i++) { p.v += (-k * p.y - cc * p.v) * h; p.y += p.v * h; } }
        var a = Math.min(1, dt * p.k); p.dx += (6 * p.w * gx - p.dx) * a; p.dy += (6 * p.w * gy - p.dy) * a;
        p.in.style.transform = 'translate(' + p.dx.toFixed(2) + 'px,' + (p.dy + p.y).toFixed(2) + 'px)';
      });
      return true;
    });
  }
  /* =====================================================================================================================================
     4 · An open Pool (its own light tint) and joining it
     ===================================================================================================================================== */
  var OP = { el: null, id: null };
  function findOpen(id) { return (dxData().open || []).filter(function (o) { return o.id === id; })[0]; }
  /* who's going, as real faces (fix 1-2): friends first, then you once you've asked, then everyone else; people you haven't met show their
     photos too (example photos in img/go-*.webp, cut from the example open-Pool photos). At most five faces, then "+3" (13 ink 2) */
  var GO = ['img/go-dani.webp', 'img/go-marcus.webp', 'img/go-ama.webp', 'img/go-rio.webp'], SHOWN = 5;
  function goingFaces(o) {
    var a = [], i = 0;
    (o.friends || []).forEach(function (id) { a.push({ f: id, src: faceSrc(id), n: nm(id) }); });
    if (DX.asked[o.id]) { a.push({ f: 'you', me: true, src: faceSrc('you'), n: 'You' }); }
    (o.host ? [o.host[0]] : []).concat(o.others || []).forEach(function (n) { a.push({ m: n, src: GO[i % GO.length], n: n }); i += 1; });
    return a;
  }
  function gfHTML(x) { return '<span class="r17-gf' + (x.me ? ' is-me' : '') + '" data-n="' + esc(x.n) + '"><img src="' + x.src + '" alt="' + esc(x.n) + '"></span>'; }
  function goingRow(o) { var a = goingFaces(o), more = a.length - SHOWN; return a.slice(0, SHOWN).map(gfHTML).join('') + (more > 0 ? '<span class="r17-gmore" aria-label="and ' + more + ' more">+' + more + '</span>' : ''); }
  function goingLine(o) { var n = going(o), left = Math.max(0, o.max - n); return n + ' ' + whoWord(o) + ' · ' + left + ' spot' + (left === 1 ? '' : 's') + ' left'; }
  function friendLine(o) { var f = (o.friends || []).map(function (id) { return nm(id); }), r = rep(o); return f.length ? f.join(' and ') + (f.length === 1 ? ', your friend, ' + (r ? 'is a regular' : 'is going') : ', your friends, ' + (r ? 'are regulars' : 'are going')) : 'None of your friends yet'; }
  function everyWord(o) { return o.repeat === 'monthly' ? 'every month' : 'every ' + o.every; }
  function opDockHTML(o) {
    var st = DX.asked[o.id] || 0, host = o.host ? o.host[0] : 'The host';
    if (st === 2) { return '<button type="button" class="r17-sun" data-r17="cal" data-id="' + o.id + '">Add to calendar</button>'; }
    if (st === 1) { return '<button type="button" class="r17-quiet" data-r17="requested" aria-disabled="true">Requested</button>'; } /* the host row already says who approves (fix 2-7: said once) */
    return '<button type="button" class="r17-sun" data-r17="join" data-id="' + o.id + '">Ask to join</button>';
  }
  function opHTML(o) {
    var vibe = vibeName(o.vibe), host = o.host ? o.host[0] : 'you';
    return '<div class="r17-optop"><button type="button" class="b-circ" data-r17="opback" aria-label="Back to Discover">' + ico('back') + '</button><span class="r17-exl">Example</span></div>' +
      '<div class="r17-opsc" id="r17opsc"><div class="r17-cover">' + (o.photo && dxData().photos[o.photo] ? '<img src="' + dxData().photos[o.photo] + '" alt="">' : mapCrop({ x: o.x, y: o.y + 30 }, 'xMidYMid slice')) + '</div>' +
      '<div class="r17-opb"><h1 class="r17-opt">' + esc(o.title) + '</h1><p class="r17-cap">' + esc(vibe) + ' · 18+ · ' + (o.repeat === 'weekly' ? 'Weekly' : o.repeat === 'monthly' ? 'Monthly' : 'One time') + '</p>' +
      '<p class="r17-lock">' + ico('lock') + '<span>Plans only. Money stays in private Pools.</span></p>' +
      '<p class="r17-desc">' + esc(o.plan) + '</p>' +
      '<ul class="r17-facts">' +
        '<li class="r17-fact">' + dxi('cal', 'r17-fact__i') + '<span class="r17-t">' + (rep(o) ? '<b>' + esc('Every ' + o.every + ' · ' + o.time) + '</b><span>' + esc('Next: ' + o.next + ' · ' + o.length.charAt(0).toLowerCase() + o.length.slice(1)) + '</span>' : '<b>' + esc(o.day + ' · ' + o.time) + '</b><span>' + esc(o.length) + '</span>') + '</span></li>' +
        '<li class="r17-fact">' + dxi('pin', 'r17-fact__i') + '<span class="r17-t"><b>' + esc(o.place) + '</b><span>Exact spot once you’re in</span></span><span class="r17-map" aria-hidden="true">' + mapCrop(o, 'xMidYMid slice') + '<i></i></span></li>' +
        '<li class="r17-fact" id="r17going">' + dxi('people', 'r17-fact__i') + '<span class="r17-t"><b id="r17gl">' + esc(goingLine(o)) + '</b><span>' + esc(friendLine(o)) + '</span>' +
          '<span class="r17-going" id="r17gf">' + goingRow(o) + '</span></span></li>' +
        '<li class="r17-fact">' + ico('you', 'r17-fact__i') + '<span class="r17-t"><b>Hosted by ' + esc(host) + '</b><span>' + esc(host) + ' approves everyone who joins</span></span></li>' +
      '</ul></div></div>' +
      '<div class="r17-dock r17-opdock" id="r17opdock">' + opDockHTML(o) + '</div>';
  }
  function pushOpen(id, now) {
    var o = findOpen(id) || findOpen('court'); if (!o) { return; }
    var c = (RAD[o.id] || [0, 0, 'sun'])[2], app = $('#app');
    popOpen(true);
    var el = document.createElement('section'); el.className = 'dx-layer r17-op'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', o.title);
    el.style.setProperty('--op-tint', 'var(' + TINT[c] + ')'); el.style.setProperty('--op-c', WCOL[c]);
    el.innerHTML = opHTML(o); app.appendChild(el); OP.el = el; OP.id = o.id; OP.c = c;
    var sc = $('#r17opsc', el); sc.addEventListener('scroll', function () { el.classList.toggle('is-solid', sc.scrollTop > 230); }, { passive: true });
    if (DX.opts && DX.opts.tabbar) { DX.opts.tabbar(false); } else { tabs(false); }
    var under = sec('discover'); if (under) { under.inert = true; }
    urlOpen(o.id); log('open:' + o.id);
    if (now || still) { el.classList.add('is-in'); return; }
    if (reduced) { el.style.transition = 'none'; el.classList.add('is-in'); el.style.opacity = '0'; tween(0.2, function (v) { el.style.opacity = String(v); }, function () { el.style.opacity = ''; }, function (u) { return u; }); return; }
    el.getBoundingClientRect(); requestAnimationFrame(function () { el.classList.add('is-in'); });
  }
  function popOpen(now) {
    var el = OP.el; if (!el) { return; } OP.el = null; OP.id = null;
    var under = sec('discover'); if (under) { under.inert = false; }
    if (!now) { if (DX.opts && DX.opts.tabbar) { DX.opts.tabbar(true); } else { tabs(true); } urlDx(); }
    if (now || calm) { el.remove(); return; }
    el.classList.remove('is-in'); setTimeout(function () { el.remove(); }, 260);
  }
  function urlOpen(id) { try { var u = new URL(location.href); u.searchParams.set('s', 'dx-open'); u.searchParams.set('id', id); ['p', 'who'].forEach(function (k) { u.searchParams.delete(k); }); history.replaceState(null, '', u.pathname + u.search); } catch (e) {} if (window.R6SW) { window.R6SW.at('dx-open'); } }
  function urlDx() { try { var u = new URL(location.href); u.searchParams.set('s', 'discover'); u.searchParams.delete('id'); history.replaceState(null, '', u.pathname + u.search); } catch (e) {} if (window.R6SW) { window.R6SW.at('discover'); } }
  /* Ask to join (fix 1-1): your face (28) lifts from the button (to 1.1, the float shadow; a tick), arcs up the left gutter clear of every word
     and comes down into the gap that opens in the going row (the faces after your friend spring aside). It stays a face the whole way, inside
     the open Pool's layer, and lands with a small crown in the Pool's deep colour (a thump), as your face in the row: "8 going · 2 spots left".
     The button turns quiet and white ("Requested", "Dani approves everyone who joins"). About 1.6s later (example) Dani lets you in: a toast,
     and Add to calendar (sun). */
  function join(btn) {
    var el = OP.el, o = findOpen(OP.id); if (!el || !o || DX.asked[o.id]) { return; }
    var sc = $('#r17opsc', el), row = $('#r17going', el), gf = $('#r17gf', el), dock = $('#r17opdock', el); if (!sc || !row || !gf) { return; }
    log('join:tap');
    var deep = { sky: '#3F86A9', red: '#730816', ink: '#0B1626', sun: '#D9A900' }[OP.c] || '#3F86A9';
    var finish = function () {
      DX.asked[o.id] = 1;
      gf.innerHTML = goingRow(o); $('#r17gl', el).textContent = goingLine(o);
      dock.innerHTML = opDockHTML(o);
      var ol = $('#r17ol [data-id="' + o.id + '"] .r17-orow__top span'); if (ol) { ol.textContent = going(o) + ' going'; }
      log('join:requested');
      wait(1600, function () {
        if (DX.asked[o.id] !== 1) { return; }
        DX.asked[o.id] = 2; toast((o.host ? o.host[0] : 'The host') + ' let you in' + (rep(o) ? ' · see you ' + everyWord(o) : '')); log('join:in');
        if (OP.el === el) { dock.innerHTML = opDockHTML(o); tick(true); }
      });
    };
    if (calm) { tick(true); finish(); return; }
    /* fix 2-7: first bring the going faces into view above the button (240ms; on Safari's 664pt-tall view they start below the fold), then lift */
    var dr = dock.getBoundingClientRect(), rr = $('#r17gf', el).getBoundingClientRect(), need = Math.min(sc.scrollHeight - sc.clientHeight - sc.scrollTop, rr.bottom - (dr.top - 20));
    if (need > 0) { var s0 = sc.scrollTop; tween(0.24, function (v) { sc.scrollTop = s0 + need * v; }); }
    wait(need > 0 ? 260 : 0, function () {
      var lr = el.getBoundingClientRect(), br = btn.getBoundingClientRect(), faces = $$('.r17-gf', gf), at = (o.friends || []).length;
      var ref = faces[at] || faces[faces.length - 1], fr0 = ref.getBoundingClientRect();
      var gx = fr0.left - lr.left + 14, gy = fr0.top - lr.top + 14;
      var after = faces.slice(at), last = faces.length >= SHOWN ? faces[SHOWN - 1] : null, more = $('.r17-gmore', gf);
      /* the gap opens on a spring: the faces after your friend move one place (22pt) aside, and the fifth slides on under the count, which waits
         at "+2" and ticks to "+3" on the thump (the count itself stays put) */
      after.forEach(function (f) { KT.spring({ x0: 0, x1: 22, k: 300, c: 2 * 0.62 * Math.sqrt(300), eps: 0.2, veps: 2, set: function (v) { f.style.transform = 'translateX(' + v.toFixed(2) + 'px)'; } }); });
      if (last && more) { last.classList.add('is-under'); var mr = more.getBoundingClientRect(), lr0 = last.getBoundingClientRect(), far = mr.left + mr.width / 2 - (lr0.left + lr0.width / 2); tween(0.34, function (v) { last.style.transform = 'translateX(' + (far * v).toFixed(2) + 'px) scale(' + (1 - 0.3 * v).toFixed(3) + ')'; last.style.opacity = String(1 - v); }); }
      var fly = document.createElement('div'); fly.className = 'r17-joinf'; fly.innerHTML = '<img src="' + faceSrc('you') + '" alt="">'; el.appendChild(fly);
      var x0 = br.left - lr.left + br.width / 2, y0 = br.top - lr.top + br.height / 2, t = 0, phase = 0; /* from the button's centre */
      /* the path: left along the button, up the left gutter (left of every row's icon and words), then across at the going row's height into the
         gap; it never crosses a word */
      var P0 = [x0, y0], C1 = [4, y0 - 10], C2 = [4, gy], P3 = [gx, gy];
      var bez = function (u) { var a = 1 - u; return [a * a * a * P0[0] + 3 * a * a * u * C1[0] + 3 * a * u * u * C2[0] + u * u * u * P3[0], a * a * a * P0[1] + 3 * a * a * u * C1[1] + 3 * a * u * u * C2[1] + u * u * u * P3[1]]; };
      var put = function (x, y, sc1, lift) { fly.style.transform = 'translate(' + (x - 14).toFixed(2) + 'px,' + (y - 14).toFixed(2) + 'px) scale(' + sc1.toFixed(4) + ')'; fly.style.setProperty('--lift', lift.toFixed(3)); };
      put(x0, y0, 1, 0); tick(true); log('join:lift');
      var cv = document.createElement('canvas'); cv.className = 'r17-fx'; el.appendChild(cv); var fx = fxCanvas(cv), crown = null;
      KT.anim(function (dt) {
        t += dt;
        if (phase === 0) { var u = cl(t / 0.16, 0, 1); put(x0, y0 - 10 * u, 1 + 0.1 * u, u); if (u >= 1) { phase = 1; t = 0; log('join:fall'); } return true; }
        if (phase === 1) {
          var u1 = cl(t / 0.62, 0, 1), e = u1 < 0.5 ? 2 * u1 * u1 : 1 - Math.pow(-2 * u1 + 2, 2) / 2, q = bez(e);
          put(q[0], q[1] - 10 * (1 - e), 1.1 - 0.1 * Math.max(0, (e - 0.7) / 0.3), 1 - 0.6 * Math.max(0, (e - 0.6) / 0.4));
          if (u1 >= 1) {
            phase = 2; t = 0; thump(); log('join:land'); fly.remove();
            crown = [-1, -0.4, 0.4, 1].map(function (k) { return { x: gx + k * 6, y: gy - 12, vx: k * 50, vy: -120 - (1 - Math.abs(k)) * 50 }; });
            after.concat(more ? [more] : []).forEach(function (f) { f.style.transform = ''; }); if (last) { last.style.opacity = ''; }
            finish();
            var cnt = $('.r17-gmore', gf); if (cnt) { KT.spring({ x0: 1.25, x1: 1, k: 520, c: 2 * 0.55 * Math.sqrt(520), eps: 0.002, veps: 0.02, set: function (v) { cnt.style.transform = 'scale(' + v.toFixed(4) + ')'; }, done: function () { cnt.style.transform = ''; } }); }
            var me = $('.r17-gf.is-me', gf); if (me) { me.style.transform = 'scale(1.1)'; KT.spring({ x0: 1.1, x1: 1, k: 420, c: 2 * 0.5 * Math.sqrt(420), eps: 0.002, veps: 0.02, set: function (v) { me.style.transform = 'scale(' + v.toFixed(4) + ')'; }, done: function () { me.style.transform = ''; } }); }
          }
          return true;
        }
        var c = fx.c, any = false, ox = fx.r.left - lr.left, oy = fx.r.top - lr.top; c.clearRect(0, 0, fx.W, fx.H); c.fillStyle = deep;
        crown.forEach(function (d) { d.vy += 1900 * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.y < gy - 8) { any = true; c.beginPath(); c.arc(d.x - ox, d.y - oy, 1.8, 0, 2 * Math.PI); c.fill(); } });
        if (!any) { cv.remove(); return false; }
        return true;
      });
    });
  }
  /* =====================================================================================================================================
     The start and ranks screens (existing, conformed): the ranks' boxed card and bar become the rank row
     ===================================================================================================================================== */
  function decoLayers() {
    /* ranks (fix 1-8): the rank row, then one aligned list: the rank (16 bold, a fixed column), the Pool's covered card 44 × 28, the name and
       who's in it, the count with its unit at the right; a hairline between each. No segment, no "Ranked by", no info button, no icon tiles. */
    $$('.dx-layer--ranks').forEach(function (L) {
      if (L._r17) { return; } var sc = $('.dx-lscroll', L); if (!sc) { return; } L._r17 = 1;
      var b = dxData().board.friends.plans, COL = { sky: ['#86CBEB', '#3F86A9'], navy: ['#172B47', '#0B1626'], sun: ['#FFD83A', '#D9A900'], red: ['#D93042', '#730816'] };
      sc.innerHTML = '<div class="dx-page">' + rankRowHTML(false) + '<ol class="r17-rk" aria-label="Friends’ Pools by plans done this month">' + b.map(function (r, i) {
        var P8p = dxData().pools[r[0]], c = P8p.mine ? [pc(r[0]).top, pc(r[0]).deep] : (COL[P8p.colour] || COL.sky);
        return '<li class="r17-rkrow' + (P8p.mine ? ' is-mine' : '') + '"><span class="r17-rkn">' + (i + 1) + '</span>' + cardFace(c[0], c[1]) +
          '<span class="r17-t"><b>' + esc(P8p.name) + '</b><span>' + esc(P8p.sub) + '</span></span><span class="r17-rkv">' + r[1] + ' ' + (r[1] === 1 ? 'plan' : 'plans') + '</span></li>';
      }).join('') + '</ol></div>';
    });
  }
  /* =====================================================================================================================================
     Wiring: the app renders its screens; Round 17 replaces Moments and Discover as they appear
     ===================================================================================================================================== */
  function wrapDiscover() {
    var X8 = window.R8Discover; if (!X8 || X8._r17) { return; } X8._r17 = 1;
    var mount0 = X8.mount, unmount0 = X8.unmount;
    X8.mount = function (el, opts) {
      opts = opts || {}; var deep = opts.deep || '', mine = (opts.view || 'all') === 'all';
      var o2 = {}; Object.keys(opts).forEach(function (k) { o2[k] = opts[k]; }); if (mine && deep === 'dx-open') { o2.deep = ''; }
      mount0(el, o2);
      if (!mine) { return; }
      DX.opts = opts; paintDx($('.dx-root', el));
      if (deep === 'dx-open') { pushOpen(qs.get('id') || BOOT.id || 'court', true); }
      decoLayers();
    };
    X8.unmount = function () { popOpen(true); return unmount0.apply(this, arguments); };
  }
  function decorate() {
    if (!init()) { return; }
    var m = sec('moments'); if (m && !m.hidden && !$('#r17m', m)) { renderMoments(); }
    if (m && !m.hidden) { decorateStickers(m); }
    var root = $('#s-discover .dx-root[data-view="all"]'); if (root && !$('#r17radar', root)) { paintDx(root); }
    decoLayers();
    var f = sec('friend'); if (f && !f.hidden && S.screen !== 'moments' && !FR.leaving) { popFriend(true, function () { FR.url = null; }); }
  }
  /* the app's URL rewrite keeps our parameters (who, id) */
  function keepParams() {
    if (K._r17) { return; } K._r17 = 1; var at = K.at;
    K.at = function (s) {
      try { if (FR.who && s === 'moments') { var k = Object.keys(WHO).filter(function (x) { return WHO[x] === FR.who; })[0]; history.replaceState(null, '', location.pathname + '?s=friend&who=' + k + (qs.get('v') ? '&v=' + qs.get('v') : '')); }
            if (OP.id && /discover|dx-open/.test(s)) { var u = new URL(location.href); u.searchParams.set('s', 'dx-open'); u.searchParams.set('id', OP.id); history.replaceState(null, '', u.pathname + u.search); }
            if (FL.opt !== '1' && !/[?&]flt=/.test(location.search)) { history.replaceState(null, '', location.pathname + location.search + (location.search ? '&' : '?') + 'flt=' + FL.opt); } } catch (e) {}
      return at.apply(this, arguments);
    };
  }
  /* the sticker popover, as iOS's context menu: the click that ends a long-press does nothing, and while it's open a tap anywhere else only
     closes it (on window, before the page's own handlers) */
  /* only the click made by lifting the finger that held it open is eaten */
  window.addEventListener('pointerdown', function () { M.eat = false; }, true);
  window.addEventListener('pointerup', function () { if (M.holdDown) { M.holdDown = false; M.eat = !!M.pop; } }, true);
  window.addEventListener('click', function (e) {
    if (!M.pop || !e.target.closest || e.target.closest('.r12-hz')) { return; } /* the haptic switch's own click is not a tap */
    if (M.eat) { M.eat = false; if (!e.target.closest('#btray')) { e.stopImmediatePropagation(); e.preventDefault(); return; } }
    if (e.target.closest('#btray, .r17-tb, #r9p, #r9h, .b-make')) { return; }
    e.stopImmediatePropagation(); e.preventDefault(); closeStickers();
  }, true);
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !init()) { return; }
    var t = e.target.closest('[data-r17]');
    if (!t) { return; }
    var k = t.getAttribute('data-r17');
    e.preventDefault(); e.stopPropagation();
    if (k === 'friend') { pushFriend(t.getAttribute('data-who')); }
    else if (k === 'back') { popFriend(); }
    /* 17e · the filter */
    else if (k === 'flt') { pickPill(t.getAttribute('data-k')); }
    else if (k === 'fltadd') { openAdd(t, true); }
    else if (k === 'fltmore') { openAdd(t, false); }
    else if (k === 'addcat') { var ck = t.getAttribute('data-k'); closeFl(); FL.sel = ck; repaintPills(ck); applyFilter(ck); }
    else if (k === 'addx') { closeFl(); }
    else if (k === 'addsug') { var ai = FL.sheet && $('#r17ai', FL.sheet.el); if (ai) { ai.value = t.getAttribute('data-k'); ai.dispatchEvent(new Event('input')); tick(); } }
    else if (k === 'adddone') { addDone(); }
    else if (k === 'qclear') { var qi = $('#r17q'); setQ('', null); showSg(true); if (qi) { qi.focus({ preventScroll: true }); } }
    else if (k === 'qcancel') { qCancel(); }
    else if (k === 'qpick') { var pk = t.getAttribute('data-k'); showSg(false); setQ(intName(pk), pk); var qi2 = $('#r17q'); if (qi2) { qi2.blur(); } }
    else if (k === 'qq') { showSg(false); setQ(t.getAttribute('data-q'), null); var qi3 = $('#r17q'); if (qi3) { qi3.blur(); } }
    else if (k === 'qsave') { var kq = addCustom(t.getAttribute('data-w') || FL.q); if (kq) { t.innerHTML = ico('check', 'r17-save__i') + '<span>In For you</span>'; t.disabled = true; tick(); toast(intName(kq) + ' is in For you'); var rest = $('#r17qrest'); if (rest) { rest.textContent = 'For you · ' + FL.on.map(intName).join(', '); } } }
    else if (k === 'fyseg') { var ev = t.getAttribute('data-v') === 'all'; if (ev !== FL.every || FL.sel !== (ev ? 'all' : 'foryou')) { FL.every = ev; FL.sel = ev ? 'all' : 'foryou'; repaintFy(); applyFilter(FL.sel); var fs = $('#r17fy [data-r17="fyseg"][data-v="' + t.getAttribute('data-v') + '"]'); if (fs) { fs.focus({ preventScroll: true }); } } }
    else if (k === 'fyname') { var nk = t.getAttribute('data-k'), only = FL.sel === nk ? 'foryou' : nk; FL.sel = only; repaintFy(); applyFilter(only); var fn = $('#r17fy [data-r17="fyname"][data-k="' + nk + '"]'); if (fn) { fn.focus({ preventScroll: true }); } }
    else if (k === 'edit') { openEdit(t); }
    else if (k === 'editx') { FL.draft = null; closeFl(); }
    else if (k === 'itile') { tileToggle(t); }
    else if (k === 'tileadd') { tileAdd(); }
    else if (k === 'editdone') { editDone(); }
    else if (k === 'startk') { startWith(t.getAttribute('data-name') || 'new'); }
    else if (k === 'pool') { openPool(t.getAttribute('data-pid')); }
    else if (k === 'tile') { openPool(t.getAttribute('data-pid'), t.getAttribute('data-mid')); }
    else if (k === 'sealed') { openPool('fd', 'sealed'); }
    else if (k === 'plan') { openPlan(t); }
    else if (k === 'planx') { closePlan(); }
    else if (k === 'planin') { tick(); closePlan(); toast('Example · plans open in that Pool’s chat'); log('plan:in:' + t.getAttribute('data-pid')); }
    else if (k === 'plannew') { tick(); closePlan(); toast('Example · starting a Pool comes in the next round'); log('plan:new'); }
    else if (k === 'dm') { tick(); pushDM(); }
    else if (k === 'dmback') { popDM(); }
    else if (k === 'dmplus') { tick(); toast('Example · money is optional in a Pool of two'); }
    else if (k === 'dmdri') { tick(); toast('Example · Drippy helps plan in here too'); }
    else if (k === 'stk') { var it = itemOf(t); if (M.pop && M.pop.item === it) { closeStickers(); } else { openStickers(it, e.detail === 0, 'btn'); } }
    else if (k === 'tb') { pickTapback(t); }
    else if (k === 'open') { pushOpen(t.getAttribute('data-id')); }
    else if (k === 'opback') { popOpen(); }
    else if (k === 'join') { join(t); }
    else if (k === 'cal') { var oc = findOpen(t.getAttribute('data-id') || OP.id); tick(); toast(oc && rep(oc) ? 'Added ' + everyWord(oc) + ' to your calendar' : 'Added to your calendar'); log('cal'); }
    else if (k === 'requested') { tick(); }
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || (window.R15 && window.R15.kit && window.R15.kit.top())) { return; }
    /* 17e: Esc leaves the search */
    if ($('#s-discover .r17-srching') && !OP.el) { qCancel(); return; }
    /* Esc closes the sticker popover first (focus back on its button), wherever focus is */
    if (M.pop) { var pb = M.pop.btn; closeStickers(); if (pb) { pb.focus({ preventScroll: true }); } return; }
    /* Esc on a pushed page goes back */
    if (OP.el) { popOpen(); } else if (sec('dm') && !sec('dm').hidden) { popDM(); } else if (sec('friend') && !sec('friend').hidden && !M.pop) { popFriend(); }
  });

  /* ---------- the review panel and the judge ---------- */
  /* the screen showing, as the review panel numbers them: 1 Moments, 2 a friend's page, 3 Discover, 4 an open Pool */
  /* the lock's panel rates the friend's action: the option showing (1 plan, 2 message, 3 start; Imani's page is the smart rule) */
  function cur() { return FR.who === 'kai' ? 'R' : '1'; }
  function goTab(n) { var b = $('#tabbar [data-tab="' + n + '"]'); if (S.screen === n) { return; } if (b && !$('#tabbar').classList.contains('is-hidden')) { b.click(); } else { window.P8.go(n); } }
  function on(scr, fn) {
    if (scr === 'moments') { popOpen(true); if (S.screen !== 'moments') { goTab('moments'); wait(calm ? 0 : 300, fn); } else { popFriend(true); tabs(true); fn(); } return; }
    if (scr === 'discover') { popFriend(true); if (S.screen !== 'discover') { goTab('discover'); wait(calm ? 0 : 300, fn); } else { popOpen(true); fn(); } return; }
  }
  function toMoment(sel) { var sc = $('#r17msc'), el = $(sel); if (sc && el) { sc.scrollTop = Math.max(0, sc.scrollTop + el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 24); } }
  function play(kind) {
    if (!init()) { return; }
    log('play:' + kind);
    if (kind === 'live') { on('moments', function () { var sc = $('#r17msc'); if (sc) { sc.scrollTop = 0; } wait(calm ? 0 : 400, live); }); }
    else if (kind === 'pull') { on('moments', function () { var sc = $('#r17msc'); if (sc) { sc.scrollTop = 0; } wait(300, function () { var C = M.pullC; if (C) { C.settle(0, 80, function () { tick(); C.refresh(80); }); } }); }); }
    else if (kind === 'dbl') { on('moments', function () { toMoment('#r17feed [data-m="m1"]'); wait(calm ? 0 : 500, function () { var ph = $('#r17feed .b-ph[data-ph="m1"]'); if (ph) { stickAt(ph, 30, 22); } }); }); }
    else if (kind === 'stickers' || kind === 'pop' || kind === 'drag' || kind === 'flick') { on('moments', function () { toMoment('#r17feed [data-m="m1"]'); wait(calm ? 0 : 300, function () { openStickers($('#r17feed [data-m="m1"]'), false, 'btn'); }); }); }
    else if (kind === 'tapback') { on('moments', function () { toMoment('#r17feed .r17-row'); wait(calm ? 0 : 500, function () { var r = $('#r17feed .r17-row[data-m="m5"]') || $('#r17feed .r17-row'); if (r) { openStickers(r, false, 'hold'); wait(calm ? 0 : 1000, function () { var b = $('#btray .b-ts[data-k="drippy"]') || $('#btray .b-ts'); if (b) { pickTapback(b); } }); } }); }); }
    else if (kind === 'sealed') { on('moments', function () { toMoment('#r17feed .r17-sl'); }); }
    else if (kind === 'friend' || kind === 'grid') { on('moments', function () { pushFriend('ana'); if (kind === 'grid') { wait(calm ? 0 : 400, function () { var sc = $('#r17fsc'); if (sc) { sc.scrollTop = 260; } }); } }); }
    else if (kind === 'plan' || kind === 'message') { on('moments', function () { pushFriend('ana'); wait(calm ? 0 : 500, function () { var b = $(kind === 'plan' ? '#s-friend .r17-dock .r17-sun' : '#s-friend .r17-dock .r17-msg'); if (b) { b.click(); } }); }); }
    else if (kind === 'imani') { on('moments', function () { pushFriend('kai'); }); }
    else if (kind === 'ripple' || kind === 'radar' || kind === 'bob') { on('discover', function () { var r = $('#s-discover .dx-root'); if (r) { paintDx(r); } }); }
    else if (kind === 'drift') { on('discover', function () { var T = KT.T, t = 0, g0 = T.g, on0 = T.on; T.on = true; KT.anim(function (dt) { t += dt; T.g = 0.4 * Math.sin(t * 1.6); T.b = 0.3 * Math.sin(t * 1.1 + 0.6); if (t > 5) { T.g = g0; T.b = 0; T.on = on0; return false; } return true; }); }); }
    else if (kind === 'open' || kind === 'tint') { on('discover', function () { pushOpen('court'); }); }
    else if (kind === 'join' || kind === 'joindrop') { on('discover', function () { DX.asked.court = 0; pushOpen('court', true); wait(calm ? 0 : 500, function () { var b = OP.el && $('[data-r17="join"]', OP.el); if (b) { join(b); } }); }); }
    else if (kind === 'rank' || kind === 'rankrow') { on('discover', function () { var X8 = window.R8Discover; if (X8 && X8.push) { X8.push('ranks'); } }); }
    else if (kind === 'faces' || kind === 'mini') { on('moments', function () { var sc = $('#r17msc'); if (sc) { sc.scrollTop = 0; } }); }
    else if (kind === 'f-pick') { on('discover', function () { var sc = $('#r17dxsc'); if (sc) { sc.scrollTop = 0; } if (FL.opt === '1') { pickPill('sports'); } else if (FL.opt === '2') { setQ('Sports', 'sports'); srchOn(true); } else { FL.every = !FL.every; FL.sel = FL.every ? 'all' : 'foryou'; repaintFy(); applyFilter(FL.sel); } }); }
    else if (kind === 'f-karaoke' || kind === 'f-pickle') { on('discover', function () { demoCustom(kind === 'f-karaoke' ? 'karaoke' : 'pickleball'); }); }
  }
  /* the panel’s "Try it": your own one, the way each option takes one */
  function demoCustom(k) {
    var sc = $('#r17dxsc'); if (sc) { sc.scrollTop = 0; }
    if (FL.opt === '1') { openAdd(); wait(calm ? 0 : 500, function () { var ai = FL.sheet && $('#r17ai', FL.sheet.el); if (ai) { ai.value = k; ai.dispatchEvent(new Event('input')); } wait(calm ? 0 : 600, addDone); }); }
    else if (FL.opt === '2') { var qi = $('#r17q'); if (qi) { qi.focus({ preventScroll: true }); } wait(calm ? 0 : 400, function () { showSg(false); setQ(k, null); }); }
    else { openEdit(); wait(calm ? 0 : 500, function () { tileAdd(); var ti = FL.sheet && $('#r17iti', FL.sheet.el); if (ti) { ti.value = k; } tileCommit(); wait(calm ? 0 : 700, function () { editDone(); wait(calm ? 0 : 600, function () { FL.sel = k; repaintFy(); applyFilter(k); }); }); }); }
  }
  window.R17 = {
    get opt() { return ready ? cur() : '1'; }, get flt() { return FL.opt; }, FL: FL, filter: function (sel) { applyFilter(sel); }, custom: addCustom,
    play: play, live: live, friend: pushFriend, back: popFriend, open: pushOpen, close: popOpen, join: function () { var b = OP.el && $('[data-r17="join"]', OP.el); if (b) { join(b); } },
    stick: stickAt, pop: function (id) { var it = $('#r17feed [data-m="' + (id || 'm1') + '"]'); if (it) { openStickers(it, false, 'btn'); } }, unpop: function () { closeStickers(); },
    tapback: function (id) { var r = $('#r17feed .r17-row[data-m="' + (id || 'm5') + '"]'); if (r) { openStickers(r, false, 'hold'); } }, pick: function (k) { var b = $('#btray .b-ts[data-k="' + k + '"]') || $('#btray .b-ts'); if (b) { pickTapback(b); } },
    plan: function () { openPlan(); }, dm: function () { pushDM(); }, FR: FR,
    refresh: function () { var C = M.pullC; if (C) { C.setPull(80); C.refresh(80); } }, dxRefresh: function () { var C = DX.pullC; if (C) { C.setPull(80); C.refresh(80); } }, ripple: ripple, M: M, DX: DX, OP: OP, RAD: RAD, log: LOG, radar: function () { return DX.R; },
    feel: function () { var i = 0; var go = function () { tick(true); if (++i < 4) { setTimeout(go, 400); } }; go(); }
  };

  /* wrap Discover now, before the app's boot mounts it */
  try { if (init()) { wrapDiscover(); } } catch (e) {}
  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    wrapDiscover(); keepParams();
    var mo = new MutationObserver(function () { decorate(); });
    mo.observe($('#app'), { childList: true, subtree: true });
    /* the app booted Discover before we wrapped it: paint it now */
    var root = $('#s-discover .dx-root[data-view="all"]');
    if (root && !$('#r17radar', root)) { DX.opts = { tabbar: function (on2) { tabs(on2); } }; paintDx(root); if (BOOT.s === 'open' || BOOT.s === 'dx-open') { var X8 = window.R8Discover; if (X8 && X8.state && X8.state() && X8.state().layers.length) { X8.pop(true); } pushOpen(BOOT.s === 'open' ? BOOT.id : (qs.get('id') || 'court'), true); } }
    decorate();
    var go = function () {
      if (BOOT.s === 'friend') { pushFriend(BOOT.who, true); }
      var r = BOOT.r; if (!r) { return; }
      var t0 = still ? 0 : 700;
      wait(t0, function () { play(r === 'ripple' ? 'ripple' : r); });
    };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
