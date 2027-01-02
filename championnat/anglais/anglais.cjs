#!/usr/bin/env node
/* LA VERSION ANGLAISE DE MULTIPLEX, fabriquée à partir du index.html du jour (jamais modifié).
     node anglais/anglais.cjs construit [sortie.html]      fabrique la page anglaise (défaut : anglais/sortie/index.html)
     node anglais/anglais.cjs bilan                        part traduite, par zone du jeu
     node anglais/anglais.cjs manquants [motif] [lot]      textes sans traduction (motif = noms de fonctions ou de tables)
     node anglais/anglais.cjs ajoute lot fichier traductions.txt   range un lot traduit (« numéro|anglais ») dans dico/
     node anglais/anglais.cjs angle-mort                   petits bouts de texte hors du compte, à relire à l'œil
     node anglais/anglais.cjs orphelines                   entrées du dictionnaire qui ne servent plus
   Mode d'emploi complet : docs/chantier-anglais.md */
const fs=require("fs"), path=require("path");
const M=require("./moteur.cjs"), R=require("./reglages.cjs");
const ICI=__dirname, SOURCE=path.join(ICI,"..","index.html"), DICO=path.join(ICI,"dico");

function lisDico(){
  const d=new Map(), fic=new Map();
  for(const f of fs.readdirSync(DICO).filter(f=>f.endsWith(".json")).sort()){
    const o=JSON.parse(fs.readFileSync(path.join(DICO,f),"utf8"));
    for(const k in o){ if(d.has(k)&&d.get(k)!==o[k]) console.error("⚠️ deux traductions pour « "+k.slice(0,60)+" » ("+fic.get(k)+", "+f+")"); d.set(k,o[k]); fic.set(k,f); }
  }
  return d;
}
const nu=c=>c.replace(/<[^>]*>|\{\d+\}|&[a-z]+;/g," ");
/* Un segment est-il du texte lu par le joueur ? Les tables de noms propres et de réglages sont écartées par reglages.cjs. */
function estLu(seg,ctx,u){
  if(R.IGNORE_ZONES.test(ctx.nom)) return false;
  const p=ctx.parent, t=nu(seg.cle).trim();
  if(!t) return false;
  if(p){
    if(p.type==="Property"&&ctx.champ==="key") return false;
    if(p.type==="MemberExpression") return false;
    if(p.type==="CallExpression"&&ctx.champ==="arguments"){ const f=p.callee, nom=(f.property&&f.property.name)||f.name||"";
      if(/^(getElementById|querySelector|querySelectorAll|closest|matches|addEventListener|removeEventListener|getContext|getAttribute|createElement|createElementNS|getItem|setItem|removeItem|RegExp|setProperty|getPropertyValue)$/.test(nom)) return false; }
    if((p.type==="BinaryExpression"&&p.operator!=="+")||p.type==="SwitchCase") return false;
  }
  if(/^\/(auth|rest)\/|^(stroke|width|opacity)=|^leg|^use strict$|^(DELETE|WEBGL_|adopt_|Bearer)|\/rest\/v1|\/auth\/v1|^multiplex-|^parcours/.test(t.trim())) return false;
  if(/^(#|--|\.)[\w-]+$|^https?:|^data:|^[\w-]+\/[\w-]+(\/|$)|^[\w-]+:[^ ]/.test(t)) return false;
  if(/^[a-z-]+ ?: ?[^;]*;|;\s*[a-z-]+:|rgba?\(|\b\d+px\b/.test(t)) return false;
  if(R.IGNORE_TEXTES.has(seg.cle)) return false;
  if(/[à-ÿœ]/i.test(t)) return true;
  if(/[A-Za-z]+['’ ,]+.*[A-Za-z]{2,}/.test(t)) return true;
  if(/^[A-Z][a-z]{2,}/.test(t)) return true;
  if(/[A-Z]{4,}/.test(t)) return true;
  return seg.trous.length>0 && /[a-z]{3,}|[A-Z]{3,}/.test(t) && /[ {}]/.test(seg.cle); // « {0} places »
}
function charge(){ const html=fs.readFileSync(SOURCE,"utf8"), d=M.decoupe(html); return {html,...d,ast:M.analyse(d.js)}; }
function traduction(D,nom,cle){ const v=D.get(nom+"::"+cle); return v!==undefined?v:D.get(cle); }
function recense(S,D){ // [{cle,nom,trad,sources}] sans doublon de clé
  const vus=new Map();
  M.parcours(S.ast,(n,ctx,u)=>{ for(const s of M.segments(u.S)){
    if(!estLu(s,ctx,u)) continue;
    let e=vus.get(s.cle); if(!e) vus.set(s.cle,e={cle:s.cle,nom:ctx.nom,noms:new Set(),trad:traduction(D,ctx.nom,s.cle)!==undefined,
      trous:s.trous.map(k=>S.js.slice(u.trous[k].start,u.trous[k].end).replace(/\s+/g," ").slice(0,70)), bal:s.balises});
    e.noms.add(ctx.nom); if(traduction(D,ctx.nom,s.cle)===undefined) e.trad=false; } });
  return [...vus.values()];
}
function zone(nom){ for(const [z,re] of R.ZONES) if(re.test(nom)) return z; return "divers"; }

function rends(seg,trad,u,src,ren){ // la traduction, trous et balises remis à leur place, en morceaux {s} ou {c: code}
  const out=[]; const re=/\{(\d+)\}|\{([a-z]+):(\d+)((?:\|[^{}|]*)*)\}|<(\/?\d+|br)>/g; let i=0,m;
  while((m=re.exec(trad))){
    if(m.index>i) out.push({s:trad.slice(i,m.index)}); i=m.index+m[0].length;
    const trou=k=>{ if(seg.trous[k]===undefined) throw new Error("trou {"+k+"} inconnu dans « "+trad+" »"); return src(u.trous[seg.trous[k]]); };
    if(m[1]!==undefined) out.push({c:trou(+m[1])});
    else if(m[2]) out.push({c:"EN_"+m[2]+"("+trou(+m[3])+(m[4]?","+m[4].slice(1).split("|").map(x=>JSON.stringify(x)).join(","):"")+")"});
    else { const b=seg.balises[m[5]]; if(b===undefined&&m[5]!=="br") throw new Error("balise <"+m[5]+"> inconnue dans « "+trad+" »");
      if(!b) out.push({s:"<br>"}); else for(const q of plage(u,b[0],b[1],ren,src)) out.push(q); }
  }
  if(i<trad.length) out.push({s:trad.slice(i)});
  if(seg.guillemet) for(const p of out) if(p.s) p.s=p.s.split(seg.guillemet).join(seg.guillemet==='"'?"&quot;":"&#39;");
  return out;
}
/* Le morceau [a,b[ d'une unité, avec les attributs traduits qui s'y trouvent (title, aria-label…). */
function plage(u,a,b,ren,src){ const out=[]; let p=a; const brut=t=>{ for(const q of trousDe(t)) out.push(q.k===undefined?q:{c:src(u.trous[q.k])}); };
  for(const [s,t] of ren){ if(s.a<p||s.b>b) continue; brut(u.S.slice(p,s.a)); for(const q of rends(s,t,u,src,ren)) out.push(q); p=s.b; }
  brut(u.S.slice(p,b)); return out; }
const guillemets=t=>t.replace(/«(?:&nbsp;|[\s\u00a0\u202f])*/g,"“").replace(/(?:&nbsp;|[\s\u00a0\u202f])*»/g,"”");
function trousDe(t){ const out=[]; let s=""; for(const c of t){ const k=c.charCodeAt(0)-M.TROU; if(k>=0&&k<0x1900){ if(s) out.push({s}); s=""; out.push({k}); } else s+=c; } if(s) out.push({s}); return out; }

function construit(sortie){
  const D=lisDico(), html0=fs.readFileSync(SOURCE,"utf8");
  let {avant,js,apres}=M.decoupe(html0);
  const retouche=(txt,liste,ou)=>{ for(const [de,vers,n=1] of liste){ const c=txt.split(de).length-1;
    if(n===-1?!c:c!==n) throw new Error("retouche « "+de.slice(0,70)+" » ("+ou+") : "+c+" fois trouvée, "+n+" attendue. index.html a changé, corriger reglages.cjs"); txt=txt.split(de).join(vers); } return txt; };
  avant=retouche(avant,R.RETOUCHES_TETE,"tête"); js=retouche(js,R.RETOUCHES_JS,"script");
  const ast=M.analyse(js), edits=[]; let faits=0;
  const unites=new Map();
  M.parcours(ast,(n,ctx,u)=>unites.set(n.start,{n,ctx,u}));
  // on remplace de l'extérieur vers l'intérieur : `src` rend le code d'un nœud avec ses propres textes déjà traduits
  const debuts=[...unites.keys()].sort((a,b)=>a-b);
  const idx=p=>{ let a=0,b=debuts.length; while(a<b){ const m=(a+b)>>1; debuts[m]<p?a=m+1:b=m; } return a; };
  const src=(node)=>zoneSrc(node.start,node.end);
  function zoneSrc(a,b){ let r="",p=a; for(let i=idx(a);i<debuts.length&&debuts[i]<b;i++){ const x=unites.get(debuts[i]); if(debuts[i]<p||x.n.end>b) continue; r+=js.slice(p,x.n.start)+ecrit(x); p=x.n.end; } return r+js.slice(p,b); }
  function ecrit({n,ctx,u}){
    const segs=M.segments(u.S), ren=[];
    const direct=R.ZONES_DIRECT.test(ctx.nom)&&!(ctx.parent&&ctx.parent.type==="Property"&&ctx.champ==="key");
    if(!(ctx.parent&&ctx.parent.type==="Property"&&ctx.champ==="key"&&!ctx.parent.computed) || /[À-ÿ ]/.test(u.S))
      for(const s of segs){ const t=traduction(D,ctx.nom,s.cle); if(t!==undefined&&t!==s.cle) ren.push([s,t]); }
    if(direct && u.trous.length || direct && ren.length) return ecritDirect(u,ren);
    if(!ren.length && !(/[«»]/.test(u.S)&&!(ctx.parent&&ctx.parent.type==="Property"&&ctx.champ==="key"))){ // rien à traduire ici, mais peut-être dans les trous
      if(!u.trous.length) return js.slice(n.start,n.end);
      let r="",p=n.start; for(const t of u.trous){ r+=js.slice(p,t.start)+src(t); p=t.end; } return r+js.slice(p,n.end);
    }
    faits+=ren.length;
    const mor=assemble(u,ren,src);
    if(mor.every(q=>q.c===undefined)) return JSON.stringify(mor.map(q=>q.s).join("")).replace(/<\/script/gi,"<\\/script");
    return gabarit(mor);
  }
  const gabarit=mor=>"`"+mor.map(q=>q.c!==undefined?"${"+q.c+"}":q.s.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${").replace(/<\/script/gi,"<\\/script")).join("")+"`";
  // les plus larges d'abord à position égale : un attribut pris dans une phrase est rendu avec elle
  function assemble(u,ren,src){ return plage(u,0,u.S.length,ren.slice().sort((x,y)=>x[0].a-y[0].a||y[0].b-x[0].b),src).map(q=>q.s===undefined?q:{s:guillemets(q.s)}); }
  /* LE FIL DU DIRECT garde sa phrase française sous la phrase anglaise (EN_c, cf. surcouche.cjs) : la maquette 3D et
     l'anti-répétition lisent les mots français de la ligne pour savoir quoi montrer. Les trous ne sont calculés qu'une fois. */
  function ecritDirect(u,ren){
    faits+=ren.length; const hk=n=>"h["+u.trous.indexOf(n)+"]";
    const en=gabarit(assemble(u,ren,hk)), fr=gabarit(assemble(u,[],hk));
    if(!u.trous.length) return "EN_c("+en+","+fr+")";
    return "EN_ch(["+u.trous.map(src).join(",")+"],h=>"+en+",h=>"+fr+")";
  }
  let sjs=zoneSrc(0,js.length).replace(/“ (?=["`])/g,"“"); // un guillemet ouvert en bout de phrase, dont la suite est collée par le code
  const prelude=fs.readFileSync(path.join(ICI,"surcouche.cjs"),"utf8");
  sjs=sjs.replace(/\s*$/,"\n")+"\n";
  // la surcouche passe en tête (stockage à part) ; ses fonctions de langue passent en fin de script : la dernière déclaration gagne
  const [tete,pied]=prelude.split("/*=== FIN DE SCRIPT ===*/");
  sjs="\n"+tete+sjs+pied;
  M.analyse(sjs);
  // les clubs étrangers des listes du recruteur : ["B. Laudrup","A",26,84,86,"Glasgow Rangers"
  const CE=JSON.parse(fs.readFileSync(path.join(ICI,"clubs-etrangers.json"),"utf8")); sjs=sjs.replace(/(\["[^"\n]+","[GDMA]",\d+,\d+,\d+,")([^"\n]+)"/g,(m,a,c)=>CE[c]?a+CE[c]+'"':m);
  // les villes des petits clubs étrangers, tirés au sort en coupe (« Lisbonne » → « Lisbon ») ; les villages français gardent leur nom
  const VE=JSON.parse(fs.readFileSync(path.join(ICI,"villes-etrangeres.json"),"utf8")), va=sjs.indexOf("const CLUBS_AMATEURS_ANG="), vp=sjs.indexOf("\n];",sjs.indexOf("const CLUBS_AMATEURS_POR="));
  if(va>=0&&vp>va) sjs=sjs.slice(0,va)+sjs.slice(va,vp).replace(/ville:"([^"]+)"/g,(m,v)=>VE[v]?'ville:"'+VE[v]+'"':m)+sjs.slice(vp);
  const page=avant+sjs+apres;
  fs.mkdirSync(path.dirname(sortie),{recursive:true}); fs.writeFileSync(sortie,page); fs.copyFileSync(path.join(ICI,"confidentialite-en.html"),path.join(path.dirname(sortie),"privacy.html"));
  console.log("version anglaise écrite : "+sortie+" ("+faits+" textes remplacés)");
}
const [cmd,...a]=process.argv.slice(2);
if(cmd==="construit") construit(path.resolve(a[0]||path.join(ICI,"sortie","index.html")));
else if(cmd==="bilan"){
  const L=recense(charge(),lisDico()), Z={}; let T=[0,0,0,0];
  const poids=e=>nu(e.cle).trim().length;
  for(const e of L){ const z=zone(e.nom), t=Z[z]=Z[z]||[0,0,0,0], p=poids(e); for(const x of [t,T]){ x[0]++; x[1]+=p; if(e.trad){ x[2]++; x[3]+=p; } } }
  const l=(n,t)=>console.log("| "+n+" | "+t[2]+" / "+t[0]+" | "+Math.round(100*t[2]/t[0])+" % | "+Math.round(100*t[3]/t[1])+" % |");
  console.log("| Zone | Textes traduits | Part des textes | Part des caractères |\n|---|---|---|---|");
  for(const [z] of R.ZONES.concat([["divers"]])) if(Z[z]) l(z,Z[z]); l("**Total**",T);
}
else if(cmd==="manquants"){
  const re=a[0]?new RegExp("^(?:"+a[0]+")$"):/./, S=charge();
  const L=recense(S,lisDico()).filter(e=>!e.trad&&[...e.noms].some(n=>re.test(n)));
  let dern=""; L.forEach((e,i)=>{ if(e.nom!==dern){ dern=e.nom; console.log("== "+dern); }
    console.log(i+"|"+e.cle.replace(/\n/g,"\\n")+(e.trous.length&&!a.includes("--court")?"   ⟦"+e.trous.map((t,k)=>k+"="+t).join(" ; ")+"⟧":"")); });
  if(a[1]&&!a[1].startsWith("--")) fs.writeFileSync(a[1],JSON.stringify(L.map(e=>e.cle)));
}
else if(cmd==="ajoute"){
  const [lot,fic,trad]=a, L=JSON.parse(fs.readFileSync(lot,"utf8")), f=path.join(DICO,fic+".json");
  const o=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,"utf8")):{}; let n=0, faits=new Set();
  for(const li of fs.readFileSync(trad,"utf8").split("\n")){ if(!li.trim()) continue;
    let k,v; const m=li.match(/^(\d+)\|(.*)$/); if(m){ k=L[+m[1]]; v=m[2]; faits.add(+m[1]); } else { const x=li.indexOf(" => "); if(x<0) throw new Error("ligne illisible : "+li); k=li.slice(0,x).replace(/\\n/g,"\n"); v=li.slice(x+4); }
    if(k===undefined) throw new Error("numéro inconnu : "+li);
    v=v.replace(/\\n/g,"\n"); if(v==="=") v=k.replace(/^\w+::/,"");
    if(/—/.test(v)) throw new Error("tiret long : "+li);
    const nb=[...new Set((v.match(/<\/?\d+>/g)||[]))], ko=nb.filter(b=>!k.includes(b)); if(ko.length) throw new Error("balises "+ko+" : "+li);
    const h=(v.match(/\{(?:[a-z]+:)?(\d+)/g)||[]).map(x=>+x.match(/\d+/)[0]).filter(x=>!k.includes("{"+x+"}")); if(h.length) throw new Error("trous "+h+" : "+li);
    const jt=x=>[...new Set(x.match(/\{[A-Za-z]+\}/g)||[])].sort().join(); if(jt(v)!==jt(k)) throw new Error("jetons du jeu "+jt(k)+" ≠ "+jt(v)+" : "+li);
    const abs=[...new Set(k.match(/\{\d+\}/g)||[])].filter(t=>!(v.match(/\{(?:[a-z]+:)?\d+/g)||[]).some(x=>x.match(/\d+/)[0]===t.slice(1,-1))); if(abs.length&&!v.includes("{0}")&&process.env.V) console.log("trou laissé de côté",abs.join(),li);
    o[k]=v; n++; }
  fs.writeFileSync(f,JSON.stringify(o,null,1)+"\n"); const reste=L.map((_,i)=>i).filter(i=>!faits.has(i));
  console.log(n+" traductions rangées dans "+fic+".json"+(reste.length?" ; numéros sans traduction : "+reste.join(","):""));
}
else if(cmd==="orphelines"){ const S=charge(), vus=new Set(); M.parcours(S.ast,(n,c,u)=>{ for(const s of M.segments(u.S)){ vus.add(s.cle); vus.add(c.nom+"::"+s.cle); } }); let n=0; for(const k of lisDico().keys()) if(!vus.has(k)){ n++; console.log(k); } console.log(n+" orpheline(s)"); }
else if(cmd==="angle-mort"){ // les bouts de texte que estLu() n'ose pas compter (« , J5 », « (estim.) ») : à lire de temps en temps, le français s'y cache
  const S=charge(), D=lisDico(), vus=new Map();
  M.parcours(S.ast,(n,ctx,u)=>{ if(R.IGNORE_ZONES.test(ctx.nom)) return; const p=ctx.parent; if(p&&(p.type==="MemberExpression"||p.type==="SwitchCase"||(p.type==="Property"&&ctx.champ==="key")||(p.type==="BinaryExpression"&&p.operator!=="+"))) return;
    for(const s of M.segments(u.S)){ const t=nu(s.cle).trim(); if(estLu(s,ctx,u)||traduction(D,ctx.nom,s.cle)!==undefined||!/[A-Za-z]/.test(t)) continue;
      if(!s.trous.length&&!/ |\(/.test(s.cle)) continue; // un mot seul sans espace : presque toujours une clé du code
      if(/^[#.\[]|[=;{}]\s*[a-z]|px|#[0-9a-f]{3}|rgb|scale|matrix|\bvec\d|gl_|https?:|\.(png|js|webp)|^[MQ]\d|sans-serif|^[a-z]+[:/_-]\{|\]$/.test(s.cle.replace(/\{\d+\}/g,"§"))) continue;
      if(!vus.has(s.cle)) vus.set(s.cle,ctx.nom); } });
  for(const [k,n] of vus) console.log(n+"::"+k.slice(0,160)); console.log(vus.size+" bout(s) hors du compte"); }
else console.log(fs.readFileSync(__filename,"utf8").split("*/")[0]);
