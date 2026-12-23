import json,re
R='/home/claude/retro-games/championnat/index.html'
s=open(R,encoding='utf-8').read()
D=json.load(open('/home/claude/work/nat0304.json'))
# nom TM -> code, article+nom, dessin
C={}
def V(*c): return 'v:'+','.join(c)
def H(*c): return 'h:'+','.join(c)
st=lambda x,y,r,c:'*%s,%s,%s,%s'%(x,y,r,c)
C.update({
'France':('FR',"la France",''),'Italy':('ITA',"l'Italie",''),
'Senegal':('SEN','le Sénégal',V('#00853f','#fdef42','#e31b23')+st(15,10,4,'#00853f')),
"Cote d'Ivoire":('CIV',"la Côte d'Ivoire",V('#f77f00','#fff','#009e60')),
'Brazil':('BRA','le Brésil','h:#009b3a+<path d="M15 2 27 10 15 18 3 10z" fill="#fedf00"/><circle cx="15" cy="10" r="4.4" fill="#002776"/>'),
'Algeria':('ALG',"l'Algérie",V('#006233','#fff')+'+<circle cx="15" cy="10" r="4.6" fill="#d21034"/><circle cx="16.4" cy="10" r="3.7" fill="#fff"/>'+st(17.6,10,2.3,'#d21034')),
'Morocco':('MAR','le Maroc','h:#c1272d'+st(15,10.4,5,'#006233')),
'Argentina':('ARG',"l'Argentine",H('#74acdf','#fff','#74acdf')+'+<circle cx="15" cy="10" r="2.4" fill="#f6b40e"/>'),
'Cameroon':('CMR','le Cameroun',V('#007a5e','#ce1126','#fcd116')+st(15,10,3.4,'#fcd116')),
'Mali':('MLI','le Mali',V('#14b53a','#fcd116','#ce1126')),
'Portugal':('POR','le Portugal','h:#e42518+<rect width="12" height="20" fill="#046a38"/><circle cx="12" cy="10" r="4" fill="#ffe900"/><circle cx="12" cy="10" r="2.2" fill="#e42518"/>'),
'Tunisia':('TUN','la Tunisie','h:#e70013+<circle cx="15" cy="10" r="6" fill="#fff"/><circle cx="15" cy="10" r="4.4" fill="#e70013"/><circle cx="16.2" cy="10" r="3.5" fill="#fff"/>'+st(16.8,10,2.3,'#e70013')),
'Togo':('TOG','le Togo',H('#006a4e','#ffce00','#006a4e','#ffce00','#006a4e')+'+<rect width="12" height="12" fill="#d21034"/>'+st(6,6,4,'#fff')),
'Switzerland':('SUI','la Suisse','h:#d52b1e+<path d="M13 4h4v4h4v4h-4v4h-4v-4H9V8h4z" fill="#fff"/>'),
'Guinea':('GUI','la Guinée',V('#ce1126','#fcd116','#009460')),
'Burkina Faso':('BFA','le Burkina Faso',H('#ef2b2d','#009e49')+st(15,10,4,'#fcd116')),
'Czech Republic':('CZE','la République tchèque',H('#fff','#d7141a')+'+<path d="M0 0 15 10 0 20z" fill="#11457e"/>'),
'Serbia':('SRB','la Serbie',H('#c6363c','#0c4076','#fff')),
'Congo':('CGO','le Congo','h:#fbde4a+<path d="M0 0H20L0 20z" fill="#009543"/><path d="M30 20H10L30 0z" fill="#dc241f"/>'),
'DR Congo':('COD','la RD Congo','h:#007fff+<path d="M0 20 30 0" stroke="#f7d618" stroke-width="7"/><path d="M0 20 30 0" stroke="#ce1021" stroke-width="4.6"/>'+st(5.5,5.5,3.6,'#f7d618')),
'Nigeria':('NGA','le Nigeria',V('#008751','#fff','#008751')),
'Gabon':('GAB','le Gabon',H('#009e60','#fcd116','#3a75c4')),
'Sweden':('SWE','la Suède','h:#006aa7+<path d="M8 0h4v8h18v4H12v8H8v-8H0V8h8z" fill="#fecc00"/>'),
'Madagascar':('MAD','Madagascar',H('#fc3d32','#007e3a')+'+<rect width="10" height="20" fill="#fff"/>'),
'Belgium':('BEL','la Belgique',V('#000','#fae042','#ed2939')),
'Spain':('ESP',"l'Espagne",'h:#aa151b+<rect y="5" width="30" height="10" fill="#f1bf00"/>'),
'Poland':('POL','la Pologne',H('#fff','#dc143c')),
'Montenegro':('MNE','le Monténégro','h:#d4af37+<rect x="1.5" y="1.5" width="27" height="17" fill="#c40308"/><path d="M10 7l5 2 5-2-2 6h-6z" fill="#d4af37"/>'),
'Norway':('NOR','la Norvège','h:#ba0c2f+<path d="M7 0h6v7h17v6H13v7H7v-7H0V7h7z" fill="#fff"/><path d="M8.6 0h2.8v8.6H30v2.8H11.4V20H8.6v-8.6H0V8.6h8.6z" fill="#00205b"/>'),
'Greece':('GRE','la Grèce',H(*(['#0d5eaf','#fff']*4+['#0d5eaf']))+'+<rect width="11.1" height="11.1" fill="#0d5eaf"/><path d="M4.4 0h2.2v4.4h4.5v2.3H6.6v4.4H4.4V6.7H0V4.4h4.4z" fill="#fff"/>'),
'Croatia':('CRO','la Croatie',H('#f00','#fff','#171796')+'+<path d="M12 5h6v7l-3 2-3-2z" fill="#f00"/><path d="M12 5h2v2h-2zM16 5h2v2h-2zM14 7h2v2h-2zM12 9h2v2h-2zM16 9h2v2h-2z" fill="#fff"/>'),
'Zimbabwe':('ZIM','le Zimbabwe',H('#006400','#ffd200','#d40000','#000','#d40000','#ffd200','#006400')+'+<path d="M0 0 13 10 0 20z" fill="#fff"/>'+st(4.5,10,3.2,'#d40000')),
'South Africa':('RSA',"l'Afrique du Sud",H('#de3831','#fff','#002395')+'+<path d="M0 0 11 7.5H30v5H11L0 20z" fill="#007a4d"/><path d="M0 4 8 10 0 16z" fill="#ffb612"/><path d="M0 6 5.6 10 0 14z" fill="#000"/>'),
'Bosnia-Herzegovina':('BIH','la Bosnie-Herzégovine','h:#002395+<path d="M9 0H27V20z" fill="#fecb00"/>'),
'Ghana':('GHA','le Ghana',H('#ce1126','#fcd116','#006b3f')+st(15,10,3.6,'#000')),
'Finland':('FIN','la Finlande','h:#fff+<path d="M8 0h5v7.5h17v5H13V20H8v-7.5H0v-5h8z" fill="#003580"/>'),
'Benin':('BEN','le Bénin',H('#fcd116','#e8112d')+'+<rect width="12" height="20" fill="#008751"/>'),
'Albania':('ALB',"l'Albanie",'h:#e41e20+<path d="M15 4l2 2 5-1-3 4 2 4-4-1-2 5-2-5-4 1 2-4-3-4 5 1z" fill="#000"/>'),
'United States':('USA','les États-Unis',H(*(['#b22234','#fff']*3+['#b22234']))+'+<rect width="13" height="11.4" fill="#3c3b6e"/>'),
'Slovenia':('SVN','la Slovénie',H('#fff','#005da4','#ed1c24')+'+<path d="M5 3h6v5l-3 3-3-3z" fill="#005da4"/>'),
'Mauritius':('MRI',"l'île Maurice",H('#ea2839','#1a206d','#ffd500','#00a551')),
'Mauritania':('MTN','la Mauritanie','h:#006233+<path d="M8 7a7 7 0 0 0 14 0 8 6 0 0 1-14 0z" fill="#ffc400"/>'+st(15,7,2.4,'#ffc400')),
'Rwanda':('RWA','le Rwanda','h:#00a1de+<rect y="10" width="30" height="5" fill="#fad201"/><rect y="15" width="30" height="5" fill="#20603d"/><circle cx="23" cy="5" r="2.4" fill="#fad201"/>'),
'Guinea-Bissau':('GNB','la Guinée-Bissau',H('#fcd116','#009e49')+'+<rect width="10" height="20" fill="#ce1126"/>'+st(5,10,3.4,'#000')),
'Slovakia':('SVK','la Slovaquie',H('#fff','#0b4ea2','#ee1c25')+'+<path d="M5 5h8v6l-4 4-4-4z" fill="#ee1c25" stroke="#fff"/>'),
'Egypt':('EGY',"l'Égypte",H('#ce1126','#fff','#000')+'+<path d="M13 8h4v4h-4z" fill="#c09300"/>'),
'Russia':('RUS','la Russie',H('#fff','#0039a6','#d52b1e')),
'Bulgaria':('BUL','la Bulgarie',H('#fff','#00966e','#d62612')),
'Chad':('CHA','le Tchad',V('#002664','#fecb00','#c60c30')),
'Chile':('CHI','le Chili',H('#fff','#d52b1e')+'+<rect width="10" height="10" fill="#0039a6"/>'+st(5,5,3,'#fff')),
'Colombia':('COL','la Colombie','h:#fcd116+<rect y="10" width="30" height="5" fill="#003893"/><rect y="15" width="30" height="5" fill="#ce1126"/>'),
'Comoros':('COM','les Comores',H('#ffd100','#fff','#ce1126','#3a75c4')+'+<path d="M0 0 14 10 0 20z" fill="#3d8e33"/><circle cx="4.6" cy="10" r="2.8" fill="#fff"/><circle cx="5.8" cy="10" r="2.4" fill="#3d8e33"/>'),
'Haiti':('HAI','Haïti',H('#00209f','#d21034')+'+<rect x="11" y="7" width="8" height="6" fill="#fff"/>'),
'Uruguay':('URU',"l'Uruguay",H(*(['#fff','#0038a8']*4+['#fff']))+'+<rect width="11.1" height="11.1" fill="#fff"/><circle cx="5.5" cy="5.5" r="3" fill="#fcd116"/>'),
'Romania':('ROU','la Roumanie',V('#002b7f','#fcd116','#ce1126')),
'Paraguay':('PAR','le Paraguay',H('#d52b1e','#fff','#0038a8')+'+<circle cx="15" cy="10" r="1.8" fill="#009b3a"/>'),
'Netherlands':('NED','les Pays-Bas',H('#ae1c28','#fff','#21468b')),
'Germany':('DEU',"l'Allemagne",''),'England':('ANG',"l'Angleterre",''),
'Zambia':('ZAM','la Zambie','h:#198a00+<path d="M20 9h3.3v11H20z" fill="#de2010"/><path d="M23.3 9h3.4v11h-3.4z" fill="#000"/><path d="M26.7 9H30v11h-3.3z" fill="#ef7d00"/>'),
'Sierra Leone':('SLE','la Sierra Leone',H('#1eb53a','#fff','#0072c6')),
'Libya':('LBY','la Libye',H('#e70013','#000','#239e46')),
'Turkey':('TUR','la Turquie','h:#e30a17+<circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.4" cy="10" r="4" fill="#e30a17"/>'+st(18,10,2.6,'#fff')),
'Cape Verde':('CPV','le Cap-Vert','h:#003893+<rect y="10" width="30" height="5" fill="#fff"/><rect y="11.7" width="30" height="1.7" fill="#cf2027"/>'),
'Central African Republic':('CTA','la Centrafrique',H('#003082','#fff','#289728','#ffce00')+'+<rect x="12.5" width="5" height="20" fill="#d21034"/>'),
'Peru':('PER','le Pérou',V('#d91023','#fff','#d91023')),
'Georgia':('GEO','la Géorgie','h:#fff+<path d="M13 0h4v8h13v4H17v8h-4v-8H0V8h13z" fill="#f00"/>'),
'Australia':('AUS',"l'Australie",'h:#00008b+<path d="M6 0h3v10H6zM0 3.5h15v3H0z" fill="#fff"/>'+st(22,10,3,'#fff')),
'Canada':('CAN','le Canada','h:#d80621+<rect x="7.5" width="15" height="20" fill="#fff"/><path d="M15 4l2 4 3-1-2 5h-6l-2-5 3 1z" fill="#d80621"/>'),
'Qatar':('QAT','le Qatar','h:#8a1538+<path d="M0 0H9L12 2 9 4 12 6 9 8 12 10 9 12 12 14 9 16 12 18 9 20H0z" fill="#fff"/>'),
'North Macedonia':('MKD','la Macédoine','h:#d20000+<circle cx="15" cy="10" r="4" fill="#ffe600"/>'),
'Lithuania':('LTU','la Lituanie',H('#fdb913','#006a44','#c1272d')),
})
OUTRE={'Martinique','Guadeloupe','French Guiana','Réunion','Saint-Martin','New Caledonia','Tahiti','Mayotte'}
g={};manq=set()
for n,v in D.items():
    p=v[5][0]
    if p in OUTRE:p='France'
    if p not in C: manq.add(p);continue
    g.setdefault(C[p][0],[]).append((n,v[3]))
