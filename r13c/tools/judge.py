"""Round 13c judge pack: stills and looping clips at 390x844, device scale 2, no local server (Playwright routes).
usage: python3 r13c/tools/judge.py [OUT_DIR] [page friend sticker make clips]   (default OUT_DIR /home/claude/judge/r13c)
Writes, for each background N in 1 (Sky), 2 (Pool colour), 3 (Photo): optN-page.png (option 3 scrolled up to the cover card at the top of
the chat history), optN-friend.png (mid-drop), optN-sticker.png (a sticker dragged from the tray and slapped onto the photo); once
(option 1): opt1-drippy.png (Drippy's popover open), make-sticker.png (a photo picked with the file input and
cut out into a sticker in the tray); clips optN-friend.webp, drag.webp (pick up, drag, slap), import.webp, approve.webp.
Everything runs on Playwright's paused fake clock: page time moves only when we step it, so stills land on the same frame every run.
MediaPipe: the page loads @mediapipe/tasks-vision@1.3.0 from cdn.jsdelivr.net. This sandbox cannot reach jsdelivr, so the route below
serves the same pinned package from a local copy (npm pack @mediapipe/tasks-vision@1.3.0, unpacked to /tmp/mpnpm/tv/package) when it is
there; without it the request fails and the page takes its fallback (a rounded die-cut). Names, photos and amounts are examples."""
import sys, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
KINDS = ('page', 'friend', 'drippy', 'sticker', 'make', 'clips', 'fallback')
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1] not in KINDS else pathlib.Path('/home/claude/judge/r13c')
ONLY = set(a for a in sys.argv[1:] if a in KINDS)
FR = pathlib.Path('/tmp/r13c-frames')
MPV = pathlib.Path('/tmp/mpnpm/tv/package')
SAMPLE = ROOT / 'r13c' / 'tools' / 'sample-you.jpg'
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
TILT = """(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var t=(performance.now()-t0)/1000,g=0;
 if(t<.35){g=.24*Math.sin(t/.35*Math.PI/2);}else if(t<.75){g=.24;}else if(t<1.15){g=.24*Math.cos((t-.75)/.4*Math.PI/2);}
 T.g=g;if(t<1.2){requestAnimationFrame(f);}else{T.g=0;T.on=false;}})();})()"""


def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
    f = ROOT / u
    if f.is_dir():
        f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                  content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')


def cdn(route, offline=False):
    u = route.request.url.split('?')[0]
    f = MPV / u.split('tasks-vision@1.3.0/', 1)[1] if 'tasks-vision@1.3.0/' in u else None
    if offline or not f or not f.exists():
        route.abort(); return
    ct = 'application/wasm' if f.suffix == '.wasm' else 'text/javascript'
    route.fulfill(status=200, body=f.read_bytes(), content_type=ct, headers={'Access-Control-Allow-Origin': '*'})


class Session:
    def __init__(self, b, opt, q='', offline=False):
        self.c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=False)
        pg = self.pg = self.c.new_page(); self.errs = []
        pg.on('pageerror', lambda e: self.errs.append(str(e)))
        pg.on('console', lambda m: self.errs.append(m.text) if m.type == 'error' else None)
        pg.route('http://pool.local/**', handle)
        pg.route('https://cdn.jsdelivr.net/**', lambda r: cdn(r, offline))
        pg.clock.install()
        pg.goto('http://pool.local/r13c/?opt=%s&s=pool&p=fd%s' % (opt, q))
        pg.add_style_tag(content=HIDE)
        pg.clock.pause_at(pg.evaluate('Date.now()') + 5)
        self.t, self.n, self.rec = 0.0, 0, None

    def run(self, ms, snap=False):
        for _ in range(max(1, int(round(ms / STEP)))):
            self.t += STEP; k = int(self.t); self.t -= k
            self.pg.clock.run_for(k)
            if snap and self.rec:
                self.snap()

    def snap(self):
        self.pg.screenshot(path=str(self.rec / ('%04d.png' % self.n))); self.n += 1

    def shot(self, path):
        self.pg.screenshot(path=str(path))

    def record(self, name):
        self.rec = FR / name; shutil.rmtree(self.rec, ignore_errors=True); self.rec.mkdir(parents=True); self.n = 0

    def close(self, label):
        errs = [e for e in self.errs if 'vibrate' not in e and 'cdn.jsdelivr' not in e and 'net::ERR_FAILED' not in e]
        print(label, 'ok' if not errs else errs)
        self.c.close()


