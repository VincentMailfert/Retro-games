/* Harnais de validation — SAISON DE DÉPART 2014-15 (FRA 2014-15, tâche planifiée du 19/12/2026, v3.75)
   La cinquième saison française de la suite « après 2010 », relevée (releves/FRA-2014-15) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11 à 2013-14. Le Paris SG gagne tout en France,
   Lacazette est meilleur joueur et meilleur buteur ; Orléans, champion du National, découvre la Ligue 2.
   Vérifie : intégrité du registre SAISONS (un club neuf, l'US Orléans, au stade de la Source), les hommes et les
   distinctions de l'année, les pépites forcées, les pièges du coup d'envoi (les jeunes de la réserve, les arrivées
   de fin d'été et d'hiver), les graphies du jeu, les homonymes, la liste du recruteur de l'été 2014, l'année de
   base, les étés internationaux (2015 muet, Euro 2016 en France à la deuxième intersaison, 2017 muet), les sièges
   européens, et une carrière multi-saisons depuis 14/15.
   Usage : node harness1415.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1415,STARS_D2_1415,D1_1415,D2_1415,STARS_1314,STARS_D2_1314,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2014-15";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2014) fail("2014-15 doit être une saison française de 2014 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Le grand chelem parisien") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous)) fail("le sous-titre ne porte aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("14/15 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("14/15 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");

    // LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA TREIZIÈME FOIS DE SUITE : vingt et vingt, aucun écarté.
    // Listes rangées au VRAI classement final (Wikipédia anglaise, « 2014–15 Ligue 1 » et « 2014–15 Ligue 2 »).
    const REELS_D1 = ["PSG", "LYO", "MON", "OM", "STE", "BOR", "MTP", "LIL", "REN", "GUI",
                      "NIC", "BAS", "CAE", "NAN", "REI", "LOR", "TOU", "ETG", "MET", "LEN"];
    const REELS_D2 = ["TRO", "GFC", "ANG", "DIJ", "NCY", "BRE", "LEH", "LAV", "AJA", "SOC",
                      "NIO", "CLE", "NIM", "CRE", "TRS", "VAN", "ACA", "ORL", "CHA", "ARL"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 14/15 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2014-15, dans l'ordre du classement final (Metz, Lens et Caen promus)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 14/15 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2014-15 (Sochaux, Valenciennes et Ajaccio descendus ; Orléans monté du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2014-15 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2014-15 (le Paris SG champion, Troyes champion de L2)");

    // L'US ORLÉANS, LE SEUL CLUB NEUF : champion du National 2013-14, de retour en deuxième division plus de vingt ans après
    // sa relégation administrative de 1991-92 (Wikipédia française). Stade de la Source, 7 533 places (infobox de la
    // Wikipédia anglaise), en JAUNE ET ROUGE (maillot jaune à parements rouges), la guêpe pour emblème.
    const orl = api.metaClub("ORL");
    if (!orl) fail("l'US Orléans (ORL) doit être au registre des clubs");
    else if (!S.d2.includes("ORL")) fail("Orléans joue la Ligue 2 en 2014-15");
    else if (orl.stade !== "Stade de la Source" || orl.cap !== 7533) fail("Orléans joue au stade de la Source, 7 533 places : reçu " + orl.stade + ", " + orl.cap);
    else ok("l'US Orléans au registre, au stade de la Source (7 533 places)");
    const blasons = /const BLASONS=\{([\s\S]*?)\n\};/.exec(script);
    const bo = blasons && /ORL:\{a:"([^"]+)",b:"([^"]+)",st:"([^"]+)"\}/.exec(blasons[1]);
    if (!bo) fail("Orléans doit avoir son blason : sans lui, l'écu gris générique");
    else if (bo[1] !== "#e8b800" || bo[2] !== "#d40026") fail("Orléans joue EN JAUNE ET ROUGE : reçu " + bo[1] + " / " + bo[2]);
    else ok("Orléans en jaune et rouge");
    if (!/ORL:"[^"]*guêpe/.test(script)) fail("le mot d'Orléans dit la guêpe et le retour en deuxième division");
    else ok("le mot du club raconte la guêpe et le retour");

    // effectifs : 20 par club en L1, 18 en L2, postes, âges, notes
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
console.log("2) Les hommes et les distinctions de 2014-15");
try {
  const S1 = api.STARS_1415, S2 = api.STARS_D2_1415;
  // LE PARIS SG DE LAURENT BLANC GAGNE TOUT : David Luiz arrivé de Chelsea en juin 2014, avant le coup d'envoi du 8 août.
  const psg = ["Z. Ibrahimović", "E. Cavani", "T. Silva", "D. Luiz", "M. Verratti", "B. Matuidi", "J. Pastore", "S. Sirigu", "Maxwell", "S. Aurier", "Marquinhos"].filter(n => !trouve(S1.PSG, n));
  if (psg.length) fail("le Paris SG du titre perd : " + psg.join(", "));
  else ok("le Paris SG du titre est là : Ibrahimović, Cavani, Thiago Silva, David Luiz, Verratti, Matuidi, Pastore, Sirigu, Maxwell, Aurier, Marquinhos");
  // LACAZETTE meilleur joueur et meilleur buteur (vingt-sept buts), FEKIR meilleur espoir, MANDANDA meilleur gardien.
  const laca = trouve(S1.LYO, "A. Lacazette"), fekir = trouve(S1.LYO, "N. Fekir"), mandanda = trouve(S1.OM, "S. Mandanda");
  if (!laca || laca[1] !== "A" || laca[2] !== 23 || laca[3] < 85) fail("Alexandre Lacazette : meilleur joueur et meilleur buteur (vingt-sept buts), 23 ans, au moins 85");
  else ok("Alexandre Lacazette, meilleur joueur et meilleur buteur avec vingt-sept buts, noté " + laca[3]);
  if (!fekir || fekir[2] !== 21 || fekir[3] < 79) fail("Nabil Fekir : meilleur espoir UNFP 2015, vingt et un ans au jeu");
  else ok("Nabil Fekir, meilleur espoir, noté " + fekir[3]);
  if (!mandanda || mandanda[1] !== "G" || mandanda[3] < 85) fail("Steve Mandanda : meilleur gardien UNFP 2015");
  else ok("Steve Mandanda, meilleur gardien, noté " + mandanda[3]);
  // l'équipe type UNFP hors du Paris SG, et les buteurs derrière Lacazette
  const type = [[S1.LYO, "C. Jallet"], [S1.OM, "D. Payet"], [S1.PSG, "D. Luiz"], [S1.PSG, "J. Pastore"], [S1.PSG, "Maxwell"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[3] < 79);
  if (type.length) fail("équipe type UNFP sous 79 ou absente : " + type.map(t => t[1]).join(", "));
  else ok("l'équipe type UNFP : Jallet, Payet, David Luiz, Pastore et Maxwell à 79 et plus");
  const buteurs = [[S1.OM, "A.-P. Gignac"], [S1.GUI, "C. Beauvue"], [S1.STE, "M. Gradel"], [S1.BOR, "D. Rolán"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[1] !== "A");
  if (buteurs.length) fail("les buteurs derrière Lacazette doivent être attaquants à leur club : " + buteurs.map(t => t[1]).join(", "));
  else ok("Gignac (vingt et un buts), Beauvue et Gradel (dix-sept) et Rolán (quinze), attaquants de leur club");
  // EN LIGUE 2 : KODJIA meilleur joueur (Angers), PETRIĆ meilleur gardien (Troyes), LE BIHAN meilleur buteur (dix-huit).
  const kodjia = trouve(S2.ANG, "J. Kodjia"), petric = trouve(S2.TRO, "D. Petric"), lebihan = trouve(S2.LEH, "M. Le Bihan"), kante = trouve(S1.CAE, "N. Kanté");
  if (!kodjia || kodjia[1] !== "A" || kodjia[3] < 74) fail("Jonathan Kodjia : meilleur joueur de Ligue 2 à Angers");
  else ok("Jonathan Kodjia, meilleur joueur de Ligue 2, noté " + kodjia[3]);
  if (!petric || petric[1] !== "G" || petric[3] < 73) fail("Denis Petrić : meilleur gardien de Ligue 2 à Troyes");
  else ok("Denis Petrić, meilleur gardien de Ligue 2, noté " + petric[3]);
  if (!lebihan || lebihan[1] !== "A" || lebihan[3] < 72) fail("Mickaël Le Bihan : meilleur buteur de Ligue 2 avec dix-huit buts");
  else ok("Mickaël Le Bihan, meilleur buteur de Ligue 2, noté " + lebihan[3]);
  if (!kante || kante[1] !== "M" || kante[3] < 76 || kante[4] < 90) fail("N'Golo Kanté : milieu de Caen, promu, potentiel d'au moins 90");
  else ok("N'Golo Kanté, à Caen en Ligue 1, noté " + kante[3] + " pour un potentiel de " + kante[4]);
  const martial = trouve(S1.MON, "A. Martial");
  if (!martial || martial[2] !== 19 || martial[4] < 92) fail("Anthony Martial : dix-neuf ans à Monaco, potentiel d'au moins 92");
  else ok("Anthony Martial, dix-neuf ans à Monaco, noté " + martial[3] + " pour un potentiel de " + martial[4]);

  // LES PÉPITES FORCÉES, chacune vérifiée à l'historique de transferts (au club, ou chez ses jeunes, au coup d'envoi) :
  // Saint-Maximin (530 minutes), Pépé (réserve d'Angers), Bennacer (moins de 19 ans d'Arles-Avignon). Presnel Kimpembe
  // (réserve du Paris SG, quinze minutes) n'est PAS forcé : l'outil l'aurait fait entrer à la place de Serge Aurier.
  const forces = { STE: ["A. Saint-Maximin"] }, forcesD2 = { ANG: ["N. Pépé"], ARL: ["I. Bennacer"] };
  const perdus = [];
  for (const id in forces) for (const n of forces[id]) if (!trouve(S1[id], n)) perdus.push(n + " (" + id + ")");
  for (const id in forcesD2) for (const n of forcesD2[id]) if (!trouve(S2[id], n)) perdus.push(n + " (" + id + ")");
  if (perdus.length) fail("pépites forcées absentes : " + perdus.join(", "));
  else ok("pépites forcées présentes : Saint-Maximin, Pépé et Bennacer");
  if (trouve(S1.PSG, "P. Kimpembe")) fail("Kimpembe n'est pas forcé : il prendrait la place de Serge Aurier");
  const sm = trouve(S1.STE, "A. Saint-Maximin"), pepe = trouve(S2.ANG, "N. Pépé"), ben = trouve(S2.ARL, "I. Bennacer");
  if (!sm || sm[2] !== 17 || sm[4] < 86) fail("Allan Saint-Maximin : dix-sept ans à Saint-Étienne, potentiel d'au moins 86");
  else ok("Allan Saint-Maximin, dix-sept ans, noté " + sm[3] + " pour un potentiel de " + sm[4]);
  if (!pepe || pepe[4] < 86 || !ben || ben[4] < 85) fail("Pépé et Bennacer portent un potentiel de futur international");
  else ok("Nicolas Pépé (" + pepe[3] + "/" + pepe[4] + ") et Ismaël Bennacer (" + ben[3] + "/" + ben[4] + ")");

  // LE PIÈGE DU COUP D'ENVOI, TOUJOURS : « IM TEAM SEIT » DATE LA MONTÉE D'UN JEUNE CHEZ LES PROS. L'historique met à la
  // réserve ou chez les jeunes de leur club, au coup d'envoi, Pavard et Adama Traoré (Lille), Yambéré (Bordeaux), Koziello
  // (Nice), Thuram (Sochaux), Gallon (Nîmes : sans lui, le club n'avait qu'un gardien) et Dompé (Valenciennes).
  const reserve = [[S1, "LIL", "B. Pavard"], [S1, "LIL", "Adama Traoré"], [S1, "BOR", "C. Yambéré"], [S1, "NIC", "V. Koziello"],
                   [S2, "SOC", "M. Thuram"], [S2, "NIM", "G. Gallon"], [S2, "VAN", "J. Dompé"]];
  const manq = reserve.filter(([T, id, n]) => !trouve(T[id], n));
  if (manq.length) fail("jeunes de la réserve perdus au coup d'envoi : " + manq.map(m => m[2] + " (" + m[1] + ")").join(", "));
  else ok("Pavard, Adama Traoré, Yambéré, Koziello, Thuram, Gallon et Dompé rattrapés à la réserve de leur club");

  // ET LES ARRIVÉES DE FIN D'ÉTÉ OU D'HIVER, QUI NE SONT PAS AU COUP D'ENVOI : à Saint-Étienne, Théophile-Catherine (19 août) ;
  // à Nice, Pléa (28 août) ; à Bordeaux, Contento ; à Montpellier, Barrios ; à Lille, Boufal (à Angers au coup d'envoi) ; à
  // Metz, Malouda ; à Marseille, Ocampos (à Monaco au coup d'envoi) ; à Caen, Sala.
  const tard = [[S1, "STE", "K. Théophile-Catherine"], [S1, "NIC", "A. Pléa"], [S1, "BOR", "D. Contento"], [S1, "MTP", "L. Barrios"],
                [S1, "LIL", "S. Boufal"], [S1, "MET", "F. Malouda"], [S1, "OM", "L. Ocampos"], [S1, "CAE", "E. Sala"]];
  const intrus = tard.filter(([T, id, n]) => trouve(T[id], n));
  if (intrus.length) fail("arrivés après le coup d'envoi et pourtant au club : " + intrus.map(t => t[2] + " (" + t[1] + ")").join(", "));
  else ok("Théophile-Catherine, Pléa, Contento, Barrios, Boufal, Malouda, Ocampos et Sala ne sont pas dans leur club d'arrivée");
  if (!trouve(S2.ANG, "S. Boufal") || !trouve(S1.MON, "L. Ocampos")) fail("Boufal est à Angers et Ocampos à Monaco au coup d'envoi");
  else ok("Boufal à Angers et Ocampos à Monaco, leurs clubs du coup d'envoi");
  // FABINHO EST À MONACO sous « Fabinho Tavares » (décision de l'auteur du 18/12/2026) ; « Fabinho » reste au Toulousain de 06/07.
  const fab = trouve(S1.MON, "Fabinho Tavares");
  if (!fab || fab[2] !== 21) fail("Fabinho Tavares, vingt et un ans, doit être à Monaco");
  else ok("Fabinho Tavares, vingt et un ans, à Monaco, noté " + fab[3]);
  if (trouve(S1.MON, "Fabinho")) fail("« Fabinho » reste au Toulousain de 06/07");

  // LES VÉTÉRANS : vingt hommes de trente-cinq ans et plus, dont Carlos Barbosa à 38 ans (Évian), Hilton, Nivet et Lesage à 37.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 20 || !vets.includes("C. Barbosa") || !vets.includes("Hilton") || !vets.includes("B. Nivet") || !vets.includes("J.-M. Lesage"))
    fail("14/15 compte vingt hommes de 35 ans et plus (Barbosa, Hilton, Nivet, Lesage…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("vingt hommes de trente-cinq ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1415) for (const t of api.STARS_1415[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1415) for (const t of api.STARS_D2_1415[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 14/15 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 14/15");
  // LA GRAPHIE DU JEU GAGNE : prénoms à trait d'union, mononymes, et les hommes forcés par _graphie
  // (« M. Diallo », Mustapha, à Guingamp ; « A. Camara », Abdoul, à Angers ; « A. Diallo », Abdoulaye, au Havre).
  const GRAPHIES = [["OM", "A.-P. Gignac"], ["BAS", "J.-L. Leca"], ["GUI", "M. Diallo"], ["OM", "Benjamin Mendy"], ["LIL", "Djibril Sidibé"],
                    ["MON", "Fabinho Tavares"], ["CAE", "J.-J. Pierre"], ["LOR", "Raphaël Guerreiro"]];
  const GRAPHIES_D2 = [["ANG", "A. Camara"], ["LEH", "A. Diallo"], ["CRE", "J.-M. Lesage"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1415[id], n)).concat(GRAPHIES_D2.filter(([id, n]) => !trouve(api.STARS_D2_1415[id], n)));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : A.-P. Gignac, J.-L. Leca, M. Diallo (Mustapha), A. Camara (Abdoul), A. Diallo (Abdoulaye), J.-J. Pierre, J.-M. Lesage…");
  const DOUBLES = ["André-Pierre Gignac", "A. Gignac", "Mustapha Diallo", "Abdoul Camara", "Abdoulaye Diallo", "J. Leca", "J. Pierre", "J. Lesage", "D. Sidibé", "Fabinho"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route");
  // LES VRAIS HOMONYMES : Adama Traoré (Lille, né en 1995) n'est pas Alain (« A. Traoré ») ; Antoine Conte (Reims) n'est pas
  // Antonio Conte (« A. Conte ») ; Jean-Paul Mendy (Orléans) n'est pas « J. Mendy » ; Abdou Traoré (Bordeaux) et Adamo Coulibaly
  // (Lens) portent leur nom entier comme en 13/14.
  const entiers = [[api.STARS_1415, "LIL", "Adama Traoré"], [api.STARS_1415, "REI", "Antoine Conte"], [api.STARS_D2_1415, "ORL", "Jean-Paul Mendy"],
                   [api.STARS_1415, "BOR", "Abdou Traoré"], [api.STARS_1415, "LEN", "Adamo Coulibaly"]].filter(([T, id, n]) => !trouve(T[id], n));
  if (entiers.length) fail("homonymes qui doivent porter leur nom entier : " + entiers.map(e => e[2]).join(", "));
  else ok("Adama Traoré, Antoine Conte, Jean-Paul Mendy, Abdou Traoré et Adamo Coulibaly portent leur nom entier");

  // réconciliation France ↔ Europe, et le recruteur de l'été 2014 disjoint des effectifs employés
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
  if (coll.length) fail("vivier 14/15 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2014 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2014 : chaque homme à son club de la fin du mercato, au lendemain du Mondial brésilien
  const V = api.VIVIER_SAISON[2014] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2014 est maigre : " + V.length + " noms");
  else if (club("James Rodríguez") !== "Real Madrid" || club("L. Suárez") !== "FC Barcelone" || club("A. Griezmann") !== "Atlético Madrid" || club("Á. Di María") !== "Manchester Utd" || club("R. Lewandowski") !== "Bayern Munich" || club("C. Fàbregas") !== "Chelsea")
    fail("l'été 2014 : James au Real, Suárez au Barça, Griezmann à l'Atlético, Di María à United, Lewandowski au Bayern, Fàbregas à Chelsea");
  else ok("la liste de l'été 2014 compte " + V.length + " noms, chacun à son club de la fin du mercato (James au Real, Suárez au Barça, Griezmann à l'Atlético, Di María à United, Lewandowski au Bayern, Fàbregas à Chelsea)");
  const partis = ["E. Cavani", "R. Falcao", "D. Luiz", "A. Martial", "G. Kondogbia", "F. Thauvin", "D. Blind", "D. Sturridge"].filter(n => club(n));
  if (partis.length) fail("en France au coup d'envoi, ou nom porté par un autre homme du jeu : " + partis.join(", "));
  else ok("Cavani, Falcao, David Luiz, Martial, Kondogbia et Thauvin, en France au coup d'envoi, ne sont pas à la liste de l'été ; Daley Blind et Daniel Sturridge non plus (leur nom est à un autre homme)");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2014 joue en France en 2014-15");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, été 2015 muet, EURO 2016 à la deuxième intersaison, été 2017 muet, sièges européens");
try {
  api.nouvellePartie("PSG", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2014 || api.anneeJeu() !== 2014) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2014, saison 2014-15");
  const etes = [];
  for (let s = 0; s < 3; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (/ÉTÉ 20\d\d/.test(etes[0])) fail("l'été 2015 ne porte aucun tournoi — reçu « " + etes[0].slice(0, 140) + " »");
  else ok("l'été 2015 est MUET");
  if (!/ÉTÉ 2016/.test(etes[1]) || !/Portugal/.test(etes[1])) fail("l'Euro 2016 en France tombe à la DEUXIÈME intersaison — reçu « " + etes[1].slice(0, 140) + " »");
  else ok("l'EURO 2016 en France, gagné par le Portugal, tombe à la DEUXIÈME intersaison");
  if (/ÉTÉ 20\d\d/.test(etes[2])) fail("l'été 2017 ne porte aucun tournoi — reçu « " + etes[2].slice(0, 140) + " »");
  else ok("l'été 2017 est MUET");
  if (etes.some(e => /LA FRANCE CHAMPIONNE/.test(e))) fail("aucun de ces étés n'est un triomphe français");
  else ok("aucun de ces étés ne se lit comme un triomphe français");

  // L'Europe 2014-15 se gagne sur le classement 2013-14 : le PARIS SG (champion) et MONACO en phase de groupes, LILLE (3e)
  // au barrage ; en Ligue Europa, GUINGAMP (vainqueur de la Coupe de France 2014), SAINT-ÉTIENNE (4e) et LYON (5e, place du
  // vainqueur de la Coupe de la Ligue, le Paris SG, déjà en C1). Marseille, sixième, part sans Europe.
  const attendu = { PSG: "C1", MON: "C1", LIL: "C1", STE: "C3", LYO: "C3", GUI: "C3", OM: null, BOR: null, TRO: null, ORL: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : le Paris SG, Monaco et Lille en C1 ; Saint-Étienne, Lyon et Guingamp en Ligue Europa ; Marseille sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2014-15 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 14/15 ===== */
console.log("5) Carrière multi-saisons depuis 14/15 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["PSG", "LEN", "TRO", "ORL"];  // le champion, le dernier, le champion de L2, le club neuf (dix-huitième de L2)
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
  } catch (e) { fail("exception carrière 14/15 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 14/15 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 14/15 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 14/15 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 14/15 : TOUT EST VERT" : "\n❌ HARNAIS 14/15 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
