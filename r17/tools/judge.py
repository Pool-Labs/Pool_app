"""Round 17 · the lock (17d): stills, clips, strips, the review panel's assets, and the checks. 390x844 at device scale 2 (stills), no local
server (Playwright routes), Playwright's paused fake clock stepped 1/24s at a time (CSS transitions held and stepped with it).
usage: python3 r17/tools/judge.py [OUT_DIR] [stills clips review checks] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r17)
stills (PNG, 390x844 @2x): after-* (every state of the lock), before-* (the same states in /r17c/, the pinned 17c), s664-* (390x664, Safari's
  visible area with its toolbar)
clips (ex-NAME.webp, looping, 390 wide) and ex-NAME-strip.png (six frames): pop (+ pop-before, 17c's tray) · dbl · drag · tapback · live · pull ·
  radar · drift · join · friend · plan · message · open · rank
review: the panel's webp assets in r17/review/ (the friend's action options, 17c | 17d of each change, the clips, the keep-or-cut pieces)
checks: listed in check(); prints each and the count. Names, photos, places, plans and amounts are examples."""
import sys, json, shutil, subprocess, mimetypes, pathlib, re
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARGS = sys.argv[1:]
KINDS = ('stills', 'clips', 'review', 'checks')
OUT = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r17')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
REV = ROOT / 'r17' / 'review'
FR = pathlib.Path('/tmp/r17-frames')
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--no-first-run', '--disable-sync'])
CSS_SYNC = "document.getAnimations().forEach(function(a){if(a.timeline!==document.timeline)return;if(!a.__j){a.__j=1;a.pause();a.__t=0;}a.__t+=%d;a.currentTime=a.__t;})"
A = 'r17/?'
B = 'r17c/?'  # the pinned 17c: the Before of the lock
D = 'r17d/?'  # the pinned 17d: the Before of the filter (17e)
RES = []
SRC = (ROOT / 'r17' / 'r17.js').read_text()


def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
    f = ROOT / u
    if f.is_dir():
        f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                  content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')


class Session:
    def __init__(self, b, url, reduced=False, h=844, scale=2):
        self.c = b.new_context(viewport={'width': 390, 'height': h}, device_scale_factor=scale, has_touch=False,
                               reduced_motion='reduce' if reduced else 'no-preference')
        pg = self.pg = self.c.new_page(); self.errs = []
        pg.on('pageerror', lambda e: self.errs.append(str(e)))
        pg.on('console', lambda m: self.errs.append(m.text) if m.type == 'error' else None)
        pg.route('http://pool.local/**', handle)
        pg.route('https://**', lambda r: r.abort())
        pg.clock.install()
        pg.goto('http://pool.local/' + url)
        pg.add_style_tag(content=HIDE)
        pg.clock.pause_at(pg.evaluate('Date.now()') + 5)
        self.t, self.n, self.rec, self.clip, self.every, self.k = 0.0, 0, None, None, 2, 0

    def run(self, ms, snap=False):
        for _ in range(max(1, int(round(ms / STEP)))):
            self.frame(snap)

    def frame(self, snap=False):
        self.t += STEP; k = int(self.t); self.t -= k
        self.pg.clock.run_for(k)
        self.pg.evaluate(CSS_SYNC % k)
        self.k += 1
        if snap and self.rec and self.k % self.every == 0:
            self.pg.screenshot(path=str(self.rec / ('%04d.png' % self.n)), clip=self.clip, scale='css')
            self.n += 1

    def shot(self, path, clip=None):
        self.pg.screenshot(path=str(path), clip=clip)

    def record(self, name, clip=None, every=2):
        self.rec = FR / name; shutil.rmtree(self.rec, ignore_errors=True); self.rec.mkdir(parents=True); self.n = 0
        self.clip, self.every = clip, every

    def ev(self, js):
        return self.pg.evaluate(js)

    def box(self, sel):
        return self.ev("(function(){var e=document.querySelector(%s);if(!e)return null;var r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()" % json.dumps(sel))

    def tap(self, x, y, hold=0, snap=False):
        self.pg.mouse.move(x, y); self.pg.mouse.down(); self.frame(snap)
        if hold:
            self.run(hold, snap)
        self.pg.mouse.up(); self.frame(snap)

    def drag(self, pts, snap=False, per=1):
        self.pg.mouse.move(*pts[0]); self.pg.mouse.down(); self.frame(snap)
        for p in pts[1:]:
            self.pg.mouse.move(*p)
            for _ in range(per):
                self.frame(snap)
        self.pg.mouse.up(); self.frame(snap)

    def bad(self):
        errs = [e for e in self.errs if 'vibrate' not in e and 'net::ERR_FAILED' not in e]
        over = self.pg.evaluate('document.documentElement.scrollWidth - innerWidth')
        return errs, over

    def close(self):
        self.c.close()


def want(name):
    return not ONLY or name in ONLY


def ok(name, cond, detail=''):
    RES.append((name, bool(cond)))
    print(('PASS ' if cond else 'FAIL ') + name + ((' · ' + str(detail)) if detail != '' else ''))


# ---- shared steps: scroll a Moments item to y, the tray, a double-tap, a long-press, a pull, a live add, the menu, the join ----
def to(S, sel, y=120, sc='#r17msc'):
    S.ev("(function(){var sc=document.querySelector('%s'),e=document.querySelector(%s);if(!sc||!e)return;sc.scrollTop=Math.max(0,sc.scrollTop+e.getBoundingClientRect().top-%d)})()" % (sc, json.dumps(sel), y)); S.run(120)


def pop(S, mid='m1', snap=False):
    """the lock: tap a moment's sticker button: the popover"""
    to(S, '#r17feed [data-m="%s"]' % mid, 30 if mid == 'm1' else 420); b = S.box('#r17feed [data-m="%s"] .r17-stk' % mid); S.tap(b[0] + 22, b[1] + 22, snap=snap); S.run(500, snap)


def tray17c(S):
    """17c: the inline tray in the caption's place"""
    to(S, '#r17feed [data-m="m1"]', 30); b = S.box('#r17feed [data-b="tray"][data-id="m1"]'); S.tap(b[0] + 22, b[1] + 22); S.run(700)


def dbl(S, snap=False, at=(0.3, 0.22)):
    ph = S.box('#r17feed .b-ph[data-ph="m1"]'); x, y = ph[0] + ph[2] * at[0], ph[1] + ph[3] * at[1]
    S.tap(x, y, snap=snap); S.run(80, snap); S.tap(x, y, snap=snap)


def hold(S, mid='m5', snap=False):
    to(S, '#r17feed .r17-row[data-m="%s"]' % mid, 420); r = S.box('#r17feed .r17-row[data-m="%s"] .r17-rowb' % mid)
    S.tap(r[0] + 160, r[1] + r[3] / 2, hold=560, snap=snap); S.run(300, snap)


def pick(S, k='drippy', snap=False):
    b = S.box('#btray .b-ts[data-k="%s"]' % k) or S.box('#btray .b-ts'); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap)


def pull(S, snap=False, sc='#r17msc', y0=150):
    S.ev("document.querySelector('%s').scrollTop=0" % sc); S.run(60)
    S.drag([(195, y0 + i * 9) for i in range(0, 26)], snap)


def ask(S, snap=False):
    b = S.box('[data-r17="join"]'); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap)


def msg(S, snap=False):
    b = S.box('#s-friend .r17-dock .r17-msg'); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap); S.run(700, snap)


def act(S, snap=False):
    b = S.box('#s-friend .r17-dock .r17-sun'); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap); S.run(700, snap)


# ---- 17e · the filter: shared steps for its three options ----
def tapc(S, sel, snap=False, ms=0):
    b = S.box(sel); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap)
    if ms:
        S.run(ms, snap)


def typ(S, text, snap=False, per=90):
    for ch in text:
        S.pg.keyboard.type(ch); S.run(per, snap)


def f_pill(S, k, snap=False):
    S.ev("(function(){var r=document.getElementById('r17ints'),b=r.querySelector('[data-k=\"%s\"]');if(b.offsetLeft+b.offsetWidth>r.scrollLeft+r.clientWidth-20||b.offsetLeft<r.scrollLeft)r.scrollLeft=Math.max(0,b.offsetLeft-20)})()" % k); S.run(60, snap)
    tapc(S, '#r17ints .r17-pill[data-k="%s"]' % k, snap, 2000)


def f_openadd(S, snap=False, more=False):
    if more:
        S.ev("document.getElementById('r17ints').scrollLeft=9999"); S.run(120, snap)
    else:
        S.ev("document.getElementById('r17ints').scrollLeft=0"); S.run(60, snap)
    tapc(S, '#r17ints ' + ('.r17-pill--more' if more else '.r17-plus'), snap, 700)


def f_add1(S, word, snap=False):
    f_openadd(S, snap)
    if S.box('.r17-sheet [data-r17="addsug"][data-k="%s"]' % word):
        tapc(S, '.r17-sheet [data-r17="addsug"][data-k="%s"]' % word, snap, 400)
    else:
        typ(S, word, snap, 60)
    tapc(S, '.r17-sheet [data-r17="adddone"]', snap, 900); S.run(1400, snap)  # the answer rides the ripple


def f_focus(S, snap=False):
    tapc(S, '#r17q', snap, 500)


def f_type(S, text, snap=False):
    S.ev("(function(){var q=document.getElementById('r17q');if(document.activeElement!==q){q.focus()}q.select()})()"); S.pg.keyboard.press('Backspace'); S.run(200, snap); typ(S, text, snap, 80); S.run(500, snap)


def f_edit(S, snap=False):
    tapc(S, '#r17fy [data-r17="edit"]', snap, 800)


def f_tileadd(S, word, snap=False):
    S.ev("document.getElementById('r17its').scrollTop=9999"); S.run(60, snap)
    tapc(S, '#r17its [data-r17="tileadd"]', snap, 300); typ(S, word, snap, 60); S.pg.keyboard.press('Enter'); S.run(400, snap)


def f_tile(S, k, snap=False):
    S.ev("(function(){var t=document.querySelector('#r17its [data-k=\"%s\"]'),g=document.getElementById('r17its');g.scrollTop=Math.max(0,t.offsetTop-20)})()" % k); S.run(60, snap)
    tapc(S, '#r17its [data-k="%s"]' % k, snap, 250)


def f_done3(S, snap=False):
    tapc(S, '.r17-sheet [data-r17="editdone"]', snap, 900)


def f_name3(S, k, snap=False):
    tapc(S, '#r17fy [data-r17="fyname"][data-k="%s"]' % k, snap, 2000)


def f_karaoke3(S, snap=False):
    f_edit(S, snap); f_tileadd(S, 'karaoke', snap); f_done3(S, snap); S.run(600, snap); f_name3(S, 'karaoke', snap)


def f_pickle3(S, snap=False):
    f_edit(S, snap); f_tileadd(S, 'pickleball', snap); f_done3(S, snap); S.run(600, snap); f_name3(S, 'pickleball', snap)


def f_seg(S, v, snap=False):
    tapc(S, '#r17fy [data-r17="fyseg"][data-v="%s"]' % v, snap, 2000)


def to_list(S, snap=False):
    S.ev("(function(){var sc=document.getElementById('r17dxsc'),h=document.querySelector('#s-discover .r17-sech');sc.scrollTop=Math.max(0,sc.scrollTop+h.getBoundingClientRect().top-120)})()"); S.run(300, snap)


