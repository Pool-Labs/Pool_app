"""Round 15 lock pass (12 Dec): the before/after stills and Keep/Cut clips, 390x844 at device scale 2, no local server (Playwright routes),
on Playwright's paused fake clock in 1/24s steps.
usage: python3 r15/tools/lock.py [OUT_DIR] [before=/tmp/r15-before] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r15b)

The "before" set is rendered from the R15 build as he rated it (`git worktree add /tmp/r15-before 0d55013`), never by hand; the "after" set from
this folder. Both get the same scripted tilt and the same freeze timing.
stills: v2-card · v2-details · v2-frozen · v2-tilt · v2-frozen-tilt · pay-1-ready · pay-2-done · pay-3-snap · v2-card-664 ·
        v1-card · v1-frozen · v1-tilt
clips (looping animated WebP, 390 wide, and ex-NAME-strip.png, six frames): ex-freeze-before/after · ex-tilt-before/after · ex-pay ·
        ex-opt1-before/after
Names, photos, card numbers and amounts are examples."""
import sys, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image

AFTER = pathlib.Path(__file__).resolve().parents[2]
ARGS = sys.argv[1:]
OUT = pathlib.Path(ARGS[0]) if ARGS and '=' not in ARGS[0] else pathlib.Path('/home/claude/judge/r15b')
BEFORE = pathlib.Path(next((a[7:] for a in ARGS if a.startswith('before=')), '/tmp/r15-before'))
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
FR = pathlib.Path('/tmp/r15b-frames')
STEP = 1000 / 24
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--no-first-run', '--disable-sync'])
CSS_SYNC = "document.getAnimations().forEach(function(a){if(a.timeline!==document.timeline)return;if(!a.__j){a.__j=1;a.pause();a.__t=0;}a.__t+=%d;a.currentTime=a.__t;})"
# the same scripted tilt for both builds: the phone tilts to 25° (0.436 rad) over 600ms, holds HOLD seconds, levels over 600ms
TILT = """(function(hold){var T=R12.kit.T,t0=performance.now();T.on=true;T.sim=true;(function f(){var t=(performance.now()-t0)/1000,e=function(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
 T.g=0.436*(e(t/0.6)-e((t-0.6-hold)/0.6));if(t<1.2+hold){requestAnimationFrame(f);}else{T.g=0;T.on=false;T.sim=false;}})();})(%s)"""
TILT_HOLD = """(function(){var T=R12.kit.T,t0=performance.now();T.on=true;T.sim=true;(function f(){var t=(performance.now()-t0)/1000,u=Math.min(1,t/0.6);T.g=0.436*u*u*(3-2*u);requestAnimationFrame(f);})();})()"""
LEVEL = """(function(){var T=R12.kit.T,g0=T.g,t0=performance.now();(function f(){var t=(performance.now()-t0)/1000,u=Math.min(1,t/0.6);T.g=g0*(1-u*u*(3-2*u));if(u<1){requestAnimationFrame(f);}else{T.g=0;T.on=false;T.sim=false;}})();})()"""
HIDE = '#r9h{display:none!important}'


def router(root):
    def handle(route):
        u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
        f = root / u
        if f.is_dir():
            f = f / 'index.html'
        route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                      content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
    return handle