assert not manq,manq
utiles={k:v for k,v in C.items() if v[0] in g and v[2]}
js=lambda x:json.dumps(x,ensure_ascii=False)
lib={v[0]:v[1] for v in C.values() if v[0] in g or v[0] in('ANG','DEU')}
L=[]
L.append("""/* ---------- LA NATIONALITÉ DES JOUEURS (essai du 23/12/2026, option A de l'auteur : le drapeau ET les sélections) ----------
   Une table à part, jamais une colonne de plus dans les effectifs : « nom du jeu/année de naissance sur deux chiffres »,
   rangés par pays. Source : la page d'effectif Transfermarkt de la saison, PREMIER drapeau affiché (le pays représenté).
   Antilles, Guyane, Réunion, Tahiti et les autres territoires français comptent pour la France.
   L'ANNÉE DE NAISSANCE EST LE GARDE-FOU DES HOMONYMES : un même nom court peut désigner deux hommes d'une saison à
   l'autre (Edmílson 1971 et Edmílson 1976, deux « M. Diallo ») ; à plus de deux ans d'écart, on ne dit rien.
   UN JOUEUR ABSENT DE LA TABLE N'A PAS DE DRAPEAU : on ne devine jamais une nationalité.
   Couvert aujourd'hui : France 2003-04 (760 noms), et les mêmes hommes dans toutes les autres saisons.
   Rien n'entre dans la sauvegarde : tout se relit à l'affichage, donc les carrières en cours en profitent. */
const NATIONS_JOUEURS={""")
for k in sorted(g,key=lambda k:-len(g[k])):
    L.append(' %s:%s,'%(k,js('|'.join('%s/%02d'%(n,y%100) for n,y in sorted(g[k])))))
