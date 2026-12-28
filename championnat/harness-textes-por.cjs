/* Harnais de validation — LE CADRE PORTUGAIS (POR-B, v4.01, tâche de nuit du 28/12/2026)
   Deuxième étape du lot structure qui précède le Portugal, calquée sur ESP-B (harness-textes-esp.cjs). Aucune
   saison portugaise n'est encore jouable : on vérifie ici le cadre sur un plateau d'ESSAI bâti avec les vrais clubs
   de POR-A, et SURTOUT qu'une partie française ne change pas d'un caractère.
   A) SIEGES_POR : vingt saisons de Coupe d'Europe portugaise, relevées et non devinées
   B) le plateau portugais quitte le vivier d'Europe, et le tableau garde ses seize clubs
   C) les étés internationaux vus du Portugal, et un seul sacre : 2016
   D) la sélection nationale appelle les Portugais
   E) les noms procéduraux portugais, contrôlés contre tous les noms curés du fichier
   F) les petits clubs de la Taça de Portugal
   G) les incidents propres à un pays : la taupe du quotidien sportif et les exames nacionais
   H) les éternels seconds portugais, et le premier titre de Boavista
   I) une saison portugaise entière, jouée pour de vrai, sans un mot de France
   J) les libellés des divisions suivent l'année
   Usage : node harness-textes-por.cjs                                                                  */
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
  "NOMS,NOMS_ANG,NOMS_ITA,NOMS_DEU,NOMS_ESP,NOMS_POR,PRENOMS_POR,NOMS_TOUS,NOMS_LUS,PRENOMS_GEN,ORIGINES,origineDuNom,prenomDe," +
  "CLUBS_AMATEURS,CLUBS_AMATEURS_ANG,CLUBS_AMATEURS_ITA,CLUBS_AMATEURS_DEU,CLUBS_AMATEURS_ESP,CLUBS_AMATEURS_POR,AMATEURS_TOUS,AMATEURS_LUS,AMATEURS_LECTURE,AMATEURS_LECTURE_POR,estAmateur,amaById," +
  "INCIDENTS,tireIncident,selections,jamaisChampion,JAMAIS_CHAMPION,JAMAIS_CHAMPION_ANG,JAMAIS_CHAMPION_DEU,JAMAIS_CHAMPION_ESP,JAMAIS_CHAMPION_POR," +
  "PREMIER_TITRE_PAYS,JAMAIS_CHAMPION_ITA,CLUBS_POR,CLUBS_ESP,CLUBS_DEU,CLUBS_ANG,SAISONS,SAISON_DEFAUT,SIEGES_POR,SIEGES_ESP,SIEGES_DEU,SIEGES_ITA,SIEGES_ANG,SIEGES_PAYS,COMPETS,EUROCLUBS," +
  "libDiv,tagDiv,nouvellePartie,jouerJournee,intersaison,clubById,euroInit,vivierEuro,siegePays,viviersEuroDe,plateauEnCours," +
  "plateauHorsVivier," +
  "getG:function(){return G;},setG:function(x){G=x;}};";
const api = new Function(script + epilogue)();
const { PAYS, HONNEURS_PAYS, honneurEte, voitPays, NOMS, NOMS_ANG, NOMS_ITA, NOMS_DEU, NOMS_ESP, NOMS_POR, PRENOMS_POR, PRENOMS_GEN, ORIGINES,
  CLUBS_AMATEURS, CLUBS_AMATEURS_ANG, CLUBS_AMATEURS_DEU, CLUBS_AMATEURS_ESP, CLUBS_AMATEURS_POR, INCIDENTS, JAMAIS_CHAMPION,
  JAMAIS_CHAMPION_ESP, JAMAIS_CHAMPION_POR, CLUBS_POR, SAISONS, SIEGES_POR, SIEGES_ESP, SIEGES_PAYS, EUROCLUBS } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const extrait = l => l.slice(0, 6).join(", ") + (l.length > 6 ? " (+" + (l.length - 6) + ")" : "");
const CODES_POR = new Set(CLUBS_POR.map(c => c.id));
const ANS = Object.keys(SIEGES_POR).map(Number).sort((a, b) => a - b);

/* Le plateau portugais d'ESSAI : vingt clubs de première division, dont les trois codes partagés avec le vivier
   d'Europe (BEN, FCP, SPO), et vingt autres clubs de POR-A dessous. Effectifs PROCÉDURAUX, exprès : on teste le
   cadre, pas la donnée, qui viendra avec les saisons portugaises. */
const POR_D1 = ["BEN", "FCP", "SPO", "BOA", "BRG", "VGU", "MRT", "SGS", "BEL", "FAR",
  "GDC", "EAM", "VSE", "BEM", "GVI", "TIR", "PAC", "ESN", "ULE", "RIO"];
