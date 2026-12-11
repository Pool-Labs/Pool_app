"""Audit the Pool page as rendered against DESIGN.md: distinct text sizes, colours, radii and transition durations, measured from
computed styles (390x844, no local server: Playwright routes), over the states Hussam is shown: the page on each background, Drippy's
popover open, the approval, the sticker tray, and the made-sticker veil. Also: text under 13px, horizontal overflow, console errors.
usage: python3 r13c2/tools/audit.py r13c|r13c2 [--list]   (prints JSON; --list adds every offending element)"""
import sys, json, mimetypes, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
ROUND = sys.argv[1] if len(sys.argv) > 1 else 'r13c2'
LIST = '--list' in sys.argv
MPV = pathlib.Path('/tmp/mpnpm/tv/package')
SAMPLE = ROOT / 'r13c' / 'tools' / 'sample-you.jpg'


def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
    f = ROOT / u
    if f.is_dir():
        f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                  content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')


def cdn(route):
    u = route.request.url.split('?')[0]
    f = MPV / u.split('tasks-vision@1.3.0/', 1)[1] if 'tasks-vision@1.3.0/' in u else None
    if not f or not f.exists():
        route.abort(); return
    route.fulfill(status=200, body=f.read_bytes(), content_type='application/wasm' if f.suffix == '.wasm' else 'text/javascript',
                  headers={'Access-Control-Allow-Origin': '*'})


# Collect from every rendered element of the Pool page (and Drippy's popover, wherever it lives), skipping the prototype switcher.
COLLECT = r"""() => {
  const out = { size: {}, color: {}, radius: {}, dur: {}, small: [], over: 0, bad: [] };
  const add = (o, k, el) => { if (!o[k]) o[k] = []; if (o[k].length < 4) o[k].push(el); };
  const name = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && el.className.baseVal === undefined && el.className ? '.' + String(el.className).trim().split(/\s+/).join('.') : '');
  const roots = [document.querySelector('#s-pool'), document.querySelector('#basks'), document.querySelector('.b-fly')].filter(Boolean);
  const seen = new Set();
  roots.forEach(r => [r, ...r.querySelectorAll('*')].forEach(el => {
    if (seen.has(el) || el.closest('#r9p,#r9h,#r9s')) return; seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const b = el.getBoundingClientRect(); if (!b.width || !b.height) return;
    const n = name(el);
    const text = [...el.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()) || el.tagName === 'INPUT';
    if (text) {
      add(out.size, cs.fontSize + ' ' + cs.fontFamily.split(',')[0].replace(/"/g, ''), n);
      add(out.color, cs.color, n + ' (text)');
      if (parseFloat(cs.fontSize) < 13) out.small.push(n + ' ' + cs.fontSize);
    }
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') add(out.color, cs.backgroundColor, n + ' (bg)');
    ['Top', 'Right', 'Bottom', 'Left'].forEach(s => { if (parseFloat(cs['border' + s + 'Width']) > 0 && cs['border' + s + 'Style'] !== 'none') add(out.color, cs['border' + s + 'Color'], n + ' (border)'); });
    (cs.boxShadow.match(/(?:rgba?|color)\([^)]*\)/g) || []).forEach(c => add(out.color, c, n + ' (shadow)'));
    (cs.filter.match(/(?:rgba?|color)\([^)]*\)/g) || []).forEach(c => add(out.color, c, n + ' (filter)'));
    if (el instanceof SVGElement && cs.stroke !== 'none' && el.tagName !== 'svg') add(out.color, cs.stroke, n + ' (stroke)');
    const rad = v => { if (!v || v === '0px') return null; if (/%/.test(v)) return parseFloat(v) >= 50 ? 'full' : v; const x = parseFloat(v); return x >= 999 || (x >= Math.min(b.width, b.height) / 2 - .5) ? 'full' : v.split(' ')[0]; };
    ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].forEach(c => { const v = rad(cs['border' + c + 'Radius']); if (v) add(out.radius, v, n); });
    cs.transitionDuration.split(',').map(s => s.trim()).filter(s => s !== '0s').forEach((d, i) => add(out.dur, d, n + ' ' + (cs.transitionProperty.split(',')[i] || '').trim()));
    for (const pe of ['::before', '::after']) {
      const p = getComputedStyle(el, pe); if (p.content === 'none' || p.display === 'none') continue;
      if (p.backgroundColor !== 'rgba(0, 0, 0, 0)') add(out.color, p.backgroundColor, n + pe + ' (bg)');
      (p.boxShadow.match(/(?:rgba?|color)\([^)]*\)/g) || []).forEach(c => add(out.color, c, n + pe + ' (shadow)'));
      ['TopLeft'].forEach(c => { const v = rad(p['border' + c + 'Radius']); if (v) add(out.radius, v, n + pe); });
    }
  }));
  out.over = document.documentElement.scrollWidth - innerWidth;
  return out;
}"""


