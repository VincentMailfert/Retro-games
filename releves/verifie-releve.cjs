// Vérificateur d'un relevé de saison (phase 1 de IMPORT_SAISON.md).
// Usage : node releves/verifie-releve.cjs releves/ANG-1994-95   (ou ITA-1990-91 : le pays se lit dans le nom du dossier)
// Il ne touche à rien : il lit le relevé et le registre des clubs du jeu, et dit
// « RELEVÉ VERT » ou la liste des défauts. Code de sortie 0 si vert, 1 sinon.
"use strict";
const fs = require("fs");
const path = require("path");

const dossier = process.argv[2];
if (!dossier) { console.error("Usage : node releves/verifie-releve.cjs releves/ANG-AAAA-AA"); process.exit(2); }

const erreurs = [];
const alertes = [];
const err = m => erreurs.push(m);
const alerte = m => alertes.push(m);

function litJSON(nom) {
  const f = path.join(dossier, nom);
  if (!fs.existsSync(f)) { err(`fichier absent : ${f}`); return null; }
  try { return JSON.parse(fs.readFileSync(f, "utf8")); }
  catch (e) { err(`${nom} n'est pas du JSON valide : ${e.message}`); return null; }
}

// Le pays se lit dans le nom du dossier (ANG-…, ITA-…). Tout ce qui en dépend est ici.
const PAYS = (/^([A-Z]{3})-\d{4}-\d{2}$/.exec(path.basename(path.resolve(dossier))) || [])[1] || "ANG";
const anDossier = +((/-(\d{4})-/.exec(path.basename(path.resolve(dossier))) || [])[1]);
// l'élite à sa vraie taille (la Serie A à dix-huit jusqu'en 2003-04, décision de l'auteur v3.00), vingt ailleurs
const TAILLE_D1 = (PAYS === "ITA" && anDossier <= 2003) ? 18 : 20;
// la France de 2010-11 à 2022-23 a vingt clubs en Ligue 1 et en Ligue 2 (dix-huit ensuite : à adapter le moment venu)
const CLASSES_D1 = PAYS === "ITA" ? [TAILLE_D1] : PAYS === "FRA" ? [20] : [20, 22];
const CLASSES_D2 = PAYS === "ITA" ? [20, 22, 24] : PAYS === "FRA" ? [20] : [24];
// deux points la victoire en Italie jusqu'en 1993-94, trois ensuite (et toujours trois en Angleterre dans le chantier)
const PTS_VICTOIRE = (PAYS === "ITA" && anDossier <= 1993) ? 2 : 3;
const NB_RETENUS = TAILLE_D1 * 20 + 20 * 18;

// Registre des clubs du pays dans le jeu, lu dans index.html (lecture seule).
const racine = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(racine, "championnat", "index.html"), "utf8");
// la France, premier pays du jeu, n'a pas de suffixe : ses clubs sont dans CLUBS, CLUBS_D2 et CLUBS_EXTRA, ses tables
// s'appellent STARS_1011, STARS_D2_1011 (FRA 2010-11, première saison française relevée avec ces outils, 14/12/2026)
const PFX = PAYS === "FRA" ? "" : PAYS;
const REGISTRES = PAYS === "FRA" ? ["CLUBS", "CLUBS_D2", "CLUBS_EXTRA"] : [`CLUBS_${PAYS}`];
const bloc = REGISTRES.map(t => html.slice(html.indexOf(`const ${t}=[`), html.indexOf("];", html.indexOf(`const ${t}=[`)))).join("\n");
const CODES_ANG = new Set([...bloc.matchAll(/id:"([A-Z]+)"/g)].map(m => m[1]));
if (CODES_ANG.size < 50) err(`registre ${REGISTRES.join("+")} illisible (${CODES_ANG.size} codes trouvés)`);

// Identifiants Transfermarkt vérifiés des clubs (releves/clubs-tm.json).
const TABLE_TM = JSON.parse(fs.readFileSync(path.join(__dirname, "clubs-tm.json"), "utf8")).clubs;

