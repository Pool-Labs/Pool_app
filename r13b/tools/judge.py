"""Round 13b judge pack: stills and looping clips of both options, 390x844 at device scale 2, no local server (Playwright routes).
usage: python3 r13b/tools/judge.py [OUT_DIR] [only...]   (default OUT_DIR /home/claude/judge/r13b; only = page friend drippy approve sticker clips)
Writes optN-page.png, optN-friend.png (mid-drop), optN-drippy.png (asks up), optN-approve.png (mid-hold), optN-sticker.png (a thrown sticker
landed on the photo) and optN-friend.webp, optN-approve.webp, optN-sticker.webp (looping). Names, photos and amounts are examples."""
import sys, time, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 and not sys.argv[1] in ('page', 'friend', 'drippy', 'approve', 'sticker', 'clips') else pathlib.Path('/home/claude/judge/r13b')
ONLY = set(a for a in sys.argv[1:] if a in ('page', 'friend', 'drippy', 'approve', 'sticker', 'clips'))
VID = pathlib.Path('/tmp/r13b-vid')
HIDE = '#r9h{display:none!important}'
DROP_AT = {'1': 1200, '2': 1440}  # ms after R13B.friend(): the drop is in the air


def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
    f = ROOT / u
    if f.is_dir():
        f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                  content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')


def page(b, opt, q='', video=False):
    kw = dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    if video:
        shutil.rmtree(VID, ignore_errors=True)
        kw.update(record_video_dir=str(VID), record_video_size={'width': 780, 'height': 1688})
    c = b.new_context(**kw)
    pg = c.new_page()
    pg._errs = []
    pg.on('pageerror', lambda e: pg._errs.append(str(e)))
    pg.on('console', lambda m: pg._errs.append(m.text) if m.type == 'error' else None)
    pg.route('http://pool.local/**', handle)
    pg.goto('http://pool.local/r13b/?opt=%s&s=pool&p=fd%s' % (opt, q))
    pg.add_style_tag(content=HIDE)
    return c, pg


def hold(pg, ms, shot=None, at=0.86):
    bb = pg.locator('#bhold').bounding_box()
    pg.mouse.move(bb['x'] + bb['width'] * at, bb['y'] + bb['height'] / 2)
    pg.mouse.down()
    if shot:
        pg.wait_for_timeout(ms)
        pg.screenshot(path=shot)
        pg.wait_for_timeout(700)
    else:
        pg.wait_for_timeout(ms)
    pg.mouse.up()


def throw(pg, key='flame', dx=-3, dy=-36, steps=8):
    s = pg.locator('#btray [data-k="%s"]' % key).bounding_box()
    x, y = s['x'] + s['width'] / 2, s['y'] + s['height'] / 2
    pg.mouse.move(x, y)
    pg.mouse.down()
    pg.wait_for_timeout(160)
    for i in range(1, steps + 1):
        pg.mouse.move(x + dx * i, y + dy * i)
        pg.wait_for_timeout(16)
    pg.mouse.up()


def report(name, pg):
    errs = [e for e in pg._errs if 'vibrate' not in e]
    print(name, 'ok' if not errs else errs)


