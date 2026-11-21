/* Pause CSS animations in parts of the page that are off screen. Nothing changes while they are on screen, but a
   phone no longer spends every frame on the hero wall, the steps or the photo rails while someone reads the FAQ. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var sc = document.querySelector('.sc'); if (!sc) return;
  var els = [].filter.call(sc.children, function (e) { return !e.matches('header, .epg'); })
    .concat([].slice.call(sc.querySelectorAll('.epg > section, .epg > footer')));
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) e.target.removeAttribute('data-off'); else e.target.setAttribute('data-off', ''); });
  }, { rootMargin: '200px 0px' });
  els.forEach(function (e) { io.observe(e); });
})();
