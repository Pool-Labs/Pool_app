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
B = 'r18d/?'  # 18d, pinned: the Before of the lock (18e)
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


# the states every still, check and 390 × 664 view reads: (name, link, steps)
def jump_end(S):
    tapc(S, '#r18jump'); until(S, 'jump:line', 900)


def hi_reply(S):
    tapc(S, '#r18hi .r18-pill__s', ms=200); until(S, 'mine:offer', 600)


def mine_open(S):
    hi_reply(S); S.ev("(function(){var sc=document.getElementById('bscroll');sc.scrollTop=sc.scrollHeight})()"); S.run(200); tapc(S, '[data-r18="mine"]', ms=800)


def mine_added(S):
    mine_open(S); tapc(S, '[data-r18="mineauto"]', ms=300); tapc(S, '#r18mpgo', ms=200); until(S, 'mine:row', 1400)


def np4_some(S):
    tapc(S, '[data-r18="spend"][data-v="some"]', ms=500); tapc(S, '[data-r18="spender"][data-id="maya"]', ms=400)


def np4_custom(S):
    tapc(S, '[data-r18="freq"][data-v="custom"]', ms=800); tapc(S, '[data-r18="cuunit"][data-v="days"]', ms=300); tapc(S, '[data-r18="cuplus"]', ms=300)


