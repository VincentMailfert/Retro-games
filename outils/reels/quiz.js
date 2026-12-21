// Quiz (Devine le joueur, Joueur flouté) : le visuel du post se construit morceau par morceau.
// SPEC.png, SPEC.plaque, SPEC.clips=[{x,y,w,h,t,a}], SPEC.duree, SPEC.zoom={t,x,y,s}, SPEC.halo={x,y,w,h,t}, SPEC.q={x,y,t,size}
function DUREE_SCENE(){ return window.SPEC.duree; }
function clip(c,t){
  if(t<c.t) return '';
  let o=1, tr='', cl='';
  const u=ent(t,c.t,0.4);
  if(c.a==='fade'){ o=u; tr=`translateY(${(1-u)*16}px)`; }
  else if(c.a==='pop'){ o=clamp((t-c.t)/0.12); const s=1+0.35*(1-easeOut(clamp((t-c.t)/0.3),2)); tr=`scale(${s})`; }
  else if(c.a==='slide'){ o=u; tr=`translateX(${(1-u)*60}px)`; }
  else if(c.a==='tampon'){ const p=tampon(t,c.t); o=p.o; tr=`translateX(${p.dx}px) scale(${p.s})`; }
  else if(c.a==='grand'){ o=u; tr=`scale(${1.08-0.08*u})`; }
  else if(c.a==='wipe'){ const w=easeOut(clamp((t-c.t)/c.dur),1.6); cl=`clip-path:inset(0 0 ${(1-w)*100}% 0);`; }
  return `<div class="c" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;background-image:url(${window.SPEC.png});background-position:${-c.x}px ${-c.y}px;opacity:${o};transform:${tr};${cl}"></div>`;
}
function tableau(T,t){
  const w=easeOut(clamp((t-T.t)/T.dur),1.6);
  const fs=T.font, h=T.rowh;
  const lig=(r,cls)=>`<div class="l ${cls||''}" style="height:${h}px;font-size:${fs}px">`+
    `<span class="xi">${r.xi?'XI':''}</span><span class="nom">${r.cible?`<i class="flou" style="height:${Math.round(h*0.6)}px"></i>`:r.nom}</span>`+
    `<span class="p">${r.p}</span><span class="age">${r.age}</span><span class="note">${r.note}</span></div>`;
  const tete=`<div class="l t" style="height:${h}px;font-size:${fs*0.85}px"><span class="xi"></span><span class="nom" style="font-weight:400">Joueur</span><span class="p">P</span><span class="age">Âge</span><span class="note">Note</span></div>`;
  return `<div class="tab" style="left:${T.x}px;top:${T.y}px;width:${T.w}px;opacity:${t<T.t?0:1};clip-path:inset(0 0 ${(1-w)*100}% 0)">${tete}${T.lignes.map(r=>lig(r)).join('')}</div>`;
}
function scene(t){
  const P=window.SPEC;
  let cam='';
  if(P.zoom){ const z=1+(P.zoom.s-1)*easeOut(clamp((t-P.zoom.t)/1.4),3); cam=`transform-origin:${P.zoom.x}px ${P.zoom.y}px;transform:scale(${z})`; }
  let extra=P.tableau?tableau(P.tableau,t):'';
  if(P.halo && t>=P.halo.t){ const u=ent(t,P.halo.t,0.3); const p=1+0.06*Math.sin((t-P.halo.t)*5);
    const voile=P.halo.voile?`box-shadow:0 0 40px rgba(255,210,74,.7),0 0 0 3000px rgba(4,9,18,${(P.halo.voile===1?0.6:P.halo.voile)*u});`:'';
    extra+=`<div class="halo" style="left:${P.halo.x-(P.halo.m??10)}px;top:${P.halo.y-(P.halo.m??10)}px;width:${P.halo.w+2*(P.halo.m??10)}px;height:${P.halo.h+2*(P.halo.m??10)}px;opacity:${u};transform:scale(${p});${voile}"></div>`; }
  if(P.q && t>=P.q.t){ const g=tampon(t,P.q.t); const p=1+0.05*Math.sin((t-P.q.t)*4);
    extra+=`<div class="q" style="left:${P.q.x-150}px;width:300px;top:${P.q.y}px;font-size:${P.q.size}px;opacity:${g.o};transform:translateX(${g.dx}px) scale(${g.s*p})">?</div>`; }
  return `<div id="qz"><div class="plaque" style="background-image:url(${P.plaque})"></div>
    <div class="cam" style="${cam}">${P.clips.filter(c=>!c.dessus).map(c=>clip(c,t)).join('')}${extra}${P.clips.filter(c=>c.dessus).map(c=>clip(c,t)).join('')}</div></div>`;
}
