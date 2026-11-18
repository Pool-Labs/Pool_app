/* Questions, answered: 8 short answers. Round 8 layouts: F0 frosted list, F6 depth layers.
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
  /* F6: depth layers. Each question is a band of pool water, light at the surface and deeper toward the deep end, with a pool's
     depth marker on the left. Tapping one: a ripple spreads from your finger, the band swells open while the bands below get pushed
     down and settle with a little overshoot (FLIP, so only transforms animate), the wave under it sloshes and bubbles rise through.
     Every colour is the band's own background, so nothing can blank out. */
  const C = ['#C9F1FF', '#A4E3FF', '#7DD2FD', '#4FB6F2', '#2A93DE', '#1D6FBF', '#172B47'];
  const D = ['1 ft', '2 ft', '3 ft', '4 ft', '5 ft', '6 ft', 'Deep end'];
  let fstop = () => {};
  const depth = () => `<div class="dl">${Q.map((q, i) => `<div class="dl-b${i > 3 ? ' dk' : ''}" style="--c:${C[i]};--d:${i}"><svg class="dl-w" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 Q50 3 100 12 T200 12 T300 12 T400 12 V24 H0Z" fill="${C[i]}"/></svg><h3><button type="button" class="dl-h" aria-expanded="false" aria-controls="dl-a${i}" id="dl-q${i}"><span class="dl-mk">${D[i]}</span><span class="dl-q">${q[0]}</span><i aria-hidden="true"></i></button></h3><div class="dl-a" id="dl-a${i}" role="region" aria-labelledby="dl-q${i}"><p>${q[1]}</p></div></div>`).join('')}</div>`;
  const wireDepth = () => {
    const bs = [...box.querySelectorAll('.dl-b')], rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fx = (el, k, o) => { if (el.animate) { const a = el.animate(k, o); return a; } };
    bs.forEach((b, i) => b.querySelector('.dl-h').addEventListener('click', e => {
      const on = !b.classList.contains('open'), first = bs.map(x => x.getBoundingClientRect().top);
      bs.forEach(x => { x.classList.remove('open'); x.querySelector('.dl-h').setAttribute('aria-expanded', 'false'); });
      if (on) { b.classList.add('open'); b.querySelector('.dl-h').setAttribute('aria-expanded', 'true'); }
      if (rm || !b.animate) return;
      bs.forEach((x, j) => { const d = first[j] - x.getBoundingClientRect().top; if (Math.abs(d) > .5) fx(x, [{ transform: `translateY(${d}px)` }, { transform: 'translateY(0)' }], { duration: 680, easing: 'cubic-bezier(.3,1.45,.5,1)' }); });
      const nx = bs[i + 1];
      if (nx) fx(nx.querySelector('.dl-w'), [{ scale: '1 1' }, { scale: '1 2.6' }, { scale: '1 .55' }, { scale: '1 1.35' }, { scale: '1 1' }], { duration: 1000, easing: 'ease-out' });
      fx(b.querySelector('.dl-w'), [{ scale: '1 1' }, { scale: '1 1.8' }, { scale: '1 .8' }, { scale: '1 1' }], { duration: 800, easing: 'ease-out' });
      const r = b.getBoundingClientRect(), x = (e.clientX || r.left + r.width / 2) - r.left, y = (e.clientY || r.top + 28) - r.top;
      [0, 1].forEach(k => { const s = document.createElement('span'); s.className = 'dl-r'; s.style.left = x + 'px'; s.style.top = y + 'px'; b.appendChild(s);
        const a = fx(s, [{ transform: 'scale(.08,.03)', opacity: .9 }, { transform: 'scale(1,.34)', opacity: 0 }], { duration: 900, delay: k * 170, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' }); a.onfinish = () => s.remove(); });
      if (!on) return;
      fx(b.querySelector('.dl-a p'), [{ opacity: 0, transform: 'translateY(.6em)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 420, delay: 140, easing: 'ease-out', fill: 'backwards' });
      const h = b.offsetHeight - 18;
      for (let k = 0; k < 7; k++) { const s = document.createElement('span'), z = 5 + Math.random() * 7, dx = 4 + Math.random() * 8; s.className = 'dl-bb'; s.style.left = (8 + Math.random() * 84) + '%'; s.style.width = s.style.height = z + 'px'; b.appendChild(s);
        const a = fx(s, [{ transform: 'translate(0,0)', opacity: 0 }, { transform: `translate(${dx}px,${-h * .3}px)`, opacity: .9, offset: .25 }, { transform: `translate(${-dx}px,${-h * .65}px)`, opacity: .8, offset: .6 }, { transform: `translate(${dx * .5}px,${-h}px)`, opacity: 0 }], { duration: 1500 + Math.random() * 900, delay: 220 + k * 170, easing: 'ease-in', fill: 'backwards' }); a.onfinish = () => s.remove(); }
    }));
  };
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    6() { box.innerHTML = depth(); wireDepth(); }
  };

  const set = l => { fstop(); fstop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]faq=(\d)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r8\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = [[0, 'F0 Frosted list'], [6, 'F6 Depth layers']].map(([i, n]) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
