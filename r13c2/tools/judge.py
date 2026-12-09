"""Round 13c · after: before/after pairs and Keep/Cut clips, 390x844 at device scale 2, no local server (Playwright routes).
usage: python3 r13c2/tools/judge.py [OUT_DIR] [pairs clips] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r13c2)

pairs: the same state and scroll in r13c/ (before) and r13c2/ (after):
  before|after-optN-page.png for N = 1 Sky, 2 Pool colour, 3 Photo (option 3 scrolled up to the cover photo, the others at the latest
  message, as the page opens); and for option 1 only: -friend.png (mid-drop), -drippy.png (Drippy's popover open), -approve.png (mid-hold),
  -sticker.png (a sticker dragged from the tray and slapped onto the photo), -make.png (an imported photo cut out into the tray).
clips (the AFTER build only, each showing one piece, looping animated WebP):
  ex-barin.webp (the bar floating in the water through a swell and a level change), ex-mine.webp (make a sticker from a photo),
  ex-drag.webp (drag, lift, slap; then a flick), ex-frost.webp (the chat scrolling under the frosted header), ex-receipt.webp (a payment
  landing as a receipt row), ex-glossy.webp (the glossy red water close up, with a tilt).
Everything runs on Playwright's paused fake clock, stepped 1/24s at a time, so both builds land on the same frame every run.
MediaPipe: the page loads @mediapipe/tasks-vision@1.3.0 from cdn.jsdelivr.net; this sandbox cannot reach it, so the route serves the same
pinned npm package from /tmp/mpnpm/tv/package when it is there. Names, photos and amounts are examples."""
import sys, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARGS = [a for a in sys.argv[1:]]
KINDS = ('pairs', 'clips')
OUT = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r13c2')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
FR = pathlib.Path('/tmp/r13c2-frames')
MPV = pathlib.Path('/tmp/mpnpm/tv/package')
SAMPLE = ROOT / 'r13c' / 'tools' / 'sample-you.jpg'
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
TILT = """(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var t=(performance.now()-t0)/1000,g=0;
 if(t<.35){g=.24*Math.sin(t/.35*Math.PI/2);}else if(t<.75){g=.24;}else if(t<1.15){g=.24*Math.cos((t-.75)/.4*Math.PI/2);}
 T.g=g;if(t<1.2){requestAnimationFrame(f);}else{T.g=0;T.on=false;}})();})()"""
ROCK = """(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var t=(performance.now()-t0)/1000;
 T.g=.26*Math.sin(t*2*Math.PI/2.4)*Math.min(1,t/.4);if(t<4.8){requestAnimationFrame(f);}else{T.g=0;T.on=false;}})();})()"""


def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
    f = ROOT / u
    if f.is_dir():
        f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                  content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')


def cdn(route):
    u = route.request.url.split('?')[0]
    f = MPV / u.split('tasks-vision@1.3.0/', 1)[1] if 'tasks-vision@1.3.0/' in u else None
    if not f or not f.exists():
        route.abort(); return
    route.fulfill(status=200, body=f.read_bytes(), content_type='application/wasm' if f.suffix == '.wasm' else 'text/javascript',
                  headers={'Access-Control-Allow-Origin': '*'})


class Session:
    def __init__(self, b, rnd, opt, q=''):
        self.c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=False)
        pg = self.pg = self.c.new_page(); self.errs = []
        pg.on('pageerror', lambda e: self.errs.append(str(e)))
        pg.on('console', lambda m: self.errs.append(m.text) if m.type == 'error' else None)
        pg.route('http://pool.local/**', handle)
        pg.route('https://cdn.jsdelivr.net/**', cdn)
        pg.clock.install()
        pg.goto('http://pool.local/%s/?opt=%s&s=pool&p=fd%s' % (rnd, opt, q))
        pg.add_style_tag(content=HIDE)
        pg.clock.pause_at(pg.evaluate('Date.now()') + 5)
        self.t, self.n, self.rec, self.clip = 0.0, 0, None, None

    def run(self, ms, snap=False):
        for _ in range(max(1, int(round(ms / STEP)))):
            self.t += STEP; k = int(self.t); self.t -= k
            self.pg.clock.run_for(k)
            if snap and self.rec:
                self.snap()

    def snap(self):
        self.pg.screenshot(path=str(self.rec / ('%04d.png' % self.n)), clip=self.clip); self.n += 1

    def shot(self, path):
        self.pg.screenshot(path=str(path))

    def record(self, name, clip=None):
        self.rec = FR / name; shutil.rmtree(self.rec, ignore_errors=True); self.rec.mkdir(parents=True); self.n = 0
        self.clip = clip

    def close(self, label):
        errs = [e for e in self.errs if 'vibrate' not in e and 'cdn.jsdelivr' not in e and 'net::ERR_FAILED' not in e]
        over = self.pg.evaluate('document.documentElement.scrollWidth - innerWidth')
        print(label, 'ok' if not errs else errs, '' if not over else 'OVERFLOW %dpx' % over)
        self.c.close()