def hold(S, ms, snap=False, at=0.5):
    bb = S.pg.locator('#bhold').bounding_box()
    S.pg.mouse.move(bb['x'] + bb['width'] * at, bb['y'] + bb['height'] / 2); S.pg.mouse.down()
    S.run(ms, snap)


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
        if snap and i % 1 == 0:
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


def stills(b, opt):
    o = lambda k: OUT / ('opt%s-%s.png' % (opt, k))
    if not ONLY or 'page' in ONLY:
        S = Session(b, opt); S.run(3000)
        if opt == '3':  # the cover card sits at the top of the chat history: scroll up to it
            S.pg.evaluate("document.querySelector('#bscroll').scrollTop = 0")
        S.run(1000); S.shot(o('page')); S.close('opt%s-page' % opt)
    if opt == '1' and (not ONLY or 'drippy' in ONLY):
        S = Session(b, opt); S.run(2400); S.pg.click('.b-dri'); S.run(700); S.shot(o('drippy')); S.close('opt1-drippy')
    if not ONLY or 'friend' in ONLY:
        S = Session(b, opt); S.run(2600); S.pg.evaluate('R13B.friend()')
        print('  mid-drop found:', mid_drop(S)); S.shot(o('friend')); S.close('opt%s-friend' % opt)
    if not ONLY or 'sticker' in ONLY:
        S = Session(b, opt, '&r13=stickers'); S.run(2800); drag(S); S.run(560); S.shot(o('sticker'))
        print('  stuck:', S.pg.evaluate("[].map.call(document.querySelectorAll('[data-ph=m1] .b-stk.is-mine'),function(e){return e.getAttribute('data-k')+'@'+e.style.left+','+e.style.top}).join(' | ')"))
        S.close('opt%s-sticker' % opt)


def clip(b, opt, name, q, act, out_name=None, offline=False):
    S = Session(b, opt, q, offline); S.run(2600); S.record(name)
    act(S)
    S.close(out_name or name)
    out = OUT / (out_name or name)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', str(FR / name / '%04d.png'),
                    '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '72', '-compression_level', '6', str(out)], check=True)
    print('  ', out.name, S.n, 'frames', out.stat().st_size // 1024, 'KB')


def act_friend(S):
    S.run(200, True); S.pg.evaluate(TILT); S.run(2000, True); S.pg.evaluate('R13B.friend()'); S.run(3400, True)


def act_approve(S):
    S.run(500, True); hold(S, 1200, True); S.pg.mouse.up(); S.run(4400, True)


def act_drag(S):
    S.run(400, True); drag(S, snap=True); S.run(1300, True)
    x, y = ctr(S, '[data-b="tray"][data-id="m1"]'); S.pg.mouse.click(x, y); S.run(700, True)
    flick(S, snap=True); S.run(1800, True)


def act_import(S):
    S.run(300, True)
    print('  made:', make(S, snap=True))
    S.run(400, True); drag(S, key=S.pg.evaluate("document.querySelector('#btray .b-ts').getAttribute('data-k')"), to=(0.2, 0.2), snap=True); S.run(900, True)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        for opt in ('1', '2', '3'):
            stills(b, opt)
        if not ONLY or 'make' in ONLY:
            S = Session(b, '1', '&r13=stickers'); S.run(2800)
            print('  made:', make(S)); S.shot(OUT / 'make-sticker.png'); S.close('make-sticker')
        if 'fallback' in ONLY:
            S = Session(b, '1', '&r13=stickers', offline=True); S.run(2800)
            print('  made (offline):', make(S)); S.shot(OUT / 'make-sticker-fallback.png'); S.close('make-sticker-fallback')
        if not ONLY or 'clips' in ONLY:
            for opt in ('1', '2', '3'):
                clip(b, opt, 'friend%s' % opt, '', act_friend, 'opt%s-friend.webp' % opt)
            clip(b, '1', 'drag', '&r13=stickers', act_drag, 'drag.webp')
            clip(b, '1', 'import', '&r13=stickers', act_import, 'import.webp')
            clip(b, '1', 'approve', '&r13=approve', act_approve, 'approve.webp')
        b.close()
