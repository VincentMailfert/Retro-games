import json,glob,re,os
P=json.load(open('/home/claude/work/pages.json')) if os.path.exists('/home/claude/work/pages.json') else {}
bad={}
for f in glob.glob('/tmp/claude-tool-results/*/mcp-Firecrawl-blob-*.json'):
    try:d=json.load(open(f))
    except Exception:continue
    for o in d.get('ops',[]) if isinstance(d,dict) else []:
        u=re.search(r'kader/verein/(\d+)/saison_id/(\d+)',o.get('target') or '')
        if not u:continue
        k=u[1]+'/'+u[2]; L=[]
        def w(x):
            if isinstance(x,dict):
                for a,v in x.items():
                    if a=='markdown' and isinstance(v,str):L.append(v)
                    else:w(v)
            elif isinstance(x,list):
                for v in x:w(v)
        w(o)
        if not L:
            if k not in P: bad[k]=(o['status'],o.get('error'))
            continue
        rows=[]
        for m in re.finditer(r'\[([^\]\n]+)\]\(https://www\.transfermarkt\.com/[^/]+/profil/spieler/(\d+)[^)]*\) \|\n(.*?)(?=\n\|? ?(?:\d+|-) \||\n\n|$)',L[0],re.S):
            line=m[3].split('\n')[0];b=re.search(r'(\d\d)/(\d\d)/(\d{4})',line)
            rows.append([int(m[2]),m[1],int(b[3]) if b else None,re.findall(r'!\[([^\]]+)\]\([^)]*flagge/',line)])
        P[k]=rows
        if not rows: bad[k]='vide: '+L[0][:150]
json.dump(P,open('/home/claude/work/pages.json','w'),ensure_ascii=False)
json.dump([[int(x) for x in k.split('/')] for k,v in P.items() if v],open('/home/claude/work/faites.json','w'))
print(len(P),'pages',sum(map(len,P.values())),'lignes; petites',{k:len(v) for k,v in P.items() if len(v)<14});print('souci',len(bad),list(bad.items())[:12])
