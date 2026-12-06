/* Harnais de validation — SAISON DE DÉPART ITA 2005-06
   La seizième saison italienne, assemblée par la tâche planifiée le 06/12/2026, et relevée EN SECOURS SANS TRANSFERMARKT :
   Transfermarkt a répondu « Human Verification » sur .com et .de (405 sur .co.uk), FBref 403 ; calcio-seriea.net est la
   source de référence des 42 clubs, l'ordre des clubs de la fiche de chaque homme listé deux fois donne son club du coup
   d'envoi (28 août 2005 en Serie A, 27 août en Serie B), et le Torino refondé a le sien, le 10 septembre.
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel : la Serie A au classement du terrain (avant les sanctions du Calciopoli de l'été 2006), la Juventus
      première, le Milan, l'Inter, la Fiorentina ; Messina, Lecce et Treviso en bas ; la Serie B ramenée de vingt-deux à
      vingt (Cremonese et Catanzaro écartés), l'Atalanta, Catania et le Torino en tête,
   2) les sièges de 2005,
   3) les hommes : Toni, trente et un buts ; Cannavaro, joueur de l'année et Ballon d'or 2006 ; Buffon, deuxième ; Pirlo ;
      Suazo, Tavano, Rocchi ; Bucchi, Bellucci et Spinesi en Serie B,
   4) les arbitrages du relevé : le Torino refondé et ses arrivées de l'été (Taibi, Rosina, Muzzi, Fantini), ses arrivées
      d'hiver ailleurs (Abbruscato à Arezzo) ; Emerson, Júlio César, l'Adriano de l'Atalanta, César et Francesco Rossi sans
      nom libre, Ballotta trop âgé, chacun remplacé ; Gattuso, Adriano et Brevi sous leur graphie ; César Prates, Doni,
      Papa Waigo et Ferreira Pinto sous leur nom d'usage ; les accents des nouveaux étrangers,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0506.cjs                                                        */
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
  "SAISONS,STARS_ITA0405,STARS_D2_ITA0405,STARS_ITA0506,STARS_D2_ITA0506,D1_ITA0506,D2_ITA0506,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2005-06";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0506)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0506)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2005-06");
{
  dit(!!S && S.pays === "ITA" && S.an === 2005 && S.titre === "2005-06", "au registre : ITA, 2005, « 2005-06 »");
  dit(S.nom === "L'orage du Calciopoli", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 20 && api.tailleD1("ITA", 2005) === 20 && S.d2.length === 20, "la Serie A à vingt clubs, la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["JUV", "MIL", "INT", "FIO", "ROM", "LAZ"]), "au classement du terrain : la Juventus, le Milan, l'Inter, la Fiorentina, la Roma et la Lazio");
  dit(JSON.stringify(S.d1.slice(16)) === JSON.stringify(["SIE", "MES", "LEC", "TRV"]), "Siena, Messina, Lecce et Treviso ferment l'élite");
  dit(JSON.stringify(S.d2.slice(0, 4)) === JSON.stringify(["ATA", "CTN", "TOR", "MAN"]), "l'Atalanta, Catania, le Torino et le Mantova ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(17)) === JSON.stringify(["ALB", "AVE", "TER"]), "AlbinoLeffe, Avellino et Ternana la ferment");
  dit(!["CRM", "CTZ"].some(c => S.d1.concat(S.d2).includes(c)), "Cremonese et Catanzaro, les deux derniers des vingt-deux, écartés");
  dit(["MAN", "RIM", "AVE"].every(c => S.d2.includes(c) && !api.SAISONS["ITA-2004-05"].d1.concat(api.SAISONS["ITA-2004-05"].d2).includes(c)), "Mantova, Rimini et Avellino, montés de Serie C1");
  const avant = api.SAISONS["ITA-2004-05"].d2;
  dit(["EMP", "TRV", "ASC"].every(c => S.d1.includes(c) && avant.includes(c)), "Empoli, Treviso et Ascoli, montés de Serie B");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0506[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0506[c].length, 0);
  dit(n1 === 400 && n2 === 360, "760 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2005");
{
  const T = api.SIEGES_ITA[2005];
  dit(meme(S.euroC1, ["JUV", "MIL", "INT", "UDI"]) && S.euroC2.length === 0 && meme(S.euroC3, ["SAM", "PAL", "ROM"]), "Juventus, Milan, Inter et Udinese en C1 ; Sampdoria, Palermo et Roma en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2005]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("L. Toni", "FIO") && note("L. Toni")[3] === 85, "Toni, trente et un buts pour la Fiorentina (85)");
  dit(au("F. Cannavaro", "JUV") && note("F. Cannavaro")[3] === 88 && au("G. Buffon", "JUV") && note("G. Buffon")[3] === 88, "Cannavaro, joueur de l'année et Ballon d'or 2006 (88), et Buffon, deuxième (88)");
  dit(au("A. Pirlo", "MIL") && note("A. Pirlo")[3] === 82 && au("A. Shevchenko", "MIL") && note("A. Shevchenko")[3] === 90 && au("Kaká", "MIL") && au("C. Vieri", "MIL"), "Pirlo (82), Shevchenko (90), Kaká et Vieri au Milan");
  dit(au("D. Trezeguet", "JUV") && au("Z. Ibrahimović", "JUV") && au("P. Vieira", "JUV") && au("A. Del Piero", "JUV") && au("P. Nedvěd", "JUV"), "Trezeguet, Ibrahimović, Vieira, Del Piero et Nedvěd à la Juventus");
  dit(au("D. Suazo", "CAG") && note("D. Suazo")[3] === 79 && au("F. Tavano", "EMP") && note("F. Tavano")[3] === 76 && au("T. Rocchi", "LAZ") && note("T. Rocchi")[3] === 75, "Suazo (79), Tavano (76) et Rocchi (75)");
  dit(au("L. Figo", "INT") && au("Adriano", "INT") && au("F. Totti", "ROM") && au("C. Lucarelli", "LVR"), "Figo et Adriano à l'Inter, Totti à la Roma, Lucarelli à Livorno");
  dit(au("C. Bucchi", "MOD") && note("C. Bucchi")[3] === 76 && au("C. Bellucci", "BGN") && note("C. Bellucci")[3] === 75 && au("G. Spinesi", "CTN") && note("G. Spinesi")[3] === 75, "en Serie B, Bucchi meilleur buteur (76), Bellucci (75) et Spinesi (75)");
  const tous = [].concat(...Object.values(api.STARS_ITA0506), ...Object.values(api.STARS_D2_ITA0506));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 760, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[\u200B-\u200F\u00A0]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(["M. Taibi", "A. Rosina", "R. Muzzi", "E. Fantini", "J. Balestri", "M. Edusei"].every(n => au(n, "TOR")), "le Torino refondé (premier match le 10 septembre) a ses arrivées de l'été : Taibi, Rosina, Muzzi, Fantini, Balestri, Edusei");
  dit(au("E. Abbruscato", "ARE") && !au("Z. Vryzas", "TOR") && !au("M. Melara", "TOR"), "ses arrivées d'hiver restent à leur club du coup d'envoi (Abbruscato à Arezzo)");
  const tor = api.STARS_D2_ITA0506.TOR.filter(t => t[1] === "A").map(t => t[0]);
  dit(tor.length >= 4, "le Torino a ses quatre attaquants (" + tor.join(", ") + ")");
  dit(!PAR_NOM.has("Emerson") && au("G. Pessotto", "JUV"), "Emerson, sans nom libre, remplacé à la Juventus par Pessotto");
  dit(!PAR_NOM.has("Júlio César") && au("P. Orlandoni", "INT"), "Júlio César, sans nom libre, remplacé à l'Inter par Orlandoni, gardien pour gardien");
  dit(!PAR_NOM.has("M. Ballotta") && au("M. Sereni", "LAZ"), "Ballotta, quarante et un ans, remplacé à la Lazio par Sereni");
  dit(au("Adriano", "INT") && !au("Adriano", "ATA") && au("D. Capelli", "ATA"), "l'Adriano de l'Atalanta, sans nom libre, remplacé par Capelli");
  dit(au("César", "LAZ") && !au("César", "CTN") && au("R. Nardini", "CTN") && !PAR_NOM.has("F. Rossi") && au("J. Alioui", "CRO"), "César de Catania (le nom est au César de la Lazio) et Francesco Rossi (Crotone), sans nom libre, remplacés par Nardini et Alioui");
  dit(au("G. Gattuso", "MIL") && au("O. A. Brevi", "TOR") && !PAR_NOM.has("O. Brevi"), "Gattuso et Brevi sous leur graphie du jeu");
  dit(au("César Prates", "LVR") && au("Doni", "ROM") && au("Papa Waigo", "CES") && au("Ferreira Pinto", "CES") && !PAR_NOM.has("C. Prates"), "César Prates, Doni, Papa Waigo et Ferreira Pinto sous leur nom d'usage");
  dit(au("B. Lobonț", "FIO") && au("R. Kovač", "JUV") && au("M. Andújar", "PAL") && au("L. Figo", "INT"), "Lobonț, Kovač, Andújar et Figo sous la graphie de la Wikipédia anglaise");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0405, api.STARS_D2_ITA0405]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2004-05 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 500, communs + " hommes déjà présents en 2004-05");
}

console.log("\n6) Une carrière italienne depuis 2005-06");
{
  api.nouvellePartie("JUV", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2005-06" && api.anneeJeu() === 2005, "G.pays = ITA, « 2005-06 », 2005");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2008, "carrière rendue en 2008-09");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2005-06 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2005-06 : TOUT EST VERT");
