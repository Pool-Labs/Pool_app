#!/usr/bin/env python3
"""Build the Claude Design brief as one PDF: the Markdown brief plus an appendix of pictures.

Run from the repo root. First capture the screenshots (local server up, see tools/site-qa/README.md):
    node tools/design-brief/shots.js
    python3 tools/design-brief/make_pdf.py
Needs: pip install markdown-it-py. Uses the preinstalled Playwright Chromium to print.

Inputs:  design-brief/Pool-Claude-Design-Brief.md
         .scratch/brief/shots/   (from shots.js)
         .scratch/brief/refs/    (the founder's own reference images)
         .scratch/brief/mobbin/  (his Mobbin saves, downloaded full size)
Output:  design-brief/Pool-Claude-Design-Brief.pdf
"""
import html
import json
import pathlib
import subprocess

from markdown_it import MarkdownIt

ROOT = pathlib.Path(__file__).resolve().parents[2]
MD = ROOT / 'design-brief/Pool-Claude-Design-Brief.md'
OUT = ROOT / 'design-brief/Pool-Claude-Design-Brief.pdf'
SC = ROOT / '.scratch/brief'
SHOTS, REFS, MOB = SC / 'shots', SC / 'refs', SC / 'mobbin'
LOGO = ROOT / 'prototypes/v12/assets/logo/pool-160.webp'
FONTS = ('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800'
         '&family=Fraunces:opsz,wght,SOFT,WONK@9..144,900,100,1&display=swap')

SECTIONS = {
    'hero': 'Hero: the tunnel of hangout photos around the headline, with the "Friday dinners" chip',
    'what': 'Money is social now: the whirlpool of friends\' plans',
    'how': 'How a pool works: one bubble per step, with loose chips over the photos',
    'features': 'Money that moves like your group: a photo and a Klarna-style list',
    'drippy': 'Meet Drippy: the mascot and one chat window',
    'card': 'Get your own custom Pool card: the card rack',
    'groups': 'A pool for every group you\'re in: the moving rails',
    'join': 'Get your group in first: the waitlist',
    'faq': 'Questions, answered',
    'foot': 'The footer: "Life\'s better pooled."',
}
HERO_SCROLL = ['Landing: the headline inside the tunnel.', 'Scrolling: the headline lifts and fades, and the tunnel blurs back.',
               'Then the first hangout fades up: Apt 4B\'s grocery run.']
DEMOS = [
    ('demo-drippy-options', 'Drippy finds three cabins that fit the budget. An example.'),
    ('demo-drippy-booked', 'On the group\'s yes, Drippy books and sends the receipt to all six. An example.'),
    ('demo-drippy-food', '"What did we spend on food?": one total and the rows on one scale. An example.'),
]
V14 = ['Landing: the same tunnel of hangouts.', 'Scrolling: six friends drop in with +$40 each.',
       'The water rises, and the chip counts up to 6 of 6.', 'The flood: "Everyone\'s in. Now spend it together."']
REF_IMGS = [
    ('2026-10-28T0640-3.webp', 'Pool\'s logo as Hussam sent it: an inflatable pool of coins and bills, with pink, yellow, '
     'blue and green splashes. Use it as it is. Never redraw or remake it.'),
    ('2026-10-28T1828-4.png', 'The bubbly POOL wordmark he sent as a type reference: blue, yellow, pink and green. '
     'This is the Titan One direction.'),
    ('2026-10-26T2320-2.jpg', 'His photo of a 70s sign. Its soft swash type led to Fraunces. Note the drop under the y: '
     'a liquid detail that suits Pool.'),
    ('2026-10-26T2320-1.webp', 'His early grass-cutout reference. Tried with a blue sky and dropped, because the built '
     'versions looked sloppy. Don\'t bring it back unless he asks.'),
]
MOBBIN = [
    ('02-grail-features', 'Grail, features', '"Maybe with each movement, or swipe, it shows a person or group of friends, '
     'with text that shows the progression from ‘the friend that never pays you back’ … to ‘Pool was created '
     'for the social lives that we share’."'),
    ('05-ramp-about', 'ramp.design, "Beyond the work"', '"Each card shows people in different hangouts and activities '
     'with social life on display, kind of similar to this example."'),
    ('09-squarespace', 'Squarespace, "Made with Squarespace"', '"Each card could be a hangout or image with '
     'people, friends or roommates doing different activities." The v12 tunnel hero grew from this.'),
    ('07-tinywins', 'TinyWins', '"If we can match these lifestyle shots with people, friends or roommates doing '
     'different activities, that would be cool."'),
    ('11-klarna-features', 'Klarna, "Designed around you"', '"Let\'s imitate this flow and vibe in general for the '
     'website if we can."'),
    ('12-klarna-cta', 'Klarna, "Use Klarna at brands you love"', '"If we can make lifestyle shots with people, friends '
     'or roommates doing different activities in each of these cards."'),
    ('06-hungry-tiger', 'Eat Hungry Tiger', '"Maybe we have the Pool logo here in a 3D version that flips around, and '
     'the money and coins fall over as well." Only ever with his own logo files, untouched.'),
    ('10-slush-hero', 'Slush, hero', 'Saved without a note. Later he said to forget Slush and Büro.'),
]
BLANK_SAVES = [
    ('Grail, hero', '"I love this style for the hero, the first screen someone sees. Same effects and movements with '
     'scrolling or touching, on mobile and desktop. Those cards can have images of people doing different activities, '
     'screenshots of plans, trips, and roommates doing groceries and paying rent."'),
    ('Atlas Card, hero', '"This could be used as transitions for the types of events, hangouts and scenarios where '
     'groups do something together through Pool. Each card brings in a different environment, hangout or scenario."'),
    ('ramp.design, hero', '"We can test this hero as well. Each card can be an actual card, or cards that show people in '
     'different hangouts and activities, or a mix of both."'),
    ('Büro, hero', '"Another example for the hero, with each quick image, gif or video a different hangout, scenario '
     'or lifestyle shot." Later dropped.'),
]


