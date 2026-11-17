/* ?lfxdebug: a small readout of how the liquid runs on this device (frame rate, how often the browser
   reports a new scroll position, the pool's level and the stream). Off unless the address asks for it. */
(function () {
  if (!/[?&]lfxdebug\b/.test(location.search)) return;
  var box = document.createElement('div');
  box.id = 'lfxdbg';
  box.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:99;padding:8px 10px;border-radius:12px;background:rgba(10,16,28,.82);color:#fff;font:600 12px/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap;pointer-events:none';
  document.body.appendChild(box);
  var last = 0, dts = [], moving = 0, changed = 0, lastSt = null, hist = [];
  function st() { var f = LFX.frames && LFX.frames[0]; return f ? (f.doc ? (window.pageYOffset || 0) : f.sc.scrollTop) : 0; }
  function loop(now) {
    if (last) dts.push(now - last);
    last = now;
    var s = st();
    // while the page is moving (it moved over the last ~6 frames), how many frames got a new position
    hist.push(s); if (hist.length > 7) hist.shift();
    if (lastSt != null && hist.length === 7 && Math.abs(hist[6] - hist[0]) > 3) { moving++; if (s !== lastSt) changed++; }
    lastSt = s;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  setInterval(function () {
    var f = LFX.frames && LFX.frames.filter(function (x) { return x.sc.offsetWidth > 0; })[0];
    var a = dts.slice().sort(function (x, y) { return x - y; }), n = a.length;
    var avg = n ? a.reduce(function (p, q) { return p + q; }, 0) / n : 0;
    var pool = null, pour = null;
    if (f) f.mods.forEach(function (m) { if (m.lv != null && m.N) pool = m; if (m.parts) pour = m; });
    box.textContent =
      'mode ' + (f ? (f.doc ? 'page scroll' : 'inner scroll') + ' (' + f.view + ')' : '-') +
      '  fps ' + (avg ? (1000 / avg).toFixed(0) : '-') + '  dt p95 ' + (n ? a[Math.floor(n * 0.95)].toFixed(1) : '-') + 'ms' +
      '\nscroll ' + Math.round(st()) + '  vel ' + (f ? Math.round(f.vel) : '-') + '  acc ' + (f ? Math.round(f.acc) : '-') +
      '  fresh ' + (moving ? Math.round(100 * changed / moving) + '%' : '-') +
      '\npool ' + (pool ? (pool.lv * 100).toFixed(0) + '% of ' + (pool.target * 100).toFixed(0) + '%' : '-') +
      '  stream ' + (pour ? (pour.q * 100).toFixed(0) + '% ' + pour.parts.length + ' parcels' : '-') +
      '  V ' + (f ? f.metrics().V : '-') + '  dpr ' + (window.devicePixelRatio || 1) +
      (LFX.err ? '\nERROR ' + String(LFX.err).slice(0, 160) : '');
    dts = []; moving = 0; changed = 0;
  }, 500);
})();