class Session:
    def __init__(self, b, url, root=AFTER, h=844):
        self.c = b.new_context(viewport={'width': 390, 'height': h}, device_scale_factor=2)
        pg = self.pg = self.c.new_page(); self.errs = []
        pg.on('pageerror', lambda e: self.errs.append(str(e)))
        pg.on('console', lambda m: self.errs.append(m.text) if m.type == 'error' else None)
        pg.route('http://pool.local/**', router(root)); pg.route('https://**', lambda r: r.abort())
        pg.clock.install(); pg.goto('http://pool.local/' + url); pg.add_style_tag(content=HIDE)
        pg.clock.pause_at(pg.evaluate('Date.now()') + 5)
        self.t, self.n, self.rec, self.clip, self.keys = 0.0, 0, None, None, None

    def run(self, ms, snap=False):
        for _ in range(max(1, int(round(ms / STEP)))):
            self.t += STEP; k = int(self.t); self.t -= k
            self.pg.clock.run_for(k); self.pg.evaluate(CSS_SYNC % k)
            if snap and self.rec:
                self.pg.screenshot(path=str(self.rec / ('%04d.png' % self.n)), clip=self.clip, scale='css'); self.n += 1

    def record(self, name, clip=None):
        self.rec = FR / name; shutil.rmtree(self.rec, ignore_errors=True); self.rec.mkdir(parents=True); self.n = 0; self.clip = clip

    def ev(self, js):
        return self.pg.evaluate(js)

    def shot(self, name):
        self.pg.screenshot(path=str(OUT / name))

    def close(self, label):
        errs = [e for e in self.errs if 'vibrate' not in e and 'net::ERR_FAILED' not in e]
        print(label, 'ok' if not errs else errs)
        self.c.close()


def want(n):
    return not ONLY or n in ONLY


def card(S, root, h=844):
    """the Pool page, then the card button: the card screen, settled"""
    S.run(1200); S.pg.click('#s-pool [data-t="card"]'); S.run(1500)


def cardbox(S):
    return S.ev("(function(){var r=document.querySelector('.r15-card.is-me').getBoundingClientRect();return [r.top,r.height]})()")


# ------------------------------------------------------------------------------------------------------------------------------------
def stills(b):
    url = 'r15/?opt=1&s=pool&p=fd'
    if want('v2'):
        S = Session(b, url); card(S, AFTER); S.shot('v2-card.png')
        S.pg.click('#r15eye'); S.run(1200); S.shot('v2-details.png'); S.pg.click('#r15eye'); S.run(500)
        S.pg.click('#r15snow'); S.run(2000); S.shot('v2-frozen.png'); S.pg.click('#r15snow'); S.run(1500)
        S.ev(TILT_HOLD); S.run(2400); S.shot('v2-tilt.png')
        print('  tilt gap', S.ev("JSON.stringify(R15.card().gap())"))
        S.pg.click('#r15snow'); S.run(2000); S.ev(LEVEL); S.run(1500); S.shot('v2-frozen-tilt.png')
        print('  frozen tilt gap', S.ev("JSON.stringify(R15.card().gap())"))
        S.close('v2')
        S = Session(b, url, h=664); card(S, AFTER); S.shot('v2-card-664.png'); S.close('v2-664')
    if want('pay'):
        S = Session(b, url); card(S, AFTER); S.pg.click('#r15sun')
        for _ in range(120):
            S.run(STEP)
            if S.ev("R15.pay_().stage==='ready'"):
                break
        S.run(500); S.shot('pay-1-ready.png')
        for _ in range(120):
            S.run(STEP)
            if S.ev("R15.pay_().stage==='done'"):
                break
        S.run(450); S.shot('pay-2-done.png')
        for _ in range(160):
            S.run(STEP)
            if S.ev("!!document.querySelector('.r15-snap.is-up')"):
                break
        S.run(300); S.shot('pay-3-snap.png'); S.close('pay')
    if want('v1'):
        S = Session(b, url, BEFORE); card(S, BEFORE); S.shot('v1-card.png')
        S.pg.click('#r15snow'); S.run(2000); S.shot('v1-frozen.png'); S.pg.click('#r15sun'); S.run(1500)
        S.ev(TILT_HOLD); S.run(2400); S.shot('v1-tilt.png'); S.close('v1')


