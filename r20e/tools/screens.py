"""The Screens tab (/rate/?tab=screens): every screen so far, grouped by flow, as pictures that open live.
usage: python3 r20e/tools/screens.py [only=id,id]   writes r20e/screens.json and r20e/rate/scr/<id>.webp (needs a server on :8765 at the repo root)"""
import sys, json, pathlib, io
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parents[2]; OUT = ROOT / 'r20e' / 'rate' / 'scr'; OUT.mkdir(parents=True, exist_ok=True)
V = '/r20e/?'; NW = 'new=1&s=home&picks=trips,nights&d='; CB = 's=pool&p=cabin'; TR = 'new=1&path=invited&s=pool&p=cabin&first=1&trust='
# id, name, link, ms before the picture, an optional line
G = [
    ('Your first minute', [
        ('welcome', 'Welcome', 's=welcome', 3200), ('phone', 'Your number', 's=signup&at=phone', 2200), ('name', 'Your name', 's=signup&at=name', 2200),
        ('face', 'Your face', 's=signup&at=face', 2200), ('at', 'Your @', 's=signup&at=at', 2200), ('ask', 'What you share money for', 's=signup&at=ask', 2200),
        ('empty', 'Home, no Pools yet', 'new=1&s=home', 4000)]),
    ('Your card and the check', [
        ('why', 'Why we check', TR + 'why', 2800), ('details', 'Your details', TR + 'details', 2800), ('bank', 'Your bank', TR + 'bank', 2800),
        ('ready', 'Your card is ready', TR + 'check', 7000), ('team', 'Message the founder', 's=home&r19=person', 3400)]),
    ('Your Pools', [
        ('home', 'Pools', 's=home', 2600), ('pool', 'A Pool', 's=pool&p=fd', 3000), ('pick', 'Deposit to which Pool', 's=pick', 2200),
        ('fill', 'Fill the card', 's=review&p=fd&amt=40', 2800), ('peel', 'Peel a new look', 's=pool&p=fd&r16=unlock', 3400), ('ice', 'A frozen streak', 's=pool&p=fd&r16=freeze', 6500)]),
    ('Starting and inviting', [
        ('np1', 'Name it', 's=new&step=1', 2600), ('np2', 'Make it yours', 's=new&step=2', 2600), ('np3', 'Who’s in', 's=new&step=3', 2600), ('np4', 'How money works', 's=new&step=4', 2600),
        ('imsg', 'The invite in Messages', 's=imsg', 2600), ('invite', 'The invite', 's=invite', 3000), ('web', 'The invite without Pool', 's=invite&app=0', 3000), ('first', 'Just jumped in', CB + '&first=1', 3000)]),
    ('Friends and plans', [
        ('moments', 'Moments', 's=moments', 2600), ('friend', 'A friend', 's=friend&who=nia', 2600), ('inbox', 'Messages', 's=inbox', 2600), ('dm', 'A chat', 's=dm&who=nia', 2600),
        ('discover', 'Discover', 's=discover', 3400), ('hangout', 'A hangout', 's=dx-open', 2800), ('start', 'Start a hangout', 's=dx-start', 2600)]),
    ('Wallet and paying', [
        ('card', 'Your card', CB + '&r20=card', 3200), ('ice-card', 'A frozen card', CB + '&r20=card&frozen=1', 4200), ('decline', 'A declined card', CB + '&r20=decline&why=place&open=1', 3400), ('pay', 'Tap to pay', 's=card&p=fd&r15=pay', 2400), ('tapped', 'After you pay', 's=pool&p=fd&r15=tap', 2600)]),
    ('Money out', [
        ('settings', 'Pool settings', CB + '&r20=settings', 2800), ('withdraw', 'Withdraw', CB + '&r20=water&amt=40', 3400), ('leave', 'Leaving a Pool', CB + '&r20=leave', 3000),
        ('ending', 'A Pool ends', CB + '&r20=recap', 7500), ('account', 'Your Pool account', CB + '&r20=kept', 3400), ('returned', 'A deposit sent back', CB + '&r20=returned&open=1', 3200)]),
    ('You', [('you', 'You', 's=you', 3200), ('you-set', 'Settings', 's=you&c=settings', 2800), ('you-money', 'Banks and Pool account', 's=you&c=money', 2800), ('you-cards', 'Your cards', 's=you&c=cards', 2800),
        ('you-details', 'Your details', 's=you&c=details', 2800), ('you-privacy', 'Privacy and security', 's=you&c=privacy', 2800), ('you-delete', 'Delete your account', 's=you&c=delete', 2800), ('you-gone', 'After you delete', 's=you&c=gone', 5200)]),
    ('Someone new', [('new-moments', 'Moments: your photos start it', NW + 'moments&start=1', 3400), ('new-moments2', 'Moments: examples, if photos confuse people', NW + 'moments&start=2', 2800), ('new-photos', 'After you pick photos', NW + 'moments&start=1&on=next', 3400), ('new-messages', 'Messages: who are your 3?', NW + 'inbox', 2800), ('new-three', 'Your 3, ready to invite', NW + 'inbox&on=next', 2800), ('new-discover', 'Discover, three to start', NW + 'discover', 3400)]),
    ('Notifications', [('alerts', 'On your Lock Screen', 's=home&c=lock', 3000), ('alerts-hold', 'Held open', 's=home&c=lock&hold=spend', 4600), ('alerts-live', 'A plan tonight', 's=home&c=lock&live=1', 3000), ('alerts-set', 'What you hear about', 's=you&c=notif', 2800)]),
    ('Opening Pool and trouble', [('opening', 'Tap Pool to open it', 's=home&d=open', 2400), ('wait-pour', 'A long first load: pour', 's=home&d=open&net=first&go=1&play=1', 5600), ('wait-drop', 'A long first load: drop', 's=home&d=open&net=first&go=1&play=2', 5600), ('wait-pump', 'A long first load: pump', 's=home&d=open&net=first&go=1&play=3', 5200), ('caught', 'All caught up', 's=moments&c=caught', 4000), ('offline', 'Offline', 's=home&c=offline', 2800), ('bank-out', 'Bank signed out', 's=you&c=bank', 3600), ('pending', 'A pending payment', 's=pool&p=cabin&c=pending', 3000)]),
]


def main():
    only = set(sum([a[5:].split(',') for a in sys.argv[1:] if a.startswith('only=')], []))
    out, bad = [], []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for gname, L in G:
            S = []
            for t in L:
                sid, name, q, ms = t[:4]
                S.append(dict(id=sid, name=name, url=V + q, img='/r20e/rate/scr/%s.webp' % sid, **({'note': t[4]} if len(t) > 4 else {})))
                if only and sid not in only: continue
                pg = b.new_page(viewport=dict(width=390, height=844), device_scale_factor=2, has_touch=True, is_mobile=True)
                er = []; pg.on('pageerror', lambda e: er.append(str(e))); pg.goto('http://localhost:8765' + V + q); pg.wait_for_timeout(ms)
                im = Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((520, 1125), Image.LANCZOS); im.save(OUT / (sid + '.webp'), 'WEBP', quality=80, method=6)
                if er: bad.append((sid, er[:1]))
                pg.close()
            out.append(dict(name=gname, screens=S))
        b.close()
    (ROOT / 'r20e' / 'screens.json').write_text(json.dumps(dict(groups=out), ensure_ascii=False, indent=1) + '\n')
    print(sum(len(g['screens']) for g in out), 'screens', bad)


main()
