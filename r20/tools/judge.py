"""Round 20a · money out and money rules, and the rating link: stills, clips, checks. Reuses R19's harness (r19/tools/judge.py: Playwright
Chrome, the routed repo, the paused fake clock stepped 1/24s, the text, target, contrast and word checks) as it is.
usage: python3 r20/tools/judge.py [OUT_DIR] [stills clips checks rate] [only=<name,...>]   (default OUT_DIR /home/claude/judge/r20)
stills: r20-NAME.png (390x844 @2x) and s664-NAME.png (390x664, Safari's visible area with its toolbar) of every state; each is checked as
  it is shot (text 16/14/13, display 26/34, money 20/34; targets 44; every word 4.5:1; banned words, no emoji; one sun; no errors)
clips: ex-NAME.webp (looping, 390 wide) and ex-NAME-strip.png for every state that moves
checks: the money rules, the reasons, the numbers, Freeze or Lock, the locked ids (LOCKED.json), the files the rating link needs
rate: the rating link in Chrome (start, an item, the sheet, a pick, a state, the before, keep or cut, the end screen and its text, resume)
Names, photos, places, banks and amounts are examples."""
import sys, json, re, pathlib, hashlib, importlib.util
ARGS = sys.argv[1:]
KINDS = ('stills', 'clips', 'checks', 'rate')
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUTA = pathlib.Path(ARGS[0]) if ARGS and ARGS[0] not in KINDS and not ARGS[0].startswith('only=') else pathlib.Path('/home/claude/judge/r20')
DO = set(a for a in ARGS if a in KINDS) or set(KINDS)
ONLY = set(sum([a[5:].split(',') for a in ARGS if a.startswith('only=')], []))
sys.argv = ['judge.py', str(OUTA)]
spec = importlib.util.spec_from_file_location('j19', ROOT / 'r19' / 'tools' / 'judge.py'); J = importlib.util.module_from_spec(spec); spec.loader.exec_module(J)
sys.argv = ['judge.py'] + ARGS
from playwright.sync_api import sync_playwright
from PIL import Image
OUT = OUTA; J.OUT = OUT; J.FR = pathlib.Path('/tmp/r20-frames')
J.PROBE = re.compile(r'/r(18|19|20)/img/og-cabin[a-z-]*\.mp4$|/r(19|20)/img/(team|hussam)\.webp$')
ok, Session, screen, tapc = J.ok, J.Session, J.screen, J.tapc
BANNED20 = J.BANNED + ('owe\\b', 'owed', 'debt', 'recover', 'refund')  # owe as a word (Owen is an example name)
J.BANNED = BANNED20

P = 'r20/?s=pool&p=cabin'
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


def states():
    L = [
        # 1 · LIMITS
        ('lim-org-settings', K + '&r20=settings', [], 2600),
        ('lim1-spending', K + '&r20=spending&lim=1', [], 3000),
        ('lim1-spending-end', K + '&r20=spending&lim=1', [scroll('.r20-spsh .r18-sbody', 900), 300], 3000),
        ('lim1-keys', K + '&r20=spendkeys&lim=1', [], 3600),
        ('lim1-keys-typed', K + '&r20=spendkeys&lim=1', [tap('[data-r20="lkey"][data-k="del"]', 150), tap('[data-r20="lkey"][data-k="del"]', 150), keys('75'), tap('[data-seg="lkper"][data-v="buy"]', 300)], 3600),
        ('lim1-changed', K + '&r20=spendkeys&lim=1', [tap('[data-r20="lkey"][data-k="del"]', 150), tap('[data-r20="lkey"][data-k="del"]', 150), keys('75'), tap('#r20lkset', 900)], 3600),
        ('lim1-saved', K + '&r20=spending&lim=1', [tap('[data-r20="where"][data-k="ride"]', 300), tap('[data-r20="spsave"]', 1800)], 3000),
        ('lim2-cards', K + '&r20=spending&lim=2', [], 3000),
        ('lim2-same', K + '&r20=spending&lim=2', [tap('[data-r20="same"]', 800)], 3000),
        ('lim2-card', K + '&r20=spendcard&lim=2', [], 3600),
        ('lim-member-settings', P + '&r20=settings', [], 2600),
        ('lim-member-chat', P + '&r20=spendset', [], 2600),
        ('lim-member-card', P + '&r20=card', [], 3000),
        ('lim-newpool', 'r20/?s=new&step=4', [], 3000),
        ('lim-newpool-keys', 'r20/?s=new&step=4', [tap('[data-r18="mlim"]', 900)], 3000),
        ('lim-newpool-set', 'r20/?s=new&step=4', [tap('[data-r18="mlim"]', 900), keys('50'), tap('#r20lkset', 900)], 3000),
    ]
    # 2 · DECLINE: the Lock Screen and the card screen, for each reason; the ask; Kayla raises it
    for w in WHYS:
        L.append(('dec-lock-' + w, P + '&r20=decline&why=' + w, [], 2600))
        L.append(('dec-card-' + w, P + '&r20=decline&why=' + w + '&open=1', [], 3400 if w != 'frozen' else 4400))
    L += [
        ('dec-opened', P + '&r20=decline&why=limit', [tap('[data-r20="lsopen"]', 1600)], 2600),
        ('dec-ask', P + '&r20=decline&why=limit&open=1', [tap('[data-r20="ask"]', 3600)], 3400),
        ('dec-ask-sent', P + '&r20=decline&why=limit&open=1', [tap('[data-r20="ask"]', 3600), tap('.b-send', 2600)], 3400),
        ('dec-place-ask', P + '&r20=decline&why=place&open=1', [tap('[data-r20="askplace"]', 3600)], 3400),
        ('dec-unfrozen', P + '&r20=decline&why=frozen&open=1', [tap('[data-r20="unfreeze"]', 1400)], 4400),
        ('dec-funds-deposit', P + '&r20=decline&why=funds&open=1', [tap('[data-r20="deposit"]', 900)], 3400),
        ('dec-approve', K + '&r20=approve', [], 2600),
        ('dec-approved', K + '&r20=approve', [hold('#r20hold', 1300), 2200], 2600),
        # 3 · SHARE and WITHDRAW
        ('share-card', P + '&r20=share', [], 3000),
        ('share-info', P + '&r20=shareinfo', [], 3400),
        ('wd-keys', P + '&r20=withdraw', [], 3800),
        ('wd-typed', P + '&r20=withdraw&amt=60', [], 3800),
        ('wd-over', P + '&r20=withdraw&amt=99', [], 3800),
        ('wd-confirm', P + '&r20=wconfirm', [], 3400),
        ('wd-faceid', P + '&r20=wconfirm', [tap('[data-r20="wgo"]', 450)], 3400),
        ('wd-done', P + '&r20=wconfirm', [tap('[data-r20="wgo"]', 2000)], 3400),
        ('wd-after', P + '&r20=wconfirm', [tap('[data-r20="wgo"]', 2000), tap('[data-r20="wdone"]', 2600)], 3400),
        # 4 · LEAVE
        ('leave', P + '&r20=leave', [], 3000),
        ('leave-confirm', P + '&r20=leave', [tap('[data-r20="lvwd"]', 900)], 3000),
        ('leave-done', P + '&r20=leave', [tap('[data-r20="lvwd"]', 900), tap('[data-r20="wgo"]', 2000)], 3000),
        ('leave-home', P + '&r20=leave', [tap('[data-r20="lvwd"]', 900), tap('[data-r20="wgo"]', 2000), tap('[data-r20="leftdone"]', 3600)], 3000),
        ('leave-gift', P + '&r20=leave', [tap('[data-r20="lvgift"]', 3600)], 3000),
        ('leave-org', K + '&r20=leave', [], 3000),
        ('leave-org-picked', K + '&r20=leave', [tap('[data-r20="handto"][data-id="leo"]', 400)], 3000),
        ('leave-org-handed', K + '&r20=leave', [tap('[data-r20="handto"][data-id="leo"]', 400), tap('#r20handgo', 1600)], 3000),
        # 5 · ENDING
        ('end-org', K + '&r20=end', [], 3000),
        ('end-org-done', K + '&r20=end', [tap('[data-r20="endgo"]', 1600)], 3000),
        ('end-lock', P + '&r20=ending', [], 2600),
        ('end1-full', P + '&r20=recap&end=1', [], 1400),
        ('end1-drain', P + '&r20=recap&end=1', [], 2900),
        ('end1-still', P + '&r20=recap&end=1', [], 6400),
        ('end2-cover', P + '&r20=recap&end=2', [], 1500),
        ('end2-moments', P + '&r20=recap&end=2', [tap('[data-r20="pgnext"]', 1500)], 1500),
        ('end2-spent', P + '&r20=recap&end=2', [tap('[data-r20="pgnext"]', 300), tap('[data-r20="pgnext"]', 1500)], 1500),
        ('end2-faces', P + '&r20=recap&end=2', [tap('[data-r20="pgnext"]', 300), tap('[data-r20="pgnext"]', 300), tap('[data-r20="pgnext"]', 1500)], 1500),
        ('end2-choice', P + '&r20=recap&end=2', [tap('[data-r20="pgnext"]', 300), tap('[data-r20="pgnext"]', 300), tap('[data-r20="pgnext"]', 300), tap('[data-r20="pgnext"]', 1800)], 1500),
        ('end3-pile', P + '&r20=recap&end=3', [], 3000),
        ('end3-flicked', P + '&r20=recap&end=3', [drag('.r20-print--p:last-child', 220, -40, 3), 120], 3000),
        ('end-withdraw', P + '&r20=recap&end=1', [tap('[data-r20="rcwd"]', 1400)], 6400),
        ('end-next', P + '&r20=nextplan', [], 3400),
        # 6 · RETURNED
        ('ret-lock', P + '&r20=returned', [], 2600),
        ('ret-card', P + '&r20=returned&open=1', [], 3200),
        ('ret-deposit', P + '&r20=returned&open=1', [tap('[data-r20="redeposit"]', 900)], 3200),
        ('ret-deposited', P + '&r20=returned&open=1', [tap('[data-r20="redeposit"]', 900), tap('[data-r20="depgo"]', 2600)], 3200),
        ('ret-group', K + '&r20=retgroup', [], 4200),
        # 7 · CARD
        ('card', P + '&r20=card', [], 3000),
        ('card-freeze', P + '&r20=card', [tap('[data-r20="freeze"]', 2400)], 3000),
        ('card-lock', P + '&r20=card&lock=lock', [tap('[data-r20="freeze"]', 1400)], 3000),
        ('card-details', P + '&r20=card', [tap('[data-r19="details"]', 1800)], 3000),
        ('card-ready', READY, [lambda S: J.until19(S, 'card3:ready', 300)], 2000),
        ('pool-page', P, [], 2400),
    ]
    return L