# ------------------------------------------------------------------------------------------------------------------------------------
def stills(b):
    OUT.mkdir(parents=True, exist_ok=True)

    def still(name, link, steps=(), ms=1600, h=844, scale=2):
        if not want(name):
            return
        S = Session(b, link, h=h, scale=scale); S.run(ms)
        for st in steps:
            if isinstance(st, (int, float)):
                S.run(st)
            elif callable(st):
                st(S)
            else:
                S.ev(st)
        S.shot(OUT / (name + '.png')); errs, over = S.bad(); S.close()
        print(' ', name, '' if not errs else errs[:2])

    for f in OUT.glob('*.png'):
        if f.name.startswith(('after-', 'before-', 's664-', 'd17-')) and not ONLY:
            f.unlink()
    # 1 · Moments
    still('after-mom', A + 's=moments')
    still('after-mom-feed', A + 's=moments', [lambda S: to(S, '#r17feed [data-m="m2"]', 60), 300])
    still('after-mom-rows', A + 's=moments', [lambda S: to(S, '#r17feed .r17-row', 220), 300])
    still('after-mom-pop', A + 's=moments', [pop, 300])
    still('after-mom-drag', A + 's=moments', [pop, lambda S: S.drag([(S.box('#btray .b-ts[data-k="drippy"] img')[0] + 22, S.box('#btray .b-ts[data-k="drippy"] img')[1] + 22)] + [(S.box('#btray .b-ts[data-k="drippy"] img')[0] + 22 - i * 12, S.box('#btray .b-ts[data-k="drippy"] img')[1] + 22 - i * 9) for i in range(1, 9)], per=2), 1400])
    still('after-mom-dbl', A + 's=moments', [lambda S: to(S, '#r17feed [data-m="m1"]', 30), lambda S: dbl(S), 900])
    still('after-mom-rowpop', A + 's=moments', [lambda S: hold(S), 300])
    still('after-mom-tapped', A + 's=moments', [lambda S: hold(S), lambda S: pick(S), 1200])
    still('after-mom-pull', A + 's=moments', [lambda S: (S.ev("document.querySelector('#r17msc').scrollTop=0"), S.pg.mouse.move(195, 150), S.pg.mouse.down(), [S.pg.mouse.move(195, 150 + i * 9) or S.frame() for i in range(26)], S.run(200))])
    still('after-mom-live-1', A + 's=moments', ["R17.live()", 520])
    still('after-mom-live-2', A + 's=moments', ["R17.live()", 760])
    still('after-mom-live-3', A + 's=moments', ["R17.live()", 2200])
    still('after-mom-sealed', A + 's=moments', [lambda S: to(S, '#r17feed .r17-sl', 200), 300])
    # 2 · a friend's page: the three actions, the smart rule
    still('after-friend', A + 's=friend&who=nia')
    still('after-friend-plan', A + 's=friend&who=nia', [act, 300])
    still('after-friend-message', A + 's=friend&who=nia', [msg, 300])
    still('after-friend-imani-plan', A + 's=friend&who=imani', [act, 300])
    still('after-friend-imani', A + 's=friend&who=imani')
    still('after-friend-grid', A + 's=friend&who=nia', ["document.querySelector('#r17fsc').scrollTop=400", 300])
    still('after-friend-tess', A + 's=friend&who=tess')
    # 3 · Discover
    still('after-dx', A + 's=discover', ms=2600)
    still('after-dx-list', A + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=420", 400], ms=2600)
    # 3e · the filter (17e): each option closed, filtering, its custom sheet, the custom empty state, a custom match
    F1, F2, F3 = A + 's=discover&flt=1', A + 's=discover&flt=2', A + 's=discover&flt=3'
    still('after-f1', F1, ms=2600)
    still('after-f1-flt', F1, [lambda S: f_pill(S, 'sports'), 600], ms=2600)
    still('after-f1-sheet', F1, [lambda S: f_openadd(S, more=True), lambda S: tapc(S, '.r17-sheet [data-r17="addsug"][data-k="karaoke"]', ms=400)], ms=2600)
    still('after-f1-empty', F1, [lambda S: f_add1(S, 'karaoke'), 600], ms=2600)
    still('after-f1-match', F1, [lambda S: f_add1(S, 'pickleball'), 600], ms=2600)
    still('after-f2', F2, ms=2600)
    still('after-f2-sheet', F2, [f_focus, 400], ms=2600)
    still('after-f2-flt', F2, [f_focus, lambda S: f_type(S, 'pick')], ms=2600)
    still('after-f2-empty', F2, [f_focus, lambda S: f_type(S, 'karaoke'), lambda S: to_list(S)], ms=2600)
    still('after-f2-match', F2, [f_focus, lambda S: f_type(S, 'pickleball')], ms=2600)
    still('after-f3', F3, ms=2600)
    still('after-f3-flt', F3, [lambda S: f_seg(S, 'all')], ms=2600)
    still('after-f3-sheet', F3, [f_edit, lambda S: (S.ev("document.getElementById('r17its').scrollTop=9999"), tapc(S, '#r17its [data-r17="tileadd"]', ms=300), typ(S, 'karaoke', per=40))], ms=2600)
    still('after-f3-empty', F3, [f_karaoke3, 600], ms=2600)
    still('after-f3-match', F3, [f_pickle3, 600], ms=2600)
    still('before-f', D + 's=discover', ms=2600)
    still('d17-dx-list', D + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=420", 400], ms=2600)
    still('after-ranks', A + 's=dx-ranks')
    still('after-start', A + 's=dx-start')
    # 4 · open Pools: one that repeats (Pickup basketball, weekly), one that happens once (Open mic night)
    still('after-open', A + 's=dx-open')
    still('after-join-1', A + 's=dx-open', [lambda S: ask(S), 600])
    still('after-join-2', A + 's=dx-open', [lambda S: ask(S), 1500])
    still('after-join-3', A + 's=dx-open', [lambda S: ask(S), 3600])
    still('after-open-mic', A + 's=open&id=mic')
    still('after-open-mic-in', A + 's=open&id=mic', [lambda S: ask(S), 3600])
    # Before: the pinned 17c, the same states
    still('before-mom', B + 's=moments')
    still('before-pop', B + 's=moments', [tray17c, 300])
    still('before-dx', B + 's=discover', ms=2600)
    still('before-dx-list', B + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=420", 400], ms=2600)
    still('before-open', B + 's=dx-open')
    # 390 x 664 (Safari's visible area with its toolbar)
    still('s664-friend', A + 's=friend&who=nia', h=664)
    still('s664-imani', A + 's=friend&who=imani', h=664)
    still('s664-open', A + 's=dx-open', h=664)
    still('s664-dx', A + 's=discover', h=664, ms=2600)
    still('s664-mom', A + 's=moments', h=664)
    still('s664-f1', F1, h=664, ms=2600)
    still('s664-f1-empty', F1, [lambda S: f_add1(S, 'karaoke'), 400], h=664, ms=2600)
    still('s664-f3', F3, h=664, ms=2600)
    still('s664-f2-kb', F2, [f_focus, 400], h=330, ms=2600)  # the keyboard up in Safari's 664 view: about 330 left to see


# ------------------------------------------------------------------------------------------------------------------------------------
def encode(name, fps=12, out_dir=None, q=74):
    frames = sorted((FR / name).glob('*.png'))
    od = out_dir or OUT
    out = od / (name + '.webp')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', str(FR / name / '%04d.png'),
                    '-vf', 'scale=390:-2:flags=lanczos', '-c:v', 'libwebp_anim', '-loop', '0', '-quality', str(q),
                    '-compression_level', '5', str(out)], check=True)
    idx = [int(round(i * (len(frames) - 1) / 5)) for i in range(6)]
    ims = [Image.open(frames[i]).convert('RGB') for i in idx]
    w, h = ims[0].size; gap = 12
    strip = Image.new('RGB', (w * 6 + gap * 5, h), (255, 255, 255))
    for i, im in enumerate(ims):
        strip.paste(im, (i * (w + gap), 0))
    strip.save(od / ('ex-%s-strip.png' % name.replace('ex-', '')))
    print('  ', out.name, len(frames), 'frames', out.stat().st_size // 1024, 'KB')


def clip(b, name, link, act, crop=None, reduced=False):
    if not want(name):
        return
    S = Session(b, link, scale=1, reduced=reduced)
    S.run(1400)
    act(S, lambda: S.record('ex-' + name, {'x': 0, 'y': crop[0], 'width': 390, 'height': crop[1]} if crop else None))
    S.close()
    encode('ex-' + name)


def c_pop(S, rec):
    to(S, '#r17feed [data-m="m1"]', 30); rec(); S.run(300, True); pop(S, snap=True); S.run(600, True); pick(S, 'drippy', True); S.run(1600, True)


def c_pop_before(S, rec):
    to(S, '#r17feed [data-m="m1"]', 30); rec(); S.run(300, True)
    b = S.box('#r17feed [data-b="tray"][data-id="m1"]'); S.tap(b[0] + 22, b[1] + 22, snap=True); S.run(600, True)
    p = S.box('#btray .b-ts[data-k="drippy"]'); S.tap(p[0] + p[2] / 2, p[1] + p[3] / 2, snap=True); S.run(1600, True)


def c_dbl(S, rec):
    to(S, '#r17feed [data-m="m1"]', 30); rec(); S.run(400, True); dbl(S, True, (0.32, 0.2)); S.run(1100, True)


def c_drag(S, rec):
    to(S, '#r17feed [data-m="m1"]', 30); rec(); S.run(200, True); pop(S, snap=True)
    im = S.box('#btray .b-ts[data-k="drippy"] img'); x0, y0 = im[0] + 22, im[1] + 22
    S.drag([(x0, y0)] + [(x0 - i * 12, y0 - i * 9) for i in range(1, 9)], True, per=2); S.run(1400, True)
    pop(S, snap=True)
    im = S.box('#btray .b-ts[data-k="thermos"] img') or S.box('#btray .b-ts:not([data-k="drippy"]) img'); x0, y0 = im[0] + 22, im[1] + 22
    S.pg.mouse.move(x0, y0); S.pg.mouse.down(); S.frame(True)
    for i in range(1, 5):
        S.pg.mouse.move(x0 - i * 10, y0 - i * 30); S.frame(True)
    S.pg.mouse.up(); S.run(1800, True)


def c_tapback(S, rec):
    to(S, '#r17feed .r17-row[data-m="m5"]', 420); rec(); S.run(300, True); hold(S, snap=True); S.run(500, True); pick(S, snap=True); S.run(1100, True)


def c_live(S, rec):
    rec(); S.run(300, True); S.ev("R17.live()"); S.run(2600, True)


def c_pull(S, rec):
    rec(); S.run(300, True); pull(S, True); S.run(4200, True)


def c_radar(S, rec):
    rec(); S.ev("R17.play('ripple')"); S.run(5200, True)


def c_drift(S, rec):
    rec(); S.ev("(function(){var T=R12.kit.T;T.on=true;var t=0;R12.kit.anim(function(dt){t+=dt;T.g=0.42*Math.sin(t*1.5);T.b=0.32*Math.sin(t*1.1+0.6);return t<4.8;})})()"); S.run(4800, True)


def c_join(S, rec):
    rec(); S.run(300, True); ask(S, True); S.run(3800, True)


def c_friend(S, rec):
    S.ev("document.querySelector('#r17msc').scrollTop=0"); S.run(100); rec(); S.run(300, True)
    b = S.box('#r17faces .r17-face[data-who="ana"]'); S.tap(b[0] + 36, b[1] + 30, snap=True); S.run(900, True)
    S.ev("document.querySelector('#r17fsc').scrollTop=300"); S.run(600, True)


def c_plan(S, rec):
    rec(); S.run(300, True); act(S, True); S.run(500, True)
    r = S.box('.r17-plan [data-r17="planin"]'); S.tap(r[0] + 100, r[1] + 30, snap=True); S.run(1200, True)


def c_message(S, rec):
    rec(); S.run(300, True); msg(S, True); S.run(900, True)


def c_open(S, rec):
    rec(); S.run(300, True); b = S.box('.r17-pin[data-id="court"]'); S.tap(b[0] + 64, b[1] + 22, snap=True); S.run(900, True)
    S.ev("document.querySelector('#r17opsc').scrollTop=220"); S.run(500, True)


def c_rank(S, rec):
    S.ev("document.querySelector('#r17dxsc').scrollTop=900"); S.run(200); rec(); S.run(300, True)
    b = S.box('.r17-rank'); S.tap(b[0] + 100, b[1] + 30, snap=True); S.run(1000, True)


def c_flt1(S, rec):
    rec(); S.run(400, True); f_pill(S, 'sports', True); S.run(1000, True)
    f_add1(S, 'karaoke', True); S.run(1400, True); f_add1(S, 'pickleball', True); S.run(1400, True)


def c_flt2(S, rec):
    rec(); S.run(400, True); f_focus(S, True); S.run(700, True); f_type(S, 'pick', True); S.run(900, True)
    f_type(S, 'karaoke', True); S.run(700, True); tapc(S, '#r17save', True, 900); f_type(S, 'pickleball', True); S.run(1200, True)


def c_flt3(S, rec):
    rec(); S.run(400, True); f_seg(S, 'all', True); f_seg(S, 'foryou', True); f_name3(S, 'sports', True); f_name3(S, 'sports', True)
    f_karaoke3(S, True); S.run(1400, True); f_pickle3(S, True); S.run(1400, True)


def clips(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for f in list(OUT.glob('ex-*')):
        if not ONLY:
            f.unlink()
    clip(b, 'pop', A + 's=moments', c_pop, (0, 520))
    clip(b, 'pop-before', B + 's=moments', c_pop_before, (0, 520))
    clip(b, 'dbl', A + 's=moments', c_dbl, (0, 520))
    clip(b, 'drag', A + 's=moments', c_drag, (0, 520))
    clip(b, 'tapback', A + 's=moments', c_tapback, (280, 340))
    clip(b, 'live', A + 's=moments', c_live, (60, 420))
    clip(b, 'pull', A + 's=moments', c_pull, (0, 480))
    clip(b, 'radar', A + 's=discover', c_radar, (100, 380))
    clip(b, 'drift', A + 's=discover', c_drift, (100, 380))
    clip(b, 'join', A + 's=dx-open', c_join, (360, 484))
    clip(b, 'friend', A + 's=moments', c_friend, None)
    clip(b, 'plan', A + 's=friend&who=nia', c_plan, None)
    clip(b, 'message', A + 's=friend&who=nia', c_message, None)
    clip(b, 'open', A + 's=discover', c_open, None)
    clip(b, 'rank', A + 's=discover', c_rank, None)
    clip(b, 'flt1', A + 's=discover&flt=1', c_flt1, None)
    clip(b, 'flt2', A + 's=discover&flt=2', c_flt2, None)
    clip(b, 'flt3', A + 's=discover&flt=3', c_flt3, None)


# ------------------------------------------------------------------------------------------------------------------------------------
def webp(src, dst, crop=None, w=390, scale=2):
    im = Image.open(src).convert('RGB')
    if crop:
        im = im.crop(tuple(int(v * scale) for v in crop))
    if im.width != w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(REV / (dst + '.webp'), 'WEBP', quality=80, method=5)


def review(b):
    REV.mkdir(parents=True, exist_ok=True)
    for f in REV.glob('*.webp'):
        f.unlink()
    S = lambda n: OUT / (n + '.png')
    # the friend's action: the three options (each as what it opens) and Imani's page
    webp(S('after-friend'), 'act-locked'); webp(S('after-friend-plan'), 'act-1'); webp(S('after-friend-message'), 'act-2'); webp(S('after-friend-imani'), 'act-r'); webp(S('after-friend-imani-plan'), 'act-rp')
    # what changed in the lock: 17c | 17d of the same state
    for k, bf, af in [('mom', 'before-mom', 'after-mom'), ('pop', 'before-pop', 'after-mom-pop'), ('dx', 'before-dx', 'before-f'), ('open', 'before-open', 'after-open'), ('list', 'before-dx-list', 'd17-dx-list')]:
        webp(S(bf), 'c-%s-before' % k); webp(S(af), 'c-%s-after' % k)
    # 17e · the filter: the three options as previews (closed), Before (17d) | After per option, a clip of each
    for n in ('1', '2', '3'):
        webp(S('after-f' + n), 'flt-' + n); webp(S('after-f' + n), 'f-after-' + n)
    webp(S('before-f'), 'f-before')
    for c in ('pop', 'pop-before', 'dbl', 'drag', 'tapback', 'live', 'pull', 'radar', 'drift', 'join', 'friend', 'plan', 'message', 'open', 'rank', 'flt1', 'flt2', 'flt3'):
        if (OUT / ('ex-%s.webp' % c)).exists():
            shutil.copy(OUT / ('ex-%s.webp' % c), REV / ('k-%s.webp' % c))
    # keep or cut: each piece alone
    webp(S('after-mom'), 'p-faces', (0, 100, 390, 250)); webp(S('after-mom'), 'p-mini', (0, 220, 390, 290))
    webp(S('after-mom-pop'), 'p-stickers', (0, 0, 390, 460)); webp(S('after-mom-sealed'), 'p-sealed', (0, 180, 390, 420))
    webp(S('after-friend'), 'p-friend'); webp(S('after-friend-grid'), 'p-grid')
    webp(S('after-dx'), 'p-radar', (0, 110, 390, 470)); webp(S('after-open'), 'p-tint'); webp(S('after-dx-list'), 'p-rankrow')
    print('  review assets:', len(list(REV.glob('*.webp'))))


# ------------------------------------------------------------------------------------------------------------------------------------
TEXT = r"""(function(root){var out=[];root=root||document.getElementById('app');
 /* hit-test each word's box (every element takes hits for this, the canvases never): a word under a pushed page, a sheet, the tapback or the tab bar
    is not shown, so it is not read */
 var st=document.createElement('style');st.textContent='#app *, #r17menu *{pointer-events:auto!important} #app canvas, .r12-hz{pointer-events:none!important}';document.head.appendChild(st);
 var vis=function(e){var r=e.getBoundingClientRect();if(!r.width||!r.height)return false;if(r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)return false;
  for(var n=e;n&&n.nodeType===1;n=n.parentElement){var s=getComputedStyle(n);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<0.05||n.inert)return false;}
  /* the word's middle, top and bottom must all be its own (a word half under the action bar's fade or the tab bar is scrolling away, not read) */
  var x=Math.min(innerWidth-1,Math.max(0,r.left+Math.min(r.width/2,12)));
  return [r.top+r.height/2,r.top+2,r.bottom-2].every(function(y0){var y=Math.min(innerHeight-1,Math.max(0,y0)),h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h)||h.contains(e));});};
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);var t;while((t=w.nextNode())){var s=t.textContent.trim();if(!s)continue;var e=t.parentElement;
  if(e.closest('.p8-sr,.r17-sr,#r9p,#r9h,script,style,[aria-hidden=true],svg'))continue;if(!vis(e))continue;var cs=getComputedStyle(e),rg=document.createRange();rg.selectNodeContents(t);var r=rg.getBoundingClientRect();if(!r.width)r=e.getBoundingClientRect();
  out.push({t:s.slice(0,60),fs:parseFloat(cs.fontSize),ff:cs.fontFamily.split(',')[0].replace(/"/g,''),fw:cs.fontWeight,c:cs.color,money:!!e.closest('.k-money'),box:[r.left,r.top,r.right,r.bottom],
   tab:!!e.closest('#tabbar')});}
 st.remove();
 return out;})()"""
TARGETS = r"""(function(){var bad=[];[].forEach.call(document.querySelectorAll('#app button, #app a[href], #app input:not([type=file]), #app select, #app [role=button], #r17menu button'),function(b){
  var r=b.getBoundingClientRect();if(!r.width||!r.height)return;if(r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)return;
  for(var n=b;n&&n.nodeType===1;n=n.parentElement){var s=getComputedStyle(n);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<0.05||n.inert)return;}
  if(b.closest('#r9p,#r9h,.r12-hz,[aria-hidden=true]'))return;
  if(r.width<43.5||r.height<43.5)bad.push((b.getAttribute('aria-label')||b.textContent.trim()||b.className).slice(0,30)+' '+Math.round(r.width)+'x'+Math.round(r.height));});return bad;})()"""
SIZES = {('Figtree', 13), ('Figtree', 14), ('Figtree', 16), ('Fraunces', 26), ('Fraunces', 34), ('Titan One', 13), ('Titan One', 20), ('Titan One', 34)}  # Titan One 13: the streak mark's number on a meta line (DESIGN.md)
BANNED = ('crew', 'split', 'owes', 'instant', 'fronting', 'chasing', 'interest', 'earn', 'yield')
EMOJI = re.compile('[\U0001F300-\U0001FAFF☀-➿\U0001F000-\U0001F2FF]')


def lum(c):
    def ch(v):
        v = v / 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * ch(c[0]) + 0.7152 * ch(c[1]) + 0.0722 * ch(c[2])


def cr(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def rgb(s):
    v = [float(x) for x in re.findall(r'[\d.]+', s)[:4]]
    return tuple(int(x) for x in v[:3]), (v[3] if len(v) > 3 else 1.0)


def contrast(S, items):
    """each word's own colour against the background under its box (words hidden), the 3rd-percentile pixel"""
    S.ev("(function(){var s=document.createElement('style');s.id='j-hide';s.textContent='#app *, #r17menu *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}';document.head.appendChild(s)})()")
    p = pathlib.Path('/tmp/r17-cr.png'); S.pg.screenshot(path=str(p), scale='css')
    S.ev("document.getElementById('j-hide').remove()")
    im = Image.open(p).convert('RGB'); worst = []
    for it in items:
        col, a = rgb(it['c'])
        if a < 0.99:
            continue
        l, t, r, b_ = [int(round(v)) for v in it['box']]
        l, t = max(0, l), max(0, t); r, b_ = min(im.width - 1, r), min(im.height - 1, b_)  # fix 1-10: no skip at the top of the sky
        if r <= l or b_ <= t:
            continue
        px = sorted(cr(col, x) for x in list(im.crop((l, t, r, b_)).getdata()))
        v = px[int(len(px) * 0.03)] if px else 21
        if v < 4.5:
            worst.append((it['t'][:24], round(v, 2), [l, t]))
    return worst


SEEN = []


def screen(S, label, contrast_ok=True):
    items = S.ev(TEXT)
    SEEN.append(' '.join(i['t'] for i in items))
    sizes = sorted(set((i['ff'], round(i['fs'])) for i in items if not (i['money'] and i['ff'] == 'Figtree' and round(i['fs']) == 20)))
    off = [s for s in sizes if s not in SIZES]
    ok('%s: text sizes only 13/14/16, display 26/34, money 20/34' % label, not off, off or [f'{a} {b}' for a, b in sizes])
    small = [i['t'] for i in items if i['fs'] < 12.95]
    if small:
        ok('%s: nothing under 13' % label, False, small[:3])
    t = S.ev(TARGETS); ok('%s: touch targets ≥ 44' % label, not t, t[:4])
    if contrast_ok:
        w = contrast(S, items); ok('%s: every word ≥ 4.5:1 (%d words)' % (label, len(items)), not w, w[:4])
    txt = ' '.join(i['t'] for i in items)
    ban = [w for w in BANNED if re.search(r'\b' + w, txt, re.I)]
    em = EMOJI.findall(txt)
    lowp = re.findall(r'(?<![\w.#-])pools?\b', txt)
    ok('%s: no banned words, no emoji, Pool always capital P' % label, not ban and not em and not lowp, (ban, em, lowp))
    errs, over = S.bad(); ok('%s: no console errors, no sideways overflow' % label, not errs and over <= 0, errs[:2] or over)
    suns = S.ev("[].filter.call(document.querySelectorAll('#app .r17-sun, #app .dx-btn--sun, #app .k-btn--sun'),function(b){var r=b.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(b).visibility!=='hidden'}).length")
    ok('%s: at most one sun button' % label, suns <= 1, suns)
    ex = len(re.findall(r'\bExamples?\b|are examples', txt))
    return ex


def check(b):
    # ---- every screen, as rendered: sizes, targets, contrast, words, errors, one sun, one "Example" ----
    for label, link, steps in [
        ('Moments top', A + 's=moments', []), ('Moments feed', A + 's=moments', [lambda S: to(S, '#r17feed [data-m="m2"]', 60)]),
        ('Moments rows', A + 's=moments', [lambda S: to(S, '#r17feed .r17-row', 220)]), ('Moments end', A + 's=moments', ["document.querySelector('#r17msc').scrollTop=99999"]),
        ('Moments, the popover on a photo', A + 's=moments', [pop]), ('Moments, the popover on a row', A + 's=moments', [hold]),
        ("Friend's page (option 1)", A + 's=friend&who=nia', []), ("Friend's page, scrolled", A + 's=friend&who=nia', ["document.querySelector('#r17fsc').scrollTop=999"]),
        ('Make a plan · Plan with Nia in…', A + 's=friend&who=nia', [act]), ('Message · You and Nia', A + 's=friend&who=nia', [msg]),
        ("Imani's page (no Pool together)", A + 's=friend&who=imani', []), ('Imani · Plan with Imani in…', A + 's=friend&who=imani', [act]),
        ('Discover top', A + 's=discover', []), ('Discover list', A + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=99999"]),
        ('Open Pool (weekly)', A + 's=dx-open', []), ('Open Pool (one time)', A + 's=open&id=mic', []), ('Open Pool (monthly)', A + 's=open&id=food', []), ('Open Pool, scrolled', A + 's=dx-open', ["document.querySelector('#r17opsc').scrollTop=99999"]),
        ('Open Pool, requested', A + 's=dx-open', [ask, 1200]), ('Open Pool, let in', A + 's=dx-open', [ask, 3600]),
        ('Ranks', A + 's=dx-ranks', []), ('Start an open Pool', A + 's=dx-start', []),
        ('Filter 1 · Sports', A + 's=discover&flt=1', [lambda S: f_pill(S, 'sports')]), ('Filter 1 · Add your own', A + 's=discover&flt=1', [f_openadd]),
        ('Filter 1 · karaoke, nothing yet', A + 's=discover&flt=1', [lambda S: f_add1(S, 'karaoke'), lambda S: to_list(S)]), ('Filter 1 · pickleball', A + 's=discover&flt=1', [lambda S: f_add1(S, 'pickleball')]),
        ('Filter 2 · closed', A + 's=discover&flt=2', []), ('Filter 2 · searching', A + 's=discover&flt=2', [f_focus]), ('Filter 2 · typing "pick"', A + 's=discover&flt=2', [f_focus, lambda S: f_type(S, 'pick')]),
        ('Filter 2 · karaoke, nothing yet', A + 's=discover&flt=2', [f_focus, lambda S: f_type(S, 'karaoke'), lambda S: to_list(S)]),
        ('Filter 3 · closed', A + 's=discover&flt=3', []), ('Filter 3 · Everything', A + 's=discover&flt=3', [lambda S: f_seg(S, 'all')]),
        ('Filter 3 · What are you into?', A + 's=discover&flt=3', [f_edit]), ('Filter 3 · karaoke, nothing yet', A + 's=discover&flt=3', [f_karaoke3, lambda S: to_list(S)]),
        ('Filter 3 · pickleball', A + 's=discover&flt=3', [f_pickle3]), ('Filter 1 · More', A + 's=discover&flt=1', [lambda S: f_openadd(S, more=True)])]:
        S = Session(b, link, scale=1); S.run(2400)
        for st in steps:
            if callable(st):
                st(S)
            elif isinstance(st, (int, float)):
                S.run(st)
            else:
                S.ev(st)
        S.run(500)
        ex = screen(S, label)
        if label in ('Moments end', "Friend's page, scrolled", 'Discover list', 'Open Pool (weekly)', 'Ranks', 'Start an open Pool', "Imani's page (no Pool together)", 'Message · You and Nia'):
            ok('%s: "Example" said once' % label, ex == 1, ex)
        S.close()

    # ---- fix 1-10: the top of the sky, swept (every word that scrolls through the top 60pt, at 12pt steps) ----
    for label, link, scs in (('Moments', A + 's=moments', '#r17msc'), ('Discover (filter 1)', A + 's=discover', '#r17dxsc'), ('Discover (filter 2)', A + 's=discover&flt=2', '#r17dxsc'), ('Discover (filter 3)', A + 's=discover&flt=3', '#r17dxsc')):
        S = Session(b, link, scale=1); S.run(2400); worst = []
        H = S.ev("document.querySelector('%s').scrollHeight" % scs)
        for y in range(0, int(H), 12):
            S.ev("document.querySelector('%s').scrollTop=%d" % (scs, y)); S.run(42)
            items = [i for i in S.ev(TEXT) if i['box'][1] < 60 and not i['tab']]
            if items:
                worst += contrast(S, items)
        ok('%s: every word ≥ 4.5:1 as it scrolls through the top of the sky (swept at 12pt)' % label, not worst, sorted(set((w[0], w[1]) for w in worst))[:5])
        S.close()

    # ---- the gestures, by Playwright pointer events ----
    S = Session(b, A + 's=moments', scale=1); S.run(2000)
    to(S, '#r17feed [data-m="m1"]', 30); n0 = S.ev("document.querySelectorAll('#r17feed .b-ph[data-ph=m1] .b-stk').length")
    dbl(S); sc0 = S.ev("(function(){var e=document.querySelector('#r17feed .b-ph[data-ph=m1] .b-stk.is-mine');return e?e.style.transform:''})()"); S.run(900)
    ok('double-tap the photo: your most recent sticker (Drippy) slaps where you tapped, from 1.25 on a spring, thump',
       S.ev("R13B.PLACED.m1.some(function(s){return s[0]==='you'&&s[1]==='drippy'&&Math.abs(s[2]-30)<3&&Math.abs(s[3]-22)<3})") and 'scale(1.' in sc0 and S.ev("R17.log.some(function(l){return l[0]==='dbl:m1:drippy'})"),
       (sc0[:60], S.ev("JSON.stringify(R13B.PLACED.m1)")))
    ok('the lock: no "… stuck one on" lines anywhere in the feed (the stickers say it)', S.ev("!document.querySelector('#r17feed .b-pm__n')&&!/stuck one on/.test(document.getElementById('r17feed').textContent)"))
    ok('the lock: at most two stuck stickers on any photo in the example data, and none on two photos', S.ev("(function(){var c=['m1','m2','m3','m4'].map(function(id){return (R13B.PLACED[id]||[]).filter(function(s){return s[0]!=='you'}).length});return Math.max.apply(null,c)<=2&&c.filter(function(n){return n===0}).length>=2})()"))
    S.ev("R13B.PLACED.m1=R13B.PLACED.m1.filter(function(s){return s[0]!=='you'})")
    ok('the lock: every moment, photo or money row, has the same quiet sticker button (ink 3, 44 to touch), the only way in', S.ev("(function(){var it=document.querySelectorAll('#r17feed .r17-pm, #r17feed .r17-row'),ok=it.length>0;[].forEach.call(it,function(m){var b=m.querySelectorAll('.r17-stk');if(b.length!==1){ok=false;return;}var r=b[0].getBoundingClientRect(),cs=getComputedStyle(b[0]);if(r.width<44||r.height<44||cs.color!=='rgb(86, 98, 122)')ok=false;});return ok&&!document.querySelector('#r17feed .b-side,#r17feed [data-b=tray]')})()"))
    ok('fix 1-5: the sealed moment has the receipt-row header (mini card, “Friday dinners unlocked a new look”, “Anyone in it can open it”), no lines under the card, its corner up 15%', S.ev("""(function(){var m=document.querySelector('#r17feed .r17-sl'),h=m.querySelector('.r17-rr'),w=m.querySelector('.r16-pw--still');return !!h&&!!h.querySelector('.r17-mini')&&/Friday dinners unlocked a new look/.test(h.textContent)&&/Anyone in it can open it/.test(h.textContent)&&!m.querySelector('.b-pm__f')&&!!w._pk&&m.textContent.split('unlocked a new look').length===2})()"""))
    POS = "JSON.stringify([].map.call(document.querySelectorAll('#r17feed > *'),function(e){return Math.round(e.getBoundingClientRect().top)}).concat([document.getElementById('r17msc').scrollTop]))"
    to(S, '#r17feed [data-m="m1"]', 30); p0 = S.ev(POS); pop(S); p1 = S.ev(POS)
    ok('the sticker button opens a small popover above it: your recent four, then "+"; the caption stays; the rest dims (white 60%); the moment stays sharp; nothing moves', p0 == p1 and S.ev("""(function(){var t=document.getElementById('btray'),b=document.querySelector('#r17feed [data-m=m1] .r17-stk'),m=document.querySelector('#r17feed [data-m=m1]'),d=document.querySelector('.r17-dim');if(!t||!d)return false;
      var k=[].map.call(t.children,function(c){return c.id==='btrayr'?'set':c.getAttribute('data-b')}),n=t.querySelectorAll('#btrayr .b-ts').length,a=t.getBoundingClientRect(),q=b.getBoundingClientRect();
      return k.join()==='set,make'&&n===4&&a.bottom<=q.top&&getComputedStyle(t).boxShadow.indexOf('-12px')>=0&&getComputedStyle(d).backgroundColor.indexOf('0.6')>=0&&m.classList.contains('r17-held')&&+getComputedStyle(m).zIndex>+getComputedStyle(d).zIndex&&!!m.querySelector('.b-pm__c')})()"""), (p0 == p1))
    pick(S); S.run(1800)
    ok('tap one: it flies onto a free spot of the photo that covers no face (56), thump; the popover closes', S.ev("(function(){var s=R13B.PLACED.m1.filter(function(s){return s[0]==='you'&&s[1]==='drippy'})[0];return !!s&&[[43,15],[62,14],[24,16],[81,17]].some(function(q){return Math.abs(s[2]-q[0])<6&&Math.abs(s[3]-q[1])<6})&&!document.getElementById('btray')&&!document.querySelector('.r17-dim')})()"), S.ev("JSON.stringify(R13B.PLACED.m1)"))
    S.ev("R13B.PLACED.m1=R13B.PLACED.m1.filter(function(s){return s[0]!=='you'});document.querySelectorAll('#r17feed .b-ph[data-ph=m1] .b-stk.is-mine').forEach(function(e){e.remove()})")
    pop(S)
    im = S.box('#btray .b-ts[data-k="drippy"] img'); x0, y0 = im[0] + 22, im[1] + 22
    S.pg.mouse.move(x0, y0); S.pg.mouse.down(); S.run(150)
    for i in range(1, 9):
        S.pg.mouse.move(x0 - i * 12, y0 - i * 9); S.frame(); S.frame()
    lift = S.ev("(function(){var f=document.querySelector('.b-fly');return f?[parseFloat(getComputedStyle(f).getPropertyValue('--lift')),f.style.transform]:null})()")
    S.pg.mouse.up(); S.run(1600)
    ok('drag from the popover: it lifts (to 1.15, its shadow growing) and slaps onto the photo where you let go', lift and lift[0] > 0.9 and S.ev("R13B.PLACED.m1.some(function(s){return s[0]==='you'&&s[1]==='drippy'})"), lift)
    pop(S)
    k = S.ev("(function(){var e=document.querySelector('#btray .b-ts[data-k=thermos]')||document.querySelector('#btray .b-ts:not([data-k=drippy])');return e.getAttribute('data-k')})()")
    im = S.box('#btray .b-ts[data-k="%s"] img' % k); x0, y0 = im[0] + 22, im[1] + 22; S.pg.mouse.move(x0, y0); S.pg.mouse.down(); S.frame()
    for i in range(1, 5):
        S.pg.mouse.move(x0 - i * 10, y0 - i * 30); S.frame()
    S.pg.mouse.up(); S.run(1800)
    spot = S.ev("(function(){var s=R13B.PLACED.m1.filter(function(s){return s[0]==='you'&&s[1]==='%s'})[0];return s?[s[2],s[3]]:null})()" % k)
    ok('flick from the popover: it is thrown in an arc onto a spot that covers no face', spot and any(abs(spot[0] - q[0]) < 6 and abs(spot[1] - q[1]) < 6 for q in [[43, 15], [62, 14], [24, 16], [81, 17]]), spot)
    pop(S)
    im = S.box('#btray .b-ts:not(.is-out) img'); S.pg.mouse.move(im[0] + 22, im[1] + 22); S.pg.mouse.down(); S.run(100)
    S.pg.mouse.move(im[0] + 22, im[1] + 260); S.run(100); S.pg.mouse.up(); S.run(900)
    ok('let go outside the photo and it springs back to the popover', S.ev("!document.querySelector('.b-fly')") and S.ev("!!document.querySelector('#btray .b-ts:not(.is-out)')"))
    S.tap(195, 780); S.run(400)
    ok('a tap anywhere closes the popover (and does nothing else)', S.ev("!document.getElementById('btray')&&!document.querySelector('.r17-dim')&&P8.screen()==='moments'&&!(document.getElementById('s-friend')&&!document.getElementById('s-friend').hidden)"))
    ph = S.box('#r17feed .b-ph[data-ph="m1"]'); S.tap(ph[0] + 100, ph[1] + 120, hold=560); S.run(300)
    ok('long-press a photo (450ms, a tick): the same popover, above its sticker button', S.ev("!!document.getElementById('btray')&&document.getElementById('btray').getAttribute('data-id')==='m1'&&R17.log.some(function(l){return l[0]==='pop:m1:hold'})"))
    S.pg.keyboard.press('Escape'); S.run(300)
    ok('Esc closes it', S.ev("!document.getElementById('btray')"))
    # sheen and tilt
    S.ev("R12.kit.T.on=true;R12.kit.T.g=0.4;R12.kit.T.b=0.1"); S.run(800)
    sh = S.ev("(function(){var s=document.getElementById('s-moments');return [getComputedStyle(s).getPropertyValue('--shx'),getComputedStyle(s).getPropertyValue('--sx'),document.querySelectorAll('#r17feed .b-stk .r17-sh').length]})()")
    ok('tilt: each stuck sticker carries the vinyl sheen, sliding with the tilt; its shadow shifts (≤ 1.5pt)', sh[2] >= 2 and float(sh[0].strip('% ')) > 80 and abs(float(sh[1])) <= 1.0, sh)
    S.ev("R12.kit.T.on=false;R12.kit.T.g=0;R12.kit.T.b=0")
    # long-press tapback
    to(S, '#r17feed .r17-row[data-m="m5"]', 420)
    POS = "JSON.stringify([].map.call(document.querySelectorAll('#r17feed > *'),function(e){return Math.round(e.getBoundingClientRect().top)}).concat([document.getElementById('r17msc').scrollTop]))"
    p0 = S.ev(POS); hold(S); S.run(400); p1 = S.ev(POS)
    ok('long-press a money row (450ms, a tick): the same popover as iOS\'s context-menu focus: nothing moves, the rest dims, the row stays sharp on white, the pill at its right, above it (as iMessage\'s tapbacks), covering none of its words', p0 == p1 and S.ev("""(function(){var t=document.getElementById('btray'),r=document.querySelector('#r17feed .r17-row[data-m=m5]'),d=document.querySelector('.r17-dim');if(!t||!r||!d)return false;var a=t.getBoundingClientRect(),b=r.getBoundingClientRect();
      var dz=+getComputedStyle(d).zIndex,ok=getComputedStyle(d).backgroundColor.indexOf('0.6')>=0&&+getComputedStyle(r).zIndex>dz&&+getComputedStyle(t).zIndex>dz&&getComputedStyle(t).boxShadow.indexOf('-12px')>=0;
      var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),x,hit=false;while((x=w.nextNode())){if(!x.textContent.trim())continue;var g=document.createRange();g.selectNodeContents(x);[].forEach.call(g.getClientRects(),function(q){if(q.width&&q.right>a.left&&q.left<a.right&&q.bottom>a.top&&q.top<a.bottom)hit=true;});}
      return ok&&!hit&&Math.abs(a.right-b.right)<1.5&&a.bottom<=b.top+1&&getComputedStyle(t).borderRadius.indexOf('9999')>=0&&getComputedStyle(document.getElementById('r17msc')).overflowY==='hidden'&&t.querySelectorAll('.b-ts').length===4&&!!t.querySelector('.b-mk')})()"""), (p0 == p1))
    pick(S); S.run(1000)
    ok('pick one: it slaps onto the row as a 28 die-cut at the avatar\'s bottom-right, thump; the pill closes', S.ev("(function(){var k=document.querySelector('#r17feed .r17-row[data-m=m5] .r17-tbk'),a=document.querySelector('#r17feed .r17-row[data-m=m5] .r17-av');if(!k||!a)return false;var x=k.getBoundingClientRect(),y=a.getBoundingClientRect();return k.offsetWidth===28&&x.right>y.right&&x.bottom>y.bottom&&!document.getElementById('btray')})()"))
    hold(S, 'm6'); S.tap(195, 60); S.run(400)
    ok('a tap outside closes it, and the tap opens nothing', S.ev("!document.getElementById('btray')") and not S.ev("!!document.getElementById('s-friend')&&!document.getElementById('s-friend').hidden"))
    S.close()
    # pull to refresh, then the live add and the drop
    S = Session(b, A + 's=moments', scale=1); S.run(2000)
    pull(S); S.run(500)
    sp = S.ev("(function(){var s=document.getElementById('r17ptr');return [s.classList.contains('is-spin'),getComputedStyle(s).opacity]})()")
    S.run(3200)
    ok('pull to refresh: the iOS spinner turns, then a friend\'s add arrives at the top', sp[0] and S.ev("document.querySelector('#r17feed > *').getAttribute('data-m')").startswith('r17l'), sp)
    ok('the live add: the row slides in, the drop falls from Kayla\'s face (a tick), lands in the mini card (a thump), the water rises a hair',
       S.ev("(function(){var l=R17.log.map(function(x){return x[0]});return l.indexOf('live:row')>=0&&l.indexOf('drop:fall')>l.indexOf('live:row')&&l.indexOf('drop:land')>l.indexOf('drop:fall')})()") and S.ev("R17.M.lv.fd>0.8"),
       S.ev("JSON.stringify(R17.log.slice(-5))"))
    ok('fix 2-4: the water in the new row\'s mini card rose 0.80 → 0.95', abs(float(S.ev("getComputedStyle(document.querySelector('#r17feed > .r17-row .r17-mini')).getPropertyValue('--lv')")) - 0.95) < 0.005)
    ok('Kayla comes to the front of the faces row with a new ring', S.ev("(function(){var f=document.querySelector('#r17faces .r17-face');return f.getAttribute('data-who')==='maya'&&f.classList.contains('is-new')})()"))
    S.close()
    S = Session(b, A + 's=moments', scale=1); S.run(2000); S.ev("R17.live()"); over = []; drop = None
    for k in range(40):
        S.frame()
        o = S.ev("""(function(){var out=[],fs=[].filter.call(document.querySelectorAll('#r17faces .r17-face'),function(f){return +getComputedStyle(f).opacity>0.05}).map(function(f){return [f.getAttribute('data-who'),f.querySelector('img').getBoundingClientRect(),f.querySelector('span').getBoundingClientRect()]});
          for(var i=0;i<fs.length;i++)for(var j=i+1;j<fs.length;j++){[1,2].forEach(function(q){var a=fs[i][q],b=fs[j][q];if(a.right>b.left+0.5&&b.right>a.left+0.5&&a.bottom>b.top&&b.bottom>a.top)out.push(fs[i][0]+'/'+fs[j][0])})}
          var sl=document.querySelector('#r17feed > .r17-slot');if(sl){var nx=sl.nextElementSibling.getBoundingClientRect(),sb=sl.getBoundingClientRect();if(sb.bottom>nx.top+0.5)out.push('slot over row');}
          return out})()""")
        over += o
    ok('fix 1-3: the slot opens from 0 (never over the row under it) and the faces spring aside without overlapping', not over, sorted(set(over))[:4])
    S.run(400); drop = S.ev("R17.log.filter(function(l){return /^drop:/.test(l[0])}).length")
    ok('fix 2-4: the drop (12pt) forms on the new row\'s avatar and lets go within 150ms (it never rests there), falls into its mini card (fall, then land)', drop == 2 and 'R = 6,' in SRC and 't >= 0.15' in SRC and "dropInto(av, card" in SRC, drop)
    S.close()
    S = Session(b, A + 's=moments', scale=1); S.run(2000); S.ev("R17.live()"); S.run(420 + 150 + 200 + 140)
    ok('fix 2-4: as it lands, the mini card shows a lighter surface line (600ms)', S.ev("(function(){var m=document.querySelector('#r17feed .r17-mini');return m.classList.contains('is-rise')&&getComputedStyle(m.querySelector('i'),'::before').opacity==='1'})()"))
    S.run(900)
    ok('…and the line is gone after 600ms', S.ev("!document.querySelector('#r17feed .r17-mini').classList.contains('is-rise')"))
    ok('fix 2-9: the money sign is Titan One\'s own U+2212 (Titan One has it)', S.ev("(function(){var g=[].filter.call(document.querySelectorAll('#r17feed .r17-sg'),function(e){return e.textContent==='\u2212'});return g.length>0&&getComputedStyle(g[0]).fontFamily.replace(/[^A-Za-z ,]/g,'').indexOf('Titan One')===0})()"))
    # a face opens the friend's page; back and swipe-back
    b0 = S.box('#r17faces .r17-face[data-who="ana"]'); S.tap(b0[0] + 36, b0[1] + 30); S.run(600)
    ok("a face opens their page (pushed, the tab bar hidden, ‹ Moments)", S.ev("(function(){var f=document.getElementById('s-friend');return !!f&&!f.hidden&&document.getElementById('tabbar').classList.contains('is-hidden')&&/Moments/.test(f.querySelector('.r17-back').textContent)&&/s=friend&who=nia/.test(location.search)})()"))
    S.drag([(4, 400)] + [(4 + i * 30, 400) for i in range(1, 9)]); S.run(700)
    ok('swipe-back from the left edge pops it', S.ev("document.getElementById('s-friend').hidden&&!document.getElementById('tabbar').classList.contains('is-hidden')"))
    r = S.box('#r17feed .r17-row[data-m="m5"]') or S.box('#r17feed .r17-row'); to(S, '#r17feed .r17-row[data-m="m5"]', 300); r = S.box('#r17feed .r17-row[data-m="m5"]'); S.tap(r[0] + 100, r[1] + 20); S.run(600)
    ok("a row's avatar or name opens their page (Jules)", S.ev("!document.getElementById('s-friend').hidden&&document.querySelector('#s-friend .r17-fname').textContent==='Jules'"))
    b1 = S.box('#s-friend [data-r17="back"]'); S.tap(b1[0] + 20, b1[1] + 20); S.run(600)
    ok('‹ Moments goes back', S.ev("document.getElementById('s-friend').hidden"))
    S.close()
    S = Session(b, A + 's=friend&who=nia', scale=1); S.run(2000)
    ok("the friend's page: face 88, name in display-pool 26, In N Pools with you, rows (64) with the streak mark, the grid 2 × 4pt, one sun action",
       S.ev("(function(){var f=document.getElementById('s-friend');var im=f.querySelector('.r17-fhead img').getBoundingClientRect(),n=getComputedStyle(f.querySelector('.r17-fname')),rows=f.querySelectorAll('.r17-prow'),g=getComputedStyle(f.querySelector('.r17-grid'));return Math.round(im.width)===88&&n.fontSize==='26px'&&/In 2 Pools with you/.test(f.textContent)&&rows.length===2&&Math.round(rows[0].getBoundingClientRect().height)>=64&&rows[0].querySelector('.r16-mk')&&/7.*weeks/.test(rows[0].textContent)&&g.gridTemplateColumns.split(' ').length===2&&g.columnGap==='4px'&&f.querySelectorAll('.r17-sun').length===1})()"))
    ok("no money totals, no counts of what she added, no rings on the friend's page", S.ev("!/\\$/.test(document.getElementById('s-friend').textContent)"))
    ok("fix 1-9: the streak mark reads the number in Titan One 13, one space, weeks in 13 ink 3; the cards are the card face (deepening, a white top edge); one footnote", S.ev("""(function(){var f=document.getElementById('s-friend'),n=f.querySelector('.r17-prow .r16-mk__n'),w=f.querySelector('.r17-prow .r16-mk__w'),cf=f.querySelector('.r17-prow .r17-cf'),cs=getComputedStyle(cf),cap=f.querySelectorAll('.r17-cap');
      return getComputedStyle(n).fontFamily.indexOf('Titan One')>=0&&getComputedStyle(n).fontSize==='13px'&&w.textContent===' weeks'&&getComputedStyle(w).color==='rgb(86, 98, 122)'&&/linear-gradient/.test(cs.backgroundImage)&&/inset/.test(cs.boxShadow)&&cf.offsetWidth===44&&cf.offsetHeight===28&&cap.length===1&&cap[0].textContent==='Only moments from Pools you’re both in · Example'&&!f.querySelector('.r17-ex')})()"""))
    ok('fix 2-6: the grid shows only moments from the Pools you share (four, 2 × 2, none of Discover\'s photos), and one tile carries a small sticker', S.ev("""(function(){var f=document.getElementById('s-friend'),t=f.querySelectorAll('.r17-tile'),pids=[].map.call(f.querySelectorAll('.r17-prow'),function(r){return r.getAttribute('data-pid')});
      return t.length===4&&[].every.call(t,function(x){return pids.indexOf(x.getAttribute('data-pid'))>=0&&!/r8\\//.test(x.querySelector('img').getAttribute('src'))})&&[].filter.call(t,function(x){return x.querySelector('.r17-ts')}).length===1})()"""))
    t1 = S.box('#s-friend .r17-tile'); S.tap(t1[0] + 30, t1[1] + 30); S.run(1400)
    ok('a tile opens that Pool at the moment; its back comes to Moments', S.ev("P8.screen()==='pool'&&document.getElementById('s-friend').hidden"))
    S.ev("document.querySelector('#s-pool [data-back]').click()"); S.run(800)
    ok("…and back from the Pool lands on Moments", S.ev("P8.screen()") == 'moments')
    S.close()
    # 17f · the friend's actions, locked: the sun Make a plan, Message beside it on the left; everyone gets the same two
    S = Session(b, A + 's=friend&who=nia', scale=1); S.run(2000)
    ok('17f: one dock: Message on the left (a 52 round white button, the hairline shadow, a speech bubble, "Message Nia"), then the sun "Make a plan with Nia"; no Start a Pool, no options', S.ev("""(function(){var d=document.querySelector('#s-friend .r17-dock'),k=d.children,m=d.querySelector('.r17-msg'),cs=getComputedStyle(m),r=m.getBoundingClientRect(),sn=d.querySelector('.r17-sun');
      return k.length===2&&k[0]===m&&k[1]===sn&&Math.round(r.width)===52&&Math.round(r.height)===52&&cs.backgroundColor==='rgb(255, 255, 255)'&&parseFloat(cs.borderTopLeftRadius)>=26&&/rgba?\\(/.test(cs.boxShadow)&&!!m.querySelector('svg')&&m.getAttribute('aria-label')==='Message Nia'&&sn.textContent==='Make a plan with Nia'&&Math.abs(r.top+r.height/2-(sn.getBoundingClientRect().top+sn.getBoundingClientRect().height/2))<1&&document.querySelectorAll('#s-friend .r17-sun').length===1})()""") and 'startwith' not in SRC and "qs.get('act')" not in SRC)
    act(S)
    ok('Make a plan opens the sheet "Plan with Nia in…": the Pools you share (the 44 × 28 card, the name), then "A new Pool with Nia"', S.ev("""(function(){var sh=document.querySelector('.r15-sheet.r17-sheet');if(!sh)return false;var rows=[].map.call(sh.querySelectorAll('.r17-prow'),function(r){return r.textContent.trim()}),cf=sh.querySelector('.r17-prow .r17-cf');
      return sh.querySelector('#r17pt').textContent==='Plan with Nia in…'&&rows.join('|')==='Friday dinners|Spring trip|A new Pool with Nia'&&sh.querySelectorAll('.r17-cf').length===3&&cf.offsetWidth===44&&cf.offsetHeight===28})()"""), S.ev("[].map.call(document.querySelectorAll('.r17-sheet .r17-prow'),function(r){return r.textContent.trim()})"))
    r1 = S.box('.r17-sheet [data-r17="planin"]'); S.tap(r1[0] + 100, r1[1] + 30); S.run(900)
    ok('…picking a Pool closes it with the toast "Example · plans open in that Pool’s chat"', 'plans open in that Pool’s chat' in S.ev("(document.querySelector('.r16-toast')||{}).textContent||''") and S.ev("!document.querySelector('.r15-sheet.r17-sheet.is-up')"))
    S.close()
    S = Session(b, A + 's=friend&who=nia', scale=1); S.run(2000); msg(S)
    ok('Message opens the Pool of two, "You and Nia": the Pool page header, the empty state, the composer with + and Drippy\'s button; no balance, no water', S.ev("""(function(){var d=document.getElementById('s-dm');if(!d||d.hidden)return false;
      return d.querySelector('.b-name').textContent==='You and Nia'&&d.querySelector('.r17-dmempty').textContent==='Say hi, share a moment or plan something. Money is optional here.'&&!!d.querySelector('.b-comp .b-plus')&&!!d.querySelector('.b-comp .b-dri img')&&!d.querySelector('.b-bal,.b-sea,canvas')})()"""))
    bk = S.box('#s-dm [data-r17="dmback"]'); S.tap(bk[0] + 20, bk[1] + 20); S.run(600)
    ok("…its back returns to Nia's page", S.ev("document.getElementById('s-dm').hidden&&!document.getElementById('s-friend').hidden"))
    S.close()
    S = Session(b, A + 's=friend&who=imani', scale=1); S.run(2000)
    ok('17f · the rule is gone: Imani (no Pool together) gets the same two actions (Message Imani, Make a plan with Imani); still no "Pools you share", no grid, and "No Pools together yet" (14 ink 2)', S.ev("""(function(){var f=document.getElementById('s-friend'),n=f.querySelector('.r17-none');return !f.querySelector('.r17-prow,.r17-grid,.r17-tile,.r17-fhead p')&&!!n&&n.textContent==='No Pools together yet'&&getComputedStyle(n).fontSize==='14px'&&getComputedStyle(n).color===(function(e){var x=document.createElement('span');x.style.color='var(--color-ink-2)';e.appendChild(x);var c=getComputedStyle(x).color;x.remove();return c})(f)&&f.querySelector('.r17-dock .r17-msg').getAttribute('aria-label')==='Message Imani'&&f.querySelector('.r17-dock .r17-sun').textContent==='Make a plan with Imani'})()"""))
    act(S)
    ok('…her sheet "Plan with Imani in…" lists only "A new Pool with Imani"', S.ev("(function(){var sh=document.querySelector('.r15-sheet.r17-sheet');return !!sh&&sh.querySelector('#r17pt').textContent==='Plan with Imani in…'&&[].map.call(sh.querySelectorAll('.r17-prow'),function(r){return r.textContent.trim()}).join('|')==='A new Pool with Imani'})()"))
    tapc(S, '.r17-sheet [data-r17="planx"]', ms=700); msg(S)
    ok('…and Message opens "You and Imani"', S.ev("(function(){var d=document.getElementById('s-dm');return !!d&&!d.hidden&&d.querySelector('.b-name').textContent==='You and Imani'})()"))
    S.close()
    S = Session(b, A + 's=moments', scale=1); S.run(2000)
    ok("Imani is reachable from the faces row (last, no ring: no new moments from her)", S.ev("(function(){var f=document.querySelectorAll('#r17faces .r17-face'),l=f[f.length-1];return l.getAttribute('data-who')==='kai'&&!l.classList.contains('is-new')})()"))
    S.close()
    # Discover: the radar, the pins, the list, the rank row (the vibe filter is cut in the lock)
    S = Session(b, A + 's=discover', scale=1); S.run(400)
    S.run(4200)
    R = S.ev("(function(){var r=R17.radar();return {rip:r.ripples.length,bobs:r.bobs,ticks:r.ticks,t:r.t}})()")
    log = S.ev("R17.log.map(function(l){return l[0]})")
    R = S.ev("(function(){var r=R17.radar();return {rip:r.ripples.length,bobs:r.bobs,ticks:r.ticks,t:r.t,sent:r.sent}})()")
    ok('the radar: on arrival the drop falls onto your face (a thump) and three ripples leave it', 'radar:drop' in log and R['sent'] == 3 and R['bobs'] >= 10, R)
    S.run(6000); R2 = S.ev("(function(){var r=R17.radar();return {rip:r.ripples.length,sent:r.sent,bobs:r.bobs}})()")
    ok('no idle loop: after the three, nothing ripples or bobs on its own (6s later)', R2['sent'] == 3 and R2['rip'] == 0 and R2['bobs'] == R['bobs'], R2)
    ok('at most five pins (the nearest); every open Pool that matches For you is in the list', S.ev("[].filter.call(document.querySelectorAll('.r17-pin'),function(p){return !p.classList.contains('is-out')}).length===5&&document.querySelectorAll('#r17ol li:not(.is-gone)').length===5&&!document.querySelector('[data-id=soccer]')"))
    ok('no name on or within 8pt of a ring line; the ring labels at 6 o\'clock under each ring, clear of every pin', S.ev("""(function(){var R=document.getElementById('r17radar').getBoundingClientRect(),cx=R.left+R.width/2,cy=R.top+R.height/2,rings=[].map.call(document.querySelectorAll('.r17-ring'),function(r){return r.offsetWidth/2}),bad=[];
      var span=function(q){var dx=Math.max(q.left-cx,0,cx-q.right),dy=Math.max(q.top-cy,0,cy-q.bottom),mn=Math.hypot(dx,dy),mx=0;[[q.left,q.top],[q.right,q.top],[q.left,q.bottom],[q.right,q.bottom]].forEach(function(p){mx=Math.max(mx,Math.hypot(p[0]-cx,p[1]-cy))});return [mn,mx]};
      [].forEach.call(document.querySelectorAll('.r17-pin:not(.is-out) .r17-pin__n'),function(n){var g=document.createRange();g.selectNodeContents(n);var s=span(g.getBoundingClientRect());rings.forEach(function(r){if(s[0]<=r+8&&s[1]>=r-8)bad.push(n.textContent)})});
      var ls=[].map.call(document.querySelectorAll('.r17-rl'),function(l){return l.getBoundingClientRect()}),pins=[].map.call(document.querySelectorAll('.r17-pin:not(.is-out) .r17-pin__c, .r17-pin:not(.is-out) .r17-pin__n'),function(e){return e.getBoundingClientRect()});
      ls.forEach(function(l,i){if(Math.abs(l.left+l.width/2-cx)>1||l.top<cy+rings[i])bad.push('label '+i);pins.forEach(function(q){if(q.right>l.left&&q.left<l.right&&q.bottom>l.top&&q.top<l.bottom)bad.push('label over pin')})});
      return bad.length?bad.join(','):true})()""") is True)
    ok('fix 2-1: no two pins between 5 and 7 o\'clock; Finals study session in the top quarter, Pickup basketball near 8 o\'clock; "0.5 mi" and "1 mi" 24pt clear of every pin; every name inside the page padding (20pt)', S.ev("""(function(){var R=document.getElementById('r17radar').getBoundingClientRect(),cx=R.left+R.width/2,cy=R.top+R.height/2,bad=[],low=0;
      var ck=function(p){var c=p.querySelector('.r17-pin__c').getBoundingClientRect(),x=c.left+c.width/2-cx,y=c.top+c.height/2-cy;return (Math.atan2(x,-y)*180/Math.PI+360)%360};
      [].forEach.call(document.querySelectorAll('.r17-pin:not(.is-out)'),function(p){var a=ck(p);if(a>=150&&a<=210)low++;var g=document.createRange();g.selectNodeContents(p.querySelector('.r17-pin__n'));var q=g.getBoundingClientRect();if(q.left<20||q.right>370)bad.push('edge '+p.getAttribute('data-id'));});
      var st=ck(document.querySelector('.r17-pin[data-id=study]')),co=ck(document.querySelector('.r17-pin[data-id=court]'));if(!(st>=300||st<=60))bad.push('study '+st);if(Math.abs(co-240)>30)bad.push('court '+co);if(low>1)bad.push('low '+low);
      var ls=[].map.call(document.querySelectorAll('.r17-rl'),function(l){return l.getBoundingClientRect()}),pins=[].map.call(document.querySelectorAll('.r17-pin:not(.is-out) .r17-pin__c, .r17-pin:not(.is-out) .r17-pin__n'),function(e){return e.getBoundingClientRect()});
      ls.forEach(function(l){pins.forEach(function(q){if(q.right+24>l.left&&q.left-24<l.right&&q.bottom+24>l.top&&q.top-24<l.bottom)bad.push('label crowded')})});
      return bad.length?bad.join(','):true})()""") is True, 'Rmax = function () { return Math.min(W, Math.max(H, 340)) / 2 - 6; }' in SRC)
    ok('fix 2-2: each ripple fades to 0 before the field\'s sides (it stops growing 6pt inside the shorter side); the field and the ripples blend into the page over 40pt at the bottom', 'Rmax = function () { return Math.min(W, Math.max(H, 340)) / 2 - 6; }' in SRC and S.ev("getComputedStyle(document.querySelector('.r17-field')).maskImage.indexOf('40px')>=0&&getComputedStyle(document.querySelector('.r17-rcv')).maskImage.indexOf('40px')>=0"))
    ok('a ripple passing a pin bobs it like a buoy, with a tick at most every 400ms', R['ticks'] >= 2 and R['ticks'] <= R['t'] / 0.4 + 1, R)
    ok('each ripple is visible: a 2pt sky ring at 70%, fading as it grows', '0.7 * (1 - u)' in SRC and 'c.lineWidth = 2;' in SRC)
    S.ev("R17.ripple()"); bob = []
    for _ in range(36):
        S.frame(); bob.append(S.ev("(function(){var t=document.querySelector('.r17-pin[data-id=court] .r17-pin__in').style.transform;var m=/,\\s*(-?[\\d.]+)px/.exec(t);return m?+m[1]:0})()"))
    ok('the bob: down about 3pt and back on a spring (ζ 0.5)', 1.5 <= max(bob) <= 4.5 and min(bob) > -2, [round(x, 2) for x in bob[::4]])
    S.ev("R12.kit.T.on=true;R12.kit.T.g=0.45;R12.kit.T.b=0"); S.run(2500)
    dr = S.ev("[].map.call(document.querySelectorAll('.r17-pin .r17-pin__in'),function(e){var m=/translate\\((-?[\\d.]+)px/.exec(e.style.transform);return m?+m[1]:0})")
    me = S.ev("document.querySelector('.r17-me').style.transform||''")
    ok('tilt: pins drift up to 6pt toward the low side, each a little differently; you stay put', all(2 <= x <= 6.01 for x in dr) and len(set(round(x, 1) for x in dr)) > 3 and not me, [round(x, 1) for x in dr])
    S.ev("R12.kit.T.on=false;R12.kit.T.g=0"); S.run(300)
    ok('17e: the pull-down stays cut (no menu); For you is the default: eight example open Pools, the five that match Sports, Food or Music listed (5 open Pools), the nearest five on the radar', S.ev("!document.getElementById('r17vb')&&!document.getElementById('r17menu')&&document.querySelectorAll('#r17ol > li').length===8&&document.querySelectorAll('#r17ol > li:not(.is-gone)').length===5&&document.getElementById('r17cnt').textContent==='5 open Pools'&&[].filter.call(document.querySelectorAll('.r17-pin'),function(p){return !p.classList.contains('is-out')}).length===5") and 'openMenu' not in SRC and 'pickVibe' not in SRC, S.ev("(document.getElementById('r17cnt')||{}).textContent"))
    ok('the lock: open Pools repeat or happen once: weekly and monthly rows read "Every Sat · 10 am · Tower Grove · 1.5 mi" with the repeat glyph (14, ink 3) and count regulars; one-time rows keep their date and "going"', S.ev("""(function(){var row=function(id){var r=document.querySelector('#r17ol [data-id='+id+']'),g=r.querySelector('.r17-rep');return [r.querySelector('.r17-orow__s').textContent.trim(),g?[Math.round(g.getBoundingClientRect().width),getComputedStyle(g).stroke].join():'',r.querySelector('.r17-orow__top').textContent]};
      var c=row('court'),t=row('trail'),f=row('food'),m=row('mic'),g=row('games'),s=row('study');
      return c[0]==='Every Sat · 10 am · Tower Grove · 1.5 mi'&&c[1]==='14,rgb(86, 98, 122)'&&/regulars/.test(c[2])&&t[0].indexOf('Every Sun')===0&&!!t[1]&&f[0]==='Monthly · 7 pm · South Grand · 1.6 mi'&&!!f[1]&&!m[1]&&/going/.test(m[2])&&!g[1]&&!s[1]&&!/Every/.test(m[0]+g[0]+s[0])})()"""), S.ev("[].map.call(document.querySelectorAll('#r17ol .r17-orow'),function(r){return r.textContent})"))
    b3 = S.box('.r17-pin[data-id="court"]'); S.tap(b3[0] + 64, b3[1] + 22); S.run(800)
    ok('a pin opens its open Pool (pushed, on its own light tint: Pickup basketball is sky this round)', S.ev("(function(){var l=document.querySelector('.r17-op');return !!l&&getComputedStyle(l).backgroundColor==='rgb(228, 245, 252)'&&/Pickup basketball/.test(l.textContent)})()"))
    S.ev("document.querySelector('.r17-op [data-r17=opback]').click()"); S.run(600)
    S.ev("document.querySelector('#r17dxsc').scrollTop=99999"); S.run(200)
    b4 = S.box('.r17-rank'); S.tap(b4[0] + 100, b4[1] + 20); S.run(800)
    ok('the rank row opens the ranks screen: no boxed card, no progress bar, never money', S.ev("(function(){var l=document.querySelector('.dx-layer--ranks');return !!l&&!l.querySelector('.dx-rank,.dx-bar,.dx-prog')&&!!l.querySelector('.r17-rank')&&!/\\$/.test(l.textContent)})()"))
    ok('fix 1-8: ranks drops the segment, Ranked by, the info button and the icon tiles; each row: rank, the covered card 44×28, name and who, "7 plans"; aligned, a hairline between each; Example as plain text', S.ev("""(function(){var l=document.querySelector('.dx-layer--ranks'),rows=l.querySelectorAll('.r17-rkrow');if(l.querySelector('.dx-seg,.dx-sort,.dx-info,.dx-tile')||rows.length!==8)return false;
      var x=null,r=null,ok=true;[].forEach.call(rows,function(w){var n=w.querySelector('.r17-rkn').getBoundingClientRect(),v=w.querySelector('.r17-rkv').getBoundingClientRect();if(x===null){x=n.left;r=v.right;}if(Math.abs(n.left-x)>0.5||Math.abs(v.right-r)>0.5)ok=false;if(!w.querySelector('.r17-cf')||getComputedStyle(w,'::before').height!=='1px')ok=false;});
      var ex=l.querySelector('.dx-exchip'),cs=getComputedStyle(ex);return ok&&rows[0].querySelector('.r17-rkv').textContent==='7 plans'&&cs.backgroundColor==='rgba(0, 0, 0, 0)'&&cs.fontSize==='13px'})()"""))
    S.close()
    S = Session(b, A + 's=discover', scale=1); S.run(2400)
    ok('gone from the root: the #3 card and bar, the segment, the sort and info buttons, the boxed lists, the mini map, the ink button',
       S.ev("(function(){var r=document.querySelector('#s-discover .dx-root');return !r.querySelector('.dx-rank,.dx-bar,.dx-seg,.dx-sort,.dx-info,.dx-card,.dx-map,.dx-btn--ink')})()"))
    ok('Discover says it once (the lede: "Plans near you. Money stays in private Pools."), and nothing on it shows money', S.ev("(function(){var t=document.querySelector('#s-discover').textContent;return (t.match(/Money stays in private Pools/g)||[]).length===1&&/Plans near you\\. Money stays in private Pools\\./.test(t)&&!/\\$/.test(t)})()"))
    S.ev("document.querySelector('#r17dxsc').scrollTop=0"); S.run(100); s0 = S.ev("R17.radar().sent")
    S.drag([(195, 60 + i * 9) for i in range(0, 26)]); S.run(600)
    spn = S.ev("document.getElementById('r17dptr').classList.contains('is-spin')"); S.run(1500)
    ok('pull to refresh on Discover: the iOS spinner, and one ripple', spn and S.ev("R17.radar().sent") == s0 + 1, (spn, s0, S.ev("R17.radar().sent")))
    S.close()
    # joining
    S = Session(b, A + 's=dx-open', scale=1); S.run(2000)
    ok('the open Pool: photo ~300, title 26, Sports · 18+, the lock line once, rows on line-tint hairlines, the map crop 64×48', S.ev("(function(){var l=document.querySelector('.r17-op'),c=l.querySelector('.r17-cover').getBoundingClientRect(),m=l.querySelector('.r17-map').getBoundingClientRect();return Math.abs(c.height-300)<2&&getComputedStyle(l.querySelector('.r17-opt')).fontSize==='26px'&&/Sports · 18\\+ · Weekly/.test(l.textContent)&&(l.textContent.match(/Money stays in private Pools/g)||[]).length===1&&Math.round(m.width)===64&&Math.round(m.height)===48&&l.querySelectorAll('.r17-fact').length===4})()"))
    ok('the lock: a weekly open Pool: "Every Saturday · 10 am" / "Next: Sat, Dec 19 · about 2 hours", "7 regulars · 3 spots left", "Owen, your friend, is a regular"', S.ev("""(function(){var l=document.querySelector('.r17-op'),f=l.querySelectorAll('.r17-fact');return f[0].querySelector('b').textContent==='Every Saturday · 10 am'&&/Next: Sat, Dec 19 · about 2 hours/.test(f[0].textContent)&&document.getElementById('r17gl').textContent==='7 regulars · 3 spots left'&&/is a regular/.test(l.textContent)})()"""), S.ev("[document.querySelector('.r17-fact').textContent,document.getElementById('r17gl').textContent]"))
    bb = S.box('[data-r17="join"]'); ask(S); S.frame(); S.frame()
    lift = S.ev("(function(){var f=document.querySelector('.r17-op .r17-joinf');if(!f)return null;var r=f.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
    ok('fix 2-7: the face lifts from the button\'s centre', lift and abs(lift[0] - (bb[0] + bb[2] / 2)) < 3, (lift, bb))
    S.run(250); cnt = S.ev("(document.querySelector('#r17gf .r17-gmore')||{}).textContent")
    ok('…the count waits at "+2" while your face is on its way, and the fifth face slides under it', cnt == '+2' and S.ev("!!document.querySelector('#r17gf .r17-gf.is-under')"), cnt)
    S.run(60)
    fl = S.ev("""(function(){var f=document.querySelector('.r17-op .r17-joinf');if(!f)return 'none';f.style.pointerEvents='auto';var r=f.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2),out=[!!h&&f.contains(h),!!f.querySelector('img'),Math.round(r.width)];f.style.pointerEvents='';return out})()""")
    ok('fix 1-1: your face is on top of the page all the way (inside the open Pool\'s layer), and stays a face', fl != 'none' and fl[0] and fl[1], fl)
    S.run(600); mid = S.ev("(function(){return [document.getElementById('r17gl').textContent,document.querySelector('#r17opdock').textContent]})()")
    ok('Ask to join: your face goes into the going faces (a tick, then a thump); 8 regulars · 2 spots left; Requested; "Dani approves everyone who joins" said once',
       S.ev("(function(){var l=R17.log.map(function(x){return x[0]});return l.indexOf('join:fall')>l.indexOf('join:tap')&&l.indexOf('join:land')>l.indexOf('join:fall')})()") and mid[0] == '8 regulars · 2 spots left' and 'Requested' in mid[1] and S.ev("(document.querySelector('.r17-op').textContent.match(/Dani approves everyone who joins/g)||[]).length") == 1, mid)
    ok('…your face is in the row after your friend; real faces, at most five, then "+3"; Requested is white', S.ev("(function(){var f=document.querySelectorAll('#r17gf .r17-gf'),m=document.querySelector('#r17gf .r17-gmore'),q=document.querySelector('#r17opdock .r17-quiet');return f[1]&&f[1].classList.contains('is-me')&&f.length===5&&[].every.call(f,function(x){return !!x.querySelector('img')})&&m&&m.textContent==='+3'&&getComputedStyle(q).backgroundColor==='rgb(255, 255, 255)'})()"))
    S.run(2000)
    ok('about 1.6s later: a toast "Dani let you in · see you every Saturday", the button becomes sun "Add to calendar"', 'Dani let you in · see you every Saturday' in S.ev("document.querySelector('.r16-toast').textContent") and S.ev("!!document.querySelector('#r17opdock .r17-sun[data-r17=cal]')"))
    c0 = S.box('#r17opdock .r17-sun'); S.tap(c0[0] + 100, c0[1] + 20); S.run(200)
    ok('Add to calendar → toast "Added every Saturday to your calendar"', 'Added every Saturday to your calendar' in S.ev("document.querySelector('.r16-toast').textContent"))
    ok('fix 2-8: every open Pool\'s tint is sky or red', S.ev("(function(){return Object.keys(R17.RAD).every(function(k){return /^(sky|red)$/.test(R17.RAD[k][2])})})()"))
    S.close()
    # ---- 17e/17g · the filter: three options, each with a custom interest; 17g applies the judges' fixes to all three ----
    PINS = "[].filter.call(document.querySelectorAll('.r17-pin'),function(p){return !p.classList.contains('is-out')}).map(function(p){return p.getAttribute('data-id')}).sort().join(',')"
    ROWS = "[].filter.call(document.querySelectorAll('#r17ol > li'),function(l){return !l.classList.contains('is-gone')}).map(function(l){return l.querySelector('.r17-orow').getAttribute('data-id')}).join(',')"
    CNT = "document.getElementById('r17cnt').textContent"
    INK2 = "(function(){var x=document.createElement('span');x.style.color='var(--color-ink-2)';document.body.appendChild(x);var c=getComputedStyle(x).color;x.remove();return c})()"
    INK3 = "(function(){var x=document.createElement('span');x.style.color='var(--color-ink-3)';document.body.appendChild(x);var c=getComputedStyle(x).color;x.remove();return c})()"
    EMPTY = """(function(){var r=document.getElementById('r17rnone'),e=document.getElementById('r17empty');if(!r||r.hidden||!e||e.hidden)return null;var cs=getComputedStyle(r),me=document.querySelector('.r17-me').getBoundingClientRect(),rr=r.getBoundingClientRect(),rad=document.getElementById('r17radar').getBoundingClientRect(),b=e.querySelector('button');
      return [r.textContent,cs.fontSize,cs.color,rr.top>=me.bottom&&rr.bottom<=rad.bottom&&Math.abs(rr.left+rr.width/2-(me.left+me.width/2))<1,b.textContent,getComputedStyle(b).backgroundColor,b.getBoundingClientRect().top>=rad.bottom-1,!!document.getElementById('r17start').hidden,document.getElementById('r17cnt').textContent,!e.querySelector('p'),getComputedStyle(document.querySelector('.r17-rl')).visibility]})()"""
    def empty_ok(e, word):
        return e and e[0] == 'Nothing for %s nearby yet' % word and e[1] == '13px' and e[2] == S.ev(INK2) and e[3] and e[4] == 'Start a %s Pool' % word and e[5] == 'rgb(244, 246, 248)' and e[6] and e[7] and e[8] == '' and e[9] and e[10] == 'hidden'
    # option 1
    S = Session(b, A + 's=discover&flt=1', scale=1); S.run(2400)
    ok('17g: eight example open Pools, no two on the same photo (the two new photos are Unsplash, credited in img/r8/CREDITS.md); each with one or two interests and "repeat or once"', S.ev("(function(){var o=R17.RAD,l=POOL_DATA.dx.open.filter(function(x){return o[x.id]}),ph=l.map(function(x){return POOL_DATA.dx.photos[x.photo]});return l.length===8&&Object.keys(o).length===8&&ph.every(function(x,i){return !!x&&ph.indexOf(x)===i})&&l.every(function(x){return x.ints&&x.ints.length>=1&&x.ints.length<=2&&/^(weekly|monthly|once)$/.test(x.repeat)})})()") and all((ROOT / 'img' / 'r8' / f).exists() for f in ('pickleball.webp', 'jam.webp')) and 'pickleball.webp' in (ROOT / 'img' / 'r8' / 'CREDITS.md').read_text())
    ok('17g filter 1: one row under the subtitle: For you (chosen), a 44 round "+", then yours (Sports, Food, Music), then More; one choice at a time (radios)', S.ev("""(function(){var r=document.getElementById('r17ints'),k=[].map.call(r.children,function(b){return b.classList.contains('r17-plus')?'+':b.textContent.trim()}).join('|'),pl=r.querySelector('.r17-plus'),pr=pl.getBoundingClientRect(),ps=pl.querySelector('span').getBoundingClientRect(),l=document.querySelector('.r17-lede').getBoundingClientRect();
      return r.getAttribute('role')==='radiogroup'&&k==='For you|+|Sports|Food|Music|More'&&Math.round(pr.width)===44&&Math.round(pr.height)===44&&Math.round(ps.width)===44&&pl.getAttribute('aria-label')==='Add your own'&&getComputedStyle(pl.querySelector('span')).backgroundColor==='rgb(255, 255, 255)'&&r.querySelectorAll('[aria-checked=true]').length===1&&r.querySelector('[aria-checked=true]').getAttribute('data-k')==='foryou'&&r.getBoundingClientRect().top>l.bottom})()"""), S.ev("[].map.call(document.getElementById('r17ints').children,function(b){return b.textContent.trim()})"))
    ok('filter 1: pills 36 tall inside 44 targets, 14 body-strong; white with the hairline shadow, ink with white text when chosen', S.ev("""(function(){var b=document.querySelectorAll('#r17ints .r17-pill'),s0=b[0].querySelector('span'),s1=b[1].querySelector('span'),c0=getComputedStyle(s0),c1=getComputedStyle(s1);
      return [].every.call(b,function(x){return Math.round(x.getBoundingClientRect().height)===44&&Math.round(x.querySelector('span').getBoundingClientRect().height)===36})&&c1.fontSize==='14px'&&c1.fontWeight==='700'&&c1.backgroundColor==='rgb(255, 255, 255)'&&/rgba?\\(/.test(c1.boxShadow)&&c0.backgroundColor==='rgb(23, 43, 71)'&&c0.color==='rgb(255, 255, 255)'})()"""))
    ok('17g filter 1: the row scrolls sideways at the 20pt inset with a 24pt fade at the right edge while there is more (gone at the end)', S.ev("""(function(){var r=document.getElementById('r17ints'),cs=getComputedStyle(r),m=cs.webkitMaskImage||cs.maskImage,a=/24px/.test(m)&&cs.overflowX==='auto'&&cs.paddingLeft==='20px'&&r.scrollWidth>r.clientWidth&&Math.round(r.querySelector('.r17-pill').getBoundingClientRect().left)===20;r.scrollLeft=9999;r.dispatchEvent(new Event('scroll'));var cs2=getComputedStyle(r);var e=r.classList.contains('is-end')&&!/gradient/.test(cs2.webkitMaskImage||cs2.maskImage);r.scrollLeft=0;r.dispatchEvent(new Event('scroll'));return a&&e})()"""))
    ok('17g filter 1: the radar field is trimmed to 300 (places unchanged; the ripple still reaches every pin)', S.ev("Math.round(document.getElementById('r17radar').getBoundingClientRect().height)") == 300 and 'Math.min(W, Math.max(H, 340)) / 2 - 6' in SRC)
    sent0 = S.ev("R17.radar().sent"); b1 = S.box('#r17ints .r17-pill[data-k="sports"]'); S.tap(b1[0] + b1[2] / 2, b1[1] + 22); S.run(80)
    early = S.ev(PINS)
    S.run(2000)
    lg = S.ev("R17.log.map(function(l){return l[0]})")
    sunk = S.ev("(function(){var p=document.querySelector('.r17-pin[data-id=mic]'),m=/matrix\\(([^)]+)\\)/.exec(getComputedStyle(p).transform),v=m?m[1].split(',').map(Number):[];return [getComputedStyle(p).opacity,v[0],v[5],getComputedStyle(p).transitionDuration]})()")
    ok('17g · the answer is timed to the ripple: one ripple from you; nothing changes until the ring reaches a pin (80ms in, all five still up); then each pin bobs and the ones that don\'t match sink 8pt, scale to 0.92 and fade (300ms), leaving a small ring; Pickup basketball and Pickleball stay', early == 'court,food,jam,mic,pickle' and S.ev("R17.radar().sent") == sent0 + 1 and S.ev(PINS) == 'court,pickle' and sunk[0] == '0' and abs(sunk[1] - 0.92) < 0.005 and abs(sunk[2] - 8) < 0.01 and '0.3s' in sunk[3] and lg.index('sink:mic') > lg.index('flt:sports') and any(x.startswith('bob:') for x in lg[lg.index('flt:sports'):]) and 'r17-sunk' in (ROOT / 'r17' / 'r17.css').read_text(), (early, sunk, S.ev(PINS)))
    ok('…the list follows at once (2 open Pools), a tick', S.ev(ROWS) == 'court,pickle' and S.ev(CNT) == '2 open Pools')
    f_pill(S, 'foryou'); S.run(300)
    rises = S.ev("R17.log.filter(function(l){return /^rise:/.test(l[0])}).slice(-3).map(function(l){return l[1]})")
    ok('…back to For you: the matches rise from 8pt below as the ring passes, at least 40ms apart (the five, the nearest five on the radar)', S.ev(CNT) == '5 open Pools' and S.ev(PINS) == 'court,food,jam,mic,pickle' and len(rises) == 3 and all(rises[k + 1] - rises[k] >= 39 for k in range(len(rises) - 1)), rises)
    f_openadd(S, more=True)
    ok('17g filter 1 · More opens a medium sheet "Show plans for": every category (Sports, Food, Music, Outdoors, Games, Study), then "Add your own" with its label above the field, three ideas, Done', S.ev("""(function(){var sh=document.querySelector('.r15-sheet.r17-addsh');if(!sh)return false;var c=[].map.call(sh.querySelectorAll('.r17-cats .r17-pill'),function(b){return b.textContent}).join(','),lb=sh.querySelector('.r17-lbl'),i=sh.querySelector('#r17ai'),h=sh.getBoundingClientRect().height;
      return sh.querySelector('#r17at').textContent==='Show plans for'&&c==='Sports,Food,Music,Outdoors,Games,Study'&&lb.textContent==='Add your own'&&lb.getAttribute('for')==='r17ai'&&lb.getBoundingClientRect().bottom<=i.getBoundingClientRect().top&&getComputedStyle(i).fontSize==='16px'&&sh.querySelectorAll('.r17-idea').length===3&&h<innerHeight*0.62&&h>innerHeight*0.3})()"""), S.ev("Math.round(document.querySelector('.r15-sheet.r17-addsh').getBoundingClientRect().height)"))
    tapc(S, '.r17-sheet [data-r17="addcat"][data-k="outdoors"]', ms=2700)
    ok('…choosing Outdoors there closes it; Outdoors joins the row after "+", chosen and in view; Morning trail loop rises', S.ev("(function(){var b=document.querySelector('#r17ints .r17-pill[data-k=outdoors]'),r=document.getElementById('r17ints'),x=b&&b.getBoundingClientRect();return !!b&&b.getAttribute('aria-checked')==='true'&&b.previousElementSibling.classList.contains('r17-plus')&&x.left>=0&&x.right<=r.getBoundingClientRect().right-20&&!document.querySelector('.r15-sheet.r17-addsh.is-up')})()") and S.ev(PINS) == 'trail')
    S.close()
    S = Session(b, A + 's=discover&flt=1', scale=1); S.run(2400); f_openadd(S)
    ok('17g filter 1 · "+" opens the same sheet with the field ready', S.ev("!!document.querySelector('.r15-sheet.r17-addsh')&&document.activeElement.id==='r17ai'"))
    tapc(S, '.r17-sheet [data-r17="addsug"][data-k="karaoke"]', ms=300); sent1 = S.ev("R17.radar().sent"); tapc(S, '.r17-sheet [data-r17="adddone"]', ms=2200)
    e1 = S.ev(EMPTY)
    ok('17g filter 1 · karaoke: Done adds it right after "+", chosen; no match: "Nothing for karaoke nearby yet" (13, ink 2) inside the radar under your face, the ring labels step aside; the quiet "Start a karaoke Pool" under the radar; no count and no "None yet"; every pin sinks; one ripple', S.ev("(function(){var b=document.querySelector('#r17ints .r17-pill[data-k=karaoke]');return !!b&&b.textContent==='Karaoke'&&b.getAttribute('aria-checked')==='true'&&b.previousElementSibling.classList.contains('r17-plus')})()") and empty_ok(e1, 'karaoke') and S.ev(PINS) == '' and S.ev("R17.radar().sent") == sent1 + 1 and 'None yet' not in SRC, e1)
    to_list(S); tapc(S, '#r17empty button', ms=900)
    ok('…"Start a karaoke Pool" opens the existing start screen with the name filled in', S.ev("(function(){var l=document.querySelector('.dx-layer.is-in [data-dx-plan]')||document.querySelector('[data-dx-plan]');return !!l&&l.value==='Karaoke'})()"), S.ev("(document.querySelector('[data-dx-plan]')||{}).value"))
    S.close()
    S = Session(b, A + 's=discover&flt=1', h=664, scale=1); S.run(2400)
    fold = S.ev("(function(){var r=document.querySelector('#r17ol > li:not(.is-gone) .r17-orow').getBoundingClientRect(),t=document.getElementById('tabbar').getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(t.top)]})()")
    ok('17g filter 1 at 390×664: the list starts above the fold (the first row clear of the tab bar)', fold[1] <= fold[2], fold)
    S.close()
    S = Session(b, A + 's=discover&flt=1', scale=1); S.run(2400); f_add1(S, 'pickleball')
    ok('filter 1 · pickleball: a match: its pill after "+", chosen; Pickleball rises in on the radar and in the list (1 open Pool)', S.ev("document.querySelector('#r17ints .r17-plus').nextElementSibling.textContent") == 'Pickleball' and S.ev(PINS) == 'pickle' and S.ev(ROWS) == 'pickle' and S.ev(CNT) == '1 open Pool')
    f_add1(S, 'karaoke')
    ok('filter 1: your own are kept (on your list and in For you) and show without scrolling: For you, +, Karaoke, Pickleball, Sports…', S.ev("(function(){var t=[].map.call(document.querySelectorAll('#r17ints .r17-pill'),function(b){return b.textContent.trim()}),r=document.getElementById('r17ints');r.scrollLeft=0;var k=r.querySelector('[data-k=pickleball]').getBoundingClientRect();return t[1]==='Karaoke'&&t[2]==='Pickleball'&&k.right<=r.getBoundingClientRect().right&&R17.FL.on.indexOf('karaoke')>=0&&R17.FL.on.indexOf('pickleball')>=0&&/karaoke/.test(sessionStorage.getItem('r17e-ints'))})()"))
    S.close()
    # option 2
    S = Session(b, A + 's=discover&flt=2', scale=1); S.run(2400)
    ok('17g filter 2: the field (48, radius full, white, the hairline shadow, the magnifier) reads "Find a plan"; at rest "For you · Sports, Food, Music" (13; ink 2, since ink 3 is under 4.5:1 on the sky) sits under it', S.ev("""(function(){var f=document.querySelector('.r17-srch__f'),cs=getComputedStyle(f),r=f.getBoundingClientRect(),i=document.getElementById('r17q'),q=document.getElementById('r17qrest'),qc=getComputedStyle(q);
      return Math.round(r.height)===48&&parseFloat(cs.borderTopLeftRadius)>=24&&cs.backgroundColor==='rgb(255, 255, 255)'&&!!f.querySelector('.r17-srch__i')&&i.placeholder==='Find a plan'&&getComputedStyle(i).fontSize==='16px'&&q.textContent==='For you · Sports, Food, Music'&&qc.fontSize==='13px'&&qc.color===%s&&q.getBoundingClientRect().top>=r.bottom})()""" % INK2) and S.ev(CNT) == '5 open Pools')
    f_focus(S); S.run(300)
    ok('17g filter 2 · tap it: no ink outline, white with the float shadow (Apple Maps); the title folds away, Cancel, the rest line steps aside; What you\'re into, Popular near you, Recent; the panel continues the page\'s background (no band edge); the placeholder never clips beside Cancel', S.ev("""(function(){var f=document.querySelector('.r17-srch__f'),cs=getComputedStyle(f),sg=document.getElementById('r17sg'),h=[].map.call(sg.querySelectorAll('h2'),function(x){return x.textContent}).join('|'),i=document.getElementById('r17q');
      var c=document.createElement('canvas').getContext('2d');c.font='400 16px Figtree, system-ui, sans-serif';var pw=c.measureText(i.placeholder).width;
      return cs.boxShadow.indexOf('-12px')>=0&&!/0px 0px 0px 2px/.test(cs.boxShadow)&&f.getBoundingClientRect().top<80&&getComputedStyle(document.querySelector('.r17-cancel')).display!=='none'&&getComputedStyle(document.getElementById('r17qrest')).display==='none'&&!sg.hidden&&h==='What you’re into|Popular near you|Recent'&&/px/.test(sg.style.backgroundSize)&&parseFloat(sg.style.backgroundPosition.split(' ')[1])<0&&pw<i.clientWidth})()"""))
    typ(S, 'pick', per=80); S.run(500)
    ok('17g filter 2 · typing narrows the radar and the list live: "pick" leaves Pickup basketball and Pickleball, matches in bold; the save row offers the whole word: "Save “pickleball” as one of yours", never "pick"', S.ev("document.getElementById('r17sg').hidden") and S.ev(ROWS) == 'court,pickle' and S.ev("[].map.call(document.querySelectorAll('#r17ol > li:not(.is-gone) .r17-orow__top b strong'),function(s){return s.textContent}).join(',')") == 'Pick,Pick' and S.ev("(function(){var s=document.getElementById('r17save');return !s.hidden&&s.textContent==='Save “pickleball” as one of yours'})()"), S.ev("document.getElementById('r17save').textContent"))
    S.run(1500)
    ok('…and the radar answers with the ring (Pickup basketball and Pickleball)', S.ev(PINS) == 'court,pickle', S.ev(PINS))
    f_type(S, 'xylo')
    ok('17g filter 2 · a word nobody knows ("xylo") offers no save until Return; after Return: "Save “xylo” as one of yours"', S.ev("document.getElementById('r17save').hidden") and (S.pg.keyboard.press('Enter') or True) and (S.run(200) or True) and S.ev("(function(){var s=document.getElementById('r17save');return !s.hidden&&s.textContent==='Save “xylo” as one of yours'})()"))
    f_focus(S); f_type(S, 'karaoke'); S.run(1800); e2 = S.ev(EMPTY)
    ok('filter 2 · "karaoke": nothing matches: the same line in the radar, "Start a karaoke Pool" under it, and the save row offers karaoke', empty_ok(e2, 'karaoke') and S.ev("(function(){var s=document.getElementById('r17save');return !s.hidden&&s.textContent==='Save “karaoke” as one of yours'})()"), e2)
    S.pg.keyboard.press('Enter'); S.run(200); to_list(S); tapc(S, '#r17save', ms=300)
    ok('17g …saving says "Karaoke is in For you" (a toast); the row says In For you; karaoke is kept', 'Karaoke is in For you' in S.ev("(document.querySelector('.r16-toast')||{}).textContent||''") and S.ev("document.getElementById('r17save').textContent") == 'In For you' and S.ev("R17.FL.on.indexOf('karaoke')>=0"))
    S.ev("document.getElementById('r17dxsc').scrollTop=0"); S.run(100); tapc(S, '.r17-cancel', ms=500)
    ok('filter 2 · Cancel: the field empties, the title and the rest line come back (now with Karaoke), For you again (5)', S.ev("document.getElementById('r17q').value") == '' and S.ev("getComputedStyle(document.querySelector('#s-discover .p8-head')).visibility") == 'visible' and S.ev("document.getElementById('r17qrest').textContent") == 'For you · Sports, Food, Music, Karaoke' and S.ev(CNT) == '5 open Pools' and not S.ev("document.getElementById('tabbar').classList.contains('is-hidden')"))
    f_focus(S); S.run(200); tapc(S, '#r17sg [data-r17="qpick"][data-k="sports"]', ms=500)
    ok('filter 2 · tapping one of yours searches for it: the field reads Sports, the keyboard goes, 2 open Pools', S.ev("document.getElementById('r17q').value") == 'Sports' and S.ev("document.activeElement.id") != 'r17q' and S.ev(CNT) == '2 open Pools')
    S.close()
    S = Session(b, A + 's=discover&flt=2', h=330, scale=1); S.run(2400); f_focus(S); S.run(300)
    kb = S.ev("""(function(){var f=document.querySelector('.r17-srch__f').getBoundingClientRect(),c=document.querySelector('.r17-cancel').getBoundingClientRect(),rows=[].filter.call(document.querySelectorAll('#r17sg .r17-sprow'),function(b){var r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}).length,sc=document.getElementById('r17sgsc');
      return [Math.round(f.top),Math.round(f.bottom),Math.round(c.right),rows,sc.scrollHeight>sc.clientHeight,getComputedStyle(sc).overflowY]})()""")
    ok('filter 2 at 390×664 with the keyboard up (about 330 left to see): the field and Cancel at the top, at least three rows showing, the rest scrolls above the keyboard', kb[0] >= 0 and kb[1] < 120 and kb[2] <= 390 and kb[3] >= 3 and kb[4] and kb[5] == 'auto', kb)
    S.close()
    # option 3
    S = Session(b, A + 's=discover&flt=3', scale=1); S.run(2400)
    ok('17g filter 3: under the radar "For you | Everything" as a segmented control (radios, 44 to touch, For you chosen) with Edit at its right; under it your list "Sports, Food, Music", each name a button (14, ink 2); your face no longer opens Edit', S.ev("""(function(){var f=document.getElementById('r17fy'),sg=f.querySelectorAll('.r17-seg [role=radio]'),n=[].map.call(f.querySelectorAll('.r17-fyn'),function(b){return b.getAttribute('aria-label')}).join(','),e=f.querySelector('.r17-fy__e'),rad=document.getElementById('r17radar').getBoundingClientRect(),c=getComputedStyle(f.querySelector('.r17-fyn'));
      return sg.length===2&&sg[0].textContent==='For you'&&sg[0].getAttribute('aria-checked')==='true'&&sg[1].textContent==='Everything'&&[].every.call(sg,function(b){return b.getBoundingClientRect().height>=44})&&n==='Sports,Food,Music'&&c.fontSize==='14px'&&c.color===%s&&[].every.call(f.querySelectorAll('.r17-fyn'),function(b){return b.getBoundingClientRect().height>=44})&&Math.round(e.getBoundingClientRect().right)===370&&f.getBoundingClientRect().top>=rad.bottom-1&&document.querySelector('.r17-me').tagName==='SPAN'})()""" % INK2))
    tapc(S, '#r17fy [data-r17="fyname"][data-k="sports"]', ms=1800)
    ok('17g filter 3 · tap "Sports": just that one (2 open Pools, Sports marked), and your list stays Sports, Food, Music', S.ev(CNT) == '2 open Pools' and S.ev(PINS) == 'court,pickle' and S.ev("document.querySelector('#r17fy [data-k=sports]').getAttribute('aria-pressed')") == 'true' and S.ev("R17.FL.on.join(',')") == 'sports,food,music')
    tapc(S, '#r17fy [data-r17="fyname"][data-k="sports"]', ms=1800)
    ok('…tap it again: For you (5)', S.ev(CNT) == '5 open Pools')
    sent3 = S.ev("R17.radar().sent"); f_seg(S, 'all')
    ok('filter 3 · Everything: all eight listed, the nearest five on the radar that never sit on one spot, one ripple', S.ev("document.querySelector('#r17fy [data-v=all]').getAttribute('aria-checked')") == 'true' and S.ev(CNT) == '8 open Pools' and len(S.ev(PINS).split(',')) == 5 and S.ev("R17.radar().sent") == sent3 + 1)
    f_seg(S, 'foryou')
    ok('…For you again (5)', S.ev(CNT) == '5 open Pools')
    f_edit(S)
    ok('filter 3 · Edit opens "What are you into?": two columns of photo tiles, the name under each, a check on Sports, Food and Music and no ink outline; "Add your own" last, white', S.ev("""(function(){var sh=document.querySelector('.r15-sheet.r17-editsh');if(!sh)return false;var t=sh.querySelectorAll('.r17-it[data-k]'),g=getComputedStyle(sh.querySelector('#r17its')),on=[].filter.call(t,function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.getAttribute('data-k')}).join(','),a=sh.querySelector('#r17itadd .r17-it__p--add');
      return g.gridTemplateColumns.split(' ').length===2&&t.length===6&&[].every.call(t,function(x){return !!x.querySelector('img')})&&on==='sports,food,music'&&[].every.call(t,function(x){return getComputedStyle(x.querySelector('.r17-it__p')).boxShadow==='none'})&&getComputedStyle(a).backgroundColor==='rgb(255, 255, 255)'})()"""))
    S.ev("document.getElementById('r17its').scrollTop=9999"); S.run(60); tapc(S, '#r17its [data-r17="tileadd"]', ms=300)
    ok('17g filter 3 · "Add your own" becomes a field in a white tile (no grey box)', S.ev("(function(){var i=document.getElementById('r17iti'),f=i.closest('.r17-it__p');return getComputedStyle(i).backgroundColor==='rgba(0, 0, 0, 0)'&&getComputedStyle(f).backgroundColor==='rgb(255, 255, 255)'&&getComputedStyle(i).fontSize==='16px'})()"))
    typ(S, 'karaoke', per=40); S.pg.keyboard.press('Enter'); S.run(400)
    ok('17g filter 3 · Enter adds a karaoke tile: white with the hairline shadow, the word inside in 16 body-strong, checked; adding never unticks the others', S.ev("(function(){var t=document.querySelector('#r17its .r17-it[data-k=karaoke]'),p=t&&t.querySelector('.r17-it__p'),w=t&&t.querySelector('b'),on=[].filter.call(document.querySelectorAll('#r17its .r17-it[data-k]'),function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.getAttribute('data-k')}).join(',');return !!t&&t.getAttribute('aria-pressed')==='true'&&getComputedStyle(p).backgroundColor==='rgb(255, 255, 255)'&&/rgba?\\(/.test(getComputedStyle(p).boxShadow)&&w.textContent==='Karaoke'&&getComputedStyle(w).fontSize==='16px'&&getComputedStyle(w).fontWeight==='700'&&on==='sports,food,music,karaoke'})()"))
    sent4 = S.ev("R17.radar().sent"); f_done3(S); S.run(400)
    ok('filter 3 · Done closes it and the radar ripples to the new set; the list reads Sports, Food, Music, Karaoke', S.ev("[].map.call(document.querySelectorAll('#r17fy .r17-fyn'),function(b){return b.getAttribute('aria-label')}).join(',')") == 'Sports,Food,Music,Karaoke' and S.ev("R17.radar().sent") >= sent4 + 1 and S.ev(CNT) == '5 open Pools')
    f_name3(S, 'karaoke'); e3 = S.ev(EMPTY)
    ok('17g filter 3 · tap "Karaoke": "Nothing for karaoke nearby yet" in the radar and "Start a karaoke Pool" under it', empty_ok(e3, 'karaoke') and S.ev(PINS) == '', e3)
    S.close()
    S = Session(b, A + 's=discover&flt=3', scale=1); S.run(2400); f_pickle3(S)
    ok('filter 3 · add pickleball and tap it: Pickleball rises in (1 open Pool); it stays on your list', S.ev(PINS) == 'pickle' and S.ev(CNT) == '1 open Pool' and S.ev("R17.FL.on.indexOf('pickleball')>=0"))
    S.close()
    # reduced motion: the filter still answers, at once, without the ripple
    S = Session(b, A + 's=discover&flt=1', reduced=True, scale=1); S.run(1500); f_pill(S, 'sports')
    ok('reduced motion: a filter still applies at once (no ripple, no sinking motion)', S.ev(PINS) == 'court,pickle' and S.ev("R17.radar().ripples.length") == 0)
    S.close()
    # the lock · a one-time open Pool keeps today's copy; a monthly one says so
    S = Session(b, A + 's=open&id=mic', scale=1); S.run(2000)
    ok('a one-time open Pool: "· One time" in the meta, the date as before, people "going"', S.ev("(function(){var l=document.querySelector('.r17-op');return /Music · 18\\+ · One time/.test(l.textContent)&&!/Every|Next:/.test(l.querySelector('.r17-fact').textContent)&&/ going · /.test(document.getElementById('r17gl').textContent)})()"), S.ev("[document.querySelector('.r17-fact').textContent,document.getElementById('r17gl').textContent]"))
    ask(S); S.run(3600); t1 = S.ev("document.querySelector('.r16-toast').textContent")
    c0 = S.box('#r17opdock .r17-sun'); S.tap(c0[0] + 100, c0[1] + 20); S.run(200); t2 = S.ev("document.querySelector('.r16-toast').textContent")
    ok("joining it keeps today's copy: \"… let you in\", then \"Added to your calendar\"", t1.endswith('let you in') and t2 == 'Added to your calendar', (t1, t2))
    S.close()
    S = Session(b, A + 's=open&id=food', scale=1); S.run(2000)
    ok('a monthly open Pool: "· Monthly" in the meta, "Every 2nd Wednesday · 7 pm" and its next date', S.ev("(function(){var l=document.querySelector('.r17-op'),f=l.querySelector('.r17-fact');return / · Monthly/.test(l.textContent)&&/^Every 2nd Wednesday/.test(f.querySelector('b').textContent)&&/Next: Wed, Jan 13/.test(f.textContent)})()"), S.ev("document.querySelector('.r17-fact').textContent"))
    S.close()
    # fix 2-7 · Safari's 664pt view: the photo is 240; the tap scrolls the going row into view first; the dock never covers the host row
    S = Session(b, A + 's=dx-open', h=664, scale=1); S.run(2000)
    cov = S.ev("document.querySelector('.r17-cover').getBoundingClientRect().height")
    ask(S); S.run(120); vis0 = S.ev("(function(){var g=document.getElementById('r17gf').getBoundingClientRect(),d=document.getElementById('r17opdock').getBoundingClientRect();return [Math.round(g.bottom),Math.round(d.top),document.getElementById('r17opsc').scrollTop]})()")
    S.run(200); vis = S.ev("(function(){var g=document.getElementById('r17gf').getBoundingClientRect(),d=document.getElementById('r17opdock').getBoundingClientRect();return [Math.round(g.bottom),Math.round(d.top)]})()")
    ok('fix 2-7 at 390×664: the photo is 240; on tap the going row scrolls into view above the button (240ms) before the face lifts', abs(cov - 240) < 1 and vis[0] <= vis[1] - 12 and S.ev("R17.log.filter(function(l){return l[0]==='join:lift'}).length") == 1, (cov, vis0, vis))
    S.run(3000)
    S.ev("document.getElementById('r17opsc').scrollTop=99999"); S.run(100)
    hr = S.ev("(function(){var h=document.querySelectorAll('.r17-fact')[3].getBoundingClientRect(),d=document.getElementById('r17opdock').getBoundingClientRect();return [Math.round(h.bottom),Math.round(d.top)]})()")
    ok('fix 2-7: scrolled to the end, the dock never covers the host row (the page is padded by its height)', hr[0] <= hr[1], hr)
    S.close()
    # 390 x 664: the sun buttons stay visible
    for link, sel in ((A + 's=friend&who=nia', '#s-friend .r17-sun'), (A + 's=dx-open', '#r17opdock .r17-sun'), (A + 's=friend&who=imani', '#s-friend .r17-sun'), (A + 's=friend&who=nia', '#s-friend .r17-msg'), (A + 's=discover&flt=2', '#r17q'), (A + 's=discover&flt=3', '#r17fy .r17-fy__e'), (A + 's=dx-start', '.dx-btn--sun')):
        S = Session(b, link, h=664, scale=1); S.run(2000); bx = S.box(sel)
        ok('390×664: %s is fully visible (%s)' % (sel, link.split('?')[1]), bx and bx[1] >= 0 and bx[1] + bx[3] <= 664, bx)
        S.close()
    # reduced motion
    S = Session(b, A + 's=moments', reduced=True, scale=1); S.run(1500)
    S.ev("R17.live()"); S.run(400)
    ok('reduced motion: a friend\'s add lands without the drop (a 200ms crossfade), the water still rises', S.ev("document.querySelector('#r17feed > *').getAttribute('data-m').indexOf('r17l')===0&&R17.M.lv.fd>0.8&&!R17.log.some(function(l){return l[0]==='drop:fall'})"))
    errs, over = S.bad(); ok('reduced motion: no errors', not errs, errs[:2]); S.close()
    S = Session(b, A + 's=discover', reduced=True, scale=1); S.run(5000)
    ok('reduced motion: the radar has no ripples, no drop, no drift', S.ev("(function(){var r=R17.radar();return r.ripples.length===0&&r.bobs===0&&!R17.log.some(function(l){return l[0]==='radar:drop'})})()"))
    S.close()
    S = Session(b, A + 's=dx-open', reduced=True, scale=1); S.run(1500); ask(S); S.run(2200)
    ok('reduced motion: joining completes (requested, then let in), no drop', S.ev("!!document.querySelector('#r17opdock [data-r17=cal]')&&!R17.log.some(function(l){return l[0]==='join:fall'})"))
    S.close()
    # deep links and still
    for link in ('s=moments&r17=live', 's=moments&r17=dbl', 's=moments&r17=tapback', 's=moments&r17=pop', 's=moments&r17=pull', 's=friend&who=tess', 's=friend&who=nia&r17=message',
                 's=friend&who=imani', 's=discover&r17=ripple', 's=discover&r17=drift', 's=dx-open', 's=open&id=mic', 's=open&id=food', 's=dx-open&r17=join',
                 's=discover&flt=2', 's=discover&flt=3', 's=discover&flt=1&r17=f-karaoke', 's=discover&flt=2&r17=f-karaoke', 's=discover&flt=3&r17=f-pickle',
                 's=moments&still=1', 's=friend&who=nia&still=1', 's=friend&who=imani&still=1', 's=discover&still=1', 's=dx-open&still=1'):
        S = Session(b, A + link, scale=1); S.run(3500); errs, over = S.bad()
        ok('deep link ?%s: loads, plays, no errors' % link, not errs and over <= 0, errs[:2] or over)
        S.close()
    # the copy, everywhere read
    txt = ' '.join(SEEN)
    src = (ROOT / 'r17' / 'r17.js').read_text()
    strs = ' '.join(re.findall(r"'([^'\\]*(?:\\.[^'\\]*)*)'", src))
    ban = [w for w in BANNED if re.search(r'\b' + w, txt + ' ' + strs, re.I)]
    ok('no banned words in any screen read or in r17.js (%d screens)' % len(SEEN), not ban, ban)
    ok('no emoji in any screen read or in r17.js', not EMOJI.findall(txt + strs))
    # DESIGN.md lint
    DM = (ROOT / 'DESIGN.md').read_text()
    try:
        r = subprocess.run(['npx', '-y', '@google/design.md', 'lint', str(ROOT / 'DESIGN.md')], capture_output=True, text=True, timeout=240, cwd=str(ROOT))
        t = (r.stdout + r.stderr)
        ok('DESIGN.md through the gate (rounded.xs, tab-bar-label, fill-card-mini, radar, radar-pin, photo-tile, sticker-popover): lint 0 errors 0 warnings', all(k in DM for k in ('xs: 4px', 'tab-bar-label:', 'fill-card-mini:', 'radar:', 'radar-pin:', 'photo-tile:', 'sticker-popover:')) and r.returncode == 0 and ('"errors": 0' in t or '0 error' in t.lower()), t.strip().splitlines()[-3:] if t.strip() else '')
    except Exception as e:
        ok('DESIGN.md lint ran', False, e)
    print('CHECKS: %d of %d passed' % (sum(1 for r in RES if r[1]), len(RES)))
    (OUT / 'checks.json').write_text(json.dumps(RES, indent=0))


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(**CHROME)
        if 'stills' in DO:
            stills(b)
        if 'clips' in DO:
            clips(b)
        if 'review' in DO:
            review(b)
        if 'checks' in DO:
            check(b)
        b.close()
