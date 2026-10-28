#!/usr/bin/env python3
"""Builds the three Pool site versions (a.html, b.html, c.html) and the chooser page (index.html) from src/.

Each version shares the body, CSS and most of the script; only the hero, the lead colour and the
display font change. Run from anywhere: python3 prototypes/v9/build.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / 'src'
read = lambda n: (SRC / n).read_text()

FONTS = ('https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Figtree:wght@400;500;600;700;800'
         '&family=Modak&family=Rubik+Doodle+Shadow&family=Titan+One&display=swap')
VERSIONS = {
    'a': dict(name='Orbit', font='bagel', col='blue', keep={'A'},
              desc='Hangout photos and Pool cards circle the 3D pool. Scroll and the pool breaks out and tumbles down the page.'),
    'b': dict(name='Cloud', font='modak', col='pink', keep={'B', 'BC'},
              desc='Hangout photos float around the headline, then four come forward with how their pool paid. The 3D pool follows in its own scene.'),
    'c': dict(name='Tunnel', font='doodle', col='yellow', keep={'C', 'BC'},
              desc='You stand inside a tunnel of hangouts that turns as you scroll, with the 3D pool at the centre.'),
}
CHECK = '<svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg>'
PLUS = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 2v10M2 7h10"/></svg>'

face = lambda n: f'<img class="av" src="assets/faces/{n}.jpg" alt="">'
def card(name, col='', faces=(), extra=''):
    cls = 'pc' + (f' {col}' if col and col != 'blue' else '')
    st = f'<span class="stack">{"".join(face(f) for f in faces)}</span>' if faces else ''
    return (f'<div class="{cls}"{extra}><span class="wm">pool</span><img class="mini" src="assets/logo/pool-160.webp" alt="">'
            f'<span class="who"><b>{name}</b><small>Virtual •••• 4417</small></span>{st}</div>')

def strip_js(js, keep):
    # keep //#X ... //#/X blocks whose tag is in keep, drop the rest
    def sub(m):
        return m.group(2) if m.group(1) in keep else ''
    return re.sub(r'//#(\w+)\n(.*?)//#/\1\n', sub, js, flags=re.S)

credits_all = json.loads((ROOT / 'assets/photos/credits.json').read_text())

def credits_for(text):
    used = [n for n in credits_all if re.search(r"['\"/]" + re.escape(n) + r"(?:\.webp)?['\"]", text)]
    seen, out = set(), []
    for n in used:
        c = credits_all[n]
        if c['photographer'] in seen:
            continue
        seen.add(c['photographer']); out.append([c['photographer'], c['profile']])
    return used, out

css = read('site.css') + '\n' + read('heroes.css')
beats, joinform = read('beats.html'), read('joinform.html')

for v, cfg in VERSIONS.items():
    hero = read(f'hero-{v}.html').replace('{{BEATS}}', beats).replace('{{JOINFORM}}', joinform)
    page = read('page.html')
    page = page.replace('{{HERO}}', hero).replace('{{JOURNEY}}', '' if v == 'a' else read('journey.html').replace('{{BEATS}}', beats))
    for k in 'abc':
        page = page.replace('{{CUR_%s}}' % k.upper(), ' aria-current="page"' if k == v else '')
    page = re.sub(r'\{\{FACES:([\w,]+)\}\}', lambda m: ''.join(face(f) for f in m.group(1).split(',')), page)
    page = re.sub(r'\{\{CARD:([^:}]+):(\w*):([\w,]*)\}\}', lambda m: card(m.group(1), m.group(2), m.group(3).split(',') if m.group(3) else ()), page)
    page = page.replace('{{MKCARD}}', card('Apt 4B', cfg['col'], ('jordan', 'ari', 'lena')))
    for c in ('blue', 'yellow', 'pink'):
        page = page.replace('{{MKC_%s}}' % c.upper(), ' checked' if c == cfg['col'] else '')
    page = page.replace('{{CHECK}}', CHECK).replace('{{PLUS}}', PLUS)
    js = strip_js(read('site.js'), cfg['keep'])
    used, cred = credits_for(page + js)
    leftover = re.findall(r'\{\{[^}]+\}\}', page)
    assert not leftover, leftover
    title = f'Pool · Version {v.upper()}, {cfg["name"]}'
    doc = (f'<!doctype html>\n<html lang="en" data-v="{v}" data-font="{cfg["font"]}" class="no-js">\n<head>\n<meta charset="utf-8">\n'
           f'<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>{title}</title>\n'
           f'<meta name="description" content="Pool homepage, version {v.upper()} ({cfg["name"]}). {cfg["desc"]}">\n'
           f'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
           f'<link href="{FONTS}" rel="stylesheet">\n<style>\n{css}</style>\n</head>\n<body>\n{page}\n'
           f'<script>window.CREDITS={json.dumps(cred)};</script>\n<script>\n{js}</script>\n</body>\n</html>\n')
    (ROOT / f'{v}.html').write_text(doc)
    print(v, len(doc) // 1024, 'KB,', len(used), 'photos,', len(cred), 'photographers')

# ---------- chooser page (the artifact's main page; published as a fragment) ----------
tiles = ''.join(
    f'<li><a class="tile" href="{v}.html"><img src="assets/previews/{v}.webp" alt="Version {v.upper()} first screen" width="1200" height="713" loading="lazy">'
    f'<span class="t"><b class="disp" style="font-family:{ {"bagel":"Bagel Fat One","modak":"Modak","doodle":"Rubik Doodle Shadow"}[c["font"]] }">{v.upper()} · {c["name"]}</b>'
    f'<span>{c["desc"]}</span><small>Lead colour {c["col"]} · {"Bagel Fat One" if c["font"]=="bagel" else "Modak" if c["font"]=="modak" else "Rubik Doodle Shadow"}</small></span></a></li>'
    for v, c in VERSIONS.items())
chooser = f'''<title>Pool Site Versions</title>
<meta name="description" content="Three full Pool homepages in a Klarna-style layout, each with its own hero, lead colour and bubbly font.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{FONTS}" rel="stylesheet">
<style>
:root{{--ground:#F7F7F5;--ink:#172B47;--mute:#4A576C;--step:#EDEDEA;--blue:#27BDF8;--sky:#DDF3FE;--gl:max(20px,env(safe-area-inset-left,0px));--gr:max(20px,env(safe-area-inset-right,0px));color-scheme:light dark}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--ground:#121722;--ink:#EEF2F8;--mute:#AEB8C8;--step:#1C2331;--sky:#15324A}}}}
:root[data-theme="dark"]{{--ground:#121722;--ink:#EEF2F8;--mute:#AEB8C8;--step:#1C2331;--sky:#15324A}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--ground);color:var(--ink);font:400 17px/1.55 "Figtree",system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
.disp{{font-family:"Bagel Fat One",system-ui,sans-serif;font-weight:400;line-height:.98}}
main{{max-width:1280px;margin:0 auto;padding:clamp(40px,6vw,88px) var(--gr) 64px var(--gl)}}
header{{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(16px,3vw,36px);align-items:center;margin-bottom:clamp(36px,5vw,64px)}}
header img{{width:clamp(96px,12vw,150px);height:auto}}
h1{{margin:0;font-size:clamp(2.8rem,7vw,6.4rem);text-shadow:.012em .012em 0 var(--blue),.024em .024em 0 var(--blue),.036em .036em 0 var(--blue),.048em .048em 0 var(--blue)}} /* taste-skill-ignore: 3D bubble lettering */
header p{{margin:14px 0 0;max-width:58ch;font-size:clamp(17px,1.5vw,20px)}}
ul{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2vw,28px)}}
.tile{{display:grid;gap:16px;text-decoration:none;color:inherit}}
.tile img{{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:20px;background:var(--step);transition:transform .4s cubic-bezier(.16,1,.3,1)}}
.tile:hover img{{transform:translateY(-4px)}}
.tile:focus-visible{{outline:3px solid var(--blue);outline-offset:6px;border-radius:22px}}
.t{{display:grid;gap:6px}}
.t b{{font-size:clamp(1.9rem,2.6vw,2.6rem);font-weight:400}}
.t small{{font-size:14px;color:var(--mute);font-weight:600}}
.notes{{margin-top:clamp(56px,7vw,96px);background:var(--sky);border-radius:28px;padding:clamp(24px,4vw,48px)}}
.notes h2{{margin:0 0 14px;font-size:clamp(2rem,3.4vw,3rem)}}
.notes li{{margin:10px 0;max-width:80ch}}
.notes ul{{display:block}}
@media(max-width:900px){{ul{{grid-template-columns:minmax(0,1fr)}}}}
</style>
<main>
  <header><img src="assets/logo/pool-960.webp" alt="The Pool logo: an inflatable pool full of coins and bills" width="919" height="960"><div><h1 class="disp">Pool, three ways</h1><p>Three full homepages with the same Klarna-style body. Each one has its own hero, lead colour and bubbly font. Open one and scroll all the way down. The bar at the top of each lets you jump between them and try the other fonts.</p></div></header>
  <ul>{tiles}</ul>
  <section class="notes" aria-labelledby="n-h"><h2 id="n-h" class="disp">What changed this round</h2><ul>
    <li>Your 3D logo is cut out of its white background frame by frame, so the loop floats over the page. It plays on its own and runs faster while you scroll or swipe. In each version it travels down the page like the Hungry Tiger jar: it moves between three beats, flips on the way, money falls past it, and then it drops out of sight.</li>
    <li>In A (your H5 pick) the orbit is only hangout photos, with a Pool payment card every third spot, circling the logo.</li>
    <li>The dinner-table photo is gone. So are three more that showed a low neckline or drinks. Six new Unsplash photos replace them, and every photo is credited in each page's footer.</li>
    <li>Everything below the hero follows Klarna's site: soft off-white and pastel sections, big rounded photo cards, a three-step how-it-works with real app slices, the feature list with sliding photos, crew rails, FAQ and a giant-wordmark footer.</li>
    <li>The colours come from the logo: the pool's blue, yellow and pink rings, the green of the bills and the navy of the dollar signs. No black blocks. Try the card maker halfway down each page.</li>
  </ul></section>
</main>
'''
(ROOT / 'index.html').write_text(chooser)
(ROOT / 'index-standalone.html').write_text('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>\n' + chooser + '\n</body></html>\n')
print('index ok')
