// Shoots the mockup board: the real v11 page with each background option from options.js laid over it.
// Run with the prototypes folder served on :8765:  node shoot.js <out dir> [letters]
const { chromium } = require('playwright');
const O = require('./options.js');
const out = process.argv[2], only = process.argv[3];
const FX = ['coin', 'coin2', 'bill', 'coin', 'drop1', 'coin2', 'bill', 'drop2', 'drop3'];

async function prep(p, k, o, overview) {
  await p.goto('http://localhost:8765/v11/standalone.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  // load every lazy image and fire every entrance, then go back to the top
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)) } scrollTo({ top: 0, behavior: 'instant' }) });
  await p.addStyleTag({ content: o.css + '\n.js .rv{opacity:1!important;transform:none!important}' + (overview ? '\n.hero,.nav{display:none!important}body::before{display:none!important}' : '') });
  await p.evaluate(([k, o, FX]) => {
    let seed = 11 + k.charCodeAt(0); const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, R = (a, b) => a + (b - a) * rnd();
    const hosts = [document.querySelector('.hero .stage'), ...document.querySelectorAll('main>section:not(.hero)')].filter(h => h.offsetHeight);
    const W = document.documentElement.clientWidth, phone = W < 500;
    // everything a coin must stay clear of: words, controls, app slices and pictures, plus 40px
    const keep = [...document.querySelectorAll('h1,h2,h3,p,li,a,button,input,select,.btn,.ui,.agent,.ph,.rc,.rackp,.panel,.imgs,.life,#ccore,details')]
      .map(e => e.getBoundingClientRect()).filter(r => r.width && r.height).map(r => ({ l: r.left - 40, r: r.right + 40, t: r.top + scrollY - 40, b: r.bottom + scrollY + 40 }));
    const clear = (x, y, s) => !keep.some(q => x + s / 2 > q.l && x - s / 2 < q.r && y + s / 2 > q.t && y - s / 2 < q.b);
    const coin = (fx, W, top0, H) => {
      for (let tries = 0; tries < 60; tries++) {
        const near = !phone && rnd() < .3, f = FX[Math.floor(rnd() * FX.length)], isDrop = f.startsWith('drop');
        const size = phone ? R(44, 70) : (near ? R(150, 220) : R(60, 140)) * (isDrop ? .55 : 1);
        const x = phone ? (rnd() < .5 ? R(-.02, .06) : R(.94, 1.02)) * W : R(-.04, 1.04) * W, y = R(.04, .96) * H;
        if (!phone && !clear(x, top0 + y, size)) continue;
        const im = document.createElement('img'); im.src = `mockups/fx/${f}.webp`; im.alt = '';
        im.style.cssText = `left:${x}px;top:${y}px;width:${size}px;transform:translate(-50%,-50%) rotate(${R(-50, 50)}deg) scaleX(${rnd() < .5 ? -1 : 1});filter:blur(${near ? R(o.fx.blur[1] * .7, o.fx.blur[1]) : R(o.fx.blur[0] * .5, o.fx.blur[0] * 1.5)}px);opacity:${near ? .28 : R(o.fx.op[0], o.fx.op[1])}`;
        fx.appendChild(im); return;
      }
    };
    if (o.fx && o.fx.page) {
      // one layer for the whole page, so coins drift across section edges instead of being cut at them
      const fx = document.createElement('div'); fx.className = 'bgfx page'; fx.setAttribute('aria-hidden', 'true');
      const H = document.querySelector('main').offsetHeight; fx.style.height = H + 'px';
      for (let i = 0, n = Math.round(o.fx.n * H / 900); i < n; i++) coin(fx, W, 0, H);
      document.body.prepend(fx);
    } else if (o.fx) hosts.forEach(h => {
      // one layer per section: the coins are cut where the colour changes
      const fx = document.createElement('div'); fx.className = 'bgfx'; fx.setAttribute('aria-hidden', 'true');
      const H = h.offsetHeight, top0 = h.getBoundingClientRect().top + scrollY;
      for (let i = 0, n = Math.max(3, Math.round(o.fx.n * H / 900)); i < n; i++) coin(fx, h.offsetWidth, top0, H);
      h.prepend(fx);
    });
    if (o.rings) hosts.forEach((h, si) => {
      if (h.offsetHeight < 600 || h.closest('.hero')) return;
      const fx = document.createElement('div'); fx.className = 'bgfx'; fx.setAttribute('aria-hidden', 'true');
      const r0 = phone ? 120 : 230, band = phone ? 20 : 36, cols = ['#27BDF8', '#FF52B9', '#4FBF63', '#FFFFFF'];
      const right = si % 2;
      const rings = cols.map((c, i) => `<circle cx="0" cy="0" r="${r0 - i * band}" fill="${c}"/>`).join('') + `<circle cx="0" cy="0" r="${r0 - 4 * band}" fill="var(--mk-ground)"/>`;
      fx.innerHTML = `<svg width="${r0 * 2}" height="${r0 * 2}" viewBox="${-r0} ${-r0} ${r0 * 2} ${r0 * 2}" style="${right ? 'right' : 'left'}:${-r0}px;bottom:${-r0}px">${rings}</svg>`;
      h.prepend(fx);
    });
  }, [k, o, FX]);
  await p.evaluate(() => Promise.all([...document.querySelectorAll('.bgfx img')].map(i => i.decode().catch(() => { }))));
  await p.waitForTimeout(700);
}

(async () => {
  const b = await chromium.launch();
  for (const [k, o] of Object.entries(O)) {
    if (only && !only.includes(k)) continue;
    for (const vp of [{ w: 1440, h: 900, t: 'd' }, { w: 390, h: 844, t: 'm' }]) {
      const ctx = await b.newContext(vp.t === 'm' ? { viewport: { width: vp.w, height: vp.h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: vp.w, height: vp.h } });
      const p = await ctx.newPage(); await prep(p, k, o);
      const shots = vp.t === 'd' ? [['how', -450], ['hero', 0], ['features', 140], ['drippy', 60], ['crews', -450], ['why', 100], ['join', -450]] : [['hero', 0], ['how', -420], ['drippy', 300], ['card', 0]];
      for (const [id, off] of shots) {
        await p.evaluate(([id, off]) => { const el = document.getElementById(id); scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: 'instant' }) }, [id, off]);
        await p.waitForTimeout(id === 'hero' ? 900 : 350);
        await p.screenshot({ path: `${out}/${k}-${vp.t}-${id}${off < 0 ? '-seam' : ''}.png` });
      }
      await ctx.close();
    }
    // the whole page under the hero, for the overview strip
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
    await prep(p, k, o, true); await p.screenshot({ path: `${out}/${k}-full.png`, fullPage: true }); await ctx.close();
    console.log('done', k);
  }
  await b.close();
})();
