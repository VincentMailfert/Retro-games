import json,re,unicodedata,collections,glob
W='/home/claude/work/'
import sys;sys.path.insert(0,W)
from plan import C,T
J=json.load(open(W+'tables.json'));PRE=J['pre'];P=json.load(open(W+'pages.json'))
TR=str.maketrans({'ø':'o','ł':'l','ß':'ss','đ':'d','ı':'i','æ':'ae','œ':'oe','ð':'d','þ':'th',"'":'','’':'','`':'','´':''})
def n(x): return re.sub(r'[^a-z ]',' ',''.join(c for c in unicodedata.normalize('NFKD',x.lower().translate(TR)) if not unicodedata.combining(c))).split()
R={}
for k,rows in P.items():
    for t,nom,b,f in rows:
        if b and f: R[t]=(nom,b,f)
idx=collections.defaultdict(set)
for t,(nom,b,f) in R.items():
    for w in set(n(nom)): idx[w].add(t)
par=collections.defaultdict(set)
for k,rows in P.items():
    for r in rows: par[k].add(r[0])
rel=collections.defaultdict(set)
for f in glob.glob('/home/claude/retro-games/releves/*/joueurs.json'):
    def walk(o):
        if isinstance(o,dict):
            if 'tm' in o and 'court' in o:
                if o['tm'] and o.get('retenu',True) and o.get('naissance'): rel[o['court']].add((o['tm'],int(str(o['naissance'])[:4])))
            else:
                for v in o.values(): walk(v)
        elif isinstance(o,list):
            for v in o: walk(v)
    walk(json.load(open(f)))
def cands(nom,b,pool=None,d=1):
    t=n(nom); 
    if not t: return []
    ini=None; reste=t[:]
    if '.' in nom:
        ini=t[0]; reste=t[1:]
        while len(reste)>1 and len(reste[0])==1: reste=reste[1:]
    if not reste: return []
    pre=n(PRE.get(nom,'') or '')
    o=[]
    for i in idx.get(reste[-1],()):
        if pool is not None and i not in pool: continue
        N,bb,f=R[i]; w=n(N)
        if abs(bb-b)>d: continue
        if not all(x in w for x in reste): 
            if ''.join(reste) not in ''.join(w): continue
        if ini and not w[0].startswith(ini[0]): 
            if not(pre and pre[0] in w): continue
        ok=bool(pre) and w[0][:3]==pre[0][:3] or bool(pre) and pre[0] in w
        if pool is None:                       # hors de la page du club : plus exigeant
            if ini and pre and not ok: continue
            if not ini and not(w==t or w==pre+t): continue
        o.append((i,bool(pre) and pre[0] in w, w==t or w==reste))
    for q in(1,2):
        if len(o)>1:
            x=[c for c in o if c[q]]; o=x or o
    return [c[0] for c in o]
pers=collections.defaultdict(list)
for k,s in T.items():
    for d,l in(('d1','l1'),('d2','l2')):
        for c in s[l]:
            for x in s[d].get(c,[]): pers[x[0]].append((s['an']-x[2],C[c],s['an'],k,c))
OUT={};amb=[];sans=[];tot=lig=0
for nom,L in pers.items():
    L.sort(); G=[]
    for e in L:
        if G and e[0]-G[-1][-1][0]<=2 and e[0]-G[-1][0][0]<=3: G[-1].append(e)
        else: G.append([e])
    for g in G:
        tot+=len(g); b=round(sum(e[0] for e in g)/len(g)); ids=set()
        r={t for t,y in rel.get(nom,()) if min(abs(y-e[0]) for e in g)<=1 and t in R}
        if len(r)==1: ids=r
        vus={}
        for e in g:
            cc=cands(nom,e[0],par.get('%d/%d'%(e[1],e[2]),set()))
            if len(cc)==1: vus.setdefault(cc[0],[]).append(e)
        if vus: ids=set(vus)|(ids if len(vus)>1 else set())
        if len(ids)!=1 and not r:
            cc=set()
            for y in {e[0] for e in g}: cc|=set(cands(nom,y))
            if len(ids)==0: ids=cc
        fl={R[i][2][0] for i in ids}
        if len(ids)>=1 and len(fl)==1 and len(ids)<=2:
            i=sorted(ids)[0]; OUT.setdefault(nom,[]).append([R[i][1],R[i][2],i,R[i][0]]); lig+=len(g)
        elif len(vus)>1 and len({R[i][1] for i in vus})==len(vus):
            for i in vus: OUT.setdefault(nom,[]).append([R[i][1],R[i][2],i,R[i][0]])
            lig+=len(g)
        elif ids: amb.append((nom,b,[(i,)+R[i] for i in ids],[e[3:] for e in g][:3]))
        else: sans.append((nom,b,[e[3:] for e in g]))
if __name__=='__main__':
    json.dump({k:[v[0] for v in V] for k,V in OUT.items()},open(W+'connus.json','w'))
    json.dump(OUT,open(W+'trouves.json','w'),ensure_ascii=False)
    json.dump(sans,open(W+'sans.json','w'),ensure_ascii=False);json.dump(amb,open(W+'amb.json','w'),ensure_ascii=False)
    print('joueurs tm',len(R),'trouvés',sum(map(len,OUT.values())),'sans',len(sans),'ambigus',len(amb),'lignes %d/%d %.1f%%'%(lig,tot,100*lig/tot))
    # verif contre le relevé 2003-04
    V=json.load(open(W+'nat0304.json')); bad=[(k,v,OUT.get(k)) for k,v in V.items() if not any(o[2]==v[1] for o in OUT.get(k,[]))]
    print('écarts avec 2003-04 :',len(bad),bad[:6])
    # contrôle : méthode et prénoms
    import random
    glo=[];pb=[]
    for nom,V in OUT.items():
        for b,f,i,N in V:
            onclub=any(i in par.get('%d/%d'%(e[1],e[2]),()) for e in pers[nom]); inrel=any(t==i for t,_ in rel.get(nom,()))
            if not onclub and not inrel: glo.append((nom,b,N,f[0],pers[nom][0][3:],PRE.get(nom)))
            p=n(PRE.get(nom) or '');w=n(N)
            if p and p[0] not in w and w[0][:3]!=p[0][:3]: pb.append((nom,PRE.get(nom),N,b,f[0],inrel,onclub))
    print('hors page ni relevé',len(glo));random.seed(4);[print(' ',x) for x in random.sample(glo,25)]
    print('prénoms discordants',len(pb));[print(' ',x) for x in random.sample(pb,min(45,len(pb)))]