def merge(acc, o):
    for k in ('size', 'color', 'radius', 'dur'):
        for v, els in o[k].items():
            acc[k].setdefault(v, [])
            for e in els:
                if e not in acc[k][v] and len(acc[k][v]) < 5:
                    acc[k][v].append(e)
    acc['small'] = sorted(set(acc['small'] + o['small']))
    acc['over'] = max(acc['over'], o['over'])


def main():
    acc = {'size': {}, 'color': {}, 'radius': {}, 'dur': {}, 'small': [], 'over': 0, 'errors': []}
    with sync_playwright() as p:
        b = p.chromium.launch()

        def session(opt, q=''):
            c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1)
            pg = c.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'vibrate' not in m.text else None)
            pg.route('http://pool.local/**', handle); pg.route('https://cdn.jsdelivr.net/**', cdn)
            pg.goto('http://pool.local/%s/?opt=%s&s=pool&p=fd%s' % (ROUND, opt, q)); pg.wait_for_timeout(2600)
            return c, pg, errs

        def grab(pg, label):
            o = pg.evaluate(COLLECT); merge(acc, o)

        for opt in ('1', '2', '3'):
            c, pg, errs = session(opt); grab(pg, 'page')
            pg.evaluate("document.querySelector('#bscroll').scrollTop = 0"); pg.wait_for_timeout(300); grab(pg, 'top')
            acc['errors'] += errs; c.close()
        c, pg, errs = session('1'); pg.click('.b-dri'); pg.wait_for_timeout(600); grab(pg, 'drippy')
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
        pg.evaluate('R13B.approve()'); pg.wait_for_timeout(1500); grab(pg, 'approve')
        bb = pg.locator('#bhold').bounding_box(); pg.mouse.move(bb['x'] + 30, bb['y'] + 30); pg.mouse.down(); pg.wait_for_timeout(1300); pg.mouse.up()
        pg.wait_for_timeout(3500); grab(pg, 'approved'); acc['errors'] += errs; c.close()
        c, pg, errs = session('1', '&r13=stickers'); pg.wait_for_timeout(1200); grab(pg, 'tray')
        pg.set_input_files('#bfile', str(SAMPLE)); pg.wait_for_timeout(700); grab(pg, 'making')
        pg.wait_for_timeout(5000); grab(pg, 'made'); acc['errors'] += errs; c.close()
        b.close()

    def fam(k):
        return k.split(' ', 1)[1] if ' ' in k else ''
    sizes = sorted(set(k.split(' ')[0] for k in acc['size']), key=lambda s: float(s[:-2]))
    res = {
        'round': ROUND,
        'text sizes': sizes,
        'text sizes by family': sorted(acc['size'].keys(), key=lambda s: (fam(s), float(s.split(' ')[0][:-2]))),
        'colours': len(acc['color']), 'radii': sorted(acc['radius'].keys(), key=lambda s: (s == 'full', float(s.split('px')[0].rstrip('%')) if s[0].isdigit() else 0, s)),
        'durations': sorted(acc['dur'].keys(), key=lambda s: float(s[:-1])),
        'under 13px': acc['small'], 'horizontal overflow px': acc['over'], 'errors': acc['errors'],
    }
    res['counts'] = {'text sizes': len(sizes), 'colours': len(acc['color']), 'radii': len(acc['radius']), 'transition durations': len(acc['dur'])}
    if LIST:
        res['colour list'] = acc['color']; res['size list'] = acc['size']; res['radius list'] = acc['radius']; res['dur list'] = acc['dur']
    print(json.dumps(res, indent=1))


if __name__ == '__main__':
    main()
