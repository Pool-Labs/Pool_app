/* Round 9 prototype chrome (not part of the app's design).
   A slim handle on the right edge opens a panel: Motion (Loud or Subtle, each with Try it), Drippy in a pool (three options, Show me),
   "See it" buttons (a friend adds money, the Amount screen, the duplicate guard), and a rating list with Copy my ratings.
   ?still=1 hides all of this. Ratings save in localStorage (wrapped in try/catch). */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('still') === '1') { document.documentElement.classList.add('r6-still'); window.R6SW = { still: true, at: function () {}, refresh: function () {} }; return; }
  window.R6SW = { still: false, at: function () {}, refresh: function () {} };

  var MOTION = [['loud', 'Loud', 'The pour, your face drops in, waves settle'], ['subtle', 'Subtle', 'A flat layer rises, words fade up']];
  var DRI = [['0', '0', 'Round 8', 'A Drippy row on top, asks open a sheet'], ['1', '1', 'Posts in the feed', 'Drippy posts like a member, asks answer right there'], ['2', '2', 'Replies under a moment', 'Drippy answers a friend’s moment, like a reply in a group chat']];
  var RATE = [['FILL-LOUD', 'The pool fills, Loud'], ['FILL-SUBTLE', 'The pool fills, Subtle'], ['DROP', 'A friend’s moment drops in'],
              ['DRI-1', 'Drippy posts in the feed'], ['DRI-2', 'Drippy replies under a moment'], ['AMOUNT', 'Amount screen'], ['DUPE', 'Duplicate guard']];
  var KEY = 'r9-ratings', R = {};
  try { R = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { R = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(R)); } catch (e) {} }

  var css = '' +
    '#r9h{position:fixed;z-index:9000;right:0;top:50%;width:22px;height:96px;margin-top:-48px;padding:0;border:0;border-radius:12px 0 0 12px;background:rgba(20,24,32,.55);color:#fff;font:700 10.5px/1 Figtree,system-ui,sans-serif;letter-spacing:.06em;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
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

  function cur() { return window.P8 ? window.P8.opts() : { motion: 'loud', dri: '1' }; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var handle = document.createElement('button'), scrim = document.createElement('div'), panel = document.createElement('div');
  handle.id = 'r9h'; handle.type = 'button'; scrim.id = 'r9s'; panel.id = 'r9p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Round 9 options');

  function label(o) { return 'R9 · ' + (o.motion === 'loud' ? 'LOUD' : 'SUBTLE') + ' · D' + o.dri; }
  function line() {
    return RATE.map(function (r) { var v = R[r[0]] || {}; if (!v.yn && !v.n && !v.note) { return ''; } return r[0] + ' ' + (v.yn || '-') + ' ' + (v.n || '-') + (v.note ? ' "' + v.note.replace(/"/g, '\'') + '"' : ''); }).filter(Boolean).join('\n');
  }
  function paint() {
    var o = cur();
    handle.innerHTML = '<span>' + label(o) + '</span>';
    handle.setAttribute('aria-label', 'Prototype options');
    var nums = '<option value="">1–10</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option>' + n + '</option>'; }).join('');
    panel.innerHTML = '<div class="t"><h2>Round 9</h2><button type="button" class="x" data-x aria-label="Close">×</button></div>' +
      '<p class="n">The Round 8 lock is built in. Three things to decide. Changing a switch keeps the screen you’re on.</p>' +
      '<h3>1 · Motion when your money lands</h3>' + MOTION.map(function (m) {
        return '<div class="w"><button type="button" class="o' + (o.motion === m[0] ? ' on' : '') + '" data-k="motion" data-v="' + m[0] + '"><span><strong>' + m[1] + '</strong><em>' + esc(m[2]) + '</em></span></button><button type="button" class="y" data-try="' + m[0] + '">Try it</button></div>';
      }).join('') +
      '<h3>2 · Drippy in a pool</h3>' + DRI.map(function (d) {
        return '<div class="w"><button type="button" class="o' + (o.dri === d[0] ? ' on' : '') + '" data-k="dri" data-v="' + d[0] + '"><b>' + d[1] + '</b><span><strong>' + esc(d[2]) + '</strong><em>' + esc(d[3]) + '</em></span></button><button type="button" class="y" data-show="' + d[0] + '">Show me</button></div>';
      }).join('') +
      '<h3>3 · See it</h3>' +
      '<button type="button" class="see" data-do="friend">A friend adds money now</button><p class="ex">Watch it drop into the pool’s feed. Do it from Moments or a pool page; anywhere else it shows as a banner.</p>' +
      '<button type="button" class="see" data-do="amount">Show the Amount screen</button><p class="ex">The keypad screen after you pick a pool. The two fixes I meant are already in: the pool name at the top is big and bold, and delete is an icon, not “&lt;”.</p>' +
      '<button type="button" class="see" data-do="dupe">Show the duplicate guard</button><p class="ex">If you add the same amount to the same pool within 5 minutes, Pool asks first. It stops an accidental double add, since there’s no undo.</p>' +
      '<h3>Rate</h3>' + RATE.map(function (r) {
        var v = R[r[0]] || {};
        return '<div class="r"><p>' + r[0] + ' · ' + esc(r[1]) + '</p><div class="rr"><button type="button" class="yn' + (v.yn === 'yes' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="yes">Yes</button>' +
          '<button type="button" class="yn' + (v.yn === 'no' ? ' on' : '') + '" data-rk="' + r[0] + '" data-yn="no">No</button>' +
          '<select data-rk="' + r[0] + '" aria-label="Score for ' + r[0] + '">' + nums.replace('<option>' + v.n + '<', '<option selected>' + v.n + '<') + '</select></div>' +
          '<input class="nt" data-rk="' + r[0] + '" placeholder="Note" value="' + esc(v.note || '') + '" aria-label="Note for ' + r[0] + '"></div>';
      }).join('') +
      '<button type="button" class="cp" data-copy>Copy my ratings</button><textarea readonly aria-label="Your ratings"></textarea>' +
      '<p class="f">Names, photos and amounts are examples. Drip is a placeholder name.</p>';
  }
  function open(on) { document.documentElement.classList.toggle('r9open', on); if (on) { paint(); } }
  handle.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  panel.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b || !window.P8) { return; }
    if (b.hasAttribute('data-x')) { open(false); return; }
    if (b.hasAttribute('data-k')) { var o = {}; o[b.getAttribute('data-k')] = b.getAttribute('data-v'); window.P8.set(o); paint(); return; }
    if (b.hasAttribute('data-try')) { window.P8.set({ motion: b.getAttribute('data-try') }); open(false); window.P8.tryLanding(b.getAttribute('data-try')); paint(); return; }
    if (b.hasAttribute('data-show')) { window.P8.set({ dri: b.getAttribute('data-show') }); open(false); window.P8.showPool('fd'); paint(); return; }
    var d = b.getAttribute('data-do');
    if (d) { open(false); setTimeout(function () { if (d === 'friend') { window.P8.friend(); } else if (d === 'amount') { window.P8.showAmount(); } else { window.P8.showDupe(); } }, 360); return; }
    if (b.hasAttribute('data-yn')) { var k = b.getAttribute('data-rk'); R[k] = R[k] || {}; R[k].yn = R[k].yn === b.getAttribute('data-yn') ? '' : b.getAttribute('data-yn'); save(); paint(); return; }
    if (b.hasAttribute('data-copy')) {
      var txt = line() || 'No ratings yet', ta = panel.querySelector('textarea');
      var fallback = function () { ta.style.display = 'block'; ta.value = txt; ta.focus(); ta.select(); try { ta.setSelectionRange(0, txt.length); } catch (e) {} b.textContent = 'Select all and copy'; };
      try { navigator.clipboard.writeText(txt).then(function () { b.textContent = 'Copied'; ta.style.display = 'block'; ta.value = txt; }, fallback); } catch (e) { fallback(); }
    }
  });
  panel.addEventListener('change', function (ev) { var t = ev.target, k = t.getAttribute('data-rk'); if (!k) { return; } R[k] = R[k] || {}; if (t.tagName === 'SELECT') { R[k].n = t.value; } save(); });
  panel.addEventListener('input', function (ev) { var t = ev.target, k = t.getAttribute('data-rk'); if (!k || t.tagName !== 'INPUT') { return; } R[k] = R[k] || {}; R[k].note = t.value; save(); });

  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(handle); document.body.appendChild(scrim); document.body.appendChild(panel); paint(); });
})();
