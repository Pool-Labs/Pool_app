const { chromium } = require('playwright');
const O = require('./options.js');
const out = process.argv[2], only = process.argv[3];
const FX = ['coin', 'coin2', 'bill', 'coin', 'drop1', 'coin2', 'bill', 'drop2', 'drop3'];
async function prep(p, k, o) {
  await p.goto('http://localhost:8765/v11/standalone.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  // load every lazy image, show every entrance, then go back to the top
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)) } scrollTo({ top: 0, behavior: 'instant' }) });
  await p.addStyleTag({ content: o.css + '\n.js .rv{opacity:1!important;transform:none!important}' });
  await p.evaluate(([k, o, FX]) => {
    let seed = 11 + k.charCodeAt(0); const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, R = (a, b) => a + (b - a) * rnd();
    const hosts = [document.querySelector('.hero .stage'), ...document.querySelectorAll('main>section:not(.hero)')];
    if (o.fx && o.fx.per) hosts.forEach(h => {
      // one layer per section: the coins are cut where the colour changes, like looking through separate windows
      const fx = document.createElement('div'); fx.className = 'bgfx'; fx.setAttribute('aria-hidden', 'true');
      const W = h.offsetWidth, H = h.offsetHeight, n = Math.max(3, Math.round(o.fx.n * H / 900));
      for (let i = 0; i < n; i++) {
        const near = rnd() < .3, f = FX[Math.floor(rnd() * FX.length)], isDrop = f.startsWith('drop');
        const size = (near ? R(180, 320) : R(60, 150)) * (isDrop ? .55 : 1) * (W < 500 ? .55 : 1);
        const im = document.createElement('img'); im.src = `mockups/fx/${f}.webp`;
        let x = R(-.06, 1.04); if (x > .28 && x < .72 && rnd() < .8) x = x < .5 ? R(-.06, .2) : R(.8, 1.04);
        im.style.cssText = `left:${x * W}px;top:${R(.05, .95) * H}px;width:${size}px;transform:translate(-50%,-50%) rotate(${R(-50, 50)}deg) scaleX(${rnd() < .5 ? -1 : 1});filter:blur(${near ? R(o.fx.blur[1] * .7, o.fx.blur[1]) : R(o.fx.blur[0] * .5, o.fx.blur[0] * 1.6)}px);opacity:${near ? o.fx.op[0] + .08 : R(o.fx.op[0], o.fx.op[1])}`;
        fx.appendChild(im);
      }
      h.prepend(fx);
    });
    else if (o.fx) {
      // one layer for the whole page, so coins drift across section edges instead of being cut at them
      const fx = document.createElement('div'); fx.className = 'bgfx page'; fx.setAttribute('aria-hidden', 'true');
      const W = document.documentElement.clientWidth, H = document.querySelector('main').offsetHeight, n = Math.round(o.fx.n * H / 900);
      fx.style.height = H + 'px';
      for (let i = 0; i < n; i++) {
        const near = rnd() < .3, f = FX[Math.floor(rnd() * FX.length)], isDrop = f.startsWith('drop');
        const size = (near ? R(180, 320) : R(60, 150)) * (isDrop ? .55 : 1) * (W < 500 ? .55 : 1);
        const im = document.createElement('img'); im.src = `mockups/fx/${f}.webp`;
        let x = R(-.06, 1.04); if (x > .28 && x < .72 && rnd() < .8) x = x < .5 ? R(-.06, .2) : R(.8, 1.04);
        im.style.cssText = `left:${x * W}px;top:${R(0, 1) * H}px;width:${size}px;transform:translate(-50%,-50%) rotate(${R(-50, 50)}deg) scaleX(${rnd() < .5 ? -1 : 1});filter:blur(${near ? R(o.fx.blur[1] * .7, o.fx.blur[1]) : R(o.fx.blur[0] * .5, o.fx.blur[0] * 1.6)}px);opacity:${near ? o.fx.op[0] + .08 : R(o.fx.op[0], o.fx.op[1])}`;
        fx.appendChild(im);
      }
      document.body.prepend(fx);
    }
    if (o.rings) hosts.forEach((h, si) => {
      const fx = document.createElement('div'); fx.className = 'bgfx'; fx.setAttribute('aria-hidden', 'true');
      const W = h.offsetWidth, H = h.offsetHeight, mob = W < 500, band = mob ? 20 : 34, cols = ['#27BDF8', '#FFD83A', '#FF52B9', '#4FBF63'];
      const corner = [[1, 1], [0, 1]][si % 2], r0 = mob ? 120 : 210;
      const rings = cols.map((c, i) => `<circle cx="0" cy="0" r="${r0 - i * band}" fill="${c}"/>`).join('') + `<circle cx="0" cy="0" r="${r0 - 4 * band}" fill="var(--mk-ground)"/>`;
      const svg = `<svg width="${r0 * 2}" height="${r0 * 2}" viewBox="${-r0} ${-r0} ${r0 * 2} ${r0 * 2}" style="${corner[0] ? 'right' : 'left'}:${-r0}px;${corner[1] ? 'bottom' : 'top'}:${-r0}px">${rings}</svg>`;
      fx.innerHTML = svg; h.prepend(fx);
    });
    document.querySelectorAll('.bgfx img').forEach(i => i.decode && i.decode().catch(() => { }));
  }, [k, o, FX]);
  await p.waitForTimeout(900);
}
(async () => {
  const b = await chromium.launch();
  for (const [k, o] of Object.entries(O)) {
    if (only && !only.includes(k)) continue;
    for (const vp of [{ w: 1440, h: 900, t: 'd' }, { w: 390, h: 844, t: 'm' }]) {
      const ctx = await b.newContext(vp.t === 'm' ? { viewport: { width: vp.w, height: vp.h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: vp.w, height: vp.h } });
      const p = await ctx.newPage(); await prep(p, k, o);
      const shots = vp.t === 'd' ? [['hero', 0], ['how', -450], ['drippy', 60], ['crews', -450], ['card', 60], ['join', -450]] : [['hero', 0], ['how', -420], ['card', 0]];
      for (const [id, off] of shots) {
        await p.evaluate(([id, off]) => { const el = document.getElementById(id); scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: 'instant' }) }, [id, off]);
        await p.waitForTimeout(id === 'hero' ? 900 : 350);
        await p.screenshot({ path: `${out}/${k}-${vp.t}-${id}${off < 0 ? '-seam' : ''}.png` });
      }
      // the seam between two sections shows the rhythm best
      await ctx.close();
    }
    console.log('done', k);
  }
  await b.close();
})();
