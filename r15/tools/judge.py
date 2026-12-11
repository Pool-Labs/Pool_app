"""Round 15 · the card: stills, Keep/Cut clips and checks, 390x844 at device scale 2, no local server (Playwright routes).
usage: python3 r15/tools/judge.py [OUT_DIR] [stills clips checks] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r15)

stills (per option N = 1 Wallet, 2 Cash App, 3 Everyone's cards):
  optN-1-open.png (mid Card present: the card ahead of the sheet, the water lagging) · optN-2-card.png (settled) · optN-3-details.png ·
  optN-4-frozen.png · optN-5-people.png (who can use it; option 3: a friend's card forward) · optN-2-card-664.png (390 x 664, Safari with its
  toolbar). Shared, on option 1: tap-1-banner.png · tap-2-snap.png · tap-3-moment.png (mid rise) · tap-4-pool.png (settled, water lowered)
clips (looping animated WebP, 390 wide, one piece each) and ex-NAME-strip.png (six frames side by side):
  present · covered · details · freeze · stack · banner · snap · spend
checks: every option opens from the card button and the deep link, Card present, details and copy, freeze and unfreeze, who can use it, the
  tap → banner → snap → moment → water −25.8pt and $154, Post without a photo, reduced motion, close returns focus, drag down, console errors,
  overflow, text under 13, and the 390 x 664 view.
Everything runs on Playwright's paused fake clock, stepped 1/24s at a time. Names, photos, card numbers and amounts are examples."""
import sys, shutil, subprocess, mimetypes, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARGS = sys.argv[1:]
KINDS = ('stills', 'clips', 'checks')
OUT = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r15')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
FR = pathlib.Path('/tmp/r15-frames')
HIDE = '#r9h{display:none!important}'
STEP = 1000 / 24
CHROME = dict(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--no-first-run', '--disable-sync'])
CSS_SYNC = "document.getAnimations().forEach(function(a){if(a.timeline!==document.timeline)return;if(!a.__j){a.__j=1;a.pause();a.__t=0;}a.__t+=%d;a.currentTime=a.__t;})"
# rock the phone hard (the covered card: the surface peeks in at the high corner, then hides as you level it)
ROCK = """(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var t=(performance.now()-t0)/1000;
 T.g=.45*Math.sin(t*2*Math.PI/2.2)*Math.min(1,t/.4);if(t<4.4){requestAnimationFrame(f);}else{T.g=0;T.on=false;}})();})()"""


def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0].split('#')[0]
    f = ROOT / u
    if f.is_dir():
        f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'',
                  content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')


