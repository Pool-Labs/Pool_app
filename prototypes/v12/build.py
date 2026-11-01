#!/usr/bin/env python3
"""Builds Pool v12 (index.html, the published page, and standalone.html, the same document for local testing) from src/.
Run from anywhere: python3 prototypes/v12/build.py"""
import json, re, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from drips import drip_svg, GOO

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / 'src'
read = lambda n: (SRC / n).read_text()
# Figtree for text, Titan One for display, and Fraunces only for the hero headline (the founder's call, November 2026).
FONTS = ('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Fraunces:opsz,wght,SOFT,WONK@9..144,900,100,1'
         '&family=Titan+One&display=swap')
CHECK = '<svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg>'
PLUS = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 2v10M2 7h10"/></svg>'
ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
face = lambda n: f'<img class="av" src="assets/faces/{n}.jpg" alt="">'

def card(name, cls='', faces=(), extra='', inner=''):
    st = f'<span class="stack">{"".join(face(f) for f in faces)}</span>' if faces else ''
    return (f'<div class="pc{(" " + cls) if cls else ""}"{extra}>{inner}<span class="wm">Pool</span>'
            f'<span class="who"><b>{name}</b><small>Virtual •••• 4417</small></span>{st}</div>')

# droplets: Cash App's card rack. Portrait card styles hang from hooks on a rail, fanned in perspective, the front one last.
CLIP = ('<svg class="clip" viewBox="0 0 24 50" aria-hidden="true"><path d="M12 2c-5 0-8 3-8 8v26c0 6 3.6 10 8 10s8-4 8-10V10c0-5-3-8-8-8z" fill="none" stroke="#9AA3AE" stroke-width="3.2"/>'
        '<path d="M12 2c-5 0-8 3-8 8v26c0 6 3.6 10 8 10" fill="none" stroke="#E9EDF1" stroke-width="1.2"/><path d="M20 15v16" stroke="#7C8692" stroke-width="3.2" stroke-linecap="round"/></svg>')
face_img = lambda n: f'<img class="art" src="assets/cards/{n}.webp" alt="">'  # each face is a picture of the card, sheen included
WIRE = '<svg class="wire" viewBox="0 0 8 100" preserveAspectRatio="none" aria-hidden="true"><path d="M4 0V100" stroke="#A9B1BB" stroke-width="2.2" vector-effect="non-scaling-stroke"/></svg>'  # the wire each card hangs from
RACK = ['pink', 'lime', 'navy', 'lime', 'pink', 'pearl', 'navy', 'rings', 'lime', 'pink', 'water']  # back to front: six designs, some repeat along the rail
# what's printed on each card, small: the Pool wordmark, the pool's name, the last digits and the expiry (examples)
ON_CARD = [('IM soccer', '2291', '05/30'), ('Hike club', '7710', '09/29'), ('Chapter house', '3348', '01/30'), ('Lunch club', '8802', '03/29'),
           ('Dance team', '5127', '11/29'), ('Floor 2', '6043', '02/30'), ('Ski club', '1975', '12/29'), ('Pickleball club', '4486', '07/29'),
           ('Apt 4B', '3920', '10/29'), ('Movie nights', '5561', '04/30'), ('Friday dinners', '4417', '08/29')]
def card_face(c, i):
    name, last4, exp = ON_CARD[i]
    ink = '#fff' if c in ('navy', 'water', 'pink') else '#172B47'  # printed in the card's own ink, as part of its picture
    return (f'{face_img(c)}<svg class="print" viewBox="0 0 100 158.6" aria-hidden="true" fill="{ink}">'
            f'<text x="9" y="17" font-family="Titan One,system-ui,sans-serif" font-size="9.5">Pool</text>'
            f'<text x="9" y="138" font-family="Figtree,system-ui,sans-serif" font-weight="800" font-size="8.5">{name}</text>'
            f'<text x="9" y="149" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="6.5" letter-spacing=".4" opacity=".9">•••• {last4}</text>'
            f'<text x="91" y="149" text-anchor="end" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="6.5" letter-spacing=".4" opacity=".9">{exp}</text></svg>')
