/* Harnais de validation — LE CADRE ESPAGNOL (ESP-B, v3.96, tâche de nuit du 24/12/2026)
   Deuxième étape du lot structure qui précède l'Espagne, calquée sur DEU-B (harness-textes-deu.cjs). Aucune
   saison espagnole n'est encore jouable : on vérifie ici le cadre sur un plateau d'ESSAI bâti avec les vrais clubs
   d'ESP-A, et SURTOUT qu'une partie française ne change pas d'un caractère.
   A) SIEGES_ESP : vingt saisons de Coupe d'Europe espagnole, relevées et non devinées
   B) le plateau espagnol quitte le vivier d'Europe, et le tableau garde ses seize clubs
   C) les étés internationaux vus d'Espagne, et quatre sacres : 2008, 2010, 2012 et 2024
   D) la sélection nationale appelle les Espagnols
   E) les noms procéduraux espagnols, contrôlés contre tous les noms curés du fichier
   F) les petits clubs de la Copa del Rey
   G) les incidents propres à un pays : la taupe du quotidien sportif et la selectividad
   H) les éternels seconds espagnols, et le premier titre du Deportivo
   I) une saison espagnole entière, jouée pour de vrai, sans un mot de France
   Usage : node harness-textes-esp.cjs                                                                  */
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
  "NOMS,NOMS_ANG,NOMS_ITA,NOMS_DEU,NOMS_ESP,PRENOMS_ESP,NOMS_TOUS,NOMS_LUS,PRENOMS_GEN,ORIGINES,origineDuNom,prenomDe," +
  "CLUBS_AMATEURS,CLUBS_AMATEURS_ANG,CLUBS_AMATEURS_ITA,CLUBS_AMATEURS_DEU,CLUBS_AMATEURS_ESP,AMATEURS_TOUS,AMATEURS_LUS,AMATEURS_LECTURE,estAmateur,amaById," +
  "INCIDENTS,tireIncident,selections,jamaisChampion,JAMAIS_CHAMPION,JAMAIS_CHAMPION_ANG,JAMAIS_CHAMPION_DEU,JAMAIS_CHAMPION_ESP," +
  "PREMIER_TITRE_PAYS,JAMAIS_CHAMPION_ITA,CLUBS_ESP,CLUBS_DEU,CLUBS_ANG,SAISONS,SAISON_DEFAUT,SIEGES_ESP,SIEGES_DEU,SIEGES_ITA,SIEGES_ANG,SIEGES_PAYS,COMPETS,EUROCLUBS," +
  "nouvellePartie,jouerJournee,intersaison,clubById,euroInit,vivierEuro,siegePays,viviersEuroDe,plateauEnCours," +
  "plateauHorsVivier," +
  "getG:function(){return G;},setG:function(x){G=x;}};";
const api = new Function(script + epilogue)();
const { PAYS, HONNEURS_PAYS, honneurEte, voitPays, NOMS, NOMS_ANG, NOMS_ITA, NOMS_DEU, NOMS_ESP, PRENOMS_ESP, PRENOMS_GEN, ORIGINES,
  CLUBS_AMATEURS, CLUBS_AMATEURS_ANG, CLUBS_AMATEURS_DEU, CLUBS_AMATEURS_ESP, INCIDENTS, JAMAIS_CHAMPION, JAMAIS_CHAMPION_ANG,
  JAMAIS_CHAMPION_ESP, CLUBS_ESP, CLUBS_DEU, CLUBS_ANG, SAISONS, SIEGES_ESP, SIEGES_PAYS, EUROCLUBS } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const extrait = l => l.slice(0, 6).join(", ") + (l.length > 6 ? " (+" + (l.length - 6) + ")" : "");
const CODES_ESP = new Set(CLUBS_ESP.map(c => c.id));
const ANS = Object.keys(SIEGES_ESP).map(Number).sort((a, b) => a - b);

/* Le plateau espagnol d'ESSAI : vingt clubs de Primera, dont les six codes partagés avec le vivier d'Europe
   (RMA, BAR, SEV, BET, DEP, ZAR), et vingt autres clubs d'ESP-A dessous. Effectifs PROCÉDURAUX, exprès : on teste le
   cadre, pas la donnée, qui viendra avec les saisons espagnoles. */
const ESP_D1 = ["RMA", "BAR", "SEV", "BET", "DEP", "ZAR", "VCF", "ATM", "ATH", "RSO",
  "CLT", "ESY", "MLL", "OVI", "SPG", "TEN", "RAC", "VLL", "OSA", "ALV"];
