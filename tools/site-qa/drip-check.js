// Every section's first content must sit below the drips and their falling drops, in every palette.
// Run with the local server up:  node tools/site-qa/drip-check.js
const { chromium } = require('playwright');
const U = process.env.URL || 'http://localhost:8765/v12/index.html';
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [t, o] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }]]) {
    const c = await b.newContext(o), p = await c.newPage(); await p.goto(U, { waitUntil: 'networkidle' });
    for (const v of ['pink', 'navy', 'blocks', 'hot', 'hotblocks', 'pop', 'party']) {
      await p.evaluate(v => localStorage.setItem('pool-v12-pal', v), v); await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const mob = innerWidth < 760, maxDrip = (mob ? 68 : 96) * (97 / 120) * 1.06, maxFall = mob ? 40 * .667 : 40, out = [];
        document.querySelectorAll('main>.sec').forEach(s => {
          const cs = getComputedStyle(s, '::before'); if (cs.display === 'none' || cs.content === 'none' || cs.content === 'normal') return;
          const f = s.querySelector('h2,h3,.lede,.head,.txt,.center,.panel,.rackp,.wrap>*:not(.fx)'); if (!f) return;
          const top = f.getBoundingClientRect().top - s.getBoundingClientRect().top; if (top < maxDrip + maxFall + 6) out.push(s.id + ':' + Math.round(top));
        }); return out;
      });
      if (r.length) bad++; console.log(t, v.padEnd(9), r.length ? 'TOO CLOSE: ' + r.join(' ') : 'clear');
    }
    await p.evaluate(() => localStorage.removeItem('pool-v12-pal')); await c.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
