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
from PIL import Image, ImageStat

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
    return {'1': '#r15eye', '2': '#r15eye', '3': '#r15sun'}[opt]


def freeze(S, opt):
    S.click('#r15snow')


def unfreeze(S, opt):
    S.click({'1': '#r15snow', '2': '#r15snow', '3': '#r15sun'}[opt])


def people(S, opt):
    if opt == '1':
        S.click('.r15-set--who [data-r15="people"]')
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


# fix pass 1: the peek against the top words (pt; negative = the surface stays above the word), and each corner's dip
PEEK = """(function(){var C=R15.card(),c=C.el.getBoundingClientRect(),o=[];document.querySelectorAll('.r15-card.is-me .r15-face b, .r15-card.is-me .r15-face .r15-wm').forEach(function(e){var r=e.getBoundingClientRect();
 o.push(C.surfaceIn(r.left-c.left,r.right-c.left)-(r.top-c.top));});return [C.surfaceIn(0,6),C.surfaceIn(C.F.W-6,C.F.W)].concat(o);})()"""
HAND = "(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var u=Math.min(1,(performance.now()-t0)/600);T.g=.45*u*u*(3-2*u);if(u<1)requestAnimationFrame(f);})();})()"
EDGE = """(function(){var h=document.querySelector('#bhead').getBoundingClientRect().bottom,o=[];document.querySelector('#cstream').querySelectorAll('.b-bub:not(:has(.b-poll)),.b-dtx,.b-rc__r,.b-pm__f,.b-day,.b-nm,.b-opt,.r14-mb,.r14-mb__c').forEach(function(e){var r=e.getBoundingClientRect();if(r.height&&r.top<h-1&&r.bottom>h+1)o.push(e.className+' '+Math.round(r.top)+'-'+Math.round(r.bottom)+' / '+Math.round(h));});return o.length?o:null;})()"""
FROSTA = "(function(d){var c=document.querySelector('.r15-frost'),x=c.getContext('2d');return x.getImageData(Math.round(d),c.height/2|0,1,1).data[3]})"


XTAL = "(function(){var c=document.querySelector('.r15-card.is-me .r15-xtal'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,n=0;for(var i=3;i<d.length;i+=4){if(d[i]>0)n++;}return n})()"
# crystal pixels (any alpha) within 12pt of a word box, read from the 2x canvas
XNEAR = """(function(){var C=R15.card(),c=document.querySelector('.r15-card.is-me .r15-xtal'),s=c.width/C.F.W,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,n=0;
  C.words.forEach(function(w){for(var y=Math.max(0,Math.floor((w.t-12)*s));y<Math.min(c.height,Math.ceil((w.b+12)*s));y++){for(var x=Math.max(0,Math.floor((w.l-12)*s));x<Math.min(c.width,Math.ceil((w.r+12)*s));x++){if(d[(y*c.width+x)*4+3]>0)n++;}}});return n})()"""
EXAMPLE_PAY = """(function(){var e=document.querySelector('#r15payx'),s=document.querySelector('#r15pays'),m=document.querySelector('.r15-pay__mid'),c=document.querySelector('.r15-card.is-me'),x=document.querySelector('.r15-pay__x');
  if(!e||!m||!c||!x)return {ok:false};var cs=getComputedStyle(e),er=e.getBoundingClientRect(),sr=s.getBoundingClientRect(),mr=m.getBoundingClientRect(),cr=c.getBoundingClientRect(),xr=x.getBoundingClientRect();
  var off=(mr.top+mr.bottom)/2-(cr.bottom+xr.top)/2,pr=document.createElement('i');pr.style.color='var(--color-ink-3)';document.body.appendChild(pr);var i3=getComputedStyle(pr).color;pr.remove();
  var o={t:e.textContent,fs:cs.fontSize,col:cs.color,vis:cs.visibility,op:cs.opacity,below:er.top>=sr.bottom-1,off:Math.round(off*10)/10};
  o.ok=o.t==='Example'&&o.fs==='13px'&&o.col===i3&&o.vis==='visible'&&+o.op>0.99&&o.below&&Math.abs(off)<=2;return o;})()"""


def pane_even(S):
    """lock fixes 1, 2: the frozen pane alone (words and crystals hidden), its luminance in the middle and near each edge, a 2x screenshot"""
    r = S.ev("""(function(){var c=document.querySelector('.r15-card.is-me'),r=c.getBoundingClientRect(),st=document.createElement('style');st.id='r15hide';
      st.textContent='.r15-card.is-me > .r15-card__t,.r15-card.is-me > .r15-card__b,.r15-card.is-me > .r15-inkface,.r15-card.is-me .r15-xtal{visibility:hidden!important}';document.head.appendChild(st);return [r.left,r.top,r.width,r.height]})()""")
    S.pg.screenshot(path='/tmp/r15-pane.png'); S.ev("document.getElementById('r15hide').remove()")
    im = Image.open('/tmp/r15-pane.png').convert('RGB')
    lin = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    x, y, w, h = r

    def L(cx, cy):
        px = list(im.crop((int((x + cx - 5) * 2), int((y + cy - 5) * 2), int((x + cx + 5) * 2), int((y + cy + 5) * 2))).getdata())
        m = [sum(p[k] for p in px) / len(px) for k in range(3)]
        return 0.2126 * lin(m[0] / 255) + 0.7152 * lin(m[1] / 255) + 0.0722 * lin(m[2] / 255)
    c = L(w / 2, h / 2)
    edges = {'top': L(w / 2, 8), 'bottom': L(w / 2, h - 8), 'left': L(8, h / 2), 'right': L(w - 8, h / 2), 'mid-left': L(w / 4, h / 2), 'mid-right': L(3 * w / 4, h / 2)}
    worst = max(abs(v - c) / c for v in edges.values())
    return worst, 'centre %.4f, %s, worst %.1f%%' % (c, ', '.join('%s %.4f' % kv for kv in edges.items()), 100 * worst)


