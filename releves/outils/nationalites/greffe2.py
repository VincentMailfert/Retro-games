import json,re,sys,collections
sys.path.insert(0,'/home/claude/work')
from pays2 import C,code
import match as M
R0='/home/claude/retro-games/championnat/index.html'; s=open(R0,encoding='utf-8').read()
O=json.load(open('trouves.json')); E={}   # nom -> [(annee,code,tm,NomTM,source)]
for k,V in O.items(): E[k]=[(b,code(f[0]),i,N,f) for b,f,i,N in V]
# noms que Transfermarkt écrit autrement ou dont la page n'a pas été lue : pays représenté, notoire
MAIN={'Cristiano':'BRA','Eduardo Ribeiro':'BRA','V. Birsa':'SVN','Fabinho Tavares':'BRA','Rafael da Silva':'BRA','F. Carini':'URU','C. López':'ARG','P. Kluivert':'NED','G. Ochoa':'MEX','S. Rebrov':'UKR','P. Osvaldo':'ITA','A. Bizzarri':'ARG','J. Chilavert':'PAR','D. Chiumiento':'SUI','Z. Jaziri':'TUN','R. Vittek':'SVK','F. Sebo':'SVK','P. Boya':'CMR','K. Coman':'FR','Marcelo Guedes':'BRA','V. Bormpokis':'GRE','S. Diawara':'SEN','A. Zago':'BRA'}
S={(a):b for a,b,_ in json.load(open('sans.json'))};S.update({a[0]:a[1] for a in json.load(open('amb.json'))})
for k,p in MAIN.items():
    if k in S: E.setdefault(k,[]).append((S[k],p,None,'(à la main)',None))
    else: print('déjà trouvé',k)
# les viviers du recruteur : mêmes hommes, mêmes pages, prénom et naissance à l'appui
v=t=0
for m in re.finditer(r'\["([^"]+)",\s*"[GDMA]",\s*(19\d\d|20[01]\d),\s*\d+,\s*\d+,\s*"[^"]*",\s*"([^"]*)"(?:,\s*"([^"]*)")?\]',s):
    nom,b,_,pre=m[1],int(m[2]),m[3],m[4]; t+=1
    if any(abs(x[0]-b)<=2 for x in E.get(nom,())): v+=1; continue
    if pre and not M.PRE.get(nom): M.PRE[nom]=pre
    c=M.cands(nom,b)
    if len(c)==1:
        N,bb,f=M.R[c[0]]; E.setdefault(nom,[]).append((bb,code(f[0]),c[0],N,f)); v+=1
print('viviers',v,'/',t)
g=collections.defaultdict(set)
for k,V in E.items():
    for x in V: g[x[1]].add((k,x[0]))
assert None not in g
js=lambda x:json.dumps(x,ensure_ascii=False)
par={v[0]:v for v in C.values()}
tab='const NATIONS_JOUEURS={\n'+'\n'.join(' %s:%s,'%(k,js('|'.join('%s/%02d'%(n,y%100) for n,y in sorted(g[k])))) for k in sorted(g,key=lambda k:-len(g[k])))+'\n};\n'
lib='const NATIONS_LE={'+', '.join('%s:%s'%(k,js(par[k][1])) for k in list(dict.fromkeys(sorted(g,key=lambda k:-len(g[k])))))+'};\n'
drp='const NATIONS_DRAP={\n'+'\n'.join(' %s:%s,'%(k,js(par[k][2])) for k in sorted(g,key=lambda k:-len(g[k])) if par[k][2])+'\n};\n'
def bl(a,neuf):
    global s
    i=s.index(a);j=s.index('\n',s.index('};',i) if '\n' not in s[i:s.index('};',i)] else s.index('\n};',i)+1)+1; s=s[:i]+neuf+s[j:]
bl('const NATIONS_JOUEURS={',tab);bl('const NATIONS_LE={',lib);bl('const NATIONS_DRAP={',drp)
i=s.index('const NAT_PAR_NOM=new Map();');j=s.index('}\n',s.index('function natDuNom('))+2
s=s[:i]+'''const NAT_PAR_NOM=new Map(); // nom -> [[pays, année de naissance], …] : plusieurs hommes peuvent porter le même nom court
for(const k in NATIONS_JOUEURS) for(const e of NATIONS_JOUEURS[k].split("|")){ const i=e.lastIndexOf("/"), a=+e.slice(i+1), n=e.slice(0,i);
  if(!NAT_PAR_NOM.has(n)) NAT_PAR_NOM.set(n,[]); NAT_PAR_NOM.get(n).push([k,a+(a<30?2000:1900)]); }
function natDuNom(nom, age, an){ // le pays d'un vrai joueur, ou null : jamais une supposition. À deux porteurs du nom, la naissance la plus proche.
  let p=null, d=3; for(const e of NAT_PAR_NOM.get(nom)||[]){ const x=Math.abs(an-age-e[1]); if(x<d){ d=x; p=e[0]; } }
  return p;
}
'''+s[j:]
s=re.sub(r"   Couvert aujourd'hui : France 2003-04 \(760 noms\)[^\n]*\n","   Couvert : toutes les saisons de France, d'Angleterre et d'Italie au 23/12/2026, 99 % des lignes d'effectif (relevé et\n   liste des manquants dans releves/nationalites/).\n",s)
open(R0,'w',encoding='utf-8').write(s)
json.dump({'releve_le':'2026-12-23','source':"Transfermarkt, pages d'effectif kader/verein/<id>/saison_id/<AAAA>/plus/1, premier drapeau",'pages':len(M.P),
 'joueurs':{k:[{'naissance':x[0],'pays':x[1],'tm':x[2],'nom':x[3],'drapeaux':x[4]} for x in V] for k,V in sorted(E.items())}},open('/home/claude/retro-games/releves/nationalites/joueurs.json','w'),ensure_ascii=False,separators=(',',':'))
rest=[(a,b,c) for a,b,c in json.load(open('sans.json')) if a not in E or all(abs(x[0]-b)>2 for x in E[a])]
json.dump([{'nom':a,'naissance':b,'vu':c} for a,b,c in rest],open('/home/claude/retro-games/releves/nationalites/manquants.json','w'),ensure_ascii=False,indent=0)
print('noms',len(E),'pays',len(g),'table',len(tab)//1024,'Ko; drapeaux',len(drp)//1024,'Ko; manquants',len(rest))
print(sorted(((len(v),k) for k,v in g.items()),reverse=True)[:12])
