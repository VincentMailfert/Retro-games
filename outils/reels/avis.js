// Avis de recherche : trame validée par Vincent le 9 déc. 2026 (titre en deux coups de tampon,
// blason qui tombe et rebondit, la cible, la saison, l'étiquette posée de travers, puis la fin).
function DUREE_SCENE(){ return 13.2; }
function scene(t){
  const P=window.SPEC;
  const h1=tampon(t,0.3), h2=tampon(t,0.95);
  const tg=ent(t,1.7,0.35);
  const ub=clamp((t-3.0)/0.95); const by=rebond(ub)*200; const bo=clamp((t-3.0)/0.15);
  const q1=ent(t,4.1), q2=ent(t,4.8);
  const lignes=P.pour.split('<br>');
  // la quoi peut tenir sur deux lignes : on décale la suite
  const nq=P.quoi.split('<br>').length;
  const top0=1066+nq*60+50;
  const pour=lignes.map((l,i)=>{const u=ent(t,7.0+i*0.6);return `<div class="pour" style="top:${top0+i*54}px;opacity:${u};transform:translateY(${(1-u)*24}px)">${l}</div>`}).join('');
  const c=tampon(t,7.0+lignes.length*0.6+0.8);
  const caseTop=Math.max(1480, top0+lignes.length*54+60);
  return `<div id="av">
   <div class="tag" style="opacity:${tg}"><span>N°${String(P.n).padStart(2,'0')}</span></div>
   <h1 style="top:400px;opacity:${h1.o};transform:translateX(${h1.dx}px) scale(${h1.s})">AVIS DE</h1>
   <h1 style="top:528px;opacity:${h2.o};transform:translateX(${h2.dx}px) scale(${h2.s})">RECHERCHE</h1>
   <div class="bl" style="opacity:${bo};transform:translateY(${by}px) rotate(-4deg)">${P.blasonSvg}</div>
   <div class="qui" style="opacity:${q1};transform:translateY(${(1-q1)*24}px)">${P.qui}</div>
   <div class="quoi" style="opacity:${q2};transform:translateY(${(1-q2)*24}px)">${P.quoi}</div>
   ${pour}
   <div class="case" style="top:${caseTop}px;opacity:${c.o};transform:translateX(${c.dx}px) rotate(-2deg) scale(${c.s})"><span>${P.case}</span></div>
  </div>`;
}
