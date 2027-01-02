"""The board's moving pictures and stills: python3 r20e/board/clips.py OUT [name,...]   (WebP loops at 24 frames a second, 390x844, the finger shown as a dot)"""
import sys, pathlib, importlib.util, json
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]; OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True); ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 else None
sys.argv = ['judge.py', '/tmp/clipjudge']; spec = importlib.util.spec_from_file_location('j19', ROOT / 'r19' / 'tools' / 'judge.py'); J = importlib.util.module_from_spec(spec); spec.loader.exec_module(J)
from playwright.sync_api import sync_playwright
J.FR = pathlib.Path('/tmp/clipframes'); J.FR.mkdir(exist_ok=True)
DOT = """(function(){var d=document.createElement('div');d.style.cssText='position:fixed;z-index:2147483647;left:0;top:0;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(23,43,71,.28);border:3px solid #fff;box-shadow:0 1px 6px rgba(23,43,71,.45);box-sizing:border-box;pointer-events:none;opacity:0';document.documentElement.appendChild(d);
function at(e){d.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'+(d._on?'':' scale(1.25)')}addEventListener('pointerdown',function(e){d._on=1;d.style.opacity='1';at(e)},true);addEventListener('pointermove',function(e){if(d._on||d._show){d.style.opacity=d._on?'1':'.55';at(e)}},true);addEventListener('pointerup',function(e){d._on=0;d.style.opacity='.0'},true)})()"""
def save(name):
    """real time: recorded at 60 frames a second, every second one kept (30 a second)"""
    fs = sorted((J.FR / name).glob('*.png'))
    im = [Image.open(f).convert('RGB') for f in fs[::2]]; im[0].save(OUT / (name + '.webp'), save_all=True, append_images=im[1:], duration=33, loop=0, quality=70, method=4); print(name, len(fs), im[0].size, (OUT / (name + '.webp')).stat().st_size // 1024, 'KB')
def still(S, name): S.pg.screenshot(path=str(OUT / (name + '.png')), scale='device'); Image.open(OUT / (name + '.png')).convert('RGB').save(OUT / (name + '.webp'), quality=86); (OUT / (name + '.png')).unlink()
def sess(b, q, rec): S = J.Session(b, q, h=844, scale=1.5); S.dev = True; S.ev(DOT); S.rname = rec; return S
def want(n): return not ONLY or n in ONLY
def tapc(S, sel, after=500, snap=True):
    bx = S.box(sel); S.tap(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2, hold=170, snap=snap); S.run(after, snap)
J.STEP = 1000 / 60.
W = 'r20f/?s=home&d=open&net=first&go=1&ms=0'; N = '?new=1&s=home&picks=trips,nights&d='
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    if want('fly'):
        S = sess(b, W, 'fly'); i = 0
        while not S.ev('!!(window.E20&&E20.now)') and i < 400: S.frame(); i += 1
        S.run(250); S.record('fly', every=1); still(S, 'fly-1'); S.run(3300, True); still(S, 'fly-2'); k = 0
        for turn in range(4): # touch a few
            fl = [o for o in S.ev('E20.now.state().it') if o[2] == 'fly']; o = fl[-1]; S.tap(o[0], o[1], hold=110, snap=True); S.run(430, True)
            if turn == 1: still(S, 'fly-3')
        fl = sorted([o for o in S.ev('E20.now.state().it') if o[2] == 'fly'], key=lambda o: o[0]) # then sweep through the rest
        if fl:
            S.pg.mouse.move(fl[0][0], fl[0][1]); S.pg.mouse.down(); S.frame(True); x, y = fl[0][:2]; k = 0
            while k < 130:
                fl = [o for o in S.ev('E20.now.state().it') if o[2] == 'fly']
                if not fl: break
                t = min(fl, key=lambda o: (o[0] - x) ** 2 + (o[1] - y) ** 2); d = max(1, ((t[0] - x) ** 2 + (t[1] - y) ** 2) ** .5); m = min(d, 9); x += (t[0] - x) / d * m; y += (t[1] - y) / d * m; S.pg.mouse.move(x, y); S.frame(True); k += 1
            S.pg.mouse.up()
        k = 0
        while not S.ev('E20.now.state().whole') and k < 200: S.frame(True); k += 1
        S.run(300, True); still(S, 'fly-4'); S.run(700, True); S.ev('E20.finish()'); S.run(2900, True); still(S, 'fly-5'); S.close(); save('fly')
    if want('people'):
        S = sess(b, 'r20f/' + N + 'inbox', 'people'); S.run(3000); S.record('people', every=1); S.run(700, True); still(S, 'people-1'); bx = S.box('.f-sl__i'); y = bx[1] + 22; x = bx[0] + 18 + (bx[2] - 36) * .4; S.pg.mouse.move(x, y); S.pg.mouse.down(); S.run(150, True)
        def to(v, n):
            global x
            z = bx[0] + 18 + (bx[2] - 36) * (v - 1) / 5; x0 = x
            for i in range(1, n + 1): x = x0 + (z - x0) * i / n; S.pg.mouse.move(x, y); S.frame(True)
        to(6, 60); S.run(700, True); still(S, 'people-2'); to(4, 34); S.run(350, True); S.pg.mouse.up(); S.run(900, True); tapc(S, '.e-3__d .r17-sun', 800)
        def typ(t):
            for ch in t: S.pg.keyboard.type(ch); S.run(110, True)
        typ('Bri'); S.run(300, True); still(S, 'people-3'); tapc(S, '.f-mr', 450); typ('De'); S.run(200, True); tapc(S, '.f-mr', 450); typ('Mo'); S.run(200, True); tapc(S, '.f-mr', 450); typ('Zed'); S.run(300, True); tapc(S, '.f-tel', 200); typ('3145550142'); S.run(250, True); tapc(S, '.f-nx', 2300); still(S, 'people-4')
        tapc(S, '[data-d20="composeall"]', 1200); still(S, 'people-5'); tapc(S, '[data-d20="send"]', 2400); S.run(900, True); still(S, 'people-6'); S.close(); save('people')
    if want('words'): S = sess(b, 'r20f/' + N + 'moments&start=1', 'words'); S.run(3600); still(S, 'words'); S.close()
