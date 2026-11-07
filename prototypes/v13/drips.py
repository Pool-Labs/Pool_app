"""The liquid edge between sections: an inline SVG per seam, the section above poured over the one below.
Fingers ooze out of the band and pull back, the band's edge swells, and drops gather at the long tips, stretch,
break off and fall. A goo filter (#goo in page.html) melts them into one liquid. Seeded, so every seam differs
but each build is the same. Pure SVG and CSS: it works without script and stops with reduced motion."""
import random

W, H, BAND = 1920, 220, 22  # viewBox width and height; the band's resting edge

def drip_svg(seed):
    r = random.Random(seed)
    els = [f'<rect x="-60" y="-80" width="{W + 120}" height="{80 + BAND}"/>']
    # swells: long, low blobs that lift the band's edge into slow waves
    x = r.uniform(-60, 0)
    while x < W + 80:
        rx, ry = r.uniform(90, 160), r.uniform(16, 26)
        els.append(f'<ellipse class="sw" cx="{x:.0f}" cy="{BAND - ry + r.uniform(1, 5):.0f}" rx="{rx:.0f}" ry="{ry:.0f}" style="--t:{r.uniform(5, 9):.1f}s;--l:-{r.uniform(0, 9):.1f}s"/>')
        x += rx * r.uniform(1.3, 1.9)
    # fingers: a neck that widens to a round bulb, hidden up in the band and oozing out of it
    x = r.uniform(30, 90)
    while x < W - 20:
        n = r.uniform(8, 15)                    # neck half width
        b = n * r.uniform(1.15, 1.35)           # bulb radius
        L = r.choice([r.uniform(48, 70), r.uniform(70, 110), r.uniform(110, 160), r.uniform(110, 160)])  # how far the tip hangs
        e = BAND + 6                            # just under the band's edge
        f = n + min(r.uniform(14, 24), max(5, (L - b - e) * .8))  # half width where the drip leaves the band
        y0 = e + (f - n) * .75                  # where the flare has narrowed into the neck
        d = (f'M{x - f:.0f} -40V{BAND + 1}C{x - n - (f - n) * .4:.1f} {BAND + 1} {x - n:.1f} {e:.0f} {x - n:.1f} {y0:.0f}C{x - n:.1f} {max(y0, L * .62):.0f} {x - b:.1f} {max(y0, L - 2.2 * b):.0f} {x - b:.1f} {L - b:.0f}'
             f'A{b:.1f} {b:.1f} 0 0 0 {x + b:.1f} {L - b:.0f}C{x + b:.1f} {max(y0, L - 2.2 * b):.0f} {x + n:.1f} {max(y0, L * .62):.0f} {x + n:.1f} {y0:.0f}C{x + n:.1f} {e:.0f} {x + n + (f - n) * .4:.1f} {BAND + 1} {x + f:.0f} {BAND + 1}V-40Z')
        t, l, k = r.uniform(6, 11), r.uniform(0, 11), r.uniform(.62, .84)  # k: how far it pulls back, as a scale
        o = (1 - k) * (L - b)
        els.append(f'<path class="fg" d="{d}" style="--t:{t:.1f}s;--l:-{l:.1f}s;--k:{k:.2f}"/>')
        if L > 60 and r.random() < .75:          # a drop gathers at this tip, breaks off and falls
            els.append(f'<circle class="dp" cx="{x:.0f}" cy="{L - b:.0f}" r="{b * .86:.1f}" style="--t:{t:.1f}s;--l:-{l:.1f}s;--o:-{o:.0f}px;--f:{r.uniform(H - L - 26, H - L - 8):.0f}px"/>')
        x += r.uniform(110, 250)
    return (f'<svg class="dedge" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">'
            f'<g filter="url(#goo)"><g class="pour">{"".join(els)}</g></g></svg>')

GOO = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="goo" x="-5%" y="-60%" width="110%" height="220%" color-interpolation-filters="sRGB">'
       '<feGaussianBlur stdDeviation="5.5"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -8"/></filter></svg>')
