/* Questions, answered: 8 short answers. Round 8 layouts: F0 frosted list, F8 stories.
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
    ['When can we start?', 'Pool is coming very soon. Join the waitlist with your friends and you’ll get in together.']
  ];
  const acc = () => `<div class="fq-l">${Q.map((q, i) => `<div class="fq-i${i ? '' : ' open'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="fq-a${i}" id="fq-q${i}">${q[0]}<i aria-hidden="true"></i></button></h3><div class="fq-a" id="fq-a${i}" role="region" aria-labelledby="fq-q${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>`;
  const wireAcc = () => box.querySelectorAll('.fq-i button').forEach(b => b.addEventListener('click', () => {
    const it = b.closest('.fq-i'), on = !it.classList.contains('open');
    box.querySelectorAll('.fq-i').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (on) { it.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  }));
  /* F8: stories you drive yourself. Story rings up top (one per question, they go grey once seen), one story card below with the
     question in big type, the answer, progress bars, "2 of 7" and a clear Next button. Swipe the card, tap Next or Back, or tap a ring.
     Nothing advances on its own. The new story slides in from the side you're going. Only transforms and opacity animate. */
  const S7 = [
    ['💧', 'Pool', 'sky'], ['🔐', 'Money', 'red'], ['', 'Drippy', 'navy'], ['🏦', 'Bank', 'lime'],
    ['✨', 'Droplets', 'pink'], ['💳', 'Card', 'pearl'], ['🚀', 'Start', 'ink']
  ];
  let fstop = () => {};
  const N7 = Q.length;
  const stories = () => `<div class="st"><div class="st-rings" role="tablist" aria-label="Questions">${S7.map((r, i) => `<button type="button" class="st-ring" role="tab" aria-selected="${!i}" aria-controls="st-s${i}" aria-label="${Q[i][0]}" data-i="${i}"><span class="st-dot st-${r[2]}">${r[0] || '<img src="assets/drippy-av.webp" alt="" width="96" height="95">'}</span><span class="st-lb">${r[1]}</span></button>`).join('')}</div>` +
    `<div class="st-card st-${S7[0][2]}" aria-roledescription="carousel" aria-label="Questions, answered"><div class="st-bars" aria-hidden="true">${Q.map(() => '<i><b></b></i>').join('')}</div>` +
    `<div class="st-hd"><img src="assets/449ca5a00d.webp" alt="" width="64" height="64"><b>Pool</b><span class="st-n" aria-live="polite">1 of ${N7}</span></div>` +
    `<div class="st-stack">${Q.map((q, i) => `<div class="st-s" id="st-s${i}" role="tabpanel" aria-roledescription="slide" aria-hidden="${!!i}">${i === 2 ? '<img class="st-dr" src="assets/drippy-smug.webp" alt="" loading="lazy">' : ''}<h3>${q[0]}</h3><p>${q[1]}</p>${i === N7 - 1 ? '<a class="st-cta" href="#join">Join the waitlist</a>' : ''}</div>`).join('')}</div>` +
    `<div class="st-ft"><button type="button" class="st-bk" aria-label="Previous question">‹</button><button type="button" class="st-nx">Next question <span aria-hidden="true">›</span></button></div></div></div>`;
  const wireStories = () => {
    const root = box.querySelector('.st'), card = root.querySelector('.st-card'), rings = [...root.querySelectorAll('.st-ring')], slides = [...root.querySelectorAll('.st-s')], bars = [...root.querySelectorAll('.st-bars i')];
    const n = root.querySelector('.st-n'), bk = root.querySelector('.st-bk'), nx = root.querySelector('.st-nx'), stack = root.querySelector('.st-stack');
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 0;
    const go = (k, dir) => {
      if (k < 0 || k >= N7 || k === at && dir) return;
      const d = dir || (k > at ? 1 : -1); at = k;
      card.className = `st-card st-${S7[k][2]}`;
      slides.forEach((s, i) => { s.classList.remove('on', 'in-r', 'in-l'); s.setAttribute('aria-hidden', String(i !== k)); });
      const s = slides[k]; s.classList.add('on'); if (!rm) { void s.offsetWidth; s.classList.add(d > 0 ? 'in-r' : 'in-l'); }
      rings.forEach((r, i) => { r.setAttribute('aria-selected', String(i === k)); if (i === k) r.classList.add('seen'); });
      bars.forEach((b, i) => b.classList.toggle('done', i <= k));
      n.textContent = `${k + 1} of ${N7}`; bk.disabled = k === 0; nx.hidden = k === N7 - 1;
      const ring = rings[k], row = ring.parentElement; row.scrollTo({ left: ring.offsetLeft - row.clientWidth / 2 + ring.clientWidth / 2, behavior: rm ? 'auto' : 'smooth' });
    };
    rings.forEach(r => r.addEventListener('click', () => go(+r.dataset.i)));
    bk.addEventListener('click', () => go(at - 1, -1)); nx.addEventListener('click', () => go(at + 1, 1));
    card.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(at + 1, 1); if (e.key === 'ArrowLeft') go(at - 1, -1); });
    let x0 = null, y0 = 0, dx = 0, lock = null;
    card.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; lock = null; });
    card.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; const dy = e.clientY - y0; if (lock === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; if (lock === 'x') { const edge = (at === 0 && dx > 0) || (at === N7 - 1 && dx < 0); stack.style.transform = `translateX(${dx * (edge ? .2 : .55)}px)`; } });
    const end = () => { if (x0 === null) return; stack.style.transform = ''; if (lock === 'x' && Math.abs(dx) > 50) go(at + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); x0 = null; };
    card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end); card.addEventListener('pointerleave', end);
    /* the first time it comes into view, the card nudges sideways once so people see it swipes */
    const io = new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { o.disconnect(); if (!rm && card.animate) card.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-16px)' }, { transform: 'translateX(0)' }], { duration: 700, delay: 500, easing: 'ease-in-out' }); } }, { threshold: .5 });
    io.observe(card);
    rings[0].classList.add('seen'); go(0, 1);
    fstop = () => io.disconnect();
  };
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    8() { box.innerHTML = stories(); wireStories(); }
  };



  const set = l => { fstop(); fstop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]faq=(\d)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r8\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = [[0, 'F0 Frosted list'], [8, 'F8 Stories']].map(([i, n]) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
