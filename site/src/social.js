/* Money is social now: the stories row pops in once when it comes into view, and preview links get a small
   switcher at the bottom to compare the four photo options (A, B, C, D). poolapp.co never shows the switcher. */
(function () {
  var sec = document.getElementById('social');
  if (!sec) return;
  var root = document.documentElement;
  var live = /^(www\.)?poolapp\.co$|^pool-website-lovat\.vercel\.app$/.test(location.hostname);
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var row = sec.querySelector('.so-d');
  if (row) {
    if (RM || !('IntersectionObserver' in window)) row.classList.add('in');
    else {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { row.classList.add('in'); io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(row);
    }
  }

  if (live) return;
  var q = null;
  try { q = new URLSearchParams(location.search).get('so'); } catch (e) { /* old browser */ }
  var v = /^[a-d]$/.test(q || '') ? q : 'd';
  root.setAttribute('data-so', v);

  var bar = document.createElement('div');
  bar.className = 'sopk';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Compare the photo options');
  bar.innerHTML = '<span>Photos</span>' + ['a', 'b', 'c', 'd'].map(function (n) {
    return '<button type="button" data-n="' + n + '">' + n.toUpperCase() + '</button>';
  }).join('');
  document.body.appendChild(bar);
  function mark() {
    [].forEach.call(bar.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-n') === v)); });
  }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    v = b.getAttribute('data-n');
    root.setAttribute('data-so', v);
    mark();
    if (row && v === 'd') { row.classList.remove('in'); void row.offsetWidth; row.classList.add('in'); }
    try { var u = new URL(location.href); u.searchParams.set('so', v); history.replaceState(null, '', u); } catch (er) { /* fine */ }
    sec.scrollIntoView({ block: 'start' });
  });
  mark();
})();
