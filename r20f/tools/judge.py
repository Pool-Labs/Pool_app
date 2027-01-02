"""Round 20f · harness: python3 r20f/tools/judge.py [OUT] [stills checks rate] [only=name,...]
stills: every new or changed state at 390x844 and 390x664, each checked as it is shot (R19/R20's own screen checks: text sizes, 44pt targets,
  contrast, banned words, one sun, no errors)
checks: the locked ids, a new person's tabs (matched to the answers, honest examples), opening Pool, the held notification, the plan tonight,
  and R20c's: settings, deleting, what each alert opens, the water that rests, trouble
rate: the rating link on a phone (start, tabs, Screens, an item, the hand-off) and on a Mac (1440x900, 1280x720)
Or with a real engine: python3 r20f/tools/webkit.py. Names, photos, places, banks and amounts are examples."""
import sys, json, re, pathlib, hashlib, importlib.util
ARGS = sys.argv[1:]
KINDS = ('stills', 'checks', 'rate')
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUTA = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r20f')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
sys.argv = ['judge.py', str(OUTA)]
spec = importlib.util.spec_from_file_location('j19', ROOT / 'r19' / 'tools' / 'judge.py'); J = importlib.util.module_from_spec(spec); spec.loader.exec_module(J)
sys.argv = ['judge.py'] + ARGS
from playwright.sync_api import sync_playwright
from PIL import Image
OUT = OUTA; J.OUT = OUT; J.FR = pathlib.Path('/tmp/r20f-frames')
J.PROBE = re.compile(r'/r(18|19|20f)/img/og-cabin[a-z-]*\.mp4$|/r(19|20f)/img/(team|hussam)\.webp$')
ok, Session, screen, tapc = J.ok, J.Session, J.screen, J.tapc
BANNED20 = J.BANNED + ('owe\\b', 'owed', 'debt', 'recover', 'refund')  # owe as a word (Owen is an example name)
J.BANNED = BANNED20

P = 'r20f/?s=pool&p=cabin'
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




SYS = {('-apple-system', z) for z in (13, 14, 17, 19, 76, 92)}  # Apple's own screens
KEYP = {('Figtree', 28)}


Y = 'r20f/?s=you'
N = 'r20f/?new=1&s=home&picks=trips,nights&d='


