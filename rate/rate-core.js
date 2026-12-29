/* Pool test · the rating link's shared core (rate/index.html and the live sheet inside each round's prototype, rate/live.js).
   One link every round: /rate/ reads rate/current.json, which names the round's rate.json. Answers live in localStorage (one key per round),
   so leaving halfway resumes where he left off. Every storage call is wrapped: private mode or a full store never breaks the flow. */
(function () {
  var base = '/';
  function get(url) {
    /* no-cache on the way in too (vercel.json sends Cache-Control: no-cache for /rate/* and every rate.json) */
    return fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) { throw new Error(url + ' ' + r.status); } return r.json(); });
  }
  function load() {
    return get(base + 'rate/current.json').then(function (cur) {
      return get(cur.rate).then(function (rj) { rj.current = cur; return rj; });
    });
  }
  function key(round) { return 'pool-rate:' + round; }
  function read(round) { try { var v = JSON.parse(localStorage.getItem(key(round)) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function write(round, st) { try { localStorage.setItem(key(round), JSON.stringify(st)); } catch (e) {} }
  function once(k, v) { try { if (v === undefined) { return localStorage.getItem('pool-rate:' + k); } localStorage.setItem('pool-rate:' + k, v); } catch (e) { return null; } return v; }
  /* the item's link inside the prototype: its own state, plus which item it is (rate=i) */
  function itemUrl(it, i, opt, state) {
    var u = it.url;
    if (opt && it.opts) { var o = it.opts.filter(function (x) { return x.v === opt; })[0]; if (o) { u = o.url; } }
    if (state != null && it.states && it.states[state]) {
      u = it.states[state].url;
      /* the option he's on travels with him to another state of the same item (its q: "lim=2", "lock=lock") */
      var po = opt && it.opts ? it.opts.filter(function (x) { return x.v === opt; })[0] : null; if (po && po.q && u.indexOf(po.q.split('=')[0] + '=') < 0) { u += (u.indexOf('?') < 0 ? '?' : '&') + po.q; }
    }
    return u + (u.indexOf('?') < 0 ? '?' : '&') + 'rate=' + i;
  }
  /* the text he pastes, in the format he already uses: "LIMITS 1 yes 8 "note"", "KEEPCUT x=keep y=cut" */
  function lines(rj, st) {
    var a = st.a || {}, out = [], kc = [];
    rj.items.forEach(function (it) {
      var v = a[it.id] || {};
      if (it.kind === 'keep') { if (v.kc) { kc.push(it.id + '=' + v.kc); } return; }
      if (!v.yn && !v.n && !v.note && !v.pick) { return; }
      out.push(it.id + (it.kind === 'pick' ? ' ' + (v.pick || '-') : '') + ' ' + (v.yn || '-') + ' ' + (v.n || '-') + (v.note ? ' "' + String(v.note).replace(/"/g, '\'') + '"' : ''));
    });
    if (kc.length) { out.push('KEEPCUT ' + kc.join(' ')); }
    return out.join('\n');
  }
  /* judge pass 1: the things count on their own ("3 of 7"), the keep-or-cuts on theirs ("Quick 2 of 4"), the same everywhere */
  function count(rj, i) {
    var it = rj.items[i], keep = it.kind === 'keep', same = rj.items.filter(function (x) { return (x.kind === 'keep') === keep; }), k = same.indexOf(it) + 1;
    return (keep ? 'Quick ' : '') + k + ' of ' + same.length;
  }
  function answered(it, v) { v = v || {}; return it.kind === 'keep' ? !!v.kc : !!(v.yn || v.n || v.note); }
  function summary(it, v) {
    v = v || {};
    if (it.kind === 'keep') { return v.kc ? (v.kc === 'keep' ? 'Keep' : 'Cut') : 'Not yet'; }
    if (!answered(it, v)) { return 'Not yet'; }
    var o = it.kind === 'pick' && v.pick && it.opts ? (it.opts.filter(function (x) { return x.v === v.pick; })[0] || {}).short : '';
    return [o, v.yn ? (v.yn === 'yes' ? 'Yes' : 'No') : '', v.n ? v.n + ' of 10' : '', v.note ? '“' + v.note + '”' : ''].filter(Boolean).join(' · ');
  }
  /* haptics where the page can make them (iOS 17.4–26.4: a native switch's tick; elsewhere navigator.vibrate) */
  var sw = null;
  function tick() {
    try {
      if (!sw) { var l = document.createElement('label'); l.setAttribute('aria-hidden', 'true'); l.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none'; sw = document.createElement('input'); sw.type = 'checkbox'; sw.setAttribute('switch', ''); sw.tabIndex = -1; l.appendChild(sw); document.body.appendChild(l); sw._l = l; }
      sw._l.click();
    } catch (e) {}
    try { if (navigator.vibrate) { navigator.vibrate(8); } } catch (e) {}
  }
  function standalone() { return !!(window.navigator.standalone || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)); }
  /* the device check (?diag=1, kept for the session): a small readout of what the phone gives the page (the motion permission and its events,
     the tilt inside the prototype, the haptic switch and how often it toggled), so a remote real-device run can read it off the screen */
  var DG = { n: 0, flips: 0, ev: 0, g: null, b: null, on: false, perm: null, where: '' };
  /* the motion permission (iOS): asked SYNCHRONOUSLY inside a tap handler on the top-level page (nothing awaited, no timer or frame before
     it), so Safari counts the tap as the gesture. One call: DeviceOrientationEvent's (on iOS it is the same permission as DeviceMotionEvent's).
     The answer is kept for the session; once granted, every page of the flow reads the phone */
  function motion() { return DG.perm || once('motion'); }
  function listen() {
    if (DG.on) { return; } DG.on = true;
    window.addEventListener('deviceorientation', function (e) { if (e.gamma == null) { return; } DG.ev++; DG.g = Math.round(e.gamma); DG.b = Math.round(e.beta); });
  }
  /* feed Pool's water (R12's tilt, the same sums as its own listener) when the permission came from here rather than from R12's own ask */
  function feedTilt() {
    var K = window.R12 && window.R12.kit, T = K && K.T; listen(); if (!T || T._pr) { return; } T._pr = 1;
    window.addEventListener('deviceorientation', function (e) { if (e.gamma == null) { return; } T.on = true; T.g = Math.max(-0.45, Math.min(0.45, e.gamma * Math.PI / 180)); T.b = Math.max(-0.5, Math.min(0.5, ((e.beta || 45) - 45) * Math.PI / 180)); });
  }
  function askMotion(where) {
    var D = window.DeviceOrientationEvent, M = window.DeviceMotionEvent;
    var f = D && typeof D.requestPermission === 'function' ? D : (M && typeof M.requestPermission === 'function' ? M : null);
    DG.where = where || '';
    if (!f) { DG.perm = D ? 'not needed' : 'none'; listen(); feedTilt(); return null; }
    var p; try { p = f.requestPermission(); } catch (e) { DG.perm = 'error ' + (e && e.name || ''); once('motion', DG.perm); return null; }
    return p.then(function (r) { DG.perm = r; once('motion', r); if (r === 'granted') { listen(); feedTilt(); } return r; }, function (er) { DG.perm = 'error ' + (er && er.name || 'denied'); once('motion', DG.perm); return DG.perm; });
  }
  function diagOn() { var q = new URLSearchParams(location.search).get('diag'); try { if (q === '1') { sessionStorage.setItem('pool-rate:diag', '1'); } if (q === '0') { sessionStorage.removeItem('pool-rate:diag'); } return sessionStorage.getItem('pool-rate:diag') === '1'; } catch (e) { return q === '1'; } }
  function diag() {
    if (!diagOn() || document.getElementById('prdiag')) { return; }
    var el = document.createElement('pre'); el.id = 'prdiag'; el.className = 'pr-diag'; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el);
    var D = window.DeviceOrientationEvent, api = D ? (typeof D.requestPermission === 'function' ? 'ask' : 'open') : 'none';
    listen(); /* events only arrive once the phone allows them */
    var K = window.R12 && window.R12.kit; if (K && K.tick && !K.tick._dg) { var t0 = K.tick; K.tick = function () { DG.n++; return t0.apply(this, arguments); }; K.tick._dg = 1; }
    var hzSeen = null;
    var paint = function () {
      var hz = document.querySelector('.r12-hz input') || sw; if (hz) { if (hzSeen !== null && hz.checked !== hzSeen) { DG.flips++; } hzSeen = hz.checked; }
      var sup = 'switch' in document.createElement('input'), T = K && K.T;
      el.textContent = 'diag · ' + (standalone() ? 'home screen' : 'browser') + ' · ' + (navigator.userAgent.match(/OS (\d+[_\d]*)/) || ['', '?'])[1].replace(/_/g, '.') +
        '\nmotion: ' + api + ' · ' + (motion() || 'not asked') + (DG.where ? ' (' + DG.where + ')' : '') + ' · events ' + DG.ev + (DG.g != null ? ' · gamma ' + DG.g + ' beta ' + DG.b : '') +
        (T ? '\ntilt in prototype: ' + (T.on ? 'on' : 'off') + ' · g ' + (T.g || 0).toFixed(2) : '') +
        '\nhaptic: switch ' + (sup ? 'yes' : 'no') + ' · ticks ' + DG.n + ' · toggles ' + DG.flips;
    };
    setInterval(paint, 250); paint();
  }
  function tickD() { DG.n++; tick(); }
  window.PoolRate = { load: load, read: read, write: write, once: once, itemUrl: itemUrl, lines: lines, answered: answered, count: count, summary: summary, tick: tickD, standalone: standalone, diag: diag, DG: DG, askMotion: askMotion, motion: motion, feedTilt: feedTilt };
})();
