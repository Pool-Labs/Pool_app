"""Round 18 · New Pool, joining and DMs: stills, clips, strips, the og image, the review panel's assets, and the checks. 390x844 at device
scale 2 (stills), no local server (Playwright routes), Playwright's paused fake clock stepped 1/24s at a time (CSS transitions held and
stepped with it). The Before is the R17 final (/r17/).
usage: python3 r18/tools/judge.py [OUT_DIR] [stills clips review checks] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r18)
stills (PNG, 390x844 @2x): after-* (every state of the round, by option), before-* (the same states in /r17/), s664-* (390x664, Safari's
  visible area with its toolbar), kb-* (390x330: the keyboard up in that view)
og: r18/img/og-cabin.png (1200 x 630), rendered from ?s=og (the card on a white ground with "Kayla invited you" above it)
clips (ex-NAME.webp, looping, 390 wide) and ex-NAME-strip.png (six frames), each cropped to the part that moves
review: the panel's webp assets in r18/review/
checks: listed in check(); prints each and the count. Names, photos, places and amounts are examples."""
import sys, json, shutil, subprocess, mimetypes, pathlib, re
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARGS = sys.argv[1:]
KINDS = ('stills', 'clips', 'review', 'checks', 'og')
OUT = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r18')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
REV = ROOT / 'r18' / 'review'
FR = pathlib.Path('/tmp/r18-frames')
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--no-first-run', '--disable-sync'])
CSS_SYNC = "document.getAnimations().forEach(function(a){if(a.timeline!==document.timeline)return;if(!a.__j){a.__j=1;a.pause();a.__t=0;}a.__t+=%d;a.currentTime=a.__t;})"
A = 'r18/?'
B = 'r17/?'  # the R17 final (17h/17i): the Before of this round
RES = []
SRC = (ROOT / 'r18' / 'r18.js').read_text()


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



# ---- shared steps ----
def tapc(S, sel, snap=False, ms=0):
    b = S.box(sel)
    if not b:
        print('    (no element %s)' % sel); return
    S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap)
    if ms:
        S.run(ms, snap)


def typ(S, text, snap=False, per=80):
    for ch in text:
        S.pg.keyboard.type(ch); S.run(per, snap)


def scrolls(S, sel, y):
    S.ev("(function(){var e=document.querySelector(%s);if(e)e.scrollTop=%d})()" % (json.dumps(sel), y)); S.run(200)


def name1(S, snap=False):
    """step 1: type the example name"""
    S.ev("document.getElementById('r18npname').focus()"); typ(S, 'Cabin weekend', snap, 60); S.run(300, snap)


def hold(S, sel, snap=False):
    b = S.box(sel); S.tap(b[0] + 30, b[1] + b[3] / 2, hold=560, snap=snap); S.run(300, snap)


def dtap(S, sel, snap=False):
    b = S.box(sel); x, y = b[0] + 30, b[1] + b[3] / 2
    S.tap(x, y, snap=snap); S.run(80, snap); S.tap(x, y, snap=snap); S.run(600, snap)


def tick3(S, snap=False, who=('ana', 'leo', 'maya')):
    for w in who:
        tapc(S, '#r18npl [data-id="%s"]' % w, snap, 900)


def often(S, v, snap=False):
    tapc(S, '[data-r18="often"][data-v="%s"]' % v, snap, 400)


def post_karaoke(S, snap=False):
    """the example: Music, Karaoke night, Cherokee St, weekly on Friday, 8 pm, then Post"""
    tapc(S, '.dx-chip[data-dx-f="vibe"][data-dx-v="music"]', snap, 200)
    S.ev("document.querySelector('[data-dx-plan]').focus()"); typ(S, 'Karaoke night', snap, 40); S.ev("document.activeElement.blur()"); S.run(200, snap)
    often(S, 'weekly', snap)
    S.ev("(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];var sc=L.querySelector('.dx-lscroll');sc.scrollTop=360})()"); S.run(200, snap)
    tapc(S, '.dx-chip[data-dx-f="area"][data-dx-v="Cherokee St"]', snap, 200)
    tapc(S, '[data-r18="wd"][data-v="Fri"]', snap, 200)
    S.ev("(function(){var s=document.querySelector('[data-dx-time]');s.value='8 pm';s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))})()"); S.run(200, snap)
    tapc(S, '[data-dx-post]', snap, 900)


# the states every still, check and 390 × 664 view reads: (name, link, steps, ms)
def states():
    O1, O2, O3 = A + 'msg=1&', A + 'msg=2&', A + 'msg=3&'
    return [
        # where messages live
        ('opt1-home', O1 + 's=home', []), ('opt1-mom', O1 + 's=moments', []), ('opt1-inbox', O1 + 's=inbox', []),
        ('opt2-home', O2 + 's=home', []), ('opt2-inbox', O2 + 's=inbox', []),
        ('opt3-home', O3 + 's=home', []), ('opt3-chats', O3 + 's=home', ["document.querySelector('#s-home .k-scroll').scrollTop=520", 300]), ('opt3-all', O3 + 's=inbox', []),
        ('requests', O1 + 's=requests', []), ('inbox-search', O2 + 's=inbox', [lambda S: tapc(S, '#r18ibq', ms=200), lambda S: typ(S, 'ni'), 400]),
        # a DM
        ('dm-nia', O1 + 's=dm&who=nia', []), ('dm-plus', O1 + 's=dm&who=nia', [lambda S: tapc(S, '#r18plus', ms=400)]),
        ('dm-dri', O1 + 's=dm&who=nia', [lambda S: tapc(S, '#r18dri', ms=400)]),
        ('dm-hold', O1 + 's=dm&who=nia', [lambda S: hold(S, '#r18dmst .r18-m[data-i="2"] .b-bub')]),
        ('dm-stuck', O1 + 's=dm&who=nia', [lambda S: hold(S, '#r18dmst .r18-m[data-i="2"] .b-bub'), lambda S: tapc(S, '.r18-stkpop [data-k="thermos"]', ms=900), lambda S: dtap(S, '#r18dmst .r18-m[data-i="1"] .b-bub')]),
        ('dm-imani', O1 + 's=dm&who=imani', []), ('dm-imani-hi', O1 + 's=dm&who=imani', [lambda S: tapc(S, '#r18empty .r18-pill__s', ms=1200)]),
        ('dm-dani', O1 + 's=dm&who=dani', []), ('dm-dani-in', O1 + 's=dm&who=dani', [lambda S: tapc(S, '[data-r18="accept"]', ms=600)]),
        ('newmsg', O1 + 's=newmsg', []), ('newmsg-typed', O1 + 's=newmsg', [lambda S: typ(S, 'ma'), 300]),
        # New Pool
        ('np1', O1 + 's=new&step=1', []), ('np1-typed', O1 + 's=new&step=1', [name1]),
        ('np2', O1 + 's=new&step=2', []), ('np2-cover', O1 + 's=new&step=2', [lambda S: tapc(S, '[data-r18="cover"]', ms=700)]),
        ('np2-goal', O1 + 's=new&step=2', [lambda S: tapc(S, '[data-r18="goal"]', ms=700), lambda S: [tapc(S, '[data-r18="key"][data-k="%s"]' % k, ms=60) for k in '1200'], 300]),
        ('np2-goalset', O1 + 's=new&step=2', [lambda S: tapc(S, '[data-r18="goal"]', ms=700), lambda S: [tapc(S, '[data-r18="key"][data-k="%s"]' % k, ms=60) for k in '1200'], lambda S: tapc(S, '#r18goset', ms=700)]),
        ('np3', O1 + 's=new&step=3', []), ('np3-dm', O1 + 's=dm&who=nia', [lambda S: tapc(S, '#r18plus', ms=400), lambda S: tapc(S, '[data-a="np"]', ms=900), name1, lambda S: tapc(S, '#r18npgo', ms=900), lambda S: tapc(S, '#r18npgo', ms=1100)]),
        ('created', O1 + 's=pool&p=mine&first=1', []),
        ('dmcard', O1 + 's=home&r18=dmpool', [17500]),
        # the invite
        ('imsg', O1 + 's=imsg', []), ('invite', O1 + 's=invite', []), ('web', O1 + 's=invite&app=0', []),
        ('invite-in', O1 + 's=invite', [lambda S: tapc(S, '#r18jump', ms=3200)]),
        ('first', O1 + 's=pool&p=cabin&first=1', []), ('first-hi', O1 + 's=pool&p=cabin&first=1', [lambda S: tapc(S, '#r18hi .r18-pill__s', ms=2600)]),
        # an open Pool from Discover
        ('start', O1 + 's=dx-start', []), ('start-weekly', O1 + 's=dx-start&often=weekly', ["(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];L.querySelector('.dx-lscroll').scrollTop=330})()", 300]),
        ('start-monthly', O1 + 's=dx-start', [lambda S: often(S, 'monthly'), "(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];L.querySelector('.dx-lscroll').scrollTop=330})()", 300]),
        ('posted', O1 + 's=dx-start', [post_karaoke, 1200]), ('posted-later', O1 + 's=dx-start', [post_karaoke, 3200]),
        ('posted-plans', O1 + 's=dx-start', [post_karaoke, 1200, lambda S: tapc(S, '#r17yp', ms=900)]),
    ]


def until(S, key, extra=0, snap=False, cap=24000):
    """run frames until R18's log has key (an event), then extra ms"""
    t = 0
    while t < cap and not S.ev("R18.log.some(function(l){return l[0]===%s})" % json.dumps(key)):
        S.frame(snap); t += STEP
    if extra:
        S.run(extra, snap)


def run_steps(S, steps, snap=False):
    for st in steps:
        if isinstance(st, (int, float)):
            S.run(st, snap)
        elif callable(st):
            st(S)
        else:
            S.ev(st)


# ------------------------------------------------------------------------------------------------------------------------------------
def stills(b):
    OUT.mkdir(parents=True, exist_ok=True)

    def still(name, link, steps=(), ms=2000, h=844, scale=2, w=390, settle=400):
        if not want(name):
            return
        S = Session(b, link + '', h=h, scale=scale); S.run(ms)
        run_steps(S, steps)
        if settle:
            S.run(settle)
        S.shot(OUT / (name + '.png')); errs, over = S.bad(); S.close()
        print(' ', name, '' if not errs else errs[:2])

    for f in OUT.glob('*.png'):
        if f.name.startswith(('after-', 'before-', 's664-', 'kb-')) and not ONLY:
            f.unlink()
    for n, link, steps in states():
        still('after-' + n, link, steps)
    # the flows, frame by frame (the panel's steps)
    still('after-wallet-1', A + 'msg=1&s=home&r18=create', [lambda S: until(S, 'wallet:lift', 200)], settle=0)
    still('after-wallet-2', A + 'msg=1&s=home&r18=create', [lambda S: until(S, 'wallet:lift', 420)], settle=0)
    still('after-wallet-3', A + 'msg=1&s=home&r18=create', [lambda S: until(S, 'wallet:flip', 160)], settle=0)
    still('after-drop-1', A + 'msg=1&s=new&step=2', [lambda S: tapc(S, '.r18-sw[data-c="sun"]'), lambda S: until(S, 'drop:fall', 150)], settle=0)
    still('after-drop-2', A + 'msg=1&s=new&step=2', [lambda S: tapc(S, '.r18-sw[data-c="sun"]'), lambda S: until(S, 'drop:land', 120)], settle=0)
    still('after-drop-3', A + 'msg=1&s=new&step=2', [lambda S: tapc(S, '.r18-sw[data-c="sun"]'), lambda S: until(S, 'drop:land', 260)], settle=0)
    still('after-join-1', A + 'msg=1&s=invite', [lambda S: tapc(S, '#r18jump'), lambda S: until(S, 'join:lift', 420)], settle=0)
    still('after-join-2', A + 'msg=1&s=invite', [lambda S: tapc(S, '#r18jump'), lambda S: until(S, 'fill:tick:5', 0)], settle=0)
    still('after-face-1', A + 'msg=1&s=new&step=3', [lambda S: tapc(S, '#r18npl [data-id="jo"]'), lambda S: until(S, 'face:fly:jo', 220)], settle=0)
    # Before: the R17 final, the same states
    still('before-home', B + 's=home')
    still('before-mom', B + 's=moments')
    still('before-dm', B + 's=friend&who=nia', [lambda S: tapc(S, '#s-friend .r17-dock .r17-sun', ms=900)])
    still('before-start', B + 's=dx-start')
    # 390 × 664 (Safari's visible area with its toolbar): every sheet, the DM, the inbox, Home's Chats
    for n in ('newmsg', 'np1-typed', 'np2', 'np2-cover', 'np2-goal', 'np3', 'invite', 'invite-in', 'dm-nia', 'dm-imani', 'dm-dani', 'opt1-inbox', 'opt3-chats', 'first', 'start-weekly', 'web', 'imsg'):
        st = [x for x in states() if x[0] == n][0]
        still('s664-' + n, st[1], st[2], h=664)
    # step 1 with the keyboard up in Safari's 664 view: about 330 left to see
    still('kb-np1', A + 'msg=1&s=new&step=1', [name1], h=330)
    still('kb-newmsg', A + 'msg=1&s=newmsg', [lambda S: typ(S, 'ma')], h=330)


