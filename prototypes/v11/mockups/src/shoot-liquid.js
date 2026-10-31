// Shoots the round-2 board: the real v11 page with each drip or liquid option from liquid-options.js laid over it.
// Run with the prototypes folder served on :8765:  node shoot-liquid.js <out dir> [letters]
const { chromium } = require('playwright');
const O = require('./liquid-options.js');
const out = process.argv[2], only = process.argv[3];
const PINKS = O.PINKS;

async function prep(p, k, o, overview) {
  await p.goto('http://localhost:8765/v11/standalone.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)) } scrollTo({ top: 0, behavior: 'instant' }) });
  await p.addStyleTag({ content: o.css + '\n.js .rv{opacity:1!important;transform:none!important}' + (overview ? '\n.hero,.nav{display:none!important}body::before{display:none!important}' : '') });
  await p.evaluate(([k, o, PINKS]) => {
    let seed = 7 + k.charCodeAt(0) * 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, R = (a, b) => a + (b - a) * rnd();
    const secs = [...document.querySelectorAll('main>section')].filter(s => s.offsetHeight);
    const W = document.documentElement.clientWidth, phone = W < 500, NS = 'http://www.w3.org/2000/svg';
    const colourOf = s => s.classList.contains('hero') ? PINKS['.hero .stage'] : ([...s.classList].map(c => PINKS['.' + c]).find(Boolean) || null);
    const keep = [...document.querySelectorAll('h1,h2,h3,p,li,a,button,input,.btn,.ui,.agent,.ph,.rc,.rackp,.panel,.imgs,.life,#ccore,details,.whirl')]
      .map(e => e.getBoundingClientRect()).filter(r => r.width && r.height).map(r => ({ l: r.left - 30, r: r.right + 30, t: r.top + scrollY - 30, b: r.bottom + scrollY + 30 }));
    const clear = (x, y, s) => !keep.some(q => x + s / 2 > q.l && x - s / 2 < q.r && y + s / 2 > q.t && y - s / 2 < q.b);
    const host = s => s.classList.contains('hero') ? s.querySelector('.stage') : s;
    const layer = (s, cls) => { const d = document.createElement('div'); d.className = 'lq ' + cls; d.setAttribute('aria-hidden', 'true'); host(s).prepend(d); return d };
    // edges: the section above runs down into this one, as drips or as a water line
    if (o.edge) secs.forEach((s, i) => {
      if (i === 0) return; const prev = colourOf(secs[i - 1]), cur = colourOf(s); if (!prev || prev === cur) return;
      const svg = document.createElementNS(NS, 'svg'), H = o.edge === 'drip' ? 110 : 44; svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.classList.add('lq'); svg.style.cssText = 'left:0;top:0'; svg.setAttribute('aria-hidden', 'true');
      let d;
      if (o.edge === 'drip') {
        const band = 6; d = `M0 0H${W}V${band}`; const n = Math.round(W / (phone ? 90 : 150)); const xs = [];
        for (let j = 0; j < n; j++) xs.push((j + .5) / n * W + R(-.3, .3) * W / n);
        xs.sort((a, b) => b - a).forEach(x => {
          const w = R(phone ? 10 : 14, phone ? 22 : 34), L = rnd() < .2 ? R(55, 95) : R(14, 42), f = w * .45, r = w / 2;
          d += `H${x + r + f}Q${x + r} ${band} ${x + r} ${band + f}V${band + L - r}A${r} ${r} 0 0 1 ${x - r} ${band + L - r}V${band + f}Q${x - r} ${band} ${x - r - f} ${band}`;
        });
        d += 'H0Z';
      } else {
        const ph = R(0, 6), ph2 = R(0, 6); d = `M0 0H${W}`; for (let x = W; x >= 0; x -= 8) d += `L${x} ${(16 + 11 * Math.sin(x / W * Math.PI * 2 * (phone ? 1.4 : 2.3) + ph) + 5 * Math.sin(x / 83 + ph2)).toFixed(1)}`; d += 'Z';
      }
      const path = document.createElementNS(NS, 'path'); path.setAttribute('d', d); path.setAttribute('fill', prev); svg.appendChild(path); host(s).prepend(svg);
    });
    if (o.layer === 'caustics') [document.querySelector('.hero .stage'), ...secs.filter(s => !s.classList.contains('hero'))].forEach(h => { const d = document.createElement('div'); d.className = 'lq caustic'; d.setAttribute('aria-hidden', 'true'); d.style.backgroundPosition = `${R(0, 400)}px ${R(0, 400)}px`; h.prepend(d) });
    if (o.layer === 'blobs') secs.forEach(s => {
      const H = host(s).offsetHeight, cols = ['#FFB3D6', '#FFC4A8', '#FFE29A', '#FFA9CC', '#FFCFE4'];
      for (let j = 0; j < (phone ? 2 : 3); j++) { const d = layer(s, 'blob'), sz = R(phone ? 220 : 340, phone ? 340 : 620); const x = rnd() < .5 ? R(-.15, .25) : R(.75, 1.15);
        d.style.cssText = `width:${sz}px;height:${sz * R(.7, 1.1)}px;left:${x * W - sz / 2}px;top:${R(0, 1) * H - sz / 2}px;background:${cols[Math.floor(rnd() * cols.length)]}` }
    });
    if (o.layer === 'ripples') secs.forEach(s => {
      const H = host(s).offsetHeight, top0 = host(s).getBoundingClientRect().top + scrollY;
      for (let j = 0, placed = 0; j < 30 && placed < (phone ? 1 : 2); j++) {
        const r0 = phone ? R(50, 80) : R(80, 150), x = R(.02, .98) * W, y = R(.1, .9) * H; if (!phone && !clear(x, top0 + y, r0 * 2)) continue; placed++;
        const svg = document.createElementNS(NS, 'svg'), w = r0 * 2.4; svg.setAttribute('width', w); svg.setAttribute('height', w * .6); svg.setAttribute('viewBox', `${-w / 2} ${-w * .3} ${w} ${w * .6}`); svg.classList.add('lq'); svg.style.cssText = `left:${x - w / 2}px;top:${y - w * .3}px`;
        [1, .78, .56, .34].forEach((f, q) => { const e = document.createElementNS(NS, 'ellipse'); e.setAttribute('rx', r0 * f); e.setAttribute('ry', r0 * f * .42); e.setAttribute('fill', 'none'); e.setAttribute('stroke', '#fff'); e.setAttribute('stroke-width', 3 - q * .5); e.setAttribute('opacity', (.25 + q * .15).toFixed(2)); svg.appendChild(e) });
        host(s).prepend(svg);
      }
    });
    if (o.layer === 'drops') secs.forEach(s => {
      const H = host(s).offsetHeight, top0 = host(s).getBoundingClientRect().top + scrollY, d = layer(s, ''); d.style.inset = '0';
      for (let j = 0, placed = 0; j < 60 && placed < (phone ? 3 : 6); j++) {
        const sz = phone ? R(18, 30) : R(24, 58), x = phone ? (rnd() < .5 ? R(.02, .08) : R(.92, .98)) * W : R(.02, .98) * W, y = R(.05, .95) * H;
        if (!phone && !clear(x, top0 + y, sz)) continue; placed++;
        const im = document.createElement('img'); im.src = `mockups/fx/drop${1 + Math.floor(rnd() * 4)}.webp`; im.alt = '';
        im.style.cssText = `left:${x}px;top:${y}px;width:${sz}px;transform:translate(-50%,-50%) rotate(${R(-25, 25)}deg);opacity:${R(.55, .9).toFixed(2)};filter:blur(${rnd() < .35 ? R(1.5, 4) : 0}px)`; d.appendChild(im);
      }
    });
  }, [k, o, PINKS]);
  await p.evaluate(() => Promise.all([...document.querySelectorAll('.lq img')].map(i => i.decode().catch(() => { }))));
  await p.waitForTimeout(700);
}

(async () => {
  const b = await chromium.launch();
  for (const [k, o] of Object.entries(O)) {
    if (k === 'PINKS' || (only && !only.includes(k))) continue;
    for (const vp of [{ w: 1440, h: 900, t: 'd' }, { w: 390, h: 844, t: 'm' }]) {
      const ctx = await b.newContext(vp.t === 'm' ? { viewport: { width: vp.w, height: vp.h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: vp.w, height: vp.h } });
      const p = await ctx.newPage(); await prep(p, k, o);
      const shots = vp.t === 'd' ? [['features', -450], ['hero', 0], ['drippy', -450], ['groups', -450], ['card', 60], ['faq', -450], ['join', -450]] : [['hero', 0], ['features', -380], ['drippy', -380], ['card', 0]];
      for (const [id, off] of shots) {
        await p.evaluate(([id, off]) => { const el = document.getElementById(id); scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: 'instant' }) }, [id, off]);
        await p.waitForTimeout(id === 'hero' ? 900 : 350);
        await p.screenshot({ path: `${out}/${k}-${vp.t}-${id}${off < 0 ? '-seam' : ''}.png` });
      }
      await ctx.close();
    }
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
    await prep(p, k, o, true); await p.screenshot({ path: `${out}/${k}-full.png`, fullPage: true }); await ctx.close();
    console.log('done', k);
  }
  await b.close();
})();
