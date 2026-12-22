/* Harnais de validation — SAISON DE DÉPART 2017-18 (FRA 2017-18, relevé du 22/12/2026, v3.88)
   La huitième saison française de la suite « après 2010 », relevée (releves/FRA-2017-18) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11 à 2016-17. Le Paris SG paie 222 millions pour Neymar,
   Mbappé ouvre la saison à Monaco avant d'être prêté à Paris le 31 août, et Cavani marque vingt-huit buts.
   Vérifie : intégrité du registre SAISONS (un club neuf, Quevilly-Rouen ; le Paris FC repêché après la rétrogradation
   de Bastia), les hommes et les distinctions de l'année, les arrivées après le coup d'envoi, les graphies du jeu (dont
   Marcelo Guedes), les homonymes, la liste du recruteur de l'été 2017, l'année de base, le Mondial 2018 gagné par la
   France à la première intersaison, les sièges européens, et une carrière multi-saisons depuis 17/18.
   Usage : node harness1718.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1718,STARS_D2_1718,D1_1718,D2_1718,STARS_1617,STARS_D2_1617,BLASONS,MALEDICTIONS,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2017-18";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2017) fail("2017-18 doit être une saison française de 2017 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Le transfert du siècle") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous) || /—/.test(S.nom)) fail("le nom et le sous-titre ne portent aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("17/18 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("17/18 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");
    // Listes rangées au VRAI classement final (Wikipédia, modèles des classements 2017-18 de Ligue 1 et de Ligue 2).
    const REELS_D1 = ["PSG", "MON", "LYO", "OM", "REN", "BOR", "STE", "NIC", "NAN", "MTP",
                      "DIJ", "GUI", "AMI", "ANG", "STR", "CAE", "LIL", "TOU", "TRO", "MET"];
    const REELS_D2 = ["REI", "NIM", "ACA", "LEH", "BRE", "CLE", "LOR", "PFC", "CHA", "SOC",
                      "AJA", "ORL", "VAN", "LEN", "NIO", "GFC", "NCY", "BGP", "QRM", "TRS"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 17/18 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2017-18, dans l'ordre du classement final (Strasbourg, Amiens et Troyes promus ; le Paris SG champion)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 17/18 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2017-18 (Lorient, Nancy et Bastia descendus, Bastia rétrogradé plus bas ; Châteauroux, Quevilly-Rouen et le Paris FC montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2017-18 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2017-18 (le Paris SG champion, Reims champion de L2)");
    // QUEVILLY-ROUEN, le seul club neuf : jaune et rouge, stade Robert-Diochon.
    const q = api.metaClub("QRM"), bq = api.BLASONS.QRM;
    if (!q || q.nom !== "Quevilly-Rouen" || q.stade !== "Robert-Diochon" || !bq || bq.a !== "#fef000" || bq.b !== "#ea171f" || !api.MALEDICTIONS.QRM)
      fail("Quevilly-Rouen (QRM) : nom, stade Robert-Diochon, blason jaune et rouge, présentation");
    else ok("Quevilly-Rouen, le seul club neuf : stade Robert-Diochon, blason jaune et rouge, sa présentation");
    if (/—/.test(api.MALEDICTIONS.QRM || "")) fail("la présentation de Quevilly-Rouen porte un tiret long");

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
console.log("2) Les hommes et les distinctions de 2017-18");
try {
  const S1 = api.STARS_1718, S2 = api.STARS_D2_1718;
  // NEYMAR signe le 3 août 2017 (222 millions), la veille du coup d'envoi : il est au Paris SG. Meilleur joueur UNFP 2018.
  const ney = trouve(S1.PSG, "Neymar"), mb = trouve(S1.MON, "K. Mbappé"), man = trouve(S1.OM, "S. Mandanda"), cav = trouve(S1.PSG, "E. Cavani");
  if (!ney || ney[3] < 90) fail("Neymar : au Paris SG au coup d'envoi, meilleur joueur UNFP 2018, au moins 90");
  else ok("Neymar au Paris SG, meilleur joueur de l'année, noté " + ney[3]);
  // MBAPPÉ joue les premières journées à Monaco et n'est prêté à Paris que le 31 août : son club du coup d'envoi est Monaco.
  if (!mb || trouve(S1.PSG, "K. Mbappé") || mb[2] !== 19 || mb[3] < 80 || mb[4] < 92) fail("Kylian Mbappé : à Monaco au coup d'envoi, meilleur espoir UNFP 2018, au moins 80, potentiel d'au moins 92");
  else ok("Kylian Mbappé à Monaco au coup d'envoi (prêté à Paris le 31 août), meilleur espoir, noté " + mb[3] + "/" + mb[4]);
  if (!man || man[1] !== "G" || man[3] < 80) fail("Steve Mandanda : meilleur gardien UNFP 2018, revenu à Marseille");
  else ok("Steve Mandanda, meilleur gardien, noté " + man[3]);
  if (!cav || cav[1] !== "A" || cav[3] < 88) fail("Edinson Cavani : meilleur buteur (vingt-huit buts), au moins 88");
  else ok("Edinson Cavani, meilleur buteur avec vingt-huit buts, noté " + cav[3]);
  const buteurs = [[S1.OM, "F. Thauvin"], [S1.LYO, "M. Depay"], [S1.NIC, "M. Balotelli"], [S1.ANG, "K. T. Ekambi"], [S1.NIC, "A. Pléa"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[1] !== "A");
  if (buteurs.length) fail("les buteurs derrière Cavani doivent être attaquants à leur club : " + buteurs.map(t => t[1]).join(", "));
  else ok("Thauvin (vingt-deux buts), Depay (dix-neuf), Balotelli (dix-huit), Toko Ekambi (dix-sept), Pléa (seize), attaquants de leur club");
  if (!trouve(S1.LYO, "N. Fekir") || trouve(S1.LYO, "N. Fekir")[3] < 84) fail("Nabil Fekir, capitaine de Lyon et dix-huit buts, au moins 84");
  else ok("Nabil Fekir, capitaine lyonnais, noté " + trouve(S1.LYO, "N. Fekir")[3]);
  // EN LIGUE 2 : RIGONATO meilleur joueur (Reims, champion), BERNARDONI meilleur gardien (Clermont), BOZOK meilleur buteur (Nîmes).
  const rig = trouve(S2.REI, "D. Rigonato"), ber = trouve(S2.CLE, "P. Bernardoni"), boz = trouve(S2.NIM, "U. Bozok"), mat = trouve(S2.LEH, "J. Mateta");
  if (!rig || rig[3] < 76) fail("Diego Rigonato : meilleur joueur de Ligue 2 à Reims");
  else ok("Diego Rigonato, meilleur joueur de Ligue 2, noté " + rig[3]);
  if (!ber || ber[1] !== "G" || ber[3] < 72) fail("Paul Bernardoni : meilleur gardien de Ligue 2 à Clermont");
  else ok("Paul Bernardoni, meilleur gardien de Ligue 2, noté " + ber[3]);
  if (!boz || boz[1] !== "A" || boz[3] < 74 || !mat || mat[4] < 82) fail("Umut Bozok (Nîmes, vingt-quatre buts) et Jean-Philippe Mateta (Le Havre, potentiel 82)");
  else ok("Umut Bozok (" + boz[3] + "), meilleur buteur de L2, et Jean-Philippe Mateta (" + mat[3] + "/" + mat[4] + ")");

  // LES ARRIVÉES APRÈS LE COUP D'ENVOI (4 août en Ligue 1) : Sneijder à Nice (7 août), Mitroglou à Marseille (30 août),
  // Keita Baldé à Monaco (31 août) ; aucun n'est au club, ni ailleurs en France.
  const tousNoms = new Set(); for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) tousNoms.add(t[0]);
  const tard = ["W. Sneijder", "K. Mitroglou", "K. Baldé", "Keita Baldé"].filter(n => tousNoms.has(n));
  if (tard.length) fail("arrivés après le coup d'envoi et pourtant dans un club : " + tard.join(", "));
  else ok("Sneijder, Mitroglou et Keita Baldé, arrivés après le coup d'envoi, ne sont dans aucun club");

  // LES VÉTÉRANS : vingt-six hommes de trente-cinq ans et plus, dont Hilton et Nivet à 40 ans.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 26 || !vets.includes("Hilton") || !vets.includes("B. Nivet"))
    fail("17/18 compte vingt-six hommes de 35 ans et plus (Hilton, Nivet…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("vingt-six hommes de trente-cinq ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1718) for (const t of api.STARS_1718[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1718) for (const t of api.STARS_D2_1718[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 17/18 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 17/18");
  // MARCELO GUEDES (Lyon) : « Marcelo » seul est un autre homme du jeu ; il porte son nom entier.
  const GRAPHIES = [["MON", "Fabinho Tavares"], ["LYO", "Rafael da Silva"], ["GUI", "M. Diallo"], ["MON", "Djibril Sidibé"],
                    ["LYO", "Marcelo Guedes"], ["LYO", "Ferland Mendy"], ["NIC", "J. M. Seri"], ["TOU", "I. Diop"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1718[id], n));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : Fabinho Tavares, Rafael da Silva, M. Diallo, Djibril Sidibé, Marcelo Guedes, Ferland Mendy, J. M. Seri, I. Diop");
  const DOUBLES = ["Marcelo", "Mustapha Diallo", "Fabinho", "Rafael", "D. Sidibé", "F. Mendy", "J. Seri", "Issa Diop"];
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
  if (coll.length) fail("vivier 17/18 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2017 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2017 : chaque homme à son club de la fin du mercato, au 1er septembre 2017
  const V = api.VIVIER_SAISON[2017] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2017 est maigre : " + V.length + " noms");
  else if (club("A. Lacazette") !== "Arsenal" || club("T. Bakayoko") !== "Chelsea" || club("Benjamin Mendy") !== "Manchester City" || club("O. Dembélé") !== "FC Barcelone" || club("R. Lukaku") !== "Manchester Utd" || club("M. Salah") !== "Liverpool" || club("L. Bonucci") !== "Milan AC" || club("B. Matuidi") !== "Juventus" || club("C. Tolisso") !== "Bayern Munich")
    fail("l'été 2017 : Lacazette à Arsenal, Bakayoko à Chelsea, Benjamin Mendy à City, Dembélé à Barcelone, Lukaku à United, Salah à Liverpool, Bonucci au Milan, Matuidi à la Juventus, Tolisso au Bayern");
  else ok("la liste de l'été 2017 compte " + V.length + " noms, chacun à son club de la fin du mercato (Lacazette à Arsenal, Bakayoko à Chelsea, Benjamin Mendy à City, Dembélé à Barcelone, Lukaku à United, Salah à Liverpool, Bonucci au Milan, Matuidi à la Juventus, Tolisso au Bayern)");
  const partis = ["Neymar", "K. Mbappé", "D. Payet", "N. Fekir", "L. Digne", "B. Mendy", "Paulinho", "Ederson", "D. Costa"].filter(n => club(n));
  if (partis.length) fail("en France, parti ailleurs, ou nom porté par un autre homme du jeu : " + partis.join(", "));
  else ok("Neymar, Mbappé, Payet et Fekir, en France en 2017-18, ne sont pas à la liste de l'été ; Digne (Everton) non plus ; « B. Mendy », Paulinho, Ederson et « D. Costa » non plus (leur nom est à un autre homme)");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2017 joue en France en 2017-18");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, MONDIAL 2018 à la première intersaison, été 2019 muet, sièges européens");
try {
  api.nouvellePartie("PSG", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2017 || api.anneeJeu() !== 2017) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2017, saison 2017-18");
  const etes = [];
  for (let s = 0; s < 2; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (!/ÉTÉ 2018/.test(etes[0]) || !/LA FRANCE CHAMPIONNE/.test(etes[0])) fail("le Mondial 2018, gagné par la France, tombe à la PREMIÈRE intersaison — reçu « " + etes[0].slice(0, 160) + " »");
  else ok("le MONDIAL 2018, gagné par la France, tombe à la PREMIÈRE intersaison");
  if (/ÉTÉ 20\d\d/.test(etes[1])) fail("l'été 2019 ne porte aucun tournoi — reçu « " + etes[1].slice(0, 140) + " »");
  else ok("l'été 2019 est MUET");

  // L'Europe 2017-18 se gagne sur le classement 2016-17 : MONACO (champion) et le PARIS SG en phase de groupes, NICE (3e)
  // au troisième tour préliminaire ; en Ligue Europa, LYON (4e) en phase de groupes, MARSEILLE (5e) et BORDEAUX (6e) aux
  // tours préliminaires (le Paris SG, vainqueur des deux coupes, étant déjà en C1).
  const attendu = { PSG: "C1", MON: "C1", NIC: "C1", LYO: "C3", OM: "C3", BOR: "C3", REN: null, STE: null, NAN: null, REI: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : Monaco, le Paris SG et Nice en C1 ; Lyon, Marseille et Bordeaux en Ligue Europa ; Rennes, Saint-Étienne et Nantes sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2017-18 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 17/18 ===== */
console.log("5) Carrière multi-saisons depuis 17/18 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["PSG", "MET", "REI", "QRM"];  // le champion, le dernier, le champion de L2, le club neuf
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
  } catch (e) { fail("exception carrière 17/18 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 17/18 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 17/18 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 17/18 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 17/18 : TOUT EST VERT" : "\n❌ HARNAIS 17/18 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
