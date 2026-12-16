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
G = 'r17g/?'  # the pinned 17g: the Before of the final lock (17h)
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


def f_focus(S, snap=False):
    tapc(S, '#r17q', snap, 500)


def f_type(S, text, snap=False):
    S.ev("(function(){var q=document.getElementById('r17q');if(document.activeElement!==q){q.focus()}q.select()})()"); S.pg.keyboard.press('Backspace'); S.run(200, snap); typ(S, text, snap, 80); S.run(500, snap)


def join_in(S, snap=False):
    """the real flow: Ask to join, wait for the host (about 1.6s) to let you in"""
    ask(S, snap); S.run(3600, snap)


def back_dx(S, snap=False):
    tapc(S, '[data-r17="opback"]', snap, 700)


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
        if f.name.startswith(('after-', 'before-', 's664-', 'd17-', 'g-')) and not ONLY:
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
    # 2 · a friend's page: one sun, Message (17h)
    still('after-friend', A + 's=friend&who=nia')
    still('after-friend-message', A + 's=friend&who=nia', [act, 300])
    still('after-friend-imani', A + 's=friend&who=imani')
    still('after-friend-grid', A + 's=friend&who=nia', ["document.querySelector('#r17fsc').scrollTop=400", 300])
    still('after-friend-tess', A + 's=friend&who=tess')
    # 3 · Discover: one search (locked), no rank row
    still('after-dx', A + 's=discover', ms=2600)
    still('after-dx-list', A + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=420", 400], ms=2600)
    still('after-dx-full', A + 's=discover', h=1160, ms=2600)
    still('after-f2-sheet', A + 's=discover', [f_focus, 400], ms=2600)
    still('after-f2-flt', A + 's=discover', [f_focus, lambda S: f_type(S, 'pick'), 1600], ms=2600)
    still('after-f2-empty', A + 's=discover', [f_focus, lambda S: f_type(S, 'karaoke'), 1600, lambda S: to_list(S)], ms=2600)
    still('after-f2-match', A + 's=discover', [f_focus, lambda S: f_type(S, 'pickleball'), 1600], ms=2600)
    still('after-ranks', A + 's=dx-ranks')
    still('after-start', A + 's=dx-start')
    # 3h · plans you joined: Your plans, the list, reminders, the notifications
    still('after-plans-row', A + 's=dx-open', [join_in, 2600, back_dx, 600], ms=2000)
    still('after-plans', A + 's=discover&in=court,mic&r17=plans', [1200], ms=2000)
    still('after-plans-past', A + 's=discover&in=court,mic&r17=plans', [1200, lambda S: tapc(S, '[data-r17="past"]', ms=400)], ms=2000)
    still('after-joined', A + 's=dx-open', [join_in, 2600], ms=2000)
    still('after-rem-sheet', A + 's=dx-open&in=court', [lambda S: tapc(S, '#r17opdock .r17-rem', ms=900)], ms=2000)
    for k, t in enumerate((900, 3800, 6700, 9600)):
        still('after-notify-%d' % (k + 1), A + 's=dx-open&in=court&r17=notify', [t], ms=1400)
    # 4 · open Pools: one that repeats (Pickup basketball, weekly), one that happens once (Open mic night)
    still('after-open', A + 's=dx-open')
    still('after-join-1', A + 's=dx-open', [lambda S: ask(S), 600])
    still('after-join-2', A + 's=dx-open', [lambda S: ask(S), 1500])
    still('after-join-3', A + 's=dx-open', [lambda S: ask(S), 3600])
    still('after-open-mic', A + 's=open&id=mic')
    still('after-open-mic-in', A + 's=open&id=mic', [lambda S: ask(S), 3600])
    # Before: the pinned 17g, the same states (the final lock's panel)
    still('g-friend', G + 's=friend&who=nia')
    still('g-dx-full', G + 's=discover', h=1160, ms=2600)
    still('g-joined', G + 's=dx-open', [join_in, 2600], ms=2000)
    still('g-plans-row', G + 's=dx-open', [join_in, 2600, back_dx, 600], ms=2000)
    # 390 x 664 (Safari's visible area with its toolbar)
    still('s664-friend', A + 's=friend&who=nia', h=664)
    still('s664-imani', A + 's=friend&who=imani', h=664)
    still('s664-open', A + 's=dx-open', h=664)
    still('s664-dx', A + 's=discover', h=664, ms=2600)
    still('s664-mom', A + 's=moments', h=664)
    still('s664-f2-kb', A + 's=discover', [f_focus, 400], h=330, ms=2600)  # the keyboard up in Safari's 664 view: about 330 left to see
    still('s664-joined', A + 's=dx-open&in=court', h=664, ms=2000)
    still('s664-plans', A + 's=discover&in=court,mic&r17=plans', [1200], h=664, ms=2000)
    still('s664-plans-row', A + 's=discover&in=court', h=664, ms=2600)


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


def c_message(S, rec):
    rec(); S.run(300, True); act(S, True); S.run(900, True)


def c_notify(S, rec):
    rec(); S.run(300, True); S.ev("R17.play('notify')"); S.run(12400, True)


def c_plans(S, rec):
    rec(); S.run(300, True); tapc(S, '#r17yp', True, 900); tapc(S, '[data-r17="past"]', True, 700); tapc(S, '.r17-ypl-page [data-r17="open"][data-id="court"]', True, 1000)
    tapc(S, '#r17opdock .r17-rem', True, 1200); tapc(S, '.r17-sheet [data-r17="remo"][data-k="h1"]', True, 600); tapc(S, '.r17-sheet [data-r17="remdone"]', True, 900)


def c_open(S, rec):
    rec(); S.run(300, True); b = S.box('.r17-pin[data-id="court"]'); S.tap(b[0] + 64, b[1] + 22, snap=True); S.run(900, True)
    S.ev("document.querySelector('#r17opsc').scrollTop=220"); S.run(500, True)


def c_search(S, rec):
    rec(); S.run(400, True); f_focus(S, True); S.run(700, True); f_type(S, 'pick', True); S.run(900, True)
    f_type(S, 'karaoke', True); S.run(700, True); tapc(S, '#r17save', True, 900); f_type(S, 'pickleball', True); S.run(1200, True)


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
    clip(b, 'message', A + 's=friend&who=nia', c_message, None)
    clip(b, 'open', A + 's=discover', c_open, None)
    clip(b, 'search', A + 's=discover', c_search, None)
    clip(b, 'notify', A + 's=dx-open&in=court', c_notify, None)
    clip(b, 'plans', A + 's=discover&in=court', c_plans, None)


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
    # 17h, the final lock: only the four changes, 17g | 17h of the same state, and the notifications clip
    for k, bf, af in [('friend', 'g-friend', 'after-friend'), ('dx', 'g-dx-full', 'after-dx-full'), ('joined', 'g-joined', 'after-joined'), ('plans', 'g-plans-row', 'after-plans-row')]:
        webp(S(bf), 'x-%s-before' % k); webp(S(af), 'x-%s-after' % k)
    for c in ('notify',):
        if (OUT / ('ex-%s.webp' % c)).exists():
            shutil.copy(OUT / ('ex-%s.webp' % c), REV / ('k-%s.webp' % c))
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
        ("Friend's page", A + 's=friend&who=nia', []), ("Friend's page, scrolled", A + 's=friend&who=nia', ["document.querySelector('#r17fsc').scrollTop=999"]),
        ('Message · You and Nia', A + 's=friend&who=nia', [act]), ("Imani's page (no Pool together)", A + 's=friend&who=imani', []),
        ('Discover top', A + 's=discover', []), ('Discover list', A + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=99999"]),
        ('Open Pool (weekly)', A + 's=dx-open', []), ('Open Pool (one time)', A + 's=open&id=mic', []), ('Open Pool (monthly)', A + 's=open&id=food', []), ('Open Pool, scrolled', A + 's=dx-open', ["document.querySelector('#r17opsc').scrollTop=99999"]),
        ('Open Pool, requested', A + 's=dx-open', [ask, 1200]), ('Open Pool, let in (Reminders)', A + 's=dx-open', [ask, 3600]),
        ('Ranks (unreachable, deep link only)', A + 's=dx-ranks', []), ('Start an open Pool', A + 's=dx-start', []),
        ('Search · searching', A + 's=discover', [f_focus]), ('Search · typing "pick"', A + 's=discover', [f_focus, lambda S: f_type(S, 'pick'), 1600]),
        ('Search · karaoke, nothing yet', A + 's=discover', [f_focus, lambda S: f_type(S, 'karaoke'), 1600, lambda S: to_list(S)]),
        ('Discover with Your plans', A + 's=discover&in=court', []), ('Your plans', A + 's=discover&in=court,mic&r17=plans', [1200]),
        ('Your plans, Past open', A + 's=discover&in=court,mic&r17=plans', [1200, lambda S: tapc(S, '[data-r17="past"]', ms=400)]),
        ('A plan you joined, scrolled', A + 's=dx-open&in=court', ["document.querySelector('#r17opsc').scrollTop=99999"]),
        ('Reminders sheet', A + 's=dx-open&in=court', [lambda S: tapc(S, '#r17opdock .r17-rem', ms=900)]),
        ('A notification', A + 's=dx-open&in=court&r17=notify', [1000])]:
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
        if label in ('Moments end', "Friend's page, scrolled", 'Discover list', 'Open Pool (weekly)', 'Ranks (unreachable, deep link only)', 'Start an open Pool', "Imani's page (no Pool together)", 'Message · You and Nia', 'Your plans'):
            ok('%s: "Example" said once' % label, ex == 1, ex)
        S.close()

    # ---- fix 1-10: the top of the sky, swept (every word that scrolls through the top 60pt, at 12pt steps) ----
    for label, link, scs in (('Moments', A + 's=moments', '#r17msc'), ('Discover', A + 's=discover', '#r17dxsc'), ('Discover with Your plans', A + 's=discover&in=court', '#r17dxsc')):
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
    # 17h · the friend's action, final: one sun, "Message Nia", opening the Pool of two; Imani too
    S = Session(b, A + 's=friend&who=nia', scale=1); S.run(2000)
    ok('17h: the dock holds one sun, "Message Nia"; no Make a plan, no sheet, no round Message button', S.ev("""(function(){var d=document.querySelector('#s-friend .r17-dock'),sn=d.querySelector('.r17-sun');return d.children.length===1&&!!sn&&sn.textContent==='Message Nia'&&sn.getAttribute('data-r17')==='dm'&&!d.querySelector('.r17-msg')&&Math.round(sn.getBoundingClientRect().height)===52})()""") and 'openPlan' not in SRC and 'r17-msg' not in SRC)
    act(S)
    ok('Message opens the Pool of two, "You and Nia": the Pool page header, the empty state, the composer with + and Drippy\'s button; no balance, no water', S.ev("""(function(){var d=document.getElementById('s-dm');if(!d||d.hidden)return false;
      return d.querySelector('.b-name').textContent==='You and Nia'&&d.querySelector('.r17-dmempty').textContent==='Say hi, share a moment or plan something. Money is optional here.'&&!!d.querySelector('.b-comp .b-plus')&&!!d.querySelector('.b-comp .b-dri img')&&!d.querySelector('.b-bal,.b-sea,canvas')})()"""))
    bk = S.box('#s-dm [data-r17="dmback"]'); S.tap(bk[0] + 20, bk[1] + 20); S.run(600)
    ok("…its back returns to Nia's page", S.ev("document.getElementById('s-dm').hidden&&!document.getElementById('s-friend').hidden"))
    S.close()
    S = Session(b, A + 's=friend&who=imani', scale=1); S.run(2000)
    ok('17h: Imani (no Pool together) gets the same sun, "Message Imani"; "No Pools together yet" (14 ink 2) stays; no grid', S.ev("""(function(){var f=document.getElementById('s-friend'),n=f.querySelector('.r17-none');return !f.querySelector('.r17-prow,.r17-grid,.r17-tile,.r17-fhead p')&&!!n&&n.textContent==='No Pools together yet'&&getComputedStyle(n).fontSize==='14px'&&f.querySelector('.r17-dock').children.length===1&&f.querySelector('.r17-dock .r17-sun').textContent==='Message Imani'})()"""))
    act(S)
    ok('…and it opens "You and Imani"', S.ev("(function(){var d=document.getElementById('s-dm');return !!d&&!d.hidden&&d.querySelector('.b-name').textContent==='You and Imani'})()"))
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
      return bad.length?bad.join(','):true})()""") is True, 'Rmax = function () { return Math.min(W, H) / 2 - 6; }' in SRC)
    ok('fix 2-2: each ripple fades to 0 before the field\'s sides (it stops growing 6pt inside the shorter side); the field and the ripples blend into the page over 40pt at the bottom', 'Rmax = function () { return Math.min(W, H) / 2 - 6; }' in SRC and S.ev("getComputedStyle(document.querySelector('.r17-field')).maskImage.indexOf('40px')>=0&&getComputedStyle(document.querySelector('.r17-rcv')).maskImage.indexOf('40px')>=0"))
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
    ok('17h: the rank row is cut from Discover (nothing links to the ranks screen; it stays in the code, deep link only)', S.ev("!document.querySelector('#s-discover .r17-rank,#s-discover [data-dx-seeall]')&&!/Friends’ Pools this month/.test(document.getElementById('s-discover').textContent)"))
    S.close()
    S = Session(b, A + 's=dx-ranks', scale=1); S.run(2000)
    ok('the ranks screen (deep link only): no boxed card, no progress bar, never money', S.ev("(function(){var l=document.querySelector('.dx-layer--ranks');return !!l&&!l.querySelector('.dx-rank,.dx-bar,.dx-prog')&&!!l.querySelector('.r17-rank')&&!/\\$/.test(l.textContent)})()"))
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
    # ---- the filter: one search (17e, 17g; locked in 17h) ----
    PINS = "[].filter.call(document.querySelectorAll('.r17-pin'),function(p){return !p.classList.contains('is-out')}).map(function(p){return p.getAttribute('data-id')}).sort().join(',')"
    ROWS = "[].filter.call(document.querySelectorAll('#r17ol > li'),function(l){return !l.classList.contains('is-gone')}).map(function(l){return l.querySelector('.r17-orow').getAttribute('data-id')}).join(',')"
    CNT = "document.getElementById('r17cnt').textContent"
    INK2 = "(function(){var x=document.createElement('span');x.style.color='var(--color-ink-2)';document.body.appendChild(x);var c=getComputedStyle(x).color;x.remove();return c})()"
    INK3 = "(function(){var x=document.createElement('span');x.style.color='var(--color-ink-3)';document.body.appendChild(x);var c=getComputedStyle(x).color;x.remove();return c})()"
    EMPTY = """(function(){var r=document.getElementById('r17rnone'),e=document.getElementById('r17empty');if(!r||r.hidden||!e||e.hidden)return null;var cs=getComputedStyle(r),me=document.querySelector('.r17-me').getBoundingClientRect(),rr=r.getBoundingClientRect(),rad=document.getElementById('r17radar').getBoundingClientRect(),b=e.querySelector('button');
      return [r.textContent,cs.fontSize,cs.color,rr.top>=me.bottom&&rr.bottom<=rad.bottom&&Math.abs(rr.left+rr.width/2-(me.left+me.width/2))<1,b.textContent,getComputedStyle(b).backgroundColor,b.getBoundingClientRect().top>=rad.bottom-1,!!document.getElementById('r17start').hidden,document.getElementById('r17cnt').textContent,!e.querySelector('p'),getComputedStyle(document.querySelector('.r17-rl')).visibility]})()"""
    def empty_ok(e, word):
        return e and e[0] == 'Nothing for %s nearby yet' % word and e[1] == '13px' and e[2] == S.ev(INK2) and e[3] and e[4] == 'Start a %s Pool' % word and e[5] == 'rgb(244, 246, 248)' and e[6] and e[7] and e[8] == '' and e[9] and e[10] == 'hidden'
    # the answer rides the ripple (17g), now through the search: tap "Sports" under What you're into
    S = Session(b, A + 's=discover', scale=1); S.run(2400)
    ok('17g: eight example open Pools, no two on the same photo (the two new photos are Unsplash, credited in img/r8/CREDITS.md); each with one or two interests and "repeat or once"', S.ev("(function(){var o=R17.RAD,l=POOL_DATA.dx.open.filter(function(x){return o[x.id]}),ph=l.map(function(x){return POOL_DATA.dx.photos[x.photo]});return l.length===8&&Object.keys(o).length===8&&ph.every(function(x,i){return !!x&&ph.indexOf(x)===i})&&l.every(function(x){return x.ints&&x.ints.length>=1&&x.ints.length<=2&&/^(weekly|monthly|once)$/.test(x.repeat)})})()") and all((ROOT / 'img' / 'r8' / f).exists() for f in ('pickleball.webp', 'jam.webp')) and 'pickleball.webp' in (ROOT / 'img' / 'r8' / 'CREDITS.md').read_text())
    f_focus(S); S.run(200); sent0 = S.ev("R17.radar().sent"); b1 = S.box('#r17sg [data-r17="qpick"][data-k="sports"]'); S.tap(b1[0] + 100, b1[1] + 20); S.run(80)
    early = S.ev(PINS)
    S.run(2000)
    lg = S.ev("R17.log.map(function(l){return l[0]})")
    sunk = S.ev("(function(){var p=document.querySelector('.r17-pin[data-id=mic]'),m=/matrix\\(([^)]+)\\)/.exec(getComputedStyle(p).transform),v=m?m[1].split(',').map(Number):[];return [getComputedStyle(p).opacity,v[0],v[5],getComputedStyle(p).transitionDuration]})()")
    ok('17g · the answer rides the ripple: one ripple from you; nothing changes until the ring reaches a pin (80ms in, all five still up); then each pin bobs and the ones that don\'t match sink 8pt, scale to 0.92 and fade (300ms), leaving a small ring; Pickup basketball and Pickleball stay', early == 'court,food,jam,mic,pickle' and S.ev("R17.radar().sent") == sent0 + 1 and S.ev(PINS) == 'court,pickle' and sunk[0] == '0' and abs(sunk[1] - 0.92) < 0.005 and abs(sunk[2] - 8) < 0.01 and '0.3s' in sunk[3] and lg.index('sink:mic') > lg.index('flt:sports') and any(x.startswith('bob:') for x in lg[lg.index('flt:sports'):]) and 'r17-sunk' in (ROOT / 'r17' / 'r17.css').read_text(), (early, sunk, S.ev(PINS)))
    ok('…the list follows at once (2 open Pools), a tick', S.ev(ROWS) == 'court,pickle' and S.ev(CNT) == '2 open Pools')
    S.ev("document.getElementById('r17dxsc').scrollTop=0"); S.run(100); tapc(S, '.r17-cancel', ms=2400)
    rises = S.ev("R17.log.filter(function(l){return /^rise:/.test(l[0])}).slice(-3).map(function(l){return l[1]})")
    ok('…Cancel, back to For you: the matches rise from 8pt below as the ring passes, at least 40ms apart (the nearest five)', S.ev(CNT) == '5 open Pools' and S.ev(PINS) == 'court,food,jam,mic,pickle' and len(rises) == 3 and all(rises[k + 1] - rises[k] >= 39 for k in range(len(rises) - 1)), rises)
    S.close()
    S = Session(b, A + 's=discover', h=664, scale=1); S.run(2400)
    fold = S.ev("(function(){var r=document.querySelector('#r17ol > li:not(.is-gone) .r17-orow').getBoundingClientRect(),t=document.getElementById('tabbar').getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(t.top)]})()")
    ok('390×664: Discover\'s list starts in view (the heading and count above the tab bar)', S.ev("(function(){var h=document.querySelector('#s-discover .r17-sech').getBoundingClientRect(),t=document.getElementById('tabbar').getBoundingClientRect();return h.bottom<=t.top})()"), fold)
    S.close()
    # the search, locked (17h): what it does
    S = Session(b, A + 's=discover', scale=1); S.run(2400)
    ok('search: the field (48, radius full, white, the hairline shadow, the magnifier) reads "Find a plan"; at rest "For you · Sports, Food, Music" (13; ink 2, since ink 3 is under 4.5:1 on the sky) sits under it', S.ev("""(function(){var f=document.querySelector('.r17-srch__f'),cs=getComputedStyle(f),r=f.getBoundingClientRect(),i=document.getElementById('r17q'),q=document.getElementById('r17qrest'),qc=getComputedStyle(q);
      return Math.round(r.height)===48&&parseFloat(cs.borderTopLeftRadius)>=24&&cs.backgroundColor==='rgb(255, 255, 255)'&&!!f.querySelector('.r17-srch__i')&&i.placeholder==='Find a plan'&&getComputedStyle(i).fontSize==='16px'&&q.textContent==='For you · Sports, Food, Music'&&qc.fontSize==='13px'&&qc.color===%s&&q.getBoundingClientRect().top>=r.bottom})()""" % INK2) and S.ev(CNT) == '5 open Pools')
    f_focus(S); S.run(300)
    ok('search · tap it: no ink outline, white with the float shadow (Apple Maps); the title folds away, Cancel, the rest line steps aside; What you\'re into, Popular near you, Recent; the panel continues the page\'s background (no band edge); the placeholder never clips beside Cancel', S.ev("""(function(){var f=document.querySelector('.r17-srch__f'),cs=getComputedStyle(f),sg=document.getElementById('r17sg'),h=[].map.call(sg.querySelectorAll('h2'),function(x){return x.textContent}).join('|'),i=document.getElementById('r17q');
      var c=document.createElement('canvas').getContext('2d');c.font='400 16px Figtree, system-ui, sans-serif';var pw=c.measureText(i.placeholder).width;
      return cs.boxShadow.indexOf('-12px')>=0&&!/0px 0px 0px 2px/.test(cs.boxShadow)&&f.getBoundingClientRect().top<80&&getComputedStyle(document.querySelector('.r17-cancel')).display!=='none'&&getComputedStyle(document.getElementById('r17qrest')).display==='none'&&!sg.hidden&&h==='What you’re into|Popular near you|Recent'&&/px/.test(sg.style.backgroundSize)&&parseFloat(sg.style.backgroundPosition.split(' ')[1])<0&&pw<i.clientWidth})()"""))
    typ(S, 'pick', per=80); S.run(500)
    ok('search · typing narrows the radar and the list live: "pick" leaves Pickup basketball and Pickleball, matches in bold; the save row offers the whole word: "Save “pickleball” as one of yours", never "pick"', S.ev("document.getElementById('r17sg').hidden") and S.ev(ROWS) == 'court,pickle' and S.ev("[].map.call(document.querySelectorAll('#r17ol > li:not(.is-gone) .r17-orow__top b strong'),function(s){return s.textContent}).join(',')") == 'Pick,Pick' and S.ev("(function(){var s=document.getElementById('r17save');return !s.hidden&&s.textContent==='Save “pickleball” as one of yours'})()"), S.ev("document.getElementById('r17save').textContent"))
    S.run(1500)
    ok('…and the radar answers with the ring (Pickup basketball and Pickleball)', S.ev(PINS) == 'court,pickle', S.ev(PINS))
    f_type(S, 'xylo')
    ok('search · a word nobody knows ("xylo") offers no save until Return; after Return: "Save “xylo” as one of yours"', S.ev("document.getElementById('r17save').hidden") and (S.pg.keyboard.press('Enter') or True) and (S.run(200) or True) and S.ev("(function(){var s=document.getElementById('r17save');return !s.hidden&&s.textContent==='Save “xylo” as one of yours'})()"))
    f_focus(S); f_type(S, 'karaoke'); S.run(1800); e2 = S.ev(EMPTY)
    ok('search · "karaoke": nothing matches: the same line in the radar, "Start a karaoke Pool" under it, and the save row offers karaoke', empty_ok(e2, 'karaoke') and S.ev("(function(){var s=document.getElementById('r17save');return !s.hidden&&s.textContent==='Save “karaoke” as one of yours'})()"), e2)
    S.pg.keyboard.press('Enter'); S.run(200); to_list(S); tapc(S, '#r17save', ms=300)
    ok('17g …saving says "Karaoke is in For you" (a toast); the row says In For you; karaoke is kept', 'Karaoke is in For you' in S.ev("(document.querySelector('.r16-toast')||{}).textContent||''") and S.ev("document.getElementById('r17save').textContent") == 'In For you' and S.ev("R17.FL.on.indexOf('karaoke')>=0"))
    S.ev("document.getElementById('r17dxsc').scrollTop=0"); S.run(100); tapc(S, '.r17-cancel', ms=500)
    ok('search · Cancel: the field empties, the title and the rest line come back (now with Karaoke), For you again (5)', S.ev("document.getElementById('r17q').value") == '' and S.ev("getComputedStyle(document.querySelector('#s-discover .p8-head')).visibility") == 'visible' and S.ev("document.getElementById('r17qrest').textContent") == 'For you · Sports, Food, Music, Karaoke' and S.ev(CNT) == '5 open Pools' and not S.ev("document.getElementById('tabbar').classList.contains('is-hidden')"))
    f_focus(S); S.run(200); tapc(S, '#r17sg [data-r17="qpick"][data-k="sports"]', ms=500)
    ok('search · tapping one of yours searches for it: the field reads Sports, the keyboard goes, 2 open Pools', S.ev("document.getElementById('r17q').value") == 'Sports' and S.ev("document.activeElement.id") != 'r17q' and S.ev(CNT) == '2 open Pools')
    S.close()
    S = Session(b, A + 's=discover', h=330, scale=1); S.run(2400); f_focus(S); S.run(300)
    kb = S.ev("""(function(){var f=document.querySelector('.r17-srch__f').getBoundingClientRect(),c=document.querySelector('.r17-cancel').getBoundingClientRect(),rows=[].filter.call(document.querySelectorAll('#r17sg .r17-sprow'),function(b){var r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}).length,sc=document.getElementById('r17sgsc');
      return [Math.round(f.top),Math.round(f.bottom),Math.round(c.right),rows,sc.scrollHeight>sc.clientHeight,getComputedStyle(sc).overflowY]})()""")
    ok('search at 390×664 with the keyboard up (about 330 left to see): the field and Cancel at the top, at least three rows showing, the rest scrolls above the keyboard', kb[0] >= 0 and kb[1] < 120 and kb[2] <= 390 and kb[3] >= 3 and kb[4] and kb[5] == 'auto', kb)
    S.close()
    # reduced motion: the filter still answers, at once, without the ripple
    S = Session(b, A + 's=discover', reduced=True, scale=1); S.run(1500); f_focus(S); tapc(S, '#r17sg [data-r17="qpick"][data-k="sports"]', ms=400)
    ok('reduced motion: a filter still applies at once (no ripple, no sinking motion)', S.ev(PINS) == 'court,pickle' and S.ev("R17.radar().ripples.length") == 0)
    S.close()
    # ---- 17h · plans you join: Your plans, the phone's calendar, reminders, notifications ----
    S = Session(b, A + 's=discover', scale=1); S.run(2400)
    ok('17h: with no plans, no "Your plans" row', S.ev("!document.getElementById('r17yp')"))
    S.close()
    S = Session(b, A + 's=dx-open', scale=1); S.run(2000); join_in(S)
    jp = S.ev("""(function(){var d=document.getElementById('r17opdock'),k=d.children,sn=d.querySelector('.r17-sun'),r=d.querySelector('.r17-rem');if(!sn||!r)return null;var rr=r.getBoundingClientRect(),sr=sn.getBoundingClientRect(),cs=getComputedStyle(r.querySelector('.r17-rem__l')),cv=getComputedStyle(r.querySelector('.r17-rem__v'));
      return [sn.textContent,k[0]===sn&&k[1]===r,rr.top>=sr.bottom,Math.round(rr.height)>=52,!!r.querySelector('.r17-rem__i'),r.querySelector('.r17-rem__l').textContent,cs.fontSize,r.querySelector('.r17-rem__v').textContent,cv.fontSize,cv.color,!!r.querySelector('.r17-chev'),getComputedStyle(r).backgroundColor,rr.bottom<=innerHeight]})()""")
    ok('17h · once you\'re in: the sun is "Add to calendar" (the phone\'s calendar); under it, quiet, the Reminders row (52, the bell, "Reminders" 16, "Day before · 2 hours before" 14 ink 2, a chevron, no box)', jp and jp[0] == 'Add to calendar' and jp[1] and jp[2] and jp[3] and jp[4] and jp[5] == 'Reminders' and jp[6] == '16px' and jp[7] == 'Day before · 2 hours before' and jp[8] == '14px' and jp[9] == S.ev(INK2) and jp[10] and jp[11] == 'rgba(0, 0, 0, 0)' and jp[12], jp)
    hr = S.ev("(function(){var h=document.querySelectorAll('.r17-fact')[3].getBoundingClientRect(),d=document.getElementById('r17opdock').getBoundingClientRect();document.getElementById('r17opsc').scrollTop=99999;h=document.querySelectorAll('.r17-fact')[3].getBoundingClientRect();return [Math.round(h.bottom),Math.round(d.top)]})()")
    ok('…scrolled to the end, the taller dock never covers the host row', hr[0] <= hr[1], hr)
    back_dx(S); S.run(300)
    yp = S.ev("""(function(){var y=document.getElementById('r17yp');if(!y)return null;var s=document.getElementById('r17srch').getBoundingClientRect(),r=y.getBoundingClientRect(),b=y.querySelector('b'),l=y.querySelector('.r17-t > span');
      return [b.textContent,getComputedStyle(b).fontSize,getComputedStyle(b).fontWeight,l.textContent,getComputedStyle(l).fontSize,getComputedStyle(l).color,!!y.querySelector('.r17-chev'),r.bottom<=s.top,r.top>=document.querySelector('.r17-lede').getBoundingClientRect().bottom,r.height>=44]})()""")
    ok('17h · the list row counts you in as a regular (8 regulars)', S.ev("document.querySelector('#r17ol [data-id=court] .r17-orow__top span').textContent") == '8 regulars')
    ok('17h · back on Discover, "Your plans" sits above the search: "Your plans" (16 body-strong), "Pickup basketball · Sat 10 am" (14 ink 2), a chevron', yp and yp[0] == 'Your plans' and yp[1] == '16px' and yp[2] == '700' and yp[3] == 'Pickup basketball · Sat 10 am' and yp[4] == '14px' and yp[5] == S.ev(INK2) and all(yp[6:]), yp)
    S.close()
    S = Session(b, A + 's=discover&in=court,mic', scale=1); S.run(2400)
    ok('…with two plans it names the next one (Open mic night, tonight)', S.ev("document.querySelector('#r17yp .r17-t > span').textContent") == 'Open mic night · Tonight 8 pm')
    tapc(S, '#r17yp', ms=900)
    pl = S.ev("""(function(){var p=document.querySelector('.r17-ypl-page');if(!p)return null;var up=p.querySelectorAll('.r17-ypl')[0],rows=[].map.call(up.querySelectorAll('.r17-orow'),function(r){return [r.querySelector('b').textContent,r.querySelector('.r17-orow__s').textContent,Math.round(r.getBoundingClientRect().height),!!r.querySelector('.r17-orow__ph img'),!!r.querySelector('.r17-orow__s .r17-rep')]}),pb=p.querySelector('.r17-past'),pl=document.getElementById('r17pastl');
      return [p.querySelector('.r17-back').textContent,p.querySelector('#r17ypt').textContent,rows,pb.textContent,pb.getAttribute('aria-expanded'),pl.hidden,document.getElementById('tabbar').classList.contains('is-hidden'),document.getElementById('s-discover').inert]})()""")
    ok('17h · Your plans: pushed ("‹ Discover", no tab bar); the large title; upcoming plans in date order as 72 rows like Discover\'s (photo, title, "Every Sat · 10 am" with the repeat glyph, or the date; place); "Past" collapsed at the end', pl and pl[0] == 'Discover' and pl[1] == 'Your plans' and [r[0] for r in pl[2]] == ['Open mic night', 'Pickup basketball'] and pl[2][0][1] == 'Tonight · 8 pm · Cherokee St' and pl[2][1][1] == 'Every Sat · 10 am · Tower Grove' and all(r[2] >= 72 and r[3] for r in pl[2]) and pl[2][1][4] and not pl[2][0][4] and pl[3] == 'Past' and pl[4] == 'false' and pl[5] and pl[6] and pl[7], pl)
    tapc(S, '[data-r17="past"]', ms=300)
    ok('…"Past" opens: Hot pot night · Wed, Dec 9', S.ev("(function(){var l=document.getElementById('r17pastl');return !l.hidden&&l.querySelector('b').textContent==='Hot pot night'&&l.querySelector('.r17-orow__s').textContent==='Wed, Dec 9 · 7 pm · South Grand'&&document.querySelector('[data-r17=past]').getAttribute('aria-expanded')==='true'})()"))
    tapc(S, '.r17-ypl-page [data-r17="open"][data-id="court"]', ms=900)
    ok('…a plan opens its open Pool page (you\'re in: Add to calendar and Reminders)', S.ev("(function(){var l=document.querySelector('.r17-op');return !!l&&/Pickup basketball/.test(l.querySelector('.r17-opt').textContent)&&!!l.querySelector('#r17opdock .r17-rem')})()"))
    back_dx(S)
    ok('…its back returns to Your plans (still pushed, no tab bar)', S.ev("!document.querySelector('.r17-op')&&!!document.querySelector('.r17-ypl-page')&&!document.querySelector('.r17-ypl-page').inert&&document.getElementById('tabbar').classList.contains('is-hidden')"))
    tapc(S, '.r17-ypl-page [data-r17="ypback"]', ms=700)
    ok('…and "‹ Discover" goes back to Discover (tab bar back)', S.ev("!document.querySelector('.r17-ypl-page')&&!document.getElementById('tabbar').classList.contains('is-hidden')&&!document.getElementById('s-discover').inert"))
    S.close()
    # reminders: the options sheet
    S = Session(b, A + 's=dx-open&in=court', scale=1); S.run(2000); tapc(S, '#r17opdock .r17-rem', ms=900)
    rs = S.ev("""(function(){var sh=document.querySelector('.r15-sheet.r17-remsh');if(!sh)return null;var o=[].map.call(sh.querySelectorAll('[data-r17=remo]'),function(b){return [b.textContent,b.getAttribute('aria-checked'),getComputedStyle(b.querySelector('.r17-remo__c')).opacity,Math.round(b.getBoundingClientRect().height)]}),w=sh.querySelector('[data-r17=remevery]');
      return [sh.querySelector('#r17rt').textContent,o,!!w&&w.getAttribute('role'),w&&w.getAttribute('aria-checked'),w&&w.textContent,!!sh.querySelector('[data-r17=remdone]'),sh.querySelector('.r17-remf').textContent,document.querySelector('.r17-op').classList.contains('is-back')]})()""")
    ok('17h · Reminders opens an options sheet (Calendar\'s Alert picker): At the start, 1 hour before, 2 hours before (checked), Day before (checked), each 52 with a check when on; "Every week" with a standard switch, on (remind for each Saturday); Done; the page steps back', rs and rs[0] == 'Reminders' and [x[0] for x in rs[1]] == ['At the start', '1 hour before', '2 hours before', 'Day before'] and [x[1] for x in rs[1]] == ['false', 'false', 'true', 'true'] and [x[2] for x in rs[1]] == ['0', '0', '1', '1'] and all(x[3] >= 52 for x in rs[1]) and rs[2] == 'switch' and rs[3] == 'true' and rs[4] == 'Every weekRemind me for each Saturday' and rs[5] and rs[7], rs)
    tapc(S, '.r17-sheet [data-r17="remo"][data-k="h1"]', ms=200); tapc(S, '.r17-sheet [data-r17="remo"][data-k="day"]', ms=200)
    ok('…several allowed: 1 hour on, Day before off; the row behind says "2 hours before · 1 hour before"', S.ev("document.querySelector('.r17-sheet [data-k=h1]').getAttribute('aria-checked')") == 'true' and S.ev("document.querySelector('.r17-sheet [data-k=day]').getAttribute('aria-checked')") == 'false' and S.ev("document.querySelector('#r17opdock .r17-rem__v').textContent") == '2 hours before · 1 hour before')
    tapc(S, '.r17-sheet [data-r17="remevery"]', ms=200)
    ok('…the Every week switch turns off', S.ev("document.querySelector('.r17-sheet [data-r17=remevery]').getAttribute('aria-checked')") == 'false')
    tapc(S, '.r17-sheet [data-r17="remdone"]', ms=900)
    ok('…Done closes it; the row keeps the new mix', S.ev("!document.querySelector('.r15-sheet.r17-remsh.is-up')&&!document.querySelector('.r17-op').classList.contains('is-back')") and S.ev("document.querySelector('#r17opdock .r17-rem__v').textContent") == '2 hours before · 1 hour before')
    S.close()
    S = Session(b, A + 's=open&id=mic&in=mic', scale=1); S.run(2000); tapc(S, '#r17opdock .r17-rem', ms=900)
    ok('17h · a one-time plan has no "Every week" row', S.ev("!!document.querySelector('.r15-sheet.r17-remsh')&&!document.querySelector('.r17-sheet [data-r17=remevery]')"))
    S.close()
    ok('17h · the default mix is on approval + day before + 2 hours before, with the reason in the code (24/2/1 is the spam line; the 2-hour one carries the leave-by time)', "h2: true, day: true" in SRC and 'spam line' in SRC and 'leave-by time' in SRC)
    # the notifications
    S = Session(b, A + 's=dx-open&in=court&r17=notify', scale=1); S.run(1400)
    seen = []; t0 = None
    for k in range(int(13000 / 42)):
        S.frame()
        if k % 6 == 0:
            n = S.ev("(function(){var b=document.querySelector('.r17-ban');if(!b)return null;var r=b.getBoundingClientRect();return [b.querySelector('.r17-ban__ti').textContent,b.querySelector('.r17-ban__b').textContent,Math.round(r.top)]})()")
            if n and (not seen or seen[-1][0] != n[0]):
                seen.append(n)
    ok('17h · &r17=notify plays them in order as iOS banners: "You\'re in · Pickup basketball" (Dani let you in. Saturday 10 am at Tower Grove.), "Tomorrow" (10 am at the Tower Grove courts. 7 regulars going.), "In 2 hours" (Leave around 9:35 to make it.), "Time changed" (Now 11 am.)',
       [x[0] for x in seen] == ['You’re in · Pickup basketball', 'Tomorrow · Pickup basketball', 'In 2 hours · Pickup basketball', 'Time changed · Pickup basketball'] and [x[1] for x in seen] == ['Dani let you in. Saturday 10 am at Tower Grove.', '10 am at the Tower Grove courts. 7 regulars going.', 'Leave around 9:35 to make it.', 'Now 11 am.'], seen)
    nl = S.ev("R17.log.filter(function(l){return /^notify:/.test(l[0])}).map(function(l){return l[0]})")
    ok('…each with a tick, then they end; the caption goes', nl[:4] == ['notify:You’re in', 'notify:Tomorrow', 'notify:In 2 hours', 'notify:Time changed'] and 'notify:end' in nl and S.ev("!document.querySelector('.r17-ncap')&&!document.querySelector('.r17-ban')"), nl)
    S.close()
    S = Session(b, A + 's=dx-open&in=court&r17=notify', scale=1); S.run(2600)
    bn = S.ev("""(function(){var b=document.querySelector('.r17-ban'),c=document.querySelector('.r17-ncap');if(!b||!c)return null;var ic=b.querySelector('.r17-ban__ic').getBoundingClientRect(),h=b.querySelector('.r17-ban__h'),cs=getComputedStyle(b),cc=getComputedStyle(c);
      return [Math.round(ic.width),h.textContent,parseFloat(cs.borderTopLeftRadius),/blur/.test(cs.backdropFilter||cs.webkitBackdropFilter),getComputedStyle(b.querySelector('.r17-ban__ti')).fontWeight,c.textContent,cc.fontSize,cc.color,b.getBoundingClientRect().top>=0]})()""")
    ok('…the banner: the app icon 20, "Pool" and "now", frosted, radius 24, the title in body-strong; a quiet caption "Example · how reminders arrive" (13 ink 3)', bn and bn[0] == 20 and bn[1] == 'Poolnow' and bn[2] >= 22 and bn[3] and bn[4] == '700' and bn[5] == 'Example · how reminders arrive' and bn[6] == '13px' and bn[7] == S.ev(INK3) and bn[8], bn)
    S.close()
    # 390 × 664: the joined page and Your plans
    S = Session(b, A + 's=dx-open&in=court', h=664, scale=1); S.run(2000)
    v = S.ev("(function(){var r=document.querySelector('#r17opdock .r17-rem').getBoundingClientRect(),s=document.querySelector('#r17opdock .r17-sun').getBoundingClientRect();return [Math.round(s.top),Math.round(r.bottom)]})()")
    ok('17h at 390×664: the joined page shows Add to calendar and the Reminders row in full', v[0] >= 0 and v[1] <= 664, v)
    S.close()
    S = Session(b, A + 's=discover&in=court,mic&r17=plans', h=664, scale=1); S.run(3200)
    v = S.ev("(function(){var r=document.querySelectorAll('.r17-ypl-page .r17-orow'),p=document.querySelector('.r17-past').getBoundingClientRect();return [Math.round(r[r.length-1].getBoundingClientRect().bottom),Math.round(p.bottom)]})()")
    ok('17h at 390×664: Your plans shows its rows and "Past" without scrolling', v[0] <= 664 and v[1] <= 664, v)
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
    for link, sel in ((A + 's=friend&who=nia', '#s-friend .r17-sun'), (A + 's=dx-open', '#r17opdock .r17-sun'), (A + 's=friend&who=imani', '#s-friend .r17-sun'), (A + 's=discover', '#r17q'), (A + 's=dx-open&in=court', '#r17opdock .r17-rem'), (A + 's=dx-start', '.dx-btn--sun')):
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
                 's=discover&r17=f-karaoke', 's=discover&in=court', 's=discover&in=court,mic&r17=plans', 's=dx-open&in=court&r17=notify', 's=dx-open&in=court&r17=reminders', 's=discover&r17=search',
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
        ok('DESIGN.md through the gate (rounded.xs, tab-bar-label, fill-card-mini, radar, radar-pin, photo-tile, sticker-popover; 17h: search-field, list-row, Discover without the rank row): lint 0 errors 0 warnings', all(k in DM for k in ('xs: 4px', 'tab-bar-label:', 'fill-card-mini:', 'radar:', 'radar-pin:', 'photo-tile:', 'sticker-popover:', 'search-field:', 'list-row:', 'No rank row')) and r.returncode == 0 and ('"errors": 0' in t or '0 error' in t.lower()), t.strip().splitlines()[-3:] if t.strip() else '')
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
