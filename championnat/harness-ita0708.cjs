/* Harnais de validation — SAISON DE DÉPART ITA 2007-08
   La dix-huitième saison italienne, assemblée par la tâche planifiée le 08/12/2026, et relevée EN SECOURS SANS TRANSFERMARKT :
   Transfermarkt a répondu 405 sur .com, .de et .co.uk, FBref 403 ; calcio-seriea.net est la source de référence des 42 clubs,
   l'ordre des clubs de la fiche de chaque homme listé deux fois donne son club du coup d'envoi (25 août 2007 dans les deux
   divisions), et les rosas Wikipédia italiennes de saison des clubs écartent les arrivées de janvier.
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel : l'Inter, la Roma, la Juventus revenue de Serie B, la Fiorentina, le Milan et la Sampdoria en tête ;
      Empoli, Parma et Livorno relégués ; la Serie B ramenée de vingt-deux à vingt (Spezia et Cesena écartés), Chievo,
      Bologna et Lecce en tête,
   2) les sièges de 2007,
   3) les hommes : Ibrahimović, joueur de l'année ; Del Piero, meilleur buteur, et Trezeguet ; Borriello, Di Natale, Mutu,
      Amauri ; Kaká, Zanetti, Hamšík ; Godeas, Granoche et Pellissier en Serie B,
   4) les arbitrages du relevé : Ballotta, quarante-trois ans, hors du relevé ; Júlio César, Pelé, Emerson, Santos, le Marco
      Rossi de Parma et le César de Chievo sans nom libre, chacun remplacé ; les arrivées de janvier hors des effectifs (Pato,
      Sissoko, Maniche, Bianchi, Storari, Cossu) ; Cagliari à trois attaquants ; Gattuso sous sa graphie ; Juan, Cicinho,
      Tiago et Danilo sous leur nom d'usage ; les accents des nouveaux étrangers,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0708.cjs                                                        */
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
  "SAISONS,STARS_ITA0607,STARS_D2_ITA0607,STARS_ITA0708,STARS_D2_ITA0708,D1_ITA0708,D2_ITA0708,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2007-08";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0708)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0708)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2007-08");
{
  dit(!!S && S.pays === "ITA" && S.an === 2007 && S.titre === "2007-08", "au registre : ITA, 2007, « 2007-08 »");
  dit(S.nom === "Ibrahimović surgit au Tardini", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 20 && api.tailleD1("ITA", 2007) === 20 && S.d2.length === 20, "la Serie A à vingt clubs, la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["INT", "ROM", "JUV", "FIO", "MIL", "SAM"]), "l'Inter, la Roma, la Juventus, la Fiorentina, le Milan et la Sampdoria en tête");
  dit(JSON.stringify(S.d1.slice(14)) === JSON.stringify(["TOR", "RGC", "CTN", "EMP", "PAR", "LVR"]), "le Torino devant la Reggina, Catania sauvé ; Empoli, Parma et Livorno relégués");
  dit(JSON.stringify(S.d2.slice(0, 3)) === JSON.stringify(["CHI", "BGN", "LEC"]), "Chievo, Bologna et Lecce ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(17)) === JSON.stringify(["TRV", "AVE", "RAV"]), "Treviso, Avellino et Ravenna la ferment");
  dit(!["SPE", "CES"].some(c => S.d1.concat(S.d2).includes(c)), "Spezia et Cesena, les deux derniers des vingt-deux, écartés");
  const avant = api.SAISONS["ITA-2006-07"];
  dit(["JUV", "NAP", "GEN"].every(c => S.d1.includes(c) && avant.d2.includes(c)), "la Juventus, Napoli et le Genoa, montés de Serie B");
  dit(["CHI", "ASC", "MES"].every(c => S.d2.includes(c) && avant.d1.includes(c)), "Chievo, Ascoli et Messina descendus de Serie A");
  dit(["PIS", "GRO", "RAV", "AVE"].every(c => S.d2.includes(c) && !avant.d1.concat(avant.d2).includes(c)), "Pisa, Grosseto, Ravenna et Avellino, montés de Serie C1");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0708[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0708[c].length, 0);
  dit(n1 === 400 && n2 === 360, "760 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2007");
{
  const T = api.SIEGES_ITA[2007];
  dit(meme(S.euroC1, ["INT", "ROM", "LAZ", "MIL"]) && S.euroC2.length === 0 && meme(S.euroC3, ["PAL", "FIO", "EMP", "SAM"]), "Inter, Roma, Lazio et Milan en C1 ; Palermo, Fiorentina, Empoli et Sampdoria en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2007]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("Z. Ibrahimović", "INT") && note("Z. Ibrahimović")[3] === 88, "Ibrahimović, joueur de l'année et buteur du titre à Parme (88)");
  dit(au("A. Del Piero", "JUV") && note("A. Del Piero")[3] === 86 && au("D. Trezeguet", "JUV") && note("D. Trezeguet")[3] === 85, "Del Piero, vingt et un buts (86), et Trezeguet, vingt (85), à la Juventus revenue");
  dit(au("M. Borriello", "GEN") && note("M. Borriello")[3] === 79, "Borriello, dix-neuf buts pour le Genoa (79)");
  dit(au("A. Di Natale", "UDI") && note("A. Di Natale")[3] === 79 && au("A. Mutu", "FIO") && note("A. Mutu")[3] === 81, "Di Natale (79) et Mutu (81), dix-sept buts chacun");
  dit(au("Amauri", "PAL") && note("Amauri")[3] === 79, "Amauri, quinze buts pour Palermo (79)");
  dit(au("Kaká", "MIL") && note("Kaká")[3] === 90 && au("A. Pirlo", "MIL") && au("P. Maldini", "MIL") && au("A. Nesta", "MIL"), "Kaká (90), Pirlo, Maldini et Nesta au Milan");
  dit(au("J. Zanetti", "INT") && note("J. Zanetti")[3] === 80 && au("Maicon", "INT") && au("P. Vieira", "INT") && au("L. Figo", "INT"), "Zanetti, capitaine (80), Maicon, Vieira et Figo à l'Inter");
  dit(au("M. Hamsik", "NAP") && note("M. Hamsik")[3] === 72 && au("E. Lavezzi", "NAP"), "Hamšík (72) et Lavezzi à Napoli promu");
  dit(au("F. Totti", "ROM") && au("D. De Rossi", "ROM") && au("L. Giuly", "ROM"), "Totti, De Rossi et Giuly à la Roma");
  dit(au("D. Godeas", "MAN") && note("D. Godeas")[3] === 74 && au("P. Granoche", "TRI") && note("P. Granoche")[3] === 73 && au("S. Pellissier", "CHI") && note("S. Pellissier")[3] === 73, "en Serie B, Godeas, vingt-huit buts (74), Granoche (73) et Pellissier (73)");
  const tous = [].concat(...Object.values(api.STARS_ITA0708), ...Object.values(api.STARS_D2_ITA0708));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 760, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[​-‏ ]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(!PAR_NOM.has("M. Ballotta") && au("F. Muslera", "LAZ") && au("T. Berni", "LAZ"), "Ballotta, quarante-trois ans, hors du relevé : Muslera et Berni gardent la Lazio");
  dit(!PAR_NOM.has("Júlio César") && au("P. Orlandoni", "INT") && au("F. Toldo", "INT"), "Júlio César, sans nom libre, remplacé à l'Inter par Orlandoni, gardien pour gardien");
  dit(!au("Pelé", "INT") && au("O. Dacourt", "INT"), "Pelé, sans nom libre, remplacé par Dacourt");
  dit(!au("Emerson", "MIL") && au("Serginho", "MIL"), "Emerson, sans nom libre, remplacé au Milan par Serginho");
  dit(!au("Santos", "GEN") && au("A. Masiello", "GEN") && au("A. Tombesi", "PAR") && au("G. Marchese", "CHI") && !au("César", "CHI"), "Santos, le Marco Rossi de Parma et le César de Chievo remplacés par Masiello, Tombesi et Marchese");
  dit(au("Marco Rossi", "GEN") && au("César", "INT"), "« Marco Rossi » reste au milieu du Genoa, « César » au milieu de l'Inter");
  dit(au("A. Pato", "MIL") && !au("M. Sissoko", "JUV") && !PAR_NOM.has("Maniche") && !au("R. Bianchi", "LAZ"), "Pato au Milan (v3.93, choix de l'auteur) ; les arrivées de janvier hors des effectifs : Sissoko, Maniche, Bianchi");
  const cag = api.STARS_ITA0708.CAG;
  dit(!au("M. Storari", "CAG") && !au("A. Cossu", "CAG") && !au("Jeda", "CAG") && cag.filter(t => t[1] === "A").length === 3, "Cagliari à trois attaquants au coup d'envoi : Storari, Cossu et Jeda arrivés en janvier");
  dit(au("G. Gattuso", "MIL") && !PAR_NOM.has("Gennaro Gattuso"), "Gattuso sous sa graphie du jeu");
  dit(au("Juan", "ROM") && au("Cicinho", "ROM") && au("Tiago", "JUV") && au("Danilo", "GEN") && au("Doni", "ROM"), "Juan, Cicinho, Tiago, Danilo et Doni sous leur nom d'usage");
  dit(au("Z. Grygera", "JUV") && au("H. Salihamidžić", "JUV") && au("G. Inler", "UDI") && au("B. Janković", "PAL") && au("E. Hallfreðsson", "RGC") && au("D. Tristán", "LVR"), "Grygera, Salihamidžić, Inler, Janković, Hallfreðsson et Tristán sous la graphie de la Wikipédia anglaise");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0607, api.STARS_D2_ITA0607]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2006-07 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 500, communs + " hommes déjà présents en 2006-07");
}

console.log("\n6) Une carrière italienne depuis 2007-08");
{
  api.nouvellePartie("INT", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2007-08" && api.anneeJeu() === 2007, "G.pays = ITA, « 2007-08 », 2007");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2010, "carrière rendue en 2010-11");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2007-08 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2007-08 : TOUT EST VERT");
