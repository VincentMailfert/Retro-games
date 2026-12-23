/* Harnais de validation — SAISON DE DÉPART 2018-19 (FRA 2018-19, relevé du 23/12/2026, v3.90)
   La neuvième saison française de la suite « après 2010 », relevée (releves/FRA-2018-19) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11 à 2017-18. Mbappé, champion du monde, marque
   trente-trois buts ; le Paris SG est champion, Rennes lui prend la Coupe de France aux tirs au but.
   Vérifie : intégrité du registre SAISONS (un club neuf, Béziers), les hommes et les distinctions de l'année, les
   arrivées après le coup d'envoi, les graphies du jeu (dont Pelé Gomes), les homonymes, la liste du recruteur de l'été
   2018, l'année de base, l'été 2019 muet et l'Euro joué en 2021 (rien en 2020), les sièges européens, et une carrière
   multi-saisons depuis 18/19.
   Usage : node harness1819.cjs                                                                         */
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const a = html.indexOf("<script>") + "<script>".length;
const b = html.lastIndexOf("</script>");
const script = html.slice(a, b);

function makeStub() {
  let stub; const fn = function () { return stub; };
  stub = new Proxy(fn, {
    get(_t, p) { if (p === Symbol.toPrimitive) return () => ""; if (p === "length") return 0; return stub; },
    set() { return true; }, apply() { return stub; }, has() { return true; }, construct() { return stub; },
  });
  return stub;
}
const ls = { _m: {}, getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } };
global.document = makeStub();
global.window = { __TEST__: true, addEventListener() {}, removeEventListener() {}, localStorage: ls, location: { href: "" }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
global.localStorage = ls;
global.navigator = { userAgent: "harness" };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.getComputedStyle = () => makeStub();
global.requestAnimationFrame = (cb) => setTimeout(cb, 0);
global.cancelAnimationFrame = (id) => clearTimeout(id);

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1819,STARS_D2_1819,D1_1819,D2_1819,STARS_1718,STARS_D2_1718,BLASONS,MALEDICTIONS,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2018-19";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2018) fail("2018-19 doit être une saison française de 2018 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Rennes renverse le champion") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous) || /—/.test(S.nom)) fail("le nom et le sous-titre ne portent aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("18/19 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("18/19 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");
    // Listes rangées au VRAI classement final (Wikipédia, modèles des classements 2018-19 de Ligue 1 et de Ligue 2).
    const REELS_D1 = ["PSG", "LIL", "LYO", "STE", "OM", "MTP", "NIC", "REI", "NIM", "REN",
                      "STR", "NAN", "ANG", "BOR", "AMI", "TOU", "MON", "DIJ", "CAE", "GUI"];
    const REELS_D2 = ["MET", "BRE", "TRO", "PFC", "LEN", "LOR", "LEH", "ORL", "GRE", "CLE",
                      "CHA", "NIO", "VAN", "NCY", "AJA", "SOC", "ACA", "GFC", "BEZ", "RST"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 18/19 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2018-19, dans l'ordre du classement final (Reims et Nîmes promus ; le Paris SG champion)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 18/19 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2018-19 (Metz et Troyes descendus ; le Red Star, Béziers et Grenoble montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2018-19 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2018-19 (le Paris SG champion, Metz champion de L2)");
    // BÉZIERS, le seul club neuf : rouge et bleu, stade de la Méditerranée.
    const q = api.metaClub("BEZ"), bq = api.BLASONS.BEZ;
    if (!q || q.nom !== "Béziers" || q.stade !== "Stade de la Méditerranée" || !bq || bq.a !== "#df3f22" || bq.b !== "#004c7f" || !api.MALEDICTIONS.BEZ)
      fail("Béziers (BEZ) : nom, stade de la Méditerranée, blason rouge et bleu, présentation");
    else ok("Béziers, le seul club neuf : stade de la Méditerranée, blason rouge et bleu, sa présentation");
    if (/—/.test(api.MALEDICTIONS.BEZ || "")) fail("la présentation de Béziers porte un tiret long");

    let pb = [];
    for (const id of tous) {
      const L = (S.d1.includes(id) ? S.starsD1 : S.starsD2)[id];
      const attendu = S.d1.includes(id) ? 20 : 18;
      if (!L || L.length !== attendu) { pb.push(id + " : " + (L ? L.length : 0) + " joueurs (attendu " + attendu + ")"); continue; }
      for (const t of L) {
        if (!["G", "D", "M", "A"].includes(t[1])) pb.push(id + " poste invalide " + t[0]);
        if (!(t[2] >= 15 && t[2] <= 40)) pb.push(id + " âge hors bornes " + t[0] + " " + t[2]);
        if (!(t[3] >= 55 && t[3] <= 90)) pb.push(id + " note hors bornes " + t[0] + " " + t[3]);
        if (!(t[4] >= t[3] && t[4] <= 97)) pb.push(id + " pot incohérent " + t[0]);
      }
      const n = p => L.filter(t => t[1] === p).length;
      if (n("G") < 2 || n("D") < 5 || n("M") < 5 || n("A") < 4) pb.push(id + " sous les minimums 2-5-5-4");
    }
    if (pb.length) pb.forEach(fail); else ok("760 joueurs réels : 20 par club en L1, 18 en L2, minimums 2-5-5-4 tenus, âges et notes dans les bornes");
  }
} catch (e) { fail("exception registre : " + e.stack); }

/* ===== 2) Les hommes de l'année ===== */
console.log("2) Les hommes et les distinctions de 2018-19");
try {
  const S1 = api.STARS_1819, S2 = api.STARS_D2_1819;
  const tient = (T, club, nom, poste, note, pot, quoi) => {
    const t = trouve(T[club], nom);
    if (!t || t[1] !== poste || t[3] < note || t[4] < pot) fail(quoi + " : " + nom + " (" + club + ", " + poste + ") au moins " + note + "/" + pot + ", reçu " + (t ? t.join(" ") : "absent"));
    else ok(quoi + " : " + nom + ", noté " + t[3] + "/" + t[4]);
  };
  // Trophées UNFP 2019, buteurs et équipes types (Wikipédia française)
  tient(S1, "PSG", "K. Mbappé", "A", 88, 92, "meilleur joueur, meilleur espoir et meilleur buteur (trente-trois buts)");
  tient(S1, "PSG", "Neymar", "M", 89, 90, "équipe type, quinze buts");
  tient(S1, "PSG", "E. Cavani", "A", 86, 86, "dix-huit buts");
  tient(S1, "LIL", "N. Pépé", "A", 81, 86, "vingt-deux buts et onze passes pour le deuxième");
  tient(S1, "LIL", "M. Maignan", "G", 77, 85, "meilleur gardien");
  tient(S1, "LYO", "T. Ndombélé", "M", 79, 86, "équipe type");
  tient(S1, "NIM", "T. Savanier", "M", 75, 77, "meilleur passeur (treize)");
  tient(S1, "BOR", "J. Koundé", "D", 73, 86, "le défenseur de Bordeaux, vingt ans");
  tient(S1, "REN", "E. Camavinga", "M", 55, 90, "seize ans, déjà à Rennes");
  tient(S2, "BRE", "G. Charbonnier", "A", 75, 76, "meilleur joueur et meilleur buteur de Ligue 2 (vingt-sept buts)");
  tient(S2, "PFC", "V. Demarconnay", "G", 73, 73, "meilleur gardien de Ligue 2");
  tient(S2, "MET", "Habib Diallo", "A", 74, 79, "vingt-six buts pour le champion de Ligue 2");
  tient(S2, "LOR", "A. Claude-Maurice", "A", 72, 82, "équipe type de Ligue 2");

  // LES ARRIVÉES APRÈS LE COUP D'ENVOI (10 août en Ligue 1, 27 juillet en Ligue 2) : aucun n'est au club d'arrivée.
  const tousNoms = {}; for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) tousNoms[t[0]] = id;
  const tard = ["J. Denayer", "Moussa Dembélé", "M. Dembélé", "K. Strootman", "T. Kehrer", "J. Bernat", "L. Paredes", "H. Ben Arfa", "M. Niang", "R. Cabella", "C. Fàbregas"].filter(n => tousNoms[n]);
  if (tard.length) fail("arrivés après le coup d'envoi et pourtant dans un club : " + tard.join(", "));
  else ok("Denayer, Moussa Dembélé, Strootman, Kehrer, Bernat, Paredes, Ben Arfa, Niang, Cabella et Fàbregas, arrivés après le coup d'envoi, ne sont dans aucun club");
  // Ceux qui ont bougé en France après le coup d'envoi restent à leur club de départ, vérifié club par club.
  const depart = { "G. Laborde": "BOR", "L. Mothiba": "LIL", "F. Ballo-Touré": "LIL", "M. Balotelli": "NIC", "T. Delaine": "PFC", "K. Fortuné": "LEN", "F. Guilbert": "CAE", "O. Ba": "GFC", "H. Suk": "REI" };
  const mal = Object.keys(depart).filter(n => tousNoms[n] && tousNoms[n] !== depart[n]);
  const la = ["F. Ballo-Touré", "M. Balotelli", "T. Delaine", "F. Guilbert"].filter(n => tousNoms[n] !== depart[n]);
  if (mal.length || la.length) fail("club du coup d'envoi faux : " + mal.concat(la).map(n => n + "=" + tousNoms[n]).join(", "));
  else ok("Ballo-Touré à Lille, Balotelli à Nice, Delaine au Paris FC, Guilbert à Caen (vendu en janvier et prêté à son propre club) : le club du coup d'envoi");

  // LES VÉTÉRANS : Hilton et Nivet, 41 ans, sont au-delà de ce que le jeu accepte.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 30 || !vets.includes("G. Buffon") || vets.includes("Hilton") || vets.includes("B. Nivet"))
    fail("18/19 compte 30 hommes de 35 ans et plus (dont Buffon, sans Hilton ni Nivet), reçu " + vets.length + " : " + vets.join(", "));
  else ok(vets.length + " hommes de trente-cinq ans et plus, dont Gianluigi Buffon à 40 ans ; Hilton et Nivet, 41 ans, n'y sont pas");
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1819) for (const t of api.STARS_1819[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1819) for (const t of api.STARS_D2_1819[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 18/19 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 18/19");
  // PELÉ GOMES (Monaco) et SILAS WAMANGITUKA (Paris FC) : leur surnom seul est à un autre homme du jeu.
  const GRAPHIES = [["MON", "Pelé Gomes"], ["MON", "Djibril Sidibé"], ["LYO", "Marcelo Guedes"], ["LYO", "Rafael da Silva"],
                    ["LYO", "Ferland Mendy"], ["NIM", "M. Diallo"], ["REN", "A. Diallo"], ["OM", "Boubacar Kamara"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1819[id], n));
  if (ratees.length || !trouve(api.STARS_D2_1819.PFC, "S. Wamangituka")) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : " + GRAPHIES.map(g => g[1]).join(", ") + ", S. Wamangituka");
  const DOUBLES = ["Pelé", "Silas", "Marcelo", "Mustapha Diallo", "Rafael", "D. Sidibé", "F. Mendy", "Abdoulaye Diallo"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route");

  api.nouvellePartie("PSG", KEY);
  const Gv = api.getG();
  const enFr = new Set(); for (const c of Gv.clubs.concat(Gv.autre)) for (const j of c.joueurs) if (j.reel) enFr.add(j.nom);
  const surDeux = []; for (const c of Gv.europe) for (const j of c.joueurs) if (j.reel && enFr.has(j.nom)) surDeux.push(j.nom + " (" + c.id + ")");
  if (surDeux.length) fail("joueurs réels à la fois en France et en Europe : " + surDeux.join(", "));
  else ok("aucun joueur réel à la fois en France et dans un club européen");
  const courts = Gv.europe.filter(c => ["G", "D", "M", "A"].some(p => c.joueurs.filter(j => j.pos === p).length < api.CIBLE[p]));
  if (courts.length) fail("clubs européens sous l'effectif cible après réconciliation : " + courts.map(c => c.id).join(","));
  const employes = new Set(); for (const c of Gv.clubs.concat(Gv.autre || [])) for (const j of c.joueurs) employes.add(j.nom);
  const vivNoms = []; for (const t in (Gv.vivier || {})) for (const e of Gv.vivier[t]) vivNoms.push(e[0]);
  const coll = [...new Set(vivNoms.filter(n => employes.has(n)))];
  if (coll.length) fail("vivier 18/19 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2018 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2018 : chaque homme à son club de la fin du mercato, au 1er septembre 2018
  const V = api.VIVIER_SAISON[2018] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  const ETE = { "C. Ronaldo": "Juventus", "T. Courtois": "Real Madrid", "Alisson": "Liverpool", "Fabinho Tavares": "Liverpool", "T. Lemar": "Atlético Madrid", "R. Mahrez": "Manchester City", "C. Lenglet": "FC Barcelone", "L. Digne": "Everton", "S. N'Zonzi": "AS Roma", "T. Bakayoko": "Milan AC" };
  const fauxClubs = Object.keys(ETE).filter(n => club(n) !== ETE[n]);
  if (V.length < 40) fail("la liste de l'été 2018 est maigre : " + V.length + " noms");
  else if (fauxClubs.length) fail("l'été 2018, club faux : " + fauxClubs.map(n => n + "=" + club(n)).join(", "));
  else ok("la liste de l'été 2018 compte " + V.length + " noms, chacun à son club de la fin du mercato (" + Object.keys(ETE).map(n => n + " : " + ETE[n]).join(", ") + ")");
  const partis = ["Neymar", "K. Mbappé", "D. Payet", "N. Fekir", "G. Buffon", "Jorginho", "Ederson"].filter(n => club(n));
  if (partis.length) fail("en France, ou nom porté par un autre homme du jeu : " + partis.join(", "));
  else ok("Neymar, Mbappé, Payet, Fekir et Buffon, en France en 2018-19, ne sont pas à la liste ; Jorginho et Ederson non plus (leur nom est à un autre homme)");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2018 joue en France en 2018-19");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, étés 2019 et 2020 muets, l'Euro en 2021, sièges européens");
try {
  api.nouvellePartie("PSG", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2018 || api.anneeJeu() !== 2018) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2018, saison 2018-19");
  const etes = [];
  for (let s = 0; s < 3; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (/ÉTÉ 20\d\d/.test(etes[0]) || /ÉTÉ 20\d\d/.test(etes[1])) fail("les étés 2019 et 2020 ne portent aucun tournoi");
  else ok("les étés 2019 et 2020 sont MUETS (l'Euro 2020 s'est joué en 2021)");
  if (!/ÉTÉ 2021/.test(etes[2]) || /LA FRANCE CHAMPIONNE/.test(etes[2])) fail("l'Euro joué en 2021 tombe à la TROISIÈME intersaison, sans sacre français — reçu « " + etes[2].slice(0, 160) + " »");
  else ok("l'EURO joué en 2021 tombe à la TROISIÈME intersaison, sans sacre français");

  // L'Europe 2018-19 se gagne sur le classement 2017-18 : le PARIS SG, MONACO et LYON en C1 ; MARSEILLE (4e) et RENNES (5e)
  // en phase de groupes de la Ligue Europa, BORDEAUX (6e) au deuxième tour préliminaire.
  const attendu = { PSG: "C1", MON: "C1", LYO: "C1", OM: "C3", REN: "C3", BOR: "C3", LIL: null, STE: null, NIC: null, MET: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : le Paris SG, Monaco et Lyon en C1 ; Marseille, Rennes et Bordeaux en Ligue Europa ; Lille, Saint-Étienne et Nice sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2018-19 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 18/19 ===== */
console.log("5) Carrière multi-saisons depuis 18/19 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["PSG", "GUI", "MET", "BEZ"];  // le champion, le dernier, le champion de L2, le club neuf
const NS = 5;
for (const dep of departs) {
  try {
    api.nouvellePartie(dep, KEY);
    for (let s = 0; s < NS; s++) {
      for (let d = 0; d < 38; d++) api.jouerJournee();
      const G = api.getG();
      let bp = 0, jSum = 0;
      for (const c of G.clubs) { bp += c.bp; jSum += c.j; }
      totalButs += bp; totalMatchs += jSum / 2;
      G.vire = null;
      api.intersaison();
      let mx = 0, actif36 = null;
      for (const c of api.getG().clubs) for (const j of c.joueurs) { if (j.age > mx) mx = j.age; if (j.age >= 36) actif36 = j; }
      if (actif36) { fail("joueur 36+ actif après vieillissement : " + actif36.nom + " (" + actif36.age + ")"); break; }
      if (mx > 35) { fail("âge max " + mx + " > 35"); break; }
    }
    ok("club " + dep + " : " + NS + " saisons sans exception (âge max ≤ 35)");
  } catch (e) { fail("exception carrière 18/19 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 18/19 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 18/19 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 18/19 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 18/19 : TOUT EST VERT" : "\n❌ HARNAIS 18/19 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
