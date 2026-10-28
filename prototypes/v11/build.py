#!/usr/bin/env python3
"""Builds Pool v11 (index.html, the artifact page, and standalone.html for local testing) from src/.
Run from anywhere: python3 prototypes/v11/build.py"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / 'src'
read = lambda n: (SRC / n).read_text()
FONTS = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Fraunces:opsz,wght,SOFT,WONK@9..144,900,100,1&display=swap'
CHECK = '<svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg>'
PLUS = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 2v10M2 7h10"/></svg>'
ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
LEFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
RIGHT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
face = lambda n: f'<img class="av" src="assets/faces/{n}.jpg" alt="">'

def card(name, cls='', faces=(), extra='', inner=''):
    st = f'<span class="stack">{"".join(face(f) for f in faces)}</span>' if faces else ''
    return (f'<div class="pc{(" " + cls) if cls else ""}"{extra}>{inner}<span class="wm">pool</span><img class="mini" src="assets/logo/pool-160.webp" alt="">'
            f'<span class="who"><b>{name}</b><small>Virtual •••• 4417</small></span>{st}</div>')

SUN = ('<svg class="art" viewBox="0 0 317 200" aria-hidden="true" preserveAspectRatio="xMidYMid slice">'
       + ''.join(f'<circle cx="317" cy="200" r="{r}" fill="{c}"/>' for r, c in [(250, '#FF4FA7'), (200, '#FF8A3D'), (150, '#FFC93C'), (100, '#C6F04D'), (55, '#7CC8F7')]) + '</svg>')
DECK = [('Pool pink', 'Free with every pool', '', ''), ('Midnight', '300 droplets', 'navy', ''), ('Lime', '600 droplets', 'lime', ''),
        ('Sunrise', '900 droplets', 'sun', SUN), ('Your crew photo', '1,500 droplets', 'photo', '<img class="bg" src="assets/photos/arches-pose.webp" alt="">')]
deck = '\n'.join('    ' + card('Apt 4B', cls, ('jordan', 'ari', 'lena'), f' data-name="{n}" data-cost="{c}" data-d="{i}"', inner) for i, (n, c, cls, inner) in enumerate(DECK))

credits_all = json.loads((ROOT / 'assets/photos/credits.json').read_text())
def credits_for(text):
    used = [n for n in credits_all if re.search(r"['\"/]" + re.escape(n) + r"(?:\.webp)?['\"]", text)]
    seen, out = set(), []
    for n in used:
        c = credits_all[n]
        if c['photographer'] not in seen:
            seen.add(c['photographer']); out.append([c['photographer'], c['profile']])
    return used, out

C = json.loads(read('content.json'))
P = lambda n: f'assets/photos/{n}.webp'
feat_imgs = ''.join(f'<div class="im{"" if i else " on"}"><img src="{P(f[2])}" alt="" loading="lazy">{f[3]}</div>' for i, f in enumerate(C['features']))
feat_list = ''.join(f'<button type="button" aria-pressed="{str(i == 0).lower()}">{f[0]}</button><p class="desc"{" hidden" if i else ""}>{f[1]}</p>' for i, f in enumerate(C['features']))
def rc(c, hide=False):
    return (f'<div class="rc"{" aria-hidden=\"true\"" if hide else ""}><img src="{P(c[0])}" alt="" loading="lazy"><span class="badge tab">{c[3]}</span>'
            f'<div class="info"><span><b>{c[1]}</b><small>{c[2]}</small></span><span class="stack">{"".join(face(f) for f in c[4])}</span></div></div>')
rail = lambda cs: ''.join(rc(c) for c in cs) + ''.join(rc(c, True) for c in cs)  # the second copy only makes the loop seamless
DRIP0 = ('<div class="msg me">Cabin in Tahoe for 6, Jan 15 to 17, under $900 total</div><div class="msg dr">Three cabins fit your $900. The pool has $960 in it.</div>'
         '<div class="opts" role="group" aria-label="Pick an option">' + ''.join(f'<button type="button" class="opt" aria-pressed="false"><b>{n}</b><span>{d}</span><strong class="tab">${p}</strong></button>'
         for n, d, p in [('Pine Hollow cabin', 'Sleeps 6, hot tub', 840), ('Lakeview A-frame', 'Sleeps 6, on the lake', 890), ('Ridge loft', 'Sleeps 6, near the lifts', 760)]) + '</div>')
page = read('page.html')
page = page.replace('{{FEAT_IMGS}}', feat_imgs).replace('{{FEAT_LIST}}', feat_list).replace('{{RAIL1}}', rail(C['crews'][:7])).replace('{{RAIL2}}', rail(C['crews'][7:])).replace('{{DRIP0}}', DRIP0)
page = re.sub(r'\{\{FACES:([\w,]+)\}\}', lambda m: ''.join(face(f) for f in m.group(1).split(',')), page)
page = re.sub(r'\{\{CARD:([^:}]+):(\w*):([\w,]*)\}\}', lambda m: card(m.group(1), m.group(2), m.group(3).split(',') if m.group(3) else ()), page)
for k, v in {'DECK': deck, 'CHECK': CHECK, 'PLUS': PLUS, 'ARROW': ARROW, 'LEFT': LEFT, 'RIGHT': RIGHT}.items():
    page = page.replace('{{%s}}' % k, v)
js = read('site.js')
used, cred = credits_for(page + js)
left = [x for x in re.findall(r'\{\{[^}]+\}\}', page) if x != '{{CREDITS}}']; assert not left, left
page = page.replace('{{CREDITS}}', 'Photos from <a href="https://unsplash.com/?utm_source=pool_website&amp;utm_medium=referral">Unsplash</a> by ' + ', '.join(f'<a href="{u}">{n}</a>' for n, u in cred) + '.')
css = read('site.css') + '\n' + read('hero.css')
frag = (f'<title>Pool Homepage</title>\n<meta name="description" content="Pool homepage prototype v11: a tunnel of real hangouts, Klarna-style sections, Drippy the AI agent and droplet card styles.">\n'
        f'<meta name="claude:viewport-fit-sides" content="cover">\n'
        f'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
        f'<link href="{FONTS}" rel="stylesheet">\n<style>\n{css}</style>\n{page}\n'
        f'<script>\n{js}</script>\n')
(ROOT / 'index.html').write_text(frag)
(ROOT / 'standalone.html').write_text('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>\n' + frag + '</body></html>\n')
json.dump(sorted(used), open(ROOT / 'src/used-photos.json', 'w'))
print('index', len(frag) // 1024, 'KB,', len(used), 'photos,', len(cred), 'photographers')
