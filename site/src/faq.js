/* Questions, answered: 8 short answers. Round 8 layouts: F0 frosted list, F1 side by side, F2 question chips, F3 flip cards.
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
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    1() { box.innerHTML = acc(); wireAcc(); },
    2() {
      box.innerHTML = `<div class="fq-c" role="group" aria-label="Questions">${Q.map((q, i) => `<button type="button" aria-pressed="${!i}" data-i="${i}">${q[0]}</button>`).join('')}</div><div class="fq-ans" aria-live="polite"><b>${Q[0][0]}</b><p>${Q[0][1]}</p></div>`;
      const bs = [...box.querySelectorAll('.fq-c button')], ans = box.querySelector('.fq-ans');
      bs.forEach(b => b.addEventListener('click', () => { const q = Q[+b.dataset.i]; bs.forEach(x => x.setAttribute('aria-pressed', String(x === b))); ans.classList.remove('in'); void ans.offsetWidth; ans.innerHTML = `<b>${q[0]}</b><p>${q[1]}</p>`; ans.classList.add('in'); }));
    },
    3() {
      box.innerHTML = `<div class="fq-f">${Q.map(q => `<button type="button" class="fq-fc" aria-pressed="false"><span class="fq-fr"><b>${q[0]}</b><small>Tap for the answer</small></span><span class="fq-bk"><b>${q[0]}</b>${q[1]}</span></button>`).join('')}</div>`;
      box.querySelectorAll('.fq-fc').forEach(c => c.addEventListener('click', () => { const on = c.getAttribute('aria-pressed') !== 'true'; c.setAttribute('aria-pressed', String(on)); }));
    }
  };
  const set = l => { sec.dataset.lay = l; R[l](); };
  const ql = /[?&]faq=(\d)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r8\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = ['F0 Frosted list', 'F1 Side by side', 'F2 Question chips', 'F3 Flip cards'].map((n, i) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
