// Nouveautés de la semaine en réel : une couverture, puis une scène par nouveauté, puis la fin.
// SPEC.couverture={titre, image?}, SPEC.diapos=[{kick,titre,texte,images:[uri],disposition:'ligne'|'colonne'}]
// La couverture est aussi la miniature du réel sur Instagram : elle est complète dès la première image
// (titre + une capture du jeu), sans animation d'entrée. Miniature Buffer : thumbnailOffset 1000.
// SPEC.couverture.image (facultatif) = la capture mise en vitrine ; sinon la première image des diapos.
const D_COUV=()=>2.4, D_DIAPO=5.0;
function DUREE_SCENE(){ return D_COUV()+D_DIAPO*window.SPEC.diapos.length; }
function vitrine(){
  const C=window.SPEC.couverture||{};
  if(C.image) return C.image;
  for(const D of window.SPEC.diapos) if(D.images&&D.images.length) return D.images[0];
  return null;
}
function couverture(t){
  const C=window.SPEC.couverture; const v=vitrine();
  const z=1+0.035*Math.min(1,t/D_COUV());
  return `<div class="cv-t">${C.titre}</div>
    ${v?`<div class="cv-img"><img src="${v}" style="transform:scale(${z})"></div>`:''}`;
}
function diapo(D,t){
  const k=ent(t,0,0.3), ti=ent(t,0.25), tx=ent(t,0.8), im=ent(t,1.3,0.5);
  const nl=Math.ceil(D.titre.replace(/<[^>]+>/g,'').length/17);
  const txTop=390+nl*80+40;
  const imTop=txTop+Math.ceil(D.texte.replace(/<[^>]+>/g,'').length/38)*56+60;
  const h=Math.max(300,1640-imTop);
  const n=(D.images||[]).length||1, mw=D.disposition==='colonne'?940:Math.floor((940-24*(n-1))/n);
  const imgs=(D.images||[]).map(u=>`<img src="${u}" style="max-width:${mw}px;max-height:${D.disposition==='colonne'?Math.floor((h-24*((D.images.length)-1))/D.images.length):h}px">`).join('');
  return `<div class="kick" style="opacity:${k}"><span>${D.kick||'NOUVEAU'}</span></div>
    <div class="ti" style="opacity:${ti};transform:translateY(${(1-ti)*24}px)">${D.titre}</div>
    <div class="tx" style="top:${txTop}px;opacity:${tx};transform:translateY(${(1-tx)*20}px)">${D.texte.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</div>
    <div class="imgs ${D.disposition||'ligne'}" style="top:${imTop}px;height:${h}px;opacity:${im};transform:translateY(${(1-im)*60}px)">${imgs}</div>`;
}
function scene(t){
  const dc=D_COUV();
  if(t<dc) return `<div id="nv">${couverture(t)}</div>`;
  const i=Math.floor((t-dc)/D_DIAPO);
  return `<div id="nv">${diapo(window.SPEC.diapos[i],t-dc-i*D_DIAPO)}</div>`;
}
