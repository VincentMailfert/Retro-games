// docs/mesure-hors-jeu.cjs DOSSIER_DU_BANC (chantier des buts, 12/12/2026, consigne de l'auteur : « respecte toujours la règle du hors-jeu »)
// Pour chaque but, image par image jusqu'au départ de la dernière passe : un attaquant (hors gardien) se trouve-t-il dans la moitié
// adverse, plus près du but que l'avant-dernier adversaire (gardien compris) ? Tolérance 0,3 m.
const fs=require('fs'),path=require('path');const D=process.argv[2];let total=0;
const camp=c=>c==='dom'?0:1;
for(const d of fs.readdirSync(D).filter(x=>x.startsWith('but-')&&fs.statSync(path.join(D,x)).isDirectory()).sort()){
  const t=JSON.parse(fs.readFileSync(path.join(D,d,'traces.json')));let n=0,pire=0,vues=0;
  for(const e of t){ const a=e&&e.act; if(!a||a.genre!=='but'||a.uPasse==null||a.u>=a.uPasse||!e.joueurs||e.joueurs.some(p=>p&&p.length<4)) continue; vues++;
    const s=a.s, att=camp(a.att);
    const adv=e.joueurs.filter(p=>p&&p[2]!==att).map(p=>p[0]*s).sort((p,q)=>q-p);
    const ligne=Math.max(adv[1], 0);
    const tete=Math.max(...e.joueurs.filter(p=>p&&p[2]===att&&!p[3]).map(p=>p[0]*s));
    if(tete>ligne+.3){ n++; pire=Math.max(pire,tete-ligne); } }
  total+=n; console.log(d.padEnd(12),'images vérifiées',String(vues).padStart(3),'| hors-jeu',n,n?`(jusqu'à ${pire.toFixed(1)} m)`:'');
}
console.log(total?`HORS-JEU : ${total} images`:'Aucun hors-jeu.');
