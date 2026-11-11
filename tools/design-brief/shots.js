// Screenshots of the current homepage for the Claude Design brief.
// Run from the repo root with the local server up (see tools/site-qa/README.md):
//   node tools/design-brief/shots.js
// Output: .scratch/brief/shots/ (never committed). Reads the sections and the
// three-dot menu's options from the page, so it follows whatever v12 holds now.
const { chromium } = require('playwright');
const OUT = '.scratch/brief/shots';
const BASE = 'http://localhost:8765/';
const jpg = { type: 'jpeg', quality: 74 };
const desk = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

async function open(b, vp, ver = 'v12') {
  const p = await (await b.newContext(vp)).newPage();
  await p.goto(`${BASE}${ver}/standalone.html`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  return p;
}
const scrollTo = (p, y) => p.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), y);
const topOf = (p, sel) => p.evaluate(s => document.querySelector(s).getBoundingClientRect().top + window.scrollY, sel);
const goTo = async (p, sel, off = 8) => scrollTo(p, Math.max(0, (await topOf(p, sel)) - off));
const heroAt = async (p, f) => {   // f = how far through the pinned hero, 0 to 1
  const [h, vh] = await p.evaluate(() => [document.getElementById('hero').offsetHeight, innerHeight]);
  await scrollTo(p, Math.round((h - vh) * f));
};
async function pick(p, sel) { await p.click('#cbtn'); await p.waitForTimeout(250); await p.click(sel); await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
const shot = (p, name) => p.screenshot({ path: `${OUT}/${name}.jpg`, ...jpg });

(async () => {
  const b = await chromium.launch();

  // 1. Every section, desktop and phone, in the default look
  for (const [tag, vp] of [['d', desk], ['m', phone]]) {
    const p = await open(b, vp);
    const ids = await p.evaluate(() => [...document.querySelectorAll('main > section[id]')].map(s => s.id));
    for (const [i, id] of [...ids, 'foot'].entries()) {
      await goTo(p, id === 'foot' ? '.foot' : `#${id}`, id === 'hero' ? 0 : 8);
      await p.waitForTimeout(id === 'hero' ? 700 : 1800);
      await shot(p, `${tag}-${String(i).padStart(2, '0')}-${id}`);
    }
    await p.context().close();
  }

  // 2. The hero as you scroll: the headline fades into the first hangout
  {
    const p = await open(b, desk);
    for (const f of [0.12, 0.24, 0.4]) { await heroAt(p, f); await p.waitForTimeout(900); await shot(p, `hero-scroll-${Math.round(f * 100)}`); }
    // 3. Drippy mid-conversation: options, the booking, a money question
    try {
      await goTo(p, '#drippy'); await p.waitForTimeout(500);
      await p.click('.asks button[data-k="0"]'); await p.waitForTimeout(2200); await shot(p, 'demo-drippy-options');
      await p.click('#log .opt[data-i="0"]'); await p.waitForTimeout(1500); await p.click('#log .cfm .yes'); await p.waitForTimeout(2600);
      await shot(p, 'demo-drippy-booked');
      await p.click('.asks button[data-k="1"]'); await p.waitForTimeout(2400); await shot(p, 'demo-drippy-food');
    } catch (e) { console.log('drippy demo skipped:', e.message.split('\n')[0]); }
    await p.context().close();
  }

  // 4. Every colourway: the hero (it wears the colourway's colour) and How a pool works
  {
    const p = await open(b, desk);
    const pals = await p.$$eval('#rbar [data-pal]', bs => bs.map(x => [x.dataset.pal, x.textContent.trim()]));
    require('fs').writeFileSync(`${OUT}/palettes.json`, JSON.stringify(pals));
    for (const [k] of pals) {
      await pick(p, `#rbar [data-pal="${k}"]`);
      await scrollTo(p, 0); await p.waitForTimeout(900); await shot(p, `pal-${k}-hero`);
      await goTo(p, '#how'); await p.waitForTimeout(1500); await shot(p, `pal-${k}-how`);
    }
    await pick(p, `#rbar [data-pal="${pals[0][0]}"]`);
    // 5. Three section edges: Fade (the default), Drips and Waves, at the seam above How
    for (const k of ['blend', 'drips', 'waves']) {
      await pick(p, `#rbar [data-bgopt="${k}"]`);
      await goTo(p, '#how', 260); await p.waitForTimeout(2200); await shot(p, `bg-${k}`);
    }
    await pick(p, '#rbar [data-bgopt="blend"]');
    // 6. The eight Drippy characters in one grid
    await p.evaluate(() => {
      const R = window.DRIPPY, d = document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#FFC9E3;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;padding:48px;font:600 22px Figtree,sans-serif;color:#172B47;align-items:center;justify-items:center';
      d.innerHTML = R.list.map(c => `<figure style="margin:0;text-align:center"><div style="width:200px;height:200px">${R.svg(c.k)}</div><figcaption>${c.k} · ${c.name}</figcaption></figure>`).join('');
      document.body.appendChild(d);
      d.querySelectorAll('svg').forEach(s => { s.style.width = '100%'; s.style.height = '100%'; });
    });
    await p.waitForTimeout(400); await shot(p, 'drippy-characters');
    await p.context().close();
  }

  // 7. v14's hero, which he liked: the pool fills, then floods into the next chapter
  {
    const p = await open(b, desk, 'v14');
    for (const f of [0, 0.3, 0.55, 0.8]) { await heroAt(p, f); await p.waitForTimeout(1200); await shot(p, `v14-hero-${Math.round(f * 100)}`); }
    await p.context().close();
  }
  await b.close();
  console.log('done');
})();