def stills(b, opt):
    if not ONLY or 'page' in ONLY:
        c, pg = page(b, opt)
        pg.wait_for_timeout(3800)
        pg.screenshot(path=str(OUT / ('opt%s-page.png' % opt)))
        report('opt%s-page' % opt, pg); c.close()
    if not ONLY or 'friend' in ONLY:
        c, pg = page(b, opt)
        pg.wait_for_timeout(2600)
        pg.evaluate('R13B.friend()')
        pg.wait_for_timeout(DROP_AT[opt])
        pg.screenshot(path=str(OUT / ('opt%s-friend.png' % opt)))
        report('opt%s-friend' % opt, pg); c.close()
    if not ONLY or 'drippy' in ONLY:
        c, pg = page(b, opt)
        pg.wait_for_timeout(2200)
        pg.click('.b-dri')
        pg.wait_for_timeout(800)
        pg.screenshot(path=str(OUT / ('opt%s-drippy.png' % opt)))
        report('opt%s-drippy' % opt, pg); c.close()
    if not ONLY or 'approve' in ONLY:
        c, pg = page(b, opt, '&r13=approve')
        pg.wait_for_timeout(2600)
        hold(pg, 330, shot=str(OUT / ('opt%s-approve.png' % opt)))
        report('opt%s-approve' % opt, pg); c.close()
    if not ONLY or 'sticker' in ONLY:
        c, pg = page(b, opt, '&r13=stickers')
        pg.wait_for_timeout(2800)
        throw(pg)
        pg.wait_for_timeout(2200)
        pg.screenshot(path=str(OUT / ('opt%s-sticker.png' % opt)))
        print('  stuck:', pg.evaluate("[].map.call(document.querySelectorAll('[data-m=m1] .b-stk.is-mine'),function(e){return e.getAttribute('data-k')+'@'+e.style.left+','+e.style.top}).join(' | ')"))
        report('opt%s-sticker' % opt, pg); c.close()


class Rec:
    """Deterministic 2x frames: Playwright's fake clock drives rAF, timers and performance.now; one screenshot per 1/24 s of page time."""
    def __init__(self, pg, d):
        self.pg, self.d, self.n, self.step, self.t = pg, d, 0, 1000 / 24, 0.0
        shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)
    def snap(self):
        self.pg.screenshot(path=str(self.d / ('%04d.png' % self.n))); self.n += 1
    def run(self, ms):
        for _ in range(int(round(ms / self.step))):
            self.t += self.step; k = int(self.t); self.t -= k
            self.pg.clock.run_for(k); self.snap()


def clip(b, opt, name, q, act):
    c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    pg = c.new_page(); pg._errs = []
    pg.on('pageerror', lambda e: pg._errs.append(str(e)))
    pg.on('console', lambda m: pg._errs.append(m.text) if m.type == 'error' else None)
    pg.route('http://pool.local/**', handle)
    pg.clock.install()
    pg.goto('http://pool.local/r13b/?opt=%s&s=pool&p=fd%s' % (opt, q))
    pg.add_style_tag(content=HIDE)
    pg.clock.pause_at(pg.evaluate('Date.now()') + 5)  # time flows only when we step it, so screenshots never cost page time
    pg.clock.run_for(2600)
    R = Rec(pg, VID / name)
    act(pg, R)
    report('opt%s-%s.webp' % (opt, name), pg)
    c.close()
    out = OUT / ('opt%s-%s.webp' % (opt, name))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', str(VID / name / '%04d.png'),
                    '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '74', '-compression_level', '6', str(out)], check=True)
    print('  ', out.name, R.n, 'frames', out.stat().st_size // 1024, 'KB')


def act_friend(pg, R):
    R.run(250); pg.evaluate('R13B.friend()'); R.run(3800)


def act_approve(pg, R):
    R.run(500)
    bb = pg.locator('#bhold').bounding_box()
    pg.mouse.move(bb['x'] + bb['width'] * 0.86, bb['y'] + bb['height'] / 2); pg.mouse.down()
    R.run(1250); pg.mouse.up(); R.run(4300)


def act_sticker(pg, R, key='flame', dx=-3, dy=-36):
    R.run(600)
    s = pg.locator('#btray [data-k="%s"]' % key).bounding_box(); x, y = s['x'] + s['width'] / 2, s['y'] + s['height'] / 2
    pg.mouse.move(x, y); pg.mouse.down(); R.run(250)
    for i in range(1, 9):
        pg.mouse.move(x + dx * i, y + dy * i); pg.clock.run_for(16)
        if i % 2 == 0: R.snap()
    pg.mouse.up(); R.run(2400)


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
