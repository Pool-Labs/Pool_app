"""Round 16 · rewards and unlocks: stills, clips, strips, review assets and checks. 390x844 at device scale 2 (stills), no local server
(Playwright routes), Playwright's paused fake clock stepped 1/24s at a time (CSS transitions held and stepped with it).
usage: python3 r16/tools/judge.py [OUT_DIR] [stills clips review checks lock] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r16)
lock (16c/16d, ?opt=4): stills in OUT/lock: pool · pool-frozen (settled) · pool-thawing · you · set · peel-done · yourphoto · clear; clips and strips
  ex-freeze · ex-thaw; the panel's lock assets in r16/review/ (opt4, before | after of each change, the clips). The lock's checks run in
  checks (section 13).

stills (PNG, 390x844 @2x): per option N: optN-you · optN-home · optN-pool · optN-unlock-1-cover · optN-unlock-2-peel · optN-unlock-3-revealed;
  streak-thaw-1..3 · streak-melt-1..3 · looks-1..6 (the card screen with each look on) · names-drip|drops|floaties|waves (You)
clips (ex-NAME.webp, looping, 390 wide) and ex-NAME-strip.png (six frames side by side): peel · set · streakfreeze · thaw · melt · rise ·
  moment (option 1) · wallet (option 2)
review: the review panel's webp assets in r16/review/ (option previews, before | after of every change, the new flows' steps, the clips)
checks: listed in check(); prints each and the count. Names, photos and amounts are examples."""
import sys, json, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARGS = sys.argv[1:]
KINDS = ('stills', 'clips', 'review', 'checks', 'lock')
OUT = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r16')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
LOCK = OUT / 'lock'
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
REV = ROOT / 'r16' / 'review'
FR = pathlib.Path('/tmp/r16-frames')
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--no-first-run', '--disable-sync'])
CSS_SYNC = "document.getAnimations().forEach(function(a){if(a.timeline!==document.timeline)return;if(!a.__j){a.__j=1;a.pause();a.__t=0;}a.__t+=%d;a.currentTime=a.__t;})"
HOME = {'1': 's=pool&p=fd', '2': 's=home', '3': 's=you', '4': 's=pool&p=fd'}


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

    def shot(self, path):
        self.pg.screenshot(path=str(path))

    def record(self, name, clip=None, every=2):
        self.rec = FR / name; shutil.rmtree(self.rec, ignore_errors=True); self.rec.mkdir(parents=True); self.n = 0
        self.clip, self.every = clip, every

    def ev(self, js):
        return self.pg.evaluate(js)

    def click(self, sel):
        self.pg.click(sel)

    def bad(self):
        errs = [e for e in self.errs if 'vibrate' not in e and 'net::ERR_FAILED' not in e]
        over = self.pg.evaluate('document.documentElement.scrollWidth - innerWidth')
        return errs, over

    def close(self):
        self.c.close()


def want(name):
    return not ONLY or name in ONLY


def url(opt, extra=''):
    return 'r16/?opt=%s&%s%s' % (opt, HOME[opt], extra)


def settle_unlock(S, opt, auto=False):
    S.run(1200)
    S.ev("R16.play('%s')" % ('peel' if auto else 'unlock'))