SYS = {('-apple-system', z) for z in (19, 76, 92)}
KEYP = {('Figtree', 28)}


def extra_for(n):
    e = set()
    if '-lock' in n or n.startswith('dec-lock') or n in ('ret-lock', 'end-lock'):
        e |= SYS
    if 'keys' in n or n.startswith(('wd-keys', 'wd-typed', 'wd-over', 'lim-newpool-')):
        e |= KEYP
    return e or None


def stills(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for n, link, steps, ms in states():
        if not want(n):
            continue
        for h, pre in ((844, 'r20-'), (664, 's664-')):
            S = Session(b, link, h=h, scale=2); S.run(ms); J.run_steps(S, steps); S.run(400)
            S.ev("(function(){var a=document.activeElement;if(a&&a.tagName==='BUTTON')a.blur()})()"); S.run(100)
            screen(S, ('%s · %d' % (n, h)), extra=extra_for(n))
            S.shot(OUT / (pre + n + '.png'))
            S.close()


# ---- clips: the states that move ----
def c_freeze(S, rec):
    rec(); S.run(500, True); tapc(S, '[data-r20="freeze"]', True, 2200); tapc(S, '[data-r20="freeze"]', True, 1400)


def c_lock(S, rec):
    rec(); S.run(500, True); tapc(S, '[data-r20="freeze"]', True, 1500); tapc(S, '[data-r20="freeze"]', True, 1000)


def c_decline(S, rec):
    rec(); S.run(1800, True); tapc(S, '[data-r20="lsopen"]', True, 1800); tapc(S, '[data-r20="ask"]', True, 3400); tapc(S, '.b-send', True, 2600)


def c_approve(S, rec):
    rec(); S.run(600, True)
    bx = S.box('#r20hold'); S.tap(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2, hold=1300, snap=True); S.run(2200, True)


def c_withdraw(S, rec):
    rec(); S.run(400, True); tapc(S, '[data-r20="share"]', True, 1200); tapc(S, '[data-r20="withdraw"]', True, 900)
    for d in '60':
        tapc(S, '[data-r20="wkey"][data-k="%s"]' % d, True, 250)
    tapc(S, '[data-r20="wreview"]', True, 1000); tapc(S, '[data-r20="wgo"]', True, 2000); tapc(S, '[data-r20="wdone"]', True, 2600)


def c_over(S, rec):
    rec(); S.run(400, True)
    for d in '990':
        tapc(S, '[data-r20="wkey"][data-k="%s"]' % d, True, 350)
    S.run(600, True)


def c_recap(S, rec):
    rec(); S.run(6800, True)


def c_story(S, rec):
    rec(); S.run(900, True)
    for _ in range(4):
        tapc(S, '[data-r20="pgnext"]', True, 1300)


def c_pile(S, rec):
    rec(); S.run(1800, True)
    for sel, dx, dy in (('.r20-print--p:last-child', 240, -30), ('.r20-print--p:nth-child(2)', -260, 40)):
        bx = S.box(sel)
        if bx:
            x, y = bx[0] + bx[2] / 2, bx[1] + bx[3] / 2
            S.drag([(x + dx * i / 3, y + dy * i / 3) for i in range(4)], snap=True)
            S.run(1500, True)


def c_keep(S, rec):
    rec(); S.run(6400, True); tapc(S, '[data-r20="rckeep"]', True, 2400)


def c_loop(ms):
    def f(S, rec):
        rec(); S.run(ms, True)
    return f


def c_spending(S, rec):
    rec(); S.run(400, True); tapc(S, '[data-r20="limkeys"]', True, 800)
    for d in ['del', 'del', '7', '5']:
        tapc(S, '[data-r20="lkey"][data-k="%s"]' % d, True, 250)
    tapc(S, '#r20lkset', True, 800); tapc(S, '[data-r20="spsave"]', True, 1800)


def c_ret(S, rec):
    rec(); S.run(2400, True)


CLIPS = [
    ('card-freeze', P + '&r20=card', c_freeze), ('card-lock', P + '&r20=card&lock=lock', c_lock),
    ('decline', P + '&r20=decline&why=limit', c_decline), ('approve', K + '&r20=approve', c_approve),
    ('withdraw', P + '&r20=card', c_withdraw), ('withdraw-over', P + '&r20=withdraw', c_over),
    ('spending', K + '&r20=spending&lim=1', c_spending),
    ('recap1', P + '&r20=recap&end=1', c_recap), ('recap2', P + '&r20=recap&end=2', c_story), ('recap3', P + '&r20=recap&end=3', c_pile),
    ('keep-next', P + '&r20=recap&end=1', c_keep), ('ret-group', K + '&r20=retgroup', c_ret),
    ('k-totaldrop', P + '&loop=totaldrop', c_loop(6200)), ('k-askwritten', P + '&loop=askwritten', c_loop(5600)),
    ('k-limitline', P + '&loop=limitline', c_loop(5200)), ('k-nextplan', 'r20/?s=home&loop=nextplan', c_loop(4200)),
]


def clips(b):
    OUT.mkdir(parents=True, exist_ok=True)
    for n, link, act in CLIPS:
        if not want(n):
            continue
        S = Session(b, link, scale=1); S.run(1400)
        act(S, lambda: S.record('ex-' + n, None, 2))
        S.close(); J.encode('ex-' + n, out_dir=OUT)


# ---- checks ----
def ev(S, js):
    return S.ev(js)


def logs(S):
    return S.ev(LOG)


def sess(b, link, ms=3000, steps=()):
    S = Session(b, link, scale=1); S.run(ms); J.run_steps(S, steps); S.run(300)
    return S


def check(b):
    ALLTXT = []
    # -- the locked ids: nothing he already kept or cut, nothing he already rated, is asked again --
    L = json.loads((ROOT / 'LOCKED.json').read_text()); RJ = json.loads((ROOT / 'r20' / 'rate.json').read_text())
    ids = [it['id'] for it in RJ['items']]
    bad_rate = [i for i in ids if i in L['rate']]
    bad_keep = [it['id'] for it in RJ['items'] if it['kind'] == 'keep' and it['id'] in L['keep']]
    ok('LOCKED.json: no rated id asked again (%d locked: %s)' % (len(L['rate']), ', '.join(ids)), not bad_rate, bad_rate)
    ok('LOCKED.json: no kept or cut piece asked again (%d locked)' % len(L['keep']), not bad_keep, bad_keep)
    ok('LOCKED.json covers r11..r19 (every RATE and KEEPS id of every switcher, and his answers)', all(k in L['rate'] for k in ('SWIPE-0', 'LOCK', 'NEW', 'WALLET', 'GWALLET', 'EMPTY', 'OPT')) and all(k in L['keep'] for k in ('freeze', 'details', 'drift', 'toss', 'wave', 'ripple', 'facedrops', 'tiles')), len(L['rate']))
    ok('rate.json: 7 things to rate (2 picks or more) and the keep-or-cuts, every title a question in words (no ids)', sum(1 for it in RJ['items'] if it['kind'] != 'keep') == 7 and all(not re.search(r'\b[A-Z]{3,}\b', it['title']) for it in RJ['items']), [it['title'][:30] for it in RJ['items']])
    ok('rate.json: keep-or-cut only for this round\'s new small pieces, each with its own loop', all('loop=' in it['url'] for it in RJ['items'] if it['kind'] == 'keep'), [it['id'] for it in RJ['items'] if it['kind'] == 'keep'])
    ok('rate.json: Show what changed only where he rated it before (New Pool, the card screen, Your card is ready)', sorted(s['before']['img'].split('/')[-1] for it in RJ['items'] for s in it.get('states', []) if s.get('before')) == ['before-card.webp', 'before-np4.webp', 'before-ready.webp'] and all((ROOT / s['before']['img'].lstrip('/')).exists() for it in RJ['items'] for s in it.get('states', []) if s.get('before')))
    ok('the share rule is in its question', 'comes back the way it came in' in [it for it in RJ['items'] if it['id'] == 'SHARE'][0]['title'])
    # -- the rating link's files --
    cur = json.loads((ROOT / 'rate' / 'current.json').read_text()); vc = json.loads((ROOT / 'vercel.json').read_text())
    ok('rate/current.json names this round (20a, /r20/rate.json)', cur == {'round': '20a', 'folder': 'r20', 'rate': '/r20/rate.json'}, cur)
    srcs = [h['source'] for h in vc['headers'] if any(x['key'] == 'Cache-Control' and 'no-cache' in x['value'] for x in h['headers'])]
    ok('vercel.json: no-cache for /rate/* and every rate.json', '/rate/(.*)' in srcs and '/(.*)/rate.json' in srcs, srcs)
    mf = json.loads((ROOT / 'rate' / 'manifest.webmanifest').read_text())
    ok('the Home Screen app: "Pool test", standalone, starts at /rate/, sky', mf['name'] == 'Pool test' and mf['display'] == 'standalone' and mf['start_url'] == '/rate/' and mf['theme_color'].lower() == '#a9e4ff', mf)
    site = pathlib.Path('/home/claude/kit/up/Logo/app-icon.png')
    md = lambda p: hashlib.md5(p.read_bytes()).hexdigest()
    ok('its icon is the website\'s app icon as it is (never redrawn)', site.exists() and md(ROOT / 'rate' / 'icon-180.png') == md(site) and md(ROOT / 'r20' / 'img' / 'pool-icon-180.png') == md(site))
    ri = (ROOT / 'rate' / 'index.html').read_text()
    ok('rate/index.html: apple-mobile-web-app-capable, title Pool test, the sky status bar, the touch icon, the manifest', all(s in ri for s in ('apple-mobile-web-app-capable" content="yes"', 'apple-mobile-web-app-title" content="Pool test"', 'theme-color" content="#A9E4FF"', 'apple-touch-icon', 'manifest.webmanifest')))
    ih = (ROOT / 'r20' / 'index.html').read_text()
    ok('r20 loads r20.js, the rating sheet (rate-core, live), ?v=20a; no switcher', 'r20.js?v=20a' in ih and '/rate/live.js?v=20a' in ih and 'switcher.js' not in ih and '19m' not in ih)
    ok('R19 still has its switcher (switcher.js works on r19 and older)', 'switcher.js' in (ROOT / 'r19' / 'index.html').read_text())

    # -- 1 · LIMITS --
    S = sess(b, K + '&r20=spending&lim=1')
    v = ev(S, "(function(){var s=document.querySelector('.r20-spsh');return {rule:s.querySelector('.r20-rule').innerText.replace(/\\s+/g,' '),where:[].map.call(s.querySelectorAll('.r20-wrow'),function(r){return r.innerText.trim()+':'+r.getAttribute('aria-checked')}),ex:[].map.call(s.querySelectorAll('[data-r20=exc]'),function(r){return r.innerText.replace(/\\s+/g,' ').trim()}),save:s.querySelector('[data-r20=spsave]').disabled}})()")
    ok('LIMITS 1: one rule, "Each card can spend up to $50", A week | Each purchase, on the keypad', 'Each card can spend up to $50' in v['rule'] and 'A week' in v['rule'] and 'Each purchase' in v['rule'], v['rule'])
    ok('LIMITS 1: Where cards work: the seven kinds of places as switches', [w.split(':')[0] for w in v['where']] == ['Food and drinks', 'Groceries', 'Travel and stays', 'Rides', 'Fun', 'Shopping', 'Everything else'], v['where'])
    ok('LIMITS 1: Exceptions, each a face and its own limit; Save waits for a change', len(v['ex']) == 2 and v['save'], v['ex'])
    tapc(S, '[data-r20="limkeys"]', ms=800); [tapc(S, '[data-r20="lkey"][data-k="%s"]' % k, ms=120) for k in ('del', 'del', '7', '5')]; tapc(S, '[data-seg="lkper"][data-v="week"]', ms=200); tapc(S, '#r20lkset', ms=900)
    tapc(S, '[data-r20="spsave"]', ms=2000)
    v = ev(S, "[document.querySelector('#cstream').innerText.slice(-200), !!document.querySelector('.r20-spsh')]")
    ok('LIMITS: a change is one chat line ("You set cards to $75 a week" on Kayla\'s phone), never a moment', 'You set cards to $75 a week' in v[0] and not v[1], v[0][-60:])
    S.close()
    S = sess(b, K + '&r20=spending&lim=2')
    v = ev(S, "(function(){var s=document.querySelector('.r20-spsh');return {sw:s.querySelector('[data-r20=same]').getAttribute('aria-checked'),cards:[].map.call(s.querySelectorAll('.r20-mc'),function(c){return c.getAttribute('aria-label')}),faces:s.querySelectorAll('.r20-mc .k-av').length}})()")
    ok('LIMITS 2: "Same for everyone" at the top, then a small Pool card for each person, with their face', v['sw'] in ('true', 'false') and len(v['cards']) == 6 and v['faces'] >= 6, v)
    tapc(S, '[data-r20="mcard"][data-id="leo"]', ms=900)
    v = ev(S, "(function(){var s=document.querySelector('.r20-mcsh');return s?[s.querySelector('h1').textContent,s.querySelector('#r20mcv').textContent,s.querySelectorAll('[data-r20=mwhere]').length]:null})()")
    ok('LIMITS 2: tap a card: that card\'s limit and where it works', v and v[0] == 'Tess’s card' and v[1] == '$150 a week' and v[2] == 7, v)
    S.close()
    S = sess(b, P + '&r20=settings')
    v = ev(S, "(function(){var s=document.querySelector('.r20-setsh');return {spend:!!s.querySelector('[data-r20=spending]'),ro:s.querySelector('.r20-row--ro')&&s.querySelector('.r20-row--ro').innerText.replace(/\\s+/g,' '),note:s.innerText.indexOf('Kayla sets what cards can spend')>=0,end:!!s.querySelector('[data-r20=end]')}})()")
    ok('LIMITS: only the organiser edits; on Jordan\'s phone Spending is read-only (no button, "Kayla sets what cards can spend")', not v['spend'] and v['ro'] and '$50 a week' in v['ro'] and v['note'] and not v['end'], v)
    S.close()
    S = sess(b, P + '&r20=card')
    v = ev(S, "(function(){var l=document.getElementById('r20lim');return l?[l.innerText.replace(/\\s+/g,' '),getComputedStyle(document.getElementById('r20bar')).getPropertyValue('--k')]:null})()")
    ok('LIMITS: the others see it on their card: "$32 of $50 left this week"', v and '$32 of $50 left this week' in v[0], v)
    S.close()
    S = sess(b, 'r20/?s=new&step=4')
    tapc(S, '[data-r18="mlim"]', ms=900); [tapc(S, '[data-r20="lkey"][data-k="%s"]' % k, ms=120) for k in '50']; tapc(S, '#r20lkset', ms=900)
    v = ev(S, "document.getElementById('r18limv').textContent")
    ok('New Pool\'s How money works: a new optional "Spending limit" row on the same keypad ($50 a week)', v == '$50 a week', v)
    S.close()

    # -- 2 · DECLINE --
    WANT = {'limit': ('Declined at Trader Joe’s · $64', 'Your card’s limit is $50 a week. Ask Kayla to raise it.', 'Ask Kayla to raise it'),
            'funds': ('Declined at Trader Joe’s · $64', 'Cabin weekend has $40 left. Deposit to cover it.', 'Deposit'),
            'place': ('Declined at Best Buy · $129', 'Cards in Cabin weekend don’t work for shopping. Ask Kayla.', 'Ask Kayla'),
            'frozen': ('Declined at Trader Joe’s · $64', 'Your card is frozen. Unfreeze it to pay.', 'Unfreeze'),
            'pending': ('Declined at Trader Joe’s · $64', 'Your $50 deposit is still clearing. Your card works ', 'Works ')}
    for w in WHYS:
        S = sess(b, P + '&r20=decline&why=' + w, 2600)
        v = ev(S, "(function(){var n=document.querySelector('.r20-ls .r20-nb');return n?[n.querySelector('.r17-ban__ti').textContent,n.querySelector('.r17-ban__b').textContent,document.querySelector('.r20-ls').innerText.indexOf('only on your phone')>=0]:null})()")
        ok('DECLINE %s: the Lock Screen notification, private ("%s")' % (w, WANT[w][0]), v and v[0] == WANT[w][0] and v[1].startswith(WANT[w][1]) and v[2], v)
        tapc(S, '[data-r20="lsopen"]', ms=1800)
        v = ev(S, "(function(){var r=document.getElementById('r20why'),c=document.querySelector('.r20-csh');if(!r||!c)return null;var a=r.querySelectorAll('button');return [r.querySelector('b').textContent,a.length,a.length?a[0].textContent:r.querySelector('.r20-why__d').textContent,r.compareDocumentPosition(c.querySelector('.r19-cw'))&4?1:0]})()")
        ok('DECLINE %s: opening shows the card screen with one quiet row at the top, one action ("%s")' % (w, WANT[w][2]), v and v[0] == WANT[w][0] and v[1] == (0 if w == 'pending' else 1) and v[2].startswith(WANT[w][2]) and v[3] == 1, v)
        if w == 'pending':
            ok('DECLINE pending: "Works <the day it clears>" (R19\'s conservative date)', v and re.match(r'Works \w{3}, \w{3} \d+', v[2]), v)
        ALLTXT.append(ev(S, "document.getElementById('app').innerText")); S.close()
    S = sess(b, P + '&r20=decline&why=limit&open=1', 3400, [tap('[data-r20="ask"]', 3600)])
    v = ev(S, "[document.getElementById('r20askin')&&document.getElementById('r20askin').value, document.getElementById('bin').value, !!document.querySelector('.r20-csh')]")
    ok('DECLINE: "Ask Kayla to raise it" opens the Pool chat with the ask written (all of it in view)', v[0] and v[0] == v[1] and v[0].startswith('Can you raise my card to $100 a week') and not v[2], v)
    tapc(S, '.b-send', ms=2800)
    v = ev(S, "document.getElementById('cstream').innerText.slice(-260)")
    ok('DECLINE: sent; Kayla raises it (an example reply): "Kayla raised your card to $100 a week"', 'Can you raise my card' in v and 'Kayla raised your card to $100 a week' in v, v[-90:])
    S.close()
    S = sess(b, K + '&r20=approve', 2600)
    v = ev(S, "[!!document.querySelector('#r20hold .b-glass canvas'), document.getElementById('r20ask').innerText.replace(/\\s+/g,' ')]")
    ok('DECLINE: on Kayla\'s phone, Jordan\'s ask with the locked hold-to-approve glass (the Pool\'s water in it)', v[0] and 'Raise Jordan’s card to $100 a week?' in v[1], v)
    tapc(S, '#r20hold', ms=600)
    v0 = ev(S, "document.getElementById('r20hold').classList.contains('is-done')")
    hold('#r20hold', 1300)(S); S.run(2000)
    v = ev(S, "[document.getElementById('r20hold').classList.contains('is-done'), document.getElementById('cstream').innerText.slice(-120)]")
    ok('DECLINE: a tap does nothing; holding fills the glass and raises it ("You raised Jordan’s card to $100 a week")', not v0 and v[0] and 'You raised Jordan’s card to $100 a week' in v[1], (v0, v))
    S.close()

    # -- 3 · SHARE and WITHDRAW --
    S = sess(b, P + '&r20=shareinfo', 3400)
    v = ev(S, "(function(){var s=document.querySelector('.r20-shsh');return [s.querySelector('.r20-big').textContent,s.querySelector('.r20-lede').textContent,s.querySelector('.r20-sum').innerText.replace(/\\s+/g,' ')]})()")
    ok('SHARE: "Your share · $85"; the rule in words (25% of what\'s left)', v[0] == '$85' and v[1] == 'What’s left comes back the way it came in. You deposited 25% of this Pool, so 25% of what’s left is yours.' and '$120 of $480' in v[2] and '$340' in v[2], v)
    S.close()
    for link, what in ((P + '&r20=card', 'the card screen'), (P + '&r20=settings', 'Pool settings')):
        S = sess(b, link, 3000)
        v = ev(S, "(function(){var b=[].filter.call(document.querySelectorAll('[data-r20=share]'),function(x){return x.getBoundingClientRect().height>0})[0];return b?b.innerText.replace(/\\s+/g,' '):null})()")
        ok('SHARE: "Your share $85" on %s' % what, v and 'Your share' in v and '$85' in v, v)
        S.close()
    S = sess(b, P + '&r20=withdraw', 3800)
    keys('99')(S); S.run(300)
    v = ev(S, "[document.getElementById('r20wdm').textContent, document.getElementById('r20wgo').disabled]")
    ok('WITHDRAW: capped at your share: $99 says "Your share is $85…" and Review stays off', v[0].startswith('Your share is $85') and v[1], v)
    tapc(S, '[data-r20="wkey"][data-k="del"]', ms=150); tapc(S, '[data-r20="wkey"][data-k="del"]', ms=150); keys('60')(S)
    v = ev(S, "[document.getElementById('r20wdv').textContent, document.getElementById('r20wgo').disabled, document.querySelector('.r20-to').innerText.replace(/\\s+/g,' ')]")
    ok('WITHDRAW: $60, "To · Example Bank •• 4321" (your own bank only)', v[0] == '$60' and not v[1] and 'Example Bank •• 4321' in v[2], v)
    tapc(S, '#r20wgo', ms=900)
    v = ev(S, "document.querySelector('.r20-wcsh .r20-rcpt').innerText.replace(/\\s+/g,' ')")
    ok('WITHDRAW: before you confirm: Fee $3.00 · You\'ll receive $57.00 · Arrives by <date>, labelled an example', 'Fee $3.00' in v and 'You’ll receive $57.00' in v and re.search(r'Arrives by \w{3}, \w{3} \d+', v) and 'an example until we test' in ev(S, "document.querySelector('.r20-wcsh').innerText"), v)
    tapc(S, '[data-r20="wgo"]', ms=300)
    fid = ev(S, "!!document.querySelector('.r20-wcsh .r20-fid')"); S.run(1800)
    v = ev(S, "document.querySelector('.r20-wcsh').innerText.replace(/\\s+/g,' ')")
    ok('WITHDRAW: Face ID, then done ("On its way", $57.00 by the date)', fid and 'On its way' in v and '$57.00 arrives in Example Bank •• 4321' in v, v[:120])
    tapc(S, '[data-r20="wdone"]', ms=2800)
    v = ev(S, "[document.getElementById('pbal').textContent, document.getElementById('cstream').innerText.slice(-80), " + LOG + ".filter(function(k){return /^total:/.test(k)})]")
    ok('WITHDRAW: the Pool\'s total drops with its water ($340 → $280), and one chat line "You withdrew $60"', v[0] == '$280' and 'You withdrew $60' in v[1] and 'total:280' in v[2], v)
    S.close()

    # -- 4 · LEAVE --
    S = sess(b, P + '&r20=leave', 3000)
    v = ev(S, "document.querySelector('.r20-lvsh').innerText.replace(/\\s+/g,' ')")
    ok('LEAVE: "Leave Cabin weekend?", Withdraw $85 with the fee ("You’ll receive $82.00"), quiet "Leave it for the group", the card comes off Apple Wallet', 'Leave Cabin weekend?' in v and 'Withdraw $85' in v and 'You’ll receive $82.00' in v and 'Leave it for the group' in v and 'comes off Apple Wallet' in v, v)
    tapc(S, '[data-r20="lvgift"]', ms=1800)
    v = ev(S, "[P8.x().S.screen, P8.x().D.pools.map(function(p){return p.id}).indexOf('cabin')]")
    ok('LEAVE: leaving takes you Home, without Cabin weekend', v[0] == 'home' and v[1] < 0, v)
    S.close()
    S = sess(b, K + '&r20=leave', 3000)
    v = ev(S, "[document.querySelector('.r20-lvsh h1').textContent, document.querySelectorAll('[data-r20=handto]').length, document.getElementById('r20handgo').disabled]")
    ok('LEAVE: the organiser can\'t leave before handing the Pool to someone (faces list; Continue waits for a pick)', v[0] == 'Hand Cabin weekend to someone first' and v[1] == 5 and v[2], v)
    tapc(S, '[data-r20="handto"][data-id="leo"]', ms=300); tapc(S, '#r20handgo', ms=2000)
    v = ev(S, "[document.getElementById('cstream').innerText.slice(-80), !!document.querySelector('.r20-lvsh'), document.querySelector('.r20-lvsh h1')&&document.querySelector('.r20-lvsh h1').textContent]")
    ok('LEAVE: handed to Tess (a chat line), then the member\'s Leave sheet', 'You handed Cabin weekend to Tess' in v[0] and v[2] == 'Leave Cabin weekend?', v)
    S.close()

    # -- 5 · ENDING --
    S = sess(b, K + '&r20=end', 3000)
    v = ev(S, "document.querySelector('.r20-ensh').innerText.replace(/\\s+/g,' ')")
    ok('ENDING: Kayla ends it from Pool settings ("End Cabin weekend?"; everyone gets a recap and chooses)', 'End Cabin weekend?' in v and 'Everyone gets a recap' in v, v[:80])
    S.close()
    S = sess(b, P + '&r20=ending', 2600)
    v = ev(S, "document.querySelector('.r20-nb .r17-ban__ti').textContent")
    ok('ENDING: everyone gets "Cabin weekend is ending"', v == 'Cabin weekend is ending', v)
    tapc(S, '[data-r20="lsopen"]', ms=7000)
    v = ev(S, "(function(){var r=document.querySelector('.r20-rc');return r?[r.querySelector('.r20-rc__n').textContent,r.querySelectorAll('.r20-faces--rc img').length,[].map.call(r.querySelectorAll('.r20-rc__ch button'),function(b){return b.textContent}),r.querySelector('.r20-rc__fine').textContent,!!r.querySelector('[data-r20=rcsave]'),!!r.querySelector('[data-r20=rcshare]')]:null})()")
    ok('ENDING: the recap: photos, faces, "$140 spent together · 14 moments · 6 of you", then the choice (Keep $85 / Withdraw $85, $3.00, $82.00), Save and Share', v and v[0] == '$140 spent together · 14 moments · 6 of you' and v[1] == 6 and v[2] == ['Keep $85 for our next Pool', 'Withdraw $85'] and '$82.00' in v[3] and v[4] and v[5], v)
    tapc(S, '[data-r20="rckeep"]', ms=2600)
    v = ev(S, "[P8.x().S.screen, P8.x().D.pool('next')&&P8.x().D.pool('next').name, !!document.querySelector('#s-home .p10-wcard[data-pid=next]'), P8.x().D.pools.map(function(p){return p.id}).indexOf('cabin')]")
    ok('ENDING: Keep: no fee, it waits in a "Next plan" Pool on Home (anyone can rename it); Cabin weekend is gone', v[0] == 'home' and v[1] == 'Next plan' and v[2] and v[3] < 0, v)
    S.close()
    for o in '123':
        S = sess(b, P + '&r20=recap&end=' + o, 2500)
        v = ev(S, "[document.querySelector('.r20-rc').className, " + LOG + ".filter(function(k){return /^recap:|^story:/.test(k)})]")
        ok('ENDING option %s plays (%s)' % (o, {'1': 'the water drains, photos float up', '2': 'story pages', '3': 'a pile with the invite\'s physics'}[o]), ('r20-rc--' + o) in v[0], v)
        S.close()
    S = sess(b, P + '&r20=recap&end=3', 3000)
    drag('.r20-print--p:last-child', 240, -20, 3)(S); S.run(1500)
    v = logs(S)
    ok('ENDING 3: drag lifts a photo, a flick skims it and it bumps the edge with a tick', 'pile:lift' in v and ('pile:skim' in v) and 'pile:bounce' in v, [k for k in v if k.startswith('pile')])
    S.close()

    # -- 6 · RETURNED --
    S = sess(b, P + '&r20=returned', 2600)
    v = ev(S, "[document.querySelector('.r20-nb .r17-ban__ti').textContent, document.querySelector('.r20-nb .r17-ban__b').textContent]")
    ok('RETURNED: private notification "Your $50 deposit came back"', v[0] == 'Your $50 deposit came back' and 'paused until you deposit $50 again' in v[1], v)
    tapc(S, '[data-r20="lsopen"]', ms=1800)
    v = ev(S, "(function(){var c=document.querySelector('.r20-csh');return [document.getElementById('r20why').innerText.replace(/\\s+/g,' '),c.querySelector('.r19-cdock').innerText.trim(),c.querySelector('.r20-sharev').textContent,c.querySelector('.r19-cw').classList.contains('is-paused'),document.getElementById('pbal').textContent]})()")
    ok('RETURNED: the card screen: "Your bank sent it back. Your card is paused until you deposit $50 again.", the action Deposit $50', 'Your bank sent it back. Your card is paused until you deposit $50 again.' in v[0] and v[1] == 'Deposit $50' and v[3], v)
    ok('RETURNED: your share follows the rule ($70 of $430 in, of $290 left = $47; the brief said "drops by $50", see FIXES)', v[2] == '$47' and v[4] == '$290', v)
    S.close()
    S = sess(b, K + '&r20=retgroup', 1200)
    a = ev(S, "document.getElementById('pbal').textContent"); n0 = ev(S, "document.querySelectorAll('#cstream > *').length"); S.run(2600)
    v = ev(S, "[document.getElementById('pbal').textContent, document.querySelectorAll('#cstream > *').length, document.getElementById('cstream').innerText.indexOf('came back')]")
    ok('RETURNED: the group sees only the total correct itself ($340 → $290, no chat line, no name)', a == '$340' and v[0] == '$290' and v[1] == n0 and v[2] < 0, (a, v, n0))
    S.close()

    # -- 7 · CARD --
    S = sess(b, P + '&r20=card', 3000)
    v = ev(S, "(function(){var c=document.querySelector('.r20-csh');return {ctl:[].map.call(c.querySelectorAll('.r15-ctl'),function(b){return b.innerText.trim()}),pay:c.querySelector('.r19-cdock').innerText.trim(),lim:!!c.querySelector('#r20lim'),share:!!c.querySelector('.r20-cset'),order:c.querySelector('#r20lim').compareDocumentPosition(c.querySelector('.r20-cset'))&4?1:0}})()")
    ok('CARD: R15\'s card screen with R19\'s Wallet rule: Details and Freeze at the top right, Tap to pay; the limit line, then the share row, under the card', v['ctl'] == ['Details', 'Freeze'] and v['pay'] == 'Tap to pay' and v['lim'] and v['share'] and v['order'], v)
    tapc(S, '[data-r19="details"]', ms=300)
    f1 = ev(S, "!!document.querySelector('.r20-csh .r19-fid2')"); S.run(1400)
    f2 = ev(S, "(function(){var d=document.querySelector('.r20-csh .r19-df');return d?d.getAttribute('aria-label'):null})()")
    ok('CARD: Details is behind Face ID; then the partner\'s secure fields as labelled stand-ins on Pool\'s card face', f1 and f2 and 'secure fields' in f2, (f1, f2))
    tapc(S, '[data-r19="details"]', ms=400)
    tapc(S, '[data-r20="freeze"]', ms=2400)
    v = ev(S, "(function(){var c=document.querySelector('.r20-csh');return [c.querySelector('[data-r20=freeze]').innerText.trim(),c.querySelector('[data-r20=pay]').textContent,!!c.querySelector('.r20-ice'),c.querySelector('.r18-card').classList.contains('r20-inkw')]})()")
    ok('CARD a · Freeze: R15\'s ice comes in from the edges, the words turn ink; "Unfreeze to pay"', v == ['Unfreeze', 'Unfreeze to pay', True, True], v)
    tapc(S, '[data-r20="pay"]', ms=1200)
    v = ev(S, "document.querySelector('.r20-csh [data-r20=pay]').textContent")
    ok('CARD a: "Unfreeze to pay" unfreezes', v == 'Tap to pay', v)
    S.close()
    S = sess(b, P + '&r20=card&lock=lock', 3000)
    tapc(S, '[data-r20="freeze"]', ms=1400)
    v = ev(S, "(function(){var c=document.querySelector('.r20-csh');return [c.querySelector('[data-r20=freeze]').innerText.trim(),c.querySelector('[data-r20=pay]').textContent,c.querySelector('.r20-lk').className,c.querySelector('.r19-cw').classList.contains('is-locked'),!!c.querySelector('.r20-ice')]})()")
    ok('CARD b · Lock: a padlock drops onto the card and its shackle closes; no ice; "Unlock to pay"', v[0] == 'Unlock' and v[1] == 'Unlock to pay' and 'is-shut' in v[2] and v[3] and not v[4], v)
    v = ev(S, "window.ROUND_RATE.current('CARD')")
    ok('CARD: the rating sheet reads the option on screen (b)', v == 'b', v)
    ev(S, "window.ROUND_RATE.swap('CARD','a')"); S.run(1800)
    v = ev(S, "[document.querySelector('.r20-csh [data-r20=freeze]').innerText.trim(), !!document.querySelector('.r20-csh .r20-ice'), new URLSearchParams(location.search).get('lock')]")
    ok('CARD: the rating sheet swaps Lock for Freeze in place (no reload), and the link follows', v[0] == 'Unfreeze' and v[1] and v[2] == 'freeze', v)
    S.close()
    S = Session(b, READY, scale=1); J.until19(S, 'card3:ready', 300); S.run(400)
    v = ev(S, "(function(){var s=document.querySelector('.r19-tsh');return [s.innerText.indexOf('Show card details'),!!s.querySelector('.r19-apb'),[].filter.call(document.querySelectorAll('#app .r17-sun'),function(b){return b.getBoundingClientRect().width>0}).length]})()")
    ok('CARD: "Your card is ready" drops "Show card details": one job, Add to Apple Wallet', v[0] < 0 and v[1], v)
    S.close()
    S = sess(b, K + '&r20=spending&lim=1', 3000)
    ev(S, "window.ROUND_RATE.swap('LIMITS','2')"); S.run(800)
    v = ev(S, "[document.querySelectorAll('.r20-spsh .r20-mc').length, new URLSearchParams(location.search).get('lim')]")
    ok('LIMITS: the rating sheet swaps option 1 for 2 in place', v == [6, '2'], v)
    S.close()

    # -- the numbers and the words, everywhere this round shows --
    for n, link, steps, ms in states():
        if n.startswith(('dec-', 'wd-', 'end', 'ret-', 'leave', 'share', 'lim-org', 'lim-member')):
            S = sess(b, link, ms, steps)
            ALLTXT.append(ev(S, "document.getElementById('app').innerText")); S.close()
    T = '\n'.join(ALLTXT)
    ban = sorted(set(w for w in BANNED20 if re.search(r'\b' + w, T, re.I)))
    ok('no banned words anywhere (incl. owes, debt, recover, split, fronting, instant)', not ban, ban)
    ok('Deposit and Withdraw are the verbs (never "add money back", "cash out", "send back")', not re.search(r'cash out|add money back|send back', T, re.I))
    ok('the card partner is never named', not re.search(r'fluz', T, re.I))
    nums = set(re.findall(r'\$\d[\d,]*\d(?:\.\d\d)?|\$\d(?:\.\d\d)?', T)) - {'$0', '$99'}  # $0: an empty keypad; $99: the over-the-share test
    odd = sorted(x for x in nums if x not in {'$480', '$140', '$340', '$85', '$120', '$50', '$32', '$64', '$129', '$40', '$100', '$60', '$57.00', '$3.00', '$82.00', '$85.00', '$60.00', '$280', '$290', '$47', '$10', '$75', '$150', '$25', '$52', '$70', '$18', '$213', '$1,180', '$240', '$145', '$95', '$86', '$32', '$200'})
    ok('every amount is one of the example\'s (they add up: $480 in, $140 out, $340 left, 25% is $85)', not odd, odd)


# ---- the rating link, in Chrome ----
def nav(S, js, ms):
    """a step that leaves the page (the next item, another state): wait for the new page, then run the clock"""
    with S.pg.expect_navigation(timeout=15000):
        S.ev(js)
        for _ in range(int(ms / 100)):
            try:
                S.pg.clock.run_for(100)
            except Exception:
                break
    S.pg.wait_for_load_state('load'); S.run(ms)


OVERLAP = r"""(function(){var bar=[].filter.call(document.querySelectorAll('#prbar button'),function(b){var r=b.getBoundingClientRect();return r.width&&r.height&&!b.hidden});
  var mine=bar.map(function(b){var r=b.getBoundingClientRect();return {t:(b.textContent||b.getAttribute('aria-label')).trim().slice(0,18),l:r.left-2,r:r.right+2,t0:r.top-5,b:r.bottom+5}});
  var hits=[];[].forEach.call(document.querySelectorAll('#app button, #app a[href], #app input:not([type=file]), #app [role=button], #app [role=switch], #app [data-r19], #app [data-r20], #app [data-r18]'),function(e){
    var r=e.getBoundingClientRect();if(!r.width||!r.height||r.bottom<=0||r.top>=innerHeight)return;
    for(var n=e;n&&n.nodeType===1;n=n.parentElement){var cs=getComputedStyle(n);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05||n.inert)return;}
    if(e.closest('[aria-hidden=true],.r12-hz,#r9p,#r9h'))return;
    mine.forEach(function(m){if(r.left<m.r&&r.right>m.l&&r.top<m.b&&r.bottom>m.t0)hits.push(m.t+' on '+((e.getAttribute('aria-label')||e.textContent||e.className)+'').trim().slice(0,24))});});
  return {n:mine.length,hits:hits,strip:Math.round(document.getElementById('prbar').getBoundingClientRect().bottom)}})()"""
FIT = r"""(function(){var s=document.querySelector('.pr-sheet'),b=s.querySelector('.pr-sb'),q=s.querySelector('.pr-q'),nav=s.querySelector('.pr-nav').getBoundingClientRect(),r=s.getBoundingClientRect(),ten=s.querySelector('.pr-ten'),kc=s.querySelector('.pr-kc');
  var last=(ten||kc).getBoundingClientRect(),note=s.querySelector('.pr-note');var nb=note?note.getBoundingClientRect():last;
  return {top:Math.round(r.top),scroll:b.scrollHeight-b.clientHeight,oneLine:q.getBoundingClientRect().height<40,clear:Math.round(nav.top-Math.max(last.bottom,nb.bottom)),navIn:nav.bottom<=innerHeight+1,
    look:!!s.querySelector('.pr-look'),states:!!s.querySelector('[data-state]'),q:q.textContent}})()"""


def rate(b):
    R = json.loads((ROOT / 'r20' / 'rate.json').read_text())
    S = Session(b, 'rate/', scale=1); S.run(1500)
    v = ev(S, "(function(){return {h:document.querySelector('.pr-h').textContent,k:(document.querySelector('.pr-kick')||{}).textContent,sub:document.querySelector('.pr-sub').textContent,rows:[].map.call(document.querySelectorAll('.pr-row b'),function(b){return b.textContent}),sun:document.querySelector('.pr-sun').textContent,hint:!!document.querySelector('.pr-hint'),suns:document.querySelectorAll('.pr-sun').length,app:document.querySelector('.pr-app').textContent}})()")
    ok('rate: the start screen: "Round 20a", "7 things, then 4 quick keep-or-cuts · about 12 minutes", the list, one sun Start', v['h'] == 'Round 20a' and v['sub'].startswith('7 things, then 4 quick keep-or-cuts') and len(v['rows']) == 11 and v['sun'] == 'Start' and v['suns'] == 1, v)
    ok('rate: in Safari (not on the Home Screen) the one-time line "tap Share, then Add to Home Screen"', v['hint'] and 'Add to Home Screen' in ev(S, "document.querySelector('.pr-hint').textContent"))
    ok('rate: no "Locked so far" recap, no ids on the start screen', 'Locked so far' not in ev(S, "document.body.innerText") and not re.search(r'\b[A-Z]{4,}\b', ' '.join(v['rows'])), v['rows'])
    src = (ROOT / 'rate' / 'rate.js').read_text()
    hand = src[src.index('root.onclick'):src.index('root.onclick') + 1400]
    ok('rate: Start asks for motion synchronously, first thing in its tap (before the haptic and before leaving; it waits for the answer)', hand.index('R.askMotion(') < hand.index('R.tick()') and 'p.then(nav, nav)' in hand and 'await' not in hand)
    core = (ROOT / 'rate' / 'rate-core.js').read_text()
    am = core[core.index('function askMotion'):core.index('function askMotion') + 700]
    ok('rate: askMotion calls DeviceOrientationEvent.requestPermission() directly (no await, timer or frame before it), top-level page', 'f.requestPermission()' in am and 'setTimeout' not in am and 'requestAnimationFrame' not in am and 'await' not in am)
    S.shot(OUT / 'rate-start.png')
    nav(S, "document.querySelector('.pr-sun').click()", 3800)
    u = S.pg.url
    v = ev(S, "[document.getElementById('prpill').innerText.replace(/\\s+/g,' '), document.documentElement.classList.contains('pr-live'), !!document.querySelector('.r20-spsh'), document.getElementById('prhint').textContent, (window.PR_LOG||[]).indexOf('hint:true')>=0]")
    ok('rate: an item is the real screen, live, full size (Kayla\'s Spending), with "1 of 11 · Rate" in a strip at the top', 'r20=spending' in u and 'rate=0' in u and re.sub(r'\s+', ' ', v[0]).strip() == '1 of 11 Rate' and v[1] and v[2], (u, v))
    ok('rate: what to try shows as a small line at the top, then fades; the i brings it back', v[3].startswith('You’re Kayla') and v[4], v[3:])
    S.run(6500 if v[4] else 0); h1 = ev(S, "document.getElementById('prhint').classList.contains('is-on')"); tapc(S, '#prinfo', ms=400); h2 = ev(S, "document.getElementById('prhint').classList.contains('is-on')")
    ok('rate: the line fades after a few seconds and the i shows it again', not h1 and h2, (h1, h2))
    ok('rate: the item\'s states are chips in the strip (Kayla\'s, Jordan\'s card, New Pool), not on the sheet', ev(S, "[].map.call(document.querySelectorAll('#prbar [data-state]'),function(b){return b.textContent}).join('|')") == 'Kayla’s|Jordan’s card|New Pool')
    S.shot(OUT / 'rate-item.png')
    tapc(S, '#prpill', ms=700)
    v = ev(S, FIT)
    ok('rate: the sheet asks only Which one 1 · 2, Yes/No, 1 to 10, a note, Back and Next; a one-line question, no paragraph, no states', v['oneLine'] and not v['look'] and not v['states'] and v['q'] == 'Which one, and how good?', v)
    ok('rate: the sheet fits one screen at 844 (no scrolling, the live screen showing above it, 1 to 10 and the note clear of Back and Next)', v['scroll'] <= 1 and v['top'] >= 150 and v['clear'] >= 0 and v['navIn'], v)
    S.shot(OUT / 'rate-sheet.png')
    ev(S, "document.querySelector('[data-yn=yes]').click(); document.querySelector('[data-n=\"8\"]').click(); var t=document.getElementById('prnote'); t.value='looks good'; t.dispatchEvent(new Event('input'))"); S.run(200)
    ev(S, "document.querySelector('[data-pick=\"2\"]').click()"); S.run(1200)
    v = ev(S, "[document.querySelectorAll('.r20-spsh .r20-mc').length, location.href.indexOf('rate=0')>0, !!document.querySelector('.pr-sheet.is-up')]")
    ok('rate: a pick\'s 1 · 2 swaps the live screen behind the sheet (no reload)', v[0] == 6 and v[1] and v[2], v)
    ev(S, "PR_LIVE.close()"); S.run(400)
    nav(S, "document.querySelector('#prbar [data-state=\"2\"]').click()", 3800)
    v = ev(S, "[location.href, !!document.getElementById('prbefore'), !!document.querySelector('.pr-sheet.is-up'), !!document.querySelector('[data-r18=mlim]'), document.querySelector('#prbar [data-state].is-on').textContent]")
    ok('rate: the New Pool chip loads that state live; "Before (hold)" shows in the strip (New Pool changed)', 'step=4' in v[0] and v[1] and not v[2] and v[3] and v[4] == 'New Pool', v)
    bx = S.box('#prbefore'); S.pg.mouse.move(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2); S.pg.mouse.down(); S.run(400)
    v = ev(S, "(function(){var b=document.querySelector('.pr-bef');return b?[b.classList.contains('is-on'),b.querySelector('img').getAttribute('src'),b.innerText]:null})()")
    S.shot(OUT / 'rate-before.png')
    S.pg.mouse.up(); S.run(400)
    v2 = ev(S, "document.querySelector('.pr-bef').classList.contains('is-on')")
    ok('rate: held, the before covers the live screen ("Before · New Pool, Round 19"); let go and it\'s back', v and v[0] and v[1].endswith('before-np4.webp') and 'Round 19' in v[2] and not v2, (v, v2))
    tapc(S, '#prpill', ms=700)
    nav(S, "document.querySelector('[data-nav=next]').click()", 3200)
    ok('rate: Next goes to item 2 (the declined card), its Lock Screen live', 'r20=decline' in S.pg.url and 'rate=1' in S.pg.url and ev(S, "!!document.querySelector('.r20-ls')"), S.pg.url)
    v = ev(S, "[document.querySelectorAll('#prbar [data-state]').length, document.querySelector('#prbar .pr-bar__s').getAttribute('aria-label')]")
    ok('rate: six states as chips in the strip ("Why it was declined")', v[0] == 6 and v[1] == 'Why it was declined', v)
    S.shot(OUT / 'rate-chips.png')
    S.pg.goto('http://pool.local/rate/'); S.run(1500)
    v = ev(S, "[document.querySelector('.pr-sun').textContent, document.querySelector('.pr-sub').textContent, !!document.querySelector('[data-end]')]")
    ok('rate: leave halfway and come back: "Continue · 2 of 11", "1 of 11 done", See my answers', v[0] == 'Continue · 2 of 11' and '1 of 11 done' in v[1] and v[2], v)
    S.shot(OUT / 'rate-resume.png')
    S.pg.goto('http://pool.local/r20/?s=pool&p=cabin&loop=totaldrop&rate=7&sheet=1'); S.run(2600)
    v = ev(S, "[[].map.call(document.querySelectorAll('.pr-big'),function(b){return b.textContent}), document.querySelectorAll('.pr-sheet .pr-sun').length, document.querySelector('.pr-q').textContent]")
    ok('rate: keep or cut: the piece plays by itself, two big buttons Keep and Cut ("Keep it or cut it?")', v[0] == ['Keep', 'Cut'] and v[1] == 0 and v[2] == 'Keep it or cut it?', v)
    S.shot(OUT / 'rate-keep.png')
    nav(S, "document.querySelector('[data-kc=keep]').click()", 3000)
    ok('rate: Keep saves and moves to the next piece', 'rate=8' in S.pg.url and 'loop=askwritten' in S.pg.url, S.pg.url)
    S.pg.goto('http://pool.local/rate/?end=1'); S.run(1500)
    v = ev(S, "[document.querySelector('.pr-ta').value, document.querySelector('.pr-sun').textContent, document.querySelector('.pr-paste').textContent]")
    ok('rate: the end screen: answers (tap to change), sun "Copy my ratings", "Paste it in our chat"; the text in his format', v[0] == 'LIMITS 2 yes 8 "looks good"\nKEEPCUT totaldrop=keep' and v[1] == 'Copy my ratings' and v[2] == 'Paste it in our chat', v)
    S.shot(OUT / 'rate-end.png')
    ev(S, "window.scrollTo(0, document.documentElement.scrollHeight)"); S.run(300)
    v = ev(S, "(function(){var r=[].slice.call(document.querySelectorAll('.pr-row')).pop().getBoundingClientRect(),d=document.querySelector('.pr-dock').getBoundingClientRect();return [Math.round(r.bottom),Math.round(d.top)]})()")
    ok('rate: scrolled down, the last answer clears Copy my ratings', v[0] <= v[1], v)
    S.shot(OUT / 'rate-end-bottom.png')
    nav(S, "document.querySelector('[data-go=\"0\"]').click()", 3600)
    ok('rate: an answer taps back to its item with the sheet open', 'rate=0' in S.pg.url and ev(S, "!!document.querySelector('.pr-sheet.is-up')"), S.pg.url)
    errs, over = S.bad(); ok('rate: no console errors', not errs, errs[:3])
    S.close()
    # -- every item and every state, at 844 and 664: nothing of the rating's strip sits on a button of the prototype; the sheet fits --
    for h in (844, 664):
        bad, sheets = [], []
        for i, it in enumerate(R['items']):
            sts = list(range(len(it['states']))) if it.get('states') else [None]
            for k in sts:
                base = it['states'][k]['url'] if k is not None else it['url']
                link = base.lstrip('/') + '&rate=%d' % i + ('&rstate=%d' % k if k is not None else '')
                S = Session(b, link, h=h, scale=1); S.run(3200)
                v = ev(S, OVERLAP)
                if v['hits']:
                    bad.append((it['id'], k, v['hits'][:2]))
                if k in (None, 0):
                    S.pg.goto('http://pool.local/' + link + '&sheet=1'); S.run(2400)
                    f = ev(S, FIT)
                    if not (f['scroll'] <= 1 and f['top'] >= (150 if h == 844 else 60) and f['clear'] >= 0 and f['navIn'] and f['oneLine']):
                        sheets.append((it['id'], f))
                S.close()
        ok('rate · %d: the strip (pill, i, chips, Before, Turn on tilt) never sits on a button of the prototype, in every item and state' % h, not bad, bad[:4])
        ok('rate · %d: every item\'s sheet fits without scrolling, a one-line question, the live screen showing above it' % h, not sheets, sheets[:3])
    S = Session(b, 'rate/', h=664, scale=1); S.run(1500); S.shot(OUT / 's664-rate-start.png')
    v = ev(S, "(function(){var s=document.querySelector('.pr-sun').getBoundingClientRect();return s.bottom<=innerHeight})()")
    ok('rate: the start screen\'s sun is in view at 664', v)
    S.close()


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(**J.CHROME)
        if 'checks' in DO:
            check(b)
        if 'rate' in DO:
            rate(b)
        if 'stills' in DO:
            stills(b)
        if 'clips' in DO:
            clips(b)
        b.close()
    n = len(J.RES); f = [r for r in J.RES if not r[1]]
    print('\n%d checks, %d passed, %d failed' % (n, n - len(f), len(f)))
    for r in f:
        print('  FAILED ' + r[0])
    (OUT / 'checks.json').write_text(json.dumps({'total': n, 'failed': [r[0] for r in f]}, indent=1))
