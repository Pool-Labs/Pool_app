"""Round 14 · the landing: stills, before/after pairs, Keep/Cut clips and checks, 390x844 at device scale 2, no local server (Playwright routes).
usage: python3 r14/tools/judge.py [OUT_DIR] [stills pairs clips checks] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r14)

stills (per option N = 1 In the card, 2 In the Pool, 3 The whole screen):
  optN-1-review.png (untouched) · optN-2-fill.png (mid-drag, about +$25) · optN-3-land.png (the landing at its most alive moment) ·
  optN-4-end.png (the settled landing) · optN-5-pool.png (the Pool page after Done; after the drop for option 2)
pairs: before-review.png (r13c2 ?slide=2, untouched) / after-review.png (r14 option 1, untouched); before-fill.png / after-fill.png (the same
  thumb travel, 64pt up from the same spot, held)
clips (looping animated WebP, 390 wide, one piece each) and ex-NAME-strip.png (six frames side by side):
  follow · count (a one-frame dot marks each haptic tick, in the clip only) · line · drain · twotone · tilt · present · sheet · moment · flood
checks: past the line, short, a fast flick, tilt, reduced motion, Done, keyboard data-confirm, Home → + → pick → amount → review in each
  option; console errors, horizontal overflow, text under 13px.
Everything runs on Playwright's paused fake clock, stepped 1/24s at a time. Names, photos and amounts are examples."""
import sys, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARGS = sys.argv[1:]
KINDS = ('stills', 'pairs', 'clips', 'checks')
OUT = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r14')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
FR = pathlib.Path('/tmp/r14-frames')
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--no-first-run', '--disable-sync'])
ROCK = """(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var t=(performance.now()-t0)/1000;
 T.g=.3*Math.sin(t*2*Math.PI/2.2)*Math.min(1,t/.35);if(t<4.4){requestAnimationFrame(f);}else{T.g=0;T.on=false;}})();})()"""


CSS_SYNC = "document.getAnimations().forEach(function(a){if(a.timeline!==document.timeline)return;if(!a.__j){a.__j=1;a.pause();a.__t=0;}a.__t+=%d;a.currentTime=a.__t;})"


def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
    f = ROOT / u
    if f.is_dir():
        f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                  content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')


class Session:
    def __init__(self, b, url, reduced=False):
        self.c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=False,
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
        self.t, self.n, self.rec, self.clip, self.marks, self.ticks = 0.0, 0, None, None, [], 0

    def run(self, ms, snap=False):
        for _ in range(max(1, int(round(ms / STEP)))):
            self.frame(snap)

    def frame(self, snap=False):
        self.t += STEP; k = int(self.t); self.t -= k
        self.pg.clock.run_for(k)
        # CSS transitions run on the document timeline, not on Playwright's fake clock: hold them and step them with it
        self.pg.evaluate(CSS_SYNC % k)
        if snap and self.rec:
            self.snap()

    def snap(self):
        self.pg.screenshot(path=str(self.rec / ('%04d.png' % self.n)), clip=self.clip)
        tk = self.pg.evaluate('window.R14 ? R14.ticks() : 0')
        self.marks.append(tk > self.ticks); self.ticks = tk
        self.n += 1

    def shot(self, path):
        self.pg.screenshot(path=str(path))

    def record(self, name, clip=None):
        self.rec = FR / name; shutil.rmtree(self.rec, ignore_errors=True); self.rec.mkdir(parents=True); self.n = 0; self.marks = []
        self.clip = clip; self.ticks = self.pg.evaluate('window.R14 ? R14.ticks() : 0')

    def ev(self, js):
        return self.pg.evaluate(js)

    def close(self, label):
        errs = [e for e in self.errs if 'vibrate' not in e and 'net::ERR_FAILED' not in e]
        over = self.pg.evaluate('document.documentElement.scrollWidth - innerWidth')
        print(label, 'ok' if not errs else errs, '' if not over else 'OVERFLOW %dpx' % over)
        self.c.close()
        return not errs and not over


def review_url(opt, extra=''):
    return 'r14/?opt=%s&s=review&p=fd&amt=40%s' % (opt, extra)


def cardbox(S):
    return S.ev("(function(){var r=document.querySelector('#r14card').getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}})()")


