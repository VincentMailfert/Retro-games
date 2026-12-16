/* Harnais de validation — SAISON DE DÉPART 2011-12 (FRA 2011-12, tâche planifiée du 16/12/2026, v3.68)
   La deuxième saison française de la suite « après 2010 », relevée (releves/FRA-2011-12) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11. Montpellier champion pour la première fois.
   Vérifie : intégrité du registre SAISONS (aucun club neuf : Bastia, Guingamp et Amiens étaient déjà au
   registre), les hommes et les distinctions de l'année, les pépites forcées, les pièges du coup d'envoi
   (les jeunes de la réserve, les arrivées de fin août), les graphies du jeu, les doublons, la liste du
   recruteur de l'été 2011, l'année de base, les étés internationaux (Euro 2012 à la PREMIÈRE intersaison,
   Mondial 2014 à la troisième), les sièges européens, et une carrière multi-saisons depuis 11/12.
   Usage : node harness1112.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1112,STARS_D2_1112,D1_1112,D2_1112,STARS_1011,STARS_D2_1011,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2011-12";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2011) fail("2011-12 doit être une saison française de 2011 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "La Paillade au paradis") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous)) fail("le sous-titre ne porte aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("11/12 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("11/12 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");

    // LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA DIXIÈME FOIS DE SUITE : vingt et vingt, aucun écarté.
    // Listes rangées au VRAI classement final (Wikipédia anglaise, « 2011–12 Ligue 1 » et « 2011–12 Ligue 2 »).
    const REELS_D1 = ["MTP", "PSG", "LIL", "LYO", "BOR", "REN", "STE", "TOU", "ETG", "OM",
                      "NCY", "VAN", "NIC", "SOC", "BRE", "ACA", "LOR", "CAE", "DIJ", "AJA"];
    const REELS_D2 = ["BAS", "REI", "TRO", "SED", "CLE", "TRS", "GUI", "MON", "NAN", "IST",
                      "ANG", "LEN", "ARL", "CHA", "LEH", "LAV", "LMN", "MET", "BLG", "AMI"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 11/12 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2011-12, dans l'ordre du classement final (Évian, Ajaccio et Dijon promus)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 11/12 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2011-12 (Monaco, Lens et Arles-Avignon descendus ; Bastia, Guingamp et Amiens montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2011-12 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2011-12 (Montpellier champion, Bastia champion de L2)");

    // AUCUN CLUB NEUF : les trois montés du National (Bastia, Guingamp, Amiens) sont au registre depuis la base 95-96.
    const anciens = ["BAS", "GUI", "AMI"].filter(id => !api.metaClub(id) || !S.d2.includes(id));
    if (anciens.length) fail("Bastia, Guingamp et Amiens doivent jouer la Ligue 2 avec leurs métadonnées : " + anciens.join(","));
    else ok("Bastia, Guingamp et Amiens, montés du National, retrouvent leurs métadonnées du registre");
    if (!S.d1.includes("ETG")) fail("Évian Thonon Gaillard joue sa première Ligue 1 en 2011-12");
    else ok("Évian Thonon Gaillard, entré au registre avec 2010-11, monte en Ligue 1");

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
console.log("2) Les hommes et les distinctions de 2011-12");
try {
  const S1 = api.STARS_1112, S2 = api.STARS_D2_1112;
  // MONTPELLIER, PREMIER TITRE : Giroud co-meilleur buteur (vingt et un buts, avec Nenê), Belhanda meilleur
  // espoir, Hilton, Bedimo et Belhanda dans l'équipe type, Yanga-Mbiwa capitaine, Utaka et Cabella.
  const mhs = ["O. Giroud", "Y. Belhanda", "Hilton", "H. Bedimo", "M. Yanga-Mbiwa", "J. Utaka", "R. Cabella", "B. Stambouli"].filter(n => !trouve(S1.MTP, n));
  if (mhs.length) fail("le Montpellier du titre perd : " + mhs.join(", "));
  else ok("le Montpellier du titre est là : Giroud, Belhanda, Hilton, Bedimo, Yanga-Mbiwa, Utaka, Cabella, Stambouli");
  const giroud = trouve(S1.MTP, "O. Giroud"), nene = trouve(S1.PSG, "Nenê");
  if (!giroud || giroud[3] < 82 || !nene || nene[3] < 82) fail("Giroud et Nenê, meilleurs buteurs à vingt et un buts, au moins 82");
  else ok("Giroud (" + giroud[3] + ") et Nenê (" + nene[3] + "), meilleurs buteurs à vingt et un buts");
  // HAZARD meilleur joueur pour la deuxième année de suite (vingt ans au jeu), LLORIS meilleur gardien,
  // BELHANDA meilleur espoir (vingt et un ans au jeu, « 2011 − naissance »).
  const hazard = trouve(S1.LIL, "E. Hazard"), lloris = trouve(S1.LYO, "H. Lloris"), bel = trouve(S1.MTP, "Y. Belhanda");
  if (!hazard || hazard[2] !== 20 || hazard[3] < 86) fail("Eden Hazard : meilleur joueur du championnat pour la deuxième fois, 20 ans au jeu, au moins 86");
  else ok("Eden Hazard, meilleur joueur pour la deuxième année de suite, noté " + hazard[3]);
  if (!lloris || lloris[1] !== "G" || lloris[3] < 86) fail("Hugo Lloris : meilleur gardien UNFP 2012");
  else ok("Hugo Lloris, meilleur gardien, noté " + lloris[3]);
  if (!bel || bel[2] !== 21 || bel[3] < 79) fail("Younès Belhanda : meilleur espoir UNFP 2012, vingt et un ans au jeu");
  else ok("Younès Belhanda, meilleur espoir, noté " + bel[3]);
  // l'équipe type UNFP au complet
  const type = [[S1.LIL, "M. Debuchy"], [S1.OM, "N. N'Koulou"], [S1.TOU, "É. Capoue"], [S1.LIL, "R. Mavuba"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[3] < 78);
  if (type.length) fail("équipe type UNFP sous 78 ou absente : " + type.map(t => t[1]).join(", "));
  else ok("l'équipe type UNFP : Debuchy, N'Koulou, Capoue et Mavuba à 78 et plus");
  // EN LIGUE 2 : ROTHEN meilleur joueur, MAGNO NOVAES meilleur gardien (les deux à Bastia, champion), FAURÉ meilleur buteur.
  const rothen = trouve(S2.BAS, "J. Rothen"), novaes = trouve(S2.BAS, "M. Novaes"), faure = trouve(S2.REI, "C. Fauré");
  if (!rothen || rothen[3] < 76) fail("Jérôme Rothen : meilleur joueur de Ligue 2 à Bastia");
  else ok("Jérôme Rothen, meilleur joueur de Ligue 2, noté " + rothen[3]);
  if (!novaes || novaes[1] !== "G" || novaes[3] < 74) fail("Magno Novaes : meilleur gardien de Ligue 2 à Bastia");
  else ok("Magno Novaes, meilleur gardien de Ligue 2, noté " + novaes[3]);
  if (!faure || faure[1] !== "A" || faure[3] < 72) fail("Cédric Fauré : meilleur buteur de Ligue 2 avec quinze buts (le calcul seul le laissait à 64)");
  else ok("Cédric Fauré, meilleur buteur de Ligue 2, noté " + faure[3]);

  // LES PÉPITES FORCÉES, chacune vérifiée à l'historique de transferts (au club, ou à sa réserve, au coup d'envoi) :
  // le tri aux minutes les écartait. Kanté (onze minutes, à la réserve de Boulogne), Areola et Pléa (zéro minute).
  const forces = { PSG: "A. Areola", LYO: "A. Pléa", AJA: "P. Ntep" }, forcesD2 = { MON: "L. Kurzawa", BLG: "N. Kanté" };
  const perdus = Object.entries(forces).filter(([id, n]) => !trouve(S1[id], n)).concat(Object.entries(forcesD2).filter(([id, n]) => !trouve(S2[id], n)));
  if (perdus.length) fail("pépites forcées absentes : " + perdus.map(p => p[1] + " (" + p[0] + ")").join(", "));
  else ok("pépites forcées présentes : Areola, Pléa, Ntep, Kurzawa et Kanté");
  const kante = trouve(S2.BLG, "N. Kanté");
  if (!kante || kante[1] !== "M" || kante[2] !== 20 || kante[4] < 88) fail("N'Golo Kanté : milieu de vingt ans à Boulogne, potentiel d'au moins 88");
  else ok("N'Golo Kanté, vingt ans, réserve de Boulogne, noté " + kante[3] + " pour un potentiel de " + kante[4]);

  // LE PIÈGE DU COUP D'ENVOI, ENCORE : « IM TEAM SEIT » DATE LA MONTÉE D'UN JEUNE CHEZ LES PROS. Digne (Lille,
  // janvier), Umtiti (Lyon, janvier), Mané (Metz) et Saïss (Clermont) passaient pour « arrivés en cours de
  // saison » ; l'historique les met à la réserve de leur club au coup d'envoi.
  const reserve = [[S1, "LIL", "L. Digne"], [S1, "LYO", "S. Umtiti"], [S2, "MET", "S. Mané"], [S2, "CLE", "R. Saïss"], [S1, "SOC", "J. Lopy"], [S2, "ARL", "Y. Abdelhamid"]];
  const manq = reserve.filter(([T, id, n]) => !trouve(T[id], n));
  if (manq.length) fail("jeunes de la réserve perdus au coup d'envoi : " + manq.map(m => m[2] + " (" + m[1] + ")").join(", "));
  else ok("Digne, Umtiti, Mané, Saïss, Lopy et Abdelhamid rattrapés à la réserve de leur club");
  const mane = trouve(S2.MET, "S. Mané");
  if (!mane || mane[2] !== 19 || mane[4] < 90) fail("Sadio Mané : dix-neuf ans à Metz, potentiel d'au moins 90");
  else ok("Sadio Mané, dix-neuf ans à Metz, noté " + mane[3] + " pour un potentiel de " + mane[4]);

  // ET LES ARRIVÉES DE FIN D'ÉTÉ OU D'HIVER, QUI NE SONT PAS AU COUP D'ENVOI : le Paris SG du Qatar recrute
  // Lugano (27 août), puis Alex, Maxwell et Thiago Motta en janvier ; Joe Cole est prêté à Lille le 31 août ;
  // Lemoine et Gradel arrivent à Saint-Étienne après le 6 août, Kakuta à Dijon, Krychowiak à Nantes.
  const tard = [[S1, "PSG", "D. Lugano"], [S1, "PSG", "Alex"], [S1, "PSG", "Maxwell"], [S1, "PSG", "T. Motta"], [S1, "LIL", "J. Cole"],
                [S1, "STE", "F. Lemoine"], [S1, "STE", "M. Gradel"], [S1, "DIJ", "G. Kakuta"], [S2, "NAN", "G. Krychowiak"]];
  const intrus = tard.filter(([T, id, n]) => trouve(T[id], n));
  if (intrus.length) fail("arrivés après le coup d'envoi et pourtant au club : " + intrus.map(t => t[2] + " (" + t[1] + ")").join(", "));
  else ok("Lugano, Alex, Maxwell, Motta, Joe Cole, Lemoine, Gradel, Kakuta et Krychowiak ne sont pas dans leur club d'arrivée");
  // CARLOS BOCANEGRA, à Saint-Étienne au coup d'envoi du 6 août et parti aux Rangers le 17 : il remplace Paulão,
  // qui n'a aucun nom libre (« Paulão » est un avant-centre du vivier européen).
  if (!trouve(S1.STE, "C. Bocanegra")) fail("Carlos Bocanegra est à Saint-Étienne au coup d'envoi (ajouté à la place de Paulão)");
  else ok("Carlos Bocanegra à Saint-Étienne, présent au coup d'envoi, à la place de Paulão sans nom libre");
  if (trouve(S1.STE, "Paulão")) fail("« Paulão » est le nom d'un autre homme du jeu : le défenseur de Saint-Étienne ne peut pas le porter");
  else ok("le nom « Paulão » reste à l'avant-centre du vivier européen");

  // LES VÉTÉRANS : quinze hommes de trente-cinq ans et plus, dont Ulrich Ramé à 39 ans et Grégory Malicki à 38.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 15 || !vets.includes("U. Ramé") || !vets.includes("G. Malicki") || !vets.includes("S. Wiltord"))
    fail("11/12 compte quinze hommes de 35 ans et plus (Ramé, Malicki, Wiltord…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("quinze hommes de trente-cinq ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1112) for (const t of api.STARS_1112[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1112) for (const t of api.STARS_D2_1112[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 11/12 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 11/12");
  // LA GRAPHIE DU JEU GAGNE : prénoms à trait d'union, mononymes forcés, et deux cas neufs, Abdoulaye Diallo
  // (gardien de Rennes, « A. Diallo » en 09/10) et Mustapha Diallo (Guingamp, « M. Diallo » en 09/10), que
  // l'outil aurait mis en toutes lettres parce qu'un autre homme du jeu porte la même forme courte.
  const GRAPHIES = [["STE", "P.-E. Aubameyang"], ["STE", "J.-P. Mignot"], ["REN", "J.-A. Kana-Biyik"], ["OM", "A.-P. Gignac"],
                    ["LYO", "Cristiano"], ["AJA", "A. Traoré"], ["NCY", "Hélder"], ["REN", "A. Diallo"], ["REN", "Yann M'Vila"],
                    ["OM", "Benoît Cheyrou"], ["CAE", "M'Baye Niang"]];
  const GRAPHIES_D2 = [["MON", "Adriano"], ["LEN", "Eduardo Ribeiro"], ["GUI", "M. Diallo"], ["TRO", "Djibril Sidibé"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1112[id], n)).concat(GRAPHIES_D2.filter(([id, n]) => !trouve(api.STARS_D2_1112[id], n)));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : P.-E. Aubameyang, J.-P. Mignot, A.-P. Gignac, Cristiano, Adriano, Eduardo Ribeiro, A. Traoré (Alain), Hélder, A. Diallo, M. Diallo…");
  const DOUBLES = ["Pierre-Emerick Aubameyang", "P. Aubameyang", "Jean-Pascal Mignot", "J. Mignot", "Alain Traoré", "Cris", "Eduardo",
                   "Abdoulaye Diallo", "Mustapha Diallo", "A. Gignac"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route");
  // deux vrais homonymes : Abdoulaye Bamba (Dijon, né en 1990, « A. Bamba ») et Ali Bamba (Le Mans, né en 1991)
  if (!trouve(api.STARS_1112.DIJ, "A. Bamba") || !trouve(api.STARS_D2_1112.LMN, "Ali Bamba")) fail("« A. Bamba » reste à Abdoulaye (Dijon), Ali Bamba (Le Mans) prend son nom entier");
  else ok("« A. Bamba » reste à Abdoulaye (Dijon) ; Ali Bamba, du Mans, porte son nom entier");

  // réconciliation France ↔ Europe, et le recruteur de l'été 2011 disjoint des effectifs employés
  api.nouvellePartie("MTP", KEY);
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
  if (coll.length) fail("vivier 11/12 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2011 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2011 : chaque homme à son club de la fin du mercato
  const V = api.VIVIER_SAISON[2011] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2011 est maigre : " + V.length + " noms");
  else if (club("S. Nasri") !== "Manchester City" || club("C. Fàbregas") !== "FC Barcelone" || club("S. Agüero") !== "Manchester City" || club("Y. Cabaye") !== "Newcastle United")
    fail("l'été 2011 : Nasri et Agüero à City, Fàbregas au Barça, Cabaye à Newcastle");
  else ok("la liste de l'été 2011 compte " + V.length + " noms, chacun à son club de la fin du mercato (Nasri et Agüero à City, Fàbregas au Barça, Cabaye à Newcastle)");
  const partis = ["J. Pastore", "J. Ménez", "S. Govou"].filter(n => club(n));
  if (partis.length) fail("rentrés en France en 2011, ils ne peuvent pas être à la liste de l'été : " + partis.join(", "));
  else ok("Pastore, Ménez et Govou, au vivier de 2010, jouent en France en 2011-12 et ont quitté la liste");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2011 joue en France en 2011-12");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, EURO 2012 à la PREMIÈRE intersaison, été 2013 muet, MONDIAL 2014 à la troisième, sièges européens");
try {
  api.nouvellePartie("MTP", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2011 || api.anneeJeu() !== 2011) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2011, saison 2011-12");
  const etes = [];
  for (let s = 0; s < 3; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (!/Pologne/i.test(etes[0])) fail("l'Euro 2012 tombe à la PREMIÈRE intersaison — reçu « " + etes[0].slice(0, 140) + " »");
  else ok("l'EURO 2012 tombe à la PREMIÈRE intersaison");
  if (/ÉTÉ 20\d\d/.test(etes[1])) fail("l'été 2013 ne porte aucun tournoi — reçu « " + etes[1].slice(0, 140) + " »");
  else ok("l'été 2013 est MUET");
  if (!/Br[ée]sil/i.test(etes[2])) fail("le Mondial 2014 tombe à la TROISIÈME intersaison (écrit par MOD-A) — reçu « " + etes[2].slice(0, 140) + " »");
  else ok("le MONDIAL 2014 au Brésil tombe à la TROISIÈME intersaison");
  if (etes.some(e => /LA FRANCE/.test(e))) fail("aucun de ces étés n'est un triomphe français");
  else ok("aucun de ces étés ne se lit comme un triomphe français");

  // L'Europe 2011-12 se gagne sur le classement 2010-11 : LILLE (champion) et MARSEILLE en phase de groupes,
  // LYON (3e) au barrage ; en Ligue Europa, le PARIS SG (4e), SOCHAUX (5e) et RENNES (6e), qui hérite de la
  // place du vainqueur de la Coupe de la Ligue (Marseille, déjà en C1). Le Montpellier champion part sans Europe.
  const attendu = { LIL: "C1", OM: "C1", LYO: "C1", PSG: "C3", SOC: "C3", REN: "C3", MTP: null, BOR: null, AJA: null, BAS: null, MON: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : Lille, Marseille et Lyon en C1 ; le Paris SG, Sochaux et Rennes en Ligue Europa ; Montpellier sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2011-12 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 11/12 ===== */
console.log("5) Carrière multi-saisons depuis 11/12 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["MTP", "AJA", "BAS", "AMI"];  // le champion, le dernier, le champion de L2, le dernier de L2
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
  } catch (e) { fail("exception carrière 11/12 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 11/12 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 11/12 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 11/12 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 11/12 : TOUT EST VERT" : "\n❌ HARNAIS 11/12 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
