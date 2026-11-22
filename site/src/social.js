/* Money is social now: the stories row pops in once when it comes into view. */
(function () {
  var row = document.querySelector('#social .so-d');
  if (!row) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM || !('IntersectionObserver' in window)) { row.classList.add('in'); return; }
  var io = new IntersectionObserver(function (es) {
    if (es[0].isIntersecting) { row.classList.add('in'); io.disconnect(); }
  }, { threshold: 0.35 });
  io.observe(row);
})();