def ctr(S, sel):
    b = S.pg.locator(sel).first.bounding_box(); return b['x'] + b['width'] / 2, b['y'] + b['height'] / 2


def drag(S, key='hiker', to=(0.42, 0.17), snap=False):
    """pick a sticker up, carry it over the photo along a gentle curve, stop, let go: it slaps on where it is"""
    x, y = ctr(S, '#btray [data-k="%s"]' % key)
    ph = S.pg.locator('[data-ph="m1"]').bounding_box()
    tx, ty = ph['x'] + ph['width'] * to[0], ph['y'] + ph['height'] * to[1]
    S.pg.mouse.move(x, y); S.pg.mouse.down(); S.run(260, snap)
    n = 26
    for i in range(1, n + 1):
        u = i / n; e = u * u * (3 - 2 * u)
        S.pg.mouse.move(x + (tx - x) * e + 26 * (1 - (2 * u - 1) ** 2), y + (ty - y) * e)
        S.pg.clock.run_for(28)
        if snap:
            S.snap()
    S.run(380, snap)
    S.pg.mouse.up()


def flick(S, key='drippy', dx=-4, dy=-30, snap=False):
    x, y = ctr(S, '#btray [data-k="%s"]' % key)
    S.pg.mouse.move(x, y); S.pg.mouse.down(); S.run(160, snap)
    for i in range(1, 9):
        S.pg.mouse.move(x + dx * i, y + dy * i); S.pg.clock.run_for(16)
        if snap and i % 3 == 0:
            S.snap()
    S.pg.mouse.up()


def mid_drop(S):
    for _ in range(400):
        S.pg.clock.run_for(8)
        d = S.pg.evaluate('R13B.dropAt')
        if d and d['y'] > d['top'] + 0.35 * (d['surf'] - d['top']) + 6:
            return True
    return False


def make(S, snap=False):
    """the + in the tray opens the photo picker; the sample photo goes in through the file input; the page cuts the person out"""
    S.pg.set_input_files('#bfile', str(SAMPLE))
    for _ in range(200):  # the cut-out runs on real time inside the wasm; step page time until the reveal starts
        S.run(80, snap)
        if S.pg.evaluate('!!(window.R13B && R13B.made)'):
            break
    S.run(2000, snap)
    return S.pg.evaluate('R13B.made')


def want(name):
    return not ONLY or name in ONLY


def pairs(b):
    for rnd, tag in (('r13c', 'before'), ('r13c2', 'after')):
        o = lambda k: OUT / ('%s-%s.png' % (tag, k))
        for opt in ('1', '2', '3'):
            if want('opt%s-page' % opt):
                S = Session(b, rnd, opt); S.run(3000)
                if opt == '3':  # the cover photo is the first thing in the chat history: scroll up to it
                    S.pg.evaluate("document.querySelector('#bscroll').scrollTop = 0")
                S.run(1000); S.shot(o('opt%s-page' % opt)); S.close('%s opt%s-page' % (tag, opt))
        if want('friend'):
            S = Session(b, rnd, '1'); S.run(2600); S.pg.evaluate('R13B.friend()')
            print('  mid-drop found:', mid_drop(S)); S.shot(o('friend')); S.close(tag + ' friend')
        if want('drippy'):
            S = Session(b, rnd, '1'); S.run(2400); S.pg.click('.b-dri'); S.run(700); S.pg.wait_for_timeout(300); S.shot(o('drippy')); S.close(tag + ' drippy')
        if want('approve'):
            S = Session(b, rnd, '1', '&r13=approve'); S.run(3200)
            bb = S.pg.locator('#bhold').bounding_box()
            S.pg.mouse.move(bb['x'] + 28, bb['y'] + bb['height'] / 2); S.pg.mouse.down(); S.run(520)
            S.shot(o('approve')); S.pg.mouse.up(); S.close(tag + ' approve')
        if want('sticker'):
            S = Session(b, rnd, '1', '&r13=stickers'); S.run(2800); drag(S); S.run(560); S.shot(o('sticker'))
            print('  stuck:', S.pg.evaluate("[].map.call(document.querySelectorAll('[data-ph=m1] .b-stk.is-mine'),function(e){return e.getAttribute('data-k')+'@'+e.style.left+','+e.style.top}).join(' | ')"))
            S.close(tag + ' sticker')
        if want('make'):
            S = Session(b, rnd, '1', '&r13=stickers'); S.run(2800)
            print('  made:', make(S)); S.shot(o('make')); S.close(tag + ' make')


