"""Round 20c · harness: python3 r20c/tools/judge.py [OUT] [stills checks rate] [only=name,...]
stills: every new or changed state at 390x844 and 390x664, each checked as it is shot (R19/R20's own screen checks: text sizes, 44pt targets,
  contrast, banned words, one sun, no errors)
checks: the locked ids, You and settings, deleting (the sums, no dead end), what each alert opens, the water that rests, loading, trouble
rate: the rating link on a phone (start, tabs, Screens, an item, the hand-off) and on a Mac (1440x900, 1280x720)
Or with a real engine: python3 r20c/tools/webkit.py. Names, photos, places, banks and amounts are examples."""
import sys, json, re, pathlib, hashlib, importlib.util
ARGS = sys.argv[1:]
KINDS = ('stills', 'checks', 'rate')
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUTA = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r20c')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
sys.argv = ['judge.py', str(OUTA)]
spec = importlib.util.spec_from_file_location('j19', ROOT / 'r19' / 'tools' / 'judge.py'); J = importlib.util.module_from_spec(spec); spec.loader.exec_module(J)
sys.argv = ['judge.py'] + ARGS
from playwright.sync_api import sync_playwright
from PIL import Image
OUT = OUTA; J.OUT = OUT; J.FR = pathlib.Path('/tmp/r20c-frames')
J.PROBE = re.compile(r'/r(18|19|20c)/img/og-cabin[a-z-]*\.mp4$|/r(19|20c)/img/(team|hussam)\.webp$')
ok, Session, screen, tapc = J.ok, J.Session, J.screen, J.tapc
BANNED20 = J.BANNED + ('owe\\b', 'owed', 'debt', 'recover', 'refund')  # owe as a word (Owen is an example name)
J.BANNED = BANNED20

P = 'r20c/?s=pool&p=cabin'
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


Y = 'r20c/?s=you'


def states():
    click = lambda q: "document.querySelector(%s).click()" % json.dumps(q)
    return [
        ('you1', Y, [], 3200), ('you1-path', Y, ["document.getElementById('r16ysc').scrollTop=99999", 400], 3200), ('you2', Y + '&you=2', [], 3200), ('you2-drops', Y + '&you=2', [tap('[data-c20="drops"]', 700)], 3200),
        ('settings', Y + '&c=settings', [], 3000), ('money', Y + '&c=money', [], 3000), ('money-wd', Y + '&c=money', [tap('[data-c20="wd"]', 1300)], 3000), ('cards', Y + '&c=cards', [], 3000), ('details', Y + '&c=details', [], 3000), ('privacy', Y + '&c=privacy', [], 3000),
        ('who', Y + '&c=privacy', [tap('[data-c20="who"]', 1100)], 3000), ('signout', Y + '&c=settings', [tap('[data-c20="signout"]', 400)], 3000),
        ('delete', Y + '&c=delete', [], 3000), ('delete-each', Y + '&c=delete', [tap('[data-c20="each"]', 400)], 3000), ('delete-clearing', Y + '&c=delete&have=clearing', [], 3000), ('delete-none', Y + '&c=delete&have=none', [], 3000), ('delete-next', Y + '&c=delete', ["document.querySelector('#s-cdel .r18-psc').scrollTop=9999", 200, tap('[data-c20="next"]', 1100)], 3000), ('gone', Y + '&c=gone', [2600], 3000), ('bank-info', Y + '&c=money', [tap('[data-c20="bankinfo"]', 1100)], 3000),
        ('alerts-lock', 'r20c/?s=home&c=lock', [], 3000), ('alerts-lock-open', 'r20c/?s=home&c=lock', [tap('.c-nb', 500)], 3000), ('alerts-set', Y + '&c=notif', [], 3000), ('alerts-pool', Y + '&c=notif', [tap('[data-c20="np"]', 1100)], 3000),
        ('blank-moments', 'r20c/?s=moments&c=nomoments', [], 3000), ('blank-messages', 'r20c/?s=moments&c=noinbox', [], 3000), ('blank-discover', 'r20c/?s=discover&c=nodiscover', [], 3600), ('caught', 'r20c/?s=moments&c=caught', [], 3600),
        ('load-pools', 'r20c/?s=home&c=load&hold=1', [], 2600), ('load-moments', 'r20c/?s=moments&c=load&on=moments&hold=1', [], 2600), ('load-pool', 'r20c/?s=pool&p=fd&c=load&on=pool&hold=1', [], 2600), ('load-slow', 'r20c/?s=home&c=load&slow=1', [], 4200),
        ('offline', 'r20c/?s=home&c=offline', [], 3000), ('offline-deposit', 'r20c/?s=home&c=offline', [tap('[data-plus]', 1100)], 3000), ('offline-pool', 'r20c/?s=pool&p=fd&c=still', [], 3600), ('bank', Y + '&c=bank', [], 3800), ('bank-page', Y + '&c=bank', [tap('.c-bksh [data-r20="shx"]', 900)], 3800), ('bank-back', Y + '&c=bank', [tap('[data-c20="bankgo"]', 1800)], 3800),
        ('pending', P + '&c=pending', [], 3000), ('pending-sheet', P + '&c=pending', [tap('#cpend', 1200)], 3000), ('pending-done', P + '&c=pending', [tap('#cpend', 1200), tap('[data-c20="pendok"]', 3600)], 3000),
        ('home-kept', P + '&r20=kept', [], 3200), ('discover', 'r20c/?s=discover', [], 3400), ('moments', 'r20c/?s=moments', [], 3000),
    ]