rack = '\n'.join(f'      <div class="hc {c}" style="--i:{len(RACK) - 1 - i}">{WIRE}{CLIP}<div class="face">{card_face(c, i)}</div></div>' for i, c in enumerate(RACK))

# money is social now: a whirlpool of friends' plans that flows into the pool. These are the resting positions
# (and the no-script layout); site.js runs the same spiral and keeps it moving.
import math
TURNS, SQUASH, BOX = 1.8, .86, .84  # turns of the spiral, its tilt, and the box's height over its width
def spin_at(u, base=-1.9):
    a = base + u * 2 * math.pi * TURNS
    r = .38 * (1 - u) ** .8
    g = min(1, u / .035)  # a photo grows in, small and solid, at the rim
    s = (.18 + .82 * (1 - u) ** 1.35) * (.3 + .7 * g)
    o = min(1, u / .02, (1 - u) / .12)
    tilt = math.degrees(a - base) * .18 - 27.6
    return 50 + r * math.cos(a) * 100, 50 + r * math.sin(a) * SQUASH / BOX * 100, s, tilt, o
def spin_cards(ms):
    out = []
    for i, (ph, plan, pool, amt) in enumerate(ms):
        u = .07 + (i + .5) / len(ms) * .86  # every resting card fully in view
        x, y, s, rot, o = spin_at(u)
        out.append(f'<div class="sc{" feat" if i == 0 else ""}" style="left:{x:.1f}%;top:{y:.1f}%;transform:translate(-50%,-50%) rotate({rot:.1f}deg) scale({s:.3f});opacity:{o:.2f};z-index:{round((1 - u) * 100)}" data-plan="{plan}" data-pool="{pool}" data-amt="{amt}">'
                   f'<img src="assets/photos/{ph}.webp" alt="" loading="lazy" draggable="false"><span>{plan}</span></div>')
    return '\n'.join(out)
spin_caption = lambda m: f'<b>{m[1]}</b> with the {m[2]} pool, ${m[3]:,} pooled so far'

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
DRIP0 = ('<div class="msg dr">Hey, I’m Drippy. I plan, book and pay from your pool, and I can tell you where the money went. Try an idea below.</div>'
         '<div class="msg me">Cabin in Tahoe for 6, Jan 15 to 17, under $900 total</div>'
         '<ul class="work" aria-label="What Drippy did"><li class="on">Searched 14 cabins near Tahoe for Jan 15 to 17</li><li class="on">Kept the 3 that sleep 6 for under $900</li></ul>'
         '<div class="msg dr">Three cabins fit your $900. The Ski club pool has $2,400 in it.</div>'
         '<div class="opts" role="group" aria-label="Pick an option">' + ''.join(f'<button type="button" class="opt" aria-pressed="false"><b>{n}</b><span>{d}</span><strong class="tab">${p}</strong></button>'
         for n, d, p in [('Pine Hollow', 'Sleeps 6, hot tub', 840), ('Lakeview A-frame', 'On the lake', 890), ('Ridge loft', 'Near the lifts', 760)]) + '</div>')
page = read('page.html')
page = page.replace('{{SPIN}}', spin_cards(C['moments'])).replace('{{SPINCAP}}', spin_caption(C['moments'][0])).replace('{{FEAT_IMGS}}', feat_imgs).replace('{{FEAT_LIST}}', feat_list).replace('{{RAIL1}}', rail(C['pools'][:7])).replace('{{RAIL2}}', rail(C['pools'][7:])).replace('{{DRIP0}}', DRIP0)
page = re.sub(r'\{\{FACES:([\w,]+)\}\}', lambda m: ''.join(face(f) for f in m.group(1).split(',')), page)
page = re.sub(r'\{\{CARD:([^:}]+):(\w*):([\w,]*)\}\}', lambda m: card(m.group(1), m.group(2), m.group(3).split(',') if m.group(3) else ()), page)
for k, v in {'RACK': rack, 'CHECK': CHECK, 'PLUS': PLUS, 'ARROW': ARROW}.items():
    page = page.replace('{{%s}}' % k, v)
