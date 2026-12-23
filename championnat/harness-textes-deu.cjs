/* Harnais de validation — LE CADRE ALLEMAND (DEU-B, v3.80, tâche de nuit du 22/12/2026)
   Deuxième étape du lot structure qui précède l'Allemagne, calquée sur ITA-B (harness-textes-ita.cjs). Aucune
   saison allemande n'est encore jouable : on vérifie ici le cadre sur un plateau d'ESSAI bâti avec les vrais clubs
   de DEU-A, et SURTOUT qu'une partie française ne change pas d'un caractère.
   A) SIEGES_DEU : vingt saisons de Coupe d'Europe allemande, relevées et non devinées
   B) le plateau allemand quitte le vivier d'Europe, et le tableau garde ses seize clubs
   C) les étés internationaux vus d'Allemagne, et deux sacres : 1996 et 2014
   D) la sélection nationale appelle les Allemands
   E) les noms procéduraux allemands, contrôlés contre tous les noms curés du fichier
   F) les petits clubs de la DFB-Pokal
   G) les incidents propres à un pays : la taupe du quotidien populaire et l'Abitur
   H) les éternels seconds allemands, et les premiers titres de Wolfsburg et de Leverkusen
   I) une saison allemande entière, jouée pour de vrai, sans un mot de France
   Usage : node harness-textes-deu.cjs                                                                  */
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</scr" + "ipt>"));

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
global.localStorage = ls; global.navigator = { userAgent: "harness" };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.getComputedStyle = () => makeStub();
global.requestAnimationFrame = (cb) => setTimeout(cb, 0); global.cancelAnimationFrame = (id) => clearTimeout(id);

const epilogue = "\n;return {PAYS,HONNEURS_PAYS,honneurEte,voitPays,paysVu,natPays,leP,LeP,duP,adjPaysM,titreChampion," +
  "NOMS,NOMS_ANG,NOMS_ITA,NOMS_DEU,PRENOMS_DEU,NOMS_TOUS,NOMS_LUS,PRENOMS_GEN,ORIGINES,origineDuNom,prenomDe," +
  "CLUBS_AMATEURS,CLUBS_AMATEURS_ANG,CLUBS_AMATEURS_ITA,CLUBS_AMATEURS_DEU,AMATEURS_TOUS,AMATEURS_LUS,estAmateur,amaById," +
  "INCIDENTS,tireIncident,selections,jamaisChampion,JAMAIS_CHAMPION,JAMAIS_CHAMPION_ANG,JAMAIS_CHAMPION_DEU," +
  "PREMIER_TITRE_PAYS,JAMAIS_CHAMPION_ITA,CLUBS_DEU,CLUBS_ANG,SAISONS,SAISON_DEFAUT,SIEGES_DEU,SIEGES_ITA,SIEGES_ANG,SIEGES_PAYS,COMPETS,EUROCLUBS," +
  "nouvellePartie,jouerJournee,intersaison,clubById,euroInit,vivierEuro,siegePays,viviersEuroDe,plateauEnCours," +
  "plateauHorsVivier," +
  "getG:function(){return G;},setG:function(x){G=x;}};";
const api = new Function(script + epilogue)();
const { PAYS, HONNEURS_PAYS, honneurEte, voitPays, NOMS, NOMS_ANG, NOMS_ITA, NOMS_DEU, PRENOMS_DEU, PRENOMS_GEN, ORIGINES,
  CLUBS_AMATEURS, CLUBS_AMATEURS_ANG, CLUBS_AMATEURS_DEU, INCIDENTS, JAMAIS_CHAMPION, JAMAIS_CHAMPION_ANG,
  JAMAIS_CHAMPION_DEU, CLUBS_DEU, CLUBS_ANG, SAISONS, SIEGES_DEU, SIEGES_PAYS, EUROCLUBS } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const extrait = l => l.slice(0, 6).join(", ") + (l.length > 6 ? " (+" + (l.length - 6) + ")" : "");
const CODES_DEU = new Set(CLUBS_DEU.map(c => c.id));
const ANS = Object.keys(SIEGES_DEU).map(Number).sort((a, b) => a - b);

/* Le plateau allemand d'ESSAI : vingt clubs de Bundesliga, dont les cinq codes partagés avec le vivier d'Europe
   (BAY, DOR, WER, KAI, MGL), et vingt autres clubs de DEU-A dessous. Effectifs PROCÉDURAUX, exprès : on teste le
   cadre, pas la donnée, qui viendra avec les saisons allemandes. */
const DEU_D1 = ["BAY", "DOR", "WER", "KAI", "MGL", "LVK", "VFB", "SGE", "KOE", "HSV",
  "SCH", "KSC", "FRE", "TSV", "HBS", "BOC", "MSV", "HRO", "DRE", "WOB"];
