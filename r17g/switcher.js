/* Round review panel (new format, 12 Dec, from his note: "show me the examples in a more clear way and show the differences exactly and
   display the options better"). Not part of the app's design. A slim handle on the right edge opens it; ?review=1 opens it on load;
   ?still=1 hides all of this. Sections: the options as phone previews · what changed, each as a before/after you drag to compare with
   numbered markers on exactly what changed, plus both clips side by side · play it in the prototype · rate · keep or cut, each with its
   clip · Copy my ratings. Ratings save in localStorage under the config's KEY (wrapped in try/catch). Images load only when it opens.
   Round 16: every round-specific hook (the app's API, the option links, the version) lives in the config at the top. The lock (16c): options
   marked before are faded; an empty keep-or-cut list hides its section. Round 17: config only (four screens to rate, no options). The lock (17d): two generic hooks, ROUND.optsAfter (the options after What
   changed) and ROUND.changesTitle. 17e: a second options group (OPTS2, its own links and current option), TOP (changes shown right after the
   first options) and a change with clips only (c.caps for their captions). */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('still') === '1') { document.documentElement.classList.add('r6-still'); window.R6SW = { still: true, at: function () {}, refresh: function () {} }; return; }
  window.R6SW = { still: false, at: function () {}, refresh: function () {} };
  /* ======================= this round's config: the only part a round changes ======================= */
  var V = '?v=17g';                                   /* versions every asset and link, so a QR never opens an old Safari tab */
  var KEY = 'r17e-ratings';                           /* where the ratings live in localStorage (17e's, kept in 17f: the same three filters to rate) */
  var APP = function () { return window.R17; };       /* the round's API: .flt (the filter showing), .opt (the friend's action), .play(kind), .feel() */
  /* 17e: the filter is the first thing to rate, as options (1 interest row, 2 one search, 3 set it on you) */
  var HOME = { '1': 's=discover&flt=1', '2': 's=discover&flt=2', '3': 's=discover&flt=3' };
  var LINK = function (opt, extra) { return location.pathname + '?' + (HOME[opt] || HOME['1']) + (extra || '') + '&v=17g'; };
  var CUR1 = function () { var A = APP(); return (A && A.flt) || '1'; };
  /* 17f: the friend's action is locked (Make a plan, with Message beside it), so the second options group is gone; a still shows the result */
  var LINK2 = function () { return location.pathname + '?s=friend&who=nia&v=17g'; };
  var CUR2 = function () { var A = APP(); return (A && A.opt) || '1'; };
  var NEEDS = {};
  var ROUND = { title: 'Round 17 · the filter (17g)', status: 'Your note: a filter after all, just a better one, with room for your own. Three ideas, each with a custom interest. 17g applies the judges’ fixes to all three (you decide). The friend’s action is locked: Make a plan, with Message beside it. Before is 17d.',
                optsTitle: 'The filter', optsSub: 'Three ideas, each with a custom interest. Tap one to open it; rate each below.',
                changesTitle: 'What changed in the lock (17c | 17d), and the friend’s action, locked (17f)' };
  var OPTS = [{ id: '1', name: 'Interest row', state: 'Google Maps’ row: For you, Sports… and + Add your own', img: 'flt-1' },
              { id: '2', name: 'One search', state: 'Apple Maps’ search: type anything, save it to what you’re into', img: 'flt-2' },
              { id: '3', name: 'Set it on you', state: 'One line under the radar; Edit opens interest tiles', img: 'flt-3' }];
  var OPTS2 = null; /* 17f: locked; see the last change below */
  /* 17e: right after the filter's options: each one choosing a filter, then karaoke (nothing yet: be the first) and pickleball (a match);
     then Before (17d, no filter) | After for the option that is open */
  var FMARKS = {
    '1': [[366, 119, 'One row under the subtitle: For you, a round + to add your own, then yours (Sports, Food, Music), then More (every category). A 24pt fade at the right'],
          [195, 290, 'The radar is trimmed to 300, so the list starts above the fold. A filter answers with the ring: pins that don’t match sink as it reaches them, matches rise']],
    '2': [[352, 128, 'One search, “Find a plan”: typing narrows the radar and the list; it offers to save whole words as one of yours'],
          [250, 165, 'At rest, what For you means: Sports, Food, Music']],
    '3': [[240, 467, 'For you | Everything as a segmented control; Edit opens the tiles of what you’re into'],
          [120, 511, 'Each name shows just that one; your list stays as it is']] };
  var TOP = [{ title: 'Each one: a filter, then karaoke and pickleball', clipsOnly: true, clips: ['k-flt1', 'k-flt2', 'k-flt3'], caps: ['Option 1', 'Option 2', 'Option 3'], play: 'f-karaoke' },
             { title: 'Discover: 17d (no filter) | the option that is open', w: 390, h: 844, before: 'f-before', after: 'f-after-1', play: 'f-pick', marks: FMARKS['1'], dyn: true }];
  /* the lock's changes: 17c | 17d of the same state. marks: [x, y, note] in the image's own points (w × h), on the After side */
  var CHANGES = [
    { title: 'Moments, a photo moment', w: 390, h: 844, before: 'c-mom-before', after: 'c-mom-after', play: 'pop',
      marks: [[322, 615, 'One quiet sticker button per moment, photo or money row (ink 3, 44 to touch), the only way into stickers'],
              [80, 632, '“Tess stuck one on” is gone: the stickers say it']] },
    { title: 'Moments, the sticker popover (before: the inline tray)', w: 390, h: 844, before: 'c-pop-before', after: 'c-pop-after', play: 'pop', clips: ['k-pop-before', 'k-pop'],
      marks: [[250, 330, 'A small popover above the button: your recent four, then + to make one. Tap one and it lands on a free spot; drag or flick it'],
              [120, 600, 'As iOS’s context menu: the rest dims (white 60%), the moment stays sharp, nothing moves. Tap anywhere to close'],
              [178, 420, 'The caption stays put: the tray no longer takes its place']] },
    { title: 'Discover, the top (the vibe filter is cut)', w: 390, h: 844, before: 'c-dx-before', after: 'c-dx-after', play: 'ripple',
      marks: [[320, 128, 'No “All vibes” menu'], [195, 272, 'The radar: the nearest five; three ripples on arrival, one on pull to refresh']] },
    { title: 'An open Pool that repeats', w: 390, h: 844, before: 'c-open-before', after: 'c-open-after', play: 'open',
      marks: [[164, 364, 'Sports · 18+ · Weekly (or One time, or Monthly)'], [242, 476, 'Every Saturday · 10 am, then Next: Sat, Dec 19 · about 2 hours'],
              [242, 615, 'A repeating Pool has regulars: 7 regulars · 3 spots left'], [300, 802, 'Joining: “Dani let you in · see you every Saturday”, then “Added every Saturday to your calendar”']] },
    { title: 'The list: Pools that repeat', w: 390, h: 844, before: 'c-list-before', after: 'c-list-after', play: 'open',
      marks: [[366, 302, 'Repeating ones read “Every Sat · 10 am”, with the iOS repeat glyph; once ones keep their date'], [284, 282, 'Regulars on a repeating Pool, going on a one-time one']] },
    { title: 'The friend’s action, locked (17f): Make a plan, with Message beside it', play: 'friend',
      steps: [['act-locked', 'Nia’s page: Message (the round button) on the left, the sun Make a plan with Nia'], ['act-1', 'Make a plan: Plan with Nia in… (the Pools you share, then a new one)'],
              ['act-2', 'Message: You and Nia, a Pool of two (money optional)'], ['act-r', 'Imani (no Pool together): the same two'], ['act-rp', 'Her sheet lists only A new Pool with Imani']] }];
  var SEE = [['f-pick', 'The filter: choose one'], ['f-karaoke', 'Add karaoke: nothing yet, be the first'], ['f-pickle', 'Add pickleball: a match'], ['pop', 'The sticker popover on a photo'], ['tapback', 'Long-press a money row: the popover'], ['dbl', 'Double-tap a photo: your sticker slaps on'],
             ['live', 'A friend’s add arrives'], ['plan', 'Make a plan with Nia'], ['message', 'Message Nia (the round button)'],
             ['imani', 'Imani’s page: the same two actions'], ['ripple', 'The radar'], ['open', 'An open Pool that repeats'], ['join', 'Join it: see you every Saturday']];
  var RATE = [['FLT-1', 'Filter 1 · Interest row'], ['FLT-2', 'Filter 2 · One search'], ['FLT-3', 'Filter 3 · Set it on you']];
  var KEEPS = [['faces', 'Faces row: a tap opens their page', 'p-faces'], ['mini', 'The mini Pool card on every moment', 'p-mini'],
               ['stickers', 'Stickers: one button, then the popover', 'p-stickers'], ['dbl', 'Double-tap: your sticker slaps on', 'k-dbl'],
               ['tapback', 'Long-press: the same popover', 'k-tapback'], ['live', 'A friend’s add: the drop into the mini card', 'k-live'],
               ['sealed', 'The sealed look moment in the feed', 'p-sealed'], ['friend', 'A friend’s page', 'k-friend'], ['grid', 'Moments together grid', 'p-grid'],
               ['radar', 'The light radar', 'p-radar'], ['bob', 'Ripples bob the pins (on arrival and refresh)', 'k-radar'], ['drift', 'Tilt drift of the pins', 'k-drift'],
               ['tint', 'The open Pool on its own tint', 'p-tint'], ['joindrop', 'Joining as the drop', 'k-join'], ['rankrow', 'One rank row, never money', 'p-rankrow']];
  var PLAY = { faces: 'friend', mini: 'live', stickers: 'pop', dbl: 'dbl', tapback: 'tapback', live: 'live', sealed: 'sealed', friend: 'friend', grid: 'grid',
               radar: 'ripple', bob: 'ripple', drift: 'drift', tint: 'open', joindrop: 'join', rankrow: 'rank' };
  var PICKS = null;
  /* feel it: the haptics */
  var FEEL = { title: 'Feel it', rows: [['feel', 'Feel the ticks']], sw: 'Tap this switch: you should feel a tick',
               note: 'Feel the switch but not the ticks? Your iPhone is on iOS 26.5 or later, where Apple stopped haptics from a page. The app will use real haptics.' };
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
    var opsH = group(OPTS, op, 'data-opt', ROUND.optsTitle, ROUND.optsSub) + TOP.map(function (c, i) { return change(c, i); }).join('');
    var ops2H = OPTS2 ? group(OPTS2, op2, 'data-opt2', ROUND.opts2Title, ROUND.opts2Sub) : '';
    var chH = '<h3>' + esc(ROUND.changesTitle || 'What changed') + '</h3><p class="sub">Drag across each picture: before on the left, after on the right. The numbers mark exactly what changed.</p>' + CHANGES.map(change).join('');
    panel.innerHTML = '<div class="t"><div><h2>' + esc(ROUND.title) + '</h2><p class="st">' + esc(ROUND.status) + '</p></div><button type="button" class="x" data-x aria-label="Close">×</button></div>' +
      (ROUND.optsAfter ? chH + opsH : opsH + chH) + ops2H +
      '<h3>Play it</h3>' + SEE.map(function (d) { return '<button type="button" class="pl" data-see="' + d[0] + '"><span class="pi">' + PLAYI + '</span><span class="tx">' + esc(d[1]) + '</span><span class="cv" aria-hidden="true">›</span></button>'; }).join('') +
      (PICKS ? '<h3>' + esc(PICKS.title) + '</h3><p class="sub">' + esc(PICKS.sub) + '</p><div class="ops ops4">' + PICKS.items.map(function (it) {
        var cur = (new URLSearchParams(location.search).get(PICKS.param) || PICKS.items[0][0]) === it[0];
        return '<button type="button" class="op' + (cur ? ' on' : '') + '" data-pick="' + it[0] + '" aria-pressed="' + cur + '"><span class="ph"><img src="' + src(it[2]) + '" alt="You, named ' + esc(it[1]) + '" loading="lazy"></span><b>' + esc(it[1]) + '</b></button>';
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
  function paintHandle() { var op = CUR1(); handle.innerHTML = '<span>Review · ' + op + '</span>'; handle.setAttribute('aria-label', 'Open the round review'); }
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
