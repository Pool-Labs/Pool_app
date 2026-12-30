/* Pool test on a Mac (R20b, his ask 30 Dec: "look at the features and screens and rate from my phone or mac"): the round's list, the real
   screen live in a phone, and the rating always visible beside it, so nothing ever covers what he is judging. Drawn on /rate/ itself when the
   window is 900 wide or more (PoolRate.wide). The phone is the prototype in a same-origin frame (&desk=1): rate/live.js inside it follows the
   pointer for the tilt, lets the mouse drag what a finger would, and passes the keys out to here. Answers use the same store as the phone's. */
(function () {
  var R = window.PoolRate; if (!R) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11 18.2h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var REDO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12a6.5 6.5 0 1 0 2-4.7M7.3 3.8v3.8h3.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- finish on another device (the phone and the Mac share this sheet) ---------- */
  R.move = function (rj) {
    var d = document.getElementById('prmove'); if (d) { d.remove(); }
    d = document.createElement('dialog'); d.id = 'prmove'; d.className = 'pr-dlg'; d.setAttribute('aria-labelledby', 'prmoveh'); document.body.appendChild(d);
    var st = R.read(rj.round), w = R.wide(), canShare = !w && !!navigator.share;
    Promise.all([R.pack(rj, st), R.pack(rj, st, false)]).then(function (L) {
      var full = L[0], qr = R.qrSVG(full), short = false; if (!qr) { qr = R.qrSVG(L[1]); short = !!qr; }
      d.innerHTML = '<h2 class="pr-dlg__h" id="prmoveh">' + (w ? 'Finish on your phone' : 'Finish on another device') + '</h2>' +
        '<p class="pr-dlg__p">' + (w ? 'Scan this with your iPhone’s camera. It opens in Safari with your answers in place.' : 'Send yourself the link and open it on your Mac. Your answers come with it.') + '</p>' +
        (w && qr ? qr + (short ? '<p class="pr-dlg__s">Your notes are too long for the code. The link below carries everything.</p>' : '') : '') +
        (canShare ? '<button type="button" class="pr-sun" data-mv="share">Send the link</button>' : '') +
        '<button type="button" class="' + (canShare || (w && qr) ? 'pr-quiet' : 'pr-sun') + '" data-mv="copy">Copy the link</button>' +
        '<p class="pr-dlg__s">Your answers travel inside the link and aren’t stored anywhere else.</p>' +
        '<input class="pr-dlg__i" readonly hidden aria-label="The link" value="' + esc(full) + '"><button type="button" class="pr-quiet" data-mv="close">Close</button>';
      d.addEventListener('click', function (e) {
        if (e.target === d) { d.close(); return; }
        var b = e.target.closest('[data-mv]'); if (!b) { return; } var k = b.getAttribute('data-mv'); R.tick();
        if (k === 'close') { d.close(); return; }
        if (k === 'share') { navigator.share({ title: 'Pool test, Round ' + rj.round, url: full }).catch(function () {}); return; }
        var ok = function () { b.textContent = 'Copied'; }, no = function () { var i = d.querySelector('input'); i.hidden = false; i.select(); b.textContent = 'Select the link, then copy'; };
        try { navigator.clipboard.writeText(full).then(ok, no); } catch (er) { no(); }
      });
      d.addEventListener('close', function () { d.remove(); });
      d.showModal(); window.PR_MOVE = full;
    });
  };

  /* ---------- the desk ---------- */
  R.desk = function (rj, root) {
    var html = document.documentElement, qs = new URLSearchParams(location.search), st = R.read(rj.round), A = st.a = st.a || {}, N = rj.items.length;
    var I = 0, TAB = rj.rated || qs.get('tab') === 'screens' ? 'screens' : 'rate', SC = null, PK = null, OPT = null, STA = 0, END = false, F = null, LOG = window.PR_LOG = window.PR_LOG || [];
    html.classList.add('pr-deskpage');
    root.className = 'dk'; root.removeAttribute('aria-live');
    root.innerHTML = '<aside class="dk-rail"><header class="dk-top"><img src="/rate/icon-180.png" alt="" width="40" height="40"><div><h1 class="dk-h">Round ' + esc(rj.round) + '</h1><p class="dk-t">' + esc(rj.title || '') + '</p></div></header>' +
      (rj.rated ? '<p class="dk-none">Nothing to rate right now. Look around.</p>' : '<div class="pr-tabs" role="tablist" aria-label="Pool test"><button type="button" class="pr-tabs__b" role="tab" data-tab="rate">Rate</button><button type="button" class="pr-tabs__b" role="tab" data-tab="screens">Screens</button></div>') +
      '<div class="dk-list" id="dklist"></div><div class="dk-foot" id="dkfoot"></div></aside>' +
      '<section class="dk-stage" id="dkstage" aria-label="The screen, live"><div class="dk-phone" id="dkphone"><iframe id="dkf" title="The Pool prototype" allow="clipboard-write; web-share"></iframe><img class="dk-bef" alt="" hidden></div>' +
        '<div class="dk-phone" id="dkphone2" hidden><iframe id="dkf2" title="The Pool prototype, option 2" allow="clipboard-write; web-share"></iframe><img class="dk-bef" alt="" hidden></div>' +
        '<button type="button" class="dk-cap" id="dkcap" data-cap="0" hidden></button><button type="button" class="dk-cap" id="dkcap2" data-cap="1" hidden></button></section>' +
      '<section class="dk-panel" id="dkpanel" aria-label="Your rating"></section>';
    F = document.getElementById('dkf');
    var list = document.getElementById('dklist'), foot = document.getElementById('dkfoot'), panel = document.getElementById('dkpanel'), phone = document.getElementById('dkphone'), stage = document.getElementById('dkstage'), befs = [].slice.call(root.querySelectorAll('.dk-bef'));
    var F2 = document.getElementById('dkf2'), phone2 = document.getElementById('dkphone2'), caps = [document.getElementById('dkcap'), document.getElementById('dkcap2')], DUO = false;
    function it() { return rj.items[I]; }
    function ans() { var id = it().id; A[id] = A[id] || {}; return A[id]; }
    function save() { st.i = I; R.write(rj.round, st); }
    function done() { return rj.items.filter(function (x) { return R.answered(x, A[x.id]); }).length; }
    /* a pick of two: both phones live, side by side, when there's room for them; each one's name under it is the choice */
    function duo() { return TAB === 'rate' && !END && it().kind === 'pick' && it().opts.length === 2 && stage.clientWidth >= 560; }
    function fit() {
      var h = stage.clientHeight, w = stage.clientWidth, k = DUO ? Math.min(1, (h - 84) / 864, (w - 40) / 820) : Math.min(1.1, (h - 32) / 864, (w - 24) / 410), dx = DUO ? 205 * k + 8 : 0, dy = DUO ? -26 : 0;
      phone.style.transform = 'translate(calc(-50% - ' + dx.toFixed(1) + 'px), calc(-50% + ' + dy + 'px)) scale(' + k.toFixed(4) + ')'; phone2.style.transform = 'translate(calc(-50% + ' + dx.toFixed(1) + 'px), calc(-50% + ' + dy + 'px)) scale(' + k.toFixed(4) + ')';
      phone2.hidden = !DUO; caps.forEach(function (c, n) { c.hidden = !DUO; if (DUO) { c.textContent = it().opts[n].label; c.setAttribute('aria-pressed', String(OPT === it().opts[n].v)); c.style.transform = 'translate(calc(-50% ' + (n ? '+' : '-') + ' ' + dx.toFixed(1) + 'px), 0)'; c.style.top = (h / 2 + dy + 432 * k + 10) + 'px'; } });
    }
    function put(f, u) {
      u += (u.indexOf('?') < 0 ? '?' : '&') + 'desk=1'; f.parentNode.classList.add('is-load'); LOG.push('load:' + u);
      try { if (f.contentWindow && f.src) { f.contentWindow.location.replace(u); return; } } catch (e) {} f.src = u;
    }
    function load(u) { befs.forEach(function (b) { b.hidden = true; }); put(F, u); }
    /* the item on the phone, or both its options on two */
    function play() {
      var x = it(), sta = x.states ? STA : null, u = function (o) { return R.itemUrl(x, I, o, sta).replace(/[?&]rate=\d+$/, ''); };
      DUO = duo(); fit(); if (DUO) { load(u(x.opts[0].v)); put(F2, u(x.opts[1].v)); } else { load(u(OPT || (x.opts && x.opts[0].v))); }
    }
    [F, F2].forEach(function (f) { f.addEventListener('load', function () { f.parentNode.classList.remove('is-load'); setTimeout(function () { if (document.activeElement === f && !f._used) { f.blur(); window.focus(); } }, 700); f._used = false; }); });
    function bef() { var x = it(), s = x.states && x.states[STA]; return TAB === 'rate' && !END ? (s && s.before) || x.before || null : null; }
    function show() {
      var x = it(); STA = 0; OPT = x.kind === 'pick' ? (A[x.id] || {}).pick || null : null; if (x.kind === 'pick' && !OPT && !duo()) { OPT = x.opts[0].v; } play();
    }
    function url() { try { history.replaceState(null, '', '/rate/?' + (TAB === 'screens' ? 'tab=screens' + (PK ? '&id=' + PK.id : '') : END ? 'end=1' : 'i=' + I)); } catch (e) {} }
    /* ---- the left: the round's things, or every screen ---- */
    function paintList() {
      [].forEach.call(root.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === TAB)); });
      html.classList.toggle('dk-scr', TAB === 'screens');
      if (TAB === 'screens') {
        if (!SC) { list.innerHTML = '<p class="pr-load">Loading the screens…</p>'; return; }
        list.innerHTML = SC.groups.map(function (g) { return '<h2 class="pr-sect">' + esc(g.name) + '</h2><ul class="pr-shots">' + g.screens.map(function (x) { return '<li><button type="button" class="pr-shot" data-peek="' + esc(x.id) + '"' + (PK && PK.id === x.id ? ' aria-current="true"' : '') + '><img src="' + esc(x.img) + '" alt="" width="260" height="563" loading="lazy" decoding="async"><span>' + esc(x.name) + '</span></button></li>'; }).join('') + '</ul>'; }).join('');
        foot.innerHTML = ''; return;
      }
      var rows = function (keep) {
        return rj.items.map(function (x, i) {
          if ((x.kind === 'keep') !== keep) { return ''; } var ok = R.answered(x, A[x.id]), n = R.count(rj, i).replace(/^Quick /, '').split(' of ')[0];
          return '<li><button type="button" class="dk-row' + (ok ? ' is-done' : '') + '" data-i="' + i + '"' + (!END && i === I ? ' aria-current="true"' : '') + '><span class="pr-n" aria-hidden="true">' + (ok ? CHECK : n) + '</span><span class="dk-row__t"><b>' + esc(x.short) + '</b>' + (ok ? '<span>' + esc(R.summary(x, A[x.id])) + '</span>' : '') + '</span></button></li>';
        }).join('');
      }, q = rows(true);
      list.innerHTML = '<ol class="dk-rows">' + rows(false) + '</ol>' + (q ? '<h2 class="pr-sect">Quick keep or cut</h2><ol class="dk-rows">' + q + '</ol>' : '');
      foot.innerHTML = (window.PR_CAME ? '<p class="pr-came" role="status">' + esc(window.PR_CAME) + '</p>' : '') + '<button type="button" class="pr-quiet dk-ph" data-move="1">' + PHONE + 'Finish on your phone</button>' + (done() && !END ? '<button type="button" class="pr-quiet" data-end="1">See my answers</button>' : '');
    }
    /* ---- the right: always the same place, never over the phone ---- */
    function radios(name, opts, v, label, cls) {
      return '<div class="' + cls + '" role="radiogroup" aria-label="' + esc(label) + '" style="--n:' + opts.length + '">' + opts.map(function (o) { return '<button type="button" class="dk-b" role="radio" data-' + name + '="' + esc(o[0]) + '" aria-checked="' + (String(o[0]) === String(v)) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>';
    }
    function tools() {
      return '<div class="dk-tools"><button type="button" class="dk-tool" data-redo="1">' + REDO + 'Start over</button>' + (bef() ? '<button type="button" class="dk-tool" data-bef="1">Hold to see before</button>' : '') + '</div>';
    }
    function paintPanel() {
      if (TAB === 'screens') {
        var g = PK && SC.groups.filter(function (y) { return y.screens.indexOf(PK) >= 0; })[0];
        panel.innerHTML = '<div class="dk-body">' + (PK ? '<p class="pr-kick2">' + esc(g.name) + '</p><h2 class="dk-q" tabindex="-1">' + esc(PK.name) + '</h2><p class="pr-look">' + esc(PK.note || 'Use it like the app. Nothing to rate here.') + '</p>' + tools() : '') + '</div>' +
          '<div class="dk-nav"><button type="button" class="pr-quiet" data-nav="back">Back</button><button type="button" class="pr-quiet dk-w" data-nav="next">Next</button></div>';
        return;
      }
      if (END) {
        var txt = R.lines(rj, st), left = N - done();
        panel.innerHTML = '<div class="dk-body"><h2 class="dk-q" tabindex="-1">Your answers</h2><p class="pr-look">' + (left ? left + (left === 1 ? ' thing' : ' things') + ' left to rate. ' : '') + 'Pick one in the list to change it.</p>' + (txt ? '<pre class="dk-txt">' + esc(txt) + '</pre>' : '') + '</div>' +
          '<div class="dk-nav"><button type="button" class="pr-quiet" data-nav="back">Back</button>' + (left ? '<button type="button" class="pr-quiet dk-w" data-copy="1"' + (txt ? '' : ' disabled') + '>Copy these</button><button type="button" class="pr-sun" data-i="' + rj.items.indexOf(rj.items.filter(function (y) { return !R.answered(y, A[y.id]); })[0]) + '">Keep rating</button>' : '<button type="button" class="pr-sun" data-copy="1">Copy my ratings</button>') + '</div><p class="dk-keys">' + (left ? '' : 'Then paste it in our chat') + '</p>';
        return;
      }
      var x = it(), v = A[x.id] || {}, h = '<div class="dk-body"><p class="pr-kick2">' + esc(R.count(rj, I)) + '</p><h2 class="dk-q" tabindex="-1">' + esc(x.short) + '</h2><p class="pr-look">' + esc((x.states && x.states[STA] && x.states[STA].look) || x.look || '') + '</p>';
      if (x.feel) { h += '<p class="dk-feel">' + PHONE + '<span>' + esc(x.feel) + '</span></p>'; }
      if (x.kind === 'pick') { h += '<p class="pr-lab">Which one?</p>' + radios('pick', x.opts.map(function (o) { return [o.v, o.label]; }), OPT, 'Which one', 'dk-seg'); }
      if (x.states) { h += '<p class="pr-lab">' + esc(x.statesLabel || 'Screen') + '</p>' + radios('state', x.states.map(function (s, k) { return [k, s.label]; }), STA, x.statesLabel || 'Screen', 'dk-wrap'); }
      h += tools();
      h += '<div class="dk-rate">'; /* the rating sits in one fixed place, whatever the item says above it */
      if (x.kind === 'keep') { h += '<p class="pr-lab">Keep it?</p>' + radios('kc', [['keep', 'Keep'], ['cut', 'Cut']], v.kc, 'Keep or cut', 'dk-two'); }
      else {
        h += '<p class="pr-lab">Ship it?</p>' + radios('yn', [['yes', 'Yes'], ['no', 'No']], v.yn, 'Ship it', 'dk-two') +
          '<p class="pr-lab">How good, 1 to 10</p>' + radios('n', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return [n, n]; }), v.n, 'How good, 1 to 10', 'dk-ten') +
          '<label class="pr-note"><span class="pr-vh">Note</span><textarea id="dknote" rows="2" placeholder="Anything you’d change?">' + esc(v.note || '') + '</textarea></label>';
      }
      h += '</div></div><div class="dk-nav"><button type="button" class="pr-quiet" data-nav="back"' + (I ? '' : ' disabled') + '>Back</button><button type="button" class="pr-sun" data-nav="next">' + (I === N - 1 ? 'Done' : 'Next') + '</button></div>' +
        '<p class="dk-keys">Keys: ' + (x.kind === 'keep' ? 'K keep, C cut' : 'Y or N, then 1 to 9 (0 is 10)') + ', ← → to move</p>';
      panel.innerHTML = h;
    }
    function repaint() { paintList(); paintPanel(); }
    function mark() { save(); paintList(); }
    function press(attr, v) { [].forEach.call(panel.querySelectorAll('[data-' + attr + ']'), function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-' + attr) === String(v))); }); }
    function keepPick() { var x = it(); if (x.kind === 'pick' && !ans().pick && OPT) { ans().pick = OPT; } }
    function set(k, v) { ans()[k] = v; keepPick(); press(k === 'yn' ? 'yn' : k, v); mark(); LOG.push(k + ':' + v); if (k === 'kc') { setTimeout(function () { if (!END && TAB === 'rate') { move(1); } }, 260); } }
    function go(i, quiet) {
      if (i >= N) { END = true; DUO = false; fit(); save(); url(); repaint(); LOG.push('end'); return; }
      END = false; I = Math.max(0, i); save(); url(); show(); repaint(); var cur = list.querySelector('[aria-current]'); if (cur) { cur.scrollIntoView({ block: 'nearest' }); }
      if (!quiet) { var q = panel.querySelector('.dk-q'); if (q) { q.focus({ preventScroll: true }); } }
    }
    function flat() { return SC ? SC.groups.reduce(function (l, g) { return l.concat(g.screens); }, []) : []; }
    function peek(x, scroll) { PK = x; DUO = false; fit(); url(); load(R.peekUrl(x)); [].forEach.call(list.querySelectorAll('.pr-shot'), function (b) { if (b.getAttribute('data-peek') === x.id) { b.setAttribute('aria-current', 'true'); if (scroll) { b.scrollIntoView({ block: 'nearest' }); } } else { b.removeAttribute('aria-current'); } }); paintPanel(); }
    function move(d) {
      if (TAB === 'screens') { var L = flat(), k = L.indexOf(PK) + d; if (L[k]) { peek(L[k], true); } return; }
      if (!END && d > 0 && it().kind === 'pick' && R.answered(it(), A[it().id]) && !ans().pick) { var kl = panel.querySelector('.dk-keys'); if (!kl.classList.contains('is-ask')) { kl.classList.add('is-ask'); kl.textContent = 'Which one? Pick 1 or 2 first'; return; } }
      if (END) { if (d < 0) { go(N - 1); } return; } if (I + d >= 0) { go(I + d); }
    }
    function tab(t) {
      TAB = t; repaint(); url();
      if (t === 'rate') { if (END) { return; } show(); return; }
      if (SC) { peek(PK || flat()[0], true); return; }
      R.screens(rj).then(function (sj) { SC = sj; if (TAB !== 'screens') { return; } var id = qs.get('id'), L = flat(); PK = L.filter(function (x) { return x.id === id; })[0] || L[0]; paintList(); peek(PK, true); },
        function () { list.innerHTML = '<p class="pr-load">The screens didn’t load. Check your connection and try again.</p>'; });
    }
    function redo() { LOG.push('redo'); if (TAB === 'screens') { load(R.peekUrl(PK)); return; } play(); }
    function before(on) { var b = bef(); if (!b) { return; } if (on) { befs.forEach(function (x) { x.src = b.img; x.alt = 'Before: ' + (b.label || 'the last round'); }); } befs.forEach(function (x) { x.hidden = !on; }); }
    function choose(v) {
      OPT = v; ans().pick = v; press('pick', v); mark(); LOG.push('pick:' + v); var k = panel.querySelector('.dk-keys'); if (k) { k.classList.remove('is-ask'); } if (DUO) { fit(); return; }
      var api = null; try { api = F.contentWindow.ROUND_RATE; } catch (er) {} if (!(api && api.swap && api.swap(it().id, v, null))) { redo(); }
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) { return; } var g = function (k) { return b.getAttribute('data-' + k); };
      if (g('tab')) { if (g('tab') !== TAB) { tab(g('tab')); } return; }
      if (g('i') !== null) { go(+g('i')); return; }
      if (g('peek')) { peek(flat().filter(function (x) { return x.id === g('peek'); })[0]); return; }
      if (g('move')) { R.move(rj); return; }
      if (g('end')) { go(N); return; }
      if (g('cap') !== null) { choose(it().opts[+g('cap')].v); return; }
      if (g('nav')) { move(g('nav') === 'next' ? 1 : -1); return; }
      if (g('redo')) { redo(); return; }
      if (g('pick')) {
        choose(g('pick')); return;
      }
      if (g('state') !== null) { STA = +g('state'); press('state', STA); redo(); paintPanel(); return; }
      if (g('yn')) { set('yn', g('yn')); return; }
      if (g('n') !== null) { set('n', +g('n')); return; }
      if (g('kc')) { set('kc', g('kc')); return; }
      if (g('copy')) {
        var txt = R.lines(rj, st), ok = function () { b.textContent = 'Copied'; }, no = function () { var p = panel.querySelector('.dk-txt'); if (p) { getSelection().selectAllChildren(p); } b.textContent = 'Press ⌘C to copy'; };
        try { navigator.clipboard.writeText(txt).then(ok, no); } catch (er) { no(); }
      }
    });
    panel.addEventListener('input', function (e) { if (e.target.id === 'dknote') { ans().note = e.target.value.trim(); keepPick(); mark(); } });
    ['pointerdown', 'pointerup', 'pointerleave', 'pointercancel'].forEach(function (k) { panel.addEventListener(k, function (e) { if (k !== 'pointerdown') { before(false); return; } if (e.target.closest('[data-bef]')) { before(true); } }, true); });
    /* the keys, from this page or from inside the phone (live.js calls it); never while he types (the haptics' hidden switch
       is a checkbox, and a tick can leave it focused) */
    function typing(t) { return !!(t && t.closest && t.closest('input:not([type="checkbox"]),textarea,select,[contenteditable],[role="slider"]')); }
    window.PR_KEY = function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target) || document.querySelector('dialog[open]')) { return false; }
      var k = e.key;
      if (k === 'ArrowRight') { move(1); } else if (k === 'ArrowLeft') { move(-1); }
      else if (TAB !== 'rate' || END) { return false; }
      else if (it().kind === 'keep') { if (k === 'k' || k === 'K') { set('kc', 'keep'); } else if (k === 'c' || k === 'C') { set('kc', 'cut'); } else { return false; } }
      else if (/^[0-9]$/.test(k)) { set('n', k === '0' ? 10 : +k); } else if (k === 'y' || k === 'Y') { set('yn', 'yes'); } else if (k === 'n' || k === 'N') { set('yn', 'no'); } else { return false; }
      e.preventDefault(); return true;
    };
    document.addEventListener('keydown', window.PR_KEY);
    window.PR_DESK = { go: go, tab: tab, st: st, peek: function (id) { peek(flat().filter(function (x) { return x.id === id; })[0]); }, frame: F, state: function () { return { i: I, tab: TAB, opt: OPT, sta: STA, end: END, pk: PK && PK.id }; } };
    window.PR_USED = function () { F._used = F2._used = true; };
    addEventListener('resize', function () { if (TAB === 'rate' && !END && duo() !== DUO) { play(); } else { fit(); } }); fit();
    if (TAB === 'screens') { tab('screens'); return; }
    var qi = qs.get('i'); go(qs.get('end') === '1' ? N : /^\d+$/.test(qi || '') ? Math.min(N - 1, +qi) : done() < N ? Math.min(N - 1, st.i || 0) : N, true);
    if (END) { show(); }
  };
})();
