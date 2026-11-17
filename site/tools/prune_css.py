#!/usr/bin/env python3
"""Drops CSS rules whose selectors match nothing in src/page.html (checked in Chrome), then keyframes and fonts that
nothing refers to any more. Rewrites src/site.css in place. Hover, focus and pseudo-element rules are judged by the
element they style. Run it after removing markup; it never touches src/site-extra.css.

Usage: python3 site/tools/prune_css.py
"""
import json
import pathlib
import re
import subprocess
import tempfile

import tinycss2

ROOT = pathlib.Path(__file__).resolve().parents[1]
css = (ROOT / 'src' / 'site.css').read_text()
page = (ROOT / 'src' / 'page.html').read_text()
STATE = re.compile(r'::?(?:before|after|placeholder|selection|-webkit-[a-z-]+|-moz-[a-z-]+|hover|focus-visible|focus-within|focus|active|visited|marker)\b(?:\([^)]*\))?')


def split_selectors(text):
    out, depth, cur = [], 0, ''
    for ch in text:
        depth += ch in '(['
        depth -= ch in ')]'
        if ch == ',' and depth == 0:
            out.append(cur.strip()); cur = ''
        else:
            cur += ch
    return out + ([cur.strip()] if cur.strip() else [])


def collect(rules, acc):
    for r in rules:
        if r.type == 'qualified-rule':
            acc.update(split_selectors(tinycss2.serialize(r.prelude)))
        elif r.type == 'at-rule' and r.lower_at_keyword in ('media', 'supports'):
            collect(tinycss2.parse_rule_list(r.content, skip_comments=True, skip_whitespace=True), acc)
    return acc

top = tinycss2.parse_stylesheet(css, skip_comments=True, skip_whitespace=True)
sels = sorted(collect(top, set()))
probe = {s: (STATE.sub('', s).strip() or '*') for s in sels}
tmp = pathlib.Path(tempfile.mkdtemp())
(tmp / 'p.html').write_text('<!doctype html><html><body>' + page + '</body></html>')
(tmp / 'sels.json').write_text(json.dumps(probe))
(tmp / 'probe.js').write_text("""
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
      try { hit = q === '*' || !!document.querySelector(q); } catch (e) { hit = true; }
      if (/^(html|body|:root|\\*)/.test(s)) hit = true;
      out[s] = hit;
    }
    return out;
  }, probe);
  console.log(JSON.stringify(res));
  await b.close();
})();
""")
res = json.loads(subprocess.check_output(['node', str(tmp / 'probe.js'), str(tmp)]).decode())


def emit(rules, indent=''):
    lines = []
    for r in rules:
        if r.type == 'qualified-rule':
            keep = [s for s in split_selectors(tinycss2.serialize(r.prelude)) if res.get(s)]
            if keep:
                lines.append(indent + ','.join(keep) + '{' + tinycss2.serialize(r.content).strip() + '}')
        elif r.type == 'at-rule' and r.lower_at_keyword in ('media', 'supports'):
            inner = emit(tinycss2.parse_rule_list(r.content, skip_comments=True, skip_whitespace=True), indent + '  ')
            if inner:
                lines.append(indent + '@' + r.lower_at_keyword + ' ' + tinycss2.serialize(r.prelude).strip() + '{')
                lines += inner
                lines.append(indent + '}')
        else:
            lines.append(indent + tinycss2.serialize([r]).strip())
    return lines

lines = emit(top)
body = '\n'.join(l for l in lines if not re.match(r'\s*@(keyframes|font-face)', l))
extra = (ROOT / 'src' / 'site-extra.css').read_text() if (ROOT / 'src' / 'site-extra.css').exists() else ''
used = body + extra
out = []
for l in lines:
    m = re.match(r'\s*@keyframes\s+([\w-]+)', l)
    if m and not re.search(r'\b' + re.escape(m.group(1)) + r'\b', used):
        continue
    m = re.match(r'\s*@font-face\{font-family:"([^"]+)"', l)
    if m and m.group(1) not in used:
        continue
    out.append(l)
new = '\n'.join(out) + '\n'
(ROOT / 'src' / 'site.css').write_text(new)
print('selectors', len(sels), 'kept', sum(res.values()), 'css', len(css), '->', len(new))