const POR_D2 = CLUBS_POR.map(c => c.id).filter(id => !POR_D1.includes(id)).slice(0, 20);
const PARTAGES = ["BEN", "FCP", "SPO"];
const CLE_POR = "POR-1995-96";
function ouvrePortugaise(clubId, an = 1995, compet) {
  const s = SIEGES_POR[Math.min(an, 2009)];
  SAISONS[CLE_POR] = {
    pays: "POR", an, titre: an + "-" + String((an + 1) % 100).padStart(2, "0"), nom: "Essai du harnais",
    d1: POR_D1, d2: POR_D2, starsD1: {}, starsD2: {},
    euroC1: s.C1, euroC2: s.C2, euroC3: s.C3,
    sous: "Saison d'essai, retirée aussitôt.",
  };
  api.nouvellePartie(clubId || POR_D1[0], CLE_POR);
  const G = api.getG();
  if (compet !== undefined) { G.euroCompet = compet; api.euroInit(); }
  return G;
}
function fermePortugaise() { delete SAISONS[CLE_POR]; }
function ouvreFrancaise(cle) { api.nouvellePartie(SAISONS[cle || api.SAISON_DEFAUT].d1[0], cle || api.SAISON_DEFAUT); return api.getG(); }

/* ===== A) la table des sièges portugais ===== */
console.log("A) SIEGES_POR : vingt saisons de Coupe d'Europe portugaise, relevées et non devinées");
{
  ok(ANS.length === 20 && ANS[0] === 1990 && ANS[19] === 2009,
    `la table couvre les vingt saisons du chantier, de ${ANS[0]}-91 à ${ANS[19]}-10`);
  const inconnus = [];
  for (const an of ANS) for (const k of ["C1", "C2", "C3"])
    for (const id of SIEGES_POR[an][k]) if (!CODES_POR.has(id)) inconnus.push(an + " " + k + " " + id);
  ok(inconnus.length === 0, `tous les codes sont de vrais clubs de CLUBS_POR${inconnus.length ? " — " + inconnus.join(", ") : ""}`);
  ok(ANS.every(an => ["C1", "C2", "C3"].every(k => Array.isArray(SIEGES_POR[an][k]))),
    "chaque saison porte ses trois compétitions, même vides");
  const croise = [];
  for (const an of ANS) {
    const vus = new Set();
    for (const k of ["C1", "C2", "C3"]) for (const id of SIEGES_POR[an][k]) { if (vus.has(id)) croise.push(an + " " + id); vus.add(id); }
  }
  ok(croise.length === 0, `aucun club n'est listé dans deux compétitions la même saison${croise.length ? " — " + croise.join(", ") : ""}`);
  const tailles = ANS.map(an => SIEGES_POR[an].C1.length + SIEGES_POR[an].C2.length + SIEGES_POR[an].C3.length);
  ok(Math.min(...tailles) === 4 && Math.max(...tailles) === 7,
    `la délégation portugaise va de quatre à sept clubs (${Math.min(...tailles)} à ${Math.max(...tailles)})`);
  const c2Vivants = ANS.filter(an => SIEGES_POR[an].C2.length > 0);
  ok(c2Vivants.length === 9 && c2Vivants.every(an => an <= 1998) && ANS.filter(an => an <= 1998).every(an => SIEGES_POR[an].C2.length === 1),
    `la Coupe des Coupes a un siège portugais chaque saison jusqu'en 1998-99 (${c2Vivants.length} saisons), après elle n'existe plus`);
  ok(ANS.every(an => SIEGES_POR[an].C1.length >= 1), "chaque saison a au moins un club portugais en C1, le champion");
  const faits = [
    [1990, "C1", "FCP", "Porto, champion 1989-90, joue la C1 1990-91"],
    [1990, "C2", "EAM", "l'Estrela da Amadora, vainqueur de la Taça 1990, joue la Coupe des Coupes 1990-91"],
    [1991, "C1", "BEN", "Benfica, champion 1990-91, joue la C1 1991-92"],
    [1998, "C2", "BRG", "Braga joue la dernière Coupe des Coupes, 1998-99, finaliste de la Taça derrière Porto"],
    [1999, "C3", "BEM", "Beira-Mar, vainqueur de la Taça 1999, joue la Coupe UEFA 1999-2000"],
    [2001, "C1", "BOA", "Boavista, champion 2000-01 pour la première fois, ouvre la C1 2001-02"],
    [2002, "C3", "LXS", "Leixões, finaliste de la Taça depuis la troisième division, joue la Coupe UEFA 2002-03"],
    [2008, "C1", "VGU", "le Vitória de Guimarães joue le tour préliminaire de la C1 2008-09"],
  ];
  for (const [an, k, id, dit] of faits) ok(SIEGES_POR[an][k].includes(id), dit);
  ok(SIEGES_POR[2000].C1.includes("FCP") && !SIEGES_POR[2000].C3.includes("FCP"),
    "Porto, reversé de la C1 2000-01 en Coupe UEFA, n'est listé qu'en C1");
  ok(SIEGES_PAYS.POR === SIEGES_POR, "le Portugal lit la ligne de son année de départ, comme les quatre autres pays");
  ok(SIEGES_PAYS.FR === null && SIEGES_PAYS.ANG === api.SIEGES_ANG && SIEGES_PAYS.ITA === api.SIEGES_ITA && SIEGES_PAYS.DEU === api.SIEGES_DEU && SIEGES_PAYS.ESP === SIEGES_ESP,
    "la France, l'Angleterre, l'Italie, l'Allemagne et l'Espagne gardent leur réglage");
}

