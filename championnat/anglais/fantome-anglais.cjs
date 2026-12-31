/* Le joueur fantôme (../fantome.cjs) lâché sur la version anglaise : des carrières entières sans navigateur, et la liste des
   phrases où il reste du français, écrans et dépêches compris.
     node anglais/anglais.cjs construit && node anglais/fantome-anglais.cjs [mêmes options que fantome.cjs, --toutes conseillé]
   TEXTES=releve.txt devant la commande écrit aussi les phrases produites, une par tournure, pour les relire en situation.
   Les contrôles du fantôme qui lisent des mots français (article devant le club, motDerby, onglets) sonnent à tort ici : ne
   regarder que « plantage », « écran », « affichage », « argent », « sauvegarde » et la liste des phrases. */
const fs=require("fs"), path=require("path"), Module=require("module");
const f=path.join(__dirname,"..","fantome.cjs"); let t=fs.readFileSync(f,"utf8");
const remplace=(a,b)=>{ if(t.split(a).length!==2) throw new Error("fantome.cjs a changé : « "+a+" » introuvable"); t=t.replace(a,()=>b); };
remplace('path.join(__dirname, "index.html")',JSON.stringify(path.join(__dirname,"sortie","index.html")));
remplace("    for (const [nom, n] of [[\"app\", APP]","    global.__FR__([APP._h, FICHE._h, LISTEM._h], e, api.getG());\n    for (const [nom, n] of [[\"app\", APP]");
remplace("  ev.forEach((l, i) => {\n    if (l.ic","  if(global.__LIGNES__) global.__LIGNES__(ev);\n  ev.forEach((l, i) => {\n    if (l.ic");
const FR=/(?:^|[^\p{L}])(?:le|les|des|une|du|et|est|dans|pour|avec|sur|votre|vos|vous|aux|qui|pas|saison|journées?|joueurs?|matchs|au|cette|ses|leur|plus|sans|sous|chez|elle|ils|sont|été|aucune?|première?|dernière?|titre|club de|blessé|contre)(?=$|[^\p{L}])|[ᵉʳ]|[A-ZÀ-Ý]{4,}[ÉÈÊ][A-Z]*(?= )/u;
const PROPRE=/\b\p{Lu}\p{L}+(?:-(?:les|sur|sous|des|en|le|du))+-\p{Lu}\p{L}+|\b(?:Parc des Princes|Stade du Ray|Paris Saint-Germain)|\b(?:\p{Lu}[\p{L}.'-]* (?:Le|Du|Des|De|La|Les) \p{Lu}[\p{L}-]*|(?:le|La) \p{Lu}\p{L}+)/gu;
const vus=new Map(), produits=new Map(); // TEXTES=fichier : le relevé des dépêches et phrases du direct telles que le joueur les lit, à relire à l'œil
global.__FR__=(liste,ecran,G)=>{ const voit=(s,ou)=>{ s=s.replace(/\s+/g," ").trim(); if(s.length<3||!/\p{L}/u.test(s)) return; const g=s.replace(PROPRE,""); if(FR.test(g)){ const k=s.replace(/\d+/g,"#").replace(/\p{Lu}\. [\p{L}'-]+/gu,"X"); if(!vus.has(k)) vus.set(k,ou+" "+(G&&G.saison||"")+" : "+s.slice(0,260)); } };
  for(const h of liste) for(const m of String(h).replace(/<(style|script)[\s\S]*?<\/\1>/g,"").replace(/<\/?(?:b|i|em|strong|span|u)\b[^>]*>/g,"").split(/<[^>]+>/)) voit(m,ecran);
  if(process.env.TEXTES){ const garde=(s,ou)=>{ s=String(s).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); if(s.length<12) return; const k=s.replace(/[\d.,]+/g,"#").replace(/\p{Lu}[\p{L}'.-]*/gu,"X").replace(/X( X)+/g,"X"); if(!produits.has(k)) produits.set(k,ou+"|"+s.slice(0,400)); };
    for(const h of liste) for(const m of String(h).replace(/<(style|script|svg)[\s\S]*?<\/\1>/g,"").split(/<\/?(?:div|p|td|th|tr|button|h\d|li|label|option|summary|br)\b[^>]*>/)) garde(m,ecran);
    if(G) for(const c of ["news","presse","almanach"]) for(const n of (Array.isArray(G[c])?G[c]:[])) if(typeof n==="string") garde(n,c); }
  if(G) for(const c of ["news","presse","almanach"]) for(const n of (Array.isArray(G[c])?G[c]:[])) voit(typeof n==="string"?n:JSON.stringify(n),c); };
if(process.env.TEXTES) global.__LIGNES__=ev=>{ for(const l of ev){ const s=String(l.x||"").replace(/<[^>]+>/g," ").trim(); if(s.length<12) continue; const k="direct"+s.replace(/[\d.,]+/g,"#").replace(/\p{Lu}[\p{L}'.-]*/gu,"X").replace(/X( X)+/g,"X"); if(!produits.has(k)) produits.set(k,"direct|"+s); } };
const sortie=process.exit; process.exit=c=>{ if(process.env.TEXTES) fs.writeFileSync(process.env.TEXTES,[...produits.values()].join("\n")); console.log("\nFrançais repéré ("+vus.size+") :"); for(const v of vus.values()) console.log("  "+v); sortie(c); };
const m=new Module(f,module); m.filename=f; m.paths=Module._nodeModulePaths(path.dirname(f)); m._compile(t,f);
