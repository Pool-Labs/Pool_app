"""Round 20b · harness: python3 r20b/tools/judge.py [OUT] [stills checks rate] [only=name,...]
stills: every new or changed state at 390x844 and 390x664, each checked as it is shot (R19/R20's own screen checks: text sizes, 44pt targets,
  contrast, banned words, one sun, no errors)
checks: the locked ids, the money sums, the water (drag, stops, ticks, keypad, keys, the fee), what you keep, no limits, the private ask
rate: the rating link on a phone (start, tabs, Screens, an item, the hand-off) and on a Mac (1440x900, 1280x720)
Or with a real engine: python3 r20b/tools/webkit.py. Names, photos, places, banks and amounts are examples."""
import sys, json, re, pathlib, hashlib, importlib.util
ARGS = sys.argv[1:]
KINDS = ('stills', 'checks', 'rate')
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUTA = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r20b')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
sys.argv = ['judge.py', str(OUTA)]
spec = importlib.util.spec_from_file_location('j19', ROOT / 'r19' / 'tools' / 'judge.py'); J = importlib.util.module_from_spec(spec); spec.loader.exec_module(J)
sys.argv = ['judge.py'] + ARGS
from playwright.sync_api import sync_playwright
from PIL import Image
OUT = OUTA; J.OUT = OUT; J.FR = pathlib.Path('/tmp/r20b-frames')
J.PROBE = re.compile(r'/r(18|19|20b)/img/og-cabin[a-z-]*\.mp4$|/r(19|20b)/img/(team|hussam)\.webp$')
ok, Session, screen, tapc = J.ok, J.Session, J.screen, J.tapc
BANNED20 = J.BANNED + ('owe\\b', 'owed', 'debt', 'recover', 'refund')  # owe as a word (Owen is an example name)
J.BANNED = BANNED20

P = 'r20b/?s=pool&p=cabin'
K = P + '&as=kayla'
LOG = "R20.log.map(function(l){return l[0]})"


def want(n):
    return not ONLY or n in ONLY


def tap(sel, ms=700):
    return lambda S: tapc(S, sel, ms=ms)


def hold(sel, ms):
    def f(S):
        bx = S.box(sel)
        if bx:
            S.tap(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2, hold=ms)
    return f


def keys(digits):
    def f(S):
        for d in digits:
            tapc(S, '[data-r20="wkey"][data-k="%s"], [data-r20="lkey"][data-k="%s"]' % (d, d), ms=120)
    return f


def scroll(sel, y):
    return "(function(){var e=[].filter.call(document.querySelectorAll(%s),function(x){return x.getBoundingClientRect().height>0}).pop();if(e)e.scrollTop=%d})()" % (json.dumps(sel), y)


def drag(sel, dx, dy, steps=6):
    def f(S):
        bx = S.box(sel)
        if not bx:
            return
        x, y = bx[0] + bx[2] / 2, bx[1] + bx[3] / 2
        S.drag([(x + dx * i / steps, y + dy * i / steps) for i in range(steps + 1)])
    return f


READY = 'r20/?new=1&path=invited&s=pool&p=cabin&first=1&trust=check'
WHYS = ('limit', 'funds', 'place', 'frozen', 'pending')




SYS = {('-apple-system', z) for z in (19, 76, 92)}
KEYP = {('Figtree', 28)}