def img(p, alt):
    return f'<img src="{p.as_uri()}" alt="{html.escape(alt)}">'


def fig(p, cap):
    return f'<figure>{img(p, cap)}<figcaption>{html.escape(cap)}</figcaption></figure>'


def appendix():
    a = []
    d = sorted(SHOTS.glob('d-*.jpg'))
    m = sorted(SHOTS.glob('m-*.jpg'))
    cap = lambda f: SECTIONS.get(f.stem.split('-', 2)[2], f.stem)
    for n in range(0, len(d), 4):
        title = 'A. The site today, on desktop' + (' (continued)' if n else '')
        intro = ('<p class="lead">v12 after round 11, as it is on 11 November 2026, in its default look: the Pink '
                 'colourway, the Fade edges, Titan One with a Fraunces hero headline.</p>' if not n else '')
        a.append(f'<section class="ap"><h2>{title}</h2>{intro}<div class="g2">'
                 + ''.join(fig(p, f'{i + 1}. {cap(p)}') for i, p in enumerate(d) if n <= i < n + 4) + '</div></section>')
    hs = sorted(SHOTS.glob('hero-scroll-*.jpg'), key=lambda f: int(f.stem.split('-')[-1]))
    a.append('<section class="ap"><h2>A. The hero as you scroll</h2><div class="g2">'
             + ''.join(fig(p, c) for p, c in zip(hs, HERO_SCROLL)) + '</div></section>')
    a.append('<section class="ap"><h2>B. The site today, on an iPhone</h2><div class="g5">'
             + ''.join(fig(p, f'{i + 1}. {cap(p).split(":")[0]}') for i, p in enumerate(m)) + '</div></section>')
    a.append('<section class="ap"><h2>C. Drippy at work</h2><div class="g2">'
             + ''.join(fig(SHOTS / f'{k}.jpg', c) for k, c in DEMOS) + '</div></section>')
    pals = json.loads((SHOTS / 'palettes.json').read_text())
    for view, label in (('hero', 'the hero'), ('how', 'How a pool works')):
        a.append(f'<section class="ap"><h2>D. The eight colourways, on {label}</h2><div class="g3">'
                 + ''.join(fig(SHOTS / f'pal-{k}-{view}.jpg', name) for k, name in pals) + '</div></section>')
    a.append('<section class="ap tall"><h2>E. Type on the table</h2><p class="lead">The faces on the page now (Option 0) '
             'and the candidates, grouped by his two type references: the 70s sign and the POOL wordmark (both in section H). '
             'All are free Google Fonts.</p>' + img(SHOTS / 'type-specimen.jpg', 'Type specimen') + '</section>')
    a.append('<section class="ap"><h2>F. The eight Drippy characters</h2>'
             + fig(SHOTS / 'drippy-characters.jpg', 'The eight characters on v12: A Classic, B Sunnies, C Floatie, D Squish, '
                   'E Swoosh, F Coin buddy, G Icon, H Card holder. He hasn\'t picked one yet.') + '</section>')
    vs = sorted(SHOTS.glob('v14-hero-*.jpg'), key=lambda f: int(f.stem.split('-')[-1]))
    a.append('<section class="ap"><h2>G. v14\'s hero: the pool fills</h2><p class="lead">He liked this as what happens '
             'after the tunnel landing. In v14 it scrolls; the pictures are four moments of it.</p><div class="g2">'
             + ''.join(fig(p, c) for p, c in zip(vs, V14)) + '</div></section>')
    a.append('<section class="ap"><h2>H. Hussam\'s own references</h2><div class="g2 refs">'
             + ''.join(fig(REFS / f, c) for f, c in REF_IMGS) + '</div></section>')
    for n in range(0, len(MOBBIN), 4):
        title = 'I. His Mobbin saves, with his notes' + (' (continued)' if n else '')
        intro = ('<p class="lead">From his public collection "Pool website inspo". The quotes are his notes on each save.</p>'
                 if not n else '')
        a.append(f'<section class="ap"><h2>{title}</h2>{intro}<div class="g2">'
                 + ''.join(f'<figure>{img(MOB / (k + ".img"), t)}<figcaption><b>{html.escape(t)}.</b> {html.escape(c)}'
                           f'</figcaption></figure>' for k, t, c in MOBBIN[n:n + 4]) + '</div></section>')
    a.append('<section class="ap"><h2>I. Saves that captured as blank frames</h2><p class="lead">Mobbin captured these '
             'four as loading or blank frames, so open the live sites. His notes:</p><dl class="blank">'
             + ''.join(f'<dt>{html.escape(t)}</dt><dd>{html.escape(c)}</dd>' for t, c in BLANK_SAVES) + '</dl></section>')
    return '\n'.join(a)