class Session:
    def __init__(self, b, url, reduced=False, h=844):
        self.c = b.new_context(viewport={'width': 390, 'height': h}, device_scale_factor=2, has_touch=False,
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
        self.t, self.n, self.rec, self.clip, self.keys = 0.0, 0, None, None, None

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
        self.pg.screenshot(path=str(self.rec / ('%04d.png' % self.n)), clip=self.clip, scale='css')
        self.n += 1

    def shot(self, path):
        self.pg.screenshot(path=str(path))

    def record(self, name, clip=None):
        self.rec = FR / name; shutil.rmtree(self.rec, ignore_errors=True); self.rec.mkdir(parents=True); self.n = 0
        self.clip = clip

    def ev(self, js):
        return self.pg.evaluate(js)

    def click(self, sel):
        self.pg.click(sel)

    def close(self, label):
        errs = [e for e in self.errs if 'vibrate' not in e and 'net::ERR_FAILED' not in e]
        over = self.pg.evaluate('document.documentElement.scrollWidth - innerWidth')
        print(label, 'ok' if not errs else errs, '' if not over else 'OVERFLOW %dpx' % over)
        self.c.close()
        return not errs and not over


def pool_url(opt, extra=''):
    return 'r15/?opt=%s&s=pool&p=fd%s' % (opt, extra)


def card_url(opt, extra=''):
    return 'r15/?opt=%s&s=card&p=fd%s' % (opt, extra)


def wait_for(S, js, ms=4000, snap=False):
    for _ in range(int(ms / STEP)):
        if S.ev(js):
            return True
        S.frame(snap)
    return False


def want(name):
    return not ONLY or name in ONLY


def open_btn(S):
    S.run(1200); S.click('#s-pool [data-t="card"]')


def details_sel(opt):
    return {'1': '#r15sun', '2': '#r15eye', '3': '#r15sun'}[opt]


def freeze(S, opt):
    if opt == '1':
        S.click('#r15more'); S.run(200); S.click('#r15menu [data-r15="freeze"]')
    else:
        S.click('#r15snow')


def unfreeze(S, opt):
    S.click({'1': '#r15sun', '2': '#r15snow', '3': '#r15sun'}[opt])


def people(S, opt):
    if opt == '1':
        S.click('#r15more'); S.run(200); S.click('#r15menu [data-r15="people"]')
    elif opt == '2':
        S.click('.r15-set [data-r15="people"]')
    else:
        S.click('.r15-card[data-who="ana"] .r15-hit')


SURF = "R15.card() ? R15.card().surface() : -99"


# ------------------------------------------------------------------------------------------------------------------------------------
def stills(b):
    for opt in ('1', '2', '3'):
        o = lambda k: OUT / ('opt%s-%s.png' % (opt, k))
        if want('opt%s-open' % opt) or want('opt%s' % opt):
            # the frame of Card present where the water shows most at the top (the card ahead of the sheet, the water lagging)
            S = Session(b, pool_url(opt)); open_btn(S)
            best = -1e9
            for i in range(10):
                S.frame(); s = S.ev(SURF)
                if i >= 1 and s > best:
                    best = s; S.shot(o('1-open'))
            print('  present: the surface came %.1fpt into the card' % best)
            S.close('opt%s-1-open' % opt)
        if want('opt%s-card' % opt) or want('opt%s' % opt):
            S = Session(b, pool_url(opt)); open_btn(S); S.run(1400); S.shot(o('2-card'))
            S.click(details_sel(opt)); S.run(1100); S.shot(o('3-details'))
            S.click(details_sel(opt)); S.run(500)
            freeze(S, opt); S.run(1400); S.shot(o('4-frozen'))
            unfreeze(S, opt); S.run(1200)
            people(S, opt); S.run(1300); S.shot(o('5-people'))
            S.close('opt%s-2..5' % opt)
        if want('opt%s-664' % opt) or want('opt%s' % opt):
            S = Session(b, pool_url(opt), h=664); open_btn(S); S.run(1400); S.shot(o('2-card-664')); S.close('opt%s-664' % opt)
    if want('tap'):
        S = Session(b, 'r15/?opt=1&r15=tap'); S.run(600)
        wait_for(S, "!!document.querySelector('.r15-ban')", 3000); S.run(700); S.shot(OUT / 'tap-1-banner.png')
        wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 4000); S.run(300); S.shot(OUT / 'tap-2-snap.png')
        wait_for(S, "!!document.querySelector('.r15-fly')", 5000); S.run(160); S.shot(OUT / 'tap-3-moment.png')
        S.run(3200); S.shot(OUT / 'tap-4-pool.png')
        print('  balance', S.ev("document.querySelector('#pbal').textContent"))
        S.close('tap')