L.append("};\n/* Le pays avec son article, pour l'écrire dans une phrase (« avec la Côte d'Ivoire »). */\nconst NATIONS_LE={"+', '.join('%s:%s'%(k,js(v)) for k,v in lib.items())+"};")
L.append("""/* Les drapeaux sont DESSINÉS : Windows n'affiche pas les émojis drapeaux. `v:` bandes debout, `h:` bandes couchées,
   puis `*x,y,rayon,couleur` une étoile et `+` un dessin libre, dans un cadre de 30 sur 20. */
const NATIONS_DRAP={""")
for v in utiles.values(): L.append(' %s:%s,'%(v[0],js(v[2])))
L.append("""};
const NAT_PAR_NOM=new Map();
for(const k in NATIONS_JOUEURS) for(const e of NATIONS_JOUEURS[k].split("|")){ const i=e.lastIndexOf("/"), a=+e.slice(i+1); NAT_PAR_NOM.set(e.slice(0,i),[k,a+(a<30?2000:1900)]); }
function natDuNom(nom, age, an){ // le pays d'un vrai joueur, ou null : jamais une supposition
  const e=NAT_PAR_NOM.get(nom); return e && Math.abs(an-age-e[1])<=2 ? e[0] : null;
}
/* Le pays CONNU d'un joueur de la partie : la table d'abord, puis ce que le jeu sait par lui-même (un joueur inventé
   est du pays, une légende et un compatriote de l'étranger portent le leur). null = inconnu, donc pas de drapeau. */
function natConnue(j){
  if(!j) return null;
  if(j.legende || j.reel===false) return NATIONS_LE[j.nat] ? j.nat : null;
  return natDuNom(j.nom, j.age, anneeJeu()) || (j.nat!=="FR" && NATIONS_LE[j.nat] ? j.nat : null);
}
/* Le pays qui APPELLE un joueur en sélection : le sien s'il est connu, sinon la règle d'avant. */
function natSel(j){ return natConnue(j)||j.nat||natPays(); }
const _DRAPS={};
function drapNat(k){
  if(!k) return "";
  if(_DRAPS[k]!=null) return _DRAPS[k];
  const lib=nomNation(k), P=Object.values(PAYS).find(p=>p.nat===k);
  let d="";
  if(P) d=P.drapeau;
  else if(NATIONS_DRAP[k]){
    const m=NATIONS_DRAP[k].match(/^([vh]):([^*+]*)(.*)$/), c=m[2].split(","), n=c.length;
    d=c.map((x,i)=>m[1]==="v"?`<rect x="${30*i/n}" width="${30/n+.1}" height="20" fill="${x}"/>`:`<rect y="${20*i/n}" width="30" height="${20/n+.1}" fill="${x}"/>`).join("")
      +m[3].replace(/\\*([\\d.]+),([\\d.]+),([\\d.]+),(#\\w+)/g,(_,x,y,r,f)=>`<path d="M${Array.from({length:10},(_,i)=>{ const a=Math.PI*(i/5-.5), q=i%2?r*.4:+r; return (+x+q*Math.cos(a)).toFixed(1)+" "+(+y+q*Math.sin(a)).toFixed(1); }).join("L")}z" fill="${f}"/>`).replace(/\\+</g,"<");
    d=`<svg class="drap" viewBox="0 0 30 20" aria-hidden="true">${d}</svg>`;
  }
  return _DRAPS[k]=d?`<span class="drapJ" role="img" aria-label="${esc(lib)}" title="${esc(lib)}">${d}</span>`:"";
}
function nomNation(k){ const t=(NATIONS_LE[k]||"").replace(/^(le |la |les |l')/,""); return t.charAt(0).toUpperCase()+t.slice(1); }
/* Devant le nom, dans une liste : un joueur sans pays connu garde la place vide si d'autres en ont un, pour que les noms restent alignés. */
function drapJ(j, liste){ return drapNat(natConnue(j)) || (liste && liste.some(natConnue) ? '<span class="drapJ drapVide"></span>' : ""); }
""")
bloc='\n'.join(L)
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
rep("function titreChampion(){ return paysVu().titre; }\n","function titreChampion(){ return paysVu().titre; }\n"+bloc)
rep("  .drap{width:21px;","  .drapJ{display:inline-block;width:18px;margin-right:6px;line-height:1;} .drapJ .drap{width:18px;height:12px;vertical-align:-1px;}\n  .drap{width:21px;")
# sélections
rep("    if((j.nat||natPays())!==natPays()) continue; // la sélection nationale est celle du PAYS de la carrière\n",
"""    /* Chacun est appelé par SON pays (option A, 23/12/2026). Pays connu : c'est lui qui appelle, et on le nomme s'il
       n'est pas celui de la carrière. Pays inconnu : la règle d'avant, seule la sélection du pays de la carrière compte. */
    const nk=natConnue(j), avec=nk&&nk!==natPays()?" avec "+NATIONS_LE[nk]:"";
    if(!nk && natSel(j)!==natPays()) continue;
""")
rep('+" honore sa première sélection nationale !");','+(avec?" honore sa première sélection"+avec:" honore sa première sélection nationale")+" !");')
rep('" appelé en ÉQUIPE NATIONALE, première sélection !");','" appelé en ÉQUIPE NATIONALE"+avec+", première sélection !");')
rep('"TRÊVE INTERNATIONALE : premier but en équipe nationale pour "+j.nom+" !");','"TRÊVE INTERNATIONALE : premier but en équipe nationale pour "+j.nom+avec+" !");')
rep('"🌍 Premier but en sélection pour "+j.nom+" !");','"🌍 Premier but en sélection pour "+j.nom+avec+" !");')
rep('" ans) appelé en équipe nationale Espoirs.");','" ans) appelé en équipe nationale Espoirs"+avec+".");')
rep('" ans) convoqué chez les Espoirs.");','" ans) convoqué chez les Espoirs"+avec+".");')
rep("if(j.selA && (j.nat||natPays())===natPays()){","if(j.selA && natSel(j)===natPays()){")
# le vieux défaut : la recrue soufflée par l'ordinateur était notée française
rep('reel:true,nat:"FR",moral:72,sansJouer:0};','reel:true,nat:joueurDeVivier(entree,t).nat,moral:72,sansJouer:0};')
# affichages
rep("""<p>Poste : <span class="pos-${j.pos}">${j.pos}</span> · Âge : ${j.age} ans</p>""","""<p>Poste : <span class="pos-${j.pos}">${j.pos}</span> · Âge : ${j.age} ans</p>
    ${(k=>k?`<p>Nationalité : ${drapNat(k)}${esc(nomNation(k))}</p>`:"")(natConnue(j))}""")