/* ===== B) le plateau quitte le vivier, le tableau garde ses seize ===== */
console.log("\nB) Un club de première division portugaise n'est plus un adversaire d'Europe, et le tableau garde ses seize clubs");
try {
  const vivier = api.viviersEuroDe({ pays: "POR", d1: POR_D1, d2: POR_D2 }).map(c => c.id);
  ok(vivier.length === EUROCLUBS.length - 3,
    `le vivier perd ses trois clubs portugais partagés et tombe à ${vivier.length} au lieu de ${EUROCLUBS.length}`);
  ok(PARTAGES.every(id => !vivier.includes(id)), "Benfica, Porto et le Sporting ne sont plus dans le vivier");
  ok(vivier.includes("BAY") && vivier.includes("LIV"), "le reste est là, le Bayern et Liverpool compris");
  const vivierANG = api.viviersEuroDe({ pays: "ANG", d1: ["ARS", "LIV"], d2: [] }).map(c => c.id);
  ok(PARTAGES.every(id => vivierANG.includes(id)), "et une carrière anglaise garde les trois Portugais au vivier");

  const G = ouvrePortugaise("GVI", 1995);
  ok((G.europe || []).length === EUROCLUBS.length - 3, "une carrière portugaise ouvre sur le vivier amputé des trois");
  const plateau = api.plateauEnCours();
  ok(plateau.size === 40 && POR_D1.every(id => plateau.has(id)), "le plateau compte ses quarante clubs portugais");
  const doublons = G.europe.filter(c => plateau.has(c.id)).map(c => c.id);
  ok(doublons.length === 0, `aucun club du plateau ne traîne dans le vivier${doublons.length ? " — " + doublons.join(", ") : ""}`);
  fermePortugaise();

  for (const compet of ["C1", "C2", "C3"]) {
    for (const [clubId, cible] of [[SIEGES_POR[1995][compet][0], compet], ["GVI", null]]) {
      const H = ouvrePortugaise(clubId, 1995, cible);
      const quali = H.euroCompet === compet;
      const v = api.vivierEuro(compet, quali);
      const pl = api.plateauHorsVivier();
      const intrus = v.filter(id => pl.has(id) && !(SIEGES_POR[1995][compet] || []).includes(id) && id !== H.monClub);
      ok(v.length === 16 && new Set(v).size === 16, `${compet}, ${quali ? "qualifié" : "non qualifié"} : seize clubs distincts au départ (${v.length})`);
      ok(intrus.length === 0, `${compet}, ${quali ? "qualifié" : "non qualifié"} : seuls les sièges portugais de 1995 viennent du championnat${intrus.length ? " — " + intrus.join(", ") : ""}`);
      fermePortugaise();
    }
  }
  ouvrePortugaise("GVI", 1995);
  ok(api.siegePays("C1") === "FCP" && api.siegePays("C2") === "SPO" && api.siegePays("C3") === "BEN",
    "non qualifié en 1995-96 : Porto tient la C1, le Sporting la C2, Benfica la C3");
  fermePortugaise();
  ouvrePortugaise("GVI", 1991);
  ok(api.siegePays("C1") === "BEN", "en 1991-92, c'est Benfica qui tient la C1");
  fermePortugaise();
  ouvreFrancaise();
  const vFR = api.vivierEuro("C1", false);
  ok(vFR.length === 16 && vFR[15] === "NAN" && vFR.slice(0, 15).join("|") === api.COMPETS.C1.pool.join("|"),
    "non-régression française : le tableau de C1 se lit comme avant, le vivier puis Nantes");
} finally { fermePortugaise(); }

