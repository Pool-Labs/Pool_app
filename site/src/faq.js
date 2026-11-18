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
    ['Does Pool charge interest?', 'No. Pool doesn’t lend money, so there’s no interest and no debt. Your group spends what it puts in.'],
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
  /* F4, F5: the questions as layers of water, light at the surface and deeper toward the bottom. Each layer's top is a moving wave;
     open one and it sloshes, the layers below get pushed down and a few bubbles rise through it. */
  const C = ['#C9F1FF', '#A4E3FF', '#7DD2FD', '#52BAF5', '#2E9CE6', '#1D7CCB', '#195CA4', '#172B47'];
  const wave = c => `<svg class="ly-w" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 Q50 2 100 12 T200 12 T300 12 T400 12 V24 H0Z" fill="${c}"/></svg>`;
  const layers = () => `<div class="lys">${Q.map((q, i) => `<div class="ly${i > 3 ? ' dk' : ''}" style="--c:${C[i]};--d:${i}">${wave(C[i])}<h3><button type="button" aria-expanded="false" aria-controls="ly-a${i}" id="ly-q${i}">${q[0]}<i aria-hidden="true"></i></button></h3><div class="ly-a" id="ly-a${i}" role="region" aria-labelledby="ly-q${i}"><div><p>${q[1]}</p></div></div><span class="ly-b" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>`).join('')}</div>`;
  const wireLayers = () => {
    const ls = [...box.querySelectorAll('.ly')];
    ls.forEach((l, i) => l.querySelector('button').addEventListener('click', () => {
      const on = !l.classList.contains('open');
      ls.forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (!on) return;
      l.classList.add('open'); l.querySelector('button').setAttribute('aria-expanded', 'true');
      [l, ls[i + 1]].forEach(x => { if (!x) return; x.classList.remove('slosh'); void x.offsetWidth; x.classList.add('slosh'); });
    }));
  };
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    4() { box.innerHTML = layers(); wireLayers(); },
    5() { box.innerHTML = `<div class="pool-x">${layers()}</div>`; wireLayers(); }
  };
  const set = l => { sec.dataset.lay = l; R[l](); };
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
