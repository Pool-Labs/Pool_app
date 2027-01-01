"""LOCKED.json: every id he has rated, kept or cut, from R11 on, so no round asks him again (his call, 29 Dec: "stop repeating the
features that I already kept or cut"). Sources: every version of r11/–r19/'s review panel config (switcher.js RATE and KEEPS, from git
history), the KEEPCUT id lists in DESIGN-PLAN.md, and the ratings recorded in DESIGN-PLAN.md, BUILD-NOTES.md and rNN/RATINGS.md.
Each id keeps the rounds it appeared in and his answers where they're recorded.
usage: python3 r20/tools/locked.py   (writes LOCKED.json at the repo root)"""
import subprocess, re, json, pathlib, collections
ROOT = pathlib.Path(__file__).resolve().parents[2]
DIRS = ['r11', 'r12', 'r13', 'r13b', 'r13c', 'r13c2', 'r14', 'r15', 'r16', 'r17', 'r17c', 'r17d', 'r17g', 'r18', 'r18d', 'r18f', 'r19']


def git(*a):
    return subprocess.run(['git', '-C', str(ROOT)] + list(a), capture_output=True, text=True).stdout


def parse(src):
    out = {'rate': [], 'keep': [], 'handle': None}
    m = re.search(r"var RATE = (\[.*?\]);\n", src, re.S)
    if m:
        out['rate'] = re.findall(r"\['([^']+)',\s*'((?:[^'\\]|\\.)*)'", m.group(1))
    m = re.search(r"var KEEPS = (\[.*?\]);\n", src, re.S)
    if m:
        body = m.group(1)
        pairs = re.findall(r"\['([^']+)',\s*'((?:[^'\\]|\\.)*)'", body)
        out['keep'] = pairs if pairs else [(x, x) for x in re.findall(r"'([^']+)'", body)]
    h = re.search(r"handle: '([^']+)'", src)
    out['handle'] = h.group(1) if h else None
    return out