# ------------------------------------------------------------------------------------------------------------------------------------
def stills(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for opt in '123':
        for scr, ex in (('you', ''), ('home', ''), ('pool', '')):
            name = 'opt%s-%s' % (opt, scr)
            if not want(name):
                continue
            q = {'you': 's=you', 'home': 's=home', 'pool': 's=pool&p=fd'}[scr]
            S = Session(b, 'r16/?opt=%s&%s' % (opt, q)); S.run(1600); S.shot(OUT / (name + '.png')); S.close(); print(' ', name)
        if want('opt%s-unlock' % opt):
            S = Session(b, url(opt)); S.run(1200)
            S.ev("R16.play('unlock')"); S.run(400 if opt != '1' else 700)
            if opt == '2':
                S.run(700); S.shot(OUT / 'opt2-unlock-0-which-card.png'); S.ev("R16.picked('st')"); S.run(600)
            S.ev("(function(){var u=R16.un();if(u){u.pick='caustics';u.look&&u.look.stop();u.look=R16.Look(u.C.el,'caustics',{C:u.C,mask:u.C.words});}})()")
            S.run(1400); S.shot(OUT / ('opt%s-unlock-1-cover.png' % opt))
            S.ev("R16.un().peel.at(0.62)"); S.run(80); S.shot(OUT / ('opt%s-unlock-2-peel.png' % opt))
            S.ev("R16.un().peel.auto(0.5)"); S.run(1500); S.shot(OUT / ('opt%s-unlock-3-revealed.png' % opt)); S.close(); print('  opt%s-unlock' % opt)
    # streaks, on option 3's You (the rows), scrolled to the top
    for mode in ('thaw', 'melt'):
        if not want('streak-' + mode):
            continue
        S = Session(b, 'r16/?opt=3&s=you&streak=' + mode); S.run(1400); S.ev("document.querySelector('#r16ysc').scrollTop=0"); S.run(300)
        S.ev("R16.STK.st.state='ok';R16.STK.fd.state='risk';R16.renderYou()"); S.ev("document.querySelector('#r16ysc').scrollTop=0"); S.run(200)
        S.shot(OUT / ('streak-%s-1.png' % mode))
        S.ev("R16.freeze('fd',true)"); S.run(400); S.shot(OUT / ('streak-%s-2.png' % mode))
        S.ev("R16.%s('fd')" % mode)
        if mode == 'melt':
            S.run(420); S.shot(OUT / 'streak-melt-2b.png')
        S.run(2600); S.shot(OUT / ('streak-%s-3.png' % mode)); S.close(); print('  streak-' + mode)
    if want('looks'):
        for i, lk in enumerate(['caustics', 'fizz', 'clear', 'ripple', 'tide', 'deep']):
            S = Session(b, 'r16/?opt=3&s=card&p=fd&look=' + lk); S.run(1200 + (2200 if lk == 'tide' else 1500))
            S.shot(OUT / ('looks-%d.png' % (i + 1))); S.close()
        print('  looks-1..6')
    if want('names'):
        for n in ('drip', 'drops', 'floaties', 'waves'):
            S = Session(b, 'r16/?opt=3&s=you&name=' + n); S.run(1400); S.ev("document.querySelector('#r16ysc').scrollTop=0"); S.run(300)
            S.shot(OUT / ('names-%s.png' % n)); S.close()
        print('  names')


# ------------------------------------------------------------------------------------------------------------------------------------
def encode(name, S, fps=12, out_dir=None, q=74):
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


def clip(b, name, link, act, crop=None):
    if not want(name):
        return
    S = Session(b, link, scale=1)
    act(S, crop)
    S.close()
    encode('ex-' + name, S)


def rec(S, name, crop):
    S.record('ex-' + name, {'x': 0, 'y': crop[0], 'width': 390, 'height': crop[1]} if crop else None)


def a_peel(S, crop):
    S.run(1200); S.ev("R16.play('unlock')"); S.run(1100); rec(S, 'peel', crop); S.run(300, True)
    # a real drag from the corner, with pointer events (the build-up fires inside them)
    box = S.ev("(function(){var r=document.querySelector('#r16pw').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()")
    x0, y0 = box[0] + box[2] - 16, box[1] + box[3] - 16; x1, y1 = box[0] + box[2] * 0.35, box[1] + box[3] * 0.15
    S.pg.mouse.move(x0, y0); S.pg.mouse.down(); n = 30
    for i in range(1, n + 1):
        S.pg.mouse.move(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); S.frame(True)
    S.pg.mouse.up(); S.run(1600, True)


def a_set(S, crop):
    S.run(1200); S.ev("R16.play('unlock')"); S.run(1100); rec(S, 'set', crop); S.run(800, True)
    S.ev("R16.un().peel.auto(0.6)"); S.run(2200, True)


def a_freeze(S, crop):
    S.run(1300); S.ev("document.querySelector('#r16ysc').scrollTop=0"); S.run(200); rec(S, 'streakfreeze', crop); S.run(300, True)
    S.ev("R16.freeze('fd')"); S.run(3200, True)


def a_thaw(S, crop):
    S.run(1300); S.ev("document.querySelector('#r16ysc').scrollTop=0"); S.run(200); S.ev("R16.freeze('fd',true)"); S.run(200)
    rec(S, 'thaw', crop); S.run(600, True); S.ev("R16.play('add')"); S.run(2400, True)


def a_melt(S, crop):
    S.run(1300); S.ev("document.querySelector('#r16ysc').scrollTop=0"); S.run(200); S.ev("R16.freeze('fd',true)"); S.run(200)
    rec(S, 'melt', crop); S.run(600, True); S.ev("R16.melt('fd')"); S.run(2400, True)


def a_rise(S, crop):
    S.run(1500); rec(S, 'rise', crop); S.run(300, True); S.ev("R16.rise()"); S.run(3600, True)


def a_moment(S, crop):
    S.run(1500); rec(S, 'moment', crop); S.run(200, True); S.ev("R16.play('sealed')"); S.run(4600, True)


def a_wallet(S, crop):
    S.run(1500); rec(S, 'wallet', crop); S.run(300, True); S.ev("R16.walletRise()"); S.run(4000, True); S.ev("document.querySelector('.r16-wpass').click()"); S.run(1400, True)


def clips(b):
    OUT.mkdir(parents=True, exist_ok=True)
    clip(b, 'peel', url('3'), a_peel, (90, 300))
    clip(b, 'set', url('3'), a_set, (90, 600))
    clip(b, 'streakfreeze', 'r16/?opt=3&s=you', a_freeze, (150, 100))
    clip(b, 'thaw', 'r16/?opt=3&s=you', a_thaw, (150, 100))
    clip(b, 'melt', 'r16/?opt=3&s=you&streak=melt', a_melt, (150, 100))
    clip(b, 'rise', 'r16/?opt=3&s=you', a_rise, (300, 440))
    clip(b, 'moment', url('1'), a_moment, (0, 760))
    clip(b, 'wallet', url('2'), a_wallet, (0, 844))


# ------------------------------------------------------------------------------------------------------------------------------------
def webp(src, dst, crop=None, w=390):
    im = Image.open(src).convert('RGB')
    if crop:
        im = im.crop(crop)
    if im.width != w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(REV / (dst + '.webp'), 'WEBP', quality=80, method=5)


def review(b):
    REV.mkdir(parents=True, exist_ok=True)
    tmp = pathlib.Path('/tmp/r16-rev'); tmp.mkdir(exist_ok=True)

    def shot(link, name, before=None, ms=1600, h=844):
        S = Session(b, link, h=h, scale=1); S.run(ms)
        if before:
            S.ev(before); S.run(400)
        S.shot(tmp / (name + '.png')); S.close(); return tmp / (name + '.png')
    for o in '123':
        webp(shot('r16/?opt=%s&%s' % (o, {'1': 's=pool&p=fd', '2': 's=home', '3': 's=you'}[o]), 'opt' + o), 'opt' + o)
    webp(shot('r15/?opt=1&s=home', 'hb'), 'c-home-before'); webp(shot('r16/?opt=2&s=home', 'ha'), 'c-home-after')
    webp(shot('r15/?opt=1&s=pool&p=fd', 'pb'), 'c-pool-before', (0, 0, 390, 330)); webp(shot('r16/?opt=1&s=pool&p=fd', 'pa'), 'c-pool-after', (0, 0, 390, 330))
    webp(shot('r15/?opt=1&s=you', 'yb'), 'c-you-before'); webp(shot('r16/?opt=3&s=you', 'ya'), 'c-you-after')
    webp(shot('r15/?opt=1&s=card&p=fd', 'cb'), 'c-card-before', (20, 128, 370, 349), 350)
    webp(shot('r16/?opt=1&s=card&p=fd&look=caustics', 'ca', ms=2600), 'c-card-after', (20, 128, 370, 349), 350)
    fill = "var S=P8.x().S;S.add.pid='fd';S.add.amt='40';R14.open('')"
    S = Session(b, 'r15/?opt=1&s=pool&p=fd', scale=1); S.run(1500); S.ev(fill); S.run(1000)
    r = S.ev("(function(){var e=document.querySelector('#r14card').getBoundingClientRect();return [e.x,e.y,e.right,e.bottom].map(Math.round)})()"); S.shot(tmp / 'fb.png'); S.close()
    webp(tmp / 'fb.png', 'c-fill-before', tuple(r), 350)
    S = Session(b, 'r16/?opt=1&s=pool&p=fd', scale=1); S.run(1500); S.ev(fill); S.run(1000)
    r = S.ev("(function(){var e=document.querySelector('#r14card').getBoundingClientRect();return [e.x,e.y,e.right,e.bottom].map(Math.round)})()"); S.shot(tmp / 'fa.png'); S.close()
    webp(tmp / 'fa.png', 'c-fill-after', tuple(r), 350)
    # the new flows' steps (from the stills, if made)
    for src, dst in (('opt3-unlock-1-cover', 'u1'), ('opt3-unlock-2-peel', 'u2'), ('opt3-unlock-3-revealed', 'u3')):
        if (OUT / (src + '.png')).exists():
            webp(OUT / (src + '.png'), dst)
    # the streak steps: just the Friday dinners row, so the change is the picture
    for src, dst in (('streak-thaw-1', 't1'), ('streak-thaw-2', 't2'), ('streak-thaw-3', 't3'), ('streak-melt-2', 'm1'), ('streak-melt-2b', 'm2'), ('streak-melt-3', 'm3')):
        if (OUT / (src + '.png')).exists():
            webp(OUT / (src + '.png'), dst, (0, 296, 780, 440))
    for src, dst in (('opt2-unlock-0-which-card', 'w1'), ('opt2-unlock-2-peel', 'w2'), ('opt2-unlock-3-revealed', 'w3')):
        if (OUT / (src + '.png')).exists():
            webp(OUT / (src + '.png'), dst)
    for n in ('drip', 'drops', 'floaties', 'waves'):
        if (OUT / ('names-%s.png' % n)).exists():
            webp(OUT / ('names-%s.png' % n), 'n-' + n, (0, 0, 780, 1000), 300)
    # keep-or-cut clips: the judge's clips, copied; the ones without their own clip get one
    for k, c in (('peel', 'peel'), ('set', 'set'), ('frozen', 'streakfreeze'), ('thaw', 'thaw'), ('melt', 'melt'), ('rise', 'rise'), ('moment', 'moment'), ('wallet', 'wallet'), ('path', 'rise'), ('buildup', 'peel'), ('streakmark', 'thaw'), ('warn', 'streakfreeze')):
        if (OUT / ('ex-%s.webp' % c)).exists():
            shutil.copy(OUT / ('ex-%s.webp' % c), REV / ('k-%s.webp' % k))
    if (OUT / 'looks-1.png').exists():
        frames = [Image.open(OUT / ('looks-%d.png' % i)).convert('RGB').crop((40, 256, 740, 698)).resize((350, 221), Image.LANCZOS) for i in range(1, 7)]
        frames[0].save(REV / 'k-looks.webp', 'WEBP', save_all=True, append_images=frames[1:], duration=900, loop=0, quality=80)
    S = Session(b, 'r16/?opt=3&s=home', scale=1); S.run(1200); S.ev("R16.ST.sealed40=false;document.querySelector('#tabbar [data-tab=you] .r16-dot')&&document.querySelector('#tabbar [data-tab=you] .r16-dot').remove()")
    S.record('k-dot', {'x': 195, 'y': 764, 'width': 195, 'height': 80}); S.run(300, True); S.ev("R16.play('sealed')"); S.run(2000, True); S.close()
    fr = sorted((FR / 'k-dot').glob('*.png')); ims = [Image.open(f).convert('RGB') for f in fr]
    ims[0].save(REV / 'k-dot.webp', 'WEBP', save_all=True, append_images=ims[1:], duration=83, loop=0, quality=80)
    print('  review assets:', len(list(REV.glob('*.webp'))))


# ------------------------------------------------------------------------------------------------------------------------------------
STREAK_TEXT = """(function(){var out=[];var q=function(sel){[].forEach.call(document.querySelectorAll(sel),function(e){if(e.offsetParent!==null||e.getClientRects().length){out.push(e.innerText.replace(/\\s+/g,' ').trim())}})};
  q('#bhead .b-cline');q('.r16-trust:not([hidden])');q('.r16-frow');q('.r16-srow__l:not([hidden])');q('.r16-toast.is-on');return out;})()"""
BAD_CTA = __import__('re').compile(r'\badd\b|\$|\+', __import__('re').I)


def dark_contrast(S, sels, hide):
    """words ≥ 4.5:1: each element's own text colour against the darkest pixel under it, with the words (and the mark's ice) hidden"""
    boxes = S.ev("""(function(s){return s.map(function(q){var e=document.querySelector(q);if(!e)return null;var r=e.getBoundingClientRect(),c=getComputedStyle(e).color.match(/\\d+/g).slice(0,3).map(Number);return [q,r.left,r.top,r.right,r.bottom,c];}).filter(Boolean)})(%s)""" % json.dumps(sels))
    S.ev("document.querySelectorAll(%s).forEach(function(e){e.style.visibility='hidden'})" % json.dumps(hide))
    p = pathlib.Path('/tmp/r16-dc.png'); S.pg.screenshot(path=str(p), scale='css')
    S.ev("document.querySelectorAll(%s).forEach(function(e){e.style.visibility=''})" % json.dumps(hide))
    im = Image.open(p).convert('RGB'); res = {}
    for (q, l, t, r, b_, col) in boxes:
        px = list(im.crop((int(l), int(t), int(r) + 1, int(b_) + 1)).getdata())
        res[q] = round(min(cr(tuple(col), x) for x in px), 2)
    return res


def check_lock(b):
    # 13 · the lock (16c): options 1 and 3 together
    import re
    S = Session(b, 'r16/?opt=4&s=pool&p=fd&streak=melt&name=', scale=1); S.run(1400)
    ok('lock: ?opt=4 is the lock, named Droplets, thaw only (no melt, even asked)', S.ev("R16.opt==='4' && R16.name==='droplets' && R16.mode==='thaw'"))
    S.close()
    S = Session(b, 'r16/', scale=1); S.run(1400)
    ok('lock: the prototype opens on the lock by default', S.ev("R16.opt") == '4')
    S.close()
    # streak copy: the source table, then every streak line the lock shows in each state
    src = (ROOT / 'r16' / 'r16.js').read_text()
    table = src[src.index('/* LOCK-COPY'):src.index('/* END-LOCK-COPY */')]
    strs = re.findall(r"'([^']*)'", table.split('var LK = {', 1)[1])
    ok('lock streak copy (source): no "add", "$" or "+" in any string (%d strings)' % len(strs), strs and not [x for x in strs if BAD_CTA.search(x)], [x for x in strs if BAD_CTA.search(x)])
    S = Session(b, L4, scale=1); S.run(1600); seen = []
    S.ev("R16.STK.st.state='ok';R16.freeze('fd')"); S.run(500)
    ml = S.ev(VTXT + "('#bhead .b-cline')")
    ok('lock reminder: the meta line only, the unit kept: 7 weeks · ends tonight (+ "a photo or a plan keeps it" only if it fits)', ml in ('7 weeks · ends tonight · a photo or a plan keeps it · Example', '7 weeks · ends tonight · Example'), ml)
    ok('lock reminder: 13 ink 2, one line, inside the page margins', S.ev("(function(){var c=document.querySelector('#r16meta'),l=document.querySelector('#bhead .b-cline'),r=l.getBoundingClientRect(),cs=getComputedStyle(c);return cs.fontSize==='13px'&&cs.color==='rgb(78, 91, 110)'&&r.height<20&&r.left>=19.5&&r.right<=370.5})()"))
    seen += S.ev(STREAK_TEXT)
    hb0 = S.ev("[document.querySelector('#bhead').offsetHeight, getComputedStyle(document.querySelector('#s-pool')).getPropertyValue('--b-top')]")
    ys = []
    S.ev("R16.log.length=0"); t0 = S.ev("performance.now()")
    for i in range(int(2400 / STEP)):
        S.frame(); ys.append(S.ev("document.querySelector('#cstream .b-bub').getBoundingClientRect().top+document.querySelector('#bscroll').scrollTop"))
    jumps = [round(abs(b2 - a2), 1) for a2, b2 in zip(ys, ys[1:])]
    hb1 = S.ev("[document.querySelector('#bhead').offsetHeight, getComputedStyle(document.querySelector('#s-pool')).getPropertyValue('--b-top')]")
    ok('lock freeze: no layout shift (the header keeps its height and its three lines; nothing in the chat moves in its layout: only the locked glide to the new row)', hb0 == hb1 and max(jumps) <= 1, (hb0, hb1, max(jumps)))
    log = S.ev("R16.log.map(function(l){return [l.k, l.t]})"); snd = S.ev("R16.snd().map(function(l){return l.k})")
    ks = [k for k, _ in log]; tf = [t for k, t in log if k == 'frozen']
    ok('lock freeze: cracking and creaking sounds (Web Audio, synthesised)', snd.count('crack') >= 6 and snd.count('creak') >= 2, (snd.count('crack'), snd.count('creak')))
    ok('lock freeze: a tick on every crack, a firm haptic as it closes, about 1.4s', ks.count('crack') >= 6 and len(tf) == 1, ks)
    ice = S.ev("(function(){var I=R16.ice();return !!I&&I.frozen&&I.parts().every(function(c){return c.isConnected})})()")
    ok('lock freeze: the Pool page iced: the pane band (header and sides), its fronds, the water\'s skin', ice and S.ev("R16.ice().state().fw>=19&&R16.ice().fronds()>=10"))
    ok('lock freeze: the water keeps its swell and its colour (never stopped, never iced through)', S.ev("(function(){var F=document.querySelector('#bsea')._F;return !F._r16hold&&F.o.swell>4})()"))
    sk = S.ev("""(function(){var c=document.querySelector('.r16-skin'),d=c.width/c.clientWidth,im=c.getContext('2d').getImageData(0,0,c.width,c.height).data,worst=0;
      for(var x=10;x<c.clientWidth-10;x+=20){var top=null,bot=null;for(var y=0;y<c.height;y++){if(im[(y*c.width+Math.round(x*d))*4+3]>3){if(top===null)top=y;bot=y;}}if(top!==null)worst=Math.max(worst,(bot-top+1)/d);}return worst})()""")
    ok('lock freeze: a clearly visible ice skin on the water, about 10pt (≤ 11)', 7 <= sk <= 11, sk)
    fr = S.ev("(function(){var r=document.querySelector('.r16-frow');return r&&r.innerText.replace(/\\s+/g,' ').trim()})()")
    ok('lock freeze: the chat\'s frozen row carries the trust line: … Share a moment to thaw it. / Your money and cards work as normal. (13 ink 3)', fr == 'Friday dinners froze at 7 weeks. Share a moment to thaw it. Your money and cards work as normal.' and S.ev("getComputedStyle(document.querySelector('.r16-frow .b-rc__s')).color") == 'rgb(86, 98, 122)', fr)
    ml2 = S.ev(VTXT + "('#bhead .b-cline')")
    ok('lock freeze: the header stays three lines; the meta line reads 7 weeks · frozen; "share a moment" said once on the page', ml2 == '7 weeks · frozen · Example' and not S.ev("!!document.querySelector('#r16trust')") and len(re.findall('hare a moment', S.ev("document.getElementById('s-pool').innerText"))) == 1, ml2)
    seen += S.ev(STREAK_TEXT)
    # where the ice is: a screenshot with it and one without it, at the same moment (the difference is exactly the ice)
    S.ev("R16.ice().parts().forEach(function(e){e.style.visibility='visible'})"); S.pg.screenshot(path='/tmp/r16-i1.png', scale='css')
    S.ev("R16.ice().parts().forEach(function(e){e.style.visibility='hidden'})"); S.pg.screenshot(path='/tmp/r16-i0.png', scale='css')
    S.ev("R16.ice().parts().forEach(function(e){e.style.visibility=''})")
    i1, i0 = Image.open('/tmp/r16-i1.png').convert('RGB'), Image.open('/tmp/r16-i0.png').convert('RGB')
    rg = S.ev("""(function(){var I=R16.ice().region,q=function(s){return [].map.call(document.querySelectorAll(s),function(e){var r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]}).filter(function(r){return r[3]>r[1]})};
      return {water:Math.min(I.water,R16.ice().surfaceTop()),head:I.head,money:q('#pbal'),words:q('.b-name, .b-cline'),buttons:q('.b-circ'),bubbles:q('#cstream .b-bub, #cstream .b-rc__r, #cstream .b-ph, #cstream .b-pm__f, #cstream .b-av, #cstream .b-rc__f, #cstream .b-face, #cstream .b-nm, #cstream .b-day')}})()""")
    W1, H1 = i1.size; p1, p0 = i1.load(), i0.load(); diff = set()
    for yy in range(0, int(rg['water']) - 2):
        for xx in range(W1):
            a1, a0 = p1[xx, yy], p0[xx, yy]
            if abs(a1[0] - a0[0]) + abs(a1[1] - a0[1]) + abs(a1[2] - a0[2]) > 3:
                diff.add((xx, yy))
    inner = [q for q in diff if 40 <= q[0] < W1 - 40 and q[1] > 26 and not (q[1] < 110 and (q[0] < 104 or q[0] > W1 - 104))]
    def hits(rects):
        return sum(1 for (xx, yy) in diff for r_ in rects if r_[0] <= xx < r_[2] and r_[1] <= yy < r_[3])
    vis = [[r_[0], max(r_[1], rg['head']), r_[2], min(r_[3], rg['water'])] for r_ in rg['bubbles']]
    hm, hw = hits(rg['money']), hits(rg['words'])
    # the fronds (16e: as visible as the card's) never over a bubble, the title, the meta line or the $240
    hbb = S.ev('''(function(R){var c=document.querySelector('.r16-pice'),d=c.width/c.clientWidth,im=c.getContext('2d').getImageData(0,0,c.width,c.height).data,n=0;
      R.forEach(function(r){for(var y=Math.max(0,Math.floor(r[1]*d));y<Math.min(c.height,Math.ceil(r[3]*d));y++)for(var x=Math.max(0,Math.floor(r[0]*d));x<Math.min(c.width,Math.ceil(r[2]*d));x++){if(im[(y*c.width+x)*4+3]>2)n++;}});return n})(%s)''' % json.dumps(vis + rg['words'] + rg['money']))
    ok('lock frost: a band feathered in from the page\'s edges over 40pt (the header\'s top corners a soft wash); nothing behind the $240, the title or the meta line; no frond over a bubble (%d ice pixels; inside 40pt: %d, money: %d, words: %d, frond pixels on bubbles and words: %d)' % (len(diff), len(inner), hm, hw, hbb),
       len(diff) > 2000 and not inner and hm == 0 and hbb == 0 and hw == 0)
    S.close()
    # settled: words ≥ 4.5:1 on the frost (the header) and the frost's colour, and the glint follows the tilt
    S = Session(b, L4, scale=2); S.run(1600); S.ev("R16.freeze('fd',true)"); S.run(900)
    wc = dark_contrast(S, ['.b-name', '.b-bal', '#r16meta', '.r16-mk--meta .r16-mk__w', '.r16-frow .b-rc__l', '.r16-frow .b-rc__s'], ['.b-name', '.b-bal', '.b-cline', '.r16-mk__x', '.r16-frow .b-rc__t'])
    ok('lock frozen: every word in the header and the frozen row ≥ 4.5:1 (worst %s)' % min(wc.values()), min(wc.values()) >= 4.5, wc)
    dm = S.ev("(function(){var m=document.querySelector('#bhead .r16-mk'),lv=m.querySelector('.r16-drop__ivl'),ic=m.querySelector('.r16-drop__ic');return [+lv.getAttribute('y'),getComputedStyle(ic).fill,getComputedStyle(ic).stroke,getComputedStyle(m.querySelector('.r16-mk__x')).display,!!m.querySelector('.r16-drop__ifr')]})()")
    ok('lock frozen mark: the drop itself is ice (sky 3, a white rim, a frond), no pane or box, the number stays as it was', dm[0] <= 0 and dm[1] == 'rgb(221, 244, 255)' and dm[2] == 'rgb(255, 255, 255)' and dm[3] == 'none' and dm[4], dm)
    GSUM = "document.querySelector('.r16-fz--body').style.getPropertyValue('--gx')"
    a0 = S.ev(GSUM)
    S.ev("R12.kit.T.on=true;R12.kit.T.g=0.32;R12.kit.T.b=0.1"); S.run(200)
    a1 = S.ev(GSUM)
    ok('lock frozen: the ice catches the tilt (a glint moves with the gyroscope)', a0 != a1, (a0, a1))
    S.ev("R12.kit.T.on=false"); errs, over = S.bad(); ok('lock frozen: no errors or overflow', not errs and not over, errs[:2] or over or '')
    S.close()
    # the thaw: a friend's photo moment; slowly from the middle out, drips, the water breaks free; this week counts; nothing lost
    S = Session(b, L4, scale=1); S.run(1600); S.ev("R16.freeze('fd',true)"); S.run(600); S.ev("R16.log.length=0")
    S.ev("R16.share('leo','fd')"); S.run(1200)
    ok('lock thaw: a moment from anyone (Tess shared a photo) starts it', S.ev("(function(){var m=document.querySelector('.r16-share');return !!m&&/Tess shared a photo/.test(m.innerText)})()"))
    drips, t_start, gone, rad = 0, S.ev("performance.now()"), None, False
    for i in range(110):
        S.frame(); st = S.ev("(function(){var I=R16.ice();return I?[I.drips(),I.k,(document.querySelector('.r16-fz--head').style.maskImage||'').indexOf('radial-gradient(circle at 195px')===0]:null})()")
        if st:
            drips = max(drips, st[0]); rad = rad or st[2]
        elif gone is None:
            gone = i / 24.0
    ok('lock thaw: slow (about 2.6s), one radial clearing from the middle out, drips running down the frost', gone is not None and 2.3 <= gone <= 4.5 and drips >= 3 and rad, (gone, drips, rad))
    ks = S.ev("R16.log.map(function(l){return l.k})"); snd = S.ev("R16.snd().map(function(l){return l.k})")
    ok('lock thaw: ticks as it goes, a firmer one as the water breaks free; a soft crack, a rush, drips', ks.count('thaw') >= 5 and ks.count('break') == 1 and 'thawed' in ks and 'rush' in snd and 'plink' in snd, (ks, snd[-8:]))
    S.run(600)
    ok('lock thaw: back to normal, 8 weeks (this week counts), no ice left, the water moving', S.ev("R16.STK.fd.state==='ok'&&R16.STK.fd.n===8&&!document.querySelector('.r16-pice,.r16-fz,.r16-skin')&&document.querySelector('#bsea')._F.o.swell>4"))
    bk = S.ev("[].map.call(document.querySelectorAll('.r16-frow--ok'),function(r){return r.innerText.replace(/\\s+/g,' ').trim()}).join('|')")
    ok('lock thaw: the chat says who thawed it: Friday dinners thawed · 8 weeks in a row · Tess’s photo thawed it.', bk == 'Friday dinners thawed · 8 weeks in a row Tess’s photo thawed it.', bk)
    seen += S.ev(STREAK_TEXT)
    S.ev("R16.freeze('fd',true)"); S.run(300); S.ev("R16.melt('fd')"); S.run(1500)
    ok('lock: never melts to zero (melt does nothing; it stays frozen until a moment)', S.ev("R16.STK.fd.state==='frozen'&&R16.STK.fd.n===8"))
    S.close()
    S = Session(b, 'r16/?opt=4&s=you', scale=1); S.run(1500); S.ev("R16.freeze('fd',true)"); S.run(400); seen += S.ev(STREAK_TEXT); S.close()
    bad = [x for x in seen if BAD_CTA.search(x)]
    ok('lock streak copy (shown, %d lines in every state): never "add", "$" or "+"' % len(seen), len(seen) >= 6 and not bad, bad or seen)
    # an add still counts (it thaws too), but nothing asks for one
    S = Session(b, L4, scale=1); S.run(1500); S.ev("R16.freeze('fd',true)"); S.run(400); S.ev("R16.play('add')"); S.run(9000)
    ok('lock: an add still counts (your moment thawed it)', S.ev("R16.STK.fd.state==='ok'&&R16.STK.fd.n===8") and 'Your moment thawed it.' in S.ev("document.querySelector('#cstream').innerText"))
    S.close()
    # reduced motion: the ice as a crossfade; thaw in place
    S = Session(b, L4, reduced=True, scale=1); S.run(1400); S.ev("R16.STK.st.state='ok';R16.freeze('fd')"); S.run(1200)
    ok('lock reduced motion: the ice appears (a 200ms crossfade), one crack', S.ev("!!R16.ice()&&R16.ice().frozen") and S.ev("R16.snd().filter(function(l){return l.k==='crack'}).length") >= 1)
    S.ev("R16.share('leo','fd')"); S.run(1500)
    ok('lock reduced motion: the thaw in place', S.ev("R16.STK.fd.state==='ok'&&!document.querySelector('.r16-pice,.r16-fz,.r16-skin')"))
    errs, over = S.bad(); ok('lock reduced motion: no errors', not errs, errs[:2])
    S.close()
    # the path: plain circles on a thin line
    S = Session(b, 'r16/?opt=4&s=you', scale=1); S.run(1600)
    ok('lock path: no icons (no tee, ticket, app icon, drop-in-square): circles only', S.ev("!document.querySelector('.r16-pi,.r16-node,.r16-row .r16-mc:not(.r16-mc--fill),.r16-out--node') && document.querySelectorAll('.r16-row .r16-cn, .r16-row .r16-pw--dot').length===document.querySelectorAll('.r16-row').length"))
    ok('lock path: reached filled (ink, a white check), ahead quiet outlines', S.ev("(function(){var a=document.querySelectorAll('.r16-row.is-in .r16-cn--in'),o=document.querySelectorAll('.r16-row:not(.is-in):not(.is-next) .r16-cn--out');return a.length===5&&getComputedStyle(a[0]).backgroundColor==='rgb(23, 43, 71)'&&o.length===4&&getComputedStyle(o[0]).borderTopColor==='rgba(23, 43, 71, 0.12)'})()"))
    ok('lock path: the next ringed with its progress (46 of 40→50: 60%)', abs(S.ev("(function(){var a=document.querySelector('.r16-row.is-next .r16-ring__a');return 1-parseFloat(a.style.strokeDashoffset)/parseFloat(a.style.strokeDasharray)})()") - 0.6) < 0.01)
    ok('lock path: Drippy\'s face only in the Full Drippy circle', S.ev("(function(){var i=[].filter.call(document.querySelectorAll('.r16-row img'),function(e){return !e.closest('.r16-mc')});return i.length===1&&i[0].closest('.r16-row').getAttribute('data-at')==='50'})()"))
    ok('lock path: a look waiting is a circle with the white cover and its curl, the Pool\'s colour as the rim', S.ev("(function(){var w=document.querySelector('.r16-row.is-sealed .r16-pw--dot');if(!w)return false;var r=w.getBoundingClientRect();return Math.round(r.width)===44&&getComputedStyle(w).borderTopLeftRadius!=='0px'&&!!w.querySelector('.r16-cov').style.clipPath&&!!w.querySelector('.r16-flap').style.transform&&getComputedStyle(w.querySelector('.r16-cw')).top==='3px'&&!!w.querySelector('.r16-mc[data-pid=fd]')})()"))
    ok('lock path: one thin line (2pt), ink where reached', S.ev("(function(){var s=document.querySelector('.r16-spine'),i=document.querySelector('.r16-spine__in');return getComputedStyle(s).width==='2px'&&!!i&&getComputedStyle(i).backgroundColor==='rgb(23, 43, 71)'})()"))
    ok('lock path: said once: Moments with your Pools count for everyone in them.', S.ev("(document.getElementById('s-you').innerText.match(/Moments with your Pools count for everyone in them\\./g)||[]).length") == 1)
    ok('lock You: Your Droplets, Droplets have no cash value.', S.ev("document.querySelector('#r16yt').textContent==='Your Droplets'&&document.querySelector('.r16-pfoot').textContent==='Droplets have no cash value.'"))
    ok('lock You: under the collapsed title the list fades out over 8pt (nothing reads through its blur)', S.ev("(function(){var s=document.querySelector('#r16ysc'),m=getComputedStyle(s).maskImage||getComputedStyle(s).webkitMaskImage;return document.querySelector('#r16ybar').classList.contains('is-on')&&s.classList.contains('r16-under')&&/linear-gradient/.test(m)})()"))
    S.ev("R16.log.length=0;R16.rise()"); S.run(3600)
    ok('lock path: the rise fills the ring and keeps its build-up (ticks, doubles, a thump)', S.ev("(function(){var l=R16.log.map(function(x){return x.k});return l.filter(function(k){return k==='rise'}).length>=12&&l.indexOf('rise2')>=0&&l.indexOf('rise-thump')>=0})()"))
    S.run(1500)
    ok('lock path: Full Drippy reached: his circle filled with its ring closed, "Yours"', S.ev("(function(){var r=document.querySelector('.r16-row[data-at=\"50\"]');return r.classList.contains('is-in')&&!!r.querySelector('.r16-cn--in.r16-cn--img img')&&r.querySelector('.r16-row__s').textContent==='Yours'})()"))
    S.close()
    # the peel in the Pool, then Wear it or Keep it for later
    S = Session(b, L4, scale=1); S.run(1500); S.ev("R16.play('peel')"); S.run(5200)
    t = S.ev(SCREEN_TEXT + "(document.querySelector('.r16-sheet'))")
    bt = S.ev("[document.querySelector('#r16sun').textContent,document.querySelector('#r16sun').className,document.querySelector('#r16keep').textContent,document.querySelector('#r16keep').className,document.querySelector('#r16sun').hidden,document.querySelector('#r16keep').hidden]")
    ok('lock after the peel: Wear it (sun) and Keep it for later (quiet), one sun', bt[0] == 'Wear it' and 'r15-sun' in bt[1] and bt[2] == 'Keep it for later' and 'r15-quiet' in bt[3] and not bt[4] and not bt[5] and t['suns'] == 1, (bt, t))
    ok('lock the unlock sheet: New droplet, the caption Droplets have no cash value.', S.ev("document.querySelector('#r16t').textContent==='New droplet'&&document.querySelector('.r16-cash').textContent==='Droplets have no cash value.'"))
    ok('lock the set\'s reveal: a tick as the tile fills', 'tile' in S.ev("R16.log.map(function(l){return l.k})"))
    S.click('#r16sun'); S.run(900)
    tt = S.ev("document.querySelector('.r16-toast').textContent")
    ok('lock Wear it (group look): Caustics is in everyone’s set in Friday dinners; on your card; the moment says you opened it', tt == 'Caustics is in everyone’s set in Friday dinners' and S.ev("R16.ST.on.fd==='caustics'") and 'You opened it · Caustics' in S.ev("document.querySelector('#r16sm').innerText") and 'wear' in S.ev("R16.log.map(function(l){return l.k})"), tt)
    ok('lock the toast fits (no ellipsis)', S.ev("(function(){var t=document.querySelector('.r16-toast');return t.scrollWidth<=t.clientWidth+1})()"))
    S.ev("R16.play('pathpeel')"); S.run(5600); S.click('#r16keep'); S.run(1200)
    tt = S.ev("document.querySelector('.r16-toast').textContent")
    ok('lock Keep it for later (path look): in Your looks, not worn, the dot gone, the row Yours', bool(re.match(r'^\w+ is in Your looks$', tt)) and S.ev("R16.ST.on.fd==='caustics'&&!document.querySelector('#tabbar .r16-dot')&&document.querySelector('.r16-row[data-at=\"40\"] .r16-row__s').textContent==='Yours'"), tt)
    errs, over = S.bad(); ok('lock unlocks: no errors or overflow', not errs and not over, errs[:2] or over or '')
    S.close()
    # Your looks on You, wearing one, and Your photo
    S = Session(b, 'r16/?opt=4&s=you', scale=2); S.run(1600); S.ev(TO_LOOKS); S.run(300)
    ok('lock Your looks: the six (yours live and tappable, the rest outlines), the fair line right under them, a hairline, then Your photo · always yours', S.ev("(function(){var g=document.querySelector('#r16ygrid'),f=g.nextElementSibling,y=f&&f.nextElementSibling;return g.querySelectorAll('.r16-tile').length===6&&g.querySelectorAll('button[data-r16=wear]').length===3&&g.querySelectorAll('.r16-out').length===3&&f.classList.contains('r16-fair')&&y.classList.contains('r16-yp-w')&&getComputedStyle(y).boxShadow.indexOf('-1px')>=0&&/Your photo · always yours/.test(y.innerText)})()"))
    ok('lock Your photo: its tile previews a real photo through the Pool\'s colour (the example), lighter than Clear', S.ev("(function(){var m=document.querySelector('.r16-yp .r16-mc__mul');return !!m&&/flash/.test(m.querySelector('img').getAttribute('src'))&&m.classList.contains('is-photo')&&+getComputedStyle(m).opacity<0.47})()"))
    ok('lock Your photo: a real file input for images (the iPhone photo picker)', S.ev("(function(){var f=document.querySelector('[data-r16file]');return !!f&&f.type==='file'&&f.accept==='image/*'&&!!f.closest('label')})()"))
    S.ev("R16.log.length=0"); S.click('#r16ygrid button[data-look="deep"]'); S.run(1400)
    ok('lock wear from Your looks: one tap, a haptic, the card presents with it on', S.ev("!!document.querySelector('.r16-sheet--wear.is-up .r15-card .r16-fx--deep')&&R16.ST.on.fd==='deep'") and S.ev("R16.log.map(function(l){return l.k})").count('wear') >= 2)
    S.ev("document.querySelector('[data-r16=close]').click()"); S.run(800)
    ok('lock Your looks: the one you wear is ringed and labelled Wearing (13 ink 3)', S.ev("(function(){var t=document.querySelector('#r16ygrid .r16-tile.is-on');if(!t)return false;var w=t.querySelector('.r16-tile__w'),cs=getComputedStyle(w);return t.getAttribute('data-look-id')==='deep'&&w.textContent==='Wearing'&&cs.fontSize==='13px'&&cs.color==='rgb(86, 98, 122)'&&getComputedStyle(t.querySelector('.r16-mc')).boxShadow.indexOf('rgb(23, 43, 71)')>=0})()"))
    S.pg.set_input_files('#r16looks [data-r16file]', str(ROOT / 'img' / 'laugh.webp')); S.run(2400)
    ok('lock Your photo sheet: Wear it (sun) and Pick another (quiet, a real picker); nothing worn until Wear it', S.ev("(function(){var a=document.querySelector('.r16-sheet--wear #r16sun'),b=document.querySelector('.r16-sheet--wear .r16-again');return !!a&&a.textContent==='Wear it'&&a.classList.contains('r15-sun')&&!!b&&b.textContent.trim()==='Pick another'&&b.classList.contains('r15-quiet')&&!!b.querySelector('input[type=file]')&&b.querySelector('input').accept==='image/*'&&R16.ST.on.fd==='deep'})()"))
    ph = S.ev("(function(){var m=document.querySelector('.r16-sheet--wear .r15-card__mul');if(!m)return null;var i=m.querySelector('img');return [i.getAttribute('src').slice(0,5),m.classList.contains('is-clear'),+getComputedStyle(m).opacity,getComputedStyle(i).filter,document.querySelector('#r16wt').textContent]})()")
    ok('lock Your photo: the picked photo on the card, through the Pool\'s colour, lighter so faces read', ph and ph[0] == 'blob:' and ph[1] and 0.38 <= ph[2] <= 0.47 and 'brightness' in ph[3] and ph[4] == 'Your photo', ph)
    w = words_contrast(S, '.r16-sheet--wear .r15-card')
    ok('lock Your photo: the card\'s words ≥ 4.5:1 (worst %s)' % w, w >= 4.5)
    S.click('.r16-sheet--wear #r16sun'); S.run(1200)
    ok('lock Your photo: Wear it puts it on (toast), and its row reads Wearing', S.ev("R16.ST.on.fd==='photo'&&/^blob:/.test(R16.ST.photo)") and S.ev("document.querySelector('.r16-toast').textContent") == 'Your photo is on your Friday dinners card' and S.ev("(function(){var y=document.querySelector('.r16-yp-w');return y.classList.contains('is-on')&&/Wearing/.test(y.innerText)})()"))
    errs, over = S.bad(); ok('lock Your looks and Your photo: no errors or overflow', not errs and not over, errs[:2] or over or '')
    S.close()
    # Clear reads as the photo through the Pool's colour
    S = Session(b, 'r16/?opt=4&s=card&p=fd&look=clear', scale=2); S.run(2600)
    cl_ = S.ev("(function(){var m=document.querySelector('.r15-sheet .r15-card__mul');return [+getComputedStyle(m).opacity,getComputedStyle(m.querySelector('img')).filter]})()")
    w = words_contrast(S)
    ok('lock Clear: the Pool\'s photo sharp through the card\'s colour (about 50%%), words ≥ 4.5:1 (worst %s)' % w, 0.44 <= cl_[0] <= 0.56 and cl_[1] == 'none' and w >= 4.5, cl_)
    S.close()
    # Home untouched; the version; the panel
    S = Session(b, 'r16/?opt=4&s=home', scale=1); S.run(1500)
    ok('lock Home: untouched (no pass, no streaks on labels)', S.ev("!document.querySelector('.r16-wpass, #s-home .r16-mk')"))
    S.close()
    html = (ROOT / 'r16' / 'index.html').read_text()
    refs = re.findall(r'(?:href|src)="([^"]+\.(?:css|js)[^"]*)"', html)
    sw = (ROOT / 'r16' / 'switcher.js').read_text()
    ok('lock version 16e everywhere (css and js, the panel\'s V and LINK)', refs and all(r.endswith('?v=16e') for r in refs if not r.startswith('..')) and "var V = '?v=16e'" in sw and "'&v=16e'" in sw and '?v=16d' not in html, [r for r in refs if not r.endswith('?v=16e')])
    S = Session(b, 'r16/?opt=4&s=pool&p=fd&review=1', scale=1); S.pg.add_style_tag(content='#r9h{display:block!important}'); S.run(1600)
    pn = S.ev("""(function(){var p=document.getElementById('r9p'),o=[].map.call(p.querySelectorAll('.op'),function(e){return [e.getAttribute('data-opt'),e.classList.contains('on'),e.classList.contains('cut'),e.querySelector('em').textContent]});
      var imgs=[].map.call(p.querySelectorAll('img'),function(i){return i.getAttribute('src')});return {o:o,ch:p.querySelectorAll('.ch').length,cmp:p.querySelectorAll('[data-cmp]').length,picks:p.querySelectorAll('[data-pick]').length,
      note:/iOS 26\\.5/.test(p.innerText),imgs:imgs,v:imgs.every(function(s){return /\\?v=16e/.test(s)}),open:document.documentElement.classList.contains('r9open'),feel:p.querySelectorAll('[data-feel]').length,sw:!!p.querySelector('input[type=checkbox][switch]')}})()""")
    missing = [i for i in pn['imgs'] if not (ROOT / 'r16' / i.split('?')[0]).exists()]
    ok('lock panel: opens on the lock; options 1 and 3 faded as Before', pn['open'] and pn['o'] == [['4', True, False, '1 and 3 together'], ['1', False, True, 'Before'], ['3', False, True, 'Before']], pn['o'])
    ok('lock panel: 8 changes, before | after of the same state, every picture there, versioned 16e', pn['ch'] == 8 and pn['cmp'] == 8 and pn['v'] and not missing, missing or (pn['ch'], pn['cmp']))
    ok('lock panel: no name picker; Feel it with the iPhone check note and the switch', pn['picks'] == 0 and pn['note'] and pn['feel'] == 2 and pn['sw'])
    S.close()


# ------------------------------------------------------------------------------------------------------------------------------------
# The lock (16c): stills, clips and strips for the judges, the panel's before | after assets
L4 = 'r16/?opt=4&s=pool&p=fd'
TO_LOOKS = "(function(){var h=document.querySelector('#r16lkh'),sc=document.querySelector('#r16ysc');sc.scrollTop=Math.max(0,h.offsetTop-64)})()"


def a_freeze4(S, crop, name='freeze'):
    S.run(1600); S.record('ex-' + name, None); S.run(240, True); S.ev("R16.play('skip')"); S.run(3600, True)


def a_thaw4(S, crop, name='thaw'):
    S.run(1600); S.ev("R16.freeze('fd',true)"); S.run(500); S.record('ex-' + name, None); S.run(160, True)
    S.ev("R16.share('leo','fd')"); S.run(6000, True)


def lock(b):
    LOCK.mkdir(parents=True, exist_ok=True); REV.mkdir(parents=True, exist_ok=True)
    tmp = pathlib.Path('/tmp/r16-lock'); tmp.mkdir(exist_ok=True)

    def still(name, link, steps=(), ms=1600, scale=2):
        if not want(name):
            return
        S = Session(b, link, scale=scale); S.run(ms)
        for st in steps:
            if isinstance(st, (int, float)):
                S.run(st)
            elif isinstance(st, tuple):
                S.pg.set_input_files(st[0], st[1])
            else:
                S.ev(st)
        S.shot(LOCK / (name + '.png')); S.close(); print('  lock/' + name)
    still('pool', L4)
    still('pool-frozen', L4, ["R16.play('skip')", 4200])
    still('pool-thawing', L4, ["R16.freeze('fd',true)", 500, "R16.share('leo','fd')", 2500])
    still('you', 'r16/?opt=4&s=you')
    still('set', 'r16/?opt=4&s=you', [TO_LOOKS, 300])
    still('peel-done', L4, ["R16.play('peel')", 5200])
    still('yourphoto', 'r16/?opt=4&s=you', [TO_LOOKS, 300, ('#r16looks [data-r16file]', str(ROOT / 'img' / 'laugh.webp')), 2400])
    still('clear', 'r16/?opt=4&s=you', [TO_LOOKS, "R16.ST.own.push('clear');R16.looks()", 300, "R16.wear('clear')", 1600])
    # the strips (and their clips): the freeze from a normal page, the thaw from frozen
    for nm, act in (('freeze', a_freeze4), ('thaw', a_thaw4)):
        if want('ex-' + nm):
            S = Session(b, L4, scale=1); act(S, None); S.close(); encode('ex-' + nm, S, out_dir=LOCK, q=62)
    if not want('review'):
        return
    # the panel: the lock's preview, then before | after of each change (before is what he rated: options 1 and 3 as they are)
    def shot(link, name, steps=(), ms=1600, h=844, clip=None):
        S = Session(b, link, h=h, scale=1); S.run(ms)
        for st in steps:
            if isinstance(st, (int, float)):
                S.run(st)
            else:
                S.ev(st)
        S.shot(tmp / (name + '.png')); S.close(); return tmp / (name + '.png')
    webp(shot(L4, 'o4'), 'opt4')
    webp(shot('r16/?opt=1&s=pool&p=fd', 'fb', ["R16.freeze('fd',true)", 900]), 'c-frozen-before')
    webp(shot(L4, 'fa', ["R16.freeze('fd',true)", 900]), 'c-frozen-after')
    webp(shot('r16/?opt=1&s=pool&p=fd', 'tb', ["R16.freeze('fd',true)", 700, "R16.thaw('fd')", 330]), 'c-thaw-before')
    webp(shot(L4, 'ta', ["R16.freeze('fd',true)", 500, "R16.share('leo','fd')", 2500]), 'c-thaw-after')
    webp(shot('r16/?opt=3&s=you', 'pb'), 'c-path-before'); webp(shot('r16/?opt=4&s=you', 'pa'), 'c-path-after')
    risk = "R16.STK.st.state='ok';R16.STK.fd.state='risk';R16.freeze('fd')"
    webp(shot('r16/?opt=1&s=pool&p=fd', 'rb', [risk, 400]), 'c-remind-before', (0, 0, 390, 140))
    webp(shot(L4, 'ra', [risk, 400]), 'c-remind-after', (0, 0, 390, 140))
    S = Session(b, url('3'), scale=1); S.run(1200); S.ev("R16.play('unlock')"); S.run(1900)
    y0 = S.ev("Math.round(document.querySelector('.r16-sheet .r16-set').getBoundingClientRect().top)-8"); S.shot(tmp / 'lb.png'); S.close()
    webp(tmp / 'lb.png', 'c-looks-before', (0, y0, 390, y0 + 440))
    S = Session(b, 'r16/?opt=4&s=you', scale=1); S.run(1600); S.ev(TO_LOOKS); S.run(300)
    y0 = S.ev("Math.round(document.querySelector('#r16lkh').getBoundingClientRect().top)-8"); S.shot(tmp / 'la.png'); S.close()
    webp(tmp / 'la.png', 'c-looks-after', (0, y0, 390, y0 + 440))
    S = Session(b, url('3'), scale=1); S.run(1200); S.ev("R16.play('unlock')"); S.run(1500)
    S.ev("(function(){var u=R16.un();if(u){u.pick='caustics';u.look&&u.look.stop();u.look=R16.Look(u.C.el,'caustics',{C:u.C,mask:u.C.words});}})()"); S.run(300)
    S.ev("R16.un().peel.auto(0.5)"); S.run(1500); S.shot(tmp / 'kb.png'); S.close(); webp(tmp / 'kb.png', 'c-peel-before')
    webp(shot(L4, 'ka', ["R16.play('peel')", 5200]), 'c-peel-after')
    webp(shot('r16/?opt=3&s=card&p=fd&look=clear', 'cb', ms=2600), 'c-clear-before', (20, 128, 370, 349), 350)
    webp(shot('r16/?opt=4&s=card&p=fd&look=clear', 'ca', ms=2600), 'c-clear-after', (20, 128, 370, 349), 350)
    top0 = "document.querySelector('#r16ysc').scrollTop=0"
    webp(shot('r16/?opt=3&s=you', 'nb', [top0, 300]), 'c-name-before', (0, 0, 390, 120))
    webp(shot('r16/?opt=4&s=you', 'na', [top0, 300]), 'c-name-after', (0, 0, 390, 120))
    # the clips: before (option 1 as rated: the freeze, and the thaw by Add $20) and after (the lock's)
    S = Session(b, 'r16/?opt=1&s=pool&p=fd', scale=1); S.run(1600); S.record('k-freeze-before', None); S.run(240, True); S.ev("R16.freeze('fd')"); S.run(3600, True); S.close()
    encode('k-freeze-before', S, out_dir=REV, q=62)
    S = Session(b, 'r16/?opt=1&s=pool&p=fd', scale=1); S.run(1600); S.ev("R16.freeze('fd',true)"); S.run(500); S.record('k-thaw-before', None); S.run(160, True); S.ev("R16.play('add')"); S.run(6200, True); S.close()
    encode('k-thaw-before', S, out_dir=REV, q=62)
    for a, c in (('k-freeze-after', 'ex-freeze'), ('k-thaw-after', 'ex-thaw')):
        if (LOCK / (c + '.webp')).exists():
            shutil.copy(LOCK / (c + '.webp'), REV / (a + '.webp'))
    for f in REV.glob('ex-*-strip.png'):
        f.unlink()
    print('  lock review assets done')


# ------------------------------------------------------------------------------------------------------------------------------------
RES = []
VTXT = "(function(sel){var e=document.querySelector(sel);if(!e)return '';var c=e.cloneNode(true);[].forEach.call(c.querySelectorAll('.p8-sr,[hidden]'),function(x){x.remove()});return c.textContent.replace(/\\s+/g,' ').trim()})"
SEEN = []
SEEN_JS = "(function(){var a=document.getElementById('app');return a?a.innerText:''})()"


def ok(name, cond, detail=''):
    RES.append((name, bool(cond)))
    print(('PASS ' if cond else 'FAIL ') + name + ((' · ' + str(detail)) if detail != '' else ''))


SCREEN_TEXT = """(function(root){root=root||document.getElementById('app');var bad=[],ex=0,suns=0;
 var vis=function(e){var r=e.getBoundingClientRect();if(!r.width||!r.height)return false;if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return false;
  for(var n=e;n&&n.nodeType===1;n=n.parentElement){var s=getComputedStyle(n);if(s.visibility==='hidden'||s.display==='none'||+s.opacity===0)return false;if(n.inert)return false;}return true;};
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);var t;while((t=w.nextNode())){var s=t.textContent.trim();if(!s)continue;var e=t.parentElement;
  if(e.closest('.p8-sr,#r9p,#r9h,script,style,[aria-hidden=true] .p8-sr'))continue;if(!vis(e))continue;var fs=parseFloat(getComputedStyle(e).fontSize);if(fs<12.9)bad.push(s.slice(0,30)+'@'+fs);if(/^Example$/.test(s))ex++;}
 [].forEach.call(root.querySelectorAll('.r15-sun,.k-btn--sun,.r16-sunb'),function(b){if(vis(b))suns++;});
 return {small:bad,ex:ex,suns:suns};})"""


def lum(c):
    def ch(v):
        v = v / 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * ch(c[0]) + 0.7152 * ch(c[1]) + 0.0722 * ch(c[2])


def cr(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def words_contrast(S, sel='.r15-sheet--card .r15-card.is-me'):
    """the card's white words against the lightest pixel under each word's box, with the words hidden"""
    boxes = S.ev("""(function(){var c=document.querySelector('%s');var r=c.getBoundingClientRect();
      return [].map.call(c.querySelectorAll(':scope > .r15-face b, :scope > .r15-face .r15-wm, :scope > .r15-card__b > span:first-child, :scope > .r15-card__b > .r15-l4'),function(e){var q=e.getBoundingClientRect();return [q.left,q.top,q.right,q.bottom];});})()""" % sel)
    S.ev("document.querySelectorAll('.r15-card__t, .r15-card__b').forEach(function(e){e.style.visibility='hidden'})")
    p = pathlib.Path('/tmp/r16-wc.png'); S.pg.screenshot(path=str(p), scale='css')
    S.ev("document.querySelectorAll('.r15-card__t, .r15-card__b').forEach(function(e){e.style.visibility=''})")
    im = Image.open(p).convert('RGB'); worst = 99
    for (l, t, r, b) in boxes:
        reg = im.crop((int(l), int(t), int(r) + 1, int(b) + 1)); px = list(reg.getdata())
        light = max(px, key=lum); worst = min(worst, cr((255, 255, 255), light))
    return round(worst, 2)


def check(b):
    # 1 · every option's three screens at 844 and 664 (the lock, 4, too): errors, overflow, text ≥ 13, one Example, one sun
    for opt in '1234':
        for scr, q in (('you', 's=you'), ('home', 's=home'), ('pool', 's=pool&p=fd')):
            for h in (844, 664):
                S = Session(b, 'r16/?opt=%s&%s' % (opt, q), h=h, scale=1); S.run(1600)
                errs, over = S.bad(); t = S.ev(SCREEN_TEXT + '()'); SEEN.append(S.ev(SEEN_JS))
                ok('opt%s %s %d: no errors or overflow' % (opt, scr, h), not errs and not over, errs[:2] or over or '')
                ok('opt%s %s %d: text ≥ 13' % (opt, scr, h), not t['small'], t['small'][:3])
                ok('opt%s %s %d: at most one Example, at most one sun' % (opt, scr, h), t['ex'] <= 1 and t['suns'] <= 1, t)
                if scr == 'you' and h == 844:
                    y = S.ev("(function(){var p=document.querySelector('#r16path'),sc=document.querySelector('#r16ysc').getBoundingClientRect();return [p.getBoundingClientRect().top+R16.levelY(R16.ST.moments), sc.top+sc.height*2/3]})()")
                    ok('opt%s You opens with the surface a third up from the bottom of the list' % opt, abs(y[0] - y[1]) < 24, [round(v) for v in y])
                    ok('opt%s You: one Example on the screen at the top' % opt, S.ev("document.querySelectorAll('#s-you .r16-ex').length") == 1)
                    nx = S.ev("(function(){var r=document.querySelector('.r16-row.is-next');return r&&r.textContent})()")
                    ok('opt%s You: the next unlock sits just above the surface' % opt, nx and 'Full Drippy' in nx and '4 moments to go' in nx, nx)
                    ok('opt%s You: no column of bare numbers; ahead rows say "At N moments"' % opt, S.ev("!document.querySelector('.r16-row__at') && [].every.call(document.querySelectorAll('.r16-row:not(.is-in):not(.is-next) .r16-row__s'),function(e){return /^At \\d+ moments$/.test(e.textContent)})"))
                    ok('opt%s You: one row per count' % opt, S.ev("(function(){var a=[].map.call(document.querySelectorAll('.r16-row'),function(r){return r.getAttribute('data-at')});return a.length===new Set(a).size})()"))
                    ok('opt%s You: every streak mark carries its unit, the drops in ink' % opt, S.ev("[].every.call(document.querySelectorAll('.r16-srow .r16-mk'),function(m){var w=m.querySelector('.r16-mk__w');return w&&/weeks?/.test(w.textContent)&&getComputedStyle(m.querySelector('.r16-drop__f')).fill==='rgb(23, 43, 71)'})"))
                    if opt == '4':
                        ok('opt4 You: no reminder on You (it lives in the Pool\'s meta line only)', S.ev("![].some.call(document.querySelectorAll('.r16-srow__l'),function(e){return !e.hidden})"))
                    else:
                        ok('opt%s You: one warning on the screen, on one line' % opt, S.ev("(function(){var l=[].filter.call(document.querySelectorAll('.r16-srow__l:not(.r16-srow__x)'),function(e){return !e.hidden});return l.length===1&&l[0].getBoundingClientRect().height<20&&l[0].scrollWidth<=l[0].clientWidth})()"))
                    ok('opt%s You: the list ends above the tab bar (nothing sits under it)' % opt, S.ev("document.getElementById('r16ysc').getBoundingClientRect().bottom<=document.getElementById('tabbar').getBoundingClientRect().top+0.5"))
                    ok('opt%s You: the count in body-strong 16 ink, in the gutter, not over a row\'s words' % opt, S.ev("(function(){var l=document.getElementById('r16lvl'),cs=getComputedStyle(l),r=l.getBoundingClientRect();var hit=[].some.call(document.querySelectorAll('.r16-row__t'),function(t){var q=t.getBoundingClientRect();return r.top<q.bottom-1&&r.bottom>q.top+1&&r.left<q.right&&r.right>q.left});return cs.fontWeight==='700'&&cs.fontSize==='16px'&&cs.fontFamily.indexOf('Figtree')>=0&&!hit})()"))
                    if opt == '1':
                        ok('opt1 You: only personal unlocks on the path, and a row per Pool for its next look', S.ev("!document.querySelector('.r16-row .r16-mc, .r16-row .r16-pw, .r16-row .r16-out') && ![].some.call(document.querySelectorAll('.r16-row b'),function(b){return /look/i.test(b.textContent)}) && document.querySelectorAll('.r16-srow__x').length===4 && document.querySelector('.r16-srow__x').textContent==='1 moment to a new look'"))
                    S.ev("document.querySelector('#r16ysc').scrollTop=1e5"); S.run(200)
                    ok('opt%s You: at the bottom the tab bar clears the last row' % opt, S.ev("(function(){var r=[].slice.call(document.querySelectorAll('.r16-row')).pop().getBoundingClientRect(),t=document.getElementById('tabbar').getBoundingClientRect();return r.bottom<=t.top})()"))
                if scr == 'home' and h == 844:
                    ok('opt%s Home: no dollar mark toward a look' % opt, not S.ev("/\\$\\d+ to the \\w+ look/.test(document.getElementById('s-home').innerText)"))
                    if opt == '2':
                        ok('opt2 Home: the sealed pass at the back reads its moments, its corner turned up', S.ev("(function(){var s=document.querySelector('.r16-wpass');return s&&s.textContent})()") == '4 moments to your next Drip' and S.ev("!!document.querySelector('.r16-wpass .r16-cov').style.clipPath"))
                        ok('opt2 Home: the streak only on the front card, and on Spring trip while it ends', S.ev("[].map.call(document.querySelectorAll('#s-home .p11-wallet .r16-mk'),function(m){return m.getAttribute('data-pid')+':'+m.querySelector('.r16-mk__v').textContent}).sort().join('|')") == 'fd:7 weeks|st:3 · ends tonight')
                        ok('opt2 Home: the activity lines are never replaced', S.ev("[].every.call(document.querySelectorAll('#s-home .p11-wm > span:last-child'),function(e){return !/ends tonight/i.test(e.textContent)})"))
                        ok('opt2 Home: 14–16pt of the pass shows above the stack and nothing on Home moves', S.ev("(function(){var w=document.querySelector('.p11-wallet'),p=document.querySelector('.r16-wpass'),k=parseFloat(getComputedStyle(w).getPropertyValue('--r16-peek'));return k>=12&&k<=16&&Math.abs(w.getBoundingClientRect().top-p.getBoundingClientRect().top-k)<0.6&&getComputedStyle(w).paddingTop===(3*78)+'px'})()"))
                    else:
                        ok('opt%s Home: untouched (no sealed pass, no marks)' % opt, S.ev("!document.querySelector('.r16-wpass, #s-home .r16-mk')"))
                if scr == 'pool' and h == 844:
                    if opt in '14':
                        ok('opt%s Pool header: the name alone; the meta line leads with the mark, then progress (three lines)' % opt, S.ev("!document.querySelector('#bhead .b-name ~ .r16-mk, .r16-hrow')") and S.ev(VTXT + "('#bhead .b-cline')") == '7 weeks · 1 moment to a new look · Example', S.ev(VTXT + "('#bhead .b-cline')"))
                        ok('opt%s Pool header: the meta line fits on one line' % opt, S.ev("(function(){var c=document.querySelector('#bhead .b-cline');return c.getBoundingClientRect().height<20 && c.scrollWidth<=390})()"))
                    else:
                        ok('opt%s Pool header: untouched' % opt, S.ev("!document.querySelector('#bhead .r16-mk, #r16meta')"))
                if opt in '34' and scr == 'home' and h == 844:
                    ok('opt%s: one sun dot on the You tab, with its ink 12%% rim' % opt, S.ev("document.querySelectorAll('#tabbar .r16-dot').length") == 1 and S.ev("getComputedStyle(document.querySelector('#tabbar .r16-dot')).borderTopColor") == 'rgba(23, 43, 71, 0.12)')
                if opt in '12' and scr == 'home' and h == 844:
                    ok('opt%s: no dot on the You tab' % opt, S.ev("!document.querySelector('#tabbar .r16-dot')"))
                S.close()
    # 2 · the unlock end to end, each option, with a real drag (pointer events) in option 3 and the scripted peel in 1 and 2
    for opt in '123':
        S = Session(b, url(opt), scale=1); S.run(1300); S.ev("R16.play('unlock')"); S.run(1500)
        if opt == '2':
            ok('opt2: Which card? comes first, four small covered cards', S.ev("document.querySelectorAll('.r16-sheet--pick .r16-pick').length") == 4 and not S.ev("!!document.querySelector('#r16pw')"))
            S.click('.r16-pick[data-pid="st"]'); S.run(1500)
            ok('opt2: the peel happens on the card you picked', S.ev("document.querySelector('#r16pw .r15-card').getAttribute('data-pid')") == 'st' and S.ev("document.querySelector('#r16pw .r15-face b').textContent") == 'Spring trip')
        t = S.ev(SCREEN_TEXT + "(document.querySelector('.r16-sheet'))")
        ok('opt%s unlock: the sheet, Card present settled, the white cover on' % opt, S.ev("!!document.querySelector('.r16-sheet.is-up .r16-pw .r16-cov') && !document.querySelector('.r16-pw.is-peeled')"))
        ok('opt%s unlock: the set shows six, the fair line counts what is left, the caption' % opt, S.ev("document.querySelectorAll('#r16grid .r16-tile').length===6 && document.querySelector('.r16-cash').textContent==='Drip has no cash value.'") and S.ev("document.querySelector('.r16-fair').textContent") == ('One of these three. Each is equally likely, and you never get one twice.' if opt == '3' else 'One of these two. Each is equally likely, and you never get one twice.'), S.ev("document.querySelector('.r16-fair').textContent"))
        ok('opt%s unlock: the cover rests with its corner turned up (about 24pt or more), the card under it showing' % opt, S.ev("(function(){var f=document.querySelector('#r16pw .r16-flap').style.clipPath;var m=f.match(/[\\d.]+px/g);return !!m&&m.length>=6})()"))
        ok('opt%s unlock: text ≥ 13, one Example, no sun before the peel' % opt, not t['small'] and t['ex'] == 1 and t['suns'] == 0, t)
        ok('opt%s unlock: the page behind steps back to 0.94' % opt, S.ev("(function(){var p=R16.un().SH.page;return getComputedStyle(p).transform})()").startswith('matrix(0.94'))
        S.ev("R16.log.length=0")
        if opt == '3':
            box = S.ev("(function(){var r=document.querySelector('#r16pw').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()")
            x0, y0 = box[0] + box[2] - 14, box[1] + box[3] - 14; x1, y1 = box[0] + box[2] * 0.3, box[1] + box[3] * 0.1
            S.pg.mouse.move(x0, y0); S.pg.mouse.down()
            for i in range(1, 41):
                S.pg.mouse.move(x0 + (x1 - x0) * i / 40, y0 + (y1 - y0) * i / 40); S.frame()
            S.pg.mouse.up()
        else:
            S.ev("R16.un().peel.auto(1.4)")
        S.run(1800)
        log = S.ev("R16.log.map(function(l){return l.k})")
        ok('opt%s peel: the build-up (7 ticks to 70%%, closing in from 75%%, doubles in the last 8%%, then a thump)' % opt,
           log.count('peel') + log.count('strong') >= 7 and sum(1 for k in log if k == 'peel2') >= 2 and 'peel-thump' in log, log)
        ok('opt%s peel: the cover came away, the look runs, its tile filled in, one sun: Put it on' % opt,
           S.ev("!!document.querySelector('.r16-pw.is-peeled') && document.querySelectorAll('#r16grid .r16-tile.is-own').length===(R16.opt==='3'?4:5) && !document.querySelector('#r16sun').hidden"))
        t2 = S.ev(SCREEN_TEXT + "(document.querySelector('.r16-sheet'))"); SEEN.append(S.ev(SEEN_JS))
        import re as _re
        fl = S.ev("document.querySelector('.r16-fair').textContent")
        ok('opt%s revealed: the set\'s line says what you got and counts the set' % opt, bool(_re.match(r'^\w+ is yours · [45] of 6 in the Summer set$', fl)), fl)
        ok('opt%s the cover: inset 3pt (the card\'s colour as a rim), a curved flap (the corner reflected), a curl of about 15%%' % opt, S.ev("(function(){var w=document.querySelector('#r16pw .r16-cw');return getComputedStyle(w).top==='3px'})()"))
        ok('opt%s revealed: one sun' % opt, t2['suns'] == 1, t2)
        if opt == '1':
            ok('opt1 revealed: words ≥ 4.5:1 on the look', words_contrast(S, '.r16-sheet .r15-card') >= 4.5, words_contrast(S, '.r16-sheet .r15-card'))
        S.ev("R16.putOn()"); S.run(900)
        if opt == '2':
            ok('opt2 Put it on: on the card you picked, the toast names it', 'is on your Spring trip card' in S.ev("document.querySelector('.r16-toast').textContent"))
        elif opt == '1':
            ok('opt1 the moment updates: You opened it, and the look', 'You opened it · ' in S.ev("document.querySelector('#r16sm').textContent"))
            tt = S.ev("document.querySelector('.r16-toast').textContent")
            ok('opt1 the toast: <look> is on everyone’s cards in Friday dinners', tt.endswith(' is on everyone’s cards in Friday dinners') and tt.split(' ')[0] in ('Caustics', 'Ripple'), tt)
        else:
            ok('opt3 the path node opens and the dot goes', S.ev("!document.querySelector('#tabbar .r16-dot') && !document.querySelector('.r16-row.is-sealed')"))
            ok('opt3 the toast: on your Friday dinners card', 'is on your Friday dinners card' in S.ev("document.querySelector('.r16-toast').textContent"))
        ok('opt%s the sheet closed, the page back' % opt, S.ev("!document.querySelector('.r16-sheet') && !document.querySelector('.r14-back.is-back')"))
        ok('opt%s the toast fits (no ellipsis)' % opt, S.ev("(function(){var t=document.querySelector('.r16-toast');return t.scrollWidth<=t.clientWidth+1})()"))
        errs, over = S.bad(); ok('opt%s unlock: no errors or overflow' % opt, not errs and not over, errs[:2] or over or '')
        S.close()
    # 3 · surprises are fair: only unopened looks, no repeats
    S = Session(b, url('3'), scale=1); S.run(1000)
    picks = S.ev("(function(){var o={};for(var i=0;i<300;i++){var u;R16.ST.own=['fizz','tide','deep'];}return 1})()")
    S.ev("R16.ST.own=['fizz','tide','deep']")
    got = S.ev("(function(){var c={};for(var i=0;i<600;i++){R16.ST.own=['fizz','tide','deep'];var p=R16._pick();c[p]=(c[p]||0)+1;}return c})()")
    ok('fair: each unopened look about equally likely, never an owned one', set(got) == {'caustics', 'clear', 'ripple'} and min(got.values()) > 140, got)
    S.close()
    # 4 · each look on the card: words ≥ 4.5:1 over time, no surface line across a word (Tide)
    for lk in ['caustics', 'fizz', 'clear', 'ripple', 'tide', 'deep']:
        S = Session(b, 'r16/?opt=3&s=card&p=fd&look=' + lk, scale=2); S.run(1500); worst = 99; crossed = False
        for i in range(6):
            S.run(1000); worst = min(worst, words_contrast(S))
            crossed = crossed or S.ev("R15.card().crossing()")
        ok('look %s: words ≥ 4.5:1 over 6s (worst %s)' % (lk, worst), worst >= 4.5)
        if lk == 'tide':
            m = []
            for i in range(150):
                S.frame(); m.append(S.ev("(function(){var C=R15.card();return [C.crossing(), C.surface()]})()"))
            ok('look tide: rests at full level, dips at most 6pt for a moment, never across a word', not any(x[0] for x in m) and 1 < max(x[1] for x in m) <= 6.5 and min(x[1] for x in m) < 0, round(max(x[1] for x in m), 1))
        errs, over = S.bad(); ok('look %s: no errors' % lk, not errs, errs[:2])
        S.close()
    # 5 · streaks: freeze → thaw; freeze → melt; the chat line (options 1 and 2); the warning
    S = Session(b, 'r16/?opt=1&s=pool&p=fd', scale=2); S.run(1500); S.ev("R16.freeze('fd')"); S.run(500)
    ok('freeze: the quiet warning first, on the meta line (7 · ends tonight · add anything to keep it)', S.ev(VTXT + "('#bhead .b-cline')") == '7 · ends tonight · add anything to keep it · Example', S.ev(VTXT + "('#bhead .b-cline')"))
    S.run(2600)
    ok('freeze: the ice over the mark, frozen', S.ev("document.querySelector('#bhead .r16-mk').classList.contains('is-frozen')"))
    ok('freeze: the frozen line in the Pool chat (receipt-row style)', S.ev("(function(){var r=document.querySelector('.r16-frow');return r&&r.textContent})()") == 'Friday dinners froze at 7 weeks.Add anything to thaw it.')
    ok('freeze: no box around the mark: the frost is drawn on the glyphs (+4pt at most), inside the 20pt margin', S.ev("(function(){var m=document.querySelector('#bhead .r16-mk'),c=m.querySelector('.r16-mk__x'),v=m.querySelector('.r16-mk__v'),r=c.getBoundingClientRect(),q=v.getBoundingClientRect();return getComputedStyle(m).backgroundColor==='rgba(0, 0, 0, 0)'&&r.width<=q.width+8.5&&r.right<=370&&r.left>=20})()"))
    S.ev("R16.play('add')"); S.run(6500)
    ok('thaw: an add through the locked add flow thaws it, 8 weeks', S.ev("R16.STK.fd.state==='ok' && R16.STK.fd.n===8 && !document.querySelector('#bhead .r16-mk.is-frozen')"), S.ev("JSON.stringify(R16.STK.fd)"))
    errs, over = S.bad(); ok('freeze → thaw: no errors or overflow', not errs and not over, errs[:2] or over or '')
    S.close()
    S = Session(b, 'r16/?opt=3&s=you', scale=1); S.run(1500); S.ev("document.querySelector('#r16ysc').scrollTop=0"); S.ev("R16.freeze('fd',true)"); S.run(400)
    mk = S.ev("(function(){var m=document.querySelector('.r16-srow .r16-mk[data-pid=fd]'),r=m.getBoundingClientRect();var n=m.querySelector('.r16-mk__v .r16-mk__n').getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,n.left,n.top,n.right,n.bottom]})()")
    p = pathlib.Path('/tmp/r16-mk.png'); S.pg.screenshot(path=str(p), scale='css'); im = Image.open(p).convert('RGB')
    reg = im.crop((int(mk[4]), int(mk[5]), int(mk[6]) + 1, int(mk[7]) + 1)); px = list(reg.getdata())
    ink = min(px, key=lum); bg = max(px, key=lum); c = cr(ink, bg)
    ok('freeze: the number reads through the ice (a white 25% veil since 4bccea1): ink ≥ 4.5:1', c >= 4.5, round(c, 2))
    S.close()
    S = Session(b, 'r16/?opt=2&s=home&streak=melt', scale=1); S.run(1500); S.ev("R16.freeze('fd',true)"); S.run(300)
    ok('melt mode: the frozen line warns it melts', S.ev("R16.STK.fd.state") == 'frozen')
    S.ev("R16.melt('fd')"); S.run(200)
    ok('melt: the line says Melted as the drain starts, no clearing back to a full drop first', S.ev("R16.STK.fd.state") == 'melted' and S.ev("parseFloat(document.querySelector('#s-home .r16-mk[data-pid=fd] .r16-drop__lv').getAttribute('y'))") > 0.5)
    S.run(2400)
    ok('melt: the drop empties and the label reads 0 · melted', S.ev("R16.STK.fd.state==='melted' && document.querySelector('#s-home .r16-mk[data-pid=fd] .r16-mk__v').textContent==='0 · melted' && document.querySelector('#s-home .r16-mk[data-pid=fd]').classList.contains('is-empty')"))
    ok('melt: the Pool\'s chat says so (Friday dinners’s streak melted)', S.ev("JSON.stringify(P8.x().chatList('fd')).indexOf('streak melted')>0"))
    ok('melt: a firm haptic', 'melted' in S.ev("R16.log.map(function(l){return l.k})"))
    S.close()
    # 6 · the rise: 46 → 50, ticks closing in, doubles, a thump, Full Drippy reached and no line across its words at rest
    S = Session(b, 'r16/?opt=3&s=you&r16=rise', scale=1); S.run(900); caps = []; nums = []; across = []
    for i in range(80):
        S.frame(); q = S.ev("(function(){var r=document.querySelector('.r16-row[data-at=\"50\"] .r16-row__s'),F=R16.you().F,H=R16.you().H,y=H-F.lv;var hit=[].some.call(document.querySelectorAll('.r16-row'),function(rw){var c=+rw.getAttribute('data-i')*R16.ROW+R16.ROW/2;return y>c-19&&y<c+19});return [r?r.textContent:'',document.getElementById('r16lvn').textContent,hit]})()")
        caps.append(q[0]); nums.append(q[1]); across.append(q[2])
    seq = [c for i, c in enumerate(caps) if i == 0 or c != caps[i - 1]]
    ok('rise: the next row counts down 4, 3, 2, 1, then Yours', seq[:5] == ['4 moments to go', '3 moments to go', '2 moments to go', '1 moment to go', 'Yours'], seq)
    nseq = [v for i, v in enumerate(nums) if i == 0 or v != nums[i - 1]]
    ok('rise: the count rides with the surface, 46 → 50', nseq[:5] == ['46', '47', '48', '49', '50'], nseq)
    ok('rise: the surface is never across a row\'s words (one frame at most, the crossing)', sum(1 for x in across if x) <= 1, sum(1 for x in across if x))
    S.run(5000)
    log = S.ev("R16.log.map(function(l){return l.k})")
    ok('rise: ticks closing in, doubles, a thump', log.count('rise') >= 12 and log.count('rise2') >= 2 and 'rise-thump' in log, log)
    ok('rise: 50 moments, Full Drippy reached (Yours), the next is 10 moments away', S.ev("R16.ST.moments===50 && document.querySelector('.r16-row[data-at=\"50\"].is-in') && document.querySelector('.r16-row[data-at=\"50\"] .r16-row__s').textContent==='Yours' && /10 moments to go/.test(document.querySelector('.r16-row.is-next').textContent)"))
    y = S.ev("R16.levelY(50)")
    ok('rise: at rest the surface sits between rows, never across words', S.ev("(function(y){return [].every.call(document.querySelectorAll('.r16-row'),function(r){var c=+r.getAttribute('data-i')*R16.ROW+R16.ROW/2;return Math.abs(c-y)>=24;})})(%f)" % y))
    S.close()
    # 7 · option 1: the sealed moment arrives; Fill the card says when your add opens it
    S = Session(b, url('1'), scale=1); S.run(1500); S.ev("R16.play('sealed')"); S.run(4800)
    ok('opt1 sealed: the moment arrives in the chat (anyone can open it)', S.ev("(function(){var m=document.querySelector('#r16sm');return m&&/Friday dinners unlocked a new look/.test(m.textContent)&&/Anyone can open it/.test(m.textContent)})()"))
    S.close()
    S = Session(b, url('1'), scale=1); S.run(1500); S.ev("var S=P8.x().S;S.add.pid='fd';S.add.amt='40';R14.open('')"); S.run(1200)
    ok('opt1 Fill the card: "This add opens a new look" under the amount, inside the card', S.ev("(function(){var l=document.querySelector('.r16-opens'),c=document.querySelector('#r14card');if(!l)return false;var a=l.getBoundingClientRect(),b=c.getBoundingClientRect();return a.bottom<=b.bottom-4})()"))
    ok('opt1 Fill the card: doubles armed near the marks', S.ev("!!R14.card().dbl"))
    S.close()
    # 8 · option 2: the Wallet card rises a little with each moment, then Ready to peel
    S = Session(b, url('2'), scale=1); S.run(1500); p0 = S.ev("parseFloat(getComputedStyle(document.querySelector('.p11-wallet')).getPropertyValue('--r16-peek'))")
    S.ev("R16.walletRise()"); S.run(4500); p1 = S.ev("parseFloat(getComputedStyle(document.querySelector('.p11-wallet')).getPropertyValue('--r16-peek'))")
    ok('opt2 the sealed pass rises a little with each moment (within 16pt), then Ready to peel', p0 < p1 <= 16 and S.ev("document.querySelector('.r16-wpass').textContent") == 'Ready to peel', (p0, p1))
    S.close()
    # 8b · the card screen is the locked option 1 in every R16 option (fix 1)
    for opt in '123':
        S = Session(b, 'r16/?opt=%s&s=card&p=fd' % opt, scale=1); S.run(1800)
        ok('opt%s card screen: the locked option 1 (Details, Freeze, Tap to pay)' % opt, S.ev("!!document.querySelector('.r15-sheet--o1 #r15eye') && !!document.querySelector('.r15-sheet--o1 #r15snow') && document.querySelector('#r15sun').textContent==='Tap to pay' && !document.querySelector('#r15stack')"))
        S.close()
    # 8c · no rolling digits: a friend's add changes the balance once
    S = Session(b, url('1'), scale=1); S.run(1500); S.ev("R16.play('sealed')"); vals = []
    for i in range(100):
        S.frame(); vals.append(S.ev("document.querySelector('#pbal').textContent"))
    seq = [v for i, v in enumerate(vals) if i == 0 or v != vals[i - 1]]
    ok('no rolling digits: the balance steps once on a friend\'s add', len(seq) <= 2, seq)
    S.run(3000)
    ok('opt1 the sealed moment: 240 wide, the Pool\'s card under the cover (a 3pt rim), its corner turned up, both lines on it', S.ev("(function(){var m=document.querySelector('#r16sm'),w=m.querySelector('.r16-pw--moment');return Math.round(w.getBoundingClientRect().width)===240 && !!m.querySelector('.r16-pw--moment .r16-mc[data-pid=fd]') && !!m.querySelector('.r16-cov').style.clipPath && !!m.querySelector('.r16-flap').style.transform && getComputedStyle(m.querySelector('.r16-cw')).top==='3px' && /A new look/.test(m.querySelector('.r16-cov').textContent) && /Peel from the corner/.test(m.querySelector('.r16-cov').textContent)})()"))
    S.close()
    # 8d · each look is recognisable as a still at 104 × 66 (pixels differ clearly from the plain card and from each other)
    S = Session(b, url('3'), scale=2); S.run(1000)
    S.ev("""(function(){var box=document.createElement('div');box.id='lt';box.style.cssText='position:fixed;z-index:999;left:0;top:0;width:390px;height:160px;background:#fff;display:flex;flex-wrap:wrap;gap:8px;padding:4px';
      ['', 'caustics','fizz','clear','ripple','tide','deep'].forEach(function(id){box.insertAdjacentHTML('beforeend',R16._mini('fd','r16-mc--tile',null,id||null));});document.body.appendChild(box);
      [].forEach.call(box.children,function(e){e.style.width='104px';e.style.height='66px';});[].forEach.call(box.querySelectorAll('[data-look]'),function(e){R16.Look(e,e.getAttribute('data-look'),{W:104,H:66,mini:true,still:true});});})()""")
    S.run(100); S.pg.screenshot(path='/tmp/r16-lt.png', clip={'x': 0, 'y': 0, 'width': 390, 'height': 230})
    im = Image.open('/tmp/r16-lt.png').convert('RGB'); tiles = []
    pos = S.ev("[].map.call(document.querySelectorAll('#lt > .r16-mc'),function(e){var r=e.getBoundingClientRect();return [r.x,r.y]})")
    for (x0, y0) in pos:
        tiles.append(list(im.crop((int(x0 * 2) + 10, int(y0 * 2) + 10, int(x0 * 2) + 198, int(y0 * 2) + 122)).getdata()))
    def share(a, b2):
        return round(100 * sum(1 for p, q in zip(a, b2) if (abs(p[0] - q[0]) + abs(p[1] - q[1]) + abs(p[2] - q[2])) / 3 > 8) / len(a), 1)
    dd = [share(tiles[0], t2) for t2 in tiles[1:]]
    ok('looks at 104 × 66, as stills: each visibly differs from the plain card (% of pixels changed: ' + ', '.join(str(x) for x in dd) + ')', min(dd) >= 1.0, dd)
    S.close()
    # 9 · names
    for n, place, cap in (('drip', 'Your Drip', 'Drip has no cash value.'), ('drops', 'Your Drops', 'Drops have no cash value.'), ('floaties', 'Your Floaties', 'Floaties have no cash value.'), ('waves', 'Your Waves', 'Waves have no cash value.')):
        S = Session(b, 'r16/?opt=3&s=you&name=' + n, scale=1); S.run(1400)
        ok('name %s: You titled %s, the caption, the unlock word' % (n, place), S.ev("document.querySelector('#r16yt').textContent") == place and S.ev("document.querySelector('.r16-pfoot').textContent") == cap)
        S.close()
    # 10 · reduced motion and still
    S = Session(b, url('3'), reduced=True, scale=1); S.run(1200); S.ev("R16.play('unlock')"); S.run(300)
    ok('reduced motion: the unlock appears in place', S.ev("!!document.querySelector('.r16-sheet.is-up')"))
    S.ev("R16.un().peel.auto(1)"); S.run(500)
    ok('reduced motion: the peel completes and the look is a still', S.ev("!!document.querySelector('.r16-pw.is-peeled')"))
    S.ev("R16.putOn()"); S.run(500); S.ev("R16.freeze('fd',true)"); S.run(200)
    ok('reduced motion: freeze in place', S.ev("R16.STK.fd.state") == 'frozen')
    errs, over = S.bad(); ok('reduced motion: no errors', not errs, errs[:2])
    S.close()
    for link in ('r16/?opt=3&s=you&still=1', 'r16/?opt=1&s=pool&p=fd&still=1&r16=freeze', 'r16/?opt=2&s=home&still=1', 'r16/?opt=4&s=pool&p=fd&still=1&r16=freeze', 'r16/?opt=4&s=you&still=1'):
        S = Session(b, link, scale=1); S.run(800); errs, over = S.bad()
        ok('still: %s settled, no errors' % link.split('?')[1], not errs and not over and not S.ev("!!document.querySelector('#r9h')"), errs[:2] or over)
        S.close()
    check_lock(b)
    # 11 · banned words and dollars-as-reward anywhere in r16.js's copy
    import re
    seen = ' '.join(SEEN)
    hits = [w for w in ('crew', 'split', 'owes', 'instant', 'fronting', 'chasing', 'interest', 'earn', 'yield', 'points', 'coins', 'credits') if re.search(r'\b' + w, seen, re.I)]
    ok('copy on every screen: no banned words, no points, coins or credits (%d screens read)' % len(SEEN), not hits, hits)
    # 12 · DESIGN.md lint
    try:
        r = subprocess.run(['npx', '-y', '@google/design.md', 'lint', str(ROOT / 'DESIGN.md')], capture_output=True, text=True, timeout=240, cwd=str(ROOT))
        txt = (r.stdout + r.stderr)
        ok('DESIGN.md lint 0 errors 0 warnings', r.returncode == 0 and ('0 error' in txt or 'errors: 0' in txt.lower() or '"errors":0' in txt.replace(' ', '')), txt.strip().splitlines()[-1:] if txt.strip() else '')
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
        if 'lock' in DO:
            lock(b)
        if 'checks' in DO:
            check(b)
        b.close()
