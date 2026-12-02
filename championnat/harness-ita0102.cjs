/* Harnais de validation — SAISON DE DÉPART ITA 2001-02
   La douzième saison italienne, assemblée par la tâche planifiée le 02/12/2026, et la DEUXIÈME RELEVÉE SANS
   TRANSFERMARKT (anti-robot sur .de et .co.uk, requête suivante sur .com refusée par l'environnement) : relevé de
   secours calcio-seriea.net (décision de l'auteur du 30/11/2026), aucune minute (FBref fermé), le club du coup d'envoi
   (26 août 2001) tranché par la fiche calcio-seriea.net des hommes listés dans plusieurs clubs et par les pages
   Wikipédia italiennes de saison des clubs.
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel, à sa vraie taille : la Juventus championne le 5 mai devant la Roma et l'Inter ; le Chievo
      cinquième pour sa première saison en Serie A ; Verona, Lecce, Fiorentina et Venezia relégués ; Como, Modena,
      la Reggina et Empoli promus ; Como, Modena, Palermo et Messina, montés de C1, en Serie B,
   2) les sièges de 2001,
   3) les hommes : Trezeguet et Hübner, meilleurs buteurs ; Buffon, Thuram et Nedvěd arrivés à la Juventus ; Totti,
      cinquième du Ballon d'or ; Stam (repris d'Angleterre) et Mendieta à la Lazio ; Rui Costa, Inzaghi et Pirlo au
      Milan ; Luís Oliveira en Serie B,
   4) les arbitrages du relevé de secours : les arrivées après le coup d'envoi écartées (Cufré, Cauet, Dainelli,
      O'Neill, Córdoba) ; les hommes de plusieurs clubs à leur club du coup d'envoi (Liverani à Perugia et non à la
      Lazio, Bazzani à Venezia, Adriano à l'Inter et non à la Fiorentina, Şükür à l'Inter et non à Parma) ; Emerson
      sans nom libre, remplacé par Siviglia ; Gattuso et Vidigal sous leur graphie ; Sanda attaquant au Genoa,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0102.cjs                                                        */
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
  "SAISONS,STARS_ITA0001,STARS_D2_ITA0001,STARS_ITA0102,STARS_D2_ITA0102,D1_ITA0102,D2_ITA0102,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2001-02";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0102)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0102)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2001-02");
{
  dit(!!S && S.pays === "ITA" && S.an === 2001 && S.titre === "2001-02", "au registre : ITA, 2001, « 2001-02 »");
  dit(S.nom === "Les larmes du 5 mai", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 18 && api.tailleD1("ITA", 2001) === 18 && S.d2.length === 20, "la Serie A à dix-huit clubs, sa vraie taille, et la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["JUV", "ROM", "INT", "MIL", "CHI", "LAZ"]), "la Juventus championne, devant la Roma, l'Inter, le Milan, le Chievo et la Lazio");
  dit(JSON.stringify(S.d1.slice(12)) === JSON.stringify(["BRS", "UDI", "HEL", "LEC", "FIO", "VEN"]), "Brescia devant l'Udinese à la différence de buts particulière ; Verona, Lecce, Fiorentina et Venezia ferment l'élite");
  dit(JSON.stringify(S.d2.slice(0, 4)) === JSON.stringify(["COM", "MOD", "RGC", "EMP"]), "Como, Modena, la Reggina et Empoli, les quatre promus, ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(16)) === JSON.stringify(["TER", "CIT", "PST", "CRO"]), "Ternana, Cittadella, Pistoiese et Crotone la ferment");
  dit(["TOR", "PIA", "CHI", "VEN"].every(c => S.d1.includes(c)) && ["RGC", "VIC", "NAP", "BAI"].every(c => S.d2.includes(c)), "les promus de 2000-01 en Serie A, ses relégués en Serie B");
  const avant = api.SAISONS["ITA-2000-01"].d1.concat(api.SAISONS["ITA-2000-01"].d2);
  dit(["COM", "MOD", "PAL", "MES"].every(c => S.d2.includes(c) && !avant.includes(c)), "Como, Modena, Palermo et Messina, montés de C1, en Serie B");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0102[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0102[c].length, 0);
  dit(n1 === 360 && n2 === 360, "720 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2001");
{
  const T = api.SIEGES_ITA[2001];
  dit(meme(S.euroC1, ["ROM", "JUV", "LAZ", "PAR"]) && S.euroC2.length === 0 && meme(S.euroC3, ["FIO", "INT", "MIL"]), "Roma, Juventus, Lazio et Parma en C1, Fiorentina, Inter et Milan en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2001]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("D. Trezeguet", "JUV") && note("D. Trezeguet")[3] === 85 && au("D. Hübner", "PIA") && note("D. Hübner")[3] === 75 && note("D. Hübner")[2] === 34, "Trezeguet (85) et Hübner, trente-quatre ans (75), meilleurs buteurs avec vingt-quatre buts");
  dit(au("G. Buffon", "JUV") && au("L. Thuram", "JUV") && au("P. Nedvěd", "JUV") && au("A. Del Piero", "JUV") && !PAR_NOM.has("Z. Zidane"), "Buffon, Thuram et Nedvěd arrivés à la Juventus de Del Piero ; Zidane parti");
  dit(au("F. Totti", "ROM") && note("F. Totti")[3] === 84 && au("G. Batistuta", "ROM") && au("A. Cassano", "ROM") && note("A. Cassano")[2] === 19 && au("C. Panucci", "ROM"), "Totti, cinquième du Ballon d'or (84), Batistuta, Cassano (dix-neuf ans) et Panucci à la Roma");
  dit(au("J. Stam", "LAZ") && note("J. Stam")[3] === 85 && au("G. Mendieta", "LAZ") && au("H. Crespo", "LAZ") && au("A. Nesta", "LAZ"), "Stam (85, repris de sa note anglaise), Mendieta, Crespo et Nesta à la Lazio");
  dit(au("Rui Costa", "MIL") && au("F. Inzaghi", "MIL") && au("A. Pirlo", "MIL") && au("A. Shevchenko", "MIL") && au("P. Maldini", "MIL"), "Rui Costa, Inzaghi et Pirlo arrivés au Milan de Shevchenko et Maldini");
  dit(au("C. Vieri", "INT") && au("F. Toldo", "INT") && au("S. Conceição", "INT") && au("E. Belözoğlu", "INT"), "Vieri, Toldo, Sérgio Conceição et Emre à l'Inter");
  dit(au("M. Di Vaio", "PAR") && note("M. Di Vaio")[3] === 78 && au("R. Baggio", "BRS") && au("L. Toni", "BRS") && au("C. Doni", "ATA") && au("F. Maniero", "VEN"), "Di Vaio (78), Roberto Baggio et Toni à Brescia, Doni, Maniero");
  dit(au("L. Oliveira", "COM") && note("L. Oliveira")[3] === 73 && au("F. Vignaroli", "SAL") && au("A. Di Natale", "EMP") && au("A. Fabbrini", "MOD"), "Luís Oliveira, meilleur buteur de Serie B (73), Vignaroli, Di Natale et Fabbrini");
  const tous = [].concat(...Object.values(api.STARS_ITA0102), ...Object.values(api.STARS_D2_ITA0102));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 720, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[​-‏ ]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé de secours");
{
  dit(["L. Cufré", "L. D. Cufré", "B. Cauet", "D. Dainelli", "F. O'Neill", "Ó. Córdoba", "O. Córdoba"].every(n => !PAR_NOM.has(n)) && au("I. Córdoba", "INT"), "Cufré, Cauet, Dainelli, O'Neill et Óscar Córdoba, arrivés après le coup d'envoi, écartés (Iván Córdoba, un autre homme, reste à l'Inter)");
  dit(!PAR_NOM.has("F. Liverani") && au("F. Bazzani", "VEN") && !PAR_NOM.has("Adriano") && !PAR_NOM.has("H. Şükür"), "Liverani hors de la Lazio, Bazzani à Venezia, Adriano hors de la Fiorentina, Şükür hors de Parma : chacun à son club du coup d'envoi, où il n'est pas retenu");
  dit(!PAR_NOM.has("Emerson") && au("S. Siviglia", "ROM"), "Emerson, sans nom libre, remplacé à la Roma par Siviglia");
  dit(au("G. Gattuso", "MIL") && au("J. L. Vidigal", "NAP") && !PAR_NOM.has("J. Vidigal") && !PAR_NOM.has("Gennaro Gattuso"), "Gattuso et Vidigal sous leur graphie du jeu");
  dit(au("J. H. Ahn", "PRG") && au("M. Jørgensen", "UDI") && au("K. Kaladze", "MIL"), "Ahn, Jørgensen et Kaladze sous leur graphie du jeu");
  const gen = api.STARS_D2_ITA0102.GEN.filter(t => t[1] === "A").map(t => t[0]);
  dit(gen.length === 4 && gen.includes("L. Sanda"), "la Genoa a ses quatre attaquants, dont Sanda, attaquant dans sa rosa Wikipédia");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0001, api.STARS_D2_ITA0001]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2000-01 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 450, communs + " hommes déjà présents en 2000-01");
}

console.log("\n6) Une carrière italienne depuis 2001-02");
{
  api.nouvellePartie("JUV", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2001-02" && api.anneeJeu() === 2001, "G.pays = ITA, « 2001-02 », 2001");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2004, "carrière rendue en 2004-05");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2001-02 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2001-02 : TOUT EST VERT");
