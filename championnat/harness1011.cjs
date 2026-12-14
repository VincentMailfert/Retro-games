/* Harnais de validation — SAISON DE DÉPART 2010-11 (FRA 2010-11, tâche planifiée du 14/12/2026, v3.64)
   La première saison française de la suite « après 2010 », et la PREMIÈRE saison française passée par les
   outils de relevé (releves/FRA-2010-11, releves/outils/assemble.cjs) au lieu d'un relevé à la main.
   Vérifie : intégrité du registre SAISONS, le club neuf (Évian Thonon Gaillard), les hommes et les
   distinctions de l'année, les pièges du coup d'envoi, les graphies du jeu, les doublons, l'année de base,
   les étés internationaux (2011 muet, Euro 2012, Mondial 2014), les sièges européens, et une carrière
   multi-saisons depuis 10/11 (calibrage, vieillissement).
   Usage : node harness1011.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1011,STARS_D2_1011,D1_1011,D2_1011,STARS_0910,STARS_D2_0910,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2010-11";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, club neuf, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2010) fail("2010-11 doit être une saison française de 2010 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Le réveil des Dogues") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous)) fail("le sous-titre ne porte aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("10/11 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("10/11 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");

    // LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA NEUVIÈME FOIS DE SUITE : vingt et vingt, aucun écarté.
    // Listes rangées au VRAI classement final (le relevé les donne dans cet ordre), vérifiées par égalité.
    const REELS_D1 = ["LIL", "OM", "LYO", "PSG", "SOC", "REN", "BOR", "TOU", "AJA", "STE",
                      "LOR", "VAN", "NCY", "MTP", "CAE", "BRE", "NIC", "MON", "LEN", "ARL"];
    const REELS_D2 = ["ETG", "ACA", "DIJ", "LMN", "SED", "ANG", "CLE", "BLG", "LEH", "REI",
                      "IST", "TRS", "NAN", "CHA", "LAV", "TRO", "MET", "VNS", "NIM", "GRE"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 10/11 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2010-11, dans l'ordre du classement final (Caen, Brest et Arles-Avignon promus)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 10/11 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2010-11 (Le Mans, Boulogne et Grenoble descendus ; Évian, Reims et Troyes montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2010-11 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2010-11 (Lille champion, Évian champion de L2)");

    // ÉVIAN THONON GAILLARD, LE SEUL CLUB NEUF : trois clubs fondus en un, monté du National en 2010, et
    // EXILÉ À ANNECY parce que le stade Joseph-Moynat de Thonon n'est pas aux normes (l'UEFA a refusé
    // Genève le 8 juin 2010). Rose et blanc depuis 2009, couleurs vérifiées sur la Wikipédia française.
    const etg = api.metaClub("ETG");
    if (!etg) fail("Évian Thonon Gaillard (ETG) doit être au registre des clubs");
    else if (!S.d2.includes("ETG")) fail("Évian Thonon Gaillard joue la Ligue 2 en 2010-11");
    else if (etg.stade !== "Parc des Sports d'Annecy" || etg.cap !== 15660) fail("Évian joue au Parc des Sports d'Annecy, 15 660 places : reçu " + etg.stade + ", " + etg.cap);
    else if (etg.stade === (api.metaClub("ARL") || {}).stade) fail("le stade d'Évian ne doit pas porter le même nom que celui d'Arles-Avignon");
    else ok("Évian Thonon Gaillard au registre, au Parc des Sports d'Annecy (15 660 places), distinct du Parc des Sports d'Avignon");
    const blasons = /const BLASONS=\{([\s\S]*?)\n\};/.exec(script);
    const be = blasons && /ETG:\{a:"([^"]+)",b:"([^"]+)",st:"([^"]+)"\}/.exec(blasons[1]);
    if (!be) fail("Évian doit avoir son blason : sans lui, l'écu gris générique");
    else if (be[1] !== "#e75480" || be[2] !== "#ffffff") fail("Évian joue en ROSE ET BLANC depuis 2009 : reçu " + be[1] + " / " + be[2]);
    else ok("Évian en rose et blanc, les couleurs de l'eau minérale depuis 2009");
    if (!/ETG:"[^"]*Annecy/.test(script)) fail("le mot d'Évian dit son exil à Annecy");
    else ok("le mot du club raconte l'exil à Annecy");

    // effectifs : 20 par club en L1, 18 en L2, postes, âges, notes
    let pb = [];
    for (const id of tous) {
      const L = (S.d1.includes(id) ? S.starsD1 : S.starsD2)[id];
      const attendu = S.d1.includes(id) ? 20 : 18;
      if (!L || L.length !== attendu) { pb.push(id + " : " + (L ? L.length : 0) + " joueurs (attendu " + attendu + ")"); continue; }
      for (const t of L) {
        if (!["G", "D", "M", "A"].includes(t[1])) pb.push(id + " poste invalide " + t[0]);
        if (!(t[2] >= 15 && t[2] <= 38)) pb.push(id + " âge hors bornes " + t[0] + " " + t[2]);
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
console.log("2) Les hommes et les distinctions de 2010-11");
try {
  const S1 = api.STARS_1011, S2 = api.STARS_D2_1011;
  // LILLE, TROISIÈME TITRE ET PREMIER DEPUIS 1954, AVEC LE DOUBLÉ : Eden Hazard meilleur joueur (trophée
  // UNFP) à vingt ans (dix-neuf à la convention du jeu, « 2010 − naissance »), Moussa Sow meilleur buteur
  // avec vingt-cinq buts (le calcul seul le laissait à 68 : aucune ancre ne le connaissait à ce niveau).
  const hazard = trouve(S1.LIL, "E. Hazard"), sow = trouve(S1.LIL, "M. Sow");
  if (!hazard || hazard[2] !== 19 || hazard[3] < 83 || hazard[4] < 92) fail("Eden Hazard : meilleur joueur du championnat, 19 ans au jeu, au moins 83");
  else ok("Eden Hazard, meilleur joueur du championnat, noté " + hazard[3] + " pour un potentiel de " + hazard[4]);
  if (!sow || sow[1] !== "A" || sow[3] < 80) fail("Moussa Sow : meilleur buteur de Ligue 1 avec vingt-cinq buts, il ne peut pas rester à 68");
  else ok("Moussa Sow, vingt-cinq buts, noté " + sow[3] + " — le calcul seul le laissait à 68");
  const lilleBande = ["Gervinho", "Y. Cabaye", "A. Rami", "M. Landreau", "R. Mavuba", "M. Debuchy", "L. Obraniak", "A. Chedjou", "F. Balmont"];
  const absLil = lilleBande.filter(n => !trouve(S1.LIL, n));
  if (absLil.length) fail("le Lille du doublé perd : " + absLil.join(", "));
  else ok("le Lille du doublé est là : Landreau, Debuchy, Rami, Chedjou, Mavuba, Cabaye, Balmont, Obraniak, Gervinho");
  // MANDANDA meilleur gardien, SAKHO meilleur espoir (capitaine du Paris SG à vingt ans)
  const mand = trouve(S1.OM, "S. Mandanda"), sakho = trouve(S1.PSG, "M. Sakho");
  if (!mand || mand[1] !== "G" || mand[3] < 83) fail("Steve Mandanda : meilleur gardien UNFP 2011");
  else ok("Steve Mandanda, meilleur gardien, noté " + mand[3]);
  if (!sakho || sakho[2] !== 20 || sakho[3] < 78 || sakho[4] < 88) fail("Mamadou Sakho : meilleur espoir UNFP 2011, vingt ans");
  else ok("Mamadou Sakho, meilleur espoir à vingt ans, noté " + sakho[3] + " pour un potentiel de " + sakho[4]);
  // EN LIGUE 2 : SEBASTIÁN RIBAS meilleur joueur ET meilleur buteur (vingt-trois buts à Dijon) — le
  // quatrième doublé individuel du chantier après Pauleta, Benzema et Giroud ; BENOÎT COSTIL meilleur gardien.
  const ribas = trouve(S2.DIJ, "S. Ribas"), costil = trouve(S2.SED, "B. Costil");
  if (!ribas || ribas[3] < 75) fail("Sebastián Ribas : meilleur joueur et meilleur buteur de Ligue 2 (vingt-trois buts)");
  else ok("Sebastián Ribas, meilleur joueur et meilleur buteur de Ligue 2, noté " + ribas[3]);
  if (!costil || costil[1] !== "G" || costil[3] < 72) fail("Benoît Costil : meilleur gardien de Ligue 2 à Sedan");
  else ok("Benoît Costil, meilleur gardien de Ligue 2, noté " + costil[3]);

  // LES PÉPITES FORCÉES, chacune vérifiée à l'historique de transferts (au club, ou à sa réserve, au
  // coup d'envoi) : le tri aux minutes les écartait.
  const forces = { LYO: "C. Grenier", MON: "L. Kurzawa", LEN: "G. Kondogbia" }, forcesD2 = { NAN: "J. Veretout", GRE: "F. Thauvin" };
  const perdus = Object.entries(forces).filter(([id, n]) => !trouve(S1[id], n)).concat(Object.entries(forcesD2).filter(([id, n]) => !trouve(S2[id], n)));
  if (perdus.length) fail("pépites forcées absentes : " + perdus.map(p => p[1] + " (" + p[0] + ")").join(", "));
  else ok("pépites forcées présentes : Grenier, Kurzawa, Kondogbia, Veretout et Thauvin");
  // RAPHAËL VARANE, DIX-SEPT ANS ET 2 066 MINUTES À LENS, passe au temps de jeu tout seul ; parti au
  // Real Madrid l'été suivant, il porte le plus haut potentiel du plateau avec Hazard.
  const varane = trouve(S1.LEN, "R. Varane");
  if (!varane || varane[2] !== 17 || varane[4] < 92) fail("Raphaël Varane : dix-sept ans à Lens, 2 066 minutes, et le Real Madrid l'été suivant");
  else ok("Raphaël Varane, dix-sept ans à Lens, noté " + varane[3] + " pour un potentiel de " + varane[4]);

  // LE PIÈGE DU JOUR : « IM TEAM SEIT » DATE LA MONTÉE D'UN JEUNE CHEZ LES PROS, PAS SON ARRIVÉE. Haïdara
  // (Nancy, janvier), M'Baye Niang (Caen, mars), Djibril Sidibé (Troyes, février) et Ben Yedder (Toulouse,
  // octobre) passaient pour « arrivés en cours de saison » ; l'historique les met à la réserve de leur club
  // au coup d'envoi. Nemanja Pejcinovic, lui, était à Nice depuis le 16 juillet 2010 : 3 463 minutes.
  const reserve = [[S1, "NCY", "M. Haïdara"], [S1, "CAE", "M'Baye Niang"], [S2, "TRO", "Djibril Sidibé"], [S1, "TOU", "W. Ben Yedder"], [S1, "NIC", "N. Pejcinovic"]];
  const manq = reserve.filter(([T, id, n]) => !trouve(T[id], n));
  if (manq.length) fail("jeunes de la réserve perdus au coup d'envoi : " + manq.map(m => m[2] + " (" + m[1] + ")").join(", "));
  else ok("Haïdara, M'Baye Niang, Djibril Sidibé et Ben Yedder rattrapés à la réserve de leur club, Pejcinovic à Nice depuis juillet");
  const niang = trouve(S1.CAE, "M'Baye Niang");
  if (!niang || niang[2] !== 16) fail("M'Baye Niang a seize ans à Caen (né en 1994), le plus jeune du plateau");
  else ok("M'Baye Niang, SEIZE ANS à Caen, le plus jeune du plateau — en toutes lettres, « M. Niang » est à Mamadou");

  // ET LES ARRIVÉES DE FIN D'ÉTÉ, QUI NE SONT PAS AU COUP D'ENVOI : Gourcuff (Lyon, 25 août, il était à
  // Bordeaux et n'y joue que 172 minutes), Rémy et Gignac (Marseille, 19 et 20 août), Rozehnal (Lille,
  // prêté le 31 août). Aucun d'eux ne peut être dans son club d'arrivée.
  const tard = [["LYO", "Y. Gourcuff"], ["OM", "L. Rémy"], ["OM", "A.-P. Gignac"], ["LIL", "D. Rozehnal"]];
  const intrus = tard.filter(([id, n]) => trouve(S1[id], n));
  if (intrus.length) fail("arrivés après le coup d'envoi et pourtant au club : " + intrus.map(t => t[1] + " (" + t[0] + ")").join(", "));
  else ok("Gourcuff, Rémy, Gignac et Rozehnal, arrivés après le coup d'envoi, ne sont pas dans leur club d'arrivée");
  if (!trouve(S1.NIC, "L. Rémy")) fail("Loïc Rémy est à Nice au coup d'envoi (180 minutes avant Marseille)");
  else ok("Loïc Rémy est à Nice au coup d'envoi, ses 180 minutes avant le Vélodrome");

  // LES VÉTÉRANS : dix hommes de trente-six ans et plus, dont Grégory Coupet et Stéphane Cassard à 38.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 36) vets.push(t[0]);
  if (vets.length !== 10 || !vets.includes("G. Coupet") || !vets.includes("C. Makélélé") || !vets.includes("S. Cassard"))
    fail("10/11 compte dix vétérans de 36 ans et plus (Coupet, Makélélé, Cassard…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("dix vétérans de trente-six ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1011) for (const t of api.STARS_1011[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1011) for (const t of api.STARS_D2_1011[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 10/11 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 10/11");
  // LA GRAPHIE DU JEU GAGNE, et les prénoms à trait d'union en sont le cas neuf : le jeu écrit
  // « P.-E. Aubameyang », « J.-P. Mignot », « J.-J. Pierre » depuis des années, et l'outil d'assemblage a
  // appris cette forme (elle ne sert que si le jeu la donne déjà au même homme).
  const GRAPHIES = [["MON", "P.-E. Aubameyang"], ["AJA", "J.-P. Mignot"], ["VAN", "J.-L. Leca"], ["MON", "J.-J. Gosso"],
                    ["PSG", "J.-E. Maurice"], ["REN", "J.-A. Kana-Biyik"], ["LIL", "P.-A. Frau"], ["ARL", "J.-A. Fanchone"],
                    ["MON", "C.-y. Park"], ["LYO", "Cristiano"], ["LEN", "Eduardo Ribeiro"], ["MON", "Adriano"],
                    ["AJA", "A. Traoré"], ["REN", "A. Camara"], ["REN", "Yann M'Vila"], ["OM", "Benoît Cheyrou"]];
  const GRAPHIES_D2 = [["ACA", "J.-B. Pierazzi"], ["ACA", "J.-F. Rivière"], ["DIJ", "J.-D. Padovani"], ["NAN", "J.-J. Pierre"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1011[id], n)).concat(GRAPHIES_D2.filter(([id, n]) => !trouve(api.STARS_D2_1011[id], n)));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : P.-E. Aubameyang, J.-P. Mignot, C.-y. Park, Cristiano, Eduardo Ribeiro, Adriano, A. Traoré (Alain), A. Camara (Abdoul)…");
  const DOUBLES = ["Pierre-Emerick Aubameyang", "P. Aubameyang", "Jean-Pascal Mignot", "J. Mignot", "Alain Traoré", "Abdoul Camara", "Cris", "Eduardo", "C. Park"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route");
  // les noms courts d'autres hommes restent à leurs porteurs
  const CEDENT = [["M. Niang", "OM"], ["D. Sidibé", null], ["A. Touré", null], ["Y. Lee", null]];
  const vol = CEDENT.filter(([n, club]) => club ? !trouve(api.STARS_1011[club], n) : compte[n]);
  if (vol.length) fail("nom court mal attribué : " + vol.map(v => v[0]).join(", "));
  else ok("« M. Niang » reste à Mamadou (OM) ; « D. Sidibé », « A. Touré » et « Y. Lee » ne sont repris par personne");

  // réconciliation France ↔ Europe, et le recruteur de l'été 2010 disjoint des effectifs employés
  api.nouvellePartie("LIL", KEY);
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
  if (coll.length) fail("vivier 10/11 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2010 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2010 (exigée depuis MOD-A) : chaque homme à son club de la fin du mercato
  const V = api.VIVIER_SAISON[2010] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2010 est maigre : " + V.length + " noms");
  else if (club("L. Koscielny") !== "Arsenal" || club("T. Henry") !== "New York Red Bulls" || club("D. Villa") !== "FC Barcelone" || club("M. Özil") !== "Real Madrid")
    fail("l'été 2010 : Koscielny à Arsenal, Henry à New York, Villa au Barça, Özil au Real");
  else ok("la liste de l'été 2010 compte " + V.length + " noms, chacun à son club de la fin du mercato (Koscielny à Arsenal, Henry à New York, Villa au Barça)");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2010 joue en France en 2010-11");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, été 2011 MUET, EURO 2012 à la deuxième intersaison, MONDIAL 2014 à la quatrième, sièges européens");
try {
  api.nouvellePartie("LIL", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2010 || api.anneeJeu() !== 2010) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2010, saison 2010-11");
  const etes = [];
  for (let s = 0; s < 4; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (/ÉTÉ 20\d\d/.test(etes[0])) fail("l'été 2011 ne porte aucun tournoi : la première intersaison reste muette — reçu « " + etes[0].slice(0, 140) + " »");
  else ok("l'été 2011 est MUET, comme partout dans le jeu");
  if (!/Pologne/i.test(etes[1])) fail("l'Euro 2012 tombe à la DEUXIÈME intersaison — reçu « " + etes[1].slice(0, 140) + " »");
  else ok("l'EURO 2012 tombe à la DEUXIÈME intersaison");
  if (!/Br[ée]sil/i.test(etes[3])) fail("le Mondial 2014 tombe à la QUATRIÈME intersaison (écrit par MOD-A) — reçu « " + etes[3].slice(0, 140) + " »");
  else ok("le MONDIAL 2014 au Brésil tombe à la QUATRIÈME intersaison, écrit par MOD-A");
  if (etes.some(e => /LA FRANCE/.test(e))) fail("aucun de ces étés n'est un triomphe français");
  else ok("aucun de ces étés ne se lit comme un triomphe français");

  // L'Europe 2010-11 se gagne sur le classement 2009-10 : MARSEILLE (champion) et LYON en phase de
  // groupes, AUXERRE (3e) au barrage, qu'il passe contre le Zénith ; en Ligue Europa, LILLE (4e),
  // MONTPELLIER (5e) et le PARIS SG, vainqueur de la Coupe de France 2010. Le Lille champion de
  // 2010-11 joue donc la Ligue Europa, et Bordeaux, sixième en 2009-10, part sans Europe.
  const attendu = { OM: "C1", LYO: "C1", AJA: "C1", LIL: "C3", MTP: "C3", PSG: "C3", BOR: null, SOC: null, REN: null, TOU: null, ETG: null, NAN: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : Marseille, Lyon et Auxerre en C1 ; Lille, Montpellier et le Paris SG en Ligue Europa ; Bordeaux sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2010-11 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 10/11 ===== */
console.log("5) Carrière multi-saisons depuis 10/11 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["LIL", "ARL", "ETG", "GRE"];  // le champion, le dernier, le club neuf, le dernier de L2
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
  } catch (e) { fail("exception carrière 10/11 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 10/11 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 10/11 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 10/11 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 10/11 : TOUT EST VERT" : "\n❌ HARNAIS 10/11 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
