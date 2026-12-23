import json,collections,re,os,sys
C={k:v['tm'] for k,v in json.load(open('/home/claude/retro-games/releves/clubs-tm.json'))['clubs'].items()}
C.update(GUE=1397,ROU=1564,VAL=1424,BES=2967,CAN=895,TON=494,ALE=2618,AVI=23341,ROD=11273,ANN=30204,MUL=1774,BEA=3135,LOU=619,BOU=3549,DUN=9202,PER=8950,MAR=1165,CHV=6333,BRI=1777,EPI=10838,POI=30293,WAS=2257,SET=3520,LIB=2968,RIM=4111,SPE=3522)
T=json.load(open('/home/claude/work/tables.json'))['o']
D={k:[v[3]] for k,v in json.load(open('/home/claude/work/nat0304.json')).items()}
p='/home/claude/work/connus.json'
if os.path.exists(p): D=json.load(open(p))
done=set(map(tuple,json.load(open('/home/claude/work/faites.json')))) if os.path.exists('/home/claude/work/faites.json') else set()
S={};nm=collections.defaultdict(list)
for k,s in T.items():
    for d,l in(('d1','l1'),('d2','l2')):
        for c in s[l]:
            for x in s[d].get(c,[]): nm[x[0]].append(s['an']-x[2])
def cl(n,b):
    for y in D.get(n,[]):
        if abs(y-b)<=2: return None
    ys=sorted(set(nm[n])); g=[ys[0]]; r={}
    for y in ys:
        if y-g[-1]>2: g=[y]
        r[y]=g[0]
        g.append(y)
    return (n,r[b])
for k,s in T.items():
    for d,l in(('d1','l1'),('d2','l2')):
        for c in s[l]:
            e={cl(x[0],s['an']-x[2]) for x in s[d].get(c,[])}-{None}
            if e and (C[c],s['an']) not in done: S[(C[c],s['an'])]=S.get((C[c],s['an']),set())|e
if __name__=='__main__':
    U=set().union(*S.values());print('pages possibles',len(S),'personnes',len(U));left=set(U);o=[];m={}
    while left:
        b=max(S,key=lambda q:len(S[q]&left));g=S[b]&left
        if not g:break
        left-=g;o.append((b,len(g)))
        for t in(.8,.9,.95,.98,1):
            if len(U)-len(left)>=t*len(U):m.setdefault(t,len(o))
    print(m,'non couverts',len(left));json.dump([b for b,_ in o],open('/home/claude/work/ordre.json','w'))
    print(collections.Counter(n for _,n in o))