const DEU_D2 = CLUBS_DEU.map(c => c.id).filter(id => !DEU_D1.includes(id)).slice(0, 20);
const PARTAGES = ["BAY", "DOR", "WER", "KAI", "MGL"];
const CLE_DEU = "DEU-1995-96";
function ouvreAllemande(clubId, an = 1995, compet) {
  SAISONS[CLE_DEU] = {
    pays: "DEU", an, titre: an + "-" + String((an + 1) % 100).padStart(2, "0"), nom: "Essai du harnais",
    d1: DEU_D1, d2: DEU_D2, starsD1: {}, starsD2: {},
    euroC1: SIEGES_DEU[an].C1, euroC2: SIEGES_DEU[an].C2, euroC3: SIEGES_DEU[an].C3,
    sous: "Saison d'essai, retirée aussitôt.",
  };
  api.nouvellePartie(clubId || DEU_D1[0], CLE_DEU);
  const G = api.getG();
  if (compet !== undefined) { G.euroCompet = compet; api.euroInit(); }
  return G;
}
function fermeAllemande() { delete SAISONS[CLE_DEU]; }
function ouvreFrancaise(cle) { api.nouvellePartie(SAISONS[cle || api.SAISON_DEFAUT].d1[0], cle || api.SAISON_DEFAUT); return api.getG(); }

/* ===== A) la table des sièges allemands ===== */
console.log("A) SIEGES_DEU : vingt saisons de Coupe d'Europe allemande, relevées et non devinées");
{
  ok(ANS.length === 20 && ANS[0] === 1990 && ANS[19] === 2009,
    `la table couvre les vingt saisons du chantier, de ${ANS[0]}-91 à ${ANS[19]}-10`);
  const inconnus = [];
  for (const an of ANS) for (const k of ["C1", "C2", "C3"])
    for (const id of SIEGES_DEU[an][k]) if (!CODES_DEU.has(id)) inconnus.push(an + " " + k + " " + id);
  ok(inconnus.length === 0, `tous les codes sont de vrais clubs de CLUBS_DEU${inconnus.length ? " — " + inconnus.join(", ") : ""}`);
  ok(ANS.every(an => ["C1", "C2", "C3"].every(k => Array.isArray(SIEGES_DEU[an][k]))),
    "chaque saison porte ses trois compétitions, même vides");
  const croise = [];
  for (const an of ANS) {
    const vus = new Set();
    for (const k of ["C1", "C2", "C3"]) for (const id of SIEGES_DEU[an][k]) { if (vus.has(id)) croise.push(an + " " + id); vus.add(id); }
  }
  ok(croise.length === 0, `aucun club n'est listé dans deux compétitions la même saison${croise.length ? " — " + croise.join(", ") : ""}`);
  const tailles = ANS.map(an => SIEGES_DEU[an].C1.length + SIEGES_DEU[an].C2.length + SIEGES_DEU[an].C3.length);
  ok(Math.min(...tailles) === 6 && Math.max(...tailles) === 9,
    `la délégation allemande va de six à neuf clubs, l'Est compris en 1991 (${Math.min(...tailles)} à ${Math.max(...tailles)})`);
  const c2Vivants = ANS.filter(an => SIEGES_DEU[an].C2.length > 0);
  ok(c2Vivants.length === 9 && c2Vivants.every(an => an <= 1998),
    `la Coupe des Coupes n'a de siège allemand que jusqu'en 1998-99 (${c2Vivants.length} saisons), après elle n'existe plus`);
  ok(ANS.every(an => SIEGES_DEU[an].C1.length >= 1), "chaque saison a au moins un club allemand en C1, le champion");
  // quelques faits nommés, chacun relevé sur le tableau de participants de son édition
  const faits = [
    [1990, "C1", "BAY", "le Bayern, champion 1989-90, joue la C1 1990-91"],
    [1991, "C1", "HRO", "Hansa Rostock, dernier champion de RDA, joue la C1 1991-92 avec Kaiserslautern"],
    [1991, "C3", "ERF", "Rot-Weiß Erfurt, troisième de la dernière Oberliga de l'Est, joue la Coupe UEFA 1991-92"],
    [1992, "C2", "HAN", "Hanovre 96 joue la Coupe des Coupes 1992-93 depuis la 2. Bundesliga"],
    [1996, "C2", "KAI", "Kaiserslautern joue la Coupe des Coupes 1996-97 l'année de sa descente"],
    [1997, "C3", "SCH", "Schalke, tenant du titre, rejoue la Coupe UEFA 1997-98"],
    [1998, "C2", "MSV", "Duisbourg joue la dernière Coupe des Coupes, 1998-99"],
    [2001, "C3", "UNI", "l'Union Berlin, finaliste de la coupe, joue la Coupe UEFA 2001-02"],
    [2004, "C3", "AAC", "Aix-la-Chapelle, finaliste de la coupe depuis la 2. Bundesliga, joue la Coupe UEFA 2004-05"],
    [2005, "C3", "MAI", "Mayence entre en Coupe UEFA 2005-06 par le fair-play"],
    [2009, "C1", "WOB", "Wolfsburg, champion 2008-09 pour la première fois, ouvre la C1 2009-10"],
  ];
  for (const [an, k, id, dit] of faits) ok(SIEGES_DEU[an][k].includes(id), dit);
  ok(!["C1", "C2", "C3"].some(k => SIEGES_DEU[1990][k].includes("DRE")),
    "1990-91 : Dynamo Dresde joue la C1 pour la RDA, pas pour la Bundesliga de l'Ouest, et n'est pas listé");
  ok(SIEGES_DEU[1997].C1.join() === "BAY,LVK,DOR", "la C1 1997-98 suit le classement : le Bayern, Leverkusen, puis Dortmund, tenant du titre");
  ok(SIEGES_DEU[2003].C1.includes("DOR") && !SIEGES_DEU[2003].C3.includes("DOR"),
    "Dortmund, éliminé au tour préliminaire de la C1 2003-04 et reversé en Coupe UEFA, n'est listé qu'en C1");
  ok(SIEGES_PAYS.DEU === SIEGES_DEU, "l'Allemagne lit la ligne de son année de départ, comme l'Angleterre et l'Italie");
  ok(SIEGES_PAYS.FR === null && SIEGES_PAYS.ANG === api.SIEGES_ANG && SIEGES_PAYS.ITA === api.SIEGES_ITA,
    "la France, l'Angleterre et l'Italie gardent leur réglage");
}