def states():
    js = lambda q: (lambda S: S.ev(q))
    return [
        ('w1-0', P + '&r20=water', [], 3200), ('w1-3', P + '&r20=water&amt=3', [], 3200), ('w1-60', P + '&r20=water&amt=60', [], 3200), ('w1-max', P + '&r20=water&amt=85', [], 3200),
        ('w-keys', P + '&r20=water&amt=60', [tap('[data-r20="wtype"]', 900)], 3200), ('w-confirm', P + '&r20=water&amt=60', [tap('[data-r20="wrev"]', 1200)], 3200),
        ('share', P + '&r20=shareinfo', [], 3600), ('choice', P + '&r20=recap', [], 7000), ('kept-home', P + '&r20=kept', [], 3200), ('kept-sheet', P + '&r20=kept', ["document.getElementById('r20ready').scrollIntoView({block:'center'})", 300, tap('#r20ready', 1100)], 3200),
        ('kept-withdraw', P + '&r20=kept', ["document.getElementById('r20ready').scrollIntoView({block:'center'})", 300, tap('#r20ready', 1100), tap('[data-r20="readywd"]', 1300)], 3200), ('bring', P + '&r20=bring', [], 4000),
        ('np4', 'r20b/?s=new&step=4', [], 3000), ('np4-more', 'r20b/?s=new&step=4', ["document.getElementById('r18npb').scrollTop=999", 300, tap('[data-r18="mmore"]', 800)], 3000),
        ('firstdep', P + '&r20=firstdep', [], 3000), ('set-kayla', K + '&r20=settings', [], 2800), ('set-kayla-end', K + '&r20=settings', [scroll('.r20-setsh .r18-sbody', 900), 300], 2800), ('set-jordan', P + '&r20=settings', [], 2800),
        ('limits-off', K + '&r20=spending', [], 3200), ('limits-where', K + '&r20=spending', [tap('[data-r20="whereopen"]', 600)], 3200), ('limits-on', K + '&r20=spending&limits=on', [], 3200), ('limits-keys', K + '&r20=spendkeys', [], 3800),
        ('dec-limit', P + '&r20=decline&why=limit&open=1', [], 3400), ('dec-place', P + '&r20=decline&why=place&open=1', [], 3400), ('dec-asked', P + '&r20=decline&why=limit&open=1', [tap('[data-r20="ask"]', 900)], 3400),
        ('asked-lock', K + '&r20=asked', [], 2600), ('asked-kayla', K + '&r20=approve', [], 3000), ('asked-done', K + '&r20=approve', [hold('#r20hold', 1300), 2000], 3000),
        ('card', P + '&r20=card', [], 3200), ('card-frozen', P + '&r20=card&frozen=1', [], 4200), ('end-kayla', K + '&r20=end', [], 3000), ('leave', P + '&r20=leave', [], 3000), ('returned', P + '&r20=returned&open=1', [], 3200),
    ]


KEYP = {('Figtree', 28)}


def extra_for(n):
    e = set()
    if '-lock' in n or n.startswith('dec-lock') or n in ('ret-lock', 'end-lock'):
        e |= SYS
    if 'keys' in n or n.startswith(('wd-keys', 'wd-typed', 'wd-refused', 'lim-newpool-')):
        e |= KEYP
    return e or None