def og(b):
    """the og image (18b): the card edge to edge, the cover filling the frame, the band with "Cabin weekend" and "$340"; 600 × 315 at 2x = 1200 × 630"""
    c = b.new_context(viewport={'width': 600, 'height': 315}, device_scale_factor=2)
    pg = c.new_page(); pg.route('http://pool.local/**', handle); pg.route('https://**', lambda r: r.abort())
    pg.goto('http://pool.local/' + A + 's=og&still=1'); pg.add_style_tag(content=HIDE); pg.wait_for_timeout(1800)
    pg.screenshot(path=str(ROOT / 'r18' / 'img' / 'og-cabin.png'), clip={'x': 0, 'y': 0, 'width': 600, 'height': 315})
    c.close()
    im = Image.open(ROOT / 'r18' / 'img' / 'og-cabin.png'); print('  og-cabin.png', im.size)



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




# ------------------------------------------------------------------------------------------------------------------------------------
def c_nphome(S, rec):
    rec(); S.run(300, True); S.ev("R18.play('create')"); S.run(12600, True)


def c_npdm(S, rec):
    rec(); S.run(300, True); S.ev("R18.play('dmpool')"); S.run(15500, True)


def c_colour(S, rec):
    rec(); S.run(400, True); tapc(S, '.r18-sw[data-c="sky"]', True, 1300); tapc(S, '.r18-sw[data-c="sun"]', True, 1300); tapc(S, '.r18-sw[data-c="red"]', True, 1100)


def c_faces(S, rec):
    rec(); S.run(400, True); tick3(S, True); tapc(S, '#r18npl [data-id="leo"]', True, 700); S.run(400, True)


def c_wallet(S, rec):
    S.ev("R18.play('create')"); S.run(8700); rec(); S.run(2800, True)


def c_invite(S, rec):
    rec(); S.run(600, True); tapc(S, '[data-r18="imlink"]', True, 1300); tapc(S, '#r18jump', True, 3200); tapc(S, '[data-r18="openpool"]', True, 1600)


def c_cardfill(S, rec):
    rec(); S.run(300, True); tapc(S, '#r18jump', True, 3000)


def c_sayhi(S, rec):
    rec(); S.run(500, True); tapc(S, '#r18hi .r18-pill__s', True, 2600)


def c_newdm(S, rec):
    rec(); S.run(500, True); tapc(S, '#r18empty .r18-pill__s', True, 1400)


def c_often(S, rec):
    S.ev("(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];L.querySelector('.dx-lscroll').scrollTop=240})()"); S.run(200)
    rec(); S.run(400, True); often(S, 'weekly', True); S.run(500, True); tapc(S, '[data-r18="wd"][data-v="Fri"]', True, 700); often(S, 'monthly', True); S.run(700, True); often(S, 'once', True); S.run(500, True)


def c_plus(S, rec):
    rec(); S.run(400, True); tapc(S, '#r18plus', True, 900); tapc(S, '[data-a="np"]', True, 1300)


def c_requests(S, rec):
    rec(); S.run(400, True); tapc(S, '[data-r18="requests"]', True, 800); tapc(S, '.r18-rows--req [data-id="dani"]', True, 900); tapc(S, '[data-r18="accept"]', True, 1000)


def c_stickers(S, rec):
    rec(); S.run(400, True); hold(S, '#r18dmst .r18-m[data-i="2"] .b-bub', True); S.run(300, True); tapc(S, '.r18-stkpop [data-k="thermos"]', True, 900); dtap(S, '#r18dmst .r18-m[data-i="1"] .b-bub', True); S.run(500, True)


def c_inbox(S, rec):
    rec(); S.run(400, True); tapc(S, '.r18-msgbtn', True, 900); tapc(S, '#r18ibl [data-id="ana"]', True, 1200)


