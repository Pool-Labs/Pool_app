/* A pool for every group you're in. Every group has its own card, in its own colour and shape (no "custom card" pitch).
   Round 7 layouts: G0 photo rails, G1 card rails, G2 wallet stack, G3 floating cards; ?r7 shows a switcher on the test page. */
(function () {
  const sec = document.getElementById('groups'); if (!sec) return;
  const box = sec.querySelector('[data-groups]'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* name, who, pooled, card look, card shape (w wide, v tall, s square), photo */
  const G = [
    ['Apt 4B', 'Rent and groceries, 4 roommates', '$1,800', 'red', 'w', '5e1c1c2d93'],
    ['Study abroad', 'Lisbon, spring semester, 6', '$4,200', 'water', 'v', '2a5789c029'],
    ['Pickup hoops', 'Tuesdays, 10 players', '$220', 'lime', 's', '4923154a94'],
    ['Chapter house', 'Chapter, 24', '$3,120', 'chrome', 'w', '254e8d3cbf'],
    ['Friday dinners', 'Every week, 6 friends', '$640', 'drip', 'v', 'decbbca914'],
    ['The fam', 'Family, 5', '$2,750', 'sunset', 'w', '0f865941c8'],
    ['Us two', 'Date nights, 2', '$960', 'pearl', 's', '4921850a69'],
    ['Movie nights', 'Dorm 3C, Thursdays', '$180', 'rings', 'w', '6792fa5238'],
    ['Outdoor club', 'Trips all year, 9', '$1,950', 'water', 'w', 'dbc0a6d9eb'],
    ['Floor 2', 'Hall events, 20', '$560', 'rings', 's', 'a12831f20d'],
    ['Lunch club', 'Weekdays, 5 coworkers', '$520', 'pearl', 'w', '181622d1d0'],
    ['Band fund', 'Gear and gigs, 4', '$1,150', 'sunset', 'v', '2b526127d7']
  ];
  const card = (g, shape) => `<div class="pc pc-${g[3]} gc-${shape || g[4]}${(shape || g[4]) === 'v' ? ' v' : ''}" aria-hidden="true"><span class="pc-gl"></span>` +
    `<span class="pc-br"><img src="assets/449ca5a00d.webp" alt=""><b>Pool</b></span>` +
    (g[3] === 'drip' ? '<img class="pc-dr" src="assets/drippy-smug.webp" alt="">' : '') +
    `<span class="gc-amt"><small>pooled</small>${g[2]}</span><span class="gc-nm"><b>${g[0]}</b><small>${g[1]}</small></span></div>`;
  const label = g => `${g[0]}: ${g[1]}, ${g[2]} pooled`;
  let stop = () => {};
  const rails = inner => `<div class="gr" role="list" aria-label="Example groups">${[G.slice(0, 6), G.slice(6)].map((row, r) => `<div class="gr-t${r ? ' rev' : ''}">${[...row, ...row].map((g, i) => `<div class="gr-i" role="listitem"${i >= row.length ? ' aria-hidden="true"' : ` aria-label="${label(g)}"`}>${inner(g)}</div>`).join('')}</div>`).join('')}</div>`;
  const R = {
    /* G0: v12's two moving rails, each group a photo with its name and what's pooled */
    0() { box.innerHTML = rails(g => `<div class="gp"><img src="assets/${g[5]}.webp" alt="" loading="lazy"><span class="gp-t"><b>${g[0]}</b><small>${g[1]}</small></span><span class="gp-a">${g[2]} pooled</span></div>`); },
    /* G1: the same rails, but every group is its own Pool card in a different colour and shape */
    1() { box.innerHTML = rails(g => card(g)); },
    /* G2: a wallet. Tap a card and it slides to the front */
    2() {
      const L = G.slice(0, 7);
      box.innerHTML = `<div class="wl7" style="--n:${L.length}">${L.map((g, i) => `<button type="button" class="wl7-c" data-i="${i}" aria-label="${label(g)}">${card(g, 'w')}</button>`).join('')}</div>`;
      const cs = [...box.querySelectorAll('.wl7-c')]; let at = L.length - 1, auto, touched = false;
      const lay = () => { let k = 0; cs.forEach((c, i) => { if (i === at) { c.style.setProperty('--k', L.length - 1); c.classList.add('on'); c.setAttribute('aria-pressed', 'true'); } else { c.style.setProperty('--k', k++); c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); } }); };
      cs.forEach(c => c.addEventListener('click', () => { touched = true; at = +c.dataset.i; lay(); }));
      lay(); if (!reduce) auto = setInterval(() => { if (!touched && !document.hidden) { at = (at + 1) % L.length; lay(); } }, 2600);
      stop = () => clearInterval(auto);
    },
    /* G3: the cards float in the pool, bobbing at different depths; tap one to pull it close */
    3() {
      const L = G.slice(0, 9), P = [[16, 24, .9], [42, 18, .75], [72, 24, .95], [86, 56, .7], [58, 52, 1.05], [26, 62, .8], [12, 46, .65], [44, 82, .85], [76, 84, .78]];
      box.innerHTML = `<div class="fl">${L.map((g, i) => `<button type="button" class="fl-c" style="--x:${P[i][0]};--y:${P[i][1]};--z:${P[i][2]};--d:${i};z-index:${Math.round(P[i][2] * 10)}" aria-label="${label(g)}">${card(g)}</button>`).join('')}</div>`;
      const cs = [...box.querySelectorAll('.fl-c')];
      cs.forEach(c => c.addEventListener('click', () => { const on = !c.classList.contains('on'); cs.forEach(x => x.classList.remove('on')); c.classList.toggle('on', on); box.querySelector('.fl').classList.toggle('pick', on); }));
    },
    /* G5: G0 in a shorter box: the same two rails, with smaller landscape photos */
    5() { R[0](); box.querySelector('.gr').classList.add('gr-s'); },
    /* G4: G0's photos floating like G3: overlapping at different depths, some popping past the panel's edges */
    4() {
      const L = [G[0], G[1], G[4], G[5], G[2], G[7], G[8], G[10]],
        P = matchMedia('(max-width: 759.98px)').matches ? [[14, 40, 1.08], [48, 24, .8], [86, 42, 1.04], [30, 80, .92], [68, 84, 1.1], [50, 60, .7], [0, 0, 0], [0, 0, 0]]
          : [[3, 42, 1.1], [17, 28, .74], [31, 58, .95], [45, 26, .8], [57, 86, 1.12], [72, 32, .78], [86, 60, .98], [99, 36, 1.08]];
      box.innerHTML = `<div class="fl fp2">${L.map((g, i) => `<button type="button" class="fl-c" style="--x:${P[i][0]};--y:${P[i][1]};--z:${P[i][2]};--d:${i};z-index:${Math.round(P[i][2] * 10)}" aria-label="${label(g)}"><span class="gp"><img src="assets/${g[5]}.webp" alt="" loading="lazy"><span class="gp-t"><b>${g[0]}</b><small>${g[1]}</small></span><span class="gp-a">${g[2]} pooled</span></span></button>`).join('')}</div>`;
      const wrap = box.querySelector('.fl'), cs = [...wrap.querySelectorAll('.fl-c')];
      cs.forEach(c => c.addEventListener('click', () => { const on = !c.classList.contains('on'); cs.forEach(x => x.classList.remove('on')); c.classList.toggle('on', on); wrap.classList.toggle('pick', on); }));
    }
  };
  const set = l => { stop(); stop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]grp=(\d)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r7\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = ['G0 Photo rails', 'G1 Card rails', 'G2 Wallet', 'G3 Floating', 'G4 Floating photos', 'G5 Short rails'].map((n, i) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
