/* Round 10 prototype chrome (not part of the app's design).
   A slim handle on the right edge opens a panel: Home (1–4), the swipe that confirms (0–3), Pool chat (1–4),
   "See it" buttons, and a rating list with Copy my ratings. ?still=1 hides all of this.
   Ratings save in localStorage (wrapped in try/catch). */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('still') === '1') { document.documentElement.classList.add('r6-still'); window.R6SW = { still: true, at: function () {}, refresh: function () {} }; return; }
  window.R6SW = { still: false, at: function () {}, refresh: function () {} };

  var HOME = [['1', 'Wallet', 'Round 1b: the tops of your other pools show above the front card'], ['2', 'Tucked', 'Round 7 Stack: the others tucked under the front card'],
              ['3', 'Deck', 'Swipe the front card; the next two wait behind it'], ['4', 'Live stack', 'Tucked, and each card shows its latest moment. Nothing else on Home']];
  var SLIDE = [['0', 'Round 9', 'Arrow knob, “Slide to add $40”'], ['1', 'The pool is the knob', 'The track names the pool; the knob is its photo'],
               ['2', 'Pull it into the pool', 'Drag the $40 down into the pool'], ['3', 'Swipe the card up', 'Push the pool’s card up to send it']];
  var CHAT = [['1', 'One stream', 'Your lean: chat and money in one stream, balance pinned on top'], ['2', 'Chat · Moments', 'Two tabs under the header'],
              ['3', 'Chat in a sheet', 'The pool page stays; the chat pulls up over it'], ['4', 'Stream + the plan', 'One stream, and Drippy keeps the plan pinned']];
  var RATE = [['HOME-1', 'Home · Wallet'], ['HOME-2', 'Home · Tucked'], ['HOME-3', 'Home · Deck'], ['HOME-4', 'Home · Live stack'],
              ['SLIDE-1', 'Swipe · the pool is the knob'], ['SLIDE-2', 'Swipe · pull it into the pool'], ['SLIDE-3', 'Swipe · card up'],
              ['CHAT-1', 'Chat · one stream'], ['CHAT-2', 'Chat · two tabs'], ['CHAT-3', 'Chat · in a sheet'], ['CHAT-4', 'Chat · stream + the plan'],
              ['FILL', 'The pool fills, Loud (polished)']];
  var KEY = 'r10-ratings', R = {};
  try { R = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { R = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {} }

  var css = '' +
    '#r9h{position:fixed;z-index:9000;right:0;top:50%;width:22px;height:110px;margin-top:-55px;padding:0;border:0;border-radius:12px 0 0 12px;background:rgba(20,24,32,.55);color:#fff;font:700 10.5px/1 Figtree,system-ui,sans-serif;letter-spacing:.06em;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#r9h span{writing-mode:vertical-rl;-webkit-writing-mode:vertical-rl;white-space:nowrap}' +
    '#r9s{position:fixed;inset:0;z-index:9001;background:rgba(10,12,16,.36);opacity:0;pointer-events:none;transition:opacity .22s}' +
    '#r9p{position:fixed;z-index:9002;top:0;right:0;bottom:0;width:min(360px,92vw);transform:translateX(105%);transition:transform .34s cubic-bezier(.2,.9,.25,1);background:#fff;color:#14161C;box-shadow:-20px 0 50px -30px rgba(0,0,0,.5);overflow:auto;-webkit-overflow-scrolling:touch;box-sizing:border-box;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px calc(env(safe-area-inset-bottom,0px) + 28px);font:400 15px/1.35 Figtree,system-ui,sans-serif}' +
    '.r9open #r9s{opacity:1;pointer-events:auto}.r9open #r9p{transform:none}' +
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
    '#r9p .f{margin:14px 4px 0;font-size:12.5px;color:#5A5F6B}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function cur() { return window.P8 ? window.P8.opts() : { home: '1', slide: '1', chat: '1' }; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var handle = document.createElement('button'), scrim = document.createElement('div'), panel = document.createElement('div');
  handle.id = 'r9h'; handle.type = 'button'; scrim.id = 'r9s'; panel.id = 'r9p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Round 10 options');

  function line() {
    return RATE.map(function (r) { var v = R[r[0]] || {}; if (!v.yn && !v.n && !v.note) { return ''; } return r[0] + ' ' + (v.yn || '-') + ' ' + (v.n || '-') + (v.note ? ' "' + v.note.replace(/"/g, '\'') + '"' : ''); }).filter(Boolean).join('\n');
  }
  function group(title, key, list, btn) {
    var o = cur();
    return '<h3>' + title + '</h3>' + list.map(function (d) {
      return '<div class="w"><button type="button" class="o' + (o[key] === d[0] ? ' on' : '') + '" data-k="' + key + '" data-v="' + d[0] + '"><b>' + d[0] + '</b><span><strong>' + esc(d[1]) + '</strong><em>' + esc(d[2]) + '</em></span></button>' +
        '<button type="button" class="y" data-show="' + key + '|' + d[0] + '">' + btn + '</button></div>';
    }).join('');
  }
  function paint() {
    var o = cur();
    handle.innerHTML = '<span>R10 · H' + o.home + ' · S' + o.slide + ' · C' + o.chat + '</span>';
    handle.setAttribute('aria-label', 'Prototype options');
    var nums = '<option value="">1–10</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option>' + n + '</option>'; }).join('');
    panel.innerHTML = '<div class="t"><h2>Round 10</h2><button type="button" class="x" data-x aria-label="Close">×</button></div>' +
      '<p class="n">Three things to pick. Show me jumps to it; changing a switch keeps the screen you’re on.</p>' +
      group('1 · Home: the stacked cards', 'home', HOME, 'Show me') +
      group('2 · The swipe that adds money', 'slide', SLIDE, 'Try it') +
      group('3 · Pool chat with Drippy', 'chat', CHAT, 'Show me') +
      '<h3>4 · See it</h3>' +
      '<button type="button" class="see" data-do="drippy">Call Drippy in Friday dinners</button><p class="ex">Opens the chat and taps Drippy’s button. Or type @ in any pool chat.</p>' +
      '<button type="button" class="see" data-do="friend">A friend adds money now</button><p class="ex">Inside a pool chat it drops into the stream. Anywhere else it shows as a banner.</p>' +
      '<button type="button" class="see" data-do="fill">The pool fills (Loud)</button><p class="ex">Polished: a fuller pour, a bigger rise, the amount counts up, one soft drop sound when your face lands (phone sound on).</p>' +
      '<h3>Rate</h3>' + RATE.map(function (r) {
        var v = R[r[0]] || {};
        return '<div class="r"><p>' + r[0] + ' · ' + esc(r[1]) + '</p><div class="rr"><button type="button" class="yn' + (v.yn === 'yes' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="yes">Yes</button>' +
          '<button type="button" class="yn' + (v.yn === 'no' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="no">No</button>' +
          '<select data-rk="' + r[0] + '" aria-label="Score for ' + r[0] + '">' + nums.replace('<option>' + v.n + '<', '<option selected>' + v.n + '<') + '</select></div>' +
          '<input class="nt" data-rk="' + r[0] + '" placeholder="Note" value="' + esc(v.note || '') + '" aria-label="Note for ' + r[0] + '"></div>';
      }).join('') +
      '<button type="button" class="cp" data-copy>Copy my ratings</button><textarea readonly aria-label="Your ratings"></textarea>' +
      '<p class="f">Names, photos, places and amounts are examples.</p>';
  }
  function open(on) { document.documentElement.classList.toggle('r9open', on); if (on) { paint(); } }
  function set(k, v) { var o = {}; o[k] = v; if (window.P8) { window.P8.set(o); } paint(); }
  handle.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  panel.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) { return; }
    if (t.hasAttribute('data-x')) { open(false); return; }
    if (t.hasAttribute('data-k')) { set(t.getAttribute('data-k'), t.getAttribute('data-v')); return; }
    if (t.hasAttribute('data-show')) {
      var kv = t.getAttribute('data-show').split('|'), o = {}; o[kv[0]] = kv[1]; if (window.P8) { window.P8.set(o); }
      open(false);
      if (!window.P8) { return; }
      if (kv[0] === 'home') { window.P8.go('home'); }
      else if (kv[0] === 'slide') { window.P8.showReview(); }
      else { window.P8.showPool('fd'); }
      return;
    }
    if (t.hasAttribute('data-do')) {
      open(false); var d = t.getAttribute('data-do');
      if (!window.P8) { return; }
      if (d === 'drippy') { window.P8.callDrippy(); } else if (d === 'friend') { window.P8.friend(); } else { window.P8.tryLanding('loud'); }
      return;
    }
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
