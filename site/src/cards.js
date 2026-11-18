/* Get your own custom Pool card: the card looks a pool can unlock with droplets.
   Four layouts for round 6 (C0 rack, C1 swipe, C2 try it on, C3 fan); ?r6 shows a switcher on the test page. */
(function () {
  const sec = document.getElementById('card'); if (!sec) return;
  const box = sec.querySelector('[data-cards]'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOOKS = [
    ['red', 'Cherry gloss', 'Every pool starts here'],
    ['drip', 'Midnight drip', 'Unlocks at 1,500 droplets'],
    ['lime', 'Lime squeeze', 'Unlocks at 800 droplets'],
    ['pearl', 'Pearl', 'Unlocks at 1,200 droplets'],
    ['water', 'Pool day', 'Unlocks at 600 droplets'],
    ['rings', 'Floatie', 'Unlocks at 1,000 droplets'],
    ['sunset', 'Golden hour', 'Unlocks at 2,000 droplets'],
    ['chrome', 'Chrome', 'Unlocks at 3,000 droplets']
  ];
  let name = 'Ski club';
  const esc = t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const card = (k, v) => `<div class="pc pc-${k}${v ? ' v' : ''}" aria-hidden="true"><span class="pc-gl"></span>` +
    `<span class="pc-br"><img src="assets/449ca5a00d.webp" alt=""><b>Pool</b></span>` +
    (k === 'drip' ? '<img class="pc-dr" src="assets/drippy-smug.webp" alt="">' : '') +
    `<span class="pc-nm">${esc(name)}</span><span class="pc-no">•• 7302</span></div>`;
  const cap = i => `<p class="cdcap" aria-live="polite"><b>${LOOKS[i][1]}</b><span>${LOOKS[i][2]}</span></p>`;
  let stop = () => {};
  const R = {
    /* C0: Cash App's rack. Cards hang from hooks on a rail and sway when the page moves. */
    0() {
      box.innerHTML = `<div class="rk"><div class="rk-rail"></div><div class="rk-row">${LOOKS.map((l, i) => `<div class="rk-c" style="--d:${i}"><i class="rk-hk"></i>${card(l[0], 1)}<span class="rk-l">${l[1]}</span></div>`).join('')}</div></div>`;
      if (reduce) return;
      let last = scrollY, ang = 0, vel = 0, on = true, raf;
      const rk = box.querySelector('.rk');
      const tick = () => { const y = scrollY, d = y - last; last = y; vel += Math.max(-.35, Math.min(.35, d * .007)) - ang * .045; vel *= .9; ang = Math.max(-6, Math.min(6, ang + vel)); rk.style.setProperty('--sw', ang.toFixed(3)); if (on) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick); stop = () => { on = false; cancelAnimationFrame(raf); };
    },
    /* C1: swipe through the looks, one big card with the next ones peeking. */
    1() {
      box.innerHTML = `<div class="cf" tabindex="0" aria-label="Card looks. Swipe or use the arrow keys.">${LOOKS.map(l => `<div class="cf-c">${card(l[0])}</div>`).join('')}</div>${cap(0)}<div class="cfd">${LOOKS.map((l, i) => `<button type="button" aria-label="${l[1]}" data-i="${i}"></button>`).join('')}</div>`;
      const cs = [...box.querySelectorAll('.cf-c')], ds = [...box.querySelectorAll('.cfd button')], cf = box.querySelector('.cf');
      let at = 0, dx = 0, x0 = null, auto, touched = false;
      const lay = () => { cs.forEach((c, i) => { let o = i - at; if (o > LOOKS.length / 2) o -= LOOKS.length; if (o < -LOOKS.length / 2) o += LOOKS.length; c.style.setProperty('--o', o); c.style.setProperty('--a', Math.abs(o)); c.classList.toggle('far', Math.abs(o) > 2); }); ds.forEach((d, i) => d.setAttribute('aria-current', String(i === at))); box.querySelector('.cdcap').outerHTML = cap(at); };
      const go = n => { at = (n + LOOKS.length) % LOOKS.length; lay(); };
      const hold = () => { touched = true; clearInterval(auto); };
      cf.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; hold(); });
      addEventListener('pointerup', () => { if (x0 === null) return; if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1)); x0 = null; cf.style.removeProperty('--dx'); });
      cf.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; cf.style.setProperty('--dx', dx + 'px'); });
      cf.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { hold(); go(at + 1); } if (e.key === 'ArrowLeft') { hold(); go(at - 1); } });
      ds.forEach(d => d.addEventListener('click', () => { hold(); go(+d.dataset.i); }));
      lay(); if (!reduce) auto = setInterval(() => { if (!touched && !document.hidden) go(at + 1); }, 3200);
      stop = () => clearInterval(auto);
    },
    /* C2: try it on. Tap a look and the card flips into it; type your pool's name onto the card. */
    2() {
      box.innerHTML = `<div class="to"><div class="to-st"><div class="to-f">${card('red')}</div></div>${cap(0)}<div class="to-sw" role="group" aria-label="Pick a look">${LOOKS.map((l, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}"><i class="sw-${l[0]}"></i>${l[1]}</button>`).join('')}</div><label class="to-nm"><span>Name your pool</span><input type="text" maxlength="16" value="${esc(name)}" autocomplete="off"></label></div>`;
      const f = box.querySelector('.to-f'), bs = [...box.querySelectorAll('.to-sw button')], q = box.querySelector('.to-nm input');
      let at = 0, busy = false, auto, touched = false;
      const show = i => { if (i === at || busy) return; at = i; bs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); box.querySelector('.cdcap').outerHTML = cap(i);
        if (reduce) { f.innerHTML = card(LOOKS[i][0]); return; }
        busy = true; f.classList.add('out'); setTimeout(() => { f.innerHTML = card(LOOKS[i][0]); f.classList.remove('out'); f.classList.add('in'); setTimeout(() => { f.classList.remove('in'); busy = false; }, 260); }, 220); };
      bs.forEach(b => b.addEventListener('click', () => { touched = true; show(+b.dataset.i); }));
      q.addEventListener('input', () => { touched = true; name = q.value.trim() || 'Your pool'; f.querySelector('.pc-nm').textContent = name; });
      if (!reduce) auto = setInterval(() => { if (!touched && !document.hidden) show((at + 1) % LOOKS.length); }, 2600);
      stop = () => clearInterval(auto);
    },
    /* C3: a hand of cards fanned out. Hover or tap one and it lifts. */
    3() {
      const n = LOOKS.length;
      box.innerHTML = `<div class="fn">${LOOKS.map((l, i) => `<button type="button" class="fn-c" style="--i:${i - (n - 1) / 2}" data-i="${i}" aria-label="${l[1]}">${card(l[0])}</button>`).join('')}</div>${cap(0)}`;
      const cs = [...box.querySelectorAll('.fn-c')]; let at = 0, auto, touched = false;
      const lift = i => { at = i; cs.forEach((c, j) => c.classList.toggle('up', j === i)); box.querySelector('.cdcap').outerHTML = cap(i); };
      cs.forEach(c => { c.addEventListener('click', () => { touched = true; lift(+c.dataset.i); }); c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { touched = true; lift(+c.dataset.i); } }); });
      lift(0); if (!reduce) auto = setInterval(() => { if (!touched && !document.hidden) lift((at + 1) % n); }, 2400);
      stop = () => clearInterval(auto);
    }
  };
  const set = l => { stop(); stop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]card=(\d)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r6\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = ['C0 Rack', 'C1 Swipe', 'C2 Try it on', 'C3 Fan'].map((n, i) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
