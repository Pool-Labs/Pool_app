/* Pool · Round 19 · Onboarding and sign-up (20 Dec 2026; r19/BRIEF.md). Built on the R18 final (18i): r18.js and everything under it.
   Two first impressions and one trust moment:
     · someone who found Pool on their own: the welcome (the water, three example cards afloat), phone, the code, name, your face (it drops
       into the water), your @, your birthday, the one question ("What's your first Pool for?"), then Home with New Pool open and filled in;
     · a friend from Kayla's invite: the welcome turns into the invite, the minimum (phone, code, name, face, @ in one tap, birthday), then
       the invite sheet and Jump in (R18), then a soft ask for notifications once the first minute settles;
     · the trust moment (why · your details · the check · your bank · back to the add · Face ID), with "Message the founder" (19j; was "Talk to a person") on every screen.
   The one choice (?ob=1|2|3): when the trust moment happens. 1 At the door (Cash App, Chime): straight after sign-up. 2 At the first add
   (Partiful's light sign-up): one sheet over whatever you were doing, "Before your first add" with a thin three-step bar. 3 With your card
   (Pool's own): the same trigger, and your Pool card, covered, is the progress: your name writes onto it, the check peels it, the bank's
   drop lands in its water.
   19e (the card partner's rules, from his partner brief; the partner is never named on screen): one sign-up makes the Pool account and the wallet
   (an email screen, a consent line under the birthday's Continue); the check is confirm-not-type and quick, with three fallbacks; a card
   exists only after the check and a Pool, its face the partner's standard design inside the partner's secure frame (Show card details and
   Add to Apple Wallet live there, Pool never draws the number); money from your bank is ready 5 days later, and until then it is "on its way"
   on the Pool page, the tile, the moment and your card's row.
   &idv=mismatch (&miss=name): the details didn't match: what was sent with Edit, and three other ways (SSN, an ID scan, the partner's own
   check); &idv=ssn|scan|widget: the same, then that way; &idv=review: a closer look, never a dead end. &pend=1: $50 on its way; &settle=1:
   settled.
   Deep links: ?s=welcome (&path=invited) · ?s=signup&at=phone|code|name|face|at|bday|question (&path=invited) · &trust=why|details|check|
   scan|selfie|photos|review|bank|handoff|account|linked|add (ob=1 in the sign-up, ob=2|3 as the sheet over what's under it) · &new=1 (a new
   person's Home; &path=invited: with Cabin weekend) · ?s=you&new=1 · &r19=signup|invited|firstadd|returning|softask|faceid|question.
   19j (his ratings of 18g and R19, 25 Dec; r19/BRIEF-19j.md, FIXES-19j.md): the first-Pool question is gone; &ask=1 (default) asks "What do
   you share money for?" (pick any, or skip), &ask=0 goes from the birthday straight to Home; Home's slot says "Start a Pool" and opens New
   Pool blank. Kayla's invite is a loose pile on the water (&inv=2, default; &inv=1 the 19i card): her card, two prints, her face as a sticker
   and her own words. Notifications arrive quietly from the moment you join (iOS provisional); the soft ask upgrades them. "Message the
   founder" on every trust screen opens the Pool team chat (also from You and pinned in Messages). Option 3's "Your card is ready" makes Add
   to Apple Wallet the main step. The first-minute offer says "Deposit $50" (&mine=add: "Add my $50").
   Familiar patterns come from shipped apps (r19/REFS.md, Mobbin), named where they're used. Names, faces, numbers and banks are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cl = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sec(n) { return document.getElementById('s-' + n); }

  /* ---------- the one choice and the states ---------- */
  var OB = /^[123]$/.test(qs.get('ob') || '') ? qs.get('ob') : '2';
  html.classList.add('r19-ob' + OB);
  /* 19g: whose card face the app draws. Default: Pool's own (the locked R15 look); &art=partner: the partner's standard card (19f), until the
     partner says Pool may draw its own face before its card art is approved. The digits, Show card details, Wallet and option 3's flow are
     the same in both; only the face changes */
  var ART = qs.get('art') === 'partner' ? 'partner' : 'pool'; if (ART === 'partner') { html.classList.add('r19-artp'); }
  var IDV = /^(scan|review|mismatch|ssn|widget)$/.test(qs.get('idv') || '') ? qs.get('idv') : '';
  var BOOT = { s: qs.get('s') || '', at: qs.get('at') || '', path: qs.get('path') === 'invited' ? 'invited' : 'solo', r: qs.get('r19') || '', trust: qs.get('trust') || '',
               q: qs.get('q') || '', young: qs.get('age') === '16', wrong: qs.get('code') === 'wrong', fresh: qs.get('new') === '1', taken: qs.get('handle') === 'taken',
               pend: qs.get('pend') === '1' || qs.get('settle') === '1', settle: qs.get('settle') === '1', miss: qs.get('miss') === 'name' ? 'name' : 'address',
               /* 19j: &ask=0 skips "What do you share money for?"; &inv=1 is the 19i invite (one neat card), &inv=2 (default) the pile */
               ask: qs.get('ask') !== '0', inv: qs.get('inv') === '1' ? 1 : 2 };
  html.setAttribute('data-ob', OB);
  /* the app rewrites the address on every screen (app.js at()), dropping what it doesn't know: keep this round's switches */
  (function () {
    var RS0 = history.replaceState.bind(history);
    history.replaceState = function (st, t, url) {
      try { if (url != null) { var u = new URL(url, location.href); ['ob', 'idv', 'path', 'new', 'miss', 'ask', 'inv', 'art', 'wallet', 'hold', 'picks'].forEach(function (k) { if (qs.get(k) && !u.searchParams.has(k)) { u.searchParams.set(k, qs.get(k)); } }); url = u.pathname + u.search + u.hash; } } catch (e) {}
      return RS0(st, t, url);
    };
  })();
  /* our own deep links sit over Home: rewrite them before the app boots, play them after */
  (function () {
    if (!/^(welcome|signup)$/.test(BOOT.s) && !(BOOT.trust && OB === '1' && BOOT.s !== 'pool')) { return; }
    try { var u = new URL(location.href); u.searchParams.set('s', 'home'); history.replaceState(null, '', u.pathname + u.search); } catch (e) {}
  })();

  var X, S, D, K, KT, R18, ready = false, calm = false, still = false;
  function R15K() { return window.R15 && window.R15.kit; }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R12 || !window.R18 || !window.R15 || !window.R16) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; K = X.K; KT = window.R12.kit; R18 = window.R18;
    calm = X.calm; still = !!K.still; ready = true;
    html.classList.add('r19');
    return true;
  }
  var LOG = [];
  function log(k) { LOG.push([k, Math.round(performance.now())]); if (LOG.length > 600) { LOG.shift(); } }
  function typingNow() { var a = document.activeElement; return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.type !== 'checkbox')); }
  /* the haptic map (BRIEF: a tick on every digit, a light tap on each Continue, the splash when your face drops, success on the check, the
     crescendo on the peel); the web fakes them through R12's tick, the app uses Core Haptics */
  function hap(kind) {
    if (!still && KT && !typingNow()) { if (kind === 'success') { KT.tick(true); setTimeout(function () { KT.tick(true); }, 110); } else if (kind === 'splash') { KT.thump(); } else { KT.tick(kind === 'tap'); } }
    log('hap:' + kind);
  }
  function wait(ms, fn) { if (still || ms <= 0) { fn(); return; } var t = 0; KT.anim(function (dt) { t += dt * 1000; if (t >= ms) { fn(); return false; } return true; }); }
  function tween(dur, set, done, ease) {
    if (calm || dur <= 0) { set(1); if (done) { done(); } return; }
    var t = 0; ease = ease || function (u) { return 1 - Math.pow(1 - u, 3); };
    KT.anim(function (dt) { t += dt; var u = cl(t / dur, 0, 1); set(ease(u)); if (u >= 1) { if (done) { done(); } return false; } return true; });
  }
  function gl(n, cls) { return '<svg class="r18-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (GL[n] || '') + '</svg>'; }
  /* line glyphs (24, 2pt, round), R18's family */
  var GL = {
    back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M6 12.5l4 4 8-8.5"/>', chev: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    trip: '<rect x="4" y="7.5" width="16" height="12" rx="2.5"/><path d="M9 7.5V5.6A1.1 1.1 0 0 1 10.1 4.5h3.8A1.1 1.1 0 0 1 15 5.6v1.9M8.5 7.5v12M15.5 7.5v12"/>',
    home: '<path d="M4.5 10.6L12 4.5l7.5 6.1"/><path d="M6.5 9.2v10.3h11V9.2"/><path d="M10.2 19.5v-5h3.6v5"/>',
    night: '<path d="M19.2 14.6A7.6 7.6 0 0 1 9.4 4.8a7.6 7.6 0 1 0 9.8 9.8z"/><path d="M16.5 4v3M15 5.5h3"/>',
    team: '<circle cx="8.6" cy="8.8" r="2.9"/><circle cx="15.8" cy="9.6" r="2.4"/><path d="M3.6 18.8c.6-3 2.6-4.7 5-4.7s4.4 1.7 5 4.7M14.2 14.4c.5-.2 1-.3 1.6-.3 2 0 3.6 1.4 4.1 3.9"/>',
    family: '<path d="M12 19.6s-7.2-4.4-7.2-9.4a3.9 3.9 0 0 1 7.2-2.1 3.9 3.9 0 0 1 7.2 2.1c0 5-7.2 9.4-7.2 9.4z"/>',
    camera: '<path d="M4.5 8.5h3l1.6-2.4h5.8l1.6 2.4h3a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V10a1.5 1.5 0 0 1 1.5-1.5z"/><circle cx="12" cy="13.5" r="3.6"/>',
    photo: '<rect x="3.5" y="4.5" width="17" height="15" rx="3.2"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17l4.8-4.3 3.9 3.3 2.9-2.4 4.4 3.4"/>',
    person: '<circle cx="12" cy="8.6" r="3.7"/><path d="M5 19.8c.9-3.5 3.7-5.4 7-5.4s6.1 1.9 7 5.4"/>',
    check2: '<circle cx="12" cy="12" r="8.5"/><path d="M8.2 12.3l2.6 2.6 5-5.3"/>',
    bank: '<path d="M3.5 9.5L12 4.5l8.5 5"/><path d="M5.5 10v7.5M9.8 10v7.5M14.2 10v7.5M18.5 10v7.5M3.5 19.5h17"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>',
    eye: '<path d="M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z"/><circle cx="12" cy="12" r="2.8"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.7 4.6L12 6.4l2.3-1.8M9.7 19.4L12 17.6l2.3 1.8M4.6 10.4l2.8-.3-1-2.6M19.4 13.6l-2.8.3 1 2.6M4.6 13.6l2.8.3-1 2.6M19.4 10.4l-2.8-.3 1-2.6"/>',
    eyeoff: '<path d="M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z"/><circle cx="12" cy="12" r="2.8"/><path d="M4.5 4.5l15 15"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>', spot: '<path d="M12 20.8s6.3-5.5 6.3-10.6a6.3 6.3 0 0 0-12.6 0c0 5.1 6.3 10.6 6.3 10.6z"/><circle cx="12" cy="10.2" r="2.3"/>',
    id: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><circle cx="8.6" cy="11" r="2"/><path d="M5.8 15.6c.5-1.4 1.6-2.1 2.8-2.1s2.3.7 2.8 2.1M14 10h4M14 13.5h3"/>',
    chat: '<path d="M4.5 11.6c0-3.9 3.4-6.9 7.5-6.9s7.5 3 7.5 6.9-3.4 6.9-7.5 6.9c-1.1 0-2.1-.2-3-.6L5 19.4l1.1-3.6c-1-1.2-1.6-2.6-1.6-4.2z"/>',
    bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    faceid: '<path d="M4 8.5V6.5A2.5 2.5 0 0 1 6.5 4h2M15.5 4h2A2.5 2.5 0 0 1 20 6.5v2M20 15.5v2a2.5 2.5 0 0 1-2.5 2.5h-2M8.5 20h-2A2.5 2.5 0 0 1 4 17.5v-2"/><path d="M9 9.5v1.2M15 9.5v1.2M12 9.5v3.6h-1"/><path d="M9.3 15.6c1.6 1.3 3.8 1.3 5.4 0"/>',
    drop: '<path d="M12 3.4c3.4 4 5.8 7.3 5.8 10.3a5.8 5.8 0 0 1-11.6 0c0-3 2.4-6.3 5.8-10.3z"/>', send: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    pin: '<path d="M9 4.5h6l-1 5 3 3.2H7l3-3.2z"/><path d="M12 12.7V19.5"/>'
  };
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }

  /* ---------- the person signing up (examples) ---------- */
  var U = { path: BOOT.path, phone: '', code: '', first: '', last: '', face: null, handle: '', bday: { m: 6, d: 14, y: 2003 }, share: [], trusted: OB === '1' && BOOT.fresh && !BOOT.s.match(/^(welcome|signup)$/),
            bank: null, acct: null, faceId: false, asked: '', addr: '', ssn: '', email: '', idvDone: false, returning: false, screens: [] };
  /* the example face at 2× (240px for the 120–140pt circles; a crop of the repo's peace.webp, the same person as you.webp) */
  var FACE2X = 'img/you-face.webp';
  var DEMO = { phone: '3145550142', code: '482913', first: 'Jordan', last: 'Lee', email: 'jordan.lee@example.com', addr: '2414 Example Ave, St. Louis, MO 63104', ssn: '123454417' };
  var TAKEN = ['@jordan', '@jordanlee', '@jlee', '@jordan.l'];
  var BANKS = [['eb', 'Example Bank', 'EB'], ['sc', 'Sample Credit Union', 'SC'], ['ds', 'Demo Savings', 'DS'], ['ef', 'Example Federal', 'EF']];
  var ADDRS = ['2414 Example Ave, St. Louis, MO 63104', '2414 Example Blvd, St. Louis, MO 63110', '2414 Sample St, Clayton, MO 63105'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  /* 19j: "What do you share money for?" (pick any; recurring groups only). The picks only reorder suggestions; the one visible use is
     Home's slot line ("Start one for your trips, your place or nights out") */
  var SHARE = [['trips', 'Trips', 'trip', 'your trips'], ['home', 'Roommates and home', 'home', 'your place'], ['nights', 'Dinners and nights out', 'night', 'nights out'],
               ['clubs', 'Clubs and teams', 'team', 'your club or team'], ['family', 'Family', 'family', 'family']];
  function shareLine() {
    var l = SHARE.filter(function (x) { return U.share.indexOf(x[0]) >= 0; }).map(function (x) { return x[3]; });
    if (!l.length) { return 'Start one for any group you share money with.'; }
    return 'Start one for ' + (l.length === 1 ? l[0] : l.slice(0, -1).join(', ') + ' or ' + l[l.length - 1]) + '.';
  }
  var CTX = null;    /* the add the trust moment interrupted: { kind: mine | plus | start | card | signup, pid, amt, name } */
  var TS = null;     /* the trust sheet (options 2 and 3) */
  var OBL = null;    /* the sign-up layer */
  var FRESH = BOOT.fresh, NOTIF = { asked: false, day: '' }, FID = { asked: false };
  var CARD3 = null;  /* option 3: the covered card at the top of the trust steps */

  function fullName() { return (U.first + ' ' + U.last).trim() || 'Jordan Lee'; }
  function handleFrom() { var f = (U.first || 'jordan').toLowerCase().replace(/[^a-z]/g, ''), l = (U.last || '').toLowerCase().replace(/[^a-z]/g, ''); return '@' + f + (l ? '.' + l : ''); }
  function fmtPhone(d) { d = d.slice(0, 10); if (d.length < 4) { return d; } if (d.length < 7) { return '(' + d.slice(0, 3) + ') ' + d.slice(3); } return '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6); }
  function age() { var b = U.bday, t = new Date(2026, 11, 20), a = t.getFullYear() - b.y; if (t.getMonth() + 1 < b.m || (t.getMonth() + 1 === b.m && t.getDate() < b.d)) { a--; } return a; }
  function ctxPool() { return CTX && CTX.pid ? D.pool(CTX.pid) : D.pool('cabin'); }
  function ctxName() { var p = ctxPool(); return p ? p.name : 'Cabin weekend'; }
  /* 19e: money from your bank is ready to spend 5 days later (calendar days from the device date; calendar or business days is open with the
     partner): "Sun, Dec 27" and "Sun" */
  /* 19f: conservative, 5 business days (weekends, Dec 25 and Jan 1 skipped): from Tue Dec 22 it is Wed, Dec 30. &hold=cal: 5 calendar days,
     for when the partner confirms */
  var HOLDCAL = qs.get('hold') === 'cal', DAYS = HOLDCAL ? '5 days' : '5 business days';
  function readyAt() {
    var d = new Date(Date.now()); if (HOLDCAL) { return new Date(d.getTime() + 5 * 864e5); }
    for (var k = 0; k < 5;) { d = new Date(d.getTime() + 864e5); var wd = d.getDay(), m = d.getMonth(), dd = d.getDate(); if (wd === 0 || wd === 6 || (m === 11 && dd === 25) || (m === 0 && dd === 1)) { continue; } k++; }
    return d;
  }
  function READY() { return readyAt().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); }
  function READYD() { return readyAt().toLocaleDateString('en-US', { weekday: 'short' }); }
  var EXPL = 'Money from your bank takes ' + DAYS + ' to clear. Everyone in the Pool sees your add right away.';

  /* =====================================================================================================================================
     A pager: pages slide like iOS pushes (240ms, the page under shifts a third and fades); used by the sign-up layer and the trust sheet
     ===================================================================================================================================== */
  /* a page stepped back keeps its DOM for Back, but parks its ids, so the page in view is the only one with #r19go, #r19ssn… */
  function park(el) { [].forEach.call(el.querySelectorAll('[id]'), function (x) { x.setAttribute('data-pid', x.id); x.removeAttribute('id'); }); }
  function unpark(el) { [].forEach.call(el.querySelectorAll('[data-pid]'), function (x) { x.id = x.getAttribute('data-pid'); x.removeAttribute('data-pid'); }); }
  function Pager(host, o) {
    var P = { host: host, stack: [], o: o };
    P.cur = function () { return P.stack[P.stack.length - 1] || null; };
    P.push = function (name, arg, dir) {
      var B = PAGES[name]; if (!B) { return; }
      var spec = B(P, arg), el = document.createElement('div');
      el.className = 'r19-pg r19-pg--' + name + (spec.cls ? ' ' + spec.cls : ''); el.setAttribute('data-pg', name);
      el.innerHTML = o.frame(spec, name, P);
      var old = P.cur(); P.stack.push({ name: name, el: el, spec: spec, arg: arg });
      host.appendChild(el); U.screens.push(name); log('pg:' + name);
      if (old && dir !== 'replace') { park(old.el); }
      var done = function () { if (old && old.el.isConnected && dir !== 'replace') { old.el.hidden = true; } if (old && dir === 'replace') { old.el.remove(); P.stack.splice(P.stack.indexOf(old), 1); } el.style.transform = ''; };
      if (o.onPage) { o.onPage(name, el, spec); }
      if (spec.enter) { spec.enter(el); }
      if (!old || calm || dir === 'none') { done(); if (old && dir !== 'replace') { old.el.hidden = true; } return el; }
      var W = host.offsetWidth || 390; el.style.transform = 'translateX(' + W + 'px)';
      tween(0.24, function (v) { el.style.transform = 'translateX(' + (W * (1 - v)).toFixed(1) + 'px)'; old.el.style.transform = 'translateX(' + (-W * 0.3 * v).toFixed(1) + 'px)'; old.el.style.opacity = String(1 - v * 0.6); },
        function () { old.el.style.transform = ''; old.el.style.opacity = ''; done(); });
      return el;
    };
    P.back = function () {
      if (P.stack.length < 2) { if (o.onEmpty) { o.onEmpty(); } return; }
      var cur = P.stack.pop(), prev = P.cur(); park(cur.el); prev.el.hidden = false; unpark(prev.el); log('pg:back:' + prev.name);
      if (o.onPage) { o.onPage(prev.name, prev.el, prev.spec); }
      if (prev.spec.back) { prev.spec.back(prev.el); }
      if (calm) { cur.el.remove(); return; }
      var W = host.offsetWidth || 390;
      tween(0.24, function (v) { cur.el.style.transform = 'translateX(' + (W * v).toFixed(1) + 'px)'; prev.el.style.transform = 'translateX(' + (-W * 0.3 * (1 - v)).toFixed(1) + 'px)'; prev.el.style.opacity = String(0.4 + 0.6 * v); },
        function () { cur.el.remove(); prev.el.style.transform = ''; prev.el.style.opacity = ''; });
    };
    P.clear = function () { P.stack.forEach(function (p) { p.el.remove(); }); P.stack = []; };
    return P;
  }
  /* a page's frame in the sign-up layer: the back button and "Example" in a top row, the body, the dock (the sun low, above the keyboard) */
  function layerFrame(spec, name, P) {
    var back = spec.noBack ? '<span class="r19-top__sp"></span>' : '<button type="button" class="r15-circ r19-back" data-r19="back" aria-label="Back">' + gl('back') + '</button>';
    return (spec.raw ? spec.body : '<div class="r19-top">' + back + (spec.ex === false ? '' : '<span class="r19-ex">Example</span>') + '</div>' +
      '<div class="r19-body">' + (spec.title ? '<h1 class="r19-h" tabindex="-1">' + spec.title + '</h1>' : '') + (spec.sub ? '<p class="r19-sub">' + spec.sub + '</p>' : '') + spec.body + '</div>' +
      '<div class="r19-dock">' + (spec.dock || '') + '</div>');
  }
  /* a page's frame in the trust sheet: the header (title, bar or card) stays; each page is a body and a dock */
  function sheetFrame(spec) {
    return '<div class="r19-body">' + (spec.title ? '<h2 class="r19-h r19-h--s" tabindex="-1">' + spec.title + '</h2>' : '') + (spec.sub ? '<p class="r19-sub">' + spec.sub + '</p>' : '') + spec.body + '</div>' +
      '<div class="r19-dock">' + (spec.dock || '') + '</div>';
  }
  function sun(label, act, off, id) { return '<button type="button" class="r17-sun r19-sun" data-r19="' + act + '"' + (id ? ' id="' + id + '"' : '') + (off ? ' disabled' : '') + '>' + label + '</button>'; }
  function quiet(label, act, cls) { return '<button type="button" class="r18-textbtn r19-tb' + (cls ? ' ' + cls : '') + '" data-r19="' + act + '">' + label + '</button>'; }
  /* 19j: the real person is the founder: "Message the founder" (quiet, never popping up) opens the Pool team chat */
  var PERSON = quiet('Message the founder', 'team', 'r19-tb--person');

  /* =====================================================================================================================================
     The sign-up layer: a full-screen stack over the app (the tab bar hidden), on the app's sky
     ===================================================================================================================================== */
  function openLayer(first, arg) {
    if (!init()) { return; }
    var app = $('#app'), s = sec('r19ob');
    if (!s) { s = document.createElement('section'); s.id = 's-r19ob'; s.className = 'k-screen r19-ob'; s.setAttribute('aria-label', 'Sign up'); app.appendChild(s); }
    s.hidden = false; s.innerHTML = ''; tabs(false);
    OBL = Pager(s, { frame: layerFrame, onPage: function (n, el) { s.setAttribute('data-at', n); kb(); }, onEmpty: function () {} });
    s.addEventListener('pointerdown', function () { if (KT.askTilt) { KT.askTilt(); } }, { once: true });
    OBL.push(first, arg, 'none');
    return OBL;
  }
  function closeLayer(then) {
    var s = sec('r19ob'); if (!s) { if (then) { then(); } return; }
    /* the tab bar comes back only on a tab's root screen (a Pool page keeps its composer) */
    var fin = function () { s.hidden = true; s.innerHTML = ''; s.style.opacity = ''; OBL = null; tabs(/^(home|moments|discover|you)$/.test(S.screen || 'home')); log('layer:closed'); if (then) { then(); } };
    if (calm) { fin(); return; }
    tween(0.2, function (v) { s.style.opacity = String(1 - v); }, fin);
  }
  function tabs(on) { var tb = $('#tabbar'); if (!tb) { return; } tb.classList.toggle('is-hidden', !on); tb.setAttribute('aria-hidden', String(!on)); if ('inert' in tb) { tb.inert = !on; } }
  /* the keyboard (visualViewport): the dock sits above it */
  function kb() {
    var vv = window.visualViewport; if (!vv) { return; }
    if (!kb.on) { kb.on = 1; var f = function () { var v = Math.max(0, window.innerHeight - vv.height - vv.offsetTop); html.style.setProperty('--r19-kb', v + 'px'); }; vv.addEventListener('resize', f); vv.addEventListener('scroll', f); f(); }
  }

  /* =====================================================================================================================================
     The pages
     ===================================================================================================================================== */
  var PAGES = {};
  /* ---------- the welcome: the app's sky, the water in the lower third, three example cards afloat, Get started seated in the water ---------- */
  PAGES.welcome = function () {
    var inv = U.path === 'invited';
    return {
      raw: true, noBack: true, cls: inv ? 'is-invite' : '',
      body: '<div class="r19-wel">' +
        '<p class="r19-logo">Pool</p>' +
        /* the invite welcome is the yes: who's in, the plan and the trust line, then Jump in (R18's invite, before the sign-up) */
        (inv ? '<div class="r19-wel__t"><h1 class="r19-wel__h" tabindex="-1">Kayla invited you to Cabin weekend</h1>' +
                 '<p class="r19-going"><span class="r19-going__f">' + ['maya', 'leo', 'jo'].map(function (id) { return '<img src="' + D.people[id].face + '" alt="">'; }).join('') + '</span><span>Kayla, Tess and Jules are in · Example</span></p>' +
                 '<p class="r19-wel__l r19-wel__l--plan">$50 each to start · then $20 every week, if you opt in</p><p class="r19-wel__s">Your own card. Money moves only when you add it.</p></div>'
             : '<div class="r19-wel__t"><h1 class="r19-wel__h" tabindex="-1">One Pool for every group you’re in.</h1><p class="r19-wel__l">Plan together, add together, spend together. Your own card in every Pool.</p></div>') +
        '<div class="r19-fan" id="r19fan" aria-hidden="true"></div>' + (inv ? '' : '<p class="r19-fan__ex">Example</p>') +
        '<div class="r19-sea" id="r19sea" aria-hidden="true"></div>' +
        '<div class="r19-wel__dock" id="r19weld">' + sun(inv ? 'Jump in' : 'Get started', 'start') + quiet('I have an account', 'signin', 'r19-tb--sea') + '</div></div>',
      enter: function (el) { wait(0, function () { buildWelcome(el, inv); }); }
    };
  };
  /* the welcome's cards float (19c): two cards, Friday dinners (red) in front, riding the water (its bottom 9pt under the surface, every word,
     face and "3 in" above the line in every frame), Cabin weekend behind it, a little smaller, up and to the right so its name and amount
     read whole (what the front card hides of it, its faces and "3 in", is hidden, so nothing reads cut). Each rises with the mean surface
     under it and rolls with its slope, at most 3°; the swell is low (under 8pt across the stack). Get started stays low in the thumb zone,
     on the water; the waterline sits at most about 96pt above it (64 on a short screen), the stack rides it and the words come down to meet
     the stack, never leaving more than about 116pt above the headline */
  var DIP = 9;
  /* ---------- 19j · Kayla's invite as a loose pile riding the water (&inv=2, the default; his note: "too polished ... a tiny bit messier and
     just more fun"). The mess is only angles and overlap (Locket's and BeReal's photo stacks, Partiful's photo stickers; REFS.md): her
     card a little smaller at −4°; two prints from the Pool with crisp 3pt white borders (+7° over the card's top-left corner, −9° tucked under
     its bottom-right); her face as a die-cut sticker (R17's look) at +10° on its top-right corner, in place of the neat circle; her own words
     in a small bubble at −2°. Each rides the water on its own (its own bob, rolls of at most 4°); the tilt spreads the pile a few points.
     Arrival: the card lands, the prints flick on 80ms apart, the sticker slaps on last (a light tap, a tiny squash). Reduced motion: still.
     No paper, tape or drawn marks; nothing crosses the headline or the plan lines; one "Example" (the going row's) for the whole screen ---------- */
  var PILE = null;
  function buildPile(el) {
    /* 19k (FIXES-19k 2): three pieces and her note. Her card (readable: its name and most of its photo show), one candid print tucked behind it
       at the left (Jules and a friend, the flash photo: never the photo her sticker was cut from, so Kayla shows once), her face as a round
       die-cut sticker on the card's top-right corner, and her note above-left of the sticker, off the card's photo. The water never reaches a
       word: the card sits so "$340" and "3 in" clear the surface by 10pt at any roll, and the water under the pile swells less (at most 4pt) */
    var host = $('#r19sea', el), fan = $('#r19fan', el), dock = $('#r19weld', el), tx = $('.r19-wel__t', el); if (!host) { return; }
    var pr = el.getBoundingClientRect(), Hp = el.offsetHeight || innerHeight, Wp = el.offsetWidth || 390, short = innerHeight < 700;
    var wF = short ? 230 : 250, hF = Math.round(wF * 221 / 350), wA = short ? 124 : 134, hA = Math.round(wA * 0.72), hS = short ? 60 : 64, wS = Math.round(hS * 208 / 256);
    var goTop = $('[data-r19="start"]', dock).getBoundingClientRect().top - pr.top, logoB = $('.r19-logo', el).getBoundingClientRect().bottom - pr.top;
    fan.classList.add('r19-pile');
    var mk = function (cls, w, h, inner) { var d = document.createElement('div'); d.className = 'r19-pile__it ' + cls; d.style.width = w + 'px'; if (h) { d.style.height = h + 'px'; } d.innerHTML = inner || ''; fan.appendChild(d); return d; };
    /* z: the print under the card, the card, her note, her sticker */
    var pA = mk('r19-print r19-print--a', wA, hA, '<img src="' + D.photos.flash + '" alt="" draggable="false">');
    var cBox = mk('r19-pile__card', wF, hF);
    var C = R18.Card(cBox, { name: 'Cabin weekend', col: 'sky', cover: D.photos.r18trail, members: ['maya', 'leo', 'jo'], amt: 340, w: wF, pool: true }); C.el.classList.add('r19-fc__card');
    var bu = mk('r19-kbub', 0, 0, '<p>get in, the cabin’s booked</p>'); bu.style.width = '';
    var sk = mk('r19-kstk', wS, hS, '<img src="img/stk-kayla.png" alt="" draggable="false">');
    var wBu = bu.offsetWidth || 150, hBu = bu.offsetHeight || 52;
    /* LIFT: how far the card sits above 19j's waterline (its foot 9pt under the surface), so its lowest word clears the surface by 10pt at any
       angle it can take (−4° and its roll of up to 3° either way) */
    var cr0 = cBox.getBoundingClientRect(), wb = 1e9, ROT = -4;
    [].forEach.call(cBox.querySelectorAll('.r18-card__amt, .k-card__amt, .r18-card__meta, .k-card__meta'), function (w) {
      var q = w.getBoundingClientRect(); if (!q.width) { return; }
      [[q.left, q.bottom], [q.right, q.bottom]].forEach(function (p) {
        var x = p[0] - (cr0.left + cr0.width / 2), y = p[1] - (cr0.top + cr0.height / 2);
        [-7, -4, -1].forEach(function (a) { var r = a * Math.PI / 180, yy = x * Math.sin(r) + y * Math.cos(r); wb = Math.min(wb, hF / 2 - yy); });
      });
    });
    var LIFT = wb < 1e8 ? Math.max(0, Math.ceil(DIP + 10 - wb)) : 12;
    /* where each sits: its centre from the card's foot at 19j's waterline (y up is negative), its angle, its own bob and its tilt spread */
    var cy0 = -hF / 2 - LIFT;
    var it = [
      { el: pA, kind: 'print', x: -wF / 2 + wA * 0.2 - 4, y: cy0 - hF / 2 - hA * 0.05, r: 7, w: wA, h: hA, ph: 0.6, amp: 1.1, per: 3.8, sp: -4 },
      { el: cBox, kind: 'card', x: 0, y: cy0, r: ROT, w: wF, h: hF, ph: 0, amp: 0, per: 4, sp: 0, card: true },
      { el: bu, kind: 'note', x: wF / 2 - wS * 0.55 - wBu / 2, y: cy0 - hF / 2 - hS * 0.5 - hBu / 2 - 4, r: -2, w: wBu, h: hBu, ph: 3.3, amp: 1.2, per: 4.4, sp: -3 },
      { el: sk, kind: 'sticker', x: wF / 2 - wS * 0.3, y: cy0 - hF / 2 + hS * 0.08, r: 10, w: wS, h: hS, ph: 2.4, amp: 0.9, per: 3.1, sp: 3 }
    ];
    /* keep the pile on screen (16pt in from each side, rotated corners included) */
    var ext = function (o) { var a = Math.abs(o.r) * Math.PI / 180; return { hw: (o.w * Math.cos(a) + o.h * Math.sin(a)) / 2, hh: (o.w * Math.sin(a) + o.h * Math.cos(a)) / 2 }; };
    var minX = 0, maxX = 0, top = 0; it.forEach(function (o) { var e = ext(o); minX = Math.min(minX, o.x - e.hw); maxX = Math.max(maxX, o.x + e.hw); top = Math.min(top, o.y - e.hh); });
    var shift = 0, half = Wp / 2 - 16; if (maxX - minX > 2 * half) { shift = -(minX + maxX) / 2; } else if (minX < -half) { shift = -half - minX; } else if (maxX > half) { shift = half - maxX; }
    it.forEach(function (o) { o.x += shift; });
    var K = Math.round(-top - hF);
    /* the water and the words, as the welcome's (19c): the stack rides the waterline, the words come down to meet it, never crossing */
    var E = short ? 64 : 96, tb = tx.getBoundingClientRect().bottom - pr.top, gapMin = short ? 16 : 28, want = short ? 28 : 40;
    var stackTop = function () { return goTop - E + DIP - hF - K; };
    while (stackTop() - tb < gapMin && E > 36) { E -= 4; }
    var surface = goTop - E, gap = stackTop() - tb;
    if (gap > want) { var mv = Math.min(gap - want, Math.max(0, logoB + 116 - tx.offsetTop)); if (mv > 0) { tx.style.top = (tx.offsetTop + mv) + 'px'; } }
    el.style.setProperty('--sea', Math.round(Hp - surface) + 'px');
    var H = host.offsetHeight || 260;
    /* a calmer sea under the pile than the welcome's (swell 1.2, more damping, and it stays level when the phone tilts: the tilt spreads the
       pile instead), so the swell under the card stays within 4pt and never reaches a word */
    var F = KT.Fluid(host, { cls: 'r19-fl', color: '#86CBEB', deep: '#5FAFD7', deeper: '#4C98BE', line: 'rgba(255,255,255,.66)', lineW: 2, head: 0, c: 440, damp: 1.1, tilt: false, depth: H - 40, swell: 1.2, swellS: 0.5 });
    host._F = F;
    var cy = 0, cv = 0, crr = 0, crv = 0, t = 0, bob = 0, bv = 0, arrive = !(calm || still), slapped = false;
    PILE = { it: it, K: K, wF: wF, hF: hF, lift: LIFT };
    var place = function (o, x, y, r, sc, op) { o.el.style.transform = 'translate(calc(-50% + ' + x.toFixed(2) + 'px), calc(50% + ' + y.toFixed(2) + 'px)) rotate(' + r.toFixed(2) + 'deg)' + (sc !== 1 ? ' scale(' + sc.toFixed(3) + ')' : ''); o.el.style.opacity = op >= 1 ? '' : op.toFixed(3); };
    var ease = function (u) { return 1 - Math.pow(1 - u, 3); };
    /* the arrival (seconds from the start): the card 0–0.32, the print flicked on at 0.36, her note at 0.5, her sticker slaps last at 0.66 */
    var ARR = { card: 0, print: 0.36, note: 0.5, sticker: 0.66 }, DUR = { card: 0.32, print: 0.24, note: 0.18, sticker: 0.2 };
    KT.anim(function (dt) {
      if (!el.isConnected) { return false; }
      if (el.hidden || !F.W || F.lv < 0) { return true; }
      t += dt || 0;
      var fr = host.getBoundingClientRect(), fw = fan.getBoundingClientRect(), T = KT.T, tg = T && T.on && !calm ? cl(T.g / 0.45, -1, 1) : 0;
      /* the card follows the water under it (the welcome's physics), the rest ride with it on their own bob */
      var cx = fw.left + fw.width / 2 + it[1].x - fr.left, hw = wF / 2, nS = 9, sum = 0;
      for (var i = 0; i < nS; i++) { var xx = cl(cx - hw + (2 * hw) * i / (nS - 1), 0, F.W); sum += (F.CH - F.lv) - F.sy(xx); }
      var tY = cl(sum / nS, -4, 4), sl = (F.sy(cl(cx + hw * 0.8, 0, F.W)) - F.sy(cl(cx - hw * 0.8, 0, F.W))) / (hw * 1.6), tR = cl(Math.atan(sl) * 180 / Math.PI, -3, 3);
      if (calm || still) { cy = 0; crr = 0; } else if (dt) { cv += (120 * (tY - cy) - 18 * cv) * dt; cy += cv * dt; crv += (90 * (tR - crr) - 16 * crv) * dt; crr = cl(crr + crv * dt, -3, 3); }
      it.forEach(function (o) {
        var own = (calm || still || o.card) ? 0 : o.amp * Math.sin(2 * Math.PI * t / o.per + o.ph), roll = (calm || still) ? 0 : cl(crr * (o.card ? 1 : 0.8) + (o.card ? 0 : 1.2 * Math.sin(2 * Math.PI * t / (o.per * 1.3) + o.ph)), -4, 4);
        var x = o.x + tg * o.sp, y = o.y - cy - own, r = o.r + roll, sc = 1, op = 1;
        if (arrive) {
          var u = cl((t - ARR[o.kind]) / DUR[o.kind], 0, 1);
          if (u <= 0) { op = 0; }
          else if (o.kind === 'card') { y -= 26 * (1 - ease(u)); op = cl(u * 3, 0, 1); }
          else if (o.kind === 'print') { var e = ease(u); x += -34 * (1 - e); y += -24 * (1 - e); r += -12 * (1 - e); sc = 1 + 0.08 * (1 - e); op = cl(u * 2.5, 0, 1); }
          else if (o.kind === 'sticker') { sc = u < 0.6 ? 1.45 - 0.55 * ease(u / 0.6) : 0.9 + 0.1 * ease((u - 0.6) / 0.4); op = cl(u * 4, 0, 1); if (u >= 0.6 && !slapped) { slapped = true; hap('tap'); log('pile:slap'); } }
          else { sc = 0.86 + 0.14 * ease(u); op = cl(u * 2, 0, 1); }
        }
        place(o, x, y, r, sc, op);
      });
      if (arrive && t > 1.2) { arrive = false; log('pile:landed'); }
      var sum2 = 0, rest = F.CH - F.lv; for (var j = 0; j < 9; j++) { sum2 += rest - F.sy(30 + (F.W - 60) * j / 8); }
      var tY2 = cl(0.5 * sum2 / 9, -2, 2); if (calm) { bob = 0; } else if (dt) { bv += (110 * (tY2 - bob) - 21 * bv) * dt; bob += bv * dt; bob = cl(bob, -2, 2); }
      dock.style.transform = Math.abs(bob) < 0.05 ? '' : 'translateY(' + (-bob).toFixed(2) + 'px)';
      return true;
    });
    if (still || calm) { log('pile:landed'); }
    log('welcome:invite:pile');
  }
  function buildWelcome(el, inv) {
    if (inv && BOOT.inv === 2) { buildPile(el); return; }
    var host = $('#r19sea', el), fan = $('#r19fan', el), dock = $('#r19weld', el), tx = $('.r19-wel__t', el); if (!host) { return; }
    var pr = el.getBoundingClientRect(), Hp = el.offsetHeight || innerHeight, Wp = el.offsetWidth || 390, short = innerHeight < 700;
    var wF = inv ? (short ? 250 : 300) : (short ? 236 : 280), hF = wF * 221 / 350, wB = Math.round(wF * 0.86), hB = wB * 221 / 350;
    var goTop = $('[data-r19="start"]', dock).getBoundingClientRect().top - pr.top;
    var logoB = $('.r19-logo', el).getBoundingClientRect().bottom - pr.top;
    /* the back card is narrower and sits straight up behind the front card, centred (19f), so it reads further back */
    var specs = inv ? [{ name: 'Cabin weekend', col: 'sky', cover: D.photos.r18trail, members: ['maya', 'leo', 'jo'], amt: 340, x: 0, y: 0, w: wF }]
      : [{ name: 'Cabin weekend', col: 'sky', cover: D.photos.r18trail, members: ['maya', 'leo', 'jo'], amt: 340, x: 0, y: 0, w: wB, back: true }, /* 19f: centred over the front card (the stack was off-centre to the right) */
         { name: 'Friday dinners', col: 'red', cover: '../img/hotpot.webp', members: ['ana', 'leo', 'maya'], amt: 95, x: 0, y: 0, w: wF }];
    var cards = specs.map(function (c, i) {
      var box = document.createElement('div'); box.className = 'r19-fc' + (c.back ? ' r19-fc--back' : ''); box.style.setProperty('--w', c.w + 'px'); box.style.zIndex = String(i + 1); fan.appendChild(box);
      var C = R18.Card(box, { name: c.name, col: c.col, cover: c.cover, members: c.members, amt: c.amt, w: c.w, pool: true }); C.el.classList.add('r19-fc__card');
      if (inv) { box.insertAdjacentHTML('beforeend', '<img class="r19-fc__face" src="' + D.people.maya.face + '" alt="">'); }
      return { box: box, s: c, C: C, y: 0, v: 0, r: 0, rv: 0 };
    });
    /* the back card's top sits K above the front card's: its amount's foot plus 12 (the invite: Kayla's face over the card's corner) */
    var K = 24;
    if (!inv) { var bc = cards[0].C.el, ar = $('.r18-card__amt', bc).getBoundingClientRect(); K = Math.round(ar.bottom - bc.getBoundingClientRect().top + 12); cards[0].s.y = -(hF + K - hB); }
    var E = short ? 64 : 96, tb = tx.getBoundingClientRect().bottom - pr.top, gapMin = short ? 24 : 32, want = short ? 32 : 40;
    var stackTop = function () { return goTop - E + DIP - hF - K; };
    while (stackTop() - tb < gapMin && E > 40) { E -= 4; }
    var surface = goTop - E, gap = stackTop() - tb;
    /* the words come down to meet the stack, but never leave more than about 116pt between the logo and the headline */
    if (gap > want) { var mv = Math.min(gap - want, Math.max(0, logoB + 116 - tx.offsetTop)); if (mv > 0) { tx.style.top = (tx.offsetTop + mv) + 'px'; } }
    el.style.setProperty('--sea', Math.round(Hp - surface) + 'px');
    var H = host.offsetHeight || 260;
    var F = KT.Fluid(host, { cls: 'r19-fl', color: '#86CBEB', deep: '#5FAFD7', deeper: '#4C98BE', line: 'rgba(255,255,255,.66)', lineW: 2, head: 0, c: 440, damp: 0.45, tiltK: 0.24, depth: H - 40, swell: 2.6, swellS: 0.5 });
    host._F = F;
    var bob = 0, bv = 0;
    KT.anim(function (dt) {
      if (!el.isConnected) { return false; }
      if (el.hidden || !F.W || F.lv < 0) { return true; }
      var fr = host.getBoundingClientRect(), fw = fan.getBoundingClientRect(), T = KT.T, tg = T && T.on && !calm ? cl(T.g / 0.45, -1, 1) : 0;
      cards.forEach(function (c) {
        var part = c.s.back ? tg * 8 : 0;
        var cx = fw.left + fw.width / 2 + c.s.x + part - fr.left, half = c.s.w / 2, n = 9, sum = 0;
        for (var i = 0; i < n; i++) { var xx = cl(cx - half + (2 * half) * i / (n - 1), 0, F.W); sum += (F.CH - F.lv) - F.sy(xx); }
        var tY = cl(sum / n, -6, 6);
        var sl = (F.sy(cl(cx + half * 0.8, 0, F.W)) - F.sy(cl(cx - half * 0.8, 0, F.W))) / (half * 1.6), tR = cl(Math.atan(sl) * 180 / Math.PI, -3, 3);
        if (calm) { c.y = 0; c.r = 0; } else if (dt) { c.v += (120 * (tY - c.y) - 18 * c.v) * dt; c.y += c.v * dt; c.rv += (90 * (tR - c.r) - 16 * c.rv) * dt; c.r = cl(c.r + c.rv * dt, -3, 3); }
        c.box.style.transform = 'translate(calc(-50% + ' + (c.s.x + part).toFixed(1) + 'px), ' + (c.s.y - c.y).toFixed(2) + 'px) rotate(' + c.r.toFixed(2) + 'deg)';
      });
      var sum2 = 0, rest = F.CH - F.lv; for (var j = 0; j < 9; j++) { sum2 += rest - F.sy(30 + (F.W - 60) * j / 8); }
      var tY2 = cl(0.5 * sum2 / 9, -2, 2); if (calm) { bob = 0; } else if (dt) { bv += (110 * (tY2 - bob) - 21 * bv) * dt; bob += bv * dt; bob = cl(bob, -2, 2); }
      dock.style.transform = Math.abs(bob) < 0.05 ? '' : 'translateY(' + (-bob).toFixed(2) + 'px)';
      return true;
    });
    log('welcome:' + (inv ? 'invite' : 'solo'));
  }

  /* ---------- What's your number? (Cash App, Partiful): +1 and the number, focused, the numeric keypad; Send code docked above it ---------- */
  PAGES.phone = function () {
    return {
      title: U.returning ? 'Welcome back' : 'What’s your number?', sub: U.returning ? 'Enter your number and we’ll text you a code.' : null,
      body: '<div class="r19-phone"><button type="button" class="r19-cc" data-r19="cc" aria-label="Country code, United States, plus 1">+1</button>' +
        '<label class="r18-field r19-field"><input id="r19phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(314) 555-0142" aria-label="Phone number" value="' + esc(fmtPhone(U.phone)) + '"></label></div>' +
        '<p class="r19-fine">We’ll text a code. Message and data rates may apply.</p>',
      dock: sun('Send code', 'sendcode', U.phone.length < 10, 'r19go'),
      enter: function (el) {
        var i = $('#r19phone', el);
        i.addEventListener('input', function () { var d = i.value.replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') { d = d.slice(1); } d = d.slice(0, 10); if (d.length > U.phone.length) { hap('tick'); } U.phone = d; i.value = fmtPhone(d); $('#r19go', el).disabled = d.length < 10; });
        i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && U.phone.length === 10) { e.preventDefault(); act('sendcode'); } });
        if (!still) { wait(260, function () { i.focus({ preventScroll: true }); }); }
      }
    };
  };
  /* ---------- Enter the code: six boxes; iOS fills the code from Messages after 1.2s (a tick per digit); Resend in 0:30 ---------- */
  PAGES.code = function () {
    U.code = '';
    return {
      title: 'Enter the code', sub: 'Sent to +1 ' + esc(fmtPhone(U.phone || DEMO.phone)) + '. ' + quiet('Wrong number?', 'back', 'r19-tb--in'),
      body: '<label class="r19-code" id="r19code"><input id="r19codein" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="The 6-digit code">' +
        [0, 1, 2, 3, 4, 5].map(function (i) { return '<span class="r19-box" data-i="' + i + '"></span>'; }).join('') + '</label>' +
        '<p class="r19-err" id="r19err" role="alert" hidden>That code didn’t work. Try again or resend.</p>' +
        '<p class="r19-fine" id="r19resend">Resend in 0:30</p>',
      dock: sun('Continue', 'checkcode', true, 'r19go'),
      enter: function (el) {
        var i = $('#r19codein', el);
        i.addEventListener('input', function () { var d = i.value.replace(/\D/g, '').slice(0, 6); if (d.length > U.code.length) { hap('tick'); } U.code = d; i.value = d; paintCode(el); if (d.length === 6) { wait(520, function () { checkCode(el); }); } });
        paintCode(el); countdown(el, 30);
        if (!still) { wait(200, function () { i.focus({ preventScroll: true }); }); }
        /* iOS one-time-code autofill: the code from Messages arrives above the keyboard; the demo types it 1.2s in */
        var code = BOOT.wrong ? '482931' : DEMO.code;
        wait(calm ? 300 : 1200, function () { if (!el.isConnected || el.hidden || U.code.length) { return; } log('code:autofill'); typeInto(i, code, 70, function () {}); });
      }
    };
  };
  function paintCode(el) { $$('.r19-box', el).forEach(function (b, k) { b.textContent = U.code[k] || ''; b.classList.toggle('is-on', k === U.code.length); }); var g = $('#r19go', el); if (g) { g.disabled = U.code.length < 6; } }
  function countdown(el, n) {
    var p = $('#r19resend', el), t = n;
    var draw = function () { if (t > 0) { p.textContent = 'Resend in 0:' + (t < 10 ? '0' : '') + t; } else { p.innerHTML = quiet('Resend code', 'resend', 'r19-tb--in'); } };
    draw(); if (still) { return; }
    var acc = 0; KT.anim(function (dt) { if (!el.isConnected) { return false; } acc += dt; if (acc >= 1) { acc -= 1; t--; draw(); } return t > 0; });
  }
  function checkCode(el) {
    if (U.code.length < 6 || el.hidden || !el.isConnected) { return; }
    if (U.code !== DEMO.code) {
      log('code:wrong'); hap('tap'); var c = $('#r19code', el), e = $('#r19err', el); e.hidden = false;
      if (!calm) { var t = 0; KT.anim(function (dt) { t += dt; var x = t < 0.36 ? Math.sin(t / 0.36 * Math.PI * 4) * 8 * (1 - t / 0.36) : 0; c.style.transform = x ? 'translateX(' + x.toFixed(1) + 'px)' : ''; return t < 0.36; }); }
      wait(700, function () { U.code = ''; var i = $('#r19codein', el); i.value = ''; paintCode(el); });
      return;
    }
    log('code:ok'); next('code');
  }
  /* ---------- What's your name? First and last as on your ID (19e: it goes on your card) ---------- */
  PAGES.name = function () {
    return {
      title: 'What’s your name?', sub: 'First and last, as on your ID. It goes on your card.',
      body: '<label class="r18-field r19-field"><input id="r19first" type="text" autocomplete="given-name" autocapitalize="words" placeholder="First name" aria-label="First name" value="' + esc(U.first) + '" enterkeyhint="next"></label>' +
        '<label class="r18-field r19-field"><input id="r19last" type="text" autocomplete="family-name" autocapitalize="words" placeholder="Last name" aria-label="Last name" value="' + esc(U.last) + '" enterkeyhint="done"></label>',
      dock: sun('Continue', 'cont', !U.first, 'r19go'),
      enter: function (el) {
        var f = $('#r19first', el), l = $('#r19last', el);
        var up = function () { U.first = f.value.trim(); U.last = l.value.trim(); $('#r19go', el).disabled = !U.first; };
        f.addEventListener('input', up); l.addEventListener('input', up);
        f.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); l.focus(); } });
        l.addEventListener('keydown', function (e) { if (e.key === 'Enter' && U.first) { e.preventDefault(); act('cont'); } });
        if (!still) { wait(260, function () { f.focus({ preventScroll: true }); }); }
      }
    };
  };
  /* ---------- What's your email? (19e: the wallet and the check need it; iOS AutoFill suggests it above the keyboard) ---------- */
  PAGES.email = function () {
    return {
      title: 'What’s your email?', sub: 'Receipts and card updates go here.',
      body: '<label class="r18-field r19-field"><input id="r19email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="you@example.com" aria-label="Email" value="' + esc(U.email) + '" enterkeyhint="next"></label>',
      dock: sun('Continue', 'cont', !okEmail(U.email), 'r19go'),
      enter: function (el) {
        var i = $('#r19email', el), up = function () { U.email = i.value.trim(); $('#r19go', el).disabled = !okEmail(U.email); };
        i.addEventListener('input', up);
        i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && okEmail(U.email)) { e.preventDefault(); act('cont'); } });
        if (!still) { wait(260, function () { i.focus({ preventScroll: true }); }); }
      }
    };
  };
  function okEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || ''); }
  /* ---------- Add your face: a 120 circle; Take a photo (the camera) or Choose from photos (the picker); it drops into the water ---------- */
  PAGES.face = function () {
    var has = !!U.face;
    return {
      title: 'Add your face', sub: 'Friends see it on your moments and your card.',
      body: '<div class="r19-face"><span class="r19-face__c" id="r19facec">' + (has ? '<img src="' + U.face + '" alt="Your face">' : '<b aria-label="' + esc(fullName()) + '">' + esc(initials()) + '</b>') + '</span></div>' +
        '<div class="r19-sea r19-sea--face" id="r19fsea" aria-hidden="true"></div>',
      dock: faceDock(has), cls: 'has-sea',
      enter: function (el) {
        var host = $('#r19fsea', el); wait(0, function () { if (!host.isConnected) { return; } host._F = KT.Fluid(host, { cls: 'r19-fl', color: '#86CBEB', deep: '#5FAFD7', deeper: '#4C98BE', line: 'rgba(255,255,255,.66)', lineW: 2, head: 0, c: 400, damp: 0.5, tiltK: 0.25, depth: (host.offsetHeight || 120) - 30, swell: 2.4, swellS: 0.5 }); });
      }
    };
  };
  function initials() { return ((U.first || 'J').charAt(0) + (U.last || '').charAt(0)).toUpperCase(); }
  function faceDock(has) { return has ? sun('Continue', 'cont', false, 'r19go') + quiet('Change photo', 'pickphoto') : sun('Take a photo', 'camera', false, 'r19go') + '<div class="r19-row2">' + quiet('Choose from photos', 'pickphoto') + quiet('Later', 'later') + '</div>'; }
  function setFace(src) {
    var el = OBL && OBL.cur() && OBL.cur().el; if (!el) { return; }
    U.face = src; D.people.you.face = src; log('face:set');
    var c = $('#r19facec', el); c.innerHTML = '<img src="' + src + '" alt="Your face">';
    $('.r19-dock', el).innerHTML = faceDock(true);
    dropFace(el, c);
  }
  /* the locked drop from a friend's face (R13): a drop leaves the circle's foot, falls under gravity into the water at the bottom, a splash
     (the splash haptic), rings; the face rests on the circle */
  function dropFace(el, c) {
    var host = $('#r19fsea', el), F = host && host._F; if (!F) { return; }
    log('face:drop');
    if (calm) { hap('splash'); log('face:splash'); return; }
    var cr = c.getBoundingClientRect(), pr = el.getBoundingClientRect();
    drip(el, cr.left + cr.width / 2 - pr.left, cr.bottom - pr.top - 3, function (x) { var hr = host.getBoundingClientRect(), lx = x - (hr.left - pr.left); return { y: hr.top - pr.top + F.sy(lx), lx: lx }; }, 10, '#6DBDE4',
      function (lx) { F.hit(lx, 1.3, 10); hap('splash'); log('face:splash'); });
  }
  /* the camera (mocked as a viewfinder with a capture button) and the iPhone photo picker (mocked with example photos) */
  function openCamera() {
    var el = OBL.cur().el, v = document.createElement('div'); v.className = 'r19-cam'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'Camera');
    v.innerHTML = '<div class="r19-top"><button type="button" class="r15-circ r19-back" data-r19="camx" aria-label="Close the camera">' + gl('close') + '</button><span class="r19-ex">Example camera</span></div>' +
      '<div class="r19-cam__b"><div class="r19-cap__v r19-cap__v--self"><span class="r19-cap__o"><img src="' + FACE2X + '" alt=""></span></div><p class="r19-cap__tip">Your face in the circle</p></div>' +
      '<div class="r19-dock"><button type="button" class="r19-cam__s" data-r19="shoot" aria-label="Take the photo"><i></i></button></div>';
    el.appendChild(v); hap('tap'); log('camera');
  }
  function openPicker() {
    var K15 = R15K(), photos = [FACE2X, '../img/peace.webp', '../img/laugh.webp', '../img/r8/study.webp', '../img/r8/trail.webp', '../img/r8/jam.webp'];
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r18-sheet r19-pick', page: under(), labelledby: 'r19pkt', html: '<div class="r15-top r16-top"><button type="button" class="r15-circ" data-r19="pkx" aria-label="Close">' + gl('close') + '</button><h1 class="r15-title" id="r19pkt" tabindex="-1">Recents</h1><span class="r16-top__sp" aria-hidden="true"></span></div>' +
      '<div class="r18-sbody"><p class="r18-ex2 r19-pick__ex">Example photos</p><div class="r19-grid">' + photos.map(function (p, i) { return '<button type="button" class="r19-tile" data-r19="pickone" data-src="' + p + '" aria-label="Photo ' + (i + 1) + '"><img src="' + p + '" alt=""></button>'; }).join('') + '</div></div>' });
    SH.el.querySelector('.r15-grab').hidden = true; K15.riseSheet(SH); PICK = SH; log('picker');
  }
  var PICK = null;
  /* ---------- Pick your @ (Cash App's $Cashtag, Venmo's @): filled in from your name, checked live ---------- */
  PAGES.at = function () {
    if (!U.handle) { U.handle = BOOT.taken ? '@jordan' : handleFrom(); }
    var inv = U.path === 'invited';
    return {
      title: 'Pick your @', sub: 'So friends can find you and message you. You can change it later.',
      body: '<label class="r18-field r19-field r19-at"><input id="r19at" type="text" autocapitalize="none" autocomplete="username" spellcheck="false" aria-label="Your @" value="' + esc(U.handle) + '"><span class="r19-at__ok" id="r19atok" aria-hidden="true">' + gl('check') + '</span></label>' +
        '<p class="r19-avail" id="r19avail" role="status"></p>',
      dock: sun(inv ? 'Use ' + esc(U.handle) : 'Continue', 'cont', false, 'r19go'),
      enter: function (el) {
        var i = $('#r19at', el);
        var chk = function () { var v = i.value.trim().toLowerCase(); if (v && v[0] !== '@') { v = '@' + v; } v = v.replace(/[^@a-z0-9._]/g, ''); if (i.value !== v) { i.value = v; } U.handle = v; paintAt(el, inv); };
        i.addEventListener('input', chk); chk();
      }
    };
  };
  function paintAt(el, inv) {
    var v = U.handle, ok = v.length > 2 && TAKEN.indexOf(v) < 0, a = $('#r19avail', el), g = $('#r19go', el);
    $('#r19atok', el).classList.toggle('is-on', ok);
    a.className = 'r19-avail' + (ok ? ' is-ok' : ' is-no');
    a.innerHTML = ok ? 'Available' : v.length <= 2 ? 'At least 3 letters' : 'Taken. Try ' + quiet(sug(v)[0], 'usehandle', 'r19-tb--in') + ' or ' + quiet(sug(v)[1], 'usehandle', 'r19-tb--in');
    g.disabled = !ok; if (inv) { g.textContent = ok ? 'Use ' + v : 'Continue'; }
  }
  function sug(v) { var b = v.replace(/\d+$/, ''); return [b === '@jordan' ? '@jordanlee2' : b.replace('.', '') + '2', b + '2'].map(function (x) { return TAKEN.indexOf(x) >= 0 ? x + '7' : x; }); }
  /* ---------- When's your birthday? The iOS wheel; Pool is 18+ ---------- */
  PAGES.bday = function () {
    if (BOOT.young) { U.bday = { m: 3, d: 2, y: 2010 }; }
    return {
      title: 'When’s your birthday?', sub: 'Pool is 18+. Your birth year stays private.',
      body: '<div class="r19-wheel" id="r19wheel" role="group" aria-label="Birthday">' + col('m', MONTHS.map(function (m, i) { return [i + 1, m]; }), 'Month') + col('d', range(1, 31), 'Day') + col('y', range(1950, 2026).reverse(), 'Year') + '<span class="r19-wheel__band" aria-hidden="true"></span></div>' +
        '<p class="r19-young" id="r19young" role="status" hidden>Pool is for 18 and over for now.</p>',
      /* 19e: one sign-up makes both accounts; which consents the partner needs, and when, is still open (the links are examples) */
      dock: sun('Continue', 'cont', false, 'r19go') + '<p class="r19-consent" id="r19consent">Continuing creates your Pool account and your wallet with our card partner. ' + quiet('Terms', 'terms', 'r19-tb--in') + ' · ' + quiet('Privacy', 'privacy', 'r19-tb--in') + '</p>',
      enter: function (el) { wait(0, function () { setWheel(el); }); }
    };
  };
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) { o.push([i, String(i)]); } return o; }
  function col(k, items, label) { return '<div class="r19-wcol" data-k="' + k + '" tabindex="0" role="listbox" aria-label="' + label + '"><span class="r19-wpad"></span>' + items.map(function (it) { return '<span class="r19-wi" role="option" data-v="' + it[0] + '">' + esc(it[1]) + '</span>'; }).join('') + '<span class="r19-wpad"></span></div>'; }
  var ROWH = 36;
  function setWheel(el) {
    $$('.r19-wcol', el).forEach(function (c) {
      var k = c.getAttribute('data-k'), items = $$('.r19-wi', c), at = items.findIndex(function (it) { return +it.getAttribute('data-v') === U.bday[k]; });
      c.scrollTop = Math.max(0, at) * ROWH; paintWheel(c);
      var last = at, t0 = null;
      c.addEventListener('scroll', function () { var i = Math.round(c.scrollTop / ROWH); if (i !== last) { last = i; hap('tick'); paintWheel(c); } clearTimeout(t0); t0 = setTimeout(function () { var it = items[cl(i, 0, items.length - 1)]; U.bday[k] = +it.getAttribute('data-v'); paintAge(el); }, 90); }, { passive: true });
    });
    paintAge(el);
  }
  function paintWheel(c) { var i = Math.round(c.scrollTop / ROWH); $$('.r19-wi', c).forEach(function (it, j) { it.classList.toggle('is-on', j === i); it.setAttribute('aria-selected', String(j === i)); }); }
  function paintAge(el) { var young = age() < 18, y = $('#r19young', el), g = $('#r19go', el), c = $('#r19consent', el); y.hidden = !young; g.hidden = young; g.disabled = young; if (c) { c.hidden = young; } log('bday:' + (young ? 'young' : 'ok')); }
  /* ---------- 19j · What do you share money for? (his rating: no one-time uses; ask to understand them). A multi-select list in iOS Settings'
     selection style (Settings › General › Language & Region's lists; Reminders' list picker): an icon, the label, a check on the right when
     picked; no chevrons, no chips; a light tick on each pick. Continue once one is picked; Skip goes on with none ---------- */
  PAGES.ask = function () {
    return {
      title: 'What do you share money for?', sub: 'Pick any. It helps us suggest Pools and Hangouts. Change it any time in You.', ex: false, /* 19k: nothing here is an example */
      body: '<ul class="r19-share" role="group" aria-label="What you share money for">' + SHARE.map(function (q) { var on = U.share.indexOf(q[0]) >= 0;
        return '<li><button type="button" class="r19-sh2" role="checkbox" aria-checked="' + on + '" data-r19="share" data-k="' + q[0] + '"><span class="r19-sh2__i">' + gl(q[2]) + '</span><span class="r19-sh2__t">' + q[1] + '</span><span class="r19-sh2__c" aria-hidden="true">' + gl('check') + '</span></button></li>'; }).join('') + '</ul>',
      dock: sun('Continue', 'askgo', !U.share.length, 'r19go') + quiet('Skip', 'askskip')
    };
  };
  PAGES.question = PAGES.ask; /* the 19i deep link (&at=question) lands on its replacement */
  /* after the birthday (on your own) or the ask: option 1 goes to the check at the door; the others to Home */
  function afterAsk() {
    var P = OBL; if (U.fromYou) { U.fromYou = false; closeLayer(function () { var y = sec('you'); if (y) { y.innerHTML = ''; } decorateYou(); }); return; }
    if (OB === '1') { CTX = { kind: 'signup' }; P.push('why'); } else { finishSolo(); }
  }

  /* =====================================================================================================================================
     The trust moment (the same steps in every option); "Message the founder" (19j) on every screen
     ===================================================================================================================================== */
  var STEP = { why: 0, details: 1, check: 2, mismatch: 2, ssn: 2, widget: 2, scan: 2, selfie: 2, photos: 2, review: 2, bank: 3, handoff: 3, account: 3, linked: 3, add: 4 };
  PAGES.why = function () {
    return {
      title: 'Let’s make sure it’s you', sub: null,
      body: '<p class="r19-why">Before money moves, our card partner checks it’s really you. The law asks this of every app that holds money. A minute or two in all, and nothing here is ever shown to your friends.</p>' +
        '<ul class="r19-wrows"><li><b>Confirm your details</b><span>We fill them in from sign-up</span></li>' +
        '<li><b>The check</b><span>Usually right away</span></li>' +
        '<li><b>Link a bank account in your name</b><span>You sign in at your bank; Pool never sees your password</span></li></ul>',
      dock: sun('Start', 'tnext', false, 'r19go') + PERSON
    };
  };
  /* ---------- Confirm your details (19e): confirm, don't re-type. The home address is the one field to type (AutoFill and suggestions, so
     it sits first); name, birthday, phone and email come from sign-up, each with Edit. No SSN here (it is a fallback). The sun says Confirm ---------- */
  function confRows() {
    var b = U.bday;
    return [['name', 'Name', fullName()], ['bday', 'Birthday', MONTHS[b.m - 1] + ' ' + b.d + ', ' + b.y], ['phone', 'Phone', '+1 ' + fmtPhone(U.phone || DEMO.phone)], ['email', 'Email', U.email || DEMO.email]];
  }
  function confRow(r) { return '<li data-f="' + r[0] + '"><span class="r19-conf__t"><span class="r19-conf__l">' + r[1] + '</span><b class="r19-conf__v">' + esc(r[2]) + '</b></span><button type="button" class="r18-textbtn r19-conf__e" data-r19="cedit" data-f="' + r[0] + '" aria-label="Edit ' + r[1].toLowerCase() + '">Edit</button></li>'; }
  function addrField(v) {
    return '<label class="r19-lab" for="r19addr">Home address</label><label class="r18-field r19-field"><input id="r19addr" type="text" autocomplete="street-address" placeholder="Start typing your address" value="' + esc(v || '') + '"></label>' +
      '<ul class="r19-ac" id="r19ac" hidden></ul>';
  }
  function wireAddr(el, onPick) {
    var a = $('#r19addr', el), ac = $('#r19ac', el);
    a.addEventListener('input', function () {
      U.addr = ''; var v = a.value.trim().toLowerCase();
      ac.innerHTML = v.length < 2 ? '' : ADDRS.map(function (x) { return '<li><button type="button" class="r19-acr" data-r19="addr" data-a="' + esc(x) + '">' + gl('spot', 'r19-acr__i') + '<span>' + esc(x) + '</span></button></li>'; }).join('') + '<li class="r19-ac__ex">Example addresses</li>';
      ac.hidden = v.length < 2; if (onPick) { onPick(false); }
    });
  }
  PAGES.details = function () {
    return {
      title: 'Confirm your details', sub: 'We filled these in from sign-up. Check they match your ID.',
      body: '<div class="r19-form">' + addrField(U.addr) + '<ul class="r19-conf" aria-label="From sign-up">' + confRows().map(confRow).join('') + '</ul></div>',
      dock: sun('Confirm', 'tnext', !U.addr, 'r19go') + PERSON,
      enter: function (el) {
        wireAddr(el, function (ok) { $('#r19go', el).disabled = !ok; });
        /* option 3: your name writes onto the cover as you confirm */
        if (CARD3) { writeName(fullName()); }
      }
    };
  };
  /* the check (19e: quick): "Checking…", the water rising in a small circle for about a second, then it passes */
  PAGES.check = function () {
    return { noBack: true,
      title: 'Checking…', sub: 'Usually right away.',
      body: '<div class="r19-chk"><span class="r19-chk__c" id="r19chkc"><span class="r19-chk__sea" id="r19chks"></span><span class="r19-chk__ok" id="r19chkok" aria-hidden="true">' + gl('check') + '</span></span><p class="r19-chk__s" id="r19chkst" role="status">Checking your details</p></div>',
      /* option 3 (19c): the peel is the success, so the page keeps the sun Continue low like every other step (on once your card is ready) */
      dock: (OB === '3' && TS ? sun('Continue', 'tnext', true, 'r19go') : '') + PERSON,
      enter: function (el) { wait(0, function () { runCheck(el); }); }
    };
  };
  function runCheck(el) {
    var host = $('#r19chks', el); if (!host || !host.isConnected) { return; }
    var Hh = host.offsetHeight || 96;
    var F = KT.Fluid(host, { cls: 'r19-fl', color: '#86CBEB', deep: '#5FAFD7', line: 'rgba(255,255,255,.7)', lineW: 1.4, c: 260, damp: 0.8, tiltK: 0.2, depth: 8, swell: 1.6, swellS: 0.6, rate: 1.2 });
    host._F = F; log('check:wait');
    var steps = [[0.0, 'Checking your details'], [0.6, 'Almost done']], t = 0, dur = calm ? 0 : 1.0, k = 0;
    var finish = function () {
      /* it didn't match: review is a stated wait; every other case shows what was sent and the other ways (never a dead end) */
      if (IDV && !U.idvDone) { log('check:more'); if (TFLOW()) { TFLOW().push(IDV === 'review' ? 'review' : 'mismatch', null, 'replace'); } return; }
      F.depth(Hh * 0.92); var three = OB === '3' && !!TS; U.checked = true;
      if (three) { $('#r19chkc', el).classList.add('is-gone'); $('#r19chkst', el).hidden = true; $('.r19-h', el).textContent = 'Getting your card'; var s0 = $('.r19-sub', el); if (s0) { s0.textContent = 'From our card partner.'; } }
      else { $('#r19chkc', el).classList.add('is-ok'); $('#r19chkst', el).textContent = 'It’s really you.'; $('.r19-h', el).textContent = 'You’re verified'; var sb = $('.r19-sub', el); if (sb) { sb.textContent = 'Next, your bank.'; } }
      hap('success'); log('check:ok');
      if (three) {
        /* the peel waits until the partner's card has loaded (a short loading state on its frame), then the cover comes away */
        loadCard(function () {
          if (!el.isConnected) { return; }
          peelCard(function () {
            if (!el.isConnected) { return; }
            $('.r19-h', el).textContent = 'Your card is ready'; var s1 = $('.r19-sub', el); if (s1) { s1.textContent = 'Add money to start spending.'; }
            var cg = $('#r19go', el); if (cg) { cg.disabled = false; } if (CARD3) { CARD3.ready = true; } paintCard3('check'); readyDock(el); log('card3:ready');
          });
        });
        return;
      }
      wait(900, function () { if (el.isConnected && !el.hidden) { tnext('check'); } });
    };
    if (calm) { F.depth(Hh * 0.6); finish(); return; }
    KT.anim(function (dt) {
      if (!el.isConnected) { return false; }
      t += dt; var u = cl(t / dur, 0, 1); F.depth(8 + (Hh * 0.82 - 8) * u);
      while (k < steps.length && u >= steps[k][0]) { $('#r19chkst', el).textContent = steps[k][1]; k++; }
      if (u >= 1) { finish(); return false; }
      return true;
    });
  }
  /* ---------- &idv=mismatch (19e): it names the detail that didn't match and shows what was sent, with Edit; then three other ways. Never a
     dead end: Message the founder stays (19j) ---------- */
  PAGES.mismatch = function () {
    var nm = BOOT.miss === 'name', what = nm ? 'name' : 'address', val = nm ? fullName() : (U.addr || DEMO.addr);
    return {
      title: 'We couldn’t match your ' + what, sub: 'Check it matches your bank statement, or try another way.',
      body: '<p class="r19-lab">What we sent</p><ul class="r19-conf r19-conf--one"><li data-f="' + (nm ? 'name' : 'addr') + '"><span class="r19-conf__t"><span class="r19-conf__l">' + (nm ? 'Name' : 'Home address') + '</span><b class="r19-conf__v">' + esc(val) + '</b></span>' +
        '<button type="button" class="r18-textbtn r19-conf__e" data-r19="cedit" data-f="' + (nm ? 'name' : 'addr') + '" aria-label="Edit your ' + what + '">Edit</button></li></ul>' +
        '<h2 class="r19-sh">Other ways to check</h2><ul class="r19-alts">' +
        [['ssn', 'lock', 'Add your Social Security number', 'Used once for this check'], ['scan', 'id', 'Scan your ID', 'A driver’s license, state ID or passport'], ['widget', 'check2', 'Check with our card partner', 'Their own check, here in Pool']].map(function (a) {
          return '<li><button type="button" class="r19-alt" data-r19="alt" data-k="' + a[0] + '"><span class="r19-alt__i">' + gl(a[1]) + '</span><span class="r19-alt__t"><b>' + a[2] + '</b><span>' + a[3] + '</span></span>' + gl('chev', 'r19-chev') + '</button></li>';
        }).join('') + '</ul>',
      dock: sun('Fix my ' + what, 'fixit', false, 'r19go') + PERSON,
      enter: function () { log('idv:mismatch:' + what); }
    };
  };
  /* ---------- &idv=ssn (19e): nine digits, masked, show or hide (all 9 or the last 4 is open with the partner; built as 9) ---------- */
  PAGES.ssn = function () {
    U.ssn = '';
    return {
      title: 'Add your Social Security number', sub: 'All 9 digits.',
      body: '<div class="r19-form"><label class="r19-lab" for="r19ssn">Social Security number</label><label class="r18-field r19-field r19-ssn"><input id="r19ssn" type="password" inputmode="numeric" maxlength="11" autocomplete="off" aria-describedby="r19ssnf">' +
        '<button type="button" class="r19-eye" data-r19="eye" aria-label="Show the numbers" aria-pressed="false">' + gl('eye') + '</button></label>' +
        '<p class="r19-fine r19-fine--lock" id="r19ssnf">' + gl('lock', 'r19-fine__i') + '<span>Used once for this check. Never shown in Pool.</span></p></div>',
      dock: sun('Continue', 'ssngo', true, 'r19go') + PERSON,
      enter: function (el) {
        var s = $('#r19ssn', el);
        /* masked, it shows 9 dots (no dashes to count as dots); shown, it reads 123-45-6789 */
        s._fmt = function () { var d = U.ssn; s.value = s.type === 'password' ? d : d.length > 5 ? d.slice(0, 3) + '-' + d.slice(3, 5) + '-' + d.slice(5) : d.length > 3 ? d.slice(0, 3) + '-' + d.slice(3) : d; };
        s.addEventListener('input', function () { var d = s.value.replace(/\D/g, '').slice(0, 9); if (d.length > U.ssn.length) { hap('tick'); } U.ssn = d; s._fmt(); $('#r19go', el).disabled = d.length < 9; });
        if (!still) { wait(260, function () { s.focus({ preventScroll: true }); }); }
      }
    };
  };
  /* ---------- &idv=widget (19e): the partner's own check, framed by Pool. Pool's sheet chrome, then a bordered partner area holding a neutral
     placeholder of their widget (their standard look, not Pool's); Pool never draws inside it in the build ---------- */
  PAGES.widget = function () {
    return {
      title: 'Check with our card partner', sub: 'Their check opens here. What you enter goes to them.',
      body: '<div class="r19-pz" id="r19pz" role="region" aria-label="Our card partner’s check (example)"><p class="r19-pz__cap">' + gl('lock', 'r19-pz__i') + '<span>Secured by our card partner · Example</span></p>' +
        '<div class="r19-pz__in" id="r19pzin"><p class="r19-pz__h">Verify your identity</p><span class="r19-pz__l">Legal name</span><span class="r19-pz__f">Jordan Lee</span><span class="r19-pz__l">Document</span><span class="r19-pz__f">Driver’s license</span>' +
        '<button type="button" class="r19-pz__go" data-r19="pzgo">Continue</button></div></div>',
      dock: PERSON,
      enter: function () { log('idv:widget'); }
    };
  };
  /* &idv=scan: one more step, a photo of your ID: a frame, live tips, auto-capture when it's sharp; then a selfie in a circle */
  PAGES.scan = function () {
    return {
      title: 'One more step: a photo of your ID', sub: 'Your details didn’t match on their own. A driver’s license, state ID or passport works.',
      body: '<div class="r19-cap"><div class="r19-cap__v r19-cap__v--id"><span class="r19-cap__f" id="r19capf"><span class="r19-cap__card">' + gl('id', 'r19-cap__ci') + '<b>Example ID</b></span></span></div><p class="r19-cap__tip" id="r19tip" role="status">Fit your ID in the frame</p></div>',
      dock: PERSON,
      enter: function (el) { capture(el, ['Move closer', 'Hold still', 'Too much glare', 'Hold still'], function () { TFLOW().push('selfie'); }); }
    };
  };
  PAGES.selfie = function () {
    return {
      title: 'Now a selfie', sub: 'So we can match you to your ID.',
      body: '<div class="r19-cap"><div class="r19-cap__v r19-cap__v--self"><span class="r19-cap__o" id="r19capf"><img src="' + (U.face || FACE2X) + '" alt=""></span></div><p class="r19-cap__tip" id="r19tip" role="status">Look straight ahead</p></div>',
      dock: PERSON,
      enter: function (el) { capture(el, ['Look straight ahead', 'Hold still'], function () { TFLOW().push('photos'); }); }
    };
  };
  function capture(el, tips, then) {
    var tip = $('#r19tip', el), f = $('#r19capf', el), i = 0;
    var step = function () {
      if (!el.isConnected || el.hidden) { return; }
      if (i < tips.length) { tip.textContent = tips[i++]; log('cap:tip'); wait(calm ? 0 : 700, step); return; }
      f.classList.add('is-sharp'); tip.textContent = 'Got it'; hap('tap'); log('cap:auto');
      wait(calm ? 0 : 600, then);
    };
    wait(calm ? 0 : 500, step);
  }
  PAGES.photos = function () {
    return { noBack: true,
      title: 'Checking your photos', sub: 'Usually a few minutes. You can leave this screen.',
      body: '<div class="r19-chk"><span class="r19-chk__c is-half"><span class="r19-chk__sea" id="r19chks"></span></span><p class="r19-wait">We’ll message you here. You can still chat and plan while you wait.</p></div>',
      dock: sun('Got it', 'leave', false, 'r19go') + PERSON,
      enter: function (el) { stillWater(el, 0.45); log('idv:waiting'); }
    };
  };
  /* &idv=review: never a dead end */
  PAGES.review = function () {
    return { noBack: true,
      title: 'We’re taking a closer look', sub: 'Usually within a day.',
      body: '<div class="r19-chk"><span class="r19-chk__c is-half"><span class="r19-chk__sea" id="r19chks"></span></span><p class="r19-wait">A person on our team is looking at your details. We’ll message you here, and you can still chat and plan while you wait.</p></div>',
      dock: sun('Got it', 'leave', false, 'r19go') + PERSON, /* 19j: one sun; the founder stays quiet */
      enter: function (el) { stillWater(el, 0.4); log('idv:review'); }
    };
  };
  function stillWater(el, k) { var host = $('#r19chks', el); wait(0, function () { if (!host || !host.isConnected) { return; } KT.Fluid(host, { cls: 'r19-fl', color: '#86CBEB', deep: '#5FAFD7', line: 'rgba(255,255,255,.7)', lineW: 1.4, c: 260, damp: 0.8, tiltK: 0.2, depth: (host.offsetHeight || 96) * k, swell: 1.6, swellS: 0.4 }); }); }
  /* ---------- Your bank (Copilot's institution picker, Public, Lightyear; REFS.md): search, example banks as rows, the manual route. 19e: a bank
     account in your own name, bank accounts only (no debit card, nothing instant) ---------- */
  PAGES.bank = function () {
    return {
      title: 'Link a bank account in your name', sub: 'Bank accounts only. You’ll sign in at your bank, not here.',
      body: '<label class="r18-field r19-field r19-srch">' + gl('search', 'r19-srch__i') + '<input id="r19bq" type="search" placeholder="Search banks" aria-label="Search banks" autocomplete="off"></label>' +
        '<ul class="r19-banks" id="r19banks">' + BANKS.map(function (b) { return '<li><button type="button" class="r19-bank" data-r19="bankpick" data-b="' + b[0] + '"><span class="r19-bank__i">' + b[2] + '</span><span class="r19-bank__n">' + b[1] + '</span>' + gl('chev', 'r19-chev') + '</button></li>'; }).join('') + '</ul>' +
        '' +
        '<button type="button" class="r19-manual" data-r19="manual">Add by account number instead<span>Takes 1–2 business days to confirm</span></button>',
      dock: PERSON,
      enter: function (el) { var q = $('#r19bq', el); q.addEventListener('input', function () { var v = q.value.trim().toLowerCase(); $$('#r19banks li', el).forEach(function (li) { li.hidden = !!v && li.textContent.toLowerCase().indexOf(v) < 0; }); }); }
    };
  };
  function bankOf(id) { return BANKS.filter(function (b) { return b[0] === id; })[0] || BANKS[0]; }
  /* the sign-in-at-your-bank handoff */
  PAGES.handoff = function () {
    var b = bankOf(U.bank);
    return {
      title: 'Sign in at ' + esc(b[1]), sub: null,
      body: '<div class="r19-hand"><span class="r19-hand__l"><span class="r19-bank__i">' + b[2] + '</span><i aria-hidden="true"></i><span class="r19-hand__p">Pool</span></span>' +
        '<p class="r19-hand__t">You’ll sign in at your bank. Pool never sees your password.</p>' +
        '<ul class="r19-hand__l2"><li>' + gl('check', 'r19-hand__i') + 'Pool only sees the account you choose</li><li>' + gl('check', 'r19-hand__i') + 'Money moves only when you add it</li></ul></div>',
      dock: sun('Continue', 'bankin', false, 'r19go') + PERSON
    };
  };
  /* the bank's own sign-in (a neutral grey sheet in the bank's look, labelled) */
  function openBankSheet() {
    var b = bankOf(U.bank), K15 = R15K();
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r19-banksh', page: under(), labelledby: 'r19bkt', html:
      '<div class="r19-bk"><p class="r19-bk__ex">Example bank screen</p><span class="r19-bk__logo">' + b[2] + '</span><h1 class="r19-bk__h" id="r19bkt" tabindex="-1">' + esc(b[1]) + '</h1>' +
      '<label class="r19-bk__f"><span>Username</span><input type="text" value="jordan.lee" aria-label="Username" readonly></label><label class="r19-bk__f"><span>Password</span><input type="password" value="example1" aria-label="Password" readonly></label>' +
      '<button type="button" class="r19-bk__go" data-r19="banksign">Sign in</button><button type="button" class="r19-bk__x" data-r19="bankx">Cancel</button></div>' });
    K15.riseSheet(SH); BSH = SH; log('bank:signin');
  }
  var BSH = null;
  PAGES.account = function () {
    var b = bankOf(U.bank);
    return {
      title: 'Choose the account', sub: 'Money you add to Pools comes from here.',
      body: '<ul class="r19-accts" role="radiogroup" aria-label="Accounts">' + [['4321', 'Checking'], ['8877', 'Savings']].map(function (a, i) { return '<li><button type="button" class="r19-acct" role="radio" aria-checked="' + (i === 0) + '" data-r19="acct" data-a="' + a[0] + '"><span class="r19-bank__i">' + b[2] + '</span><span class="r19-acct__t"><b>' + a[1] + ' •• ' + a[0] + '</b><span>' + esc(b[1]) + '</span></span><span class="r19-radio" aria-hidden="true"></span></button></li>'; }).join('') + '</ul>' +
        '',
      dock: sun('Continue', 'tnext', false, 'r19go') + PERSON,
      enter: function () { U.acct = '4321'; }
    };
  };
  PAGES.linked = function () {
    var b = bankOf(U.bank), three = OB === '3' && !!TS;
    return {
      title: esc(b[1]) + ' •• ' + (U.acct || '4321') + ' is linked', sub: 'Money you add comes from this account.',
      /* option 3 (19f): the full frame at the top with the partner's Show card details and Add to Apple Wallet under it; the bank's drop
         falls from under its initials in the header, a short way into the frame's own water (no water at the sheet's foot, so nothing
         crosses Message the founder) */
      body: three ? '' : '<div class="r19-linked"><span class="r19-linked__c">' + gl('check') + '</span></div>',
      dock: sun('Continue', 'tnext', false, 'r19go') + PERSON,
      enter: function (el) {
        hap('success'); log('bank:linked');
        if (!three) { return; }
        paintCard3('linked');
        wait(calm ? 0 : 320, function () { if (!el.isConnected || !TS) { return; } if (ART === 'partner') { var sea = $('#r19pfsea', TS.sh.el); if (sea && sea._F) { bankDrop(sea._F); } } else if (CARD3 && CARD3.F) { bankDrop(CARD3.F, true); } });
      }
    };
  };
  /* ---------- back to the add, with honest timing (19e): ACH from your own bank, ready to spend 5 days later; Add automatically opt-in ---------- */
  PAGES.add = function () {
    var p = ctxPool(), amt = CTX && CTX.amt || 50;
    return {
      title: 'Add to ' + esc(p ? p.name : 'Cabin weekend'), sub: null,
      body: '<p class="k-money r19-amt">' + money(amt) + '</p>' + bankLine() + explain() + (CTX && CTX.kind === 'mine' ? autoHTML() : timeline(amt, false)),
      /* 19j: reached from "Deposit $50", it confirms with "Deposit $50" (&mine=add: "Add $50"); the + keeps its own words */
      dock: sun(CTX && CTX.kind === 'plus' ? 'Continue' : (CTX && CTX.kind === 'mine' && R18.minew === 'deposit' ? 'Deposit ' : 'Add ') + money(amt), 'doadd', false, 'r19go') + PERSON
    };
  };
  function bankLine() { var b = bankOf(U.bank || 'eb'); return '<p class="r19-from"><span class="r19-bank__i r19-bank__i--s">' + b[2] + '</span><span>From ' + esc(b[1]) + ' •• ' + (U.acct || '4321') + ' · ready to spend ' + READY() + '</span></p>'; }
  function explain() { return '<p class="r19-fine r19-clear">' + EXPL + '</p>'; }
  /* the timeline: Today it leaves your bank; 5 days later it's ready to spend; with Add automatically on, the schedule slides in under it */
  function timeline(amt, auto) {
    var pl = R18.CABIN.plan;
    return '<ol class="r19-tl" aria-label="When money moves"><li class="is-now"><b>Today</b><span>' + money(amt) + ' leaves your bank</span></li><li class="is-ready"><b>' + READY() + '</b><span>Ready to spend</span></li>' +
      (auto ? '<li class="r19-tl__x"><b>Every Friday</b><span>' + money(pl.each) + ' leaves your bank, ready ' + DAYS + ' later</span></li><li class="r19-tl__x"><b>The day before</b><span>We’ll remind you. Stop any time in settings</span></li>' : '') + '</ol>';
  }
  /* Add automatically, opt-in, with its timeline (Splitwise's and Venmo's complaints: charged without saying so) */
  function autoHTML() {
    var M = R18.MP, pl = R18.CABIN.plan;
    return '<ul class="r18-set r18-mset r19-auto"><li><button type="button" class="r18-set__r r18-swrow" role="switch" data-r18="mineauto" aria-checked="' + M.auto + '"><span class="r18-set__t"><span>Add automatically</span><span>Kayla set ' + money(pl.each) + ' every week</span></span><span class="r17-sw" aria-hidden="true"><i></i></span></button></li></ul>' +
      /* off, only Today and its ready day show (an off switch above a schedule reads as booked); turning it on slides the schedule in */
      timeline(M.amt, true);
  }
  /* ---------- Face ID, asked after the first add, never before ---------- */
  function askFaceId() {
    if (FID.asked || !init()) { return; } FID.asked = true;
    var K15 = R15K(); if (K15.top()) { wait(600, function () { FID.asked = false; askFaceId(); }); return; }
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r18-sheet r19-fid', page: under(), labelledby: 'r19fidt', html: '<div class="r15-top r16-top"><span class="r16-top__sp"></span><span class="r16-top__sp" aria-hidden="true"></span></div>' +
      '<div class="r18-sbody r19-fidb"><span class="r19-fid__g" id="r19fidg">' + gl('faceid') + '</span><h1 class="r18-np__h" id="r19fidt" tabindex="-1">Use Face ID to open Pool</h1><p class="r19-sub">So only you can open it, and nobody has to type a code.</p>' +
      sun('Use Face ID', 'fidon', false, 'r19fidgo') + quiet('Not now', 'fidno') + '</div>' });
    K15.riseSheet(SH); FIDSH = SH; log('faceid:ask');
  }
  var FIDSH = null;
  /* ---------- Notifications, after the first useful moment (never during sign-up), a soft ask first; never twice a day ---------- */
  function softAsk(kind) {
    if (!init()) { return; }
    var today = '2026-12-20'; if (NOTIF.day === today) { log('softask:skip'); return; }
    /* they started their first add before the ask arrived: never on top of the check or the add; it waits for a later moment (and Face ID
       comes after the add), so it isn't asked again here */
    if (NOTIF.held) { log('softask:held'); return; }
    var K15 = R15K(); if (K15.top()) { wait(800, function () { softAsk(kind); }); return; }
    NOTIF.day = today; NOTIF.asked = true;
    var made = kind === 'made', pn = made ? (S.pool && D.pool(S.pool) ? D.pool(S.pool).name : 'your Pool') : 'Cabin weekend';
    var notes = made ? [['ana', pn, 'Nia jumped in'], ['leo', pn, 'Tess added $20']] : [['maya', 'Cabin weekend', 'Kayla added $40'], ['leo', 'Cabin weekend', 'Tess changed the plan: leaving Friday at 5 pm']];
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r18-sheet r19-ask', page: under(), labelledby: 'r19askt', html: '<div class="r15-top r16-top"><span class="r16-top__sp"></span><span class="r16-top__sp" aria-hidden="true"></span></div>' +
      '<div class="r18-sbody r19-askb"><h1 class="r18-np__h" id="r19askt" tabindex="-1">' + (made ? 'Know when friends jump in' : 'Know when Kayla adds or the plan changes') + '</h1>' +
      /* 19j: iOS provisional authorization already delivers them quietly to Notification Center from the moment you join (no prompt); this
         upgrades them to the Lock Screen and sound (Android 13+ asks its permission here instead). 19k: the line sits under the title */
      '<p class="r19-sub r19-ask__s">These already arrive quietly in Notification Center. Turn on to see them on your Lock Screen.</p><p class="r18-ex2">Example</p>' +
      '<ul class="r19-notes">' + notes.map(function (n, i) { return '<li class="r19-note"><img class="r19-note__app" src="img/app-icon-180.png" alt=""><span class="r19-note__t"><b>' + esc(n[1]) + '</b><span>' + esc(n[2]) + '</span></span><span class="r19-note__w">' + (i ? '2m ago' : 'now') + '</span><img class="r19-note__f" src="' + (D.people[n[0]] ? D.people[n[0]].face : '') + '" alt=""></li>'; }).join('') + '</ul>' +
      sun('Turn on', 'notifon', false, 'r19askgo') + quiet('Keep them quiet', 'notifno') + '</div>' });
    K15.riseSheet(SH); ASK = SH; log('softask:' + (made ? 'made' : 'joined'));
  }
  var ASK = null;
  function systemAlert() {
    var a = document.createElement('div'); a.className = 'r19-sys'; a.setAttribute('role', 'alertdialog'); a.setAttribute('aria-label', 'Pool would like to send you notifications');
    a.innerHTML = '<div class="r19-sys__b"><p class="r19-sys__t">“Pool” Would Like to Send You Notifications</p><p class="r19-sys__s">Notifications may include alerts, sounds and icon badges. Example of the iOS prompt.</p><div class="r19-sys__r"><button type="button" data-r19="sysno">Don’t Allow</button><button type="button" data-r19="sysyes">Allow</button></div></div>';
    $('#app').appendChild(a); log('softask:system');
  }
  /* ---------- 19j · the Pool team chat (replaces Mia): one thread for everyone, the same sheet shape. Hussam (the founder) says hello first;
     anyone on the team answers and the whole team sees it. Reached only by a tap: "Message the founder" on every trust screen, You's "Chat
     with the Pool team" and the pinned "Pool team" thread in Messages. No reply-time promise ---------- */
  var TEAM = { msgs: null, sh: null, busy: false };
  /* 19k: the team's face is never Drippy: Pool's wordmark tile (sky 2, "Pool" in Titan One, as on the card) until img/team.webp (Hussam's and a
     teammate's photos, overlapping like a Messages group) exists; Hussam's "H" is ink on white with a hairline until img/hussam.webp exists.
     The teammate is Sam (a face no one else in the app has: the guitarist from the repo's Jam night photo), and every team member's name carries
     a small verified tick, so nobody else can pass as Pool */
  var SWP = {};
  function swapIn(name) {
    var i = new Image(); i.onload = function () { SWP[name] = 'img/' + name + '.webp'; log('swap:' + name); if (TEAM.sh) { teamHead(); teamPaint(); } paintPin(); };
    i.src = 'img/' + name + '.webp';
  }
  function teamTile(cls) { return SWP.team ? '<img class="' + cls + ' r19-tile2--ph" src="' + SWP.team + '" alt="" draggable="false">' : '<span class="' + cls + ' r19-tile2" aria-hidden="true">Pool</span>'; }
  var VTICK = '<svg class="r19-vt" viewBox="0 0 16 16" aria-label="Pool team" role="img"><circle cx="8" cy="8" r="8"/><path d="M4.6 8.2l2.2 2.2 4.6-4.8"/></svg>';
  var TEAMP = { hussam: { n: 'Hussam · Founder', av: function () { return SWP.hussam ? '<img class="b-av" src="' + SWP.hussam + '" alt="" draggable="false">' : '<span class="b-av r19-mono" aria-hidden="true">H</span>'; } },
                sam: { n: 'Sam · Pool team', av: function () { return '<img class="b-av" src="img/team-sam.webp" alt="" draggable="false">'; } } };
  function teamMsgs() {
    if (!TEAM.msgs) { TEAM.msgs = [['hussam', 'Hey ' + (U.first || 'Jordan') + ', I’m Hussam. I started Pool. If anything about the check or your bank feels off, message here. The whole team sees it, and whoever’s free answers.']]; }
    return TEAM.msgs;
  }
  function teamRow(m, i, all) {
    var me = m[0] === 'you', prev = all[i - 1], nx = all[i + 1], first = !prev || prev[0] !== m[0], last = !nx || nx[0] !== m[0];
    if (m[0] === 'typing') { return '<div class="b-row is-first is-last r19-trow" data-who="sam">' + TEAMP.sam.av() + '<div class="b-col"><div class="b-bub b-typing" aria-label="Sam is typing"><i></i><i></i><i></i></div></div></div>'; }
    return '<div class="b-row r19-trow' + (me ? ' is-me' : '') + (first ? ' is-first' : '') + (last ? ' is-last' : '') + '" data-who="' + m[0] + '">' + (me ? '' : TEAMP[m[0]].av()) +
      '<div class="b-col">' + (me ? '' : '<span class="b-nm">' + TEAMP[m[0]].n + VTICK + '</span>') + '<div class="b-bub">' + esc(m[1]) + '</div></div></div>';
  }
  function teamPaint() {
    var st = TEAM.sh && $('#r19tst2', TEAM.sh.el); if (!st) { return; }
    var all = teamMsgs().concat(TEAM.busy === 'typing' ? [['typing']] : []);
    st.innerHTML = '<p class="r19-pchat__d">Today</p>' + all.map(function (m, i) { return teamRow(m, i, all); }).join('');
    var sc = $('.r19-tsc', TEAM.sh.el); if (sc) { sc.scrollTop = sc.scrollHeight; }
  }
  function openTeam() {
    var K15 = R15K(); if (!K15) { return; }
    var SH = K15.openSheet({ cls: 'r18-sheet r19-person r19-team', page: under(), labelledby: 'r19pt', tall: true, html: '<div class="r15-top r16-top r19-ptop"><button type="button" class="r15-circ" data-r19="teamx" aria-label="Close">' + gl('close') + '</button><span class="r19-ex">Example</span></div>' +
      '<div class="r19-pp" id="r19pph">' + teamHeadHTML() + '</div>' +
      '<div class="r18-sbody r19-pchat r19-tsc"><div class="b-stream r19-tst" id="r19tst2" aria-live="polite"></div></div>' +
      '<form class="r19-pcomp" data-r19team autocomplete="off"><label class="r18-field r19-field"><input type="text" id="r19tin" placeholder="Message the Pool team" aria-label="Message the Pool team" enterkeyhint="send"></label><button type="submit" class="r19-psend" data-r19="teamsend" aria-label="Send">' + gl('send') + '</button></form>' });
    TEAM.sh = SH; teamPaint();
    $('[data-r19team]', SH.el).addEventListener('submit', function (e) { e.preventDefault(); teamSend(); });
    K15.riseSheet(SH); var pt = $('#r19pt', SH.el); if (pt) { pt.focus({ preventScroll: true }); } log('team:open');
  }
  function teamHeadHTML() { return teamTile('r19-pp__app') + '<b id="r19pt" tabindex="-1">Pool team</b><span>Hussam and the team see every message</span>'; }
  function teamHead() { var h = TEAM.sh && $('#r19pph', TEAM.sh.el); if (h) { var f = document.activeElement && document.activeElement.id === 'r19pt'; h.innerHTML = teamHeadHTML(); if (f) { $('#r19pt', h).focus({ preventScroll: true }); } } }
  /* send: your bubble, then the typing dots, then a teammate's reply (an example) */
  function teamSend(text) {
    var i = TEAM.sh && $('#r19tin', TEAM.sh.el), v = (text != null ? text : i && i.value || '').trim(); if (!v || TEAM.busy) { return; }
    teamMsgs().push(['you', v]); if (i) { i.value = ''; } hap('tap'); log('team:send'); teamPaint(); TEAM.busy = true;
    wait(calm ? 0 : 700, function () {
      TEAM.busy = 'typing'; teamPaint(); log('team:typing');
      wait(calm ? 0 : 1400, function () { TEAM.busy = false; teamMsgs().push(['sam', 'Yes. You sign in at your bank, so we never see your password. Anything look off?']); teamPaint(); hap('tick'); log('team:reply'); paintPin(); });
    });
  }
  /* the pinned "Pool team" thread at the top of Messages (behind the Moments sun): the app icon, its last line */
  function paintPin() {
    var ib = sec('inbox'); if (!ib || ib.hidden) { return; }
    var l = teamMsgs()[teamMsgs().length - 1], who = l[0] === 'you' ? 'You' : l[0] === 'sam' ? 'Sam' : 'Hussam', line = who + ': ' + l[1];
    var pin = $('.r19-pin', ib), html2 = '<li><button type="button" class="r18-row r19-pin__r" data-r19="team" aria-label="Pool team, pinned. ' + esc(line) + '">' + teamTile('r18-row__f r19-pin__f') +
      '<span class="r18-row__t"><span class="r18-row__n">Pool team</span><span class="r18-row__l">' + esc(line) + '</span></span><span class="r18-row__e"><span class="r18-row__at r19-pin__at">' + gl('pin', 'r19-pin__i') + 'Pinned</span></span></button></li>';
    if (!pin) { var anchor = $('#r18ibreq', ib) || $('#r18ibl', ib); if (!anchor) { return; } anchor.insertAdjacentHTML('beforebegin', '<ul class="r18-rows r19-pin" aria-label="Pinned" data-sw="' + (SWP.team || '') + '">' + html2 + '</ul>'); log('pin:team'); }
    else if (pin.textContent.indexOf(l[1].slice(0, 20)) < 0 || pin.getAttribute('data-sw') !== (SWP.team || '')) { pin.innerHTML = html2; pin.setAttribute('data-sw', SWP.team || ''); }
  }
  /* a sheet over the sign-up layer steps back the screen under the layer (hidden by it), so the layer itself stays put under the dim */
  function under() { var t = R15K() && R15K().top(); if (t) { return t.page; } return sec(S.screen === 'social' ? 'moments' : S.screen) || sec('home'); }

  /* =====================================================================================================================================
     The trust sheet (options 2 and 3): one sheet over whatever you were doing. Option 2: "Before your first add" and a thin three-step bar;
     option 3: your Pool card, covered, is the progress
     ===================================================================================================================================== */
  function TFLOW() { return TS ? TS.pager : (OB === '1' && OBL ? OBL : null); }
  function openTrust(ctx, at) {
    if (!init()) { return; }
    CTX = ctx || { kind: 'mine', pid: 'cabin', amt: 50 };
    if (OB === '1') { if (!OBL) { openLayer(at || 'why'); } else { OBL.push(at || 'why'); } return; }
    NOTIF.held = true;
    var K15 = R15K(); if (K15.top()) { K15.closeSheet(K15.top(), null, true); }
    /* the header: one line, the sheet's close (or back, once you've moved on) at the left, the title centred, "Example" at the right; option 2
       adds the thin three-step bar under it (no labels), option 3 your card */
    var title = CTX.kind === 'card' ? 'Get your card' : 'Before your first add';
    /* option 3 (19f): Pool draws its own frame around the partner's card, in the Pool's sky with a thin band of the Pool's water at its foot,
       so the peel reveals your card in your Pool's world. Under it, the partner's own Show card details and Add to Apple Wallet (the linked
       step) and "Secured by our card partner" (only once their card is there, never around Pool's cover). On the bank, account and add steps
       it shrinks to a 56pt row */
    var head = OB === '2' ? '<div class="r19-th"><ol class="r19-bar" aria-label="Three steps: your details, the check, your bank">' + ['Your details', 'The check', 'Your bank'].map(function (s, i) { return '<li data-i="' + (i + 1) + '" aria-label="' + s + '"><i></i></li>'; }).join('') + '</ol></div>'
      : '<div class="r19-th r19-th--card"><div class="r19-pf r19-pf--pool" id="r19pf" role="group" aria-label="Your card (example)"><div class="r19-pf__sky" id="r19pfs"><div class="r19-pf__sea" id="r19pfsea" aria-hidden="true"></div><div class="r19-cw" id="r19cw"></div></div>' +
        '<p class="r19-pf__cap" id="r19pfcap" hidden><span id="r19pfc">Getting your card…</span></p>' + actsHTML() + '</div>' + crowHTML() + '</div>';
    var SH = K15.openSheet({ cls: 'r18-sheet r19-tsh r19-tsh--' + OB, page: under(), labelledby: 'r19tst', tall: true,
      html: '<div class="r15-top r16-top r19-tsh__top"><button type="button" class="r15-circ" data-r19="tlead" aria-label="Close">' + gl('close') + '</button><p class="r19-th__t" id="r19tst">' + title + '</p><span class="r19-ex">Example</span></div>' + head + '<div class="r19-tp" id="r19tp"></div>',
      onClose: function () { if (TS && TS.sh === SH) { TS = null; CARD3 = null; } } });
    TS = { sh: SH, pager: null, at: at || 'why' };
    TS.pager = Pager($('#r19tp', SH.el), { frame: sheetFrame, onPage: function (n, el) { paintBar(n); paintCard3(n); SH.el.setAttribute('data-at', n); }, onEmpty: function () { closeTrust(); } });
    if (OB === '3') { buildCard3(SH.el); }
    TS.pager.push(at || 'why', null, 'none');
    K15.riseSheet(SH); hap('tap'); log('trust:open:' + CTX.kind);
    /* the sheet's sky runs to sky 3 by the top of the pages, so a page sliding in has no seam */
    var seam = function () { var tp = $('#r19tp', SH.el); if (tp) { SH.el.style.setProperty('--r19-th', Math.round(tp.offsetTop) + 'px'); } }; TS.seam = seam; seam(); wait(0, seam);
  }
  /* the partner's component: their own buttons (Pool never draws the card's number) */
  /* 19g: under the card: a quiet Show card details; while shown, "Secured by our card partner" and the board's label; Apple's standard black Add
     to Apple Wallet button (inside no partner frame) and its line */
  /* 19j: on option 3's "Your card is ready" the Wallet button moves to the dock (the main step); under the card only Show card details, and
     "Added to Apple Wallet" once it's in */
  function actsHTML() {
    return '<div class="r19-pf__acts"><button type="button" class="r18-textbtn r19-dtl" data-r19="details" aria-expanded="false">Show card details</button>' +
      '<p class="r19-sec" hidden>' + gl('lock', 'r19-pf__i') + '<span>Secured by our card partner</span></p><p class="r19-dfx" hidden>Example · these three fields are the card partner’s secure frames</p>' + (U.inWallet ? addedHTML() : '') + '</div>';
  }
  /* the ready step's dock: until the card is in Wallet, Apple's button (full width, black) and a quiet "Not now" (on to the bank); once it's
     in, the sun Continue. The founder stays quiet beside them */
  function readyDock(el) {
    var d = el && $('.r19-dock', el), sb = el && $('.r19-sub', el); if (!d) { return; }
    /* 19k (FIXES-19k 6): "Your card is ready" sits right under the card; Show card details (and, once added, "Added to Apple Wallet") move into
       the page under its line */
    var ac = $('.r19-tsh .r19-pf__acts'); if (ac && sb && sb.nextElementSibling !== ac) { sb.insertAdjacentElement('afterend', ac); ac.classList.add('r19-acts--pg'); }
    if (U.inWallet) { d.innerHTML = sun('Continue', 'tnext', false, 'r19go') + PERSON; if (sb) { sb.textContent = 'Add money to start spending.'; } log('ready:continue'); }
    else { d.innerHTML = walletBtn('r19-apb--dock r19-apb--ready') + '<p class="r19-wline r19-wline--dock">In Wallet, your card shows our card partner’s design for now.</p><div class="r19-row2">' + quiet('Not now', 'tnext', 'r19-notnow r19-tb--person') + PERSON + '</div>'; if (sb) { sb.textContent = 'Add it to Apple Wallet to tap to pay in stores.'; } log('ready:wallet'); }
  }
  /* Apple's own Add to Apple Wallet button while the card isn't in Wallet; once added, Apple's suggested line in its place (19i) */
  function walletHTML() {
    return U.inWallet ? addedHTML() : walletBtn() + '<p class="r19-wline">In Wallet, your card shows our card partner’s design for now.</p>';
  }
  function addedHTML() { return '<p class="r19-wline r19-inw">' + gl('check', 'r19-pf__i') + '<span>Added to Apple Wallet</span></p>'; }
  /* 19i: Apple's PKAddPassButton (black), drawn here as a stand-in: the Wallet icon, "Add to" over "Apple Wallet". In the app it is Apple's own
     control, never a button of Pool's (Apple's rule for issuers); its words are hidden from the size check, the button keeps its name */
  function walletBtn(cls) {
    return '<button type="button" class="r19-apb' + (cls ? ' ' + cls : '') + '" data-r19="wallet" aria-label="Add to Apple Wallet"><span class="r19-apb__i" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<span class="r19-apb__t" aria-hidden="true"><small>Add to</small><b>Apple Wallet</b></span></button>';
  }

  /* =====================================================================================================================================
     19i · Add to Apple Wallet (24 Dec). Pool owns only where the button sits, the line under it and what Pool shows after; every screen in
     between is Apple's or the card partner's, drawn here as labelled stand-ins.
       &wallet=clip (default): what the partner's docs describe today (getCardProvisioningUrl, a link that lives about 5 minutes): Pool's server
         asks for the link, the app opens it, iOS shows the partner's App Clip card, the App Clip opens and hands over to Apple's add-card sheet
         (pick the device, the terms, adding, ready), then "Pool" at the top left brings you back
       &wallet=native: Apple's sheet straight from Pool (PKAddPaymentPassViewController): no App Clip, and no screen between Apple's button and
         Apple's first sheet (Apple's rule). Needs Apple's In-App Provisioning entitlement for Pool and a provisioning call from the partner
     After: the button hides for "Added to Apple Wallet". Until the card is in Wallet the card screen's main action is Apple's button (an iPhone
     app can only tap to pay through Apple Pay); once it's in, Tap to pay presents it (PKPassLibrary.present). Both need the partner to list
     Pool's app on the card's Wallet details (an open question).
     &wallet=added: already in Wallet · &wstep=clip|app|intro|terms|adding|done|back|pay: open on that step (stills)
     ===================================================================================================================================== */
  if (qs.get('wallet') === 'added') { U.inWallet = true; }
  var WMODE = qs.get('wallet') === 'native' ? 'native' : 'clip', WSTEP = qs.get('wstep') || '', WAT = null, WEL = null;
  var SYSF = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif';
  function wCard(cls) { return '<span class="r19-wc' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><span class="r19-wc__m">Card partner</span><span class="r19-wc__n">•• 4417</span></span>'; }
  var WPAGES = {
    clip: function () {
      return '<div class="r19-ios__dim" data-r19w="x"></div><section class="r19-ac" role="dialog" aria-label="App Clip, example"><div class="r19-ac__img">' + wCard('r19-wc--ac') +
        '<p class="r19-ac__ex">Example · the card partner’s App Clip, their design</p><button type="button" class="r19-ac__x" data-r19w="x" aria-label="Close">' + gl('close') + '</button></div>' +
        '<div class="r19-ac__row"><span class="r19-ac__tt"><b>Add your card to Apple Pay</b><span>Example card partner</span></span><button type="button" class="r19-ac__open" data-r19w="open">Open</button></div>' +
        '<p class="r19-ac__f">App Clip · Example card partner</p></section>';
    },
    app: function (back) {
      return '<section class="r19-acp" role="dialog" aria-label="The card partner’s App Clip, example"><button type="button" class="r19-crumb" data-r19w="back" aria-label="Back to Pool">' + gl('back') + '<span>Pool</span></button>' +
        '<p class="r19-acp__ex">Example · the card partner’s App Clip, their design</p>' + wCard('r19-wc--app') +
        (back ? '<p class="r19-acp__h">Added to Apple Wallet</p><p class="r19-acp__s">You can close this and go back to Pool.</p><button type="button" class="r19-acp__go" data-r19w="back">Back to Pool</button>'
              : '<p class="r19-acp__h">Adding your Pool card</p>') + '</section>';
    },
    intro: function () {
      return apple('<p class="r19-as__ex">Apple’s screen · the words are an example</p>' + wCard('r19-wc--as') + '<h2 class="r19-as__h">Add to Apple Wallet</h2>' +
        '<p class="r19-as__p">Use your Pool card for Cabin weekend with Apple Pay in stores, in apps and online.</p>' +
        '<div class="r19-as__list" role="radiogroup" aria-label="Add the card to"><button type="button" class="r19-as__row" role="radio" aria-checked="true" data-r19w="dev"><span>iPhone</span>' + gl('check', 'r19-as__ck') + '</button>' +
        '<button type="button" class="r19-as__row" role="radio" aria-checked="false" data-r19w="dev"><span>Apple Watch</span>' + gl('check', 'r19-as__ck') + '</button></div>',
        '<button type="button" class="r19-as__btn" data-r19w="next">Next</button>');
    },
    terms: function () {
      return apple('<h2 class="r19-as__h r19-as__h--t">Terms and Conditions</h2><div class="r19-as__terms" tabindex="0" aria-label="Terms, example"><p>Example terms from the bank that issues the card. They say how Apple Pay works with this card, what the bank shares with Apple, and how to remove the card from Wallet.</p><p>Example: you can remove the card at any time in Wallet or in Pool.</p></div>',
        '<div class="r19-as__two"><button type="button" class="r19-as__lnk" data-r19w="x">Disagree</button><button type="button" class="r19-as__lnk r19-as__lnk--b" data-r19w="agree">Agree</button></div>');
    },
    adding: function () {
      return apple(wCard('r19-wc--as') + '<span class="r19-as__spin" aria-hidden="true"></span><h2 class="r19-as__h" id="r19wadd">Adding Card…</h2><p class="r19-as__p">This takes a moment.</p>', '');
    },
    done: function () {
      return apple(wCard('r19-wc--as r19-wc--ok') + '<span class="r19-as__ok" aria-hidden="true">' + gl('check') + '</span><h2 class="r19-as__h">Card Ready</h2>' +
        '<p class="r19-as__p">Your Pool card is ready for Apple Pay. To pay in a store, double-click the side button.</p>', '<button type="button" class="r19-as__btn" data-r19w="done">Done</button>');
    },
    pay: function () {
      return '<section class="r19-ap" role="dialog" aria-label="Apple Pay, example" data-r19w="x"><p class="r19-ap__ex">Apple Pay’s screen · example</p>' + wCard('r19-wc--ap') +
        '<span class="r19-ap__fid" aria-hidden="true">' + gl('faceid') + '</span><p class="r19-ap__h" id="r19aph">Hold Near Reader</p><p class="r19-ap__s">Your Pool card for Cabin weekend</p></section>';
    }
  };
  WPAGES.back = function () { return WPAGES.app(true); };
  /* Apple's page sheet: Cancel at the top left, the content, the bottom action */
  function apple(body, foot) {
    return (WMODE === 'clip' ? WPAGES.app(false) : '') + '<div class="r19-ios__dim r19-ios__dim--as"></div><section class="r19-as" role="dialog" aria-label="Apple Wallet, example"><span class="r19-as__grab" aria-hidden="true"></span>' +
      '<div class="r19-as__nav"><button type="button" class="r19-as__lnk" data-r19w="x">Cancel</button></div><div class="r19-as__body">' + body + '</div><div class="r19-as__foot">' + foot + '</div></section>';
  }
  function wGo(step) {
    if (!WPAGES[step]) { return; }
    var app = document.getElementById('app'); if (!app) { return; }
    if (!WEL) { WEL = document.createElement('div'); WEL.className = 'r19-ios'; WEL.id = 'r19ios'; WEL.style.setProperty('--sysf', SYSF); app.appendChild(WEL); WEL.addEventListener('click', wTap); }
    var first = !WAT; WAT = step; WEL.setAttribute('data-st', step); WEL.classList.toggle('is-native', WMODE === 'native'); WEL.innerHTML = WPAGES[step]();
    WEL.classList.toggle('is-in', !first || calm); if (first && !calm) { requestAnimationFrame(function () { requestAnimationFrame(function () { if (WEL) { WEL.classList.add('is-in'); } }); }); }
    log('wallet:' + step);
    if (step === 'adding') { wait(still ? 0 : 1300, function () { var h = $('#r19wadd'); if (h && WAT === 'adding') { h.textContent = 'Activating…'; log('wallet:activating'); } wait(still ? 0 : 900, function () { if (WAT === 'adding' && !still) { hap('success'); wGo('done'); } }); }); }
    if (step === 'pay') { wait(still ? 0 : 1200, function () { var h = $('#r19aph'); if (h) { h.classList.add('is-on'); } }); }
    /* focus the top sheet's own action (Open, Next, Agree, Done), never the App Clip's "‹ Pool" crumb underneath it */
    var top = $('.r19-as, .r19-ac', WEL) || WEL, f = $('[data-r19w="open"], [data-r19w="next"], [data-r19w="agree"], [data-r19w="done"]', top) || $('.r19-acp__go', WEL) || (top !== WEL ? top : $('[data-r19w="back"]', WEL));
    if (f === top && !top.hasAttribute('tabindex')) { top.setAttribute('tabindex', '-1'); }
    if (f && !still) { try { f.focus({ preventScroll: true }); } catch (e) {} }
  }
  function wClose() { if (!WEL) { return; } var el = WEL; WEL = null; WAT = null; el.classList.remove('is-in'); wait(calm ? 0 : 240, function () { el.remove(); }); log('wallet:close'); }
  function wAdded() {
    U.inWallet = true; log('wallet:added');
    $$('.r19-pf__acts').forEach(function (a) { var w = $('.r19-apb', a), l = $('.r19-wline:not(.r19-inw)', a);
      if (w) { w.insertAdjacentHTML('beforebegin', addedHTML()); w.remove(); if (l) { l.remove(); } } else if (l) { l.insertAdjacentHTML('beforebegin', addedHTML()); l.remove(); } });
    var dk = CSH && $('.r19-cdock', CSH.el); if (dk) { dk.innerHTML = '<button type="button" class="r15-sun" data-r19="pay">Tap to pay</button>'; }
    /* 19j: back on option 3's ready step (the App Clip's "Back to Pool" lands here, never on the card screen): "Added to Apple Wallet" under the
       card and the sun Continue */
    var rp = TS && TFLOW() && TFLOW().cur(); if (rp && rp.name === 'check' && CARD3 && CARD3.ready) {
      var ac = $('.r19-tsh .r19-pf__acts'); if (ac && !$('.r19-inw', ac)) { ac.insertAdjacentHTML('beforeend', addedHTML()); }
      readyDock(rp.el); var g = $('#r19go', rp.el); if (g && !still) { try { g.focus({ preventScroll: true }); } catch (e) {} } log('ready:added');
    }
  }
  function wTap(e) {
    var t = e.target.closest('[data-r19w]'); if (!t) { return; } var k = t.getAttribute('data-r19w');
    if (k === 'x') { if (WAT === 'pay') { wClose(); return; } hap('tap'); wClose(); return; }
    if (k === 'open') { hap('tap'); wGo('app'); wait(calm ? 0 : 700, function () { if (WAT === 'app') { wGo('intro'); } }); return; }
    if (k === 'dev') { $$('[data-r19w="dev"]', WEL).forEach(function (b) { b.setAttribute('aria-checked', String(b === t)); }); hap('tick'); return; }
    if (k === 'next') { hap('tap'); wGo('terms'); return; }
    if (k === 'agree') { hap('tap'); wGo('adding'); return; }
    if (k === 'done') { hap('tap'); if (WMODE === 'clip') { wGo('back'); } else { wClose(); wAdded(); } return; }
    if (k === 'back') { hap('tap'); wClose(); wAdded(); return; }
  }
  /* the button: no screen of Pool's between it and the first screen that isn't Pool's */
  function startWallet() { hap('tap'); log('wallet:start:' + WMODE); wGo(WMODE === 'clip' ? 'clip' : 'intro'); }
  function payNow() { hap('tap'); log('pay'); wGo('pay'); }

  /* 19g: the 56pt row in Pool's card style: a tiny card, "Your card •• 4417", and when it works */
  function crowHTML() { return '<div class="r19-crow" id="r19crow" role="group" aria-label="Your card ending 4417">' + thumbHTML() + '<span class="r19-crow__t"><b>Your card •• 4417</b><span id="r19crows">Add money to start spending</span></span></div>'; }
  /* option 3 (19f): the full frame on the confirm steps (covered), "Your card is ready" and linked; the 56pt row on the bank, account and add
     steps; the partner's buttons only on linked */
  function paintCard3(n) {
    if (!TS || OB !== '3') { return; } var el = TS.sh.el, row = !!(CARD3 && CARD3.done) && /^(bank|handoff|account|add)$/.test(n);
    if (el.classList.contains('is-row') !== row) { el.classList.toggle('is-row', row); log('card3:' + (row ? 'row' : 'frame')); if (TS.seam) { TS.seam(); } }
    el.classList.toggle('is-acts', n === 'check' && !!(CARD3 && CARD3.ready));
    var rl = $('#r19crows', el); if (rl) { var t = U.bank && /^(add)$/.test(n) ? 'works ' + READY() : 'Add money to start spending'; if (rl.textContent !== t) { rl.textContent = t; } }
    if (n !== 'check') { var db = $('.r19-pf [data-r19="details"]', el); if (db && db._on) { showDetails(db, false); } }
  }
  function closeTrust(after) { if (!TS) { if (after) { after(); } return; } var SH = TS.sh; TS = null; R15K().closeSheet(SH, after); log('trust:close'); }
  function paintBar(n) {
    if (!TS) { return; } var s = STEP[n] == null ? 0 : STEP[n];
    $$('.r19-bar li', TS.sh.el).forEach(function (li) { var i = +li.getAttribute('data-i'); li.classList.toggle('is-done', i < s || s === 4); li.classList.toggle('is-on', i === s); });
    var lead = $('.r19-tsh__top [data-r19="tlead"]', TS.sh.el); if (lead) { var bk = TS.pager.stack.length > 1 && !/^(check|photos|review|linked|add)$/.test(n); if (lead._bk !== bk) { lead._bk = bk; lead.innerHTML = gl(bk ? 'back' : 'close'); lead.setAttribute('aria-label', bk ? 'Back' : 'Close'); } }
  }
  /* option 3 (19e): the card is the partner's standard design (their component; Pool's own card art is "Coming"), under Pool's cover: the
     Pool's photo, "Your card for Cabin weekend" and your name writing onto it as you confirm. The cover is an overlay beside the card (19d,
     iOS Safari), and the card holds no blend or transformed layer; Pool never draws its number */
  /* 19g: a card face in a host: Pool's own (R15's look: the Pool's photo above, its water below, the Pool's name, your name and "•• 4417"), or
     under &art=partner the partner's standard card. Returns { el, F (the card's water, Pool's face only) } */
  function cardFace(host, w) {
    host.style.setProperty('--w', w + 'px');
    if (ART === 'partner') { host.innerHTML = pcardHTML(); return { el: $('.r19-pc', host), F: null }; }
    var p = D.pool('cabin') || ctxPool();
    var C = R18.Card(host, { name: p ? p.name : 'Cabin weekend', col: 'sky', cover: p && p.cover ? D.photos[p.cover] : null, members: ['you'], amt: 0, w: w, l4: '4417' });
    C.el.classList.add('r19-mycard'); C.el.setAttribute('role', 'img'); C.el.setAttribute('aria-label', 'Your card for ' + (p ? p.name : 'Cabin weekend') + ', ending 4417 (example)');
    var hd = $('.r18-card__cb [data-w="holder"]', C.el); if (hd) { hd.textContent = fullName(); }
    $$('.r18-card__cb .r18-w, .r18-card__ct [data-w="pool"]', C.el).forEach(function (x) { x.classList.add('is-on'); }); /* 19h: R15's "Pool" wordmark, top right */
    fitWm(C.el); requestAnimationFrame(function () { fitWm(C.el); });
    return { el: C.el, F: C.F, C: C };
  }
  /* 19k (FIXES-19k 9): on a narrow card (option 3's at 664) "Pool" never sits closer than 16pt to the Pool's name: it steps down to 16 */
  function fitWm(card) {
    var n = $('.r18-card__ct [data-w="name"], .r18-card__name', card), w = $('.r18-card__ct [data-w="pool"]', card); if (!n || !w || !card.offsetWidth) { return; }
    w.classList.remove('r19-wm16'); var rg = document.createRange(); rg.selectNodeContents(n);
    var gap = w.getBoundingClientRect().left - rg.getBoundingClientRect().right; if (gap < 16) { w.classList.add('r19-wm16'); }
  }
  /* a tiny thumbnail of the face (the 56pt row, Home's strip) */
  function thumbHTML() { var p = D.pool('cabin'), ph = p && p.cover && D.photos[p.cover] ? D.photos[p.cover] : ''; return '<span class="r19-thumb' + (ART === 'partner' ? ' r19-thumb--p' : '') + '" aria-hidden="true"' + (ph && ART !== 'partner' ? ' style="--ph:url(&quot;' + ph + '&quot;)"' : '') + '>' + (ART !== 'partner' ? '<span class="r19-thumb__wm"></span>' : '') + '</span>'; }
  /* Show card details: the partner's three secure fields (Secure Elements frames: number, expiry, CVV), drawn here as plain boxes on the card
     face where their frames go, each on a flat band of the card's water colour. Pool never draws the number anywhere else */
  function fieldsHTML() {
    return '<span class="r19-df" role="group" aria-label="Card details (example): the card partner’s secure fields"><span class="r19-df__nm">' + esc(fullName()) + '</span><span class="r19-df__f r19-df__n" aria-label="Card number">4000 1234 5678 4417</span>' +
      '<span class="r19-df__g r19-df__ge"><span class="r19-df__l">Expires</span><span class="r19-df__f r19-df__e">08/29</span></span><span class="r19-df__g r19-df__gc"><span class="r19-df__l">CVV</span><span class="r19-df__f r19-df__c">713</span></span></span>';
  }
  var REVIEW = qs.get('review') === '1';
  function detLabel(btn, on) {
    if (btn.classList.contains('r15-ctl')) { btn.setAttribute('aria-pressed', String(on)); btn.setAttribute('aria-label', on ? 'Hide card details' : 'Show card details'); var l = $('.r15-ctl__l', btn); if (l) { l.textContent = on ? 'Hide' : 'Details'; } }
    else { btn.textContent = on ? 'Hide details' : 'Show card details'; btn.setAttribute('aria-expanded', String(on)); }
  }
  function showDetails(btn, on) {
    /* 19k: on "Your card is ready" the actions sit in the page under the title (FIXES-19k 6), so the card is found from the sheet */
    var acts = btn.closest('.r19-pf__acts'), sh = btn.closest('.r19-tsh'), root = btn.closest('.r19-pf, .r19-csh') || (sh && $('#r19pf', sh)), host = root && $('.r19-cw', root), face = host && $('.r18-card, .r19-pc', host); if (!face) { return; }
    var df = $('.r19-df', face), sec = $('.r19-sec', acts || root), dfx = $('.r19-dfx', acts || root), cst = $('.r19-cst', root), C = face._r18C;
    btn._tk = (btn._tk || 0) + 1; var tk = btn._tk;
    if (on) {
      btn._on = true; detLabel(btn, true); hap('tap'); log('details:faceid');
      /* in the prototype, Face ID is a 0.6s scrim with its glyph over the card */
      var fid = document.createElement('span'); fid.className = 'r19-fid2'; fid.setAttribute('aria-hidden', 'true'); fid.innerHTML = gl('faceid'); host.appendChild(fid);
      wait(calm ? 0 : 600, function () {
        fid.remove(); if (btn._tk !== tk || !face.isConnected) { return; }
        if (!$('.r19-df', face)) { face.insertAdjacentHTML('beforeend', fieldsHTML()); }
        /* Pool's water rises to just above your name, so all four lines sit in it (the Pool's name and wordmark stay on the photo) */
        var nmEl = $('.r19-df__nm', face);
        if (C && C.F && nmEl) { if (face._d0 == null) { face._d0 = C.F.tg; } var up = Math.round(face.offsetHeight - nmEl.offsetTop + 5), dd = up - C.F.tg; if (C.F._b0 != null) { C.F._b0 += dd; } C.F.depth(up, 3); }
        face.classList.add('is-details'); var nd = $('.r19-df', face); if (calm) { nd.classList.add('is-in'); } else { requestAnimationFrame(function () { requestAnimationFrame(function () { nd.classList.add('is-in'); }); }); }
        if (sec) { sec.hidden = false; } if (dfx) { dfx.hidden = !REVIEW; } if (cst) { cst.hidden = true; }
        hap('success'); log('details:show');
        wait(60000, function () { if (btn._tk === tk && btn.isConnected && btn._on) { showDetails(btn, false); log('details:auto'); } });
      });
    } else {
      btn._on = false; detLabel(btn, false);
      if (df) { df.remove(); } face.classList.remove('is-details'); if (sec) { sec.hidden = true; } if (dfx) { dfx.hidden = true; } if (cst) { cst.hidden = false; }
      if (C && C.F && face._d0 != null) { var back = face._d0 - C.F.tg; if (C.F._b0 != null) { C.F._b0 += back; } C.F.depth(face._d0, 3); face._d0 = null; }
      log('details:hide');
    }
  }
  /* the partner's standard card: ink, a small labelled wordmark placeholder ("Card partner"; 19f, no dot), "Example · partner's standard design" */
  function pcardHTML() { return '<div class="r19-pc" role="img" aria-label="The card partner’s standard card (example)"><span class="r19-pc__mark" aria-hidden="true">Card partner</span><span class="r19-pc__ex">Example · partner’s standard design</span></div>'; }
  function buildCard3(root) {
    var host = $('#r19cw', root), p = ctxPool(), short = innerHeight < 700, w = short ? 200 : 240;
    var face = cardFace(host, w);
    /* 19f: R16's locked white cover, your name writing onto it as you confirm, "Your card for Cabin weekend" under it. While it's on, the
       partner's card under it is hidden (the cover sits on the Pool's sky, no dark rim), and the frame says nothing about the partner */
    var wrap = document.createElement('span'); wrap.className = 'r16-pw r19-pw';
    wrap.innerHTML = window.R16.coverHTML('<b class="r19-cov__n" id="r19covn"></b><small>Your card for ' + esc(ctxName()) + '</small>');
    host.appendChild(wrap); host.classList.add('is-cov');
    CARD3 = { el: face.el, F: face.F, C: face.C || null, wrap: wrap, peel: null, name: '' };
    var uncover = function () { host.classList.remove('is-cov'); };
    if (TS && TS.at && STEP[TS.at] >= 3 && !/^(mismatch|ssn|widget|scan|selfie|photos|review)$/.test(TS.at)) { wrap.classList.add('is-peeled'); uncover(); CARD3.done = true; root.classList.add('is-uncovered'); } /* a deep link past the check: the cover is already off */
    else if (TS && TS.at && STEP[TS.at] >= 1) { cardName(fullName()); } /* past the confirm step, your name is on the cover */
    wait(0, function () { if (wrap.isConnected) { CARD3.peel = window.R16.Peel(wrap, { armed: function () { return false; }, rest: Math.round(w * 0.12), onStart: uncover, onDone: function () { uncover(); CARD3.done = true; log('card3:off'); var f = CARD3.after; CARD3.after = null; if (f) { f(); } } }); } });
    /* the frame's water: a thin band of the Pool's water at its foot (behind the card; Pool never draws over the partner's card) */
    var sea = ART === 'partner' ? $('#r19pfsea', root) : null;
    wait(0, function () { if (!sea || !sea.isConnected) { return; } sea._F = KT.Fluid(sea, { cls: 'r19-fl', color: '#5FAFD7', deep: '#4C98BE', line: 'rgba(255,255,255,.7)', lineW: 1.4, head: 0, c: 300, damp: 0.6, tiltK: 0.3, depth: (sea.offsetHeight || 34) - 12, swell: 1.6, swellS: 0.5 }); });
    log('card3:covered');
  }
  function cardName(v) { var n = CARD3 && $('#r19covn', CARD3.wrap); if (n) { n.textContent = v || ' '; CARD3.name = v; log('card3:name'); } var hd = CARD3 && CARD3.el && $('[data-w="holder"]', CARD3.el); if (hd && v) { hd.textContent = v; } }
  /* your name writes onto the cover letter by letter as the confirm step opens (reduced motion: at once) */
  function writeName(v) {
    if (!CARD3 || CARD3.name === v) { return; }
    if (calm) { cardName(v); return; }
    var k = 0, go = function () { if (!CARD3 || k > v.length) { return; } cardName(v.slice(0, k++)); wait(45, go); }; go();
  }
  /* the partner's card loads into its frame before the cover comes away (in the prototype, a short loading state) */
  function loadCard(then) {
    var f = TS && $('#r19pf', TS.sh.el), c = f && $('#r19pfc', f); if (!f) { then(); return; }
    f.classList.add('is-loading'); partnerCap(true); c.textContent = 'Getting your card…'; log('card3:loading');
    wait(calm ? 0 : 700, function () { f.classList.remove('is-loading'); partnerCap(false); log('card3:loaded'); then(); });
  }
  /* "Secured by our card partner" shows only once the frame holds their card */
  function partnerCap(on) { var c = TS && $('#r19pfcap', TS.sh.el); if (c) { c.hidden = !on; } }
  /* the check passes: the cover peels off (the locked peel, its haptic crescendo), under 1.2s */
  function peelCard(done) {
    if (!CARD3 || !CARD3.peel) { if (done) { done(); } return; }
    log('card3:peel'); log('hap:crescendo');
    if (TS && TS.sh) { TS.sh.el.classList.add('is-uncovered'); }
    CARD3.after = done || null;
    CARD3.peel.auto(0.62, function () { CARD3.done = true; log('card3:peeled'); });
  }
  /* the bank is linked: its row takes the header line, and a drop falls from under its initials into the frame's water, which rises a little */
  var DROP3 = null;
  function bankDrop(F, card) {
    if (!CARD3 || !TS || !F) { return; }
    var b = bankOf(U.bank), root = TS.sh.el, top = $('.r19-tsh__top', root), tt = $('#r19tst', root);
    var row = document.createElement('span'); row.className = 'r19-brow'; row.setAttribute('aria-hidden', 'true');
    row.innerHTML = '<span class="r19-bank__i r19-bank__i--s">' + b[2] + '</span><span>' + esc(b[1]) + ' •• ' + (U.acct || '4321') + '</span>';
    top.appendChild(row); log('card3:bankrow');
    var back = function () { if (calm) { row.remove(); tt.style.opacity = ''; return; } tween(0.22, function (u) { row.style.opacity = String(1 - u); tt.style.opacity = String(u); }, function () { row.remove(); tt.style.opacity = ''; }); };
    var go = function () {
      /* 19f: from under the bank's initials, a short fall into the frame's water */
      var ini = row.firstChild.getBoundingClientRect(), pr = root.getBoundingClientRect();
      var x = ini.left + ini.width / 2 - pr.left, fc = F.cv.getBoundingClientRect();
      DROP3 = { x: Math.round(x + pr.left), ix: Math.round(ini.left + ini.width / 2), from: Math.round(ini.bottom), to: Math.round(fc.top + F.sy(x + pr.left - fc.left)) };
      drip(root, x, ini.bottom - pr.top + 1, function (xx) { var r = F.cv.getBoundingClientRect(); return { y: r.top - pr.top + F.sy(xx + pr.left - r.left), lx: xx + pr.left - r.left }; }, 8, '#5FAFD7',
        function (lx) {
          F.hit(lx, 0.8, 7); hap('splash'); log('card3:drop'); wait(calm ? 0 : 900, back);
          /* 19g: on Pool's card the drop arrives as the lighter on-its-way band, the Pool page's own (sky 2 over the settled water) */
          if (card) { var k = 0; F._b0 = F.lv; F.o.band = '#A9E4FF'; F.o.layer = function () { return { b: F._b0, k: k }; }; F.depth(F.tg + 12, 2.4); tween(calm ? 0 : 0.4, function (u) { k = u; }, function () { k = 1; log('card3:band'); }); }
          else { F.depth(F.tg + 3, 0.8); }
        });
    };
    if (calm) { tt.style.opacity = '0'; go(); return; }
    row.style.opacity = '0';
    tween(0.22, function (u) { row.style.opacity = String(u); tt.style.opacity = String(1 - u); }, function () { wait(200, go); });
  }
  /* R13's teardrop (a bead swells under where it starts, necks, lets go as a tear with a small satellite, falls under gravity), drawn on a
     canvas over root; surfAt(x) gives the water's surface under x in root's points ({ y, lx }), land(lx) runs when it meets it */
  function drip(root, x, top, surfAt, R, col, land) {
    if (calm) { land(surfAt(x).lx); return; }
    var cv = document.createElement('canvas'), pr = root.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.className = 'r19-fx'; cv.setAttribute('aria-hidden', 'true'); cv.width = Math.round(pr.width * dpr); cv.height = Math.round(pr.height * dpr); root.appendChild(cv);
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var t = 0, tf = 0, phase = 0, y = 0, vy = 0, sat = null, G = 1900;
    KT.anim(function (dt) {
      if (!cv.isConnected) { return false; }
      t += dt; g.clearRect(0, 0, pr.width, pr.height); g.fillStyle = col;
      var su = surfAt(x);
      if (phase === 0) {
        var k = Math.min(1, t / 0.55), r = R * (0.3 + 0.7 * (1 - Math.pow(1 - k, 2))), sag = t > 0.5 ? (t - 0.5) * 70 : 0, neck = Math.max(0, 4.4 * (1 - Math.max(0, t - 0.5) / 0.18));
        var cy = top + r * 0.95 + sag + 1;
        g.beginPath(); g.moveTo(x - neck - (neck > 0 ? r * 0.22 : 0), top);
        g.bezierCurveTo(x - neck, cy - r * 0.8, x - r, cy - r * 0.7, x - r, cy);
        g.arc(x, cy, r, Math.PI, 0, true);
        g.bezierCurveTo(x + r, cy - r * 0.7, x + neck, cy - r * 0.8, x + neck + (neck > 0 ? r * 0.22 : 0), top);
        g.closePath(); g.fill();
        if (t >= 0.68) { phase = 1; y = cy; vy = 60; KT.tick(); sat = { y: top + 2, vy: 0, r: Math.max(1.4, R * 0.17) }; }
        return true;
      }
      tf += dt; vy += G * dt; y += vy * dt;
      var L = R * (1.25 * Math.exp(-tf * 7) + 0.18 + Math.min(0.35, vy / 2400)), tip = y - R - L;
      g.beginPath(); g.moveTo(x, tip);
      g.bezierCurveTo(x + R * 0.16, tip + L * 0.6, x + R, y - R * 0.95, x + R, y);
      g.arc(x, y, R, 0, Math.PI);
      g.bezierCurveTo(x - R, y - R * 0.95, x - R * 0.16, tip + L * 0.6, x, tip);
      g.closePath(); g.fill();
      if (sat) { sat.vy += G * dt * 0.93; sat.y += sat.vy * dt; if (sat.y < y - R * 2.2) { g.beginPath(); g.arc(x, sat.y, sat.r, 0, 2 * Math.PI); g.fill(); } else { sat = null; } }
      if (y + R * 0.4 >= su.y) { cv.remove(); land(su.lx); return false; }
      return true;
    });
  }

  /* =====================================================================================================================================
     The flow: what comes next
     ===================================================================================================================================== */
  function next(from) {
    var P = OBL; if (!P) { return; }
    hap('tap');
    if (from === 'welcome') { P.push('phone'); return; }
    if (from === 'phone') { P.push('code'); return; }
    if (from === 'code') { if (U.returning) { faceIdIn(); return; } P.push('name'); return; }
    if (from === 'name') { P.push('email'); return; }
    if (from === 'email') { P.push('face'); return; }
    if (from === 'face') { if (!U.handle) { U.handle = handleFrom(); } P.push('at'); return; }
    if (from === 'at') { P.push('bday'); return; }
    if (from === 'bday') { if (U.path === 'invited') { if (OB === '1') { CTX = { kind: 'signup' }; P.push('why'); } else { finishInvited(); } } else if (BOOT.ask) { P.push('ask'); } else { afterAsk(); } return; }
  }
  function tnext(from) {
    var P = TFLOW(); if (!P) { return; }
    if (from === 'why') { P.push('details'); return; }
    if (from === 'details') { P.push('check'); return; }
    if (from === 'check') { P.push('bank', null, 'replace'); return; }
    if (from === 'handoff') { openBankSheet(); return; }
    if (from === 'account') { P.push('linked'); return; }
    if (from === 'linked') {
      U.trusted = true; log('trust:done');
      U.checked = true;
      if (!CTX || CTX.kind === 'signup') { if (U.path === 'invited') { finishInvited(); } else { finishSolo(); } return; }
      if (CTX.kind === 'card') { closeTrust(); return; }
      if (CTX.kind === 'start') { closeTrust(function () { R18.startPool(); }); return; }
      P.push('add'); return;
    }
  }
  /* the end of sign-up */
  /* 19j: sign-up on your own ends on Home: its slot, "Start a Pool" (New Pool opens blank from it); no pre-filled New Pool, no Discover detour */
  function finishSolo() {
    log('signup:done:' + (U.share.join('+') || '-'));
    goFresh([]);
    closeLayer(function () { log('dest:home'); });
  }
  /* the invite welcome was the yes, so the last sign-up screen's Continue is the cannonball: your face leaves the button, the sign-up fades
     and Kayla's Pool rises behind it, the face arcs into the water (R18e's Jump in, its splash, crown, jet and sound) */
  function finishInvited(btn) {
    log('signup:done:invited');
    NOTIF.prov = true; log('notif:provisional'); /* 19j: from the moment you join, Pool's notifications arrive quietly (iOS provisional) */
    goFresh([]);
    var P = TFLOW() || OBL, b = btn || (P && P.cur() && $('#r19go', P.cur().el));
    if (TS) { var T0 = TS.sh; TS = null; R15K().closeSheet(T0, null, true); }
    if (b && R18.jumpIn) { R18.jumpIn(b, { close: function () { closeLayer(); } }); log('dest:jump'); return; }
    closeLayer(function () { wait(calm ? 0 : 200, function () { R18.invite(); log('dest:invite'); }); });
  }
  function faceIdIn() {
    var el = OBL.cur().el, o = document.createElement('div'); o.className = 'r19-fidhud'; o.innerHTML = '<span class="r19-fid__g">' + gl('faceid') + '</span><p>Face ID</p>'; el.appendChild(o); log('return:faceid');
    wait(calm ? 0 : 900, function () { o.classList.add('is-ok'); $('.r19-fid__g', o).innerHTML = gl('check'); hap('success'); wait(calm ? 0 : 500, function () { closeLayer(function () { window.P8.go('home'); log('return:home'); }); }); });
  }
  /* a new person's Wallet: only the Pools they're in (the joined one, or the one they start); option 3 adds "Your card", covered */
  var KEEP = null;
  function goFresh(ids) {
    if (!init() || FRESH === 'on') { return; }
    FRESH = 'on'; KEEP = D.pools.slice();
    D.pools.splice(0, D.pools.length); ids.forEach(function (id) { var p = KEEP.filter(function (x) { return x.id === id; })[0]; if (p) { D.pools.push(p); } });
    S.front = D.pools.length ? D.pools[0].id : null;
    D.moments.splice(0, D.moments.length);
    html.classList.add('r19-fresh'); renderHomeNow(); log('fresh');
  }
  function renderHomeNow() { if (S.screen === 'home' || !S.screen) { X.renderHome(); } decorateHome(); }

  /* =====================================================================================================================================
     The first add's gate (options 2 and 3): Add my $50, the +, New Pool's own start amount
     ===================================================================================================================================== */
  function gate(kind) {
    if (!init() || U.trusted || OB === '1' || FRESH !== 'on') { return false; } /* only a new person's first add; people with Pools already are set up */
    if (kind === 'mine') { openTrust({ kind: 'mine', pid: 'cabin', amt: R18.MP.amt }); return true; }
    if (kind === 'start') { var NP = R18.npState(); openTrust({ kind: 'start', pid: null, amt: NP && NP.m ? NP.m.start : 50, name: NP ? NP.name : '' }); return true; }
    return false;
  }
  /* the add sheet (R18's "Add to Cabin weekend") once the bank is in: the bank line and the timeline */
  function mineBank() { return U.trusted ? bankLine() + explain() : ''; }
  function mineAuto() { return U.trusted ? autoHTML() : null; }
  function doAdd() {
    if (!CTX) { return; }
    if (CTX.kind === 'mine' && TS) { var M = R18.MP; M.sheet = TS.sh; TS = null; CARD3 = null; R18.addMine(); afterFirstAdd(); return; }
    if (CTX.kind === 'plus') { closeTrust(function () { var g = $('#amtgo'); if (g) { PLUSOK = true; g.click(); } }); return; }
  }
  var PLUSOK = false;
  function afterFirstAdd() { if (FID.after) { return; } FID.after = true; log('add:first'); wait(calm ? 300 : 2600, askFaceId); }

  /* =====================================================================================================================================
     Home for a new person, You's path from step 1
     ===================================================================================================================================== */
  function decorateHome() {
    var s = sec('home'); if (!s || s.hidden || FRESH !== 'on') { return; }
    var st = $('#stack', s);
    if (!D.pools.length) {
      if ($('.r19-empty', s)) { return; }
      var pg = $('.k-page', s); if (!pg) { return; }
      var inv = U.path === 'invited';
      /* a card-shaped slot in sky 2 where the first card will land; the words and the one sun inside it (a card belongs to a Pool, so
         option 3 shows no card here) */
      pg.innerHTML = '<div class="p8-head"><h1 class="k-title">Pools</h1><button class="k-ibtn p8-ibtn" data-t="newPool" aria-label="New Pool">' + K.icon('newpool') + '</button></div>' +
        '<div class="r19-empty"><div class="r19-slot">' + (inv ? '<h2 class="r19-empty__h">Kayla’s Pool shows up here</h2><p class="r19-sub">Once you jump in, Cabin weekend lives here.</p>' :
        '<h2 class="r19-empty__h">Your first Pool goes here</h2><p class="r19-sub">' + esc(shareLine()) + '</p><button type="button" class="r17-sun r19-sun r19-empty__go" data-t="newPool">Start a Pool</button>') + '</div></div>';
      placeSlot(s);
      return;
    }
    /* a new person has no "Just now" yet: the section waits for their first friends' moments */
    var jn = $('#p11jn', s); if (jn && !jn.children.length) { jn.hidden = true; jn.style.display = 'none'; var sh = jn.previousElementSibling; if (sh && sh.classList.contains('k-sec')) { sh.hidden = true; sh.style.display = 'none'; } } /* .k-sec is display:flex, which beats [hidden] */
    /* 19e: your card exists once the check has passed and you're in a Pool (every option): a back-card strip in the partner's standard look with
       your card's row ("$0 to spend now · $50 ready Sun, Dec 27"); before the check, option 3 shows only Pool's cover of it */
    var kind = U.trusted ? 'pc' : OB === '3' ? 'cov' : '';
    var have = st && $('.r19-yc', st);
    if (have && have.getAttribute('data-k') !== kind) { have.remove(); have = null; var w0 = $('.p10-wallet', st); if (w0) { w0.style.setProperty('--n', String(Math.max(0, (+getComputedStyle(w0).getPropertyValue('--n') || 1) - 1))); $$('.p10-wcard:not(.p10-wfront)', w0).forEach(function (c) { c.style.setProperty('--i', String(Math.max(0, +c.style.getPropertyValue('--i') - 1))); }); } }
    if (kind && st && !have) {
      var w = $('.p10-wallet', st); if (!w) { return; }
      var n = +getComputedStyle(w).getPropertyValue('--n') || 0;
      w.style.setProperty('--n', String(n + 1)); $$('.p10-wcard:not(.p10-wfront)', w).forEach(function (c) { c.style.setProperty('--i', String(+c.style.getPropertyValue('--i') + 1)); });
      w.insertAdjacentHTML('afterbegin', yourCardHTML(kind));
    }
    if (kind === 'pc') { var ln = st && $('.r19-yc__s', st), txt = stripLine(); if (ln && ln.textContent !== txt) { ln.textContent = txt; } }
    /* 19f: the new Home's examples get one "Example", in its top row */
    var hd = $('.p8-head', s); if (hd && !$('.r19-hex', hd)) { var ib = $('.p8-ibtn', hd); var ex = document.createElement('span'); ex.className = 'r19-ex r19-hex'; ex.textContent = 'Example'; if (ib) { hd.insertBefore(ex, ib); } else { hd.appendChild(ex); } }
  }
  /* your card's row: what it can spend now and when the money on its way is ready */
  /* 19f: it says why: the card works once your own add clears (until then the row never says "$0"), then what it can spend */
  function cardRow() { var pd = S.pend.cabin || 0; return pd > 0 ? 'Works once your ' + money(pd) + ' clears · ' + READY() : PSET.done ? money(PSET.amt || 50) + ' to spend' : 'Add money to start spending'; }
  function stripLine() { var pd = S.pend.cabin || 0; return pd > 0 ? ' · works ' + READY() : PSET.done ? ' · ' + money(PSET.amt || 50) + ' to spend' : ' · add money to start'; }
  /* option 3, once you're in a Pool: "Your card" is a back card in the Wallet, its top strip (58pt) showing in the Pool's colour, with a
     quiet "Get your card" on it (no white slab, no pill) */
  /* 19c anchored the slot low (the sun's centre about 60% down). 19k (FIXES-19k 7): it sits right under "Pools", where the first card lands,
     not under about 300pt of empty sky; the tab bar's + stays the low way to start one */
  function placeSlot(s) { var sl = $('.r19-slot', s); if (sl) { sl.style.marginTop = ''; } }
  function yourCardHTML(kind) {
    if (kind === 'pc') {
      /* one line, no mark (19f): "Your card •• 4417 · works Wed, Dec 30"; the strip opens your card in the partner's frame */
      return '<div class="p10-wcard r19-yc r19-yc--pc" data-k="pc" style="--i:0;z-index:1"><button type="button" class="r19-yc__b" data-r19="cardsheet">' + thumbHTML() + '<b>Your card •• 4417</b><span class="r19-yc__s">' + esc(stripLine()) + '</span></button></div>';
    }
    /* 19f: in the Pool's sky, the colour of its frame on the trust sheet (no photo) */
    return '<div class="p10-wcard r19-yc r19-yc--cov" data-k="cov" style="--i:0;z-index:1"><span class="r19-yc__t"><b>Your card</b><span>Ready after the check</span></span>' +
      '<button type="button" class="r18-textbtn r19-yc__go" data-r19="getcard">Get your card</button></div>';
  }
  /* 19f: your card, from Home's strip or the Pool page's card button: a sheet with the partner's frame (white, a hairline): their card, Show
     card details and Add to Apple Wallet inside it, "Secured by our card partner" at its foot; the row above says when it works */
  var CSH = null;
  function openCardSheet() {
    var K15 = R15K(); if (!K15) { return; } if (K15.top()) { K15.closeSheet(K15.top(), null, true); }
    var p = D.pool('cabin');
    /* 19h: R15's locked card layout (its own screen is built for Friday dinners: its photo, balance, six cardholders and spends): the top
       row with Details and Freeze at the right, one card, its line, Wallet while it isn't added, the sun "Tap to pay" */
    var SH = K15.openSheet({ cls: 'r15-sheet--fit r18-sheet r19-csh', page: under(), labelledby: 'r19csht', html:
      '<div class="r15-top r15-top--o2 r19-ctop"><button type="button" class="r15-circ" data-r19="cshx" aria-label="Close">' + gl('close') + '</button><h1 class="r15-title" id="r19csht" tabindex="-1">Card</h1>' +
      '<div class="r15-ctls"><button type="button" class="r15-ctl" data-r19="details" aria-pressed="false" aria-label="Show card details"><span class="r15-circ">' + gl('eye') + '</span><span class="r15-ctl__l">Details</span></button>' +
      '<button type="button" class="r15-ctl" data-r19="freeze" aria-pressed="false" aria-label="Freeze card"><span class="r15-circ">' + gl('snow') + '</span><span class="r15-ctl__l">Freeze</span></button></div></div>' +
      '<div class="r18-sbody r19-cshb"><div class="r19-cw r19-cw--sh" id="r19csw"></div><p class="r19-cst" id="r19cshs">' + esc(cardRow()) + '</p><p class="r19-cex">Your card for ' + esc(p ? p.name : 'Cabin weekend') + ' · Example</p>' +
      '<div class="r19-pf__acts"><p class="r19-sec" hidden>' + gl('lock', 'r19-pf__i') + '<span>Secured by our card partner</span></p><p class="r19-dfx" hidden>Example · these three fields are the card partner’s secure frames</p>' +
      (U.inWallet ? addedHTML() : '<p class="r19-wline">To tap to pay in stores, add it to Apple Wallet. There it shows our card partner’s design for now.</p>') + '</div></div>' +
      /* 19i: until it's in Wallet, Apple's button is the main action (an iPhone app taps to pay only through Apple Pay); then Tap to pay */
      '<div class="r15-dock r19-cdock">' + (U.inWallet ? '<button type="button" class="r15-sun" data-r19="pay">Tap to pay</button>' : walletBtn('r19-apb--dock')) + '</div>' });
    cardFace($('#r19csw', SH.el), 350);
    K15.riseSheet(SH); CSH = SH; hap('tap'); log('cardsheet:open');
    if (WSTEP && WPAGES[WSTEP]) { var ws = WSTEP; WSTEP = ''; wait(calm ? 0 : 500, function () { wGo(ws); }); }
  }

  /* You: the locked R16 path (DESIGN.md's path-node): plain circles on one thin line, step 1 at the bottom, the water filling it from the
     bottom up to the gutter under the next step. Reached: 28 ink with a white check; next: a 44 ring; ahead: a 28 outline. No icons; the drop
     is motion only (it falls from the next ring into the water when You opens) */
  var PATHS = { solo: [['On Pool', 'Done'], ['Start your first Pool', 'Next'], ['Your first moment', ''], ['A week together', 'A new look for your card']],
                invited: [['On Pool', 'Done'], ['Jumped in', 'Done'], ['Say hi', 'Next'], ['Your first moment', ''], ['A week together', 'A new look for your card']] };
  var PROW = 64;
  function decorateYou() {
    var s = sec('you'); if (!s || s.hidden || FRESH !== 'on' || $('.r19-you', s)) { return; }
    var list = U.path === 'invited' ? PATHS.invited : PATHS.solo, n = list.length, done = U.path === 'invited' ? 2 : 1;
    var face = U.face || D.people.you.face;
    /* rows top to bottom: the last step first, step 1 at the bottom */
    var rows = list.map(function (p, i) { return { t: p[0], l: p[1], st: i < done ? 'done' : i === done ? 'next' : 'ahead' }; }).reverse();
    var surf = (n - done) * PROW + PROW / 2 - 26, H = n * PROW;
    s.innerHTML = '<div class="r19-you"><div class="r19-you__in"><h1 class="k-title">You</h1>' +
      '<div class="r19-me"><img src="' + face + '" alt=""><span><b>' + esc(fullName()) + '</b><span>' + esc(U.handle || '@jordan.lee') + ' · Example</span></span></div>' +
      '<ul class="r19-yrows">' + '<li><button type="button" class="r19-yrow" data-r19="team">' + teamTile('r19-yrow__i') + '<span class="r19-yrow__t"><b>Chat with the Pool team</b><span>Hussam and the team see every message</span></span>' + gl('chev', 'r19-chev') + '</button></li>' +
        (U.path === 'invited' ? '' : '<li><button type="button" class="r19-yrow" data-r19="shareedit"><span class="r19-yrow__g">' + gl('team') + '</span><span class="r19-yrow__t"><b>What you share money for</b><span>' + esc(U.share.length ? SHARE.filter(function (x) { return U.share.indexOf(x[0]) >= 0; }).map(function (x) { return x[1]; }).join(', ') : 'Nothing picked yet') + '</span></span>' + gl('chev', 'r19-chev') + '</button></li>') + '</ul>' +
      '<div class="r19-ph"><h2 class="r19-ph__h">Your path</h2><span class="r19-ph__n">' + done + ' of ' + n + '</span></div><p class="r19-sub">Moments with your Pools fill it. Droplets have no cash value.</p>' +
      '<div class="r19-path" id="r19path" style="--rows:' + n + ';--surf:' + surf + 'px"><div class="r19-psea" id="r19psea" aria-hidden="true"></div>' +
      '<span class="r19-pline" aria-hidden="true"></span><span class="r19-pline r19-pline--in" aria-hidden="true" style="top:' + ((n - done) * PROW + PROW / 2) + 'px;height:' + ((done - 1) * PROW) + 'px"></span>' +
      '<ol class="r19-prows">' + rows.map(function (r) { return '<li class="is-' + r.st + '"><span class="r19-pn" aria-hidden="true">' + (r.st === 'done' ? gl('check') : '') + '</span><span class="r19-path__t"><b>' + r.t + '</b>' + (r.l ? '<span>' + r.l + '</span>' : '') + '</span></li>'; }).join('') + '</ol></div>' +
      '</div></div>';
    log('you:path:' + done);
    var sea = $('#r19psea', s), ring = $('.r19-prows li.is-next .r19-pn', s);
    wait(0, function () {
      if (!sea.isConnected) { return; }
      var F = KT.Fluid(sea, { cls: 'r19-fl', color: '#A9E4FF', deep: '#94D6F4', line: 'rgba(255,255,255,.75)', lineW: 1.4, c: 300, damp: 0.6, tiltK: 0.35, depth: (sea.offsetHeight || 200) - 12, swell: 2.6, swellS: 0.4 });
      sea._F = F;
      if (calm || !ring) { return; }
      wait(500, function () {
        var root = $('.r19-path', s), pr = root.getBoundingClientRect(), rr = ring.getBoundingClientRect();
        drip(root, rr.left + rr.width / 2 - pr.left, rr.bottom - pr.top - 2, function (x) { var r = F.cv.getBoundingClientRect(); return { y: r.top - pr.top + F.sy(x + pr.left - r.left), lx: x + pr.left - r.left }; }, 7, '#86CBEB',
          function (lx) { F.hit(lx, 1, 7); hap('splash'); log('you:drop'); });
      });
    });
  }

  /* =====================================================================================================================================
     Taps
     ===================================================================================================================================== */
  window.addEventListener('click', function (e) {
    if (!e.target.closest || !init()) { return; }
    if (e.target.closest('#r9p, #r9h')) { return; }
    /* the first add from the +: the trust moment before the review, the amount kept (options 2 and 3) */
    var rv = e.target.closest('#s-amount [data-review]');
    if (rv && !U.trusted && OB !== '1' && !PLUSOK && FRESH === 'on') { e.preventDefault(); e.stopImmediatePropagation(); openTrust({ kind: 'plus', pid: S.add && S.add.pid, amt: S.add ? Number(S.add.amt) : 0 }); return; }
    if (rv && PLUSOK) { PLUSOK = false; wait(1800, function () {}); }
    var pcb = FRESH === 'on' && e.target.closest('#s-pool [data-t="card"]');
    if (pcb && D.pools.length) { e.preventDefault(); e.stopImmediatePropagation(); if (U.trusted) { openCardSheet(); } else if (OB !== '1') { openTrust({ kind: 'card', pid: 'cabin' }); } return; }
    var t = e.target.closest('[data-r19]'); if (!t) { return; }
    if (t.tagName === 'INPUT') { return; }
    e.preventDefault(); e.stopImmediatePropagation();
    act(t.getAttribute('data-r19'), t);
  }, true);
  function act(k, t) {
    log('tap:' + k);
    var P = OBL, cur = P && P.cur(), el = cur && cur.el;
    if (k === 'back') { hap('tap'); if (P) { P.back(); } return; }
    if (k === 'start') { hap('tap'); next('welcome'); return; }
    if (k === 'signin') { hap('tap'); U.returning = true; P.push('phone'); return; }
    if (k === 'sendcode') { if (U.phone.length === 10) { next('phone'); } return; }
    if (k === 'checkcode') { checkCode(el); return; }
    if (k === 'resend') { hap('tap'); log('code:resend'); countdown(el, 30); return; }
    if (k === 'cont') { if (t.disabled) { return; } var n = cur.name; next(n); return; }
    if (k === 'camera') { openCamera(); return; }
    if (k === 'camx') { var cm = $('.r19-cam'); if (cm) { cm.remove(); } return; }
    if (k === 'shoot') { var cm2 = $('.r19-cam'); hap('tap'); if (cm2) { cm2.classList.add('is-shot'); wait(calm ? 0 : 160, function () { cm2.remove(); setFace(FACE2X); }); } return; }
    if (k === 'pickphoto') { hap('tap'); openPicker(); return; }
    if (k === 'pkx') { if (PICK) { R15K().closeSheet(PICK); PICK = null; } return; }
    if (k === 'pickone') { var src = t.getAttribute('data-src'); hap('tap'); if (PICK) { R15K().closeSheet(PICK, function () { setFace(src); }); PICK = null; } else { setFace(src); } return; }
    if (k === 'later') { hap('tap'); log('face:later'); next('face'); return; }
    if (k === 'terms' || k === 'privacy') { hap('tap'); toast('Example · ' + (k === 'terms' ? 'Terms' : 'Privacy') + ' open here'); return; }
    if (k === 'usehandle') { var i = $('#r19at', el); i.value = t.textContent; i.dispatchEvent(new Event('input')); hap('tick'); return; }
    if (k === 'share') { var sk = t.getAttribute('data-k'), on = U.share.indexOf(sk) < 0; if (on) { U.share.push(sk); } else { U.share.splice(U.share.indexOf(sk), 1); } t.setAttribute('aria-checked', String(on)); hap('tick'); log('share:' + sk + ':' + on);
      var ag = $('#r19go', el); if (ag) { ag.disabled = !U.share.length; } return; }
    if (k === 'askgo') { if (t.disabled) { return; } hap('tap'); log('ask:' + U.share.join('+')); afterAsk(); return; }
    if (k === 'askskip') { hap('tap'); log('ask:skip'); afterAsk(); return; }
    /* the trust steps */
    var TP = TFLOW(), tc = TP && TP.cur();
    if (k === 'tnext') { if (t.disabled) { return; } hap('tap'); tnext(tc.name); return; }
    if (k === 'tlead') { hap('tap'); if (t._bk && TP) { TP.back(); } else { closeTrust(); } return; }
    if (k === 'addr') { var a = $('#r19addr', tc.el); a.value = t.getAttribute('data-a'); U.addr = a.value; $('#r19ac', tc.el).hidden = true; hap('tick'); var g = $('#r19go', tc.el); if (g) { g.disabled = false; } return; }
    /* 19e: Edit on a confirmed row turns its value into a field (Done puts it back); on the mismatch page it turns on Check again */
    if (k === 'cedit') { editRow(t, tc.el); return; }
    if (k === 'cdone') { doneRow(t, tc.el); return; }
    if (k === 'fixit') { var eb = $('[data-r19="cedit"]', tc.el); if (eb) { editRow(eb, tc.el); } return; }
    if (k === 'recheck') { if (t.disabled) { return; } hap('tap'); U.idvDone = true; log('idv:recheck'); TP.push('check', null, 'replace'); return; }
    if (k === 'alt') { hap('tap'); var ak = t.getAttribute('data-k'); log('idv:alt:' + ak); TP.push(ak); return; }
    if (k === 'ssngo') { if (t.disabled) { return; } hap('tap'); U.idvDone = true; log('idv:ssn'); TP.push('check', null, 'replace'); return; }
    if (k === 'pzgo') { hap('tap'); log('idv:widget:go'); var zin = $('#r19pzin', tc.el); if (zin) { zin.classList.add('is-busy'); zin.innerHTML = '<p class="r19-pz__h">Checking…</p>'; } wait(calm ? 0 : 900, function () { U.idvDone = true; log('idv:widget:done'); var P2 = TFLOW(); if (P2) { P2.push('check', null, 'replace'); } }); return; }
    if (k === 'details') { showDetails(t, !t._on); return; }
    if (k === 'eye') { var s2 = $('#r19ssn', tc.el), on = s2.type === 'password'; s2.type = on ? 'text' : 'password'; if (s2._fmt) { s2._fmt(); } t.setAttribute('aria-pressed', String(on)); t.setAttribute('aria-label', on ? 'Hide the numbers' : 'Show the numbers'); t.innerHTML = gl(on ? 'eyeoff' : 'eye'); return; }
    if (k === 'bankpick') { U.bank = t.getAttribute('data-b'); hap('tap'); TP.push('handoff'); return; }
    if (k === 'manual') { hap('tap'); toast('Example · confirming an account number takes 1–2 business days'); return; }
    if (k === 'bankin') { hap('tap'); openBankSheet(); return; }
    if (k === 'banksign') { hap('tap'); log('bank:signed'); if (BSH) { R15K().closeSheet(BSH, function () { TFLOW().push('account'); }); BSH = null; } return; }
    if (k === 'bankx') { if (BSH) { R15K().closeSheet(BSH); BSH = null; } return; }
    if (k === 'acct') { $$('.r19-acct', tc.el).forEach(function (b) { b.setAttribute('aria-checked', String(b === t)); }); U.acct = t.getAttribute('data-a'); hap('tick'); return; }
    if (k === 'wallet') { startWallet(); return; }
    if (k === 'freeze') { var fz = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', String(fz)); t.setAttribute('aria-label', fz ? 'Unfreeze card' : 'Freeze card'); var fl = $('.r15-ctl__l', t); if (fl) { fl.textContent = fz ? 'Frozen' : 'Freeze'; }
      var cw = CSH && $('.r19-cw', CSH.el); if (cw) { cw.classList.toggle('is-frozen', fz); } var pb = CSH && $('[data-r19="pay"]', CSH.el); if (pb) { pb.textContent = fz ? 'Unfreeze to pay' : 'Tap to pay'; } hap(fz ? 'success' : 'tap'); log('freeze:' + fz); return; }
    if (k === 'pay') { if (t.textContent === 'Unfreeze to pay') { hap('tap'); var fb = CSH && $('[data-r19="freeze"]', CSH.el); if (fb) { act('freeze', fb); } return; } payNow(); return; }
    if (k === 'doadd') { hap('tap'); doAdd(); return; }
    if (k === 'leave') { hap('tap'); if (TS) { closeTrust(); } else if (OBL) { if (U.path === 'invited') { finishInvited(); } else { finishSolo(); } } return; }
    if (k === 'team' || k === 'person') { hap('tap'); openTeam(); return; }
    if (k === 'personx' || k === 'teamx') { var t2 = R15K().top(); if (t2) { R15K().closeSheet(t2); } TEAM.sh = null; return; }
    if (k === 'teamsend') { teamSend(); return; }
    if (k === 'shareedit') { hap('tap'); U.fromYou = true; openLayer('ask'); return; }
    if (k === 'getcard') { hap('tap'); openTrust({ kind: 'card', pid: S.front || 'cabin' }); return; }
    if (k === 'cardsheet') { openCardSheet(); return; }
    if (k === 'cshx') { if (CSH) { R15K().closeSheet(CSH); CSH = null; } return; }
    /* the soft ask and Face ID */
    if (k === 'notifon') { hap('tap'); log('softask:on'); var A = ASK; ASK = null; R15K().closeSheet(A, function () { systemAlert(); }); return; }
    if (k === 'notifno') { hap('tap'); log('softask:no'); var A2 = ASK; ASK = null; R15K().closeSheet(A2); return; }
    if (k === 'sysyes' || k === 'sysno') { var sy = $('.r19-sys'); if (sy) { sy.remove(); } log('softask:' + k); return; }
    if (k === 'fidon') { var g2 = $('#r19fidg'); hap('success'); log('faceid:on'); if (g2) { g2.classList.add('is-ok'); g2.innerHTML = gl('check'); } wait(calm ? 0 : 700, function () { if (FIDSH) { R15K().closeSheet(FIDSH); FIDSH = null; } }); return; }
    if (k === 'fidno') { hap('tap'); log('faceid:no'); if (FIDSH) { R15K().closeSheet(FIDSH); FIDSH = null; } return; }
    if (k === 'cc') { hap('tap'); return; }
  }
  function toast(m) { if (R18.toast) { R18.toast(m); } }
  function editRow(t, root) {
    var li = t.closest('li'), f = t.getAttribute('data-f'), v = $('.r19-conf__v', li); if (!li || !v) { return; }
    var val = v.textContent, id = f === 'name' ? 'r19legal' : 'r19e-' + f;
    v.outerHTML = '<label class="r18-field r19-field r19-conf__in"><input id="' + id + '" type="' + (f === 'email' ? 'email' : 'text') + '" value="' + esc(val) + '" aria-label="' + esc($('.r19-conf__l', li).textContent) + '"' + (f === 'addr' ? ' autocomplete="street-address"' : f === 'name' ? ' autocomplete="name"' : '') + '></label>';
    t.textContent = 'Done'; t.setAttribute('data-r19', 'cdone'); hap('tap'); log('edit:' + f);
    var i = $('input', li), g = $('#r19go', root), v0 = val;
    /* the mismatch page (19f): once you edit, the sun becomes "Check again", off until the field holds a whole address (street, city, state,
       ZIP) or a first and last name, and something changed */
    if (g && g.getAttribute('data-r19') === 'fixit') { g.textContent = 'Check again'; g.setAttribute('data-r19', 'recheck'); g.disabled = true; }
    i.addEventListener('input', function () {
      var nv = i.value.trim();
      if (f === 'name') { var parts = nv.split(/\s+/); U.first = parts.shift() || ''; U.last = parts.join(' '); cardName(nv); }
      if (f === 'email') { U.email = nv; }
      if (f === 'addr') { U.addr = nv; }
      if (g && g.getAttribute('data-r19') === 'recheck') { g.disabled = !whole(f, nv) || nv === v0; }
    });
    /* the value stays (the caret at its end), so a first keystroke never clears it */
    if (!still) { i.focus({ preventScroll: true }); var L0 = i.value.length; try { i.setSelectionRange(L0, L0); } catch (e) {} }
  }
  function whole(f, v) { return f === 'addr' ? /^\d+\s+\S[^,]*,\s*[^,]+,\s*[A-Za-z]{2}\s+\d{5}(-\d{4})?$/.test(v) : f === 'name' ? /^\S+\s+\S+/.test(v) : !!v; }
  function doneRow(t, root) {
    var li = t.closest('li'), i = li && $('input', li); if (!i) { return; }
    $('.r19-conf__in', li).outerHTML = '<b class="r19-conf__v">' + esc(i.value.trim()) + '</b>';
    t.textContent = 'Edit'; t.setAttribute('data-r19', 'cedit'); hap('tap');
  }
  function typeInto(i, text, per, done) {
    var k = 0, step = function () { if (k >= text.length || !i.isConnected) { if (done) { done(); } return; } i.value = (i.value || '') + text[k++]; i.dispatchEvent(new Event('input', { bubbles: true })); wait(per, step); };
    if (calm) { i.value = ''; for (var j = 0; j < text.length; j++) { i.value += text[j]; i.dispatchEvent(new Event('input', { bubbles: true })); } if (done) { done(); } return; }
    step();
  }

  /* =====================================================================================================================================
     The app's hooks: watch R18's log for the first useful moments (the soft ask) and the first add (Face ID); decorate screens
     ===================================================================================================================================== */
  var seen = 0;
  function watch() {
    var fk = 0;
    KT.anim(function () {
      if (++fk % 6 === 0) { paintPend(); }
      var L = R18.log || []; if (!L.length) { return true; }
      for (var i = Math.max(0, L.length - 40); i < L.length; i++) {
        var e = L[i]; if (!e || e._r19) { continue; } e._r19 = 1; var k = e[0];
        if (k === 'mine:offer' && FRESH === 'on') { wait(calm ? 200 : 1600, function () { softAsk('joined'); }); }
        if (k === 'wallet:flip' && FRESH === 'on') { wait(calm ? 300 : 2600, function () { softAsk('made'); }); }
        if (k === 'mine:landed' && !FID.asked && U.trusted) { afterFirstAdd(); }
        if (k === 'jump:line' && FRESH === 'on') { enterCabin(); }
        /* Add automatically on the trust sheet's add: R18 flips MP.auto (its own sheet isn't open), the switch here follows and the schedule slides in */
        if (/^mine:auto:/.test(k)) { var sw = document.querySelector('.r19-tsh [data-r18="mineauto"]'); if (sw) { sw.setAttribute('aria-checked', String(R18.MP.auto)); log('auto:' + R18.MP.auto); } }
      }
      return true;
    });
  }
  /* jumping in puts Cabin weekend in a new person's Wallet */
  function enterCabin() { if (!D.pools.filter(function (p) { return p.id === 'cabin'; }).length) { var p = D.pool && KEEP && KEEP.filter(function (x) { return x.id === 'cabin'; })[0]; if (p) { D.pools.unshift(p); } } S.front = 'cabin'; }
  function decorate() { if (!init()) { return; } decorateHome(); decorateYou(); paintPin(); }

  /* =====================================================================================================================================
     19e · money on its way: ACH from your bank is held 5 days before it's spendable. The Pool page's big number is what's ready to spend, the
     line under it "+$50 on its way · ready Sun"; the water shows it as R14's lighter layer on top of the settled water (same surface, same
     tilt); Home's tile says "+$50 on its way"; the moment says "You added $50 · ready to spend Sun"; your card's row "$0 to spend now · $50
     ready Sun, Dec 27". When it settles the layer deepens into the water, with one soft drop sound and a light haptic (&settle=1: settled)
     ===================================================================================================================================== */
  var PSET = { done: false, cline: null };
  function pendWord() { return FRESH === 'on' ? 'ready to spend ' + READYD() : null; }
  function paintPend() {
    if (FRESH !== 'on' || !S) { return; }
    var pd = S.pend.cabin || 0, ps = sec('pool');
    if (ps && !ps.hidden && S.pool === 'cabin') {
      /* 19f: the settled water keeps its colour; money on its way is only a lighter band (sky 2) on top of it */
      var bs = $('#bsea', ps); if (bs && bs._F && bs._F.o && bs._F.o.band !== '#A9E4FF') { bs._F.o.band = '#A9E4FF'; }
      var cl0 = $('.b-cline', ps), pl = $('#r19pend', ps);
      if (pd > 0 && cl0 && !pl) { PSET.cline = cl0.innerHTML; cl0.innerHTML = '<span class="r19-pend" id="r19pend">+' + money(pd) + ' on its way · ready ' + READYD() + '</span> · Example'; }
      if (!(pd > 0) && pl && cl0 && PSET.cline != null) { cl0.innerHTML = PSET.cline; }
      $$('.b-mb[data-m="cmine"] .r14-mb__c', ps).forEach(function (c) { var want = 'You added ' + money(50) + (pd > 0 ? ' · ready to spend ' + READYD() : '') + (R18.MP && R18.MP.auto ? ' · then ' + money(R18.CABIN.plan.each) + ' every week' : ''); if (c.textContent !== want) { c.textContent = want; } });
    }
    var hs = sec('home'); if (hs && !hs.hidden) { var ln = $('.r19-yc__s', hs), txt = stripLine(); if (ln && ln.textContent !== txt) { ln.textContent = txt; } }
    if (ps && !ps.hidden && U.trusted) { var cb = $('[data-t="card"]', ps), lab = 'Your card •• 4417 · ' + cardRow(); if (cb && cb.getAttribute('aria-label') !== lab) { cb.setAttribute('aria-label', lab); } }
    var cs = CSH && $('#r19cshs', CSH.el); if (cs && cs.textContent !== cardRow()) { cs.textContent = cardRow(); }
  }
  /* a deep link straight into the state: $50 of yours on its way in Cabin weekend (you've linked a bank and added it) */
  function addPending(amt) {
    U.trusted = true; U.checked = true; U.bank = U.bank || 'eb'; U.acct = U.acct || '4321';
    S.pend.cabin = (S.pend.cabin || 0) + amt;
    var m = { id: 'cmine', who: 'you', kind: 'add', amount: amt, pool: 'cabin', when: 'Just now', ago: 'Just now', photo: null, cap: null, note: '', react: [], pend: true };
    if (S.mine) { S.mine.unshift(m); }
    if (window.R13B && window.R13B.push) { window.R13B.push('cabin', { k: 'mine', m: m }, false); }
    log('pend:' + amt);
  }
  var AC = null;
  function plop() {
    try { if (!AC) { var A = window.AudioContext || window.webkitAudioContext; if (!A) { return; } AC = new A(); } if (AC.state === 'suspended') { AC.resume(); }
      var t = AC.currentTime + 0.01, g = AC.createGain(), o = AC.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(360, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.07);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.1, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.2);
    } catch (e) {}
  }
  function settle(quiet) {
    var pd = S.pend.cabin || 0; if (!(pd > 0)) { return; }
    S.bal.cabin = (S.bal.cabin || 0) + pd; S.pend.cabin = 0; PSET.done = true; PSET.amt = pd;
    (S.mine || []).forEach(function (m) { if (m.id === 'cmine') { m.pend = false; } });
    var ps = sec('pool'), pb = ps && $('#pbal', ps); if (pb) { pb.textContent = '$' + Number(S.bal.cabin).toLocaleString('en-US'); }
    paintPend();
    if (!quiet) { plop(); hap('tick'); }
    log('pend:settled');
  }

  /* =====================================================================================================================================
     Plays (the panel's Play it and the harness): each runs the real flow, typing and tapping as a person would
     ===================================================================================================================================== */
  function tapEl(sel, root) { var b = typeof sel === 'string' ? $(sel, root) : sel; if (b && !b.disabled) { b.click(); return true; } return false; }
  function curEl() { return OBL && OBL.cur() ? OBL.cur().el : null; }
  function tcur() { var P = TFLOW(); return P && P.cur() ? P.cur().el : null; }
  function runSignup(invited, upto, done) {
    U.path = invited ? 'invited' : 'solo';
    var steps = [
      function (n) { openLayer('welcome'); wait(1400, n); },
      function (n) { tapEl('[data-r19="start"]', curEl()); wait(700, n); },
      function (n) { typeInto($('#r19phone', curEl()), DEMO.phone, 55, function () { wait(300, n); }); },
      function (n) { tapEl('#r19go', curEl()); wait(2900, n); },
      function (n) { if (upto === 'name') { return; } typeInto($('#r19first', curEl()), DEMO.first, 60, function () { var l = $('#r19last', curEl()); typeInto(l, DEMO.last, 60, function () { wait(300, n); }); }); },
      function (n) { tapEl('#r19go', curEl()); wait(900, n); },
      function (n) { if (upto === 'email') { return; } typeInto($('#r19email', curEl()), DEMO.email, 30, function () { wait(300, n); }); },
      function (n) { tapEl('#r19go', curEl()); wait(900, n); },
      function (n) { if (upto === 'face') { return; } openPicker(); wait(700, function () { tapEl('.r19-tile', PICK && PICK.el); wait(1400, n); }); },
      function (n) { tapEl('#r19go', curEl()); wait(900, n); },
      function (n) { tapEl('#r19go', curEl()); wait(900, n); },
      function (n) { if (upto === 'bday') { return; } tapEl('#r19go', curEl()); wait(900, n); },
      /* 19j: What do you share money for? Trips and nights out, then Continue (&ask=0: straight to Home) */
      function (n) { if (invited || !BOOT.ask) { if (done) { done(); } return; } if (upto === 'question' || upto === 'ask') { return; } tapEl('[data-k="trips"]', curEl()); wait(450, function () { tapEl('[data-k="nights"]', curEl()); wait(600, function () { tapEl('#r19go', curEl()); wait(900, n); }); }); },
      function () { if (done) { done(); } }
    ];
    chain(steps);
  }
  function chain(steps) { var i = 0; var n = function () { var f = steps[i++]; if (f) { f(n); } }; n(); }
  function runTrust(done) {
    var steps = [
      function (n) { wait(500, n); },
      function (n) { tapEl('#r19go', tcur()); wait(800, n); },
      function (n) { var a = $('#r19addr', tcur()); typeInto(a, '2414 Ex', 60, function () { wait(300, function () { tapEl('.r19-acr', tcur()); wait(500, n); }); }); },
      function (n) { tapEl('#r19go', tcur()); wait(OB === '3' && TS ? 2900 : 2400, n); },
      /* 19e: when it didn't match, take the other way the link names (&idv=ssn|scan|widget), then on through the bank */
      function (n) {
        if (!IDV || U.idvDone) { n(); return; }
        if (IDV === 'review' || IDV === 'mismatch') { if (done) { done(); } return; }
        tapEl('[data-r19="alt"][data-k="' + IDV + '"]', tcur()); wait(900, function () {
          if (IDV === 'scan') { if (done) { done(); } return; }
          if (IDV === 'ssn') { typeInto($('#r19ssn', tcur()), DEMO.ssn, 70, function () { wait(300, function () { tapEl('#r19go', tcur()); wait(OB === '3' && TS ? 2900 : 2400, n); }); }); return; }
          tapEl('[data-r19="pzgo"]', tcur()); wait(OB === '3' && TS ? 3800 : 3300, n);
        });
      },
      /* 19j: option 3's ready step: Apple's button and the Wallet flow back to it, then Continue (the firstadd play takes "Not now") */
      function (n) {
        if (!(OB === '3' && TS && tcur() && TFLOW().cur().name === 'check')) { n(); return; }
        if (U.inWallet) { tapEl('#r19go', tcur()); wait(800, n); return; }
        if (!PLAYW) { tapEl('.r19-notnow', tcur()); wait(800, n); return; }
        walletRun(function () { wait(900, function () { tapEl('#r19go', tcur()); wait(800, n); }); });
      },
      function (n) { tapEl('[data-b="eb"]', tcur()); wait(800, n); },
      function (n) { tapEl('#r19go', tcur()); wait(900, n); },
      function (n) { tapEl('[data-r19="banksign"]', BSH && BSH.el); wait(900, n); },
      function (n) { tapEl('#r19go', tcur()); wait(OB === '3' ? 1600 : 1000, n); },
      function (n) { tapEl('#r19go', tcur()); wait(900, n); },
      function () { if (done) { done(); } }
    ];
    chain(steps);
  }
  var PLAYW = false;
  /* Apple's button, the partner's App Clip (or Apple's sheet straight away with &wallet=native), the terms, adding, Card Ready, back to Pool */
  function walletRun(done) {
    var tw = function (k, ms, nx) { wait(ms, function () { var b = WEL && $('[data-r19w="' + k + '"]', WEL); if (b) { b.click(); } nx(); }); };
    tapEl('.r19-apb--ready', tcur());
    var after = function () { tw('next', 900, function () { tw('agree', 1000, function () { wait(2600, function () { tw('done', 700, function () { if (WMODE === 'clip') { tw('back', 1100, function () { if (done) { done(); } }); } else if (done) { done(); } }); }); }); }); };
    if (WMODE === 'clip') { tw('open', 1100, function () { wait(800, after); }); } else { after(); }
  }
  function play(kind) {
    if (!init()) { return; }
    log('play:' + kind);
    if (kind === 'signup') { R18.popAll && R18.popAll(true); runSignup(false, null, function () { if (OB === '1') { runTrust(); } }); }
    else if (kind === 'invited') {
      runSignup(true, null, function () {
        var go = function () {};
        if (OB === '1') { runTrust(go); } else { go(); }
        wait(OB === '1' ? 12500 : 0, function () {
          /* say hi with a sticker in the first minute, so it settles */
          var w = function () { var b = $('#r18hi .r18-pill__s'); if (b) { wait(900, function () { b.click(); }); } else { wait(300, w); } }; wait(3200, w);
        });
      });
    }
    else if (kind === 'firstadd') {
      var go2 = function () { var b = $('[data-r18="mine"]'); if (b) { b.click(); if (OB === '1') { wait(900, function () { tapEl('#r18mpgo', R18.MP.sheet && R18.MP.sheet.el); }); } else { wait(900, function () { runTrust(function () { tapEl('#r19go', tcur()); }); }); } } else { wait(300, go2); } };
      var hi = function () { var h = $('#r18hi .r18-pill__s'); if (h) { h.click(); } wait(2600, go2); };
      if (S.pool !== 'cabin') { R18.home(function () { R18.joinCabin(); R18.openFirst('cabin'); wait(900, hi); }); } else if (!$('[data-r18="mine"]')) { wait(600, hi); } else { go2(); }
    }
    else if (kind === 'returning') { openLayer('welcome'); wait(1200, function () { tapEl('[data-r19="signin"]', curEl()); wait(700, function () { typeInto($('#r19phone', curEl()), DEMO.phone, 55, function () { tapEl('#r19go', curEl()); }); }); }); }
    else if (kind === 'softask') { softAsk(qs.get('kind') === 'made' ? 'made' : 'joined'); }
    else if (kind === 'faceid') { askFaceId(); }
    else if (kind === 'question') { U.first = DEMO.first; U.last = DEMO.last; openLayer('question'); }
    else if (kind === 'person' || kind === 'team') { openTeam(); if (kind === 'team') { wait(900, function () { var ti = TEAM.sh && $('#r19tin', TEAM.sh.el); if (ti) { typeInto(ti, 'Is my bank info safe here?', 45, function () { wait(300, function () { teamSend(); }); }); } }); } }
    else if (kind === 'ready') { /* option 3 (the clip k-ready): from the ready step, Apple's button, the Wallet flow, back to "Added", Continue */
      PLAYW = true; var tr = function () { var c = TFLOW() && TFLOW().cur(); if (c && c.name === 'check' && CARD3 && CARD3.ready) { wait(900, function () { walletRun(function () { wait(1000, function () { tapEl('#r19go', tcur()); }); }); }); } else { wait(300, tr); } }; tr(); }
    else if (kind === 'cardsheet') { wait(calm ? 0 : 600, openCardSheet); }
    else if (kind === 'settle') { if (BOOT.r === 'settle' && !PSET.played) { PSET.played = true; wait(2600, function () { settle(false); }); } else { settle(false); } }
  }

  window.R19 = {
    ob: OB, idv: IDV, U: U, log: LOG, play: play, gate: gate, mineBank: mineBank, mineAuto: mineAuto, getpool: function () { U.path = 'invited'; var w = sec('r18web'); if (w) { w.hidden = true; } openLayer('welcome'); log('getpool:app'); return true; },
    layer: function () { return OBL; }, trust: function () { return TS; }, flow: TFLOW, open: openLayer, openTrust: openTrust, softAsk: softAsk, faceId: askFaceId, fresh: goFresh, card3: function () { return CARD3; },
    pile: function () { return PILE; },
    team: { open: openTeam, send: teamSend, msgs: teamMsgs, sh: function () { return TEAM.sh; } }, share: SHARE, shareLine: shareLine, notif: NOTIF, inv: BOOT.inv, ask: BOOT.ask,
    inPool: function () { return D.pools.length > 0 || !!(CTX && CTX.pid && TS); },
    next: next, tnext: tnext, setFace: setFace, BANKS: BANKS, pendWord: pendWord, settle: settle, ready: READY, readyDay: READYD, cardRow: cardRow, stripLine: stripLine, cardSheet: openCardSheet, holdDays: DAYS, art: ART, drop3: function () { return DROP3; },
    wallet: { go: wGo, at: function () { return WAT; }, mode: WMODE, close: wClose, start: startWallet },
    feel: function () { var i = 0; var go = function () { hap(i < 3 ? 'tick' : 'success'); if (++i < 4) { setTimeout(go, 380); } }; go(); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    swapIn('team'); swapIn('hussam'); /* 19k: the team's photos, used once they're in r19/img */
    var mo = new MutationObserver(function () { decorate(); });
    mo.observe($('#app'), { childList: true, subtree: true });
    watch();
    var go = function () {
      /* fill in what a deep link into the middle of sign-up would have collected */
      var fill = function (upto) {
        var order = ['welcome', 'phone', 'code', 'name', 'email', 'face', 'at', 'bday', 'ask'], i = order.indexOf(upto === 'question' ? 'ask' : upto);
        if (i > 1) { U.phone = DEMO.phone; } if (i > 3) { U.first = DEMO.first; U.last = DEMO.last; } if (i > 4) { U.email = DEMO.email; } if (i > 5) { U.face = D.people.you.face = FACE2X; } if (i > 6) { U.handle = handleFrom(); }
      };
      /* 19j: &picks=trips,nights: what you picked on the ask (the ask's state, or Home's slot line after it) */
      if (qs.get('picks')) { U.share = qs.get('picks').split(',').filter(function (k) { return SHARE.some(function (x) { return x[0] === k; }); }); }
      if (BOOT.fresh) { goFresh(BOOT.path === 'invited' ? ['cabin'] : []); if (BOOT.path === 'invited') { R18.joinCabin && R18.joinCabin(true); enterCabin(); X.renderHome(); } U.path = BOOT.path; decorate(); wait(300, decorate); }
      if (BOOT.s === 'welcome') { openLayer('welcome'); }
      else if (BOOT.s === 'signup') { var at = PAGES[BOOT.at] ? (BOOT.at === 'question' ? 'ask' : BOOT.at) : 'phone'; fill(at); openLayer(at); }

      if (BOOT.trust) {
        U.first = U.first || DEMO.first; U.last = U.last || DEMO.last; U.email = U.email || DEMO.email; U.phone = U.phone || DEMO.phone; U.face = U.face || FACE2X; D.people.you.face = U.face; U.handle = U.handle || handleFrom();
        var tat = PAGES[BOOT.trust] ? BOOT.trust : 'why';
        if (/^(handoff|account|linked|add)$/.test(tat)) { U.bank = 'eb'; U.acct = '4321'; }
        if (STEP[tat] >= 3) { U.checked = true; }
        if (tat === 'details') { U.addr = ''; U.ssn = ''; } else if (STEP[tat] >= 2) { U.addr = U.addr || DEMO.addr; }
        if (OB === '1') { CTX = { kind: 'signup' }; if (!OBL) { openLayer(tat); } }
        else { wait(BOOT.s === 'pool' ? 300 : 0, function () { openTrust({ kind: 'mine', pid: 'cabin', amt: 50 }, tat); }); }
      }
      if (BOOT.pend && BOOT.fresh && BOOT.path === 'invited') { wait(BOOT.s === 'pool' ? 200 : 0, function () { addPending(50); if (window.R13B && window.R13B.holdPend) { window.R13B.holdPend('cabin', false, 40); } if (BOOT.settle) { settle(true); } X.renderHome(); decorate(); paintPend(); }); }
      if (BOOT.r) { wait(still ? 0 : 600, function () { play(BOOT.r); }); }
    };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