/* ===== B) le plateau quitte le vivier, le tableau garde ses seize ===== */
console.log("\nB) Un club de Bundesliga n'est plus un adversaire d'Europe, et le tableau garde ses seize clubs");
try {
  const vivier = api.viviersEuroDe({ pays: "DEU", d1: DEU_D1, d2: DEU_D2 }).map(c => c.id);
  ok(vivier.length === EUROCLUBS.length - 5,
    `le vivier perd ses cinq clubs allemands partagés et tombe à ${vivier.length} au lieu de ${EUROCLUBS.length}`);
  ok(PARTAGES.every(id => !vivier.includes(id)), "le Bayern, Dortmund, le Werder, Kaiserslautern et Mönchengladbach ne sont plus dans le vivier");
  ok(vivier.includes("BAR") && vivier.includes("LIV"), "le reste est là, le Barça et Liverpool compris");
  const vivierANG = api.viviersEuroDe({ pays: "ANG", d1: ["ARS", "LIV"], d2: [] }).map(c => c.id);
  ok(PARTAGES.every(id => vivierANG.includes(id)), "et une carrière anglaise garde les cinq Allemands au vivier");

  const G = ouvreAllemande("SGE", 1995);
  ok((G.europe || []).length === EUROCLUBS.length - 5, "une carrière allemande ouvre sur le vivier amputé des cinq");
  const plateau = api.plateauEnCours();
  ok(plateau.size === 40 && DEU_D1.every(id => plateau.has(id)), "le plateau compte ses quarante clubs allemands");
  const doublons = G.europe.filter(c => plateau.has(c.id)).map(c => c.id);
  ok(doublons.length === 0, `aucun club du plateau ne traîne dans le vivier${doublons.length ? " — " + doublons.join(", ") : ""}`);
  fermeAllemande();

  for (const compet of ["C1", "C2", "C3"]) {
    for (const [clubId, cible] of [[SIEGES_DEU[1995][compet][0], compet], ["DUS", null]]) {
      const H = ouvreAllemande(clubId, 1995, cible);
      const quali = H.euroCompet === compet;
      const v = api.vivierEuro(compet, quali);
      const pl = api.plateauHorsVivier();
      const intrus = v.filter(id => pl.has(id) && !(SIEGES_DEU[1995][compet] || []).includes(id) && id !== H.monClub);
      ok(v.length === 16 && new Set(v).size === 16, `${compet}, ${quali ? "qualifié" : "non qualifié"} : seize clubs distincts au départ (${v.length})`);
      ok(intrus.length === 0, `${compet}, ${quali ? "qualifié" : "non qualifié"} : seuls les sièges allemands de 1995 viennent du championnat${intrus.length ? " — " + intrus.join(", ") : ""}`);
      fermeAllemande();
    }
  }
  const I = ouvreAllemande("DUS", 1995);
  ok(api.siegePays("C1") === "DOR" && api.siegePays("C2") === "MGL" && api.siegePays("C3") === "WER",
    "non qualifié en 1995-96 : Dortmund tient la C1, Mönchengladbach la C2, le Werder la C3");
  fermeAllemande();
  const J = ouvreAllemande("DUS", 1991);
  ok(api.siegePays("C1") === "KAI", "en 1991-92, c'est Kaiserslautern qui tient la C1");
  fermeAllemande();
  // la France ne bouge pas : son tableau de C1 est celui d'avant, le vivier puis Nantes
  ouvreFrancaise();
  const vFR = api.vivierEuro("C1", false);
  ok(vFR.length === 16 && vFR[15] === "NAN" && vFR.slice(0, 15).join("|") === api.COMPETS.C1.pool.join("|"),
    "non-régression française : le tableau de C1 se lit comme avant, le vivier puis Nantes");
} finally { fermeAllemande(); }