# ------------------------------------------------------------------------------------------------------------------------------------
def encode(name, S):
    frames = sorted((FR / name).glob('*.png'))
    out = OUT / (name + '.webp')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', str(FR / name / '%04d.png'),
                    '-vf', 'scale=390:-2:flags=lanczos', '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '78',
                    '-compression_level', '6', str(out)], check=True)
    keys = S.keys
    idx = [min(len(frames) - 1, max(0, k)) for k in keys] if keys and len(keys) == 6 else [int(round(i * (len(frames) - 1) / 5)) for i in range(6)]
    ims = [Image.open(frames[i]).convert('RGB') for i in idx]
    w, h = ims[0].size; gap = 12
    strip = Image.new('RGB', (w * 6 + gap * 5, h), (255, 255, 255))
    for i, im in enumerate(ims):
        strip.paste(im, (i * (w + gap), 0))
    strip.save(OUT / ('ex-%s-strip.png' % name.replace('ex-', '')))
    print('  ', out.name, len(frames), 'frames', round(len(frames) / 24, 2), 's', out.stat().st_size // 1024, 'KB')


def clip(b, name, url, act, crop=None, reduced=False):
    if not want(name):
        return
    S = Session(b, url, reduced)
    act(S, crop)
    S.close(name)
    encode('ex-' + name, S)


def rec(S, name, crop):
    S.record('ex-' + name, {'x': 0, 'y': crop[0], 'width': 390, 'height': crop[1]} if crop else None)


def act_present(S, crop):
    S.run(1200); rec(S, 'present', crop); S.run(500, True)
    S.click('#s-pool [data-t="card"]'); k = S.n; S.run(1800, True)
    S.keys = [0, k + 2, k + 4, k + 6, k + 10, S.n - 1]


def act_covered(S, crop):
    open_btn(S); S.run(1500)
    cb = S.ev("(function(){var r=document.querySelector('.r15-card.is-me').getBoundingClientRect();return [r.top,r.height]})()")
    rec(S, 'covered', (int(cb[0]) - 20, int(cb[1]) + 40)); S.ev(ROCK); S.run(4500, True)


def act_details(S, crop):
    open_btn(S); S.run(1500)
    rec(S, 'details', crop); S.run(250, True)
    S.click('#r15sun'); k = S.n; S.run(1300, True)
    S.click('.r15-num'); c = S.n; S.run(1500, True)
    S.keys = [k + 3, k + 8, k + 13, k + 19, c + 4, c + 12]


def act_freeze(S, crop):
    open_btn(S); S.run(1500)
    rec(S, 'freeze', crop); S.run(250, True)
    S.click('#r15snow'); k = S.n; S.run(2000, True)
    S.click('#r15snow'); u = S.n; S.run(1300, True)
    S.keys = [0, k + 6, k + 12, k + 30, u + 6, S.n - 1]


def act_stack(S, crop):
    open_btn(S); S.run(1500)
    rec(S, 'stack', crop); S.run(250, True)
    S.click('.r15-card[data-who="ana"] .r15-hit'); k = S.n; S.run(1500, True)
    S.click('#r15mineb'); m = S.n; S.run(1200, True)
    S.keys = [0, k + 3, k + 8, k + 20, m + 4, S.n - 1]


def act_banner(S, crop):
    S.run(400); rec(S, 'banner', crop)
    wait_for(S, "!!document.querySelector('.r15-ban')", 3000, True); S.run(2000, True)


def act_snap(S, crop):
    wait_for(S, "!!document.querySelector('.r15-ban.is-press')", 4000); S.run(100)
    rec(S, 'snap', crop); wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 3000, True); k = S.n
    wait_for(S, "!!document.querySelector('.r15-shutter.is-press')", 3000, True); s = S.n; S.run(900, True)
    S.keys = [1, k - 3, k + 4, s, s + 2, S.n - 1]


def act_spend(S, crop):
    wait_for(S, "!!document.querySelector('.r15-shutter.is-press')", 6000); S.run(300)
    rec(S, 'spend', crop); wait_for(S, "!!document.querySelector('.r15-fly')", 3000, True); k = S.n; S.run(3200, True)
    S.keys = [0, k + 2, k + 6, k + 14, k + 30, S.n - 1]


def clips(b):
    clip(b, 'present', pool_url('1'), act_present)
    clip(b, 'covered', pool_url('1'), act_covered)
    clip(b, 'details', pool_url('1'), act_details, (24, 400))
    clip(b, 'freeze', pool_url('2'), act_freeze, (24, 600))
    clip(b, 'stack', pool_url('3'), act_stack)
    clip(b, 'banner', 'r15/?opt=1&r15=tap', act_banner, (0, 260))
    clip(b, 'snap', 'r15/?opt=1&r15=tap', act_snap)
    clip(b, 'spend', 'r15/?opt=1&r15=tap', act_spend, (244, 600))


# ------------------------------------------------------------------------------------------------------------------------------------
SMALL = """(function(){var bad=[];document.querySelectorAll('body *').forEach(function(e){if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;
 var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()});if(!t)return;var cs=getComputedStyle(e);
 if(cs.visibility==='hidden'||+cs.opacity===0)return;if(e.closest('#r9p,#r9h,.p8-sr,[hidden]'))return;var f=parseFloat(cs.fontSize);if(f<13)bad.push(e.className+':'+f+':'+e.textContent.trim().slice(0,20));});return bad;})()"""
SIZES = """(function(){var s={};document.querySelectorAll('dialog.r15-sheet *').forEach(function(e){if(!e.offsetParent)return;if(e.closest('.p8-sr'))return;
 var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()});if(!t)return;s[getComputedStyle(e).fontSize]=1;});return Object.keys(s).sort();})()"""
