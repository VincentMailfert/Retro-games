/* LA BANQUE DES BUTS (chantier de l'animation des buts, 09/12/2026)
   Lit docs/banque-buts.json (tiré des données ouvertes de vrais matchs par docs/banque-buts/extrait_metrica.py) et en
   écrit une version compacte dans le bloc MATCH3D du prototype, entre « BANQUE_BUTS » et « FIN_BANQUE_BUTS ».
   Positions en décimètres, une image toutes les 0,2 s, de t0 jusqu'à la frappe et un peu après.
   Usage, depuis championnat/ :  node docs/construit-banque-buts.cjs   puis   node docs/greffe-match-3d.cjs */
const fs = require("fs"), path = require("path");
const banque = JSON.parse(fs.readFileSync(path.join(__dirname, "banque-buts.json"), "utf8"));
const PAS = banque.pas, dm = v => Math.round(v * 10);
const sortie = [];
for (const a of banque.actions) {
  if (!a.utilisable) continue;
  /* 11/12/2026 : avec SkillCorner la banque passe de 8 à 44 actions ; on ne garde que les six dernières secondes avant la
     frappe (le moteur n'en rejoue jamais plus de quatre), pour ne pas alourdir le jeu */
  const coupe = arr => arr.filter(e => e[0] >= -6.01);
  a.ballon = coupe(a.ballon); for (const r of Object.keys(a.joueurs)) { a.joueurs[r] = coupe(a.joueurs[r]); if (!a.joueurs[r].length) delete a.joueurs[r]; }
  a.touches = a.touches.filter(t => t.t1 >= -6.01);
  const toutes = [a.ballon, ...Object.values(a.joueurs)];
  const t0 = Math.min(...toutes.map(x => x[0][0])), t1 = Math.max(...toutes.map(x => x[x.length - 1][0]));
  const n = Math.round((t1 - t0) / PAS) + 1;
  const piste = arr => { const out = new Array(n * 2).fill(null); let der = null;
    const parT = new Map(arr.map(e => [Math.round((e[0] - t0) / PAS), e]));
    for (let k = 0; k < n; k++) { const e = parT.get(k) || der; if (e) { out[2 * k] = dm(e[1]); out[2 * k + 1] = dm(e[2]); der = e; } }
    const prem = arr[0]; for (let k = 0; k < n && out[2 * k] == null; k++) { out[2 * k] = dm(prem[1]); out[2 * k + 1] = dm(prem[2]); }
    return out; };
  const r = {}; for (const [role, arr] of Object.entries(a.joueurs)) r[role] = piste(arr);
  r.B = piste(a.ballon);
  sortie.push({ id: a.id, ty: a.type, te: a.tete ? 1 : 0, po: a.possession, dt: a.dureeTir, bz: dm(a.but.z), ti: [dm(a.tir.x), dm(a.tir.z)], t0, r,
    to: a.touches.map(t => [t.t, t.j, t.geste, t.t1]) });
}
const js = JSON.stringify(sortie);
const f = path.join(__dirname, "prototype-match-3d.html");
const html = fs.readFileSync(f, "utf8");
const A = "/*BANQUE_BUTS*/", B = "/*FIN_BANQUE_BUTS*/";
const i = html.indexOf(A), j = html.indexOf(B);
if (i < 0 || j < i) {   // le moteur ne lit pas encore la banque (essai du 09/12/2026 mis de côté) : on range la version compacte à part
  fs.writeFileSync(path.join(__dirname, "banque-buts", "banque-compacte.json"), js);
  console.log("Pas de marqueurs BANQUE_BUTS dans le prototype : version compacte rangée dans docs/banque-buts/banque-compacte.json.");
} else fs.writeFileSync(f, html.slice(0, i + A.length) + js + html.slice(j));
console.log(`Banque des buts : ${sortie.length} actions (${sortie.map(s => s.ty).join(", ")}), ${js.length} caractères.`);
