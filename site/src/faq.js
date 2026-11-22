/* Questions, answered (locked 20 Nov).
   Laptops (F17): every question stays visible in a frosted list; the answer is the front card of a stack beside it, and
   Drippy peeks over the stack, changing his face for each question.
   Phones (Wallet + Drippy): the questions are a calm stack of white cards; the one you tap opens in place, turns its colour,
   and Drippy peeks out over it with his face for that question. */
(function () {
  const sec = document.getElementById('faq'); if (!sec) return;
  const box = sec.querySelector('[data-faq]');
  const Q = [
    ['What is Pool?', 'The social layer of money. Your life is social, and now your money is too: your group chips in to one shared pool, everyone spends it with their own card, and everyone sees every dollar.'],
    ['Whose money does my card spend?', 'The group’s. Your Pool card spends the pool’s shared money, the money your group chipped in together, not your personal account. Everyone has their own card, so you can each tap for the group, and every spend shows up for everyone.'],
    ['Who controls the money?', 'The pool creator decides if everyone can spend or only the people they pick, and can change it anytime. Every spend shows up for the whole pool, and nobody can move the pool’s money into their own account, the creator included.'],
    ['What does Drippy do?', 'Drippy works inside your pool. It researches options, makes suggestions and pays for things, but only after your group says yes. Drippy is included free for a limited time when Pool launches.'],
    ['Where will our money be kept?', 'With a partner bank, never in one person’s account. Pool is a fintech, not a bank.'],
    ['What are droplets?', 'Rewards your pool earns for spending together and showing up for each other. Use them on perks and merch drops, members-only events and early access, a custom card and custom looks for your pool and Drippy, and a say in what Pool builds next. Every friend who joins with your invite link boosts your droplet multiplier.'],
    ['Can we get a physical card?', 'Yes. Everyone gets their own virtual card in each pool they’re in, all spending the pool’s shared money, and once your pool stacks enough droplets you can redeem them for your own custom physical Pool card.'],
    ['When can we start?', 'Pool is launching very soon. Join the waitlist for early access, then share your invite link: every friend who joins moves you up the list and boosts your droplet multiplier. Early joiners also get a founding badge.']
  ];
  const N = Q.length;
  const COL = ['ink', 'teal', 'red', 'lime', 'purple', 'pink', 'orange', 'royal'];
  const MOOD = ['happy', 'paid', 'look', 'smug', 'paid', 'happy', 'paid', 'happy'];
  const CTA = '<a class="st-cta" href="/early-access">Get early access</a>';
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 759.98px)');
  let stop = () => {};

  /* ---------- laptops: frosted list + card stack, Drippy hosting ---------- */
  const CH = '<svg class="gx-ch" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const list = () => `<div class="gx-l"><span class="gx-hl" aria-hidden="true"></span><ul role="tablist" aria-label="Questions" aria-orientation="vertical">${Q.map((q, i) => `<li role="presentation"${i ? '' : ' class="on"'}><button type="button" role="tab" id="gx-q${i}" aria-controls="gx-a" aria-selected="${!i}" tabindex="${i ? -1 : 0}"><i class="gx-dot st-${COL[i]}" aria-hidden="true"></i><span>${q[0]}</span>${CH}</button></li>`).join('')}</ul></div>`;
  const host = () => `<div class="dk-host" aria-hidden="true">${['happy', 'look', 'smug', 'paid', 'blink'].map(m => `<img data-m="${m}"${m === 'happy' ? ' class="on"' : ''} src="assets/drippy-${m}.webp" alt="" width="640" height="636" loading="lazy" decoding="async">`).join('')}</div>`;
  const deck = () => `<div class="dk" id="gx-a" role="tabpanel" aria-labelledby="gx-q0">${host()}${Q.map((q, i) => `<div class="dk-c st-${COL[i]}" data-r="${i}" aria-hidden="${!!i}"><div class="dk-bg" aria-hidden="true"></div><h3>${q[0]}</h3><p>${q[1]}</p>${i === N - 1 ? CTA : ''}</div>`).join('')}</div>`;
  const laptop = () => {
    box.innerHTML = `<div class="gx gx17">${list()}${deck()}</div>`;
    const l = box.querySelector('.gx-l'), hl = l.querySelector('.gx-hl'), lis = [...l.querySelectorAll('li')], bs = lis.map(li => li.querySelector('button'));
    const pan = box.querySelector('#gx-a'), cards = [...pan.querySelectorAll('.dk-c')], dr = pan.querySelector('.dk-host'), faces = [...dr.querySelectorAll('img')];
    let cur = 0, ht = 0, started = false;
    const face = m => faces.forEach(im => im.classList.toggle('on', im.dataset.m === m));
    const place = () => { const li = lis[cur]; hl.style.height = li.offsetHeight + 'px'; hl.style.transform = `translateY(${li.offsetTop}px)`; };
    const show = (i, focus) => {
      cur = i;
      bs.forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; lis[j].classList.toggle('on', j === i); });
      if (focus) bs[i].focus();
      pan.setAttribute('aria-labelledby', `gx-q${i}`);
      cards.forEach((c, j) => { const r = (j - i + N) % N, was = +c.dataset.r;
        /* a card pulled from deep in the stack slides up solid, so the cards behind never show through */
        if (r === 0 && was > 2 && !rm) { c.classList.remove('dk-pop'); void c.offsetWidth; c.classList.add('dk-pop'); } else if (r !== 0) c.classList.remove('dk-pop');
        c.dataset.r = r; c.setAttribute('aria-hidden', String(r !== 0)); });
      place();
      clearTimeout(ht);
      if (started && !rm) { dr.classList.remove('hop'); void dr.offsetWidth; dr.classList.add('hop'); face('blink'); ht = setTimeout(() => face(MOOD[i]), 170); } else face(MOOD[i]);
      started = true;
    };
    bs.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('keydown', e => {
      const k = e.key, n = k === 'ArrowDown' ? (i + 1) % N : k === 'ArrowUp' ? (i - 1 + N) % N : k === 'Home' ? 0 : k === 'End' ? N - 1 : -1;
      if (n > -1) { e.preventDefault(); show(n, true); } }); });
    /* tablets: swipe the stack to move through the questions */
    let sx = 0, sy = 0, sw = false;
    pan.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; sx = e.clientX; sy = e.clientY; sw = true; });
    pan.addEventListener('pointerup', e => { if (!sw) return; sw = false; const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) show((cur + (dx < 0 ? 1 : -1) + N) % N); });
    pan.addEventListener('pointercancel', () => { sw = false; });
    show(0); requestAnimationFrame(() => requestAnimationFrame(() => l.classList.add('ready')));
    if ('ResizeObserver' in window) { const ro = new ResizeObserver(place); ro.observe(l); stop = () => ro.disconnect(); }
  };

  /* ---------- phones: the Wallet stack, Drippy peeking over the open card ---------- */
  const wallet = () => {
    box.innerHTML = `<div class="wst wst-hst">${Q.map((q, i) => `<div class="wst-c st-${COL[i]}${i ? '' : ' open'}"><div class="wst-bg" aria-hidden="true"></div><img class="wst-hd" src="assets/drippy-${MOOD[i]}-240.webp" alt="" width="240" height="239" decoding="async"><h3><button type="button" aria-expanded="${!i}" aria-controls="wst-a${i}" id="wst-q${i}"><i class="gx-dot" aria-hidden="true"></i><span>${q[0]}</span><i class="gq-pm" aria-hidden="true"></i></button></h3><div class="wst-a" id="wst-a${i}" role="region" aria-labelledby="wst-q${i}"><div class="wst-in"><p>${q[1]}</p>${i === N - 1 ? CTA : ''}</div></div></div>`).join('')}</div>`;
    const w = box.querySelector('.wst'), cs = [...w.querySelectorAll('.wst-c')];
    w.addEventListener('touchstart', () => {}, { passive: true }); /* lets iPhone Safari show the pressed state */
    /* No scrolling: the page stays where you left it. The answer opens at once and the cards that moved glide from where
       they were, as compositor-only transform animations, so the phone never re-lays-out mid-animation. */
    cs.forEach((c, i) => c.querySelector('button').addEventListener('click', () => {
      const on = !c.classList.contains('open'), y0 = rm ? null : cs.map(d => d.getBoundingClientRect().top);
      cs.forEach((d, j) => { const o = j === i && on; d.classList.toggle('open', o); d.querySelector('button').setAttribute('aria-expanded', String(o)); });
      if (!y0) return;
      cs.forEach((d, j) => { const dy = y0[j] - d.getBoundingClientRect().top;
        if (Math.abs(dy) > .5 && d.animate) d.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
    }));
    /* decode Drippy ahead of time so his first pop-out never stutters */
    setTimeout(() => w.querySelectorAll('img').forEach(im => { if (im.decode) im.decode().catch(() => {}); }), 400);
  };

  const render = () => { stop(); stop = () => {}; if (narrow.matches) wallet(); else laptop(); };
  render();
  if (narrow.addEventListener) narrow.addEventListener('change', render);
})();
