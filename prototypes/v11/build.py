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
face = lambda n: f'<img class="av" src="assets/faces/{n}.jpg" alt="">'

def card(name, cls='', faces=(), extra='', inner=''):
    st = f'<span class="stack">{"".join(face(f) for f in faces)}</span>' if faces else ''
    return (f'<div class="pc{(" " + cls) if cls else ""}"{extra}>{inner}<span class="wm">pool</span>'
            f'<span class="who"><b>{name}</b><small>Virtual •••• 4417</small></span>{st}</div>')

# droplets: Cash App's card rack. Portrait card styles hang from clips, fanned in perspective, the front one last.
RINGS = ('<svg class="art" viewBox="0 0 200 317" aria-hidden="true" preserveAspectRatio="xMidYMax slice">'
         + ''.join(f'<circle cx="100" cy="317" r="{r}" fill="{c}"/>' for r, c in [(290, '#27BDF8'), (232, '#FFD83A'), (174, '#FF52B9'), (116, '#4FBF63'), (60, '#FFFFFF')]) + '</svg>')
CLIP = ('<svg class="clip" viewBox="0 0 24 50" aria-hidden="true"><path d="M12 2c-5 0-8 3-8 8v26c0 6 3.6 10 8 10s8-4 8-10V10c0-5-3-8-8-8z" fill="none" stroke="#9AA3AE" stroke-width="3.2"/>'
        '<path d="M12 2c-5 0-8 3-8 8v26c0 6 3.6 10 8 10" fill="none" stroke="#E9EDF1" stroke-width="1.2"/><path d="M20 15v16" stroke="#7C8692" stroke-width="3.2" stroke-linecap="round"/></svg>')
face_img = lambda n: f'<img class="art" src="assets/cards/{n}.webp" alt="">'  # fades and sparkle print, kept as pictures
WIRE = '<svg class="wire" viewBox="0 0 8 100" preserveAspectRatio="none" aria-hidden="true"><path d="M4 0V100" stroke="#A9B1BB" stroke-width="2.2" vector-effect="non-scaling-stroke"/></svg>'  # the wire each card hangs from
STYLES = {'pink': '', 'lime': '', 'navy': '', 'pearl': face_img('pearl'), 'rings': RINGS, 'water': face_img('water')}
RACK = ['navy', 'lime', 'pink', 'pearl', 'navy', 'rings', 'lime', 'pink', 'water']  # back to front
front = len(RACK) - 1  # only the front card carries the small wordmark
rack = '\n'.join(f'      <div class="hc {c}" style="--i:{front - i}">{WIRE}{CLIP}<div class="face">{STYLES[c]}{"<span class=\"wm\">pool</span>" if i == front else ""}</div></div>' for i, c in enumerate(RACK))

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
for k, v in {'RACK': rack, 'CHECK': CHECK, 'PLUS': PLUS, 'ARROW': ARROW}.items():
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
