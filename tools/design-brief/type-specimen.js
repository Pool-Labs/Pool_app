// A type specimen for the Claude Design brief: the faces on the page now, plus
// candidates grouped by the founder's two type references (the 70s sign and the
// bubbly POOL wordmark). All are Google Fonts, free for the web.
//   node tools/design-brief/type-specimen.js   ->  .scratch/brief/shots/type-specimen.jpg
const { chromium } = require('playwright');
const OUT = '.scratch/brief/shots/type-specimen.jpg';

// [family as Google names it, css2 axis spec ('' for none), weight, extra CSS, note]
const GROUPS = [
  ['On the page now (Option 0)', [
    ['Fraunces', ':opsz,wght,SOFT,WONK@9..144,900,100,1', 900, "font-variation-settings:'SOFT' 100,'WONK' 1", 'the hero headline'],
    ['Titan One', '', 400, '', 'every other heading'],
  ]],
  ['Like the 70s sign: soft, swashy serifs', [
    ['Shrikhand', '', 400, '', 'swashy, 70s'],
    ['Abril Fatface', '', 400, '', 'fat, high contrast'],
    ['Young Serif', '', 400, '', 'heavy, soft serif'],
  ]],
  ['Like the POOL wordmark: bubbly and rounded', [
    ['Modak', '', 400, '', 'he liked it in October'],
    ['Bagel Fat One', '', 400, '', 'he found it iffy'],
    ['Lilita One', '', 400, '', ''],
    ['Chewy', '', 400, '', ''],
    ['Fredoka', ':wght@700', 700, '', 'rounded, also works small'],
    ['Baloo 2', ':wght@800', 800, '', ''],
    ['Rubik Bubbles', '', 400, '', 'literal bubbles'],
  ]],
  ['Liquid', [
    ['Rubik Puddles', '', 400, '', 'puddle letters'],
    ['Rubik Wet Paint', '', 400, '', 'drips; close to the doodle fonts he dropped'],
  ]],
  ['Loud, with Wrapped energy', [
    ['Unbounded', ':wght@800', 800, '', ''],
    ['Bricolage Grotesque', ':opsz,wght@12..96,800', 800, '', ''],
    ['Syne', ':wght@800', 800, '', ''],
    ['Dela Gothic One', '', 400, '', ''],
    ['Climate Crisis', '', 400, '', ''],
    ['Righteous', '', 400, '', 'retro'],
  ]],
];

const links = ['Figtree:wght@400;600;700', ...GROUPS.flatMap(([, fs]) => fs.map(([f, ax]) => f.replace(/ /g, '+') + ax))]
  .map(f => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${f}&display=block">`).join('');
const card = ([f, , w, extra, note]) => `<div class="c"><div class="n">${f}${note ? ` <span>· ${note}</span>` : ''}</div>
  <div class="w" style="font-family:'${f}';font-weight:${w};${extra}">Pool</div>
  <div class="h" style="font-family:'${f}';font-weight:${w};${extra}">Your life is social. Now your money is too.</div>
  <div class="m" style="font-family:'${f}';font-weight:${w};${extra}">$240 · Friday dinners</div></div>`;
const html = `<!doctype html><html><head><meta charset="utf-8">${links}<style>
body{margin:0;background:#FFC9E3;color:#172B47;font-family:Figtree,sans-serif;padding:36px 40px 40px;width:1440px;box-sizing:border-box}
h1{font:700 26px Figtree;margin:0 0 4px}p.s{margin:0 0 18px;font-size:16px;color:#5A2440}
h2{grid-column:1/-1;font:700 15px Figtree;letter-spacing:.04em;text-transform:uppercase;margin:12px 0 0;color:#5A2440}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.c{background:#FFE4F0;border-radius:18px;padding:14px 18px 16px}
.n{font:700 14px Figtree}.n span{font-weight:400;color:#5A2440}
.w{font-size:54px;line-height:1.05;margin-top:4px}.h{font-size:25px;line-height:1.12;margin-top:4px}
.m{display:inline-block;font-size:16px;margin-top:10px;background:#172B47;color:#FFC9E3;border-radius:99px;padding:4px 12px}
</style></head><body><h1>Type on the table</h1><p class="s">Pastel pink and navy, so only the letters change. Every face is a free Google Font.</p>
<div class="g">${GROUPS.map(([g, fs]) => `<h2>${g}</h2>` + fs.map(card).join('')).join('')}</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  const missing = await p.evaluate(fs => fs.filter(f => !document.fonts.check(`40px "${f}"`, 'Pool')), GROUPS.flatMap(([, fs]) => fs.map(x => x[0])));
  console.log('fonts that did not load:', missing.length ? missing.join(', ') : 'none');
  await p.screenshot({ path: OUT, fullPage: true, type: 'jpeg', quality: 80 });
  await b.close();
})();
