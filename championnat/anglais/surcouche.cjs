/* ===== SURCOUCHE ANGLAISE, tête : ajoutée par anglais/anglais.cjs, absente du jeu français ===== */
/* LE STOCKAGE À PART : le site anglais partage l'adresse multiplex.club, donc le même localStorage. Tout ce que la version
   anglaise écrit porte un préfixe, et elle ne voit que ce qui le porte : elle ne peut ni lire ni abîmer une partie française. */
const EN_STOCK=(()=>{ const P="multiplex_en:", L=()=>localStorage;
  const cles=()=>{ const o=[]; for(let i=0;i<L().length;i++){ const k=L().key(i); if(k&&k.indexOf(P)===0) o.push(k.slice(P.length)); } return o; };
  return { getItem:k=>L().getItem(P+k), setItem:(k,v)=>L().setItem(P+k,v), removeItem:k=>L().removeItem(P+k),
    key:i=>{ const c=cles(); return i<c.length?c[i]:null; }, get length(){ return cles().length; } }; })();
/* LA PHRASE FRANÇAISE SOUS LA PHRASE ANGLAISE : la maquette 3D choisit son animation aux mots du commentaire. */
const EN_FIXE=new Map(), EN_VIF=new Map();
function EN_c(en,fr){ if(!EN_FIXE.has(en)) EN_FIXE.set(en,fr); return en; }
function EN_lie(en,fr){ if(en!==fr){ if(EN_VIF.size>4000) EN_VIF.clear(); EN_VIF.set(en,fr); } return en; }
function EN_fr(t){ if(typeof t!=="string") return t; const v=EN_VIF.get(t); return v!==undefined?v:(EN_FIXE.has(t)?EN_FIXE.get(t):t); }
function EN_ch(h,en,fr){ return EN_lie(en(h),fr(h.map(EN_fr))); }
/* {p:0|1 game|% games} : le pluriel anglais (% = le nombre) ; {o:0} : 1st, 2nd ; {t:0} : le nom sans son article français ; {i:0} : minuscule en tête ; {d:0} : l'article du championnat, s'il en prend un ; {y:0} : des mètres en yards */
function EN_p(n,un,des){ const v=typeof n==="number"?n:parseFloat(String(n).replace(/[^\d.-]/g,"")); return (v===1?un:des).split("%").join(String(n)); }
function EN_o(n){ const v=Math.abs(+n)||0, d=v%100; return n+(d>10&&d<14?"th":["th","st","nd","rd"][v%10]||"th"); }
function EN_d(s){ s=String(s); if(/^[A-Z\d]{1,4}$/.test(s)) return /^(?:PL|CH|2?BL|PD|SD)$/.test(s)?"the "+s:s; return /^(?:division (?:\d|one|two)|ligue \d|serie [ab]\b|liga portugal|ligapro)/i.test(s)?s:(s===s.toUpperCase()?"THE ":"the ")+s; } // {d:0} : « the Premier League » mais « Division One »
function EN_dm(s){ return EN_m(EN_d(s)); }
function EN_y(m){ return Math.round(parseFloat(String(m).replace(",","."))*1.094); } // {y:0} : les mètres en yards
function EN_club(s){ return String(s).split(",")[0]; } // {club:0} : le club sans la glose qui le suit
function EN_places(cn){ const an=anneeJeu()+1, c3=nomCompet("C3",an); return "Champions → "+nomCompet("C1",an)+" · "+cn+" → "+(an>=1999?c3:nomCompet("C2",an))+" · 2nd-4th → "+c3; } // {places:0} : les places européennes de l'année (plus de Coupe des Coupes après 1999)
function EN_t(s){ return String(s).replace(/^(?:le|la|les) |^l'/i,""); }
function EN_i(s){ s=String(s); return s.charAt(0).toLowerCase()+s.slice(1); }
function EN_m(s){ s=String(s); return s.charAt(0).toUpperCase()+s.slice(1); }
/*=== FIN DE SCRIPT ===*/
/* ===== SURCOUCHE ANGLAISE, pied : ces fonctions remplacent celles du jeu qui accordent le français ===== */
function accorde(t){ return String(t); }                       // « de Le Havre » → « du Havre » : sans objet
function deClub(nom){ return nom; }                            // l'anglais écrit « {club} manager » ou « of {club} » dans la phrase
function aStade(s){ s=String(s||"the ground").replace(/^(?:le|la|les) |^l'|^Le /,"").replace(/^The /,"the ");
  if(/^stade /.test(s)) return "at the "+(s==="stade olympique"?"Olympic Stadium":s==="stade de l'Armée"?"Army Stadium":s.slice(6).replace("Loujniki","Luzhniki")+" Stadium");
  const art=/^(?:Parc |Stade |Stadi[ou]m? |Stadion |Estádio |Nou Estadi|Camp Nou|Vélodrome|Roudourou|Moustoir|Betzenberg|Hardturm|Tivoli|Tardini|Olimpico|Friuli|Comunale|Partenio|(?:Stadio )?[Dd]elle Alpi|Santiago.Bernab|Vicente Calder|Philips |Via del Mare|Vallée du Cher|Costières|\S*stadion\b)|(?: Ground| Stadium| Arena|[ -]Stadion|Kampfbahn)$/;
  return "at "+(art.test(s)?"the ":"")+s; }
function ordinal(r){ return EN_o(r); }
function ordinalF(r){ return EN_o(r); }
function multTxt(m){ return String(m); }
function LeP(){ return leP(); }
function fenetreCompte(){}                                      // le compte est éteint : aucun chemin ne doit ouvrir sa fenêtre, restée en français
function fenetreParrainage(){}
function invitationASignaler(){ return false; }                // le parrainage suit le compte en ligne : éteint en anglais
function fmtC(t,j,opp){
  const an=/^(?:[AEIOÉÈÎÔ]|U(?!S|C|ni)|(?:F|H|L|M|N|R|S|X)[A-Z]{1,3}\b)/.test(opp.nom); // an Arsenal, an FC Metz, an RC Lens, mais a US Créteil
  const f=(x,G,g)=>(an?x.replace(/\b([Aa]) (?=\{D\})/g,"$1n "):x).replace("{A}",j.nom).replace(/(^|[^.][.!?] )\{G\}/,"$1"+G).replace("{G}",g).replace("{D}",opp.nom);
  return EN_lie(f(t,"The keeper","the keeper"), f(EN_fr(t),"Le gardien","le gardien")); }
if(typeof document!=="undefined"&&document.createElement&&document.head&&document.head.appendChild){ const s=document.createElement("style"); // le compte en ligne reste français pour l'instant (cf. docs/chantier-anglais.md)
  s.textContent="#bCompteAcc,#bCompte,#bParrainAcc,#bParrain,#bAppCompte,.vitCompte,.a3Second:has(#bCompteVit){display:none!important}"; document.head.appendChild(s); }
