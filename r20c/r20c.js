/* Pool · Round 20c · You, notifications and the states (30 Dec 2026). On top of r20.js; every sheet, row, button and Face ID is R20's (R20.kit),
   pushed pages are R18's, the water is R12's.
     1 · YOU        where settings live (&you=1 a gear on You, as Threads and Instagram; &you=2 You is the list, as Cash App's account page)
     2 · SETTINGS   the list, Banks and Pool account together, your cards, your details, privacy, sign out (&c=settings|money|cards|details|privacy)
     3 · DELETE     inside the app (Apple's rule): your money comes out first, one confirm, 30 days to come back (&c=delete, &have=money|clearing|none)
     4 · ALERTS     the Lock Screen, grouped by Pool, each one opens its exact place (&c=lock); the settings (&c=notif)
     5 · EMPTY      &c=caught (Moments' end), nomoments, noinbox, nodiscover
     6 · LOADING    &c=load (&on=home|moments|pool, &hold=1 stays, &loop=1 repeats)
     7 · TROUBLE    &c=offline, still (the same on a Pool), bank, pending
   One idea under 5 to 7: the water says how things are. It moves when Pool is live and rests when Pool is waiting (kit.water).
   Names, places, banks, dates and amounts are examples. */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search), html = document.documentElement;
  var C = qs.get('c') || '', YOU = qs.get('you') === '2' ? '2' : '1', HAVE = /^(clearing|none)$/.test(qs.get('have') || '') ? qs.get('have') : 'money';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function sec(n) { return document.getElementById('s-' + n); }
  var X, S, D, Q, KT, R18, esc, hap, wait, tween, ready = false, calm = false, LOG = [];
  function log(k) { LOG.push(k); if (LOG.length > 400) { LOG.shift(); } }
  function init() {
    if (ready) { return true; }
    if (!window.P8 || !window.P8.x || !window.R20 || !window.R20.kit || !window.R12 || !window.R18 || !window.R16) { return false; }
    X = window.P8.x(); S = X.S; D = X.D; calm = X.calm; Q = window.R20.kit; KT = window.R12.kit; R18 = window.R18; esc = Q.esc; hap = Q.hap; wait = Q.wait; tween = Q.tween;
    ready = true; html.classList.add('r20c'); return true;
  }
  var GL = {
    gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', /* Lucide (ISC) */
    bank: '<path d="M3.5 9.5L12 4.5l8.5 5"/><path d="M5.5 10v7.5M9.8 10v7.5M14.2 10v7.5M18.5 10v7.5M3.5 19.5h17"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.6"/><path d="M3 10h18"/>', person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.8 20c.6-3.8 3.5-6 7.2-6s6.6 2.2 7.2 6"/>',
    bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2H4.500z"/><path d="M10 21h4"/>', lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.200 10.500V8a3.800 3.800 0 0 1 7.600 0v2.500"/>',
    chat: '<path d="M12 4.500c4.700 0 8.300 3 8.300 7s-3.600 7-8.300 7c-1 0-2-.1-2.900-.4L4.800 19.700l1-3.500a6.500 6.500 0 0 1-2.100-4.700c0-4 3.600-7 8.300-7z"/>',
    doc: '<path d="M7 3.500h7l4 4v13H7z"/><path d="M14 3.500v4h4M10 12.500h5M10 16h5"/>', off: '<path d="M4 4l16 16"/><path d="M8.600 15.200a5 5 0 0 1 6.200-.4M5.600 12a9.300 9.300 0 0 1 4-2.300M13.600 9.400A9.300 9.300 0 0 1 18.400 12M2.800 8.800a13.500 13.500 0 0 1 4-2.500M10.500 5.300a13.500 13.500 0 0 1 10.700 3.500"/><path d="M12 18.600v.1"/>',
    drop: '<path d="M12 3.500c1.600 4 6 6.300 6 10.700a6 6 0 0 1-12 0c0-4.400 4.400-6.700 6-10.700z"/>', plus: '<path d="M12 5.500v13M5.500 12h13"/>'
  };
  function gl(n, cls) { return GL[n] ? '<svg class="r18-i r20-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + GL[n] + '</svg>' : Q.gl(n, cls); }
  function chev() { return Q.gl('chev', 'r18-chev'); }
  function dayIn(n) { var d = new Date(Date.now()); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); }
  function ME() { return { full: 'Jordan Lee', at: '@jordan.lee', face: D.people.you.face }; }

  /* ---------- parts: a white group of list rows on the sky (iOS's grouped list; R19's You already uses it) ---------- */
  function group(items, cls, label) { return (label ? '<h2 class="c-gh">' + label + '</h2>' : '') + '<ul class="c-g' + (cls ? ' ' + cls : '') + '">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function r(o) {
    var tag = o.act ? 'button' : 'div', attrs = o.act ? ' type="button" data-c20="' + o.act + '"' + (o.data || '') : '';
    return '<' + tag + ' class="c-r' + (o.cls ? ' ' + o.cls : '') + '"' + attrs + '>' + (o.lead != null ? '<span class="c-r__i">' + o.lead + '</span>' : '') + '<span class="c-r__t"><span>' + o.l + '</span>' + (o.s ? '<span class="c-r__s">' + o.s + '</span>' : '') + '</span>' +
      (o.v != null ? '<span class="c-r__v">' + o.v + '</span>' : '') + (o.act && !o.nochev ? chev() : '') + '</' + tag + '>';
  }
  function sw(o) { return '<button type="button" class="c-r c-sw" role="switch" aria-checked="' + !!o.on + '" data-c20="sw" data-k="' + o.k + '">' + (o.lead != null ? '<span class="c-r__i">' + o.lead + '</span>' : '') + '<span class="c-r__t"><span>' + o.l + '</span>' + (o.s ? '<span class="c-r__s">' + o.s + '</span>' : '') + '</span><span class="r17-sw" aria-hidden="true"><i></i></span></button>'; }
  function tile(pid) { var c = (window.R16.POOLC || {})[pid] || { top: '#86CBEB', deep: '#5FAFD7' }; return '<span class="r17-cf" style="--mc-a:' + c.top + ';--mc-b:' + (c.deep || c.top) + '" aria-hidden="true"></span>'; }
  function water(host, o) { return KT.Fluid(host, Object.assign({ color: '#A9E4FF', deep: '#86CBEB', line: 'rgba(255,255,255,.8)', lineW: 1.4, c: 300, damp: 0.7, tiltK: 0.4, men: 0, swell: 2.4, swellS: 0.45 }, o)); }
  function page(id, back, title, body, dock) {
    return R18.page('c' + id, 'c-page', '<header class="r17-ftop r18-ptop"><button type="button" class="r17-back" data-r18="pop" aria-label="Back to ' + back + '">' + R18.gl('back') + '<span>' + back + '</span></button></header>' +
      '<div class="r18-psc' + (dock ? ' has-dock' : '') + '"><div class="k-page"><div class="p8-head"><h1 class="' + (dock ? 'r18-np__h' : 'k-title') + '" tabindex="-1">' + title + '</h1></div>' + body + '</div></div>' + (dock ? '<div class="c-dock">' + dock + '</div>' : ''), title, NOW);
  }
  var NOW = false; /* a deep link puts its pages up with no slide */

  /* ---------- 1 · YOU ---------- */
  var VIEW = 'acct'; /* option 2: the list, or the Droplets page pushed from it */
  function nextLine() { var ST = window.R16.ST; return ST.sealed40 ? 'A new droplet is ready to peel' : '4 moments to your next droplet'; }
  function personRow(cls, act) { var m = ME(); return '<' + (act ? 'button type="button" data-c20="details"' : 'div') + ' class="c-me ' + cls + '"><img src="' + m.face + '" alt=""><span><b>' + m.full + '</b><span>' + m.at + ' · Example</span></span>' + (act ? chev() : '') + '</' + (act ? 'button' : 'div') + '>'; }
  function moneyRows() {
    return [r({ act: 'money', lead: gl('bank'), l: 'Banks and Pool account', v: Q.usd(KEPT()) }), r({ act: 'cards', lead: gl('card'), l: 'Your cards', v: D.pools.length })];
  }
  function KEPT() { return window.R20.kept ? window.R20.kept() : 0; }
  function setRows(details) {
    var a = [r({ act: 'notif', lead: gl('bell'), l: 'Notifications' }), r({ act: 'privacy', lead: gl('lock'), l: 'Privacy and security' })];
    if (details) { a.unshift(r({ act: 'details', lead: gl('person'), l: 'Your details' })); }
    return a;
  }
  function helpRows() { return [r({ act: 'team', lead: gl('chat'), l: 'Message the founder' }), r({ act: 'terms', lead: gl('doc'), l: 'Terms and privacy policy' })]; }
  function outRows() { return group([r({ act: 'signout', l: 'Sign out', nochev: true })]) + '<button type="button" class="c-del" data-c20="delete">Delete account</button><p class="c-foot">Pool 1.0 · Example</p>'; }
  /* the Droplets page as he locked it, on the app's sky now (never white); who you are sits at the top of it */
  function you(s, keep) {
    if (!init() || html.classList.contains('c-fresh')) { return; }
    var b = $('.r16-you', s); if (!b) { return; }
    if (YOU === '1') {
      b.insertAdjacentHTML('afterbegin', '<div class="c-yh"><div class="p8-head"><h1 class="k-title">You</h1><button type="button" class="k-ibtn p8-ibtn c-gear" data-c20="settings" aria-label="Settings">' + gl('gear') + '</button></div>' + personRow('') + '</div>');
      var t = $('#r16yt', s); t.outerHTML = '<h2 class="r18-np__h" id="r16yt">Your Droplets</h2>';
      if (window.R16.ST.sealed40) { $('.r16-yhead', s).insertAdjacentHTML('beforeend', '<ul class="c-g c-wait"><li><button type="button" class="c-r" data-c20="peel"><span class="c-r__i"><span class="c-peel" aria-hidden="true"></span></span><span class="c-r__t"><span>New droplet</span><span class="c-r__s">Ready to peel</span></span>' + chev() + '</button></li></ul>'); }
      return;
    }
    /* option 2: the list lies over the Droplets page; its first row slides it away, as a push */
    b.insertAdjacentHTML('afterbegin', '<div class="c-dback"><button type="button" class="r17-back" data-c20="toacct" aria-label="Back to You">' + R18.gl('back') + '<span>You</span></button></div>');
    var o = document.createElement('div'); o.className = 'c-acct'; o.id = 'cacct'; if (VIEW === 'drops') { o.hidden = true; }
    o.innerHTML = '<div class="c-acct__in"><h1 class="k-title">You</h1>' + group([personRow('c-me--row', true)]) +
      group(['<button type="button" class="c-r c-r--l" data-c20="drops"><span class="c-r__i"><span class="r20-ready__w" id="cdw" aria-hidden="true"></span></span><span class="c-r__t"><span>Your Droplets</span><span class="c-r__s">' + nextLine() + '</span></span>' + chev() + '</button>']) +
      group(moneyRows()) + group(setRows()) + group(helpRows()) + outRows() + '</div>';
    s.appendChild(o); water($('#cdw', o), { depth: 26, c: 120, damp: 1.4, swell: 1, swellS: 0.7, lineW: 1, color: '#86CBEB', deep: '#5FAFD7' });
  }
  function slideAcct(away) {
    var o = $('#cacct'); if (!o) { return; } VIEW = away ? 'drops' : 'acct'; o.hidden = false; var y = $('#r16ysc'); if (away && y) { y.scrollTop = 0; }
    tween(0.24, function (v) { var u = away ? v : 1 - v; o.style.transform = 'translateX(' + (-100 * u).toFixed(2) + '%)'; }, function () { o.hidden = away; o.style.transform = ''; });
    hap('tap'); log('you:' + VIEW);
  }

  /* ---------- 2 · SETTINGS ---------- */
  function openSettings() { page('set', 'You', 'Settings', group(moneyRows()) + group(setRows(true)) + group(helpRows()) + outRows()); log('settings'); }
  function backName() { var c = sec('cset'); return c && !c.hidden ? 'Settings' : 'You'; }
  var BANKOFF = false;
  function bankRow() { return r(BANKOFF ? { act: 'bankfix', cls: 'c-r--l', lead: gl('bank'), l: 'Example Bank •• 4321', s: '<b class="c-warn">Sign in again to use it</b>' } : { act: 'bankinfo', cls: 'c-r--l', lead: gl('bank'), l: 'Example Bank •• 4321', s: 'Deposits and withdrawals' }); }
  function openMoney() {
    var k = KEPT();
    page('mon', backName(), 'Banks and Pool account',
      '<div class="c-pa"><span class="c-pa__w" id="cpaw" aria-hidden="true"></span><div class="c-pa__t"><p class="k-money">' + Q.usd(k) + '</p><p>' + (k ? 'In your Pool account, ready for your next plan.' : 'When a Pool ends, you can keep your share here.') + '</p></div></div>' +
      (k ? '<div class="c-two"><button type="button" class="r17-quiet" data-c20="use">Start a Pool</button><button type="button" class="r17-quiet" data-c20="wd"' + (BANKOFF ? ' disabled' : '') + '>Withdraw</button></div>' : '') +
      '<div id="cbanks">' + group([bankRow(), r({ act: 'linkbank', lead: gl('plus'), l: 'Link another bank' })], '', 'Linked banks') + '</div><p class="c-note">Money only goes to a bank account in your own name.</p>');
    water($('#cpaw'), { depth: k ? 44 : 6, c: 200, swell: 1.6, color: '#86CBEB', deep: '#5FAFD7' }); log('money');
  }
  function bankInfo() {
    Q.sheet({ id: 'cbis', cls: 'c-bish', html: Q.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody"><h1 class="r18-np__h" id="cbis">Example Bank</h1><ul class="r18-set r20-set r20-rcpt">' + Q.row({ l: 'Account', v: 'Checking •• 4321' }) + Q.row({ l: 'Used for', v: 'Deposits and withdrawals' }) + '</ul></div><div class="r15-dock r20-dock"><button type="button" class="c-del" data-c20="unlink">Remove this bank</button></div>' });
  }
  function openCards() {
    page('car', backName(), 'Your cards', group(D.pools.map(function (p) { var c = (D.cards || {})[p.id]; return r({ act: 'card', data: ' data-pid="' + p.id + '"', cls: 'c-r--l', lead: tile(p.id), l: esc(p.name), s: '•• ' + (c ? c.last4 : '4417') }); })) + '<p class="c-note">One card for each Pool. All of them are in Apple Wallet.</p>');
  }
  function openDetails() {
    var m = ME();
    page('det', backName(), 'Your details', '<div class="c-face"><img src="' + m.face + '" alt="Your photo"><button type="button" class="c-link" data-c20="soon" data-m="The photo picker opens here">Change photo</button></div>' +
      group([r({ act: 'soon', l: 'Name', v: 'Jordan' }), r({ act: 'soon', l: 'Username', v: m.at }), r({ act: 'soon', l: 'Phone', v: '•••• 0142' }), r({ act: 'soon', l: 'Email', v: 'jordan@example.com' })]) +
      group([r({ l: 'Legal name', v: 'Jordan Lee' }), r({ l: 'Identity check', v: 'Done' })]) + '<p class="c-note">Only you see these two. To change your legal name, message us.</p>');
  }
  var ON = { face: true, amt: true, msg: true, plan: true, drop: true };
  function openPrivacy() {
    page('pri', backName(), 'Privacy and security', group([sw({ k: 'face', on: ON.face, l: 'Face ID to open Pool' }), sw({ k: 'amt', on: ON.amt, l: 'Amounts on the Lock Screen' })]) +
      group([r({ act: 'who', l: 'Who can message you', v: WHOM }), r({ act: 'soon', l: 'Blocked people', v: 'None' })]) + group([r({ act: 'soon', data: ' data-m="We’ll email you a copy within a day (example)"', l: 'Download your data' })]) +
      '<p class="c-note">Friends see that you’re in a Pool together. Only people in a Pool see its money.</p>');
  }
  var WHOM = 'Everyone';
  function choose(o) { /* a small sheet of radio rows (R20a's hand-over list) */
    Q.sheet({ id: 'cchs', cls: 'c-chsh', html: Q.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody"><h1 class="r18-np__h" id="cchs">' + esc(o.title) + '</h1><ul class="r18-set r20-set" role="radiogroup">' + o.opts.map(function (p) {
      return '<li><button type="button" class="r18-set__r r20-prow" role="radio" aria-checked="' + (p[0] === o.v) + '" data-c20="pick" data-v="' + p[0] + '"><span class="r18-set__t"><span>' + esc(p[1]) + '</span>' + (p[2] ? '<span>' + esc(p[2]) + '</span>' : '') + '</span><span class="r20-radio" aria-hidden="true"></span></button></li>'; }).join('') + '</ul></div>' });
    CH = o;
  }
  var CH = null;
  function alertBox(t, s, no, yes, act) {
    var a = document.createElement('div'); a.className = 'r19-sys'; a.setAttribute('role', 'alertdialog'); a.setAttribute('aria-label', t);
    a.innerHTML = '<div class="r19-sys__b"><p class="r19-sys__t">' + esc(t) + '</p><p class="r19-sys__s">' + esc(s) + '</p><div class="r19-sys__r"><button type="button" data-c20="alx">' + no + '</button><button type="button" data-c20="' + act + '">' + yes + '</button></div></div>';
    $('#app').appendChild(a); hap('tap'); var b = $('button', a); if (b) { b.focus({ preventScroll: true }); }
  }

  /* ---------- 3 · DELETE (Zopa Bank: your money comes out first; Starling: say what's left to do) ----------
     Shares are whole-dollar examples; one withdrawal carries them all. Nothing here ever stops a person: a deposit still clearing follows them to
     their bank, a Pool they organize gets a new organizer they can change */
  var SHARES = { fd: 40, st: 180, bd: 20, ap: 45 }, NEXT = 'sam';
  function sharesIn() { return HAVE === 'none' ? [] : D.pools.filter(function (p) { return SHARES[p.id]; }).map(function (p) { return [p.id, p.name, SHARES[p.id]]; }); }
  function total() { return sharesIn().reduce(function (a, p) { return a + p[2]; }, 0) + (HAVE === 'none' ? 0 : KEPT()); }
  function openDelete() {
    var l = sharesIn(), t = total(), n = l.length > 0, by = dayIn(30);
    var each = l.map(function (p) { return '<li class="c-each" hidden>' + r({ lead: tile(p[0]), l: esc(p[1]), v: Q.money(p[2]) }) + '</li>'; }).join(''), sh = l.reduce(function (a, p) { return a + p[2]; }, 0);
    page('del', backName(), 'Delete your account?', (n ?
      '<p class="c-lede">Your money goes to your bank first.</p><ul class="c-g c-sum"><li><button type="button" class="c-r" data-c20="each" aria-expanded="false"><span class="c-r__t"><span>Your share of ' + l.length + ' Pools</span></span><span class="c-r__v">' + Q.cents(sh) + '</span>' + chev() + '</button></li>' + each +
      (KEPT() ? '<li>' + r({ l: 'Your Pool account', v: Q.cents(KEPT()) }) + '</li>' : '') + '<li>' + r({ l: 'Fee', v: '−' + Q.cents(3) }) + '</li><li>' + r({ cls: 'c-r--l', l: '<b>You’ll receive</b>', s: 'By ' + Q.ready() + ', in •• 4321', v: '<b>' + Q.cents(t - 3) + '</b>' }) + '</li></ul>' +
      (HAVE === 'clearing' ? '<p class="c-note">Another $20 is still clearing in Friday dinners. It follows to your bank by itself.</p>' : '')
      : '<p class="c-lede">You have no money in Pool, so there’s nothing to withdraw.</p>') +
      '<h2 class="c-gh">What happens</h2><ul class="c-what"><li>Your cards stop working today.</li><li>Your profile, photos, messages and Droplets are deleted on ' + by + '. Sign in before then to keep them.</li>' +
      (n ? '<li>Your Pools carry on without you. <button type="button" class="c-link c-link--in" data-c20="next">' + esc(D.people[NEXT].name) + '</button> organizes Apartment 4B next.</li>' : '') + '</ul><p class="c-note c-note--l">Payment records stay on file as long as the law requires.</p>',
      '<button type="button" class="c-ink" data-c20="delgo">' + (n ? 'Withdraw and delete my account' : 'Delete my account') + '</button><button type="button" class="r17-quiet c-plain" data-r18="pop">Keep my account</button>');
    log('delete:' + HAVE);
  }
  function gone() {
    var t = total(), el = document.createElement('section'); el.className = 'c-gone'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Your account is closed');
    el.innerHTML = '<div class="c-gone__in"><h1 class="r18-np__h" tabindex="-1">' + 'Your account is closed' + '</h1><p>' + (t ? '<b>' + Q.cents(t - 3) + '</b> reaches Example Bank by ' + Q.ready() + '.' : 'Thanks for being here.') + '</p>' +
      '<p>Your profile and photos are deleted on ' + dayIn(30) + '. Sign in before then to keep them.</p></div><div class="c-gone__sea" id="cgsea" aria-hidden="true"></div><div class="c-dock c-dock--w"><button type="button" class="c-ink" data-c20="bye">Done</button></div>';
    $('#app').appendChild(el); var H = $('#app').offsetHeight, I = $('.c-gone__in', el), F = water($('#cgsea', el), { depth: Math.max(170, H - I.offsetTop - I.offsetHeight - 28), rate: 0.9 }); /* it starts just under the words, never across them */
    /* the water drains, as when a Pool ends (R20a's ENDING), and rests as a shallow pool under the button */
    wait(300, function () { F.depth(150, 0.9); F.shove(-60); hap('tick'); }); wait(1900, function () { hap('success'); });
    if (calm) { F.depth(150); } var h = $('h1', el); if (h) { h.focus({ preventScroll: true }); } log('gone');
  }

  /* ---------- 4 · ALERTS ---------- */
  /* what each one says and what it opens: r20c/STRUCTURE.md. The title is the Pool (iOS threads a group by it), the body is who did what */
  function LSN() {
    return [
      { g: 'fd', t: 'Friday dinners', b: 'Nia spent $86 on hot pot', at: '2 min', img: '../img/hotpot.webp', go: 'spend' },
      { g: 'fd', t: 'Friday dinners', b: 'Drippy found 3 spots for Friday. Pick one.', at: '9 min', go: 'vote' },
      { g: 'fd', t: 'Friday dinners', b: 'Tess: but somewhere new friday pls', at: '12 min', go: 'chat' },
      { g: 'dm', t: 'Nia', b: 'start a Pool for it?', at: '14 min', go: 'dm' },
      { g: 'plan', t: 'Pickup basketball', b: 'Saturday at 10 am, Tower Grove. 7 going.', at: '1 h', go: 'plan' },
      { g: 'me', t: 'Cabin weekend ended', b: 'Your $85 is in your Pool account.', at: '3 h', go: 'money' }];
  }
  var LS = null;
  function noteHTML(n, i) {
    return '<button type="button" class="r17-ban r20-nb c-nb" data-c20="nb" data-i="' + i + '"><span class="c-nb__ic"><img src="img/pool-icon-180.png" alt=""></span><span class="c-nb__t"><span class="c-nb__h"><b>' + esc(n.t) + '</b><span>' + n.at + '</span></span><span class="c-nb__b">' + esc(n.b) + '</span></span>' + (n.img ? '<img class="c-nb__p" src="' + n.img + '" alt="">' : '') + '</button>';
  }
  function openLock() {
    var t = Q.clock(), N = LSN(), G = []; N.forEach(function (n, i) { var g = G.filter(function (x) { return x.g === n.g; })[0]; if (!g) { g = { g: n.g, n: [] }; G.push(g); } g.n.push(i); });
    var el = document.createElement('div'); el.className = 'r20-ls c-ls'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Lock Screen (example)');
    el.innerHTML = '<span class="r20-ls__bg" aria-hidden="true"></span><div class="r20-ls__top"><span class="r20-ls__lk" aria-hidden="true">' + gl('lock') + '</span><p class="r20-ls__d">' + esc(t[1]) + '</p><p class="r20-ls__t">' + esc(t[0]) + '</p></div><div class="c-ls__l">' +
      G.map(function (g) { return '<div class="c-st' + (g.n.length > 1 ? ' is-stack' : '') + '" data-g="' + g.g + '">' + (g.n.length > 1 ? '<div class="c-st__h"><b>' + esc(N[g.n[0]].t) + '</b><button type="button" data-c20="less">Show less</button></div>' : '') + g.n.map(function (i) { return noteHTML(N[i], i); }).join('') + '</div>'; }).join('') +
      '</div><p class="r20-ls__ex">Example</p><span class="r20-ls__hi" aria-hidden="true"></span>';
    $('#app').appendChild(el); LS = { el: el }; aria();
    if (!calm) { $$('.c-st', el).forEach(function (s, i) { s.style.opacity = '0'; wait(300 + 90 * i, function () { tween(0.3, function (v) { s.style.opacity = String(v); s.style.transform = v >= 1 ? '' : 'translateY(' + (18 * (1 - v)).toFixed(1) + 'px)'; }); }); }); }
    log('lock');
  }
  function aria() { $$('.c-st.is-stack', LS.el).forEach(function (s) { var open = s.classList.contains('is-open'); $$('.c-nb', s).forEach(function (b, i) { b.tabIndex = open || !i ? 0 : -1; b.setAttribute('aria-hidden', String(!open && i > 0)); }); $('.c-nb', s).setAttribute('aria-expanded', String(open)); }); }
  function nbTap(b) {
    var st = b.closest('.c-st'), n = LSN()[+b.getAttribute('data-i')];
    if (st.classList.contains('is-stack') && !st.classList.contains('is-open')) { st.classList.add('is-open'); aria(); hap('tick'); log('lock:open:' + st.getAttribute('data-g')); return; }
    var L = LS; LS = null; hap('tap'); log('lock:go:' + n.go); OPENS[n.go]();
    if (calm) { L.el.remove(); return; } tween(0.34, function (v) { L.el.style.transform = 'translateY(' + (-100 * v).toFixed(2) + '%)'; }, function () { L.el.remove(); });
  }
  function toMsg(sel) { wait(calm ? 0 : 500, function () { var e = $(sel); if (e) { e.scrollIntoView({ block: 'center' }); } }); }
  var OPENS = {
    spend: function () { window.P8.showPool('fd'); toMsg('#s-pool .b-ph'); }, vote: function () { window.P8.showPool('fd'); }, chat: function () { window.P8.showPool('fd'); toMsg('#s-pool .b-bub'); },
    dm: function () { window.P8.go('moments'); R18.inbox(true); R18.dm('ana', true); }, plan: function () { window.P8.go('discover'); window.R17.open('court', true); }, money: function () { window.P8.go('you'); NOW = true; openMoney(); NOW = false; }
  };
  var LV = { all: 'Everything', money: 'Just money', none: 'Off' }, PN = { fd: 'all', st: 'all', ap: 'money', bd: 'all' };
  function poolRows() { return D.pools.map(function (p) { return r({ act: 'np', data: ' data-pid="' + p.id + '"', cls: 'c-r--l', lead: tile(p.id), l: esc(p.name), v: LV[PN[p.id] || 'all'] }); }); }
  function openNotif() {
    page('not', backName(), 'Notifications', '<div id="cnp">' + group(poolRows(), '', 'Your Pools') + '</div>' +
      group([sw({ k: 'msg', on: ON.msg, l: 'Messages' }), sw({ k: 'plan', on: ON.plan, l: 'Plans and reminders' }), sw({ k: 'drop', on: ON.drop, l: 'New droplets' })], '', 'You') +
      '<p class="c-note">Alerts about your card and your bank are always on.</p>'); log('notif');
  }

  /* ---------- 5 · EMPTY: the water is still there ---------- */
  /* Moments' end (Instagram's "You're all caught up"): the feed ends in the water; reaching it, the water rocks once and that's it (the falling drop was cut by all three judges) */
  function caught() {
    var pg = $('#r17m'), f = $('#r17feed'); if (!pg || !f || $('.c-end', pg)) { return; }
    var ex = $('.r17-ex', pg); if (ex) { ex.remove(); } pg.classList.add('c-hasend');
    pg.insertAdjacentHTML('beforeend', '<div class="c-end"><h2 class="r18-np__h">You’re all caught up</h2><p>That’s everything from your Pools.</p><div class="c-end__sea" id="cend" aria-hidden="true"></div><p class="r17-ex">Names, photos and amounts are examples.</p></div>');
    var H = $('#cend'), F = water(H, { depth: H.offsetHeight - 46 }), done = false; if (window.ResizeObserver) { new ResizeObserver(function () { F.lv = -1; F.depth(H.offsetHeight - 46); }).observe(H); }
    if (!('IntersectionObserver' in window)) { return; }
    new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting || done) { return; } done = true; o.disconnect(); if (!calm) { F.shove(60); } hap('tick'); log('caught'); }, { threshold: 0.6 }).observe($('#cend'));
  }
  function scene(title, line, act, label) { return '<div class="c-scene"><div class="c-scene__t"><h2 class="r18-np__h">' + title + '</h2><p>' + line + '</p>' + (act ? '<button type="button" class="r17-quiet" data-c20="' + act + '">' + label + '</button>' : '') + '</div><div class="c-scene__sea" aria-hidden="true"></div></div>'; }
  function sea(root) { var h = $('.c-scene__sea', root); if (!h) { return; } var F = water(h, { depth: h.offsetHeight - 14 }); return F; }
  function noMoments() { /* the title and the Messages sun stay; the faces and the feed have nothing yet */
    var s = sec('moments'), f = $('#r17feed', s); if (!f || $('.c-scene', s)) { return; }
    var TH = R18.TH || {}; Object.keys(TH).forEach(function (k) { TH[k].unread = false; }); $$('.r18-cnt', s).forEach(function (c) { c.remove(); });
    ['#r17faces', '#r17feed', '.r17-ex', '.c-end'].forEach(function (q) { var e = $(q, s); if (e) { e.remove(); } }); $('#r17msc', s).classList.add('c-none');
    s.insertAdjacentHTML('beforeend', scene('No moments yet', 'When someone in your Pools deposits, pays or shares a photo, it shows up here.', 'newpool', 'Start a Pool')); sea(s); log('empty:moments');
  }
  function noInbox() {
    R18.inbox(true); var s = sec('inbox');
    var rq = $('#r18ibreq', s); if (rq) { rq.innerHTML = ''; } ['.p8-head [data-r18="newmsg"]', '#r18ibl', '.r18-foot', '.r18-srch', '#r18ibnone'].forEach(function (q) { var e = $(q, s); if (e) { e.remove(); } });
    $('.r18-psc', s).classList.add('c-none'); s.insertAdjacentHTML('beforeend', scene('Message a friend', 'Say hi to anyone in your Pools, or find someone by their @.', 'newmsg', 'New message')); sea(s); log('empty:inbox');
  }
  function noDiscover() {
    var s = sec('discover'); $$('.r17-pin', s).forEach(function (p) { p.remove(); }); s.classList.add('c-nodx');
    var n = $('#r17rnone', s); if (n) { n.hidden = true; } ['.r17-rl', '#r17dxsum', '.r17-sech', '#r17ol', '#r17empty', '#r17save', '#r17start', '.r17-ex', '#r17yp'].forEach(function (q) { var e = $(q, s); if (e) { e.remove(); } });
    $('#r17radar', s).insertAdjacentHTML('afterend', '<div class="c-scene__t c-dxn"><h2 class="r18-np__h">Nothing nearby this week</h2><p>Start one and it shows up for people around you.</p><button type="button" class="r17-quiet" data-dx-start>Start a hangout</button></div>'); log('empty:discover');
  }

  /* ---------- 6 · LOADING: the screen keeps its shape and the water rests; then it wakes ---------- */
  function box(root, base, el, cls, o) {
    var b = el.getBoundingClientRect(); if (!b.width || !b.height) { return; } o = o || {};
    var d = document.createElement('i'); d.className = 'c-sk ' + (cls || ''); d.style.cssText = 'left:' + (b.left - base.left + (o.x || 0)).toFixed(1) + 'px;top:' + (b.top - base.top + (o.y || 0)).toFixed(1) + 'px;width:' + (o.w || b.width).toFixed(1) + 'px;height:' + (o.h || b.height).toFixed(1) + 'px;z-index:' + (o.z || 1); root.appendChild(d); return d;
  }
  var LD = null;
  function load(on) {
    var s = sec(on), host = on === 'home' ? $('.k-page', s) : on === 'moments' ? $('#r17m', s) : $('#cstream', s) && $('#cstream', s).parentNode; if (!host) { return; }
    KT.water(false, true); s.classList.add('c-load'); s.setAttribute('aria-busy', 'true');
    var k = document.createElement('div'); k.className = 'c-skel'; host.appendChild(k); var base = k.getBoundingClientRect(), line = '', at = null;
    if (on === 'home') {
      $$('.p10-wcard', s).forEach(function (c, i) { var f = c.classList.contains('p10-wfront'); var d = box(k, base, c, 'c-sk--card' + (f ? ' c-sk--front' : ''), { z: 2 + i }); if (d) { d.innerHTML = '<b></b><b></b>' + (f ? '<svg viewBox="0 0 350 90" preserveAspectRatio="none"><path d="M0 9C60 3 118 3 178 8S292 14 350 7V90H0Z"/></svg>' : ''); } });
      $$('#p11jn .p8-jrow, #p11jn > *', s).slice(0, 3).forEach(function (e) { var d = box(k, base, e, 'c-sk--row'); if (d) { d.innerHTML = '<u></u><b></b><b></b>'; } });
      line = 'Getting your Pools'; at = $('#p10hint', s);
    } else if (on === 'moments') {
      $$('.r17-face img', s).slice(0, 6).forEach(function (e) { box(k, base, e, 'c-sk--o'); });
      $$('.r17-feed > *', s).slice(0, 2).forEach(function (e) { var hd = $('.r17-rr', e) || e, ph = $('.b-ph', e), d = box(k, base, hd, 'c-sk--row'); if (d) { d.innerHTML = '<u></u><b></b><b></b>'; } if (ph) { box(k, base, ph, 'c-sk--ph'); } });
      line = 'Getting new moments'; at = $('.r17-lede', s);
    } else {
      $$('#cstream .b-bub, #cstream .b-ph, #cstream .b-rc__r', s).forEach(function (e) { box(k, base, e, e.classList.contains('b-ph') ? 'c-sk--ph' : 'c-sk--bub'); });
      $$('#cstream img.b-face, #cstream .b-av', s).forEach(function (e) { box(k, base, e, 'c-sk--o'); });
      line = 'Getting the latest'; at = $('#bhead .b-cline', s);
    }
    var l = document.createElement('p'); l.className = 'c-ldl'; l.setAttribute('role', 'status'); l.textContent = '';
    if (at) { var ab = at.getBoundingClientRect(); l.style.top = (ab.top - base.top + (ab.height - 20) / 2).toFixed(1) + 'px'; if (on === 'moments') { l.classList.add('is-l'); l.style.left = (ab.left - base.left).toFixed(1) + 'px'; } else { var pr = host.getBoundingClientRect(); l.style.left = (pr.left - base.left).toFixed(1) + 'px'; l.style.width = pr.width + 'px'; } } (on === 'pool' ? at.parentNode : k).appendChild(l);
    if (on === 'pool') { l.classList.add('is-p'); l.style.top = at.offsetTop + 'px'; }
    LD = { s: s, k: k, l: l, on: on, hid: at }; if (at) { at.classList.add('c-hid'); }
    wait(calm ? 0 : 500, function () { l.textContent = line; }); if (qs.get('slow') === '1') { wait(calm ? 0 : 2600, function () { l.textContent = 'Slow connection. Still loading.'; }); }
    log('load:' + on);
    if (qs.get('hold') === '1' || qs.get('slow') === '1') { return; } wait(calm ? 400 : 2400, wake);
  }
  function wake() {
    var L = LD; if (!L) { return; } LD = null; KT.water(true); L.s.classList.remove('c-load'); L.s.removeAttribute('aria-busy'); if (L.hid) { L.hid.classList.remove('c-hid'); }
    var f = $('#s-home .p10-wfront'), liq = f && f._L; if (L.on === 'home' && liq && !calm) { var to = liq.tg; liq.lv = to * 0.35; liq.tg = to; liq.slosh(150); }
    if (L.on === 'pool') { var h = $('#bsea'); if (h && h._F) { h._F.shove(90); } }
    hap('tap'); tween(0.2, function (v) { L.k.style.opacity = String(1 - v); }, function () { L.k.remove(); }); L.l.remove(); log('wake');
    if (qs.get('loop') === '1') { wait(3200, function () { if ((L.on === 'pool' ? S.screen === 'pool' : S.screen === L.on)) { load(L.on); } }); }
  }

  /* ---------- 7 · TROUBLE: what happened, is the money safe, one thing to do ---------- */
  var OFF = false;
  function offline() {
    var inP = S.screen === 'pool'; OFF = true; KT.water(false, !inP); var h = inP ? $('#bhead .b-cline') : $('#s-home .p8-head'); if (!h || $('#cnet')) { return; }
    if (inP) { h.classList.add('c-hid'); } else { var hn = $('#p10hint'); if (hn) { hn._t = hn.textContent; hn.textContent = 'Updated 2 min ago'; } }
    h.insertAdjacentHTML(inP ? 'beforebegin' : 'afterend', '<div class="c-net' + (inP ? ' c-net--p' : '') + '" id="cnet" role="status">' + gl('off') + '<span>You’re offline. Your card still works.</span><button type="button" class="c-link" data-c20="retry">Try again</button></div>'); if (inP) { $('#cnet').style.top = (h.offsetTop + (h.offsetHeight - 20) / 2) + 'px'; $('#cnet span').textContent = 'Offline. Your card still works.'; } log('offline');
  }
  function offSheet() {
    Q.sheet({ id: 'cofs', cls: 'c-ofsh', html: Q.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody"><h1 class="r18-np__h" id="cofs">You’re offline</h1><p class="r20-lede">Deposits need a connection. Nothing left your bank, and the money in your Pools is safe.</p></div><div class="r15-dock r20-dock"><button type="button" class="r17-sun r20-sun" data-c20="retry">Try again</button></div>' });
    log('offline:deposit');
  }
  function retry() {
    var n = $('#cnet'), sp = n && $('span', n), b = n && $('button', n); if (!n || !OFF) { return; } hap('tap');
    Q.closeAll(function () {
      sp.textContent = 'Connecting'; b.hidden = true;
      wait(calm ? 0 : 1100, function () { OFF = false; n.classList.add('is-ok'); n.innerHTML = Q.gl('check') + '<span>Back online</span>'; KT.water(true); var hn = $('#p10hint'); if (hn && hn._t) { hn.textContent = hn._t; } var f = $('#s-home .p10-wfront'); if (f && f._L) { f._L.slosh(150); } var bs = $('#bsea'); if (bs && bs._F && S.screen === 'pool') { bs._F.shove(110); } hap('success'); log('online');
        wait(calm ? 400 : 1600, function () { var H = n.offsetHeight; n.style.overflow = 'hidden'; tween(0.24, function (v) { n.style.height = (H * (1 - v)).toFixed(1) + 'px'; n.style.opacity = String(1 - v); }, function () { n.remove(); var hc = $('#bhead .c-hid'); if (hc) { hc.classList.remove('c-hid'); } }); }); });
    });
  }
  function bankSheet() {
    Q.sheet({ id: 'cbks', cls: 'c-bksh', html: Q.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody"><h1 class="r18-np__h" id="cbks">Sign in to Example Bank again</h1><p class="r20-lede">Your bank ended its link with Pool. This can happen after a password change.</p><p class="r20-lede">The money in your Pools is safe and your card still works. Deposits and withdrawals wait until you sign in.</p></div>' +
      '<div class="r15-dock r20-dock r20-dock--2"><button type="button" class="r17-sun r20-sun" data-c20="bankgo">Sign in to Example Bank</button><button type="button" class="r17-quiet r20-q" data-r20="shx">Not now</button></div>' }); log('bank:sheet');
  }
  function bankBack() { BANKOFF = false; var b = $('#cbanks'), wd = $('[data-c20="wd"]'); if (wd) { wd.disabled = false; } if (b) { b.innerHTML = group([bankRow(), r({ act: 'linkbank', lead: gl('plus'), l: 'Link another bank' })], '', 'Linked banks'); } hap('success'); R18.toast('Example Bank is back'); log('bank:back'); }
  /* a card payment the shop hasn't finished: a gas station holds more than you pump, then charges the real amount. $340 less $75 held is $265;
     once it's $41 the Pool is $299 */
  var HELD = 75, REAL = 41;
  function pendHTML(done) {
    return '<button type="button" class="b-rc__r c-pend' + (done ? ' is-done' : '') + '" id="cpend" data-c20="pend"' + (done ? ' disabled' : '') + '><img class="b-rc__f b-face" src="' + D.people.you.face + '" alt=""><span class="b-rc__t"><span class="b-rc__l"><b>You</b> spent on gas</span><span class="b-rc__s">Shell · ' + (done ? '$34 came back' : 'Today · <b>Pending</b>' + Q.gl('chevs', 'c-pend__c')) + '</span></span><span class="k-money b-rc__a">−$' + (done ? REAL : HELD) + '</span></button>';
  }
  function pending() { X.chatList('cabin').push({ k: 'html', h: '<div class="b-row b-rc" data-g="0" data-who="you">' + pendHTML() + '</div>' }); S.bal.cabin = 340 - HELD; X.renderPool(); log('pending'); }
  function pendSheet() {
    Q.sheet({ id: 'cpds', cls: 'c-pdsh', html: Q.topHTML('shx', 'close', 'Close') + '<div class="r18-sbody"><h1 class="r18-np__h" id="cpds">$75 is on hold at Shell</h1><p class="r20-lede">Gas stations hold more than you pump, then charge the real amount. The rest goes back to Cabin weekend on its own.</p><ul class="r18-set r20-set r20-rcpt">' +
      Q.row({ l: 'Held for now', v: Q.cents(HELD) }) + Q.row({ l: 'Real amount by', v: dayIn(3) }) + '</ul></div><div class="r15-dock r20-dock"><button type="button" class="r17-sun r20-sun" data-c20="pendok">Got it</button></div>' }); log('pending:sheet');
  }
  function pendDone() { Q.closeTop(function () { wait(calm ? 0 : 1500, function () { var p = $('#cpend'); if (!p) { return; } p.outerHTML = pendHTML(true); Q.setTotal(340 - REAL, 2); hap('success'); log('pending:done'); }); }); }

  /* ---------- taps ---------- */
  window.addEventListener('click', function (e) {
    if (!ready || !e.target.closest) { return; }
    if (OFF && e.target.closest('[data-plus], [data-t="newPool"], #bcomp [data-r13="plus"], #s-pool .b-plus')) { e.preventDefault(); e.stopImmediatePropagation(); hap('tap'); offSheet(); return; }
    var t = e.target.closest('[data-c20]'); if (!t || t.disabled) { return; } var k = t.getAttribute('data-c20');
    if (LS && k !== 'nb' && k !== 'less') { return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (k === 'nb') { nbTap(t); return; }
    if (k === 'less') { t.closest('.c-st').classList.remove('is-open'); aria(); hap('tick'); return; }
    hap('tap');
    var P = { settings: openSettings, money: openMoney, cards: openCards, details: openDetails, privacy: openPrivacy, notif: openNotif, 'delete': openDelete, bankfix: bankSheet, bankinfo: bankInfo, pend: pendSheet, pendok: pendDone, retry: retry }[k]; if (P) { P(); return; }
    if (k === 'drops') { slideAcct(true); return; } if (k === 'toacct') { slideAcct(false); return; }
    if (k === 'each') { var op = t.getAttribute('aria-expanded') !== 'true'; t.setAttribute('aria-expanded', String(op)); $$('.c-each').forEach(function (x) { x.hidden = !op; }); return; }
    if (k === 'peel') { var n = $('#r16path [data-r16="opensealed"]'); if (n) { n.click(); } return; }
    if (k === 'team') { Q.closeAll(function () { window.R19.team.open(); }); return; }
    if (k === 'terms') { R18.toast('The terms open here'); return; } if (k === 'soon') { R18.toast(t.getAttribute('data-m') || 'This opens its editor'); return; } if (k === 'linkbank') { R18.toast('Bank linking opens here'); return; }
    if (k === 'card') { var pid = t.getAttribute('data-pid'); R18.popAll(true); window.P8.showPool(pid); wait(calm ? 60 : 420, function () { var b = $('#s-pool [data-t="card"]'); if (b) { b.click(); } }); return; }
    if (k === 'use') { R18.popAll(true); window.P8.go('home'); wait(calm ? 0 : 200, function () { Q.startWith(); }); return; }
    if (k === 'wd') { window.R20.confirm(KEPT()); return; }
    if (k === 'sw') { var w = t.getAttribute('data-k'); ON[w] = !ON[w]; t.setAttribute('aria-checked', String(ON[w])); log('sw:' + w + ':' + ON[w]); return; }
    if (k === 'who') { choose({ title: 'Who can message you', v: WHOM, opts: [['Everyone', 'Everyone', 'People you share no Pool with go to Requests'], ['Pools only', 'People in your Pools', '']], on: function (v) { WHOM = v; $('[data-c20="who"] .c-r__v').textContent = v; } }); return; }
    if (k === 'np') { var q = t.getAttribute('data-pid'); choose({ title: D.pool(q).name, v: PN[q], opts: [['all', 'Everything', 'Chat, photos, plans and money'], ['money', 'Just money', 'Deposits and spends'], ['none', 'Off', 'Card and bank alerts still come']], on: function (v) { PN[q] = v; $('#cnp').innerHTML = group(poolRows(), '', 'Your Pools'); } }); return; }
    if (k === 'next') { choose({ title: 'Who organizes Apartment 4B next?', v: NEXT, opts: [['sam', 'Owen'], ['leo', 'Tess']], on: function (v) { NEXT = v; $('.c-link--in').textContent = D.people[v].name; } }); return; }
    if (k === 'pick') { $$('[data-c20="pick"]').forEach(function (b) { b.setAttribute('aria-checked', String(b === t)); }); var c = CH; if (c) { c.on(t.getAttribute('data-v')); } wait(calm ? 0 : 160, function () { Q.closeTop(); }); return; }
    if (k === 'unlink') { alertBox('Remove Example Bank?', 'You’ll need a linked bank to deposit or withdraw. Money already in Pool stays put.', 'Cancel', 'Remove', 'unlinkgo'); return; }
    if (k === 'unlinkgo') { $('.r19-sys').remove(); Q.closeTop(function () { R18.toast('Bank removed (example)'); }); return; }
    if (k === 'signout') { alertBox('Sign out of Pool?', 'Your Pools and your money stay as they are. Sign back in with your number.', 'Cancel', 'Sign out', 'signgo'); return; }
    if (k === 'alx') { var a = $('.r19-sys'); if (a) { a.remove(); } return; }
    if (k === 'signgo' || k === 'bye') { var u = new URL(location.href); ['c', 'you', 'have'].forEach(function (x) { u.searchParams.delete(x); }); u.searchParams.set('s', 'welcome'); location.href = u.pathname + u.search; return; }
    if (k === 'delgo') { t.disabled = true; Q.faceId(sec('cdel'), function () { gone(); }); return; }
    if (k === 'bankgo') { Q.closeTop(function () { wait(calm ? 0 : 400, bankBack); }); return; }
    if (k === 'newpool') { R18.newPool({ from: 'home', step: 1 }); return; } if (k === 'newmsg') { R18.newmsg(); return; }
  }, true);

  /* ---------- the rating flow: swap YOU's options in place ---------- */
  var RR = window.ROUND_RATE || {}, cur0 = RR.current, swap0 = RR.swap;
  window.ROUND_RATE = {
    current: function (id) { return id === 'YOU' ? YOU : cur0 ? cur0(id) : null; },
    swap: function (id, v) {
      if (id !== 'YOU') { return swap0 ? swap0(id, v) : false; }
      YOU = v; VIEW = 'acct'; R18.popAll(true); try { var u = new URL(location.href); u.searchParams.set('you', v); history.replaceState(null, '', u.pathname + u.search); } catch (e) {}
      window.R16.renderYou(); return true;
    }
  };

  /* ---------- deep links ---------- */
  function route() {
    var P = { settings: openSettings, money: openMoney, cards: openCards, details: openDetails, privacy: openPrivacy, notif: openNotif, 'delete': openDelete }[C];
    if (P) { NOW = true; if (YOU === '1' && C !== 'settings') { openSettings(); } P(); NOW = false; }
    else if (C === 'gone') { gone(); } else if (C === 'lock') { openLock(); } else if (C === 'caught') { caught(); wait(calm ? 0 : 200, function () { var s = $('#r17msc'); if (s && qs.get('end') !== '0') { s.scrollTop = s.scrollHeight; } }); }
    else if (C === 'nomoments') { noMoments(); } else if (C === 'noinbox') { noInbox(); } else if (C === 'nodiscover') { noDiscover(); }
    else if (C === 'load') { load(qs.get('on') || 'home'); } else if (C === 'offline') { offline(); } else if (C === 'still') { wait(calm ? 0 : 900, offline); }
    else if (C === 'bank') { BANKOFF = true; NOW = true; openSettings(); openMoney(); NOW = false; wait(calm ? 0 : 700, bankSheet); } else if (C === 'pending') { pending(); if (qs.get('open') === '1') { wait(calm ? 0 : 400, pendSheet); } }
    log('route:' + C);
  }
  window.C20 = { you: you, top: function () { return !qs.get('r16'); }, log: LOG, caught: caught, load: load, wake: wake, total: total, shares: SHARES, gone: gone, state: function () { return { off: OFF, you: YOU, view: VIEW, still: KT && KT.WK.k }; } };

  document.addEventListener('DOMContentLoaded', function () {
    if (!init()) { return; }
    if (qs.get('new') === '1') { html.classList.add('c-fresh'); return; }
    if (S.screen === 'you' || C) { if (C !== 'pending') { Q.keep(85); } if (S.screen === 'you') { window.R16.renderYou(); } }
    /* Moments always ends in the water */
    var mo = new MutationObserver(function () { if (S.screen === 'moments') { if (C === 'nomoments') { noMoments(); } else if (C !== 'load') { caught(); } } }); mo.observe($('#app'), { childList: true, subtree: true });
    var go = function () { wait(C === 'load' ? 0 : 60, route); };
    if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(go); } else { go(); }
  });
})();