const ESP_D2 = CLUBS_ESP.map(c => c.id).filter(id => !ESP_D1.includes(id)).slice(0, 20);
const PARTAGES = ["RMA", "BAR", "SEV", "BET", "DEP", "ZAR"];
const CLE_ESP = "ESP-1995-96";
function ouvreEspagnole(clubId, an = 1995, compet) {
  SAISONS[CLE_ESP] = {
    pays: "ESP", an, titre: an + "-" + String((an + 1) % 100).padStart(2, "0"), nom: "Essai du harnais",
    d1: ESP_D1, d2: ESP_D2, starsD1: {}, starsD2: {},
    euroC1: SIEGES_ESP[an].C1, euroC2: SIEGES_ESP[an].C2, euroC3: SIEGES_ESP[an].C3,
    sous: "Saison d'essai, retirée aussitôt.",
  };
  api.nouvellePartie(clubId || ESP_D1[0], CLE_ESP);
  const G = api.getG();
  if (compet !== undefined) { G.euroCompet = compet; api.euroInit(); }
  return G;
}
function fermeEspagnole() { delete SAISONS[CLE_ESP]; }
function ouvreFrancaise(cle) { api.nouvellePartie(SAISONS[cle || api.SAISON_DEFAUT].d1[0], cle || api.SAISON_DEFAUT); return api.getG(); }

/* ===== A) la table des sièges espagnols ===== */
console.log("A) SIEGES_ESP : vingt saisons de Coupe d'Europe espagnole, relevées et non devinées");
{
  ok(ANS.length === 20 && ANS[0] === 1990 && ANS[19] === 2009,
    `la table couvre les vingt saisons du chantier, de ${ANS[0]}-91 à ${ANS[19]}-10`);
  const inconnus = [];
  for (const an of ANS) for (const k of ["C1", "C2", "C3"])
    for (const id of SIEGES_ESP[an][k]) if (!CODES_ESP.has(id)) inconnus.push(an + " " + k + " " + id);
  ok(inconnus.length === 0, `tous les codes sont de vrais clubs de CLUBS_ESP${inconnus.length ? " — " + inconnus.join(", ") : ""}`);
  ok(ANS.every(an => ["C1", "C2", "C3"].every(k => Array.isArray(SIEGES_ESP[an][k]))),
    "chaque saison porte ses trois compétitions, même vides");
  const croise = [];
  for (const an of ANS) {
    const vus = new Set();
    for (const k of ["C1", "C2", "C3"]) for (const id of SIEGES_ESP[an][k]) { if (vus.has(id)) croise.push(an + " " + id); vus.add(id); }
  }
  ok(croise.length === 0, `aucun club n'est listé dans deux compétitions la même saison${croise.length ? " — " + croise.join(", ") : ""}`);
  const tailles = ANS.map(an => SIEGES_ESP[an].C1.length + SIEGES_ESP[an].C2.length + SIEGES_ESP[an].C3.length);
  ok(Math.min(...tailles) === 5 && Math.max(...tailles) === 9,
    `la délégation espagnole va de cinq à neuf clubs (${Math.min(...tailles)} à ${Math.max(...tailles)})`);
  const c2Vivants = ANS.filter(an => SIEGES_ESP[an].C2.length > 0);
  ok(c2Vivants.length === 9 && c2Vivants.every(an => an <= 1998),
    `la Coupe des Coupes n'a de siège espagnol que jusqu'en 1998-99 (${c2Vivants.length} saisons), après elle n'existe plus`);
  ok(ANS.every(an => SIEGES_ESP[an].C1.length >= 1), "chaque saison a au moins un club espagnol en C1, le champion");
  const reserves = ["RMC", "BRB", "BAT", "ATB", "MAB", "SVB", "VLB", "AML"];
  ok(ANS.every(an => ["C1", "C2", "C3"].every(k => !SIEGES_ESP[an][k].some(id => reserves.includes(id)))),
    "aucune équipe réserve ne joue l'Europe");
  // quelques faits nommés, chacun relevé sur le tableau de participants de son édition
  const faits = [
    [1990, "C1", "RMA", "le Real Madrid, champion 1989-90, joue la C1 1990-91"],
    [1990, "C2", "BAR", "le Barça, vainqueur de la Copa 1990, joue la Coupe des Coupes 1990-91"],
    [1992, "C1", "BAR", "le Barça, champion et tenant du titre, ouvre la C1 1992-93"],
    [1995, "C2", "ZAR", "le Real Saragosse, vainqueur de la Coupe des Coupes 1995, la rejoue en 1995-96"],
    [1996, "C1", "ATM", "l'Atlético, vainqueur du doublé 1995-96, joue la C1 1996-97"],
    [1998, "C2", "MLL", "Majorque joue la dernière Coupe des Coupes, 1998-99"],
    [1998, "C3", "VCF", "Valence entre en Coupe UEFA 1998-99 par l'Intertoto"],
    [1999, "C1", "MLL", "Majorque, troisième de la Liga, joue le tour préliminaire de la C1 1999-2000"],
    [2000, "C1", "DEP", "le Deportivo, champion 1999-2000 pour la première fois, ouvre la C1 2000-01"],
    [2000, "C3", "RAY", "le Rayo Vallecano entre en Coupe UEFA 2000-01 par le fair-play"],
    [2007, "C3", "GET", "Getafe, finaliste de la Copa, joue la Coupe UEFA 2007-08"],
    [2009, "C3", "ATH", "l'Athletic, finaliste de la Copa derrière le Barça du triplé, joue la Ligue Europa 2009-10"],
  ];
  for (const [an, k, id, dit] of faits) ok(SIEGES_ESP[an][k].includes(id), dit);
  ok(SIEGES_ESP[1998].C1.join() === "BAR,ATH,RMA", "la C1 1998-99 suit le classement : le Barça, l'Athletic, puis le Real Madrid, tenant du titre");
  ok(SIEGES_ESP[2006].C1.includes("OSA") && !SIEGES_ESP[2006].C3.includes("OSA"),
    "Osasuna, éliminé au tour préliminaire de la C1 2006-07 et reversé en Coupe UEFA, n'est listé qu'en C1");
  ok(SIEGES_PAYS.ESP === SIEGES_ESP, "l'Espagne lit la ligne de son année de départ, comme l'Angleterre, l'Italie et l'Allemagne");
  ok(SIEGES_PAYS.FR === null && SIEGES_PAYS.ANG === api.SIEGES_ANG && SIEGES_PAYS.ITA === api.SIEGES_ITA && SIEGES_PAYS.DEU === api.SIEGES_DEU,
    "la France, l'Angleterre, l'Italie et l'Allemagne gardent leur réglage");
}

