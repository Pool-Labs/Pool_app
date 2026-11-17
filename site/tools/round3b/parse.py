import json,sys,re
d=json.load(open(sys.argv[1])); tag=sys.argv[2]
t=d[0]['text'] if isinstance(d,list) else d
j=json.loads(t[:t.rindex('}')+1]) if isinstance(t,str) else t
seen={l.split('|')[1] for l in open('cands.txt') if '|' in l and not l.startswith('#')}
for r in j['structuredContent']['results']:
    if r['id'] in seen: continue
    key=re.search(r'photo-([0-9a-f-]+)\?',r['urls']['raw'])
    if not key: continue
    print(f"{tag}|{r['id']}|{key.group(1)}|{r['user']['name']}|{r['user']['username']}  # {(r.get('alt_description') or '')[:60]}")
