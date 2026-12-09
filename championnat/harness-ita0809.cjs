/* Harnais de validation — SAISON DE DÉPART ITA 2008-09
   La dix-neuvième saison italienne, assemblée par la tâche planifiée le 09/12/2026, et relevée EN SECOURS SANS TRANSFERMARKT :
   Transfermarkt a répondu 405 sur .com et .de, et .co.uk est passé à la vérification humaine dès la troisième page ; FBref 403 ;
   calcio-seriea.net est la source de référence des 40 clubs, l'ordre des clubs de la fiche de chaque homme listé deux fois
   donne son club du coup d'envoi (30 août 2008 dans les deux divisions), et les rosas et le mercato d'hiver des pages
   Wikipédia italiennes de saison des clubs écartent les arrivées de janvier.
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel : l'Inter de Mourinho, la Juventus, le Milan, la Fiorentina, le Genoa et la Roma en tête ; Torino,
      Reggina et Lecce relégués ; la Serie B ramenée de vingt-deux à vingt (Avellino et Treviso écartés), Bari, Parma et
      Livorno en tête,
   2) les sièges de 2008,
   3) les hommes : Ibrahimović, joueur de l'année et meilleur buteur ; Milito et Di Vaio ; Pato, meilleur jeune ; Kaká,
      Ronaldinho et Maldini au Milan ; Cavani, Miccoli, Acquafresca ; Tavano, Barreto et Meggiorini en Serie B,
   4) les arbitrages du relevé : Fontana, quarante et un ans, hors des effectifs ; Júlio César, Emerson, le Santos de la
      Reggina, Fabiano et le Marco Rossi de Parma sans nom libre, chacun remplacé ; les arrivées de janvier hors des effectifs
      (Beckham, Larrivey, Guberti, Janković au Genoa, Okaka à Brescia) ; Sculli et Palladino attaquants du Genoa ; Gattuso sous
      sa graphie ; les accents des nouveaux étrangers,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0809.cjs                                                        */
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
  "SAISONS,STARS_ITA0708,STARS_D2_ITA0708,STARS_ITA0809,STARS_D2_ITA0809,D1_ITA0809,D2_ITA0809,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2008-09";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0809)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0809)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2008-09");
{
  dit(!!S && S.pays === "ITA" && S.an === 2008 && S.titre === "2008-09", "au registre : ITA, 2008, « 2008-09 »");
  dit(S.nom === "Les adieux de Maldini", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 20 && api.tailleD1("ITA", 2008) === 20 && S.d2.length === 20, "la Serie A à vingt clubs, la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["INT", "JUV", "MIL", "FIO", "GEN", "ROM"]), "l'Inter, la Juventus, le Milan, la Fiorentina, le Genoa et la Roma en tête (Juventus devant Milan, Fiorentina devant Genoa à la confrontation directe)");
  dit(JSON.stringify(S.d1.slice(14)) === JSON.stringify(["CTN", "CHI", "BGN", "TOR", "RGC", "LEC"]), "Catania, Chievo et Bologna sauvés ; Torino, Reggina et Lecce relégués");
  dit(JSON.stringify(S.d2.slice(0, 3)) === JSON.stringify(["BAI", "PAR", "LVR"]), "Bari, Parma et Livorno ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(17)) === JSON.stringify(["RIM", "ANC", "PIS"]), "Rimini, Ancona et Pisa la ferment");
  dit(!["AVE", "TRV"].some(c => S.d1.concat(S.d2).includes(c)), "Avellino et Treviso, les deux derniers des vingt-deux, écartés");
  const avant = api.SAISONS["ITA-2007-08"];
  dit(["CHI", "BGN", "LEC"].every(c => S.d1.includes(c) && avant.d2.includes(c)), "Chievo, Bologna et Lecce, montés de Serie B");
  dit(["EMP", "PAR", "LVR"].every(c => S.d2.includes(c) && avant.d1.includes(c)), "Empoli, Parma et Livorno descendus de Serie A");
  dit(["SAS", "SAL", "CIT", "ANC"].every(c => S.d2.includes(c) && !avant.d1.concat(avant.d2).includes(c)), "Sassuolo, Salernitana, Cittadella et Ancona, montés de Serie C1");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0809[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0809[c].length, 0);
  dit(n1 === 400 && n2 === 360, "760 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2008");
{
  const T = api.SIEGES_ITA[2008];
  dit(meme(S.euroC1, ["INT", "ROM", "JUV", "FIO"]) && S.euroC2.length === 0 && meme(S.euroC3, ["MIL", "SAM", "UDI", "NAP"]), "Inter, Roma, Juventus et Fiorentina en C1 ; Milan, Sampdoria, Udinese et Napoli en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2008]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("Z. Ibrahimović", "INT") && note("Z. Ibrahimović")[3] === 90, "Ibrahimović, joueur de l'année et meilleur buteur avec vingt-cinq buts (90)");
  dit(au("D. Milito", "GEN") && note("D. Milito")[3] === 82 && au("M. Di Vaio", "BGN") && note("M. Di Vaio")[3] === 78, "Milito (82) et Di Vaio (78), vingt-quatre buts chacun");
  dit(au("A. Pato", "MIL") && note("A. Pato")[3] === 80, "Pato, meilleur jeune, quinze buts à dix-neuf ans (80)");
  dit(au("Kaká", "MIL") && au("Ronaldinho", "MIL") && au("P. Maldini", "MIL") && note("P. Maldini")[2] === 40 && au("A. Shevchenko", "MIL"), "Kaká, Ronaldinho, Shevchenko et Maldini, quarante ans, au Milan");
  dit(au("J. Zanetti", "INT") && au("Maicon", "INT") && au("Mancini", "INT") && au("M. Balotelli", "INT") && au("D. Santon", "INT"), "Zanetti, Maicon, Mancini, Balotelli et Santon à l'Inter");
  dit(au("A. Gilardino", "FIO") && au("S. Jovetić", "FIO") && au("F. Melo", "FIO"), "Gilardino, Jovetić et Felipe Melo à la Fiorentina");
  dit(au("E. Cavani", "PAL") && note("E. Cavani")[3] === 74 && au("F. Miccoli", "PAL") && note("F. Miccoli")[3] === 75, "Cavani (74) et Miccoli (75), quatorze buts chacun pour Palermo");
  dit(au("R. Acquafresca", "CAG") && note("R. Acquafresca")[3] === 72, "Acquafresca, quatorze buts pour Cagliari (72)");
  dit(au("F. Totti", "ROM") && au("D. De Rossi", "ROM") && au("J. Ménez", "ROM") && au("J. Riise", "ROM"), "Totti, De Rossi, Ménez et Riise à la Roma");
  dit(au("F. Tavano", "LVR") && note("F. Tavano")[3] === 77 && au("Barreto", "BAI") && note("Barreto")[3] === 74 && au("R. Meggiorini", "CIT") && note("R. Meggiorini")[3] === 71, "en Serie B, Tavano, vingt-quatre buts (77), Barreto (74) et Meggiorini (71)");
  const tous = [].concat(...Object.values(api.STARS_ITA0809), ...Object.values(api.STARS_D2_ITA0809));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 760, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[​-‏ ]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(!PAR_NOM.has("A. Fontana") && au("S. Ujkani", "PAL"), "Fontana, quarante et un ans, hors des effectifs : Ujkani garde Palermo avec lui");
  dit(!PAR_NOM.has("Júlio César") && au("P. Orlandoni", "INT") && au("F. Toldo", "INT"), "Júlio César, sans nom libre, remplacé à l'Inter par Orlandoni, gardien pour gardien");
  dit(!au("Emerson", "MIL") && au("M. Cardaccio", "MIL"), "Emerson, sans nom libre, remplacé au Milan par Cardaccio");
  dit(!au("Santos", "RGC") && au("P. Álvarez", "RGC"), "le Santos de la Reggina, sans nom libre, remplacé par Pablo Álvarez");
  dit(!au("Fabiano", "LEC") && au("V. Budyanskiy", "LEC"), "Fabiano, sans nom libre, remplacé à Lecce par Budyanskiy");
  dit(au("Marco Rossi", "GEN") && au("G. Falcone", "PAR"), "Marco Rossi au Genoa, Falcone à Parma");
  dit(!PAR_NOM.has("D. Beckham") && !PAR_NOM.has("J. Larrivey") && !PAR_NOM.has("S. Guberti") && !au("B. Janković", "GEN") && !au("S. Okaka", "BRS"), "les arrivées de janvier hors des effectifs : Beckham, Larrivey, Guberti, Janković, Okaka");
  dit(au("V. Kutuzov", "PAR") && au("D. Lanzafame", "PAL") && au("G. Pazzini", "FIO") && au("N. Amoruso", "TOR") && au("E. Bonazzoli", "SAM"), "les hommes partis en janvier restent au club du coup d'envoi : Kutuzov, Lanzafame, Pazzini, Amoruso, Bonazzoli");
  dit(au("G. Sculli", "GEN") && note("G. Sculli")[1] === "A" && au("R. Palladino", "GEN") && note("R. Palladino")[1] === "A", "Sculli et Palladino attaquants du Genoa (rosa Wikipédia italienne)");
  dit(au("G. Gattuso", "MIL") && !PAR_NOM.has("Gennaro Gattuso"), "Gattuso sous sa graphie du jeu");
  dit(au("A. Sánchez", "UDI") && au("S. Kjær", "PAL") && au("M. Zárate", "LAZ") && au("B. Džemaili", "TOR") && au("J. Säumel", "TOR") && au("T. Košický", "CTN") && au("C. Zúñiga", "SIE") && au("G. Brandão", "SIE"), "Sánchez, Kjær, Zárate, Džemaili, Säumel, Košický, Zúñiga et Brandão sous la graphie de la Wikipédia anglaise");
  dit(au("T. Motta", "GEN") && au("J. Baptista", "ROM") && au("Ronaldinho", "MIL"), "Thiago Motta et Júlio Baptista sous leur graphie du jeu, Ronaldinho sous son nom d'usage");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0708, api.STARS_D2_ITA0708]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2007-08 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 480, communs + " hommes déjà présents en 2007-08");
}

console.log("\n6) Une carrière italienne depuis 2008-09");
{
  api.nouvellePartie("INT", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2008-09" && api.anneeJeu() === 2008, "G.pays = ITA, « 2008-09 », 2008");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2011, "carrière rendue en 2011-12");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2008-09 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2008-09 : TOUT EST VERT");