/* ===== B) le plateau quitte le vivier, le tableau garde ses seize ===== */
console.log("\nB) Un club de Primera n'est plus un adversaire d'Europe, et le tableau garde ses seize clubs");
try {
  const vivier = api.viviersEuroDe({ pays: "ESP", d1: ESP_D1, d2: ESP_D2 }).map(c => c.id);
  ok(vivier.length === EUROCLUBS.length - 6,
    `le vivier perd ses six clubs espagnols partagés et tombe à ${vivier.length} au lieu de ${EUROCLUBS.length}`);
  ok(PARTAGES.every(id => !vivier.includes(id)), "le Real, le Barça, Séville, le Betis, le Deportivo et Saragosse ne sont plus dans le vivier");
  ok(vivier.includes("BAY") && vivier.includes("LIV"), "le reste est là, le Bayern et Liverpool compris");
  const vivierANG = api.viviersEuroDe({ pays: "ANG", d1: ["ARS", "LIV"], d2: [] }).map(c => c.id);
  ok(PARTAGES.every(id => vivierANG.includes(id)), "et une carrière anglaise garde les six Espagnols au vivier");

  const G = ouvreEspagnole("OVI", 1995);
  ok((G.europe || []).length === EUROCLUBS.length - 6, "une carrière espagnole ouvre sur le vivier amputé des six");
  const plateau = api.plateauEnCours();
  ok(plateau.size === 40 && ESP_D1.every(id => plateau.has(id)), "le plateau compte ses quarante clubs espagnols");
  const doublons = G.europe.filter(c => plateau.has(c.id)).map(c => c.id);
  ok(doublons.length === 0, `aucun club du plateau ne traîne dans le vivier${doublons.length ? " — " + doublons.join(", ") : ""}`);
  fermeEspagnole();

  for (const compet of ["C1", "C2", "C3"]) {
    for (const [clubId, cible] of [[SIEGES_ESP[1995][compet][0], compet], ["OVI", null]]) {
      const H = ouvreEspagnole(clubId, 1995, cible);
      const quali = H.euroCompet === compet;
      const v = api.vivierEuro(compet, quali);
      const pl = api.plateauHorsVivier();
      const intrus = v.filter(id => pl.has(id) && !(SIEGES_ESP[1995][compet] || []).includes(id) && id !== H.monClub);
      ok(v.length === 16 && new Set(v).size === 16, `${compet}, ${quali ? "qualifié" : "non qualifié"} : seize clubs distincts au départ (${v.length})`);
      ok(intrus.length === 0, `${compet}, ${quali ? "qualifié" : "non qualifié"} : seuls les sièges espagnols de 1995 viennent du championnat${intrus.length ? " — " + intrus.join(", ") : ""}`);
      fermeEspagnole();
    }
  }
  const I = ouvreEspagnole("OVI", 1995);
  ok(api.siegePays("C1") === "RMA" && api.siegePays("C2") === "DEP" && api.siegePays("C3") === "BET",
    "non qualifié en 1995-96 : le Real tient la C1, le Deportivo la C2, le Betis la C3");
  fermeEspagnole();
  const J = ouvreEspagnole("OVI", 1991);
  ok(api.siegePays("C1") === "BAR", "en 1991-92, c'est le Barça qui tient la C1");
  fermeEspagnole();
  // la France ne bouge pas : son tableau de C1 est celui d'avant, le vivier puis Nantes
  ouvreFrancaise();
  const vFR = api.vivierEuro("C1", false);
  ok(vFR.length === 16 && vFR[15] === "NAN" && vFR.slice(0, 15).join("|") === api.COMPETS.C1.pool.join("|"),
    "non-régression française : le tableau de C1 se lit comme avant, le vivier puis Nantes");
} finally { fermeEspagnole(); }

