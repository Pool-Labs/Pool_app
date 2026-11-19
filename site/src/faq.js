/* Questions, answered: 8 short answers. Round 8 layouts: F0 frosted list, F11 colour accordion, F12 list and answer card.
   ?r8 shows a switcher on the test page. */
(function () {
  const sec = document.getElementById('faq'); if (!sec) return;
  const box = sec.querySelector('[data-faq]');
  const Q = [
    ['What is Pool?', 'The social layer of money. Your group chips into one pool, spends from one virtual card, and everyone sees every dollar.'],
    ['Who controls the money?', 'The host picks who can spend and can change it anytime. Every chip-in and spend shows up for the whole pool, and nobody can move the pool’s money into their own account, the host included.'],
    ['What does Drippy do?', 'Drippy is part of your pool. It researches options, makes suggestions and pays for things, but only after your group says yes.'],
    ['Where will our money be kept?', 'With a partner bank, never in one person’s account. Pool is a fintech, not a bank, and we’ll introduce our banking partner before anyone chips in.'],
    ['What are droplets?', 'Points your pool stacks for chipping in on time and doing things together. Cash them in on perks: discounts, waived fees, exclusive merch and more. They have no cash value.'],
    ['Can we get a physical card?', 'Yes. Every pool starts with its own virtual card, and once your pool stacks enough droplets you can redeem them for your own custom physical Pool card.'],
    ['When can we start?', 'Pool is coming very soon. Join the waitlist with your friends and you’ll get in together.']
  ];
  const acc = () => `<div class="fq-l">${Q.map((q, i) => `<div class="fq-i${i ? '' : ' open'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="fq-a${i}" id="fq-q${i}">${q[0]}<i aria-hidden="true"></i></button></h3><div class="fq-a" id="fq-a${i}" role="region" aria-labelledby="fq-q${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>`;
  const wireAcc = () => box.querySelectorAll('.fq-i button').forEach(b => b.addEventListener('click', () => {
    const it = b.closest('.fq-i'), on = !it.classList.contains('open');
    box.querySelectorAll('.fq-i').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (on) { it.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  }));
  /* All questions stay visible: people scan the list and open only the ones they care about (FAQ best practice, 19 Nov).
     F11: colour accordion. Every question is its own coloured band in big type; tap to open it in place, several can be open.
     F12: questions on the left, the answer as a big coloured card on the right (on phones it falls back to F11). */
  const S7 = [['ink'], ['red'], ['lime'], ['purple'], ['pink'], ['orange'], ['royal']];
  const N7 = Q.length;
  let fstop = () => {};
  const extra = i => (i === 2 ? '<img class="st-dr" src="assets/drippy-smug.webp" alt="" loading="lazy">' : '') + (i === N7 - 1 ? '<a class="st-cta" href="#join">Join the waitlist</a>' : '');
  const cacc = () => `<div class="ca">${Q.map((q, i) => `<div class="ca-i st-${S7[i][0]}"><h3><button type="button" aria-expanded="false" aria-controls="ca-a${i}" id="ca-q${i}"><span>${q[0]}</span><i aria-hidden="true"></i></button></h3><div class="ca-a" id="ca-a${i}" role="region" aria-labelledby="ca-q${i}"><div>${i === 2 ? '<img class="ca-dr" src="assets/drippy-smug.webp" alt="" loading="lazy">' : ''}<p>${q[1]}</p>${i === N7 - 1 ? '<a class="st-cta" href="#join">Join the waitlist</a>' : ''}</div></div></div>`).join('')}</div>`;
  const wireCacc = () => box.querySelectorAll('.ca-i button').forEach(b => b.addEventListener('click', () => {
    const it = b.closest('.ca-i'), on = !it.classList.contains('open'); it.classList.toggle('open', on); b.setAttribute('aria-expanded', String(on));
  }));
  const md = () => `<div class="md"><ul class="md-l" role="tablist" aria-label="Questions" aria-orientation="vertical">${Q.map((q, i) => `<li role="presentation"><button type="button" role="tab" id="md-q${i}" aria-controls="md-a" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-i="${i}"><i class="md-dot st-${S7[i][0]}" aria-hidden="true"></i>${q[0]}</button></li>`).join('')}</ul>` +
    `<div class="md-c st-${S7[0][0]}" id="md-a" role="tabpanel" aria-labelledby="md-q0"><div class="md-g">${Q.map((q, i) => `<div class="md-in${i ? '' : ' on'}" aria-hidden="${!!i}">${i === 2 ? '<img class="st-dr" src="assets/drippy-smug.webp" alt="" loading="lazy">' : ''}<h3>${q[0]}</h3><p>${q[1]}</p>${i === N7 - 1 ? '<a class="st-cta" href="#join">Join the waitlist</a>' : ''}</div>`).join('')}</div></div></div>`;
  const wireMd = () => {
    const bs = [...box.querySelectorAll('.md-l button')], card = box.querySelector('.md-c'), panes = [...card.querySelectorAll('.md-in')], rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (i, focus) => { bs.forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; }); if (focus) bs[i].focus();
      card.className = `md-c st-${S7[i][0]}`; card.setAttribute('aria-labelledby', `md-q${i}`);
      panes.forEach((pn, j) => { pn.classList.toggle('on', j === i); pn.classList.remove('in'); pn.setAttribute('aria-hidden', String(j !== i)); }); if (!rm) { void panes[i].offsetWidth; panes[i].classList.add('in'); } };
    bs.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); show((i + d + N7) % N7, true); } }); });
    show(0);
  };
  const narrow = matchMedia('(max-width: 759.98px)');
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    11() { box.innerHTML = cacc(); wireCacc(); },
    12() { if (narrow.matches) { box.innerHTML = cacc(); wireCacc(); } else { box.innerHTML = md(); wireMd(); } }
  };




  const set = l => { fstop(); fstop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]faq=(\d+)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r8\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = [[0, 'F0 Frosted list'], [11, 'F11 Colour list'], [12, 'F12 List + card']].map(([i, n]) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
