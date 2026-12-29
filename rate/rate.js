/* Pool test · the start screen and the end screen (rate/index.html). The items themselves run inside the prototype (rate/live.js). */
(function () {
  var R = window.PoolRate, root = document.getElementById('pr'), qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV = '<svg class="pr-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var SHARE = '<svg class="pr-shi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M6 11v8a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function go(rj, i, sheet) { var st = R.read(rj.round); st.i = i; R.write(rj.round, st); var u = R.itemUrl(rj.items[i], i, (st.a && st.a[rj.items[i].id] || {}).pick); location.href = u + (sheet ? '&sheet=1' : ''); }
  /* the list scrolls clear of the dock at the bottom (Copy my ratings, Start), whatever the dock's height */
  function clearDock() { var d = root.querySelector('.pr-dock'); if (!d) { return; } var f = function () { root.style.paddingBottom = (d.offsetHeight + 24) + 'px'; }; f(); setTimeout(f, 300); window.addEventListener('resize', f); }
  function start(rj) {
    var st = R.read(rj.round), a = st.a || {}, n = rj.items.length, done = rj.items.filter(function (it) { return R.answered(it, a[it.id]); }).length;
    var resume = done > 0 && done < n ? Math.max(0, Math.min(n - 1, st.i || 0)) : 0;
    var hint = !R.standalone() ? '<p class="pr-hint">' + SHARE + '<span>Add this to your Home Screen once: tap Share, then Add to Home Screen. It opens full screen and always loads the latest round.</span></p>' : '';
    root.innerHTML = '<header class="pr-top"><img class="pr-icon" src="/rate/icon-180.png" alt="" width="56" height="56"><span class="pr-app">Pool test</span></header>' +
      '<h1 class="pr-h">Round ' + esc(rj.round) + '</h1>' + (rj.title ? '<p class="pr-kick">' + esc(rj.title) + '</p>' : '') + '<p class="pr-sub">' + esc(rj.line || (n + ' things, about ' + (rj.minutes || 10) + ' minutes')) + (done ? ' · ' + done + ' of ' + n + ' done' : '') + '</p>' + hint +
      '<ol class="pr-list">' + rj.items.map(function (it, i) {
        var v = a[it.id], ok = R.answered(it, v);
        return '<li><button type="button" class="pr-row' + (ok ? ' is-done' : '') + '" data-go="' + i + '"><span class="pr-n" aria-hidden="true">' + (ok ? CHECK : i + 1) + '</span><span class="pr-row__t"><b>' + esc(it.short) + '</b><span>' + esc(it.kind === 'keep' ? 'Keep or cut' : it.kind === 'pick' ? 'Pick one · ' + it.opts.length + ' options' : 'Rate it') + '</span></span>' + CHEV + '</button></li>';
      }).join('') + '</ol>' +
      '<div class="pr-dock"><button type="button" class="pr-sun" data-go="' + resume + '">' + (done && done < n ? 'Continue · ' + (resume + 1) + ' of ' + n : done === n ? 'Start again' : 'Start') + '</button>' +
      (done ? '<button type="button" class="pr-quiet" data-end="1">See my answers</button>' : '') + '</div>';
    clearDock();
    root.onclick = function (e) {
      var b = e.target.closest('[data-go],[data-end]'); if (!b) { return; }
      /* the motion permission first, synchronously in this tap (before the haptic's own click), so iOS counts the tap */
      var p = b.hasAttribute('data-go') ? R.askMotion('start') : null;
      R.tick();
      if (b.hasAttribute('data-end')) { location.href = '/rate/?end=1'; return; }
      /* iOS's prompt is open while it waits for his answer: leave only once it's answered (at once when it was already given) */
      var gone = false, to = +b.getAttribute('data-go'), nav = function () { if (!gone) { gone = true; go(rj, to); } };
      if (p) { p.then(nav, nav); setTimeout(nav, 20000); } else { nav(); }
    };
  }
  function end(rj) {
    var st = R.read(rj.round), a = st.a || {}, txt = R.lines(rj, st);
    root.innerHTML = '<header class="pr-top"><img class="pr-icon" src="/rate/icon-180.png" alt="" width="56" height="56"><span class="pr-app">Pool test</span></header>' +
      '<h1 class="pr-h">Your answers</h1><p class="pr-sub">Round ' + esc(rj.round) + ' · tap one to change it</p>' +
      '<ol class="pr-list">' + rj.items.map(function (it, i) {
        return '<li><button type="button" class="pr-row pr-row--a' + (R.answered(it, a[it.id]) ? ' is-done' : '') + '" data-go="' + i + '"><span class="pr-row__t"><b>' + esc(it.short) + '</b><span>' + esc(R.summary(it, a[it.id])) + '</span></span>' + CHEV + '</button></li>';
      }).join('') + '</ol>' +
      '<div class="pr-dock"><button type="button" class="pr-sun" data-copy="1"' + (txt ? '' : ' disabled') + '>Copy my ratings</button><p class="pr-paste">Paste it in our chat</p>' +
      '<textarea class="pr-ta" readonly hidden aria-label="Your ratings">' + esc(txt) + '</textarea><button type="button" class="pr-quiet" data-home="1">Back to the start</button></div>';
    clearDock();
    root.onclick = function (e) {
      var b = e.target.closest('[data-go],[data-copy],[data-home]'); if (!b) { return; } R.tick();
      if (b.hasAttribute('data-home')) { location.href = '/rate/'; return; }
      if (b.hasAttribute('data-go')) { go(rj, +b.getAttribute('data-go'), true); return; }
      var ta = root.querySelector('.pr-ta'), done = function () { b.textContent = 'Copied'; st.copied = Date.now(); R.write(rj.round, st); };
      var fail = function () { ta.hidden = false; ta.focus(); ta.select(); b.textContent = 'Select the text, then copy'; };
      try { navigator.clipboard.writeText(txt).then(done, fail); } catch (er) { fail(); }
    };
  }
  R.diag();
  R.load().then(function (rj) { window.PR_RJ = rj; document.title = 'Pool test · Round ' + rj.round; if (qs.get('end') === '1') { end(rj); } else { start(rj); } })
    .catch(function (e) { root.innerHTML = '<h1 class="pr-h">Pool test</h1><p class="pr-sub">The round didn’t load. Check your connection, then close Pool test and open it again.</p>'; window.PR_ERR = String(e); });
})();