def stills(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for n, link, steps, ms in states():
        if not want(n):
            continue
        for h, pre in ((844, 'r20b-'), (664, 's664-')):
            S = Session(b, link, h=h, scale=2); S.run(ms); J.run_steps(S, steps); S.run(400)
            S.ev("(function(){var a=document.activeElement;if(a&&a.tagName==='BUTTON')a.blur()})()"); S.run(100)
            screen(S, ('%s · %d' % (n, h)), extra=extra_for(n))
            S.shot(OUT / (pre + n + '.png'))
            S.close()



def ev(S, js): return S.ev(js)


def sess(b, link, ms=3200, steps=()):
    S = Session(b, link, h=844); S.run(ms); J.run_steps(S, steps); return S


WV = "(function(){var w=R20.WS();return {n:w.n,t:document.getElementById('r20wn').textContent,fee:document.getElementById('r20wfee').textContent,off:document.getElementById('r20wrev').disabled,left:(document.getElementById('r20wleft')||{}).textContent,y:Math.round(document.getElementById('r20wbuoy').getBoundingClientRect().top+20)}})()"


def check(b):
    L = json.loads((ROOT / 'LOCKED.json').read_text()); RJ = json.loads((ROOT / 'r20b' / 'rate.json').read_text()); SC = json.loads((ROOT / 'r20b' / 'screens.json').read_text())
    ids = [i['id'] for i in RJ['items']]
    mine = lambda i, k: i in L[k] and L[k][i]['rounds'] != [RJ['round']]
    ok('nothing he rated, kept or cut is asked again', not [i for i in ids if mine(i, 'rate') or mine(i, 'keep')], ids)
    ok('at most 8 things and 3 keep-or-cuts', sum(i['kind'] != 'keep' for i in RJ['items']) <= 8 and sum(i['kind'] == 'keep' for i in RJ['items']) <= 3)
    ok('every picture in the round and the Screens tab exists', all((ROOT / x['img'].lstrip('/')).exists() for g in SC['groups'] for x in g['screens']) and all((ROOT / s['before']['img'].lstrip('/')).exists() for i in RJ['items'] for s in [i] + i.get('states', []) if s.get('before')))
    src = (ROOT / 'r20b' / 'r20.js').read_text()
    ok('the cuts left the build (story pages, the pile, Lock, each person\'s card, the typed ask, the limit line, Next plan)', not re.search(r'storyRecap|pileRecap|lockCard|openMember|writeAsk|limitHTML|Next plan', src))
    for w in '1':
        S = sess(b, P + '&r20=water&water=' + w); v0 = ev(S, WV); up = -1 if w == '1' else 1
        ok('water %s: starts at $0, Review off, it says which way' % w, v0['t'] == '$0' and v0['off'] and 'water' in v0['fee'], v0)
        x, y = 195, v0['y']; S.drag([(x, y)] + [(x, y + up * 9 * i) for i in range(1, 12)]); v1 = ev(S, WV)
        ok('water %s: dragging %s takes more, whole dollars, the button works, the sum is right' % (w, 'up' if w == '1' else 'down'), 0 < v1['n'] < 85 and not v1['off'] and v1['fee'].endswith('$%.2f' % (v1['n'] - 3)) and (w == '1' or v1['left'] == '$%d' % (340 - v1['n'])), v1)
        S.run(500); y1 = ev(S, WV)['y']; ok('water %s: the surface is where the amount is' % w, (y1 < y - 60) if w == '1' else (y1 > y + 40), [y, y1])
        S.drag([(x, y1)] + [(x, y1 + up * 40 * i) for i in range(1, 16)]); v2 = ev(S, WV); ok('water %s: it stops at your share with a thump' % w, v2['n'] == 85 and 'hap:thump' in ev(S, LOG), v2)
        S.drag([(x, 400)] + [(x, 400 - up * 60 * i) for i in range(1, 16)]); ok('water %s: and at nothing the other way' % w, ev(S, WV)['n'] == 0)
        n = ev(S, "(function(){var g=R20.WS();R20.log.length=0;g.set(0.5,'drag');g.set(0.52,'drag');R12.kit.T.on=true;R12.kit.T.g=0.4;return g.n})()"); S.run(900); ok('water %s: the tilt never changes the amount' % w, ev(S, WV)['n'] == n); ok('water %s: no errors' % w, not S.bad()[0], S.bad()); S.close()
    S = sess(b, P + '&r20=water&amt=60', steps=[tap('[data-r20="wrev"]', 1200)]); t = ev(S, "document.querySelector('.r20-wcsh').innerText.replace(/\\s+/g,' ')")
    ok('Review: $60.00, the $3.00 fee, $57.00 received, before Face ID', all(k in t for k in ('$60.00', '$3.00', '$57.00', 'Your' if False else 'Example Bank')), t)
    J.run_steps(S, [tap('.r20-wcsh [data-r20="wgo"]', 2200), tap('.r20-dock [data-r20="wdone"]', 2600)]); ok('after it: the Pool is $280 and your share $25', ev(S, "[document.getElementById('pbal').textContent,R20.share('you')]") == ['$280', 25]); S.close()
    S = sess(b, P + '&r20=recap', 7000); J.run_steps(S, [tap('[data-r20="rckeep"]', 2600)]); t = ev(S, "[(document.getElementById('r20ready')||{}).innerText,!!POOL_DATA.pool('cabin'),!!POOL_DATA.pool('next')]")
    ok('Keep in Pool account: one row on Pools with your $85, no Pool of its own', '$85 in your Pool account' in (t[0] or '') and not t[1] and not t[2], t)
    J.run_steps(S, ["document.getElementById('r20ready').scrollIntoView({block:'center'})", 300, tap('#r20ready', 1100), tap('[data-r20="readystart"]', 1600)]); ok('Start a Pool with it: New Pool opens with $85 on its card', ev(S, "document.querySelector('.r18-npsh .r18-card__amt').textContent") == '$85'); S.close()
    S = sess(b, P + '&r20=bring', 4200); J.run_steps(S, [tap('[data-r18="mbring"]', 400)]); a = ev(S, "document.querySelector('.r18-npsh .r18-card__amt').textContent"); J.run_steps(S, [tap('[data-r18="mbring"]', 400), tap('#r18npgo', 5200)])
    ok('the switch takes it off and puts it back; the new Pool starts with $85 and the row is gone', a == '$0' and ev(S, "[P8.x().S.bal[POOL_DATA.pools[0].id],!!document.getElementById('r20ready')]") == [85, False], [a, ev(S, "[POOL_DATA.pools[0].id,P8.x().S.bal[POOL_DATA.pools[0].id]]")]); S.close()
    for nm, l, js, wantv in (('the card says nothing about limits', P + '&r20=card', "!/limit|left this week/i.test(document.querySelector('.r20-csh').innerText)", True), ('Jordan sees nothing about limits in settings', P + '&r20=settings', "!/limit|can spend/i.test(document.querySelector('.r20-setsh').innerText)", True),
                             ('Kayla sees one quiet row, Off', K + '&r20=settings', "/Spending limits\\s+Off/.test(document.querySelector('.r20-setsh').innerText)", True), ('New Pool hides limits behind More options', 'r20b/?s=new&step=4', "!/limit/i.test(document.querySelector('.r18-npsh').innerText)&&/More options/.test(document.querySelector('.r18-npsh').innerText)", True),
                             ('said once where money goes in', P + '&r20=firstdep', "/Anyone in this Pool can spend from it/.test(document.querySelector('.r18-mpsh').innerText)", True)):
        S = sess(b, l); ok(nm, ev(S, js) == wantv); S.close()
    S = sess(b, P + '&r20=decline&why=limit&open=1', 3400); n0 = ev(S, "P8.x().chatList('cabin').length"); J.run_steps(S, [tap('[data-r20="ask"]', 1500)])
    ok('the ask is one tap, private, nothing in the chat', 'Asked Kayla' in ev(S, "document.getElementById('r20why').innerText") and ev(S, "P8.x().chatList('cabin').length") == n0); S.close()
    S = sess(b, K + '&r20=approve', 3000); J.run_steps(S, [hold('#r20hold', 1300), 1600]); ok('Kayla holds, it says so, the sheet closes', 'approve:done' in ev(S, LOG) and '$100 a week' in ev(S, "(document.querySelector('.r16-toast')||{}).textContent||''")); S.close()


def rate(b):
    """on a real server (http://localhost:8765) and real time: the phone, then the Mac"""
    B = 'http://localhost:8765'; RJ = json.loads((ROOT / 'r20b' / 'rate.json').read_text()); N = len(RJ['items']); errs = []
    def pg(c): p = c.new_page(); p.on('pageerror', lambda e: errs.append(str(e)[:200])); return p
    if RJ.get('rated'):
        for w, h, sel in ((390, 664, '.pr-shot'), (1440, 900, '.dk .pr-shot')):
            p = pg(b.new_context(viewport=dict(width=w, height=h))); p.goto(B + '/rate/'); p.wait_for_selector(sel); p.wait_for_timeout(2500); ok('rated: %d opens on the screens and asks for nothing' % w, 'Nothing to rate right now' in p.inner_text('#pr') and not p.locator('[data-tab=rate], .pr-tabs').count()); p.screenshot(path=str(OUT / ('rated-%d.png' % w)))
        ok('no page errors', not errs, errs[:4]); return
    c = b.new_context(viewport=dict(width=390, height=664), device_scale_factor=2, has_touch=True, is_mobile=True); p = pg(c)
    p.goto(B + '/rate/'); p.wait_for_selector('.pr-row'); ok('phone: the start screen lists the round, with Rate and Screens', p.locator('.pr-row').count() == N and p.locator('.pr-tabs__b').count() == 2)
    p.click('.pr-tabs__b:nth-child(2)'); p.wait_for_selector('.pr-shot'); k = p.locator('.pr-shot').count(); ok('phone: Screens shows every screen', k >= 40, k)
    p.click('.pr-shot >> nth=0'); p.wait_for_selector('.pr-back'); ok('phone: a screen opens live with only the way back', p.locator('#prpill').count() == 0); p.click('.pr-back'); p.wait_for_selector('.pr-shot')
    for i, it in enumerate(RJ['items']):
        for q in [it['url']] + [s['url'] for s in it.get('states', [])]:
            p.goto(B + q + '&rate=%d' % i); p.wait_for_selector('#prpill'); p.wait_for_timeout(1200); p.click('#prpill'); p.wait_for_timeout(400)
            v = p.evaluate("(function(){var s=document.querySelector('.pr-sheet'),r=s.getBoundingClientRect(),b=s.querySelector('.pr-sb');return [r.top>=0&&Math.round(r.bottom)<=innerHeight,b.scrollHeight-b.clientHeight,document.querySelector('.pr-bar__r').scrollWidth<=innerWidth]})()")
            ok('phone: %s sheet fits, one row of controls (%s)' % (it['id'], q[-24:]), v[0] and v[1] <= 1 and v[2], v)
    p.goto(B + RJ['items'][0]['url'] + '&rate=0'); p.wait_for_selector('#prpill'); p.wait_for_timeout(2500); p.click('.pr-opt__b[data-opt="2"]'); p.wait_for_timeout(1500); ok('phone: option 2 swaps in place', p.evaluate("R20.PICK.WATER+document.querySelectorAll('.r20-wsh--2').length") == '21')
    p.click('#prpill'); p.wait_for_timeout(400); p.click('[data-yn=yes]'); p.click('[data-n="8"]'); p.fill('#prnote', 'the “water” 💧 & more'); p.click('[data-nav=next]'); p.wait_for_timeout(1500); p.goto(B + '/rate/?end=1'); p.wait_for_selector('.pr-ta', state='attached')
    ok('phone: the text he pastes', p.evaluate("document.querySelector('.pr-ta').value") == 'WATER 2 yes 8 "the “water” 💧 & more"', p.evaluate("document.querySelector('.pr-ta').value"))
    p.click('[data-move]'); p.wait_for_selector('.pr-dlg[open]'); link = p.evaluate('PR_MOVE'); ok('the link keeps the answers in its hash', '#from=20b.' in link and link.index('#') < link.index('from'), link)
    for W, H in ((1440, 900), (1280, 720), (900, 700)):
        c2 = b.new_context(viewport=dict(width=W, height=H)); m = pg(c2); m.goto(link); m.wait_for_selector('.dk-row'); m.wait_for_timeout(3500); T = '%dx%d: ' % (W, H)
        ok(T + 'the answers came over', 'WATER' in m.evaluate("localStorage.getItem('pool-rate:20b')") and '1 answer came over' in m.inner_text('.dk-foot') and '#' not in m.url)
        v = m.evaluate("(function(){var a=document.getElementById('dkphone').getBoundingClientRect(),b=document.getElementById('dkpanel').getBoundingClientRect(),c=document.querySelector('.dk-rail').getBoundingClientRect(),y=document.querySelector('.dk-body');return [c.right<=a.left+1,a.right<=b.left+1,a.top>=0&&a.bottom<=innerHeight,y.scrollHeight-y.clientHeight,document.documentElement.scrollWidth<=innerWidth]})()")
        ok(T + 'list, phone and rating side by side, nothing over the phone, nothing scrolls', v[0] and v[1] and v[2] and v[3] <= 1 and v[4], v)
        fit = []
        for i in range(N): m.evaluate('PR_DESK.go(%d)' % i); m.wait_for_timeout(500); fit.append(m.evaluate("(function(){var y=document.querySelector('.dk-body');return y.scrollHeight-y.clientHeight})()"))
        ok(T + 'every item fits its place', max(fit) <= 1, fit)
        if W == 1440:
            m.evaluate('PR_DESK.go(0)'); m.wait_for_timeout(3500); f = [x for x in m.frames if 'r20b' in x.url][0]; bx = m.locator('#dkphone').bounding_box(); k = bx['width'] / 410; ok(T + 'the pick shows both options live, side by side, neither chosen for him', m.locator('.dk-phone:visible').count() == 2 and sorted(x.evaluate('R20.PICK.WATER') for x in m.frames if 'r20b' in x.url) == ['1', '2']); y0 = f.evaluate("document.getElementById('r20wbuoy').getBoundingClientRect().top+20")
            X = bx['x'] + (10 + 195) * k; Y = bx['y'] + (10 + y0) * k; m.mouse.move(X, Y); m.mouse.down(); s = 1 if f.evaluate('R20.PICK.WATER') == '2' else -1
            for j in range(20): m.mouse.move(X, Y + s * 8 * j); m.wait_for_timeout(12)
            m.mouse.up(); ok(T + 'the mouse drags the water', f.evaluate('R20.WS().n') > 15, f.evaluate('R20.WS().n'))
            m.mouse.move(bx['x'] + bx['width'] - 20, Y - 40); m.wait_for_timeout(700); g = f.evaluate('R12.kit.T.g'); m.mouse.move(bx['x'] + bx['width'] + 60, 20); m.wait_for_timeout(1500); ok(T + 'the pointer tilts the water, and it levels when it leaves', g > .1 and abs(f.evaluate('R12.kit.T.g')) < .01, [g, f.evaluate('R12.kit.T.g')])
            m.evaluate('PR_DESK.go(1)'); m.wait_for_timeout(900); m.keyboard.press('n'); m.keyboard.press('0'); m.click('#dknote'); m.keyboard.type('y 5 n'); st = m.evaluate("PR_DESK.st.a.KEPT"); ok(T + 'the keys score, and are only letters in the note', st['yn'] == 'no' and st['n'] == 10 and st['note'] == 'y 5 n', st)
            m.click('.dk-q'); m.keyboard.press('ArrowRight'); ok(T + '→ moves on', m.evaluate('PR_DESK.state().i') == 2)
            m.wait_for_timeout(2500); f = [x for x in m.frames if 'r20b' in x.url][0]; f.click('.r18-np__h'); m.keyboard.press('7'); ok(T + 'the keys work after a click in the phone', m.evaluate("(PR_DESK.st.a.NOLIMIT||{}).n") == 7)
            m.click('[data-tab=screens]'); m.wait_for_selector('.pr-shot'); m.click('.pr-shot[data-peek=moments]'); m.wait_for_timeout(2500); ok(T + 'Screens: one opens live beside the pictures', m.evaluate('PR_DESK.state().pk') == 'moments' and any('s=moments' in x.url for x in m.frames) and not m.locator('.dk-ten').count())
            f = [x for x in m.frames if 's=moments' in x.url][0]; m.mouse.move(X, 600); m.mouse.down(); [m.mouse.move(X, 600 - 12 * j) or m.wait_for_timeout(10) for j in range(20)]; m.mouse.up(); ok(T + 'the mouse drags a list as a finger would', f.evaluate("[].some.call(document.querySelectorAll('#s-moments, #s-moments *'),function(e){return e.scrollTop>80})"))
            m.goto(B + RJ['items'][1]['url'] + '&rate=1'); m.wait_for_url('**/rate/?i=1'); ok(T + 'an item\'s own link opens the desk, never a stretched page', True)
        c2.close()
    c.close(); ok('no page errors', not errs, errs[:4])


def main():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        if 'stills' in DO: stills(b)
        if 'checks' in DO: check(b)
        if 'rate' in DO: rate(b)
        b.close()


main()
