/* Harnais de validation — SAISON DE DÉPART 2016-17 (FRA 2016-17, tâche planifiée du 21/12/2026, v3.79)
   La septième saison française de la suite « après 2010 », relevée (releves/FRA-2016-17) et assemblée
   (releves/outils/assemble.cjs) par les mêmes outils que 2010-11 à 2015-16. Le Monaco de Leonardo Jardim met fin au règne
   parisien avec Mbappé, Falcao, Bernardo Silva, Lemar, Fabinho et Mendy ; Cavani marque trente-cinq buts pour le Paris SG.
   Vérifie : intégrité du registre SAISONS (aucun club neuf ; Strasbourg et Amiens montent en fin de saison), les hommes
   et les distinctions de l'année, les jeunes rattrapés à la réserve (Duverne, Amian, Alakouch, Guendouzi, Konaté…), les
   arrivées de fin d'été et d'hiver (Balotelli, Belhanda, Dante, Payet, Evra, Depay, Draxler, Niane…), les graphies du
   jeu, les homonymes, la liste du recruteur de l'été 2016, l'année de base, les étés internationaux (2017 muet, Mondial
   2018 gagné par la France à la deuxième intersaison, 2019 muet), les sièges européens, et une carrière multi-saisons
   depuis 16/17.
   Usage : node harness1617.cjs                                                                         */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,metaClub,CIBLE,SAISONS,CLASSEMENT_REEL,VIVIER_SAISON,STARS_1617,STARS_D2_1617,D1_1617,D2_1617,STARS_1516,STARS_D2_1516,STARS_EUROPE,STARS_EUROPE_C2,STARS_EUROPE_C3,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const KEY = "2016-17";
const trouve = (L, nom) => (L || []).find(t => t[0] === nom);

