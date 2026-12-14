// Outils communs à toutes les séries. Chaque série définit scene(t) et DUREE_SCENE.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const easeOut=(u,k=3)=>1-Math.pow(1-u,k);
const ent=(t,d,dur=0.45,k=3)=>easeOut(clamp((t-d)/dur),k);
// rebond : arrive d'en haut et rebondit deux fois
function rebond(u){ if(u<=0) return -1; if(u>=1) return 0;
  const n=7.5625,d=2.75; let x=u, y;
  if(x<1/d) y=n*x*x; else if(x<2/d){x-=1.5/d;y=n*x*x+.75}else if(x<2.5/d){x-=2.25/d;y=n*x*x+.9375}else{x-=2.625/d;y=n*x*x+.984375}
  return y-1; }
// coup de tampon : grossi puis écrasé, petit tremblement
function tampon(t,d){ const u=clamp((t-d)/0.22); if(t<d) return {o:0,s:1.7,dx:0};
  const s=1.7-0.7*easeOut(u,2); const sh=(t-d<0.45 && u>=1)? Math.sin((t-d)*90)*6*(1-(t-d)/0.45):0; return {o:clamp(u*3),s,dx:sh}; }
function fin(t){ // t = temps depuis le début de la fin
  const e=(d)=>ent(t,d);
  const u0=e(0), u1=e(0.25), u2=e(0.45), u3=e(0.65), u4=e(0.85);
  const pulse=t>1.4 ? 1+0.025*Math.sin((t-1.4)*6) : 1;
  const F=window.SPEC.fin||{};
  return `<div id="fin">
    <div class="logo" style="opacity:${u0};transform:scale(${0.72+0.04*u0})">${LOGO}</div>
    <div class="quand" style="opacity:${u1}">${F.quand||''}</div>
    <div class="titre" style="opacity:${u2};transform:translateY(${(1-u2)*30}px)">${F.titre||'Prends les rênes<br>de <b>ton club</b>'}</div>
    <div class="sous" style="opacity:${u3};transform:translateY(${(1-u3)*24}px)">${F.sous||"et réécris l'histoire."}</div>
    <div class="bouton" style="opacity:${u4};transform:translateY(${(1-u4)*40}px) scale(${pulse})"><i></i>JOUER</div>
    <div class="site" style="opacity:${u4}">multiplex.club</div></div>`;
}
const DUREE_FIN=3.8;
function rend(t){
  const S=document.getElementById('scene'); document.getElementById('lignes').style.display = t<DUREE_SCENE()?'none':'';
  if(t<DUREE_SCENE()) S.innerHTML=scene(t); else S.innerHTML=fin(t-DUREE_SCENE());
}
function duree(){ return DUREE_SCENE()+DUREE_FIN; }