/* ===== C) les étés internationaux vus d'Allemagne ===== */
console.log("\nC) L'été international se raconte d'Allemagne, et deux sont des sacres");
{
  const anFR = Object.keys(HONNEURS_PAYS.FR).map(Number).sort((a, b) => a - b);
  const anDEU = Object.keys(HONNEURS_PAYS.DEU || {}).map(Number).sort((a, b) => a - b);
  ok(anDEU.join(",") === anFR.join(","), `l'Allemagne raconte les mêmes étés que la France (${anDEU.length})`);
  const sales = anDEU.filter(a => /[<>"—]/.test(HONNEURS_PAYS.DEU[a]) || HONNEURS_PAYS.DEU[a].length < 120);
  ok(sales.length === 0, `aucune dépêche allemande n'est bâclée ni ne porte de chevron, de guillemet droit ou de tiret long${sales.length ? " — " + sales.join(", ") : ""}`);
  const vainqueurs = { 1992: "Danemark", 1994: "Brésil", 1996: "Allemagne", 1998: "France", 2000: "France",
    2002: "Brésil", 2004: "Grèce", 2006: "Italie", 2008: "Espagne", 2010: "Espagne", 2012: "Espagne",
    2014: "Allemagne", 2016: "Portugal", 2018: "France", 2021: "Italie", 2023: "Argentine", 2024: "Espagne" };
  const faux = anDEU.filter(a => !new RegExp(vainqueurs[a], "i").test(HONNEURS_PAYS.DEU[a]));
  ok(faux.length === 0, `l'été allemand nomme le même vainqueur que l'été français${faux.length ? " — " + faux.join(", ") : ""}`);
  const muets = anDEU.filter(a => !/Allemagne/i.test(HONNEURS_PAYS.DEU[a]));
  ok(muets.length === 0, `chaque été allemand parle de l'Allemagne${muets.length ? " — " + muets.join(", ") : ""}`);
  const autres = anDEU.filter(a => [PAYS.FR, PAYS.ANG, PAYS.ITA].some(p => HONNEURS_PAYS.DEU[a].includes(p.triomphe)) || /les Bleus/.test(HONNEURS_PAYS.DEU[a]));
  ok(autres.length === 0, `aucun été allemand ne porte le marqueur de sacre d'un autre pays${autres.length ? " — " + autres.join(", ") : ""}`);
  const sacres = anDEU.filter(a => HONNEURS_PAYS.DEU[a].includes(PAYS.DEU.triomphe));
  ok(sacres.join(",") === "1996,2014", `deux étés portent « ${PAYS.DEU.triomphe} », 1996 et 2014 (${sacres.join(",") || "aucun"})`);
  ok(/Bierhoff/.test(HONNEURS_PAYS.DEU[1996]) && /Wembley/i.test(HONNEURS_PAYS.DEU[1996]), "1996 : Wembley, et le but en or de Bierhoff");
  ok(/Götze/.test(HONNEURS_PAYS.DEU[2014]) && /Maracanã/i.test(HONNEURS_PAYS.DEU[2014]), "2014 : le Maracanã, et le but de Götze");
  ok(/Göteborg/.test(HONNEURS_PAYS.DEU[1992]) && /Yokohama/.test(HONNEURS_PAYS.DEU[2002]) && /Vienne/.test(HONNEURS_PAYS.DEU[2008]),
    "les trois finales perdues sont là, sans marqueur : Göteborg en 1992, Yokohama en 2002, Vienne en 2008");
  ok(/Kazan/.test(HONNEURS_PAYS.DEU[2018]) && /Japon/.test(HONNEURS_PAYS.DEU[2023]), "et les deux premiers tours ratés : Kazan en 2018, le Japon au Qatar");
  ok(HONNEURS_PAYS.FR[1998] === "ÉTÉ 98 · COUPE DU MONDE EN FRANCE : LA FRANCE CHAMPIONNE DU MONDE ! Un 3-0 en finale qui restera à jamais.",
    "non-régression française : l'été 98 est mot pour mot celui d'avant");
  ok(["FR", "ANG", "ITA"].every(c => Object.values(HONNEURS_PAYS[c]).every(t => !t.includes(PAYS.DEU.triomphe))),
    "et aucun été d'un autre pays ne porte le marqueur allemand");
  voitPays("DEU", 1995, false);
  const eDEU = honneurEte(2014);
  voitPays("FR", 1995, false);
  ok(eDEU === HONNEURS_PAYS.DEU[2014] && honneurEte(2014) === HONNEURS_PAYS.FR[2014], "honneurEte rend l'été du pays regardé");
  // sur le terrain : l'été 1996 d'une carrière allemande fête ses internationaux
  const G = ouvreAllemande("BAY", 1995);
  for (const j of api.clubById("BAY").joueurs) j.note = Math.max(j.note, 86);
  api.selections();
  api.intersaison();
  const recap = (G.recap || []).join(" | ");
  ok(recap.includes("L'ALLEMAGNE SACRÉE À WEMBLEY") && recap.includes("revient au club en CHAMPION"),
    "l'été 1996 d'une carrière allemande sacre l'Allemagne, et ses internationaux rentrent en héros");
  fermeAllemande();
  const H = ouvreAllemande("BAY", 2001);
  for (const j of api.clubById("BAY").joueurs) j.note = Math.max(j.note, 86);
  api.selections();
  api.intersaison();
  const r2 = (H.recap || []).join(" | ");
  ok(r2.includes("Yokohama") && !r2.includes("revient au club en CHAMPION"),
    "l'été 2002, finale perdue, ne fête personne");
  fermeAllemande();
}

/* ===== D) la sélection nationale ===== */
console.log("\nD) La sélection nationale est l'Allemagne");
{
  ok(PAYS.DEU.nat === "DEU", "le pays porte sa nationalité locale, DEU");
  const G = ouvreAllemande("BAY");
  voitPays("DEU", 1995, true);
  ok(api.natPays() === "DEU", "en carrière allemande, la nationalité locale est DEU");
  const c = api.clubById("BAY");
  const generes = c.joueurs.filter(j => !j.reel);
  ok(generes.length > 0 && generes.every(j => j.nat === "DEU"), `les ${generes.length} joueurs générés de l'effectif sont allemands`);
  const local = c.joueurs[0], etranger = c.joueurs[1];
  local.note = 90; local.selA = false; delete local.nat;
  etranger.note = 90; etranger.selA = false; etranger.selVu = true; etranger.nat = "FR";
  api.selections();
  ok(local.selA === true && G.news.some(x => x.includes(etranger.nom) && /avec la France/.test(x)), "l'Allemand qui passe 84 est appelé, le Français du vestiaire l'est par la France");
  fermeAllemande();
}

/* ===== E) les noms procéduraux ===== */
console.log("\nE) Un deuxième gardien allemand ne s'appelle ni Dubreuil, ni Ramsbottom, ni Abbracciavento");
{
  ok(NOMS_DEU.length >= 50, `le vivier allemand compte ${NOMS_DEU.length} patronymes`);
  ok(new Set(NOMS_DEU).size === NOMS_DEU.length, "aucun doublon à l'intérieur du vivier allemand");
  const communs = NOMS_DEU.filter(n => NOMS.includes(n) || NOMS_ANG.includes(n) || NOMS_ITA.includes(n));
  ok(communs.length === 0, `aucun patronyme commun avec les viviers français, anglais et italien${communs.length ? " — " + extrait(communs) : ""}`);
  const sales = NOMS_DEU.concat(PRENOMS_DEU).filter(n => /[<>"&'—]/.test(n));
  ok(sales.length === 0, `aucun nom ne porte de caractère qui ouvre une balise ni d'apostrophe${sales.length ? " — " + sales.join(", ") : ""}`);
  ok(api.NOMS_TOUS.length === NOMS.length + NOMS_ANG.length && NOMS_DEU.every(n => api.NOMS_LUS.has(n)),
    "NOMS_TOUS reste l'union d'ANG-D, et la lecture (NOMS_LUS) connaît les patronymes allemands");
  // LE CONTRÔLE QUI COMPTE : aucun patronyme allemand ne collisionne avec un nom CURÉ du jeu
  const cures = new Set();
  for (const m of script.matchAll(/\["([^"\]]{2,40}?)","[GDMA]"/g)) cures.add(m[1]);
  for (const m of script.matchAll(/"([A-ZÀ-Ý][^"]{1,30})":"/g)) cures.add(m[1]);
  const fam = new Set();
  for (const n of cures) { const p = n.split(" "); fam.add(p[p.length - 1]); if (p.length > 1) fam.add(p.slice(1).join(" ")); }
  const collisions = NOMS_DEU.filter(n => fam.has(n));
  ok(collisions.length === 0,
    `aucun des ${NOMS_DEU.length} patronymes allemands ne porte le nom d'un joueur curé (${fam.size} patronymes relevés)${collisions.length ? " — " + extrait(collisions) : ""}`);
  const trous = [];
  for (const i of PRENOMS_DEU) for (const f of NOMS_DEU) if (!api.prenomDe(i + " " + f)) trous.push(i + " " + f);
  ok(trous.length === 0, `les ${PRENOMS_DEU.length * NOMS_DEU.length} combinaisons allemandes ont un prénom${trous.length ? " — " + extrait(trous) : ""}`);
  ok(!PRENOMS_DEU.some(i => /^[QXYZ]\./.test(i)), "pas d'initiale rare en allemand (Q, X, Y, Z)");
  ok(ORIGINES.deu && ORIGINES.deu.length >= 6 && PRENOMS_GEN.deu && PRENOMS_GEN.deu.length >= 40,
    `l'origine allemande a ${ORIGINES.deu.length} récits et ${PRENOMS_GEN.deu.length} prénoms`);
  const origFausse = NOMS_DEU.filter(f => api.origineDuNom("M. " + f) !== "deu");
  ok(origFausse.length === 0, `chaque patronyme allemand rend l'origine « deu »${origFausse.length ? " — " + extrait(origFausse) : ""}`);
  ok(NOMS.every(f => api.origineDuNom("M. " + f) !== "deu") && NOMS_ANG.every(f => api.origineDuNom("M. " + f) === "ang")
    && NOMS_ITA.every(f => api.origineDuNom("M. " + f) === "ita"), "et aucun patronyme français, anglais ou italien ne change d'origine");
  const G = ouvreAllemande("SCH");
  const patronyme = j => j.nom.split(" ").slice(1).join(" ");
  const tous = G.clubs.concat(G.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  const faux = tous.filter(j => !NOMS_DEU.includes(patronyme(j)));
  ok(tous.length > 600 && faux.length === 0,
    `les ${tous.length} joueurs fabriqués des deux divisions portent un nom allemand${faux.length ? " — " + extrait(faux.map(j => j.nom)) : ""}`);
  const histoires = tous.filter(j => j.histoire);
  const recitAilleurs = histoires.filter(j => /Bondy|bretonne|lorrain|phocéenne|Hackney|Durham|Yorkshire|Naples|Sicile|Calabre/.test(j.histoire));
  ok(histoires.length > 0 && recitAilleurs.length === 0, `les ${histoires.length} biographies se passent en Allemagne`);
  fermeAllemande();
  const H = ouvreFrancaise();
  const tousFR = H.clubs.concat(H.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  ok(!tousFR.some(j => NOMS_DEU.includes(patronyme(j))), "non-régression française : aucun nom allemand fabriqué en Division 2");
}

/* ===== F) les petits clubs de la DFB-Pokal ===== */
console.log("\nF) La DFB-Pokal se joue contre les petits clubs allemands");
{
  ok(CLUBS_AMATEURS_DEU.length >= 24, `vingt-quatre petits clubs au minimum, la liste allemande en compte ${CLUBS_AMATEURS_DEU.length}`);
  const ids = api.AMATEURS_LUS.map(a => a.id);
  ok(ids.length === CLUBS_AMATEURS.length + CLUBS_AMATEURS_ANG.length + api.CLUBS_AMATEURS_ITA.length + CLUBS_AMATEURS_DEU.length && new Set(ids).size === ids.length,
    "la lecture (AMATEURS_LUS) balaie les quatre listes, et aucun identifiant n'y est partagé");
  ok(api.AMATEURS_TOUS.length === CLUBS_AMATEURS.length + CLUBS_AMATEURS_ANG.length + api.CLUBS_AMATEURS_ITA.length,
    "AMATEURS_TOUS reste l'union d'ITA-B, comme NOMS_TOUS celle d'ANG-D");
  ok(CLUBS_AMATEURS_DEU.every(a => api.estAmateur(a.id) && api.amaById(a.id) === a), "et un petit club allemand se relit par son identifiant");
  const champs = CLUBS_AMATEURS_DEU.filter(a => !a.id || !a.nom || !a.ville || !(a.force >= 41 && a.force <= 50));
  ok(champs.length === 0, `chaque club a son nom, sa ville et une force dans la fourchette 41-50${champs.length ? " — " + extrait(champs.map(a => a.id)) : ""}`);
  const sales = CLUBS_AMATEURS_DEU.filter(a => /[<>"&']/.test(a.nom + a.ville));
  ok(sales.length === 0, `aucun nom ne porte d'esperluette, d'apostrophe ni de chevron${sales.length ? " — " + extrait(sales.map(a => a.nom)) : ""}`);
  const pros = CLUBS_DEU.map(c => c.nom);
  // par le nom exact, préfixes courants ôtés : « SV Babelsberg » est dans DEU-A, donc pas ici
  const nu = n => n.replace(/^(1\. FC|FC|SV|SC|VfB|VfR|VfL|TSV|SpVgg|FK|KSV|SG|TuS)\s+/, "").replace(/\s+\d+$/, "");
  const deja = CLUBS_AMATEURS_DEU.filter(a => pros.some(n => n === a.nom || nu(n) === nu(a.nom)));
  ok(deja.length === 0, `aucun n'est l'un des soixante-dix-huit clubs de DEU-A${deja.length ? " — " + extrait(deja.map(a => a.nom)) : ""}`);
  const G = ouvreAllemande("KOE");
  const idsDEU = new Set(CLUBS_AMATEURS_DEU.map(a => a.id));
  const petits = G.coupe.vivants.filter(id => api.estAmateur(id));
  ok(petits.length === 24 && petits.every(id => idsDEU.has(id)), `le tableau allemand compte vingt-quatre petits clubs, tous allemands (${petits.length})`);
  ok(idsDEU.has(G.coupe.poucetId), "le Petit Poucet est allemand");
  fermeAllemande();
  const H = ouvreFrancaise();
  const idsFR = new Set(CLUBS_AMATEURS.map(a => a.id));
  const pFR = H.coupe.vivants.filter(id => api.estAmateur(id));
  ok(pFR.length === 24 && pFR.every(id => idsFR.has(id)), "non-régression française : vingt-quatre villages, tous français");
}

/* ===== G) les incidents propres à un pays ===== */
console.log("\nG) Ni Minitel ni bac en Allemagne, mais la taupe du quotidien populaire et l'Abitur");
{
  const carte = id => INCIDENTS.find(i => i.id === id);
  const maul = carte("maulwurf"), abi = carte("abitur"), taupe = carte("taupe_tabloid"), alev = carte("alevels");
  ok(maul && maul.pays === "DEU" && abi && abi.pays === "DEU", "les deux jumeaux allemands existent et sont réservés à l'Allemagne");
  ok(maul.poids === taupe.poids && maul.choix.length === taupe.choix.length,
    "la taupe allemande a le poids et les choix de ses jumelles");
  ok(abi.poids === alev.poids && abi.pondJeune === alev.pondJeune && abi.choix.length === alev.choix.length && abi.bon === alev.bon,
    "l'Abitur a le poids, la pondération des jeunes et les choix du bac, des A-levels et de la maturità");
  ok(String(maul.test) === String(taupe.test) && String(abi.test) === String(alev.test), "et les mêmes conditions de tirage");
  const G = ouvreAllemande("HSV");
  const vus = new Set();
  for (let i = 0; i < 1500; i++) { G.incidentsRecents = []; const r = api.tireIncident(); if (r && r.inc) vus.add(r.inc.id); }
  ok(!["minitel_corbeau", "bac", "taupe_tabloid", "alevels", "talpa_rosa", "maturita"].some(id => vus.has(id)),
    `sur ${vus.size} cartes vues en Allemagne, ni le Minitel, ni le bac, ni le tabloïd, ni les A-levels, ni rien d'italien`);
  ok(vus.has("maulwurf"), "mais bien la taupe du quotidien populaire");
  const sujet = api.clubById(G.monClub).joueurs;
  const rendus = [];
  for (const id of ["parfum", "bebe_celebration", "vhs_espion", "chasse", "maulwurf", "abitur"]) {
    const inc = carte(id);
    for (const ch of inc.choix) for (let n = 0; n < 6; n++) rendus.push(String(ch.issue(sujet[0], sujet[1])));
  }
  const restes = rendus.filter(t => /France|français|Angleterre|Italie/i.test(t));
  ok(restes.length === 0, `les ${rendus.length} dénouements rendus en Allemagne ne disent ni France, ni Angleterre, ni Italie${restes.length ? " — " + extrait(restes) : ""}`);
  ok(rendus.some(t => /Allemagne/.test(t)), "et plusieurs disent « Allemagne »");
  fermeAllemande();
  ouvreFrancaise();
  const vusFR = new Set();
  for (let i = 0; i < 1500; i++) { api.getG().incidentsRecents = []; const r = api.tireIncident(); if (r && r.inc) vusFR.add(r.inc.id); }
  ok(!vusFR.has("maulwurf") && !vusFR.has("abitur"), "non-régression française : aucune carte allemande en France");
}

/* ===== H) les éternels seconds ===== */
console.log("\nH) Jamais champion d'Allemagne, et Wolfsburg puis Leverkusen qui le sont enfin");
{
  const champions = ["BAY", "NUR", "DOR", "SCH", "HSV", "VFB", "MGL", "KAI", "WER", "FUE", "KOE", "HBS", "HAN", "DUS", "ESS", "SGE", "TSV", "EBS"];
  const fantomes = [...JAMAIS_CHAMPION_DEU].filter(id => !CODES_DEU.has(id));
  ok(fantomes.length === 0, `tous les jamais-champions existent dans CLUBS_DEU${fantomes.length ? " — " + extrait(fantomes) : ""}`);
  ok(champions.every(id => !JAMAIS_CHAMPION_DEU.has(id)), "les dix-huit clubs déjà champions avant 1990 n'y sont pas");
  ok(JAMAIS_CHAMPION_DEU.size === 60 && champions.length + JAMAIS_CHAMPION_DEU.size === CLUBS_DEU.length,
    `les deux listes couvrent les soixante-dix-huit clubs sans trou (${champions.length} + ${JAMAIS_CHAMPION_DEU.size})`);
  const pt = api.PREMIER_TITRE_PAYS.DEU;
  ok(JAMAIS_CHAMPION_DEU.has("WOB") && JAMAIS_CHAMPION_DEU.has("LVK") && pt.WOB === 2008 && pt.LVK === 2023 && Object.keys(pt).length === 2,
    "Wolfsburg (2008-09) et Leverkusen (2023-24) sont les seuls à décrocher leur premier titre dans la fenêtre");
  ok(["DRE", "HRO", "JEN", "ERF", "CFC", "ZWI"].every(id => JAMAIS_CHAMPION_DEU.has(id)),
    "les champions de RDA (Dresde, Rostock, Iéna, Erfurt, Chemnitz, Zwickau) ne sont pas champions d'Allemagne");
  ok(["LOK", "KSC", "UNI"].every(id => JAMAIS_CHAMPION_DEU.has(id)),
    "la source tranche les héritages : ni le VfB Leipzig de 1991, ni Karlsruhe, ni l'Union Berlin");
  voitPays("DEU", 2008, false);
  ok(api.jamaisChampion("WOB", 2008) && !api.jamaisChampion("WOB", 2009), "en Allemagne : Wolfsburg est maudit en 2008-09, plus après");
  ok(api.jamaisChampion("LVK", 2001) && api.jamaisChampion("LVK", 2023) && !api.jamaisChampion("LVK", 2024), "Leverkusen, éternel second, jusqu'en 2023-24");
  ok(!api.jamaisChampion("BAY", 2000) && !api.jamaisChampion("AJA", 1995) && !api.jamaisChampion("WHU", 1995),
    "le Bayern non, et un code français ou anglais ne répond pas au registre allemand");
  voitPays("FR", 1995, false);
  ok(api.jamaisChampion("AJA", 1994) && !api.jamaisChampion("AJA", 1996) && JAMAIS_CHAMPION.size === 15,
    "non-régression française : Auxerre maudit avant 1995, le registre intact");
  voitPays("ITA", 1990, false);
  ok(api.jamaisChampion("SAM", 1990) && !api.jamaisChampion("SAM", 1991) && api.JAMAIS_CHAMPION_ITA.size === 62,
    "non-régression italienne : la Sampdoria maudite en 1990-91, soixante-deux clubs");
  voitPays("FR", 1995, false);
}

/* ===== I) une saison allemande entière ===== */
console.log("\nI) Une saison jouée pour de vrai en Allemagne");
{
  const G = ouvreAllemande("KSC", 1995);
  let erreur = null;
  try { for (let i = 0; i < 38; i++) api.jouerJournee(); api.intersaison(); for (let i = 0; i < 10; i++) api.jouerJournee(); }
  catch (e) { erreur = e; }
  ok(!erreur, "trente-huit journées allemandes, une intersaison et dix journées de plus, sans une exception" + (erreur ? " — " + erreur.message : ""));
  const patronyme = j => j.nom.split(" ").slice(1).join(" ");
  const tous = G.clubs.concat(G.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  const intrus = tous.filter(j => !NOMS_DEU.includes(patronyme(j)));
  ok(intrus.length === 0, `après l'intersaison, les ${tous.length} joueurs fabriqués portent toujours des noms allemands${intrus.length ? " — " + extrait(intrus.map(j => j.nom)) : ""}`);
  const idsDEU = new Set(CLUBS_AMATEURS_DEU.map(a => a.id));
  const petits = (G.coupe.vivants || []).filter(id => api.estAmateur(id));
  ok(petits.every(id => idsDEU.has(id)), "le nouveau tableau de coupe est allemand lui aussi");
  /* Même exception documentée qu'en Angleterre et en Italie : le recruteur allemand n'existe pas encore (c'est l'équivalent
     d'ANG-F (a), une journée de curation à part), et ses étiquettes de profil sont des clés de sauvegarde. */
  const lignes = (G.news || []).concat(G.presse || [], G.recap || []).map(String);
  // le pays d'un adversaire d'Europe, écrit entre parenthèses (« Blackburn Rovers (Angleterre) »), est juste : on l'ôte
  const restes = lignes.map(t => t.replace(/\((?:Angleterre|France|Italie)\)/g, "")).filter(t => /\bFrance\b|français|Angleterre|anglais|\bItalie\b|italien/i.test(t) &&
    !/\(Français (?:de l'étranger|en quête de come-back)\)/.test(t) && !/ÉTÉ \d+ ·/.test(t));
  ok(restes.length === 0,
    "rien de ce que la saison a écrit ne nomme la France, l'Angleterre ou l'Italie, hors étiquettes du recruteur et étés internationaux" + (restes.length ? " — " + extrait(restes) : ""));
  fermeAllemande();
}

console.log(FAILS ? "\n✗ " + FAILS + " CONTRÔLE(S) EN ÉCHEC" : "\n✓ TOUT EST VERT");
process.exit(FAILS ? 1 : 0);