# ------------------------------------------------------------------------------------------------------------------------------------
def encode(name, S):
    frames = sorted((FR / name).glob('*.png'))
    out = OUT / (name + '.webp')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', str(FR / name / '%04d.png'), '-vf', 'scale=390:-2:flags=lanczos',
                    '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '78', '-compression_level', '6', str(out)], check=True)
    keys = S.keys
    idx = [min(len(frames) - 1, max(0, k)) for k in keys] if keys and len(keys) == 6 else [int(round(i * (len(frames) - 1) / 5)) for i in range(6)]
    ims = [Image.open(frames[i]).convert('RGB') for i in idx]
    w, h = ims[0].size; gap = 12
    strip = Image.new('RGB', (w * 6 + gap * 5, h), (255, 255, 255))
    for i, im in enumerate(ims):
        strip.paste(im, (i * (w + gap), 0))
    strip.save(OUT / (name + '-strip.png'))
    print('  ', out.name, len(frames), 'frames', round(len(frames) / 24, 2), 's', out.stat().st_size // 1024, 'KB')


def clip_freeze(b, tag, root, unfreeze):
    S = Session(b, 'r15/?opt=1&s=pool&p=fd', root); card(S, root)
    top, hh = cardbox(S)
    S.record('ex-freeze-' + tag, {'x': 0, 'y': 0, 'width': 390, 'height': int(top + hh + 150)})
    S.run(300, True); S.pg.click('#r15snow'); k = S.n; S.run(2400, True); S.pg.click(unfreeze); u = S.n; S.run(1500, True)
    S.keys = [0, k + 4, k + 10, k + 20, u + 8, S.n - 1]
    S.close('freeze-' + tag); encode('ex-freeze-' + tag, S)


def clip_tilt(b, tag, root):
    S = Session(b, 'r15/?opt=1&s=pool&p=fd', root); card(S, root)
    top, hh = cardbox(S)
    S.record('ex-tilt-' + tag, {'x': 0, 'y': int(top - 20), 'width': 390, 'height': int(hh + 40)})
    S.run(300, True); S.ev(TILT % '1.8'); k = S.n; S.run(4200, True)
    S.keys = [0, k + 8, k + 20, k + 50, k + 68, S.n - 1]
    S.close('tilt-' + tag); encode('ex-tilt-' + tag, S)


def clip_open(b, tag, root):
    S = Session(b, 'r15/?opt=1&s=pool&p=fd', root); S.run(1200)
    S.record('ex-opt1-' + tag); S.run(250, True); S.pg.click('#s-pool [data-t="card"]'); k = S.n; S.run(1600, True)
    S.keys = [0, k + 2, k + 4, k + 7, k + 12, S.n - 1]
    S.close('opt1-' + tag); encode('ex-opt1-' + tag, S)


def clip_pay(b):
    S = Session(b, 'r15/?opt=1&s=pool&p=fd'); card(S, AFTER)
    S.record('ex-pay'); S.run(250, True); S.pg.click('#r15sun'); k = S.n; r = d = sn = None
    for _ in range(int(7000 / STEP)):
        S.run(STEP, True)
        st = S.ev("R15.pay_().stage")
        if r is None and st == 'ready':
            r = S.n
        if d is None and st == 'done':
            d = S.n
        if sn is None and S.ev("!!document.querySelector('.r15-snap.is-up')"):
            sn = S.n; break
    S.run(600, True)
    S.keys = [k + 3, k + 14, (r or k) + 10, (d or k) + 8, (sn or k) - 4, S.n - 1]
    S.close('pay'); encode('ex-pay', S)


def clips(b):
    if want('freeze'):
        clip_freeze(b, 'before', BEFORE, '#r15sun'); clip_freeze(b, 'after', AFTER, '#r15snow')
    if want('tilt'):
        clip_tilt(b, 'before', BEFORE); clip_tilt(b, 'after', AFTER)
    if want('opt1'):
        clip_open(b, 'before', BEFORE); clip_open(b, 'after', AFTER)
    if want('paycl'):
        clip_pay(b)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch(**CHROME)
        stills(br); clips(br)
        br.close()
