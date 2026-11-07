"""Print the file list for republishing the v12 artifact with mcp__claude-artifacts__publish_files.
Usage: python3 tools/site-qa/publish-list.py [v12|v13]   (run from the repo root, after build.py; default v12)"""
import json, os, re, sys
VER = next((a for a in sys.argv[1:] if a.startswith('v')), 'v12')
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../prototypes', VER))
h = open(os.path.join(ROOT, 'index.html')).read()
refs = set(re.findall(r'assets/[A-Za-z0-9_./-]+\.(?:webp|png|jpg|jpeg|svg)', h))
for pat in (r"const ph=\[(.*?)\];", r"const FOC=\[(.*?)\];"):          # hero photos are named in the script
    for m in re.finditer(pat, h, re.S): refs |= {f'assets/photos/{n}.webp' for n in re.findall(r"\['([a-z0-9-]+)'", m.group(1))}
refs |= {f'assets/cards/{s}.webp' for s in ['pink', 'lime', 'navy', 'pearl', 'rings', 'water']}  # builder card looks
missing = [r for r in sorted(refs) if not os.path.exists(os.path.join(ROOT, r))]
if missing: sys.exit('missing: ' + ', '.join(missing))
files = [{'as': 'index.html', 'path': os.path.join(ROOT, 'index.html')}] + [{'as': r, 'path': os.path.join(ROOT, r)} for r in sorted(refs)]
print(json.dumps(files))