def clip(b, name, q, act, crop=None, opt='1', scale=None):
    """record one piece of the AFTER build; crop = (top, height) in CSS px; frames go to an animated WebP at 2x (or scaled)"""
    if not want(name):
        return
    S = Session(b, 'r13c2', opt, q); S.run(2600)
    S.record(name, {'x': 0, 'y': crop[0], 'width': 390, 'height': crop[1]} if crop else None)
    act(S)
    S.close(name)
    out = OUT / (name + '.webp')
    vf = ['-vf', 'scale=%d:-1:flags=lanczos' % scale] if scale else []
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', str(FR / name / '%04d.png')] + vf +
                   ['-c:v', 'libwebp_anim', '-loop', '0', '-quality', '74', '-compression_level', '6', str(out)], check=True)
    print('  ', out.name, S.n, 'frames', out.stat().st_size // 1024, 'KB')


def act_barin(S):
    S.run(900, True); S.pg.evaluate(TILT); S.run(1500, True); S.pg.evaluate('R13B.spend()'); S.run(2600, True)


def act_mine(S):
    S.run(300, True); S.pg.click('#btray .b-mk'); S.run(200, True)
    print('  made:', make(S, snap=True)); S.run(600, True)


def act_drag(S):
    S.run(400, True); drag(S, snap=True); S.run(1300, True)
    x, y = ctr(S, '[data-b="tray"][data-id="m1"]'); S.pg.mouse.click(x, y); S.run(700, True)
    flick(S, snap=True); S.run(1600, True)


def act_frost(S):
    S.run(300, True)
    sc = "document.querySelector('#bscroll')"
    end = S.pg.evaluate(sc + '.scrollTop')
    n = 60
    for i in range(1, n + 1):  # scroll up under the header and back, eased, as a finger would
        u = i / n; v = min(1, u * 2) if u <= .5 else min(1, (u - .5) * 2); e = 1 - (1 - v) ** 3
        y = end - 520 * (e if u <= .5 else 1 - e)
        S.pg.evaluate(sc + '.scrollTop = %f' % y); S.run(STEP, True)
    S.run(500, True)


def act_receipt(S):
    S.run(300)
    bb = S.pg.locator('#bhold').bounding_box()
    S.pg.mouse.move(bb['x'] + 28, bb['y'] + bb['height'] / 2); S.pg.mouse.down(); S.run(1150); S.pg.mouse.up()
    S.run(1500, True); S.run(2200, True)


def act_glossy(S):
    S.run(300, True); S.pg.evaluate(ROCK); S.run(4800, True)


def clips(b):
    clip(b, 'ex-barin', '', act_barin, (544, 300))
    clip(b, 'ex-mine', '&r13=stickers', act_mine, None, scale=480)
    clip(b, 'ex-drag', '&r13=stickers', act_drag, (60, 500))
    clip(b, 'ex-frost', '', act_frost, (0, 420))
    clip(b, 'ex-receipt', '&r13=approve', act_receipt, (364, 480))
    clip(b, 'ex-glossy', '', act_glossy, (604, 240))


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch()
        if 'pairs' in DO:
            pairs(br)
        if 'clips' in DO:
            clips(br)
        br.close()