CSS = """
@page{size:Letter}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 9.6pt/1.46 Figtree,system-ui,sans-serif;color:#172B47}
.cover{display:flex;align-items:center;gap:16pt;background:#FFC9E3;border-radius:16pt;padding:16pt 20pt;margin:0 0 14pt}
.cover img{width:68pt;height:auto;flex:none}
.cover h1{font:900 23pt/1.05 Fraunces,serif;font-variation-settings:'SOFT' 100,'WONK' 1;margin:0 0 4pt;letter-spacing:-.01em}
.cover p{margin:0;font-size:9.6pt;color:#5A2440}
h2{font:900 15pt/1.15 Fraunces,serif;font-variation-settings:'SOFT' 100,'WONK' 1;margin:18pt 0 6pt;padding-bottom:3pt;border-bottom:2.5px solid #FF4FA7;break-after:avoid}
h2+*{break-before:avoid}
p{margin:0 0 6pt}
ul,ol{margin:0 0 7pt;padding-left:16pt}
li{margin:1.5pt 0}
li>p{margin:0}
strong{font-weight:700}
a{color:#172B47;text-decoration-color:#FF4FA7}
code{font:500 8.4pt ui-monospace,SFMono-Regular,Menlo,monospace;background:#FFE4F0;padding:0 3pt;border-radius:3pt}
table{border-collapse:collapse;width:100%;font-size:8.4pt;line-height:1.35;margin:5pt 0 9pt}
th,td{border:1px solid #F2C2D8;padding:3.5pt 5pt;text-align:left;vertical-align:top}
th{background:#FFE4F0;font-weight:700}
tr{break-inside:avoid}
li table{margin-top:4pt}
.ap{break-before:page}
.ap h2{margin-top:0}
.lead{color:#5A2440;margin-bottom:8pt}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10pt 12pt}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10pt 10pt}
.g5{display:grid;grid-template-columns:repeat(5,1fr);gap:9pt 8pt}
figure{margin:0;break-inside:avoid}
figure img{display:block;width:100%;height:auto;border-radius:6pt;border:1px solid #F2C2D8}
.refs figure img{max-height:300pt;object-fit:contain;background:#fff}
.tall>img{display:block;height:8.6in;width:auto;max-width:100%;margin:0 auto;border-radius:6pt;border:1px solid #F2C2D8}
figcaption{font-size:7.8pt;line-height:1.35;color:#5A2440;margin-top:3pt}
dl.blank dt{font-weight:700;margin-top:8pt}
dl.blank dd{margin:2pt 0 0 0;color:#5A2440}
"""


def main():
    md = MD.read_text()
    body_md = md.split('\n## Appendix: pictures')[0]
    title_line, rest = body_md.split('\n', 1)
    title = title_line.lstrip('# ').strip()
    sub, rest = rest.strip().split('\n', 1)
    body = MarkdownIt('commonmark', {'html': False, 'linkify': False}).enable('table').render(rest)
    doc = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title)}</title>'
           f'<link href="{FONTS}" rel="stylesheet"><style>{CSS}</style></head><body>'
           f'<div class="cover">{img(LOGO, "Pool logo")}<div><h1>{html.escape(title)}</h1>'
           f'<p>{html.escape(sub)}</p></div></div>{body}{appendix()}</body></html>')
    out_html = SC / 'brief.html'
    out_html.write_text(doc)
    js = f"""
const {{ chromium }} = require('playwright');
(async () => {{
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto({out_html.as_uri()!r}, {{ waitUntil: 'networkidle' }});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({{ path: {str(OUT)!r}, format: 'Letter', printBackground: true,
    margin: {{ top: '0.5in', bottom: '0.55in', left: '0.6in', right: '0.6in' }},
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;text-align:center;font:7pt sans-serif;color:#8B6B7D">Pool · the brief for Claude Design · <span class=pageNumber></span> / <span class=totalPages></span></div>' }});
  await b.close();
}})();
"""
    subprocess.run(['node', '-e', js], check=True, cwd=ROOT)
    print(OUT.relative_to(ROOT), f'{OUT.stat().st_size / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