def main():
    rate, keep = collections.OrderedDict(), collections.OrderedDict()

    def add(book, i, label, rnd):
        e = book.setdefault(i, {'label': label, 'rounds': [], 'answers': []})
        if rnd not in e['rounds']:
            e['rounds'].append(rnd)
    for d in DIRS:
        for c in reversed(git('log', '--format=%h', '--', d + '/switcher.js').split()):
            p = parse(git('show', c + ':' + d + '/switcher.js'))
            rnd = p['handle'] or d
            for i, l in p['rate']:
                add(rate, i, l, rnd)
            for i, l in p['keep']:
                add(keep, i, l, rnd)
    # from R20a on, a round's ids live in its rate.json; they lock once he has rated it (the round has a RATINGS.md)
    for f in sorted(ROOT.glob('r2*/rate.json')):
        if (f.parent / 'RATINGS.md').exists():
            rj = json.loads(f.read_text())
            for it in rj['items']:
                add(keep if it['kind'] == 'keep' else rate, it['id'], it['short'], rj['round'])
    plan = (ROOT / 'DESIGN-PLAN.md').read_text()
    notes = (ROOT / 'BUILD-NOTES.md').read_text()
    ratings = {str(f.relative_to(ROOT)): f.read_text() for f in sorted(ROOT.glob('r[12]*/RATINGS.md'))}
    # the KEEPCUT id lists in the plan ("KEEPCUT ids: a b c"), with the round of the row they sit in
    for row in plan.split('\n'):
        rm = re.match(r'\| (\d+b?|3b|3c) \| (R\d+[a-z]?) \|', row)
        rnd = rm.group(2).lower() if rm else 'plan'
        for lst in re.findall(r'KEEPCUT ids: ([a-z0-9 ]+)', row):
            for i in lst.split():
                add(keep, i, i, rnd)
    # his answers, wherever they're recorded
    texts = [('DESIGN-PLAN.md', plan), ('BUILD-NOTES.md', notes)] + list(ratings.items())
    for i, e in rate.items():
        for src, t in texts:
            for m in re.finditer(r'(?<![A-Za-z0-9-])' + re.escape(i) + r'(?![A-Za-z0-9-])\s*\**\s*(yes|no)(?: (\d+(?:\.\d)?))?', t):
                a = (m.group(1) + (' ' + m.group(2) if m.group(2) else '')).strip()
                if {'answer': a, 'in': src} not in e['answers']:
                    e['answers'].append({'answer': a, 'in': src})
    for i, e in keep.items():
        for src, t in texts:
            for m in re.finditer(r'(?<![a-z0-9])' + re.escape(i) + r'=(keep|cut)', t):
                if {'answer': m.group(1), 'in': src} not in e['answers']:
                    e['answers'].append({'answer': m.group(1), 'in': src})
            # list forms: "KEEPCUT a b c = keep; d, e = cut" and "a, b = keep; c = cut"
            for seg in re.findall(r'KEEPCUT ([^.|]*)', t):
                for part in seg.split(';'):
                    m = re.match(r'\s*([a-z0-9 ,]+?)\s*\**=\s*(keep|cut)', part.replace('**', ''))
                    if m and i in re.split(r'[ ,]+', m.group(1).strip()) and {'answer': m.group(2), 'in': src} not in e['answers']:
                        e['answers'].append({'answer': m.group(2), 'in': src})
    # answers recorded in words rather than as id=answer: the plan's rows ("All seven keep-or-cuts kept", "Kept: ...") and the ratings he
    # pasted in chat for 19k, 19l and 19m (27–29 Dec), as the round briefs record them
    WORDS = {
        'rate': {'EMPTY': 'yes, option 1 (29 Dec)', 'INVITE': 'yes 8 (19l, 28 Dec)', 'JOIN': 'yes 8 (19l, 28 Dec)', 'GWALLET': 'yes 7 (19l)', 'OPT': 'yes 7, option 3 (19l)',
                 'ASK': 'yes 7 (19k)', 'TEAM': 'yes 8 (19k)', 'WALLET': 'yes (19k)',
                 'LIMITS': 'yes 7, option 1, but no limits by default (20a)', 'DECLINE': 'yes 7 (20a)', 'SHARE': 'yes 7 (20a)', 'LEAVE': 'yes 7 (20a)', 'ENDING': 'yes 7, option 1 (20a)',
                 'RETURNED': 'yes (20a)', 'CARD': 'yes 8, option a (20a)', 'WATER': 'yes 8, option 1 (20b)', 'KEPT': 'yes 7, new words (20b)', 'NOLIMIT': 'yes 7 (20b)', 'ASKED': 'yes 7 (20b)',
                 'YOU': 'yes 7, option 1 (20c)', 'SETTINGS': 'yes 7, no Start a Pool there (20c)', 'DELETE': 'yes 8 (20c)', 'ALERTS': 'yes 7 (20c)', 'BLANK': 'no, redo (20c)', 'LOADING': 'no, he did not see what it was (20c)', 'TROUBLE': 'yes (20c)',
                 'START': 'yes 7, option 1, for now: switch to the examples if people take Pool for a photo app (20d)'},
        'keep': {'stillwater': 'keep', 'feedend': 'keep', 'facedrops': 'keep', 'tiles': 'keep', 'drift': 'keep', 'toss': 'keep', 'wave': 'keep', 'ripple': 'cut', 'quiet': 'cut', 'kaylanote': 'keep', 'sticker': 'keep',
                 'teamreply': 'keep', 'facedrop': 'keep', 'codefill': 'keep', 'softask': 'keep', 'autotimeline': 'keep', 'talkperson': 'keep', 'pathstart': 'keep', 'fancards': 'keep',
                 'cannonball': 'keep', 'splashsound': 'keep', 'coverprompt': 'keep', 'setupmine': 'keep (renamed Deposit)', 'webwater': 'keep', 'ogcard': 'keep', 'zoomopen': 'keep',
                 'faces floating on the water': 'cut', 'water and Add at the thumb': 'cut', 'pull-down waterline': 'cut', 'Drippy floating on the water': 'cut',
                 'Drippy pill only when needed': 'cut', 'word stickers': 'cut', 'the drop from their face': 'keep', 'Drippy in the composer': 'keep', 'hold to approve': 'keep',
                 'double-tap to stick': 'keep', 'throw a sticker': 'keep', 'flip': 'cut', 'peel': 'keep', 'contribution rings': 'keep', 'surprise looks': 'keep', 'streak penalty': 'keep',
                 'sticker reactions': 'keep', 'Drippy pill and hold to approve': 'keep', 'nearby radar': 'keep', 'haptic crescendo': 'keep',
                 'water at the bottom, 0.3pt per dollar': 'keep', 'the white bar floating in the water': 'keep', 'the drop from their face (crater, crown, jet)': 'keep',
                 'receipt rows for money (1)': 'keep', 'moments as the big objects (2)': 'keep', 'Drippy’s popover from its button': 'keep', 'the round glass you hold to approve': 'keep',
                 'die-cut object stickers from the photos': 'keep', 'throw a sticker in an arc': 'keep', 'one merged page (bubbles, big photo moments, receipt rows)': 'keep',
                 'the bar floating inside the water': 'keep', 'make a sticker from your photo': 'keep', 'face cut-out stickers': 'keep', 'drag a sticker and slap it on': 'keep'}}
    for kind, book in (('rate', rate), ('keep', keep)):
        for i, a in WORDS[kind].items():
            if i in book and not any(x['answer'].split(' ')[0] == a.split(' ')[0] for x in book[i]['answers']):
                book[i]['answers'].append({'answer': a, 'in': 'his ratings as the plan and the round briefs record them'})
    out = {'about': 'Every id he has rated, kept or cut (R11 on). A round\'s rate.json may not name any of these, as a rating or as a keep-or-cut piece; r20/tools/judge20.py fails a round that does. Regenerate with python3 r20/tools/locked.py.',
           'rate': rate, 'keep': keep}
    (ROOT / 'LOCKED.json').write_text(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
    print('LOCKED.json:', len(rate), 'rated ids,', len(keep), 'keep-or-cut ids;',
          sum(1 for e in rate.values() if e['answers']), '/', sum(1 for e in keep.values() if e['answers']), 'with an answer on record')


if __name__ == '__main__':
    main()
