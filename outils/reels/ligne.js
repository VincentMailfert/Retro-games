// La ligne cachée : le classement se remplit du bas vers le haut, la ligne masquée tombe en dernier coup de tampon.
// SPEC: n, titre, sous, unite, lignes=[[rang, nom|null, detail, valeur]]
const T0=2.4, PAS=0.5;
function geo(){ const P=window.SPEC, n=P.lignes.length;
  const h={5:110,6:102,7:96,8:88}[n]||74, fs=n>=9?36:40;
  const top=660, entete=46; return {n,h,fs,top,entete}; }
function ordre(){ // de la dernière ligne à la première, la ligne cachée à la fin
  const P=window.SPEC; const idx=P.lignes.map((_,i)=>i).reverse();
  const c=idx.filter(i=>P.lignes[i][1]===null), autres=idx.filter(i=>P.lignes[i][1]!==null);
  return autres.concat(c); }
function DUREE_SCENE(){ const g=geo(); return T0+g.n*PAS+0.4+3.4; }
function scene(t){
  const P=window.SPEC, g=geo(), ord=ordre();
  const tg=ent(t,0,0.35), ti=ent(t,0.35), so=ent(t,0.9), en=ent(t,1.6);
  let y=0, rows='';
  const tops=[]; P.lignes.forEach((l,i)=>{ tops.push(y); y+= (l[1]===null? g.h+20 : g.h); });
  const det = g.n<9;
  P.lignes.forEach((l,i)=>{
    const k=ord.indexOf(i), d=T0+k*PAS + (l[1]===null?0.4:0);
    if(t<d) return;
    const [rg,nom,dt,val]=l; const dd=(det||nom===null)&&dt?`<span class="det">${dt}</span>`:'';
    let st, inner;
    if(nom===null){ const p=tampon(t,d); st=`opacity:${p.o};transform:translateX(${p.dx}px)`;
      const pulse=t>d+0.8?1+0.05*Math.sin((t-d)*5):1;
      inner=`<span class="nom"><span class="case" style="font-size:${g.fs}px;transform:rotate(-2deg) scale(${p.s*pulse})">? ? ?</span>${dd}</span>`; }
    else { const u=ent(t,d,0.35); st=`opacity:${u};transform:translateX(${(1-u)*50}px)`; inner=`<span class="nom">${nom}${dd}</span>`; }
    rows+=`<div class="row" style="top:${g.entete+tops[i]}px;height:${nom===null?g.h+20:g.h}px;font-size:${g.fs}px;${st}"><span class="rg">${rg}</span>${inner}<span class="bt">${val}</span></div>`;
  });
  const fin=g.top+g.entete+y;
  const ap=ent(t,T0+g.n*PAS+1.2);
  return `<div id="lc">
   <div class="tag" style="opacity:${tg}"><span>LA LIGNE CACHÉE</span></div>
   <h1 style="opacity:${ti};transform:translateY(${(1-ti)*24}px)">${P.titre}</h1>
   <div class="sous" style="opacity:${so}">${P.sous}</div>
   <div class="liste" style="top:${g.top}px"><div class="entete" style="opacity:${en}">${P.unite.toUpperCase()}</div>${rows}</div>
   <div class="appel" style="top:${Math.min(fin+70,1600)}px;opacity:${ap};transform:translateY(${(1-ap)*20}px)">Ta réponse en <b>commentaire</b></div>
  </div>`;
}
