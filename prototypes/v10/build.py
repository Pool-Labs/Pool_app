#!/usr/bin/env python3
"""Builds Pool v10: a.html (Spiral) and c.html (Tunnel), plus the chooser page index.html, from src/.

Both versions share the body, CSS and most of the script. The hero, the colours of the journey and the
default display font change. The 3D logo (src/pool3d.js + src/gl.js) is inlined as an ES module that
loads three.js from jsDelivr. Run from anywhere: python3 prototypes/v10/build.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / 'src'
read = lambda n: (SRC / n).read_text()

FONTS = ('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Sniglet:wght@800'
         '&family=Modak&family=Titan+One&family=Bagel+Fat+One&family=Fraunces:opsz,wght,SOFT,WONK@9..144,900,100,1&display=swap')
IMPORTMAP = ('<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js",'
             '"three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}</script>')
VERSIONS = {
    'a': dict(name='Spiral', font='bubble', col='blue', keep={'A'}, jbg='var(--bubble)',
              jdecor='    <img class="clouds" src="assets/garden/clouds.webp" alt="" aria-hidden="true">\n'
                     '    <img class="jgarden jg-ball" src="assets/garden/ball.webp" alt="" aria-hidden="true">\n'
                     '    <img class="jgarden jg-arch" src="assets/garden/arch.webp" alt="" aria-hidden="true">\n'
                     '    <img class="jgarden jg-cone" src="assets/garden/cone.webp" alt="" aria-hidden="true">',
              desc='Hangout photos and Pool cards turn on a spiral over the sky and a topiary garden. Then four hangouts come forward, and the 3D pool turns down the page.'),
    'c': dict(name='Tunnel', font='seventies', col='pink', keep={'C'}, jbg='var(--sky)',
              jdecor='    <img class="sky" src="assets/photos/sky-cumulus.webp" alt="" aria-hidden="true">\n'
                     '    <img class="garden" src="assets/garden/row.webp" alt="" aria-hidden="true">',
              desc='You stand inside a tunnel of hangouts on a cotton-candy sky. Then four hangouts come forward, and the 3D pool turns over the topiary.'),
}
CHECK = '<svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg>'
PLUS = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 2v10M2 7h10"/></svg>'
ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'

face = lambda n: f'<img class="av" src="assets/faces/{n}.jpg" alt="">'
def card(name, col='', faces=()):
    cls = 'pc' + (f' {col}' if col and col != 'blue' else '')
    st = f'<span class="stack">{"".join(face(f) for f in faces)}</span>' if faces else ''
    return (f'<div class="{cls}"><span class="wm">pool</span><img class="mini" src="assets/logo/pool-160.webp" alt="">'
            f'<span class="who"><b>{name}</b><small>Virtual •••• 4417</small></span>{st}</div>')

def strip_js(js, keep):
    return re.sub(r'//#(\w+)\n(.*?)//#/\1\n', lambda m: m.group(2) if m.group(1) in keep else '', js, flags=re.S)

credits_all = json.loads((ROOT / 'assets/photos/credits.json').read_text())
def credits_for(text):
    used = [n for n in credits_all if re.search(r"['\"/]" + re.escape(n) + r"(?:\.webp)?['\"]", text)]
    if 'garden/clouds.webp' in text and 'sky-deep' not in used:
        used.append('sky-deep')  # the clouds are keyed out of this photo
    seen, out = set(), []
    for n in used:
        c = credits_all[n]
        if c['photographer'] not in seen:
            seen.add(c['photographer']); out.append([c['photographer'], c['profile']])
    return used, out

css = read('site.css') + '\n' + read('heroes.css')
beats, joinform = read('beats.html'), read('joinform.html')
pool3d = read('pool3d.js').replace('export function makePool', 'function makePool')
glmod = read('gl.js').replace('/*POOL3D*/', pool3d)

for v, cfg in VERSIONS.items():
    hero = read(f'hero-{v}.html').replace('{{BEATS}}', beats).replace('{{JOINFORM}}', joinform)
    journey = read('journey.html').replace('{{BEATS}}', beats).replace('{{JDECOR}}', cfg['jdecor']).replace('{{JBG}}', cfg['jbg'])
    page = read('page.html').replace('{{HERO}}', hero).replace('{{JOURNEY}}', journey)
    for k in 'ac':
        page = page.replace('{{CUR_%s}}' % k.upper(), ' aria-current="page"' if k == v else '')
    page = re.sub(r'\{\{FACES:([\w,]+)\}\}', lambda m: ''.join(face(f) for f in m.group(1).split(',')), page)
    page = re.sub(r'\{\{CARD:([^:}]+):(\w*):([\w,]*)\}\}', lambda m: card(m.group(1), m.group(2), m.group(3).split(',') if m.group(3) else ()), page)
    page = page.replace('{{MKCARD}}', card('Apt 4B', cfg['col'], ('jordan', 'ari', 'lena')))
    for c in ('blue', 'pink'):
        page = page.replace('{{MKC_%s}}' % c.upper(), ' checked' if c == cfg['col'] else '')
    page = page.replace('{{CHECK}}', CHECK).replace('{{PLUS}}', PLUS).replace('{{ARROW}}', ARROW)
    js = strip_js(read('site.js'), cfg['keep'])
    used, cred = credits_for(page + js)
    leftover = re.findall(r'\{\{[^}]+\}\}', page)
    assert not leftover, leftover
    title = f'Pool · Version {v.upper()}, {cfg["name"]}'
    doc = (f'<!doctype html>\n<html lang="en" data-v="{v}" data-font="{cfg["font"]}" class="no-js">\n<head>\n<meta charset="utf-8">\n'
           f'<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>{title}</title>\n'
           f'<meta name="description" content="Pool homepage, version {v.upper()} ({cfg["name"]}). {cfg["desc"]}">\n'
           f'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
           f'<link href="{FONTS}" rel="stylesheet">\n{IMPORTMAP}\n<style>\n{css}</style>\n</head>\n<body>\n{page}\n'
           f'<script>window.CREDITS={json.dumps(cred)};</script>\n<script>\n{js}</script>\n<script type="module">\n{glmod}</script>\n</body>\n</html>\n')
    (ROOT / f'{v}.html').write_text(doc)
    print(v, len(doc) // 1024, 'KB,', len(used), 'photos,', len(cred), 'photographers')

# ---------- chooser page (the artifact's main page; published as a fragment) ----------
FN = {'bubble': ('Sniglet', 800, 'normal'), 'seventies': ('Fraunces', 900, '"SOFT" 100,"WONK" 1')}
tiles = ''.join(
    f'<li><a class="tile" href="{v}.html"><img src="assets/previews/{v}.webp" alt="Version {v.upper()} first screen" width="1200" height="713" loading="lazy">'
    f'<span class="t"><b class="disp" style="font-family:{FN[c["font"]][0]};font-weight:{FN[c["font"]][1]};font-variation-settings:{FN[c["font"]][2]}">{v.upper()} · {c["name"]}</b>'
    f'<span>{c["desc"]}</span><small>{"Sky and topiary hero, pink journey" if v=="a" else "Pink cloud hero, sky and topiary journey"} · font {"Bubble (Sniglet)" if v=="a" else "70s (Fraunces)"}</small></span></a></li>'
    for v, c in VERSIONS.items())
chooser = f'''<title>Pool Site Versions</title>
<meta name="description" content="Two full Pool homepages, Spiral and Tunnel, with the real 3D pool logo, Drippy and droplets.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{FONTS}" rel="stylesheet">
<style>
:root{{--ground:#DDF3FE;--ink:#172B47;--mute:#3F4D63;--card:#FFFFFF;--blue:#27BDF8;--pink:#FF52B9;--note:#FFE1F2;--gl:max(20px,env(safe-area-inset-left,0px));--gr:max(20px,env(safe-area-inset-right,0px));color-scheme:light dark}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--ground:#121a26;--ink:#EEF2F8;--mute:#AEB8C8;--card:#1b2433;--note:#2a1d2a}}}}
:root[data-theme="dark"]{{--ground:#121a26;--ink:#EEF2F8;--mute:#AEB8C8;--card:#1b2433;--note:#2a1d2a}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--ground);color:var(--ink);font:400 17px/1.55 "Figtree",system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
.disp{{font-family:"Sniglet",system-ui,sans-serif;font-weight:800;line-height:.98}}
main{{max-width:1200px;margin:0 auto;padding:clamp(40px,6vw,88px) var(--gr) 64px var(--gl)}}
header{{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(16px,3vw,36px);align-items:center;margin-bottom:clamp(36px,5vw,64px)}}
header img{{width:clamp(96px,12vw,150px);height:auto}}
h1{{margin:0;font-size:clamp(2.8rem,7vw,6.4rem);text-shadow:.012em .012em 0 #fff,.024em .024em 0 #fff,.036em .036em 0 #fff,.048em .048em 0 #fff}} /* taste-skill-ignore: 3D bubble lettering */
header p{{margin:14px 0 0;max-width:58ch;font-size:clamp(17px,1.5vw,20px)}}
ul{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,2.4vw,32px)}}
.tile{{display:grid;gap:16px;text-decoration:none;color:inherit}}
.tile img{{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:22px;background:var(--card);transition:transform .4s cubic-bezier(.16,1,.3,1)}}
.tile:hover img{{transform:translateY(-4px)}}
.tile:focus-visible{{outline:3px solid var(--blue);outline-offset:6px;border-radius:24px}}
.t{{display:grid;gap:6px}}
.t b{{font-size:clamp(2rem,3vw,2.8rem)}}
.t small{{font-size:14px;color:var(--mute);font-weight:600}}
.notes{{margin-top:clamp(56px,7vw,96px);background:var(--note);border-radius:28px;padding:clamp(24px,4vw,48px)}}
.notes h2{{margin:0 0 14px;font-size:clamp(2rem,3.4vw,3rem)}}
.notes ul{{display:block}}
.notes li{{margin:10px 0;max-width:80ch}}
@media(max-width:800px){{ul{{grid-template-columns:minmax(0,1fr)}}}}
</style>
<main>
  <header><img src="assets/logo/pool-960.webp" alt="The Pool logo: an inflatable pool full of coins and bills" width="919" height="960"><div><h1 class="disp">Pool, two ways</h1><p>Two full homepages: A, the spiral, and C, the tunnel. Both share the same Klarna-style body, with Drippy and droplets. Open one and scroll all the way down. The bar at the top of each page switches between them and between the five fonts.</p></div></header>
  <ul>{tiles}</ul>
  <section class="notes" aria-labelledby="n-h"><h2 id="n-h" class="disp">What changed this round</h2><ul>
    <li>Your logo is now a real 3D object, built in three.js from the logo's parts: the blue, yellow and pink rings, the heap of coins and bills, the splash and the flying money. It turns, tilts and flips as you scroll, like the Hungry Tiger jar, while 3D coins and bills fall past. Drag it sideways to spin it.</li>
    <li>No logo in the middle of either hero. A is a turning spiral of hangout photos, with a Pool card in every third spot, like Grail's. C is the tunnel. Both end with B's captioned hangout cards: the Apt 4B grocery run, Tahoe, Nia's 21st and Sunday pickleball.</li>
    <li>No plain white or yellow backgrounds. A sits on a real sky over a topiary garden rendered after your hedge reference. C sits on a pink sky with real clouds. Every section below has a pastel field.</li>
    <li>"How a pool works" now uses the "Money is social now" layout three times, with the photo switching sides. "One card per crew" shows only the people. The card maker is now "Collect droplets": your crew spends them to style its card. There's a new Drippy section: tap an ask and watch it plan, book, pay and remind.</li>
    <li>Fonts: Bubble (Sniglet, the closest match to your POOL lettering), 70s (Fraunces, after the "pure hot yoga" sign), Modak, Titan and Bagel. Doodle is gone.</li>
  </ul></section>
</main>
'''
(ROOT / 'index.html').write_text(chooser)
(ROOT / 'index-standalone.html').write_text('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>\n' + chooser + '\n</body></html>\n')
print('index ok')