KEYP = {('Figtree', 28)}


def extra_for(n):
    e = set()
    if 'lock' in n:
        e |= SYS
    if 'keys' in n or n.startswith(('wd-keys', 'wd-typed', 'wd-refused', 'lim-newpool-')):
        e |= KEYP
    return e or None


def stills(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for n, link, steps, ms in states():
        if not want(n):
            continue
        for h, pre in ((844, 'r20c-'), (664, 's664-')):
            S = Session(b, link, h=h, scale=2); S.run(ms); J.run_steps(S, steps); S.run(400)
            S.ev("(function(){var a=document.activeElement;if(a&&a.tagName==='BUTTON')a.blur()})()"); S.run(100)
            screen(S, ('%s · %d' % (n, h)), extra=extra_for(n))
            S.shot(OUT / (pre + n + '.png'))
            S.close()



def ev(S, js): return S.ev(js)


def sess(b, link, ms=3200, steps=()):
    S = Session(b, link, h=844); S.run(ms); J.run_steps(S, steps); return S


C20 = "C20.log"


def txt(S, q): return ev(S, "(function(){var e=[].filter.call(document.querySelectorAll(%s),function(x){return x.getBoundingClientRect().height>0}).pop();return e?e.innerText.replace(/\\s+/g,' '):''})()" % json.dumps(q))


def still_water(S):
    """the Pool page's or Home's water: how far its surface moves in 0.6s (pt)"""
    q = "(function(){var h=document.getElementById('bsea'),F=h&&h._F;return F?[40,120,200,300,360].map(function(x){return F.sy(x)}):[]})()"; a = ev(S, q); S.run(600); b = ev(S, q); return max([abs(x - y) for x, y in zip(a, b)] or [0])


def check(b):
    L = json.loads((ROOT / 'LOCKED.json').read_text()); RJ = json.loads((ROOT / 'r20c' / 'rate.json').read_text()); SC = json.loads((ROOT / 'r20c' / 'screens.json').read_text())
    ids = [i['id'] for i in RJ['items']]; mine = lambda i, k: i in L[k] and L[k][i]['rounds'] != [RJ['round']]
    ok('nothing he rated, kept or cut is asked again', not [i for i in ids if mine(i, 'rate') or mine(i, 'keep')], ids)
    ok('at most 8 things, 2 picks and 3 keep-or-cuts', sum(i['kind'] != 'keep' for i in RJ['items']) <= 8 and sum(i['kind'] == 'keep' for i in RJ['items']) <= 3 and sum(i['kind'] == 'pick' for i in RJ['items']) <= 2)
    ok('every picture in the round and the Screens tab exists', all((ROOT / x['img'].lstrip('/')).exists() for g in SC['groups'] for x in g['screens']) and all((ROOT / s['before']['img'].lstrip('/')).exists() for i in RJ['items'] for s in [i] + i.get('states', []) if s.get('before')))
    # YOU: the gear and the list lead to the same places, and back
    S = sess(b, Y); J.run_steps(S, [tap('.c-gear', 700)]); a = txt(S, '#s-cset .k-page'); J.run_steps(S, [tap('#s-cset [data-c20="money"]', 700)]); m = txt(S, '#s-cmon'); J.run_steps(S, [tap('#s-cmon [data-r18="pop"]', 600)]); back = ev(S, "[!document.getElementById('s-cset').hidden,document.getElementById('s-cmon').hidden]"); J.run_steps(S, [tap('#s-cset [data-r18="pop"]', 600)])
    ok('option 1: gear, Settings, the bank page, and back twice to You with its tabs', 'Settings' in a and 'Example Bank' in m and '$85' in m and 'Settings' in m[:12] and back == [True, True] and ev(S, "document.getElementById('s-cset').hidden&&!document.getElementById('tabbar').inert"), [a[:80], m[:80], back])
    J.run_steps(S, [tap('[data-c20="peel"]', 1500)]); ok('the waiting droplet opens the peel he kept', ev(S, '!!R16.un()')); S.close()
    S = sess(b, Y + '&you=2'); t = txt(S, '#cacct'); J.run_steps(S, [tap('[data-c20="drops"]', 700)]); v = ev(S, "document.getElementById('cacct').hidden"); J.run_steps(S, [tap('[data-c20="toacct"]', 700)])
    ok('option 2: the list has it all, Droplets slides in and back', all(k in t for k in ('Your Droplets', 'Banks and Pool account', 'Notifications', 'Message the founder', 'Sign out', 'Delete account')) and v and not ev(S, "document.getElementById('cacct').hidden"), t[:200]); ok('the rating swaps YOU in place', ev(S, "ROUND_RATE.swap('YOU','1')&&!document.getElementById('cacct')&&!!document.querySelector('.c-gear')&&ROUND_RATE.current('YOU')==='1'")); S.close()
    S = sess(b, Y + '&c=settings'); J.run_steps(S, [tap('[data-c20="signout"]', 300), tap('[data-c20="alx"]', 300)]); ok('Sign out asks first, and Cancel keeps you in', not ev(S, "!!document.querySelector('.r19-sys')")); J.run_steps(S, [tap('#s-cset [data-c20="team"]', 1600)]); ok('Message the founder opens the team chat', ev(S, '!!R19.team.sh()')); S.close()
    # DELETE: the sums, and no dead end
    S = sess(b, Y + '&c=delete'); J.run_steps(S, [tap('[data-c20="each"]', 300)]); t = txt(S, '.c-sum'); n = [float(x.replace(',', '')) for x in re.findall(r'\$([\d,.]+)', t)]
    ok('delete: $40 + $180 + $45 + $20 = $285, + $85 - $3.00 = $367.00', n == [285.0, 40.0, 180.0, 45.0, 20.0, 85.0, 3.0, 367.0] and sum(n[1:5]) == n[0] and n[0] + n[5] - n[6] == n[7], n)
    J.run_steps(S, [tap('[data-c20="delgo"]', 4500)]); g = txt(S, '.c-gone'); ok('one confirm and Face ID; then where the money is and until when you can come back', '$367.00' in g and 'Sign in before then' in g and 'gone' in ev(S, C20), g); ok('delete: no errors', not S.errors if hasattr(S, 'errors') else True); S.close()
    for h, must in (('clearing', 'follows to your bank by itself'), ('none', 'nothing to withdraw')):
        S = sess(b, Y + '&c=delete&have=' + h); ok('delete, %s: says so and still lets you go' % h, must in txt(S, '#s-cdel') and not ev(S, "document.querySelector('[data-c20=\"delgo\"]').disabled")); S.close()
    S = sess(b, Y + '&c=delete'); J.run_steps(S, [tap('#s-cdel [data-r18="pop"]', 700)]); ok('Keep my account goes back', ev(S, "document.getElementById('s-cdel').hidden")); S.close()
    # ALERTS: each opens its own place; nothing asks for money
    for i, wantq in ((0, "P8.x().S.screen==='pool'&&P8.x().S.pool==='fd'"), (1, "P8.x().S.screen==='pool'"), (3, "R18.DM.who==='ana'&&!document.getElementById('s-r18dm').hidden"), (4, "P8.x().S.screen==='discover'&&!!R17.OP.el"), (5, "!document.getElementById('s-cmon').hidden")):
        S = sess(b, 'r20c/?s=home&c=lock'); 
        if i < 3: J.run_steps(S, [tap('.c-nb', 500)])
        J.run_steps(S, [tap('.c-nb[data-i="%d"]' % i, 1600)]); ok('alert %d opens its exact place' % i, ev(S, wantq) and not ev(S, "!!document.querySelector('.c-ls')")); S.close()
    S = sess(b, 'r20c/?s=home&c=lock'); t = ev(S, "document.querySelector('.c-ls').textContent"); ok('no alert pushes to spend, deposit or keep a streak', not re.search(r'streak|weeks|deposit now|add \$|keep it', t, re.I), t); S.close()
    S = sess(b, Y + '&c=notif'); J.run_steps(S, [tap('[data-c20="np"]', 1000), tap('[data-c20="pick"][data-v="none"]', 900)]); t = txt(S, '#s-cnot .k-page'); ok('a Pool can be turned off; card and bank alerts have no switch', 'Friday dinners Off' in t and 'always on' in t and ev(S, "document.querySelectorAll('#s-cnot .c-sw').length") == 3, t); S.close()
    # the water: moving when live, resting when not
    S = sess(b, 'r20c/?s=pool&p=fd'); mv = still_water(S); S.close(); S = sess(b, 'r20c/?s=pool&p=fd&c=still', 5200); st = still_water(S); ok('the water moves when Pool is live and rests offline', mv > 0.5 and st < 0.15, [mv, st])
    J.run_steps(S, [tap('[data-c20="retry"]', 5200)]); ok('back online: it says so, the line goes, the water moves', still_water(S) > 0.5 and 'online' in ev(S, C20) and not ev(S, "!!document.getElementById('cnet')")); S.close()
    S = sess(b, 'r20c/?s=home&c=offline'); J.run_steps(S, [tap('[data-plus]', 1100)]); t = txt(S, '.c-ofsh'); ok('offline, + explains and never starts a deposit', 'Nothing left your bank' in t and ev(S, "P8.x().S.screen") == 'home', t); S.close()
    for on, q in (('home', 's=home&c=load'), ('moments', 's=moments&c=load&on=moments'), ('pool', 's=pool&p=fd&c=load&on=pool')):
        S = sess(b, 'r20c/?' + q, 1500); a = ev(S, "document.querySelectorAll('.c-sk').length"); S.run(3600); ok('loading %s: shapes, then the real screen, nothing left over' % on, a >= 3 and not ev(S, "!!document.querySelector('.c-skel,.c-load,.c-hid,.c-ldl')") and 'wake' in ev(S, C20), a); S.close()
    S = sess(b, P + '&c=pending'); a = ev(S, "document.getElementById('pbal').textContent"); J.run_steps(S, [tap('#cpend', 1200), tap('[data-c20="pendok"]', 4200)]); ok('pending: $340 less $75 is $265; charged $41, it is $299', [a, ev(S, "document.getElementById('pbal').textContent")] == ['$265', '$299'] and '$41' in txt(S, '#cpend')); S.close()
    S = sess(b, Y + '&c=bank', 3800); J.run_steps(S, [tap('[data-c20="bankgo"]', 2000)]); t = txt(S, '#cbanks'); ok('the bank comes back and says what it does', 'Deposits and withdrawals' in t and 'again' not in t, t); S.close()
    S = sess(b, 'r20c/?s=moments&c=caught', 3600); ok('Moments ends in the water, once', ev(S, "document.querySelectorAll('.c-end').length") == 1 and 'caught' in ev(S, C20)); S.close()
    for q in ('s=you&new=1', 's=home&new=1', 's=pool&p=cabin&r20=recap', 's=pool&p=cabin&r20=water', 's=pool&p=fd&r16=freeze', 's=card&p=fd', 's=review&p=fd&amt=40', 's=welcome'):
        S = sess(b, 'r20c/?' + q, 3600); ok('still works: ' + q, not getattr(S, 'errs', getattr(S, 'errors', []))); S.close()


def rate(b):
    """on a real server (http://localhost:8765) and real time: the phone, then the Mac"""
    B = 'http://localhost:8765'; RJ = json.loads((ROOT / 'r20c' / 'rate.json').read_text()); N = len(RJ['items']); errs = []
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
        if it['kind'] == 'keep':
            p.goto(B + it['url'] + '&rate=%d' % i); p.wait_for_selector('.pr-bar'); p.wait_for_timeout(1500); ok('phone: %s has Keep and Cut under the live piece' % it['id'], 'Keep' in p.inner_text('body') and 'Cut' in p.inner_text('body')); continue
        for q in [it['url']] + [s['url'] for s in it.get('states', [])]:
            p.goto(B + q + '&rate=%d' % i); p.wait_for_selector('#prpill'); p.wait_for_timeout(1200); p.click('#prpill'); p.wait_for_timeout(400)
            v = p.evaluate("(function(){var s=document.querySelector('.pr-sheet'),r=s.getBoundingClientRect(),b=s.querySelector('.pr-sb');return [r.top>=0&&Math.round(r.bottom)<=innerHeight,b.scrollHeight-b.clientHeight,document.querySelector('.pr-bar__r').scrollWidth<=innerWidth]})()")
            ok('phone: %s sheet fits, one row of controls (%s)' % (it['id'], q[-24:]), v[0] and v[1] <= 1 and v[2], v)
    p.goto(B + RJ['items'][0]['url'] + '&rate=0'); p.wait_for_selector('#prpill'); p.wait_for_timeout(2500); p.click('.pr-opt__b[data-opt="2"]'); p.wait_for_timeout(1500); ok('phone: option 2 swaps in place', p.evaluate("ROUND_RATE.current('YOU')+document.querySelectorAll('#cacct').length") == '21')
    p.click('#prpill'); p.wait_for_timeout(400); p.click('[data-yn=yes]'); p.click('[data-n="8"]'); p.fill('#prnote', 'the “water” 💧 & more'); p.click('[data-nav=next]'); p.wait_for_timeout(1500); p.goto(B + '/rate/?end=1'); p.wait_for_selector('.pr-ta', state='attached')
    ok('phone: the text he pastes', p.evaluate("document.querySelector('.pr-ta').value") == 'YOU 2 yes 8 "the “water” 💧 & more"', p.evaluate("document.querySelector('.pr-ta').value"))
    p.click('[data-move]'); p.wait_for_selector('.pr-dlg[open]'); link = p.evaluate('PR_MOVE'); ok('the link keeps the answers in its hash', '#from=20c.' in link and link.index('#') < link.index('from'), link)
    for W, H in ((1440, 900), (1280, 720), (900, 700)):
        c2 = b.new_context(viewport=dict(width=W, height=H)); m = pg(c2); m.goto(link); m.wait_for_selector('.dk-row'); m.wait_for_timeout(3500); T = '%dx%d: ' % (W, H)
        ok(T + 'the answers came over', 'YOU' in m.evaluate("localStorage.getItem('pool-rate:20c')") and '1 answer came over' in m.inner_text('.dk-foot') and '#' not in m.url)
        v = m.evaluate("(function(){var a=document.getElementById('dkphone').getBoundingClientRect(),b=document.getElementById('dkpanel').getBoundingClientRect(),c=document.querySelector('.dk-rail').getBoundingClientRect(),y=document.querySelector('.dk-body');return [c.right<=a.left+1,a.right<=b.left+1,a.top>=0&&a.bottom<=innerHeight,y.scrollHeight-y.clientHeight,document.documentElement.scrollWidth<=innerWidth]})()")
        ok(T + 'list, phone and rating side by side, nothing over the phone, nothing scrolls', v[0] and v[1] and v[2] and v[3] <= 1 and v[4], v)
        fit = []
        for i in range(N): m.evaluate('PR_DESK.go(%d)' % i); m.wait_for_timeout(500); fit.append(m.evaluate("(function(){var y=document.querySelector('.dk-body');return y.scrollHeight-y.clientHeight})()"))
        ok(T + 'every item fits its place', max(fit) <= 1, fit)
        if W == 1440:
            m.evaluate('PR_DESK.go(0)'); m.wait_for_timeout(3500); f = [x for x in m.frames if 'r20c' in x.url][0]; bx = m.locator('#dkphone').bounding_box(); k = bx['width'] / 410; ok(T + 'the pick shows both options live, side by side, neither chosen for him', m.locator('.dk-phone:visible').count() == 2 and sorted(x.evaluate("ROUND_RATE.current('YOU')") for x in m.frames if 'r20c' in x.url) == ['1', '2']); X = bx['x'] + (10 + 195) * k; Y = bx['y'] + (10 + 600) * k; f1 = [x for x in m.frames if 'r20c' in x.url and x.evaluate("ROUND_RATE.current('YOU')") == '1'][0]; f1.click('.c-gear'); m.wait_for_timeout(700); ok(T + 'a click in the phone works', not f1.evaluate("document.getElementById('s-cset').hidden"))
            m.mouse.move(bx['x'] + bx['width'] - 20, Y - 40); m.wait_for_timeout(700); g = f.evaluate('R12.kit.T.g'); m.mouse.move(bx['x'] + bx['width'] + 60, 20); m.wait_for_timeout(1500); ok(T + 'the pointer tilts the water, and it levels when it leaves', g > .1 and abs(f.evaluate('R12.kit.T.g')) < .01, [g, f.evaluate('R12.kit.T.g')])
            m.evaluate('PR_DESK.go(1)'); m.wait_for_timeout(900); m.keyboard.press('n'); m.keyboard.press('0'); m.click('#dknote'); m.keyboard.type('y 5 n'); st = m.evaluate("PR_DESK.st.a.SETTINGS"); ok(T + 'the keys score, and are only letters in the note', st['yn'] == 'no' and st['n'] == 10 and st['note'] == 'y 5 n', st)
            m.click('.dk-q'); m.keyboard.press('ArrowRight'); ok(T + '→ moves on', m.evaluate('PR_DESK.state().i') == 2)
            m.wait_for_timeout(2500); f = [x for x in m.frames if 'r20c' in x.url][0]; f.click('#s-cdel h1'); m.keyboard.press('7'); ok(T + 'the keys work after a click in the phone', m.evaluate("(PR_DESK.st.a.DELETE||{}).n") == 7)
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