def word_contrast(S, sel='.r15-card.is-me'):
    """the worst contrast of each word on a card against what is behind it: the words hidden, a 2x screenshot. A white word (the water, or the
    photo) is measured against the brightest pixel under its box; an ink word (switched by the ice) against the darkest"""
    data = S.ev("""(function(sel){var c=document.querySelector(sel),o=[];
      c.querySelectorAll(':scope > .r15-face b,:scope > .r15-face .r15-wm,:scope > .r15-card__b > span:not(.p8-sr)').forEach(function(e){var r=e.getBoundingClientRect();
      if(r.width&&getComputedStyle(e.parentElement).display!=='none')o.push([e.textContent.trim().slice(0,14),r.left,r.top,r.width,r.height,e.hasAttribute('data-ink')]);});
      var st=document.createElement('style');st.id='r15hide';st.textContent=sel+' > .r15-card__t,'+sel+' > .r15-card__b,'+sel+' > .r15-inkface{visibility:hidden!important}';document.head.appendChild(st);return o;})""" + "('%s')" % sel)
    S.pg.screenshot(path='/tmp/r15-contrast.png')
    S.ev("document.getElementById('r15hide').remove()")
    im = Image.open('/tmp/r15-contrast.png').convert('RGB')
    lin = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    lum = lambda r, g, bb: 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(bb / 255)
    LI = lum(23, 43, 71); out = []; inks = 0
    for name, x, y, w, h, ink in data:
        L = [lum(*px) for px in im.crop((int(x * 2), int(y * 2), int((x + w) * 2), int((y + h) * 2))).getdata()]
        inks += 1 if ink else 0
        out.append((name, 'ink' if ink else 'white', round((min(L) + 0.05) / (LI + 0.05), 2) if ink else round(1.05 / (max(L) + 0.05), 2)))
    return min(o[2] for o in out), out, 'ink' if inks == len(out) else ('white' if not inks else 'mixed')


