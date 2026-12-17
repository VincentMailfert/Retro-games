/* Harnais de validation — SAISON DE DÉPART 2012-13 (FRA 2012-13, tâche planifiée du 17/12/2026, v3.71)
   La troisième saison française de la suite « après 2010 », relevée (releves/FRA-2012-13) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11 et 2011-12. Le Paris SG champion.
   Vérifie : intégrité du registre SAISONS (aucun club neuf : Nîmes, Niort et le Gazélec Ajaccio étaient déjà au
   registre), les hommes et les distinctions de l'année, les pépites forcées, les pièges du coup d'envoi
   (les jeunes de la réserve, les arrivées de fin d'été et d'hiver), les graphies du jeu, les doublons, la liste
   du recruteur de l'été 2012, l'année de base, les étés internationaux (2013 muet, Mondial 2014 à la DEUXIÈME
   intersaison, 2015 muet), les sièges européens, et une carrière multi-saisons depuis 12/13.
   Usage : node harness1213.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1213,STARS_D2_1213,D1_1213,D2_1213,STARS_1112,STARS_D2_1112,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2012-13";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2012) fail("2012-13 doit être une saison française de 2012 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Le Paris de Zlatan") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous)) fail("le sous-titre ne porte aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("12/13 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("12/13 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");

    // LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA ONZIÈME FOIS DE SUITE : vingt et vingt, aucun écarté.
    // Listes rangées au VRAI classement final (Wikipédia anglaise, « 2012–13 Ligue 1 » et « 2012–13 Ligue 2 »).
    const REELS_D1 = ["PSG", "OM", "LYO", "NIC", "STE", "LIL", "BOR", "LOR", "MTP", "TOU",
                      "VAN", "BAS", "REN", "REI", "SOC", "ETG", "ACA", "NCY", "TRO", "BRE"];
    const REELS_D2 = ["MON", "GUI", "NAN", "CAE", "ANG", "LEH", "DIJ", "NIM", "AJA", "TRS",
                      "ARL", "LEN", "IST", "CLE", "NIO", "CHA", "LAV", "LMN", "SED", "GFC"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 12/13 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2012-13, dans l'ordre du classement final (Bastia, Reims et Troyes promus)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 12/13 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2012-13 (Caen, Dijon et Auxerre descendus ; Nîmes, Niort et le Gazélec Ajaccio montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2012-13 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2012-13 (le Paris SG champion, Monaco champion de L2)");

    // AUCUN CLUB NEUF : les trois montés du National (Nîmes, Niort, le Gazélec Ajaccio) sont déjà au registre du jeu.
    const anciens = ["NIM", "NIO", "GFC"].filter(id => !api.metaClub(id) || !S.d2.includes(id));
    if (anciens.length) fail("Nîmes, Niort et le Gazélec Ajaccio doivent jouer la Ligue 2 avec leurs métadonnées : " + anciens.join(","));
    else ok("Nîmes, Niort et le Gazélec Ajaccio, montés du National, retrouvent leurs métadonnées du registre");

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
console.log("2) Les hommes et les distinctions de 2012-13");
try {
  const S1 = api.STARS_1213, S2 = api.STARS_D2_1213;
  // LE PARIS SG DU QATAR, CHAMPION POUR LA PREMIÈRE FOIS DEPUIS 1994 : Ibrahimović, Thiago Silva, Lavezzi et Verratti
  // arrivés en juillet, avant le coup d'envoi du 10 août ; Sirigu, Maxwell, Jallet, Matuidi, Pastore, Ménez.
  const psg = ["Z. Ibrahimović", "T. Silva", "E. Lavezzi", "M. Verratti", "S. Sirigu", "Maxwell", "C. Jallet", "B. Matuidi", "J. Pastore", "J. Ménez"].filter(n => !trouve(S1.PSG, n));
  if (psg.length) fail("le Paris SG du titre perd : " + psg.join(", "));
  else ok("le Paris SG du titre est là : Ibrahimović, Thiago Silva, Lavezzi, Verratti, Sirigu, Maxwell, Jallet, Matuidi, Pastore, Ménez");
  // IBRAHIMOVIĆ meilleur joueur et meilleur buteur (trente buts), SIRIGU meilleur gardien, THAUVIN meilleur espoir
  // (dix-neuf ans au jeu, « 2012 − naissance », à Bastia).
  const ibra = trouve(S1.PSG, "Z. Ibrahimović"), sirigu = trouve(S1.PSG, "S. Sirigu"), thauvin = trouve(S1.BAS, "F. Thauvin");
  if (!ibra || ibra[1] !== "A" || ibra[2] !== 31 || ibra[3] < 88) fail("Zlatan Ibrahimović : meilleur joueur et meilleur buteur (trente buts), 31 ans, au moins 88");
  else ok("Zlatan Ibrahimović, meilleur joueur et meilleur buteur avec trente buts, noté " + ibra[3]);
  if (!sirigu || sirigu[1] !== "G" || sirigu[3] < 84) fail("Salvatore Sirigu : meilleur gardien UNFP 2013");
  else ok("Salvatore Sirigu, meilleur gardien, noté " + sirigu[3]);
  if (!thauvin || thauvin[2] !== 19 || thauvin[3] < 78) fail("Florian Thauvin : meilleur espoir UNFP 2013 à Bastia, dix-neuf ans au jeu");
  else ok("Florian Thauvin, meilleur espoir à Bastia, noté " + thauvin[3]);
  // l'équipe type UNFP hors du Paris SG, et le deuxième buteur
  const type = [[S1.OM, "N. N'Koulou"], [S1.LIL, "D. Payet"], [S1.OM, "M. Valbuena"], [S1.STE, "P.-E. Aubameyang"], [S1.PSG, "T. Silva"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[3] < 81);
  if (type.length) fail("équipe type UNFP sous 81 ou absente : " + type.map(t => t[1]).join(", "));
  else ok("l'équipe type UNFP : N'Koulou, Payet, Valbuena, Aubameyang et Thiago Silva à 81 et plus");
  // EN LIGUE 2 : IMBULA meilleur joueur (Guingamp), BOUCHER meilleur gardien (Le Havre), YATABARÉ meilleur buteur (vingt-trois buts).
  const imbula = trouve(S2.GUI, "G. Imbula"), boucher = trouve(S2.LEH, "Z. Boucher"), yata = trouve(S2.GUI, "M. Yatabaré");
  if (!imbula || imbula[1] !== "M" || imbula[3] < 76) fail("Giannelli Imbula : meilleur joueur de Ligue 2 à Guingamp");
  else ok("Giannelli Imbula, meilleur joueur de Ligue 2, noté " + imbula[3]);
  if (!boucher || boucher[1] !== "G" || boucher[3] < 74) fail("Zacharie Boucher : meilleur gardien de Ligue 2 au Havre");
  else ok("Zacharie Boucher, meilleur gardien de Ligue 2, noté " + boucher[3]);
  if (!yata || yata[1] !== "A" || yata[3] < 76) fail("Mustapha Yatabaré : meilleur buteur de Ligue 2 avec vingt-trois buts");
  else ok("Mustapha Yatabaré, meilleur buteur de Ligue 2, noté " + yata[3]);

  // LES PÉPITES FORCÉES, chacune vérifiée à l'historique de transferts (au club, ou chez ses jeunes, au coup d'envoi) :
  // le tri aux minutes les écartait. Coman (trois minutes), Martial (cinquante-sept), Lemar (douze).
  const forces = { PSG: ["K. Coman", "A. Rabiot", "A. Areola"], LYO: ["A. Martial"] }, forcesD2 = { CAE: ["T. Lemar"] };
  const perdus = [];
  for (const id in forces) for (const n of forces[id]) if (!trouve(S1[id], n)) perdus.push(n + " (" + id + ")");
  for (const id in forcesD2) for (const n of forcesD2[id]) if (!trouve(S2[id], n)) perdus.push(n + " (" + id + ")");
  if (perdus.length) fail("pépites forcées absentes : " + perdus.join(", "));
  else ok("pépites forcées présentes : Coman, Rabiot, Areola, Martial et Lemar");
  const coman = trouve(S1.PSG, "K. Coman"), lemar = trouve(S2.CAE, "T. Lemar");
  if (!coman || coman[2] !== 16 || coman[4] < 92) fail("Kingsley Coman : seize ans au Paris SG, potentiel d'au moins 92");
  else ok("Kingsley Coman, seize ans, noté " + coman[3] + " pour un potentiel de " + coman[4]);
  if (!lemar || lemar[1] !== "M" || lemar[4] < 90) fail("Thomas Lemar : milieu de la réserve de Caen, potentiel d'au moins 90");
  else ok("Thomas Lemar, réserve de Caen, noté " + lemar[3] + " pour un potentiel de " + lemar[4]);

  // LE PIÈGE DU COUP D'ENVOI, TOUJOURS : « IM TEAM SEIT » DATE LA MONTÉE D'UN JEUNE CHEZ LES PROS. L'historique met à la
  // réserve ou chez les jeunes de leur club, au coup d'envoi, Maupay (Nice, seize ans), Origi (Lille), Roussillon
  // (Sochaux), Yago (Toulouse), Cyprien (Lens) et Nsame (Angers).
  const reserve = [[S1, "NIC", "N. Maupay"], [S1, "LIL", "D. Origi"], [S1, "SOC", "J. Roussillon"], [S1, "TOU", "S. Yago"], [S2, "LEN", "W. Cyprien"], [S2, "ANG", "J. Nsame"]];
  const manq = reserve.filter(([T, id, n]) => !trouve(T[id], n));
  if (manq.length) fail("jeunes de la réserve perdus au coup d'envoi : " + manq.map(m => m[2] + " (" + m[1] + ")").join(", "));
  else ok("Maupay, Origi, Roussillon, Yago, Cyprien et Nsame rattrapés à la réserve de leur club");

  // ET LES ARRIVÉES DE FIN D'ÉTÉ OU D'HIVER, QUI NE SONT PAS AU COUP D'ENVOI : au Paris SG, Van der Wiel (31 août),
  // Lucas Moura et Beckham (janvier) ; Barton prêté à Marseille le 31 août ; Bisevac et Malbranque à Lyon ; Makoun à
  // Rennes le 24 août ; en Ligue 2, Zoumana Touré (Le Havre, 28 juillet) et Tavarès (Dijon, 30 juillet), arrivés juste
  // après le coup d'envoi du 27 juillet ; Rabiot, prêté à Toulouse le 31 janvier, compte au Paris SG.
  const tard = [[S1, "PSG", "G. van der Wiel"], [S1, "PSG", "Lucas Moura"], [S1, "PSG", "D. Beckham"], [S1, "OM", "J. Barton"],
                [S1, "LYO", "M. Bisevac"], [S1, "LYO", "S. Malbranque"], [S1, "REN", "J. Makoun"], [S2, "LEH", "Z. Touré"],
                [S2, "DIJ", "J. Tavarès"], [S1, "TOU", "A. Rabiot"], [S1, "BAS", "M. Landreau"]];
  const intrus = tard.filter(([T, id, n]) => trouve(T[id], n));
  if (intrus.length) fail("arrivés après le coup d'envoi et pourtant au club : " + intrus.map(t => t[2] + " (" + t[1] + ")").join(", "));
  else ok("Van der Wiel, Lucas Moura, Beckham, Barton, Bisevac, Malbranque, Makoun, Z. Touré, Tavarès, Landreau (Bastia) et Rabiot (Toulouse) ne sont pas dans leur club d'arrivée");
  // HUGO LLORIS est à Lyon au coup d'envoi (il part à Tottenham le 31 août), MICKAËL LANDREAU à Lille (Bastia en septembre).
  if (!trouve(S1.LYO, "H. Lloris") || !trouve(S1.LIL, "M. Landreau")) fail("Lloris (Lyon) et Landreau (Lille) sont à leur club du coup d'envoi");
  else ok("Lloris à Lyon et Landreau à Lille, leurs clubs du coup d'envoi");

  // LES VÉTÉRANS : quinze hommes de trente-cinq ans et plus, dont Ulrich Ramé à 40 ans et Grégory Malicki à 39.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 15 || !vets.includes("U. Ramé") || !vets.includes("G. Malicki") || !vets.includes("Hilton"))
    fail("12/13 compte quinze hommes de 35 ans et plus (Ramé, Malicki, Hilton…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("quinze hommes de trente-cinq ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1213) for (const t of api.STARS_1213[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1213) for (const t of api.STARS_D2_1213[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 12/13 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 12/13");
  // LA GRAPHIE DU JEU GAGNE : prénoms à trait d'union, mononymes forcés, et l'homme de l'ancre qui garde son nom
  // (« A. Traoré », Alain, parti d'Auxerre à Lorient ; « A. Camara », Abdoul, à Sochaux ; « M. Diallo », Mustapha).
  const GRAPHIES = [["STE", "P.-E. Aubameyang"], ["STE", "J.-P. Mignot"], ["REN", "J.-A. Kana-Biyik"], ["OM", "A.-P. Gignac"],
                    ["LOR", "A. Traoré"], ["SOC", "A. Camara"], ["ACA", "Eduardo Ribeiro"], ["REN", "Yann M'Vila"], ["OM", "Benoît Cheyrou"]];
  const GRAPHIES_D2 = [["MON", "Adriano"], ["GUI", "M. Diallo"], ["CAE", "Raphaël Guerreiro"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1213[id], n)).concat(GRAPHIES_D2.filter(([id, n]) => !trouve(api.STARS_D2_1213[id], n)));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : P.-E. Aubameyang, J.-P. Mignot, A.-P. Gignac, A. Traoré (Alain), A. Camara (Abdoul), Eduardo Ribeiro, Adriano, M. Diallo…");
  const DOUBLES = ["Pierre-Emerick Aubameyang", "P. Aubameyang", "Jean-Pascal Mignot", "J. Mignot", "Alain Traoré", "Abdoul Camara", "Eduardo",
                   "Mustapha Diallo", "A. Gignac", "R. Guerreiro"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route ; Raphaël Guerreiro, dix-neuf ans, laisse « R. Guerreiro » au milieu des années 90");
  // deux vrais homonymes : Abdoulaye Bamba (Dijon, né en 1990, « A. Bamba ») et Ali Bamba (Le Mans, né en 1991)
  if (!trouve(api.STARS_D2_1213.DIJ, "A. Bamba") || !trouve(api.STARS_D2_1213.LMN, "Ali Bamba")) fail("« A. Bamba » reste à Abdoulaye (Dijon), Ali Bamba (Le Mans) prend son nom entier");
  else ok("« A. Bamba » reste à Abdoulaye (Dijon) ; Ali Bamba, du Mans, porte son nom entier");

  // réconciliation France ↔ Europe, et le recruteur de l'été 2012 disjoint des effectifs employés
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
  if (coll.length) fail("vivier 12/13 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2012 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2012 : chaque homme à son club de la fin du mercato
  const V = api.VIVIER_SAISON[2012] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2012 est maigre : " + V.length + " noms");
  else if (club("O. Giroud") !== "Arsenal" || club("R. van Persie") !== "Manchester Utd" || club("E. Hazard") !== "Chelsea" || club("L. Modrić") !== "Real Madrid" || club("P. Pogba") !== "Juventus")
    fail("l'été 2012 : Giroud à Arsenal, van Persie à Manchester United, Hazard à Chelsea, Modrić au Real, Pogba à la Juventus");
  else ok("la liste de l'été 2012 compte " + V.length + " noms, chacun à son club de la fin du mercato (Giroud à Arsenal, van Persie à United, Hazard à Chelsea, Modrić au Real, Pogba à la Juventus)");
  const partis = ["Z. Ibrahimović", "T. Silva", "E. Lavezzi"].filter(n => club(n));
  if (partis.length) fail("arrivés au Paris SG en 2012, ils ne peuvent pas être à la liste de l'été : " + partis.join(", "));
  else ok("Ibrahimović, Thiago Silva et Lavezzi, au vivier de 2011, jouent au Paris SG en 2012-13 et ont quitté la liste");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2012 joue en France en 2012-13");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, été 2013 MUET, MONDIAL 2014 à la deuxième intersaison, été 2015 muet, sièges européens");
try {
  api.nouvellePartie("PSG", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2012 || api.anneeJeu() !== 2012) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2012, saison 2012-13");
  const etes = [];
  for (let s = 0; s < 3; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (/ÉTÉ 20\d\d/.test(etes[0])) fail("l'été 2013 ne porte aucun tournoi — reçu « " + etes[0].slice(0, 140) + " »");
  else ok("l'été 2013 est MUET");
  if (!/Br[ée]sil/i.test(etes[1])) fail("le Mondial 2014 tombe à la DEUXIÈME intersaison (écrit par MOD-A) — reçu « " + etes[1].slice(0, 140) + " »");
  else ok("le MONDIAL 2014 au Brésil tombe à la DEUXIÈME intersaison");
  if (/ÉTÉ 20\d\d/.test(etes[2])) fail("l'été 2015 ne porte aucun tournoi — reçu « " + etes[2].slice(0, 140) + " »");
  else ok("l'été 2015 est MUET");
  if (etes.some(e => /LA FRANCE/.test(e))) fail("aucun de ces étés n'est un triomphe français");
  else ok("aucun de ces étés ne se lit comme un triomphe français");

  // L'Europe 2012-13 se gagne sur le classement 2011-12 : MONTPELLIER (champion) et le PARIS SG en phase de groupes,
  // LILLE (3e) au barrage ; en Ligue Europa, LYON (vainqueur de la Coupe de France 2012), BORDEAUX (5e) et MARSEILLE
  // (vainqueur de la Coupe de la Ligue 2012). Nice, Saint-Étienne et Monaco partent sans Europe.
  const attendu = { MTP: "C1", PSG: "C1", LIL: "C1", LYO: "C3", BOR: "C3", OM: "C3", NIC: null, STE: null, REN: null, MON: null, GFC: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : Montpellier, le Paris SG et Lille en C1 ; Lyon, Bordeaux et Marseille en Ligue Europa ; Nice et Saint-Étienne sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2012-13 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 12/13 ===== */
console.log("5) Carrière multi-saisons depuis 12/13 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["PSG", "BRE", "MON", "GFC"];  // le champion, le dernier, le champion de L2, le dernier de L2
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
  } catch (e) { fail("exception carrière 12/13 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 12/13 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 12/13 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 12/13 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 12/13 : TOUT EST VERT" : "\n❌ HARNAIS 12/13 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
