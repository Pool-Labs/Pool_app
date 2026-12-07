"""Record each Round 13 piece on its own: Playwright video (390x844 @2x) -> cropped, looping animated WebP (480 wide)."""
import sys, time, subprocess, mimetypes, pathlib, shutil
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path('/home/claude/pool_app'); OUT = pathlib.Path('/home/claude/board/clips'); VID = pathlib.Path('/tmp/vid')
def handle(route):
    u = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0]
    f = ROOT / u
    if f.is_dir(): f = f / 'index.html'
    route.fulfill(status=200 if f.exists() else 404, body=f.read_bytes() if f.exists() else b'', content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
TILT = "(function(){var T=R12.kit.T,t0=performance.now();T.on=true;(function f(){var t=(performance.now()-t0)/1000;T.g=0.32*Math.sin(t*2.2);if(t<9)requestAnimationFrame(f);else{T.g=0;}})();})()"
def hold(pg, sel, ms):
    bb = pg.locator(sel).bounding_box(); pg.mouse.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2); pg.mouse.down(); pg.wait_for_timeout(ms); pg.mouse.up()
def drag(pg, sel, dy, steps=14):
    bb = pg.locator(sel).bounding_box(); x, y = bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2
    pg.mouse.move(x, y); pg.mouse.down()
    for i in range(1, steps + 1): pg.mouse.move(x, y + dy * i / steps); pg.wait_for_timeout(22)
    pg.wait_for_timeout(200); pg.mouse.up()
def photo_pt(pg, fx, fy):
    ph = pg.locator('[data-r13m="m1"] .k-moment__photo').bounding_box(); return ph['x'] + ph['width'] * fx, ph['y'] + ph['height'] * fy
def dtap(pg):
    pg.wait_for_timeout(300); pg.mouse.click(30, 120); pg.wait_for_timeout(500)
    for fx, fy in ((.55, .4), (.3, .7)):
        x, y = photo_pt(pg, fx, fy); pg.mouse.click(x, y); pg.wait_for_timeout(110); pg.mouse.click(x, y); pg.wait_for_timeout(900)
def throw(pg):
    pg.wait_for_timeout(700)
    s = pg.locator('#r13tray [data-r13stk="W"]').bounding_box(); x, y = s['x'] + 20, s['y'] + 12
    pg.mouse.move(x, y); pg.mouse.down()
    for i in range(1, 9): pg.mouse.move(x - i * 9, y - i * 32); pg.wait_for_timeout(14)
    pg.mouse.up(); pg.wait_for_timeout(1500)
def tray_tap(pg):
    pg.wait_for_timeout(800); pg.click('#r13tray [data-r13stk="so back"]'); pg.wait_for_timeout(900)
    pg.click('[data-r13react="m1"]'); pg.wait_for_timeout(500); pg.click('#r13tray [data-r13stk="W"]'); pg.wait_for_timeout(900)
# key, opt, extra query, action, crop top, crop height, seconds
P = [
 ('floats', 'a', '', lambda pg: (pg.evaluate(TILT), pg.wait_for_timeout(3600)), 0, 250, 3.6),
 ('cannon', 'a', '', lambda pg: (pg.evaluate('R13.friend()'), pg.wait_for_timeout(2400)), 0, 300, 2.4),
 ('thumb', 'b', '', lambda pg: (pg.evaluate(TILT), pg.wait_for_timeout(1800), pg.evaluate('R13.spend()'), pg.wait_for_timeout(2000)), 524, 320, 3.8),
 ('drop', 'b', '', lambda pg: (pg.evaluate('R13.friend()'), pg.wait_for_timeout(2600)), 404, 440, 2.6),
 ('pull', 'c', '', lambda pg: (pg.wait_for_timeout(300), drag(pg, '#r13tank', 200), pg.wait_for_timeout(1300), pg.click('#r13tank', position={'x': 200, 'y': 60}), pg.wait_for_timeout(900)), 0, 360, 3.6),
 ('dbtn', 'a', '', lambda pg: (pg.wait_for_timeout(300), pg.click('.p10-dbtn'), pg.wait_for_timeout(1600)), 484, 360, 1.9),
 ('dfloat', 'b', '', lambda pg: (pg.evaluate(TILT), pg.wait_for_timeout(2200), pg.click('#r13dp'), pg.wait_for_timeout(1500)), 404, 440, 3.7),
 ('dpill', 'c', '', lambda pg: (pg.wait_for_timeout(500), pg.click('[data-r13cp]'), pg.wait_for_timeout(1500)), 444, 400, 2.0),
 ('hold', 'b', '', lambda pg: (pg.evaluate('R13.approve()'), pg.wait_for_timeout(1000), hold(pg, '#r13hold', 1150), pg.wait_for_timeout(3000)), 364, 480, 5.2),
 ('words', 'a', '&r13=stickers', tray_tap, 40, 560, 3.2),
 ('dtap', 'b', '&r13=stickers', dtap, 40, 560, 3.0),
 ('throw', 'c', '&r13=stickers', throw, 40, 560, 2.4),
]
only = set(sys.argv[1:])
with sync_playwright() as p:
    b = p.chromium.launch()
    for key, opt, q, act, top, hgt, dur in P:
        if only and key not in only: continue
        shutil.rmtree(VID, ignore_errors=True)
        c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1, record_video_dir=str(VID), record_video_size={'width': 390, 'height': 844})
        t0 = time.time(); pg = c.new_page(); pg.route('http://pool.local/**', handle)
        pg.goto('http://pool.local/r13/?opt=%s&s=pool&p=fd%s' % (opt, q)); pg.wait_for_timeout(1500)
        pg.add_style_tag(content='#r9h{display:none!important}'); pg.wait_for_timeout(100)
        ta = time.time() - t0; act(pg); pg.wait_for_timeout(200)
        v = pg.video.path(); c.close()
        out = OUT / (key + '.webp')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.2f' % max(0, ta - 0.15), '-t', '%.2f' % (dur + 0.3), '-i', v,
                        '-vf', 'crop=390:%d:0:%d,fps=20' % (hgt, top), '-c:v', 'libwebp_anim', '-loop', '0', '-quality', '80', '-compression_level', '5', str(out)], check=True)
        print(key, out.stat().st_size // 1024, 'KB')
    b.close()