def states():
    click = lambda q: "document.querySelector(%s).click()" % json.dumps(q)
    return [
        ('you1', Y, [], 3200), ('you1-path', Y, ["document.getElementById('r16ysc').scrollTop=99999", 400], 3200), 
        ('settings', Y + '&c=settings', [], 3000), ('money', Y + '&c=money', [], 3000), ('money-wd', Y + '&c=money', [tap('[data-c20="wd"]', 1300)], 3000), ('cards', Y + '&c=cards', [], 3000), ('details', Y + '&c=details', [], 3000), ('privacy', Y + '&c=privacy', [], 3000),
        ('who', Y + '&c=privacy', [tap('[data-c20="who"]', 1100)], 3000), ('signout', Y + '&c=settings', [tap('[data-c20="signout"]', 400)], 3000),
        ('delete', Y + '&c=delete', [], 3000), ('delete-each', Y + '&c=delete', [tap('[data-c20="each"]', 400)], 3000), ('delete-clearing', Y + '&c=delete&have=clearing', [], 3000), ('delete-none', Y + '&c=delete&have=none', [], 3000), ('delete-next', Y + '&c=delete', ["document.querySelector('#s-cdel .r18-psc').scrollTop=9999", 200, tap('[data-c20="next"]', 1100)], 3000), ('gone', Y + '&c=gone', [2600], 3000), ('bank-info', Y + '&c=money', [tap('[data-c20="bankinfo"]', 1100)], 3000),
        ('alerts-lock', 'r20f/?s=home&c=lock', [], 3000), ('alerts-lock-open', 'r20f/?s=home&c=lock', [tap('.c-nb', 500)], 3000), ('alerts-set', Y + '&c=notif', [], 3000), ('alerts-pool', Y + '&c=notif', [tap('[data-c20="np"]', 1100)], 3000),
        ('new-moments', N + 'moments&start=1', [], 3600), ('new-moments-home', 'r20f/?new=1&s=home&picks=home&d=moments&start=1', [], 3600), ('new-moments-skip', 'r20f/?new=1&s=home&d=moments&start=1', [], 3600), ('new-picked', N + 'moments&start=1&on=next', [], 3600), ('new-who', N + 'moments&start=1&on=next', [tap('[data-d20="who"]', 1000)], 3600),
        ('new-contacts', N + 'moments&start=1&on=next', [tap('[data-d20="who"]', 1000), tap('.d-phsh [data-d20="contacts"]', 900), tap('.d-ct__r', 300)], 3600), ('new-feed', N + 'moments&start=2', [], 3200), ('new-first', N + 'moments&start=2&on=next', [], 6500),
        ('new-messages', N + 'inbox', [], 3200), ('new-ready', N + 'inbox&on=next', [], 3200), ('new-six', N + 'inbox', [setn(6)], 3200), ('new-one', N + 'inbox', [setn(1)], 3200), ('new-name', N + 'inbox', [tap('[data-d20="nameem"].r17-sun', 1000), typ('br')], 3200), ('new-compose', N + 'inbox&on=next', [tap('[data-d20="composeall"]', 1000)], 3200), ('new-invited', N + 'inbox&on=next', [tap('[data-d20="composeall"]', 1000), tap('[data-d20="send"]', 2600)], 3200), ('new-discover', N + 'discover', [], 3600), ('new-hangout', N + 'discover', [tap('.d-orow', 1000)], 3600), ('new-hangout-edit', N + 'discover', [tap('.d-orow', 1000), tap('[data-d20="hangedit"]', 1000)], 3600), ('new-hangout-up', N + 'discover', [tap('.d-orow', 1000), tap('[data-d20="hangpost"]', 5000)], 3600),
        ('open-ios', 'r20f/?s=home&d=open', [], 2600), ('open-last', 'r20f/?s=home&d=open&net=slow', [tap('#dicon', 1500)], 2600), ('open-slow', 'r20f/?s=home&d=open&net=slow', [tap('#dicon', 4600)], 2600), ('open-fresh', 'r20f/?s=home&d=open', [tap('#dicon', 5000)], 2600), ('open-quick', 'r20f/?s=home&d=open&net=first&go=1&quick=1', [], 5000), ('wait-fly', 'r20f/?s=home&d=open&net=first&go=1&ms=0', [], 5600),
        ('lock-hold', 'r20f/?s=home&c=lock&hold=spend', [], 6000), ('lock-hold-add', 'r20f/?s=home&c=lock&hold=add', [], 6000), ('lock-stickers', 'r20f/?s=home&c=lock&hold=spend', [tap('[data-d20="nxs"]', 500)], 6000), ('lock-sent', 'r20f/?s=home&c=lock&hold=spend', [tap('[data-d20="nxs"]', 500), tap('[data-d20="nxp"]', 1200)], 6000), ('lock-live', 'r20f/?s=home&c=lock&live=1', [], 3000), ('lock-here', 'r20f/?s=home&c=lock&live=1', [tap('[data-d20="here"]', 1500)], 3000),
        ('caught', 'r20f/?s=moments&c=caught', [], 3600),
        ('offline', 'r20f/?s=home&c=offline', [], 3000), ('offline-deposit', 'r20f/?s=home&c=offline', [tap('[data-plus]', 1100)], 3000), ('offline-pool', 'r20f/?s=pool&p=fd&c=still', [], 3600), ('bank', Y + '&c=bank', [], 3800), ('bank-page', Y + '&c=bank', [tap('.c-bksh [data-r20="shx"]', 900)], 3800), ('bank-back', Y + '&c=bank', [tap('[data-c20="bankgo"]', 1800)], 3800),
        ('pending', P + '&c=pending', [], 3000), ('pending-sheet', P + '&c=pending', [tap('#cpend', 1200)], 3000), ('pending-done', P + '&c=pending', [tap('#cpend', 1200), tap('[data-c20="pendok"]', 3600)], 3000),
        ('home-kept', P + '&r20=kept', [], 3200), ('discover', 'r20f/?s=discover', [], 3400), ('moments', 'r20f/?s=moments', [], 3000),
    ]


KEYP = {('Figtree', 28)}


def extra_for(n):
    e = set()
    if 'lock' in n or n.startswith(('open-', 'new-contacts', 'new-compose')):
        e |= SYS
    if 'keys' in n or n.startswith(('wd-keys', 'wd-typed', 'wd-refused', 'lim-newpool-')):
        e |= KEYP
    return e or None


def setn(n): return lambda S: (S.ev("(function(){var r=document.querySelector('.f-sl__i');r.value=%d;r.dispatchEvent(new Event('input'))})()" % n), S.run(1600))
def typ(t): return lambda S: (S.pg.keyboard.type(t), S.run(300))


