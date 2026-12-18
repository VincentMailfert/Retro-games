/* Harnais de validation — SAISON DE DÉPART 2013-14 (FRA 2013-14, tâche planifiée du 18/12/2026, v3.72)
   La quatrième saison française de la suite « après 2010 », relevée (releves/FRA-2013-14) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11 à 2012-13. Le Paris SG garde son titre,
   Monaco, promu avec Falcao, James Rodríguez et Moutinho, finit deuxième.
   Vérifie : intégrité du registre SAISONS (un club neuf, le CA Bastia, exilé à Armand-Cesari ; Créteil revient
   avec ses métadonnées), les hommes et les distinctions de l'année, les pépites forcées, les pièges du coup
   d'envoi (les jeunes de la réserve, les arrivées de fin d'été et d'hiver), les graphies du jeu, les homonymes,
   la liste du recruteur de l'été 2013, l'année de base, les étés internationaux (Mondial 2014 à la PREMIÈRE
   intersaison, 2015 muet, Euro 2016 en France à la troisième), les sièges européens, et une carrière
   multi-saisons depuis 13/14.
      Fabinho rendu à Monaco sur décision de l'auteur (v3.74).
   Usage : node harness1314.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1314,STARS_D2_1314,D1_1314,D2_1314,STARS_1213,STARS_D2_1213,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2013-14";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2013) fail("2013-14 doit être une saison française de 2013 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Falcao sur le Rocher") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous)) fail("le sous-titre ne porte aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("13/14 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("13/14 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");

    // LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA DOUZIÈME FOIS DE SUITE : vingt et vingt, aucun écarté.
    // Listes rangées au VRAI classement final (Wikipédia anglaise, « 2013–14 Ligue 1 » et « 2013–14 Ligue 2 »).
    const REELS_D1 = ["PSG", "MON", "LIL", "STE", "LYO", "OM", "BOR", "LOR", "TOU", "BAS",
                      "REI", "REN", "NAN", "ETG", "MTP", "GUI", "NIC", "SOC", "VAN", "ACA"];
    const REELS_D2 = ["MET", "LEN", "CAE", "NCY", "NIO", "DIJ", "BRE", "TRS", "ANG", "TRO",
                      "CRE", "LEH", "ARL", "CLE", "NIM", "AJA", "LAV", "CHA", "IST", "CAB"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 13/14 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2013-14, dans l'ordre du classement final (Monaco, Guingamp et Nantes promus)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 13/14 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2013-14 (Nancy, Troyes et Brest descendus ; Metz, Créteil et le CA Bastia montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2013-14 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2013-14 (le Paris SG champion, Metz champion de L2)");

    // LE CA BASTIA, LE SEUL CLUB NEUF : le Cercle athlétique bastiais, champion de CFA en 2012, monté du National en 2013,
    // joue sa Ligue 2 au stade ARMAND-CESARI, celui du Sporting (16 000 places, infobox de la Wikipédia anglaise), parce
    // que son stade d'Erbajolo n'est pas aux normes. EN NOIR, une couleur d'arbitre qu'il a obtenu le droit de porter
    // (Wikipédia française). Le nom du stade ne doit pas être celui du Sporting (« Furiani »).
    const cab = api.metaClub("CAB");
    if (!cab) fail("le CA Bastia (CAB) doit être au registre des clubs");
    else if (!S.d2.includes("CAB")) fail("le CA Bastia joue la Ligue 2 en 2013-14");
    else if (cab.stade !== "Armand-Cesari" || cab.cap !== 16000) fail("le CA Bastia joue à Armand-Cesari, 16 000 places : reçu " + cab.stade + ", " + cab.cap);
    else if (cab.stade === (api.metaClub("BAS") || {}).stade) fail("le stade du CA Bastia ne doit pas porter le même nom que celui du Sporting");
    else ok("le CA Bastia au registre, à Armand-Cesari (16 000 places), sous un autre nom que le « Furiani » du Sporting");
    const blasons = /const BLASONS=\{([\s\S]*?)\n\};/.exec(script);
    const bc = blasons && /CAB:\{a:"([^"]+)",b:"([^"]+)",st:"([^"]+)"\}/.exec(blasons[1]);
    if (!bc) fail("le CA Bastia doit avoir son blason : sans lui, l'écu gris générique");
    else if (bc[1] !== "#1a1a1a" || bc[2] !== "#ffffff") fail("le CA Bastia joue EN NOIR ET BLANC : reçu " + bc[1] + " / " + bc[2]);
    else ok("le CA Bastia en noir et blanc, la couleur des arbitres qu'il a obtenu le droit de porter");
    if (!/CAB:"[^"]*Armand-Cesari/.test(script)) fail("le mot du CA Bastia dit son exil chez le Sporting");
    else ok("le mot du club raconte l'exil à Armand-Cesari");
    // CRÉTEIL, MONTÉ DU NATIONAL, est au registre depuis 99/00 : il retrouve ses métadonnées.
    if (!api.metaClub("CRE") || !S.d2.includes("CRE")) fail("Créteil doit jouer la Ligue 2 avec ses métadonnées du registre");
    else ok("Créteil, monté du National, retrouve ses métadonnées du registre");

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
console.log("2) Les hommes et les distinctions de 2013-14");
try {
  const S1 = api.STARS_1314, S2 = api.STARS_D2_1314;
  // LE PARIS SG DE LAURENT BLANC GARDE SON TITRE : Cavani arrivé de Naples le 16 juillet, avant le coup d'envoi du 9 août.
  const psg = ["Z. Ibrahimović", "E. Cavani", "T. Silva", "T. Motta", "M. Verratti", "B. Matuidi", "S. Sirigu", "Maxwell", "E. Lavezzi", "L. Digne"].filter(n => !trouve(S1.PSG, n));
  if (psg.length) fail("le Paris SG du titre perd : " + psg.join(", "));
  else ok("le Paris SG du titre est là : Ibrahimović, Cavani, Thiago Silva, Thiago Motta, Verratti, Matuidi, Sirigu, Maxwell, Lavezzi, Digne");
  // IBRAHIMOVIĆ meilleur joueur et meilleur buteur (vingt-six buts), SIRIGU meilleur gardien, VERRATTI meilleur espoir.
  const ibra = trouve(S1.PSG, "Z. Ibrahimović"), sirigu = trouve(S1.PSG, "S. Sirigu"), verratti = trouve(S1.PSG, "M. Verratti");
  if (!ibra || ibra[1] !== "A" || ibra[2] !== 32 || ibra[3] < 88) fail("Zlatan Ibrahimović : meilleur joueur et meilleur buteur (vingt-six buts), 32 ans, au moins 88");
  else ok("Zlatan Ibrahimović, meilleur joueur et meilleur buteur avec vingt-six buts, noté " + ibra[3]);
  if (!sirigu || sirigu[1] !== "G" || sirigu[3] < 84) fail("Salvatore Sirigu : meilleur gardien UNFP 2014");
  else ok("Salvatore Sirigu, meilleur gardien, noté " + sirigu[3]);
  if (!verratti || verratti[2] !== 21 || verratti[3] < 81) fail("Marco Verratti : meilleur espoir UNFP 2014, vingt et un ans au jeu");
  else ok("Marco Verratti, meilleur espoir, noté " + verratti[3]);
  // MONACO, PROMU ET DEUXIÈME : Falcao, James Rodríguez et Moutinho arrivés en juillet, avant le coup d'envoi.
  const asm = [["R. Falcao", 85], ["James Rodríguez", 82], ["J. Moutinho", 82]].filter(([n, v]) => !trouve(S1.MON, n) || trouve(S1.MON, n)[3] < v);
  if (asm.length) fail("le Monaco de Ranieri perd ou sous-note : " + asm.map(a => a[0]).join(", "));
  else ok("le Monaco de Ranieri : Falcao (85), James Rodríguez et Moutinho (82 et plus)");
  // l'équipe type UNFP hors du Paris SG, et les deuxièmes buteurs à seize buts
  const type = [[S1.TOU, "S. Aurier"], [S1.STE, "L. Perrin"], [S1.MON, "L. Kurzawa"], [S1.LYO, "A. Lacazette"], [S1.PSG, "T. Motta"], [S1.PSG, "E. Cavani"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[3] < 77);
  if (type.length) fail("équipe type UNFP sous 77 ou absente : " + type.map(t => t[1]).join(", "));
  else ok("l'équipe type UNFP : Aurier, Perrin, Kurzawa, Lacazette, Thiago Motta et Cavani à 77 et plus");
  const seize = [[S1.LOR, "V. Aboubakar"], [S1.TOU, "W. Ben Yedder"], [S1.OM, "A.-P. Gignac"], [S1.LIL, "S. Kalou"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[1] !== "A");
  if (seize.length) fail("les buteurs à seize buts doivent être attaquants à leur club : " + seize.map(t => t[1]).join(", "));
  else ok("Aboubakar, Ben Yedder, Gignac et Kalou, seize buts chacun, attaquants de leur club");
  // EN LIGUE 2 : DIAFRA SAKHO meilleur joueur (Metz), AREOLA meilleur gardien (prêté à Lens), DELORT meilleur buteur (vingt-quatre).
  const sakho = trouve(S2.MET, "D. Sakho"), areola = trouve(S2.LEN, "A. Areola"), delort = trouve(S2.TRS, "A. Delort"), kante = trouve(S2.CAE, "N. Kanté");
  if (!sakho || sakho[1] !== "A" || sakho[3] < 76) fail("Diafra Sakho : meilleur joueur de Ligue 2 à Metz");
  else ok("Diafra Sakho, meilleur joueur de Ligue 2, noté " + sakho[3]);
  if (!areola || areola[1] !== "G" || areola[3] < 75) fail("Alphonse Areola : meilleur gardien de Ligue 2, prêté à Lens");
  else ok("Alphonse Areola, meilleur gardien de Ligue 2 à Lens, noté " + areola[3]);
  if (!delort || delort[1] !== "A" || delort[3] < 76) fail("Andy Delort : meilleur buteur de Ligue 2 avec vingt-quatre buts");
  else ok("Andy Delort, meilleur buteur de Ligue 2, noté " + delort[3]);
  if (!kante || kante[1] !== "M" || kante[3] < 73 || kante[4] < 90) fail("N'Golo Kanté : milieu de Caen, équipe type de Ligue 2, potentiel d'au moins 90");
  else ok("N'Golo Kanté, arrivé de Boulogne à Caen, noté " + kante[3] + " pour un potentiel de " + kante[4]);
  if (trouve(S1.PSG, "A. Areola")) fail("Areola est prêté à Lens au coup d'envoi : il n'est pas au Paris SG");

  // LES PÉPITES FORCÉES, chacune vérifiée à l'historique de transferts (au club, ou chez ses jeunes, au coup d'envoi) :
  // le tri aux minutes les écartait. Coman (52 minutes), Saint-Maximin (seize ans), Lemar (193 minutes). Clément Lenglet
  // (réserve de Nancy) n'est PAS forcé : l'outil l'aurait fait entrer à la place de Rémi Walter, 1 831 minutes au coup d'envoi.
  const forces = { PSG: ["K. Coman"], LYO: ["N. Fekir"], STE: ["A. Saint-Maximin"] }, forcesD2 = { CAE: ["T. Lemar"] };
  const perdus = [];
  for (const id in forces) for (const n of forces[id]) if (!trouve(S1[id], n)) perdus.push(n + " (" + id + ")");
  for (const id in forcesD2) for (const n of forcesD2[id]) if (!trouve(S2[id], n)) perdus.push(n + " (" + id + ")");
  if (perdus.length) fail("pépites forcées absentes : " + perdus.join(", "));
  else ok("pépites forcées présentes : Coman, Fekir, Saint-Maximin et Lemar");
  const coman = trouve(S1.PSG, "K. Coman"), sm = trouve(S1.STE, "A. Saint-Maximin");
  if (!coman || coman[2] !== 17 || coman[4] < 92) fail("Kingsley Coman : dix-sept ans au Paris SG, potentiel d'au moins 92");
  else ok("Kingsley Coman, dix-sept ans, noté " + coman[3] + " pour un potentiel de " + coman[4]);
  if (!sm || sm[2] !== 16 || sm[4] < 86) fail("Allan Saint-Maximin : seize ans à Saint-Étienne, potentiel d'au moins 86");
  else ok("Allan Saint-Maximin, seize ans, noté " + sm[3] + " pour un potentiel de " + sm[4]);

  // LE PIÈGE DU COUP D'ENVOI, TOUJOURS : « IM TEAM SEIT » DATE LA MONTÉE D'UN JEUNE CHEZ LES PROS. L'historique met à la
  // réserve ou chez les jeunes de leur club, au coup d'envoi, Tolisso (Lyon), Walter (Nancy), Santamaria et Gradit (Tours),
  // Crivelli (Bordeaux) et Lefebvre (Auxerre).
  const reserve = [[S1, "LYO", "C. Tolisso"], [S2, "NCY", "R. Walter"], [S2, "TRS", "B. Santamaria"], [S2, "TRS", "J. Gradit"], [S1, "BOR", "E. Crivelli"], [S2, "AJA", "G. Lefebvre"]];
  const manq = reserve.filter(([T, id, n]) => !trouve(T[id], n));
  if (trouve(S2.NCY, "C. Lenglet")) fail("Lenglet n'est pas forcé : il prendrait la place de Rémi Walter");
  if (manq.length) fail("jeunes de la réserve perdus au coup d'envoi : " + manq.map(m => m[2] + " (" + m[1] + ")").join(", "));
  else ok("Tolisso, Walter, Santamaria, Gradit, Crivelli et Lefebvre rattrapés à la réserve de leur club");

  // ET LES ARRIVÉES DE FIN D'ÉTÉ OU D'HIVER, QUI NE SONT PAS AU COUP D'ENVOI : à Monaco, Kondogbia (30 août) et Berbatov
  // (janvier) ; au Paris SG, Cabaye (janvier) ; à Marseille, Thauvin (2 septembre) ; à Rennes, Toivonen (janvier) ; à Bastia,
  // Boudebouz (2 septembre) ; à Montpellier, M'Baye Niang (janvier) ; à Toulouse, Aguilar et Braithwaite.
  const tard = [[S1, "MON", "G. Kondogbia"], [S1, "MON", "D. Berbatov"], [S1, "PSG", "Y. Cabaye"], [S1, "OM", "F. Thauvin"],
                [S1, "REN", "O. Toivonen"], [S1, "BAS", "R. Boudebouz"], [S1, "MTP", "M. Niang"], [S1, "TOU", "A. Aguilar"],
                [S1, "TOU", "M. Braithwaite"]];
  const intrus = tard.filter(([T, id, n]) => trouve(T[id], n));
  if (intrus.length) fail("arrivés après le coup d'envoi et pourtant au club : " + intrus.map(t => t[2] + " (" + t[1] + ")").join(", "));
  else ok("Kondogbia, Berbatov, Cabaye, Thauvin, Toivonen, Boudebouz, M'Baye Niang, Aguilar et Braithwaite ne sont pas dans leur club d'arrivée");
  // FABINHO EST À MONACO (décision de l'auteur du 18/12/2026, v3.74 : « il faut Fabinho »). Prêté par Rio Ave le 19 juillet
  // 2013, 2 384 minutes. « Fabinho » est déjà au milieu de Toulouse de 06/07, un autre homme : il porte « Fabinho Tavares »,
  // comme Eduardo Ribeiro. Tisserand (178 minutes), qui le remplaçait en v3.72, sort au temps de jeu, et n'est pas à Lens.
  const fab = trouve(S1.MON, "Fabinho Tavares");
  if (!fab || fab[2] !== 20) fail("Fabinho Tavares, vingt ans, doit être à Monaco");
  else ok("Fabinho Tavares, vingt ans, à Monaco, noté " + fab[3]);
  if (trouve(S1.MON, "Fabinho") || trouve(S1.MON, "M. Tisserand") || trouve(S2.LEN, "M. Tisserand")) fail("ni « Fabinho » (le Toulousain de 06/07) ni Tisserand à Monaco, ni Tisserand à Lens");
  else ok("« Fabinho » reste au Toulousain de 06/07, Tisserand sort au temps de jeu");

  // LES VÉTÉRANS : dix-huit hommes de trente-cinq ans et plus, dont Grégory Malicki à 40 ans, Flavio Roma et Jérôme Leroy à 39.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 18 || !vets.includes("G. Malicki") || !vets.includes("F. Roma") || !vets.includes("J. Leroy"))
    fail("13/14 compte dix-huit hommes de 35 ans et plus (Malicki, Roma, Leroy…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("dix-huit hommes de trente-cinq ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1314) for (const t of api.STARS_1314[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1314) for (const t of api.STARS_D2_1314[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 13/14 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 13/14");
  // LA GRAPHIE DU JEU GAGNE : prénoms à trait d'union, mononymes forcés, et l'homme de l'ancre qui garde son nom
  // (« A. Traoré », Alain, à Lorient ; « M. Diallo », Mustapha, à Guingamp ; « Eduardo Ribeiro » à Ajaccio).
  const GRAPHIES = [["OM", "A.-P. Gignac"], ["REN", "J.-A. Kana-Biyik"], ["BAS", "J.-L. Leca"], ["LOR", "A. Traoré"], ["GUI", "M. Diallo"],
                    ["ACA", "Eduardo Ribeiro"], ["OM", "Benoît Cheyrou"], ["OM", "Benjamin Mendy"], ["LIL", "Djibril Sidibé"]];
  const GRAPHIES_D2 = [["CAE", "J.-J. Pierre"], ["CRE", "J.-M. Lesage"], ["LEN", "Alaeddine Yahia"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1314[id], n)).concat(GRAPHIES_D2.filter(([id, n]) => !trouve(api.STARS_D2_1314[id], n)));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : A.-P. Gignac, J.-A. Kana-Biyik, J.-L. Leca, A. Traoré (Alain), M. Diallo (Mustapha), Eduardo Ribeiro, J.-J. Pierre…");
  const DOUBLES = ["André-Pierre Gignac", "A. Gignac", "Alain Traoré", "Eduardo", "Mustapha Diallo", "J. Kana-Biyik", "J. Leca", "J. Pierre", "A. Yahia", "D. Sidibé"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route");
  // DEUX PAIRES DE VRAIS HOMONYMES NEUVES : Abdou Traoré (Bordeaux, milieu né en 1988) n'est pas Alain Traoré (« A. Traoré »,
  // Lorient) ; Adamo Coulibaly (Lens, avant-centre né en 1981) n'est pas Adama Coulibaly (« A. Coulibaly », défenseur d'Auxerre).
  if (!trouve(api.STARS_1314.BOR, "Abdou Traoré") || !trouve(api.STARS_D2_1314.LEN, "Adamo Coulibaly") || !trouve(api.STARS_D2_1314.AJA, "A. Coulibaly"))
    fail("Abdou Traoré (Bordeaux) et Adamo Coulibaly (Lens) portent leur nom entier ; « A. Coulibaly » reste au défenseur d'Auxerre");
  else ok("Abdou Traoré (Bordeaux) et Adamo Coulibaly (Lens) portent leur nom entier, « A. Traoré » et « A. Coulibaly » restent à leurs hommes");
  if (!trouve(api.STARS_1314.MON, "James Rodríguez")) fail("James Rodríguez porte son nom entier : « J. Rodríguez » est à un autre homme du jeu");
  else ok("James Rodríguez porte son nom entier");

  // réconciliation France ↔ Europe, et le recruteur de l'été 2013 disjoint des effectifs employés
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
  if (coll.length) fail("vivier 13/14 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2013 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2013 : chaque homme à son club de la fin du mercato
  const V = api.VIVIER_SAISON[2013] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2013 est maigre : " + V.length + " noms");
  else if (club("G. Bale") !== "Real Madrid" || club("M. Özil") !== "Arsenal" || club("Neymar") !== "FC Barcelone" || club("M. Götze") !== "Bayern Munich" || club("M. Fellaini") !== "Manchester Utd")
    fail("l'été 2013 : Bale au Real, Özil à Arsenal, Neymar au Barça, Götze au Bayern, Fellaini à Manchester United");
  else ok("la liste de l'été 2013 compte " + V.length + " noms, chacun à son club de la fin du mercato (Bale au Real, Özil à Arsenal, Neymar au Barça, Götze au Bayern, Fellaini à United)");
  const partis = ["E. Cavani", "R. Falcao", "James Rodríguez", "J. Rodríguez", "J. Moutinho", "G. Kondogbia", "M. Sakho"].filter(n => club(n));
  if (partis.length) fail("ils jouent en France en 2013-14, ils ne peuvent pas être à la liste de l'été : " + partis.join(", "));
  else ok("Cavani, Falcao, James Rodríguez, Moutinho, Kondogbia et Sakho, en France au coup d'envoi, ne sont pas à la liste de l'été");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2013 joue en France en 2013-14");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, MONDIAL 2014 à la première intersaison, été 2015 muet, EURO 2016 à la troisième, sièges européens");
try {
  api.nouvellePartie("PSG", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2013 || api.anneeJeu() !== 2013) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2013, saison 2013-14");
  const etes = [];
  for (let s = 0; s < 3; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (!/Br[ée]sil/i.test(etes[0])) fail("le Mondial 2014 tombe à la PREMIÈRE intersaison (écrit par MOD-A) — reçu « " + etes[0].slice(0, 140) + " »");
  else ok("le MONDIAL 2014 au Brésil tombe à la PREMIÈRE intersaison");
  if (/ÉTÉ 20\d\d/.test(etes[1])) fail("l'été 2015 ne porte aucun tournoi — reçu « " + etes[1].slice(0, 140) + " »");
  else ok("l'été 2015 est MUET");
  if (!/ÉTÉ 2016/.test(etes[2]) || !/Portugal/.test(etes[2])) fail("l'Euro 2016 en France tombe à la TROISIÈME intersaison — reçu « " + etes[2].slice(0, 140) + " »");
  else ok("l'EURO 2016 en France, gagné par le Portugal, tombe à la TROISIÈME intersaison");
  if (etes.some(e => /LA FRANCE CHAMPIONNE/.test(e))) fail("aucun de ces étés n'est un triomphe français");
  else ok("aucun de ces étés ne se lit comme un triomphe français");

  // L'Europe 2013-14 se gagne sur le classement 2012-13 : le PARIS SG (champion) et MARSEILLE en phase de groupes, LYON (3e)
  // au barrage ; en Ligue Europa, BORDEAUX (vainqueur de la Coupe de France 2013), NICE (4e) et SAINT-ÉTIENNE (vainqueur de
  // la Coupe de la Ligue 2013). Monaco, promu, Lille et Guingamp partent sans Europe.
  const attendu = { PSG: "C1", OM: "C1", LYO: "C1", BOR: "C3", NIC: "C3", STE: "C3", MON: null, LIL: null, GUI: null, CAB: null, MET: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : le Paris SG, Marseille et Lyon en C1 ; Bordeaux, Nice et Saint-Étienne en Ligue Europa ; Monaco, Lille et Guingamp sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2013-14 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 13/14 ===== */
console.log("5) Carrière multi-saisons depuis 13/14 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["PSG", "ACA", "MET", "CAB"];  // le champion, le dernier, le champion de L2, le club neuf (dernier de L2)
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
  } catch (e) { fail("exception carrière 13/14 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 13/14 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 13/14 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 13/14 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 13/14 : TOUT EST VERT" : "\n❌ HARNAIS 13/14 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