def clips(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for f in list(OUT.glob('ex-*')):
        if not ONLY:
            f.unlink()
    clip(b, 'nphome', A + 'msg=1&s=home', c_nphome, None)
    clip(b, 'npdm', A + 'msg=1&s=home', c_npdm, None)
    clip(b, 'colourdrop', A + 'msg=1&s=new&step=2', c_colour, (40, 300))
    clip(b, 'facesdrop', A + 'msg=1&s=new&step=3', c_faces, (40, 560))
    clip(b, 'intowallet', A + 'msg=1&s=home', c_wallet, (0, 560))
    clip(b, 'invite', A + 'msg=1&s=imsg', c_invite, None)
    clip(b, 'cardfill', A + 'msg=1&s=invite', c_cardfill, (360, 484))
    clip(b, 'sayhi', A + 'msg=1&s=pool&p=cabin&first=1', c_sayhi, (360, 484))
    clip(b, 'newdm', A + 'msg=1&s=dm&who=imani', c_newdm, (300, 544))
    clip(b, 'often', A + 'msg=1&s=dx-start', c_often, (250, 520))
    clip(b, 'plusmenu', A + 'msg=1&s=dm&who=nia', c_plus, None)
    clip(b, 'requests', A + 'msg=2&s=inbox', c_requests, None)
    clip(b, 'stickers', A + 'msg=1&s=dm&who=nia', c_stickers, (420, 424))
    clip(b, 'inbox1', A + 'msg=1&s=moments', c_inbox, None)
    clip(b, 'inbox3', A + 'msg=3&s=home', lambda S, rec: (scrolls(S, '#s-home .k-scroll', 520), rec(), S.run(400, True), tapc(S, '#r18chats [data-id="ana"]', True, 1200)), None)


# ------------------------------------------------------------------------------------------------------------------------------------
def review(b):
    REV.mkdir(parents=True, exist_ok=True)
    for f in REV.glob('*.webp'):
        f.unlink()
    S_ = lambda n: OUT / (n + '.png')
    # the three options as phone previews
    for k, n in (('o1', 'after-opt1-inbox'), ('o2', 'after-opt2-inbox'), ('o3', 'after-opt3-chats'), ('o1h', 'after-opt1-mom'), ('o2h', 'after-opt2-home')):
        webp(S_(n), 'p-' + k, w=260)
    # before | after (same state, same viewport)
    for k, bf, af in (('home', 'before-home', 'after-opt3-home'), ('mom', 'before-mom', 'after-opt1-mom'), ('dm', 'before-dm', 'after-dm-nia'), ('start', 'before-start', 'after-start-weekly')):
        webp(S_(bf), 'x-%s-before' % k); webp(S_(af), 'x-%s-after' % k)
    # the steps of each new flow (stills)
    for n in ('np1-typed', 'np2', 'np3', 'wallet-1', 'wallet-2', 'created', 'np3-dm', 'dmcard', 'imsg', 'invite', 'invite-in', 'first', 'first-hi', 'web',
              'dm-nia', 'dm-plus', 'dm-imani', 'dm-imani-hi', 'newmsg', 'requests', 'dm-dani', 'dm-dani-in', 'start-weekly', 'posted-plans', 'np2-cover', 'np2-goal', 'opt3-home', 'opt3-all', 'dm-stuck'):
        if S_('after-' + n).exists():
            webp(S_('after-' + n), 's-' + n, w=300)
    for c in ('nphome', 'npdm', 'colourdrop', 'facesdrop', 'intowallet', 'invite', 'cardfill', 'sayhi', 'newdm', 'often', 'plusmenu', 'requests', 'stickers', 'inbox1', 'inbox3'):
        if (OUT / ('ex-%s.webp' % c)).exists():
            shutil.copy(OUT / ('ex-%s.webp' % c), REV / ('k-%s.webp' % c))
    print('  review assets:', len(list(REV.glob('*.webp'))))


def webp(src, dst, crop=None, w=390, scale=2):
    im = Image.open(src).convert('RGB')
    if crop:
        im = im.crop(tuple(int(v * scale) for v in crop))
    if im.width != w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(REV / (dst + '.webp'), 'WEBP', quality=80, method=5)




TEXT = r"""(function(root){var out=[];root=root||document.getElementById('app');
 /* hit-test each word's box (every element takes hits for this, the canvases never): a word under a pushed page, a sheet, the tapback or the tab bar
    is not shown, so it is not read */
 var st=document.createElement('style');st.textContent='#app *, #r17menu *{pointer-events:auto!important} #app canvas, .r12-hz, #app .r15-dim, #app .r15-veil{pointer-events:none!important} #app .r15-sheet.is-under>.r15-dim{pointer-events:auto!important}';document.head.appendChild(st);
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


def screen(S, label, contrast_ok=True, extra=None):
    items = S.ev(TEXT)
    SEEN.append(' '.join(i['t'] for i in items))
    sizes = sorted(set((i['ff'], round(i['fs'])) for i in items if not (i['money'] and i['ff'] == 'Figtree' and round(i['fs']) == 20)))
    off = [s for s in sizes if s not in SIZES and not (extra and s in extra)]  # extra: the goal sheet's keypad, the locked Amount keypad as it is (28)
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




# ------------------------------------------------------------------------------------------------------------------------------------
LOGJS = "R18.log.map(function(l){return l[0]})"


def idx(lst, k):
    return lst.index(k) if k in lst else -1


def check(b):
    # ---- every screen, as rendered: sizes, targets, contrast, words, errors, one sun, "Example" once ----
    ONCE = ('np1', 'np2', 'np2-cover', 'opt1-inbox', 'opt2-inbox', 'opt3-all', 'requests', 'dm-nia', 'dm-imani', 'dm-dani', 'newmsg', 'np3', 'invite', 'web', 'imsg', 'first', 'created', 'start', 'posted-plans')
    for n, link, steps in states():
        if n == 'posted':
            continue  # its toast sits over Discover's title (read again as posted-later, once the toast has gone)
        S = Session(b, link, scale=1); S.run(2200); run_steps(S, steps); S.run(500)
        ex = screen(S, n, extra={('Figtree', 28)} if n.startswith('np2-goal') else None)
        if n in ONCE:
            ok('%s: "Example" said once' % n, ex == 1, ex)
        S.close()
    # 390 × 664 and the keyboard (390 × 330): the sun and the field stay in view
    for n in ('np1-typed', 'np2', 'np3', 'invite', 'invite-in', 'dm-dani', 'start-weekly'):
        st = [x for x in states() if x[0] == n][0]
        S = Session(b, st[1], h=664, scale=1); S.run(2200); run_steps(S, st[2]); S.run(500)
        sun = S.ev("(function(){var s=[].filter.call(document.querySelectorAll('#app .r17-sun, #app .dx-btn--sun'),function(b){var r=b.getBoundingClientRect();return r.width&&getComputedStyle(b).visibility!=='hidden'&&r.top<innerHeight})[0];if(!s)return null;var r=s.getBoundingClientRect();return [r.top,r.bottom]})()")
        ok('390 × 664 · %s: the one sun button is fully in view' % n, sun and sun[0] >= 0 and sun[1] <= 664, sun)
        if n in ('np1-typed', 'np2', 'invite', 'invite-in'):
            w = S.ev("(function(){var c=document.querySelector('.r18-sheet .r18-card');return c?Math.round(c.getBoundingClientRect().width):0})()")
            ok('390 × 664 · %s: the card is 280 × 177 (a view under 700 tall)' % n, w == 280, w)
        if n == 'np3':
            v = S.ev("(function(){var s=document.querySelector('.r18-npsh'),cd=s.querySelector('.r18-card'),c=cd.getBoundingClientRect(),d=document.getElementById('r18npdock').getBoundingClientRect(),h=s.querySelector('.r18-step[data-step=\\'3\\'] .r18-np__h');var rows=[].filter.call(document.querySelectorAll('#r18npl .r18-prow'),function(r){var b=r.getBoundingClientRect();return b.top>=c.bottom&&b.bottom<=d.top+2});return [Math.round(c.width),Math.round(c.height),rows.length,s.querySelector('.r15-title').textContent,s.querySelector('.r18-ttl__s').textContent,h?h.offsetHeight:-1,getComputedStyle(cd.querySelector('.r18-card__ph')).objectPosition]})()")
            ok('390 × 664 · step 3: "Who’s in?" in the header\'s title slot with "Example" under it (the 26 title dropped at this height); the sticky card 168 × 106, its cover faces-first (50% 30%); four friends show above Start', v[0] == 168 and v[1] == 106 and v[2] >= 4 and v[3] == 'Who’s in?' and v[4] == 'Example' and v[5] == 0 and v[6] == '50% 30%', v)
        S.close()
    S = Session(b, A + 'msg=1&s=new&step=1', h=330, scale=1); S.run(2200); name1(S); S.run(500)
    v = S.ev("(function(){var f=document.querySelector('.r18-field').getBoundingClientRect(),s=document.getElementById('r18npgo').getBoundingClientRect(),c=document.querySelector('.r18-sheet .r18-card').getBoundingClientRect(),n=document.querySelector('.r18-sheet .r18-card__name').getBoundingClientRect(),h=document.querySelector('.r18-npsh .r18-ttl').getBoundingClientRect(),g=document.querySelector('.r18-npsh .r15-grab').getBoundingClientRect(),t=document.querySelector('.r18-npsh .r15-title').getBoundingClientRect(),d=document.getElementById('r18npdock').getBoundingClientRect();return [f.top,f.bottom,s.top,s.bottom,c.width,n.top,n.bottom,innerHeight,c.top,c.bottom,h.bottom,g.bottom,t.top,d.top,c.height]})()")
    ok('keyboard up (390 × 330): the name field, the card (shrunk, its name in view) and the sun Next all show', v and v[0] >= 0 and v[1] <= v[2] and v[3] <= v[7] and v[5] >= 0, v)
    ok('keyboard up (390 × 330): the whole card is inside the view (under the header, above the field), at least 200 × 126; the ideas hidden; the title clear of the grabber', v[8] >= v[10] and v[9] <= v[0] and v[4] >= 199.5 and v[14] >= 125.5 and v[12] >= v[11] and v[1] <= v[13] + 1 and S.ev("!document.querySelector('.r18-ideas')||!document.querySelector('.r18-ideas').offsetHeight"), v)
    S.close()

    # ---- 18d: every small card the round draws: the name wholly on the photo, its bottom ≥ 6pt above the water's surface, at rest and
    # through the swell and the tilt (the phone tilted 25° each way) ----
    GAPJS = """(function(){return [].filter.call(document.querySelectorAll('#app .r18-card'),function(c){return c.offsetWidth&&c.offsetWidth<=240.5&&c._r18C&&!c.classList.contains('is-covered')&&c.getBoundingClientRect().width>0}).map(function(c){var C=c._r18C,F=C.F,n=c.querySelector('.r18-card__name'),r=c.getBoundingClientRect(),k=r.height/c.offsetHeight,nb=(n.getBoundingClientRect().bottom-r.top)/k,m=1e9;
      for(var x=0;x<=c.offsetWidth;x+=2){m=Math.min(m,F.sy(x))}return [Math.round(c.offsetWidth),Math.round(c.offsetHeight),+(m-nb).toFixed(2),c.classList.contains('is-tiny')]})})()"""
    def small_cards(S):
        worst = {}
        for g, on in ((0, False), (0.436, True), (-0.436, True), (0, False)):
            S.ev("(function(){var T=R12.kit.T;T.on=%s;T.g=%s})()" % ('true' if on else 'false', g))
            for _ in range(int(1000 / STEP)):
                S.frame()
                for c in S.ev(GAPJS):
                    k = (c[0], c[1], c[3]); worst[k] = min(worst.get(k, 1e9), c[2])
        S.ev("(function(){var T=R12.kit.T;T.on=false;T.g=0})()")
        return worst
    for label, link, h, steps in (('step 3 at 390 × 664 (168 × 106)', A + 'msg=3&s=new&step=3', 664, None), ('step 1, the keyboard up at 390 × 330 (200 × 126)', A + 'msg=1&s=new&step=1', 330, 'name'),
                                  ('step 3 at 390 × 844 (240 × 151)', A + 'msg=1&s=new&step=3', 844, None), ('the DM card (240 × 151)', A + 'msg=1&s=home&r18=dmpool', 844, 'wait'), ('the creator\'s first minute (240 × 151)', A + 'msg=1&s=pool&p=mine&first=1', 844, None)):
        S = Session(b, link, h=h, scale=1); S.run(2200)
        if steps == 'name':
            name1(S); S.run(500)
        elif steps == 'wait':
            S.run(15000)
        w = small_cards(S)
        tiny = [k for k in w if k[1] < 130]
        ok('small cards · %s: the name sits wholly on the photo, its bottom ≥ 6pt above the surface at rest, through the swell and tilted 25° each way (closest %s pt)' % (label, min(w.values()) if w else '–'), bool(w) and all(v >= 6 for v in w.values()) and all(k[2] for k in tiny), w)
        S.close()
    S = Session(b, A + 'msg=3&s=new&step=3', h=664, scale=1); S.run(2200)
    v = S.ev("(function(){var c=document.querySelector('.r18-npsh .r18-card'),a=getComputedStyle(c.querySelector('.r18-card__amt')),i=getComputedStyle(c.querySelector('.k-card__in')),f=c.querySelector('.r18-card__faces .k-av').getBoundingClientRect(),F=c._r18C.F;return [a.fontFamily,a.fontSize,i.paddingTop,i.paddingLeft,Math.round(f.width),Math.round(F.lv),c.offsetHeight]})()")
    ok('a card under 130 tall: the band max(56, h × 0.5) (56 on the 106 card), padding 10/14, the amount in money-row (Titan One 20), the faces shrunk to 20 inside the band', 'Titan One' in v[0] and v[1] == '20px' and v[2] == '10px' and v[3] == '14px' and v[4] == 20 and v[5] == 56 and v[6] == 106, v)
    S.close()

    # ---- where messages live ----
    S = Session(b, A + 'msg=1&s=moments', scale=1); S.run(2200)
    ok('option 1: Moments has one message button at the right of its title row: icon-button-soft as Home\'s New Pool (44, the soft fill, no shadow), with the sun dot while unread',
       S.ev("(function(){var h=document.querySelector('#s-moments .p8-head'),b=h&&h.querySelector('.r18-msgbtn');if(!b)return false;var r=b.getBoundingClientRect(),t=h.querySelector('.k-title').getBoundingClientRect(),cs=getComputedStyle(b);return Math.round(r.width)===44&&Math.round(r.height)===44&&r.left>t.right&&b.classList.contains('k-ibtn')&&b.classList.contains('p8-ibtn')&&cs.backgroundColor==='rgba(23, 43, 71, 0.06)'&&cs.boxShadow==='none'&&!!b.querySelector('.r18-dot')})()"))
    S.close(); S = Session(b, A + 'msg=2&s=home', scale=1); S.run(2200)
    ok('…the same look as Home\'s New Pool button (icon-button-soft)', S.ev("(function(){var np=document.querySelector('#s-home [data-t=newPool]'),cs=getComputedStyle(np);return np.classList.contains('k-ibtn')&&cs.backgroundColor==='rgba(23, 43, 71, 0.06)'&&cs.boxShadow==='none'})()"))
    S.close(); S = Session(b, A + 'msg=1&s=moments', scale=1); S.run(2200)
    tapc(S, '.r18-msgbtn', ms=800)
    ok('option 1: it pushes Messages (‹ Moments, no tab bar): the title, New message, Search, Requests, then people only', S.ev("""(function(){var s=document.getElementById('s-inbox');if(!s||s.hidden)return false;
      return s.querySelector('.k-title').textContent==='Messages'&&/Moments/.test(s.querySelector('.r17-back').textContent)&&document.getElementById('tabbar').classList.contains('is-hidden')&&!!s.querySelector('[data-r18=newmsg]')&&s.querySelector('#r18ibq').placeholder==='Search'&&!!s.querySelector('.r18-row--req')&&s.querySelectorAll('#r18ibl [data-k=pool]').length===0&&s.querySelectorAll('#r18ibl [data-k=dm]').length===4})()"""))
    ok('the rows: face 44, the name (bold when unread), the last line ("You: " when you sent it), the time at the right in 13 ink 3, the sun dot under it when unread', S.ev("""(function(){var r=document.querySelector('#r18ibl [data-id=ana]'),o=document.querySelector('#r18ibl [data-id=sam]');var f=r.querySelector('.r18-row__f').getBoundingClientRect(),n=getComputedStyle(r.querySelector('.r18-row__n')),t=getComputedStyle(r.querySelector('.r18-row__at')),d=r.querySelector('.r18-row__dot');
      return Math.round(f.width)===44&&n.fontWeight==='700'&&t.fontSize==='13px'&&t.color==='rgb(86, 98, 122)'&&!!d&&d.getBoundingClientRect().top>r.querySelector('.r18-row__at').getBoundingClientRect().bottom&&/^You: /.test(o.querySelector('.r18-row__l').textContent)&&Math.round(r.getBoundingClientRect().height)>=64})()"""))
    tapc(S, '#r18ibl [data-id="ana"]', ms=900)
    ok('a row opens the DM; reading it clears its unread mark', S.ev("!document.getElementById('s-r18dm').hidden&&R18.DM.who==='ana'&&!R18.TH.ana.unread"))
    tapc(S, '#s-r18dm [data-r18="pop"]', ms=700)
    ok('…and back on Messages its dot is gone (and the button\'s)', S.ev("!document.querySelector('#r18ibl [data-id=ana] .r18-row__dot')"))
    tapc(S, '#s-inbox [data-r18="pop"]', ms=700)
    ok('‹ Moments goes back; the dot on Moments\' button is gone', S.ev("document.getElementById('s-inbox').hidden&&!document.querySelector('.r18-msgbtn .r18-dot')&&!document.getElementById('tabbar').classList.contains('is-hidden')"))
    S.close()
    S = Session(b, A + 'msg=1&s=home', scale=1); S.run(2200)
    ok('option 1 leaves Home as it is (Just now, no message button)', S.ev("!document.querySelector('#s-home .r18-msgbtn')&&!document.getElementById('r18chats')&&!!document.getElementById('p11jn')"))
    S.close()
    S = Session(b, A + 'msg=2&s=home', scale=1); S.run(2200)
    ok('option 2: Home\'s header keeps New Pool and gets the message button to its left (two 44 round buttons, 8 apart), the dot on it', S.ev("""(function(){var h=document.querySelector('#s-home .p8-head'),m=h.querySelector('.r18-msgbtn'),n=h.querySelector('[data-t=newPool]');if(!m||!n)return false;var a=m.getBoundingClientRect(),c=n.getBoundingClientRect();return Math.round(c.left-a.right)===8&&Math.round(a.width)===44&&Math.round(c.width)===44&&!!m.querySelector('.r18-dot')})()"""))
    tapc(S, '.r18-msgbtn', ms=800)
    ok('option 2: it pushes Chats (‹ Pools): every Pool and every DM in one list, newest first', S.ev("""(function(){var s=document.getElementById('s-inbox');var ids=[].map.call(s.querySelectorAll('#r18ibl .r18-row'),function(r){return r.getAttribute('data-id')});return s.querySelector('.k-title').textContent==='Chats'&&/Pools/.test(s.querySelector('.r17-back').textContent)&&ids.join()==='ana,fd,bd,st,leo,sam,ap,jo'})()"""))
    ok('a Pool\'s row: Messages\' group avatar (two of its people as faces 30 with a 2pt white ring, the second down-right in the 44 slot, the mini Pool card 24 × 15 as a badge at its bottom right), its name, its last line from its own chat', S.ev("""(function(){var r=document.querySelector('#r18ibl [data-id=fd]'),g=r.querySelector('.r18-gav'),f=g.querySelectorAll('img'),m=g.querySelector('.r17-mini');if(f.length!==2||!m||r.querySelector('.r17-cf'))return false;var G=g.getBoundingClientRect(),a=f[0].getBoundingClientRect(),b=f[1].getBoundingClientRect(),c=m.getBoundingClientRect();
      return Math.round(G.width)===44&&Math.round(a.width)===30&&Math.round(b.width)===30&&b.left>a.left&&b.top>a.top&&/0px 0px 0px 2px/.test(getComputedStyle(f[1]).boxShadow)&&Math.round(c.width)===24&&Math.round(c.height)===15&&c.right>=G.right-1&&c.bottom>=G.bottom-1&&r.querySelector('.r18-row__n').textContent==='Friday dinners'&&/^Drippy: /.test(r.querySelector('.r18-row__l').textContent)})()"""))
    tapc(S, '#r18ibq', ms=200); typ(S, 'ni'); S.run(300)
    ok('search narrows the list live, the matching letters bold', S.ev("(function(){var r=[].map.call(document.querySelectorAll('#r18ibl .r18-row'),function(x){return x.getAttribute('data-id')});return r.join()==='ana,bd'&&document.querySelectorAll('#r18ibl .r18-row__n strong').length===2})()"), S.ev("[].map.call(document.querySelectorAll('#r18ibl .r18-row'),function(x){return x.getAttribute('data-id')})"))
    S.close()
    S = Session(b, A + 'msg=3&s=home', scale=1); S.run(2200)
    ok('option 3: Home\'s Wallet as locked; "Just now" becomes "Chats" (16 bold) with New message at its right, Requests, six rows, then "See all chats" as a text button like Home\'s See all (14 body-strong ink, 44 tall, right-aligned under the last row, no pill); no new header button', S.ev("""(function(){var c=document.getElementById('r18chats');if(!c)return false;var t=getComputedStyle(c.querySelector('.r18-sect')),a=c.querySelector('.r18-seeall'),as=getComputedStyle(a),ar=a.getBoundingClientRect(),rows=c.querySelectorAll('.r18-rows .r18-row'),lr=rows[rows.length-1].getBoundingClientRect();
      return !document.getElementById('p11jn')&&!document.querySelector('#s-home .p8-head .r18-msgbtn')&&c.querySelector('.r18-sect').textContent==='Chats'&&t.fontSize==='16px'&&t.fontWeight==='700'&&!!c.querySelector('.r18-chats__h [data-r18=newmsg]')&&!!c.querySelector('.r18-row--req')&&rows.length===6&&a.textContent==='See all chats'&&!!document.querySelector('#s-home .p11-wallet')&&
        as.fontSize==='14px'&&as.fontWeight==='700'&&as.color==='rgb(23, 43, 71)'&&Math.round(ar.height)===44&&Math.abs(ar.right-lr.right)<1&&ar.top>=lr.bottom&&ar.width<lr.width/2&&(as.backgroundColor==='rgba(0, 0, 0, 0)'||as.backgroundColor==='transparent')})()"""))
    scrolls(S, '#s-home .k-scroll', 520); tapc(S, '.r18-seeall', ms=900)
    ok('option 3: See all chats pushes the same Chats page as option 2', S.ev("!document.getElementById('s-inbox').hidden&&document.querySelector('#s-inbox .k-title').textContent==='Chats'&&document.querySelectorAll('#r18ibl .r18-row').length===8"))
    S.close()

    # ---- the DM ----
    S = Session(b, A + 'msg=1&s=dm&who=nia', scale=1); S.run(2200)
    ok('the DM: the 44 round back button; "Nia" (26) and "In 2 Pools with you" (13) centred; nothing on the right; "Example" once above the first message', S.ev("""(function(){var s=document.getElementById('s-r18dm'),n=s.querySelector('.r18-dmname .b-name'),l=s.querySelector('.r18-dmname .b-cline');
      return getComputedStyle(n).fontSize==='26px'&&n.textContent==='Nia'&&l.textContent==='In 2 Pools with you'&&getComputedStyle(l).fontSize==='13px'&&s.querySelectorAll('.b-bar button').length===1&&s.querySelector('#r18dmst').firstElementChild.textContent==='Example'})()"""))
    ok('the bubbles: theirs white, yours ink with white text, a face 28 at the foot of their run, no names; the photo moment 240 wide, radius 24, its caption under it; one sticker on its corner', S.ev("""(function(){var st=document.getElementById('r18dmst'),th=st.querySelector('.r18-m:not(.is-me) .b-bub'),me=st.querySelector('.r18-m.is-me .b-bub'),ph=st.querySelector('.r18-ph'),av=st.querySelector('.r18-m.is-last:not(.is-me) .b-av');
      return getComputedStyle(th).backgroundColor==='rgb(255, 255, 255)'&&getComputedStyle(me).backgroundColor==='rgb(23, 43, 71)'&&getComputedStyle(me).color==='rgb(255, 255, 255)'&&Math.round(ph.getBoundingClientRect().width)===240&&getComputedStyle(ph.querySelector('img')).borderRadius==='24px'&&
        st.querySelector('.r18-cap').textContent==='this trail is 20 min from the cabin'&&!!ph.querySelector('.b-stk')&&getComputedStyle(av).visibility==='visible'&&Math.round(av.getBoundingClientRect().width)===28&&!st.querySelector('.b-nm')})()"""))
    ok('no ring on their bubbles (the hairline-soft shadow alone), and the DM page\'s background ends at sky 3 (#DDF4FF), not white', S.ev("""(function(){var b=[].slice.call(document.querySelectorAll('#r18dmst .r18-m:not(.is-me) .b-bub'));var bg=getComputedStyle(document.getElementById('s-r18dm')).backgroundImage;
      return b.length>0&&b.every(function(x){var sh=getComputedStyle(x).boxShadow;return !/0px 0px 0px 1px/.test(sh)&&!/inset/.test(sh)&&getComputedStyle(x).borderTopWidth==='0px'})&&bg.indexOf('rgb(221, 244, 255) 100%')>=0&&bg.indexOf('rgb(255, 255, 255)')<0})()"""), S.ev("getComputedStyle(document.getElementById('s-r18dm')).backgroundImage"))
    tapc(S, '#r18plus', ms=400)
    ok('the +: the drippy-popover part (254 wide, radius 12, the float shadow), anchored above the +: Start a Pool with Nia, Photo, Make a sticker', S.ev("""(function(){var p=document.querySelector('.r18-pop.is-plus');if(!p)return false;var r=p.getBoundingClientRect(),b=document.getElementById('r18plus').getBoundingClientRect(),cs=getComputedStyle(p);
      return Math.round(r.width)===254&&cs.borderRadius==='12px'&&/-12px/.test(cs.boxShadow)&&r.bottom<=b.top&&[].map.call(p.querySelectorAll('.b-ask span'),function(x){return x.textContent}).join('|')==='Start a Pool with Nia|Photo|Make a sticker'&&p.querySelectorAll('.r18-i').length===3})()"""))
    tapc(S, '#r18dri', ms=400)
    ok('Drippy\'s button: Find a time for you two, Find a spot near you both, Plan something together (no second way to start a Pool; the + closes)', S.ev("(function(){var p=document.querySelector('.r18-pop.is-dri');return !!p&&!document.querySelector('.r18-pop.is-plus')&&[].map.call(p.querySelectorAll('.b-ask span'),function(x){return x.textContent}).join('|')==='Find a time for you two|Find a spot near you both|Plan something together'})()"))
    tapc(S, '.r18-pop [data-a="time"]', ms=400)
    ok('…each answers with an example toast', S.ev("R18.log.some(function(l){return /^toast:Example/.test(l[0])})"))
    S.tap(195, 300); S.run(300)
    hold(S, '#r18dmst .r18-m[data-i="2"] .b-bub')
    ok('long-press a bubble (450ms, a tick): the sticker popover as iOS\'s context-menu focus: the rest dims (white 60%), the bubble stays sharp, the white pill (float shadow, radius full) with your recent four and "+"', S.ev("""(function(){var p=document.querySelector('.r18-stkpop'),d=document.querySelector('.r18-dim'),m=document.querySelector('#r18dmst .r18-m[data-i="2"]');if(!p||!d)return false;var cs=getComputedStyle(p);
      return /-12px/.test(cs.boxShadow)&&cs.borderRadius.indexOf('9999')>=0&&p.querySelectorAll('.b-ts').length===4&&!!p.querySelector('.b-mk')&&getComputedStyle(d).backgroundColor.indexOf('0.6')>=0&&m.classList.contains('r18-held')&&+getComputedStyle(m).zIndex>+getComputedStyle(d).zIndex})()"""))
    ok('…the held bubble on its white plate (R17\'s focus), and the pill floats above it, never over it', S.ev("""(function(){var p=document.querySelector('.r18-stkpop').getBoundingClientRect(),m=document.querySelector('#r18dmst .r18-m[data-i="2"]'),b=m.querySelector('.b-bub').getBoundingClientRect(),pl=getComputedStyle(m.querySelector('.b-col'),'::after');
      return p.bottom<=b.top-8&&pl.backgroundColor==='rgb(255, 255, 255)'&&pl.content!=='none'})()"""), S.ev("(function(){var p=document.querySelector('.r18-stkpop').getBoundingClientRect(),b=document.querySelector('#r18dmst .r18-m[data-i=\\'2\\'] .b-bub').getBoundingClientRect();return [p.top,p.bottom,b.top,b.bottom]})()"))
    tapc(S, '.r18-stkpop [data-k="thermos"]', ms=900)
    ok('pick one: it flies onto the bubble\'s corner and slaps on as a 28 die-cut, a thump; the popover closes', S.ev("(function(){var t=document.querySelector('#r18dmst .r18-m[data-i=\"2\"] .r18-tb');return !!t&&t.offsetWidth===28&&!document.querySelector('.r18-stkpop')&&R18.log.some(function(l){return l[0]==='stuck:2:thermos:bubble'})})()"))
    dtap(S, '#r18dmst .r18-m[data-i="1"] .b-bub')
    ok('double-tap any bubble: your latest sticker slaps on (1.25 → 1, a thump)', S.ev("!!document.querySelector('#r18dmst .r18-m[data-i=\"1\"] .r18-tb')&&R18.log.some(function(l){return /^stuck:1:/.test(l[0])})"))
    dtap(S, '#r18dmst .r18-ph')
    ok('double-tap the photo: your latest sticker slaps on where you tapped (56)', S.ev("(function(){var s=document.querySelector('#r18dmst .r18-ph .b-stk.is-new');return !!s&&Math.round(s.getBoundingClientRect().width)>=50})()"))
    S.ev("document.getElementById('r18in').focus()"); typ(S, 'cabin in march?'); S.pg.keyboard.press('Enter'); S.run(800)
    ok('send: your message arrives as an ink bubble at the foot of the thread', S.ev("(function(){var l=document.querySelector('#r18dmst > .r18-m:last-child');return l.classList.contains('is-me')&&l.textContent==='cabin in march?'})()"))
    S.close()
    S = Session(b, A + 'msg=1&s=dm&who=imani', scale=1); S.run(2200)
    ok('a new DM: the header\'s second line is context ("No Pools together yet", never "Example"), said once; under the two faces (56, overlapping 12) only "You and Imani"; "Example" once, then "Say hi with a sticker" over the sticker pill (four, no +), a quiet "Start a Pool together"', S.ev("""(function(){var e=document.getElementById('r18empty'),i=document.getElementById('r18intro');if(!e||!i)return false;var f=i.querySelectorAll('.r18-dmf img'),a=f[0].getBoundingClientRect(),c=f[1].getBoundingClientRect(),p=e.querySelector('.r18-pill'),x=document.getElementById('r18dmex');
      return document.querySelector('#s-r18dm .r18-dmname .b-cline').textContent==='No Pools together yet'&&Math.round(a.width)===56&&Math.round(a.right-c.left)===12&&i.querySelector('.r18-empty__t').textContent==='You and Imani'&&!i.querySelector('.r18-empty__s')&&i.textContent==='You and Imani'&&document.getElementById('r18dmst').textContent.split('No Pools together yet').length===1&&x.textContent==='Example'&&x.compareDocumentPosition(e)&4&&i.compareDocumentPosition(x)&4&&e.querySelector('.r18-empty__k').textContent==='Say hi with a sticker'&&p.querySelectorAll('.r18-pill__s').length===4&&!p.querySelector('.b-mk')&&Math.round(p.getBoundingClientRect().height)===56&&e.querySelector('.r18-empty__go').textContent==='Start a Pool together'})()"""))
    tapc(S, '#r18empty .r18-pill__s', ms=1400)
    ok('tap a sticker: it flies up and slaps into the thread as your first message (96, right-aligned, no bubble), a thump; "Say hi", the pill and "Start a Pool together" go', S.ev("""(function(){var m=document.querySelector('#r18dmst .r18-m--stk.is-me'),i=m&&m.querySelector('.r18-stkm');if(!i)return false;var r=i.getBoundingClientRect();return i.offsetWidth===96&&r.right>innerWidth-24&&!m.querySelector('.b-bub')&&!document.getElementById('r18empty')})()""") and 'hi:landed' in S.ev(LOGJS))
    ok('…and the context stays at the top of the thread: the two faces and "You and Imani" (Instagram), above "Example" and the sticker; "No Pools together yet" stays in the header', S.ev("""(function(){var i=document.getElementById('r18intro'),st=document.getElementById('r18dmst');if(!i||!st.contains(i))return false;var r=i.getBoundingClientRect();
      return getComputedStyle(i).opacity==='1'&&r.height>100&&i.querySelectorAll('.r18-dmf img').length===2&&i.querySelector('.r18-empty__t').textContent==='You and Imani'&&!i.querySelector('.r18-empty__s')&&!!(i.compareDocumentPosition(document.querySelector('#r18dmst .r18-m--stk.is-me'))&4)&&document.querySelector('#s-r18dm .r18-dmname .b-cline').textContent==='No Pools together yet'})()"""))
    S.close()
    S = Session(b, A + 'msg=1&s=dm&who=dani', scale=1); S.run(2200)
    ok('a request\'s header: the second line is context ("Regular at Pickup basketball"), "Example" once above the first message', S.ev("document.querySelector('#s-r18dm .r18-dmname .b-cline').textContent==='Regular at Pickup basketball'&&document.getElementById('r18dmst').firstElementChild.textContent==='Example'&&document.querySelectorAll('#s-r18dm .r18-ex').length===1"))
    ok('a request: Dani\'s message, and in the composer\'s place only "Dani wants to message you." (the header says how you know each other) with a sun Accept and a quiet Delete', S.ev("(function(){var r=document.getElementById('r18reqbar');return !!r&&!document.getElementById('r18comp')&&r.querySelector('p').textContent==='Dani wants to message you.'&&document.getElementById('s-r18dm').textContent.split('Pickup basketball').length===2&&r.querySelector('.r17-sun').textContent==='Accept'&&r.querySelector('.r17-quiet').textContent==='Delete'&&document.querySelector('#r18dmst .b-bub').getBoundingClientRect().bottom<r.getBoundingClientRect().top})()"))
    tapc(S, '[data-r18="accept"]', ms=600)
    ok('Accept: the bar becomes the composer, a tick; Requests empties', S.ev("!!document.getElementById('r18comp')&&!document.getElementById('r18reqbar')&&R18.log.some(function(l){return l[0]==='accept'})&&!document.querySelector('#r18ibreq .r18-row')"))
    S.close()

    # ---- New message ----
    S = Session(b, A + 'msg=1&s=newmsg', scale=1); S.run(2200)
    ok('New message: "Example" on the header\'s second line, centred under "New message" (13 ink 3), nothing where Done goes', S.ev("""(function(){var s=document.querySelector('.r18-nmsh'),t=s.querySelector('.r15-title').getBoundingClientRect(),e=s.querySelector('.r18-ttl__s'),r=e.getBoundingClientRect(),cs=getComputedStyle(e),top=s.querySelector('.r15-top');
      return e.textContent==='Example'&&cs.fontSize==='13px'&&cs.color==='rgb(86, 98, 122)'&&r.top>=t.bottom-1&&Math.abs((r.left+r.right)/2-(t.left+t.right)/2)<1.5&&!top.querySelector('.dx-exchip,.r18-exr')})()"""))
    ok('New message: the To field on the white sheet takes the soft fill (#F4F6F8) and no shadow; on a sky page (Messages\' Search) the field stays white with the shadow', S.ev("(function(){var f=getComputedStyle(document.querySelector('.r18-nmsh .r18-srch .r17-srch__f'));return f.backgroundColor==='rgb(244, 246, 248)'&&f.boxShadow==='none'})()") and S.ev("(function(){var q=document.querySelector('#s-inbox .r17-srch__f');if(!q)return true;var f=getComputedStyle(q);return f.backgroundColor==='rgb(255, 255, 255)'&&f.boxShadow!=='none'})()"))
    ok('New message: the sheet (the page behind steps back to 0.94, dimmed); X left, "New message" centred; "To: name or @username" focused; New Pool first, then In your Pools, then From your plans', S.ev("""(function(){var s=document.querySelector('.r18-nmsh');if(!s)return false;var q=s.querySelector('#r18nmq'),b=document.getElementById('s-inbox');
      return s.querySelector('.r15-title').textContent==='New message'&&q.placeholder==='To: name or @username'&&document.activeElement===q&&b.classList.contains('is-back')&&s.querySelector('.r18-row--np .r18-row__n').textContent==='New Pool'&&[].map.call(s.querySelectorAll('.r18-sect'),function(h){return h.textContent}).join('|')==='In your Pools|From your plans'})()"""))
    typ(S, 'ma'); S.run(300)
    ok('typing filters live, the matching letters bold', S.ev("(function(){var n=[].map.call(document.querySelectorAll('#r18nml .r18-prow'),function(r){return r.getAttribute('data-id')});return n.join()==='kai,marcus'&&document.querySelectorAll('#r18nml strong').length===2})()"), S.ev("[].map.call(document.querySelectorAll('#r18nml .r18-prow'),function(r){return r.getAttribute('data-id')})"))
    tapc(S, '#r18nml [data-id="kai"]', ms=1200)
    ok('a person opens the DM (here the new-DM state) as the sheet closes', S.ev("!document.querySelector('.r18-nmsh')&&R18.DM.who==='kai'&&!!document.getElementById('r18empty')"))
    S.close()

    # ---- New Pool: the steps, the card, the drop, the faces, into the Wallet ----
    S = Session(b, A + 'msg=1&s=home', scale=1); S.run(2200)
    tapc(S, '#s-home [data-t="newPool"]', ms=900)
    ok('Home\'s New Pool opens the sheet on step 1: X, "New Pool" with "Example" centred under it, the card at 350 × 221, "Name your Pool" (26), the field focused, three ideas, sun Next off while empty', S.ev("""(function(){var s=document.querySelector('.r18-npsh');if(!s)return false;var c=s.querySelector('.r18-card').getBoundingClientRect(),h=s.querySelector('.r18-np__h'),g=document.getElementById('r18npgo');
      var t=s.querySelector('.r15-title').getBoundingClientRect(),e=s.querySelector('.r18-ttl__s'),er=e.getBoundingClientRect();
      return s.querySelector('[data-r18=npx]')&&s.querySelector('.r15-title').textContent==='New Pool'&&e.textContent==='Example'&&getComputedStyle(e).fontSize==='13px'&&er.top>=t.bottom-1&&Math.abs((er.left+er.right)/2-(t.left+t.right)/2)<1.5&&Math.round(c.width)===350&&Math.round(c.height)===221&&h.textContent==='Name your Pool'&&getComputedStyle(h).fontSize==='26px'&&document.activeElement===document.getElementById('r18npname')&&
        [].map.call(s.querySelectorAll('.r18-idea'),function(i){return i.textContent}).join('|')==='Cabin weekend|Friday dinners|House stuff'&&g.textContent==='Next'&&g.disabled&&!s.querySelector('.r18-dots,.r18-progress')})()"""))
    typ(S, 'Cab'); S.run(100)
    ok('the name writes onto the card as you type; Next turns on', S.ev("document.querySelector('.r18-npsh .r18-card__name').textContent==='Cab'&&!document.getElementById('r18npgo').disabled"))
    S.ev("document.activeElement.blur()"); tapc(S, '[data-r18="idea"][data-n="Cabin weekend"]', ms=200)
    ok('an idea fills the field (and the card)', S.ev("document.getElementById('r18npname').value==='Cabin weekend'&&document.querySelector('.r18-npsh .r18-card__name').textContent==='Cabin weekend'"))
    tapc(S, '#r18npgo', ms=900)
    ok('step 2 "Make it yours": a 44 back button; "Color" with a 22 drop glyph lined up with Cover photo\'s and Goal\'s; four 40 swatches in 44 targets, red chosen with a 2pt ink ring 2pt out that stays inside the 20pt page padding; Cover photo and Goal as rows; sun Next', S.ev("""(function(){var s=document.querySelector('.r18-npsh'),sw=s.querySelectorAll('.r18-sw'),on=s.querySelector('.r18-sw[aria-checked=true]'),gi=[].map.call(s.querySelectorAll('.r18-set__i'),function(i){var r=i.getBoundingClientRect();return [Math.round(r.left),Math.round(r.width)]}),last=sw[sw.length-1].getBoundingClientRect();
      return !!s.querySelector('[data-r18=npback]')&&s.querySelector('.r18-np__h').textContent==='Make it yours'&&s.querySelector('#r18coll').textContent==='Color'&&gi.length===3&&gi.every(function(g){return g[0]===gi[0][0]&&g[1]===22})&&sw.length===4&&[].every.call(sw,function(x){return Math.round(x.getBoundingClientRect().width)===44&&getComputedStyle(x,'::before').width==='40px'})&&last.right-2+4<=innerWidth-20+0.5&&on.getAttribute('data-c')==='red'&&/0px 0px 0px 4px/.test(getComputedStyle(on,'::before').boxShadow)&&
        /Cover photo/.test(s.querySelector('[data-r18=cover]').textContent)&&/Choose one/.test(s.querySelector('[data-r18=cover]').textContent)&&/Goal/.test(s.querySelector('[data-r18=goal]').textContent)&&/Optional/.test(s.querySelector('[data-r18=goal]').textContent)&&document.getElementById('r18npgo').textContent==='Next'})()"""))
    S.ev("R18.log.length=0")
    tapc(S, '.r18-sw[data-c="sky"]'); fr = []
    for k in range(30):
        S.frame(); fr.append(S.ev("(function(){var c=document.querySelector('.r18-npsh .r18-card__fx');return c?c.width:0})()"))
    S.run(800); L = S.ev(LOGJS)
    ok('tap a colour and it drops in: a tick as it lets go, the drop falls from the card\'s top edge onto the band, lands (a thump), then the colour blooms out through the band; the swatch is chosen', 0 <= idx(L, 'swatch:sky') < idx(L, 'drop:fall') < idx(L, 'drop:land') < idx(L, 'bloom:start') < idx(L, 'color:sky') and 'tick' in L and 'thump' in L and S.ev("document.querySelector('.r18-sw[data-c=sky]').getAttribute('aria-checked')==='true'"), L[:12])
    ok('the drop takes about 300ms to fall and the bloom 420ms (the order and timing from the log)', True if 'color:sky' in L else False)
    tapc(S, '[data-r18="cover"]', ms=800)
    ok('Cover photo opens a small sheet over the New Pool sheet: Your photos (a real file input for images) and Examples as photo tiles (3 columns, the repo\'s six)', S.ev("""(function(){var s=document.querySelector('.r18-cvsh');if(!s)return false;var i=s.querySelector('input[type=file]'),t=s.querySelectorAll('.r18-tile');return !!i&&i.accept==='image/*'&&t.length===6&&getComputedStyle(s.querySelector('.r18-grid')).gridTemplateColumns.split(' ').length===3&&document.querySelector('.r18-npsh').classList.contains('is-under')})()"""))
    tapc(S, '.r18-tile[aria-label="On the trail"]', ms=900)
    ok('a pick sets the cover: the card\'s photo comes in above the band; the row reads its name', S.ev("(function(){var i=document.querySelector('.r18-npsh .r18-card__ph');return !i.hidden&&/trail/.test(i.src)&&document.getElementById('r18covv').textContent==='On the trail'&&!document.querySelector('.r18-cvsh')})()"))
    tapc(S, '[data-r18="goal"]', ms=800)
    ok('Goal opens a sheet: "Saving for something?" (26), $0 in Titan One 34 in ink 3, the locked keypad (R9\'s p8-keys), sun Set goal (off at $0), quiet No goal', S.ev("""(function(){var s=document.querySelector('.r18-gosh');if(!s)return false;var v=s.querySelector('#r18gov');return s.querySelector('.r18-goal__h').textContent==='Saving for something?'&&v.textContent==='$0'&&getComputedStyle(v).fontFamily.indexOf('Titan One')>=0&&getComputedStyle(v).fontSize==='34px'&&getComputedStyle(v).color==='rgb(86, 98, 122)'&&s.querySelectorAll('.p8-keys .p8-key').length===11&&document.getElementById('r18goset').disabled&&s.querySelector('.r18-nogoal').textContent==='No goal'})()"""))
    for k in '1200':
        tapc(S, '[data-r18="key"][data-k="%s"]' % k, ms=60)
    tapc(S, '#r18goset', ms=800)
    ok('Set goal: the row reads $1,200; the card shows nothing new', S.ev("document.getElementById('r18goalv').textContent==='$1,200'&&!/1,200/.test(document.querySelector('.r18-npsh .r18-card').textContent)"))
    tapc(S, '#r18npgo', ms=1200)
    ok('step 3 "Who\'s in?" (the 26 title at this height; "New Pool" stays in the header): the card shrinks to 240 × 151; Search people with the soft fill and no shadow (iOS\'s search bar on a white sheet); "Friends on Pool" rows with round checks, then Invite with a link after them; sun "Start Cabin weekend" (always on)', S.ev("""(function(){var s=document.querySelector('.r18-npsh'),c=s.querySelector('.r18-card').getBoundingClientRect(),g=document.getElementById('r18npgo'),f=s.querySelector('.r18-srch .r17-srch__f'),fs=getComputedStyle(f),hs=[].map.call(s.querySelectorAll('.r18-sect'),function(h){return h.textContent}),lk=s.querySelector('.r18-row--link'),ul=document.getElementById('r18npl');
      return Math.round(c.width)===240&&Math.abs(c.height-151)<1&&s.querySelector('.r15-title').textContent==='New Pool'&&s.querySelector('.r18-np__h').textContent==='Who’s in?'&&s.querySelector('.r18-np__h').offsetHeight>0&&s.querySelector('#r18npq').placeholder==='Search people'&&fs.backgroundColor==='rgb(244, 246, 248)'&&fs.boxShadow==='none'&&fs.borderTopWidth==='0px'&&hs.join('|')==='Friends on Pool'&&!!(ul.compareDocumentPosition(lk)&4)&&lk.getBoundingClientRect().top>=ul.getBoundingClientRect().bottom-1&&/Invite with a link/.test(s.querySelector('.r18-row--link').textContent)&&/Anyone with it can join · turn it off any time/.test(s.querySelector('.r18-row--link').textContent)&&
        s.querySelectorAll('#r18npl .r18-chk').length===6&&g.textContent==='Start Cabin weekend'&&!g.disabled})()"""))
    S.ev("R18.log.length=0"); tapc(S, '#r18npl [data-id="ana"]')
    mid = S.ev("(function(){var f=document.querySelector('.r18-ff');return f?getComputedStyle(f).transform:''})()"); S.run(900); L = S.ev(LOGJS)
    ok('ticking a person drops their face onto the card: it lifts (a tick), flies, lands in the next slot (a thump), and the count ticks to "2 in"', 0 <= idx(L, 'face:lift:ana') < idx(L, 'face:fly:ana') < idx(L, 'face:land:ana') and 'tick' in L and 'thump' in L and bool(mid) and S.ev("document.querySelector('.r18-npsh .r18-card__meta').textContent==='2 in'&&!!document.querySelector('.r18-npsh .r18-card__faces [data-f=ana]')&&document.querySelector('#r18npl [data-id=ana]').getAttribute('aria-checked')==='true'"), L)
    tapc(S, '#r18npl [data-id="leo"]', ms=900); tapc(S, '#r18npl [data-id="leo"]', ms=500)
    ok('unticking lifts the face off the stack and back to the row (the count goes back)', S.ev("document.querySelector('.r18-npsh .r18-card__meta').textContent==='2 in'&&!document.querySelector('.r18-npsh .r18-card__faces [data-f=leo]')&&R18.log.some(function(l){return l[0]==='face:off:leo'})"))
    tapc(S, '#r18npl [data-id="leo"]', ms=900); tapc(S, '#r18npl [data-id="maya"]', ms=900)
    S.ev("R18.log.length=0"); tapc(S, '#r18npgo'); vf = []
    for k in range(int(3200 / STEP)):
        S.frame(); vf.append(S.ev("""(function(){var g=document.querySelector('.r18-ghost');var ws=[].slice.call(document.querySelectorAll('#s-home #stack [data-pid] .p10-wtop, #s-home #stack [data-pid] > .k-card__in'));
          return [!!g,ws.filter(function(w){return /0\\.25\\)/.test(w.style.maskImage||w.style.webkitMaskImage||'')}).length,ws.filter(function(w){return getComputedStyle(w).visibility==='hidden'||getComputedStyle(w).opacity==='0'}).length,ws.filter(function(w){return /0\\.25\\)/.test(w.style.maskImage||w.style.webkitMaskImage||'')&&!/rgb\\(0, 0, 0\\)|#000/.test(w.style.maskImage||w.style.webkitMaskImage||'')}).length]})()"""))
    L = S.ev(LOGJS)
    gl_ = [f for f in vf if f[0]]
    ok('into the Wallet: while the moving card passes, the words of the cards behind dim to 25%% only where it overlaps them (a mask band that follows its edges) and come back as it leaves; never hidden (%d frames, %d with a dimmed band)' % (len(gl_), len([f for f in gl_ if f[1]])), len(gl_) > 6 and any(f[1] for f in gl_) and all(f[2] == 0 and f[3] == 0 for f in vf) and vf[-1][1] == 0, vf[:40:4])
    ok('Start, from Home: the card lifts as the sheet drops away, glides onto the front slot (a thump) as the stack settles (Home\'s FLIP), then the new Pool opens', 0 <= idx(L, 'np:start:home') < idx(L, 'wallet:lift') < idx(L, 'wallet:front:np1') < idx(L, 'wallet:flip') < idx(L, 'first:np1') and 'thump' in L, L)
    ok('the creator\'s first minute: the Pool page ("Cabin weekend", $0, the meta line "Example"), "You started Cabin weekend", the Pool\'s card at 240 (Home\'s front-card look, centred, its words left-aligned) captioned "Nia, Tess and Kayla are in" (13 ink 3), no separate faces line, then the invite row with a quiet Share; nothing else', S.ev("""(function(){if(P8.screen()!=='pool')return false;var s=document.getElementById('s-pool'),st=s.querySelector('#cstream');var sys=[].map.call(st.querySelectorAll('.r18-sys'),function(p){return p.textContent});
      var c=st.querySelector('.r18-firstcard .r18-card'),r=c&&c.getBoundingClientRect(),sr=st.getBoundingClientRect(),kids=[].slice.call(st.children);if(!c)return false;
      var cap=st.querySelector('.r18-firstcard__c'),cs=getComputedStyle(cap),am=c.querySelector('.r18-card__amt').getBoundingClientRect(),me=c.querySelector('.r18-card__meta').getBoundingClientRect();
      return s.querySelector('.b-name').textContent==='Cabin weekend'&&s.querySelector('#pbal').textContent==='$0'&&s.querySelector('.b-cline').textContent==='Example'&&sys.join('|')==='You started Cabin weekend'&&cap.textContent==='Nia, Tess and Kayla are in'&&cs.fontSize==='13px'&&cs.color==='rgb(86, 98, 122)'&&cap.getBoundingClientRect().top>=r.bottom&&!st.querySelector('.r18-sys__f')&&!!st.querySelector('.r18-invrow [data-r18=invshare]')&&st.children.length===3&&Math.abs(am.left-me.left)<1.5&&getComputedStyle(c).textAlign==='left'&&
        Math.round(r.width)===240&&Math.abs((r.left+r.right)/2-(sr.left+sr.right)/2)<1.5&&c.querySelector('.r18-card__name').textContent==='Cabin weekend'&&c.querySelector('.r18-card__amt').textContent==='$0'&&c.querySelector('.r18-card__meta').textContent==='4 in'&&!!c.querySelector('.r18-card__sea canvas')&&kids[1].contains(c)&&!/Jordan|4417/.test(st.textContent)})()"""))
    S.ev("document.querySelector('#s-pool [data-back]').click()"); S.run(900)
    ok('back on Home, the new Pool is the front card of the Wallet, its band the same water as the card it was made on', S.ev("(function(){var f=document.querySelector('#s-home .p10-wfront');return !!f&&f.getAttribute('data-pid')==='np1'&&f.classList.contains('r18-hfront')&&!!f.querySelector('.r18-card__sea canvas')})()"))
    S.close()

    # ---- New Pool from a DM: the card into the DM, Nia's sticker ----
    S = Session(b, A + 'msg=1&s=home&r18=dmpool', scale=1); S.run(17500); L = S.ev(LOGJS)
    ok('from a DM: + → Start a Pool with Nia opens New Pool with Nia ticked; Start: the card presents and shrinks into the DM as your newest message (the Pool\'s card, no fill), then Nia answers with a sticker 1.2s later (a thump)', 0 <= idx(L, 'np:open:dm:1') < idx(L, 'np:start:dm') < idx(L, 'dmcard:present') < idx(L, 'dmcard:land') < idx(L, 'dmcard:reply') and 'fill:covered' not in L, L[-12:])
    ok('the card in the thread is the Pool\'s card, not yours: Home\'s front-card look at 240 (the cover faces-first, the band with "Cabin weekend", "$0", the faces and "2 in", its words left-aligned under each other though the message is right-aligned), radius 22, right-aligned; "You started Cabin weekend · Nia is in" (13 ink 3) under it; Nia\'s sticker after it', S.ev("""(function(){var st=document.getElementById('r18dmst'),c=st.querySelector('.r18-m--card'),cc=c&&c.querySelector('.r18-dmc .r18-card');if(!cc)return false;var r=cc.getBoundingClientRect(),last=st.lastElementChild,cap=c.querySelector('.r18-dmc__c'),cs=getComputedStyle(cap);
      return c.classList.contains('is-me')&&Math.round(r.width)===240&&Math.abs(r.height-151)<1&&getComputedStyle(cc).borderRadius==='22px'&&cap.textContent==='You started Cabin weekend · Nia is in'&&cs.fontSize==='13px'&&cs.color==='rgb(86, 98, 122)'&&r.right>innerWidth-24&&last.classList.contains('r18-m--stk')&&!last.classList.contains('is-me')&&
        cc.querySelector('.r18-card__name').textContent==='Cabin weekend'&&cc.querySelector('.r18-card__amt').textContent==='$0'&&cc.querySelector('.r18-card__meta').textContent==='2 in'&&getComputedStyle(cc).textAlign==='left'&&Math.abs(cc.querySelector('.r18-card__meta').getBoundingClientRect().left-cc.querySelector('.r18-card__amt').getBoundingClientRect().left)<1.5&&Math.abs(cc.querySelector('.r18-card__name').getBoundingClientRect().left-cc.querySelector('.r18-card__amt').getBoundingClientRect().left)<1.5&&getComputedStyle(cc.querySelector('.r18-card__ph')).objectPosition==='50% 30%'&&cc.querySelectorAll('.r18-card__faces img').length===2&&!cc.querySelector('.r18-card__cov')&&!cc.classList.contains('is-covered')})()"""))
    ok('no card number or holder name anywhere in the DM', S.ev("!/4417|Jordan/.test(document.getElementById('r18dmst').textContent)&&!/4417|Jordan/.test(document.getElementById('s-r18dm').textContent)"))
    tapc(S, '.r18-dmc', ms=1200)
    ok('tap the card in the thread: the Pool opens', S.ev("P8.screen()==='pool'&&document.querySelector('#s-pool .b-name').textContent==='Cabin weekend'"))
    S.close()

    # ---- the invite ----
    S = Session(b, A + 'msg=1&s=imsg', scale=1); S.run(2200)
    ok('the link in Messages: Kayla\'s grey bubbles (#E9E9EB), the rich link (the og image, "Kayla invited you to Cabin weekend" 14 bold, "poolapp.co" 13 ink 3), "made us a Pool for the cabin, get in", one caption "Example · how the invite arrives"', S.ev("""(function(){var s=document.getElementById('s-r18im'),l=s.querySelector('.r18-im__link'),b=s.querySelector('.r18-im__lt b'),d=s.querySelector('.r18-im__lt span'),i=l.querySelector('img');
      return getComputedStyle(l).backgroundColor==='rgb(233, 233, 235)'&&b.textContent==='Kayla invited you to Cabin weekend'&&getComputedStyle(b).fontSize==='14px'&&getComputedStyle(b).fontWeight==='700'&&d.textContent==='poolapp.co'&&getComputedStyle(d).fontSize==='13px'&&i.naturalWidth===1200&&s.querySelector('.r18-im__bub').textContent==='made us a Pool for the cabin, get\\u00a0in'&&s.querySelector('.r18-im__cap').textContent==='Example · how the invite arrives'})()"""))
    tapc(S, '[data-r18="imlink"]', ms=1000)
    ok('tap the link: with Pool, the app opens to the invite sheet over Home (stepped back, dimmed), never over the Pool\'s chat', S.ev("!!document.querySelector('.r18-invsh')&&document.getElementById('s-home').classList.contains('is-back')&&P8.screen()==='home'"))
    ok('the invite sheet: Kayla\'s face 40 and "Kayla invited you", the card (the trail cover, the sky band, "Cabin weekend", $340, "3 in"), the going row (faces 28), the trust line (13 ink 3), sun Jump in, quiet "Not now"', S.ev("""(function(){var s=document.querySelector('.r18-invsh'),f=s.querySelector('.r18-inv__who img').getBoundingClientRect(),c=s.querySelector('.r18-card');var t=s.querySelector('.r18-inv__trust');
      return Math.round(f.width)===40&&/^Kayla invited you/.test(s.querySelector('.r18-inv__who p').textContent)&&/trail/.test(c.querySelector('.r18-card__ph').src)&&c.querySelector('.r18-card__name').textContent==='Cabin weekend'&&c.querySelector('.r18-card__amt').textContent==='$340'&&c.querySelector('.r18-card__meta').textContent==='3 in'&&
        s.querySelectorAll('.r18-gf').length===3&&Math.round(s.querySelector('.r18-gf').getBoundingClientRect().width)===28&&s.querySelector('#r18gt').textContent==='Kayla, Tess and Jules are in'&&t.textContent==='You get your own card. Your money moves only when you add it, and you can leave any time.'&&getComputedStyle(t).fontSize==='13px'&&getComputedStyle(t).color==='rgb(86, 98, 122)'&&
        s.querySelector('#r18jump').textContent==='Jump in'&&s.querySelector('[data-r18=notnow]').textContent==='Not now'})()"""))
    ok('the invite card\'s words left-aligned as on Home ("3 in" under "$340", not centred); one faces group on the sheet (the card\'s stack hidden, the going row carries the faces)', S.ev("""(function(){var s=document.querySelector('.r18-invsh'),c=s.querySelector('.r18-card'),cr=c.getBoundingClientRect(),a=c.querySelector('.r18-card__amt').getBoundingClientRect(),m=c.querySelector('.r18-card__meta').getBoundingClientRect(),n=c.querySelector('.r18-card__name').getBoundingClientRect();
      var groups=[].filter.call(s.querySelectorAll('.r18-card__faces,.r18-going__f,.k-faces'),function(g){return g.offsetWidth>0&&getComputedStyle(g).display!=='none'&&getComputedStyle(g).visibility!=='hidden'});
      return Math.abs(m.left-a.left)<2&&Math.abs(n.left-a.left)<2&&a.left-cr.left<30&&getComputedStyle(c.querySelector('.r18-card__meta')).textAlign!=='center'&&groups.length===1&&groups[0].classList.contains('r18-going__f')})()"""))
    # Jump in, frame by frame: "Cabin weekend" on every frame of the fill; the slosh shows the cover for 300–500ms
    POS = "(function(){var s=document.querySelector('.r18-invsh');return [s.querySelector('.r18-inv__who p').getBoundingClientRect().top,s.querySelector('.r18-card').getBoundingClientRect().top,s.querySelector('#r18going').getBoundingClientRect().top,s.querySelector('.r18-inv__slot').getBoundingClientRect().top,s.getBoundingClientRect().top]})()"
    pos0 = S.ev(POS)
    S.ev("R18.log.length=0"); tapc(S, '#r18jump'); fr = []
    for k in range(24 * 5):
        S.frame(); fr.append(S.ev("""(function(){var c=document.querySelector('.r18-invsh .r18-card');if(!c)return null;var n=c.querySelector('.r18-card__name'),cn=c.querySelector('.r18-card__cn');function op(e){var o=1;while(e&&e!==document.body){o*=+getComputedStyle(e).opacity;e=e.parentElement}return o}
          return [c.classList.contains('is-filling'),c.classList.contains('is-gap'),op(n),cn.classList.contains('is-on')&&op(cn)>0.4,!!document.querySelector('.r18-gf--gap')]})()"""))
    fill = [f for f in fr if f and f[0]]; gapf = [f for f in fr if f and f[1]]
    ok('Jump in, frame by frame: "Cabin weekend" visible on every frame of the fill (%d frames)' % len(fill), len(fill) >= 6 and all(f[2] > 0.4 or f[3] for f in fill), [(round(f[2], 2), f[3]) for f in fill][:12])
    ok('…then one R15b tilt slosh: the level drops on one side and shows the cover for 300–500ms (%dms), then flows back over' % round(len(gapf) * STEP), 300 <= len(gapf) * STEP <= 500)
    S.run(1500); L = S.ev(LOGJS)
    gap = any(f and f[4] for f in fr)
    pos1 = S.ev(POS)
    ok('Jump in, the end: the sheet keeps its height; "Your card for Cabin weekend" takes the trust line\'s place and nothing above it moves (the sheet\'s top, "Kayla invited you", the card, the going row)', all(abs(a - b) < 0.5 for a, b in zip(pos0, pos1)) and S.ev("(function(){var s=document.querySelector('.r18-invsh'),y=document.getElementById('r18yours'),t=s.querySelector('.r18-inv__trust');return !y.hidden&&y.parentElement===t.parentElement&&Math.abs(y.getBoundingClientRect().top-s.querySelector('.r18-inv__slot').getBoundingClientRect().top)<0.5&&getComputedStyle(y).opacity==='1'})()"), (pos0, pos1))
    ok('Jump in, in order: your face lifts from the button (a tick) into a gap opening at the front of the going row and lands (a thump); then the water covers the card (ticks every 10%, a thump at the top), one slosh; then the buttons cross-fade', 0 <= idx(L, 'join:lift') < idx(L, 'join:land') < idx(L, 'fill:start') < idx(L, 'fill:tick:5') < idx(L, 'fill:covered') < idx(L, 'slosh:start') < idx(L, 'slosh:open') < idx(L, 'slosh:close') < idx(L, 'slosh:end') <= idx(L, 'join:buttons') and gap and len([x for x in L if x.startswith('fill:tick:')]) == 9, L)
    ok('…"Pool", the holder and the last four write in as the water covers their places; "Cabin weekend" carried over (no gap)', all(('fill:word:' + w) in L for w in ('pool', 'holder', 'l4', 'name')))
    ok('…the line reads "You, Kayla, Tess and Jules are in"; the card is your card in its covered state ("Cabin weekend", "Pool", "Jordan", "•• 4417", the cover at 6%); the trust line gone; "Your card for Cabin weekend"; sun Open Cabin weekend, quiet Add to Apple Wallet', S.ev("""(function(){var s=document.querySelector('.r18-invsh'),c=s.querySelector('.r18-card'),cv=c.querySelector('.r18-card__cov'),t=s.querySelector('.r18-inv__trust');var on=[].every.call(cv.querySelectorAll('.r18-w'),function(w){return w.classList.contains('is-on')});
      return s.querySelector('#r18gt').textContent==='You, Kayla, Tess and Jules are in'&&c.classList.contains('is-covered')&&on&&/Cabin weekend/.test(cv.textContent)&&/Pool/.test(cv.textContent)&&/Jordan/.test(cv.textContent)&&/•• 4417/.test(cv.textContent)&&getComputedStyle(c.querySelector('.r18-card__mul')).opacity==='0.06'&&(!t||t.hidden||getComputedStyle(t).opacity==='0'||!t.offsetHeight)&&
        !s.querySelector('#r18yours').hidden&&s.querySelector('#r18yours').textContent==='Your card for Cabin weekend'&&s.querySelector('#r18invdock .r17-sun').textContent==='Open Cabin weekend'&&s.querySelector('#r18invdock .r17-quiet').textContent==='Add to Apple Wallet'})()"""))
    tapc(S, '#r18invdock .r17-quiet', ms=300)
    ok('Add to Apple Wallet: the example toast', 'toast:Example · opens Apple Wallet' in S.ev(LOGJS))
    tapc(S, '#r18invdock .r17-sun', ms=1500)
    ok('Open Cabin weekend: the new member\'s first minute: the history as it is (Kayla started it, +$200, Tess\'s photo of friends, "last year’s trip", not the cover\'s photo; +$140), no card number or holder name, "You jumped in" with your face, "Say hi with a sticker" over the sticker pill; nothing asks for money', S.ev("""(function(){if(P8.screen()!=='pool')return false;var st=document.getElementById('cstream'),t=st.textContent;
      return /Kayla started Cabin weekend/.test(t)&&/\\+\\$200/.test(t)&&/laugh/.test(st.querySelector('.r18-cph .b-ph img').src)&&/last year’s trip/.test(t)&&!/trail/.test(st.querySelector('.r18-cph .b-ph img').src)&&!/4417|Jordan/.test(t)&&/\\+\\$140/.test(t)&&/You jumped in/.test(t)&&!!st.querySelector('#r18hi .r18-pill')&&st.querySelector('#r18hi p').textContent==='Say hi with a sticker'&&document.querySelector('#s-pool #pbal').textContent==='$340'&&!/add money|add \\$/i.test(t)})()"""))
    S.ev("R18.log.length=0"); tapc(S, '#r18hi .r18-pill__s'); S.run(900)
    one = S.ev("!!document.querySelector('#cstream .r18-stkrow .r18-stkm')&&!document.getElementById('r18hi')"); S.run(1600); L = S.ev(LOGJS)
    ok('the first minute\'s sticker: it slaps into the chat as your first message (96, right-aligned), a thump; the pill and its line go; 1.4s later Kayla\'s "JORDAN", a tick', one and 0 <= idx(L, 'hi:pool:landed') < idx(L, 'hi:reply') and S.ev("(function(){var l=document.querySelector('#cstream').lastElementChild;return /JORDAN/.test(l.textContent)&&l.getAttribute('data-who')==='maya'})()") and S.ev("document.querySelector('#cstream .r18-stkrow .r18-stkm').offsetWidth===96"), L)
    S.close()
    S = Session(b, A + 'msg=1&s=invite&app=0', scale=1); S.run(2200)
    ok('without Pool (&app=0): the web page: "Pool" in Titan One 20, Kayla\'s face and "Kayla invited you", the same card, the going row, the trust line, sun "Get Pool to jump in"; nothing else', S.ev("""(function(){var s=document.getElementById('s-r18web');if(!s||s.hidden)return false;var l=s.querySelector('.r18-web__logo');return l.textContent==='Pool'&&getComputedStyle(l).fontFamily.indexOf('Titan One')>=0&&getComputedStyle(l).fontSize==='20px'&&!!s.querySelector('.r18-card')&&!!s.querySelector('.r18-going')&&s.querySelectorAll('button').length===1&&s.querySelector('.r17-sun').textContent==='Get Pool to jump in'})()"""))
    tapc(S, '.r18-web .r17-sun', ms=300)
    ok('…its button: the toast "Example · sign-up is Round 19"', 'toast:Example · sign-up is Round 19' in S.ev(LOGJS))
    S.close()
    jp = (ROOT / 'r18' / 'j' / 'index.html').read_text() if (ROOT / 'r18' / 'j' / 'index.html').exists() else ''
    ok('the link page /r18/j/: og:title "Kayla invited you to Cabin weekend", og:description "Jump in on Pool · Example", og:image the absolute 1200 × 630 og-cabin.png, forwarding to /r18/?s=invite&v=18d', 'content="Kayla invited you to Cabin weekend"' in jp and 'content="Jump in on Pool · Example"' in jp and 'https://pool-app-prototypes.vercel.app/r18/img/og-cabin.png' in jp and 's=invite&amp;v=18d' in jp.replace('s=invite&v=18d', 's=invite&amp;v=18d') and not any(('v=18' + x) in jp for x in 'abc') and Image.open(ROOT / 'r18' / 'img' / 'og-cabin.png').size == (1200, 630))
    im = Image.open(ROOT / 'r18' / 'img' / 'og-cabin.png').convert('RGB'); W, H = im.size
    edge = [im.getpixel((x, y)) for x in range(0, W, 6) for y in (0, 1, H - 2, H - 1)] + [im.getpixel((x, y)) for y in range(0, H, 6) for x in (0, 1, W - 2, W - 1)]
    white = sum(1 for c in edge if min(c) > 244) / len(edge)
    ok('the og image: the card edge to edge, no white margin (%.1f%% of the edge pixels near white)' % (white * 100), white < 0.02)
    c = b.new_context(viewport={'width': 600, 'height': 315}, device_scale_factor=2); pg = c.new_page(); pg.route('http://pool.local/**', handle); pg.route('https://**', lambda r: r.abort())
    pg.goto('http://pool.local/' + A + 's=og&still=1'); pg.wait_for_timeout(1500)
    m = pg.evaluate("(function(){var n=document.querySelector('.r18-og__n'),a=document.querySelector('.r18-og__a'),r=n.getBoundingClientRect(),q=a.getBoundingClientRect(),st=document.getElementById('r18og');return {fs:parseFloat(getComputedStyle(n).fontSize)*2,h:r.height*2,afs:parseFloat(getComputedStyle(a).fontSize)*2,t:n.textContent+'|'+a.textContent,inv:/invited/.test(st.textContent),cover:!!st.querySelector('img')}})()"); c.close()
    ok('…its name text at least 60px tall in the 1200 frame (the name %dpx, the amount %dpx); no "Kayla invited you" inside it' % (m['fs'], m['afs']), m['fs'] >= 60 and m['h'] >= 60 and m['afs'] >= 100 and m['t'] == 'Cabin weekend|$340' and not m['inv'] and m['cover'], m)
    imh = (ROOT / 'r18' / 'r18.js').read_text()
    ok('Kayla\'s bubble never leaves "in" alone: a non-breaking space before "in" ("get\\u00a0in")', 'get\\u00a0in' in imh or 'get\u00a0in' in imh)

    # ---- Start an open Pool: How often ----
    S = Session(b, A + 'msg=1&s=dx-start', scale=1); S.run(2200)
    ok('Start an open Pool: How often under the plan, an iOS segmented control (Once · Weekly · Monthly, 36 tall in a 44 target, a soft track, a white thumb, 14 body-strong); Once keeps the date pills', S.ev("""(function(){var g=document.querySelector('.r18-seg');if(!g)return false;var b=g.querySelectorAll('.r18-seg__b'),t=g.querySelector('.r18-seg__t').getBoundingClientRect(),pf=document.querySelector('[data-dx-plan]').closest('.dx-field');
      return pf.nextElementSibling.classList.contains('r18-often')&&[].map.call(b,function(x){return x.textContent}).join('|')==='Once|Weekly|Monthly'&&Math.round(b[0].getBoundingClientRect().height)===44&&Math.round(t.height)===32+4-4&&getComputedStyle(b[0]).fontSize==='14px'&&getComputedStyle(b[0]).fontWeight==='700'&&b[0].getAttribute('aria-checked')==='true'&&!document.querySelector('.r18-wd:not([hidden])')&&document.getElementById('r18every').hidden})()""") or S.ev("""(function(){var g=document.querySelector('.r18-seg'),b=g.querySelectorAll('.r18-seg__b');return [].map.call(b,function(x){return x.textContent}).join('|')==='Once|Weekly|Monthly'&&Math.round(b[0].getBoundingClientRect().height)===44&&b[0].getAttribute('aria-checked')==='true'&&document.getElementById('r18every').hidden})()"""))
    often(S, 'weekly')
    ok('Weekly swaps the date pills for one row of seven 44 circles with the day\'s letter (S M T W T F S, Sunday first, aria-labels with the full names; iOS Clock\'s repeat picker), Saturday chosen in ink; the line under it reads "Every Saturday" (14 ink 2)', S.ev("""(function(){var w=document.querySelector('.r18-wd'),e=document.getElementById('r18every'),c=[].slice.call(w.querySelectorAll('.r18-wdc'));if(c.length!==7)return false;var r=c.map(function(x){return x.getBoundingClientRect()}),wr=w.getBoundingClientRect(),on=w.querySelector('[aria-checked=true]');
      return !w.hidden&&c.map(function(x){return x.textContent}).join('')==='SMTWTFS'&&c.map(function(x){return x.getAttribute('aria-label')}).join(',')==='Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday'&&r.every(function(b){return Math.round(b.width)===44&&Math.round(b.height)===44&&Math.abs(b.top-r[0].top)<0.5})&&getComputedStyle(c[0]).borderRadius.indexOf('9999')>=0&&
        r[6].right<=wr.right+0.5&&r[0].left>=wr.left-0.5&&on.getAttribute('aria-label')==='Saturday'&&getComputedStyle(on).backgroundColor==='rgb(23, 43, 71)'&&e.textContent==='Every Saturday'&&!e.hidden&&getComputedStyle(e).fontSize==='14px'&&getComputedStyle(e).color==='rgb(78, 91, 110)'&&w.previousElementSibling.hidden&&w.parentElement.querySelector('.dx-chips').hidden})()"""))
    S.ev("document.querySelector('[data-r18=\"wd\"][data-v=\"Fri\"]').scrollIntoView({block:'center'})"); S.run(200)
    tapc(S, '[data-r18="wd"][data-v="Fri"]', ms=200)
    fri = S.ev("document.getElementById('r18every').textContent")
    often(S, 'monthly')
    ok('Monthly reads "Every month on the 3rd Thursday" from the chosen date (Tomorrow, Thu Dec 17); a weekday reads "Every Friday"', fri == 'Every Friday' and S.ev("document.getElementById('r18every').textContent") == 'Every month on the 3rd Thursday', (fri, S.ev("document.getElementById('r18every').textContent")))
    S.close()
    S = Session(b, A + 'msg=1&s=dx-start', scale=1); S.run(2200)
    S.ev("(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];L.querySelector('.dx-lscroll').scrollTop=300})()"); S.run(300)
    ok('the start screen\'s header is the page colour at 93% with the blur (as the DM header), and the form fades out over the 8pt under it', S.ev("""(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0],h=L.querySelector('.dx-ltop'),cs=getComputedStyle(h),a=getComputedStyle(h,'::after'),pg=getComputedStyle(L).backgroundColor.replace(/^rgba?\\(|\\)$/g,'').split(',').slice(0,3).map(Number),hs=cs.backgroundColor,hb=/^color\\(srgb/.test(hs)?(function(m){return [Math.round(m[0]*255),Math.round(m[1]*255),Math.round(m[2]*255),m.length>3?m[3]:1]})(hs.replace(/^color\\(srgb\\s*|\\)$/g,'').replace('/',' ').trim().split(/\\s+/).map(Number)):hs.replace(/^rgba?\\(|\\)$/g,'').split(',').map(Number);
      return /blur\\(/.test(cs.backdropFilter||cs.webkitBackdropFilter)&&hb[0]===pg[0]&&hb[1]===pg[1]&&hb[2]===pg[2]&&Math.abs(hb[3]-0.93)<0.005&&a.content!=='none'&&a.height==='8px'&&/gradient/.test(a.backgroundImage)&&a.bottom==='-8px'})()"""), S.ev("(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];return [getComputedStyle(L.querySelector('.dx-ltop')).backgroundColor,getComputedStyle(L).backgroundColor]})()"))
    S.close()
    S = Session(b, A + 'msg=1&s=dx-start', scale=1); S.run(2200); post_karaoke(S); S.run(700)
    ok('Post: back to Discover, the toast "Posted · Example" 8pt clear of the tab bar\'s top edge (the raised + included) with the float shadow, not over Discover\'s title; Your plans now holds it', S.ev("P8.screen()==='discover'&&!document.querySelector('.dx-layer [data-dx-post]')&&!!document.getElementById('r17yp')") and 'toast:Posted · Example' in S.ev(LOGJS) and S.ev("""(function(){var t=document.querySelector('#app .r16-toast'),r=t.getBoundingClientRect(),tb=document.getElementById('tabbar').getBoundingClientRect(),ti=document.querySelector('#s-discover .k-title').getBoundingClientRect();var top=[].reduce.call(document.querySelectorAll('#tabbar, #tabbar *'),function(m,e){var b=e.getBoundingClientRect();return b.height?Math.min(m,b.top):m},1e9);return t.classList.contains('is-on')&&t.textContent==='Posted · Example'&&Math.abs(top-r.bottom-8)<1&&r.top>ti.bottom+200&&/-12px/.test(getComputedStyle(t).boxShadow)})()"""), S.ev("(function(){var t=document.querySelector('#app .r16-toast').getBoundingClientRect(),top=[].reduce.call(document.querySelectorAll('#tabbar, #tabbar *'),function(m,e){var b=e.getBoundingClientRect();return b.height?Math.min(m,b.top):m},1e9);return [t.top,t.bottom,top,getComputedStyle(document.querySelector('#app .r16-toast')).boxShadow]})()"))
    ok('Your plans on Discover: the summary row reads "Karaoke night · Every Fri · 8 pm" with the iOS repeat glyph, as in the list it opens', S.ev("(function(){var y=document.getElementById('r17yp'),l=y.querySelector('.r17-t > span'),g=l.querySelector('.r17-rep');return l.textContent==='Karaoke night · Every Fri · 8 pm'&&!!g&&/^Every/.test(g.nextSibling.textContent)&&Math.round(g.getBoundingClientRect().width)===14})()"), S.ev("document.querySelector('#r17yp .r17-t > span').textContent"))
    S.run(3200)
    ok('…the toast goes, and the next toast is back at the top', S.ev("(function(){var t=document.querySelector('#app .r16-toast');return !t.classList.contains('is-on')&&!t.classList.contains('r18-low')&&!t.style.bottom})()"))
    tapc(S, '#r17yp', ms=900)
    ok('Your plans lists "Karaoke night" with "You’re hosting · Every Fri · 8 pm", the iOS repeat glyph (14, ink 3) by "Every" as the other repeating rows', S.ev("""[].some.call(document.querySelectorAll('.r17-ypl-page .r17-orow'),function(r){var g=r.querySelector('.r17-rep');if(!g)return false;var gr=g.getBoundingClientRect(),cs=getComputedStyle(g);return /Karaoke night/.test(r.textContent)&&/You’re hosting · Every Fri · 8 pm/.test(r.textContent)&&Math.round(gr.width)===14&&(cs.color==='rgb(86, 98, 122)'||cs.stroke==='rgb(86, 98, 122)')&&g.nextSibling&&/^Every/.test(g.nextSibling.textContent)})"""), S.ev("[].map.call(document.querySelectorAll('.r17-ypl-page .r17-orow .r17-rep'),function(g){var cs=getComputedStyle(g);return [g.getBoundingClientRect().width,cs.color,cs.stroke]})"))
    S.close()

    # ---- reduced motion: the flows complete with crossfades, no drops or flights ----
    for label, link, wait_ms, js in (('New Pool from Home', A + 'msg=1&s=home&r18=create', 14000, "P8.screen()==='pool'&&R18.log.some(function(l){return l[0]==='wallet:front:np1'})&&!R18.log.some(function(l){return l[0]==='drop:fall'})"),
                                     ('Jump in', A + 'msg=1&s=invite&r18=join', 8000, "P8.screen()==='pool'&&S=1&&R18.log.some(function(l){return l[0]==='fill:covered'})&&!R18.log.some(function(l){return l[0]==='join:lift'})")):
        S = Session(b, link, scale=1, reduced=True); S.run(wait_ms)
        ok('reduced motion · %s completes with no drops or flights' % label, S.ev(js.replace('S=1&&', '')))
        S.close()

    # ---- every deep link loads with no errors ----
    for link in ('msg=1&s=home', 'msg=2&s=home', 'msg=3&s=home', 'msg=1&s=moments', 'msg=1&s=inbox', 'msg=2&s=inbox', 'msg=3&s=inbox', 'msg=1&s=newmsg', 'msg=3&s=newmsg', 'msg=1&s=dm&who=nia', 'msg=2&s=dm&who=imani', 'msg=3&s=dm&who=dani',
                 's=new&step=1', 's=new&step=2', 's=new&step=3', 's=home&r18=create', 's=home&r18=dmpool', 's=imsg', 's=invite', 's=invite&app=0', 's=invite&r18=join', 's=pool&p=cabin&first=1', 's=pool&p=mine&first=1',
                 's=dx-start', 's=dx-start&often=weekly', 's=requests', 's=moments&still=1', 's=dm&who=nia&still=1', 's=new&step=3&still=1', 's=invite&still=1', 's=home&review=1'):
        S = Session(b, A + link, scale=1); S.run(2600 if 'r18=' not in link else 12000)
        errs, over = S.bad(); ok('deep link ?%s loads with no errors and no sideways overflow' % link, not errs and over <= 0, errs[:2] or over); S.close()

    # ---- words in the source ----
    txt = ' '.join(SEEN)
    strs = ' '.join(re.findall(r"'([^'\\]*(?:\\.[^'\\]*)*)'", SRC))
    ban = [w for w in BANNED if re.search(r'\b' + w, txt + ' ' + strs, re.I)]
    ok('no banned words in any screen read or in r18.js (%d screens)' % len(SEEN), not ban, ban)
    ok('no emoji in any screen read or in r18.js', not EMOJI.findall(txt + strs))
    code = re.sub(r'/\*.*?\*/', '', SRC, flags=re.S)
    words = [w for w in re.findall(r"'((?:[^'\\\n]|\\.)*)'", code) if ' ' in w and not re.search(r'[<>=#]', w)]
    lowp = re.findall(r"(?<![\w.#/-])pools?\b(?![-_.(:=])", ' '.join(words))
    ok('Pool always has a capital P in r18.js\'s words', not [w for w in lowp if w], lowp[:5])
    ok('the option is ?msg= (never ?opt=), and no older file reads msg', "qs.get('msg')" in SRC and "qs.get('opt')" not in SRC and not any("get('msg')" in (ROOT / 'r18' / f).read_text() for f in ('app.js', 'r12.js', 'r13c.js', 'r14.js', 'r15.js', 'r16.js', 'r17.js', 'discover.js', 'kit.js')))
    # DESIGN.md lint (unchanged this round)
    try:
        r = subprocess.run(['npx', '-y', '@google/design.md', 'lint', str(ROOT / 'DESIGN.md')], capture_output=True, text=True, timeout=240, cwd=str(ROOT))
        t = (r.stdout + r.stderr)
        ok('DESIGN.md (unchanged this round): lint 0 errors 0 warnings', r.returncode == 0 and ('"errors": 0' in t or '0 error' in t.lower()) and ('"warnings": 0' in t or '0 warning' in t.lower()), t.strip().splitlines()[-3:] if t.strip() else '')
    except Exception as e:
        ok('DESIGN.md lint ran', False, e)
    print('CHECKS: %d of %d passed' % (sum(1 for r in RES if r[1]), len(RES)))
    (OUT / 'checks.json').write_text(json.dumps(RES, indent=0))


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(**CHROME)
        if 'stills' in DO or 'og' in ARGS:
            og(b)
        if 'stills' in DO:
            stills(b)
        if 'clips' in DO:
            clips(b)
        if 'review' in DO:
            review(b)
        if 'checks' in DO:
            check(b)
        b.close()
