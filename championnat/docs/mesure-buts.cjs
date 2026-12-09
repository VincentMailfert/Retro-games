// docs/mesure-buts.cjs DOSSIER_DU_BANC (chantier des buts, 09/12/2026) : pour chaque but, dans les 4 s avant le ballon au fond : vitesse max des joueurs, temps passé
// au-dessus de 10 m/s (course irréaliste), chevauchements (deux joueurs à moins de 0,7 m), sauts du ballon (> 45 m/s au sol)
const fs=require('fs'),path=require('path');const D=process.argv[2];
for(const d of fs.readdirSync(D).filter(x=>x.startsWith('but-')&&fs.statSync(path.join(D,x)).isDirectory()).sort()){
  const t=JSON.parse(fs.readFileSync(path.join(D,d,'traces.json')));const k=t.findIndex(s=>s&&s.phase==='but');
  if(k<0||!t[k].joueurs){console.log(d,'pas de mesure');continue;}
  let vmax=0,trop=0,chev=0,saut=0;
  for(let i=Math.max(1,k-100);i<k;i++){const a=t[i],b=t[i-1];if(!a.act||!b.act)continue;
    a.joueurs.forEach((p,j)=>{const q=b.joueurs[j];if(!p||!q)return;const v=Math.hypot(p[0]-q[0],p[1]-q[1])*25;vmax=Math.max(vmax,v);if(v>10)trop+=1/25;});
    for(let x=0;x<a.joueurs.length;x++)for(let y=x+1;y<a.joueurs.length;y++){const p=a.joueurs[x],q=a.joueurs[y];if(p&&q&&Math.hypot(p[0]-q[0],p[1]-q[1])<.7)chev+=1/25;}
    const vb=Math.hypot(a.ballon[0]-b.ballon[0],a.ballon[2]-b.ballon[2])*25;if(vb>45)saut++;}
  console.log(d.padEnd(12),'vmax',vmax.toFixed(1),'m/s | >10 m/s',trop.toFixed(1),'s-joueur | chevauchements',chev.toFixed(1),'s | sauts ballon',saut);
}