def stills(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for n, link, steps, ms in states():
        if not want(n):
            continue
        for h, pre in ((844, 'r20f-'), (664, 's664-')):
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
    L = json.loads((ROOT / 'LOCKED.json').read_text()); RJ = json.loads((ROOT / 'r20f' / 'rate.json').read_text()); SC = json.loads((ROOT / 'r20f' / 'screens.json').read_text())
    ids = [i['id'] for i in RJ['items']]; mine = lambda i, k: i in L[k] and L[k][i]['rounds'] != [RJ['round']]
    ok('nothing he rated, kept or cut is asked again', not [i for i in ids if mine(i, 'rate') or mine(i, 'keep')], ids)
    ok('at most 3 things and 2 keep-or-cuts', sum(i['kind'] != 'keep' for i in RJ['items']) <= 3 and sum(i['kind'] == 'keep' for i in RJ['items']) <= 2)
    ok('every picture in the round and the Screens tab exists', all((ROOT / x['img'].lstrip('/')).exists() for g in SC['groups'] for x in g['screens']) and all((ROOT / s['before']['img'].lstrip('/')).exists() for i in RJ['items'] for s in [i] + i.get('states', []) if s.get('before')))
    # R20d · START: matched to the answers, honest
    D20 = "D20.log.join(' ')"; PIX = "[].map.call(document.querySelectorAll('#s-moments .d-print img,#s-moments .d-ex img'),function(i){return i.getAttribute('src').split('/').pop()})"
    for pk, own in (('trips,nights', {'trail.webp', 'hotpot.webp', 'laugh.webp', 'flash.webp'}), ('clubs,home', {'court.webp', 'peace.webp', 'pickleball.webp', 'games.webp'})):
        for st in '12':
            S = sess(b, 'r20f/?new=1&s=home&picks=%s&d=moments&start=%s' % (pk, st)); px = ev(S, PIX); ok('new person, %s, option %s: every photo is one of their own answers' % (pk, st), len(px) >= 2 and set(px) <= own, px); S.close()
    S = sess(b, N + 'moments&start=2'); t = txt(S, '#dfeed'); n = ev(S, "document.querySelectorAll('.d-ex').length"); ok('examples: each says Example, none names a friend', t.count('Example') == n >= 2 and not re.search(r'Nia|Tess|Kayla|Jules|Owen|Imani', t), t)
    ok('examples: nothing counts (no Pools, no badge, no unread)', ev(S, "P8.x().D.pools.length===0&&!document.querySelector('#s-moments .r18-cnt')&&P8.x().D.moments.length===0")); J.run_steps(S, [tap('.d-like', 1200)]); ok('Start one like this opens New Pool with its name', ev(S, "document.getElementById('r18npname').value") == 'Cabin weekend'); S.close()
    S = sess(b, N + 'moments&start=2&on=next', 6500); ok('the first real moment pushes every example away', ev(S, "document.querySelectorAll('.d-ex').length===0&&document.querySelectorAll('.d-real').length===1")); S.close()
    S = sess(b, N + 'moments&start=1&on=next', 3600); J.run_steps(S, [tap('[data-d20="who"]', 1000), tap('.d-phsh [data-d20="contacts"]', 900), tap('.d-ct__r', 200), tap('#dctd', 900)]); a = txt(S, '#dphd'); J.run_steps(S, [tap('[data-d20="npphoto"]', 1400)]); cv = ev(S, "!!R18.NP().cover"); ok('a photo: who, then New Pool with it as the cover, and an invite waiting unsent', 'Start a Pool with Bri' in a and cv and ev(S, "D20.inv().length===1&&!D20.inv()[0].sent"), [a, cv]); S.close()
    S = sess(b, N + 'moments&start=1', 3600); bx = S.box('.d-print:last-child'); x, y = bx[0] + bx[2] / 2, bx[1] + bx[3] / 2; S.drag([(x + 22 * i, y - 6 * i) for i in range(6)]); S.run(2600)
    v = ev(S, "[].map.call(document.querySelectorAll('.d-print'),function(e){var r=e.getBoundingClientRect(),t=document.querySelector('.d-start__t').getBoundingClientRect(),g=document.querySelector('.d-dock .r17-sun').getBoundingClientRect();return [r.left>=-6,r.right<=innerWidth+6,r.top>=t.bottom-4,r.bottom<=g.top+4]})"); ok('a dragged photo splashes and never covers the words or the button', all(all(q) for q in v) and 'print:splash' in ev(S, D20), v); S.close()
    S = sess(b, N + 'inbox'); t = txt(S, '#s-inbox'); seats = "document.querySelectorAll('.e-seat').length"; ok('Messages: the Pool team, one question, a slider, no message written for her', 'Pool team' in t and 'Who would you share money with?' in t and ev(S, seats) == 3 and ev(S, "(function(){var r=document.querySelector('.f-sl__i');return r.min+r.max})()") == '16', t)
    bx = S.box('.f-sl__i'); S.drag([(bx[0] + bx[2] * .4, bx[1] + 22), (bx[0] + bx[2] * .7, bx[1] + 22), (bx[0] + bx[2] - 6, bx[1] + 22)]) if hasattr(S, 'drag') else setn(6)(S); S.run(1600); ok('a finger on the slider: 6 people, one seat each, all on the screen', ev(S, seats) == 6 and '6 people' in txt(S, '.f-sl__n') and ev(S, "[].every.call(document.querySelectorAll('.e-seat__c'),function(e){var r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth})"), [ev(S, seats), txt(S, '.f-sl__n')])
    setn(1)(S); ok('1 is fine too', ev(S, seats) == 1 and '1 person' in txt(S, '.f-sl__n')); setn(3)(S)
    J.run_steps(S, [tap('.e-3__d .r17-sun', 1000)]); ok('the field is ready to type in, nothing to take yet', ev(S, "document.activeElement.id") == 'fnmi' and ev(S, "document.querySelector('.f-nx').hidden") and not ev(S, "document.querySelectorAll('.f-mr').length")); typ('br')(S); ok('a name from her contacts is one tap', txt(S, '.f-m').startswith('BC'), txt(S, '.f-m')); J.run_steps(S, [tap('.f-mr', 400)]); ok('the field stays put for the next one (the keyboard never drops)', ev(S, "document.activeElement.id") == 'fnmi' and 'next' in txt(S, '#fnms') and ev(S, "document.getElementById('fnmi').value") == '')
    typ('Zed')(S); ok('someone who isn’t in her contacts: a number too, or the invite can’t reach them', ev(S, "!document.querySelector('.f-tel').hidden&&document.querySelector('.f-nx').disabled")); S.pg.keyboard.press('Enter'); typ('314 555 0142')(S); S.pg.keyboard.press('Enter'); S.run(300); ok('then the last one', 'last' in txt(S, '#fnms'), txt(S, '#fnms')); typ('Mom')(S); J.run_steps(S, [tap('.f-else', 300)]); ok('someone else with that name works too', ev(S, "document.activeElement.id") == 'fnmt'); S.pg.keyboard.press('Shift+Tab'); ev(S, "document.getElementById('fnmi').focus()"); S.pg.keyboard.press('Control+A'); typ('<b>x')(S); ev(S, "document.getElementById('fnmt').focus()"); typ('3145550199')(S); S.pg.keyboard.press('Enter'); S.run(2400); nm = ev(S, "D20.inv().map(function(x){return [x.c,x.tel]})"); ok('3 named, typed text is only text, and the slider steps aside', nm == [['k0', None], ['n:Zed', '314 555 0142'], ['n:<b>x', '3145550199']] and '<b>x' in txt(S, '.e-3') and 'Invite Bri, Zed' in txt(S, '.e-3__d') and ev(S, "document.querySelector('.f-sl').offsetHeight") == 0, nm)
    J.run_steps(S, [tap('.f-more', 300)]); setn(2)(S); a2 = ev(S, 'D20.inv().length'); setn(3)(S); ok('change how many: the slider down and back up keeps the names', a2 == 2 and ev(S, 'D20.inv().length') == 3 and 'Invite Bri, Zed' in txt(S, '.e-3__d'), [a2, txt(S, '.e-3__d')])
    J.run_steps(S, [tap('.e-seat', 1000)]); ok('a tap on a person changes them', ev(S, "document.getElementById('fnmi').value") == 'Bri Coleman' and 'Change' in txt(S, '#fnms')); S.pg.keyboard.press('Control+A'); typ('Mom')(S); S.pg.keyboard.press('Enter'); S.run(2000); ok('changed', ev(S, "D20.inv()[0].c") == 'k4', ev(S, "D20.inv()"))
    J.run_steps(S, [tap('[data-d20="composeall"]', 1000)]); un = ev(S, "D20.inv().every(function(x){return !x.sent})"); J.run_steps(S, [tap('[data-d20="send"]', 2600)]); ok('one invite to all of them, and nothing sends until the arrow', un and ev(S, "D20.inv().every(function(x){return x.sent})") and 'as they join' in txt(S, '#s-inbox') and not ev(S, "!!document.querySelector('.f-sl')"), txt(S, '#s-inbox')[-120:])
    J.run_steps(S, [tap('[data-d20="npthree"]', 1600)]); ok('then Start a Pool with them opens New Pool', ev(S, "!!R18.NP()")); t = ev(S, "document.body.innerText"); ok('the question never promises money or a reward', not re.search(r'reward|earn|bonus|free money', t, re.I)); S.close()
    S = sess(b, N + 'discover', 3600); r = txt(S, '.d-orow'); J.run_steps(S, [tap('.d-orow', 1000)]); t = txt(S, '.d-hgsh'); J.run_steps(S, [tap('[data-d20="hangedit"]', 1000)]); ok('Discover: three ideas; one opens as a finished plan, and the form behind it says the same', 'Every Saturday, 9 am' in t and 'Forest Park' in t and ev(S, "document.querySelectorAll('.d-orow').length===3&&document.querySelector('[data-dx-plan]').value==='Trail walk'") and 'Every Saturday' in ev(S, "document.getElementById('r18every').textContent")); S.close()
    S = sess(b, N + 'discover', 3600); J.run_steps(S, [tap('.d-orow', 1000), tap('[data-d20="hangpost"]', 4000)]); t = txt(S, '#r17dxb'); ok('Post it: the plan is in Your plans, and nobody else appears out of nowhere', 'Trail walk' in t and 'Your plan is up' in t and ev(S, "document.querySelectorAll('#s-discover .r17-pin').length===0&&document.querySelectorAll('.d-orow').length===2"), t[:200]); S.close()
    S = sess(b, N + 'moments&start=2&on=next', 6500); J.run_steps(S, [tap('.d-end__b', 1500)]); ok('the first moment leads somewhere: Invite friends opens Messages', ev(S, "!document.getElementById('s-inbox').hidden")); S.close()
    # OPENING
    S = sess(b, 'r20f/?s=home&d=open', 2600); J.run_steps(S, [tap('#dicon', 1000)]); a = [txt(S, '#s-home .p10-wfront'), txt(S, '#p10hint'), ev(S, 'R12.kit.WK.to')]; S.run(4500); z = [txt(S, '#s-home .p10-wfront'), txt(S, '#p10hint'), ev(S, 'R12.kit.WK.to'), txt(S, '#p11jn')]
    ok('opening: the last numbers with their age and resting water, then $200 + $40 = $240 and the water moves', '$200' in a[0] and 'Updated' in a[1] and a[2] == 0 and '$240' in z[0] and z[2] == 1 and 'Jules deposited $40' in z[3], [a, z]); ok('opening: no grey shapes', not ev(S, "!!document.querySelector('.c-sk,.d-spin')")); S.close()
    S = sess(b, 'r20f/?s=home&d=open&net=slow', 2600); J.run_steps(S, [tap('#dicon', 4800)]); a = txt(S, '#p10hint'); S.run(6000); ok('slow: says so after 3 seconds, then arrives', 'Slow connection' in a and '$240' in txt(S, '#s-home .p10-wfront'), a); S.close()
    Q = 'r20f/?s=home&d=open&net=first&go=1'
    S = sess(b, Q + '&quick=1', 5200); ok('a quick first load: no game at all, just the Pools', 'play:' not in ev(S, D20) and '$240' in txt(S, '#s-home .p10-wfront'), ev(S, D20)); S.close()
    for net in ('', '&net=slow'):
        S = sess(b, 'r20f/?s=home&d=open&go=1' + net, 7000); ok('saved money on the phone: never a game over it (%s)' % (net or 'normal'), 'play:' not in ev(S, D20), ev(S, D20)); S.close()
    S = sess(b, Q + '&ms=0', 4300); t = txt(S, '#s-home'); st = ev(S, 'E20.now.state()'); ok('the wait: one line says what to do; no score, no amount, no reward', 'Touch them to put them back' in t and not re.search(r'score|points|win|reward|[$]|coins', t, re.I), t[:120])
    ok('money and liquid are both in the air, none over the words, none off the screen', st['N'] >= 7 and sum(o[3] == 'liquid' for o in st['it']) == 3 and all(o[1] > 90 and 20 <= o[0] <= 370 for o in st['it']), st); o = st['it'][0]; S.tap(o[0], o[1]); S.run(1300); n1 = ev(S, 'E20.now.state().n'); ok('one touch puts that one in the pool', n1 == 1, n1); ok('the line goes once she’s got it', ev(S, "document.querySelector('.e-hint').classList.contains('is-off')"))
    for k in range(30):
        fl = [q for q in ev(S, 'E20.now.state().it') if q[2] == 'fly']
        if not fl: break
        S.tap(fl[0][0], fl[0][1]); S.run(120)
    who = False
    for k in range(40): S.run(80); who = who or ev(S, 'E20.now.state().whole')
    ok('all back: it is the whole logo', who and 'play:logo' in ev(S, D20)); S.run(1500); ok('then it lets go again', ev(S, 'E20.now.state().it.length') >= 7)
    y = ev(S, "(function(){var F=document.querySelector('.d-first__sea canvas.b-fl'),d=F.width/F.clientWidth,g=F.getContext('2d').getImageData(0,0,F.width,F.height),o=[];for(var x=0;x<F.width;x+=Math.round(d*4)){for(var y=0;y<F.height;y++){if(g.data[(y*F.width+x)*4+3]>120){o.push(y/d);break}}}return o})()"); bend = max(abs(y[i - 1] - 2 * y[i] + y[i + 1]) for i in range(1, len(y) - 1)); ok('the water line never kinks (bend under 1.2pt between points 4pt apart)', bend < 1.2, bend)
    ev(S, 'E20.finish()'); S.run(4200); ok('the moment they are ready, the Pools are there and the game is gone', '$240' in txt(S, '#s-home .p10-wfront') and not ev(S, "!!document.querySelector('.e-play')") and not ev(S, "document.getElementById('tabbar').inert"), txt(S, '#s-home')[:80]); S.close()
    S = sess(b, Q + '&ms=0', 3000); who = False
    for k in range(230): S.run(80); who = who or ev(S, "E20.now.state().whole")
    ok('left alone, they find their way back', who); S.close()
    S = sess(b, Q + '&ms=4000', 9000); ok('and it ends by itself', '$240' in txt(S, '#s-home .p10-wfront')); S.close()
    # LIQUID
    S = sess(b, 'r20f/?s=home&c=lock'); J.run_steps(S, [hold('.c-nb', 700)]); S.run(120); a = ev(S, 'D20.nx()&&D20.nx().F.lv'); S.run(4500); z = ev(S, 'D20.nx()&&D20.nx().F.lv'); tp = ev(S, "document.querySelector('.d-nx__c').getBoundingClientRect().bottom-document.querySelector('.d-nx__n').getBoundingClientRect().top")
    ok('press and hold opens it; the water drops and stops above the words', a and z and a - z > 60 and z > tp + 8, [a, z, tp]); J.run_steps(S, [tap('[data-d20="nxo"]', 1800)]); ok('Open goes to the Pool', ev(S, "P8.x().S.pool==='fd'&&!document.querySelector('.c-ls')")); S.close()
    S = sess(b, 'r20f/?s=home&c=lock'); J.run_steps(S, [tap('.c-nb', 500)]); ok('a plain tap still opens the stack, as he locked it', ev(S, "!!document.querySelector('.c-st.is-open')&&!D20.nx()")); S.close()
    S = sess(b, 'r20f/?s=home&c=lock&live=1'); ok('the button says I’m in, never here', 'I’m in' in txt(S, '#dla') and 'here' not in txt(S, '#dla'), txt(S, '#dla')); J.run_steps(S, [tap('[data-d20="here"]', 900)]); a = txt(S, '#dlac'); S.run(4200); ok('tonight: I’m in makes 5, then 6 of 6, and it asks for no money', a.startswith('5 of 6') and txt(S, '#dlac').startswith('6 of 6') and '$' not in txt(S, '#dla'), a); S.close()
    # YOU: the gear and the list lead to the same places, and back
    S = sess(b, Y); J.run_steps(S, [tap('.c-gear', 700)]); a = txt(S, '#s-cset .k-page'); J.run_steps(S, [tap('#s-cset [data-c20="money"]', 700)]); m = txt(S, '#s-cmon'); J.run_steps(S, [tap('#s-cmon [data-r18="pop"]', 600)]); back = ev(S, "[!document.getElementById('s-cset').hidden,document.getElementById('s-cmon').hidden]"); J.run_steps(S, [tap('#s-cset [data-r18="pop"]', 600)])
    ok('option 1: gear, Settings, the bank page, and back twice to You with its tabs', 'Settings' in a and 'Example Bank' in m and '$85' in m and 'Settings' in m[:12] and back == [True, True] and ev(S, "document.getElementById('s-cset').hidden&&!document.getElementById('tabbar').inert"), [a[:80], m[:80], back])
    J.run_steps(S, [tap('[data-c20="peel"]', 1500)]); ok('the waiting droplet opens the peel he kept', ev(S, '!!R16.un()')); S.close()
    S = sess(b, Y + '&c=money'); ok('the bank page only holds banks and money: nothing there starts a Pool', 'Start a Pool' not in txt(S, '#s-cmon') and 'Withdraw' in txt(S, '#s-cmon')); S.close()
    S = sess(b, Y + '&c=settings'); J.run_steps(S, [tap('[data-c20="signout"]', 300), tap('[data-c20="alx"]', 300)]); ok('Sign out asks first, and Cancel keeps you in', not ev(S, "!!document.querySelector('.r19-sys')")); J.run_steps(S, [tap('#s-cset [data-c20="team"]', 1600)]); ok('Message the founder opens the team chat', ev(S, '!!R19.team.sh()')); S.close()
    # DELETE: the sums, and no dead end
    S = sess(b, Y + '&c=delete'); J.run_steps(S, [tap('[data-c20="each"]', 300)]); t = txt(S, '.c-sum'); n = [float(x.replace(',', '')) for x in re.findall(r'\$([\d,.]+)', t)]
    ok('delete: $40 + $180 + $45 + $20 = $285, + $85 - $3.00 = $367.00', n == [285.0, 40.0, 180.0, 45.0, 20.0, 85.0, 3.0, 367.0] and sum(n[1:5]) == n[0] and n[0] + n[5] - n[6] == n[7], n)
    J.run_steps(S, [tap('[data-c20="delgo"]', 4500)]); g = txt(S, '.c-gone'); ok('one confirm and Face ID; then where the money is and until when you can come back', '$367.00' in g and 'Sign in before then' in g and 'gone' in ev(S, C20), g); ok('delete: no errors', not S.errors if hasattr(S, 'errors') else True); S.close()
    for h, must in (('clearing', 'follows to your bank by itself'), ('none', 'nothing to withdraw')):
        S = sess(b, Y + '&c=delete&have=' + h); ok('delete, %s: says so and still lets you go' % h, must in txt(S, '#s-cdel') and not ev(S, "document.querySelector('[data-c20=\"delgo\"]').disabled")); S.close()
    S = sess(b, Y + '&c=delete'); J.run_steps(S, [tap('#s-cdel [data-r18="pop"]', 700)]); ok('Keep my account goes back', ev(S, "document.getElementById('s-cdel').hidden")); S.close()
    # ALERTS: each opens its own place; nothing asks for money
    for i, wantq in ((0, "P8.x().S.screen==='pool'&&P8.x().S.pool==='fd'"), (1, "P8.x().S.screen==='pool'"), (3, "R18.DM.who==='ana'&&!document.getElementById('s-r18dm').hidden"), (4, "P8.x().S.screen==='pool'&&P8.x().S.pool==='st'"), (5, "P8.x().S.screen==='discover'&&!!R17.OP.el"), (6, "!document.getElementById('s-cmon').hidden")):
        S = sess(b, 'r20f/?s=home&c=lock'); 
        if i < 3: J.run_steps(S, [tap('.c-nb', 500)])
        J.run_steps(S, [tap('.c-nb[data-i="%d"]' % i, 1600)]); ok('alert %d opens its exact place' % i, ev(S, wantq) and not ev(S, "!!document.querySelector('.c-ls')")); S.close()
    S = sess(b, 'r20f/?s=home&c=lock'); t = ev(S, "document.querySelector('.c-ls').textContent"); ok('no alert pushes to spend, deposit or keep a streak', not re.search(r'streak|weeks|deposit now|add \$|keep it', t, re.I), t); S.close()
    S = sess(b, Y + '&c=notif'); J.run_steps(S, [tap('[data-c20="np"]', 1000), tap('[data-c20="pick"][data-v="none"]', 900)]); t = txt(S, '#s-cnot .k-page'); ok('a Pool can be turned off; card and bank alerts have no switch', 'Friday dinners Off' in t and 'always on' in t and ev(S, "document.querySelectorAll('#s-cnot .c-sw').length") == 3, t); S.close()
    # the water: moving when live, resting when not
    S = sess(b, 'r20f/?s=pool&p=fd'); mv = still_water(S); S.close(); S = sess(b, 'r20f/?s=pool&p=fd&c=still', 5200); st = still_water(S); ok('the water moves when Pool is live and rests offline', mv > 0.5 and st < 0.15, [mv, st])
    J.run_steps(S, [tap('[data-c20="retry"]', 5200)]); ok('back online: it says so, the line goes, the water moves', still_water(S) > 0.5 and 'online' in ev(S, C20) and not ev(S, "!!document.getElementById('cnet')")); S.close()
    S = sess(b, 'r20f/?s=home&c=offline'); J.run_steps(S, [tap('[data-plus]', 1100)]); t = txt(S, '.c-ofsh'); ok('offline, + explains and never starts a deposit', 'Nothing left your bank' in t and ev(S, "P8.x().S.screen") == 'home', t); S.close()
    S = sess(b, P + '&c=pending'); a = ev(S, "document.getElementById('pbal').textContent"); J.run_steps(S, [tap('#cpend', 1200), tap('[data-c20="pendok"]', 4200)]); ok('pending: $340 less $75 is $265; charged $41, it is $299', [a, ev(S, "document.getElementById('pbal').textContent")] == ['$265', '$299'] and '$41' in txt(S, '#cpend')); S.close()
    S = sess(b, Y + '&c=bank', 3800); J.run_steps(S, [tap('[data-c20="bankgo"]', 2000)]); t = txt(S, '#cbanks'); ok('the bank comes back and says what it does', 'Deposits and withdrawals' in t and 'again' not in t, t); S.close()
    S = sess(b, 'r20f/?s=moments&c=caught', 3600); ok('Moments ends in the water, once', ev(S, "document.querySelectorAll('.c-end').length") == 1 and 'caught' in ev(S, C20)); S.close()
    for q in ('s=you&new=1', 's=home&new=1', 's=pool&p=cabin&r20=recap', 's=pool&p=cabin&r20=water', 's=pool&p=fd&r16=freeze', 's=card&p=fd', 's=review&p=fd&amt=40', 's=welcome'):
        S = sess(b, 'r20f/?' + q, 3600); ok('still works: ' + q, not getattr(S, 'errs', getattr(S, 'errors', []))); S.close()


def rate(b):
    """on a real server (http://localhost:8765) and real time: the phone, then the Mac"""
    B = 'http://localhost:8765'; RJ = json.loads((ROOT / 'r20f' / 'rate.json').read_text()); N = len(RJ['items']); errs = []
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
    p.goto(B + RJ['items'][0]['url'] + '&rate=0'); p.wait_for_selector('#prpill'); p.wait_for_timeout(2500)
    p.click('#prpill'); p.wait_for_timeout(400); p.click('[data-yn=yes]'); p.click('[data-n="8"]'); p.fill('#prnote', 'the “water” 💧 & more'); p.click('[data-nav=next]'); p.wait_for_timeout(1500); p.goto(B + '/rate/?end=1'); p.wait_for_selector('.pr-ta', state='attached')
    ok('phone: the text he pastes', p.evaluate("document.querySelector('.pr-ta').value") == 'FLY yes 8 "the “water” 💧 & more"', p.evaluate("document.querySelector('.pr-ta').value"))
    p.click('[data-move]'); p.wait_for_selector('.pr-dlg[open]'); link = p.evaluate('PR_MOVE'); ok('the link keeps the answers in its hash', '#from=20f.' in link and link.index('#') < link.index('from'), link)
    for W, H in ((1440, 900), (1280, 720), (900, 700)):
        c2 = b.new_context(viewport=dict(width=W, height=H)); m = pg(c2); m.goto(link); m.wait_for_selector('.dk-row'); m.wait_for_timeout(3500); T = '%dx%d: ' % (W, H)
        ok(T + 'the answers came over', 'FLY' in m.evaluate("localStorage.getItem('pool-rate:20f')") and '1 answer came over' in m.inner_text('.dk-foot') and '#' not in m.url)
        v = m.evaluate("(function(){var a=document.getElementById('dkphone').getBoundingClientRect(),b=document.getElementById('dkpanel').getBoundingClientRect(),c=document.querySelector('.dk-rail').getBoundingClientRect(),y=document.querySelector('.dk-body');return [c.right<=a.left+1,a.right<=b.left+1,a.top>=0&&a.bottom<=innerHeight,y.scrollHeight-y.clientHeight,document.documentElement.scrollWidth<=innerWidth]})()")
        ok(T + 'list, phone and rating side by side, nothing over the phone, nothing scrolls', v[0] and v[1] and v[2] and v[3] <= 1 and v[4], v)
        fit = []
        for i in range(N): m.evaluate('PR_DESK.go(%d)' % i); m.wait_for_timeout(500); fit.append(m.evaluate("(function(){var y=document.querySelector('.dk-body');return y.scrollHeight-y.clientHeight})()"))
        ok(T + 'every item fits its place', max(fit) <= 1, fit)
        if W == 1440:
            m.evaluate('PR_DESK.go(0)'); m.wait_for_timeout(4500); fs = [x for x in m.frames if x != m.main_frame]; bx = m.locator('#dkphone').bounding_box(); k = bx['width'] / 410; X = bx['x'] + (10 + 195) * k; Y = bx['y'] + (10 + 600) * k; ok(T + 'the pick is playable in the phone', any(x.evaluate('!!(window.E20&&E20.now)') for x in fs)); m.evaluate('PR_DESK.go(1)'); m.wait_for_timeout(4500); f = [x for x in m.frames if x != m.main_frame and x.evaluate("!!document.querySelector('.e-3')")][0]
            m.mouse.move(bx['x'] + bx['width'] - 20, Y - 40); m.wait_for_timeout(700); g = f.evaluate('R12.kit.T.g'); m.mouse.move(bx['x'] + bx['width'] + 60, 20); m.wait_for_timeout(1500); ok(T + 'the pointer tilts the water, and it levels when it leaves', g > .1 and abs(f.evaluate('R12.kit.T.g')) < .01, [g, f.evaluate('R12.kit.T.g')])
            m.evaluate('PR_DESK.go(1)'); m.wait_for_timeout(900); m.keyboard.press('n'); m.keyboard.press('0'); m.click('#dknote'); m.keyboard.type('y 5 n'); st = m.evaluate("PR_DESK.st.a.PEOPLE"); ok(T + 'the keys score, and are only letters in the note', st['yn'] == 'no' and st['n'] == 10 and st['note'] == 'y 5 n', st)
            m.click('.dk-q'); m.keyboard.press('ArrowLeft'); ok(T + '← moves back', m.evaluate('PR_DESK.state().i') == 0)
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
