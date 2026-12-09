/* Round 14 prototype chrome: the landing, continuing from Fill the card (options 1 In the card · 2 In the Pool · 3 The whole screen; See it;
   Rate; Keep or cut, one piece at a time; Copy my ratings). Not part of the app's design. A slim handle on the right edge opens the panel.
   ?still=1 hides all of this. Ratings save in localStorage under r14-ratings (wrapped in try/catch). */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('still') === '1') { document.documentElement.classList.add('r6-still'); window.R6SW = { still: true, at: function () {}, refresh: function () {} }; return; }
  window.R6SW = { still: false, at: function () {}, refresh: function () {} };

  var OPTS = [['1', 'In the card', 'Calm. The card lifts and grows, the water sloshes; under it what happened and who sees it; one Done'],
              ['2', 'In the Pool', 'The review is a sheet over the Pool; it drops away, your moment glides into the chat and a drop falls into the water'],
              ['3', 'The whole screen', 'Loud. The card opens into the screen and the surge floods it; Done drains it back to the Pool page']];
  var SEE = [['review', '1 · The review (Fill the card)'], ['fill', '2 · A fill (drag up, let go short: it drains back)'], ['land', '3 · The landing (fill past the line, let go)']];
  var RATE = [['OPT-1', 'In the card'], ['OPT-2', 'In the Pool'], ['OPT-3', 'The whole screen']];
  var KEEPS = ['follow', 'count', 'line', 'drain', 'twotone', 'tilt', 'present', 'sheet', 'moment', 'flood'];
  var KN = { follow: 'the water follows your thumb, waves run off it', count: '+$40 on the surface firms up as you fill, ticks near the marks', line: 'reach the marks, let go: surge, crown, thump', drain: 'let go early: it drains back and sloshes',
             twotone: 'on the Pool page: your $40 as a layer on top while it’s on its way', tilt: 'the card’s water tilts with the phone', present: 'option 1: the card lifts (same shape), the water lags; Done slides it into the Pool',
             sheet: 'option 2: the sheet over the Pool drops away', moment: 'option 2: your bubble glides in, the drop falls, the water rises', flood: 'option 3: the card opens into the screen, the water surges' };
  var KEY = 'r14-ratings', R = {};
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
    '#r9p .kc{display:flex;align-items:center;gap:6px;padding:6px 0;border-top:1px solid #ECEEF1}#r9p .kc span{flex:1;font-weight:600;font-size:14.5px}#r9p .kc .yn{min-width:64px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function cur() { return window.P8 ? window.P8.opts() : { home: '1', slide: '0', chat: '1', opt: '1' }; }
  function kn(k) { return KN[k] || k; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var handle = document.createElement('button'), scrim = document.createElement('div'), panel = document.createElement('div');
  handle.id = 'r9h'; handle.type = 'button'; scrim.id = 'r9s'; panel.id = 'r9p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Round 14 options');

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
    var op = (window.R14 && window.R14.opt) || '1', see = SEE;
    handle.innerHTML = '<span>R14 · ' + op + '</span>';
    handle.setAttribute('aria-label', 'Prototype options');
    var nums = '<option value="">1–10</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option>' + n + '</option>'; }).join('');
    var kc = R.KC || {};
    panel.innerHTML = '<div class="t"><h2>Round 14 · the landing</h2><button type="button" class="x" data-x aria-label="Close">×</button></div>' +
      '<p class="n">Fill the card, redone on the system (the Pool’s tint, the card low under your thumb, the Pool’s own water inside it), then three places the money lands, calm to loud. Put your thumb anywhere on the card and drag up to the two marks at its edges; let go past them. Let go early and it drains back. On iPhone the first tap asks for motion: tilt the phone and the card’s water moves. Sound follows the silent switch.</p>' +
      '<h3>Options</h3>' + OPTS.map(function (d) {
        return '<div class="w"><button type="button" class="o' + (op === d[0] ? ' on' : '') + '" data-opt="' + d[0] + '"><b>' + d[0] + '</b><span><strong>' + esc(d[1]) + '</strong><em>' + esc(d[2]) + '</em></span></button></div>';
      }).join('') +
      '<h3>See it in ' + op + '</h3>' + see.map(function (d) { return '<button type="button" class="see" data-see="' + d[0] + '">' + d[1] + '</button>'; }).join('') +
      '<p class="ex">Or start where you would: the + in the tab bar on Pools, pick Friday dinners, type an amount, Review.</p>' +
      '<h3>Rate</h3>' + RATE.map(function (r) {
        var v = R[r[0]] || {};
        return '<div class="r"><p>' + r[0] + ' · ' + esc(r[1]) + '</p><div class="rr"><button type="button" class="yn' + (v.yn === 'yes' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="yes">Yes</button>' +
          '<button type="button" class="yn' + (v.yn === 'no' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="no">No</button>' +
          '<select data-rk="' + r[0] + '" aria-label="Score for ' + r[0] + '">' + nums.replace('<option>' + v.n + '<', '<option selected>' + v.n + '<') + '</select></div>' +
          '<input class="nt" data-rk="' + r[0] + '" placeholder="Note" value="' + esc(v.note || '') + '" aria-label="Note for ' + r[0] + '"></div>';
      }).join('') +
      '<h3>Keep or cut, one by one</h3>' + KEEPS.map(function (k) {
        return '<div class="kc"><span>' + esc(kn(k)) + '</span><button type="button" class="yn' + (kc[k] === 'keep' ? ' on' : '') + '" data-kc="' + esc(k) + '" data-v="keep">Keep</button><button type="button" class="yn' + (kc[k] === 'cut' ? ' on' : '') + '" data-kc="' + esc(k) + '" data-v="cut">Cut</button></div>';
      }).join('') +
      '<button type="button" class="cp" data-copy>Copy my ratings</button><textarea readonly aria-label="Your ratings"></textarea>' +
      '<p class="f">Names, photos, places and amounts are examples. The Pool page is the locked one (Round 13c, option 2). Money from the bank is on its way, never arrived: the balance stays $240.</p>';
  }
  function open(on) { document.documentElement.classList.toggle('r9open', on); if (on) { paint(); } }
  function set(k, v) { var o = {}; o[k] = v; if (window.P8) { window.P8.set(o); } paint(); }
  handle.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  panel.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) { return; }
    if (t.hasAttribute('data-x')) { open(false); return; }
    if (t.hasAttribute('data-opt')) { location.href = location.pathname + '?opt=' + t.getAttribute('data-opt') + '&s=review&p=fd&amt=40'; return; }
    if (t.hasAttribute('data-see')) {
      var d = t.getAttribute('data-see'); open(false);
      if (!window.P8 || !window.R14) { return; }
      if (d === 'review') { window.P8.showReview(); } else { window.R14.play(d); }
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
