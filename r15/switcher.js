/* Round 15 prototype chrome: the card (options 1 Wallet · 2 Cash App · 3 Everyone's cards; See it; Rate; Keep or cut, one piece at a time,
   each with a See button that plays that piece; Copy my ratings). Not part of the app's design. A slim handle on the right edge opens the
   panel. ?still=1 hides all of this. Ratings save in localStorage under r15-ratings (wrapped in try/catch). */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('still') === '1') { document.documentElement.classList.add('r6-still'); window.R6SW = { still: true, at: function () {}, refresh: function () {} }; return; }
  window.R6SW = { still: false, at: function () {}, refresh: function () {} };

  /* Lock (12 Dec): option 1 is the card screen (yes 8); option 2 folded into it (its labelled Details and Freeze), option 3 cut (no 4) */
  var OPTS = [['1', 'Wallet · locked', 'Yes 8. Now with Details and Freeze top right and one sun Pay button'],
              ['2', 'Cash App · folded into 1', 'Yes 7. Its labelled controls live on in option 1; shown for the record'],
              ['3', 'Everyone’s cards · cut', 'No 4: “doesn’t make sense to see all that info.” For the record']];
  var SEE = [['open', '1 · Open the card (from the Pool’s card button)'], ['pay', '2 · Pay at Seoul Garden (the reader, then the snap)'], ['tilt', '3 · Tilt the phone hard (the level drops)'],
             ['freeze', '4 · Freeze, then unfreeze'], ['details', '5 · Show card details (Face ID, then copy the number)'], ['tap', '6 · A tap at Seoul Garden (the banner path)']];
  var RATE = [['LOCK', 'The card screen, locked (option 1)']];
  var KEEPS = ['pay', 'tilt', 'freeze', 'present', 'details', 'snap', 'spend', 'banner'];
  var KN = { pay: 'Pay: the card at the top, Face ID, “Hold near reader”, Done, then the snap', tilt: 'tilt: the level drops, a gap opens and the Pool’s photo shows; level and it covers again',
             freeze: 'freeze: the water stops, frost crystals grow in, a frosted pane, ink words; unfreeze melts it', present: 'Card present: the card rides ahead of the sheet, its water lags',
             details: 'Face ID, then the number on the card; tap it to copy', snap: 'the snap sheet: the viewfinder, the shutter, the blink',
             spend: 'your photo and the −⁠$64 rise from the bar, your face fades, the water lowers', banner: 'the iOS banner after a tap outside Pool: “You paid $64 at Seoul Garden”' };
  /* each piece's See button plays it in the prototype (he never rates a piece he can't see) */
  var PLAY = { pay: 'pay', tilt: 'tilt', freeze: 'freeze', present: 'open', details: 'details', snap: 'tap', spend: 'tap', banner: 'tap' };
  var KEY = 'r15-lock-ratings', R = {}; /* a fresh board for the lock pass (the first board stays under r15-ratings) */
  try { R = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { R = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {} }

  var css = '' +
    '#r9h{position:fixed;z-index:9000;right:0;top:50%;width:22px;height:110px;margin-top:-55px;padding:0;border:0;border-radius:12px 0 0 12px;background:rgba(20,24,32,.55);color:#fff;font:700 10.5px/1 Figtree,system-ui,sans-serif;letter-spacing:.06em;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#r9h span{writing-mode:vertical-rl;-webkit-writing-mode:vertical-rl;white-space:nowrap}' +
    '#r9s{position:fixed;inset:0;z-index:9001;background:rgba(10,12,16,.36);opacity:0;pointer-events:none;transition:opacity .22s}' +
    '#r9p{position:fixed;z-index:9002;top:0;right:0;bottom:0;width:min(360px,92vw);transform:translateX(105%);transition:transform .34s cubic-bezier(.2,.9,.25,1),visibility 0s linear .34s;background:#fff;color:#14161C;overflow:auto;visibility:hidden;-webkit-overflow-scrolling:touch;box-sizing:border-box;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px calc(env(safe-area-inset-bottom,0px) + 28px);font:400 15px/1.35 Figtree,system-ui,sans-serif}' +
    '.r9open #r9s{opacity:1;pointer-events:auto}.r9open #r9p{transform:none;visibility:visible;transition:transform .34s cubic-bezier(.2,.9,.25,1),visibility 0s;box-shadow:-20px 0 50px -30px rgba(0,0,0,.5)}' +
    '#r9p .t{display:flex;align-items:center;justify-content:space-between;gap:10px}' +
    '#r9p h2{margin:0;font:900 26px/1 Fraunces,serif;font-variation-settings:"SOFT" 100,"WONK" 1,"opsz" 144;letter-spacing:-.02em}' +
    '#r9p .x{flex:none;width:44px;height:44px;border:0;border-radius:22px;background:#F1F2F4;color:#14161C;font:600 20px/1 Figtree,sans-serif}' +
    '#r9p .n{margin:6px 0 0;color:#5A5F6B;font-size:13.5px}' +
    '#r9p h3{margin:22px 0 8px;font:700 13px/1 Figtree,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#5A5F6B}' +
    '#r9p .w{display:flex;gap:6px;align-items:stretch;margin:0 0 6px}' +
    '#r9p .o{flex:1;display:flex;align-items:center;gap:10px;min-height:54px;margin:0;padding:8px 10px;border:0;border-radius:14px;background:#F3F4F6;color:inherit;font:inherit;text-align:left}' +
    '#r9p .o.on{background:#14161C;color:#fff}' +
    '#r9p .o b{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:15px;background:#fff;color:#14161C;font-weight:700;font-size:14px}' +
    '#r9p .o span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#r9p .o strong{font-weight:700;font-size:15.5px}#r9p .o em{font-style:normal;font-size:12.5px;opacity:.72}' +
    '#r9p .y{flex:none;min-width:72px;min-height:54px;border:0;border-radius:14px;background:#FFD83A;color:#14161C;font:700 13.5px/1.1 Figtree,sans-serif}' +
    '#r9p .see{display:block;width:100%;min-height:52px;margin:0 0 4px;padding:10px 14px;border:0;border-radius:14px;background:#FFD83A;color:#14161C;font:700 15.5px/1.2 Figtree,sans-serif;text-align:left}' +
    '#r9p .ex{margin:0 4px 12px;font-size:13px;color:#4A4F5B}' +
    '#r9p .r{padding:12px 0;border-top:1px solid #ECEEF1}#r9p .r p{margin:0 0 8px;font-weight:700}' +
    '#r9p .rr{display:flex;gap:6px;align-items:center}' +
    '#r9p .yn{min-width:52px;height:40px;border:0;border-radius:12px;background:#F3F4F6;font:700 14px Figtree,sans-serif;color:#14161C}#r9p .yn.on{background:#14161C;color:#fff}' +
    '#r9p select{height:40px;border:0;border-radius:12px;background:#F3F4F6;padding:0 8px;font:600 15px Figtree,sans-serif;color:#14161C}' +
    '#r9p input.nt{display:block;width:100%;box-sizing:border-box;height:42px;margin-top:8px;padding:0 12px;border:0;border-radius:12px;background:#F3F4F6;font:400 16px Figtree,sans-serif;color:#14161C}' +
    '#r9p .cp{display:block;width:100%;height:54px;margin-top:14px;border:0;border-radius:27px;background:#14161C;color:#fff;font:700 16px Figtree,sans-serif}' +
    '#r9p textarea{display:none;width:100%;box-sizing:border-box;min-height:96px;margin-top:10px;padding:10px;border:1px solid #D4D7DD;border-radius:12px;font:400 14px/1.4 ui-monospace,Menlo,monospace}' +
    '#r9p .f{margin:14px 4px 0;font-size:12.5px;color:#5A5F6B}' +
    '#r9p .kc{display:flex;align-items:center;gap:6px;padding:6px 0;border-top:1px solid #ECEEF1}#r9p .kc span{flex:1;font-weight:600;font-size:14.5px}#r9p .kc .yn{min-width:64px}#r9p .kc .pl{min-width:52px;background:#FFF6CF}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function cur() { return window.P8 ? window.P8.opts() : { home: '1', slide: '0', chat: '1', opt: '1' }; }
  function kn(k) { return KN[k] || k; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var handle = document.createElement('button'), scrim = document.createElement('div'), panel = document.createElement('div');
  handle.id = 'r9h'; handle.type = 'button'; scrim.id = 'r9s'; panel.id = 'r9p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Round 15 options');

  function line() {
    var out = RATE.map(function (r) { var v = R[r[0]] || {}; if (!v.yn && !v.n && !v.note) { return ''; } return r[0] + ' ' + (v.yn || '-') + ' ' + (v.n || '-') + (v.note ? ' "' + v.note.replace(/"/g, '\'') + '"' : ''); }).filter(Boolean);
    var kc = R.KC || {}, keep = KEEPS.filter(function (k) { return kc[k] === 'keep'; }), cut = KEEPS.filter(function (k) { return kc[k] === 'cut'; });
    /* KEEPCUT follow=keep count=cut … (one word per piece, as in Round 13) */
    var kcl = KEEPS.filter(function (k) { return kc[k]; }).map(function (k) { return k + '=' + kc[k]; });
    if (kcl.length) { out.push('KEEPCUT ' + kcl.join(' ')); }
    keep = []; cut = [];
    if (keep.length || cut.length) { out.push('KEEP ' + (keep.join(', ') || '-') + ' · CUT ' + (cut.join(', ') || '-')); }
    return out.join('\n');
  }
  function group(title, key, list, btn) {
    var o = cur();
    return '<h3>' + title + '</h3>' + list.map(function (d) {
      return '<div class="w"><button type="button" class="o' + (o[key] === d[0] ? ' on' : '') + '" data-k="' + key + '" data-v="' + d[0] + '"><b>' + d[0] + '</b><span><strong>' + esc(d[1]) + '</strong><em>' + esc(d[2]) + '</em></span></button>' +
        '<button type="button" class="y" data-show="' + key + '|' + d[0] + '">' + btn + '</button></div>';
    }).join('');
  }
  function paint() {
    var op = (window.R15 && window.R15.opt) || '1', see = SEE;
    handle.innerHTML = '<span>R15 · ' + op + '</span>';
    handle.setAttribute('aria-label', 'Prototype options');
    var nums = '<option value="">1–10</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option>' + n + '</option>'; }).join('');
    var kc = R.KC || {};
    panel.innerHTML = '<div class="t"><h2>Round 15 · the card, locked</h2><button type="button" class="x" data-x aria-label="Close">×</button></div>' +
      '<p class="n">Option 1 locked, with your notes in: Details and Freeze top right, one sun Pay button, a tilt that drops the level, a freeze you can see. On iPhone the first tap asks for motion: tilt the phone and the water runs off the top of the card.</p>' +
      '<h3>Options</h3>' + OPTS.map(function (d) {
        return '<div class="w"><button type="button" class="o' + (op === d[0] ? ' on' : '') + '" data-opt="' + d[0] + '"><b>' + d[0] + '</b><span><strong>' + esc(d[1]) + '</strong><em>' + esc(d[2]) + '</em></span></button></div>';
      }).join('') +
      '<h3>See it in ' + op + '</h3>' + see.map(function (d) { return '<button type="button" class="see" data-see="' + d[0] + '">' + d[1] + '</button>'; }).join('') +
      '<p class="ex">Or start where you would: Pools, Friday dinners, the card button at the top right.</p>' +
      '<h3>Rate</h3>' + RATE.map(function (r) {
        var v = R[r[0]] || {};
        return '<div class="r"><p>' + r[0] + ' · ' + esc(r[1]) + '</p><div class="rr"><button type="button" class="yn' + (v.yn === 'yes' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="yes">Yes</button>' +
          '<button type="button" class="yn' + (v.yn === 'no' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="no">No</button>' +
          '<select data-rk="' + r[0] + '" aria-label="Score for ' + r[0] + '">' + nums.replace('<option>' + v.n + '<', '<option selected>' + v.n + '<') + '</select></div>' +
          '<input class="nt" data-rk="' + r[0] + '" placeholder="Note" value="' + esc(v.note || '') + '" aria-label="Note for ' + r[0] + '"></div>';
      }).join('') +
      '<h3>Keep or cut, one by one</h3>' + KEEPS.map(function (k) {
        return '<div class="kc"><span>' + esc(kn(k)) + '</span><button type="button" class="yn pl" data-play="' + esc(PLAY[k] || 'open') + '" aria-label="See ' + esc(kn(k)) + '">See</button><button type="button" class="yn' + (kc[k] === 'keep' ? ' on' : '') + '" data-kc="' + esc(k) + '" data-v="keep">Keep</button><button type="button" class="yn' + (kc[k] === 'cut' ? ' on' : '') + '" data-kc="' + esc(k) + '" data-v="cut">Cut</button></div>';
      }).join('') +
      '<button type="button" class="cp" data-copy>Copy my ratings</button><textarea readonly aria-label="Your ratings"></textarea>' +
      '<p class="f">Names, photos, places, card numbers and amounts are examples. The Pool page is the locked one (Round 13c, option 2) and adding money lands as locked in Round 14 (option 2).</p>';
  }
  function open(on) { document.documentElement.classList.toggle('r9open', on); if (on) { paint(); } }
  function set(k, v) { var o = {}; o[k] = v; if (window.P8) { window.P8.set(o); } paint(); }
  handle.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  panel.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) { return; }
    if (t.hasAttribute('data-x')) { open(false); return; }
    if (t.hasAttribute('data-opt')) { location.href = location.pathname + '?opt=' + t.getAttribute('data-opt') + '&s=card&p=fd'; return; }
    if (t.hasAttribute('data-see') || t.hasAttribute('data-play')) {
      var d = t.getAttribute('data-see') || t.getAttribute('data-play'); open(false);
      if (!window.P8 || !window.R15) { return; }
      if (d === 'pay' && window.R15.opt !== '1') { location.href = location.pathname + '?opt=1&s=card&p=fd&r15=pay'; return; }
      if (d === 'stack' && window.R15.opt !== '3') { location.href = location.pathname + '?opt=3&s=card&p=fd&r15=friend'; return; }
      if (d === 'stack') { if (window.R15.sheet()) { window.R15.front(window.R15.state().front === 'ana' ? 'you' : 'ana'); } else { window.R15.play('open'); setTimeout(function () { window.R15.front('ana'); }, 1400); } return; }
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
  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(handle); document.body.appendChild(scrim); document.body.appendChild(panel); paint();
  });
})();
