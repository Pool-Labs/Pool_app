/* Round review panel (new format, 12 Dec, from his note: "show me the examples in a more clear way and show the differences exactly and
   display the options better"). Not part of the app's design. A slim handle on the right edge opens it; ?review=1 opens it on load;
   ?still=1 hides all of this. Sections: the options as phone previews · what changed, each as a before/after you drag to compare with
   numbered markers on exactly what changed, plus both clips side by side · play it in the prototype · rate · keep or cut, each with its
   clip · Copy my ratings. Ratings save in localStorage under the config's KEY (wrapped in try/catch). Images load only when it opens.
   Round 16: every round-specific hook (the app's API, the option links, the version) lives in the config at the top. The lock (16c): options
   marked before are faded; an empty keep-or-cut list hides its section. Round 17: config only (four screens to rate, no options). Round 19: URLS (plays that open as links). Round 18: two generic hooks, ROUND.topTitle/topSub (a heading over TOP) and ROUND.changesSub; 18g: c.beside (pictures under a compare) and ROUND.handle. The lock (17d): two generic hooks, ROUND.optsAfter (the options after What
   changed) and ROUND.changesTitle. 17e: a second options group (OPTS2, its own links and current option), TOP (changes shown right after the
   first options) and a change with clips only (c.caps for their captions). */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('still') === '1') { document.documentElement.classList.add('r6-still'); window.R6SW = { still: true, at: function () {}, refresh: function () {} }; return; }
  window.R6SW = { still: false, at: function () {}, refresh: function () {} };
  /* ======================= this round's config: the only part a round changes ======================= */
  var V = '?v=19i';                                   /* versions every asset and link, so a QR never opens an old Safari tab */
  var KEY = 'r19i-ratings';                           /* where the ratings live in localStorage (this round's own) */
  var APP = function () { return window.R19; };       /* the round's API: .play(kind) */
  var OBQ = function () { var v = qs.get('ob'); return /^[123]$/.test(v || '') ? v : '2'; };
  var LINK = function (opt, extra) { return location.pathname + '?s=welcome&ob=' + opt + (extra || '') + '&v=19i&review=1'; };
  var CUR1 = OBQ;
  var LINK2 = LINK, CUR2 = CUR1;
  var NEEDS = {};
  /* plays that need a reload (a different start, or &idv=): the panel opens them as links, keeping the current option */
  var URLS = {
    signup: function () { return location.pathname + '?ob=' + OBQ() + '&r19=signup&v=19i'; },
    invited: function () { return location.pathname + '?ob=' + OBQ() + '&r19=invited&v=19i'; },
    firstadd: function () { return location.pathname + '?ob=' + OBQ() + '&new=1&path=invited&s=pool&p=cabin&first=1&r19=firstadd&v=19i'; },
    scan: function () { return location.pathname + '?ob=' + OBQ() + '&idv=scan&new=1&path=invited&s=pool&p=cabin&first=1&r19=firstadd&v=19i'; },
    review: function () { return location.pathname + '?ob=' + OBQ() + '&idv=review&new=1&path=invited&s=pool&p=cabin&first=1&r19=firstadd&v=19i'; },
    returning: function () { return location.pathname + '?ob=' + OBQ() + '&r19=returning&v=19i'; },
    question: function () { return location.pathname + '?ob=' + OBQ() + '&s=signup&at=question&v=19i'; },
    you: function () { return location.pathname + '?ob=' + OBQ() + '&s=you&new=1&path=invited&v=19i'; },
    softask: function () { return location.pathname + '?ob=' + OBQ() + '&new=1&path=invited&s=pool&p=cabin&first=1&r19=softask&v=19i'; },
    mismatch: function () { return location.pathname + '?ob=' + OBQ() + '&idv=mismatch&new=1&path=invited&s=pool&p=cabin&first=1&r19=firstadd&v=19i'; },
    cardsheet: function () { return location.pathname + '?ob=' + OBQ() + '&new=1&path=invited&pend=1&r19=cardsheet&v=19i'; },
    onitsway: function () { return location.pathname + '?ob=' + OBQ() + '&new=1&path=invited&s=pool&p=cabin&pend=1&r19=settle&v=19i'; },
    wallet: function () { return location.pathname + '?ob=' + OBQ() + '&new=1&path=invited&pend=1&r19=cardsheet&v=19i'; },
    walletnative: function () { return location.pathname + '?ob=' + OBQ() + '&new=1&path=invited&pend=1&r19=cardsheet&wallet=native&v=19i'; }
  };
  /* Round 19 · onboarding and sign-up (r19/BRIEF.md, 20 Dec): one choice (when the trust moment happens), then everything new */
  var ROUND = { title: 'Round 19 · Onboarding and sign-up', handle: '19i', status: 'Two first impressions (on your own, and from Kayla’s invite) and one trust moment (the check and your bank). Three options for when the trust moment happens; everything else is shared. Every screen is new.',
                optsTitle: 'When the trust moment happens', optsSub: 'Tap one to start sign-up with it, on your phone. Each one’s whole trust moment, moving, is under New.',
                topTitle: '', topSub: '',
                changesTitle: 'New', changesSub: 'No before: every screen is new. Each with its clip or its steps.' };
  var OPTS = [{ id: '1', name: 'At the door', state: 'Right after sign-up, before Home (Cash App, Chime)', img: 'o-ob1' },
              { id: '2', name: 'At the first add', state: 'One sheet the first time you add money (Partiful)', img: 'o-ob2' },
              { id: '3', name: 'With your card', state: 'Your card, under R16’s white cover, is the progress; it peels to Pool’s own card for this Pool', img: 'o-ob3' }];
  var OPTS2 = null, FMARKS = {};
  var TOP = [];
  /* new (no before) */
  var CHANGES = [
    { title: 'The trust moment in each option, moving', fresh: true, clipsOnly: true, clips: ['k-ob1', 'k-ob2', 'k-ob3'], caps: ['1 · At the door', '2 · At the first add', '3 · With your card'], play: 'firstadd' },
    { title: 'Signing up on your own', fresh: true, steps: [['s-welcome', 'The welcome: two example Pools riding the water, every word above the line'], ['s-phone', 'Your number'], ['s-code', 'The code, filled in from Messages'], ['s-email', 'Your email: receipts and card updates (19e)'], ['s-face', 'Your face drops into the water'], ['s-at', 'Your @, checked as you type'], ['s-bday', 'Your birthday; one line: your Pool account and your wallet with our card partner']],
      clips: ['k-signup'], caps: ['Sign up on your own (option 2)'], play: 'signup' },
    { title: 'The one question and the New Pool it opens', fresh: true, steps: [['s-question', 'What’s your first Pool for?'], ['s-np-trip', 'A trip: “Cabin weekend” filled in and selected, Next ready'], ['s-np-home', 'Roommates: “Apartment 4B”, monthly'], ['s-dx-look', 'Just looking: Discover’s Hangouts']], play: 'question' },
    { title: 'From Kayla’s invite', fresh: true, steps: [['s-invite-welcome', 'Her invite is the welcome: who’s in, the plan, Jump in'], ['s-jump', 'After your birthday, the cannonball into her Pool'], ['s-softask', 'After the first minute: notifications, a soft ask'], ['s-you', 'You: your path, two steps done, filling from the bottom']],
      clips: ['k-invited'], caps: ['From her invite to the cannonball (option 2)'], play: 'invited' },
    { title: 'The check and your bank', fresh: true, steps: [['s-why', 'Why, in one screen: three plain rows'], ['s-details', 'Confirm your details: filled in from sign-up, only the address to type'], ['s-check', 'The check: usually right away'], ['s-bank', 'Link a bank account in your name (bank accounts only)'], ['s-handoff', 'You sign in at your bank, not here'], ['s-add', 'Back to the add: ready to spend Wed, Dec 30 (5 business days), and why, right under it'], ['s-add-on', 'Add automatically on: the schedule slides in']], play: 'firstadd' },
    { title: 'Money on its way', fresh: true, steps: [['s-onitsway', 'The Pool page: $340 ready, “+$50 on its way”, a lighter band on the same water'], ['s-home-pend', 'Home: the tile, and your card “works Wed, Dec 30”'], ['s-settled', 'Settled: the band merges into the water, $390']], play: 'onitsway' },
    { title: 'Your card', fresh: true, steps: [['s-cardsheet', 'Tap your card on Home: R15’s card layout (Details and Freeze at the top, Tap to pay), Pool’s own card, Add to Apple Wallet'], ['s-carddetails', 'Details: Face ID, then the number, expiry and CVV wipe in on Pool’s card. Note: these three fields are the card partner’s secure frames (Secure Elements)'], ['s-artpartner', 'If Pool may not draw its own face yet (&art=partner): the partner’s standard card']], play: 'cardsheet' },
    { title: 'Add to Apple Wallet (19i, 24 Dec)', fresh: true, steps: [['s-w-card', 'Your card: until it’s in Apple Wallet, Apple’s own button is the main action (an iPhone app can only tap to pay through Apple Pay)'], ['s-w-clip', 'Today, with our card partner: their App Clip card (their design)'], ['s-w-intro', 'Apple’s sheet: iPhone or Apple Watch'], ['s-w-terms', 'The bank’s terms'], ['s-w-done', 'Card Ready'], ['s-w-back', 'Back to Pool from the App Clip'], ['s-w-added', 'Added to Apple Wallet, and now Tap to pay'], ['s-w-pay', 'Tap to pay opens Apple Pay with the card']], clips: ['k-wallet'], caps: ['From your card to Apple Wallet and back'], play: 'wallet' },
    { title: 'When the check needs more', fresh: true, steps: [['s-mismatch', 'We couldn’t match your address: “Fix my address”, and three other ways'], ['s-ssn', 'Your Social Security number: 9 digits, masked'], ['s-scan', 'A photo of your ID, auto-captured'], ['s-selfie', 'A selfie in a circle'], ['s-widget', 'Our card partner’s own check, framed by Pool'], ['s-review', 'A closer look: never a dead end']], play: 'mismatch' },
    { title: 'Someone new, and someone coming back', fresh: true, steps: [['s-home', 'An empty Home: the slot where your first card lands, New Pool in thumb reach'], ['s-home3', 'Option 3, in a Pool: “Your card” behind the Pool’s card'], ['s-faceid', 'Face ID, after the first add'], ['s-person', 'Talk to a person, from every trust screen'], ['s-return', 'I have an account: phone, code, Face ID']], play: 'returning' }];
  var SEE = [['signup', 'Sign up on your own'], ['invited', 'Come from Kayla’s invite'], ['firstadd', 'Your first add'], ['mismatch', 'When the details don’t match'], ['scan', 'When the ID needs a photo'], ['review', 'A closer look'], ['onitsway', 'Money on its way, then settled'], ['cardsheet', 'Your card and its details'], ['wallet', 'Add to Apple Wallet (today, through the App Clip)'], ['walletnative', 'Add to Apple Wallet, straight from Pool (later)'], ['returning', 'Come back to your account']];
  var RATE = [['OPT-1', 'Option 1 · At the door'], ['OPT-2', 'Option 2 · At the first add'], ['OPT-3', 'Option 3 · With your card'], ['WELCOME', 'The first impression (the welcome)'], ['QUESTION', 'The one question and its New Pool'], ['INVITED', 'The invited path'], ['TRUST', 'The check and the bank screens'], ['WALLET', 'Add to Apple Wallet']];
  var KEEPS = [['facedrop', 'Your face drops into the water', 'k-facedrop'], ['codefill', 'The code fills in from Messages', 'k-codefill'], ['softask', 'Notifications: a soft ask after the first minute', 's-softask'],
               ['autotimeline', 'Add automatically’s timeline', 's-add'], ['talkperson', 'Talk to a person on every trust screen', 's-person'], ['pathstart', 'Your path starts with “On Pool” done', 's-you'], ['fancards', 'The welcome’s floating cards', 'k-fancards']];
  var PLAY = { facedrop: 'signup', codefill: 'signup', softask: 'softask', autotimeline: 'firstadd', talkperson: 'firstadd', pathstart: 'you', fancards: 'signup' };
  var PICKS = null;
  var FEEL = { title: 'Feel it', rows: [['feel', 'Feel the ticks and the check’s success']], sw: 'Tap this switch: you should feel a tick',
               note: 'Feel the switch but not the ticks? Your iPhone is on iOS 26.5 or later, where Apple stopped haptics from a page. The app will use real haptics. The water tilts once you allow motion on your first tap.' };
  /* ======================= end of config ======================= */
  var R = {};
  try { R = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { R = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {} }
  function src(n) { return 'review/' + n + '.webp' + V; }

  /* ---- look: DESIGN.md (white, ink, Figtree 16/14/13, Fraunces title, one sun button, no all-caps labels) ---- */
  var css = '' +
    '#r9h{position:fixed;z-index:9000;right:0;top:50%;width:22px;height:110px;margin-top:-55px;padding:0;border:0;border-radius:12px 0 0 12px;background:rgba(23,43,71,.62);color:#fff;font:700 11px/1 Figtree,system-ui,sans-serif;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#r9h span{writing-mode:vertical-rl;-webkit-writing-mode:vertical-rl;white-space:nowrap}' +
    '#r9s{position:fixed;inset:0;z-index:9001;background:rgba(23,43,71,.28);opacity:0;pointer-events:none;transition:opacity .22s}' +
    '#r9p{position:fixed;z-index:9002;top:0;right:0;bottom:0;width:min(430px,100vw);transform:translateX(105%);transition:transform .32s cubic-bezier(.2,.9,.25,1),visibility 0s linear .32s;background:#fff;color:#172B47;overflow:auto;visibility:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;box-sizing:border-box;padding:calc(env(safe-area-inset-top,0px) + 16px) 20px calc(env(safe-area-inset-bottom,0px) + 32px);font:400 16px/1.4 Figtree,system-ui,sans-serif}' +
    '.r9open #r9s{opacity:1;pointer-events:auto}.r9open #r9p{transform:none;visibility:visible;transition:transform .32s cubic-bezier(.2,.9,.25,1),visibility 0s;box-shadow:-20px 0 50px -30px rgba(23,43,71,.5)}' +
    '#r9p .t{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}' +
    '#r9p h2{margin:6px 0 0;font:900 26px/1.05 Fraunces,serif;font-variation-settings:"SOFT" 100,"WONK" 1,"opsz" 144;letter-spacing:-.02em}' +
    '#r9p .x{flex:none;width:44px;height:44px;border:0;border-radius:22px;background:#F4F6F8;color:#172B47;font:600 22px/1 Figtree,sans-serif;cursor:pointer}' +
    '#r9p .st{margin:8px 0 0;font-size:14px;color:#4E5B6E}' +
    '#r9p h3{margin:32px 0 4px;font:700 16px/1.3 Figtree,sans-serif;color:#172B47}' +
    '#r9p .sub{margin:0 0 12px;font-size:14px;color:#4E5B6E}' +
    /* options as phone previews */
    '#r9p .ops{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}' +
    '#r9p .op{display:flex;flex-direction:column;gap:6px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}' +
    '#r9p .op .ph{display:block;width:100%;aspect-ratio:390/844;border-radius:14px;overflow:hidden;background:#F4F6F8;box-shadow:0 0 0 1px #E9ECF0}' +
    '#r9p .op .ph img{display:block;width:100%;height:100%;object-fit:cover}' +
    '#r9p .op.on .ph{box-shadow:0 0 0 2px #fff,0 0 0 4px #172B47}' +
    '#r9p .op.cut .ph img{opacity:.55}' +
    '#r9p .op b{font-size:14px;line-height:1.25}#r9p .op em{font-style:normal;font-size:13px;color:#4E5B6E;margin-top:-4px}' +
    /* a change: drag-to-compare */
    '#r9p .ch{margin:16px 0 0;padding:16px 0 0;border-top:1px solid #E9ECF0}' +
    '#r9p .ch h4{margin:0 0 10px;font:700 16px/1.3 Figtree,sans-serif}#r9p .ch h4 i{font-style:normal;font-weight:600;font-size:13px;color:#4E5B6E;margin-left:6px}' +
    '#r9p .cmp{position:relative;width:100%;border-radius:14px;overflow:hidden;background:#F4F6F8;box-shadow:0 0 0 1px #E9ECF0;--x:30%;touch-action:pan-y;user-select:none;-webkit-user-select:none}' +
    '#r9p .cmp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}' +
    '#r9p .cmp .bf{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--x)) 0 0)}' +
    '#r9p .cmp .bar{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 0 1px rgba(23,43,71,.18);pointer-events:none}' +
    '#r9p .cmp .kn{position:absolute;top:50%;left:var(--x);width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:20px;background:#fff;box-shadow:0 6px 18px -6px rgba(23,43,71,.45);display:grid;place-items:center;pointer-events:none}' +
    '#r9p .cmp .kn svg{width:22px;height:22px}' +
    '#r9p .cmp .lb{position:absolute;top:8px;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,.92);font:700 13px/1.2 Figtree,sans-serif;color:#172B47;pointer-events:none}' +
    '#r9p .cmp .lb.l{left:8px}#r9p .cmp .lb.r{right:8px}' +
    '#r9p .cmp .mk{position:absolute;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:12px;background:#FFD83A;color:#172B47;font:700 13px/24px Figtree,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff,0 4px 10px -4px rgba(23,43,71,.5);pointer-events:none;transition:opacity .14s}' +
    '#r9p .cmp .mk.hid{opacity:0}' +
    '#r9p .cmp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;-webkit-appearance:none;appearance:none}' +
    '#r9p .nt{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}' +
    '#r9p .nt li{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.4}' +
    '#r9p .nt li b{flex:none;width:24px;height:24px;border-radius:12px;background:#FFD83A;font:700 13px/24px Figtree,sans-serif;text-align:center}' +
    /* clips side by side, and the new flow's steps */
    '#r9p .cl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 0}#r9p .cl.one{grid-template-columns:1fr}#r9p .cl.three{grid-template-columns:1fr 1fr 1fr;gap:8px}' +
    '#r9p .cl figure{margin:0}#r9p .cl figcaption{font:700 13px/1.3 Figtree,sans-serif;margin:0 0 6px}' +
    '#r9p .cl img{display:block;width:100%;border-radius:12px;box-shadow:0 0 0 1px #E9ECF0;background:#F4F6F8}#r9p .cl img.cr{aspect-ratio:366/237;object-fit:cover}' +
    '#r9p .stp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#r9p .stp figure{margin:0}' +
    '#r9p .stp img{display:block;width:100%;aspect-ratio:390/844;object-fit:cover;border-radius:12px;box-shadow:0 0 0 1px #E9ECF0;background:#F4F6F8}' +
    '#r9p .stp figcaption{display:flex;gap:6px;margin-top:6px;font-size:13px;line-height:1.3}#r9p .stp figcaption b{flex:none;width:20px;height:20px;border-radius:10px;background:#FFD83A;font:700 12px/20px Figtree,sans-serif;text-align:center}' +
    '#r9p .row2{display:flex;gap:8px;margin-top:10px}' +
    '#r9p .q{flex:1;min-height:44px;border:0;border-radius:22px;background:#F4F6F8;color:#172B47;font:700 14px/1.2 Figtree,sans-serif;cursor:pointer}' +
    /* play it: quiet rows */
    '#r9p .pl{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:0;border:0;border-bottom:1px solid #E9ECF0;background:none;color:#172B47;font:400 16px/1.3 Figtree,sans-serif;text-align:left;cursor:pointer}' +
    '#r9p .pl .pi{flex:none;width:32px;height:32px;border-radius:16px;background:#F4F6F8;display:grid;place-items:center}#r9p .pl .pi svg{width:12px;height:12px;margin-left:2px}' +
    '#r9p .pl span.tx{flex:1}#r9p .pl .cv{flex:none;color:#56627A}' +
    /* rate, keep or cut */
    '#r9p .sg{display:inline-flex;padding:3px;border-radius:14px;background:#F4F6F8;gap:2px}' +
    '#r9p .sg button{min-width:64px;height:38px;border:0;border-radius:11px;background:none;color:#172B47;font:700 14px Figtree,sans-serif;cursor:pointer}#r9p .sg button.on{background:#172B47;color:#fff}' +
    '#r9p .rt{padding:12px 0;border-bottom:1px solid #E9ECF0}#r9p .rt p{margin:0 0 8px;font-weight:700;font-size:16px}' +
    '#r9p .rr{display:flex;gap:8px;align-items:center}' +
    '#r9p select{height:44px;border:0;border-radius:14px;background:#F4F6F8;padding:0 10px;font:600 16px Figtree,sans-serif;color:#172B47}' +
    '#r9p input.no{display:block;width:100%;box-sizing:border-box;height:44px;margin-top:8px;padding:0 12px;border:0;border-radius:14px;background:#F4F6F8;font:400 16px Figtree,sans-serif;color:#172B47}' +
    '#r9p .kc{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #E9ECF0}' +
    '#r9p .kc .th{flex:none;width:56px;height:56px;padding:0;border:0;border-radius:12px;overflow:hidden;background:#F4F6F8;box-shadow:0 0 0 1px #E9ECF0;cursor:pointer}#r9p .kc .th img{width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}' +
    '#r9p .kc span{flex:1;font-weight:600;font-size:14px;line-height:1.3}' +
    '#r9p .kc .sg button{min-width:52px}' +
    '#r9p .cp{display:block;width:100%;height:52px;margin-top:20px;border:0;border-radius:26px;background:#FFD83A;color:#172B47;font:700 16px Figtree,sans-serif;cursor:pointer}' +
    '#r9p textarea{display:none;width:100%;box-sizing:border-box;min-height:96px;margin-top:10px;padding:10px;border:1px solid #E9ECF0;border-radius:12px;font:400 14px/1.4 ui-monospace,Menlo,monospace}' +
    '#r9p .f{margin:16px 0 0;font-size:13px;color:#56627A}' +
    '#r9p .ops4{grid-template-columns:repeat(4,1fr);gap:8px}#r9p .ops4 .op .ph{aspect-ratio:780/1000}' +
    '#r9p .stp.rows{grid-template-columns:1fr;gap:12px}#r9p .stp.rows img{aspect-ratio:auto;height:auto}' +
    '#r9p .sw{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;border-bottom:1px solid #E9ECF0;font-size:16px}' +
    '#r9p .sw input{flex:none;width:51px;height:31px;margin:0;accent-color:#172B47}' +
    '#r9p .sw input:focus-visible{outline:2px solid #172B47;outline-offset:3px}' +
    '@media (prefers-reduced-motion: reduce){#r9p,#r9s{transition:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ARROWS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" fill="none" stroke="#172B47" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PLAYI = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1.2v9.6L10.4 6z" fill="#172B47"/></svg>';
  var handle = document.createElement('button'), scrim = document.createElement('div'), panel = document.createElement('div');
  handle.id = 'r9h'; handle.type = 'button'; scrim.id = 'r9s'; panel.id = 'r9p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', ROUND.title + ' review');

  function line() {
    var out = RATE.map(function (r) { var v = R[r[0]] || {}; if (!v.yn && !v.n && !v.note) { return ''; } return r[0] + ' ' + (v.yn || '-') + ' ' + (v.n || '-') + (v.note ? ' "' + v.note.replace(/"/g, '\'') + '"' : ''); }).filter(Boolean);
    var kc = R.KC || {}, kcl = KEEPS.filter(function (k) { return kc[k[0]]; }).map(function (k) { return k[0] + '=' + kc[k[0]]; });
    if (kcl.length) { out.push('KEEPCUT ' + kcl.join(' ')); }
    return out.join('\n');
  }
  function change(c, i) {
    var h = '<div class="ch"><h4>' + (i + 1) + ' · ' + esc(c.title) + (c.fresh ? '<i>New</i>' : '') + '</h4>';
    if (c.clipsOnly) {
      /* clips only */
    } else if (c.steps) {
      h += '<div class="stp' + (c.rows ? ' rows' : '') + '">' + c.steps.map(function (s, j) { return '<figure><img src="' + src(s[0]) + '" alt="' + esc(s[1]) + '" loading="lazy"><figcaption><b>' + (j + 1) + '</b><span>' + esc(s[1]) + '</span></figcaption></figure>'; }).join('') + '</div>';
    } else {
      h += '<div class="cmp" data-cmp style="aspect-ratio:' + c.w + '/' + c.h + '"><img src="' + src(c.after) + '" alt="After: ' + esc(c.title) + '">' +
        '<div class="bf"><img src="' + src(c.before) + '" alt="Before: ' + esc(c.title) + '"></div><div class="bar"></div><div class="kn">' + ARROWS + '</div>' +
        '<span class="lb l">Before</span><span class="lb r">After</span>' +
        c.marks.map(function (m, j) { return '<span class="mk" data-mx="' + (m[0] / c.w * 100).toFixed(2) + '" style="left:' + (m[0] / c.w * 100).toFixed(2) + '%;top:' + (m[1] / c.h * 100).toFixed(2) + '%">' + (j + 1) + '</span>'; }).join('') +
        '<input type="range" min="0" max="100" value="30" aria-label="Drag to compare before and after: ' + esc(c.title) + '"></div>' +
        '<ol class="nt">' + c.marks.map(function (m, j) { return '<li><b>' + (j + 1) + '</b><span>' + esc(m[2]) + '</span></li>'; }).join('') + '</ol>';
      /* 18g: c.beside, the same state with another wording (a picture each, captioned) */
      if (c.beside) { h += '<div class="stp" style="margin-top:12px;grid-template-columns:1fr 1fr">' + c.beside.map(function (s) { return '<figure><img src="' + src(s[0]) + '" alt="' + esc(s[1]) + '" loading="lazy"><figcaption><span>' + esc(s[1]) + '</span></figcaption></figure>'; }).join('') + '</div>'; }
    }
    if (c.clips) {
      h += '<div class="cl' + (c.clips.length === 1 ? ' one' : '') + (c.clips.length === 3 ? ' three' : '') + '">' + c.clips.map(function (n, j) {
        var cap = c.caps ? c.caps[j] : c.clips.length === 1 ? 'The whole flow, moving' : (j ? 'After, moving' : 'Before, moving');
        return '<figure><figcaption>' + cap + '</figcaption><img data-clip="' + n + '"' + (c.crop ? ' class="cr" style="object-position:50% ' + c.crop[j] + '"' : '') + ' src="' + src(n) + '" alt="' + esc(c.title) + ', ' + cap.toLowerCase() + '" loading="lazy"></figure>';
      }).join('') + '</div>';
    }
    h += '<div class="row2">' + (c.clips ? '<button type="button" class="q" data-replay>Replay ' + (c.clips.length > 2 ? 'all' : c.clips.length > 1 ? 'both' : 'it') + '</button>' : '') +
      '<button type="button" class="q" data-see="' + c.play + '">Try it in the prototype</button></div></div>';
    return h;
  }
  function paint() {
    var op = CUR1(), op2 = CUR2(), kc = R.KC || {};
    TOP.forEach(function (c) { if (c.dyn) { c.after = 'f-after-' + op; c.marks = FMARKS[op] || FMARKS['1']; c.title = 'Discover: 17d (no filter) | option ' + op; } });
    var nums = '<option value="">1–10</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option>' + n + '</option>'; }).join('');
    var group = function (list, cur, attr, title, sub) {
      return '<h3>' + esc(title || 'The options') + '</h3><p class="sub">' + esc(sub || 'Tap one to open it.') + '</p><div class="ops">' + list.map(function (o) {
        return '<button type="button" class="op' + (cur === o.id ? ' on' : '') + (o.state === 'Cut' || o.before ? ' cut' : '') + '" ' + attr + '="' + o.id + '" aria-pressed="' + (cur === o.id) + '"><span class="ph"><img src="' + src(o.img) + '" alt="Option ' + o.id + ', ' + esc(o.name) + '"></span><b>' + o.id + ' · ' + esc(o.name) + '</b><em>' + esc(o.state) + '</em></button>';
      }).join('') + '</div>';
    };
    var opsH = (OPTS.length ? group(OPTS, op, 'data-opt', ROUND.optsTitle, ROUND.optsSub) : '') + (ROUND.topTitle && TOP.length ? '<h3>' + esc(ROUND.topTitle) + '</h3>' + (ROUND.topSub ? '<p class="sub">' + esc(ROUND.topSub) + '</p>' : '') : '') + TOP.map(function (c, i) { return change(c, i); }).join('');
    var ops2H = OPTS2 ? group(OPTS2, op2, 'data-opt2', ROUND.opts2Title, ROUND.opts2Sub) : '';
    var chH = '<h3>' + esc(ROUND.changesTitle || 'What changed') + '</h3><p class="sub">' + esc(ROUND.changesSub || 'Drag across each picture: before on the left, after on the right. The numbers mark exactly what changed.') + '</p>' + CHANGES.map(change).join('');
    panel.innerHTML = '<div class="t"><div><h2>' + esc(ROUND.title) + '</h2><p class="st">' + esc(ROUND.status) + '</p></div><button type="button" class="x" data-x aria-label="Close">×</button></div>' +
      (ROUND.optsAfter ? chH + opsH : opsH + chH) + ops2H +
      '<h3>Play it</h3>' + SEE.map(function (d) { return '<button type="button" class="pl" data-see="' + d[0] + '"><span class="pi">' + PLAYI + '</span><span class="tx">' + esc(d[1]) + '</span><span class="cv" aria-hidden="true">›</span></button>'; }).join('') +
      (PICKS ? '<h3>' + esc(PICKS.title) + '</h3><p class="sub">' + esc(PICKS.sub) + '</p><div class="ops ops4">' + PICKS.items.map(function (it) {
        var cur = (new URLSearchParams(location.search).get(PICKS.param) || PICKS.items[0][0]) === it[0];
        return '<button type="button" class="op' + (cur ? ' on' : '') + '" data-pick="' + it[0] + '" aria-pressed="' + cur + '"><span class="ph"><img src="' + src(it[2]) + '" alt="' + esc(PICKS.title + ': ' + it[1]) + '" loading="lazy"></span><b>' + esc(it[1]) + '</b></button>';
      }).join('') + '</div>' : '') +
      (FEEL ? '<h3>' + esc(FEEL.title) + '</h3>' + FEEL.rows.map(function (d) { return '<button type="button" class="pl" data-feel="' + d[0] + '"><span class="pi">' + PLAYI + '</span><span class="tx">' + esc(d[1]) + '</span><span class="cv" aria-hidden="true">›</span></button>'; }).join('') +
        '<label class="sw"><span>' + esc(FEEL.sw) + '</span><input type="checkbox" switch></label><p class="f">' + esc(FEEL.note) + '</p>' : '') +
      '<h3>Rate</h3>' + RATE.map(function (r) {
        var v = R[r[0]] || {};
        return '<div class="rt"><p>' + esc(r[1]) + '</p><div class="rr"><span class="sg"><button type="button" class="' + (v.yn === 'yes' ? 'on' : '') + '" data-rk="' + r[0] + '" data-yn="yes">Yes</button><button type="button" class="' + (v.yn === 'no' ? 'on' : '') + '" data-rk="' + r[0] + '" data-yn="no">No</button></span>' +
          '<select data-rk="' + r[0] + '" aria-label="Score for ' + r[0] + '">' + nums.replace('<option>' + v.n + '<', '<option selected>' + v.n + '<') + '</select></div>' +
          '<input class="no" data-rk="' + r[0] + '" placeholder="Note" value="' + esc(v.note || '') + '" aria-label="Note for ' + r[0] + '"></div>';
      }).join('') +
      (KEEPS.length ? '<h3>Keep or cut</h3><p class="sub">Each piece with its own clip. Tap the clip to play it in the prototype.</p>' : '') + KEEPS.map(function (k) {
        return '<div class="kc"><button type="button" class="th" data-see="' + (PLAY[k[0]] || 'open') + '" aria-label="Play ' + esc(k[1]) + '"><img src="' + src(k[2]) + '" alt="" loading="lazy"></button><span>' + esc(k[1]) + '</span>' +
          '<span class="sg"><button type="button" class="' + (kc[k[0]] === 'keep' ? 'on' : '') + '" data-kc="' + k[0] + '" data-v="keep">Keep</button><button type="button" class="' + (kc[k[0]] === 'cut' ? 'on' : '') + '" data-kc="' + k[0] + '" data-v="cut">Cut</button></span></div>';
      }).join('') +
      '<button type="button" class="cp" data-copy>Copy my ratings</button><textarea readonly aria-label="Your ratings"></textarea>' +
      '<p class="f">Names, photos, places, plans and amounts are examples.</p>';
    wire();
  }
  /* drag to compare; markers show only where the After is showing; one sweep the first time each comes into view */
  function setX(box, x) {
    box.style.setProperty('--x', x + '%');
    box.querySelectorAll('.mk').forEach(function (m) { m.classList.toggle('hid', parseFloat(m.getAttribute('data-mx')) < x); });
  }
  var swept = {};
  function wire() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var boxes = panel.querySelectorAll('[data-cmp]');
    boxes.forEach(function (box, i) {
      var inp = box.querySelector('input');
      setX(box, parseFloat(inp.value));
      inp.addEventListener('input', function () { setX(box, parseFloat(inp.value)); });
      /* iOS Safari only drags a range from its thumb: let a press or drag anywhere on the picture move the divider */
      var down = false;
      var at = function (e) { var r = box.getBoundingClientRect(), x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); inp.value = x; setX(box, x); };
      box.addEventListener('pointerdown', function (e) { down = true; at(e); try { box.setPointerCapture(e.pointerId); } catch (er) {} });
      box.addEventListener('pointermove', function (e) { if (down) { at(e); } });
      ['pointerup', 'pointercancel'].forEach(function (n) { box.addEventListener(n, function () { down = false; }); });
    });
    if (reduce || !('IntersectionObserver' in window)) { return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        var box = e.target, k = box.querySelector('img').getAttribute('src'); io.unobserve(box);
        if (swept[k]) { return; } swept[k] = true;
        var inp = box.querySelector('input'), t0 = null;
        var path = function (t) { /* 30 → 92 (mostly before) → 8 (mostly after) → 30, about 2.4s */
          if (t < 0.25) { return 30 + 62 * ease(t / 0.25); }
          if (t < 0.75) { return 92 - 84 * ease((t - 0.25) / 0.5); }
          return 8 + 22 * ease((t - 0.75) / 0.25);
        };
        var step = function (now) { if (t0 === null) { t0 = now; } var t = Math.min(1, (now - t0) / 2400), x = path(t); inp.value = x; setX(box, x); if (t < 1) { requestAnimationFrame(step); } };
        setTimeout(function () { requestAnimationFrame(step); }, 250);
      });
    }, { root: panel, threshold: 0.6 });
    boxes.forEach(function (b) { io.observe(b); });
  }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  function open(on) { document.documentElement.classList.toggle('r9open', on); if (on) { paint(); } }
  function paintHandle() { var op = ROUND.handle || CUR1(); handle.innerHTML = '<span>Review · ' + op + '</span>'; handle.setAttribute('aria-label', 'Open the round review'); }
  handle.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  panel.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) { return; }
    if (t.hasAttribute('data-x')) { open(false); return; }
    if (t.hasAttribute('data-opt')) { location.href = LINK(t.getAttribute('data-opt')); return; }
    if (t.hasAttribute('data-opt2')) { location.href = LINK2(t.getAttribute('data-opt2')); return; }
    if (t.hasAttribute('data-pick')) { var u = new URL(location.href); u.searchParams.set(PICKS.param, t.getAttribute('data-pick')); u.searchParams.set('v', V.replace('?v=', '')); location.href = u.pathname + u.search; return; }
    if (t.hasAttribute('data-feel')) { var a0 = APP(); if (a0 && a0[t.getAttribute('data-feel')]) { a0[t.getAttribute('data-feel')](); } return; }
    if (t.hasAttribute('data-replay')) {
      var ch = t.closest('.ch'); ch.querySelectorAll('img[data-clip]').forEach(function (im) { var n = im.getAttribute('data-clip'); im.src = src(n) + '&r=' + Date.now(); });
      return;
    }
    if (t.hasAttribute('data-see')) {
      var d = t.getAttribute('data-see'); open(false);
      if (typeof URLS !== 'undefined' && URLS[d]) { location.href = URLS[d](); return; } /* R19: plays that start fresh */
      var A = APP(); if (!window.P8 || !A) { return; }
      if (NEEDS[d] && A.opt !== NEEDS[d]) { location.href = LINK(NEEDS[d], '&r16=' + d); return; }
      setTimeout(function () { A.play(d); }, 260);
      return;
    }
    if (t.hasAttribute('data-kc')) { var kk = t.getAttribute('data-kc'); R.KC = R.KC || {}; R.KC[kk] = R.KC[kk] === t.getAttribute('data-v') ? '' : t.getAttribute('data-v'); save(); paint(); return; }
    if (t.hasAttribute('data-yn')) { var k = t.getAttribute('data-rk'); R[k] = R[k] || {}; R[k].yn = R[k].yn === t.getAttribute('data-yn') ? '' : t.getAttribute('data-yn'); save(); paint(); return; }
    if (t.hasAttribute('data-copy')) {
      var txt = line(), ta = panel.querySelector('textarea');
      if (!txt) { t.textContent = 'Rate something first'; return; }
      var done = function () { t.textContent = 'Copied'; };
      var fail = function () { ta.style.display = 'block'; ta.value = txt; ta.focus(); ta.select(); t.textContent = 'Select the text, then copy'; };
      try { navigator.clipboard.writeText(txt).then(done, fail); } catch (er) { fail(); }
    }
  });
  panel.addEventListener('change', function (e) {
    var el = e.target, k = el.getAttribute('data-rk'); if (!k) { return; }
    R[k] = R[k] || {};
    if (el.tagName === 'SELECT') { R[k].n = el.value; } else { R[k].note = el.value; }
    save();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.documentElement.classList.contains('r9open')) { open(false); } });
  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(handle); document.body.appendChild(scrim); document.body.appendChild(panel); paintHandle();
    if (qs.get('review') === '1') { setTimeout(function () { open(true); }, 600); }
  });
})();
