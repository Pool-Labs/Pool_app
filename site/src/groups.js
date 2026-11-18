/* A pool for every group you're in: two rails of group photos moving opposite ways (G0, locked 18 Nov). */
(function () {
  const sec = document.getElementById('groups'); if (!sec) return;
  const box = sec.querySelector('[data-groups]');
  /* name, who, pooled, (card look, card shape: unused), photo */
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
  const label = g => `${g[0]}: ${g[1]}, ${g[2]} pooled`;
  const tile = g => `<div class="gp"><img src="assets/${g[5]}.webp" alt="" loading="lazy"><span class="gp-t"><b>${g[0]}</b><small>${g[1]}</small></span><span class="gp-a">${g[2]} pooled</span></div>`;
  box.innerHTML = `<div class="gr" role="list" aria-label="Example groups">${[G.slice(0, 6), G.slice(6)].map((row, r) => `<div class="gr-t${r ? ' rev' : ''}">${[...row, ...row].map((g, i) => `<div class="gr-i" role="listitem"${i >= row.length ? ' aria-hidden="true"' : ` aria-label="${label(g)}"`}>${tile(g)}</div>`).join('')}</div>`).join('')}</div>`;
})();
