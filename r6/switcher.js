/* Round 6 prototype chrome (not part of any world's design).
   - A small pill at the top: which world you're in. Tap it to switch worlds (keeps the screen you're on).
   - "Where it's from": pins every element a world marked with data-from="A-07 Locket: what was taken".
   - ?still=1 hides all of this and adds .r6-still to <html> (used for the 390x844 stills).
   Worlds call window.R6SW.at('home'|'pool'|'moments'|'add'|'landed'|'drip'|'card') when their screen changes. */
(function () {
  var WORLDS = [
    { k: 'camera', id: 'A', name: 'Camera roll',  idea: 'Every pool is a camera roll; money moves arrive as photos.' },
    { k: 'poster', id: 'B', name: 'Poster club',  idea: 'Each pool owns one loud colour and a headline-size total.' },
    { k: 'toybox', id: 'C', name: 'Toybox',       idea: 'Chunky, pressable pools with Drippy in a little room.' },
    { k: 'zine',   id: 'D', name: 'Scrapbook',    idea: 'Pools as paper books the group fills, one print at a time.' },
    { k: 'liquid', id: 'E', name: 'Liquid light', idea: 'The pool is water and light; glass floats on top.' },
    { k: 'game',   id: 'F', name: 'Game world',   idea: 'Each pool is a small island; filling it moves the group along.' }
  ];
  var qs = new URLSearchParams(location.search);
  var still = qs.get('still') === '1';
  var KEYS = WORLDS.map(function (w) { return w.k; });
  var here = (location.pathname.match(/[^\/]+/g) || []).filter(function (seg) { return KEYS.indexOf(seg) >= 0; }).pop() || '';
  var screen = qs.get('s') || 'home';
  var showFrom = false;
  try { showFrom = sessionStorage.getItem('r6-from') === '1'; } catch (e) {}

  if (still) { document.documentElement.classList.add('r6-still'); }

  var api = {
    worlds: WORLDS,
    still: still,
    at: function (s) { screen = s || screen; try { history.replaceState(null, '', '?s=' + screen); } catch (e) {} if (showFrom) { schedule(); } },
    screen: function () { return screen; },
    refresh: function () { if (showFrom) { schedule(); } }
  };
  window.R6SW = api;
  if (still) { return; }

  var css = '' +
    '#r6sw-pill{position:fixed;z-index:9000;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);height:30px;padding:0 12px 0 6px;border-radius:15px;border:0;' +
    'display:flex;align-items:center;gap:7px;background:rgba(20,22,28,.78);color:#fff;font:600 12.5px/1 Figtree,system-ui,sans-serif;letter-spacing:.01em;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 6px 18px -8px rgba(0,0,0,.5);cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#r6sw-pill b{display:inline-grid;place-items:center;width:19px;height:19px;border-radius:10px;background:#fff;color:#14161C;font-size:11px;font-weight:700}' +
    '#r6sw-pill svg{opacity:.8}' +
    '#r6sw-scrim{position:fixed;inset:0;z-index:9001;background:rgba(10,12,16,.38);opacity:0;pointer-events:none;transition:opacity .2s}' +
    '#r6sw-sheet{position:fixed;z-index:9002;left:50%;bottom:0;width:100%;max-width:430px;transform:translate(-50%,105%);transition:transform .32s cubic-bezier(.2,.9,.25,1);background:#fff;color:#14161C;border-radius:26px 26px 0 0;padding:10px 18px calc(env(safe-area-inset-bottom,0px) + 18px);font:400 15px/1.35 Figtree,system-ui,sans-serif;box-sizing:border-box;max-height:88dvh;overflow:auto}' +
    '.r6sw-open #r6sw-scrim{opacity:1;pointer-events:auto}.r6sw-open #r6sw-sheet{transform:translate(-50%,0)}' +
    '#r6sw-sheet .r6g{width:40px;height:5px;border-radius:3px;background:#D9DBE0;margin:0 auto 12px}' +
    '#r6sw-sheet h2{margin:0 0 2px;font:900 26px/1 Fraunces,serif;font-variation-settings:"SOFT" 100,"WONK" 1,"opsz" 144;letter-spacing:-.02em}' +
    '#r6sw-sheet .r6s{margin:0 0 12px;color:#5A5F6B;font-size:13.5px}' +
    '#r6sw-sheet .r6w{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 10px;margin:0 0 6px;border:0;border-radius:16px;background:#F3F4F6;color:inherit;font:inherit;text-align:left;cursor:pointer}' +
    '#r6sw-sheet .r6w.on{background:#14161C;color:#fff}' +
    '#r6sw-sheet .r6w b{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:16px;background:#fff;color:#14161C;font-weight:700}' +
    '#r6sw-sheet .r6w span{display:flex;flex-direction:column;gap:1px}#r6sw-sheet .r6w strong{font-weight:700;font-size:16px}#r6sw-sheet .r6w em{font-style:normal;font-size:12.5px;opacity:.72}' +
    '#r6sw-sheet .r6row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;margin:8px 0 2px;padding:0 4px;font-weight:600}' +
    '#r6sw-sheet .r6t{position:relative;flex:none;width:52px;height:32px;border-radius:16px;border:0;background:#D4D7DD;cursor:pointer}' +
    '#r6sw-sheet .r6t:after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:13px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}' +
    '#r6sw-sheet .r6t[aria-checked="true"]{background:#1F8A4C}#r6sw-sheet .r6t[aria-checked="true"]:after{transform:translateX(20px)}' +
    '#r6sw-sheet .r6f{margin:6px 4px 0;font-size:12.5px;color:#5A5F6B}#r6sw-sheet .r6f a{color:#14161C;font-weight:600}' +
    '#r6sw-pins{position:fixed;inset:0;z-index:8990;pointer-events:none}' +
    '#r6sw-pins i{position:fixed;display:grid;place-items:center;width:22px;height:22px;margin:-6px 0 0 -6px;border-radius:11px;background:#FF3B6B;color:#fff;font:700 11.5px/1 Figtree,system-ui,sans-serif;font-style:normal;box-shadow:0 0 0 2px #fff,0 4px 10px -3px rgba(0,0,0,.45)}' +
    '#r6sw-pins u{position:fixed;border:1.5px dashed #FF3B6B;border-radius:8px;text-decoration:none}' +
    '#r6sw-list{position:fixed;z-index:8995;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 92px);width:calc(100% - 20px);max-width:410px;max-height:34dvh;overflow:auto;box-sizing:border-box;padding:10px 12px;border-radius:16px;background:rgba(20,22,28,.9);color:#fff;font:400 12.5px/1.35 Figtree,system-ui,sans-serif;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}' +
    '#r6sw-list p{margin:0 0 5px;display:flex;gap:8px}#r6sw-list p:last-child{margin:0}#r6sw-list b{flex:none;display:inline-grid;place-items:center;width:18px;height:18px;border-radius:9px;background:#FF3B6B;font-size:10.5px}' +
    '#r6sw-list .r6x{display:flex;justify-content:space-between;align-items:center;margin:0 0 6px;font-weight:700;font-size:13px}' +
    '#r6sw-list .r6x button{border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:12px;height:26px;padding:0 10px;font:600 12px Figtree,system-ui,sans-serif}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var cur = WORLDS.filter(function (w) { return w.k === here; })[0] || WORLDS[0];
  var pill = document.createElement('button');
  pill.id = 'r6sw-pill'; pill.type = 'button'; pill.setAttribute('aria-label', 'Switch world, now ' + cur.name);
  pill.innerHTML = '<b>' + cur.id + '</b>' + cur.name + '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var scrim = document.createElement('div'); scrim.id = 'r6sw-scrim';
  var sheet = document.createElement('div'); sheet.id = 'r6sw-sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Switch world');
  sheet.innerHTML = '<div class="r6g"></div><h2>Pool in six worlds</h2><p class="r6s">Round 6. Same Pool, six design languages. Switching keeps the screen you’re on.</p>' +
    WORLDS.map(function (w) { return '<button type="button" class="r6w' + (w.k === here ? ' on' : '') + '" data-k="' + w.k + '"><b>' + w.id + '</b><span><strong>' + w.name + '</strong><em>' + w.idea + '</em></span></button>'; }).join('') +
    '<div class="r6row"><span>Show where each piece is from</span><button type="button" class="r6t" role="switch" aria-checked="' + showFrom + '" aria-label="Show where each piece is from"></button></div>' +
    '<p class="r6f">Names, photos and amounts are examples. <a href="../index.html">All six worlds</a></p>';
  document.body.appendChild(pill); document.body.appendChild(scrim); document.body.appendChild(sheet);

  function open(on) { document.documentElement.classList.toggle('r6sw-open', on); }
  pill.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  sheet.addEventListener('click', function (ev) {
    var w = ev.target.closest('.r6w');
    if (w) { var k = w.getAttribute('data-k'); if (k === here) { open(false); return; } location.href = '../' + k + '/index.html?s=' + encodeURIComponent(screen); return; }
    var t = ev.target.closest('.r6t');
    if (t) { showFrom = !showFrom; t.setAttribute('aria-checked', String(showFrom)); try { sessionStorage.setItem('r6-from', showFrom ? '1' : '0'); } catch (e) {} open(false); draw(); }
  });

  var pins = document.createElement('div'); pins.id = 'r6sw-pins'; document.body.appendChild(pins);
  var list = document.createElement('div'); list.id = 'r6sw-list'; list.hidden = true; document.body.appendChild(list);
  list.addEventListener('click', function (ev) { if (ev.target.closest('button')) { showFrom = false; try { sessionStorage.setItem('r6-from', '0'); } catch (e) {} var t = sheet.querySelector('.r6t'); t.setAttribute('aria-checked', 'false'); draw(); } });

  var raf = 0;
  function schedule() { if (raf) { return; } raf = requestAnimationFrame(function () { raf = 0; draw(); }); }
  function visible(el) {
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) { return null; }
    var cs = getComputedStyle(el); if (cs.visibility === 'hidden' || Number(cs.opacity) === 0) { return null; }
    var p = el; while (p && p !== document.body) { var c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden') { return null; } p = p.parentElement; }
    return r;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function draw() {
    pins.innerHTML = '';
    if (!showFrom) { list.hidden = true; return; }
    var seen = [], html = '', rows = '';
    Array.prototype.forEach.call(document.querySelectorAll('[data-from]'), function (el) {
      var r = visible(el); if (!r) { return; }
      var f = el.getAttribute('data-from'); var n = seen.indexOf(f); if (n < 0) { seen.push(f); n = seen.length - 1; rows += '<p><b>' + (n + 1) + '</b><span>' + esc(f) + '</span></p>'; }
      html += '<u style="left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px"></u><i style="left:' + Math.max(8, r.left) + 'px;top:' + Math.max(8, r.top) + 'px">' + (n + 1) + '</i>';
    });
    pins.innerHTML = html;
    list.innerHTML = '<div class="r6x"><span>Borrowed on this screen</span><button type="button">Hide</button></div>' + (rows || '<p>Nothing borrowed is visible here. Scroll, or open another screen.</p>');
    list.hidden = false;
  }
  addEventListener('scroll', schedule, true);
  addEventListener('resize', schedule);
  document.addEventListener('click', function () { setTimeout(schedule, 380); }, true);
  if (showFrom) { setTimeout(draw, 600); }
})();
