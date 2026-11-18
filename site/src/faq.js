/* Questions, answered: 8 short answers. Round 8 layouts: F0 frosted list, F7 stories.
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
  /* F7: stories. The FAQ as an Instagram-style story: a row of story rings (one per question) and one story card with progress
     bars, bold type and a colour per slide. Tap the right side for the next one, the left for the last, hold to pause; it moves on by
     itself while it's on screen, with a pause button (taste-skill: anything still moving gets one). Only opacity and transforms animate. */
  const S7 = [
    ['💧', 'Pool', 'sky'], ['🔐', 'Money', 'red'], ['', 'Drippy', 'navy'], ['🏦', 'Bank', 'lime'],
    ['✨', 'Droplets', 'pink'], ['💳', 'Card', 'pearl'], ['🚀', 'Start', 'ink']
  ];
  let fstop = () => {};
  const stories = () => `<div class="st"><div class="st-rings" role="tablist" aria-label="Questions">${S7.map((r, i) => `<button type="button" class="st-ring st-${r[2]}" role="tab" aria-selected="${!i}" aria-controls="st-s${i}" data-i="${i}"><span class="st-dot">${r[0] || '<img src="assets/drippy-av.webp" alt="" width="96" height="95">'}</span><span class="st-lb">${r[1]}</span></button>`).join('')}</div>` +
    `<div class="st-card" tabindex="0" aria-roledescription="story" aria-label="Questions, answered. Tap the right side for the next question."><div class="st-bars" aria-hidden="true">${Q.map(() => '<i><b></b></i>').join('')}</div>` +
    `<div class="st-hd"><img src="assets/449ca5a00d.webp" alt="" width="64" height="64"><b>Pool</b><button type="button" class="st-pp" aria-label="Pause"><span></span></button></div>` +
    Q.map((q, i) => `<div class="st-s st-${S7[i][2]}" id="st-s${i}" role="tabpanel" aria-hidden="${!!i}"><h3>${q[0]}</h3><p>${q[1]}</p>${i === 2 ? '<img class="st-dr" src="assets/drippy-smug.webp" alt="" loading="lazy">' : ''}${i === Q.length - 1 ? '<a class="st-cta" href="#join">Join the waitlist</a>' : ''}</div>`).join('') +
    `<span class="st-tap st-prev" aria-hidden="true"></span><span class="st-tap st-next" aria-hidden="true"></span></div>` +
    `<div class="st-nav"><button type="button" class="st-b st-bp" aria-label="Previous question">‹</button><button type="button" class="st-b st-bn" aria-label="Next question">›</button></div></div>`;
  const wireStories = () => {
    const root = box.querySelector('.st'), card = root.querySelector('.st-card'), rings = [...root.querySelectorAll('.st-ring')], slides = [...root.querySelectorAll('.st-s')], bars = [...root.querySelectorAll('.st-bars i')], pp = root.querySelector('.st-pp');
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 0, paused = rm, vis = false, held = false, downAt = 0;
    const playState = () => { const run = !paused && vis && !held; card.classList.toggle('run', run); };
    const go = n => {
      if (n < 0 || n >= Q.length) { if (n >= Q.length) { paused = true; pp.classList.add('off'); pp.setAttribute('aria-label', 'Play'); playState(); } return; }
      at = n;
      slides.forEach((s, i) => { s.classList.toggle('on', i === n); s.setAttribute('aria-hidden', String(i !== n)); });
      rings.forEach((r, i) => { r.setAttribute('aria-selected', String(i === n)); if (i < n) r.classList.add('seen'); });
      bars.forEach((b, i) => { b.className = i < n ? 'done' : i === n ? 'now' : ''; const f = b.firstChild; f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; });
      playState();
    };
    bars.forEach((b, i) => b.firstChild.addEventListener('animationend', () => { if (i === at) { rings[at].classList.add('seen'); go(at + 1); } }));
    rings.forEach(r => r.addEventListener('click', () => go(+r.dataset.i)));
    root.querySelector('.st-bp').addEventListener('click', () => go(at - 1));
    root.querySelector('.st-bn').addEventListener('click', () => go(at + 1));
    pp.addEventListener('click', e => { e.stopPropagation(); paused = !paused; if (!paused && at === Q.length - 1 && bars[at].classList.contains('done')) go(0); pp.classList.toggle('off', paused); pp.setAttribute('aria-label', paused ? 'Play' : 'Pause'); playState(); });
    card.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; downAt = performance.now(); held = true; playState(); });
    card.addEventListener('pointerup', e => { if (e.target.closest('a,button')) return; held = false; const quick = performance.now() - downAt < 260; if (quick) { const r = card.getBoundingClientRect(); go(e.clientX - r.left < r.width * .35 ? at - 1 : at + 1); } else playState(); });
    card.addEventListener('pointercancel', () => { held = false; playState(); });
    card.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); });
    const io = new IntersectionObserver(en => { vis = en[0].isIntersecting; playState(); }, { threshold: .4 }); io.observe(card);
    if (rm) pp.classList.add('off');
    go(0);
    fstop = () => io.disconnect();
  };
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    7() { box.innerHTML = stories(); wireStories(); }
  };


  const set = l => { fstop(); fstop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]faq=(\d)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (/[?&]r8\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    bar.innerHTML = [[0, 'F0 Frosted list'], [7, 'F7 Stories']].map(([i, n]) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(+b.dataset.l); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