rep("""${j.selA?`<p>International A${j.butSel""","""${j.selA?`<p>International A${(k=>k?" avec "+esc(NATIONS_LE[k]):"")(natConnue(j))}${j.butSel""")
rep("""     <td>${esc(j.nom)}${j.pretIn?""","""     <td>${drapJ(j,js)}${esc(j.nom)}${j.pretIn?""")
rep("""<td class="effNom">${esc(j.nom)}${j.capitaine""","""<td class="effNom">${drapJ(j,js)}${esc(j.nom)}${j.capitaine""")
rep("""        <td>${esc(j.nom)}${(a=>a?`<span class="absNom">""","""        <td>${drapJ(j,dispo)}${esc(j.nom)}${(a=>a?`<span class="absNom">""")
rep("""${j.pos}</span> · ${j.age} ans · <span class="dim">${esc(clubById(j.club).nom)}</span> <b""","""${j.pos}</span> · ${j.age} ans · ${(k=>k?drapNat(k)+esc(nomNation(k))+" · ":"")(natConnue(j))}<span class="dim">${esc(clubById(j.club).nom)}</span> <b""")
rep("""    <b class="fort">${esc(nomLong(o.j.nom))}</b>\n""","""    <b class="fort">${drapJ(o.j)}${esc(nomLong(o.j.nom))}</b>\n""")
rep("""<div style="min-width:0"><b class="fort">${esc(nomLong(j.nom))}</b> <span class="pos""","""<div style="min-width:0"><b class="fort">${drapJ(j)}${esc(nomLong(j.nom))}</b> <span class="pos""")
rep("""   <p><b class="fort">${esc(j.nom)}</b> · <span class="pos-${j.pos}">${j.pos}</span> · ${j.age} ans · note""","""   <p><b class="fort">${drapJ(j)}${esc(j.nom)}</b> · <span class="pos-${j.pos}">${j.pos}</span> · ${j.age} ans · note""")
rep("""<td>${esc(nomLong(s[0]))}</td><td class="num dim">${s[2]} ans""","""<td>${drapNat(natDuNom(s[0],s[2],S.an))||(stars.some(x=>natDuNom(x[0],x[2],S.an))?'<span class="drapJ drapVide"></span>':"")}${esc(nomLong(s[0]))}</td><td class="num dim">${s[2]} ans""")
open(R,'w',encoding='utf-8').write(s)
print(len(bloc),{k:len(v) for k,v in g.items()})