def grab(S, fx=0.55, fy=0.8, sel='#r14card'):
    b = S.ev("(function(){var r=document.querySelector('%s').getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}})()" % sel)
    x, y = b['x'] + b['w'] * fx, b['y'] + b['h'] * fy
    # thumb travel is written for a 102pt fill (rest to the line on a 300pt card); scale it to this card's travel
    S.k = S.ev("window.R14 && R14.card() ? (R14.card().LL - R14.card().L0) / 102 : 1") if sel == '#r14card' else 1
    S.pg.mouse.move(x, y); S.pg.mouse.down()
    return x, y


def path(S, x, y, pts, snap=False, lin=False):
    """move the thumb along pts = [(seconds, dy up, dx)], one frame at a time (eased per segment, or linear: still moving at the end)"""
    t, i, T = 0.0, 0, pts[-1][0]
    while t < T - 1e-6:
        t += STEP / 1000
        while i < len(pts) - 2 and pts[i + 1][0] <= t:
            i += 1
        a, b = pts[i], pts[i + 1]
        u = min(1, max(0, (t - a[0]) / max(1e-6, b[0] - a[0])))
        if not lin:
            u = u * u * (3 - 2 * u)
        k = getattr(S, 'k', 1)
        S.pg.mouse.move(x + a[2] + (b[2] - a[2]) * u, y - k * (a[1] + (b[1] - a[1]) * u))
        S.frame(snap)


def fill_past(S, snap=False, fx=0.55):
    """a confident fill: up past the line in about half a second, let go moving"""
    x, y = grab(S, fx); S.run(120, snap)
    path(S, x, y, [(0, 0, 0), (0.22, 30, 2), (0.5, 104, 6), (0.58, 112, 7)], snap)
    S.pg.mouse.up()


def wait_for(S, js, ms=4000, snap=False):
    for _ in range(int(ms / STEP)):
        if S.ev(js):
            return True
        S.frame(snap)
    return False


def want(name):
    return not ONLY or name in ONLY


# ------------------------------------------------------------------------------------------------------------------------------------
def stills(b):
    for opt in ('1', '2', '3'):
        o = lambda k: OUT / ('opt%s-%s.png' % (opt, k))
        if want('opt%s-review' % opt) or want('opt%s' % opt):
            S = Session(b, review_url(opt)); S.run(1400); S.shot(o('1-review')); S.close('opt%s-1-review' % opt)
        if want('opt%s-fill' % opt) or want('opt%s' % opt):
            S = Session(b, review_url(opt)); S.run(1400)
            x, y = grab(S); S.run(100)
            path(S, x, y, [(0, 0, 0), (0.3, 40, 4), (0.62, 64, 8)])
            S.run(60); print('  fill reads +$%d (inside)' % S.ev('R14.card().amt'))
            S.shot(o('2-fill')); S.pg.mouse.up(); S.close('opt%s-2-fill' % opt)
        if want('opt%s-land' % opt) or want('opt%s' % opt):
            S = Session(b, review_url(opt)); S.run(1400); fill_past(S)
            if opt == '1':  # the card mid-lift: the water lagging behind it
                wait_for(S, "document.querySelector('#s-review.is-land')"); S.run(130)
            elif opt == '2':  # the drop at the water: crater, crown, jet
                wait_for(S, "!!R13B.dropAt", 5000)
                wait_for(S, "!R13B.dropAt", 3000); S.run(300)
            else:  # the card has opened into the screen: the frame where the big wave stands tallest
                wait_for(S, "document.querySelector('#s-review.is-land')"); S.run(280)
                best, amp = None, -1
                for k in range(26):
                    S.frame()
                    a = S.ev("(function(F){var lo=1e9,hi=-1e9;for(var x=0;x<=F.W;x+=6){var y=F.sy(x);lo=Math.min(lo,y);hi=Math.max(hi,y);}return hi-lo})(R14.card().F)")
                    if a > amp:
                        amp = a; S.shot(o('3-land'))
                print('  wave', round(amp, 1), 'pt')
            if opt != '3':
                S.shot(o('3-land'))
            S.close('opt%s-3-land' % opt)
        if want('opt%s-end' % opt) or want('opt%s-pool' % opt) or want('opt%s' % opt):
            S = Session(b, review_url(opt)); S.run(1400); fill_past(S)
            if opt == '2':
                wait_for(S, "!!R13B.dropAt", 5000); wait_for(S, "!R13B.dropAt", 3000); S.run(1600); S.shot(o('4-end'))
                S.run(6400); S.shot(o('5-pool'))
            else:
                S.run(3600); S.shot(o('4-end'))
                S.pg.click('[data-r14=done]' if opt == '1' else '[data-r14=done3]'); S.run(3200); S.shot(o('5-pool'))
            print('  screen', S.ev('P8.screen()'), 'pend', S.ev('P8.x().S.pend.fd'), 'level', S.ev("Math.round(document.querySelector('#bsea')._F.lv)"))
            S.close('opt%s-4/5' % opt)


