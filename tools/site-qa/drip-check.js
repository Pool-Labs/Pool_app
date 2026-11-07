// Every section's first content must sit below the liquid edge (its drips and falling drops stay inside it), in every palette.
// Run with the local server up:  node tools/site-qa/drip-check.js
const { chromium } = require('playwright');
const VER = process.env.VER || 'v12', U = process.env.URL || `http://localhost:8765/${VER}/index.html`;
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [t, o] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }]]) {
    const c = await b.newContext(o), p = await c.newPage(); await p.goto(U, { waitUntil: 'networkidle' });
    for (const v of (process.env.PALS || 'pink,navy,blocks,mint,sky,lilac,sand,butter,midnight,ocean').split(',')) {
      await p.evaluate(([k, v]) => localStorage.setItem(k, v), [`pool-${VER}-pal`, v]); await p.reload({ waitUntil: 'networkidle' }); await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const out = [];
        document.querySelectorAll('main>.sec').forEach(s => {
          const e = s.querySelector(':scope>.dedge'); if (!e || getComputedStyle(e).display === 'none') return;
          const f = s.querySelector('h2,h3,.lede,.head,.txt,.center,.panel,.rackp,.wrap>*:not(.fx)'); if (!f) return;
          const top = f.getBoundingClientRect().top - s.getBoundingClientRect().top, edge = e.getBoundingClientRect().bottom - s.getBoundingClientRect().top;
          if (top < edge + 4) out.push(s.id + ':' + Math.round(top) + '<' + Math.round(edge));
        }); return out;
      });
      if (r.length) bad++; console.log(t, v.padEnd(9), r.length ? 'TOO CLOSE: ' + r.join(' ') : 'clear');
    }
    await p.evaluate(k => localStorage.removeItem(k), `pool-${VER}-pal`); await c.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
