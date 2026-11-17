"""Round 3 redo phone pages: the live site (hero X4, type Y0, M2) with each option's wall photos and hero-card photo.
Q0 is the live site as it is; Q1-Q3 use new Unsplash photos. Writes r3-q0..q3.html and r3.html into the
pool-website checkout given as argv[1]."""
import json, re, sys, shutil, pathlib, html
HERE = pathlib.Path(__file__).parent
sys.path.insert(0, str(HERE))
from sets2 import NEW
SRC = pathlib.Path('/home/claude/pool_app/site/dist/index.html').read_text()
idx = json.load(open(HERE / 'img' / 'index.json'))
credits = json.load(open(HERE / 'credits.json'))
out = pathlib.Path(sys.argv[1])
(out / 'assets' / 'r3b').mkdir(parents=True, exist_ok=True)
for f in (HERE / 'img').glob('*.webp'): shutil.copy(f, out / 'assets' / 'r3b' / f.name)

OPTS = {
 'Q0': ("Today's set", 'The 20 photos on the live site now. Not new: these came with the site.'),
 'Q1': ('Golden hour', '20 new Unsplash photos, all outside at sunset or sunrise: hikes, beaches, a rooftop, picnics. The wall turns warm orange against the sky.'),
 'Q2': ('After dark', '20 new Unsplash photos at night: campfires, sparklers, a night market, flash snapshots. A dark wall lit by firelight; the red card stands out most here.'),
 'Q3': ('Black and white film', 'The wildcard. 20 new Unsplash film photos of daytime hangs (a picnic, a boat, a porch, the beach), all in black and white with fine grain. The only colour left is the sky, the card and the pool.'),
}

def page(oid):
    s = SRC
    if oid != 'Q0':
        cards, cph, mode = NEW[oid]
        for i, (u, label) in enumerate(cards):
            src = 'assets/r3b/' + idx[f'{u}|{mode}']
            s, k = re.subn(r'<div class="wcard wc%d"><img src="[^"]*" alt=""><span class="wl">[^<]*</span></div>' % i,
                           f'<div class="wcard wc{i}"><img src="{src}" alt=""><span class="wl">{html.escape(label)}</span></div>', s)
            assert k == 1, (oid, i)
        s, k = re.subn(r'<img class="cph" src="[^"]*"', '<img class="cph" src="assets/r3b/%s"' % idx[f'{cph}|{mode}'], s); assert k == 1
    name = OPTS[oid][0]
    tag = (f'<div class="r3tag" aria-hidden="true"><b>{oid}</b> {name}</div>'
           '<style>.r3tag{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:99;'
           'pointer-events:none;font:600 12px/1 Figtree,system-ui,sans-serif;color:#172B47;background:rgba(255,255,255,.82);'
           'padding:7px 10px;border-radius:999px;box-shadow:0 2px 8px rgba(23,43,71,.18);animation:r3out .4s 2.6s ease forwards}'
           '.r3tag b{font-weight:800;margin-right:4px}@keyframes r3out{to{opacity:0;visibility:hidden}}</style>')
    s = s.replace('</body>', tag + '</body>', 1)
    s = re.sub(r'<title>[^<]*</title>', f'<title>Round 3 {oid}: {name}</title>', s, count=1)
    s = re.sub(r'<link rel="canonical"[^>]*>', '', s)
    s = s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">', 1)
    return s

def credit_list(oid):
    cards, _, _ = NEW[oid]
    seen, names = set(), []
    for u, _ in cards:
        c = credits[u]
        if c['user'] in seen: continue
        seen.add(c['user'])
        names.append(f'<a href="https://unsplash.com/@{c["user"]}?utm_source=pool&amp;utm_medium=referral">{html.escape(c["name"])}</a>')
    return ', '.join(names)

items = []
for oid, (name, idea) in OPTS.items():
    (out / f'r3-{oid.lower()}.html').write_text(page(oid))
    cr = '' if oid == 'Q0' else f'<small>Photos on <a href="https://unsplash.com/?utm_source=pool&amp;utm_medium=referral">Unsplash</a> by {credit_list(oid)}.</small>'
    items.append(f'<li><a class="go" href="r3-{oid.lower()}.html"><b>{oid}</b> {name}</a><span>{idea}</span>{cr}</li>')
(out / 'r3.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Round 3: photos</title><style>body{margin:0;font:16px/1.45 system-ui,sans-serif;background:#A9E4FF;color:#172B47}
main{max-width:560px;margin:0 auto;padding:28px 20px 60px}h1{font-size:28px;margin:0 0 6px}p{margin:0 0 20px}ul{list-style:none;padding:0;margin:0;display:grid;gap:14px}
a.go{display:block;padding:16px 18px;border-radius:18px;background:#fff;color:#172B47;text-decoration:none;font-weight:700;font-size:18px;box-shadow:0 2px 10px rgba(23,43,71,.12)}
li span{display:block;margin:6px 4px 0;font-size:14px;color:#3A4E68}li small{display:block;margin:6px 4px 0;font-size:12px;color:#4B5F78}li small a{color:inherit}</style></head><body><main><h1>Round 3: photos, take two</h1>
<p>Same hero, card and pool. Only the photos change, and Q1 to Q3 are all new photos from Unsplash, none of them on the live site. Open each one on your phone and look at the wall and the card.</p><ul>''' + ''.join(items) + '</ul></main></body></html>')
print('wrote', sorted(p.name for p in out.glob('r3*.html')))