/* ===== C) les étés internationaux vus d'Espagne ===== */
console.log("\nC) L'été international se raconte d'Espagne, et quatre sont des sacres");
{
  const anFR = Object.keys(HONNEURS_PAYS.FR).map(Number).sort((a, b) => a - b);
  const anESP = Object.keys(HONNEURS_PAYS.ESP || {}).map(Number).sort((a, b) => a - b);
  ok(anESP.join(",") === anFR.join(","), `l'Espagne raconte les mêmes étés que la France (${anESP.length})`);
  const sales = anESP.filter(a => /[<>"—]/.test(HONNEURS_PAYS.ESP[a]) || HONNEURS_PAYS.ESP[a].length < 120);
  ok(sales.length === 0, `aucune dépêche espagnole n'est bâclée ni ne porte de chevron, de guillemet droit ou de tiret long${sales.length ? " — " + sales.join(", ") : ""}`);
  const vainqueurs = { 1992: "Danemark", 1994: "Brésil", 1996: "Allemagne", 1998: "France", 2000: "France",
    2002: "Brésil", 2004: "Grèce", 2006: "Italie", 2008: "Espagne", 2010: "Espagne", 2012: "Espagne",
    2014: "Allemagne", 2016: "Portugal", 2018: "France", 2021: "Italie", 2023: "Argentine", 2024: "Espagne" };
  const faux = anESP.filter(a => !new RegExp(vainqueurs[a], "i").test(HONNEURS_PAYS.ESP[a]));
  ok(faux.length === 0, `l'été espagnol nomme le même vainqueur que l'été français${faux.length ? " — " + faux.join(", ") : ""}`);
  const muets = anESP.filter(a => !/Espagne/i.test(HONNEURS_PAYS.ESP[a]));
  ok(muets.length === 0, `chaque été espagnol parle de l'Espagne${muets.length ? " — " + muets.join(", ") : ""}`);
  const autres = anESP.filter(a => [PAYS.FR, PAYS.ANG, PAYS.ITA, PAYS.DEU].some(p => HONNEURS_PAYS.ESP[a].includes(p.triomphe)) || /les Bleus/.test(HONNEURS_PAYS.ESP[a]));
  ok(autres.length === 0, `aucun été espagnol ne porte le marqueur de sacre d'un autre pays${autres.length ? " — " + autres.join(", ") : ""}`);
  const sacres = anESP.filter(a => HONNEURS_PAYS.ESP[a].includes(PAYS.ESP.triomphe));
  ok(sacres.join(",") === "2008,2010,2012,2024", `quatre étés portent « ${PAYS.ESP.triomphe} », 2008, 2010, 2012 et 2024 (${sacres.join(",") || "aucun"})`);
  ok(/Torres/.test(HONNEURS_PAYS.ESP[2008]) && /Vienne/i.test(HONNEURS_PAYS.ESP[2008]), "2008 : Vienne, et la frappe de Torres");
  ok(/Iniesta/.test(HONNEURS_PAYS.ESP[2010]) && /Johannesburg/i.test(HONNEURS_PAYS.ESP[2010]), "2010 : Johannesburg, et le but d'Iniesta");
  ok(/Kiev/i.test(HONNEURS_PAYS.ESP[2012]) && /Oyarzabal/.test(HONNEURS_PAYS.ESP[2024]) && /Berlin/i.test(HONNEURS_PAYS.ESP[2024]),
    "2012 : Kiev ; 2024 : Berlin, et le but d'Oyarzabal");
  ok(/Gwangju/.test(HONNEURS_PAYS.ESP[2002]) && /Bruges/.test(HONNEURS_PAYS.ESP[2000]) && /Wembley/.test(HONNEURS_PAYS.ESP[2021]),
    "les éliminations sont là, sans marqueur : Bruges en 2000, Gwangju en 2002, Wembley en 2021");
  ok(/Salvador/.test(HONNEURS_PAYS.ESP[2014]) && /Maroc/.test(HONNEURS_PAYS.ESP[2023]), "et les déroutes : Salvador en 2014, le Maroc au Qatar");
  ok(HONNEURS_PAYS.FR[1998] === "ÉTÉ 98 · COUPE DU MONDE EN FRANCE : LA FRANCE CHAMPIONNE DU MONDE ! Un 3-0 en finale qui restera à jamais.",
    "non-régression française : l'été 98 est mot pour mot celui d'avant");
  ok(["FR", "ANG", "ITA", "DEU"].every(c => Object.values(HONNEURS_PAYS[c]).every(t => !t.includes(PAYS.ESP.triomphe))),
    "et aucun été d'un autre pays ne porte le marqueur espagnol");
  voitPays("ESP", 1995, false);
  const eESP = honneurEte(2010);
  voitPays("FR", 1995, false);
  ok(eESP === HONNEURS_PAYS.ESP[2010] && honneurEte(2010) === HONNEURS_PAYS.FR[2010], "honneurEte rend l'été du pays regardé");
  // sur le terrain : l'été 2008 d'une carrière espagnole fête ses internationaux
  const G = ouvreEspagnole("RMA", 2007);
  for (const j of api.clubById("RMA").joueurs) j.note = Math.max(j.note, 86);
  api.selections();
  api.intersaison();
  const recap = (G.recap || []).join(" | ");
  ok(recap.includes("L'ESPAGNE SACRÉE À VIENNE") && recap.includes("revient au club en CHAMPION"),
    "l'été 2008 d'une carrière espagnole sacre l'Espagne, et ses internationaux rentrent en héros");
  fermeEspagnole();
  const H = ouvreEspagnole("RMA", 2001);
  for (const j of api.clubById("RMA").joueurs) j.note = Math.max(j.note, 86);
  api.selections();
  api.intersaison();
  const r2 = (H.recap || []).join(" | ");
  ok(r2.includes("Gwangju") && !r2.includes("revient au club en CHAMPION"),
    "l'été 2002, quart de finale perdu, ne fête personne");
  fermeEspagnole();
}

/* ===== D) la sélection nationale ===== */
console.log("\nD) La sélection nationale est l'Espagne");
{
  ok(PAYS.ESP.nat === "ESP", "le pays porte sa nationalité locale, ESP");
  const G = ouvreEspagnole("RMA");
  voitPays("ESP", 1995, true);
  ok(api.natPays() === "ESP", "en carrière espagnole, la nationalité locale est ESP");
  const c = api.clubById("RMA");
  const generes = c.joueurs.filter(j => !j.reel);
  ok(generes.length > 0 && generes.every(j => j.nat === "ESP"), `les ${generes.length} joueurs générés de l'effectif sont espagnols`);
  const local = c.joueurs[0], etranger = c.joueurs[1];
  local.note = 90; local.selA = false; delete local.nat;
  etranger.note = 90; etranger.selA = false; etranger.selVu = true; etranger.nat = "FR";
  api.selections();
  ok(local.selA === true && G.news.some(x => x.includes(etranger.nom) && /avec la France/.test(x)), "l'Espagnol qui passe 84 est appelé, le Français du vestiaire l'est par la France");
  fermeEspagnole();
}

/* ===== E) les noms procéduraux ===== */
console.log("\nE) Un deuxième gardien espagnol ne s'appelle ni Dubreuil, ni Ramsbottom, ni Abbracciavento, ni Achterkamp");
{
  ok(NOMS_ESP.length >= 50, `le vivier espagnol compte ${NOMS_ESP.length} patronymes`);
  ok(new Set(NOMS_ESP).size === NOMS_ESP.length, "aucun doublon à l'intérieur du vivier espagnol");
  const communs = NOMS_ESP.filter(n => NOMS.includes(n) || NOMS_ANG.includes(n) || NOMS_ITA.includes(n) || NOMS_DEU.includes(n));
  ok(communs.length === 0, `aucun patronyme commun avec les viviers français, anglais, italien et allemand${communs.length ? " — " + extrait(communs) : ""}`);
  const sales = NOMS_ESP.concat(PRENOMS_ESP).filter(n => /[<>"&'—]/.test(n));
  ok(sales.length === 0, `aucun nom ne porte de caractère qui ouvre une balise ni d'apostrophe${sales.length ? " — " + sales.join(", ") : ""}`);
  ok(api.NOMS_TOUS.length === NOMS.length + NOMS_ANG.length && NOMS_ESP.every(n => api.NOMS_LUS.has(n)) && NOMS_DEU.every(n => api.NOMS_LUS.has(n)),
    "NOMS_TOUS reste l'union d'ANG-D, et la lecture (NOMS_LUS) connaît les patronymes espagnols et allemands");
  // LE CONTRÔLE QUI COMPTE : aucun patronyme espagnol ne collisionne avec un nom CURÉ du jeu
  const cures = new Set();
  for (const m of script.matchAll(/\["([^"\]]{2,40}?)","[GDMA]"/g)) cures.add(m[1]);
  for (const m of script.matchAll(/"([A-ZÀ-Ý][^"]{1,30})":"/g)) cures.add(m[1]);
  const fam = new Set();
  for (const n of cures) { const p = n.split(" "); fam.add(p[p.length - 1]); if (p.length > 1) fam.add(p.slice(1).join(" ")); }
  const collisions = NOMS_ESP.filter(n => fam.has(n));
  ok(collisions.length === 0,
    `aucun des ${NOMS_ESP.length} patronymes espagnols ne porte le nom d'un joueur curé (${fam.size} patronymes relevés)${collisions.length ? " — " + extrait(collisions) : ""}`);
  const trous = [];
  for (const i of PRENOMS_ESP) for (const f of NOMS_ESP) if (!api.prenomDe(i + " " + f)) trous.push(i + " " + f);
  ok(trous.length === 0, `les ${PRENOMS_ESP.length * NOMS_ESP.length} combinaisons espagnoles ont un prénom${trous.length ? " — " + extrait(trous) : ""}`);
  ok(!PRENOMS_ESP.some(i => /^[KQUWXYZ]\./.test(i)), "pas d'initiale rare en espagnol (K, Q, U, W, X, Y, Z)");
  ok(ORIGINES.esp && ORIGINES.esp.length >= 6 && PRENOMS_GEN.esp && PRENOMS_GEN.esp.length >= 40,
    `l'origine espagnole a ${ORIGINES.esp.length} récits et ${PRENOMS_GEN.esp.length} prénoms`);
  const origFausse = NOMS_ESP.filter(f => api.origineDuNom("M. " + f) !== "esp");
  ok(origFausse.length === 0, `chaque patronyme espagnol rend l'origine « esp »${origFausse.length ? " — " + extrait(origFausse) : ""}`);
  ok(NOMS.every(f => api.origineDuNom("M. " + f) !== "esp") && NOMS_ANG.every(f => api.origineDuNom("M. " + f) === "ang")
    && NOMS_ITA.every(f => api.origineDuNom("M. " + f) === "ita") && NOMS_DEU.every(f => api.origineDuNom("M. " + f) === "deu"),
    "et aucun patronyme français, anglais, italien ou allemand ne change d'origine");
  const G = ouvreEspagnole("VLL");
  const patronyme = j => j.nom.split(" ").slice(1).join(" ");
  const tous = G.clubs.concat(G.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  const faux = tous.filter(j => !NOMS_ESP.includes(patronyme(j)));
  ok(tous.length > 600 && faux.length === 0,
    `les ${tous.length} joueurs fabriqués des deux divisions portent un nom espagnol${faux.length ? " — " + extrait(faux.map(j => j.nom)) : ""}`);
  const histoires = tous.filter(j => j.histoire);
  const recitAilleurs = histoires.filter(j => /Bondy|bretonne|lorrain|phocéenne|Hackney|Durham|Yorkshire|Naples|Sicile|Calabre|Ruhr|Bavière|Rostock/.test(j.histoire));
  ok(histoires.length > 0 && recitAilleurs.length === 0, `les ${histoires.length} biographies se passent en Espagne`);
  fermeEspagnole();
  const H = ouvreFrancaise();
  const tousFR = H.clubs.concat(H.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  ok(!tousFR.some(j => NOMS_ESP.includes(patronyme(j))), "non-régression française : aucun nom espagnol fabriqué en Division 2");
}

/* ===== F) les petits clubs de la Copa del Rey ===== */
console.log("\nF) La Copa del Rey se joue contre les petits clubs espagnols");
{
  ok(CLUBS_AMATEURS_ESP.length >= 24, `vingt-quatre petits clubs au minimum, la liste espagnole en compte ${CLUBS_AMATEURS_ESP.length}`);
  const ids = api.AMATEURS_LECTURE.map(a => a.id);
  ok(ids.length === api.AMATEURS_LUS.length + CLUBS_AMATEURS_ESP.length && new Set(ids).size === ids.length,
    "la lecture (AMATEURS_LECTURE) balaie les cinq listes, et aucun identifiant n'y est partagé");
  ok(api.AMATEURS_LUS.length === CLUBS_AMATEURS.length + CLUBS_AMATEURS_ANG.length + api.CLUBS_AMATEURS_ITA.length + CLUBS_AMATEURS_DEU.length,
    "AMATEURS_LUS reste l'union de DEU-B, comme AMATEURS_TOUS celle d'ITA-B");
  ok(CLUBS_AMATEURS_ESP.every(a => api.estAmateur(a.id) && api.amaById(a.id) === a), "et un petit club espagnol se relit par son identifiant");
  ok(CLUBS_AMATEURS_DEU.every(a => api.estAmateur(a.id) && api.amaById(a.id) === a), "un petit club allemand aussi");
  const champs = CLUBS_AMATEURS_ESP.filter(a => !a.id || !a.nom || !a.ville || !(a.force >= 41 && a.force <= 50));
  ok(champs.length === 0, `chaque club a son nom, sa ville et une force dans la fourchette 41-50${champs.length ? " — " + extrait(champs.map(a => a.id)) : ""}`);
  const sales = CLUBS_AMATEURS_ESP.filter(a => /[<>"&']/.test(a.nom + a.ville));
  ok(sales.length === 0, `aucun nom ne porte d'esperluette, d'apostrophe ni de chevron${sales.length ? " — " + extrait(sales.map(a => a.nom)) : ""}`);
  const pros = CLUBS_ESP.map(c => c.nom);
  // par le nom exact, préfixes et suffixes courants ôtés : « Real Burgos » et « Burgos CF » sont dans ESP-A, donc pas ici
  const nu = n => n.replace(/^(Real|Club|RCD|CD|UD|CF|SD|AD|UE|CE|FC|CA|SC)\s+/, "").replace(/\s+(CF|FC|SD|CD|Deportivo|Deportiva|\d+)$/, "");
  const deja = CLUBS_AMATEURS_ESP.filter(a => pros.some(n => n === a.nom || nu(n) === nu(a.nom)));
  ok(deja.length === 0, `aucun n'est l'un des quatre-vingt-six clubs d'ESP-A${deja.length ? " — " + extrait(deja.map(a => a.nom)) : ""}`);
  const G = ouvreEspagnole("CLT");
  const idsESP = new Set(CLUBS_AMATEURS_ESP.map(a => a.id));
  const petits = G.coupe.vivants.filter(id => api.estAmateur(id));
  ok(petits.length === 24 && petits.every(id => idsESP.has(id)), `le tableau espagnol compte vingt-quatre petits clubs, tous espagnols (${petits.length})`);
  ok(idsESP.has(G.coupe.poucetId), "le Petit Poucet est espagnol");
  fermeEspagnole();
  const H = ouvreFrancaise();
  const idsFR = new Set(CLUBS_AMATEURS.map(a => a.id));
  const pFR = H.coupe.vivants.filter(id => api.estAmateur(id));
  ok(pFR.length === 24 && pFR.every(id => idsFR.has(id)), "non-régression française : vingt-quatre villages, tous français");
}

/* ===== G) les incidents propres à un pays ===== */
console.log("\nG) Ni Minitel ni bac en Espagne, mais la taupe du quotidien sportif et la selectividad");
{
  const carte = id => INCIDENTS.find(i => i.id === id);
  const topo = carte("topo"), sel = carte("selectividad"), taupe = carte("taupe_tabloid"), alev = carte("alevels");
  ok(topo && topo.pays === "ESP" && sel && sel.pays === "ESP", "les deux jumeaux espagnols existent et sont réservés à l'Espagne");
  ok(topo.poids === taupe.poids && topo.choix.length === taupe.choix.length,
    "la taupe espagnole a le poids et les choix de ses jumelles");
  ok(sel.poids === alev.poids && sel.pondJeune === alev.pondJeune && sel.choix.length === alev.choix.length && sel.bon === alev.bon,
    "la selectividad a le poids, la pondération des jeunes et les choix du bac, des A-levels, de la maturità et de l'Abitur");
  ok(String(topo.test) === String(taupe.test) && String(sel.test) === String(alev.test), "et les mêmes conditions de tirage");
  const G = ouvreEspagnole("SEV");
  const vus = new Set();
  for (let i = 0; i < 1500; i++) { G.incidentsRecents = []; const r = api.tireIncident(); if (r && r.inc) vus.add(r.inc.id); }
  ok(!["minitel_corbeau", "bac", "taupe_tabloid", "alevels", "talpa_rosa", "maturita", "maulwurf", "abitur"].some(id => vus.has(id)),
    `sur ${vus.size} cartes vues en Espagne, ni le Minitel, ni le bac, ni le tabloïd, ni les A-levels, ni rien d'italien ou d'allemand`);
  ok(vus.has("topo"), "mais bien la taupe du quotidien sportif");
  const sujet = api.clubById(G.monClub).joueurs;
  const rendus = [];
  for (const id of ["parfum", "bebe_celebration", "vhs_espion", "chasse", "topo", "selectividad"]) {
    const inc = carte(id);
    for (const ch of inc.choix) for (let n = 0; n < 6; n++) rendus.push(String(ch.issue(sujet[0], sujet[1])));
  }
  const restes = rendus.filter(t => /France|français|Angleterre|Italie|Allemagne/i.test(t));
  ok(restes.length === 0, `les ${rendus.length} dénouements rendus en Espagne ne disent ni France, ni Angleterre, ni Italie, ni Allemagne${restes.length ? " — " + extrait(restes) : ""}`);
  ok(rendus.some(t => /Espagne/.test(t)), "et plusieurs disent « Espagne »");
  fermeEspagnole();
  ouvreFrancaise();
  const vusFR = new Set();
  for (let i = 0; i < 1500; i++) { api.getG().incidentsRecents = []; const r = api.tireIncident(); if (r && r.inc) vusFR.add(r.inc.id); }
  ok(!vusFR.has("topo") && !vusFR.has("selectividad"), "non-régression française : aucune carte espagnole en France");
}

/* ===== H) les éternels seconds ===== */
console.log("\nH) Jamais champion d'Espagne, et le Deportivo qui l'est enfin");
{
  const champions = ["RMA", "BAR", "ATH", "ATM", "VCF", "RSO", "BET", "SEV"];
  const fantomes = [...JAMAIS_CHAMPION_ESP].filter(id => !CODES_ESP.has(id));
  ok(fantomes.length === 0, `tous les jamais-champions existent dans CLUBS_ESP${fantomes.length ? " — " + extrait(fantomes) : ""}`);
  ok(champions.every(id => !JAMAIS_CHAMPION_ESP.has(id)), "les huit clubs déjà champions avant 1990 n'y sont pas");
  ok(JAMAIS_CHAMPION_ESP.size === 78 && champions.length + JAMAIS_CHAMPION_ESP.size === CLUBS_ESP.length,
    `les deux listes couvrent les quatre-vingt-six clubs sans trou (${champions.length} + ${JAMAIS_CHAMPION_ESP.size})`);
  const pt = api.PREMIER_TITRE_PAYS.ESP;
  ok(JAMAIS_CHAMPION_ESP.has("DEP") && pt.DEP === 1999 && Object.keys(pt).length === 1,
    "le Deportivo (1999-2000) est le seul à décrocher son premier titre dans la fenêtre");
  ok(["RMC", "BRB", "BAT", "ATB", "MAB", "SVB", "VLB", "AML"].every(id => JAMAIS_CHAMPION_ESP.has(id)),
    "les huit équipes réserves ne sont pas championnes");
  voitPays("ESP", 1999, false);
  ok(api.jamaisChampion("DEP", 1999) && !api.jamaisChampion("DEP", 2000), "en Espagne : le Deportivo est maudit en 1999-2000, plus après");
  ok(api.jamaisChampion("VIL", 2005) && api.jamaisChampion("MLL", 1999), "Villarreal et Majorque restent maudits");
  ok(!api.jamaisChampion("RMA", 2000) && !api.jamaisChampion("BET", 1995) && !api.jamaisChampion("AJA", 1995) && !api.jamaisChampion("WHU", 1995),
    "le Real et le Betis non, et un code français ou anglais ne répond pas au registre espagnol");
  voitPays("FR", 1995, false);
  ok(api.jamaisChampion("AJA", 1994) && !api.jamaisChampion("AJA", 1996) && JAMAIS_CHAMPION.size === 15,
    "non-régression française : Auxerre maudit avant 1995, le registre intact");
  voitPays("DEU", 2008, false);
  ok(api.jamaisChampion("WOB", 2008) && !api.jamaisChampion("WOB", 2009) && api.JAMAIS_CHAMPION_DEU.size === 60,
    "non-régression allemande : Wolfsburg maudit en 2008-09, soixante clubs");
  voitPays("FR", 1995, false);
}

/* ===== I) une saison espagnole entière ===== */
console.log("\nI) Une saison jouée pour de vrai en Espagne");
{
  const G = ouvreEspagnole("RAC", 1995);
  let erreur = null;
  try { for (let i = 0; i < 38; i++) api.jouerJournee(); api.intersaison(); for (let i = 0; i < 10; i++) api.jouerJournee(); }
  catch (e) { erreur = e; }
  ok(!erreur, "trente-huit journées espagnoles, une intersaison et dix journées de plus, sans une exception" + (erreur ? " — " + erreur.message : ""));
  const patronyme = j => j.nom.split(" ").slice(1).join(" ");
  const tous = G.clubs.concat(G.autre).flatMap(c => c.joueurs).filter(j => !j.reel);
  const intrus = tous.filter(j => !NOMS_ESP.includes(patronyme(j)));
  ok(intrus.length === 0, `après l'intersaison, les ${tous.length} joueurs fabriqués portent toujours des noms espagnols${intrus.length ? " — " + extrait(intrus.map(j => j.nom)) : ""}`);
  const idsESP = new Set(CLUBS_AMATEURS_ESP.map(a => a.id));
  const petits = (G.coupe.vivants || []).filter(id => api.estAmateur(id));
  ok(petits.every(id => idsESP.has(id)), "le nouveau tableau de coupe est espagnol lui aussi");
  /* Même exception documentée qu'en Angleterre, en Italie et en Allemagne : le recruteur espagnol n'existe pas encore,
     et ses étiquettes de profil sont des clés de sauvegarde. */
  const lignes = (G.news || []).concat(G.presse || [], G.recap || []).map(String);
  // le pays d'un adversaire d'Europe, écrit entre parenthèses (« Blackburn Rovers (Angleterre) »), est juste : on l'ôte
  const restes = lignes.map(t => t.replace(/\((?:Angleterre|France|Italie|Allemagne)\)/g, "")).filter(t => /\bFrance\b|français|Angleterre|anglais|\bItalie\b|italien|Allemagne|allemand/i.test(t) &&
    !/\(Français (?:de l'étranger|en quête de come-back)\)/.test(t) && !/ÉTÉ \d+ ·/.test(t));
  ok(restes.length === 0,
    "rien de ce que la saison a écrit ne nomme la France, l'Angleterre, l'Italie ou l'Allemagne, hors étiquettes du recruteur et étés internationaux" + (restes.length ? " — " + extrait(restes) : ""));
  fermeEspagnole();
}

console.log(FAILS ? "\n✗ " + FAILS + " CONTRÔLE(S) EN ÉCHEC" : "\n✓ TOUT EST VERT");
process.exit(FAILS ? 1 : 0);