# v12 grounds: every section is a shade of pastel pink, never white, and the section above drips into it.
# The colours sit here, in page order, so sections can move without the drips going wrong.
PINK, BLUSH, ROSE = '#FFC9E3', '#FFE4F0', '#FFD3E7'
GROUNDS = {'hero': PINK, 'what': BLUSH, 'fix': BLUSH, 'how': BLUSH, 'features': ROSE, 'drippy': PINK, 'groups': BLUSH, 'card': ROSE, 'recap': PINK,
           'why': BLUSH, 'build': PINK, 'join': BLUSH, 'faq': ROSE}
def grounds(html):
    """Tag each section with its ground role (data-g), the role above it when that differs (data-p, which draws the drips),
    and data-alt on every other section, which the pink-and-navy blocks palette turns navy."""
    role = {PINK: '1', BLUSH: '2', ROSE: '3'}
    prev, idx = None, 0
    def tag(m):
        nonlocal prev, idx
        g = role[GROUNDS.get(m.group(2), BLUSH)]
        attrs = f' data-g="{g}"' + (f' data-p="{prev}"' if prev and prev != g else '') + (' data-alt' if idx % 2 else '') + f' data-c="{idx % 4}"'
        prev, idx = g, idx + 1
        return m.group(1) + attrs
    html = re.sub(r'(<section class="[^"]*" id="([\w-]+)")', tag, html)
    return html.replace('<footer class="foot">', f'<footer class="foot" data-p="{prev}">')
page = grounds(page)
# each section gets a layer for the ripples, and a liquid edge where the section above pours into it (shown when it drips)
seam = iter(range(100))
page = re.sub(r'(<section class="sec [^"]*"[^>]*>)', lambda m: m.group(1) + '<i class="fx" aria-hidden="true"></i>' + drip_svg(next(seam)), page)
page = re.sub(r'(<footer class="foot"[^>]*>)', lambda m: m.group(1) + drip_svg(next(seam)), page)
page = GOO + '\n' + page
js = read('drippy.js') + '\n' + read('site.js')
used, cred = credits_for(page + js)
left = [x for x in re.findall(r'\{\{[^}]+\}\}', page) if x != '{{CREDITS}}']; assert not left, left
page = page.replace('{{CREDITS}}', 'Photos from <a href="https://unsplash.com/?utm_source=pool_website&amp;utm_medium=referral">Unsplash</a> by ' + ', '.join(f'<a href="{u}">{n}</a>' for n, u in cred) + '.')
css = read('site.css') + '\n' + read('hero.css')
head = (f'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        f'<title>Pool Homepage v12</title>\n<meta name="description" content="Pool homepage prototype v12: the social layer of money. Friend groups pool money first, spend together from one virtual card, and nobody fronts.">\n'
        f'<meta name="claude:viewport-fit-sides" content="cover">\n'
        f'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
        f'<link href="{FONTS}" rel="stylesheet">\n<style>\n{css}</style>\n')
body = f'{page}\n<script>\n{js}</script>\n'
# index.html is the published page: one full document. standalone.html is the same file, kept for local links.
doc = f'<!DOCTYPE html>\n<html lang="en"><head>\n{head}</head><body>\n{body}</body></html>\n'
(ROOT / 'index.html').write_text(doc)
(ROOT / 'standalone.html').write_text(doc)
frag = head + body
json.dump(sorted(used), open(ROOT / 'src/used-photos.json', 'w'))
print('index', len(frag) // 1024, 'KB,', len(used), 'photos,', len(cred), 'photographers')
