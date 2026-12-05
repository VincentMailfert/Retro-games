/* Harnais de validation — SAISON DE DÉPART ITA 2004-05
   La quinzième saison italienne et la première Serie A à vingt clubs, assemblée par la tâche planifiée le 05/12/2026, et
   relevée EN SECOURS : Transfermarkt n'a servi que 43 pages sur 84 (un seul passage poli sur .com, .de et .co.uk 405) ;
   calcio-seriea.net est la source de référence des 40 clubs, et l'ordre des clubs de la fiche de chaque homme listé deux
   fois donne son club du coup d'envoi (11 septembre 2004 en Serie A, 10 septembre en Serie B).
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel, à sa vraie taille : vingt clubs en Serie A, la Juventus première sur le terrain (titre retiré en
      2006 par le Calciopoli), le Milan, l'Inter, l'Udinese ; Bologna, Brescia et l'Atalanta en bas ; la Serie B ramenée
      de vingt-deux à vingt au classement du terrain (Venezia et Catanzaro écartés), le Genoa premier,
   2) les sièges de 2004,
   3) les hommes : Lucarelli, meilleur buteur ; Gilardino, joueur de l'année ; Montella, Toni, Vučinić ; Shevchenko,
      Maldini, Adriano, Ibrahimović et Kaká, classés au Ballon d'or 2005 ; Spinesi, Milito et Tavano en Serie B,
   4) les arbitrages du relevé : les arrivées d'hiver à leur club du coup d'envoi (Pazzini à l'Atalanta et non à la
      Fiorentina, Bozhinov à Lecce, Makinwa au Genoa) ; Emerson sans nom libre, remplacé par Kapo ; Francesco Rossi sans
      nom libre, remplacé par Cevoli ; Gattuso, Adriano et Brevi sous leur graphie ; Papa Waigo et Ferreira Pinto sous
      leur nom d'usage ; Sculli attaquant à Brescia,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0405.cjs                                                        */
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

