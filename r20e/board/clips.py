"""The board's moving pictures and stills: python3 r20e/board/clips.py OUT [name,...]   (WebP loops at 24 frames a second, 390x844, the finger shown as a dot)"""
import sys, pathlib, importlib.util, json
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]; OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True); ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 else None
sys.argv = ['judge.py', '/tmp/clipjudge']; spec = importlib.util.spec_from_file_location('j19', ROOT / 'r19' / 'tools' / 'judge.py'); J = importlib.util.module_from_spec(spec); spec.loader.exec_module(J)
from playwright.sync_api import sync_playwright
J.FR = pathlib.Path('/tmp/clipframes'); J.FR.mkdir(exist_ok=True)
DOT = """(function(){var d=document.createElement('div');d.style.cssText='position:fixed;z-index:2147483647;left:0;top:0;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(23,43,71,.28);border:3px solid #fff;box-shadow:0 1px 6px rgba(23,43,71,.45);box-sizing:border-box;pointer-events:none;opacity:0';document.documentElement.appendChild(d);
function at(e){d.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'+(d._on?'':' scale(1.25)')}addEventListener('pointerdown',function(e){d._on=1;d.style.opacity='1';at(e)},true);addEventListener('pointermove',function(e){if(d._on||d._show){d.style.opacity=d._on?'1':'.55';at(e)}},true);addEventListener('pointerup',function(e){d._on=0;d.style.opacity='.0'},true)})()"""
def save(name, q=72):
    fs = sorted((J.FR / name).glob('*.png')); im = [Image.open(f).convert('RGB') for f in fs]
    im[0].save(OUT / (name + '.webp'), save_all=True, append_images=im[1:], duration=42, loop=0, quality=q, method=4); print(name, len(im), im[0].size, (OUT / (name + '.webp')).stat().st_size // 1024, 'KB')
def still(S, name): S.pg.screenshot(path=str(OUT / (name + '.png')), scale='device'); Image.open(OUT / (name + '.png')).convert('RGB').save(OUT / (name + '.webp'), quality=86); (OUT / (name + '.png')).unlink()
def sess(b, q, rec): S = J.Session(b, q, h=844, scale=1.5); S.dev = True; S.ev(DOT); S.rname = rec; return S
def want(n): return not ONLY or n in ONLY
def tapc(S, sel, after=500, snap=True):
    bx = S.box(sel); S.tap(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2, hold=170, snap=snap); S.run(after, snap)
W = 'r20e/?s=home&d=open&net=first&go=1&ms=0&play='; N = '?new=1&s=home&picks=trips,nights&d='
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def begin(m, name):
        S = sess(b, W + str(m), name); i = 0
        while not S.ev('!!(window.E20&&E20.now)') and i < 300: S.frame(); i += 1
        S.run(350); S.record(name, every=1); return S
    def end(S, name):
        S.run(900, True); S.ev('E20.finish()'); S.run(3000, True); S.close(); save(name)
    if want('pour'):
        S = begin(1, 'pour'); still(S, 'pour-1'); S.run(500, True); S.pg.mouse.move(120, 240); S.pg.mouse.down(); S.frame(True); x = 120
        for i in range(36): x += 2.6; S.pg.mouse.move(x, 240 - i * .5); S.frame(True)
        still(S, 'pour-2'); S.run(300, True); S.pg.mouse.up(); S.run(350, True); S.pg.mouse.move(250, 220); S.pg.mouse.down(); i = 0
        while S.ev('E20.now.state().g') < .97 and i < 110: S.pg.mouse.move(250 - i * 1.1, 220); S.frame(True); i += 1
        S.pg.mouse.up(); i = 0
        while not S.ev('E20.now.state().whole') and i < 60: S.frame(True); i += 1
        S.run(200, True); still(S, 'pour-3'); end(S, 'pour')
    if want('drop'):
        S = begin(2, 'drop'); S.run(900, True); first = True; i = 0
        while S.ev('E20.now.state().n') < 4 and i < 14:
            i += 1; it = [o for o in S.ev('E20.now.state().it') if o[2] in ('slow', 'afloat') and o[1] < 560]; mo = S.ev('E20.now.state().mouth')
            if not it: S.run(200, True); continue
            o = max(it, key=lambda q: abs(q[0] - 195)); S.pg.mouse.move(o[0], o[1]); S.pg.mouse.down(); S.frame(True); tx, ty = mo[0] + (o[0] - mo[0]) * .15, mo[1] - 120
            for k in range(1, 11): S.pg.mouse.move(o[0] + (tx - o[0]) * k / 10, o[1] + (ty - o[1]) * k / 10 - 26 * (k / 10) * (1 - k / 10) * 4); S.frame(True); (still(S, 'drop-2') if first and k == 6 else 0)
            if first: first = False
            S.pg.mouse.up(); S.run(430, True)
            if i == 1: pass
        k = 0
        while not S.ev('E20.now.state().whole') and k < 90: S.frame(True); k += 1
        S.run(200, True); still(S, 'drop-3'); end(S, 'drop')
        S = begin(2, 'x'); S.run(900); still(S, 'drop-1'); S.close()
    if want('pump'):
        S = begin(3, 'pump'); still(S, 'pump-1'); S.run(500, True)
        for i in range(7):
            S.tap(195, 330, hold=90, snap=True); S.run(210, True)
            if i == 3: still(S, 'pump-2')
        k = 0
        while not S.ev('E20.now.state().whole') and k < 90: S.frame(True); k += 1
        S.run(200, True); still(S, 'pump-3'); end(S, 'pump')
    if want('three'):
        S = sess(b, 'r20e/' + N + 'inbox', 'three'); S.run(3000); still(S, 'three-1'); S.record('three', every=1); S.run(900, True); tapc(S, '#s-inbox .r20-sun', 900)
        for i in (1, 2, 7): tapc(S, '.d-ct__l li:nth-child(%d) .d-ct__r' % i, 260)
        still(S, 'three-2'); S.run(200, True); tapc(S, '#dctd', 1900); still(S, 'three-3'); S.run(400, True); tapc(S, '[data-d20="composeall"]', 1300); still(S, 'three-4'); tapc(S, '[data-d20="send"]', 2600); still(S, 'three-5'); S.run(1400, True); S.close(); save('three')
    if want('words'):
        for n, d in (('words-new', 'r20e/'), ('words-old', 'r20d/')): S = sess(b, d + N + 'moments&start=1', n); S.run(3600); still(S, n); S.close()
        S = sess(b, 'r20d/' + N + 'inbox', 'x'); S.run(3200); still(S, 'three-old'); S.close()
