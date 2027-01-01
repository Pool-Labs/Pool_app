"""Look at the board without the canvas: python3 r20e/board/render.py BOARD CLIPS OUT.png [WIDTH]   (a tiny stand-in for the canvas's runtime, then real taps)"""
import sys, re, json, pathlib
from playwright.sync_api import sync_playwright
f, clips, out = sys.argv[1:4]; W = int(sys.argv[4]) if len(sys.argv) > 4 else 1600; HERE = pathlib.Path(__file__).parent; B = json.loads((HERE / 'blobs.json').read_text()); R = {v: k for k, v in B.items()}
s = pathlib.Path(f).read_text(); css = re.search(r'<style>(.*?)</style>', s, re.S).group(1); tpl = s[s.index('</helmet>') + 9:s.index('</x-dc>')]; js = re.search(r'data-dc-script[^>]*>(.*?)</script>', s, re.S).group(1)
tpl = re.sub(r'/_blob/(\w+)', lambda m: 'file://%s/%s.webp' % (clips, R[m.group(1)]), tpl)
RT = """class DCLogic{constructor(){this.state={}}setState(p){Object.assign(this.state,p);draw()}}"""
DR = """var T=document.getElementById('t').innerHTML,C=new Component(),FN=[];window.C=C;function get(v,p){return p.trim().split('.').reduce(function(a,k){return a==null?undefined:a[k]},v)}
function draw(){var v=C.renderVals(),fid=document.activeElement&&document.activeElement.id;FN=[];window.MISS=[];var h=T.replace(/on(Click|Change)="{{(.*?)}}"/gi,function(m,k,p){var f=get(v,p);if(!f)MISS.push(p);FN.push(f);return 'data-on'+k.toLowerCase()+'="'+(FN.length-1)+'"'}).replace(/{{(.*?)}}/g,function(m,p){var x=get(v,p);if(x===undefined)MISS.push(p);return String(x).replace(/"/g,'&quot;')});
var r=document.getElementById('r');r.innerHTML=h;r.querySelectorAll('[data-onclick]').forEach(function(e){e.onclick=FN[+e.dataset.onclick]});r.querySelectorAll('[data-onchange]').forEach(function(e){e.oninput=function(x){var q=e.selectionStart;FN[+e.dataset.onchange](x)}});if(fid){var z=document.getElementById(fid);if(z){z.focus();z.setSelectionRange&&z.setSelectionRange(999,999)}}}draw();C.componentDidMount();"""
FF = ''.join('@font-face{font-family:%s;src:url(file:///home/claude/pool_app/r20e/%s);font-weight:%s}' % tuple(x) for x in json.loads((HERE / 'fonts.json').read_text())) if (HERE / 'fonts.json').exists() else ''
html = '<!doctype html><meta charset=utf-8><style>%s%s</style><div id=r></div><template id=t>%s</template><script>%s\n%s\n%s</script>' % (FF, css, tpl, RT, js, DR)
tmp = pathlib.Path('/tmp/board.html'); tmp.write_text(html)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files']); pg = b.new_page(viewport=dict(width=W, height=1000)); er = []; pg.on('pageerror', lambda x: er.append(str(x)[:200])); pg.goto('file://' + str(tmp)); pg.wait_for_timeout(3000)
    print('errors', er, 'missing', pg.evaluate('MISS'), 'height', pg.evaluate("document.querySelector('.bd').scrollHeight"), 'sideways', pg.evaluate('document.documentElement.scrollWidth-innerWidth'), 'broken', pg.evaluate("[].filter.call(document.images,function(i){return !i.naturalWidth}).length"))
    print('cut off', pg.evaluate("[].filter.call(document.querySelectorAll('.bd p,.bd h1,.bd h2,.bd h3,.bd button'),function(e){return e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!='inline'}).map(function(e){return e.textContent.slice(0,40)})"))
    pg.screenshot(path=out, full_page=True)
    cl = lambda t, i=0: pg.locator('.bd button', has_text=re.compile('^' + t + '$')).nth(i).click()
    print(pg.inner_text('.bd-count')); cl('3 Pump'); cl('8', 0); pg.click('#nt-w'); pg.keyboard.type('more "haptics"'); cl('Yes'); cl('7', 1); cl('Keep'); print(pg.inner_text('.bd-count'), '|', pg.inner_text('.bd-line')); cl('None'); cl('Cut'); print(pg.inner_text('.bd-line'))
