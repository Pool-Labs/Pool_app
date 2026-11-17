import json, sys, re
STOCK = re.compile(r'concept|lifestyle|copy space|leisure|modern technology|multiethnic|multiracial|multi-ethnic|happy young|cheerful|beautiful|attractive|cute|business', re.I)
BAD = re.compile(r'beer|wine|drink|glass|cocktail|toast|bottle|alcohol|bar\b|pub|champagne|smok|cigar|vape|bikini|swim', re.I)
STOCKUSERS = {'silverkblack', 'ourwhiskyfoundation', 'misunderstoodwhiskey', 'lookagaindigital', 'mosesmroldan'}
seen = set()
for l in open(sys.argv[1]):
    if '|' in l: seen.add(l.split('|')[1])
for path, tag in zip(sys.argv[2::2], sys.argv[3::2]):
    t = json.load(open(path))
    t = t[0]['text'] if isinstance(t, list) else t
    j = json.loads(t[:t.rindex('}') + 1])
    for r in j['structuredContent']['results']:
        if r['id'] in seen: continue
        seen.add(r['id'])
        txt = ' '.join(filter(None, [r.get('description'), r.get('alt_description')]))
        if BAD.search(txt) or STOCK.search(txt) or r['user']['username'] in STOCKUSERS: continue
        k = re.search(r'photo-([0-9a-f-]+)\?', r['urls']['raw'])
        if not k: continue
        print(f"{tag}|{r['id']}|{k.group(1)}|{r['user']['name']}|{r['user']['username']}|{(r.get('alt_description') or '')[:50]}")
