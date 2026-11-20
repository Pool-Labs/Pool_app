/* Questions, answered: 7 short answers. Round 8 layouts: F0 frosted list, F11 colour accordion, F12 list and answer card,
   F13 to F15 the frosted list beside a colour answer card. ?r8 shows a switcher on the test page. */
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
    const reveal = () => { if (!narrow.matches) return; const r = pan.getBoundingClientRect(), over = r.bottom + 16 - innerHeight;
      if (over > 0) scrollBy({ top: Math.min(over, r.top - 70), behavior: rm ? 'auto' : 'smooth' }); };
    if (cards.length) { let sx = 0, sy = 0, on = false;
      pan.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; sx = e.clientX; sy = e.clientY; on = true; });
      pan.addEventListener('pointerup', e => { if (!on) return; on = false; const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) show((cur + (dx < 0 ? 1 : -1) + N7) % N7); });
      pan.addEventListener('pointercancel', () => { on = false; }); }
    const sh = document.querySelector('body > .sh');
    if (sh) {
      /* P2 sheet: the colour card slides up from the bottom, like Cash App's sheets; swipe it down, tap outside or press X to close */
      const p = sh.querySelector('.sh-p'), x = sh.querySelector('.sh-x'), html = document.documentElement; let last = null, y0 = null, x0 = 0, dy = 0;
      const open = b => { last = b; sh.hidden = false; html.classList.add('sh-lock'); requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('on'))); setTimeout(() => x.focus({ preventScroll: true }), 80); };
      const close = () => { if (!sh.classList.contains('on')) return; sh.classList.remove('on'); p.style.transform = ''; html.classList.remove('sh-lock');
        setTimeout(() => { if (!sh.classList.contains('on')) sh.hidden = true; }, 480); if (last) last.focus({ preventScroll: true }); };
      sh.querySelector('.sh-bd').addEventListener('click', close); x.addEventListener('click', close);
      sh.addEventListener('keydown', e => { if (e.key === 'Escape') close();
        if (e.key === 'Tab') { const f = [...sh.querySelectorAll('button, a[href]')].filter(el => el.offsetParent && !el.closest('[aria-hidden="true"]')); const a0 = f[0], a1 = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a0) { e.preventDefault(); a1.focus(); } else if (!e.shiftKey && document.activeElement === a1) { e.preventDefault(); a0.focus(); } } });
      p.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.target.closest('button, a')) return; y0 = e.clientY; x0 = e.clientX; dy = 0; });
      p.addEventListener('pointermove', e => { if (y0 == null) return; dy = e.clientY - y0; if (dy > 6 && dy > Math.abs(e.clientX - x0)) { p.classList.add('drag'); p.style.transform = `translateY(${dy}px)`; } });
      const up = () => { if (y0 == null) return; y0 = null; p.classList.remove('drag'); if (dy > 80) close(); else p.style.transform = ''; };
      p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up);
      const prev = fstop; fstop = () => { prev(); html.classList.remove('sh-lock'); sh.remove(); };
      bs.forEach((b, i) => b.addEventListener('click', () => open(b)));
    }
    bs.forEach((b, i) => { b.addEventListener('click', () => { show(i); if (!sh) reveal(); }); b.addEventListener('keydown', e => { const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); show((i + d + N7) % N7, true); } }); });
    show(0);
  };
  const narrow = matchMedia('(max-width: 759.98px)');
  /* F15 to F18 look the same on phones: the frosted list on top and the card stack under it (swipe the cards to move through). */
  /* F13 to F15: F0's frosted glass list (every question visible) beside a colour answer card.
     F13 colour card, F14 glass card with a colour top, F15 a stack of colour cards like a wallet.
     Phones: the frosted list opens into a colour card (F13, F15) or a colour band (F14). */
  const col = i => S7[i][0];
  const DRI = c => `<img class="${c}" src="assets/drippy-smug.webp" alt="" width="640" height="636" loading="lazy" decoding="async">`;
  const CTA = '<a class="st-cta" href="#join">Join the waitlist</a>';
  const WM = '<svg class="gx-wm" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1C6 1 1.5 7 1.5 10a4.5 4.5 0 0 0 9 0C10.5 7 6 1 6 1z"/></svg>';
  const CH = '<svg class="gx-ch" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const glist = () => `<div class="gx-l"><span class="gx-hl" aria-hidden="true"></span><ul role="tablist" aria-label="Questions" aria-orientation="vertical">${Q.map((q, i) => `<li role="presentation"${i ? '' : ' class="on"'}><button type="button" role="tab" id="gx-q${i}" aria-controls="gx-a" aria-selected="${!i}" tabindex="${i ? -1 : 0}"><i class="gx-dot st-${col(i)}" aria-hidden="true"></i><span>${q[0]}</span>${CH}</button></li>`).join('')}</ul></div>`;
  const bgs = () => `<div class="gx-bgs" aria-hidden="true">${Q.map((q, i) => `<i class="st-${col(i)}${i ? '' : ' on'}"></i>`).join('')}${WM}</div>`;
  const pane = (i, inner) => `<div class="gx-in st-${col(i)}${i ? '' : ' on'}" data-i="${i}" aria-hidden="${!!i}">${inner}</div>`;
  const qa = i => `<h3>${Q[i][0]}</h3><p>${Q[i][1]}</p>${i === N7 - 1 ? CTA : ''}`;
  const card13 = () => `<div class="gx-c" id="gx-a" role="tabpanel" aria-labelledby="gx-q0">${bgs()}${DRI('gx-dr')}<div class="gx-g">${Q.map((q, i) => pane(i, qa(i))).join('')}</div></div>`;
  const card14 = () => `<div class="gy-c" id="gx-a" role="tabpanel" aria-labelledby="gx-q0"><div class="gy-top">${bgs()}${DRI('gx-dr')}<div class="gx-g">${Q.map((q, i) => pane(i, `<h3>${q[0]}</h3>`)).join('')}</div></div><div class="gx-g gy-ans">${Q.map((q, i) => pane(i, `<p>${q[1]}</p>${i === N7 - 1 ? CTA : ''}`)).join('')}</div></div>`;
  /* F16 to F18: every answer card has its own 3D prop breaking out of the top (F16, F18), or Drippy hosts the stack (F17) */
  const PP = ['pool', 'toggle', 'dr', 'lock', 'drops', 'card', 'ticket'];
  const MOOD = ['happy', 'look', 'smug', 'paid', 'happy', 'paid', 'happy'];
  const ppImg = i => PP[i] === 'dr' ? '<img class="pp pp-dr" src="assets/drippy-smug.webp" alt="" width="640" height="636" loading="lazy" decoding="async">' : `<img class="pp pp-${PP[i]}" src="assets/faq-${PP[i]}.webp" alt="" loading="lazy" decoding="async">`;
  const hostEl = () => `<div class="dk-host" aria-hidden="true">${['happy', 'look', 'smug', 'paid', 'blink'].map(m => `<img data-m="${m}"${m === 'happy' ? ' class="on"' : ''} src="assets/drippy-${m}.webp" alt="" width="640" height="636" loading="lazy" decoding="async">`).join('')}</div>`;
  const deck = m => `<div class="dk" id="gx-a" role="tabpanel" aria-labelledby="gx-q0">${m === 'host' ? hostEl() : ''}${Q.map((q, i) => `<div class="dk-c st-${col(i)}" data-r="${i}" aria-hidden="${!!i}"><div class="dk-bg" aria-hidden="true">${m === 'f15' ? WM : ''}</div>${m === 'pp' ? ppImg(i) : m === 'f15' && i === 2 ? DRI('gx-dr') : ''}${qa(i)}</div>`).join('')}</div>`;
  const card15 = () => deck('f15'), card16 = () => deck('pp'), card17 = () => deck('host'), card18 = () => deck('pp');
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wireGx = () => {
    const l = box.querySelector('.gx-l'), hl = l.querySelector('.gx-hl'), lis = [...l.querySelectorAll('li')], bs = lis.map(li => li.querySelector('button'));
    const pan = document.getElementById('gx-a'), panes = [...pan.querySelectorAll('.gx-in')], lay = [...pan.querySelectorAll('.gx-bgs i')], cards = [...pan.querySelectorAll('.dk-c')];
    let cur = 0, ht = 0, started = false;
    const host = pan.querySelector('.dk-host'), hims = host ? [...host.querySelectorAll('img')] : [];
    const mood = m => hims.forEach(im => im.classList.toggle('on', im.dataset.m === m));
    const place = () => { const li = lis[cur]; hl.style.height = li.offsetHeight + 'px'; hl.style.transform = `translateY(${li.offsetTop}px)`; };
    const show = (i, focus) => {
      cur = i;
      bs.forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; lis[j].classList.toggle('on', j === i); });
      if (focus) bs[i].focus();
      pan.setAttribute('aria-labelledby', `gx-q${i}`); pan.classList.toggle('dr-on', i === 2);
      lay.forEach((g, j) => g.classList.toggle('on', j === i));
      panes.forEach(p => { const on = +p.dataset.i === i; p.classList.toggle('on', on); p.classList.remove('in'); p.setAttribute('aria-hidden', String(!on)); });
      if (!rm) panes.forEach(p => { if (+p.dataset.i === i) { void p.offsetWidth; p.classList.add('in'); } });
      cards.forEach((c, j) => { const r = (j - i + N7) % N7, was = +c.dataset.r;
        /* a card that was hidden in the stack slides up solid instead of fading in, so the cards behind never show through */
        if (r === 0 && was > 2 && !rm) { c.classList.remove('dk-pop'); void c.offsetWidth; c.classList.add('dk-pop'); } else if (r !== 0) c.classList.remove('dk-pop');
        c.dataset.r = r; c.setAttribute('aria-hidden', String(r !== 0)); });
      place();
      if (host) { clearTimeout(ht);
        if (started && !rm) { host.classList.remove('hop'); void host.offsetWidth; host.classList.add('hop'); mood('blink'); ht = setTimeout(() => mood(MOOD[i]), 170); } else mood(MOOD[i]); }
      started = true;
    };
    const reveal = () => { if (!narrow.matches) return; const r = pan.getBoundingClientRect(), over = r.bottom + 16 - innerHeight;
      if (over > 0) scrollBy({ top: Math.min(over, r.top - 70), behavior: rm ? 'auto' : 'smooth' }); };
    if (cards.length) { let sx = 0, sy = 0, on = false;
      pan.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; sx = e.clientX; sy = e.clientY; on = true; });
      pan.addEventListener('pointerup', e => { if (!on) return; on = false; const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) show((cur + (dx < 0 ? 1 : -1) + N7) % N7); });
      pan.addEventListener('pointercancel', () => { on = false; }); }
    const sh = document.querySelector('body > .sh');
    if (sh) {
      /* P2 sheet: the colour card slides up from the bottom, like Cash App's sheets; swipe it down, tap outside or press X to close */
      const p = sh.querySelector('.sh-p'), x = sh.querySelector('.sh-x'), html = document.documentElement; let last = null, y0 = null, x0 = 0, dy = 0;
      const open = b => { last = b; sh.hidden = false; html.classList.add('sh-lock'); requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('on'))); setTimeout(() => x.focus({ preventScroll: true }), 80); };
      const close = () => { if (!sh.classList.contains('on')) return; sh.classList.remove('on'); p.style.transform = ''; html.classList.remove('sh-lock');
        setTimeout(() => { if (!sh.classList.contains('on')) sh.hidden = true; }, 480); if (last) last.focus({ preventScroll: true }); };
      sh.querySelector('.sh-bd').addEventListener('click', close); x.addEventListener('click', close);
      sh.addEventListener('keydown', e => { if (e.key === 'Escape') close();
        if (e.key === 'Tab') { const f = [...sh.querySelectorAll('button, a[href]')].filter(el => el.offsetParent && !el.closest('[aria-hidden="true"]')); const a0 = f[0], a1 = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a0) { e.preventDefault(); a1.focus(); } else if (!e.shiftKey && document.activeElement === a1) { e.preventDefault(); a0.focus(); } } });
      p.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.target.closest('button, a')) return; y0 = e.clientY; x0 = e.clientX; dy = 0; });
      p.addEventListener('pointermove', e => { if (y0 == null) return; dy = e.clientY - y0; if (dy > 6 && dy > Math.abs(e.clientX - x0)) { p.classList.add('drag'); p.style.transform = `translateY(${dy}px)`; } });
      const up = () => { if (y0 == null) return; y0 = null; p.classList.remove('drag'); if (dy > 80) close(); else p.style.transform = ''; };
      p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up);
      const prev = fstop; fstop = () => { prev(); html.classList.remove('sh-lock'); sh.remove(); };
      bs.forEach((b, i) => b.addEventListener('click', () => open(b)));
    }
    bs.forEach((b, i) => { b.addEventListener('click', () => { show(i); if (!sh) reveal(); }); b.addEventListener('keydown', e => {
      const k = e.key, n = k === 'ArrowDown' ? (i + 1) % N7 : k === 'ArrowUp' ? (i - 1 + N7) % N7 : k === 'Home' ? 0 : k === 'End' ? N7 - 1 : -1;
      if (n > -1) { e.preventDefault(); show(n, true); } }); });
    show(0); requestAnimationFrame(() => requestAnimationFrame(() => l.classList.add('ready')));
    /* F18: the stack tilts toward the pointer and the props float in front of it (fine pointers only) */
    const tl = box.querySelector('.gx18 .dk');
    if (tl && !rm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let raf = 0, px = 0, py = 0;
      const ap = () => { raf = 0; tl.style.setProperty('--rx', px.toFixed(3)); tl.style.setProperty('--ry', py.toFixed(3)); };
      tl.addEventListener('pointermove', e => { const r = tl.parentElement.getBoundingClientRect(), w = r.width / 2.12 * 1.12;
        px = Math.max(-1, Math.min(1, (e.clientX - (r.right - w)) / w * 2 - 1)); py = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1));
        tl.classList.add('hov'); if (!raf) raf = requestAnimationFrame(ap); });
      tl.addEventListener('pointerleave', () => { tl.classList.remove('hov'); px = py = 0; if (!raf) raf = requestAnimationFrame(ap); });
    }
    if ('ResizeObserver' in window) { const ro = new ResizeObserver(place); ro.observe(l); const prev = fstop; fstop = () => { prev(); ro.disconnect(); }; }
  };
  const gqIn = (m, i) => m === 'pp' ? '<i class="gq-sp" aria-hidden="true"></i>' + ppImg(i) : m === 'dr' ? `<img class="gq-hd" src="assets/drippy-${MOOD[i]}.webp" alt="" width="640" height="636" loading="lazy" decoding="async">` : i === 2 ? DRI('gq-dr') : '';
  const gq = m => `<div class="gq${m === 'b' ? ' gq-b' : m === 'pp' ? ' gq-pp' : m === 'dr' ? ' gq-hst' : ''}">${Q.map((q, i) => `<div class="gq-i st-${col(i)}${i ? '' : ' open'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="gq-a${i}" id="gq-q${i}"><i class="gx-dot" aria-hidden="true"></i><span>${q[0]}</span><i class="gq-pm" aria-hidden="true"></i></button></h3><div class="gq-a" id="gq-a${i}" role="region" aria-labelledby="gq-q${i}"><div><div class="${m === 'b' ? 'gq-txt' : 'gq-card'}">${gqIn(m, i)}<p>${q[1]}</p>${i === N7 - 1 ? CTA : ''}</div></div></div></div>`).join('')}</div>`;
  const wireGq = () => box.querySelectorAll('.gq-i button').forEach(b => b.addEventListener('click', () => {
    const it = b.closest('.gq-i'), on = !it.classList.contains('open'); it.classList.toggle('open', on); b.setAttribute('aria-expanded', String(on));
  }));
  /* Phones (F15 to F18): the answer shows up right where you tap.
     pm=w Wallet: the questions are stacked colour cards (like Apple Wallet) and the one you tap opens in place, its 3D prop popping out.
     pm=s Sheet: the frosted list stays, and tapping a question slides its colour card up from the bottom (like Cash App's sheets). */
  let pm = (/[?&]pm=([ws])/.exec(location.search) || [0, 'w'])[1];
  const wst = m => `<div class="wst${m === 'dr' ? ' wst-hst' : ''}">${Q.map((q, i) => `<div class="wst-c st-${col(i)}${i === 2 && m !== 'dr' ? ' dr' : ''}${i ? '' : ' open'}"><div class="wst-bg" aria-hidden="true"></div>${m === 'dr' ? `<img class="wst-hd" src="assets/drippy-${MOOD[i]}-240.webp" alt="" width="240" height="239" decoding="async">` : i === 2 ? '<img class="pp pp-dr" src="assets/drippy-smug-240.webp" alt="" width="240" height="239" decoding="async">' : ''}<h3><button type="button" aria-expanded="${!i}" aria-controls="wst-a${i}" id="wst-q${i}"><i class="gx-dot" aria-hidden="true"></i><span>${q[0]}</span><i class="gq-pm" aria-hidden="true"></i></button></h3><div class="wst-a" id="wst-a${i}" role="region" aria-labelledby="wst-q${i}"><div><div class="wst-in"><p>${q[1]}</p>${i === N7 - 1 ? CTA : ''}</div></div></div></div>`).join('')}</div>`;
  const wireWst = () => {
    const w = box.querySelector('.wst'), cs = [...w.querySelectorAll('.wst-c')];
    w.addEventListener('touchstart', () => {}, { passive: true }); /* lets iPhone Safari show the pressed state */
    /* no scrolling: the page stays where you left it. The answer opens at once and the cards that moved glide from where they
       were, as compositor-only transform animations (Web Animations), so the phone never re-lays-out mid-animation */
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
  const sheet = card => { const d = document.createElement('div'); d.className = 'sh pal-skyred'; d.hidden = true;
    d.innerHTML = `<div class="sh-bd"></div><div class="sh-p" role="dialog" aria-modal="true" aria-label="Answer"><span class="sh-gr" aria-hidden="true"></span><button class="sh-x" type="button" aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>${card()}</div>`;
    document.body.appendChild(d); };
  const GX = { 13: [card13, 'a'], 14: [card14, 'b'], 15: [card15, 'a'], 16: [card16, 'pp'], 17: [card17, 'dr'], 18: [card18, 'pp'] };
  const gx = l => { const [card, m] = GX[l];
    if (narrow.matches && l < 15) { box.innerHTML = gq(m); wireGq(); return; }
    if (narrow.matches && pm === 'w') { box.innerHTML = wst(m); wireWst(); return; }
    if (narrow.matches) { box.innerHTML = `<div class="gx gx${l} gx-sh">${glist()}</div>`; sheet(card); wireGx(); return; }
    { box.innerHTML = `<div class="gx gx${l}">${glist()}${card()}</div>`; wireGx(); } };
  const R = {
    0() { box.innerHTML = acc(); wireAcc(); },
    11() { box.innerHTML = cacc(); wireCacc(); },
    12() { if (narrow.matches) { box.innerHTML = cacc(); wireCacc(); } else { box.innerHTML = md(); wireMd(); } },
    13() { gx(13); }, 14() { gx(14); }, 15() { gx(15); }, 16() { gx(16); }, 17() { gx(17); }, 18() { gx(18); }
  };
  const set = l => { fstop(); fstop = () => {}; sec.dataset.lay = l; R[l](); };
  const ql = /[?&]faq=(\d+)/.exec(location.search);
  set(ql ? +ql[1] : +(sec.dataset.lay || 0));
  if (narrow.addEventListener) narrow.addEventListener('change', () => set(+sec.dataset.lay));
  if (/[?&]r8\b/.test(location.search)) {
    const bar = document.createElement('div'); bar.className = 'drsw';
    const E = narrow.matches ? [['15w', 'P1 Wallet'], ['15s', 'P2 Sheet'], ['17w', 'Wallet + Drippy faces'], ['17s', 'Sheet + Drippy faces']] : [[13, 'F13'], [15, 'F15 Stack'], [16, 'F16 Pop-outs'], [17, 'F17 Drippy hosts'], [18, 'F18 3D tilt']];
    bar.innerHTML = E.map(([i, n]) => `<button type="button" data-l="${i}">${n}</button>`).join('');
    document.body.appendChild(bar);
    const mark = () => bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === sec.dataset.lay || b.dataset.l === sec.dataset.lay + pm));
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const m = /^(\d+)([ws]?)$/.exec(b.dataset.l); if (m[2]) pm = m[2]; set(+m[1]); mark(); sec.scrollIntoView({ block: 'start' }); });
    mark();
  }
})();