const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,anneeJeu,libDiv,tailleD1," +
  "SAISONS,STARS_ITA0304,STARS_D2_ITA0304,STARS_ITA0405,STARS_D2_ITA0405,D1_ITA0405,D2_ITA0405,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2004-05";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0405)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0405)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2004-05");
{
  dit(!!S && S.pays === "ITA" && S.an === 2004 && S.titre === "2004-05", "au registre : ITA, 2004, « 2004-05 »");
  dit(S.nom === "Le titre effacé de Turin", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 20 && api.tailleD1("ITA", 2004) === 20 && api.tailleD1("ITA", 2003) === 18 && S.d2.length === 20, "la première Serie A à vingt clubs, la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["JUV", "MIL", "INT", "UDI", "SAM", "PAL"]), "la Juventus première sur le terrain, devant le Milan, l'Inter, l'Udinese, la Sampdoria et Palermo");
  dit(JSON.stringify(S.d1.slice(15)) === JSON.stringify(["FIO", "PAR", "BGN", "BRS", "ATA"]), "la Fiorentina, Parma (barrage gagné), Bologna, Brescia et l'Atalanta ferment l'élite");
  dit(JSON.stringify(S.d2.slice(0, 4)) === JSON.stringify(["GEN", "EMP", "TOR", "PRG"]), "le Genoa, premier sur le terrain, puis Empoli, Torino et Perugia ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(17)) === JSON.stringify(["VIC", "TRI", "PES"]), "Vicenza, Triestina et Pescara la ferment");
  dit(!["VEN", "CTZ"].some(c => S.d1.concat(S.d2).includes(c)), "Venezia et Catanzaro, les deux derniers des vingt-deux au classement du terrain, écartés");
  dit(["ARE", "CES", "CRO", "PES", "BAI"].every(c => S.d2.includes(c)), "Arezzo, Cesena et Crotone, montés de Serie C1, Pescara et Bari en Serie B");
  const avant = api.SAISONS["ITA-2003-04"].d2;
  dit(["PAL", "CAG", "LVR", "MES", "ATA", "FIO"].every(c => S.d1.includes(c) && avant.includes(c)), "les six promus de 2003-04 en Serie A");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0405[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0405[c].length, 0);
  dit(n1 === 400 && n2 === 360, "760 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2004");
{
  const T = api.SIEGES_ITA[2004];
  dit(meme(S.euroC1, ["MIL", "ROM", "JUV", "INT"]) && S.euroC2.length === 0 && meme(S.euroC3, ["LAZ", "PAR", "UDI"]), "Milan, Roma, Juventus et Inter en C1 ; Lazio, Parma et Udinese en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2004]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("C. Lucarelli", "LVR") && note("C. Lucarelli")[3] === 80 && au("A. Gilardino", "PAR") && note("A. Gilardino")[3] === 83, "Lucarelli, meilleur buteur (80), et Gilardino, joueur de l'année (83)");
  dit(au("V. Montella", "ROM") && note("V. Montella")[3] === 81 && au("L. Toni", "PAL") && note("L. Toni")[3] === 80 && au("M. Vučinić", "LEC") && note("M. Vučinić")[3] === 74, "Montella (81), Toni à Palermo (80), Vučinić à Lecce (74)");
  dit(au("A. Shevchenko", "MIL") && note("A. Shevchenko")[3] === 90 && au("P. Maldini", "MIL") && note("P. Maldini")[3] === 84 && au("Kaká", "MIL") && note("Kaká")[3] === 85, "Shevchenko (90), Maldini (84) et Kaká (85), classés au Ballon d'or 2005");
  dit(au("Adriano", "INT") && note("Adriano")[3] === 86 && au("Z. Ibrahimović", "JUV") && note("Z. Ibrahimović")[3] === 84, "Adriano à l'Inter (86) et Ibrahimović à la Juventus (84)");
  dit(au("F. Cannavaro", "JUV") && note("F. Cannavaro")[3] === 82 && au("J. Zebina", "JUV") && au("A. Del Piero", "JUV") && au("D. Trezeguet", "JUV") && au("P. Nedvěd", "JUV"), "Cannavaro (82) et Zebina, arrivés l'été, avec Del Piero, Trezeguet et Nedvěd");
  dit(au("F. Totti", "ROM") && au("A. Cassano", "ROM") && au("D. De Rossi", "ROM") && au("A. Pirlo", "MIL") && note("A. Pirlo")[3] === 80, "Totti, Cassano et De Rossi à la Roma ; Pirlo (80) au Milan");
  dit(au("G. Spinesi", "ARE") && note("G. Spinesi")[3] === 74 && au("D. Milito", "GEN") && note("D. Milito")[3] === 74 && au("F. Tavano", "EMP") && note("F. Tavano")[3] === 71, "en Serie B, Spinesi meilleur buteur (74), Milito (74) et Tavano (71)");
  const tous = [].concat(...Object.values(api.STARS_ITA0405), ...Object.values(api.STARS_D2_ITA0405));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 760, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[\u200B-\u200F\u00A0]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(au("G. Pazzini", "ATA") && !au("G. Pazzini", "FIO") && au("V. Bozhinov", "LEC") && au("S. Makinwa", "GEN") && !au("S. Makinwa", "ATA"), "Pazzini à l'Atalanta, Bozhinov à Lecce, Makinwa au Genoa (leur club d'hiver est un autre)");
  dit(!PAR_NOM.has("Emerson") && au("O. Kapo", "JUV"), "Emerson, sans nom libre, remplacé à la Juventus par Kapo");
  dit(!PAR_NOM.has("F. Rossi") && !PAR_NOM.has("Francesco Rossi") && au("R. Cevoli", "CRO"), "Francesco Rossi, sans nom libre, remplacé à Crotone par Cevoli");
  dit(au("G. Gattuso", "MIL") && au("O. A. Brevi", "ASC") && !PAR_NOM.has("O. Brevi"), "Gattuso et Brevi sous leur graphie du jeu");
  dit(au("Papa Waigo", "HEL") && au("Ferreira Pinto", "PRG") && !PAR_NOM.has("P. Waigo") && !PAR_NOM.has("F. Pinto"), "Papa Waigo et Ferreira Pinto sous leur nom d'usage");
  dit(au("Ó. López", "LAZ") && au("D. Chiumiento", "SIE") && au("F. Simplício", "PAR") && au("Joelson", "ALB"), "Óscar López, Chiumiento, Fábio Simplício et Joelson sous la graphie de la Wikipédia anglaise");
  const brs = api.STARS_ITA0405.BRS.filter(t => t[1] === "A").map(t => t[0]);
  dit(brs.length >= 4 && brs.includes("G. Sculli"), "Brescia a ses quatre attaquants, dont Sculli (ruolo=A)");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0304, api.STARS_D2_ITA0304]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2003-04 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 480, communs + " hommes déjà présents en 2003-04");
}

console.log("\n6) Une carrière italienne depuis 2004-05");
{
  api.nouvellePartie("JUV", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2004-05" && api.anneeJeu() === 2004, "G.pays = ITA, « 2004-05 », 2004");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2007, "carrière rendue en 2007-08");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2004-05 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2004-05 : TOUT EST VERT");
