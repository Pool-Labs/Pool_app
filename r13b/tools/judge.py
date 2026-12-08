"""Round 13b judge pack: stills and looping clips of both options, 390x844 at device scale 2, no local server (Playwright routes).
usage: python3 r13b/tools/judge.py [OUT_DIR] [page friend drippy approve sticker clips]   (default OUT_DIR /home/claude/judge/r13b)
Writes optN-page.png, optN-friend.png (mid-drop), optN-drippy.png (asks up), optN-approve.png (mid-hold), optN-sticker.png (a thrown
sticker landed on the photo) and optN-friend.webp, optN-approve.webp, optN-sticker.webp (looping).
Everything runs on Playwright's paused fake clock: page time moves only when we step it, so stills land on the same frame every run
and clips play at real speed however long a screenshot takes. Names, photos and amounts are examples."""
import sys, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
KINDS = ('page', 'friend', 'drippy', 'approve', 'sticker', 'clips')
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1] not in KINDS else pathlib.Path('/home/claude/judge/r13b')
ONLY = set(a for a in sys.argv[1:] if a in KINDS)
FR = pathlib.Path('/tmp/r13b-frames')
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
# a phone tilted a little to the right and back (the water lags, overshoots, settles); page time, so it plays the same in every clip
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


class Session:
    def __init__(self, b, opt, q=''):
        self.c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = self.pg = self.c.new_page(); self.errs = []
        pg.on('pageerror', lambda e: self.errs.append(str(e)))
        pg.on('console', lambda m: self.errs.append(m.text) if m.type == 'error' else None)
        pg.route('http://pool.local/**', handle)
        pg.clock.install()
        pg.goto('http://pool.local/r13b/?opt=%s&s=pool&p=fd%s' % (opt, q))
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
        errs = [e for e in self.errs if 'vibrate' not in e]
        print(label, 'ok' if not errs else errs)
        self.c.close()


def hold(S, ms, snap=False, at=0.5):
    bb = S.pg.locator('#bhold').bounding_box()
    S.pg.mouse.move(bb['x'] + bb['width'] * at, bb['y'] + bb['height'] / 2); S.pg.mouse.down()
    S.run(ms, snap)


def throw(S, key='thermos', dx=-4, dy=-12, snap=False):
    s = S.pg.locator('#btray [data-k="%s"]' % key).bounding_box(); x, y = s['x'] + s['width'] / 2, s['y'] + s['height'] / 2
    S.pg.mouse.move(x, y); S.pg.mouse.down(); S.run(240, snap)
    for i in range(1, 9):
        S.pg.mouse.move(x + dx * i, y + dy * i); S.pg.clock.run_for(16)
        if snap and i % 3 == 0:
            S.snap()
    S.pg.mouse.up()


def mid_drop(S):
    """step until the drop is in the air, about a third of the way down"""
    for _ in range(400):
        S.pg.clock.run_for(8)
        d = S.pg.evaluate('R13B.dropAt')
        if d and d['y'] > d['top'] + 0.35 * (d['surf'] - d['top']) + 6:
            return True
    return False


def stills(b, opt):
    o = lambda k: OUT / ('opt%s-%s.png' % (opt, k))
    if not ONLY or 'page' in ONLY:
        S = Session(b, opt); S.run(4000); S.shot(o('page')); S.close('opt%s-page' % opt)
    if not ONLY or 'friend' in ONLY:
        S = Session(b, opt); S.run(2600); S.pg.evaluate('R13B.friend()')
        print('  mid-drop found:', mid_drop(S)); S.shot(o('friend')); S.close('opt%s-friend' % opt)
    if not ONLY or 'drippy' in ONLY:
        S = Session(b, opt); S.run(2400); S.pg.click('.b-dri'); S.run(700); S.shot(o('drippy')); S.close('opt%s-drippy' % opt)
    if not ONLY or 'approve' in ONLY:
        S = Session(b, opt, '&r13=approve'); S.run(2800); hold(S, 560); S.shot(o('approve')); S.pg.mouse.up(); S.close('opt%s-approve' % opt)
    if not ONLY or 'sticker' in ONLY:
        S = Session(b, opt, '&r13=stickers'); S.run(2800); throw(S); S.run(2200); S.shot(o('sticker'))
        print('  stuck:', S.pg.evaluate("[].map.call(document.querySelectorAll('[data-m=m1] .b-stk.is-mine'),function(e){return e.getAttribute('data-k')+'@'+e.style.left+','+e.style.top}).join(' | ')"))
        S.close('opt%s-sticker' % opt)


def clip(b, opt, name, q, act):
    S = Session(b, opt, q); S.run(2600); S.record(name)
    act(S)
    S.close('opt%s-%s.webp' % (opt, name))
    out = OUT / ('opt%s-%s.webp' % (opt, name))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', str(FR / name / '%04d.png'),
                    '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '74', '-compression_level', '6', str(out)], check=True)
    print('  ', out.name, S.n, 'frames', out.stat().st_size // 1024, 'KB')


def act_friend(S):
    S.run(200, True); S.pg.evaluate(TILT); S.run(2000, True); S.pg.evaluate('R13B.friend()'); S.run(3400, True)


def act_approve(S):
    S.run(500, True); hold(S, 1200, True); S.pg.mouse.up(); S.run(4400, True)


def act_sticker(S):
    S.run(500, True); throw(S, snap=True); S.run(2300, True)


def clips(b, opt):
    clip(b, opt, 'friend', '', act_friend)
    clip(b, opt, 'approve', '&r13=approve', act_approve)
    clip(b, opt, 'sticker', '&r13=stickers', act_sticker)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        for opt in ('1', '2'):
            stills(b, opt)
            if not ONLY or 'clips' in ONLY:
                clips(b, opt)
        b.close()
