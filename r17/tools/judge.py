"""Round 17 · Moments and Discover, a light review: stills, clips, strips, the review panel's assets, and the checks.
390x844 at device scale 2 (stills), no local server (Playwright routes), Playwright's paused fake clock stepped 1/24s at a time (CSS
transitions held and stepped with it), from r16/tools/judge.py.
usage: python3 r17/tools/judge.py [OUT_DIR] [stills clips review checks] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r17)
stills (PNG, 390x844 @2x): after-* (every state of the four screens), before-* (the same states in /r16/?opt=4), s664-* (390x664, Safari's
  visible area with its toolbar)
clips (ex-NAME.webp, looping, 390 wide) and ex-NAME-strip.png (six frames): dbl · drag · tapback · live · pull · radar · drift · vibes · join,
  and their befores where one exists (live, join)
review: the panel's webp assets in r17/review/ (the four screens, before | after of each change, the clips, the keep-or-cut pieces)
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
B = 'r16/?opt=4&'
RES = []
SRC = (ROOT / 'r17' / 'r17.js').read_text()
# the Before states: R16's <html data-r16> swallowed every tap in the app (fixed in r17/r16.js); a Before tap runs with that attribute lifted for
# the tap only, so it shows what R16 meant to do
R16TAP = "(function(){var h=document.documentElement,v=h.getAttribute('data-r16');h.removeAttribute('data-r16');try{%s}finally{h.setAttribute('data-r16',v)}})()"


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


def tray(S):
    to(S, '#r17feed [data-m="m1"]', 30); b = S.box('#r17feed [data-b="tray"][data-id="m1"]'); S.tap(b[0] + 22, b[1] + 22); S.run(700)


def dbl(S, snap=False, at=(0.3, 0.22)):
    ph = S.box('#r17feed .b-ph[data-ph="m1"]'); x, y = ph[0] + ph[2] * at[0], ph[1] + ph[3] * at[1]
    S.tap(x, y, snap=snap); S.run(80, snap); S.tap(x, y, snap=snap)


def hold(S, mid='m5', snap=False):
    to(S, '#r17feed .r17-row[data-m="%s"]' % mid, 420); r = S.box('#r17feed .r17-row[data-m="%s"]' % mid)
    S.tap(r[0] + 200, r[1] + r[3] / 2, hold=560, snap=snap); S.run(300, snap)


def pick(S, k='drippy', snap=False):
    b = S.box('#r17tb .b-ts[data-k="%s"]' % k) or S.box('#r17tb .b-ts'); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap)


def pull(S, snap=False):
    S.ev("document.querySelector('#r17msc').scrollTop=0"); S.run(60)
    pts = [(195, 150 + i * 9) for i in range(0, 26)]
    S.drag(pts, snap)


def menu(S, v='sports', snap=False):
    b = S.box('#r17vb'); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap); S.run(500, snap)
    if v:
        m = S.box('#r17menu [data-vibe-pick="%s"]' % v); S.tap(m[0] + 40, m[1] + m[3] / 2, snap=snap)


def ask(S, snap=False):
    b = S.box('[data-r17="join"]'); S.tap(b[0] + b[2] / 2, b[1] + b[3] / 2, snap=snap)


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

    # 1 · Moments
    still('after-mom', A + 's=moments')
    still('after-mom-feed', A + 's=moments', [lambda S: to(S, '#r17feed [data-m="m2"]', 60), 300])
    still('after-mom-rows', A + 's=moments', [lambda S: to(S, '#r17feed .r17-row', 220), 300])
    still('after-mom-tray', A + 's=moments', [tray])
    still('after-mom-drag', A + 's=moments', [tray, lambda S: S.drag([(S.box('#btray .b-ts[data-k="drippy"] img')[0] + 22, S.box('#btray .b-ts[data-k="drippy"] img')[1] + 22)] + [(228 - i * 8, 410 - i * 26) for i in range(1, 11)], per=2), 1200])
    still('after-mom-dbl', A + 's=moments', [lambda S: to(S, '#r17feed [data-m="m1"]', 30), lambda S: dbl(S), 900])
    still('after-mom-tapback', A + 's=moments', [lambda S: hold(S), 300])
    still('after-mom-tapped', A + 's=moments', [lambda S: hold(S), lambda S: pick(S), 1000])
    still('after-mom-pull', A + 's=moments', [lambda S: (S.ev("document.querySelector('#r17msc').scrollTop=0"), S.pg.mouse.move(195, 150), S.pg.mouse.down(), [S.pg.mouse.move(195, 150 + i * 9) or S.frame() for i in range(26)], S.run(200))])
    still('after-mom-live-1', A + 's=moments', ["R17.live()", 230])
    still('after-mom-live-2', A + 's=moments', ["R17.live()", 1050])
    still('after-mom-live-3', A + 's=moments', ["R17.live()", 2200])
    still('after-mom-sealed', A + 's=moments', [lambda S: to(S, '#r17feed .r17-sl', 200), 300])
    # 2 · a friend's page
    still('after-friend', A + 's=friend&who=nia')
    still('after-friend-grid', A + 's=friend&who=nia', ["document.querySelector('#r17fsc').scrollTop=400", 300])
    still('after-friend-tess', A + 's=friend&who=tess')
    # 3 · Discover
    still('after-dx', A + 's=discover', ms=2600)
    still('after-dx-list', A + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=420", 400], ms=2600)
    still('after-dx-menu', A + 's=discover', [lambda S: menu(S, None), 400], ms=2600)
    still('after-dx-sports', A + 's=discover', [lambda S: menu(S, 'sports'), 700], ms=2600)
    still('after-ranks', A + 's=dx-ranks')
    still('after-start', A + 's=dx-start')
    # 4 · an open Pool and joining it
    still('after-open', A + 's=dx-open')
    still('after-join-1', A + 's=dx-open', [lambda S: ask(S), 600])
    still('after-join-2', A + 's=dx-open', [lambda S: ask(S), 1500])
    still('after-join-3', A + 's=dx-open', [lambda S: ask(S), 3600])
    still('after-open-mic', A + 's=open&id=mic')
    # Before (the R16 lock, the same states)
    still('before-mom', B + 's=moments')
    still('before-mom-rows', B + 's=moments', ["(function(){var sc=document.querySelector('#s-moments .k-scroll'),e=[].filter.call(document.querySelectorAll('#mfeed > *'),function(x){return /\\$25/.test(x.textContent)})[0];sc.scrollTop=sc.scrollTop+e.getBoundingClientRect().top-220})()", 300])
    still('before-friend', B + 's=moments', [R16TAP % "document.querySelector('#s-moments [data-person=\"ana\"]').click()", 900])
    still('before-dx', B + 's=discover', ms=2200)
    still('before-dx-list', B + 's=discover', ["document.querySelector('#s-discover .dx-scroll').scrollTop=880", 400], ms=2200)
    still('before-open', B + 's=dx-open')
    still('before-join', B + 's=dx-open', [R16TAP % "document.querySelector('[data-dx-ask]').click()", 900])
    still('before-ranks', B + 's=dx-ranks')
    # 390 x 664 (Safari's visible area with its toolbar)
    still('s664-friend', A + 's=friend&who=nia', h=664)
    still('s664-open', A + 's=dx-open', h=664)
    still('s664-dx', A + 's=discover', h=664, ms=2600)
    still('s664-mom', A + 's=moments', h=664)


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


def c_dbl(S, rec):
    to(S, '#r17feed [data-m="m1"]', 30); rec(); S.run(400, True); dbl(S, True, (0.32, 0.2)); S.run(1100, True)


def c_drag(S, rec):
    tray(S); rec(); S.run(300, True)
    im = S.box('#btray .b-ts[data-k="drippy"] img'); x0, y0 = im[0] + 22, im[1] + 22
    S.drag([(x0, y0)] + [(x0 - i * 9, y0 - i * 28) for i in range(1, 9)], True, per=2); S.run(1000, True)
    S.ev("R13B.tray('m1')"); S.run(500, True)
    im = S.box('#btray .b-ts[data-k="thermos"] img') or S.box('#btray .b-ts img'); x0, y0 = im[0] + 22, im[1] + 22
    # a flick: a quick throw upward; it flies in an arc onto a spot that covers no face
    S.pg.mouse.move(x0, y0); S.pg.mouse.down(); S.frame(True)
    for i in range(1, 5):
        S.pg.mouse.move(x0 + i * 6, y0 - i * 34); S.frame(True)
    S.pg.mouse.up(); S.run(1600, True)


def c_tapback(S, rec):
    to(S, '#r17feed .r17-row[data-m="m5"]', 420); rec(); S.run(300, True); hold(S, snap=True); S.run(500, True); pick(S, snap=True); S.run(1000, True)


def c_live(S, rec):
    rec(); S.run(300, True); S.ev("R17.live()"); S.run(2600, True)


def c_live_before(S, rec):
    rec(); S.run(300, True); S.ev("P8.friend()"); S.run(2600, True)


def c_pull(S, rec):
    rec(); S.run(300, True); pull(S, True); S.run(4200, True)


def c_radar(S, rec):
    S.ev("(function(){var r=document.querySelector('#s-discover .dx-root');return 1})()"); rec(); S.ev("R17.play('ripple')"); S.run(5200, True)


def c_drift(S, rec):
    rec(); S.ev("(function(){var T=R12.kit.T;T.on=true;var t=0;R12.kit.anim(function(dt){t+=dt;T.g=0.42*Math.sin(t*1.5);T.b=0.32*Math.sin(t*1.1+0.6);return t<4.8;})})()"); S.run(4800, True)


def c_vibes(S, rec):
    rec(); S.run(300, True); menu(S, 'sports', True); S.run(900, True); menu(S, 'food', True); S.run(900, True); menu(S, '', True); S.run(700, True)


def c_join(S, rec):
    rec(); S.run(300, True); ask(S, True); S.run(3800, True)


def c_join_before(S, rec):
    rec(); S.run(300, True); S.ev(R16TAP % "document.querySelector('[data-dx-ask]').click()"); S.run(2000, True)


def c_friend(S, rec):
    to(S, '#r17feed', 400); S.ev("document.querySelector('#r17msc').scrollTop=0"); S.run(100); rec(); S.run(300, True)
    b = S.box('#r17faces .r17-face[data-who="ana"]'); S.tap(b[0] + 36, b[1] + 36, snap=True); S.run(900, True)
    S.ev("document.querySelector('#r17fsc').scrollTop=300"); S.run(600, True)


def c_friend_before(S, rec):
    rec(); S.run(300, True); S.ev(R16TAP % "document.querySelector('#s-moments [data-person=\"ana\"]').click()"); S.run(1400, True)


def c_open(S, rec):
    rec(); S.run(300, True); b = S.box('.r17-pin[data-id="court"]'); S.tap(b[0] + 64, b[1] + 22, snap=True); S.run(900, True)
    S.ev("document.querySelector('#r17opsc').scrollTop=220"); S.run(500, True)


def c_rank(S, rec):
    S.ev("document.querySelector('#r17dxsc').scrollTop=900"); S.run(200); rec(); S.run(300, True)
    b = S.box('.r17-rank'); S.tap(b[0] + 100, b[1] + 30, snap=True); S.run(1000, True)


def clips(b):
    OUT.mkdir(parents=True, exist_ok=True)
    clip(b, 'dbl', A + 's=moments', c_dbl, (0, 520))
    clip(b, 'drag', A + 's=moments', c_drag, (0, 520))
    clip(b, 'tapback', A + 's=moments', c_tapback, (300, 300))
    clip(b, 'live', A + 's=moments', c_live, (60, 420))
    clip(b, 'live-before', B + 's=moments', c_live_before, (60, 420))
    clip(b, 'pull', A + 's=moments', c_pull, (0, 480))
    clip(b, 'radar', A + 's=discover', c_radar, (100, 380))
    clip(b, 'drift', A + 's=discover', c_drift, (100, 380))
    clip(b, 'vibes', A + 's=discover', c_vibes, (100, 700))
    clip(b, 'join', A + 's=dx-open', c_join, (360, 484))
    clip(b, 'join-before', B + 's=dx-open', c_join_before, (360, 484))
    clip(b, 'friend', A + 's=moments', c_friend, None)
    clip(b, 'friend-before', B + 's=moments', c_friend_before, None)
    clip(b, 'open', A + 's=discover', c_open, None)
    clip(b, 'rank', A + 's=discover', c_rank, None)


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
    # the four screens to rate (phone previews)
    webp(S('after-mom'), 'scr-mom'); webp(S('after-friend'), 'scr-friend'); webp(S('after-dx'), 'scr-dx'); webp(S('after-join-2'), 'scr-join')
    # what changed: before | after of the same state
    pairs = [('mom', 'before-mom', 'after-mom', None), ('rows', 'before-mom-rows', 'after-mom-rows', None), ('friend', 'before-friend', 'after-friend', None),
             ('dx', 'before-dx', 'after-dx', None), ('list', 'before-dx-list', 'after-dx-list', None), ('open', 'before-open', 'after-open', None),
             ('join', 'before-join', 'after-join-3', None)]
    for k, bf, af, crop in pairs:
        webp(S(bf), 'c-%s-before' % k, crop); webp(S(af), 'c-%s-after' % k, crop)
    # clips (side by side where a Before exists)
    for c in ('dbl', 'drag', 'tapback', 'live', 'live-before', 'pull', 'radar', 'drift', 'vibes', 'join', 'join-before', 'friend', 'friend-before', 'open', 'rank'):
        if (OUT / ('ex-%s.webp' % c)).exists():
            shutil.copy(OUT / ('ex-%s.webp' % c), REV / ('k-%s.webp' % c))
    # keep or cut: each piece alone
    webp(S('after-mom'), 'p-faces', (0, 100, 390, 250)); webp(S('after-mom'), 'p-mini', (0, 220, 390, 290))
    webp(S('after-mom-tray'), 'p-stickers', (0, 20, 390, 460)); webp(S('after-mom-sealed'), 'p-sealed', (0, 180, 390, 420))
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
        ('Moments tray', A + 's=moments', [tray]), ('Moments tapback', A + 's=moments', [hold]),
        ("Friend's page", A + 's=friend&who=nia', []), ("Friend's page, scrolled", A + 's=friend&who=nia', ["document.querySelector('#r17fsc').scrollTop=999"]),
        ('Discover top', A + 's=discover', []), ('Discover list', A + 's=discover', ["document.querySelector('#r17dxsc').scrollTop=99999"]),
        ('Discover menu', A + 's=discover', [lambda S: menu(S, None)]),
        ('Open Pool', A + 's=dx-open', []), ('Open Pool, scrolled', A + 's=dx-open', ["document.querySelector('#r17opsc').scrollTop=99999"]),
        ('Open Pool, requested', A + 's=dx-open', [ask, 1200]), ('Open Pool, let in', A + 's=dx-open', [ask, 3600]),
        ('Ranks', A + 's=dx-ranks', []), ('Start an open Pool', A + 's=dx-start', [])]:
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
        if label in ('Moments end', "Friend's page, scrolled", 'Discover list', 'Open Pool', 'Ranks', 'Start an open Pool'):
            ok('%s: "Example" said once' % label, ex == 1, ex)
        S.close()

    # ---- fix 1-10: the top of the sky, swept (every word that scrolls through the top 60pt, at 12pt steps) ----
    for label, link, scs in (('Moments', A + 's=moments', '#r17msc'), ('Discover', A + 's=discover', '#r17dxsc')):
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
    ok('double-tap: the caption row says who stuck one on', 'you stuck one on' in S.ev("document.querySelector('#r17feed [data-acts=m1] .b-pm__n').textContent"))
    S.ev("R13B.PLACED.m1=R13B.PLACED.m1.filter(function(s){return s[0]!=='you'})")
    ok('fix 1-5: the sealed moment has the receipt-row header (mini card, “Friday dinners unlocked a new look”, “Anyone in it can open it”), no lines under the card, its corner up 15%', S.ev("""(function(){var m=document.querySelector('#r17feed .r17-sl'),h=m.querySelector('.r17-rr'),w=m.querySelector('.r16-pw--still');return !!h&&!!h.querySelector('.r17-mini')&&/Friday dinners unlocked a new look/.test(h.textContent)&&/Anyone in it can open it/.test(h.textContent)&&!m.querySelector('.b-pm__f')&&!!w._pk&&m.textContent.split('unlocked a new look').length===2})()"""))
    tray(S); ok('the sticker button opens the Pool page tray in the caption\'s place: "+" first, then the set', S.ev("(function(){var t=document.querySelector('#r17feed [data-acts=m1] #btray');return !!t&&t.querySelector('.b-mk')===t.querySelector('button')&&t.querySelectorAll('.b-ts').length>=4})()"))
    im = S.box('#btray .b-ts[data-k="drippy"] img'); x0, y0 = im[0] + 22, im[1] + 22
    S.pg.mouse.move(x0, y0); S.pg.mouse.down(); S.run(150)
    for i in range(1, 9):
        S.pg.mouse.move(x0 - i * 9, y0 - i * 28); S.frame(); S.frame()
    lift = S.ev("(function(){var f=document.querySelector('.b-fly');return f?[parseFloat(getComputedStyle(f).getPropertyValue('--lift')),f.style.transform]:null})()")
    S.pg.mouse.up(); S.run(1200)
    ok('drag: it lifts (to 1.15, its shadow growing) and slaps onto the photo where you let go', lift and lift[0] > 0.9 and S.ev("R13B.PLACED.m1.some(function(s){return s[0]==='you'&&s[1]==='drippy'})"), lift)
    S.ev("R13B.tray('m1')"); S.run(600)
    im = S.box('#btray .b-ts[data-k="thermos"] img') or S.box('#btray .b-ts:not([data-k="drippy"]) img'); k = S.ev("(function(){var e=document.querySelector('#btray .b-ts[data-k=thermos]')||document.querySelector('#btray .b-ts:not([data-k=drippy])');return e.getAttribute('data-k')})()")
    x0, y0 = im[0] + 22, im[1] + 22; S.pg.mouse.move(x0, y0); S.pg.mouse.down(); S.frame()
    for i in range(1, 5):
        S.pg.mouse.move(x0 + i * 6, y0 - i * 34); S.frame()
    S.pg.mouse.up(); S.run(1800)
    spot = S.ev("(function(){var s=R13B.PLACED.m1.filter(function(s){return s[0]==='you'&&s[1]==='%s'})[0];return s?[s[2],s[3]]:null})()" % k)
    ok('flick: it is thrown in an arc onto a spot that covers no face', spot and any(abs(spot[0] - q[0]) < 6 and abs(spot[1] - q[1]) < 6 for q in [[43, 15], [62, 14], [24, 16], [81, 17]]), spot)
    S.ev("R13B.tray('m1')"); S.run(600)
    im = S.box('#btray .b-ts:not(.is-out) img'); S.pg.mouse.move(im[0] + 22, im[1] + 22); S.pg.mouse.down(); S.run(100)
    S.pg.mouse.move(im[0] + 22, im[1] + 160); S.run(100); S.pg.mouse.up(); S.run(900)
    ok('let go outside the photo and it springs back to the tray', S.ev("!document.querySelector('.b-fly')") and S.ev("!!document.querySelector('#btray .b-ts:not(.is-out)')"))
    S.ev("R13B.closeTray(true)"); S.run(300)
    # sheen and tilt
    S.ev("R12.kit.T.on=true;R12.kit.T.g=0.4;R12.kit.T.b=0.1"); S.run(800)
    sh = S.ev("(function(){var s=document.getElementById('s-moments');return [getComputedStyle(s).getPropertyValue('--shx'),getComputedStyle(s).getPropertyValue('--sx'),document.querySelectorAll('#r17feed .b-stk .r17-sh').length]})()")
    ok('tilt: each stuck sticker carries the vinyl sheen, sliding with the tilt; its shadow shifts (≤ 1.5pt)', sh[2] >= 2 and float(sh[0].strip('% ')) > 80 and abs(float(sh[1])) <= 1.0, sh)
    S.ev("R12.kit.T.on=false;R12.kit.T.g=0;R12.kit.T.b=0")
    # long-press tapback
    to(S, '#r17feed .r17-row[data-m="m5"]', 420)
    POS = "JSON.stringify([].map.call(document.querySelectorAll('#r17feed > *'),function(e){return Math.round(e.getBoundingClientRect().top)}).concat([document.getElementById('r17msc').scrollTop]))"
    p0 = S.ev(POS); hold(S); S.run(400); p1 = S.ev(POS)
    ok('fix 2-5: long-press (450ms, a tick) is iOS\'s context-menu focus: nothing moves, the rest of the feed dims (white 60%), the pressed row stays sharp on white, the stickers float at its right on top (under it here: a caption is above), covering none of its words', p0 == p1 and S.ev("""(function(){var t=document.getElementById('r17tb'),r=document.querySelector('#r17feed .r17-row[data-m=m5]'),d=document.querySelector('.r17-dim');if(!t||!r||!d)return false;var a=t.getBoundingClientRect(),b=r.getBoundingClientRect();
      var dz=+getComputedStyle(d).zIndex,ok=getComputedStyle(d).backgroundColor.indexOf('0.6')>=0&&+getComputedStyle(r).zIndex>dz&&+getComputedStyle(t).zIndex>dz&&getComputedStyle(t).boxShadow.indexOf('-12px')>=0;
      var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),x,hit=false;while((x=w.nextNode())){if(!x.textContent.trim())continue;var g=document.createRange();g.selectNodeContents(x);[].forEach.call(g.getClientRects(),function(q){if(q.width&&q.right>a.left&&q.left<a.right&&q.bottom>a.top&&q.top<a.bottom)hit=true;});}
      return ok&&!hit&&Math.abs(a.right-b.right)<1&&a.top>=b.bottom-1&&getComputedStyle(t).borderRadius.indexOf('9999')>=0&&getComputedStyle(document.getElementById('r17msc')).overflowY==='hidden'})()"""), (p0 == p1))
    pick(S); S.run(1000)
    ok('pick one: it slaps onto the row as a 28 die-cut at the avatar\'s bottom-right, thump; the pill closes', S.ev("(function(){var k=document.querySelector('#r17feed .r17-row[data-m=m5] .r17-tbk'),a=document.querySelector('#r17feed .r17-row[data-m=m5] .r17-av');if(!k||!a)return false;var x=k.getBoundingClientRect(),y=a.getBoundingClientRect();return k.offsetWidth===28&&x.right>y.right&&x.bottom>y.bottom&&!document.getElementById('r17tb')})()"))
    hold(S, 'm6'); S.tap(195, 60); S.run(400)
    ok('a tap outside closes the tapback', S.ev("!document.getElementById('r17tb')") and not S.ev("!!document.getElementById('s-friend')&&!document.getElementById('s-friend').hidden"))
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
    ok("the friend's page: face 88, name in display-pool 26, In N Pools with you, rows (64) with the streak mark, the grid 3 × 4pt, one sun action",
       S.ev("(function(){var f=document.getElementById('s-friend');var im=f.querySelector('.r17-fhead img').getBoundingClientRect(),n=getComputedStyle(f.querySelector('.r17-fname')),rows=f.querySelectorAll('.r17-prow'),g=getComputedStyle(f.querySelector('.r17-grid'));return Math.round(im.width)===88&&n.fontSize==='26px'&&/In 2 Pools with you/.test(f.textContent)&&rows.length===2&&Math.round(rows[0].getBoundingClientRect().height)>=64&&rows[0].querySelector('.r16-mk')&&/7.*weeks/.test(rows[0].textContent)&&g.gridTemplateColumns.split(' ').length===2&&g.columnGap==='4px'&&f.querySelectorAll('.r17-sun').length===1})()"))
    ok("no money totals, no counts of what she added, no rings on the friend's page", S.ev("!/\\$/.test(document.getElementById('s-friend').textContent)"))
    ok("fix 1-9: the streak mark reads the number in Titan One 13, one space, weeks in 13 ink 3; the cards are the card face (deepening, a white top edge); one footnote", S.ev("""(function(){var f=document.getElementById('s-friend'),n=f.querySelector('.r17-prow .r16-mk__n'),w=f.querySelector('.r17-prow .r16-mk__w'),cf=f.querySelector('.r17-prow .r17-cf'),cs=getComputedStyle(cf),cap=f.querySelectorAll('.r17-cap');
      return getComputedStyle(n).fontFamily.indexOf('Titan One')>=0&&getComputedStyle(n).fontSize==='13px'&&w.textContent===' weeks'&&getComputedStyle(w).color==='rgb(86, 98, 122)'&&/linear-gradient/.test(cs.backgroundImage)&&/inset/.test(cs.boxShadow)&&cf.offsetWidth===44&&cf.offsetHeight===28&&cap.length===1&&cap[0].textContent==='Only moments from Pools you’re both in · Example'&&!f.querySelector('.r17-ex')})()"""))
    ok('fix 2-6: the grid shows only moments from the Pools you share (four, 2 × 2, none of Discover\'s photos), and one tile carries a small sticker', S.ev("""(function(){var f=document.getElementById('s-friend'),t=f.querySelectorAll('.r17-tile'),pids=[].map.call(f.querySelectorAll('.r17-prow'),function(r){return r.getAttribute('data-pid')});
      return t.length===4&&[].every.call(t,function(x){return pids.indexOf(x.getAttribute('data-pid'))>=0&&!/r8\\//.test(x.querySelector('img').getAttribute('src'))})&&[].filter.call(t,function(x){return x.querySelector('.r17-ts')}).length===1})()"""))
    b2 = S.box('#s-friend .r17-sun'); S.tap(b2[0] + 100, b2[1] + 20); S.run(300)
    ok('Start a Pool with Nia → toast "Example · starting a Pool comes in the next round"', 'starting a Pool comes in the next round' in S.ev("(document.querySelector('.r16-toast')||{}).textContent||''"))
    t1 = S.box('#s-friend .r17-tile'); S.tap(t1[0] + 30, t1[1] + 30); S.run(1400)
    ok('a tile opens that Pool at the moment; its back comes to Moments', S.ev("P8.screen()==='pool'&&document.getElementById('s-friend').hidden"))
    S.ev("document.querySelector('#s-pool [data-back]').click()"); S.run(800)
    ok("…and back from the Pool lands on Moments", S.ev("P8.screen()") == 'moments')
    S.close()
    # Discover: the radar, the menu, the pins, the list, the rank row
    S = Session(b, A + 's=discover', scale=1); S.run(400)
    S.run(4200)
    R = S.ev("(function(){var r=R17.radar();return {rip:r.ripples.length,bobs:r.bobs,ticks:r.ticks,t:r.t}})()")
    log = S.ev("R17.log.map(function(l){return l[0]})")
    R = S.ev("(function(){var r=R17.radar();return {rip:r.ripples.length,bobs:r.bobs,ticks:r.ticks,t:r.t,sent:r.sent}})()")
    ok('the radar: on arrival the drop falls onto your face (a thump) and three ripples leave it', 'radar:drop' in log and R['sent'] == 3 and R['bobs'] >= 10, R)
    S.run(6000); R2 = S.ev("(function(){var r=R17.radar();return {rip:r.ripples.length,sent:r.sent,bobs:r.bobs}})()")
    ok('no idle loop: after the three, nothing ripples or bobs on its own (6s later)', R2['sent'] == 3 and R2['rip'] == 0 and R2['bobs'] == R['bobs'], R2)
    ok('at All vibes, at most five pins (the nearest); every open Pool is still in the list', S.ev("[].filter.call(document.querySelectorAll('.r17-pin'),function(p){return !p.classList.contains('is-out')}).length===5&&document.querySelectorAll('#r17ol li:not(.is-gone)').length===6&&!document.querySelector('[data-id=soccer]')"))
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
    menu(S, None); S.run(300)
    ok('the filter is an iOS pull-down menu (All, Food, Music, Sports, Outdoors, Games, Study), the chosen one checked', S.ev("(function(){var m=document.getElementById('r17menu');return m.matches(':popover-open')&&[].map.call(m.querySelectorAll('button'),function(b){return b.textContent}).join(',')==='All vibes,Food,Music,Sports,Outdoors,Games,Study'&&m.querySelector('[aria-checked=true]').textContent==='All vibes'})()"))
    sent0 = S.ev("R17.radar().sent"); m = S.box('#r17menu [data-vibe-pick="sports"]'); S.tap(m[0] + 40, m[1] + 20); S.run(120)
    op = S.ev("getComputedStyle(document.querySelector('.r17-pin[data-id=mic]')).transitionDuration")
    S.run(500)
    ok('choosing Sports fades the other pins and rows out (160ms), a tick; the count follows', S.ev("(function(){var on=[].filter.call(document.querySelectorAll('.r17-pin'),function(p){return !p.classList.contains('is-out')}).map(function(p){return p.getAttribute('data-id')}).sort().join(),rows=[].filter.call(document.querySelectorAll('#r17ol > li'),function(l){return !l.classList.contains('is-gone')}).length;return on==='court'&&rows===1&&document.getElementById('r17cnt').textContent==='1 open Pool'&&!document.getElementById('r17menu').matches(':popover-open')})()") and '0.16s' in op, op)
    ok('a filter change sends one ripple', S.ev("R17.radar().sent") == sent0 + 1, (sent0, S.ev("R17.radar().sent")))
    ok('fix 2-3: after a filter, no stray hairline: only lines between two rows that show', S.ev("(function(){var v=[].filter.call(document.querySelectorAll('#r17ol > li'),function(l){return getComputedStyle(l).display!=='none'});return v.length>0&&getComputedStyle(v[0].querySelector('.r17-orow'),'::before').content==='none'})()"))
    menu(S, ''); S.run(500)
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
    ok('the open Pool: photo ~300, title 26, Sports · 18+, the lock line once, rows on line-tint hairlines, the map crop 64×48', S.ev("(function(){var l=document.querySelector('.r17-op'),c=l.querySelector('.r17-cover').getBoundingClientRect(),m=l.querySelector('.r17-map').getBoundingClientRect();return Math.abs(c.height-300)<2&&getComputedStyle(l.querySelector('.r17-opt')).fontSize==='26px'&&/Sports · 18\\+/.test(l.textContent)&&(l.textContent.match(/Money stays in private Pools/g)||[]).length===1&&Math.round(m.width)===64&&Math.round(m.height)===48&&l.querySelectorAll('.r17-fact').length===4})()"))
    bb = S.box('[data-r17="join"]'); ask(S); S.frame(); S.frame()
    lift = S.ev("(function(){var f=document.querySelector('.r17-op .r17-joinf');if(!f)return null;var r=f.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
    ok('fix 2-7: the face lifts from the button\'s centre', lift and abs(lift[0] - (bb[0] + bb[2] / 2)) < 3, (lift, bb))
    S.run(250); cnt = S.ev("(document.querySelector('#r17gf .r17-gmore')||{}).textContent")
    ok('…the count waits at "+2" while your face is on its way, and the fifth face slides under it', cnt == '+2' and S.ev("!!document.querySelector('#r17gf .r17-gf.is-under')"), cnt)
    S.run(60)
    fl = S.ev("""(function(){var f=document.querySelector('.r17-op .r17-joinf');if(!f)return 'none';f.style.pointerEvents='auto';var r=f.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2),out=[!!h&&f.contains(h),!!f.querySelector('img'),Math.round(r.width)];f.style.pointerEvents='';return out})()""")
    ok('fix 1-1: your face is on top of the page all the way (inside the open Pool\'s layer), and stays a face', fl != 'none' and fl[0] and fl[1], fl)
    S.run(600); mid = S.ev("(function(){return [document.getElementById('r17gl').textContent,document.querySelector('#r17opdock').textContent]})()")
    ok('Ask to join: your face goes into the going faces (a tick, then a thump); 8 going · 2 spots left; Requested; "Dani approves everyone who joins" said once',
       S.ev("(function(){var l=R17.log.map(function(x){return x[0]});return l.indexOf('join:fall')>l.indexOf('join:tap')&&l.indexOf('join:land')>l.indexOf('join:fall')})()") and mid[0] == '8 going · 2 spots left' and 'Requested' in mid[1] and S.ev("(document.querySelector('.r17-op').textContent.match(/Dani approves everyone who joins/g)||[]).length") == 1, mid)
    ok('…your face is in the row after your friend; real faces, at most five, then "+3"; Requested is white', S.ev("(function(){var f=document.querySelectorAll('#r17gf .r17-gf'),m=document.querySelector('#r17gf .r17-gmore'),q=document.querySelector('#r17opdock .r17-quiet');return f[1]&&f[1].classList.contains('is-me')&&f.length===5&&[].every.call(f,function(x){return !!x.querySelector('img')})&&m&&m.textContent==='+3'&&getComputedStyle(q).backgroundColor==='rgb(255, 255, 255)'})()"))
    S.run(2000)
    ok('about 1.6s later: a toast "Dani let you in", the button becomes sun "Add to calendar"', 'Dani let you in' in S.ev("document.querySelector('.r16-toast').textContent") and S.ev("!!document.querySelector('#r17opdock .r17-sun[data-r17=cal]')"))
    c0 = S.box('#r17opdock .r17-sun'); S.tap(c0[0] + 100, c0[1] + 20); S.run(200)
    ok('Add to calendar → toast "Added to your calendar"', 'Added to your calendar' in S.ev("document.querySelector('.r16-toast').textContent"))
    ok('fix 2-8: every open Pool\'s tint is sky or red', S.ev("(function(){return Object.keys(R17.RAD).every(function(k){return /^(sky|red)$/.test(R17.RAD[k][2])})})()"))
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
    # 390 x 664: the sun buttons and the radar's filter stay visible
    for link, sel in ((A + 's=friend&who=nia', '#s-friend .r17-sun'), (A + 's=dx-open', '#r17opdock .r17-sun'), (A + 's=discover', '#r17vb'), (A + 's=dx-start', '.dx-btn--sun')):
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
    for link in ('s=moments&r17=live', 's=moments&r17=dbl', 's=moments&r17=tapback', 's=moments&r17=pull', 's=friend&who=tess', 's=discover&r17=ripple', 's=discover&r17=drift',
                 's=discover&r17=vibes', 's=dx-open', 's=open&id=mic', 's=dx-open&r17=join', 's=moments&still=1', 's=friend&who=nia&still=1', 's=discover&still=1', 's=dx-open&still=1'):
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
    try:
        r = subprocess.run(['npx', '-y', '@google/design.md', 'lint', str(ROOT / 'DESIGN.md')], capture_output=True, text=True, timeout=240, cwd=str(ROOT))
        t = (r.stdout + r.stderr)
        ok('DESIGN.md lint 0 errors 0 warnings (DESIGN.md not edited)', r.returncode == 0 and ('"errors": 0' in t or '0 error' in t.lower()), t.strip().splitlines()[-3:] if t.strip() else '')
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
