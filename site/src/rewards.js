/* Droplets: the red line and dots draw in once, the first time the list comes into view. */
(function () {
  var list = document.querySelector('#droplets .rw-ms');
  if (!list) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM || !('IntersectionObserver' in window)) { list.classList.add('in'); return; }
  var io = new IntersectionObserver(function (es) {
    if (es[0].isIntersecting) { list.classList.add('in'); io.disconnect(); }
  }, { threshold: 0.3 });
  io.observe(list);
})();
