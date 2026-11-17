#!/usr/bin/env python3
"""One-time conversion: the M2 phone page (pool-labs/pool-website, index.html, 16 Nov) -> the real site's sources.

That page was exported from the design board: it holds the same markup twice (a desktop frame and an iPhone frame,
classes .v-desk and .v-phone, swapped at 760 px) and the whole board's CSS. This script:

- keeps one copy of the markup (the iPhone one; the two are identical apart from ids);
- rewrites every .v-desk / .v-phone rule as the same rule inside @media (min-width:760px) / (max-width:759.98px),
  with the class swapped for .sc, so specificity and order stay exactly as they were;
- drops the rules that swapped the two copies;
- prunes rules whose selectors match nothing on this page (checked in a real browser), then keyframes and fonts that
  nothing uses any more;
- writes src/page.html, src/site.css, src/lfx.js, src/debug.js and copies the photos and fonts it uses to assets/.

Usage: python3 site/tools/from_board_page.py /path/to/pool-website/index.html
"""
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

import tinycss2

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = pathlib.Path(sys.argv[1])
SRCDIR = SRC.parent
DESK = '(min-width:760px)'
PHONE = '(max-width:759.98px)'

page = SRC.read_text()
styles = re.findall(r'<style>(.*?)</style>', page, re.S)
script = re.findall(r'<script>(.*?)</script>', page, re.S)[-1]
i = page.find('<div class="sc v-phone')
j = page.find('<script', i)
phone = page[i:j].strip()

# ---------- markup: one copy ----------
markup = re.sub(r'class="sc v-phone ', 'class="sc ', phone, count=1)

# ---------- css: .v-desk / .v-phone -> media queries ----------
def split_selectors(text):
    out, depth, cur = [], 0, ''
    for ch in text:
        if ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == ',' and depth == 0:
            out.append(cur.strip()); cur = ''
        else:
            cur += ch
    if cur.strip():
        out.append(cur.strip())
    return out

SWAP_RULES = {('.sc.v-desk', 'display:none'), ('.sc.v-desk', 'display:block'), ('.sc.v-phone', 'display:none')}


def decl_text(rule):
    return tinycss2.serialize(rule.content).strip().rstrip(';')


def convert(rules):
    """Returns a list of items: ('rule', media_or_None, [selectors], decls) or ('at', text) or ('media', cond, items)."""
    items = []
    for r in rules:
        if r.type == 'qualified-rule':
            sels = split_selectors(tinycss2.serialize(r.prelude))
            decls = decl_text(r)
            groups = {'': [], 'd': [], 'p': []}
            for s in sels:
                if (s, decls.replace(' ', '')) in SWAP_RULES:
                    continue
                if '.v-desk' in s:
                    groups['d'].append(s.replace('.v-desk', '.sc'))
                elif '.v-phone' in s:
                    groups['p'].append(s.replace('.v-phone', '.sc'))
                else:
                    groups[''].append(s)
            for k in ('', 'd', 'p'):
                if groups[k]:
                    items.append(('rule', {'': None, 'd': DESK, 'p': PHONE}[k], groups[k], decls))
        elif r.type == 'at-rule' and r.lower_at_keyword in ('media', 'supports'):
            cond = tinycss2.serialize(r.prelude).strip()
            if r.lower_at_keyword == 'supports':
                inner = tinycss2.parse_rule_list(r.content, skip_comments=True, skip_whitespace=True)
                items.append(('media', '@supports ' + cond, convert(inner)))
                continue
            inner = tinycss2.parse_rule_list(r.content, skip_comments=True, skip_whitespace=True)
            # the swap between the two copies goes
            if cond.replace(' ', '') == '(min-width:760px)':
                txt = tinycss2.serialize(r.content).replace(' ', '')
                if '.sc.v-desk{display:block}' in txt:
                    continue
            items.append(('media', cond, convert(inner)))
        elif r.type == 'at-rule':
            items.append(('at', r.lower_at_keyword, tinycss2.serialize([r]).strip()))
    return items


all_items = []
for css in styles:
    rules = tinycss2.parse_stylesheet(css, skip_comments=True, skip_whitespace=True)
    all_items += convert(rules)

# ---------- prune: test every selector against the page in a real browser ----------
def walk_selectors(items, acc):
    for it in items:
        if it[0] == 'rule':
            acc.update(it[2])
        elif it[0] == 'media':
            walk_selectors(it[2], acc)
    return acc

