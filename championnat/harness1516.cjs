/* Harnais de validation — SAISON DE DÉPART 2015-16 (FRA 2015-16, tâche planifiée du 20/12/2026, v3.76)
   La sixième saison française de la suite « après 2010 », relevée (releves/FRA-2015-16) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11 à 2014-15. Le Paris SG gagne encore tout en France,
   Ibrahimović marque trente-huit buts pour sa dernière saison ; le Paris FC et Bourg-Péronnas découvrent la Ligue 2.
   Vérifie : intégrité du registre SAISONS (deux clubs neufs, le Paris FC à Charléty et Bourg-Péronnas à
   Marcel-Verchère), les hommes et les distinctions de l'année, les jeunes
   rattrapés à la réserve (Mbappé, Dembélé, Issa Diop…), les arrivées de fin d'été et d'hiver, les graphies du jeu,
   les homonymes, la liste du recruteur de l'été 2015, l'année de base, les étés internationaux (Euro 2016 en France
   à la première intersaison, 2017 muet, Mondial 2018 gagné par la France à la troisième), les sièges européens, et
   une carrière multi-saisons depuis 15/16.
   Usage : node harness1516.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1516,STARS_D2_1516,D1_1516,D2_1516,STARS_1415,STARS_D2_1415,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2015-16";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2015) fail("2015-16 doit être une saison française de 2015 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Le bouquet final d'Ibra") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous)) fail("le sous-titre ne porte aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("15/16 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("15/16 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");

    // LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA QUATORZIÈME FOIS DE SUITE : vingt et vingt, aucun écarté.
    // Listes rangées au VRAI classement final (Wikipédia anglaise, « 2015–16 Ligue 1 » et « 2015–16 Ligue 2 ») ;
    // Nîmes, quatorzième, part avec huit points de moins (matchs arrangés de 2013-14, sanction du 20 mai 2015).
    const REELS_D1 = ["PSG", "LYO", "MON", "NIC", "LIL", "STE", "CAE", "REN", "ANG", "BAS",
                      "BOR", "MTP", "OM", "NAN", "LOR", "GUI", "TOU", "REI", "GFC", "TRO"];
    const REELS_D2 = ["NCY", "DIJ", "MET", "LEH", "RST", "LEN", "CLE", "AJA", "TRS", "BRE",
                      "BGP", "VAN", "LAV", "NIM", "SOC", "NIO", "ACA", "ETG", "CRE", "PFC"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 15/16 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2015-16, dans l'ordre du classement final (Troyes, le Gazélec Ajaccio et Angers promus)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 15/16 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2015-16 (Évian, Metz et Lens descendus ; Red Star, Bourg-Péronnas et le Paris FC montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2015-16 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2015-16 (le Paris SG champion, Nancy champion de L2)");

    // DEUX CLUBS NEUFS, tous deux montés du National au dernier jour :
    // LE PARIS FC, au stade Charléty (20 000 places, tableau des stades de « 2015–16 Ligue 2 »), EN BLEU MARINE ET BLANC
    // (couleurs de 2002 à 2018, Wikipédia française) ; le club né en 1969 qui a fondé le Paris SG en 1970.
    // BOURG-PÉRONNAS, au stade Marcel-Verchère (11 400 places, le stade du rugby de Bourg ; Péronnas n'est pas homologué),
    // EN BLEU ET BLANC ; sa première saison en Ligue 2.
    const pfc = api.metaClub("PFC"), bgp = api.metaClub("BGP");
    if (!pfc || !bgp) fail("le Paris FC (PFC) et Bourg-Péronnas (BGP) doivent être au registre des clubs");
    else if (!S.d2.includes("PFC") || !S.d2.includes("BGP")) fail("le Paris FC et Bourg-Péronnas jouent la Ligue 2 en 2015-16");
    else if (pfc.stade !== "Charléty" || pfc.cap !== 20000) fail("le Paris FC joue à Charléty, 20 000 places : reçu " + pfc.stade + ", " + pfc.cap);
    else if (bgp.stade !== "Marcel-Verchère" || bgp.cap !== 11400) fail("Bourg-Péronnas joue à Marcel-Verchère, 11 400 places : reçu " + bgp.stade + ", " + bgp.cap);
    else ok("le Paris FC à Charléty (20 000 places) et Bourg-Péronnas à Marcel-Verchère (11 400 places)");
    const blasons = /const BLASONS=\{([\s\S]*?)\n\};/.exec(script.replace(/\r\n/g, "\n"));
    const bp = blasons && /PFC:\{a:"([^"]+)",b:"([^"]+)",st:"([^"]+)"\}/.exec(blasons[1]);
    const bb = blasons && /BGP:\{a:"([^"]+)",b:"([^"]+)",st:"([^"]+)"\}/.exec(blasons[1]);
    if (!bp || !bb) fail("le Paris FC et Bourg-Péronnas doivent avoir leur blason : sans lui, l'écu gris générique");
    else if (bp[1] !== "#14234b" || bp[2] !== "#ffffff") fail("le Paris FC joue EN BLEU MARINE ET BLANC : reçu " + bp[1] + " / " + bp[2]);
    else if (bb[1] !== "#006ab8" || bb[2] !== "#ffffff") fail("Bourg-Péronnas joue EN BLEU ET BLANC : reçu " + bb[1] + " / " + bb[2]);
    else ok("le Paris FC en bleu marine et blanc, Bourg-Péronnas en bleu et blanc");
    if (!/PFC:"[^"]*Paris SG en 1970/.test(script) || !/BGP:"[^"]*l'Ain/.test(script)) fail("le mot du Paris FC dit la naissance du Paris SG, celui de Bourg-Péronnas l'Ain");
    else ok("les mots des clubs racontent la naissance du Paris SG et les deux communes de l'Ain");
    // RED STAR revient avec ses métadonnées des années 90 (stade Bauer), comme Créteil en 13/14
    if (!api.metaClub("RST") || !S.d2.includes("RST")) fail("le Red Star joue la Ligue 2 2015-16");
    else ok("le Red Star de retour en deuxième division, seize ans après");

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
console.log("2) Les hommes et les distinctions de 2015-16");
try {
  const S1 = api.STARS_1516, S2 = api.STARS_D2_1516;
  // LE PARIS SG DE LAURENT BLANC GAGNE ENCORE TOUT : Di María arrivé de Manchester United le 6 août 2015, la veille du
  // coup d'envoi ; Kurzawa, lui, est à Monaco au coup d'envoi (arrivé à Paris le 27 août), donc pas à Paris.
  const psg = ["Z. Ibrahimović", "E. Cavani", "Á. Di María", "T. Silva", "D. Luiz", "M. Verratti", "B. Matuidi", "K. Trapp", "Maxwell", "S. Aurier", "Marquinhos", "A. Rabiot"].filter(n => !trouve(S1.PSG, n));
  if (psg.length) fail("le Paris SG du titre perd : " + psg.join(", "));
  else ok("le Paris SG du titre est là : Ibrahimović, Cavani, Di María, Thiago Silva, David Luiz, Verratti, Matuidi, Trapp, Maxwell, Aurier, Marquinhos, Rabiot");
  // IBRAHIMOVIĆ meilleur joueur et meilleur buteur (trente-huit buts), DEMBÉLÉ meilleur espoir, MANDANDA meilleur gardien.
  const ibra = trouve(S1.PSG, "Z. Ibrahimović"), demb = trouve(S1.REN, "O. Dembélé"), mandanda = trouve(S1.OM, "S. Mandanda");
  if (!ibra || ibra[1] !== "A" || ibra[2] !== 34 || ibra[3] < 88) fail("Zlatan Ibrahimović : meilleur joueur et meilleur buteur (trente-huit buts), 34 ans, au moins 88");
  else ok("Zlatan Ibrahimović, meilleur joueur et meilleur buteur avec trente-huit buts, noté " + ibra[3]);
  if (!demb || demb[2] !== 18 || demb[3] < 74 || demb[4] < 92) fail("Ousmane Dembélé : meilleur espoir UNFP 2016, dix-huit ans, potentiel d'au moins 92");
  else ok("Ousmane Dembélé, meilleur espoir à dix-huit ans, noté " + demb[3] + " pour un potentiel de " + demb[4]);
  if (!mandanda || mandanda[1] !== "G" || mandanda[3] < 85) fail("Steve Mandanda : meilleur gardien UNFP 2016");
  else ok("Steve Mandanda, meilleur gardien, noté " + mandanda[3]);
  // l'équipe type UNFP hors du Paris SG, et les buteurs derrière Ibrahimović
  const type = [[S1.OM, "L. Diarra"], [S1.NIC, "H. Ben Arfa"], [S1.PSG, "Á. Di María"], [S1.PSG, "S. Aurier"], [S1.PSG, "B. Matuidi"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[3] < 81);
  if (type.length) fail("équipe type UNFP sous 81 ou absente : " + type.map(t => t[1]).join(", "));
  else ok("l'équipe type UNFP : Lassana Diarra, Ben Arfa, Di María, Aurier et Matuidi à 81 et plus");
  const buteurs = [[S1.LYO, "A. Lacazette"], [S1.PSG, "E. Cavani"], [S1.OM, "M. Batshuayi"], [S1.TOU, "W. Ben Yedder"], [S1.NIC, "V. Germain"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[1] !== "A");
  if (buteurs.length) fail("les buteurs derrière Ibrahimović doivent être attaquants à leur club : " + buteurs.map(t => t[1]).join(", "));
  else ok("Lacazette (vingt et un buts), Cavani (dix-neuf), Batshuayi et Ben Yedder (dix-sept) et Germain (quatorze), attaquants de leur club");
  // EN LIGUE 2 : DIÉDHIOU meilleur joueur et meilleur buteur (Clermont, vingt et un buts), REYNET meilleur gardien (Dijon).
  const died = trouve(S2.CLE, "F. Diédhiou"), reynet = trouve(S2.DIJ, "B. Reynet"), lenglet = trouve(S2.NCY, "C. Lenglet"), sliti = trouve(S2.RST, "N. Sliti");
  if (!died || died[1] !== "A" || died[3] < 75) fail("Famara Diédhiou : meilleur joueur et meilleur buteur de Ligue 2 à Clermont");
  else ok("Famara Diédhiou, meilleur joueur et meilleur buteur de Ligue 2, noté " + died[3]);
  if (!reynet || reynet[1] !== "G" || reynet[3] < 74) fail("Baptiste Reynet : meilleur gardien de Ligue 2 à Dijon");
  else ok("Baptiste Reynet, meilleur gardien de Ligue 2, noté " + reynet[3]);
  if (!lenglet || lenglet[1] !== "D" || lenglet[4] < 86 || !sliti || sliti[3] < 73) fail("l'équipe type de Ligue 2 : Lenglet (Nancy, potentiel 86) et Sliti (Red Star)");
  else ok("Clément Lenglet (" + lenglet[3] + "/" + lenglet[4] + ") et Naïm Sliti (" + sliti[3] + "), de l'équipe type de Ligue 2");

  // LES JEUNES RATTRAPÉS À LA RÉSERVE : « IM TEAM SEIT » DATE LA MONTÉE D'UN JEUNE CHEZ LES PROS, L'HISTORIQUE LE MET CHEZ
  // LES JEUNES OU À LA RÉSERVE DE SON CLUB AU COUP D'ENVOI : Mbappé (moins de 19 ans de Monaco), Dembélé (réserve de
  // Rennes), Ounas (réserve de Bordeaux), Issa Diop (moins de 19 ans de Toulouse), Onguéné et Fuchs (Sochaux), Anguissa
  // (Marseille), Larsonneur (Brest : sans lui, un seul gardien).
  const reserve = [[S1, "MON", "K. Mbappé"], [S1, "REN", "O. Dembélé"], [S1, "BOR", "A. Ounas"], [S1, "TOU", "I. Diop"], [S1, "OM", "F. Anguissa"],
                   [S2, "SOC", "J. Onguéné"], [S2, "SOC", "J. Fuchs"], [S2, "BRE", "G. Larsonneur"]];
  const manq = reserve.filter(([T, id, n]) => !trouve(T[id], n));
  if (manq.length) fail("jeunes de la réserve perdus au coup d'envoi : " + manq.map(m => m[2] + " (" + m[1] + ")").join(", "));
  else ok("Mbappé, Dembélé, Ounas, Issa Diop, Anguissa, Onguéné, Fuchs et Larsonneur rattrapés à la réserve de leur club");
  const mbappe = trouve(S1.MON, "K. Mbappé"), diop = trouve(S1.TOU, "I. Diop");
  if (!mbappe || mbappe[2] !== 17 || mbappe[4] < 92) fail("Kylian Mbappé : dix-sept ans au jeu, potentiel d'au moins 92");
  else ok("Kylian Mbappé, seize ans au coup d'envoi (dix-sept au jeu), noté " + mbappe[3] + " pour un potentiel de " + mbappe[4]);
  if (!diop || diop[4] < 86) fail("Issa Diop : potentiel d'au moins 86");
  else ok("Issa Diop, dix-huit ans, noté " + diop[3] + " pour un potentiel de " + diop[4]);

  // ET LES ARRIVÉES DE FIN D'ÉTÉ OU D'HIVER, QUI NE SONT PAS AU COUP D'ENVOI : au Paris SG, Kurzawa (27 août) ; à Lyon,
  // Valbuena (11 août), Yanga-Mbiwa et Darder ; à Monaco, Coentrão ; à Nice, Ricardo Pereira et Wallyson ; à Marseille,
  // Cabella, Isla, Rolando et Lucas Silva ; à Nantes, Sabaly ; en Ligue 2, Pedretti (Nancy, le 1er août, le lendemain du
  // coup d'envoi de la Ligue 2) et Gimbert (Le Havre).
  const tard = [[S1, "PSG", "L. Kurzawa"], [S1, "LYO", "M. Valbuena"], [S1, "LYO", "M. Yanga-Mbiwa"], [S1, "LYO", "S. Darder"], [S1, "MON", "F. Coentrão"],
                [S1, "NIC", "R. Pereira"], [S1, "NIC", "Wallyson"], [S1, "OM", "R. Cabella"], [S1, "OM", "M. Isla"], [S1, "OM", "Rolando"],
                [S1, "OM", "L. Silva"], [S1, "NAN", "Y. Sabaly"], [S2, "NCY", "B. Pedretti"], [S2, "LEH", "G. Gimbert"]];
  const intrus = tard.filter(([T, id, n]) => trouve(T[id], n));
  if (intrus.length) fail("arrivés après le coup d'envoi et pourtant au club : " + intrus.map(t => t[2] + " (" + t[1] + ")").join(", "));
  else ok("Kurzawa, Valbuena, Yanga-Mbiwa, Darder, Coentrão, Ricardo Pereira, Wallyson, Cabella, Isla, Rolando, Lucas Silva, Sabaly, Pedretti et Gimbert ne sont pas dans leur club d'arrivée");
  // AU CLUB DU COUP D'ENVOI : Thauvin à Marseille (vendu à Newcastle le 19 août), Martial à Monaco (parti le 1er septembre),
  // Le Bihan au Havre (parti à Nice le 31 août).
  if (!trouve(S1.OM, "F. Thauvin") || !trouve(S1.MON, "A. Martial") || !trouve(S2.LEH, "M. Le Bihan")) fail("Thauvin est à Marseille, Martial à Monaco et Le Bihan au Havre au coup d'envoi");
  else ok("Thauvin à Marseille, Martial à Monaco et Le Bihan au Havre, leurs clubs du coup d'envoi");
  // FABINHO EST À MONACO sous « Fabinho Tavares » (décision de l'auteur du 18/12/2026) ; RAFAEL, arrivé de Manchester United
  // à Lyon en juillet 2015, prend « Rafael da Silva » (« Rafael » est à d'autres hommes du jeu, règle du 18/12/2026).
  const fab = trouve(S1.MON, "Fabinho Tavares"), raf = trouve(S1.LYO, "Rafael da Silva");
  if (!fab || fab[2] !== 22) fail("Fabinho Tavares, vingt-deux ans, doit être à Monaco");
  else if (!raf || raf[1] !== "D") fail("Rafael da Silva, arrière droit, doit être à Lyon");
  else ok("Fabinho Tavares à Monaco et Rafael da Silva à Lyon");
  if (trouve(S1.MON, "Fabinho") || trouve(S1.LYO, "Rafael")) fail("« Fabinho » et « Rafael » restent à d'autres hommes");

  // LES VÉTÉRANS : vingt-neuf hommes de trente-cinq ans et plus, dont Carlos Barbosa à 39 ans (Évian), Hilton, Nivet et
  // Lesage à 38.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 29 || !vets.includes("C. Barbosa") || !vets.includes("Hilton") || !vets.includes("B. Nivet") || !vets.includes("J.-M. Lesage"))
    fail("15/16 compte vingt-neuf hommes de 35 ans et plus (Barbosa, Hilton, Nivet, Lesage…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("vingt-neuf hommes de trente-cinq ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1516) for (const t of api.STARS_1516[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1516) for (const t of api.STARS_D2_1516[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 15/16 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 15/16");
  // LA GRAPHIE DU JEU GAGNE : prénoms à trait d'union, mononymes, et les hommes forcés par _graphie
  // (« M. Diallo », Mustapha, à Guingamp ; « A. Camara », Abdoul, à Angers ; « A. Diallo », Abdoulaye, gardien de Rennes).
  const GRAPHIES = [["BAS", "J.-L. Leca"], ["GUI", "M. Diallo"], ["OM", "Benjamin Mendy"], ["LIL", "Djibril Sidibé"], ["REN", "A. Diallo"],
                    ["MON", "Fabinho Tavares"], ["LOR", "Raphaël Guerreiro"], ["ANG", "A. Camara"], ["PSG", "D. Luiz"], ["PSG", "L. Moura"]];
  const GRAPHIES_D2 = [["ACA", "C. Gonçalves"], ["CRE", "J.-M. Lesage"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1516[id], n)).concat(GRAPHIES_D2.filter(([id, n]) => !trouve(api.STARS_D2_1516[id], n)));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : J.-L. Leca, M. Diallo (Mustapha), A. Camara (Abdoul), A. Diallo (Abdoulaye), C. Gonçalves (Claude), J.-M. Lesage…");
  const DOUBLES = ["Mustapha Diallo", "Abdoul Camara", "Abdoulaye Diallo", "Claude Gonçalves", "J. Leca", "J. Lesage", "D. Sidibé", "Fabinho", "David Luiz", "Lucas Moura"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route");
  // LES VRAIS HOMONYMES : Antoine Conte (Reims) n'est pas Antonio ; Habib Diallo (Metz), Ferland Mendy et Samba Camara
  // (Le Havre) ne sont pas les « H. Diallo », « F. Mendy » et « S. Camara » des années 2000 ; et le Red Star aligne DEUX
  // Pierrick Cros, un défenseur né en 1992 (retenu, nom entier) et un gardien né en 1991 (le « P. Cros » de Sochaux).
  const entiers = [[api.STARS_1516, "REI", "Antoine Conte"], [api.STARS_D2_1516, "MET", "Habib Diallo"], [api.STARS_D2_1516, "LEH", "Ferland Mendy"],
                   [api.STARS_D2_1516, "LEH", "Samba Camara"], [api.STARS_D2_1516, "RST", "Pierrick Cros"]].filter(([T, id, n]) => !trouve(T[id], n));
  if (entiers.length) fail("homonymes qui doivent porter leur nom entier : " + entiers.map(e => e[2]).join(", "));
  else ok("Antoine Conte, Habib Diallo, Ferland Mendy, Samba Camara et Pierrick Cros (le défenseur du Red Star) portent leur nom entier");
  const cros = trouve(api.STARS_D2_1516.RST, "Pierrick Cros");
  if (cros && cros[1] !== "D") fail("le Pierrick Cros retenu au Red Star est le défenseur");

  // réconciliation France ↔ Europe, et le recruteur de l'été 2015 disjoint des effectifs employés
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
  if (coll.length) fail("vivier 15/16 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2015 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2015 : chaque homme à son club de la fin du mercato, au 1er septembre 2015
  const V = api.VIVIER_SAISON[2015] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2015 est maigre : " + V.length + " noms");
  else if (club("K. De Bruyne") !== "Manchester City" || club("R. Sterling") !== "Manchester City" || club("B. Schweinsteiger") !== "Manchester Utd" || club("R. Firmino") !== "Liverpool" || club("D. Payet") !== "West Ham" || club("N. Kanté") !== "Leicester City" || club("P. Dybala") !== "Juventus")
    fail("l'été 2015 : De Bruyne et Sterling à City, Schweinsteiger à United, Firmino à Liverpool, Payet à West Ham, Kanté à Leicester, Dybala à la Juventus");
  else ok("la liste de l'été 2015 compte " + V.length + " noms, chacun à son club de la fin du mercato (De Bruyne et Sterling à City, Schweinsteiger à United, Firmino à Liverpool, Payet à West Ham, Kanté à Leicester, Dybala à la Juventus)");
  const partis = ["Á. Di María", "L. Kurzawa", "F. Thauvin", "A. Martial", "M. Valbuena", "L. Sané", "M. Kovacic"].filter(n => club(n));
  if (partis.length) fail("en France au coup d'envoi, ou nom porté par un autre homme du jeu : " + partis.join(", "));
  else ok("Di María, Kurzawa, Thauvin, Martial et Valbuena, en France en 2015-16, ne sont pas à la liste de l'été ; Leroy Sané et Kovačić non plus (leur nom est à un autre homme)");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2015 joue en France en 2015-16");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, EURO 2016 à la première intersaison, été 2017 muet, MONDIAL 2018 à la troisième, sièges européens");
try {
  api.nouvellePartie("PSG", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2015 || api.anneeJeu() !== 2015) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2015, saison 2015-16");
  const etes = [];
  for (let s = 0; s < 3; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (!/ÉTÉ 2016/.test(etes[0]) || !/Portugal/.test(etes[0])) fail("l'Euro 2016 en France tombe à la PREMIÈRE intersaison — reçu « " + etes[0].slice(0, 140) + " »");
  else ok("l'EURO 2016 en France, gagné par le Portugal, tombe à la PREMIÈRE intersaison");
  if (/ÉTÉ 20\d\d/.test(etes[1])) fail("l'été 2017 ne porte aucun tournoi — reçu « " + etes[1].slice(0, 140) + " »");
  else ok("l'été 2017 est MUET");
  if (!/ÉTÉ 2018/.test(etes[2]) || !/LA FRANCE CHAMPIONNE/.test(etes[2])) fail("le Mondial 2018, gagné par la France, tombe à la TROISIÈME intersaison — reçu « " + etes[2].slice(0, 160) + " »");
  else ok("le MONDIAL 2018, gagné par la France, tombe à la TROISIÈME intersaison");
  if (/LA FRANCE CHAMPIONNE/.test(etes[0])) fail("l'été 2016 n'est pas un triomphe français (finale perdue contre le Portugal)");
  else ok("l'été 2016 ne se lit pas comme un triomphe français");

  // L'Europe 2015-16 se gagne sur le classement 2014-15 : le PARIS SG (champion) et LYON en phase de groupes, MONACO (3e)
  // au troisième tour préliminaire ; en Ligue Europa, MARSEILLE (4e), SAINT-ÉTIENNE (5e) et BORDEAUX (6e, place du
  // vainqueur des deux coupes, le Paris SG, déjà en C1). Montpellier, septième, part sans Europe.
  const attendu = { PSG: "C1", LYO: "C1", MON: "C1", OM: "C3", STE: "C3", BOR: "C3", MTP: null, NIC: null, NCY: null, PFC: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : le Paris SG, Lyon et Monaco en C1 ; Marseille, Saint-Étienne et Bordeaux en Ligue Europa ; Montpellier sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2015-16 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 15/16 ===== */
console.log("5) Carrière multi-saisons depuis 15/16 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["PSG", "TRO", "NCY", "PFC"];  // le champion, le dernier, le champion de L2, le club neuf (dernier de L2)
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
  } catch (e) { fail("exception carrière 15/16 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 15/16 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 15/16 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 15/16 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 15/16 : TOUT EST VERT" : "\n❌ HARNAIS 15/16 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
