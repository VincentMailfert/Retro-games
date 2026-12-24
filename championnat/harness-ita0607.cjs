/* Harnais de validation — SAISON DE DÉPART ITA 2006-07
   La dix-septième saison italienne, assemblée par la tâche planifiée le 07/12/2026, et relevée EN SECOURS SANS TRANSFERMARKT :
   Transfermarkt a répondu « Human Verification » sur .com (405 sur .de et .co.uk), FBref 403 ; calcio-seriea.net est la
   source de référence des 42 clubs, et l'ordre des clubs de la fiche de chaque homme listé deux fois donne son club du coup
   d'envoi (9 septembre 2006 dans les deux divisions).
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel : la Serie A au classement officiel, avec les pénalités du Calciopoli (Fiorentina −15, Reggina −11,
      Milan −8, Lazio −3, Siena −1) ; l'Inter, la Roma, la Lazio et le Milan en tête ; Chievo, Ascoli et Messina en bas ;
      la Serie B ramenée de vingt-deux à vingt (Crotone et Pescara écartés), la Juventus, Napoli et le Genoa en tête,
   2) les sièges de 2006,
   3) les hommes : Kaká, Ballon d'or et joueur de l'année ; Totti, vingt-six buts et Soulier d'or ; Pirlo, Ibrahimović ;
      Lucarelli, Riganò, Bianchi et Amoruso ; Del Piero et Trezeguet à la Juventus en Serie B, Bellucci et Papa Waigo,
   4) les arbitrages du relevé : Ballotta, quarante-deux ans, hors du relevé ; Júlio César, l'Adriano de l'Atalanta,
      Santos et Giovanni Rossi sans nom libre, chacun remplacé ; Nesta forcé au Milan ; les doubles du coup d'envoi
      (Storari à Messina, Galloppa à Ascoli) ; Gattuso, Adriano et Brevi sous leur graphie ; Maicon, Maxwell, Rubinho,
      Papa Waigo et Ferreira Pinto sous leur nom d'usage ; les accents des nouveaux étrangers,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0607.cjs                                                        */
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
  "SAISONS,STARS_ITA0506,STARS_D2_ITA0506,STARS_ITA0607,STARS_D2_ITA0607,D1_ITA0607,D2_ITA0607,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2006-07";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0607)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0607)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2006-07");
{
  dit(!!S && S.pays === "ITA" && S.an === 2006 && S.titre === "2006-07", "au registre : ITA, 2006, « 2006-07 »");
  dit(S.nom === "Mancini file seul en tête", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 20 && api.tailleD1("ITA", 2006) === 20 && S.d2.length === 20, "la Serie A à vingt clubs, la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["INT", "ROM", "LAZ", "MIL", "PAL", "FIO"]), "au classement officiel, pénalités comprises : l'Inter, la Roma, la Lazio, le Milan, Palermo et la Fiorentina");
  dit(JSON.stringify(S.d1.slice(13)) === JSON.stringify(["RGC", "SIE", "TOR", "CAG", "CHI", "ASC", "MES"]), "la Reggina sauvée malgré ses onze points de pénalité ; Chievo, Ascoli et Messina relégués");
  dit(JSON.stringify(S.d2.slice(0, 3)) === JSON.stringify(["JUV", "NAP", "GEN"]), "la Juventus, Napoli et le Genoa ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(17)) === JSON.stringify(["HEL", "SPE", "ARE"]), "l'Hellas, Spezia et Arezzo la ferment");
  dit(!["CRO", "PES"].some(c => S.d1.concat(S.d2).includes(c)), "Crotone et Pescara, les deux derniers des vingt-deux, écartés");
  const avant = api.SAISONS["ITA-2005-06"];
  dit(["JUV", "LEC", "TRV"].every(c => S.d2.includes(c) && avant.d1.includes(c)), "la Juventus (Calciopoli), Lecce et Treviso descendus de Serie A");
  dit(["NAP", "GEN", "SPE", "FRO"].every(c => S.d2.includes(c) && !avant.d1.concat(avant.d2).includes(c)), "Napoli, le Genoa, Spezia et Frosinone, montés de Serie C1");
  dit(["ATA", "CTN", "TOR"].every(c => S.d1.includes(c) && avant.d2.includes(c)), "l'Atalanta, Catania et le Torino, montés de Serie B");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0607[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0607[c].length, 0);
  dit(n1 === 400 && n2 === 360, "760 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2006");
{
  const T = api.SIEGES_ITA[2006];
  dit(meme(S.euroC1, ["INT", "ROM", "MIL", "CHI"]) && S.euroC2.length === 0 && meme(S.euroC3, ["PAL", "LVR", "PAR"]), "Inter, Roma, Milan et Chievo en C1 ; Palermo, Livorno et Parma en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2006]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("Kaká", "MIL") && note("Kaká")[3] === 90, "Kaká, Ballon d'or 2007 et joueur de l'année (90)");
  dit(au("F. Totti", "ROM") && note("F. Totti")[3] === 88, "Totti, vingt-six buts et Soulier d'or européen (88)");
  dit(au("A. Pirlo", "MIL") && note("A. Pirlo")[3] === 84 && au("Z. Ibrahimović", "INT") && note("Z. Ibrahimović")[3] === 86, "Pirlo (84) et Ibrahimović, passé à l'Inter (86), classés au Ballon d'or");
  dit(au("C. Lucarelli", "LVR") && note("C. Lucarelli")[3] === 80 && au("C. Riganò", "MES") && note("C. Riganò")[3] === 75, "Lucarelli, vingt buts (80), Riganò, dix-neuf (75)");
  dit(au("R. Bianchi", "RGC") && note("R. Bianchi")[3] === 75 && au("N. Amoruso", "RGC") && note("N. Amoruso")[3] === 74, "Bianchi (75) et Amoruso (74), les buteurs de la Reggina");
  dit(au("M. Materazzi", "INT") && note("M. Materazzi")[3] === 76 && au("Maicon", "INT") && au("Maxwell", "INT") && au("H. Crespo", "INT") && au("P. Vieira", "INT"), "Materazzi (76), Maicon, Maxwell, Crespo et Vieira à l'Inter");
  dit(au("A. Del Piero", "JUV") && au("D. Trezeguet", "JUV") && au("G. Buffon", "JUV") && au("P. Nedvěd", "JUV") && au("J. Boumsong", "JUV"), "Del Piero, Trezeguet, Buffon, Nedvěd et Boumsong à la Juventus, en Serie B");
  dit(!PAR_NOM.has("F. Cannavaro") && !PAR_NOM.has("G. Zambrotta") && !PAR_NOM.has("L. Thuram"), "Cannavaro, Zambrotta et Thuram partis à l'étranger");
  dit(au("C. Bellucci", "BGN") && note("C. Bellucci")[3] === 76 && au("Papa Waigo", "CES") && note("Papa Waigo")[3] === 71, "en Serie B, Bellucci (76) et Papa Waigo (71)");
  dit(au("L. Toni", "FIO") && au("A. Mutu", "FIO") && au("C. Vieri", "ATA") && au("M. Di Vaio", "GEN"), "Toni et Mutu à la Fiorentina, Vieri à l'Atalanta, Di Vaio au Genoa");
  const tous = [].concat(...Object.values(api.STARS_ITA0607), ...Object.values(api.STARS_D2_ITA0607));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 760, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[\u200B-\u200F\u00A0]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(!PAR_NOM.has("M. Ballotta") && au("T. Berni", "LAZ") && au("A. Peruzzi", "LAZ"), "Ballotta, quarante-deux ans, hors du relevé : Peruzzi et Berni gardent la Lazio");
  dit(!PAR_NOM.has("Júlio César") && au("F. Carini", "INT"), "Júlio César, sans nom libre, remplacé à l'Inter par Carini, gardien pour gardien");
  dit(au("Adriano", "INT") && !au("Adriano", "ATA") && au("C. Vieri", "ATA"), "l'Adriano de l'Atalanta, sans nom libre, remplacé par Vieri");
  dit(!au("Santos", "ALB") && au("F. Peluso", "ALB") && au("D. Addona", "SPE"), "Santos (AlbinoLeffe) et Giovanni Rossi (Spezia), sans nom libre, remplacés par Peluso et Addona");
  dit(au("G. Rossi", "PAR"), "« G. Rossi » est Giuseppe Rossi, à Parma");
  dit(au("A. Nesta", "MIL"), "Nesta, blessé (quatorze matchs), forcé au Milan");
  // contrôle du 19/12/2026, tranché par l'auteur le 24/12 : Ronaldo n'arrive du Real Madrid que fin janvier 2007
  dit(au("M. Borriello", "MIL") && note("M. Borriello")[3] === 72 && !PAR_NOM.has("Ronaldo"), "Borriello (72) au Milan au coup d'envoi, Ronaldo encore au Real Madrid");
  dit(au("M. Storari", "MES") && !au("M. Storari", "MIL") && au("D. Galloppa", "ASC") && !au("D. Galloppa", "SIE"), "les doubles au club de leur coup d'envoi : Storari à Messina, Galloppa à Ascoli");
  dit(au("G. Gattuso", "MIL") && au("O. A. Brevi", "TOR") && !PAR_NOM.has("O. Brevi"), "Gattuso et Brevi sous leur graphie du jeu");
  dit(au("Rubinho", "GEN") && au("Doni", "ROM") && au("Papa Waigo", "CES") && au("Ferreira Pinto", "ATA"), "Rubinho, Doni, Papa Waigo et Ferreira Pinto sous leur nom d'usage");
  dit(au("T. Zápotočný", "UDI") && au("D. Knežević", "LVR") && au("L. Ríos", "RGC") && au("M. Petráš", "LEC") && au("D. Višković", "VIC") && au("L. Simón", "PIA"), "Zápotočný, Knežević, Ríos, Petráš, Višković et Simón sous la graphie de la Wikipédia anglaise");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0506, api.STARS_D2_ITA0506]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2005-06 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 500, communs + " hommes déjà présents en 2005-06");
}

console.log("\n6) Une carrière italienne depuis 2006-07");
{
  api.nouvellePartie("INT", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2006-07" && api.anneeJeu() === 2006, "G.pays = ITA, « 2006-07 », 2006");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2009, "carrière rendue en 2009-10");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2006-07 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2006-07 : TOUT EST VERT");