sels = sorted(walk_selectors(all_items, set()))
STATE = re.compile(r'::?(?:before|after|placeholder|selection|-webkit-[a-z-]+|-moz-[a-z-]+|hover|focus-visible|focus-within|focus|active|visited|marker)\b(?:\([^)]*\))?')
probe = {s: STATE.sub('', s) or '*' for s in sels}
tmp = pathlib.Path(tempfile.mkdtemp())
(tmp / 'p.html').write_text('<!doctype html><html><body>' + markup + '</body></html>')
(tmp / 'sels.json').write_text(json.dumps(probe))
js = tmp / 'probe.js'
js.write_text("""
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const p = await b.newPage();
  await p.goto('file://' + process.argv[2] + '/p.html');
  const probe = require(process.argv[2] + '/sels.json');
  const res = await p.evaluate((probe) => {
    const out = {};
    for (const [s, q] of Object.entries(probe)) {
      let hit = false;
      try { hit = q.trim() === '*' || q.trim() === '' || !!document.querySelector(q); } catch (e) { hit = true; }
      // html, body and :root rules always stay
      if (/^(html|body|:root|\\*)/.test(s.trim())) hit = true;
      out[s] = hit;
    }
    return out;
  }, probe);
  console.log(JSON.stringify(res));
  await b.close();
})();
""")
res = json.loads(subprocess.check_output(['node', str(js), str(tmp)], cwd='/home/claude/work').decode())


def prune(items):
    out = []
    for it in items:
        if it[0] == 'rule':
            keep = [s for s in it[2] if res.get(s)]
            if keep:
                out.append(('rule', it[1], keep, it[3]))
        elif it[0] == 'media':
            inner = prune(it[2])
            if inner:
                out.append(('media', it[1], inner))
        else:
            out.append(it)
    return out

items = prune(all_items)

# keyframes and fonts nobody uses any more
def serialize(items, indent=''):
    lines, cur_media, buf = [], None, []

    def flush():
        nonlocal buf, cur_media
        if not buf:
            return
        if cur_media:
            lines.append(indent + '@media ' + cur_media + '{')
            lines.extend(indent + '  ' + b for b in buf)
            lines.append(indent + '}')
        else:
            lines.extend(indent + b for b in buf)
        buf = []

    for it in items:
        if it[0] == 'rule':
            if it[1] != cur_media:
                flush(); cur_media = it[1]
            buf.append(','.join(it[2]) + '{' + it[3] + '}')
        else:
            flush(); cur_media = None
            if it[0] == 'media':
                head = it[1] if it[1].startswith('@') else '@media ' + it[1]
                lines.append(indent + head + '{')
                lines.extend(serialize(it[2], indent + '  ').split('\n'))
                lines.append(indent + '}')
            else:
                lines.append(indent + it[2])
    flush()
    return '\n'.join(l for l in lines if l.strip())

body_css = serialize([it for it in items if not (it[0] == 'at' and it[1] in ('keyframes', 'font-face'))])
used_text = body_css
kf = [it for it in items if it[0] == 'at' and it[1] == 'keyframes']
keep_kf = [it for it in kf if re.search(r'\b' + re.escape(re.match(r'@keyframes\s+([\w-]+)', it[2]).group(1)) + r'\b', used_text)]
ff = [it for it in items if it[0] == 'at' and it[1] == 'font-face']
fams = set(re.findall(r'font-family:\s*"([^"]+)"', ' '.join(f[2] for f in ff)))
used_fams = {f for f in fams if f in used_text}
keep_ff = [it for it in ff if re.search(r'font-family:\s*"([^"]+)"', it[2]).group(1) in used_fams]
css_out = '\n'.join(f[2] for f in keep_ff) + '\n' + body_css + '\n' + '\n'.join(k[2] for k in keep_kf) + '\n'

# ---------- js: the engine and the debug readout ----------
k = script.find('LFX.start(document);')
engine = script[:k].rstrip() + '\n'
debug = script[k + len('LFX.start(document);'):].strip() + '\n'

# ---------- assets ----------
assets = set(re.findall(r'(?:src|href)="([\w.-]+\.(?:webp|png|jpg|svg))"', markup))
assets |= set(re.findall(r'url\(([\w.-]+\.(?:woff2|webp|png|jpg|svg))\)', css_out))
(ROOT / 'assets').mkdir(exist_ok=True)
for a in sorted(assets):
    shutil.copy(SRCDIR / a, ROOT / 'assets' / a)
markup = re.sub(r'((?:src|href)=")([\w.-]+\.(?:webp|png|jpg|svg)")', r'\1assets/\2', markup)
css_out = re.sub(r'url\(([\w.-]+\.(?:woff2|webp|png|jpg|svg))\)', r'url(assets/\1)', css_out)

(ROOT / 'src' / 'page.html').write_text(markup + '\n')
(ROOT / 'src' / 'site.css').write_text(css_out)
(ROOT / 'src' / 'lfx.js').write_text(engine)
(ROOT / 'src' / 'debug.js').write_text(debug)
print('selectors', len(sels), 'kept', sum(1 for v in res.values() if v))
print('css', len(''.join(styles)), '->', len(css_out), 'keyframes', len(kf), '->', len(keep_kf), 'fonts', len(ff), '->', len(keep_ff))
print('assets', len(assets), 'markup', len(markup))