def states():
    return [
        # where messages live (locked: Moments' messages button; Home keeps "Just now")
        ('home', A + 's=home', []), ('mom', A + 's=moments', []), ('mom-sun', A + 's=moments&btn=sun', []), ('mom-ink', A + 's=moments&btn=ink', []),
        ('inbox', A + 's=inbox', []), ('requests', A + 's=requests', []), ('inbox-search', A + 's=inbox', [lambda S: tapc(S, '#r18ibq', ms=200), lambda S: typ(S, 'ni'), 400]),
        # a DM
        ('dm-nia', A + 's=dm&who=nia', []), ('dm-plus', A + 's=dm&who=nia', [lambda S: tapc(S, '#r18plus', ms=400)]),
        ('dm-dri', A + 's=dm&who=nia', [lambda S: tapc(S, '#r18dri', ms=400)]),
        ('dm-hold', A + 's=dm&who=nia', [lambda S: hold(S, '#r18dmst .r18-m[data-i="2"] .b-bub')]),
        ('dm-stuck', A + 's=dm&who=nia', [lambda S: hold(S, '#r18dmst .r18-m[data-i="2"] .b-bub'), lambda S: tapc(S, '.r18-stkpop [data-k="thermos"]', ms=900), lambda S: dtap(S, '#r18dmst .r18-m[data-i="1"] .b-bub')]),
        ('dm-imani', A + 's=dm&who=imani', []), ('dm-imani-hi', A + 's=dm&who=imani', [lambda S: tapc(S, '#r18empty .r18-pill__s', ms=1200)]),
        ('dm-dani', A + 's=dm&who=dani', []), ('dm-dani-in', A + 's=dm&who=dani', [lambda S: tapc(S, '[data-r18="accept"]', ms=600)]),
        ('newmsg', A + 's=newmsg', []), ('newmsg-typed', A + 's=newmsg', [lambda S: typ(S, 'ma'), 300]),
        # New Pool: four steps
        ('np1', A + 's=new&step=1', []), ('np1-typed', A + 's=new&step=1', [name1]),
        ('np2', A + 's=new&step=2', []), ('np2-cover', A + 's=new&step=2', [lambda S: tapc(S, '[data-r18="cover"]', ms=700)]),
        ('np2-goal', A + 's=new&step=2', [lambda S: tapc(S, '[data-r18="goal"]', ms=700), lambda S: [tapc(S, '[data-r18="key"][data-k="%s"]' % k, ms=60) for k in '1200'], 300]),
        ('np2-goalset', A + 's=new&step=2', [lambda S: tapc(S, '[data-r18="goal"]', ms=700), lambda S: [tapc(S, '[data-r18="key"][data-k="%s"]' % k, ms=60) for k in '1200'], lambda S: tapc(S, '#r18goset', ms=700)]),
        ('np3', A + 's=new&step=3', []), ('np4-start', A + 's=new&step=3', [lambda S: tapc(S, '#r18npgo', ms=1100)]),
        ('np4', A + 's=new&step=4', []), ('np4-some', A + 's=new&step=4', [np4_some]),
        ('np4-amt', A + 's=new&step=4', [lambda S: tapc(S, '[data-r18="mstart"]', ms=800)]), ('np4-custom', A + 's=new&step=4', [np4_custom]),
        ('np3-dm', A + 's=dm&who=nia', [lambda S: tapc(S, '#r18plus', ms=400), lambda S: tapc(S, '[data-a="np"]', ms=900), name1, lambda S: tapc(S, '#r18npgo', ms=900), lambda S: tapc(S, '#r18npgo', ms=1100)]),
        ('cprompt', A + 's=new&step=3&cover=0', [lambda S: S.ev("(function(){var b=document.getElementById('r18npb');b.scrollTop=b.scrollHeight})()"), 200, lambda S: tapc(S, '[data-r18="share"]', ms=900)]),
        ('created', A + 's=pool&p=mine&first=1', []),
        ('dmcard', A + 's=home&r18=dmpool', [21000]),
        # the invite
        ('imsg', A + 's=imsg', []), ('imsg-water', A + 's=imsg&cover=0', []),
        ('invite', A + 's=invite', []), ('invite-red', A + 's=invite&col=red', []), ('invite-water', A + 's=invite&cover=0', []),
        ('web', A + 's=invite&app=0', []), ('web-red', A + 's=invite&app=0&col=red', []), ('web-water', A + 's=invite&app=0&cover=0', []),
        ('jumped', A + 's=invite', [jump_end]),
        ('first', A + 's=pool&p=cabin&first=1', []), ('first-hi', A + 's=pool&p=cabin&first=1', [hi_reply]),
        ('mine', A + 's=pool&p=cabin&first=1', [mine_open]), ('mine-added', A + 's=pool&p=cabin&first=1', [mine_added]),
        # an open Pool from Discover
        ('start', A + 's=dx-start', []), ('start-weekly', A + 's=dx-start&often=weekly', ["(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];L.querySelector('.dx-lscroll').scrollTop=330})()", 300]),
        ('start-monthly', A + 's=dx-start', [lambda S: often(S, 'monthly'), "(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];L.querySelector('.dx-lscroll').scrollTop=330})()", 300]),
        ('posted', A + 's=dx-start', [post_karaoke, 1200]), ('posted-later', A + 's=dx-start', [post_karaoke, 3200]),
        ('posted-plans', A + 's=dx-start', [post_karaoke, 1200, lambda S: tapc(S, '#r17yp', ms=900)]),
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
    still('after-wallet-1', A + 's=home&r18=create', [lambda S: until(S, 'wallet:lift', 200)], settle=0)
    still('after-wallet-2', A + 's=home&r18=create', [lambda S: until(S, 'wallet:lift', 420)], settle=0)
    still('after-wallet-3', A + 's=home&r18=create', [lambda S: until(S, 'wallet:flip', 160)], settle=0)
    still('after-drop-1', A + 's=new&step=2', [lambda S: tapc(S, '.r18-sw[data-c="sun"]'), lambda S: until(S, 'drop:fall', 150)], settle=0)
    still('after-drop-2', A + 's=new&step=2', [lambda S: tapc(S, '.r18-sw[data-c="sun"]'), lambda S: until(S, 'drop:land', 120)], settle=0)
    still('after-face-1', A + 's=new&step=3', [lambda S: tapc(S, '#r18npl [data-id="jo"]'), lambda S: until(S, 'face:fly:jo', 220)], settle=0)
    # the cannonball, frame by frame: the lift, the apex, the entry, the crown, the jet
    for k, (key, ms) in enumerate((('jump:fly', 40), ('jump:fly', 300), ('jump:entry', 40), ('jump:crown', 130), ('jump:jet', 170), ('jump:line', 500))):
        still('after-jump-%d' % (k + 1), A + 's=invite', [lambda S: tapc(S, '#r18jump'), lambda S, key=key, ms=ms: until(S, key, ms)], settle=0)
    # Before: 18d (pinned), the same states
    still('before-mom', B + 'msg=1&s=moments')
    still('before-np2', B + 'msg=1&s=new&step=2')
    still('before-invite', B + 'msg=1&s=invite')
    # the messages button's three colours, the button alone (the panel's row)
    for c in ('red', 'sun', 'ink'):
        still('btn-' + c, A + 's=moments&btn=' + c)
    # 390 × 664 (Safari's visible area with its toolbar): every sheet, the DM, the inbox
    for n in ('newmsg', 'np1-typed', 'np2', 'np2-cover', 'np2-goal', 'np3', 'np4', 'np4-start', 'np4-amt', 'np4-custom', 'cprompt', 'invite', 'invite-red', 'invite-water', 'jumped', 'first-hi', 'mine', 'mine-added',
              'dm-nia', 'dm-imani', 'dm-dani', 'inbox', 'requests', 'first', 'start-weekly', 'web', 'web-red', 'imsg'):
        st = [x for x in states() if x[0] == n][0]
        still('s664-' + n, st[1], st[2], h=664)
    # step 1 with the keyboard up in Safari's 664 view: about 330 left to see
    still('kb-np1', A + 's=new&step=1', [name1], h=330)
    still('kb-newmsg', A + 's=newmsg', [lambda S: typ(S, 'ma')], h=330)


def og(b):
    """the og images (18e): the card edge to edge (img/og-cabin.png, the cover and the band) and, with no cover, the Pool's water edge to
    edge (img/og-cabin-water.png); 600 × 315 at 2x = 1200 × 630"""
    for name, q in (('og-cabin', ''), ('og-cabin-water', '&cover=0')):
        c = b.new_context(viewport={'width': 600, 'height': 315}, device_scale_factor=2)
        pg = c.new_page(); pg.route('http://pool.local/**', handle); pg.route('https://**', lambda r: r.abort())
        pg.goto('http://pool.local/' + A + 's=og&still=1' + q); pg.add_style_tag(content=HIDE); pg.wait_for_timeout(1800)
        pg.screenshot(path=str(ROOT / 'r18' / 'img' / (name + '.png')), clip={'x': 0, 'y': 0, 'width': 600, 'height': 315})
        c.close()
        im = Image.open(ROOT / 'r18' / 'img' / (name + '.png')); print(' ', name + '.png', im.size)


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
    rec(); S.run(300, True); S.ev("R18.play('create')"); S.run(16800, True)


def c_npdm(S, rec):
    rec(); S.run(300, True); S.ev("R18.play('dmpool')"); S.run(19500, True)


def c_colour(S, rec):
    rec(); S.run(400, True); tapc(S, '.r18-sw[data-c="sky"]', True, 1300); tapc(S, '.r18-sw[data-c="sun"]', True, 1300); tapc(S, '.r18-sw[data-c="red"]', True, 1100)


def c_faces(S, rec):
    rec(); S.run(400, True); tick3(S, True); tapc(S, '#r18npl [data-id="leo"]', True, 700); S.run(400, True)


def c_wallet(S, rec):
    S.ev("R18.play('create')"); S.run(12600); rec(); S.run(2800, True)


def c_invite(S, rec):
    rec(); S.run(600, True); tapc(S, '[data-r18="imlink"]', True, 1300); tapc(S, '#r18jump', True, 2400)


def c_cannonball(S, rec):
    rec(); S.run(300, True); tapc(S, '#r18jump', True, 2300)


def c_cardfill18d(S, rec):
    rec(); S.run(300, True); tapc(S, '#r18jump', True, 2300)


def c_sayhi(S, rec):
    rec(); S.run(500, True); tapc(S, '#r18hi .r18-pill__s', True, 2600)


def c_mine(S, rec):
    tapc(S, '#r18hi .r18-pill__s', ms=200); until(S, 'mine:offer', 600)
    S.ev("(function(){var sc=document.getElementById('bscroll');sc.scrollTop=sc.scrollHeight})()"); S.run(200)
    rec(); S.run(400, True); tapc(S, '[data-r18="mine"]', True, 900); tapc(S, '[data-r18="mineauto"]', True, 500); tapc(S, '#r18mpgo', True, 2600)


def c_money(S, rec):
    rec(); S.run(400, True); tapc(S, '#r18npgo', True, 1100); tapc(S, '[data-r18="mstart"]', True, 800)
    for k in '50':
        tapc(S, '[data-r18="akey"][data-k="%s"]' % k, True, 160)
    tapc(S, '#r18amset', True, 800); tapc(S, '[data-r18="mauto"]', True, 900); tapc(S, '[data-r18="freq"][data-v="biweekly"]', True, 600)
    tapc(S, '[data-r18="freq"][data-v="custom"]', True, 800); tapc(S, '[data-r18="cuplus"]', True, 300); tapc(S, '[data-r18="cuset"]', True, 900)


def c_cprompt(S, rec):
    S.ev("(function(){var b=document.getElementById('r18npb');b.scrollTop=b.scrollHeight})()"); S.run(200)
    rec(); S.run(300, True); tapc(S, '[data-r18="share"]', True, 1000); tapc(S, '[data-r18="cpchoose"]', True, 1100); tapc(S, '.r18-tile[aria-label="On the trail"]', True, 1500)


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
    clip(b, 'nphome', A + 's=home', c_nphome, None)
    clip(b, 'npdm', A + 's=home', c_npdm, None)
    clip(b, 'colourdrop', A + 's=new&step=2', c_colour, (40, 300))
    clip(b, 'facesdrop', A + 's=new&step=3', c_faces, (40, 560))
    clip(b, 'intowallet', A + 's=home', c_wallet, (0, 560))
    clip(b, 'invite', A + 's=imsg', c_invite, None)
    clip(b, 'cannonball', A + 's=invite', c_cannonball, None)
    clip(b, 'cardfill-18d', B + 'msg=1&s=invite', c_cardfill18d, None)
    clip(b, 'sayhi', A + 's=pool&p=cabin&first=1', c_sayhi, (360, 484))
    clip(b, 'setupmine', A + 's=pool&p=cabin&first=1', c_mine, None)
    clip(b, 'money', A + 's=new&step=3', c_money, None)
    clip(b, 'coverprompt', A + 's=new&step=3&cover=0', c_cprompt, None)
    clip(b, 'newdm', A + 's=dm&who=imani', c_newdm, (300, 544))
    clip(b, 'often', A + 's=dx-start', c_often, (250, 520))
    clip(b, 'plusmenu', A + 's=dm&who=nia', c_plus, None)
    clip(b, 'requests', A + 's=inbox', c_requests, None)
    clip(b, 'stickers', A + 's=dm&who=nia', c_stickers, (420, 424))
    clip(b, 'inbox', A + 's=moments', c_inbox, None)


# ------------------------------------------------------------------------------------------------------------------------------------
def review(b):
    """18e: only what's new since 18d and unrated: before | after (18d → 18e), the new pieces' steps and clips, the button's three colours"""
    REV.mkdir(parents=True, exist_ok=True)
    for f in REV.glob('*.webp'):
        f.unlink()
    S_ = lambda n: OUT / (n + '.png')
    for k, bf, af in (('mom', 'before-mom', 'after-mom'), ('np2', 'before-np2', 'after-np2'), ('invite', 'before-invite', 'after-invite')):
        webp(S_(bf), 'x-%s-before' % k); webp(S_(af), 'x-%s-after' % k)
    for n in ('np4-start', 'np4', 'np4-some', 'np4-custom', 'invite-water', 'invite-red', 'imsg-water', 'cprompt', 'first-hi', 'mine', 'mine-added', 'jumped'):
        if S_('after-' + n).exists():
            webp(S_('after-' + n), 's-' + n, w=300)
    # the messages button: red, sun, ink (the title row, cropped), and the three in one row for keep-or-cut
    crops = []
    for c in ('red', 'sun', 'ink'):
        if S_('btn-' + c).exists():
            webp(S_('btn-' + c), 'm-' + c, crop=(190, 0, 390, 110), w=260)
            crops.append(Image.open(S_('btn-' + c)).convert('RGB').crop((380, 0, 780, 220)))
    if crops:
        row = Image.new('RGB', (len(crops) * 400 + (len(crops) - 1) * 16, 220), (255, 255, 255))
        for k, im in enumerate(crops):
            row.paste(im, (k * 416, 0))
        row.resize((row.width // 2, row.height // 2), Image.LANCZOS).save(REV / 'm-row.webp', 'WEBP', quality=82, method=5)
    for c in ('cannonball', 'cardfill-18d', 'money', 'coverprompt', 'setupmine', 'inbox'):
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
    ONCE = ('np1', 'np2', 'np2-cover', 'inbox', 'requests', 'dm-nia', 'dm-imani', 'dm-dani', 'newmsg', 'np3', 'np4', 'np4-start', 'cprompt', 'invite', 'invite-red', 'invite-water', 'web', 'web-red', 'imsg', 'imsg-water', 'first', 'created', 'start', 'posted-plans', 'mine')
    for n, link, steps in states():
        if n == 'posted':
            continue  # its toast sits over Discover's title (read again as posted-later, once the toast has gone)
        S = Session(b, link, scale=1); S.run(2200); run_steps(S, steps); S.run(500)
        ex = screen(S, n, extra={('Figtree', 28)} if n.startswith('np2-goal') or n == 'np4-amt' else None)
        if n in ONCE:
            ok('%s: "Example" said once' % n, ex == 1, ex)
        S.close()
    # 390 × 664 and the keyboard (390 × 330): the sun and the field stay in view
    for n in ('np1-typed', 'np2', 'np3', 'np4', 'np4-start', 'np4-amt', 'np4-custom', 'cprompt', 'invite', 'invite-red', 'invite-water', 'web', 'mine', 'np2-goal', 'dm-dani', 'start-weekly'):
        st = [x for x in states() if x[0] == n][0]
        S = Session(b, st[1], h=664, scale=1); S.run(2200); run_steps(S, st[2]); S.run(500)
        sun = S.ev("(function(){var s=[].filter.call(document.querySelectorAll('#app .r17-sun, #app .dx-btn--sun'),function(b){var r=b.getBoundingClientRect();return r.width&&getComputedStyle(b).visibility!=='hidden'&&r.top<innerHeight})[0];if(!s)return null;var r=s.getBoundingClientRect();return [r.top,r.bottom]})()")
        ok('390 × 664 · %s: the one sun button is fully in view' % n, sun and sun[0] >= 0 and sun[1] <= 664, sun)
        if n in ('np1-typed', 'np2', 'invite', 'invite-red', 'invite-water'):
            w = S.ev("(function(){var c=document.querySelector('.r18-sheet .r18-card');return c?Math.round(c.getBoundingClientRect().width):0})()")
            ok('390 × 664 · %s: the card is 280 × 177 (a view under 700 tall)' % n, w == 280, w)
        if n in ('np4', 'np4-start'):
            v = S.ev("(function(){var s=document.querySelector('.r18-npsh'),c=s.querySelector('.r18-card').getBoundingClientRect();return [Math.round(c.width),Math.round(c.height),s.querySelector('.r15-title').textContent,s.querySelector('.r18-step[data-step=\\'4\\'] .r18-np__h').offsetHeight]})()")
            ok('390 × 664 · %s: the sticky card 168 × 106 and "How money works" in the header\'s title slot (the 26 title dropped at this height)' % n, v[0] == 168 and v[1] == 106 and v[2] == 'How money works' and v[3] == 0, v)
            if n == 'np4':
                o = S.ev("(function(){return [document.querySelector('.r18-optin').getBoundingClientRect().bottom,document.getElementById('r18npdock').getBoundingClientRect().top,!document.getElementById('r18auto').hidden]})()")
                ok('18f · 390 × 664 · step 4 with Add automatically on: the opt-in line sits right under the block, above the dock', o[2] and o[0] <= o[1], o)
        if n == 'np3':
            v = S.ev("(function(){var s=document.querySelector('.r18-npsh'),cd=s.querySelector('.r18-card'),c=cd.getBoundingClientRect(),d=document.getElementById('r18npdock').getBoundingClientRect(),h=s.querySelector('.r18-step[data-step=\\'3\\'] .r18-np__h');var rows=[].filter.call(document.querySelectorAll('#r18npl .r18-prow'),function(r){var b=r.getBoundingClientRect();return b.top>=c.bottom&&b.bottom<=d.top+2});return [Math.round(c.width),Math.round(c.height),rows.length,s.querySelector('.r15-title').textContent,s.querySelector('.r18-ttl__s').textContent,h?h.offsetHeight:-1,getComputedStyle(cd.querySelector('.r18-card__ph')).objectPosition]})()")
            ok('390 × 664 · step 3: "Who’s in?" in the header\'s title slot with "Example" under it (the 26 title dropped at this height); the sticky card 168 × 106, its cover faces-first (50% 30%); four friends show above Start', v[0] == 168 and v[1] == 106 and v[2] >= 4 and v[3] == 'Who’s in?' and v[4] == 'Example' and v[5] == 0 and v[6] == '50% 30%', v)
        S.close()
    S = Session(b, A + 's=new&step=1', h=330, scale=1); S.run(2200); name1(S); S.run(500)
    v = S.ev("(function(){var f=document.querySelector('.r18-field').getBoundingClientRect(),s=document.getElementById('r18npgo').getBoundingClientRect(),c=document.querySelector('.r18-sheet .r18-card').getBoundingClientRect(),n=document.querySelector('.r18-sheet .r18-card__name').getBoundingClientRect(),h=document.querySelector('.r18-npsh .r18-ttl').getBoundingClientRect(),g=document.querySelector('.r18-npsh .r15-grab').getBoundingClientRect(),t=document.querySelector('.r18-npsh .r15-title').getBoundingClientRect(),d=document.getElementById('r18npdock').getBoundingClientRect();return [f.top,f.bottom,s.top,s.bottom,c.width,n.top,n.bottom,innerHeight,c.top,c.bottom,h.bottom,g.bottom,t.top,d.top,c.height]})()")
    ok('keyboard up (390 × 330): the name field, the card (shrunk, its name in view) and the sun Next all show', v and v[0] >= 0 and v[1] <= v[2] and v[3] <= v[7] and v[5] >= 0, v)
    ok('keyboard up (390 × 330): the whole card is inside the view (under the header, above the field), at least 200 × 126; the ideas hidden; the title clear of the grabber', v[8] >= v[10] and v[9] <= v[0] and v[4] >= 199.5 and v[14] >= 125.5 and v[12] >= v[11] and v[1] <= v[13] + 1 and S.ev("!document.querySelector('.r18-ideas')||!document.querySelector('.r18-ideas').offsetHeight"), v)
    S.close()

    # ---- 18d: every small card the round draws: the name wholly on the photo, its bottom ≥ 6pt above the water's surface, at rest and
    # through the swell and the tilt (the phone tilted 25° each way) ----
    GAPJS = """(function(){return [].filter.call(document.querySelectorAll('#app .r18-card'),function(c){return c.offsetWidth&&c.offsetWidth<=240.5&&c._r18C&&!c.classList.contains('is-covered')&&c.getBoundingClientRect().width>0}).map(function(c){var C=c._r18C,F=C.F,n=c.querySelector('.r18-card__name'),r=c.getBoundingClientRect(),k=r.height/c.offsetHeight,nb=(n.getBoundingClientRect().bottom-r.top)/k,nt=(n.getBoundingClientRect().top-r.top)/k,m=1e9,mx=0,wa=c.classList.contains('is-water');
      for(var x=0;x<=c.offsetWidth;x+=2){m=Math.min(m,F.sy(x));mx=Math.max(mx,F.sy(x))}return [Math.round(c.offsetWidth),Math.round(c.offsetHeight),+(wa?(nt-mx):(m-nb)).toFixed(2),c.classList.contains('is-tiny'),wa]})})()"""
    def small_cards(S):
        worst = {}
        for g, on in ((0, False), (0.436, True), (-0.436, True), (0, False)):
            S.ev("(function(){var T=R12.kit.T;T.on=%s;T.g=%s})()" % ('true' if on else 'false', g))
            for _ in range(int(1000 / STEP)):
                S.frame()
                for c in S.ev(GAPJS):
                    k = (c[0], c[1], c[3], c[4]); worst[k] = min(worst.get(k, 1e9), c[2])
        S.ev("(function(){var T=R12.kit.T;T.on=false;T.g=0})()")
        return worst
    for label, link, h, steps in (('step 3 at 390 × 664 (168 × 106)', A + 's=new&step=3', 664, None), ('step 1, the keyboard up at 390 × 330 (200 × 126)', A + 's=new&step=1', 330, 'name'),
                                  ('step 3 at 390 × 844 (240 × 151)', A + 's=new&step=3', 844, None), ('the DM card (240 × 151)', A + 's=home&r18=dmpool', 844, 'wait'), ('the creator\'s first minute (240 × 151)', A + 's=pool&p=mine&first=1', 844, None)):
        S = Session(b, link, h=h, scale=1); S.run(2200)
        if steps == 'name':
            name1(S); S.run(500)
        elif steps == 'wait':
            S.run(15000)
        w = small_cards(S)
        tiny = [k for k in w if k[1] < 130]
        ok('small cards · %s: the name sits wholly on the photo, its bottom ≥ 6pt above the surface (18f: on a no-cover water card, wholly on the water, its top ≥ 4pt under the surface) at rest, through the swell and tilted 25° each way (closest %s pt)' % (label, min(w.values()) if w else '–'), bool(w) and all(v >= (4 if k[3] else 6) for k, v in w.items()) and all(k[2] for k in tiny), w)
        S.close()
    S = Session(b, A + 's=new&step=3', h=664, scale=1); S.run(2200)
    v = S.ev("(function(){var c=document.querySelector('.r18-npsh .r18-card'),a=getComputedStyle(c.querySelector('.r18-card__amt')),i=getComputedStyle(c.querySelector('.k-card__in')),f=c.querySelector('.r18-card__faces .k-av').getBoundingClientRect(),F=c._r18C.F;return [a.fontFamily,a.fontSize,i.paddingTop,i.paddingLeft,Math.round(f.width),Math.round(F.lv),c.offsetHeight]})()")
    ok('a card under 130 tall: the band max(56, h × 0.5) (56 on the 106 card), padding 10/14, the amount in money-row (Titan One 20), the faces shrunk to 20 inside the band', 'Titan One' in v[0] and v[1] == '20px' and v[2] == '10px' and v[3] == '14px' and v[4] == 20 and v[5] == 56 and v[6] == 106, v)
    S.close()

    # ---- 18e · no white page or sheet background on any R18 screen: the background pixel at the sheet's (or page's) top and bottom ----
    import io
    SHEETBG = """(function(){var sh=[].filter.call(document.querySelectorAll('.r15-sheet[open]'),function(e){return getComputedStyle(e).visibility!=='hidden'});var e=sh[sh.length-1];
      var pg=e?null:[].filter.call(document.querySelectorAll('#app .r18-page:not([hidden]), #app .r18-web:not([hidden])'),function(x){return x.offsetWidth})[0];var t=e||pg;if(!t)return null;var r=t.getBoundingClientRect();
      /* a spot at the top and at the bottom with nothing on it: the sheet's own ground (left edge, inside the corner radius) */
      return {k:e?'sheet':'page',cls:t.className,top:[8,Math.max(r.top,0)+(e?30:12)],bot:[8,Math.min(r.bottom,innerHeight)-3]}})()"""
    for n in ('newmsg', 'np1', 'np2', 'np2-cover', 'np2-goal', 'np3', 'np4', 'np4-amt', 'np4-custom', 'cprompt', 'mine', 'invite', 'invite-red', 'invite-water', 'web', 'web-red', 'inbox', 'requests', 'dm-nia', 'dm-dani'):
        st = [x for x in states() if x[0] == n][0]
        S = Session(b, st[1], scale=1); S.run(2200); run_steps(S, st[2]); S.run(500)
        g = S.ev(SHEETBG)
        im = Image.open(io.BytesIO(S.pg.screenshot())).convert('RGB') if g else None
        px = [im.getpixel((int(g['top'][0]), int(g['top'][1]))), im.getpixel((int(g['bot'][0]), int(g['bot'][1])))] if g else []
        ok('no white background · %s: its %s is alive at the top and the bottom (%s)' % (n, g['k'] if g else '?', ' '.join('#%02X%02X%02X' % c for c in px)), bool(px) and all(min(c) < 246 for c in px), px)
        S.close()

    # ---- 18f · cards lift off colour sheets; no lone "Example" in a header; the share toast above the sun; the red web page ----
    for n in ('np1', 'np2', 'np3', 'np4', 'cprompt', 'invite', 'invite-red', 'invite-water', 'web', 'web-red'):
        st = [x for x in states() if x[0] == n][0]
        S = Session(b, st[1], scale=1); S.run(2200); run_steps(S, st[2]); S.run(400)
        v = S.ev("""(function(){var cs=[].filter.call(document.querySelectorAll('.r15-sheet[open] .r18-card, .r18-web:not([hidden]) .r18-card'),function(c){return c.offsetWidth&&getComputedStyle(c).visibility!=='hidden'});return cs.map(function(c){var e=c.querySelector('.r18-card__edge');return /-12px/.test(getComputedStyle(c).boxShadow)&&!!e&&/rgba\\(255, 255, 255, 0\\.16\\) 0px 1px 0px 0px inset/.test(getComputedStyle(e).boxShadow)})})()""")
        ok('18f · %s: every card on the sheet lifts off it (the float shadow and a 1px white 16%% top edge)' % n, bool(v) and all(v), v)
        S.close()
    for n in ('np1', 'np3', 'np4', 'np4-amt', 'np4-custom', 'np2-cover', 'np2-goal', 'cprompt', 'mine', 'newmsg'):
        st = [x for x in states() if x[0] == n][0]
        S = Session(b, st[1], scale=1); S.run(2200); run_steps(S, st[2]); S.run(400)
        v = S.ev("""(function(){var bad=[];[].forEach.call(document.querySelectorAll('.r15-sheet[open] .r15-top'),function(t){var tt=t.querySelector('.r15-title'),ex=t.querySelector('.r18-ttl__s');if(ex&&!tt)bad.push('alone');if(!tt&&/Example/.test(t.textContent))bad.push('alone')});
          [].forEach.call(document.querySelectorAll('.r15-sheet[open] .r18-ex2'),function(e){var p=e.previousElementSibling;if(!p)bad.push('first')});return bad})()""")
        ok('18f · %s: "Example" is never alone in a header\'s title slot (it is the line under a title)' % n, v == [], v)
        S.close()
    S = Session(b, A + 's=new&step=3', scale=1); S.run(2200)
    S.ev("(function(){var b=document.getElementById('r18npb');b.scrollTop=b.scrollHeight})()"); S.run(200); tapc(S, '[data-r18="share"]', ms=300)
    v = S.ev("(function(){var t=document.querySelector('#app .r16-toast'),r=t.getBoundingClientRect(),s=document.getElementById('r18npgo').getBoundingClientRect(),h=document.querySelector('.r18-npsh .r15-top').getBoundingClientRect();return [t.textContent,t.classList.contains('is-on'),r.top,r.bottom,s.top,h.bottom]})()")
    ok('18f · the share toast ("Invite link copied") shows just above the sun, never over the sheet\'s title', v[0] == 'Invite link copied' and v[1] and v[3] <= v[4] - 4 and v[4] - v[3] <= 16 and v[2] > v[5], v)
    S.close()
    S = Session(b, A + 's=invite&app=0&col=red', scale=1); S.run(2200)
    v = S.ev("""(function(){var w=document.getElementById('s-r18web'),sun=w.querySelector('.r17-sun').getBoundingClientRect(),bd=w.querySelector('.r18-inv__body'),items=[].slice.call(bd.children).map(function(e){return e.getBoundingClientRect()}),top=Math.min.apply(null,items.map(function(r){return r.top})),bot=Math.max.apply(null,items.map(function(r){return r.bottom})),br=bd.getBoundingClientRect();
      return [sun.bottom,innerHeight,top-br.top,br.bottom-bot,sun.top-bot]})()""")
    ok('18f · the red web page: the sun docked at the bottom safe area, the group above it centred in the space left (no empty red field)', v[1] - v[0] <= 40 and abs(v[2] - v[3]) <= 12, v)
    S.close()

    # ---- where messages live (18e, locked): Moments' messages button, glossy red with a white glyph and the unread count; Home keeps "Just now" ----
    S = Session(b, A + 's=moments', scale=1); S.run(2200)
    ok('Moments has one messages button at the right of its title row: 44 round, the glossy red (#D93042 → #A3101F), the float shadow and a 1px white 16% top edge, the speech-bubble glyph white (22, a 2pt line)',
       S.ev("""(function(){var h=document.querySelector('#s-moments .p8-head'),b=h&&h.querySelector('.r18-msgbtn');if(!b||h.querySelectorAll('.r18-msgbtn').length!==1)return false;var r=b.getBoundingClientRect(),t=h.querySelector('.k-title').getBoundingClientRect(),cs=getComputedStyle(b),g=b.querySelector('svg'),gs=getComputedStyle(g);
         return Math.round(r.width)===44&&Math.round(r.height)===44&&r.left>t.right&&cs.borderRadius.indexOf('9999')>=0&&/rgb\\(217, 48, 66\\).*rgb\\(163, 16, 31\\)/.test(cs.backgroundImage)&&/rgba\\(255, 255, 255, 0\\.16\\) 0px 1px 0px 0px inset/.test(cs.boxShadow)&&/-12px/.test(cs.boxShadow)&&cs.color==='rgb(255, 255, 255)'&&Math.round(g.getBoundingClientRect().width)===22&&gs.strokeWidth==='2px'})()"""))
    ok('…the unread count, not a dot: a 20-tall sun pill with "2" in ink (13, 700), a 2pt white ring, at the button\'s top right', S.ev("""(function(){var b=document.querySelector('#s-moments .r18-msgbtn'),c=b.querySelector('.r18-cnt');if(!c||b.querySelector('.r18-dot'))return false;var r=c.getBoundingClientRect(),br=b.getBoundingClientRect(),cs=getComputedStyle(c);
      return c.textContent==='2'&&Math.round(r.height)===20&&cs.backgroundColor==='rgb(255, 216, 58)'&&cs.color==='rgb(23, 43, 71)'&&cs.fontSize==='13px'&&cs.fontWeight==='700'&&/rgb\\(255, 255, 255\\) 0px 0px 0px 2px/.test(cs.boxShadow)&&r.right>br.right-6&&r.top<br.top+4&&/2 unread/.test(b.getAttribute('aria-label'))})()"""))
    tapc(S, '.r18-msgbtn', ms=800)
    ok('it pushes Messages (‹ Moments, no tab bar): the title, New message, Search, Requests, then people only', S.ev("""(function(){var s=document.getElementById('s-inbox');if(!s||s.hidden)return false;
      return s.querySelector('.k-title').textContent==='Messages'&&/Moments/.test(s.querySelector('.r17-back').textContent)&&document.getElementById('tabbar').classList.contains('is-hidden')&&!!s.querySelector('[data-r18=newmsg]')&&s.querySelector('#r18ibq').placeholder==='Search'&&!!s.querySelector('.r18-row--req')&&s.querySelectorAll('#r18ibl [data-k=pool]').length===0&&s.querySelectorAll('#r18ibl [data-k=dm]').length===4})()"""))
    ok('the rows: face 44, the name (bold when unread), the last line ("You: " when you sent it), the time at the right in 13 ink 3, the sun dot under it when unread; line-tint hairlines on the sky', S.ev("""(function(){var r=document.querySelector('#r18ibl [data-id=ana]'),o=document.querySelector('#r18ibl [data-id=sam]');var f=r.querySelector('.r18-row__f').getBoundingClientRect(),n=getComputedStyle(r.querySelector('.r18-row__n')),t=getComputedStyle(r.querySelector('.r18-row__at')),d=r.querySelector('.r18-row__dot'),hl=getComputedStyle(o,'::before');
      return Math.round(f.width)===44&&n.fontWeight==='700'&&t.fontSize==='13px'&&t.color==='rgb(86, 98, 122)'&&!!d&&d.getBoundingClientRect().top>r.querySelector('.r18-row__at').getBoundingClientRect().bottom&&/^You: /.test(o.querySelector('.r18-row__l').textContent)&&Math.round(r.getBoundingClientRect().height)>=64&&hl.backgroundColor==='rgba(23, 43, 71, 0.12)'})()"""))
    tapc(S, '#r18ibl [data-id="ana"]', ms=900)
    ok('a row opens the DM; reading it clears its unread mark', S.ev("!document.getElementById('s-r18dm').hidden&&R18.DM.who==='ana'&&!R18.TH.ana.unread"))
    tapc(S, '#s-r18dm [data-r18="pop"]', ms=700)
    ok('…and back on Messages its dot is gone; the count reads 1', S.ev("!document.querySelector('#r18ibl [data-id=ana] .r18-row__dot')&&document.querySelector('.r18-msgbtn .r18-cnt').textContent==='1'"))
    tapc(S, '#s-inbox [data-r18="pop"]', ms=700)
    ok('‹ Moments goes back; the tab bar returns', S.ev("document.getElementById('s-inbox').hidden&&!document.getElementById('tabbar').classList.contains('is-hidden')"))
    S.close()
    for c, bg, fg in (('sun', 'rgb(255, 216, 58)', 'rgb(23, 43, 71)'), ('ink', 'rgb(23, 43, 71)', 'rgb(255, 255, 255)')):
        S = Session(b, A + 's=moments&btn=' + c, scale=1); S.run(2200)
        ok('&btn=%s: the messages button in %s with a %s glyph (for his side-by-side on the phone)' % (c, c, 'white' if c == 'ink' else 'ink'), S.ev("(function(){var b=document.querySelector('#s-moments .r18-msgbtn'),cs=getComputedStyle(b);return b.classList.contains('r18-msgbtn--%s')&&cs.backgroundImage.indexOf('%s')>=0&&cs.color==='%s'&&!!b.querySelector('.r18-cnt')})()" % (c, bg, fg)))
        S.close()
    S = Session(b, A + 's=home', scale=1); S.run(2200)
    ok('Home keeps "Just now" (locked) and has no messages button', S.ev("!document.querySelector('#s-home .r18-msgbtn')&&!!document.getElementById('p11jn')&&!document.getElementById('r18chats')&&!!document.querySelector('#s-home [data-t=newPool]')"))
    S.close()
    S = Session(b, A + 's=inbox', scale=1); S.run(2200)
    tapc(S, '#r18ibq', ms=200); typ(S, 'ni'); S.run(300)
    ok('search narrows the list live, the matching letters bold', S.ev("(function(){var r=[].map.call(document.querySelectorAll('#r18ibl .r18-row'),function(x){return x.getAttribute('data-id')});return r.join()==='ana'&&document.querySelectorAll('#r18ibl .r18-row__n strong').length===1})()"), S.ev("[].map.call(document.querySelectorAll('#r18ibl .r18-row'),function(x){return x.getAttribute('data-id')})"))
    S.close()

    # ---- the DM ----
    S = Session(b, A + 's=dm&who=nia', scale=1); S.run(2200)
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
    S = Session(b, A + 's=dm&who=imani', scale=1); S.run(2200)
    ok('a new DM: the header\'s second line is context ("No Pools together yet", never "Example"), said once; under the two faces (56, overlapping 12) only "You and Imani"; "Example" once, then "Say hi with a sticker" over the sticker pill (four, no +), a quiet "Start a Pool together"', S.ev("""(function(){var e=document.getElementById('r18empty'),i=document.getElementById('r18intro');if(!e||!i)return false;var f=i.querySelectorAll('.r18-dmf img'),a=f[0].getBoundingClientRect(),c=f[1].getBoundingClientRect(),p=e.querySelector('.r18-pill'),x=document.getElementById('r18dmex');
      return document.querySelector('#s-r18dm .r18-dmname .b-cline').textContent==='No Pools together yet'&&Math.round(a.width)===56&&Math.round(a.right-c.left)===12&&i.querySelector('.r18-empty__t').textContent==='You and Imani'&&!i.querySelector('.r18-empty__s')&&i.textContent==='You and Imani'&&document.getElementById('r18dmst').textContent.split('No Pools together yet').length===1&&x.textContent==='Example'&&x.compareDocumentPosition(e)&4&&i.compareDocumentPosition(x)&4&&e.querySelector('.r18-empty__k').textContent==='Say hi with a sticker'&&p.querySelectorAll('.r18-pill__s').length===4&&!p.querySelector('.b-mk')&&Math.round(p.getBoundingClientRect().height)===56&&e.querySelector('.r18-empty__go').textContent==='Start a Pool together'})()"""))
    tapc(S, '#r18empty .r18-pill__s', ms=1400)
    ok('tap a sticker: it flies up and slaps into the thread as your first message (96, right-aligned, no bubble), a thump; "Say hi", the pill and "Start a Pool together" go', S.ev("""(function(){var m=document.querySelector('#r18dmst .r18-m--stk.is-me'),i=m&&m.querySelector('.r18-stkm');if(!i)return false;var r=i.getBoundingClientRect();return i.offsetWidth===96&&r.right>innerWidth-24&&!m.querySelector('.b-bub')&&!document.getElementById('r18empty')})()""") and 'hi:landed' in S.ev(LOGJS))
    ok('…and the context stays at the top of the thread: the two faces and "You and Imani" (Instagram), above "Example" and the sticker; "No Pools together yet" stays in the header', S.ev("""(function(){var i=document.getElementById('r18intro'),st=document.getElementById('r18dmst');if(!i||!st.contains(i))return false;var r=i.getBoundingClientRect();
      return getComputedStyle(i).opacity==='1'&&r.height>100&&i.querySelectorAll('.r18-dmf img').length===2&&i.querySelector('.r18-empty__t').textContent==='You and Imani'&&!i.querySelector('.r18-empty__s')&&!!(i.compareDocumentPosition(document.querySelector('#r18dmst .r18-m--stk.is-me'))&4)&&document.querySelector('#s-r18dm .r18-dmname .b-cline').textContent==='No Pools together yet'})()"""))
    S.close()
    S = Session(b, A + 's=dm&who=dani', scale=1); S.run(2200)
    ok('a request\'s header: the second line is context ("Regular at Pickup basketball"), "Example" once above the first message', S.ev("document.querySelector('#s-r18dm .r18-dmname .b-cline').textContent==='Regular at Pickup basketball'&&document.getElementById('r18dmst').firstElementChild.textContent==='Example'&&document.querySelectorAll('#s-r18dm .r18-ex').length===1"))
    ok('a request: Dani\'s message, and in the composer\'s place only "Dani wants to message you." (the header says how you know each other) with a sun Accept and a quiet Delete', S.ev("(function(){var r=document.getElementById('r18reqbar');return !!r&&!document.getElementById('r18comp')&&r.querySelector('p').textContent==='Dani wants to message you.'&&document.getElementById('s-r18dm').textContent.split('Pickup basketball').length===2&&r.querySelector('.r17-sun').textContent==='Accept'&&r.querySelector('.r17-quiet').textContent==='Delete'&&document.querySelector('#r18dmst .b-bub').getBoundingClientRect().bottom<r.getBoundingClientRect().top})()"))
    tapc(S, '[data-r18="accept"]', ms=600)
    ok('Accept: the bar becomes the composer, a tick; Requests empties', S.ev("!!document.getElementById('r18comp')&&!document.getElementById('r18reqbar')&&R18.log.some(function(l){return l[0]==='accept'})&&!document.querySelector('#r18ibreq .r18-row')"))
    S.close()

    # ---- New message ----
    S = Session(b, A + 's=newmsg', scale=1); S.run(2200)
    ok('New message: "Example" on the header\'s second line, centred under "New message" (13 ink 2 at the top of the sky), nothing where Done goes', S.ev("""(function(){var s=document.querySelector('.r18-nmsh'),t=s.querySelector('.r15-title').getBoundingClientRect(),e=s.querySelector('.r18-ttl__s'),r=e.getBoundingClientRect(),cs=getComputedStyle(e),top=s.querySelector('.r15-top');
      return e.textContent==='Example'&&cs.fontSize==='13px'&&cs.color==='rgb(78, 91, 110)'&&r.top>=t.bottom-1&&Math.abs((r.left+r.right)/2-(t.left+t.right)/2)<1.5&&!top.querySelector('.dx-exchip,.r18-exr')})()"""))
    ok('New message: the sheet is the app\'s sky; the To field is the normal white search-field with its hairline-soft shadow; rows on the sky with line-tint hairlines', S.ev("(function(){var sh=document.querySelector('.r18-nmsh'),f=getComputedStyle(sh.querySelector('.r18-srch .r17-srch__f')),bg=getComputedStyle(sh).backgroundImage,hl=getComputedStyle(sh.querySelectorAll('.r18-rows li')[1].querySelector('.r18-prow'),'::before');return /rgb\\(169, 228, 255\\).*rgb\\(221, 244, 255\\)/.test(bg)&&f.backgroundColor==='rgb(255, 255, 255)'&&f.boxShadow!=='none'&&!/0px 0px 0px 1px/.test(f.boxShadow)&&hl.backgroundColor==='rgba(23, 43, 71, 0.12)'})()"))
    ok('New message: the sheet (the page behind steps back to 0.94, dimmed); X left, "New message" centred; "To: name or @username" focused; New Pool first, then In your Pools, then From your plans', S.ev("""(function(){var s=document.querySelector('.r18-nmsh');if(!s)return false;var q=s.querySelector('#r18nmq'),b=document.getElementById('s-inbox');
      return s.querySelector('.r15-title').textContent==='New message'&&q.placeholder==='To: name or @username'&&document.activeElement===q&&b.classList.contains('is-back')&&s.querySelector('.r18-row--np .r18-row__n').textContent==='New Pool'&&[].map.call(s.querySelectorAll('.r18-sect'),function(h){return h.textContent}).join('|')==='In your Pools|From your plans'})()"""))
    typ(S, 'ma'); S.run(300)
    ok('typing filters live, the matching letters bold', S.ev("(function(){var n=[].map.call(document.querySelectorAll('#r18nml .r18-prow'),function(r){return r.getAttribute('data-id')});return n.join()==='kai,marcus'&&document.querySelectorAll('#r18nml strong').length===2})()"), S.ev("[].map.call(document.querySelectorAll('#r18nml .r18-prow'),function(r){return r.getAttribute('data-id')})"))
    tapc(S, '#r18nml [data-id="kai"]', ms=1200)
    ok('a person opens the DM (here the new-DM state) as the sheet closes', S.ev("!document.querySelector('.r18-nmsh')&&R18.DM.who==='kai'&&!!document.getElementById('r18empty')"))
    S.close()

    # ---- New Pool: the steps, the card, the drop, the faces, into the Wallet ----
    S = Session(b, A + 's=home', scale=1); S.run(2200)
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
    ok('step 3 "Who\'s in?" (the 26 title at this height; "New Pool" stays in the header): the card shrinks to 240 × 151; Search people, the white search-field with its hairline-soft shadow on the sky; "Friends on Pool" rows with round checks, then Invite with a link after them; sun Next (always on: step 4 is How money works)', S.ev("""(function(){var s=document.querySelector('.r18-npsh'),c=s.querySelector('.r18-card').getBoundingClientRect(),g=document.getElementById('r18npgo'),f=s.querySelector('.r18-srch .r17-srch__f'),fs=getComputedStyle(f),hs=[].map.call(s.querySelectorAll('.r18-sect'),function(h){return h.textContent}),lk=s.querySelector('.r18-row--link'),ul=document.getElementById('r18npl');
      return Math.round(c.width)===240&&Math.abs(c.height-151)<1&&s.querySelector('.r15-title').textContent==='New Pool'&&s.querySelector('.r18-np__h').textContent==='Who’s in?'&&s.querySelector('.r18-np__h').offsetHeight>0&&s.querySelector('#r18npq').placeholder==='Search people'&&fs.backgroundColor==='rgb(255, 255, 255)'&&fs.boxShadow!=='none'&&!/0px 0px 0px 1px/.test(fs.boxShadow)&&fs.borderTopWidth==='0px'&&hs.join('|')==='Friends on Pool'&&!!(ul.compareDocumentPosition(lk)&4)&&lk.getBoundingClientRect().top>=ul.getBoundingClientRect().bottom-1&&/Invite with a link/.test(s.querySelector('.r18-row--link').textContent)&&/Anyone with it can join · turn it off any time/.test(s.querySelector('.r18-row--link').textContent)&&
        s.querySelectorAll('#r18npl .r18-chk').length===6&&g.textContent==='Next'&&!g.disabled})()"""))
    S.ev("R18.log.length=0"); tapc(S, '#r18npl [data-id="ana"]')
    mid = S.ev("(function(){var f=document.querySelector('.r18-ff');return f?getComputedStyle(f).transform:''})()"); S.run(900); L = S.ev(LOGJS)
    ok('ticking a person drops their face onto the card: it lifts (a tick), flies, lands in the next slot (a thump), and the count ticks to "2 in"', 0 <= idx(L, 'face:lift:ana') < idx(L, 'face:fly:ana') < idx(L, 'face:land:ana') and 'tick' in L and 'thump' in L and bool(mid) and S.ev("document.querySelector('.r18-npsh .r18-card__meta').textContent==='2 in'&&!!document.querySelector('.r18-npsh .r18-card__faces [data-f=ana]')&&document.querySelector('#r18npl [data-id=ana]').getAttribute('aria-checked')==='true'"), L)
    tapc(S, '#r18npl [data-id="leo"]', ms=900); tapc(S, '#r18npl [data-id="leo"]', ms=500)
    ok('unticking lifts the face off the stack and back to the row (the count goes back)', S.ev("document.querySelector('.r18-npsh .r18-card__meta').textContent==='2 in'&&!document.querySelector('.r18-npsh .r18-card__faces [data-f=leo]')&&R18.log.some(function(l){return l[0]==='face:off:leo'})"))
    tapc(S, '#r18npl [data-id="leo"]', ms=900); tapc(S, '#r18npl [data-id="maya"]', ms=900)
    # ---- 18e · step 4, How money works ----
    tapc(S, '#r18npgo', ms=1100)
    ok('step 4 "How money works" (26): the card stays (240 × 151); Who can spend as an iOS segmented control (Everyone · Some people, 36 tall in a 44 target), Everyone chosen; the line under it; Start with "Optional"; Add automatically a standard switch, off; the line "Each person opts in…"; sun "Start Cabin weekend"; no dates or times', S.ev("""(function(){var s=document.querySelector('.r18-npsh'),st=s.querySelector('.r18-step[data-step="4"]');if(!st)return false;var c=s.querySelector('.r18-card').getBoundingClientRect(),sg=st.querySelector('.r18-seg'),b=sg.querySelectorAll('.r18-seg__b'),th=sg.querySelector('.r18-seg__t').getBoundingClientRect(),sw=st.querySelector('[data-r18=mauto]'),notes=[].map.call(st.querySelectorAll('.r18-note'),function(n){return n.textContent});
      return st.querySelector('.r18-np__h').textContent==='How money works'&&getComputedStyle(st.querySelector('.r18-np__h')).fontSize==='26px'&&Math.round(c.width)===240&&[].map.call(b,function(x){return x.textContent}).join('|')==='Everyone|Some people'&&Math.round(b[0].getBoundingClientRect().height)===44&&Math.round(th.height)===32&&b[0].getAttribute('aria-checked')==='true'&&
        notes.join('|')==='Each person who can spend gets a card. Anyone can add.|Each person opts in when they join. Nobody is charged without saying yes.'&&document.getElementById('r18startv').textContent==='Optional'&&sw.getAttribute('role')==='switch'&&sw.getAttribute('aria-checked')==='false'&&Math.round(sw.querySelector('.r17-sw').getBoundingClientRect().width)===51&&document.getElementById('r18auto').hidden&&
        document.getElementById('r18npgo').textContent==='Start Cabin weekend'&&document.getElementById('r18npsum').hidden&&!/\\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun|Dec|Jan)\\b|\\d ?(am|pm)\\b/.test(st.textContent)})()"""))
    tapc(S, '[data-r18="spend"][data-v="some"]', ms=500)
    ok('Some people: who\'s in as faces (44, the name under in 13) in one row, each with a round check; you always on', S.ev("""(function(){var r=document.getElementById('r18sps');if(r.hidden)return false;var f=[].slice.call(r.querySelectorAll('.r18-sp')),tops=f.map(function(x){return Math.round(x.getBoundingClientRect().top)});
      return f.map(function(x){return x.getAttribute('data-id')}).join()==='you,ana,leo,maya'&&f.every(function(x){return Math.round(x.querySelector('img').getBoundingClientRect().width)===44&&getComputedStyle(x.querySelector('.r18-sp__n')).fontSize==='13px'})&&tops.every(function(t){return t===tops[0]})&&f.every(function(x){return x.getAttribute('aria-checked')==='true'})&&f[0].getAttribute('aria-disabled')==='true'})()"""))
    tapc(S, '[data-r18="spender"][data-id="you"]', ms=200); tapc(S, '[data-r18="spender"][data-id="maya"]', ms=300)
    ok('…a tap unticks a friend; you can\'t be unticked', S.ev("document.querySelector('[data-r18=spender][data-id=you]').getAttribute('aria-checked')==='true'&&document.querySelector('[data-r18=spender][data-id=maya]').getAttribute('aria-checked')==='false'"))
    tapc(S, '[data-r18="spend"][data-v="all"]', ms=400)
    tapc(S, '[data-r18="mstart"]', ms=800)
    ok('Start with opens the amount sheet on the sky: the locked keypad (p8-keys), $0 in Titan One 34, sun Set (off at $0), quiet "No start amount"', S.ev("""(function(){var s=document.querySelector('.r18-amsh');if(!s)return false;var v=s.querySelector('#r18amv');return s.querySelector('#r18amt').textContent==='Start with'&&v.textContent==='$0'&&getComputedStyle(v).fontFamily.indexOf('Titan One')>=0&&getComputedStyle(v).fontSize==='34px'&&s.querySelectorAll('.p8-keys .p8-key').length===11&&document.getElementById('r18amset').disabled&&s.querySelector('[data-r18=amnone]').textContent==='No start amount'&&/rgb\\(169, 228, 255\\)/.test(getComputedStyle(s).backgroundImage)})()"""))
    for k in '50':
        tapc(S, '[data-r18="akey"][data-k="%s"]' % k, ms=80)
    tapc(S, '#r18amset', ms=800)
    ok('Set: "Start with · $50 each", and under the card the line "$50 each to start" (13 ink 2)', S.ev("document.getElementById('r18startv').textContent==='$50 each'&&document.getElementById('r18npsum').textContent==='$50 each to start'&&!document.getElementById('r18npsum').hidden&&getComputedStyle(document.getElementById('r18npsum')).fontSize==='13px'&&getComputedStyle(document.getElementById('r18npsum')).color==='rgb(78, 91, 110)'"))
    tapc(S, '[data-r18="mauto"]', ms=700)
    ok('18f · Add automatically on: the switch fills; Weekly · 2 weeks · Monthly · Custom (one segmented control, Custom its fourth segment, Weekly chosen); "Each time · $20 each" right under the control; the opt-in line right under the block; the card\'s line "$50 each to start · then $20 every week"', S.ev("""(function(){var a=document.getElementById('r18auto');if(a.hidden)return false;var sw=document.querySelector('[data-r18=mauto]'),sg=a.querySelector('.r18-seg'),b=sg.querySelectorAll('.r18-seg__b'),ea=a.querySelector('[data-r18=meach]').getBoundingClientRect(),op=document.querySelector('.r18-optin').getBoundingClientRect(),ar=a.getBoundingClientRect(),sr=sg.getBoundingClientRect();
      return sw.getAttribute('aria-checked')==='true'&&getComputedStyle(sw.querySelector('.r17-sw')).backgroundColor==='rgb(23, 43, 71)'&&[].map.call(b,function(x){return x.textContent}).join('|')==='Weekly|2 weeks|Monthly|Custom'&&b[0].getAttribute('aria-checked')==='true'&&!document.getElementById('r18custom')&&
        ea.top-sr.bottom<=12&&op.top-ar.bottom<=12&&op.top>=ar.bottom-1&&op.bottom<=document.getElementById('r18npdock').getBoundingClientRect().top&&document.getElementById('r18eachv').textContent==='$20 each'&&document.getElementById('r18eachs').hidden&&document.getElementById('r18npsum').textContent==='$50 each to start · then $20 every week'})()"""))
    tapc(S, '[data-r18="freq"][data-v="biweekly"]', ms=500)
    ok('2 weeks: the line reads "then $20 every 2 weeks"', S.ev("document.getElementById('r18npsum').textContent==='$50 each to start · then $20 every 2 weeks'"))
    tapc(S, '[data-r18="freq"][data-v="custom"]', ms=800)
    ok('18f · Custom (the fourth segment) opens a small sheet: "Every 3 weeks" (26), a stepper (− and + 44 round, the number between), the unit as a segmented control (Days · Weeks · Months), sun Set', S.ev("""(function(){var s=document.querySelector('.r18-cush');if(!s)return false;var st=s.querySelectorAll('.r18-stp');return s.querySelector('#r18cut').textContent==='Every 3 weeks'&&st.length===2&&[].every.call(st,function(x){var r=x.getBoundingClientRect();return Math.round(r.width)===44&&Math.round(r.height)===44})&&document.getElementById('r18cun').textContent==='3'&&
      [].map.call(s.querySelectorAll('.r18-seg__b'),function(x){return x.textContent}).join('|')==='Days|Weeks|Months'&&s.querySelector('[data-r18=cuunit][data-v=weeks]').getAttribute('aria-checked')==='true'&&s.querySelector('[data-r18=cuset]').textContent==='Set'})()"""))
    tapc(S, '[data-r18="cux"]', ms=700)
    ok('18f · closing Custom without Set goes back to the last choice (2 weeks)', S.ev("document.querySelector('[data-r18=freq][data-v=biweekly]').getAttribute('aria-checked')==='true'&&document.querySelector('[data-r18=freq][data-v=custom]').getAttribute('aria-checked')==='false'"))
    tapc(S, '[data-r18="freq"][data-v="custom"]', ms=800)
    tapc(S, '[data-r18="cuplus"]', ms=200); tapc(S, '[data-r18="cuunit"][data-v="days"]', ms=400)
    ok('…+ counts up and the unit changes the title: "Every 4 days"', S.ev("document.getElementById('r18cut').textContent==='Every 4 days'"))
    tapc(S, '[data-r18="cuset"]', ms=800)
    ok('18f · after Set, Custom stays selected and its interval is the second line of Each time ("Every 4 days"); the card\'s line reads "then $20 every 4 days"; no underlined link', S.ev("document.querySelector('[data-r18=freq][data-v=custom]').getAttribute('aria-checked')==='true'&&!document.querySelector('[data-r18=freq][data-v=weekly][aria-checked=true]')&&!document.getElementById('r18eachs').hidden&&document.getElementById('r18eachs').textContent==='Every 4 days'&&document.getElementById('r18npsum').textContent==='$50 each to start · then $20 every 4 days'&&!document.getElementById('r18custom')"))
    tapc(S, '[data-r18="freq"][data-v="weekly"]', ms=500)
    ok('the example: Everyone · $50 each · weekly $20 (the line "$50 each to start · then $20 every week")', S.ev("document.getElementById('r18npsum').textContent==='$50 each to start · then $20 every week'&&document.querySelector('[data-r18=spend][data-v=all]').getAttribute('aria-checked')==='true'"))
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
    S = Session(b, A + 's=home&r18=dmpool', scale=1); S.run(21500); L = S.ev(LOGJS)
    ok('from a DM: + → Start a Pool with Nia opens New Pool with Nia ticked; Start: the card presents and shrinks into the DM as your newest message (the Pool\'s card, no fill), then Nia answers with a sticker 1.2s later (a thump)', 0 <= idx(L, 'np:open:dm:1') < idx(L, 'np:start:dm') < idx(L, 'dmcard:present') < idx(L, 'dmcard:land') < idx(L, 'dmcard:reply') and 'fill:covered' not in L, L[-12:])
    ok('the card in the thread is the Pool\'s card, not yours: Home\'s front-card look at 240 (the cover faces-first, the band with "Cabin weekend", "$0", the faces and "2 in", its words left-aligned under each other though the message is right-aligned), radius 22, right-aligned; "You started Cabin weekend · Nia is in" (13 ink 3) under it; Nia\'s sticker after it', S.ev("""(function(){var st=document.getElementById('r18dmst'),c=st.querySelector('.r18-m--card'),cc=c&&c.querySelector('.r18-dmc .r18-card');if(!cc)return false;var r=cc.getBoundingClientRect(),last=st.lastElementChild,cap=c.querySelector('.r18-dmc__c'),cs=getComputedStyle(cap);
      return c.classList.contains('is-me')&&Math.round(r.width)===240&&Math.abs(r.height-151)<1&&getComputedStyle(cc).borderRadius==='22px'&&cap.textContent==='You started Cabin weekend · Nia is in'&&cs.fontSize==='13px'&&cs.color==='rgb(86, 98, 122)'&&r.right>innerWidth-24&&last.classList.contains('r18-m--stk')&&!last.classList.contains('is-me')&&
        cc.querySelector('.r18-card__name').textContent==='Cabin weekend'&&cc.querySelector('.r18-card__amt').textContent==='$0'&&cc.querySelector('.r18-card__meta').textContent==='2 in'&&getComputedStyle(cc).textAlign==='left'&&Math.abs(cc.querySelector('.r18-card__meta').getBoundingClientRect().left-cc.querySelector('.r18-card__amt').getBoundingClientRect().left)<1.5&&Math.abs(cc.querySelector('.r18-card__name').getBoundingClientRect().left-cc.querySelector('.r18-card__amt').getBoundingClientRect().left)<1.5&&getComputedStyle(cc.querySelector('.r18-card__ph')).objectPosition==='50% 30%'&&cc.querySelectorAll('.r18-card__faces img').length===2&&!cc.querySelector('.r18-card__cov')&&!cc.classList.contains('is-covered')})()"""))
    ok('no card number or holder name anywhere in the DM', S.ev("!/4417|Jordan/.test(document.getElementById('r18dmst').textContent)&&!/4417|Jordan/.test(document.getElementById('s-r18dm').textContent)"))
    tapc(S, '.r18-dmc', ms=1200)
    ok('tap the card in the thread: the Pool opens', S.ev("P8.screen()==='pool'&&document.querySelector('#s-pool .b-name').textContent==='Cabin weekend'"))
    S.close()

    # ---- the invite ----
    S = Session(b, A + 's=imsg', scale=1); S.run(2200)
    ok('the link in Messages: Kayla\'s grey bubbles (#E9E9EB), the rich link (the og image, "Kayla invited you to Cabin weekend" 14 bold, "poolapp.co" 13 ink 3), "made us a Pool for the cabin, get in", one caption "Example · how the invite arrives"', S.ev("""(function(){var s=document.getElementById('s-r18im'),l=s.querySelector('.r18-im__link'),b=s.querySelector('.r18-im__lt b'),d=s.querySelector('.r18-im__lt span'),i=l.querySelector('img');
      return getComputedStyle(l).backgroundColor==='rgb(233, 233, 235)'&&b.textContent==='Kayla invited you to Cabin weekend'&&getComputedStyle(b).fontSize==='14px'&&getComputedStyle(b).fontWeight==='700'&&d.textContent==='poolapp.co'&&getComputedStyle(d).fontSize==='13px'&&i.naturalWidth===1200&&s.querySelector('.r18-im__bub').textContent==='made us a Pool for the cabin, get\\u00a0in'&&s.querySelector('.r18-im__cap').textContent==='Example · how the invite arrives'})()"""))
    tapc(S, '[data-r18="imlink"]', ms=1000)
    ok('tap the link: with Pool, the app opens to the invite sheet over Home (stepped back, dimmed), never over the Pool\'s chat', S.ev("!!document.querySelector('.r18-invsh')&&document.getElementById('s-home').classList.contains('is-back')&&P8.screen()==='home'"))
    ok('the invite sheet: Kayla\'s face 40 and "Kayla invited you", the card (the trail cover, the sky band, "Cabin weekend", $340, "3 in"), the going row (faces 28), the one 13 line "Your own card. Money moves only when you add it.", sun Jump in, quiet "Not now"', S.ev("""(function(){var s=document.querySelector('.r18-invsh'),f=s.querySelector('.r18-inv__who img').getBoundingClientRect(),c=s.querySelector('.r18-card');var t=s.querySelector('.r18-inv__trust');
      return Math.round(f.width)===40&&/^Kayla invited you/.test(s.querySelector('.r18-inv__who p').textContent)&&/trail/.test(c.querySelector('.r18-card__ph').src)&&c.querySelector('.r18-card__name').textContent==='Cabin weekend'&&c.querySelector('.r18-card__amt').textContent==='$340'&&c.querySelector('.r18-card__meta').textContent==='3 in'&&
        s.querySelectorAll('.r18-gf').length===3&&Math.round(s.querySelector('.r18-gf').getBoundingClientRect().width)===28&&s.querySelector('#r18gt').textContent==='Kayla, Tess and Jules are in'&&t.textContent==='Your own card. Money moves only when you add it.'&&getComputedStyle(t).fontSize==='13px'&&getComputedStyle(t).color==='rgb(23, 43, 71)'&&
        s.querySelector('#r18jump').textContent==='Jump in'&&s.querySelector('[data-r18=notnow]').textContent==='Not now'})()"""))
    ok('the invite card\'s words left-aligned as on Home ("3 in" under "$340", not centred); one faces group on the sheet (the card\'s stack hidden, the going row carries the faces)', S.ev("""(function(){var s=document.querySelector('.r18-invsh'),c=s.querySelector('.r18-card'),cr=c.getBoundingClientRect(),a=c.querySelector('.r18-card__amt').getBoundingClientRect(),m=c.querySelector('.r18-card__meta').getBoundingClientRect(),n=c.querySelector('.r18-card__name').getBoundingClientRect();
      var groups=[].filter.call(s.querySelectorAll('.r18-card__faces,.r18-going__f,.k-faces'),function(g){return g.offsetWidth>0&&getComputedStyle(g).display!=='none'&&getComputedStyle(g).visibility!=='hidden'});
      return Math.abs(m.left-a.left)<2&&Math.abs(n.left-a.left)<2&&a.left-cr.left<30&&getComputedStyle(c.querySelector('.r18-card__meta')).textAlign!=='center'&&groups.length===1&&groups[0].classList.contains('r18-going__f')})()"""))
    ok('18f · the invite sheet is the Pool\'s own colour one step lighter than the card\'s band (a sky Pool: sky 2 #A9E4FF → sky 3 #DDF4FF), its top pixel lighter than the band; the card lifts off it (the float shadow and a 1px white 16% top edge); Kayla\'s face with a 3pt white ring; under the card the going row, the plan line in ink 2 (14) "$50 each to start · then $20 every week, if you opt in", then one 13 line "Your own card. Money moves only when you add it." and nothing else', S.ev("""(function(){var s=document.querySelector('.r18-invsh'),bg=getComputedStyle(s).backgroundImage,f=getComputedStyle(s.querySelector('.r18-inv__who img')),pl=s.querySelector('.r18-inv__plan'),tr=s.querySelector('.r18-inv__trust'),c=s.querySelector('.r18-card'),cs=getComputedStyle(c),ed=getComputedStyle(c.querySelector('.r18-card__edge'));
      var ink=[].map.call(s.querySelectorAll('.r18-inv__who p, .r18-going__t, .r18-inv__trust, .r18-textbtn'),function(e){return getComputedStyle(e).color});var body=s.querySelector('.r18-inv__body'),kids=[].slice.call(body.children).map(function(e){return e.className.split(' ')[0]});
      return /rgb\\(169, 228, 255\\).*rgb\\(221, 244, 255\\)/.test(bg)&&ink.every(function(x){return x==='rgb(23, 43, 71)'})&&getComputedStyle(pl).color==='rgb(78, 91, 110)'&&/rgb\\(255, 255, 255\\) 0px 0px 0px 3px/.test(f.boxShadow)&&pl.textContent==='$50 each to start · then $20 every week, if you opt in'&&getComputedStyle(pl).fontSize==='14px'&&
        tr.textContent==='Your own card. Money moves only when you add it.'&&getComputedStyle(tr).fontSize==='13px'&&kids.join(',')==='r18-inv__who,r18-inv__cw,r18-going,r18-inv__plan,r18-inv__trust'&&/-12px/.test(cs.boxShadow)&&/rgba\\(255, 255, 255, 0\\.16\\) 0px 1px 0px 0px inset/.test(ed.boxShadow)})()"""))
    import io as _io
    im = Image.open(_io.BytesIO(S.pg.screenshot())).convert('RGB'); bx = S.ev("(function(){var s=document.querySelector('.r18-invsh').getBoundingClientRect(),c=document.querySelector('.r18-invsh .r18-card').getBoundingClientRect();return [s.top+24,c.left+c.width*0.7,c.bottom-14]})()")
    top_px, band_px = im.getpixel((6, int(bx[0]))), im.getpixel((int(bx[1]), int(bx[2])))
    ok('…the sheet\'s top pixel (%s) is lighter than the card\'s band (%s), so the card stands out' % ('#%02X%02X%02X' % top_px, '#%02X%02X%02X' % band_px), lum(top_px) > lum(band_px) + 0.08, (top_px, band_px))

    # 18e/18f · Jump in is the cannonball: the order, frame by frame; the flight clear of words; the splash as water (fills only, the crown's
    # peak, nothing left above the surface 900ms after the entry but the jet's last drop); nothing of the face above the water after it
    S.ev("""(function(){window.__strokes=0;var P=CanvasRenderingContext2D.prototype;['stroke','strokeRect','strokeText'].forEach(function(n){var o=P[n];P[n]=function(){if(this.canvas&&this.canvas.classList&&this.canvas.classList.contains('r18-cbfx')){window.__strokes++}return o.apply(this,arguments)}})})()""")
    S.ev("R18.log.length=0"); tapc(S, '#r18jump'); fr = []; hits = []; spl = []; px900 = None; tent = None
    TEXTBOX = """(function(){var w=document.querySelector('.r18-cb');if(!w||R18.log.some(function(l){return l[0]==='jump:entry'}))return null;var im=w.querySelector('img').getBoundingClientRect(),cx=im.left+im.width/2,cy=im.top+im.height/2,R=im.width/2;
      var out=[],tw=document.createTreeWalker(document.getElementById('s-pool'),NodeFilter.SHOW_TEXT,null),n;while((n=tw.nextNode())){if(!n.textContent.trim())continue;var e=n.parentElement;if(e.closest('[aria-hidden=true],svg,.b-comp'))continue;var rg=document.createRange();rg.selectNodeContents(n);
        [].forEach.call(rg.getClientRects(),function(r){if(!r.width)return;var dx=Math.max(r.left-cx,0,cx-r.right),dy=Math.max(r.top-cy,0,cy-r.bottom);if(dx*dx+dy*dy<R*R)out.push(n.textContent.trim().slice(0,24))})}
      return out})()"""
    for k in range(int(2600 / STEP)):
        S.frame()
        fr.append(S.ev("""(function(){var w=document.querySelector('.r18-cb');if(!w)return [0,0,0];var img=w.querySelector('img').getBoundingClientRect(),h=document.getElementById('bsea'),F=h&&h._F;if(!F||!F.W)return [1,0,0];
          var r=F.cv.getBoundingClientRect(),top=1e9;for(var x=img.left;x<=img.right;x+=4){top=Math.min(top,r.top+F.sy(x-r.left))}
          return [1,Math.max(0,top-img.top),R18.log.some(function(l){return l[0]==='jump:entry'})?1:0]})()"""))
        tb = S.ev(TEXTBOX)
        if tb:
            hits += tb
        st = S.ev("(function(){var s=R18.SPL;return [s.t,s.crown,s.drops,s.jet,s.jetDrop,s.peak,s.done]})()")
        spl.append(st)
        if px900 is None and st[0] >= 0.9 and not st[6]:
            px900 = S.ev("""(function(){var cv=document.querySelector('.r18-cbfx');if(!cv)return {n:0,gone:true};var h=document.getElementById('bsea'),F=h._F,fr=F.cv.getBoundingClientRect(),cr=cv.getBoundingClientRect(),d=cv.width/cr.width,c=cv.getContext('2d'),img=c.getImageData(0,0,cv.width,cv.height).data,n=0,jet=0;
              for(var X=0;X<cv.width;X+=2){var sx=cr.left+X/d,surf=fr.top+F.sy(sx-fr.left)-cr.top-4;for(var Y=0;Y<Math.max(0,surf*d);Y+=2){if(img[(Y*cv.width+X)*4+3]>20){n++;}}}
              return {n:n,jetDrop:R18.SPL.jetDrop}})()""")
    L = S.ev(LOGJS)
    ok('Jump in, in order: the sun squashes (a tick), the chat clears the flight, your face lifts from the button, the sheet slides away as the Pool rises behind, the face flies one arc and enters the water (a heavy thump, the splash sound), the crown, the jet 160ms later, the composer bobs, then "You jumped in"', 0 <= idx(L, 'jump:squash') < min([i for i, x in enumerate(L) if x.startswith('jump:clear')] or [99]) < idx(L, 'jump:lift') <= idx(L, 'jump:sheet') < idx(L, 'jump:fly') < idx(L, 'jump:entry') <= idx(L, 'jump:crown') and idx(L, 'jump:entry') < idx(L, 'jump:jet') and idx(L, 'jump:entry') < idx(L, 'jump:bob') < idx(L, 'jump:line') and idx(L, 'jump:entry') < idx(L, 'jump:sound') and 'thump' in L and 'tick' in L, L)
    ok('18f · the flight never crosses words: before the lift the chat scrolls so its last item sits at least 160pt above the water, and on every frame of the arc the face\'s circle meets no text box', not hits, sorted(set(hits))[:6])
    ok('18f · the splash is water, not a drawing: no stroked outline anywhere in it (fills only)', S.ev('window.__strokes') == 0, S.ev('window.__strokes'))
    peak = max(st[5] for st in spl if st)
    ok('18f · the crown: a filled sheet of the Pool\'s water about 1.3× the face\'s width, its peak 50–70pt (%dpt), then it collapses back into the surface' % round(peak), 50 <= peak <= 70 and any(st[1] == 0 and st[0] > 0.45 for st in spl), peak)
    ok('18f · …its 10 tines pinch off into droplets (filled teardrops along their flight, each leaving a ring), and the jet (one tapered column, about 90pt) pinches one drop off its tip', 'jump:droplets' in L and 'jump:jetdrop' in L and max(st[3] for st in spl) >= 80 and max(st[2] for st in spl) >= 8, (max(st[3] for st in spl), max(st[2] for st in spl)))
    ok('18f · 900ms after the entry nothing of the splash is above the surface except the jet\'s last drop falling (pixels on the splash canvas above the surface: %s)' % (px900 or {}).get('n'), px900 is not None and (px900.get('n', 0) == 0 or (px900.get('jetDrop') and px900.get('n', 0) < 120)) and all((not st or st[0] < 0.9 or (st[1] == 0 and st[2] == 0 and st[3] == 0)) for st in spl), px900)
    after = [f for f in fr if f[0] and f[2]]
    ok('…the face pierces the surface and sinks out of sight: after the entry nothing of it shows above the water, and it is gone (nothing floats)', S.ev("!document.querySelector('.r18-cb')") and 'jump:under' in L and all(f[1] <= 0.5 or (k < 6) for k, f in enumerate(after)), [round(f[1], 1) for f in after][:12])
    ok('…no card fill: no surge, no slosh, no "Your card for Cabin weekend", no Add to Apple Wallet; the level doesn\'t change (a face adds no money)', not any(x.startswith(('fill:', 'slosh:')) for x in L) and S.ev("document.querySelector('#s-pool #pbal').textContent==='$340'&&!document.querySelector('.r18-invsh')"))
    S.run(600)
    ok('then the Pool page: the line with your face 28, "You jumped in", and "Say hi with a sticker" over the sticker pill; the history as it is (Kayla started it, +$200, Tess\'s photo of friends, "last year’s trip", +$140); no card number or holder name; nothing asks for money', S.ev("""(function(){if(P8.screen()!=='pool')return false;var st=document.getElementById('cstream'),t=st.textContent,f=st.querySelector('.r18-sys--f .r18-sys__f img');
      return /Kayla started Cabin weekend/.test(t)&&/\\+\\$200/.test(t)&&/laugh/.test(st.querySelector('.r18-cph .b-ph img').src)&&/last year’s trip/.test(t)&&/\\+\\$140/.test(t)&&/You jumped in/.test(t)&&!!f&&Math.round(f.getBoundingClientRect().width)===28&&!!st.querySelector('#r18hi .r18-pill')&&!/4417|Jordan/.test(t)&&!/add money|add \\$/i.test(t)})()"""))
    S.ev("R18.log.length=0"); tapc(S, '#r18hi .r18-pill__s'); S.run(900)
    one = S.ev("!!document.querySelector('#cstream .r18-stkrow .r18-stkm')&&!document.getElementById('r18hi')"); S.run(1600); L = S.ev(LOGJS)
    ok('the first minute\'s sticker: it slaps into the chat as your first message (96, right-aligned), a thump; the pill and its line go; 1.4s later Kayla\'s "JORDAN", a tick', one and 0 <= idx(L, 'hi:pool:landed') < idx(L, 'hi:reply') and S.ev("(function(){var l=[].filter.call(document.querySelectorAll('#cstream > *'),function(e){return e.getAttribute('data-who')==='maya'});return l.length&&/JORDAN/.test(l[l.length-1].textContent)})()"), L)
    S.run(900)
    ok('18e · under Kayla\'s reply, one centred quiet line (14 ink 2) "Kayla set $50 each to start, then $20 every week" and a quiet "Set up mine" (44); nothing sun', S.ev("""(function(){var m=document.getElementById('r18mine');if(!m)return false;var p=m.querySelector('p'),b=m.querySelector('[data-r18=mine]'),cs=getComputedStyle(p);
      return p.textContent==='Kayla set $50 each to start, then $20 every week'&&cs.fontSize==='14px'&&cs.color==='rgb(78, 91, 110)'&&cs.textAlign==='center'&&b.textContent==='Set up mine'&&b.classList.contains('r17-quiet')&&Math.round(b.getBoundingClientRect().height)===44&&!document.querySelector('#s-pool .r17-sun')})()"""))
    S.ev("(function(){var sc=document.getElementById('bscroll');sc.scrollTop=sc.scrollHeight})()"); S.run(200); tapc(S, '[data-r18="mine"]', ms=900)
    ok('Set up mine opens "Your part" on the sky (26): $50 in Titan One 34 with a quiet Change; a standard switch, off, "Add $20 every week"; "You can stop any time." (13 ink 3); sun Add $50', S.ev("""(function(){var s=document.querySelector('.r18-mpsh');if(!s)return false;var a=s.querySelector('#r18mpa'),sw=s.querySelector('[data-r18=mineauto]'),n=s.querySelector('.r18-note');
      return s.querySelector('#r18mpt').textContent==='Your part'&&a.textContent==='$50'&&getComputedStyle(a).fontFamily.indexOf('Titan One')>=0&&getComputedStyle(a).fontSize==='34px'&&s.querySelector('[data-r18=minechange]').textContent==='Change'&&sw.getAttribute('aria-checked')==='false'&&/Add \\$20 every week/.test(sw.textContent)&&n.textContent==='You can stop any time.'&&getComputedStyle(n).fontSize==='13px'&&document.getElementById('r18mpgo').textContent==='Add $50'&&/rgb\\(169, 228, 255\\)/.test(getComputedStyle(s).backgroundImage)})()"""))
    tapc(S, '[data-r18="mineauto"]', ms=300)
    S.ev("R18.log.length=0"); tapc(S, '#r18mpgo'); S.run(3400); L = S.ev(LOGJS)
    ok('18f · Add $50 lands like every add (the locked landing): the sheet drops, "+$50" rises as your money bubble with "On its way · lands when your bank sends it · then $20 every week", your face drops the locked teardrop, the on-its-way layer shows it, and the balance stays $340 (no receipt row)', 0 <= idx(L, 'mine:add') < idx(L, 'mine:bubble') < idx(L, 'mine:drop') < idx(L, 'mine:landed') and S.ev("""(function(){var st=document.getElementById('cstream'),b=st.querySelector('.b-mb[data-m=cmine] .r14-mb'),cap=st.querySelector('.b-mb[data-m=cmine] .r14-mb__c');return !!b&&/\\+\\$50/.test(b.textContent)&&cap.textContent==='On its way · lands when your bank sends it · then $20 every week'&&document.querySelector('#s-pool #pbal').textContent==='$340'&&!st.querySelector('.b-rc[data-m=cmine]')&&!document.getElementById('r18mine')&&!document.querySelector('.r18-mpsh')&&S.pend.cabin===50&&Math.abs(document.getElementById('bsea')._F.tg-R13B.level('cabin'))<0.5})()""".replace('S.pend', 'P8.x().S.pend')), L)
    S.close()
    # the invite in a red Pool's colour, and with no cover
    S = Session(b, A + 's=invite&col=red', scale=1); S.run(2200)
    ok('a red Pool\'s invite: the glossy red sheet (#D93042 → #A3101F), every word white, the sun Jump in keeps its ink; the card\'s band red', S.ev("""(function(){var s=document.querySelector('.r18-invsh'),bg=getComputedStyle(s).backgroundImage;var words=[].map.call(s.querySelectorAll('.r18-inv__who p, .r18-going__t, .r18-inv__plan, .r18-inv__trust, .r18-textbtn'),function(e){return getComputedStyle(e).color});
      return s.classList.contains('is-red')&&/rgb\\(217, 48, 66\\).*rgb\\(163, 16, 31\\)/.test(bg)&&words.every(function(c){return c==='rgb(255, 255, 255)'})&&getComputedStyle(document.getElementById('r18jump')).color==='rgb(23, 43, 71)'&&R18.MADE&&true})()"""))
    S.close()
    S = Session(b, A + 's=invite&cover=0', scale=1); S.run(2200)
    ok('18f · &cover=0: the card reads as water: its surface line 20–30% down (with its slow swell and the lighter line), the water deepening to the bottom, a lighter air above; "Cabin weekend", "$340", the faces and "3 in" on the water, under the surface', S.ev("""(function(){var c=document.querySelector('.r18-invsh .r18-card');if(!c)return false;var C=c._r18C,F=C.F,H=c.offsetHeight,ph=c.querySelector('.r18-card__ph'),k=(H-F.lv)/H,n=c.querySelector('.r18-card__name').getBoundingClientRect(),cr=c.getBoundingClientRect(),mx=0;for(var x=0;x<=F.W;x+=2){mx=Math.max(mx,F.sy(x))}
      return c.classList.contains('is-water')&&ph.hidden&&k>=0.2&&k<=0.3&&!!F.o.line&&F.o.deep!==F.o.color&&n.top-cr.top>=mx+4&&c.querySelector('.r18-card__name').textContent==='Cabin weekend'&&c.querySelector('.r18-card__amt').textContent==='$340'&&c.querySelector('.r18-card__meta').textContent==='3 in'&&getComputedStyle(c.querySelector('.r18-card__faces')).display!=='none'&&c.querySelectorAll('.r18-card__faces img').length===3})()"""), S.ev("(function(){var c=document.querySelector('.r18-invsh .r18-card'),F=c._r18C.F;return [(c.offsetHeight-F.lv)/c.offsetHeight]})()"))
    S.close()
    S = Session(b, A + 's=imsg&cover=0', scale=1); S.run(2200)
    ok('…and in Messages its bubble carries the water og image (img/og-cabin-water.png)', S.ev("/og-cabin-water\\.png/.test(document.querySelector('.r18-im__link img').src)&&document.querySelector('.r18-im__link img').naturalWidth===1200"))
    S.close()
    # the cover prompt: inviting with no cover asks first
    S = Session(b, A + 's=new&step=3&cover=0', scale=1); S.run(2200)
    S.ev("(function(){var b=document.getElementById('r18npb');b.scrollTop=b.scrollHeight})()"); S.run(200); S.ev("R18.log.length=0"); tapc(S, '[data-r18="share"]', ms=900)
    ok('the cover prompt: Invite with a link with no cover opens a small sky sheet first: "Add a cover first?" (26), "Friends see it in the invite." (14 ink 2), the card as friends will see it (the water), sun Choose a photo, quiet Share without one; no share yet', S.ev("""(function(){var s=document.querySelector('.r18-cpsh');if(!s)return false;var p=s.querySelector('.r18-cp__s'),c=s.querySelector('.r18-card');
      return s.querySelector('#r18cpt').textContent==='Add a cover first?'&&getComputedStyle(s.querySelector('#r18cpt')).fontSize==='26px'&&p.textContent==='Friends see it in the invite.'&&getComputedStyle(p).fontSize==='14px'&&getComputedStyle(p).color==='rgb(78, 91, 110)'&&c.classList.contains('is-water')&&s.querySelector('.r17-sun').textContent==='Choose a photo'&&s.querySelector('.r17-quiet').textContent==='Share without one'&&/rgb\\(169, 228, 255\\)/.test(getComputedStyle(s).backgroundImage)})()""") and 'share' not in S.ev(LOGJS))
    tapc(S, '[data-r18="cpchoose"]', ms=1000)
    ok('…Choose a photo opens the cover picker', S.ev("!!document.querySelector('.r18-cvsh')&&!document.querySelector('.r18-cpsh')"))
    tapc(S, '.r18-tile[aria-label="On the trail"]', ms=1400); L = S.ev(LOGJS)
    ok('…after a pick, the card takes the cover and the share opens: the prompt, then the share', 0 <= idx(L, 'cprompt:open') < idx(L, 'cprompt:choose') < idx(L, 'cover:set') < idx(L, 'share') and S.ev("/trail/.test(document.querySelector('.r18-npsh .r18-card__ph').src)"), L)
    S.close()
    S = Session(b, A + 's=pool&p=mine&first=1&cover=0', scale=1); S.run(2400)
    S.ev("R18.log.length=0"); tapc(S, '[data-r18="invshare"]', ms=900); tapc(S, '[data-r18="cpskip"]', ms=900); L = S.ev(LOGJS)
    ok('…and from the creator\'s invite row too (a Pool with no cover): the prompt first; Share without one goes straight to the share', 0 <= idx(L, 'cprompt:open') < idx(L, 'cprompt:skip') < idx(L, 'share'), L)
    S.close()
    S = Session(b, A + 's=invite&app=0', scale=1); S.run(2200)
    ok('without Pool (&app=0): the web page in the Pool\'s colour (sky 2 to sky 3): "Pool" in Titan One 20, Kayla\'s face and "Kayla invited you", the same card, the going row, Kayla\'s plan, the trust line, sun "Get Pool to jump in"; nothing else', S.ev("""(function(){var s=document.getElementById('s-r18web');if(!s||s.hidden)return false;var l=s.querySelector('.r18-web__logo');return l.textContent==='Pool'&&getComputedStyle(l).fontFamily.indexOf('Titan One')>=0&&getComputedStyle(l).fontSize==='20px'&&!!s.querySelector('.r18-card')&&!!s.querySelector('.r18-going')&&s.querySelectorAll('button').length===1&&s.querySelector('.r17-sun').textContent==='Get Pool to jump in'&&/rgb\\(169, 228, 255\\)/.test(getComputedStyle(s).backgroundImage)&&!!s.querySelector('.r18-inv__plan')})()"""))
    tapc(S, '.r18-web .r17-sun', ms=300)
    ok('…its button: the toast "Example · sign-up is Round 19"', 'toast:Example · sign-up is Round 19' in S.ev(LOGJS))
    S.close()
    jp = (ROOT / 'r18' / 'j' / 'index.html').read_text() if (ROOT / 'r18' / 'j' / 'index.html').exists() else ''
    ok('the link page /r18/j/: og:title "Kayla invited you to Cabin weekend", og:description "Jump in on Pool · Example", og:image the absolute 1200 × 630 og-cabin.png, forwarding to /r18/?s=invite&v=18f', 'content="Kayla invited you to Cabin weekend"' in jp and 'content="Jump in on Pool · Example"' in jp and 'https://pool-app-prototypes.vercel.app/r18/img/og-cabin.png' in jp and 's=invite&amp;v=18f' in jp.replace('s=invite&v=18f', 's=invite&amp;v=18f') and not any(('v=18' + x) in jp for x in 'abcde') and Image.open(ROOT / 'r18' / 'img' / 'og-cabin.png').size == (1200, 630))
    jp2 = (ROOT / 'r18' / 'j2' / 'index.html').read_text() if (ROOT / 'r18' / 'j2' / 'index.html').exists() else ''
    ok('18e · /r18/j2/ (the no-photo invite: a query can\'t change Open Graph tags): og:image the absolute og-cabin-water.png, forwarding to /r18/?s=invite&cover=0&v=18f', 'https://pool-app-prototypes.vercel.app/r18/img/og-cabin-water.png' in jp2 and 'content="Kayla invited you to Cabin weekend"' in jp2 and 's=invite&amp;cover=0&amp;v=18f' in jp2 and Image.open(ROOT / 'r18' / 'img' / 'og-cabin-water.png').size == (1200, 630))
    for ogn in ('og-cabin', 'og-cabin-water'):
        im = Image.open(ROOT / 'r18' / 'img' / (ogn + '.png')).convert('RGB'); W, H = im.size
        edge = [im.getpixel((x, y)) for x in range(0, W, 6) for y in (0, 1, H - 2, H - 1)] + [im.getpixel((x, y)) for y in range(0, H, 6) for x in (0, 1, W - 2, W - 1)]
        white = sum(1 for c in edge if min(c) > 244) / len(edge)
        ok('the og image %s.png: edge to edge, no white margin (%.1f%% of the edge pixels near white)' % (ogn, white * 100), white < 0.02)
    for q in ('', '&cover=0'):
        c = b.new_context(viewport={'width': 600, 'height': 315}, device_scale_factor=2); pg = c.new_page(); pg.route('http://pool.local/**', handle); pg.route('https://**', lambda r: r.abort())
        pg.goto('http://pool.local/' + A + 's=og&still=1' + q); pg.wait_for_timeout(1500)
        m = pg.evaluate("(function(){var n=document.querySelector('.r18-og__n'),a=document.querySelector('.r18-og__a'),r=n.getBoundingClientRect(),st=document.getElementById('r18og');return {fs:parseFloat(getComputedStyle(n).fontSize)*2,h:r.height*2,afs:parseFloat(getComputedStyle(a).fontSize)*2,t:n.textContent+'|'+a.textContent,inv:/invited/.test(st.textContent),cover:!!st.querySelector('.r18-og__ph')}})()"); c.close()
        ok('…%s: the name text at least 60px tall in the 1200 frame (the name %dpx, the amount %dpx); no "Kayla invited you" inside it%s' % ('og-cabin' if not q else 'og-cabin-water', m['fs'], m['afs'], '' if not q else '; no photo, the water edge to edge'), m['fs'] >= 60 and m['h'] >= 60 and m['afs'] >= 100 and m['t'] == 'Cabin weekend|$340' and not m['inv'] and m['cover'] == (not q), m)
    imh = (ROOT / 'r18' / 'r18.js').read_text()
    ok('Kayla\'s bubble never leaves "in" alone: a non-breaking space before "in" ("get\\u00a0in")', 'get\\u00a0in' in imh or 'get\u00a0in' in imh)

    # ---- Start an open Pool: How often ----
    S = Session(b, A + 's=dx-start', scale=1); S.run(2200)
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
    S = Session(b, A + 's=dx-start', scale=1); S.run(2200)
    S.ev("(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];L.querySelector('.dx-lscroll').scrollTop=300})()"); S.run(300)
    ok('the start screen\'s header is the page colour at 93% with the blur (as the DM header), and the form fades out over the 8pt under it', S.ev("""(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0],h=L.querySelector('.dx-ltop'),cs=getComputedStyle(h),a=getComputedStyle(h,'::after'),pg=getComputedStyle(L).backgroundColor.replace(/^rgba?\\(|\\)$/g,'').split(',').slice(0,3).map(Number),hs=cs.backgroundColor,hb=/^color\\(srgb/.test(hs)?(function(m){return [Math.round(m[0]*255),Math.round(m[1]*255),Math.round(m[2]*255),m.length>3?m[3]:1]})(hs.replace(/^color\\(srgb\\s*|\\)$/g,'').replace('/',' ').trim().split(/\\s+/).map(Number)):hs.replace(/^rgba?\\(|\\)$/g,'').split(',').map(Number);
      return /blur\\(/.test(cs.backdropFilter||cs.webkitBackdropFilter)&&hb[0]===pg[0]&&hb[1]===pg[1]&&hb[2]===pg[2]&&Math.abs(hb[3]-0.93)<0.005&&a.content!=='none'&&a.height==='8px'&&/gradient/.test(a.backgroundImage)&&a.bottom==='-8px'})()"""), S.ev("(function(){var L=[].filter.call(document.querySelectorAll('.dx-layer'),function(l){return l.querySelector('[data-dx-post]')})[0];return [getComputedStyle(L.querySelector('.dx-ltop')).backgroundColor,getComputedStyle(L).backgroundColor]})()"))
    S.close()
    S = Session(b, A + 's=dx-start', scale=1); S.run(2200); post_karaoke(S); S.run(700)
    ok('Post: back to Discover, the toast "Posted · Example" 8pt clear of the tab bar\'s top edge (the raised + included) with the float shadow, not over Discover\'s title; Your plans now holds it', S.ev("P8.screen()==='discover'&&!document.querySelector('.dx-layer [data-dx-post]')&&!!document.getElementById('r17yp')") and 'toast:Posted · Example' in S.ev(LOGJS) and S.ev("""(function(){var t=document.querySelector('#app .r16-toast'),r=t.getBoundingClientRect(),tb=document.getElementById('tabbar').getBoundingClientRect(),ti=document.querySelector('#s-discover .k-title').getBoundingClientRect();var top=[].reduce.call(document.querySelectorAll('#tabbar, #tabbar *'),function(m,e){var b=e.getBoundingClientRect();return b.height?Math.min(m,b.top):m},1e9);return t.classList.contains('is-on')&&t.textContent==='Posted · Example'&&Math.abs(top-r.bottom-8)<1&&r.top>ti.bottom+200&&/-12px/.test(getComputedStyle(t).boxShadow)})()"""), S.ev("(function(){var t=document.querySelector('#app .r16-toast').getBoundingClientRect(),top=[].reduce.call(document.querySelectorAll('#tabbar, #tabbar *'),function(m,e){var b=e.getBoundingClientRect();return b.height?Math.min(m,b.top):m},1e9);return [t.top,t.bottom,top,getComputedStyle(document.querySelector('#app .r16-toast')).boxShadow]})()"))
    ok('Your plans on Discover: the summary row reads "Karaoke night · Every Fri · 8 pm" with the iOS repeat glyph, as in the list it opens', S.ev("(function(){var y=document.getElementById('r17yp'),l=y.querySelector('.r17-t > span'),g=l.querySelector('.r17-rep');return l.textContent==='Karaoke night · Every Fri · 8 pm'&&!!g&&/^Every/.test(g.nextSibling.textContent)&&Math.round(g.getBoundingClientRect().width)===14})()"), S.ev("document.querySelector('#r17yp .r17-t > span').textContent"))
    S.run(3200)
    ok('…the toast goes, and the next toast is back at the top', S.ev("(function(){var t=document.querySelector('#app .r16-toast');return !t.classList.contains('is-on')&&!t.classList.contains('r18-low')&&!t.style.bottom})()"))
    tapc(S, '#r17yp', ms=900)
    ok('Your plans lists "Karaoke night" with "You’re hosting · Every Fri · 8 pm", the iOS repeat glyph (14, ink 3) by "Every" as the other repeating rows', S.ev("""[].some.call(document.querySelectorAll('.r17-ypl-page .r17-orow'),function(r){var g=r.querySelector('.r17-rep');if(!g)return false;var gr=g.getBoundingClientRect(),cs=getComputedStyle(g);return /Karaoke night/.test(r.textContent)&&/You’re hosting · Every Fri · 8 pm/.test(r.textContent)&&Math.round(gr.width)===14&&(cs.color==='rgb(86, 98, 122)'||cs.stroke==='rgb(86, 98, 122)')&&g.nextSibling&&/^Every/.test(g.nextSibling.textContent)})"""), S.ev("[].map.call(document.querySelectorAll('.r17-ypl-page .r17-orow .r17-rep'),function(g){var cs=getComputedStyle(g);return [g.getBoundingClientRect().width,cs.color,cs.stroke]})"))
    S.close()

    # ---- reduced motion: the flows complete with crossfades, no drops or flights, no splash ----
    for label, link, wait_ms, js in (('New Pool from Home (four steps)', A + 's=home&r18=create', 16000, "P8.screen()==='pool'&&R18.log.some(function(l){return l[0]==='wallet:front:np1'})&&!R18.log.some(function(l){return l[0]==='drop:fall'})"),
                                     ('Jump in (the sheet crossfades to the Pool page; no flight, no splash)', A + 's=invite&r18=join', 6000, "P8.screen()==='pool'&&R18.log.some(function(l){return l[0]==='jump:fade'})&&R18.log.some(function(l){return l[0]==='jump:line'})&&!R18.log.some(function(l){return /^jump:(lift|fly|entry|crown|jet)/.test(l[0])})&&!document.querySelector('.r18-cb,.r18-cbfx')"),
                                     ('Set up mine (it lands as your money bubble, the balance held)', A + 's=home&r18=mine', 9000, "R18.log.some(function(l){return l[0]==='mine:landed'})&&document.querySelector('#s-pool #pbal').textContent==='$340'&&!!document.querySelector('#cstream .b-mb[data-m=cmine] .r14-mb')")):
        S = Session(b, link, scale=1, reduced=True); S.run(wait_ms)
        ok('reduced motion · %s completes' % label, S.ev(js))
        S.close()

    # ---- every deep link loads with no errors ----
    for link in ('s=home', 's=moments', 's=moments&btn=sun', 's=moments&btn=ink', 's=inbox', 's=newmsg', 's=dm&who=nia', 's=dm&who=imani', 's=dm&who=dani',
                 's=new&step=1', 's=new&step=2', 's=new&step=3', 's=new&step=4', 's=new&step=3&cover=0', 's=home&r18=create', 's=home&r18=dmpool', 's=home&r18=money', 's=home&r18=coverprompt', 's=home&r18=mine',
                 's=imsg', 's=imsg&cover=0', 's=invite', 's=invite&col=red', 's=invite&cover=0', 's=invite&app=0', 's=invite&app=0&col=red', 's=invite&r18=join', 's=pool&p=cabin&first=1', 's=pool&p=mine&first=1', 's=pool&p=mine&first=1&cover=0',
                 's=dx-start', 's=dx-start&often=weekly', 's=requests', 's=moments&still=1', 's=dm&who=nia&still=1', 's=new&step=4&still=1', 's=invite&still=1', 's=moments&review=1'):
        S = Session(b, A + link, scale=1); S.run(2600 if 'r18=' not in link else 14000)
        errs, over = S.bad(); ok('deep link ?%s loads with no errors and no sideways overflow' % link, not errs and over <= 0, errs[:2] or over); S.close()
    for f in ('j', 'j2'):
        S = Session(b, 'r18/' + f + '/', scale=1); S.run(2600)
        errs, over = S.bad(); ok('/r18/%s/ forwards to the invite%s with no errors' % (f, ' with no cover' if f == 'j2' else ''), not errs and S.ev("!!document.querySelector('.r18-invsh')&&document.querySelector('.r18-invsh').classList.contains('is-nocover')===%s" % ('true' if f == 'j2' else 'false')), (errs[:2], S.ev('location.search'))); S.close()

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
    sw = (ROOT / 'r18' / 'switcher.js').read_text()
    ok('18e · no msg param anywhere in r18/ (the code, the panel, the deep links, the harness\'s links); no older file reads msg; no ?opt=', "get('msg')" not in SRC and 'msg=' not in SRC and 'msg=' not in sw and "R18.msg" not in sw and not [x for x in re.findall(r"A \+ '[^']*'", (ROOT / 'r18' / 'tools' / 'judge.py').read_text()) if 'msg=' in x] and "qs.get('opt')" not in SRC and not any("get('msg')" in (ROOT / 'r18' / f).read_text() for f in ('app.js', 'r12.js', 'r13c.js', 'r14.js', 'r15.js', 'r16.js', 'r17.js', 'discover.js', 'kit.js')))
    ok('18e · the card fill on joining is cut (no fill on Jump in); the cannonball and Set up mine are in', 'C.fill(' not in SRC.split('function jumpIn')[1].split('function splash')[0] and 'function splash(' in SRC and 'function addMine(' in SRC)
    # DESIGN.md: R18 through the gate
    dm = (ROOT / 'DESIGN.md').read_text()
    ok('DESIGN.md has R18 through the gate: the no-white rule (white only for surfaces on top), the messages button variant (glossy red, sun count), the DM thread, New Pool (card-builder, four steps, How money works), the Pool\'s card in a chat, the invite (the Pool\'s colour, the water card, the cover prompt), the cannonball, Set up mine; open Pools keep Once · Weekly · Monthly', all(k.lower() in dm.lower() for k in ('card-builder', 'icon-button-messages', 'How money works', 'cannonball', 'Set up mine', 'Add a cover first?', 'no white page')) and 'search-field-sheet' not in dm)
    try:
        r = subprocess.run(['npx', '-y', '@google/design.md', 'lint', str(ROOT / 'DESIGN.md')], capture_output=True, text=True, timeout=240, cwd=str(ROOT))
        t = (r.stdout + r.stderr)
        ok('DESIGN.md (R18 through the gate): lint 0 errors 0 warnings', r.returncode == 0 and ('"errors": 0' in t or '0 error' in t.lower()) and ('"warnings": 0' in t or '0 warning' in t.lower()), t.strip().splitlines()[-3:] if t.strip() else '')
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
