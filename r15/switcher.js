/* Round review panel (new format, 12 Dec, from his note: "show me the examples in a more clear way and show the differences exactly and
   display the options better"). Not part of the app's design. A slim handle on the right edge opens it; ?review=1 opens it on load;
   ?still=1 hides all of this. Sections: the options as phone previews · what changed, each as a before/after you drag to compare with
   numbered markers on exactly what changed, plus both clips side by side · play it in the prototype · rate · keep or cut, each with its
   clip · Copy my ratings. Ratings save in localStorage under r15-lock-ratings (wrapped in try/catch). Images load only when it opens. */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('still') === '1') { document.documentElement.classList.add('r6-still'); window.R6SW = { still: true, at: function () {}, refresh: function () {} }; return; }
  window.R6SW = { still: false, at: function () {}, refresh: function () {} };
  var V = '?v=15c';

  /* ---- this round's content ---- */
  var ROUND = { title: 'Round 15 · the card', status: 'Locked 12 Dec · your yes 8, with Tap to pay, the tilt and the freeze' };
  var OPTS = [{ id: '1', name: 'Wallet', state: 'Locked', img: 'opt1' },
              { id: '2', name: 'Cash App', state: 'Folded into 1', img: 'opt2' },
              { id: '3', name: 'Everyone’s cards', state: 'Cut', img: 'opt3' }];
  /* marks: [x, y, note] in the image's own points (w × h); they sit on the After side */
  var CHANGES = [
    { title: 'Your card screen', w: 390, h: 844, before: 'c1-before', after: 'c1-after', play: 'open',
      marks: [[240, 44, 'Details and Freeze moved up here, labelled, where Cash App puts them'],
              [338, 786, 'One yellow button: Tap to pay. It was Show card details with a round Freeze beside it']] },
    { title: 'Freeze', w: 366, h: 237, before: 'c2-before', after: 'c2-after', play: 'freeze', clips: ['freeze-before', 'freeze-after'], crop: ['14%', '19%'],
      marks: [[346, 80, 'Ice grows in from the corners and edges, with fine crystals'],
              [284, 66, 'Each word turns dark once the ice covers it, so it stays readable'],
              [232, 150, 'It ends as one even pane of ice, not a frosted rim']] },
    { title: 'Tilt', w: 366, h: 237, before: 'c3-before', after: 'c3-after', play: 'tilt', clips: ['tilt-before', 'tilt-after'], crop: ['14%', '19%'],
      marks: [[232, 62, 'Tilt hard and the water drops: up to a third of the card opens onto the Pool’s photo'],
              [350, 70, 'The words stay white and readable on the photo']] },
    { title: 'Tap to pay', fresh: true, play: 'pay', steps: [['pay1', 'Hold near reader'], ['pay2', 'Done: the card’s water dips by $64'], ['pay3', 'Then snap the table']], clips: ['pay'] }];
  var SEE = [['open', 'Open the card from the Pool'], ['pay', 'Tap to pay at Seoul Garden'], ['tilt', 'Tilt the phone hard'], ['freeze', 'Freeze, then unfreeze'],
             ['details', 'Show card details'], ['tap', 'A tap outside Pool (the banner)']];
  var RATE = [['LOCK', 'The card screen, locked']];
  var KEEPS = [['pay', 'Tap to pay', 'pay'], ['tilt', 'Tilt drops the level', 'tilt-after'], ['freeze', 'Freeze into ice', 'freeze-after'], ['present', 'The card lifts in', 'k-present'],
               ['details', 'Face ID, then the number', 'k-details'], ['snap', 'Snap the table', 'k-snap'], ['spend', 'Your photo and −$64 rise', 'k-spend'], ['banner', 'The banner after a tap', 'k-banner']];
  var PLAY = { pay: 'pay', tilt: 'tilt', freeze: 'freeze', present: 'open', details: 'details', snap: 'tap', spend: 'tap', banner: 'tap' };
  var KEY = 'r15-lock-ratings', R = {};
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
    '#r9p .cl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 0}#r9p .cl.one{grid-template-columns:1fr}' +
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
    '@media (prefers-reduced-motion: reduce){#r9p,#r9s{transition:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ARROWS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" fill="none" stroke="#172B47" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PLAYI = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1.2v9.6L10.4 6z" fill="#172B47"/></svg>';
  var handle = document.createElement('button'), scrim = document.createElement('div'), panel = document.createElement('div');
  handle.id = 'r9h'; handle.type = 'button'; scrim.id = 'r9s'; panel.id = 'r9p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Round 15 review');

  function line() {
    var out = RATE.map(function (r) { var v = R[r[0]] || {}; if (!v.yn && !v.n && !v.note) { return ''; } return r[0] + ' ' + (v.yn || '-') + ' ' + (v.n || '-') + (v.note ? ' "' + v.note.replace(/"/g, '\'') + '"' : ''); }).filter(Boolean);
    var kc = R.KC || {}, kcl = KEEPS.filter(function (k) { return kc[k[0]]; }).map(function (k) { return k[0] + '=' + kc[k[0]]; });
    if (kcl.length) { out.push('KEEPCUT ' + kcl.join(' ')); }
    return out.join('\n');
  }
  function change(c, i) {
    var h = '<div class="ch"><h4>' + (i + 1) + ' · ' + esc(c.title) + (c.fresh ? '<i>New</i>' : '') + '</h4>';
    if (c.steps) {
      h += '<div class="stp">' + c.steps.map(function (s, j) { return '<figure><img src="' + src(s[0]) + '" alt="' + esc(s[1]) + '" loading="lazy"><figcaption><b>' + (j + 1) + '</b><span>' + esc(s[1]) + '</span></figcaption></figure>'; }).join('') + '</div>';
    } else {
      h += '<div class="cmp" data-cmp style="aspect-ratio:' + c.w + '/' + c.h + '"><img src="' + src(c.after) + '" alt="After: ' + esc(c.title) + '">' +
        '<div class="bf"><img src="' + src(c.before) + '" alt="Before: ' + esc(c.title) + '"></div><div class="bar"></div><div class="kn">' + ARROWS + '</div>' +
        '<span class="lb l">Before</span><span class="lb r">After</span>' +
        c.marks.map(function (m, j) { return '<span class="mk" data-mx="' + (m[0] / c.w * 100).toFixed(2) + '" style="left:' + (m[0] / c.w * 100).toFixed(2) + '%;top:' + (m[1] / c.h * 100).toFixed(2) + '%">' + (j + 1) + '</span>'; }).join('') +
        '<input type="range" min="0" max="100" value="30" aria-label="Drag to compare before and after: ' + esc(c.title) + '"></div>' +
        '<ol class="nt">' + c.marks.map(function (m, j) { return '<li><b>' + (j + 1) + '</b><span>' + esc(m[2]) + '</span></li>'; }).join('') + '</ol>';
    }
    if (c.clips) {
      h += '<div class="cl' + (c.clips.length === 1 ? ' one' : '') + '">' + c.clips.map(function (n, j) {
        var cap = c.clips.length === 1 ? 'The whole flow, moving' : (j ? 'After, moving' : 'Before, moving');
        return '<figure><figcaption>' + cap + '</figcaption><img data-clip="' + n + '"' + (c.crop ? ' class="cr" style="object-position:50% ' + c.crop[j] + '"' : '') + ' src="' + src(n) + '" alt="' + esc(c.title) + ', ' + cap.toLowerCase() + '" loading="lazy"></figure>';
      }).join('') + '</div>';
    }
    h += '<div class="row2">' + (c.clips ? '<button type="button" class="q" data-replay>Replay ' + (c.clips.length > 1 ? 'both' : 'it') + '</button>' : '') +
      '<button type="button" class="q" data-see="' + c.play + '">Try it in the prototype</button></div></div>';
    return h;
  }
  function paint() {
    var op = (window.R15 && window.R15.opt) || '1', kc = R.KC || {};
    var nums = '<option value="">1–10</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option>' + n + '</option>'; }).join('');
    panel.innerHTML = '<div class="t"><div><h2>' + esc(ROUND.title) + '</h2><p class="st">' + esc(ROUND.status) + '</p></div><button type="button" class="x" data-x aria-label="Close">×</button></div>' +
      '<h3>The options</h3><p class="sub">Tap one to open it.</p><div class="ops">' + OPTS.map(function (o) {
        return '<button type="button" class="op' + (op === o.id ? ' on' : '') + (o.state === 'Cut' ? ' cut' : '') + '" data-opt="' + o.id + '" aria-pressed="' + (op === o.id) + '"><span class="ph"><img src="' + src(o.img) + '" alt="Option ' + o.id + ', ' + esc(o.name) + '"></span><b>' + o.id + ' · ' + esc(o.name) + '</b><em>' + esc(o.state) + '</em></button>';
      }).join('') + '</div>' +
      '<h3>What changed</h3><p class="sub">Drag across each picture: before on the left, after on the right. The numbers mark exactly what changed.</p>' + CHANGES.map(change).join('') +
      '<h3>Play it</h3>' + SEE.map(function (d) { return '<button type="button" class="pl" data-see="' + d[0] + '"><span class="pi">' + PLAYI + '</span><span class="tx">' + esc(d[1]) + '</span><span class="cv" aria-hidden="true">›</span></button>'; }).join('') +
      '<h3>Rate</h3>' + RATE.map(function (r) {
        var v = R[r[0]] || {};
        return '<div class="rt"><p>' + esc(r[1]) + '</p><div class="rr"><span class="sg"><button type="button" class="' + (v.yn === 'yes' ? 'on' : '') + '" data-rk="' + r[0] + '" data-yn="yes">Yes</button><button type="button" class="' + (v.yn === 'no' ? 'on' : '') + '" data-rk="' + r[0] + '" data-yn="no">No</button></span>' +
          '<select data-rk="' + r[0] + '" aria-label="Score for ' + r[0] + '">' + nums.replace('<option>' + v.n + '<', '<option selected>' + v.n + '<') + '</select></div>' +
          '<input class="no" data-rk="' + r[0] + '" placeholder="Note" value="' + esc(v.note || '') + '" aria-label="Note for ' + r[0] + '"></div>';
      }).join('') +
      '<h3>Keep or cut</h3><p class="sub">Each piece with its own clip. Tap the clip to play it in the prototype.</p>' + KEEPS.map(function (k) {
        return '<div class="kc"><button type="button" class="th" data-see="' + (PLAY[k[0]] || 'open') + '" aria-label="Play ' + esc(k[1]) + '"><img src="' + src(k[2]) + '" alt="" loading="lazy"></button><span>' + esc(k[1]) + '</span>' +
          '<span class="sg"><button type="button" class="' + (kc[k[0]] === 'keep' ? 'on' : '') + '" data-kc="' + k[0] + '" data-v="keep">Keep</button><button type="button" class="' + (kc[k[0]] === 'cut' ? 'on' : '') + '" data-kc="' + k[0] + '" data-v="cut">Cut</button></span></div>';
      }).join('') +
      '<button type="button" class="cp" data-copy>Copy my ratings</button><textarea readonly aria-label="Your ratings"></textarea>' +
      '<p class="f">Names, photos, places, card numbers and amounts are examples.</p>';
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
  function paintHandle() { var op = (window.R15 && window.R15.opt) || '1'; handle.innerHTML = '<span>Review · ' + op + '</span>'; handle.setAttribute('aria-label', 'Open the round review'); }
  handle.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  panel.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) { return; }
    if (t.hasAttribute('data-x')) { open(false); return; }
    if (t.hasAttribute('data-opt')) { location.href = location.pathname + '?opt=' + t.getAttribute('data-opt') + '&s=card&p=fd&v=15c'; return; }
    if (t.hasAttribute('data-replay')) {
      var ch = t.closest('.ch'); ch.querySelectorAll('img[data-clip]').forEach(function (im) { var n = im.getAttribute('data-clip'); im.src = src(n) + '&r=' + Date.now(); });
      return;
    }
    if (t.hasAttribute('data-see')) {
      var d = t.getAttribute('data-see'); open(false);
      if (!window.P8 || !window.R15) { return; }
      if (d === 'pay' && window.R15.opt !== '1') { location.href = location.pathname + '?opt=1&s=card&p=fd&r15=pay&v=15c'; return; }
      window.R15.close(); setTimeout(function () { window.R15.play(d); }, 260);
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
