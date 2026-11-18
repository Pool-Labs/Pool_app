/* Questions, answered: 8 short answers. Round 8 layouts: F0 frosted list, F4 pool layers, F5 pool layers in a pool cutaway.
   ?r8 shows a switcher on the test page. */
(function () {
  const sec = document.getElementById('faq'); if (!sec) return;
  const box = sec.querySelector('[data-faq]');
  const Q = [
    ['What is Pool?', 'The social layer of money. Your group chips into one pool, spends from one virtual card, and everyone sees every dollar.'],
    ['Who controls the money?', 'The host picks who can spend and can change it anytime. Every chip-in and spend shows up for the whole pool, and nobody can move the pool’s money into their own account, the host included.'],
    ['What does Drippy do?', 'Drippy is part of your pool. It researches options, makes suggestions and pays for things, but only after your group says yes.'],
    ['Where will our money be kept?', 'Pool isn’t a bank. Pools will be held at a partner bank, which we’ll name before anyone puts money in.'],
    ['What are droplets?', 'What your pool collects for chipping in on time and doing things together. Trade them for perks like discounts, waived fees and merch. They have no cash value.'],
    ['Is there a physical card?', 'Not at launch. Every pool gets its own virtual card.'],
    ['When can we start?', 'Pool isn’t live yet. Join the waitlist with your friends and you’ll get in together.']
  ];
  const acc = () => `<div class="fq-l">${Q.map((q, i) => `<div class="fq-i${i ? '' : ' open'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="fq-a${i}" id="fq-q${i}">${q[0]}<i aria-hidden="true"></i></button></h3><div class="fq-a" id="fq-a${i}" role="region" aria-labelledby="fq-q${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>`;
  const wireAcc = () => box.querySelectorAll('.fq-i button').forEach(b => b.addEventListener('click', () => {
    const it = b.closest('.fq-i'), on = !it.classList.contains('open');
    box.querySelectorAll('.fq-i').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (on) { it.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  }));
  /* F4, F5: the questions as layers of water, light at the surface and deeper toward the bottom. The layers are drawn on one canvas
     behind the text: every interface is a little spring chain (a 1D wave equation), so a tap splashes and the ripple travels and
     bounces off the walls, the pointer stirs the surface, scrolling makes the liquid slosh, and bubbles rise through an open layer
     and pop at its top. Runs only while the section is on screen; with reduced motion it is drawn once, still. */
  const C = ['#C9F1FF', '#A4E3FF', '#7DD2FD', '#4FB6F2', '#2A93DE', '#1D6FBF', '#172B47'];
  const layers = () => `<div class="lys">${Q.map((q, i) => `<div class="ly${i > 3 ? ' dk' : ''}"><h3><button type="button" aria-expanded="false" aria-controls="ly-a${i}" id="ly-q${i}">${q[0]}<i aria-hidden="true"></i></button></h3><div class="ly-a" id="ly-a${i}" role="region" aria-labelledby="ly-q${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>`;
  const rgb = h => [1, 3, 5].map(j => parseInt(h.slice(j, j + 2), 16));
  const lite = h => { const c = rgb(h); return `rgb(${c.map(x => Math.round(x + (255 - x) * .22)).join(',')})`; };
  let fstop = () => {};
  function fluid(lys) {
    const ls = [...lys.querySelectorAll('.ly')], N = ls.length, M = 64, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = document.createElement('canvas'); cv.className = 'ly-cv'; cv.setAttribute('aria-hidden', 'true'); lys.prepend(cv);
    const ctx = cv.getContext('2d');
    const B = ls.map((_, i) => ({ h: new Float32Array(M + 1), v: new Float32Array(M + 1), ph: i * 1.7 + .4, amp: i ? 2.4 : 3.8 }));
    let W = 1, H = 1, dpr = 1, tops = [], vis = false, run = false, last = 0, sy = scrollY, bub = [], spawn = null, alive = true;
    const measure = () => { W = lys.clientWidth; H = lys.clientHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); tops = ls.map(l => l.offsetTop); if (!run) draw(performance.now() / 1000); };
    const yAt = (i, k, t) => tops[i] + B[i].h[k] + (reduce ? 0 : 1) * (Math.sin(k / M * 9.4 + t * (.7 + i * .08) + B[i].ph) * B[i].amp + Math.sin(k / M * 4.4 - t * .45 + B[i].ph * 2) * B[i].amp * .55);
    const kick = (i, x, f, w = 4) => { const b = B[i]; if (!b) return; const k = Math.round(Math.max(0, Math.min(1, x / W)) * M); for (let j = -w; j <= w; j++) { const q = k + j; if (q >= 0 && q <= M) b.v[q] += f * (1 - Math.abs(j) / (w + 1)); } wake(); };
    const step = () => {
      for (let s = 0; s < 4; s++) for (const b of B) {
        const h = b.h, v = b.v;
        for (let k = 0; k <= M; k++) { const l = h[k ? k - 1 : 1], r = h[k < M ? k + 1 : M - 1]; v[k] = (v[k] + .22 * (l + r - 2 * h[k]) - .0025 * h[k]) * .992; }
        for (let k = 0; k <= M; k++) { h[k] += v[k]; if (h[k] > 26) h[k] = 26; if (h[k] < -26) h[k] = -26; }
      }
      for (let i = 1; i < N; i++) { const a = B[i - 1].h, c = B[i].h; for (let k = 0; k <= M; k++) { const d = (a[k] - c[k]) * .006; c[k] += d; a[k] -= d * .6; } }
    };
    const path = (i, t) => { ctx.moveTo(0, yAt(i, 0, t)); for (let k = 1; k <= M; k++) { const x0 = (k - 1) / M * W, x1 = k / M * W, y0 = yAt(i, k - 1, t), y1 = yAt(i, k, t); ctx.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2); } ctx.lineTo(W, yAt(i, M, t)); };
    function draw(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) {
        const top = tops[i], bot = i < N - 1 ? tops[i + 1] : H, g = ctx.createLinearGradient(0, top - 6, 0, bot + 10);
        g.addColorStop(0, lite(C[i])); g.addColorStop(.45, C[i]); g.addColorStop(1, C[i]);
        ctx.beginPath(); path(i, t); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
        ctx.beginPath(); path(i, t); ctx.strokeStyle = i ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.75)'; ctx.lineWidth = i ? 1.2 : 2.2; ctx.stroke();
      }
      for (const p of bub) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.arc(p.x - p.r * .35, p.y - p.r * .35, p.r * .25, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
    }
    const bubbles = (dt, t) => {
      if (spawn && t < spawn.until && Math.random() < dt * 9) { const i = spawn.i, bot = i < N - 1 ? tops[i + 1] : H; bub.push({ i, x: W * (.08 + Math.random() * .84), y: bot - 6, r: 2 + Math.random() * 4, vy: 38 + Math.random() * 40, ph: Math.random() * 6 }); }
      bub = bub.filter(p => { p.vy += 30 * dt; p.y -= p.vy * dt; p.x += Math.sin(t * 4 + p.ph) * .35; const k = Math.round(Math.max(0, Math.min(1, p.x / W)) * M); if (p.y - p.r <= yAt(p.i, k, t)) { kick(p.i, p.x, -.5 - p.r * .12, 2); return false; } return true; });
    };
    function loop(now) {
      if (!alive) return;
      const t = now / 1000, dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
      tops = ls.map(l => l.offsetTop); step(); bubbles(dt, t); draw(t);
      if (vis && !document.hidden) requestAnimationFrame(loop); else run = false;
    }
    const wake = () => { if (!run && vis && !reduce) { run = true; last = performance.now(); requestAnimationFrame(loop); } };
    const ro = new ResizeObserver(measure); ro.observe(lys);
    const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) wake(); }); io.observe(lys);
    const onScroll = () => { const d = Math.max(-40, Math.min(40, scrollY - sy)); sy = scrollY; if (!vis || reduce) return; B.forEach((b, i) => { for (let k = 0; k <= M; k++) b.v[k] += d * .014 * (k / M - .5) * (1 + i * .12); }); };
    addEventListener('scroll', onScroll, { passive: true });
    let px = null, py = null;
    lys.addEventListener('pointermove', e => { const r = lys.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (px !== null) { const dy = y - py, dx = x - px, sp = Math.min(30, Math.hypot(dx, dy)); let bi = -1, bd = 22; tops.forEach((tp, i) => { const d = Math.abs(y - tp); if (d < bd) { bd = d; bi = i; } }); if (bi >= 0 && sp > 1) kick(bi, x, Math.max(-4, Math.min(4, dy * .12 + (dy >= 0 ? .4 : -.4))), 3); } px = x; py = y; });
    lys.addEventListener('pointerleave', () => { px = py = null; });
    ls.forEach((l, i) => l.querySelector('button').addEventListener('click', e => {
      const r = lys.getBoundingClientRect(), x = e.clientX ? e.clientX - r.left : W / 2;
      if (l.classList.contains('open')) { kick(i, x, -7, 6); kick(i + 1, x, 6, 6); spawn = { i, until: performance.now() / 1000 + 2.6 }; }
      else { kick(i + 1, x, -4, 6); spawn = null; }
    }));
    measure(); wake();
    return () => { alive = false; ro.disconnect(); io.disconnect(); removeEventListener('scroll', onScroll); };
  }
  const wireLayers = () => {
    const ls = [...box.querySelectorAll('.ly')];
    ls.forEach(l => l.querySelector('button').addEventListener('click', () => {
      const on = !l.classList.contains('open');
      ls.forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (on) { l.classList.add('open'); l.querySelector('button').setAttribute('aria-expanded', 'true'); }
    }));
    fstop = fluid(box.querySelector('.lys'));
  };
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    4() { box.innerHTML = layers(); wireLayers(); },
    5() { box.innerHTML = `<div class="pool-x">${layers()}</div>`; wireLayers(); }
  };
  const set = l => { fstop(); fstop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]faq=(\d)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r8\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = [[0, 'F0 Frosted list'], [4, 'F4 Pool layers'], [5, 'F5 Pool cutaway']].map(([i, n]) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