/* ===== 1) Intégrité du registre SAISONS ===== */
console.log("1) Registre SAISONS : composition, clubs, effectifs");
try {
  const S = api.SAISONS[KEY];
  if (!S) fail("saison " + KEY + " absente du registre");
  else {
    if (S.pays !== "FR" || S.an !== 2016) fail("2016-17 doit être une saison française de 2016 (pays " + S.pays + ", an " + S.an + ")");
    if (S.nom !== "Le Monaco de Mbappé") fail("nom de la saison : « " + S.nom + " »");
    if (/—/.test(S.sous)) fail("le sous-titre ne porte aucun tiret long");
    const tous = S.d1.concat(S.d2), setIds = new Set(tous);
    const metaManquante = tous.filter(id => !api.metaClub(id));
    if (S.d1.length !== 20 || S.d2.length !== 20 || setIds.size !== 40 || metaManquante.length)
      fail("16/17 = " + S.d1.length + " L1 + " + S.d2.length + " L2, " + setIds.size + " uniques, métadonnées manquantes : " + (metaManquante.join(",") || "aucune"));
    else ok("16/17 = 20 L1 + 20 L2, 40 clubs uniques, toutes métadonnées résolues");

    // LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA QUINZIÈME FOIS DE SUITE : vingt et vingt, aucun écarté, aucun club neuf.
    // Listes rangées au VRAI classement final (Wikipédia anglaise, modèle « 2016–17 Ligue 1 table » et « 2016–17 Ligue 2 ») ;
    // Orléans, dix-huitième, part avec quatre points de moins (DNCG, 1er mars 2017) et se maintient en barrage.
    const REELS_D1 = ["MON", "PSG", "NIC", "LYO", "OM", "BOR", "NAN", "STE", "REN", "GUI",
                      "LIL", "ANG", "TOU", "MET", "MTP", "DIJ", "CAE", "LOR", "NCY", "BAS"];
    const REELS_D2 = ["STR", "AMI", "TRO", "LEN", "BRE", "NIM", "REI", "LEH", "GFC", "NIO",
                      "ACA", "CLE", "SOC", "VAN", "BGP", "TRS", "AJA", "ORL", "RST", "LAV"];
    if (S.d1.join() !== REELS_D1.join()) fail("L1 16/17 : " + S.d1.join(","));
    else ok("les vingt clubs de la vraie Ligue 1 2016-17, dans l'ordre du classement final (Nancy, Dijon et Metz promus ; Monaco champion)");
    if (S.d2.join() !== REELS_D2.join()) fail("L2 16/17 : " + S.d2.join(","));
    else ok("les vingt clubs de la vraie Ligue 2 2016-17 (Reims, le Gazélec Ajaccio et Troyes descendus ; Strasbourg, Amiens et Orléans montés du National)");
    const R = api.CLASSEMENT_REEL[KEY];
    if (!R || R.d1 !== REELS_D1.join(" ") || R.d2 !== REELS_D2.join(" ")) fail("CLASSEMENT_REEL 2016-17 absent ou faux");
    else ok("CLASSEMENT_REEL connaît le vrai classement final 2016-17 (Monaco champion, Strasbourg champion de L2)");
    // STRASBOURG ET AMIENS sont au registre depuis les années 90 : aucun club neuf ; Amiens joue à la Licorne depuis 1999.
    if (!api.metaClub("STR") || !api.metaClub("AMI")) fail("Strasbourg (STR) et Amiens (AMI) doivent être au registre des clubs");
    else ok("Strasbourg et Amiens, au registre depuis les années 90, sans club neuf");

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
console.log("2) Les hommes et les distinctions de 2016-17");
try {
  const S1 = api.STARS_1617, S2 = api.STARS_D2_1617;
  // LE MONACO DE LEONARDO JARDIM, champion avec quatre-vingt-quinze points et cent sept buts. BAKAYOKO, que la page
  // d'effectif date de 2019 (retour de prêt), est à Monaco au coup d'envoi d'après l'historique.
  const mon = ["D. Subasic", "K. Glik", "Jemerson", "Benjamin Mendy", "Djibril Sidibé", "Fabinho Tavares", "B. Silva", "T. Lemar",
               "T. Bakayoko", "J. Moutinho", "R. Falcao", "K. Mbappé", "V. Germain"].filter(n => !trouve(S1.MON, n));
  if (mon.length) fail("le Monaco du titre perd : " + mon.join(", "));
  else ok("le Monaco du titre est là : Subašić, Glik, Jemerson, Mendy, Sidibé, Fabinho, Bernardo Silva, Lemar, Bakayoko, Moutinho, Falcao, Mbappé, Germain");
  // CAVANI meilleur joueur et meilleur buteur (trente-cinq buts), MBAPPÉ meilleur espoir, SUBAŠIĆ meilleur gardien.
  const cav = trouve(S1.PSG, "E. Cavani"), mb = trouve(S1.MON, "K. Mbappé"), sub = trouve(S1.MON, "D. Subasic");
  if (!cav || cav[1] !== "A" || cav[2] !== 29 || cav[3] < 88) fail("Edinson Cavani : meilleur joueur et meilleur buteur (trente-cinq buts), 29 ans, au moins 88");
  else ok("Edinson Cavani, meilleur joueur et meilleur buteur avec trente-cinq buts, noté " + cav[3]);
  if (!mb || mb[2] !== 18 || mb[3] < 77 || mb[4] < 92) fail("Kylian Mbappé : meilleur espoir UNFP 2017, dix-huit ans au jeu, au moins 77, potentiel d'au moins 92");
  else ok("Kylian Mbappé, meilleur espoir, noté " + mb[3] + " pour un potentiel de " + mb[4]);
  if (!sub || sub[1] !== "G" || sub[3] < 82) fail("Danijel Subašić : meilleur gardien UNFP 2017");
  else ok("Danijel Subašić, meilleur gardien, noté " + sub[3]);
  const type = [[S1.MON, "Djibril Sidibé"], [S1.PSG, "T. Silva"], [S1.MON, "K. Glik"], [S1.MON, "Benjamin Mendy"], [S1.MON, "B. Silva"],
                [S1.PSG, "M. Verratti"], [S1.NIC, "J. M. Seri"], [S1.LYO, "A. Lacazette"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[3] < 80);
  if (type.length) fail("équipe type UNFP sous 80 ou absente : " + type.map(t => t[1]).join(", "));
  else ok("l'équipe type UNFP : Sidibé, Thiago Silva, Glik, Mendy, Bernardo Silva, Verratti, Seri et Lacazette à 80 et plus");
  const buteurs = [[S1.LYO, "A. Lacazette"], [S1.MON, "R. Falcao"], [S1.OM, "B. Gomis"], [S1.OM, "F. Thauvin"], [S1.CAE, "I. Santini"], [S1.MTP, "S. Mounié"]].filter(([T, n]) => !trouve(T, n) || trouve(T, n)[1] !== "A");
  if (buteurs.length) fail("les buteurs derrière Cavani doivent être attaquants à leur club : " + buteurs.map(t => t[1]).join(", "));
  else ok("Lacazette (vingt-huit buts), Falcao (vingt et un), Gomis (vingt), Thauvin et Santini (quinze), Mounié (quatorze), attaquants de leur club");
  // EN LIGUE 2 : BOSTOCK meilleur joueur (Lens), DOUCHEZ meilleur gardien (Lens), BOUTAÏB vingt buts pour le champion.
  const bos = trouve(S2.LEN, "J. Bostock"), dou = trouve(S2.LEN, "N. Douchez"), bou = trouve(S2.STR, "K. Boutaïb"), fm = trouve(S2.LEH, "Ferland Mendy");
  if (!bos || bos[1] !== "M" || bos[3] < 76) fail("John Bostock : meilleur joueur de Ligue 2 à Lens");
  else ok("John Bostock, meilleur joueur de Ligue 2, noté " + bos[3]);
  if (!dou || dou[1] !== "G" || dou[3] < 74) fail("Nicolas Douchez : meilleur gardien de Ligue 2 à Lens");
  else ok("Nicolas Douchez, meilleur gardien de Ligue 2, noté " + dou[3]);
  if (!bou || bou[1] !== "A" || bou[3] < 74 || !fm || fm[4] < 86) fail("Khalid Boutaïb (Strasbourg, vingt buts) et Ferland Mendy (Le Havre, potentiel 86)");
  else ok("Khalid Boutaïb (" + bou[3] + ") et Ferland Mendy (" + fm[3] + "/" + fm[4] + "), de l'équipe type de Ligue 2");

  // LES JEUNES RATTRAPÉS À LA RÉSERVE : l'historique les met à la réserve ou chez les jeunes de leur club au coup d'envoi.
  const reserve = [[S2, "LEN", "J. Duverne"], [S1, "TOU", "K. Amian"], [S2, "NIM", "S. Alakouch"], [S1, "LOR", "M. Guendouzi"],
                   [S2, "SOC", "I. Konaté"], [S2, "AJA", "L. Goujon"]];
  const manq = reserve.filter(([T, id, n]) => !trouve(T[id], n));
  if (manq.length) fail("jeunes de la réserve perdus au coup d'envoi : " + manq.map(m => m[2] + " (" + m[1] + ")").join(", "));
  else ok("Duverne, Amian, Alakouch, Guendouzi, Ibrahima Konaté et Goujon rattrapés à la réserve de leur club");

  // ET LES ARRIVÉES DE FIN D'ÉTÉ OU D'HIVER, QUI NE SONT PAS AU COUP D'ENVOI : à Nice, Balotelli, Belhanda et Dante ; à
  // Marseille, Payet, Evra et Sanson (janvier) ; à Lyon, Depay ; au Paris SG, Draxler ; à Saint-Étienne, Veretout ; en
  // Ligue 2, Adama Niane (Troyes, 22 août : le meilleur buteur de Ligue 2) et Cristian López (Lens, 31 août).
  const tard = [[S1, "NIC", "M. Balotelli"], [S1, "NIC", "Y. Belhanda"], [S1, "NIC", "Dante"], [S1, "OM", "D. Payet"], [S1, "OM", "P. Evra"],
                [S1, "OM", "M. Sanson"], [S1, "LYO", "M. Depay"], [S1, "PSG", "J. Draxler"], [S1, "STE", "J. Veretout"],
                [S2, "TRO", "A. Niane"], [S2, "LEN", "C. López"]];
  const intrus = tard.filter(([T, id, n]) => trouve(T[id], n));
  if (intrus.length) fail("arrivés après le coup d'envoi et pourtant au club : " + intrus.map(t => t[2] + " (" + t[1] + ")").join(", "));
  else ok("Balotelli, Belhanda, Dante, Payet, Evra, Sanson, Depay, Draxler, Veretout, Niane et Cristian López ne sont pas dans leur club d'arrivée");
  const tousNoms = new Set(); for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) tousNoms.add(t[0]);
  const ailleurs = ["M. Balotelli", "Y. Belhanda", "D. Payet", "P. Evra", "M. Depay", "J. Draxler", "A. Niane"].filter(n => tousNoms.has(n));
  if (ailleurs.length) fail("en France seulement après le coup d'envoi, ils ne sont dans aucun club : " + ailleurs.join(", "));
  // AU CLUB DU COUP D'ENVOI : Sanson à Montpellier (parti à Marseille en janvier), Bakayoko à Monaco.
  if (!trouve(S1.MTP, "M. Sanson") || !trouve(S1.MON, "T. Bakayoko")) fail("Sanson est à Montpellier et Bakayoko à Monaco au coup d'envoi");
  else ok("Sanson à Montpellier et Bakayoko à Monaco, leurs clubs du coup d'envoi");

  // LES VÉTÉRANS : vingt-huit hommes de trente-cinq ans et plus, dont De Sanctis, Hilton et Nivet à 39 ans.
  const vets = [];
  for (const T of [S1, S2]) for (const id in T) for (const t of T[id]) if (t[2] >= 35) vets.push(t[0]);
  if (vets.length !== 28 || !vets.includes("M. De Sanctis") || !vets.includes("Hilton") || !vets.includes("B. Nivet"))
    fail("16/17 compte vingt-huit hommes de 35 ans et plus (De Sanctis, Hilton, Nivet…), reçu " + vets.length + " : " + vets.join(", "));
  else ok("vingt-huit hommes de trente-cinq ans et plus : " + vets.join(", "));
} catch (e) { fail("exception hommes : " + e.stack); }

/* ===== 3) Graphies et doublons ===== */
console.log("3) Graphies du jeu, homonymes, doublons");
try {
  const compte = {};
  const ajoute = (nom, src) => { (compte[nom] = compte[nom] || []).push(src); };
  for (const id in api.STARS_1617) for (const t of api.STARS_1617[id]) ajoute(t[0], "L1:" + id);
  for (const id in api.STARS_D2_1617) for (const t of api.STARS_D2_1617[id]) ajoute(t[0], "L2:" + id);
  const dup = Object.entries(compte).filter(([n, s]) => s.length > 1);
  if (dup.length) dup.forEach(([n, s]) => fail("doublon 16/17 : « " + n + " » dans " + s.join(" + ")));
  else ok("aucun nom en double entre deux clubs en 16/17");
  const GRAPHIES = [["MON", "Fabinho Tavares"], ["LYO", "Rafael da Silva"], ["GUI", "M. Diallo"], ["MON", "Djibril Sidibé"], ["MON", "Benjamin Mendy"],
                    ["NIC", "J. M. Seri"], ["PSG", "L. Moura"], ["TOU", "I. Diop"]];
  const GRAPHIES_D2 = [["LEH", "Ferland Mendy"]];
  const ratees = GRAPHIES.filter(([id, n]) => !trouve(api.STARS_1617[id], n)).concat(GRAPHIES_D2.filter(([id, n]) => !trouve(api.STARS_D2_1617[id], n)));
  if (ratees.length) fail("graphies du jeu perdues : " + ratees.map(r => r[1] + " (" + r[0] + ")").join(", "));
  else ok("les graphies du jeu tiennent : Fabinho Tavares, Rafael da Silva, M. Diallo (Mustapha), Djibril Sidibé, Benjamin Mendy, J. M. Seri…");
  const DOUBLES = ["Mustapha Diallo", "Fabinho", "Rafael", "D. Sidibé", "B. Mendy", "J. Seri", "Lucas Moura", "Issa Diop"];
  const deux = DOUBLES.filter(n => compte[n]);
  if (deux.length) fail("un même homme sous un autre nom que celui du jeu : " + deux.join(", "));
  else ok("aucun homme du jeu ne change de nom en route");
  // LES DEUX PIERRICK CROS DU RED STAR : le gardien né en 1991 (« P. Cros », le gardien de Sochaux) et le défenseur né en
  // 1992 (nom entier), tous deux retenus cette saison ; et les vrais homonymes en nom entier.
  const crosG = trouve(api.STARS_D2_1617.RST, "P. Cros"), crosD = trouve(api.STARS_D2_1617.RST, "Pierrick Cros");
  if (!crosG || crosG[1] !== "G" || !crosD || crosD[1] !== "D") fail("le Red Star aligne les deux Pierrick Cros : « P. Cros » gardien et « Pierrick Cros » défenseur");
  else ok("les deux Pierrick Cros du Red Star : « P. Cros », gardien, et « Pierrick Cros », défenseur");
  const entiers = [[api.STARS_1617, "MON", "Abdou Diallo"], [api.STARS_1617, "MON", "Almamy Touré"], [api.STARS_D2_1617, "RST", "Formose Mendy"]].filter(([T, id, n]) => !trouve(T[id], n));
  if (entiers.length) fail("homonymes qui doivent porter leur nom entier : " + entiers.map(e => e[2]).join(", "));
  else ok("Abdou Diallo, Almamy Touré et Formose Mendy portent leur nom entier");

  // réconciliation France ↔ Europe, et le recruteur de l'été 2016 disjoint des effectifs employés
  api.nouvellePartie("MON", KEY);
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
  if (coll.length) fail("vivier 16/17 contient des joueurs déjà employés : " + coll.join(", "));
  else ok("vivier de l'été 2016 disjoint des effectifs employés");
  // LA LISTE DU RECRUTEUR DE L'ÉTÉ 2016 : chaque homme à son club de la fin du mercato, au 1er septembre 2016
  const V = api.VIVIER_SAISON[2016] || [];
  const club = n => (V.find(e => e[0] === n) || [])[5];
  if (V.length < 40) fail("la liste de l'été 2016 est maigre : " + V.length + " noms");
  else if (club("P. Pogba") !== "Manchester Utd" || club("Z. Ibrahimović") !== "Manchester Utd" || club("N. Kanté") !== "Chelsea" || club("G. Higuaín") !== "Juventus" || club("J. Stones") !== "Manchester City" || club("M. Hummels") !== "Bayern Munich" || club("O. Dembélé") !== "Borussia Dortmund" || club("S. Umtiti") !== "FC Barcelone")
    fail("l'été 2016 : Pogba et Ibrahimović à United, Kanté à Chelsea, Higuaín à la Juventus, Stones à City, Hummels au Bayern, Dembélé à Dortmund, Umtiti à Barcelone");
  else ok("la liste de l'été 2016 compte " + V.length + " noms, chacun à son club de la fin du mercato (Pogba et Ibrahimović à United, Kanté à Chelsea, Higuaín à la Juventus, Stones à City, Hummels au Bayern, Dembélé à Dortmund, Umtiti à Barcelone)");
  const partis = ["M. Balotelli", "Y. Belhanda", "D. Payet", "P. Evra", "M. Depay", "J. Draxler", "L. Sané", "H. Mkhitaryan", "Koke", "Marcelo"].filter(n => club(n));
  if (partis.length) fail("en France dans la saison, ou nom porté par un autre homme du jeu : " + partis.join(", "));
  else ok("Balotelli, Belhanda, Payet, Evra, Depay et Draxler, en France en 2016-17, ne sont pas à la liste de l'été ; Leroy Sané, Mkhitaryan, Koke et Marcelo non plus (leur nom est à un autre homme)");
  if (V.some(e => employes.has(e[0]))) fail("un homme de la liste de l'été 2016 joue en France en 2016-17");
} catch (e) { fail("exception graphies : " + e.stack); }

/* ===== 4) Année de base, étés internationaux, sièges européens ===== */
console.log("4) Année de base, été 2017 muet, MONDIAL 2018 à la deuxième intersaison, été 2019 muet, sièges européens");
try {
  api.nouvellePartie("MON", KEY);
  let G = api.getG();
  if (G.saison !== KEY || G.anBase !== 2016 || api.anneeJeu() !== 2016) fail("année de base : saison " + G.saison + ", anBase " + G.anBase + ", anneeJeu " + api.anneeJeu());
  else ok("année de base 2016, saison 2016-17");
  const etes = [];
  for (let s = 0; s < 3; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison(); etes.push((api.getG().recap || []).join(" "));
  }
  if (/ÉTÉ 20\d\d/.test(etes[0])) fail("l'été 2017 ne porte aucun tournoi — reçu « " + etes[0].slice(0, 140) + " »");
  else ok("l'été 2017 est MUET");
  if (!/ÉTÉ 2018/.test(etes[1]) || !/LA FRANCE CHAMPIONNE/.test(etes[1])) fail("le Mondial 2018, gagné par la France, tombe à la DEUXIÈME intersaison — reçu « " + etes[1].slice(0, 160) + " »");
  else ok("le MONDIAL 2018, gagné par la France, tombe à la DEUXIÈME intersaison");
  if (/ÉTÉ 20\d\d/.test(etes[2])) fail("l'été 2019 ne porte aucun tournoi — reçu « " + etes[2].slice(0, 140) + " »");
  else ok("l'été 2019 est MUET");

  // L'Europe 2016-17 se gagne sur le classement 2015-16 : le PARIS SG (champion) et LYON en phase de groupes, MONACO (3e)
  // en barrage ; en Ligue Europa, NICE (4e) en phase de groupes, LILLE (5e) et SAINT-ÉTIENNE (6e) au troisième tour
  // préliminaire (« 2016–17 UEFA Europa League qualifying »), le Paris SG, vainqueur des deux coupes, étant déjà en C1.
  const attendu = { PSG: "C1", LYO: "C1", MON: "C1", NIC: "C3", LIL: "C3", STE: "C3", OM: null, BOR: null, STR: null, AMI: null };
  const faux = [];
  for (const id in attendu) { api.nouvellePartie(id, KEY); const c = api.getG().euroCompet; if (c !== attendu[id]) faux.push(id + "=" + c); }
  if (faux.length) fail("sièges européens faux : " + faux.join(", "));
  else ok("sièges européens : le Paris SG, Lyon et Monaco en C1 ; Nice, Lille et Saint-Étienne en Ligue Europa ; Marseille et Bordeaux sans Europe");
  const S = api.SAISONS[KEY];
  if ((S.euroC2 || []).length) fail("la Coupe des Coupes n'existe plus en 2016-17 : euroC2 doit être vide");
  else ok("aucun siège en Coupe des Coupes");
} catch (e) { fail("exception année/Europe : " + e.stack); }

/* ===== 5) Carrière multi-saisons depuis 16/17 ===== */
console.log("5) Carrière multi-saisons depuis 16/17 (calibrage, vieillissement)");
let totalButs = 0, totalMatchs = 0;
const departs = ["MON", "BAS", "STR", "LAV"];  // le champion, le dernier, le champion de L2, le dernier de L2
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
  } catch (e) { fail("exception carrière 16/17 (" + dep + ") : " + e.stack); }
}
const gpm = totalButs / totalMatchs;
console.log("— Calibrage 16/17 : " + gpm.toFixed(3) + " buts/match sur " + Math.round(totalMatchs) + " matchs —");
if (gpm < 2.0 || gpm > 2.8) fail("calibrage 16/17 hors plage (cible ~2,3) : " + gpm.toFixed(3));
else ok("calibrage 16/17 dans la plage attendue");

console.log(FAILS === 0 ? "\n✅ HARNAIS 16/17 : TOUT EST VERT" : "\n❌ HARNAIS 16/17 : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