def pairs(b):
    if want('review'):
        S = Session(b, 'r13c2/?slide=2&s=review&p=fd&amt=40'); S.run(1400); S.shot(OUT / 'before-review.png'); S.close('before-review')
        S = Session(b, review_url('1')); S.run(1400); S.shot(OUT / 'after-review.png'); S.close('after-review')
    if want('fill'):
        for rnd, sel, tag in (('r13c2/?slide=2&s=review&p=fd&amt=40', '#knob', 'before'), (review_url('1'), '#r14card', 'after')):
            S = Session(b, rnd); S.run(1400)
            x, y = grab(S, 0.55, 0.8, sel); S.run(100); S.k = 1  # the same thumb travel in both
            path(S, x, y, [(0, 0, 0), (0.3, 40, 4), (0.62, 64, 8)]); S.run(60)
            S.shot(OUT / ('%s-fill.png' % tag)); S.pg.mouse.up(); S.close(tag + '-fill')


# ------------------------------------------------------------------------------------------------------------------------------------
def encode(name, S, scale=390, dots=False, strip_crop=None):
    frames = sorted((FR / name).glob('*.png'))
    if dots:  # a one-frame dot where a haptic tick fired (the clip only, never the app)
        for f, m in zip(frames, S.marks):
            if m:
                im = Image.open(f).convert('RGB'); d = ImageDraw.Draw(im); w = im.size[0]
                d.ellipse((w - 52, 24, w - 24, 52), fill=(23, 43, 71)); im.save(f)
    out = OUT / (name + '.webp')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', str(FR / name / '%04d.png'),
                    '-vf', 'scale=%d:-1:flags=lanczos' % scale, '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '80',
                    '-compression_level', '6', str(out)], check=True)
    # six frames side by side for the judges (evenly spaced, or the frames the act marked around the fast part)
    keys = getattr(S, 'keys', None)
    idx = [min(len(frames) - 1, max(0, k)) for k in keys] if keys and len(keys) == 6 else [int(round(i * (len(frames) - 1) / 5)) for i in range(6)]
    picks = [frames[i] for i in idx]
    ims = [Image.open(p).convert('RGB') for p in picks]
    w, h = ims[0].size; k = 390 / w; tw, th = int(w * k), int(h * k); gap = 12
    strip = Image.new('RGB', (tw * 6 + gap * 5, th), (255, 255, 255))
    for i, im in enumerate(ims):
        strip.paste(im.resize((tw, th), Image.LANCZOS), (i * (tw + gap), 0))
    strip.save(OUT / ('ex-%s-strip.png' % name.replace('ex-', '')))
    print('  ', out.name, len(frames), 'frames', round(len(frames) / 24, 2), 's', out.stat().st_size // 1024, 'KB')


def clip(b, name, opt, act, crop=None, reduced=False, dots=False, url=None, pre=1400, hold=False):
    if not want(name):
        return
    S = Session(b, url or review_url(opt), reduced); S.run(pre)
    if hold:  # a piece of the card on its own: the landing does not take over
        S.ev('R14.hold(true)')
    if crop == 'card':
        cb = cardbox(S); crop = (max(0, int(cb['y']) - 24), int(cb['h']) + 48)
    S.record('ex-' + name, {'x': 0, 'y': crop[0], 'width': 390, 'height': crop[1]} if crop else None)
    act(S)
    S.close(name)
    encode('ex-' + name, S, dots=dots)


def act_follow(S):
    x, y = grab(S, 0.3); S.run(160, True)
    path(S, x, y, [(0, 0, 0), (0.7, 50, 40), (1.2, 74, 170), (1.7, 40, 230), (2.2, 66, 90), (2.5, 66, 90)], True)
    S.pg.mouse.up(); S.run(900, True)


def act_count(S):
    x, y = grab(S, 0.5); S.run(160, True)
    path(S, x, y, [(0, 0, 0), (2.4, 104, 6), (2.6, 104, 6)], True)
    S.run(700, True); S.rec = None; S.pg.mouse.up()


def act_line(S):
    S.run(200, True); fill_past(S, True); S.run(1700, True)


def act_drain(S):
    x, y = grab(S, 0.62); S.run(140, True)
    path(S, x, y, [(0, 0, 0), (0.55, 70, -6), (0.75, 74, -8)], True)
    S.pg.mouse.up(); S.run(2100, True)


def act_twotone(S):
    fill_past(S); S.run(1000)
    S.record('ex-twotone', S.clip)
    S.ev(ROCK); S.run(3400, True)


def act_tilt(S):
    S.run(200, True); S.ev(ROCK); S.run(3600, True)


def act_present(S):
    rec = S.rec; S.rec = None; fill_past(S); wait_for(S, 'R14.card().surgeT > 0.5', 3000)
    S.rec = rec; wait_for(S, "document.querySelector('#s-review.is-land')", 2000, True); k = S.n
    S.run(1500, True); d = S.n
    S.pg.click('[data-r14=done]'); S.run(1100, True)  # Done: the card slides down into the Pool page
    S.keys = [0, k + 2, k + 9, d + 2, d + 4, S.n - 1]


def act_sheet(S):
    S.run(300, True); fill_past(S, True)
    wait_for(S, "!document.querySelector('dialog.r14-sheet.is-up')", 3000, True); k = S.n
    wait_for(S, "!document.querySelector('dialog.r14-sheet')", 3000, True); S.run(500, True)
    S.keys = [4, k - 3, k + 1, k + 3, k + 5, S.n - 1]


def act_moment(S):
    fill_past(S); wait_for(S, "!document.querySelector('dialog.r14-sheet')", 4000); S.run(40)
    S.record('ex-moment', S.clip); S.run(3600, True)


def act_flood(S):
    S.run(120, True); fill_past(S, True); wait_for(S, "document.querySelector('#s-review.is-land')", 2000, True); k = S.n
    S.run(2700, True); S.keys = [k - 6, k + 1, k + 4, k + 8, k + 14, S.n - 1]


def clips(b):
    clip(b, 'follow', '1', act_follow, 'card', hold=True)
    clip(b, 'count', '1', act_count, 'card', dots=True, hold=True)
    clip(b, 'line', '1', act_line, 'card', hold=True)
    clip(b, 'drain', '1', act_drain, 'card', hold=True)
    if want('twotone'):  # the Pool page's water after the landing: your $40 as the 12pt layer on top while it's on its way, rocked
        S = Session(b, review_url('1')); S.run(1400); fill_past(S); S.run(2600)
        S.pg.click('[data-r14=done]'); S.run(2600)
        S.record('ex-twotone', {'x': 0, 'y': 584, 'width': 390, 'height': 260}); S.ev(ROCK); S.run(3300, True); S.close('twotone'); encode('ex-twotone', S)
    clip(b, 'tilt', '1', act_tilt, 'card', hold=True)
    clip(b, 'present', '1', act_present)
    clip(b, 'sheet', '2', act_sheet)
    clip(b, 'moment', '2', act_moment, (300, 544))
    clip(b, 'flood', '3', act_flood)


# ------------------------------------------------------------------------------------------------------------------------------------
SMALL = """(function(){var bad=[];document.querySelectorAll('body *').forEach(function(e){if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;
 var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()});if(!t)return;var cs=getComputedStyle(e);
 if(cs.visibility==='hidden'||+cs.opacity===0)return;if(e.closest('#r9p,#r9h,.p8-sr'))return;var f=parseFloat(cs.fontSize);if(f<13)bad.push(e.className+':'+f+':'+e.textContent.trim().slice(0,20));});return bad;})()"""
SIZES = """(function(){var s={};document.querySelectorAll('body *').forEach(function(e){if(!e.offsetParent)return;if(e.closest('#r9p,#r9h,.p8-sr'))return;
 var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()});if(!t)return;s[getComputedStyle(e).fontSize]=1;});return Object.keys(s).sort();})()"""


EDGE = """(function(){var h=document.querySelector('#bhead').getBoundingClientRect().bottom,o=[];document.querySelectorAll('#cstream .b-bub,#cstream .b-rc__r,#cstream .b-pm__f,#cstream .b-day,#cstream .b-nm,#cstream .b-opt,#cstream .r14-mb,#cstream .r14-mb__c').forEach(function(e){var r=e.getBoundingClientRect();if(r.height&&r.top<h-1&&r.bottom>h+1)o.push(e.className+' '+Math.round(r.top)+'-'+Math.round(r.bottom)+' / '+Math.round(h));});return o.length?o:null;})()"""


COV = '(function(C){var F=C.F,m=-1e9;for(var x=0;x<=F.W;x+=6){m=Math.max(m,F.sy(x));}return m})(R14.card())'


def checks(b):
    res = []
    def note(label, ok, extra=''):
        res.append((label, ok)); print(('PASS ' if ok else 'FAIL ') + label, extra)
    for opt in ('1', '2', '3'):
        # past the line
        S = Session(b, review_url(opt)); S.run(1400)
        note('opt%s rest: text >= 13' % opt, not S.ev(SMALL), S.ev(SIZES))
        # locked 10 Dec: the water fills the whole card; the marks are at the brim (12 under the top) or 160pt up on a tall card
        g = S.ev("(function(C){var H=C.el.offsetHeight;return {travel:C.LL-C.L0,brim:H-12-C.LL,full:C.FULL-H,cover:C.ph.s*480>=C.el.offsetWidth-0.5&&C.ph.s*480>=H-0.5}})(R14.card())")
        note('opt%s marks at the brim or 160pt up (1:1 drag), water over the top when full, cover crop' % opt, g['travel'] <= 160.5 and (g['brim'] == 0 or abs(g['travel'] - 160) < 0.5) and g['full'] == 28 and g['cover'], '%dpt travel, %dpt under the brim' % (g['travel'], g['brim']))
        fill_past(S); S.run(400)
        note('opt%s past the line commits' % opt, S.ev('P8.x().S.pend.fd') == 40 and S.ev("P8.x().S.bal.fd") == 240)
        if opt == '1':
            S.run(2400)
            pr = S.ev("(function(C){var r=C.el.getBoundingClientRect();return {w:r.width,h:r.height,cov:%s}})(R14.card())" % COV)
            note('opt1 presented at Home\'s proportion, the card covered', abs(pr['w'] - 350) < 1 and abs(pr['h'] - 300) < 2 and pr['cov'] < 0, '%dx%d, surface %.0fpt (above the top < 0)' % (pr['w'], pr['h'], pr['cov']))
            note('one colour in the card (no second layer)', S.ev('R14.card().two') == 0 and S.ev("!document.querySelector('.r14-line')") and S.ev("document.querySelectorAll('.r14-mark').length") == 2)
        if opt == '3':
            S.run(2400); d = S.ev('R14.card().F.o.deep').lower(); note('flood water flat #d93042 behind the ink Done (3.02:1)', d == '#d93042', d)
            f3 = S.ev("(function(){var C=R14.card(),t=document.querySelector('.r14-l3').getBoundingClientRect(),b=document.querySelector('[data-r14=done3]').getBoundingClientRect();return {gap:b.top-t.bottom,block:C.F.CH-C.L}})()")
            note('opt3 words 32 above Done, photo block 300 at most', abs(f3['gap'] - 32) < 1.5 and f3['block'] <= 301, 'gap %.0f, photo %.0f' % (f3['gap'], f3['block']))
        if opt == '2':
            J = []
            for _ in range(70):
                S.frame()
                if S.ev('!!R13B.dropAt'):
                    break
            for _ in range(90):
                S.frame()
                if not S.ev('!!R13B.dropAt'):
                    break
            S.run(1000)
            ang = abs(S.ev("(function(){var m=/rotate\\((-?[\\d.]+)deg/.exec(document.querySelector('#bcomp').style.transform);return m?+m[1]:0})()"))
            note('the bar is level (<1 deg) a second after the drop', ang < 1, '%.2f deg' % ang)
            bb = S.ev("(function(){var b=document.querySelector('#cstream .r14-mb'),c=getComputedStyle(b),f=document.querySelector('#cstream .r14-mb__f');return {r:c.borderTopLeftRadius,p:c.paddingTop,gone:f.classList.contains('is-gone')}})()")
            note('opt2 bubble: radius 20, padding 12; your face gone after the drop', bb['r'] == '20px' and bb['p'] == '12px' and bb['gone'], bb)
        S.run(3200)
        note('opt%s landing: text >= 13' % opt, not S.ev(SMALL), S.ev(SIZES))
        if opt != '2':
            S.pg.click('[data-r14=done]' if opt == '1' else '[data-r14=done3]'); S.run(3000)
        else:
            S.run(3000)
        note('opt%s ends on the Pool page with the receipt' % opt, S.ev('P8.screen()') == 'pool' and S.ev("!!document.querySelector('#cstream [data-who=you]')"))
        note('opt%s Pool water +12pt with the layer' % opt, abs(S.ev("document.querySelector('#bsea')._F.lv") - S.ev("R13B.layerB('fd')") - 12) < 1.5,
             'lv %.1f boundary %.1f' % (S.ev("document.querySelector('#bsea')._F.lv"), S.ev("R13B.layerB('fd')")))
        note('opt%s Pool page: text >= 13' % opt, not S.ev(SMALL))
        note('opt%s Pool page: the header edge falls between messages' % opt, not S.ev(EDGE), S.ev(EDGE))
        ANG = "(function(){var m=/rotate\\((-?[\\d.]+)deg/.exec(document.querySelector('#bcomp').style.transform);return m?+m[1]:0})()"
        S.run(1500); a1 = abs(S.ev(ANG)); S.ev("document.querySelector('#bin').focus()"); S.ev('R12.kit.T.on=true;R12.kit.T.g=.3'); S.run(1200); a2 = abs(S.ev(ANG))
        S.ev('R12.kit.T.on=false;R12.kit.T.g=0'); S.ev("document.querySelector('#bin').blur()")
        note('opt%s composer level at rest, and while it has focus (even tilted)' % opt, a1 == 0 and a2 == 0, '%.2f / %.2f deg' % (a1, a2))
        note('opt%s no errors/overflow' % opt, S.close('opt%s past' % opt))
        if opt == '2':  # the sheet: one Example on screen; its top drags it down to cancel
            S = Session(b, review_url(opt)); S.run(1400)
            n = S.ev("(function(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n=0,t;while((t=w.nextNode())){var e=t.parentElement;if(/Example/.test(t.textContent)&&e.offsetParent&&!e.closest('#r9p,script,style')&&getComputedStyle(e).visibility!=='hidden')n++;}return n;})()")
            note('opt2 one Example on the sheet screen', n == 1, n)
            bb = S.pg.locator('#r14st').bounding_box(); x0, y0 = bb['x'] + 40, bb['y'] + 10
            S.pg.mouse.move(x0, y0); S.pg.mouse.down()
            for i in range(10):
                S.pg.mouse.move(x0, y0 + 26 * (i + 1)); S.frame()
            S.pg.mouse.up(); S.run(600)
            note('opt2 drag the sheet down to cancel', not S.ev('!!R14.sheet()') and S.ev('P8.x().S.pend.fd') == 0 and S.ev('P8.screen()') == 'pool')
            S.close('opt2 sheet')
        # short
        S = Session(b, review_url(opt)); S.run(1400); x, y = grab(S, 0.5); S.run(100)
        path(S, x, y, [(0, 0, 0), (0.5, 60, 0)]); S.pg.mouse.up(); S.run(2400)
        note('opt%s short drains back' % opt, S.ev('P8.x().S.pend.fd') == 0 and abs(S.ev('R14.card().L') - S.ev('R14.card().L0')) < 0.5 and S.ev('R14.card().amt') == 0 and not S.ev("document.querySelector('.r14-amt__h').classList.contains('is-off')"))
        S.close('opt%s short' % opt)
        # a fast flick from 66%: the velocity carries it past the line
        S = Session(b, review_url(opt)); S.run(1400); x, y = grab(S, 0.5); S.run(100)
        path(S, x, y, [(0, 0, 0), (0.125, 68, 0)], lin=True); S.pg.mouse.up(); pk = 0
        for _ in range(24):
            S.frame(); pk = max(pk, S.ev('R14.card().L') - S.ev('R14.card().FULL'))
        S.run(300)
        note('opt%s fast flick commits' % opt, S.ev('P8.x().S.pend.fd') == 40)
        if opt == '1':
            note('flick surge carries the water over the top (6-10pt past full)', 5.5 <= pk <= 10.5, '%.1fpt' % pk)
        S.close('opt%s flick' % opt)
        if opt == '1':  # the surge after an ordinary fill, and after a slow fill let go at rest on the line
            for label, pts in (('a fill', None), ('a slow fill, let go still', [(0, 0, 0), (1.2, 104, 0), (1.6, 104, 0)])):
                S = Session(b, review_url(opt)); S.run(1400); S.ev('R14.hold(true)')
                if pts:
                    x, y = grab(S, 0.5); S.run(100); path(S, x, y, pts); S.pg.mouse.up()
                else:
                    fill_past(S)
                pk, t0 = 0, None
                for i in range(30):
                    S.frame(); pk = max(pk, S.ev('R14.card().L') - S.ev('R14.card().FULL'))
                S.run(800); settled = abs(S.ev('R14.card().L') - S.ev('R14.card().FULL')) < 0.6; cov = S.ev(COV)
                note('surge after %s covers the card (6-10pt past full), settles within a second' % label, 5.5 <= pk <= 10.5 and settled and cov < 0, '%.1fpt, surface %.0f' % (pk, cov))
                S.close('surge')
        # keyboard: the hidden data-confirm button
        S = Session(b, review_url(opt)); S.run(1400)
        S.ev("document.querySelector('[data-confirm]').focus()"); S.pg.keyboard.press('Enter'); S.run(1600)
        note('opt%s keyboard data-confirm commits' % opt, S.ev('P8.x().S.pend.fd') == 40, S.ev("document.querySelector('[data-confirm]') ? document.querySelector('[data-confirm]').textContent : ''"))
        S.close('opt%s keyboard' % opt)
        # reduced motion
        S = Session(b, review_url(opt), reduced=True); S.run(1400); fill_past(S); S.run(1500)
        lv = S.ev("R14.card() ? R14.card().F.parts.length : -1")
        note('opt%s reduced motion commits, no crown' % opt, S.ev('P8.x().S.pend.fd') == 40 and lv <= 0)
        if opt != '2':
            S.pg.click('[data-r14=done]' if opt == '1' else '[data-r14=done3]'); S.run(1500)
        else:
            S.run(1500)
        note('opt%s reduced motion reaches the Pool page' % opt, S.ev('P8.screen()') == 'pool')
        S.close('opt%s reduced' % opt)
        # tilt
        S = Session(b, review_url(opt)); S.run(1400)
        S.ev('R12.kit.T.on=true;R12.kit.T.g=.3'); S.run(1200)
        F = "R14.card().F"; d = S.ev("(function(F){return F.sy(F.W-10)-F.sy(10)})(%s)" % F)
        note('opt%s tilt moves the card water' % opt, abs(d) > 20, 'slope %.1fpt' % d)
        S.close('opt%s tilt' % opt)
        # from Home: + → pick → amount → review
        S = Session(b, 'r14/?opt=%s&s=home' % opt); S.run(1500)
        S.pg.click('#tabbar [data-plus]'); S.run(700)
        S.pg.click('[data-pick="fd"]'); S.run(700)
        for k in ('4', '0'):
            S.pg.click('[data-key="%s"]' % k); S.run(100)
        S.pg.click('#amtgo'); S.run(1200)
        okr = S.ev("!!document.querySelector('#r14card') && document.querySelector('#r14card').offsetHeight > 0")
        note('opt%s Home → + → pick → amount → review' % opt, okr, S.ev('P8.screen()'))
        if okr:
            fill_past(S); S.run(500); note('opt%s ... and the fill commits' % opt, S.ev('P8.x().S.pend.fd') == 40)
        S.close('opt%s from home' % opt)
    print('\n%d of %d checks pass' % (sum(1 for r in res if r[1]), len(res)))


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch(**CHROME)
        for k, fn in (('stills', stills), ('pairs', pairs), ('clips', clips), ('checks', checks)):
            if k in DO:
                fn(br)
        br.close()
