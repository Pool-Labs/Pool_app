/* Round 8 prototype chrome (not part of the app's design).
   - A slim handle on the right edge shows the combo (tabs · look · landing). Tap it: a panel slides in from the right with
     Tabs, Look, Landing (each with "Try it"), Voice, and "Where it's from". Changing a row keeps the screen you're on.
   - "Where it's from" pins every element marked data-from="R8-xx App: what was taken" and lists them.
   - ?still=1 hides all of this (the app adds .r6-still for the stills). */
(function () {
  var qs = new URLSearchParams(location.search);
  var still = qs.get('still') === '1';
  var showFrom = false;
  try { showFrom = sessionStorage.getItem('r8-from') === '1'; } catch (e) {}
  if (still) { document.documentElement.classList.add('r6-still'); }

  var raf = 0, pins = null, list = null;
  function schedule() { if (!showFrom || raf) { return; } raf = requestAnimationFrame(function () { raf = 0; draw(); }); }
  /* The app owns the URL; the kit calls R6SW.at() on every screen change, which only refreshes the pins here. */
  window.R6SW = { still: still, at: function () { if (showFrom) { setTimeout(schedule, 60); } }, refresh: function () { schedule(); } };
  if (still) { return; }

  var ROWS = [
    { k: 'tabs', t: 'Tabs', o: [['a', 'A', 'Four jobs', 'Pools · Moments · + · Discover · You'], ['b', 'B', 'One social tab', 'Pools · Social · + · Drippy · You'], ['c', 'C', 'Discover first', 'Pools · Discover · + · Moments · Drippy']] },
    { k: 'look', t: 'Look', o: [['1', '1', 'Pool colour', 'Each pool owns its colour'], ['2', '2', 'Sky day', 'One calm sky everywhere'], ['3', '3', 'Night', 'Deep navy, cards that pop']] },
    { k: 'land', t: 'Landing', o: [['1', '1', 'Card fills', 'The card fills with colour'], ['2', '2', 'Full colour', 'One full-colour moment'], ['3', '3', 'Photo drop', 'Your moment drops into the feed']] },
    { k: 'voice', t: 'Voice', o: [['play', '', 'Playful', ''], ['plain', '', 'Plain', '']] }
  ];

  var css = '' +
    '#r8sw-h{position:fixed;z-index:9000;right:0;top:50%;width:20px;height:86px;margin-top:-43px;padding:0;border:0;border-radius:12px 0 0 12px;background:rgba(20,24,32,.5);color:#fff;' +
      'font:700 10.5px/1 Figtree,system-ui,sans-serif;letter-spacing:.06em;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);cursor:pointer;-webkit-tap-highlight-color:transparent;display:flex;align-items:center;justify-content:center}' +
    '#r8sw-h span{writing-mode:vertical-rl;-webkit-writing-mode:vertical-rl;white-space:nowrap}' +
    '#r8sw-h:active{background:rgba(20,24,32,.7)}' +
    '#r8sw-s{position:fixed;inset:0;z-index:9001;background:rgba(10,12,16,.36);opacity:0;pointer-events:none;transition:opacity .22s}' +
    '#r8sw-p{position:fixed;z-index:9002;top:0;right:0;bottom:0;width:min(352px,90vw);transform:translateX(105%);transition:transform .34s cubic-bezier(.2,.9,.25,1);background:#fff;color:#14161C;' +
      'box-shadow:-20px 0 50px -30px rgba(0,0,0,.5);overflow:auto;-webkit-overflow-scrolling:touch;box-sizing:border-box;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px calc(env(safe-area-inset-bottom,0px) + 24px);font:400 15px/1.35 Figtree,system-ui,sans-serif}' +
    '.r8sw-open #r8sw-s{opacity:1;pointer-events:auto}.r8sw-open #r8sw-p{transform:none}' +
    '#r8sw-p .r8t{display:flex;align-items:center;justify-content:space-between;gap:10px}' +
    '#r8sw-p h2{margin:0;font:900 26px/1 Fraunces,serif;font-variation-settings:"SOFT" 100,"WONK" 1,"opsz" 144;letter-spacing:-.02em}' +
    '#r8sw-p .r8x{flex:none;width:44px;height:44px;border:0;border-radius:22px;background:#F1F2F4;color:#14161C;font:600 20px/1 Figtree,sans-serif;cursor:pointer}' +
    '#r8sw-p .r8n{margin:6px 0 4px;color:#5A5F6B;font-size:13px}' +
    '#r8sw-p h3{margin:20px 0 8px;font:700 13px/1 Figtree,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#5A5F6B}' +
    '#r8sw-p .r8o{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;margin:0 0 6px;padding:8px 10px;border:0;border-radius:14px;background:#F3F4F6;color:inherit;font:inherit;text-align:left;cursor:pointer}' +
    '#r8sw-p .r8o.on{background:#14161C;color:#fff}' +
    '#r8sw-p .r8o b{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:15px;background:#fff;color:#14161C;font-weight:700;font-size:14px}' +
    '#r8sw-p .r8o span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#r8sw-p .r8o strong{font-weight:700;font-size:15.5px}#r8sw-p .r8o em{font-style:normal;font-size:12.5px;opacity:.72}' +
    '#r8sw-p .r8w{display:flex;gap:6px;align-items:stretch;margin:0 0 6px}#r8sw-p .r8w .r8o{margin:0}' +
    '#r8sw-p .r8y{flex:none;min-width:64px;min-height:54px;border:0;border-radius:14px;background:#FFD83A;color:#14161C;font:700 13.5px/1 Figtree,sans-serif;cursor:pointer}' +
    '#r8sw-p .r8v{display:flex;gap:6px}#r8sw-p .r8v .r8o{justify-content:center;text-align:center}' +
    '#r8sw-p .r8row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;margin:18px 0 0;padding:0 4px;font-weight:600}' +
    '#r8sw-p .r8tg{position:relative;flex:none;width:52px;height:32px;border-radius:16px;border:0;background:#D4D7DD;cursor:pointer}' +
    '#r8sw-p .r8tg:after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:13px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}' +
    '#r8sw-p .r8tg[aria-checked="true"]{background:#1F8A4C}#r8sw-p .r8tg[aria-checked="true"]:after{transform:translateX(20px)}' +
    '#r8sw-p .r8f{margin:14px 4px 0;font-size:12.5px;color:#5A5F6B}' +
    '#r8sw-pins{position:fixed;inset:0;z-index:8990;pointer-events:none}' +
    '#r8sw-pins i{position:fixed;display:grid;place-items:center;width:22px;height:22px;margin:-6px 0 0 -6px;border-radius:11px;background:#FF3B6B;color:#fff;font:700 11.5px/1 Figtree,system-ui,sans-serif;font-style:normal;box-shadow:0 0 0 2px #fff,0 4px 10px -3px rgba(0,0,0,.45)}' +
    '#r8sw-pins u{position:fixed;border:1.5px dashed #FF3B6B;border-radius:8px;text-decoration:none}' +
    '#r8sw-list{position:fixed;z-index:8995;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 92px);width:calc(100% - 20px);max-width:410px;max-height:34dvh;overflow:auto;box-sizing:border-box;padding:10px 12px;border-radius:16px;background:rgba(20,22,28,.9);color:#fff;font:400 12.5px/1.35 Figtree,system-ui,sans-serif;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}' +
    '#r8sw-list p{margin:0 0 5px;display:flex;gap:8px}#r8sw-list p:last-child{margin:0}#r8sw-list b{flex:none;display:inline-grid;place-items:center;width:18px;height:18px;border-radius:9px;background:#FF3B6B;font-size:10.5px}' +
    '#r8sw-list .r8lx{display:flex;justify-content:space-between;align-items:center;margin:0 0 6px;font-weight:700;font-size:13px}' +
    '#r8sw-list .r8lx button{border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:12px;min-height:30px;padding:0 12px;font:600 12px Figtree,system-ui,sans-serif}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function cur() { return window.P8 ? window.P8.opts() : { tabs: 'a', look: '1', land: '1', voice: 'play' }; }
  function combo(o) { return o.tabs.toUpperCase() + '·' + o.look + '·' + o.land; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var handle = document.createElement('button'); handle.id = 'r8sw-h'; handle.type = 'button';
  var scrim = document.createElement('div'); scrim.id = 'r8sw-s';
  var panel = document.createElement('div'); panel.id = 'r8sw-p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Prototype options');
  pins = document.createElement('div'); pins.id = 'r8sw-pins';
  list = document.createElement('div'); list.id = 'r8sw-list'; list.hidden = true;

  function paint() {
    var o = cur();
    handle.innerHTML = '<span>' + combo(o) + '</span>';
    handle.setAttribute('aria-label', 'Prototype options, now tabs ' + o.tabs.toUpperCase() + ', look ' + o.look + ', landing ' + o.land);
    panel.innerHTML = '<div class="r8t"><h2>Round 8</h2><button type="button" class="r8x" data-x aria-label="Close">×</button></div>' +
      '<p class="r8n">One app, three switches. Changing one keeps the screen you’re on. Drip is a placeholder name.</p>' +
      ROWS.map(function (r) {
        var body;
        if (r.k === 'voice') {
          body = '<div class="r8v">' + r.o.map(function (x) { return '<button type="button" class="r8o' + (o[r.k] === x[0] ? ' on' : '') + '" data-k="' + r.k + '" data-v="' + x[0] + '"><span><strong>' + x[2] + '</strong></span></button>'; }).join('') + '</div>';
        } else {
          body = r.o.map(function (x) {
            var btn = '<button type="button" class="r8o' + (o[r.k] === x[0] ? ' on' : '') + '" data-k="' + r.k + '" data-v="' + x[0] + '"><b>' + x[1] + '</b><span><strong>' + esc(x[2]) + '</strong><em>' + esc(x[3]) + '</em></span></button>';
            return r.k === 'land' ? '<div class="r8w">' + btn + '<button type="button" class="r8y" data-try="' + x[0] + '">Try it</button></div>' : btn;
          }).join('');
        }
        return '<h3>' + r.t + '</h3>' + body;
      }).join('') +
      '<div class="r8row"><span>Where it’s from</span><button type="button" class="r8tg" role="switch" aria-checked="' + showFrom + '" aria-label="Show where each idea is from"></button></div>' +
      '<p class="r8f">Names, photos and amounts are examples.</p>';
  }
  function open(on) { document.documentElement.classList.toggle('r8sw-open', on); if (on) { paint(); } }
  handle.addEventListener('click', function () { open(true); });
  scrim.addEventListener('click', function () { open(false); });
  panel.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) { return; }
    if (b.hasAttribute('data-x')) { open(false); return; }
    if (b.hasAttribute('data-try')) { open(false); if (window.P8) { window.P8.tryLanding(b.getAttribute('data-try')); } paint(); return; }
    if (b.hasAttribute('data-k')) {
      var o = {}; o[b.getAttribute('data-k')] = b.getAttribute('data-v');
      if (window.P8) { window.P8.set(o); }
      paint(); handle.innerHTML = '<span>' + combo(cur()) + '</span>'; schedule(); return;
    }
    if (b.classList.contains('r8tg')) { showFrom = !showFrom; try { sessionStorage.setItem('r8-from', showFrom ? '1' : '0'); } catch (e) {} open(false); draw(); }
  });
  list.addEventListener('click', function (ev) { if (ev.target.closest('button')) { showFrom = false; try { sessionStorage.setItem('r8-from', '0'); } catch (e) {} draw(); } });

  function visible(el) {
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) { return null; }
    var p = el; while (p && p !== document.body) { var c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden' || Number(c.opacity) === 0 || p.hidden) { return null; } p = p.parentElement; }
    return r;
  }
  function draw() {
    pins.innerHTML = '';
    if (!showFrom) { list.hidden = true; return; }
    var seen = [], h = '', rows = '';
    Array.prototype.forEach.call(document.querySelectorAll('.k-app [data-from]'), function (el) {
      var r = visible(el); if (!r) { return; }
      var f = el.getAttribute('data-from'), n = seen.indexOf(f);
      if (n < 0) { seen.push(f); n = seen.length - 1; rows += '<p><b>' + (n + 1) + '</b><span>' + esc(f) + '</span></p>'; }
      h += '<u style="left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px"></u><i style="left:' + Math.max(8, r.left) + 'px;top:' + Math.max(8, r.top) + 'px">' + (n + 1) + '</i>';
    });
    pins.innerHTML = h;
    list.innerHTML = '<div class="r8lx"><span>Borrowed on this screen</span><button type="button">Hide</button></div>' + (rows || '<p>Nothing borrowed is visible here. Scroll, or open another screen.</p>');
    list.hidden = false;
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(handle); document.body.appendChild(scrim); document.body.appendChild(panel);
    document.body.appendChild(pins); document.body.appendChild(list);
    paint();
    addEventListener('scroll', schedule, true);
    addEventListener('resize', schedule);
    document.addEventListener('click', function () { setTimeout(schedule, 450); }, true);
    if (showFrom) { setTimeout(draw, 600); }
  });
})();