def checks(b):
    res = []

    def note(label, ok, extra=''):
        res.append((label, ok)); print(('PASS ' if ok else 'FAIL ') + label, extra)

    # Lock (12 Dec): option 1 is the card screen; options 2 and 3 stay reachable for the record and get a smoke check at the end
    for opt in ('1',):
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
        wc = word_contrast(S)
        note('opt%s every word on the card >= 4.5:1 at rest' % opt, wc[0] >= 4.5, wc[1])
        gh = S.ev("(function(){var m=document.querySelector('.r15-card.is-me .r15-card__mul');return [getComputedStyle(m).opacity,getComputedStyle(m.querySelector('img')).filter,getComputedStyle(m).mixBlendMode]})()")
        note('opt%s the cover photo in the water at 6%% with a 2px blur (multiply)' % opt, gh == ['0.06', 'blur(2px)', 'multiply'], gh)
        if opt == '1':
            hw = S.ev("(function(){var li=document.querySelector('.r15-set--who li'),r=li.getBoundingClientRect(),h=document.querySelector('.r15-h').getBoundingClientRect(),b=getComputedStyle(li,'::before'),a=getComputedStyle(li,'::after');return {gap:Math.round(h.top-r.bottom),lines:[b.height,a.height,b.backgroundColor]}})()")
            note('opt1 the Who can use it row has hairlines above and below; Your spends 24 under it', hw['gap'] == 24 and hw['lines'][:2] == ['1px', '1px'] and hw['lines'][2] == 'rgb(233, 236, 240)', hw)
            hc = S.ev("""(function(){var l=[].map.call(document.querySelectorAll('.r15-ctl__l'),function(e){return e.textContent+':'+getComputedStyle(e).fontSize+':'+getComputedStyle(e).color}),
              r=Math.max.apply(null,[].map.call(document.querySelectorAll('.r15-ctl__l,.r15-ctl .r15-circ'),function(e){return e.getBoundingClientRect().right})),
              c=[].map.call(document.querySelectorAll('.r15-ctl .r15-circ'),function(e){var b=e.getBoundingClientRect();return b.width+'x'+b.height}),t=document.querySelector('.r15-title');
              return {labels:l,right:r,circ:c,title:t&&t.textContent,x:!!document.querySelector('.r15-top [data-r15=close]')}})()""")
            note('opt1 header: X, "Card", and the labelled Details and Freeze (44 round, captions 13 ink 2) inside the 20pt margin',
                 hc['labels'] == ['Details:13px:rgb(78, 91, 110)', 'Freeze:13px:rgb(78, 91, 110)'] and hc['right'] <= 370 and hc['circ'] == ['44x44', '44x44'] and hc['title'] == 'Card' and hc['x'], hc)
            sn = S.ev("(function(){var s=[].filter.call(document.querySelectorAll('dialog.r15-sheet .r15-sun'),function(e){return e.offsetParent&&!e.hidden});var b=s[0]&&s[0].getBoundingClientRect();return {n:s.length,t:s[0]&&s[0].textContent,w:b&&b.width,h:b&&b.height,bottom:b&&innerHeight-b.bottom,round:!!document.querySelector('.r15-dock .r15-circ')}})()")
            note('opt1 one sun on the screen: Tap to pay, low and full width; the old Show card details and round Freeze are gone', sn['n'] == 1 and sn['t'] == 'Tap to pay' and sn['w'] == 350 and sn['h'] == 52 and not sn['round'], sn)
            note('opt1 Who can use it is a 56 row with the six faces and a chevron', S.ev("(function(){var r=document.querySelector('.r15-set--who .r15-row').getBoundingClientRect();return r.height>=56&&!!document.querySelector('.r15-set--who .r15-chev')&&document.querySelectorAll('.r15-set--who .r15-faces img').length===6})()"))
        if opt == '2':
            gp = S.ev("(function(){var t=document.querySelector('.r15-top').getBoundingClientRect(),c=document.querySelector('.r15-card.is-me').getBoundingClientRect(),b=document.querySelector('.r15-bal').getBoundingClientRect(),r=document.querySelector('.r15-set--o2').getBoundingClientRect(),l=[].map.call(document.querySelectorAll('.r15-ctl__l'),function(e){return e.textContent+':'+getComputedStyle(e).fontSize});return {card:Math.round(c.top-t.bottom),rows:Math.round(r.top-b.bottom),labels:l,chev:!!document.querySelector('.r15-set--o2 [data-r15=people] .r15-chev')}})()")
            note('opt2 the card 24 under the header, the rows 32 under the balance; Details and Freeze labelled (13); a chevron on Who can use it', gp['card'] == 24 and gp['rows'] == 32 and gp['labels'] == ['Details:13px', 'Freeze:13px'] and gp['chev'], gp)
            S.click('#r15snow'); S.run(1400)
            cr = S.ev("Math.max.apply(null,[].map.call(document.querySelectorAll('.r15-ctl__l,.r15-ctl .r15-circ'),function(e){return e.getBoundingClientRect().right}))")
            lab = S.ev("[].map.call(document.querySelectorAll('.r15-ctl__l'),function(e){return e.textContent}).join(' ')")
            S.click('#r15snow'); S.run(1400)
            note('opt2 both control captions inside the 20pt margin, also as "Unfreeze"', cr <= 370 and lab == 'Details Unfreeze', '%s right %.1f' % (lab, cr))
        if opt == '3':
            sp = S.ev("(function(){var c=document.querySelector('.r15-card[data-who=maya]'),l=c.querySelector('.r15-last'),st=document.querySelector('#r15stack');return {bg:getComputedStyle(c).backgroundColor,ink:getComputedStyle(l).color,name:getComputedStyle(c.querySelector('.r15-strip b')).color,strip:getComputedStyle(st).getPropertyValue('--r15-strip').trim(),red:getComputedStyle(document.querySelector('.r15-card.is-me')).backgroundImage.indexOf('gradient')>=0}})()")
            note('opt3 friends\' strips in the Pool\'s tint with ink names and amounts, 44pt; only your card is the red water', sp['bg'] == 'rgb(252, 231, 233)' and sp['ink'] == 'rgb(23, 43, 71)' and sp['name'] == 'rgb(23, 43, 71)' and sp['strip'] == '44px' and sp['red'], sp)
            note('opt3 "Example" on the balance line', S.ev("(function(){var e=document.querySelector('#r15mine .r15-bal .r15-ex');return !!e&&e.getBoundingClientRect().height>0})()") and S.ev(EXAMPLES) == 1)
            # every friend forward: the covered water card in your face layout, white words >= 4.5:1; your card a tint strip reading You
            bad = []
            for who, name, l4 in (('maya', 'Kayla', '7319'), ('ana', 'Nia', '5502'), ('jo', 'Jules', '8846'), ('sam', 'Owen', '1190'), ('leo', 'Tess', '3627')):
                S.click('.r15-card[data-who="%s"] .r15-hit' % who); S.run(900)
                f = S.ev("""(function(){var f=document.querySelector('.r15-card.is-front'),w=f.querySelector('.r15-water'),c=getComputedStyle(w),y=document.querySelector('.r15-card.is-me .r15-cov');
                  return {who:f.getAttribute('data-who'),clip:c.clipPath,bg:c.backgroundImage.indexOf('gradient')>=0,col:c.color,top:w.querySelector('.r15-face').textContent,bot:w.querySelector('.r15-card__b').textContent,face:!!w.querySelector('.r15-card__b img'),
                  you:getComputedStyle(y).clipPath+'|'+y.textContent}})()""")
                ct = word_contrast(S, '.r15-card.is-front .r15-water')
                ok = f['who'] == who and f['clip'] in ('inset(0px)', 'inset(0px round 23px)', 'none') and f['bg'] and f['col'] == 'rgb(255, 255, 255)' and f['top'] == 'Friday dinnersPool' and f['bot'].startswith(name) and l4 in f['bot'] and f['face'] and f['you'] in ('inset(0px)|You', 'none|You') and ct[0] >= 4.5
                if not ok:
                    bad.append((who, f, ct))
            note('opt3 every friend forward is the covered water card in your face layout (face and name, last 4), words >= 4.5:1; yours a tint strip reading You', not bad, bad or 'Kayla, Nia, Jules, Owen, Tess')
            S.click('#r15mineb'); S.run(900)
        note('opt%s text >= 13 on the card screen' % opt, not S.ev(SMALL), S.ev(SIZES))
        # Lock: the tilt drops the level. A scripted hard tilt (25°, 600ms, held): the gap at least 30% of the card's height, the photo under it,
        # the words >= 4.5:1 on the photo; level the phone and the water covers the card again
        S.ev('R15.tilt(Infinity)'); gmax = None; xing = 0
        for _ in range(60):
            S.frame(); gq = S.ev('R15.card().gap()'); gmax = gq if gmax is None or gq['mean'] > gmax['mean'] else gmax; xing += 1 if S.ev('R15.card().crossing()') else 0
        gq = S.ev('R15.card().gap()'); tc = word_contrast(S)
        ph = S.ev("(function(){var p=document.querySelector('.r15-card.is-me .r15-card__ph'),i=p.querySelector('img');return [getComputedStyle(p).visibility,getComputedStyle(i).opacity,!!p.querySelector('.r15-scrim')]})()")
        note('opt%s tilt: at a hard tilt (25°) the level drops, a gap of at least 30%% of the card opens, the photo shows at full strength under the scrim' % opt,
             gq['mean'] >= 0.30 * 221 and ph == ['visible', '1', True], 'gap mean %.1fpt (%.0f%%), least %.1fpt' % (gq['mean'], 100 * gq['mean'] / 221, gq['min']))
        note('opt%s tilt: every word >= 4.5:1 with the gap open (on the photo and the scrim)' % opt, tc[0] >= 4.5, tc[1])
        S.ev("(function(){var T=R12.kit.T,t0=performance.now(),g0=T.g;(function f(){var u=Math.min(1,(performance.now()-t0)/600);T.g=g0*(1-u*u*(3-2*u));if(u<1)requestAnimationFrame(f);else{T.on=false;T.sim=false;}})();})()")
        over, mins = 0, []
        for _ in range(72):
            S.frame(); mins.append(S.ev(SURF)); xing += 1 if S.ev('R15.card().crossing()') else 0
        note('opt%s level again: the water flows back up and covers the card (one slosh)' % opt, S.ev(SURF) < 0 and S.ev('R15.card().drop') < 1, 'surface %.1fpt, lowest on the way back %.1f' % (S.ev(SURF), max(mins)))
        note('opt%s tilt (lock fix 9): no frame, tilting or refilling, with the surface line across a word box' % opt, xing == 0, '%d frames' % xing)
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
        # Lock: freeze. The water moves from the press, then stops mid-wave and holds; crystals grow in from the edges; the pane closes over the
        # card; the words turn ink and keep 4.5:1; one Unfreeze. Unfreeze: it melts from the middle out, the words go white, the water moves
        freeze(S, opt); moved = 0; s0 = S.ev(SURF)
        for _ in range(6):
            S.frame(); moved = max(moved, abs(S.ev(SURF) - s0))
        xs = []
        for _ in range(6):
            S.frame(); xs.append(S.ev(XTAL))
        stop = S.ev('R15.card().ice'); held = S.ev("R15.card().F.sy(40)")
        xt = next((v for v in xs if v > 0), 0) # the first frame the crystals show
        # lock fix 4: frame by frame, each word switches once, whole, in a wipe of at most 120ms (4 frames at 24fps), only once the ice covers its box
        wsplit, wruns, wback, prevp = [], [0, 0, 0, 0], False, None
        for fi in range(int(1400 / STEP)):
            S.frame(); wd = S.ev("(function(){var I=R15.card().ice3;return I.words.map(function(d){return [d.p,I.f>=d.at-0.01]})})()")
            for k, (pp, cov) in enumerate(wd):
                if pp > 0 and not cov:
                    wsplit.append((fi, k, pp))
                if 0 < pp < 1:
                    wruns[k] += 1
                if prevp and pp < prevp[k][0] - 1e-6:
                    wback = True
            prevp = wd
        held2 = S.ev("R15.card().F.sy(40)")
        S.run(500)
        xt2 = S.ev(XTAL)
        xnear = S.ev(XNEAR)
        pane = pane_even(S)
        fr = S.ev("""(function(){var c=document.querySelector('.r15-frost'),x=c.getContext('2d'),A=function(px,py){return x.getImageData(px,py==null?c.height/2|0:py,1,1).data[3]},ice=getComputedStyle(document.querySelector('.r15-ice'));
          var l=document.querySelector('#r15frz');return {mid:A(c.width/2|0),edge:A(2),bf:ice.backdropFilter,vis:ice.visibility,frozen:document.querySelector('.r15-card.is-me').classList.contains('is-frozen'),line:!l.hidden&&l.textContent}})()""")
        fwc = word_contrast(S)
        ctl = S.ev("(function(){var b=document.querySelector('%s');return b.getAttribute('aria-label')||b.textContent})()" % {'1': '#r15snow', '2': '#r15snow', '3': '#r15sun'}[opt])
        note('opt%s freeze 1: the water moves from the press, then stops mid-wave and holds its shape' % opt, moved > 8 and stop and abs(held - held2) < 0.01, 'moved %.1fpt, held %.2f/%.2f' % (moved, held, held2))
        note('opt%s freeze 2: frost crystals grow in from the edges (more by the end)' % opt, 0 < xt < xt2 / 4, '%d → %d crystal pixels' % (xt, xt2))
        note('opt%s freeze (lock fix 3): no crystal pixel within 12pt of any word box' % opt, xnear == 0, '%d pixels' % xnear)
        note('opt%s freeze (lock fixes 1, 2): a uniform pane, the centre and the edges within 5%% in luminance, no darker box' % opt, pane[0] <= 0.05, pane[1])
        note('opt%s freeze (lock fix 4): each word switches whole, after the ice covers its box, in at most 120ms, once' % opt,
             not wsplit and max(wruns) <= 4 and not wback and all(w > 0 for w in wruns), 'partial frames per word %s, split %s' % (wruns, wsplit[:3]))
        note('opt%s freeze 3: a frosted pane over the whole card (6px backdrop blur, closed in the middle), the frozen line, Unfreeze' % opt,
             fr['bf'] == 'blur(6px)' and fr['vis'] == 'visible' and fr['mid'] > 150 and fr['edge'] > 200 and fr['frozen'] and fr['line'] and 'Frozen.' in fr['line'] and ctl == 'Unfreeze card', '%s · %s' % (fr, ctl))
        note('opt%s freeze 4: the words turn ink and keep >= 4.5:1 on the pane (each word)' % opt, fwc[2] == 'ink' and fwc[0] >= 4.5, fwc[1])
        if opt == '1':
            note('opt1 frozen: Tap to pay reads "Unfreeze to pay"', S.ev("document.querySelector('#r15sun').textContent") == 'Unfreeze to pay')
        unfreeze(S, opt); S.run(330)
        midm = [S.ev(FROSTA + '(175)'), S.ev(FROSTA + '(2)')]
        S.run(1000)
        fr2 = S.ev(FROSTA + '(2)')
        note('opt%s unfreeze: the ice melts from the middle out, the words go back to white, then the water moves again' % opt,
             midm[0] < midm[1] * 0.5 and fr2 == 0 and not S.ev('R15.card().ice') and S.ev("document.querySelector('#r15frz').hidden") and word_contrast(S)[2] == 'white', 'mid-melt %s, after %s' % (midm, fr2))
        # who can use it
        people(S, opt); S.run(1100)
        if opt == '3':
            p = S.ev("""(function(){var f=document.querySelector('.r15-card.is-front'),ph=document.querySelector('#r15fm .r15-fm__ph'),me=document.querySelector('.r15-card.is-me .r15-strip');
              return {who:f.getAttribute('data-who'),top:f.querySelector('.r15-face').textContent,bot:f.querySelector('.r15-card__b').textContent,fm:document.querySelector('#r15fm').textContent,
              ph:ph?[ph.getBoundingClientRect().width,getComputedStyle(ph).borderTopLeftRadius]:null,sun:document.querySelector('#r15sun').hidden,mine:!document.querySelector('#r15mineb').hidden,
              you:me&&getComputedStyle(me).display!=='none'?me.textContent:'',youFace:!!(me&&me.querySelector('img')),ink:getComputedStyle(f.querySelector('.r15-water')).color}})()""")
            note('opt3 a friend\'s card forward uses your face layout (Pool name, Pool, their name, their last 4), in white on the water', p['who'] == 'ana' and p['top'] == 'Friday dinnersPool' and p['bot'].startswith('Nia') and '5502' in p['bot'] and p['ink'] == 'rgb(255, 255, 255)', p)
            note('opt3 their latest as a photo moment (240, radius 24, −$86 hot pot); your controls hide; your strip reads You with your face',
                 p['ph'] == [240, '24px'] and '−$86' in p['fm'] and 'Hot pot' in p['fm'] and '64' not in p['fm'] and p['sun'] and p['mine'] and p['you'] == 'You' and p['youFace'], p)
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
        freeze(S, opt); S.run(120); a1 = S.ev("+getComputedStyle(document.querySelector('.r15-ice')).opacity"); S.run(300)
        a2 = S.ev("+getComputedStyle(document.querySelector('.r15-ice')).opacity")
        note('opt%s reduced motion: the card in place; frozen appears in place (a 200ms crossfade), no fronts, no slosh' % opt, inplace and 0 < a1 < 1 and a2 == 1 and S.ev('R15.state().frozen') and S.ev('R15.card().ice'), 'opacity %.2f → %.2f' % (a1, a2))
        unfreeze(S, opt); S.run(300)
        S.click(details_sel(opt)); S.run(600)
        note('opt%s reduced motion: details show' % opt, S.ev("document.querySelector('.r15-det').classList.contains('is-on')"))
        S.pg.keyboard.press('Escape'); S.run(200)
        note('opt%s reduced motion closes, focus back' % opt, not S.ev("document.querySelector('dialog.r15-sheet')") and S.ev("document.activeElement.getAttribute('data-t') === 'card'"))
        note('opt%s no errors/overflow (reduced)' % opt, S.close('opt%s reduced' % opt))

        # ---- 390 x 664 (Safari with its toolbar): the card, the balance and the main action in view without scrolling
        S = Session(b, pool_url(opt), h=664); S.run(1200); S.click('#s-pool [data-t="card"]'); S.run(1500)
        main = {'1': '#r15sun', '2': '#r15eye', '3': '#r15sun'}[opt]
        v = S.ev("[%s('.r15-card.is-me'),%s('#r15bal'),%s('%s'),%s('#r15snow')]" % (INVIEW, INVIEW, INVIEW, main, INVIEW))
        note('opt%s 390x664: the card, the balance and the main action in view' % opt, all(v), v)
        note('opt%s 390x664: one Example in view' % opt, S.ev(EXAMPLES) == 1, S.ev(EXAMPLES))
        if opt == '3':
            note('opt3 390x664: "Example" on the balance line, in view; the caption ends under a 24pt white edge at the dock', S.ev("%s('#r15mine .r15-bal .r15-ex')" % INVIEW) and S.ev("getComputedStyle(document.querySelector('.r15-dock'),'::before').height") == '24px')
        if opt == '1':
            fd = S.ev("(function(){var b=document.querySelector('.r15-body'),d=document.querySelector('.r15-dock');return {over:b.scrollHeight>b.clientHeight,fade:getComputedStyle(d,'::before').height,bg:getComputedStyle(d).backgroundColor}})()")
            note('opt1 390x664: the list scrolls under the dock behind a 24pt white edge', fd['over'] and fd['fade'] == '24px' and fd['bg'] == 'rgb(255, 255, 255)', fd)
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
        note('opt%s tap: the banner arrives over the Pool page, with one "Example" in view' % opt, S.ev('P8.screen()') == 'pool' and S.ev(EXAMPLES) == 1, S.ev(EXAMPLES))
        snap = wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 4000)
        sn = S.ev("(function(){var s=document.querySelector('.r15-snap');return {t:s.textContent,photo:!!s.querySelector('.r15-vf img'),sh:s.querySelector('.r15-shutter').getBoundingClientRect().width}})()")
        note('opt%s tap: the banner, then the snap sheet over the Pool page' % opt, ban and 'You paid $64 at Seoul Garden' in bt and 'Snap the table for Friday dinners' in bt and snap and 'Snap the table' in sn['t'] and sn['photo'] and abs(sn['sh'] - 84) < 1 and S.ev('P8.screen()') == 'pool', sn['sh'])
        note('opt%s snap sheet: text >= 13, one Example in view' % opt, not S.ev(SMALL) and S.ev(EXAMPLES) == 1, S.ev(EXAMPLES))
        note('opt%s tap: Seoul Garden is picked in Drippy\'s vote before your moment lands' % opt, S.ev("(function(){var b=document.querySelector('#cstream .b-opt[data-i=\"0\"]');return !!b&&b.getAttribute('aria-pressed')==='true'&&!document.querySelector('#cstream .b-ms')})()"))
        lv0 = S.ev("document.querySelector('#bsea')._F.tg")
        blink = 0
        wait_for(S, "!!document.querySelector('.r15-shutter.is-press')", 3000)
        for _ in range(8):
            S.frame(); blink = max(blink, S.ev("+(document.querySelector('.r15-blink')||{style:{opacity:0}}).style.opacity||0"))
        fly = wait_for(S, "!!document.querySelector('.r15-fly')", 3000)
        rights, over, sc0, clipped = [], [], None, False
        while S.ev("!!document.querySelector('.r15-fly')"):
            g = S.ev("""(function(){var e=document.querySelector('.r15-fly'),f=e.getBoundingClientRect(),b=document.querySelector('#bcomp').getBoundingClientRect(),m=/scale\\(([\\d.]+)\\)/.exec(e.style.transform),c=false,p=e.parentElement;
              while(p&&p.id!=='s-pool'){var s=getComputedStyle(p);if(s.overflow!=='visible'||s.clipPath!=='none')c=true;p=p.parentElement;}
              return [f.right,f.bottom-b.top,m?+m[1]:0,c||!!document.querySelector('.r15-flyclip')||getComputedStyle(e).clipPath!=='none']})()""")
            rights.append(g[0]); over.append(g[1]); clipped = clipped or g[3]
            if sc0 is None:
                sc0 = g[2]
            S.frame()
        note('opt%s tap: the photo and the bubble rise as one right-aligned group (right edge constant) from 0.92, never clipped, never over the bar' % opt,
             len(rights) > 4 and max(rights) - min(rights) <= 1 and abs(rights[-1] - 370) <= 1 and max(over) <= 0 and not clipped and abs(sc0 - 0.92) < 0.01,
             'right %.1f-%.1f, over the bar by %.1f, first scale %.3f, clipped %s' % (min(rights), max(rights), max(over), sc0 or 0, clipped))
        S.run(3500)
        m = S.ev("""(function(){var r=document.querySelector('#cstream .b-ms');if(!r)return null;var p=r.querySelector('.r15-ms__ph'),b=r.querySelector('.r14-mb'),c=getComputedStyle(b);
          return {photo:!!p,pw:p?p.getBoundingClientRect().width:0,pr:p?getComputedStyle(p).borderTopLeftRadius:'',amt:b.textContent,cap:r.querySelector('.r14-mb__c').textContent,br:c.borderTopLeftRadius,me:r.classList.contains('is-me'),
          face:r.querySelector('.r14-mb__f').classList.contains('is-gone')}})()""")
        lv1 = S.ev("document.querySelector('#bsea')._F.tg"); bal = S.ev("document.querySelector('#pbal').textContent")
        note('opt%s tap: the blink, your moment rises (photo 240, radius 24, then −$64, its caption, your face gone)' % opt,
             blink > 0.5 and fly and m and m['photo'] and abs(m['pw'] - 240) < 1 and m['pr'] == '24px' and '−$64' in m['amt'] and m['cap'] == 'Seoul Garden · your card •• 2048' and m['br'] == '20px' and m['face'], m)
        note('opt%s tap: the water lowers 19.2pt and the balance reads $176' % opt, abs((lv0 - lv1) - 19.2) < 0.3 and bal == '$176', 'Δ %.1fpt, %s' % (lv0 - lv1, bal))
        note('opt%s tap: the Pool header is the locked 82%% page colour and blur, and its edge falls between messages' % opt,
             S.ev("(function(){var c=getComputedStyle(document.querySelector('#bhead'));return c.backgroundColor.indexOf('/ 0.82')>0&&c.backdropFilter.indexOf('blur(24px)')>=0})()") and not S.ev(EDGE), S.ev(EDGE))
        hb = S.ev("document.querySelector('#bhead').getBoundingClientRect().bottom")
        S.pg.add_style_tag(content='#bhead > *{visibility:hidden!important}'); S.run(50)
        S.pg.screenshot(path='/tmp/r15-head.png', clip={'x': 0, 'y': 0, 'width': 390, 'height': int(hb) - 10})
        hs = ImageStat.Stat(Image.open('/tmp/r15-head.png').convert('L')).stddev[0]
        S.ev("document.querySelectorAll('style').forEach(function(s){if(/#bhead > \\*/.test(s.textContent))s.remove();})")
        note('opt%s tap: nothing behind the Pool header reads (the chat fades out under it; the header\'s own words hidden, its area is flat)' % opt, hs < 1.5 and 'gradient' in S.ev("getComputedStyle(document.querySelector('#bscroll')).maskImage"), 'stddev %.2f' % hs)
        note('opt%s tap: text >= 13 on the Pool page after' % opt, not S.ev(SMALL))
        note('opt%s no errors/overflow (tap)' % opt, S.close('opt%s tap' % opt))

    # ---- Lock (12 Dec): the default option, Pay to $176, Unfreeze to pay, the frozen tilt, and Pay at 390x664
    S = Session(b, 'r15/?s=card&p=fd'); S.run(2000)
    note('/r15/ opens option 1 (the locked card screen) by default', S.ev('R15.opt') == '1' and S.ev("!!document.querySelector('dialog.r15-sheet--o1 #r15eye')") and S.ev("document.querySelector('#r15sun').textContent") == 'Tap to pay')
    S.close('default')
    S = Session(b, card_url('1', '&r15=pay')); S.run(1400); stages, lift = [], 0
    for _ in range(int(6000 / STEP)):
        S.frame(); st = S.ev('R15.pay_().stage')
        if not stages or stages[-1] != st:
            stages.append(st)
            if st == 'ready':
                S.run(400); exr = S.ev(EXAMPLE_PAY)
                rd = S.ev("(function(){var c=document.querySelector('.r15-card.is-me').getBoundingClientRect(),p=document.querySelector('#r15pay');return {top:c.top,t:document.querySelector('#r15payt').textContent,s:document.querySelector('#r15pays').textContent,bg:getComputedStyle(p).backgroundColor,op:getComputedStyle(p).opacity,w:getComputedStyle(document.querySelector('.r15-pg--w')).visibility,cancel:document.querySelector('.r15-pay__x').textContent}})()")
            if st == 'done':
                hold, hx = [], 0
                for _ in range(int(800 / STEP)):
                    S.frame()
                    if S.ev('!!R15.card()'):
                        hold.append(S.ev('R15.card().gap().mean')); hx += 1 if S.ev('R15.card().crossing()') else 0
                exd = S.ev(EXAMPLE_PAY)
                dn = S.ev("(function(){return {t:document.querySelector('#r15payt').textContent,s:document.querySelector('#r15pays').textContent,d:getComputedStyle(document.querySelector('.r15-pg--d')).visibility}})()")
        if S.ev("!!document.querySelector('.r15-snap.is-up')"):
            break
    note('Pay: the content steps back, a plain light screen, the card lifted to the top; Face ID, then "Hold near reader" with the breathing glyph and Cancel',
         stages[:3] == ['face', 'ready', 'done'] and rd['t'] == 'Hold near reader' and rd['s'] == 'Pay with your Pool card •• 2048' and rd['bg'] == 'rgb(255, 255, 255)' and rd['w'] == 'visible' and rd['cancel'] == 'Cancel' and rd['top'] < 80, rd)
    note('Pay: the reader answers: a check in a circle, "Done", "$64 at Seoul Garden"', dn['t'] == 'Done' and dn['s'] == '$64 at Seoul Garden' and dn['d'] == 'visible', dn)
    note('Pay (lock fix 6): on Done the surface dips into view and holds 19 ± 2pt below the card\'s top, never across a word', len(hold) > 8 and 17 <= max(hold) <= 21 and 17 <= hold[-1] <= 21 and hx == 0, 'held %.1fpt (last %.1f), %d crossing frames' % (max(hold), hold[-1], hx))
    note('Pay (lock fix 7): "Example" (13, ink 3) under the subline on Hold near reader and on Done; the glyph and words centred between the card and Cancel',
         exr['ok'] and exd['ok'], '%s · %s' % (exr, exd))
    lv0 = S.ev("document.querySelector('#bsea')._F.tg")
    note('Pay: the presentment drops away and the snap sheet comes up over the Pool page, no banner; Seoul Garden picked in the vote',
         S.ev("!!document.querySelector('.r15-snap.is-up')") and not S.ev("document.querySelector('.r15-ban')") and not S.ev("document.querySelector('#r15pay')") and S.ev('P8.screen()') == 'pool'
         and S.ev("(function(){var b=document.querySelectorAll('#cstream .b-opt')[0];return !!b&&b.getAttribute('aria-pressed')==='true'})()"))
    S.run(6000)
    note('Pay: the shutter, your photo and −$64 rise, the water lowers 19.2pt, the header reads $176',
         S.ev("!!document.querySelector('#cstream .b-ms .r15-ms__ph')") and abs(lv0 - S.ev("document.querySelector('#bsea')._F.tg") - 19.2) < 0.3 and S.ev("document.querySelector('#pbal').textContent") == '$176', S.ev("document.querySelector('#pbal').textContent"))
    note('no errors/overflow (Pay)', S.close('pay'))
    # Pay cancels back to the card screen
    S = Session(b, pool_url('1')); open_btn(S); S.run(1500); S.click('#r15sun'); S.run(1400); S.click('.r15-pay__x'); S.run(900)
    note('Pay: Cancel brings the card screen back', not S.ev('R15.pay_().on') and not S.ev("document.querySelector('#r15pay')") and not S.ev("document.querySelector('dialog.r15-sheet').classList.contains('is-paying')") and S.ev("document.querySelector('#r15sun').textContent") == 'Tap to pay')
    # Unfreeze to pay: one tap unfreezes (the melt plays), then Pay goes on
    S.click('#r15snow'); S.run(2200)
    t1 = S.ev("document.querySelector('#r15sun').textContent"); S.click('#r15sun'); S.run(400)
    melting = S.ev("R15.state().frozen") is False and S.ev('R15.card().ice'); st = ''
    for _ in range(int(3500 / STEP)):
        S.frame(); st = S.ev('R15.pay_().stage')
        if st == 'ready':
            break
    note('"Unfreeze to pay": one tap melts the ice, then Pay goes on to "Hold near reader"', t1 == 'Unfreeze to pay' and melting and st == 'ready', '%s → %s' % (t1, st))
    note('no errors/overflow (Unfreeze to pay)', S.close('unfreeze to pay'))
    # frozen while tilted: the surface stays where it froze, slanted, when the phone levels
    S = Session(b, pool_url('1')); open_btn(S); S.run(1500); S.ev('R15.tilt(Infinity)'); S.run(2200)
    S.click('#r15snow'); S.run(2200); g1 = S.ev('R15.card().gap()'); sl1 = S.ev("R15.card().F.sy(20)-R15.card().F.sy(330)")
    S.ev("R12.kit.T.g=0;R12.kit.T.on=false;R12.kit.T.sim=false"); S.run(1800)
    g2 = S.ev('R15.card().gap()'); sl2 = S.ev("R15.card().F.sy(20)-R15.card().F.sy(330)"); fc = word_contrast(S)
    note('frozen while tilted: tilting moves nothing; the frozen surface stays slanted after the phone levels', abs(g1['mean'] - g2['mean']) < 0.01 and abs(sl1 - sl2) < 0.01 and abs(sl2) > 10 and g2['mean'] > 40, 'gap %.1f → %.1f, slant %.1f → %.1f' % (g1['mean'], g2['mean'], sl1, sl2))
    note('frozen while tilted: every word >= 4.5:1', fc[0] >= 4.5, fc[1])
    S.close('frozen tilt')
    # Pay at 390x664: the card, "Hold near reader" and Cancel in view
    S = Session(b, pool_url('1'), h=664); open_btn(S); S.run(1500); S.click('#r15sun'); S.run(1500)
    v = S.ev("[%s('.r15-card.is-me'),%s('#r15payt'),%s('.r15-pay__x')]" % (INVIEW, INVIEW, INVIEW))
    note('Pay at 390x664: the card, "Hold near reader" and Cancel in view', all(v) and S.ev("document.querySelector('#r15payt').textContent") == 'Hold near reader', v)
    note('no errors/overflow (Pay at 664)', S.close('pay 664'))
    # options 2 and 3 (folded into 1, cut): still open cleanly, for the record
    for opt in ('2', '3'):
        S = Session(b, pool_url(opt)); open_btn(S); S.run(1500)
        note('opt%s (for the record) opens cleanly: text >= 13, one Example' % opt, S.ev("!!document.querySelector('dialog.r15-sheet.is-up')") and not S.ev(SMALL) and S.ev(EXAMPLES) == 1)
        note('opt%s no errors/overflow' % opt, S.close('opt%s smoke' % opt))

    # ---- Post without a photo, and the tap with reduced motion
    S = Session(b, 'r15/?opt=1&r15=nophoto'); S.run(600)
    wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 5000); lv0 = S.ev("document.querySelector('#bsea')._F.tg")
    S.run(4500)
    m = S.ev("(function(){var r=document.querySelector('#cstream .b-ms');return r?{photo:!!r.querySelector('.r15-ms__ph'),amt:r.querySelector('.r14-mb').textContent}:null})()")
    note('Post without a photo: only the bubble, the water lowers 19.2pt, $176', m and not m['photo'] and '−$64' in m['amt'] and abs(lv0 - S.ev("document.querySelector('#bsea')._F.tg") - 19.2) < 0.3 and S.ev("document.querySelector('#pbal').textContent") == '$176', m)
    note('no errors/overflow (no photo)', S.close('nophoto'))
    S = Session(b, 'r15/?opt=1&r15=tap', reduced=True); S.run(600)
    wait_for(S, "!!document.querySelector('.r15-snap.is-up')", 5000); lv0 = S.ev("document.querySelector('#bsea')._F.tg"); S.run(3000)
    note('reduced motion: the tap posts in place, the water lowers 19.2pt, $176', S.ev("!!document.querySelector('#cstream .b-ms .r15-ms__ph')") and abs(lv0 - S.ev("document.querySelector('#bsea')._F.tg") - 19.2) < 0.3 and S.ev("document.querySelector('#pbal').textContent") == '$176')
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