/* ===== C) les étés internationaux vus du Portugal ===== */
console.log("\nC) L'été international se raconte du Portugal, et un seul est un sacre");
{
  const anFR = Object.keys(HONNEURS_PAYS.FR).map(Number).sort((a, b) => a - b);
  const anPOR = Object.keys(HONNEURS_PAYS.POR || {}).map(Number).sort((a, b) => a - b);
  ok(anPOR.join(",") === anFR.join(","), `le Portugal raconte les mêmes étés que la France (${anPOR.length})`);
  const sales = anPOR.filter(a => /[<>"—]/.test(HONNEURS_PAYS.POR[a]) || HONNEURS_PAYS.POR[a].length < 120);
  ok(sales.length === 0, `aucune dépêche portugaise n'est bâclée ni ne porte de chevron, de guillemet droit ou de tiret long${sales.length ? " — " + sales.join(", ") : ""}`);
  const vainqueurs = { 1992: "Danemark", 1994: "Brésil", 1996: "Allemagne", 1998: "France", 2000: "France",
    2002: "Brésil", 2004: "Grèce", 2006: "Italie", 2008: "Espagne", 2010: "Espagne", 2012: "Espagne",
    2014: "Allemagne", 2016: "Portugal", 2018: "France", 2021: "Italie", 2023: "Argentine", 2024: "Espagne" };
  const faux = anPOR.filter(a => !new RegExp(vainqueurs[a], "i").test(HONNEURS_PAYS.POR[a]));
  ok(faux.length === 0, `l'été portugais nomme le même vainqueur que l'été français${faux.length ? " — " + faux.join(", ") : ""}`);
  const muets = anPOR.filter(a => !/Portugal/i.test(HONNEURS_PAYS.POR[a]));
  ok(muets.length === 0, `chaque été portugais parle du Portugal${muets.length ? " — " + muets.join(", ") : ""}`);
  const autres = anPOR.filter(a => [PAYS.FR, PAYS.ANG, PAYS.ITA, PAYS.DEU, PAYS.ESP].some(p => HONNEURS_PAYS.POR[a].includes(p.triomphe)) || /les Bleus/.test(HONNEURS_PAYS.POR[a]));
  ok(autres.length === 0, `aucun été portugais ne porte le marqueur de sacre d'un autre pays${autres.length ? " — " + autres.join(", ") : ""}`);
  const sacres = anPOR.filter(a => HONNEURS_PAYS.POR[a].includes(PAYS.POR.triomphe));
  ok(sacres.join(",") === "2016", `un seul été porte « ${PAYS.POR.triomphe} », 2016 (${sacres.join(",") || "aucun"})`);
  ok(/Éder/.test(HONNEURS_PAYS.POR[2016]) && /Stade de France/i.test(HONNEURS_PAYS.POR[2016]), "2016 : le Stade de France, et le but d'Éder");
  ok(/Charisteas/.test(HONNEURS_PAYS.POR[2004]) && /Luz/.test(HONNEURS_PAYS.POR[2004]), "2004 : la finale perdue à la Luz, sans marqueur");
  ok(/Bruxelles/.test(HONNEURS_PAYS.POR[2000]) && /Donetsk/.test(HONNEURS_PAYS.POR[2012]) && /Séville/.test(HONNEURS_PAYS.POR[2021]),
    "les éliminations sont là : Bruxelles en 2000, Donetsk en 2012, Séville en 2021");
  ok(/Salvador/.test(HONNEURS_PAYS.POR[2014]) && /Maroc/.test(HONNEURS_PAYS.POR[2023]), "et les déroutes : Salvador en 2014, le Maroc au Qatar");
  ok(HONNEURS_PAYS.FR[1998] === "ÉTÉ 98 · COUPE DU MONDE EN FRANCE : LA FRANCE CHAMPIONNE DU MONDE ! Un 3-0 en finale qui restera à jamais.",
    "non-régression française : l'été 98 est mot pour mot celui d'avant");
  ok(["FR", "ANG", "ITA", "DEU", "ESP"].every(c => Object.values(HONNEURS_PAYS[c]).every(t => !t.includes(PAYS.POR.triomphe))),
    "et aucun été d'un autre pays ne porte le marqueur portugais");
  voitPays("POR", 1995, false);
  const ePOR = honneurEte(2016);
  voitPays("FR", 1995, false);
  ok(ePOR === HONNEURS_PAYS.POR[2016] && honneurEte(2016) === HONNEURS_PAYS.FR[2016], "honneurEte rend l'été du pays regardé");
  const G = ouvrePortugaise("BEN", 2015);
  for (const j of api.clubById("BEN").joueurs) j.note = Math.max(j.note, 86);
  api.selections();
  api.intersaison();
  const recap = (G.recap || []).join(" | ");
  ok(recap.includes("LE PORTUGAL SACRÉ AU STADE DE FRANCE") && recap.includes("revient au club en CHAMPION"),
    "l'été 2016 d'une carrière portugaise sacre le Portugal, et ses internationaux rentrent en héros");
  fermePortugaise();
  const H = ouvrePortugaise("BEN", 2003);
  for (const j of api.clubById("BEN").joueurs) j.note = Math.max(j.note, 86);
  api.selections();
  api.intersaison();
  const r2 = (H.recap || []).join(" | ");
  ok(r2.includes("Charisteas") && !r2.includes("revient au club en CHAMPION"),
    "l'été 2004, finale perdue à domicile, ne fête personne");
  fermePortugaise();
}

/* ===== D) la sélection nationale ===== */
console.log("\nD) La sélection nationale est le Portugal");
{
  ok(PAYS.POR.nat === "POR", "le pays porte sa nationalité locale, POR");
  const G = ouvrePortugaise("BEN");
  voitPays("POR", 1995, true);
  ok(api.natPays() === "POR", "en carrière portugaise, la nationalité locale est POR");
  const c = api.clubById("BEN");
  const generes = c.joueurs.filter(j => !j.reel);
  ok(generes.length > 0 && generes.every(j => j.nat === "POR"), `les ${generes.length} joueurs générés de l'effectif sont portugais`);
  const local = c.joueurs[0], etranger = c.joueurs[1];
  local.note = 90; local.selA = false; delete local.nat;
  etranger.note = 90; etranger.selA = false; etranger.selVu = true; etranger.nat = "FR";
  api.selections();
  ok(local.selA === true && G.news.some(x => x.includes(etranger.nom) && /avec la France/.test(x)), "le Portugais qui passe 84 est appelé, le Français du vestiaire l'est par la France");
  fermePortugaise();
}

/* ===== E) les noms procéduraux ===== */
console.log("\nE) Un deuxième gardien portugais ne s'appelle ni Dubreuil, ni Ramsbottom, ni Achterkamp, ni Alcubierre");
{
  ok(NOMS_POR.length >= 50, `le vivier portugais compte ${NOMS_POR.length} patronymes`);
  ok(new Set(NOMS_POR).size === NOMS_POR.length, "aucun doublon à l'intérieur du vivier portugais");
  const communs = NOMS_POR.filter(n => NOMS.includes(n) || NOMS_ANG.includes(n) || NOMS_ITA.includes(n) || NOMS_DEU.includes(n) || NOMS_ESP.includes(n));
  ok(communs.length === 0, `aucun patronyme commun avec les viviers français, anglais, italien, allemand et espagnol${communs.length ? " — " + extrait(communs) : ""}`);
  const sales = NOMS_POR.concat(PRENOMS_POR).filter(n => /[<>"&'—]/.test(n));
  ok(sales.length === 0, `aucun nom ne porte de caractère qui ouvre une balise ni d'apostrophe${sales.length ? " — " + sales.join(", ") : ""}`);
  ok(api.NOMS_TOUS.length === NOMS.length + NOMS_ANG.length && NOMS_POR.every(n => api.NOMS_LUS.has(n)) && NOMS_ESP.every(n => api.NOMS_LUS.has(n)),
    "NOMS_TOUS reste l'union d'ANG-D, et la lecture (NOMS_LUS) connaît les patronymes portugais et espagnols");
  const cures = new Set();
  for (const m of script.matchAll(/\["([^"\]]{2,40}?)","[GDMA]"/g)) cures.add(m[1]);
  for (const m of script.matchAll(/"([A-ZÀ-Ý][^"]{1,30})":"/g)) cures.add(m[1]);
  const fam = new Set();
  for (const n of cures) { const p = n.split(" "); fam.add(p[p.length - 1]); if (p.length > 1) fam.add(p.slice(1).join(" ")); }
  const collisions = NOMS_POR.filter(n => fam.has(n));
  ok(collisions.length === 0,
    `aucun des ${NOMS_POR.length} patronymes portugais ne porte le nom d'un joueur curé (${fam.size} patronymes relevés)${collisions.length ? " — " + extrait(collisions) : ""}`);
  const trous = [];
  for (const i of PRENOMS_POR) for (const f of NOMS_POR) if (!api.prenomDe(i + " " + f)) trous.push(i + " " + f);
  ok(trous.length === 0, `les ${PRENOMS_POR.length * NOMS_POR.length} combinaisons portugaises ont un prénom${trous.length ? " — " + extrait(trous) : ""}`);
  ok(!PRENOMS_POR.some(i => /^[KQUWXYZ]\./.test(i)), "pas d'initiale rare en portugais (K, Q, U, W, X, Y, Z)");
  ok(ORIGINES.por && ORIGINES.por.length >= 6 && PRENOMS_GEN.por && PRENOMS_GEN.por.length >= 40,
    `l'origine portugaise a ${ORIGINES.por.length} récits et ${PRENOMS_GEN.por.length} prénoms`);
  const origFausse = NOMS_POR.filter(f => api.origineDuNom("M. " + f) !== "por");
  ok(origFausse.length === 0, `chaque patronyme portugais rend l'origine « por »${origFausse.length ? " — " + extrait(origFausse) : ""}`);
  ok(NOMS.every(f => api.origineDuNom("M. " + f) !== "por") && NOMS_ANG.every(f => api.origineDuNom("M. " + f) === "ang")
    && NOMS_ITA.every(f => api.origineDuNom("M. " + f) === "ita") && NOMS_DEU.every(f => api.origineDuNom("M. " + f) === "deu")
    && NOMS_ESP.every(f => api.origineDuNom("M. " + f) === "esp"),
    "et aucun patronyme français, anglais, italien, allemand ou espagnol ne change d'origine");
  const G = ouvrePortugaise("TIR");
  const patronyme = j => j.nom.split(" ").slice(1).join(" ");
  const tous = G.clubs.concat(G.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  const faux = tous.filter(j => !NOMS_POR.includes(patronyme(j)));
  ok(tous.length > 600 && faux.length === 0,
    `les ${tous.length} joueurs fabriqués des deux divisions portent un nom portugais${faux.length ? " — " + extrait(faux.map(j => j.nom)) : ""}`);
  const histoires = tous.filter(j => j.histoire);
  const recitAilleurs = histoires.filter(j => /Bondy|bretonne|lorrain|phocéenne|Hackney|Durham|Yorkshire|Naples|Sicile|Calabre|Ruhr|Bavière|Rostock|Cadix|Bilbao|Vallecas|Canaries/.test(j.histoire));
  ok(histoires.length > 0 && recitAilleurs.length === 0, `les ${histoires.length} biographies se passent au Portugal`);
  fermePortugaise();
  const H = ouvreFrancaise();
  const tousFR = H.clubs.concat(H.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  ok(!tousFR.some(j => NOMS_POR.includes(patronyme(j))), "non-régression française : aucun nom portugais fabriqué en Division 2");
}

/* ===== F) les petits clubs de la Taça ===== */
console.log("\nF) La Taça de Portugal se joue contre les petits clubs portugais");
{
  ok(CLUBS_AMATEURS_POR.length >= 24, `vingt-quatre petits clubs au minimum, la liste portugaise en compte ${CLUBS_AMATEURS_POR.length}`);
  const ids = api.AMATEURS_LECTURE_POR.map(a => a.id);
  ok(ids.length === api.AMATEURS_LECTURE.length + CLUBS_AMATEURS_POR.length && new Set(ids).size === ids.length,
    "la lecture (AMATEURS_LECTURE_POR) balaie les six listes, et aucun identifiant n'y est partagé");
  ok(api.AMATEURS_LECTURE.length === api.AMATEURS_LUS.length + CLUBS_AMATEURS_ESP.length,
    "AMATEURS_LECTURE reste l'union d'ESP-B, comme AMATEURS_LUS celle de DEU-B");
  ok(CLUBS_AMATEURS_POR.every(a => api.estAmateur(a.id) && api.amaById(a.id) === a), "et un petit club portugais se relit par son identifiant");
  ok(CLUBS_AMATEURS_ESP.every(a => api.estAmateur(a.id) && api.amaById(a.id) === a), "un petit club espagnol aussi");
  const champs = CLUBS_AMATEURS_POR.filter(a => !a.id || !a.nom || !a.ville || !(a.force >= 41 && a.force <= 50));
  ok(champs.length === 0, `chaque club a son nom, sa ville et une force dans la fourchette 41-50${champs.length ? " — " + extrait(champs.map(a => a.id)) : ""}`);
  const sales = CLUBS_AMATEURS_POR.filter(a => /[<>"&']/.test(a.nom + a.ville));
  ok(sales.length === 0, `aucun nom ne porte d'esperluette, d'apostrophe ni de chevron${sales.length ? " — " + extrait(sales.map(a => a.nom)) : ""}`);
  const pros = CLUBS_POR.map(c => c.nom);
  const nu = n => n.replace(/^(FC|CD|AD|SC|UD|SU|GD|CF|SL|CS|Clube|Sporting)\s+/, "").replace(/\s+(FC|SC|FC Lisboa|de Lisboa|de Évora|de Lourosa)$/, "");
  const deja = CLUBS_AMATEURS_POR.filter(a => pros.some(n => n === a.nom || nu(n) === nu(a.nom)));
  ok(deja.length === 0, `aucun n'est l'un des soixante-quatre clubs de POR-A${deja.length ? " — " + extrait(deja.map(a => a.nom)) : ""}`);
  const G = ouvrePortugaise("MRT");
  const idsPOR = new Set(CLUBS_AMATEURS_POR.map(a => a.id));
  const petits = G.coupe.vivants.filter(id => api.estAmateur(id));
  ok(petits.length === 24 && petits.every(id => idsPOR.has(id)), `le tableau portugais compte vingt-quatre petits clubs, tous portugais (${petits.length})`);
  ok(idsPOR.has(G.coupe.poucetId), "le Petit Poucet est portugais");
  fermePortugaise();
  const H = ouvreFrancaise();
  const idsFR = new Set(CLUBS_AMATEURS.map(a => a.id));
  const pFR = H.coupe.vivants.filter(id => api.estAmateur(id));
  ok(pFR.length === 24 && pFR.every(id => idsFR.has(id)), "non-régression française : vingt-quatre villages, tous français");
}

/* ===== G) les incidents propres à un pays ===== */
console.log("\nG) Ni Minitel ni bac au Portugal, mais la taupe du quotidien sportif et les exames nacionais");
{
  const carte = id => INCIDENTS.find(i => i.id === id);
  const toup = carte("toupeira"), ex = carte("exames"), taupe = carte("taupe_tabloid"), alev = carte("alevels");
  ok(toup && toup.pays === "POR" && ex && ex.pays === "POR", "les deux jumeaux portugais existent et sont réservés au Portugal");
  ok(toup.poids === taupe.poids && toup.choix.length === taupe.choix.length,
    "la taupe portugaise a le poids et les choix de ses jumelles");
  ok(ex.poids === alev.poids && ex.pondJeune === alev.pondJeune && ex.choix.length === alev.choix.length && ex.bon === alev.bon,
    "les exames nacionais ont le poids, la pondération des jeunes et les choix du bac et de ses jumeaux");
  ok(String(toup.test) === String(taupe.test) && String(ex.test) === String(alev.test), "et les mêmes conditions de tirage");
  const G = ouvrePortugaise("BOA");
  const vus = new Set();
  for (let i = 0; i < 1500; i++) { G.incidentsRecents = []; const r = api.tireIncident(); if (r && r.inc) vus.add(r.inc.id); }
  ok(!["minitel_corbeau", "bac", "taupe_tabloid", "alevels", "talpa_rosa", "maturita", "maulwurf", "abitur", "topo", "selectividad"].some(id => vus.has(id)),
    `sur ${vus.size} cartes vues au Portugal, ni le Minitel, ni le bac, ni le tabloïd, ni rien d'italien, d'allemand ou d'espagnol`);
  ok(vus.has("toupeira"), "mais bien la taupe du quotidien sportif");
  const sujet = api.clubById(G.monClub).joueurs;
  const rendus = [];
  for (const id of ["parfum", "bebe_celebration", "vhs_espion", "chasse", "toupeira", "exames"]) {
    const inc = carte(id);
    for (const ch of inc.choix) for (let n = 0; n < 6; n++) rendus.push(String(ch.issue(sujet[0], sujet[1])));
  }
  const restes = rendus.filter(t => /France|français|Angleterre|Italie|Allemagne|Espagne/i.test(t));
  ok(restes.length === 0, `les ${rendus.length} dénouements rendus au Portugal ne disent ni France, ni Angleterre, ni Italie, ni Allemagne, ni Espagne${restes.length ? " — " + extrait(restes) : ""}`);
  ok(rendus.some(t => /Portugal/.test(t)), "et plusieurs disent « Portugal »");
  fermePortugaise();
  ouvreFrancaise();
  const vusFR = new Set();
  for (let i = 0; i < 1500; i++) { api.getG().incidentsRecents = []; const r = api.tireIncident(); if (r && r.inc) vusFR.add(r.inc.id); }
  ok(!vusFR.has("toupeira") && !vusFR.has("exames"), "non-régression française : aucune carte portugaise en France");
}

/* ===== H) les éternels seconds ===== */
console.log("\nH) Jamais champion du Portugal, et Boavista qui l'est enfin");
{
  const champions = ["BEN", "FCP", "SPO", "BEL"];
  const fantomes = [...JAMAIS_CHAMPION_POR].filter(id => !CODES_POR.has(id));
  ok(fantomes.length === 0, `tous les jamais-champions existent dans CLUBS_POR${fantomes.length ? " — " + extrait(fantomes) : ""}`);
  ok(champions.every(id => CODES_POR.has(id) && !JAMAIS_CHAMPION_POR.has(id)), "les quatre clubs déjà champions avant 1990 n'y sont pas");
  ok(JAMAIS_CHAMPION_POR.size === 60 && champions.length + JAMAIS_CHAMPION_POR.size === CLUBS_POR.length,
    `les deux listes couvrent les soixante-quatre clubs sans trou (${champions.length} + ${JAMAIS_CHAMPION_POR.size})`);
  const pt = api.PREMIER_TITRE_PAYS.POR;
  ok(JAMAIS_CHAMPION_POR.has("BOA") && pt.BOA === 2000 && Object.keys(pt).length === 1,
    "Boavista (2000-01) est le seul à décrocher son premier titre dans la fenêtre");
  voitPays("POR", 2000, false);
  ok(api.jamaisChampion("BOA", 2000) && !api.jamaisChampion("BOA", 2001), "au Portugal : Boavista est maudit en 2000-01, plus après");
  ok(api.jamaisChampion("BRG", 2009) && api.jamaisChampion("VGU", 1995), "Braga et Guimarães restent maudits");
  ok(!api.jamaisChampion("BEN", 2000) && !api.jamaisChampion("BEL", 1995) && !api.jamaisChampion("AJA", 1995) && !api.jamaisChampion("DEP", 1995),
    "Benfica et Belenenses non, et un code français ou espagnol ne répond pas au registre portugais");
  voitPays("ESP", 1999, false);
  ok(api.jamaisChampion("DEP", 1999) && !api.jamaisChampion("DEP", 2000) && JAMAIS_CHAMPION_ESP.size === 78,
    "non-régression espagnole : le Deportivo maudit en 1999-2000, soixante-dix-huit clubs");
  voitPays("FR", 1995, false);
  ok(api.jamaisChampion("AJA", 1994) && !api.jamaisChampion("AJA", 1996) && JAMAIS_CHAMPION.size === 15,
    "non-régression française : Auxerre maudit avant 1995, le registre intact");
}

/* ===== I) une saison portugaise entière ===== */
console.log("\nI) Une saison jouée pour de vrai au Portugal");
{
  const G = ouvrePortugaise("VSE", 1995);
  let erreur = null;
  try { for (let i = 0; i < 38; i++) api.jouerJournee(); api.intersaison(); for (let i = 0; i < 10; i++) api.jouerJournee(); }
  catch (e) { erreur = e; }
  ok(!erreur, "trente-huit journées portugaises, une intersaison et dix journées de plus, sans une exception" + (erreur ? " — " + erreur.message : ""));
  const patronyme = j => j.nom.split(" ").slice(1).join(" ");
  const tous = G.clubs.concat(G.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  const intrus = tous.filter(j => !NOMS_POR.includes(patronyme(j)));
  ok(intrus.length === 0, `après l'intersaison, les ${tous.length} joueurs fabriqués portent toujours des noms portugais${intrus.length ? " — " + extrait(intrus.map(j => j.nom)) : ""}`);
  const idsPOR = new Set(CLUBS_AMATEURS_POR.map(a => a.id));
  const petits = (G.coupe.vivants || []).filter(id => api.estAmateur(id));
  ok(petits.every(id => idsPOR.has(id)), "le nouveau tableau de coupe est portugais lui aussi");
  /* Même exception documentée qu'ailleurs : le recruteur portugais n'existe pas encore, et ses étiquettes de profil
     sont des clés de sauvegarde. */
  const lignes = (G.news || []).concat(G.presse || [], G.recap || []).map(String);
  const restes = lignes.map(t => t.replace(/\((?:Angleterre|France|Italie|Allemagne|Espagne)\)/g, "")).filter(t => /\bFrance\b|français|Angleterre|anglais|\bItalie\b|italien|Allemagne|allemand|Espagne|espagnol/i.test(t) &&
    !/\(Français (?:de l'étranger|en quête de come-back)\)/.test(t) && !/ÉTÉ \d+ ·/.test(t));
  ok(restes.length === 0,
    "rien de ce que la saison a écrit ne nomme la France, l'Angleterre, l'Italie, l'Allemagne ou l'Espagne, hors étiquettes du recruteur et étés internationaux" + (restes.length ? " — " + extrait(restes) : ""));
  fermePortugaise();
}

/* ===== J) les libellés ===== */
console.log("\nJ) Les divisions portugaises changent de nom avec l'année, la coupe non");
{
  voitPays("POR", 1995, false);
  const l = (n, a) => api.libDiv(n, a);
  ok(l(1, 1990) === "Primeira Divisão" && l(1, 1998) === "Primeira Divisão" && l(1, 1999) === "Primeira Liga" && l(1, 2025) === "Primeira Liga",
    "l'élite : Primeira Divisão jusqu'en 1998-99, Primeira Liga ensuite");
  ok(l(2, 1990) === "Divisão de Honra" && l(2, 1999) === "Segunda Liga" && l(2, 2004) === "Segunda Liga" && l(2, 2005) === "Liga de Honra"
    && l(2, 2011) === "Liga de Honra" && l(2, 2012) === "Segunda Liga" && l(2, 2015) === "LigaPro" && l(2, 2019) === "LigaPro" && l(2, 2020) === "Liga Portugal 2",
    "le deuxième échelon : Divisão de Honra, Segunda Liga, Liga de Honra, Segunda Liga, LigaPro, Liga Portugal 2");
  ok(api.tagDiv(1, 1995) === "PD" && api.tagDiv(1, 2000) === "PL" && api.tagDiv(2, 1995) === "DH" && api.tagDiv(2, 2007) === "LH",
    "et les étiquettes courtes suivent");
  ok(PAYS.POR.coupe === "Taça de Portugal" && PAYS.POR.nom === "Portugal", "la coupe est la Taça de Portugal, et le pays s'appelle Portugal (le vivier d'Europe le lit ainsi)");
  voitPays("FR", 1995, false);
  ok(api.libDiv(1, 1995) === "Division 1" && api.libDiv(1, 2005) === "Ligue 1", "non-régression française : Division 1 puis Ligue 1");
}

console.log(FAILS ? "\n✗ " + FAILS + " CONTRÔLE(S) EN ÉCHEC" : "\n✓ TOUT EST VERT");
process.exit(FAILS ? 1 : 0);
