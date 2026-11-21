/* Droplets section: switching between the three variations on preview links, the milestone track that fills once
   when it scrolls into view (1), and the highlight that slides from row to row in the redeem list (2). */
(function () {
  var sec = document.getElementById('droplets');
  if (!sec) return;
  var root = document.documentElement;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var live = /^(www\.)?poolapp\.co$|^pool-website-lovat\.vercel\.app$/.test(location.hostname);
  var q = null;
  try { q = new URLSearchParams(location.search).get('dp'); } catch (e) { /* old browser */ }
  var v = /^[0-6]$/.test(q || '') ? q : '1';
  var seen = false;

  // 1: line from the first dot to the last, filled to just past the second milestone
  function cur1() { return sec.querySelector('.rwv[data-v="' + v + '"]'); }
  function geom1() { var w = cur1(); if (w && w.querySelector('.rw-trk')) geomT(w.querySelector('.rw-trk')); }
  function geomT(trk) {
    var line = trk.querySelector('.rw-line'), here = trk.querySelector('.rw-here');
    var dots = [].slice.call(trk.querySelectorAll('.rw-dot')), b = trk.getBoundingClientRect();
    if (dots.length < 3) return;
    var c = dots.map(function (d) { var r = d.getBoundingClientRect(); return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top }; });
    var vert = Math.abs(c[0].x - c[1].x) < 4, a = c[0], z = c[c.length - 1];
    trk.classList.toggle('vert', vert);
    if (vert) {
      line.style.cssText = 'left:' + (a.x - line.offsetWidth / 2) + 'px;top:' + a.y + 'px;height:' + (z.y - a.y) + 'px';
      line.style.setProperty('--f', (((c[1].y + (c[2].y - c[1].y) * 0.55) - a.y) / (z.y - a.y)).toFixed(3));
    } else {
      line.style.cssText = 'left:' + a.x + 'px;width:' + (z.x - a.x) + 'px;top:' + (a.y - line.offsetHeight / 2) + 'px';
      var f = ((c[1].x + (c[2].x - c[1].x) * 0.55) - a.x) / (z.x - a.x);
      line.style.setProperty('--f', f.toFixed(3));
      here.style.left = (a.x + f * (z.x - a.x)) + 'px';
    }
  }
  function replay() {
    [].forEach.call(sec.querySelectorAll('.rwv'), function (w) { w.classList.remove('in'); });
    var w = cur1();
    if (!w) return;
    void w.offsetWidth;
    if (seen || RM) w.classList.add('in');
  }

  // 2: highlight moves to the next row every few seconds while the section is on screen
  var rows = [].slice.call(sec.querySelectorAll('.rwv2 .rw-row')), hl = sec.querySelector('.rwv2 .rw-hl'), cur = 0, onScreen = false;
  function place() {
    var r = rows[cur];
    if (!r || !hl) return;
    hl.style.setProperty('--y', r.offsetTop + 'px');
    hl.style.setProperty('--h', r.offsetHeight + 'px');
  }
  setInterval(function () {
    if (v !== '2' || !onScreen || RM || document.hidden) return;
    cur = (cur + 1) % rows.length;
    place();
  }, 2600);

  function set(n) {
    v = n;
    root.setAttribute('data-dp', n);
    requestAnimationFrame(function () { geom1(); place(); replay(); });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        onScreen = e.isIntersecting;
        if (e.isIntersecting && e.intersectionRatio > 0.2 && !seen) { seen = true; var w = cur1(); if (w) w.classList.add('in'); }
      });
    }, { threshold: [0, 0.2, 0.5] }).observe(sec);
  } else { seen = true; onScreen = true; }
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { geom1(); place(); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { geom1(); place(); });

  // preview links only: a small switcher to compare the options on a phone
  if (!live) {
    var bar = document.createElement('div');
    bar.className = 'dpk';
    bar.innerHTML = '<span>Droplets</span>' + ['0', '1', '2', '3', '4', '5', '6'].map(function (n) { return '<button type="button" data-n="' + n + '">' + n + '</button>'; }).join('');
    document.body.appendChild(bar);
    var mark = function () { [].forEach.call(bar.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-n') === v)); }); };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      set(b.getAttribute('data-n'));
      mark();
      try { var u = new URL(location.href); u.searchParams.set('dp', v); history.replaceState(null, '', u); } catch (er) { /* fine */ }
      if (v !== '0') sec.scrollIntoView({ block: 'start' });
    });
    mark();
  }
  set(v);
})();