# visible "Example"s: in the top sheet, plus any outside it that is not covered by a sheet
EXAMPLES = """(function(){var sh=[].slice.call(document.querySelectorAll('dialog.r15-sheet[open]')),n=0,w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),t;
 while((t=w.nextNode())){var e=t.parentElement;if(!/Example/.test(t.textContent)||!e.offsetParent||e.closest('#r9p,script,style,[hidden],.p8-sr')||getComputedStyle(e).visibility==='hidden')continue;
 var rg=document.createRange(),k=t.textContent.indexOf('Example');rg.setStart(t,k);rg.setEnd(t,k+7);var r=rg.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(r.bottom<0||r.top>innerHeight)continue;var host=e.closest('dialog.r15-sheet'),hi=host?sh.indexOf(host):-1;
 var cov=sh.some(function(s,i){if(i<=hi)return false;var q=s.getBoundingClientRect();return x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom;});if(!cov)n++;}return n;})()"""
INVIEW = """(function(s){var e=document.querySelector(s);if(!e)return false;var r=e.getBoundingClientRect();return r.height>0&&r.top>=0&&r.bottom<=innerHeight+0.5;})"""


def checks(b):
    res = []

    def note(label, ok, extra=''):
        res.append((label, ok)); print(('PASS ' if ok else 'FAIL ') + label, extra)

    for opt in ('1', '2', '3'):
        # ---- from the Pool page's card button: Card present, then everything on the card
        S = Session(b, pool_url(opt)); S.run(1200)
        S.click('#s-pool [data-t="card"]')
        lead, surf = 0, -99
        for _ in range(14):
            S.frame()
            st = S.ev("(function(){var c=document.querySelector('.r15-card.is-me'),m=/translateY\\((-?[\\d.]+)px\\)/.exec(c.style.transform||'');return m?+m[1]:0})()")
            if opt == '3':
                st = S.ev("(function(){var c=document.querySelector('#r15stack'),m=/translateY\\((-?[\\d.]+)px\\)/.exec(c.style.transform||'');return m?+m[1]:0})()")
            lead = min(lead, st); surf = max(surf, S.ev(SURF))
        S.run(1300)
        g = S.ev("(function(){var c=document.querySelector('.r15-card.is-me').getBoundingClientRect(),d=document.querySelector('dialog.r15-sheet');return {w:c.width,h:c.height,open:!!(d&&d.open),up:d.classList.contains('is-up')}})()")
        note('opt%s opens from the card button as the sheet' % opt, g['open'] and g['up'])
        note('opt%s Card present: the card rides ahead of the sheet, the water dips into view, then the card is covered at 350x221' % opt,
             lead < -20 and surf > 0 and S.ev(SURF) < 0 and abs(g['w'] - 350) < 1 and abs(g['h'] - 221) < 1,
             'lead %.0fpt, dip %.1fpt, now %.1fpt, %dx%d' % (lead, surf, S.ev(SURF), g['w'], g['h']))
        note('opt%s one Example on the card screen' % opt, S.ev(EXAMPLES) == 1, S.ev(EXAMPLES))
        note('opt%s text >= 13 on the card screen' % opt, not S.ev(SMALL), S.ev(SIZES))
        # tilt hard: the surface peeks in at the high corner, then hides as you level it
        # a hand tilts the phone over half a second and holds it; then levels it again
        S.ev("(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var u=Math.min(1,(performance.now()-t0)/600);T.g=.45*u*u*(3-2*u);if(u<1)requestAnimationFrame(f);})();})()")
        S.run(1200); pk = -99
        for _ in range(30):
            S.frame(); pk = max(pk, S.ev(SURF))
        S.ev("(function(){var T=R12.kit.T,t0=performance.now();(function f(){var u=Math.min(1,(performance.now()-t0)/600);T.g=.45*(1-u*u*(3-2*u));if(u<1)requestAnimationFrame(f);else T.on=false;})();})()")
        S.run(3000); lv = S.ev(SURF)
        note('opt%s tilt hard: the surface peeks in at the high corner, hides when level' % opt, pk > 4 and lv < 0, 'peek %.1fpt, level %.1fpt' % (pk, lv))
        # show details: Face ID, then the details printed on the card; copy
        S.click(details_sel(opt)); S.run(300)
        mid = S.ev("document.querySelector('.r15-fid').classList.contains('is-on')")
        S.run(800)
        d = S.ev("(function(){var d=document.querySelector('.r15-det');return {on:d.classList.contains('is-on'),num:document.querySelector('.r15-num').textContent,b:document.querySelector('.r15-card__b').classList.contains('is-off')}})()")
        note('opt%s show details: Face ID, then the number, Exp and CVC on the card' % opt, mid and d['on'] and d['b'] and '4242 8150 3378 2048' in d['num'], d['num'])
        S.click('.r15-num'); S.run(300)
        tt = S.ev("(function(){var t=document.querySelector('dialog.r15-sheet .r15-toast');return {t:t.textContent,on:t.classList.contains('is-on'),role:t.getAttribute('role')}})()")
        note('opt%s copy: the toast "Card number copied" in a polite live region' % opt, tt['on'] and 'Card number copied' in tt['t'] and tt['role'] == 'status', tt)
        lbl = S.ev("(function(){var b=document.querySelector('%s');return b.getAttribute('aria-label')||b.textContent})()" % details_sel(opt))
        note('opt%s the control reads Hide details' % opt, 'Hide' in lbl, lbl)
        # the details hide by themselves after 60 seconds
        S.pg.clock.run_for(60500); S.run(400)
        note('opt%s details hide after 60 seconds' % opt, not S.ev("document.querySelector('.r15-det').classList.contains('is-on')"))
        # freeze and unfreeze
        freeze(S, opt); S.run(350)
        still = S.ev("R15.card().F.o.still === true || R15.card().F.o.swell < 0.2")
        S.run(900)
        fr = S.ev("""(function(){var c=document.querySelector('.r15-frost'),x=c.getContext('2d'),a=x.getImageData(c.width/2|0,c.height/2|0,1,1).data[3],e=x.getImageData(2,c.height/2|0,1,1).data[3];
          var l=document.querySelector('#r15frz');return {mid:a,edge:e,line:!l.hidden&&l.textContent,st:R15.state().frozen}})()""")
        ctl = S.ev("(function(){var b=document.querySelector('%s');return b.getAttribute('aria-label')||b.textContent})()" % {'1': '#r15sun', '2': '#r15snow', '3': '#r15sun'}[opt])
        note('opt%s freeze: water stills, frost closes over the card (20%% white), the frozen line, Unfreeze card' % opt,
             still and abs(fr['mid'] - 51) <= 2 and abs(fr['edge'] - 51) <= 2 and fr['line'] and 'Frozen.' in fr['line'] and ctl == 'Unfreeze card', '%s · %s' % (fr, ctl))
        unfreeze(S, opt); S.run(250)
        midm = S.ev("(function(){var c=document.querySelector('.r15-frost'),x=c.getContext('2d');return [x.getImageData(c.width/2|0,c.height/2|0,1,1).data[3],x.getImageData(2,c.height/2|0,1,1).data[3]]})()")
        S.run(1000)
        fr2 = S.ev("(function(){var c=document.querySelector('.r15-frost'),x=c.getContext('2d');return x.getImageData(c.width/2|0,c.height/2|0,1,1).data[3]})()")
        note('opt%s unfreeze: the frost melts back to the edges (middle clears first), the water moves again' % opt,
             midm[0] < midm[1] and fr2 == 0 and S.ev('!R15.card().F.o.still') and S.ev("document.querySelector('#r15frz').hidden"), 'mid-melt %s, after %s' % (midm, fr2))
        # who can use it
        people(S, opt); S.run(1100)
        if opt == '3':
            p = S.ev("(function(){var f=document.querySelector('.r15-card.is-front');return {who:f.getAttribute('data-who'),fm:document.querySelector('#r15fm').textContent,sun:document.querySelector('#r15sun').hidden,mine:!document.querySelector('#r15mineb').hidden}})()")
            note('opt3 a friend\'s card comes forward with their latest moment; your controls hide', p['who'] == 'ana' and 'Nia' in p['fm'] and p['sun'] and p['mine'], p)
            note('opt3 one Example with a friend in front', S.ev(EXAMPLES) == 1, S.ev(EXAMPLES))
            S.click('#r15mineb'); S.run(1100)
            note('opt3 "Your card" brings yours back', S.ev("document.querySelector('.r15-card.is-front').getAttribute('data-who')") == 'you' and not S.ev("document.querySelector('#r15sun').hidden"))
        else:
            w = S.ev("(function(){var s=document.querySelectorAll('dialog.r15-sheet');var t=s[s.length-1];return {n:s.length,t:t.textContent,under:s[0].classList.contains('is-under')}})()")
            note('opt%s who can use it opens as a small sheet over the card' % opt, w['n'] == 2 and w['under'] and 'Kayla' in w['t'] and '7319' in w['t'] and 'Drippy pays with a one-time card' in w['t'] and 'Over that, 2 people hold to approve' in w['t'], w['n'])
            note('opt%s one Example on the who sheet' % opt, S.ev(EXAMPLES) == 1, S.ev(EXAMPLES))
            note('opt%s who sheet: text >= 13' % opt, not S.ev(SMALL))
            S.pg.keyboard.press('Escape'); S.run(500)
            note('opt%s Esc closes the who sheet only, focus back in the card sheet' % opt, S.ev("document.querySelectorAll('dialog.r15-sheet').length") == 1 and S.ev("!!document.activeElement.closest('dialog.r15-sheet')"))
        # close: Esc, focus back to the card button
        S.pg.keyboard.press('Escape'); S.run(600)
        note('opt%s Esc closes the card, focus back to the card button' % opt, not S.ev("document.querySelector('dialog.r15-sheet')") and S.ev("document.activeElement && document.activeElement.getAttribute('data-t') === 'card'"))
        note('opt%s no errors/overflow (card button path)' % opt, S.close('opt%s button' % opt))

        # ---- the deep link; X closes; drag down closes
        S = Session(b, card_url(opt)); S.run(2000)
        note('opt%s opens from the deep link' % opt, S.ev("!!document.querySelector('dialog.r15-sheet.is-up')") and S.ev('P8.screen()') == 'pool')
        S.click('dialog.r15-sheet [data-r15="close"]'); S.run(600)
        note('opt%s X closes, focus back to the card button' % opt, not S.ev("document.querySelector('dialog.r15-sheet')") and S.ev("document.activeElement.getAttribute('data-t') === 'card'"))
        S.click('#s-pool [data-t="card"]'); S.run(1500)
        gb = S.pg.locator('dialog.r15-sheet .r15-grab').bounding_box(); x0, y0 = gb['x'] + 60, gb['y'] + 20
        S.pg.mouse.move(x0, y0); S.pg.mouse.down()
        for i in range(12):
            S.pg.mouse.move(x0, y0 + 30 * (i + 1)); S.frame()
        S.pg.mouse.up(); S.run(600)
        note('opt%s drag down closes' % opt, not S.ev("document.querySelector('dialog.r15-sheet')"))
        note('opt%s no errors/overflow (deep link path)' % opt, S.close('opt%s link' % opt))

        # ---- still deep link
        S = Session(b, card_url(opt, '&still=1')); S.run(800)
        note('opt%s &still=1 shows it settled' % opt, S.ev("!!document.querySelector('dialog.r15-sheet.is-up')") and S.ev(SURF) < 0)
        S.close('opt%s still' % opt)

        # ---- reduced motion: the card appears in place, the frost a 200ms cut, no slosh
        S = Session(b, pool_url(opt), reduced=True); S.run(1200); S.click('#s-pool [data-t="card"]'); S.run(100)
        inplace = S.ev("(function(){var d=document.querySelector('dialog.r15-sheet'),m=document.querySelector('%s');return d.classList.contains('is-up')&&!m.style.transform})()" % ('#r15stack' if opt == '3' else '.r15-card.is-me'))
        freeze(S, opt); S.run(120); a1 = S.ev("+getComputedStyle(document.querySelector('.r15-frost')).opacity"); S.run(300)
        a2 = S.ev("+getComputedStyle(document.querySelector('.r15-frost')).opacity")
        note('opt%s reduced motion: the card in place; frost as a 200ms cut, frozen' % opt, inplace and 0 < a1 < 1 and a2 == 1 and S.ev('R15.state().frozen'), 'opacity %.2f → %.2f' % (a1, a2))
        unfreeze(S, opt); S.run(300)
        S.click(details_sel(opt) if opt != '1' else '#r15more')
        if opt == '1':
            S.run(200); S.click('#r15menu [data-r15="details"]')
        S.run(600)
        note('opt%s reduced motion: details show' % opt, S.ev("document.querySelector('.r15-det').classList.contains('is-on')"))
        S.pg.keyboard.press('Escape'); S.run(200)
        if opt == '1':
            S.pg.keyboard.press('Escape'); S.run(200)
        note('opt%s reduced motion closes, focus back' % opt, not S.ev("document.querySelector('dialog.r15-sheet')") and S.ev("document.activeElement.getAttribute('data-t') === 'card'"))
        note('opt%s no errors/overflow (reduced)' % opt, S.close('opt%s reduced' % opt))

        # ---- 390 x 664 (Safari with its toolbar): the card, the balance and the main action in view without scrolling
        S = Session(b, pool_url(opt), h=664); S.run(1200); S.click('#s-pool [data-t="card"]'); S.run(1500)
        main = {'1': '#r15sun', '2': '#r15eye', '3': '#r15sun'}[opt]
        v = S.ev("[%s('.r15-card.is-me'),%s('#r15bal'),%s('%s'),%s('#r15snow')]" % (INVIEW, INVIEW, INVIEW, main, INVIEW))
        note('opt%s 390x664: the card, the balance and the main action in view' % opt, all(v[:3]) and (opt == '1' or v[3]), v)
        if opt == '2':
            note('opt2 390x664: the three rows in view', S.ev("%s('.r15-set li:last-child')" % INVIEW))
        if opt == '3':
            note('opt3 390x664: all six cards show their strip', S.ev("(function(){var s=parseFloat(getComputedStyle(document.querySelector('dialog.r15-sheet')).getPropertyValue('--r15-strip'));return s>=36})()"),
                 S.ev("getComputedStyle(document.querySelector('dialog.r15-sheet')).getPropertyValue('--r15-strip')"))
        note('opt%s 390x664: no errors/overflow' % opt, S.close('opt%s 664' % opt))

        # ---- the tap at Seoul Garden, in each option
        S = Session(b, 'r15/?opt=%s&r15=tap' % opt); S.run(600)
        ban = wait_for(S, "!!document.querySelector('.r15-ban')", 3000); S.run(600)
        bt = S.ev("(function(){var b=document.querySelector('.r15-ban');return b?b.textContent:''})()")
        snap = wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 4000)
        sn = S.ev("(function(){var s=document.querySelector('.r15-snap');return {t:s.textContent,photo:!!s.querySelector('.r15-vf img'),sh:s.querySelector('.r15-shutter').getBoundingClientRect().width}})()")
        note('opt%s tap: the banner, then the snap sheet over the Pool page' % opt, ban and 'You paid $86 at Seoul Garden' in bt and 'Snap the table for Friday dinners' in bt and snap and 'Snap the table' in sn['t'] and sn['photo'] and abs(sn['sh'] - 84) < 1 and S.ev('P8.screen()') == 'pool', sn['sh'])
        note('opt%s snap sheet: text >= 13, one Example in view' % opt, not S.ev(SMALL) and S.ev(EXAMPLES) == 1, S.ev(EXAMPLES))
        lv0 = S.ev("document.querySelector('#bsea')._F.tg")
        blink = 0
        wait_for(S, "!!document.querySelector('.r15-shutter.is-press')", 3000)
        for _ in range(8):
            S.frame(); blink = max(blink, S.ev("+(document.querySelector('.r15-blink')||{style:{opacity:0}}).style.opacity||0"))
        fly = wait_for(S, "!!document.querySelector('.r15-fly')", 3000)
        S.run(3500)
        m = S.ev("""(function(){var r=document.querySelector('#cstream .b-ms');if(!r)return null;var p=r.querySelector('.r15-ms__ph'),b=r.querySelector('.r14-mb'),c=getComputedStyle(b);
          return {photo:!!p,pw:p?p.getBoundingClientRect().width:0,pr:p?getComputedStyle(p).borderTopLeftRadius:'',amt:b.textContent,cap:r.querySelector('.r14-mb__c').textContent,br:c.borderTopLeftRadius,me:r.classList.contains('is-me'),
          face:r.querySelector('.r14-mb__f').classList.contains('is-gone')}})()""")
        lv1 = S.ev("document.querySelector('#bsea')._F.tg"); bal = S.ev("document.querySelector('#pbal').textContent")
        note('opt%s tap: the blink, your moment rises (photo 240, radius 24, then −$86, its caption, your face gone)' % opt,
             blink > 0.5 and fly and m and m['photo'] and abs(m['pw'] - 240) < 1 and m['pr'] == '24px' and '−$86' in m['amt'] and m['cap'] == 'Seoul Garden · your card •• 2048' and m['br'] == '20px' and m['face'], m)
        note('opt%s tap: the water lowers 25.8pt and the balance reads $154' % opt, abs((lv0 - lv1) - 25.8) < 0.3 and bal == '$154', 'Δ %.1fpt, %s' % (lv0 - lv1, bal))
        note('opt%s tap: text >= 13 on the Pool page after' % opt, not S.ev(SMALL))
        note('opt%s no errors/overflow (tap)' % opt, S.close('opt%s tap' % opt))

    # ---- Post without a photo, and the tap with reduced motion
    S = Session(b, 'r15/?opt=1&r15=nophoto'); S.run(600)
    wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 5000); lv0 = S.ev("document.querySelector('#bsea')._F.tg")
    S.run(4500)
    m = S.ev("(function(){var r=document.querySelector('#cstream .b-ms');return r?{photo:!!r.querySelector('.r15-ms__ph'),amt:r.querySelector('.r14-mb').textContent}:null})()")
    note('Post without a photo: only the bubble, the water lowers 25.8pt, $154', m and not m['photo'] and '−$86' in m['amt'] and abs(lv0 - S.ev("document.querySelector('#bsea')._F.tg") - 25.8) < 0.3 and S.ev("document.querySelector('#pbal').textContent") == '$154', m)
    note('no errors/overflow (no photo)', S.close('nophoto'))
    S = Session(b, 'r15/?opt=1&r15=tap', reduced=True); S.run(600)
    wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 5000); lv0 = S.ev("document.querySelector('#bsea')._F.tg"); S.run(3000)
    note('reduced motion: the tap posts in place, the water lowers 25.8pt, $154', S.ev("!!document.querySelector('#cstream .b-ms .r15-ms__ph')") and abs(lv0 - S.ev("document.querySelector('#bsea')._F.tg") - 25.8) < 0.3 and S.ev("document.querySelector('#pbal').textContent") == '$154')
    note('no errors/overflow (reduced tap)', S.close('reduced tap'))
    # ---- opening a spend row (option 1) lands on that moment in the chat
    S = Session(b, pool_url('1')); open_btn(S); S.run(1500)
    S.click('.r15-rc[data-id="sg"]'); S.run(900)
    note('opt1 a spend row opens that moment in the chat', not S.ev("document.querySelector('dialog.r15-sheet')") and S.ev("(function(){var m=document.querySelector('#cstream [data-m=\"m1\"]').getBoundingClientRect(),h=document.querySelector('#bhead').getBoundingClientRect();return m.top>=h.bottom-2&&m.top<h.bottom+80})()"))
    note('no errors/overflow (spend row)', S.close('spend row'))
    # ---- the add flow still lands as the locked R14 option 2, in every option
    for opt in ('1', '3'):
        S = Session(b, 'r15/?opt=%s&s=review&p=fd&amt=40' % opt); S.run(1400)
        note('opt%s the add flow is the locked landing (the sheet over the Pool)' % opt, S.ev("!!document.querySelector('dialog.r14-sheet')") and S.ev("R14.opt") == '2')
        S.close('opt%s add' % opt)
    # ---- DESIGN.md lint
    lint = subprocess.run('npx -y @google/design.md lint DESIGN.md', shell=True, cwd=str(ROOT), capture_output=True, text=True, env={**__import__('os').environ, 'NPM_CONFIG_CACHE': '/tmp/npm-cache'})
    txt = (lint.stdout + lint.stderr)
    import re
    e = re.search(r'"errors"\s*:\s*(\d+)', txt); w = re.search(r'"warnings"\s*:\s*(\d+)', txt)
    ok = lint.returncode == 0 and (not e or e.group(1) == '0') and (not w or w.group(1) == '0')
    note('DESIGN.md lint 0 errors 0 warnings', ok, txt.strip().splitlines()[-1][:160] if txt.strip() else '')
    print('\n%d of %d checks pass' % (sum(1 for r in res if r[1]), len(res)))


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch(**CHROME)
        for k, fn in (('stills', stills), ('clips', clips), ('checks', checks)):
            if k in DO:
                fn(br)
        br.close()