// Effectifs connus, pour le contrôle d'identité : ceux du jeu (STARS_ANGxxxx) et ceux des
// autres relevés posés à côté de celui-ci. Clé : année du coup d'envoi → code → noms courts.
const connus = {};
for (const m of html.matchAll(new RegExp(`const STARS_(?:D2_)?${PFX}(\\d{2})(\\d{2})=\\{([\\s\\S]*?)\\n\\};`, "g"))) {
  const a = (+m[1] < 50 ? 2000 : 1900) + +m[1];
  connus[a] = connus[a] || {};
  for (const c of m[3].matchAll(/\n ([A-Z]{2,4}):\[([\s\S]*?)\]\],?/g)) // {2,4} : l'OM (14/12/2026)
    connus[a][c[1]] = new Set([...c[2].matchAll(/\["([^"]+)"/g)].map(x => x[1]));
}
const dossierReleves = path.dirname(path.resolve(dossier));
for (const k of fs.readdirSync(dossierReleves)) {
  const mk = new RegExp(`^${PAYS}-(\\d{4})-\\d{2}$`).exec(k);
  if (!mk || k === path.basename(path.resolve(dossier))) continue;
  try {
    const p2 = JSON.parse(fs.readFileSync(path.join(dossierReleves, k, "plateau.json"), "utf8"));
    const j2 = JSON.parse(fs.readFileSync(path.join(dossierReleves, k, "joueurs.json"), "utf8"));
    const a = +mk[1];
    connus[a] = connus[a] || {};
    for (const c of [...(p2.d1 || []), ...(p2.d2 || [])])
      if (!connus[a][c]) connus[a][c] = new Set((j2[c] || []).filter(j => j.retenu).map(j => j.court));
  } catch (e) { /* relevé voisin illisible : on l'ignore ici, il a son propre contrôle */ }
}

const cleDossier = path.basename(path.resolve(dossier));
const mCle = new RegExp(`^${PAYS}-(\\d{4})-(\\d{2})$`).exec(cleDossier);
if (!mCle) err(`le dossier doit s'appeler ${PAYS}-AAAA-AA (trouvé : ${cleDossier})`);
const an = mCle ? +mCle[1] : NaN;
if (mCle && (an + 1) % 100 !== +mCle[2]) err(`clé incohérente : ${cleDossier}`);

// ---------- plateau.json ----------
const P = litJSON("plateau.json");
// Relevé de secours sans Transfermarkt (décision de l'auteur du 30/11/2026, voir championnat/routine-consigne.md).
const SECOURS = !!P && P.source_effectifs === "calcio-seriea.net";
function verifieClassement(nom, rangs, taillesPermises) {
  if (!Array.isArray(rangs)) { err(`${nom} absent`); return; }
  const n = rangs.length;
  if (!taillesPermises.includes(n)) err(`${nom} : ${n} clubs (attendu ${taillesPermises.join(" ou ")})`);
  const jAttendu = 2 * (n - 1);
  let sg = 0, sp = 0, sbp = 0, sbc = 0, ptsPrec = Infinity;
  rangs.forEach((r, i) => {
    const ou = `${nom} rang ${i + 1} (${r.club || "?"})`;
    if (r.rang !== i + 1) err(`${ou} : rang ${r.rang}, attendu ${i + 1}`);
    for (const k of ["j", "g", "n", "p", "bp", "bc", "pts"]) if (!Number.isInteger(r[k])) err(`${ou} : champ ${k} manquant ou non entier`);
    if (r.j !== jAttendu) err(`${ou} : ${r.j} matchs joués, attendu ${jAttendu}`);
    if (r.g + r.n + r.p !== r.j) err(`${ou} : g+n+p = ${r.g + r.n + r.p} ≠ j = ${r.j}`);
    const pen = r.penalite || 0;
    if (PTS_VICTOIRE * r.g + r.n - pen !== r.pts) err(`${ou} : ${PTS_VICTOIRE}×${r.g}+${r.n}${pen ? "−" + pen : ""} = ${PTS_VICTOIRE * r.g + r.n - pen} ≠ ${r.pts} points`);
    if (r.pts > ptsPrec) err(`${ou} : ${r.pts} points, plus que le club classé au-dessus`);
    ptsPrec = r.pts;
    if (r.code != null && !CODES_ANG.has(r.code)) err(`${ou} : code ${r.code} inconnu de CLUBS_${PAYS}`);
    sg += r.g; sp += r.p; sbp += r.bp; sbc += r.bc;
  });
  if (sg !== sp) err(`${nom} : ${sg} victoires pour ${sp} défaites (doivent être égales)`);
  if (sbp !== sbc) err(`${nom} : ${sbp} buts marqués pour ${sbc} encaissés (doivent être égaux)`);
}
let d1 = [], d2 = [];
if (P) {
  if (P.cle !== cleDossier) err(`plateau.cle = ${P.cle}, attendu ${cleDossier}`);
  if (P.pays !== PAYS) err(`plateau.pays = ${P.pays}, attendu ${PAYS}`);
  if (P.an !== an) err(`plateau.an = ${P.an}, attendu ${an}`);
  if (!Array.isArray(P.sources) || P.sources.length === 0) err("plateau.sources vide : citer les pages réellement lues");
  verifieClassement("classementD1", P.classementD1, CLASSES_D1);
  verifieClassement("classementD2", P.classementD2, CLASSES_D2);
  d1 = P.d1 || []; d2 = P.d2 || [];
  const tous = [...d1, ...d2];
  if (d1.length !== TAILLE_D1) err(`d1 : ${d1.length} clubs, attendu ${TAILLE_D1}`);
  if (d2.length !== 20) err(`d2 : ${d2.length} clubs, attendu 20`);
  if (new Set(tous).size !== tous.length) err("un club figure deux fois dans d1/d2");
  tous.forEach(c => { if (!CODES_ANG.has(c)) err(`club retenu ${c} inconnu de CLUBS_${PAYS} (arrêter : c'est du moteur, pas de la donnée)`); });
  const auClassement = new Set([...(P.classementD1 || []), ...(P.classementD2 || [])].map(r => r.code));
  tous.forEach(c => { if (!auClassement.has(c)) err(`club retenu ${c} absent des deux classements`); });
  const nbClassés = (P.classementD1 || []).length + (P.classementD2 || []).length;
  const ecartes = P.ecartes || [];
  const nbPlateau = TAILLE_D1 + 20;
  if (nbClassés - nbPlateau !== ecartes.length) err(`${nbClassés} clubs classés, ${nbPlateau} retenus : il faut ${nbClassés - nbPlateau} écartés justifiés, il y en a ${ecartes.length}`);
  ecartes.forEach(e => { if (!e.raison || e.raison.length < 10) err(`écarté ${e.code || e.club} sans raison écrite`); });
  ecartes.forEach(e => {
    if (/anti-?robot|inaccessible|bloqu|human verification|403|405/i.test(e.raison || ""))
      err(`écarté ${e.code || e.club} parce que la source a bloqué : ce n'est pas une raison, réessayer ou s'arrêter`);
  });
  const tete = (P.classementD2 || []).slice(0, 3).map(r => r.code);
  ecartes.forEach(e => { if (tete.includes(e.code)) err(`écarté ${e.code} alors qu'il finit dans les trois premiers de l'échelon du dessous`); });
  // Chaque club retenu doit avoir été relevé sous SON identifiant Transfermarkt.
  const tmClubs = P.tm_clubs || {};
  if (SECOURS) tous.forEach(c => {
    // en secours, chaque club est relevé sous sa page calcio-seriea.net de la saison ; son identité reste prouvée
    // plus bas par les hommes qu'il partage avec une saison voisine
    if (!P.csn_clubs || P.csn_clubs[c] == null) err(`csn_clubs : numéro calcio-seriea.net du club ${c} manquant`);
  });
  else tous.forEach(c => {
    const attendu = TABLE_TM[c] && TABLE_TM[c].tm;
    if (tmClubs[c] == null) err(`tm_clubs : identifiant Transfermarkt du club ${c} manquant (attendu ${attendu})`);
    else if (+tmClubs[c] !== attendu) err(`tm_clubs : ${c} relevé sous l'identifiant ${tmClubs[c]}, or c'est ${attendu} (${TABLE_TM[c].nom_tm}) : mauvais club`);
  });
  const noms = P.noms_proposes || [];
  if (noms.length < 1 || noms.length > 3) err("noms_proposes : de un à trois noms");
  noms.forEach(nm => {
    const mots = nm.trim().split(/\s+/).length;
    if (nm.length > 34) err(`nom proposé trop long (${nm.length} > 34) : ${nm}`);
    if (mots < 2 || mots > 5) err(`nom proposé de ${mots} mots (2 à 5) : ${nm}`);
    if (nm.includes("—")) err(`tiret long interdit : ${nm}`);
  });
}

// ---------- joueurs.json ----------
const J = litJSON("joueurs.json");
if (J && P) {
  const vusTM = new Map();
  const maigres = { d1: 0, d2: 0 };
  [...d1.map(c => [c, "d1"]), ...d2.map(c => [c, "d2"])].forEach(([code, div]) => {
    const liste = J[code];
    if (!Array.isArray(liste)) { err(`joueurs.json : club ${code} absent`); return; }
    if (liste.length < 10) maigres[div]++;
    const retenus = liste.filter(j => j.retenu);
    const quota = div === "d1" ? 20 : 18;
    if (retenus.length !== quota) err(`${code} : ${retenus.length} retenus, attendu ${quota}`);
    const parPoste = { G: 0, D: 0, M: 0, A: 0 };
    const courts = new Set();
    liste.forEach((j, i) => {
      const ou = `${code} #${i + 1} (${j.court || j.nom || "?"})`;
      if (!j.nom || !j.court) err(`${ou} : nom ou court manquant`);
      if (!"GDMA".includes(j.poste) || !j.poste) err(`${ou} : poste « ${j.poste} » (G, D, M ou A)`);
      const mN = /^(\d{4})(-\d{2}-\d{2})?$/.exec(j.naissance || "");
      if (!mN) err(`${ou} : naissance « ${j.naissance} » (AAAA-MM-JJ, ou AAAA)`);
      else { const age = an - +mN[1]; if (age < 15 || age > 41) err(`${ou} : ${age} ans au coup d'envoi, invraisemblable`); }
      if (![0, 1, 2, null].includes(j.arrivee ?? null)) err(`${ou} : arrivee doit valoir 0, 1, 2 ou null`);
      if (j.retenu) {
        parPoste[j.poste] = (parPoste[j.poste] || 0) + 1;
        if (j.arrivee === 0) err(`${ou} : retenu alors qu'arrivé en cours de saison (arrivee 0)`);
        if (courts.has(j.court)) err(`${ou} : nom court en double dans le club`);
        courts.add(j.court);
        // relevé de secours (décision de l'auteur du 30/11/2026) : un homme sans tm est identifié par son numéro csn
        const idj = j.tm != null ? j.tm : (SECOURS && j.csn != null ? "csn:" + j.csn : null);
        if (idj != null) {
          if (vusTM.has(idj)) err(`${ou} : identifiant ${idj} déjà retenu à ${vusTM.get(idj)} (dédoublonner au coup d'envoi)`);
          vusTM.set(idj, code);
        } else if (!j.source) err(`${ou} : sans identifiant TM, la source doit être nommée`);
      }
      const mI = /^([A-ZÀ-Ý][a-zà-ÿ]*(?:-[A-ZÀ-Ý][a-zà-ÿ]*)?)\. /.exec(j.court || "");
      if (j.prenom === undefined) err(`${ou} : champ prenom manquant (écrire "" si douteux)`);
      else if (mI && j.prenom && !j.prenom.startsWith(mI[1].split("-")[0])) err(`${ou} : prénom « ${j.prenom} » ne commence pas par l'initiale « ${mI[1]} »`);
    });
    if (retenus.length === quota) {
      if (parPoste.G < 2 || parPoste.D < 5 || parPoste.M < 5 || parPoste.A < 4)
        err(`${code} : minimums G2 D5 M5 A4 non tenus (G${parPoste.G} D${parPoste.D} M${parPoste.M} A${parPoste.A})`);
    }
    if (liste.some(j => j.retenu && j.invente)) err(`${code} : joueur inventé, interdit`);
  });
  // Identité : un vrai club garde une partie de ses hommes d'une saison à l'autre.
  [...d1, ...d2].forEach(code => {
    const ici = new Set((J[code] || []).filter(j => j.retenu).map(j => j.court));
    let meilleur = -1, ref = null;
    for (const v of [an - 1, an + 1, an - 2, an + 2]) {
      const e = connus[v] && connus[v][code];
      if (!e) continue;
      const o = [...ici].filter(x => e.has(x)).length;
      if (o > meilleur) { meilleur = o; ref = v; }
    }
    if (meilleur === -1) alerte(`${code} : aucune saison voisine connue, identité du club non contrôlée`);
    else if (meilleur < 3) err(`${code} : ${meilleur} joueur(s) en commun avec ${ref}-${String(ref + 1).slice(2)}, ce n'est sans doute pas le bon club`);
  });
  // Aucune donnée estimée : ni minutes fabriquées, ni effectifs sans Transfermarkt en masse.
  const tousRetenus = [...d1, ...d2].flatMap(c => (J[c] || []).filter(j => j.retenu));
  const avecMin = tousRetenus.filter(j => j.minutes > 0);
  const mult85 = avecMin.filter(j => j.minutes % 85 === 0).length;
  if (avecMin.length && mult85 / avecMin.length > 0.25) err(`${mult85}/${avecMin.length} minutes sont des multiples de 85 : minutes estimées, interdit (laisser null si inconnues)`);
  // Relevé de secours (décision de l'auteur du 30/11/2026, routine-consigne.md) : quand Transfermarkt est fermé,
  // calcio-seriea.net devient la source de référence de la saison, et c'est son numéro de joueur qui compte.
  const sansTM = tousRetenus.filter(j => j.tm == null && !(SECOURS && j.csn != null)).length;
  if (sansTM > 40) err(`${sansTM} retenus sans identifiant ${SECOURS ? "(ni Transfermarkt ni calcio-seriea.net)" : "Transfermarkt"} : la source principale a manqué, s'arrêter au lieu de tout prendre ailleurs`);
  for (const div of ["d1", "d2"]) if (maigres[div] > 3) err(`${div} : ${maigres[div]} clubs à moins de dix joueurs documentés, la saison n'est pas mûre`);
  const nbRetenus = [...d1, ...d2].reduce((s, c) => s + ((J[c] || []).filter(j => j.retenu).length), 0);
  if (nbRetenus !== NB_RETENUS) err(`${nbRetenus} joueurs retenus au total, attendu ${NB_RETENUS}`);
  const sansPrenom = [...d1, ...d2].flatMap(c => (J[c] || []).filter(j => j.retenu && j.prenom === "")).length;
  if (sansPrenom > 40) alerte(`${sansPrenom} retenus sans prénom : vérifier qu'il ne s'agit pas d'un oubli`);
}

// ---------- rapport.md ----------
const fr = path.join(dossier, "rapport.md");
if (!fs.existsSync(fr)) err("rapport.md absent");
else {
  const t = fs.readFileSync(fr, "utf8");
  for (const titre of ["## Importé", "## Vérifié", "## Doutes"]) if (!t.includes(titre)) err(`rapport.md : section « ${titre} » manquante`);
}

alertes.forEach(a => console.log("ALERTE  " + a));
if (erreurs.length) {
  erreurs.forEach(e => console.log("ROUGE   " + e));
  console.log(`\n${erreurs.length} défaut(s) : relevé NON conforme.`);
  process.exit(1);
}
console.log(`RELEVÉ VERT : ${cleDossier}, ${TAILLE_D1 + 20} clubs, ${NB_RETENUS} joueurs retenus.`);
