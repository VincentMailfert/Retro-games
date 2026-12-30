/* Le découpage des textes du jeu, partagé par les trois outils de ce dossier.
   Un texte du jeu est une UNITÉ : une chaîne, un gabarit `…${x}…` ou une addition "a"+x+"b", lue comme un seul
   bloc à trous. Chaque unité est coupée en SEGMENTS aux balises de bloc (div, p, td, button…), et les attributs
   lus par le joueur (title, aria-label, placeholder, alt) font chacun un segment. Un segment s'écrit :
     {0} {1}…      les trous, dans l'ordre du français
     <1>…</1>      les balises en ligne (b, span, i…), </0> = une balise ouverte avant le segment
   C'est cette écriture, « la clé », qu'on retrouve dans le dictionnaire. */
const acorn=require("./acorn.cjs");
const TROU=0xE000;
const BLOC=/^<\/?(?:div|p|h[1-6]|td|th|tr|table|thead|tbody|tfoot|ul|ol|li|button|label|option|optgroup|select|input|textarea|section|article|header|footer|nav|main|svg|img|hr|details|summary|g|text|tspan|path|rect|circle|figure|figcaption|canvas|fieldset|legend|form|dl|dt|dd|colgroup|col|caption|pre|blockquote|defs|line|polygon|polyline|ellipse|use|title|style)\b/i;
const BALISE=/<\/?[a-zA-Z!\uE000-\uF8FF](?:[^<>"']|"[^"]*"|'[^']*')*>/g;
const ATTR=/(\s(?:title|aria-label|placeholder|alt|data-tip|data-label|label)=)("([^"]*)"|'([^']*)')/g;
const LETTRE=/[A-Za-zÀ-ÿŒœᵃ-ᶿ]/;

function analyse(js){ return acorn.parse(js,{ecmaVersion:2023, sourceType:"script"}); }

function estTexte(n){ return n && ((n.type==="Literal" && typeof n.value==="string") || n.type==="TemplateLiteral"); }
function portePlus(n){ return n.type==="BinaryExpression" && n.operator==="+"; }
function aChaine(n){ return estTexte(n) || (portePlus(n) && (aChaine(n.left)||aChaine(n.right))); }

/* Aplatit une unité : {s} pour du texte, {n} pour un trou. */
function pieces(n, out){
  if(n.type==="Literal" && typeof n.value==="string") out.push({s:n.value});
  else if(n.type==="TemplateLiteral") n.quasis.forEach((q,i)=>{ out.push({s:q.value.cooked}); if(i<n.expressions.length) pieceTrou(n.expressions[i], out); });
  else if(portePlus(n) && aChaine(n)){ // tant que la gauche ne contient pas de chaîne, c'est peut-être une addition de nombres
    if(aChaine(n.left)) pieces(n.left,out); else out.push({n:n.left});
    if(aChaine(n.right)) pieces(n.right,out); else out.push({n:n.right});
  } else out.push({n});
  return out;
}
function pieceTrou(e,out){ if(aChaine(e)) pieces(e,out); else out.push({n:e}); }

function unite(n){ // { S : le texte, trous en caractères privés ; trous : les nœuds }
  let S=""; const trous=[];
  for(const p of pieces(n,[])){ if(p.n){ S+=String.fromCharCode(TROU+trous.length); trous.push(p.n); } else S+=p.s; }
  return {S,trous};
}

/* Les segments d'une unité : [{a,b (bornes dans S), cle, jetons:{trous:[k…], balises:{num:[début,fin]}}}] */
function segments(S){
  const segs=[], bornes=[]; let deb=0;
  const lt=S.indexOf("<"), gt=S.indexOf(">"); // une chaîne peut commencer au milieu d'une balise : `" class="x">Texte`
  if(gt>=0 && (lt<0||gt<lt) && /["'=]/.test(S.slice(0,gt))){ attributs(S,0,gt+1,segs); deb=gt+1; }
  else if(gt===0) deb=1;
  // une chaîne peut n'être que des attributs : ` disabled title="Trésorerie insuffisante"`
  else if(lt<0 && gt<0 && /^\s*(?:[\w-]+(?:="[^"]*"|='[^']*')?\s+)*(?:title|aria-label|placeholder|alt|class|style|data-[\w-]+)=["']/.test(S)){ attributs(" "+S,0,S.length+1,segs); for(const x of segs){ x.a--; x.b--; } return segs; }
  BALISE.lastIndex=deb; let m, cur=deb, morceau=[];
  const ferme=()=>{ if(morceau.length) segment(S,morceau,segs); morceau=[]; };
  while((m=BALISE.exec(S))){
    if(m.index>cur) morceau.push({t:1,a:cur,b:m.index});
    attributs(S,m.index,m.index+m[0].length,segs);
    if(BLOC.test(m[0])) ferme(); else morceau.push({t:0,a:m.index,b:m.index+m[0].length});
    cur=m.index+m[0].length;
  }
  if(cur<S.length){ // une balise peut rester ouverte en fin de chaîne : `<div class="`
    const o=S.slice(cur).search(/<\/?[a-zA-Z]/);
    if(o>=0){ if(o>0) morceau.push({t:1,a:cur,b:cur+o}); attributs(S,cur+o,S.length,segs); }
    else morceau.push({t:1,a:cur,b:S.length});
  }
  ferme();
  return segs.sort((x,y)=>x.a-y.a);
}
function attributs(S,a,b,segs){
  const t=S.slice(a,b); let m; ATTR.lastIndex=0;
  while((m=ATTR.exec(t))){ const v=m[3]!==undefined?m[3]:m[4]; const d=a+m.index+m[1].length+1; segment(S,[{t:1,a:d,b:d+v.length}],segs,m[2][0]); }
}
function segment(S,mc,segs,guillemet){
  // on rogne les balises et les blancs aux deux bouts
  while(mc.length && (!mc[0].t || !S.slice(mc[0].a,mc[0].b).trim())) mc.shift();
  while(mc.length && (!mc[mc.length-1].t || !S.slice(mc[mc.length-1].a,mc[mc.length-1].b).trim())) mc.pop();
  if(!mc.length) return;
  let a=mc[0].a, b=mc[mc.length-1].b;
  while(/\s/.test(S[a])) a++; while(/\s/.test(S[b-1])) b--;
  let cle="", nTrou=0, nBal=0; const pile=[], trous=[], balises={};
  for(const x of mc){
    const txt=S.slice(Math.max(a,x.a),Math.min(b,x.b));
    if(x.t) cle+=txt.replace(/[\uE000-\uF8FF]/g,c=>{ trous.push(c.charCodeAt(0)-TROU); return "{"+(nTrou++)+"}"; });
    else if(/^<br/i.test(txt)){ cle+="<br>"; balises.br=[x.a,x.b]; }
    else if(txt[1]==="/"){ const k=pile.length?pile.pop():0; cle+="</"+k+">"; balises["/"+k]=[x.a,x.b]; }
    else { nBal++; if(!/\/>$/.test(txt)) pile.push(nBal); cle+="<"+nBal+">"; balises[nBal]=[x.a,x.b]; }
  }
  cle=cle.replace(/[ \t]*\n\s*/g," ");
  if(!LETTRE.test(cle.replace(/<[^>]*>|\{\d+\}|&[a-z]+;/g,""))) return;
  segs.push({a,b,cle,trous,balises,guillemet});
}

/* Parcourt l'arbre et appelle f(noeud, contexte) sur chaque unité ; les trous sont visités ensuite.
   contexte : {nom : la déclaration de premier niveau, parent, champ} */
function parcours(ast,f){
  const voir=(n,p,k,nom)=>{
    if(!n || typeof n!=="object") return;
    if(Array.isArray(n)){ for(const x of n) voir(x,p,k,nom); return; }
    if(!n.type) return;
    if(estTexte(n) || (portePlus(n)&&aChaine(n))){
      if(p && p.type==="TaggedTemplateExpression") return;
      const u=unite(n); f(n,{nom,parent:p,champ:k},u);
      for(const t of u.trous) voir(t,n,"trou",nom);
      return;
    }
    for(const c in n){ if(c==="type"||c==="start"||c==="end") continue; const v=n[c]; if(v&&typeof v==="object") voir(v,n,c,nom); }
  };
  for(const d of ast.body){
    if(d.type==="VariableDeclaration") for(const v of d.declarations) voir(v,d,"declarations",v.id.name||"?");
    else voir(d,ast,"body",(d.id&&d.id.name)||"(racine)");
  }
}
function decoupe(html){
  const i=html.indexOf("<script>\n",html.indexOf("<body"))+8, j=html.lastIndexOf("</script>");
  return {avant:html.slice(0,i), js:html.slice(i,j), apres:html.slice(j)};
}
module.exports={analyse,parcours,unite,segments,decoupe,TROU};
