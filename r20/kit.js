/* Pool app · Round 7 kit helpers: icons, faces, money, toast, sheets, number steps.
   Shared by all three structures so the look is identical; structure pages own their layout and flow. */
(function () {
  var I = {
    pools: '<rect x="3.5" y="8" width="17" height="11.5" rx="3"/><path d="M6.5 5h11"/><path d="M8.5 2.5h7"/>',
    moments: '<rect x="3.5" y="4" width="17" height="16" rx="4"/><circle cx="9" cy="9.5" r="1.8"/><path d="M4 17.5l5-4.5 4 3.5 3-2.5 4.5 3.5"/>',
    drippy: '<path d="M12 3.2c3.6 4.2 6 7.6 6 10.6a6 6 0 0 1-12 0c0-3 2.4-6.4 6-10.6z"/><path d="M9.3 14.5c.6 1.3 1.6 1.9 2.7 1.9"/>',
    you: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20c.9-3.6 3.8-5.6 7.2-5.6s6.3 2 7.2 5.6"/>',
    card: '<rect x="2.8" y="5.5" width="18.4" height="13" rx="3"/><path d="M2.8 10h18.4"/><path d="M6.5 15h3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.4-2h5l1.4 2h1.6A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.4" r="3.4"/>',
    bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"/><path d="M10 20.5h4"/>',
    back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    chev: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    down: '<path d="M6 9.5l6 6 6-6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    send: '<path d="M12 19V5.5M6 11.5l6-6 6 6"/>',
    gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1.2"/><path d="M5 12.5v6.5a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/><path d="M12 8.5v12"/><path d="M12 8.5C10.5 4.5 7 4.5 7 6.6S9.6 8.5 12 8.5zm0 0c1.5-4 5-4 5-1.9S14.4 8.5 12 8.5z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    dots: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    trophy: '<path d="M8 4.5h8v4.5a4 4 0 0 1-8 0z"/><path d="M8 6.5H5a3 3 0 0 0 3 3.5M16 6.5h3a3 3 0 0 1-3 3.5"/><path d="M12 13v4M9 20h6"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2"/>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    tee: '<path d="M8.5 4L4 6.5l1.8 4L8 9.6V20h8V9.6l2.2.9 1.8-4L15.5 4c-.6 1.5-1.9 2.4-3.5 2.4S9.1 5.5 8.5 4z"/>',
    star: '<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
    share: '<path d="M12 15V4M8 7.5l4-4 4 4"/><path d="M6 11.5v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">' +
    Object.keys(I).map(function (k) { return '<symbol id="k-i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</symbol>'; }).join('') + '</svg>';

  var D = window.POOL_DATA;
  var still = /[?&]still=1/.test(location.search);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function icon(name, cls) { return '<svg class="' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="#k-i-' + name + '"/></svg>'; }
  function face(id, cls) { var p = D.people[id]; return '<img class="k-av ' + (cls || '') + '" src="' + p.face + '" alt="' + esc(p.name) + '">'; }
  function faces(ids, cls, max) { max = max || 5; return '<span class="k-faces">' + ids.slice(0, max).map(function (id) { return face(id, cls); }).join('') + '</span>'; }

  function toast(msg) {
    if (still) { return; }
    var app = document.querySelector('.k-app'); var t = app.querySelector('.k-toast');
    if (!t) { t = document.createElement('div'); t.className = 'k-toast'; t.setAttribute('role', 'status'); app.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('is-on'); }, 1900);
  }

  function sheet(el, on) {
    var app = document.querySelector('.k-app'); var scrim = app.querySelector('.k-scrim');
    if (!scrim) { scrim = document.createElement('div'); scrim.className = 'k-scrim'; app.appendChild(scrim);
      scrim.addEventListener('click', function () { app.querySelectorAll('.k-sheet.is-on').forEach(function (s) { sheet(s, false); }); }); }
    el.classList.toggle('is-on', on); scrim.classList.toggle('is-on', on);
    el.setAttribute('aria-hidden', on ? 'false' : 'true');
  }

  /* Count a number up or down: text only, no @property (it freezes on iPhone). */
  function step(el, from, to, ms, fmt) {
    fmt = fmt || D.money; ms = ms || 900;
    if (still) { el.textContent = fmt(to); return; }
    var t0 = null;
    function tick(t) { if (!t0) { t0 = t; } var k = Math.min(1, (t - t0) / ms); var e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) { requestAnimationFrame(tick); } }
    requestAnimationFrame(tick);
  }

  function at(name) { if (window.R6SW) { window.R6SW.at(name); } }
  /* r13c2: read ?s= with URLSearchParams (Modern Web Guidance · js, url-search-params) */
  function screenParam() { var m = /^[a-z0-9-]+/.exec(new URLSearchParams(location.search).get('s') || ''); return m ? m[0] : 'home'; }

  document.addEventListener('DOMContentLoaded', function () { document.body.insertAdjacentHTML('afterbegin', sprite); });

  window.K = { icon: icon, face: face, faces: faces, toast: toast, sheet: sheet, step: step, at: at, esc: esc,
               money: D.money, still: still, screen: screenParam, D: D };
})();
