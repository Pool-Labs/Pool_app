// Money that moves like your group: swipe the photo stack like a dating app; the list keeps up, and tapping a line brings its photo to the top.
(function () {
  var box = document.querySelector('[data-mv]');
  if (!box) return;
  var stack = box.querySelector('.mvs'), cards = [].slice.call(box.querySelectorAll('.mvc'));
  var rows = [].slice.call(box.querySelectorAll('.mvl li')), btns = rows.map(function (li) { return li.querySelector('button'); });
  var order = cards.map(function (c, i) { return i; });
  var POSE = [[0, 0, 1], [2.2, 5, .95], [-2.2, -5, .9], [1.2, 9, .86]]; // x (in --u), rotation, scale
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var manual = false, timer = null, busy = false, seen = false;

  function lay() {
    order.forEach(function (ci, pos) {
      var c = cards[ci], p = POSE[pos];
      c.style.setProperty('--x', p[0]); c.style.setProperty('--r', p[1] + 'deg'); c.style.setProperty('--s', p[2]); c.style.setProperty('--z', 10 - pos);
      c.classList.toggle('top', pos === 0);
    });
    var top = order[0];
    rows.forEach(function (li, j) { li.classList.toggle('on', j === top); btns[j].setAttribute('aria-pressed', j === top ? 'true' : 'false'); });
  }
  function stop() { manual = true; clearInterval(timer); }
  function next(dir) {
    if (busy) return; busy = true;
    var c = cards[order[0]];
    c.classList.remove('drag');
    c.style.transform = 'translate3d(' + (dir * 130) + '%,' + (-4) + '%,0) rotate(' + (dir * 22) + 'deg)';
    c.classList.add('fly');
    setTimeout(function () {
      order.push(order.shift());
      c.style.transition = 'none'; c.classList.remove('fly'); c.style.transform = '';
      lay(); void c.offsetWidth; c.style.transition = ''; busy = false;
    }, reduce ? 0 : 380);
  }
  function bring(k) { if (busy) { setTimeout(function () { bring(k); }, 120); return; } if (order[0] === k) { lay(); return; } while (order[0] !== k) order.push(order.shift()); lay(); }

  btns.forEach(function (b, j) { b.addEventListener('click', function () { stop(); bring(j); }); });

  // drag: the top card follows the finger, then flies off or snaps back
  var x0 = 0, y0 = 0, dx = 0, id = null, moved = false;
  stack.addEventListener('pointerdown', function (e) {
    if (busy || (e.pointerType === 'mouse' && e.button !== 0)) return;
    id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0; moved = false;
  });
  stack.addEventListener('pointermove', function (e) {
    if (e.pointerId !== id) return;
    dx = e.clientX - x0; var dy = e.clientY - y0;
    if (!moved) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { id = null; return; } // a vertical scroll, not a swipe
      if (Math.abs(dx) < 6) return;
      moved = true; stop(); try { stack.setPointerCapture(id); } catch (err) {}
      cards[order[0]].classList.add('drag');
    }
    cards[order[0]].style.transform = 'translate3d(' + dx + 'px,' + (dy * .15) + 'px,0) rotate(' + (dx * .06) + 'deg)';
  });
  function end(e) {
    if (e.pointerId !== id) return;
    var c = cards[order[0]]; id = null;
    if (!moved) { stop(); next(1); return; }
    if (Math.abs(dx) > stack.offsetWidth * .22) next(dx > 0 ? 1 : -1);
    else { c.classList.remove('drag'); c.style.transform = ''; }
  }
  stack.addEventListener('pointerup', end);
  stack.addEventListener('pointercancel', function (e) { if (e.pointerId === id) { id = null; var c = cards[order[0]]; c.classList.remove('drag'); c.style.transform = ''; } });

  lay();
  function visible(v) {
    clearInterval(timer);
    if (!v) return;
    if (!seen && !reduce) { seen = true; var c = cards[order[0]]; c.classList.add('hint'); setTimeout(function () { c.classList.remove('hint'); }, 1700); }
    if (!manual && !reduce) timer = setInterval(function () { next(-1); }, 5200);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible(es[0].isIntersecting); }, { threshold: .35 }).observe(box);
  else visible(true);
})();
