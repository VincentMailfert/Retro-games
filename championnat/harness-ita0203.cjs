/* Harnais de validation — SAISON DE DÉPART ITA 2002-03
   La treizième saison italienne, assemblée par la tâche planifiée le 03/12/2026, et relevée DE NOUVEAU SUR
   TRANSFERMARKT (64 pages sur 76, un essai par domaine, aucune relance) ; les douze pages refusées comblées par
   calcio-seriea.net (naissances de Bari, Cosenza, Messina et Modena ; matchs joués de huit clubs). Le club du coup
   d'envoi (14 septembre 2002, après le conflit des droits de télévision) tranché par la date d'arrivée de
   Transfermarkt, le relevé 2001-02 et les pages Wikipédia italiennes de saison des clubs.
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel, à sa vraie taille : la Juventus championne devant l'Inter et le Milan ; la Reggina sauvée au
      barrage contre l'Atalanta ; Atalanta, Piacenza, Como et Torino relégués ; Siena, Sampdoria, Lecce et Ancona
      promus ; Triestina, Livorno, Ascoli et Catania en Serie B ; Palermo et Venezia après l'échange de Zamparini,
   2) les sièges de 2002,
   3) les hommes : Vieri, meilleur buteur ; Mutu et Adriano à Parma ; Nedvěd, Ballon d'or 2003 ; Nesta, Rivaldo et
      Seedorf arrivés au Milan, Cannavaro et Crespo à l'Inter ; Protti et Fava en Serie B,
   4) les arbitrages du relevé : les arrivées après le coup d'envoi écartées (Batistuta à l'Inter, Guardiola à
      Brescia, Bonazzoli à la Reggina, Vugrinec à l'Atalanta) ; les partants à leur club du coup d'envoi ;
      Emerson sans nom libre, remplacé par Cufré ; Gattuso, Adriano et Brevi sous leur graphie ; Mutu et Rastelli
      attaquants,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0203.cjs                                                        */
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
  "SAISONS,STARS_ITA0102,STARS_D2_ITA0102,STARS_ITA0203,STARS_D2_ITA0203,D1_ITA0203,D2_ITA0203,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2002-03";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0203)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0203)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2002-03");
{
  dit(!!S && S.pays === "ITA" && S.an === 2002 && S.titre === "2002-03", "au registre : ITA, 2002, « 2002-03 »");
  dit(S.nom === "Le penalty de Shevchenko", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 18 && api.tailleD1("ITA", 2002) === 18 && S.d2.length === 20, "la Serie A à dix-huit clubs, sa vraie taille, et la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 8)) === JSON.stringify(["JUV", "INT", "MIL", "LAZ", "PAR", "UDI", "CHI", "ROM"]), "la Juventus championne, devant l'Inter, le Milan, la Lazio, Parma, l'Udinese, le Chievo et la Roma");
  dit(JSON.stringify(S.d1.slice(13)) === JSON.stringify(["RGC", "ATA", "PIA", "COM", "TOR"]), "la Reggina devant l'Atalanta (barrage) ; Atalanta, Piacenza, Como et Torino ferment l'élite");
  dit(JSON.stringify(S.d2.slice(0, 4)) === JSON.stringify(["SIE", "SAM", "LEC", "ANC"]), "Siena, la Sampdoria, Lecce et Ancona, les quatre promus, ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(16)) === JSON.stringify(["CTN", "GEN", "COS", "SAL"]), "Catania, Genoa, Cosenza et Salernitana la ferment");
  dit(["COM", "MOD", "RGC", "EMP"].every(c => S.d1.includes(c)) && ["HEL", "LEC", "VEN"].every(c => S.d2.includes(c)) && !S.d1.concat(S.d2).includes("FIO"), "les promus de 2001-02 en Serie A, ses relégués en Serie B, la Fiorentina en faillite absente");
  const avant = api.SAISONS["ITA-2001-02"].d1.concat(api.SAISONS["ITA-2001-02"].d2);
  dit(["TRI", "LVR", "ASC", "CTN"].every(c => S.d2.includes(c) && !avant.includes(c)), "Triestina, Livorno, Ascoli et Catania, montés de C1, en Serie B");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0203[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0203[c].length, 0);
  dit(n1 === 360 && n2 === 360, "720 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2002");
{
  const T = api.SIEGES_ITA[2002];
  dit(meme(S.euroC1, ["JUV", "ROM", "INT", "MIL"]) && S.euroC2.length === 0 && meme(S.euroC3, ["PAR", "CHI", "LAZ"]), "Juventus, Roma, Inter et Milan en C1, Parma, Chievo et Lazio en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2002]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("C. Vieri", "INT") && note("C. Vieri")[3] === 87 && au("H. Crespo", "INT") && au("F. Cannavaro", "INT"), "Vieri, meilleur buteur (87), Crespo et Fabio Cannavaro à l'Inter");
  dit(au("A. Mutu", "PAR") && note("A. Mutu")[3] === 78 && note("A. Mutu")[1] === "A" && au("Adriano", "PAR") && note("Adriano")[3] === 78 && note("Adriano")[2] === 20, "Mutu (78) et Adriano (vingt ans, 78) à Parma");
  dit(au("P. Nedvěd", "JUV") && note("P. Nedvěd")[3] === 86 && au("A. Del Piero", "JUV") && au("M. Camoranesi", "JUV") && au("M. Di Vaio", "JUV"), "Nedvěd, Ballon d'or 2003 (86), Del Piero, Camoranesi et Di Vaio à la Juventus");
  dit(au("A. Nesta", "MIL") && au("Rivaldo", "MIL") && au("C. Seedorf", "MIL") && au("A. Shevchenko", "MIL") && au("F. Inzaghi", "MIL") && note("F. Inzaghi")[3] === 84, "Nesta, Rivaldo et Seedorf arrivés au Milan de Shevchenko et d'Inzaghi (84)");
  dit(au("F. Totti", "ROM") && au("G. Batistuta", "ROM") && au("A. Cassano", "ROM") && au("C. López", "LAZ") && note("C. López")[3] === 77, "Totti, Batistuta (au coup d'envoi) et Cassano à la Roma ; Claudio López (77) à la Lazio");
  dit(au("S. Nakamura", "RGC") && au("A. Di Natale", "EMP") && note("A. Di Natale")[3] === 73 && au("D. Hübner", "PIA"), "Nakamura à la Reggina, Di Natale (73) à Empoli, Hübner à Piacenza");
  dit(au("I. Protti", "LVR") && note("I. Protti")[3] === 72 && au("D. Fava", "TRI") && note("D. Fava")[3] === 74 && au("J. Chevantón", "LEC") && note("J. Chevantón")[3] === 72, "Protti, meilleur buteur de Serie B (72), Fava (74) et Chevantón (72)");
  const tous = [].concat(...Object.values(api.STARS_ITA0203), ...Object.values(api.STARS_D2_ITA0203));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 720, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[​-‏ ]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(!au("G. Batistuta", "INT") && !PAR_NOM.has("P. Guardiola") && !au("E. Bonazzoli", "RGC") && !au("D. Vugrinec", "ATA") && !au("N. Amoruso", "COM"), "Batistuta (Inter), Guardiola (Brescia), Bonazzoli (Reggina), Vugrinec (Atalanta) et Amoruso (Como), arrivés après le coup d'envoi, n'y sont pas");
  dit(au("Matuzalém", "BRS") && au("M. Rastelli", "RGC") && note("M. Rastelli")[1] === "A" && au("M. Maniero", "PAL") || au("F. Maniero", "PAL"), "Matuzalém à Brescia, Rastelli attaquant à la Reggina, Maniero parti de Venezia pour Palermo");
  dit(!PAR_NOM.has("Emerson") && au("L. Cufré", "ROM"), "Emerson, sans nom libre, remplacé à la Roma par Cufré");
  dit(au("G. Gattuso", "MIL") && !PAR_NOM.has("Gennaro Gattuso") && au("O. A. Brevi", "COM") && !PAR_NOM.has("O. Brevi"), "Gattuso et Brevi sous leur graphie du jeu");
  dit(!PAR_NOM.has("Ventola") && !PAR_NOM.has("N. Ventola") && !au("M. Serena", "INT"), "Ventola et Serena, « not in squad » de l'Inter, écartés");
  const par = api.STARS_ITA0203.PAR.filter(t => t[1] === "A").map(t => t[0]);
  const rgc = api.STARS_ITA0203.RGC.filter(t => t[1] === "A").map(t => t[0]);
  dit(par.length >= 4 && par.includes("A. Mutu") && rgc.length >= 4 && rgc.includes("M. Rastelli"), "Parma et la Reggina ont leurs quatre attaquants, dont Mutu et Rastelli (ruolo=A dans leur rosa Wikipédia)");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0102, api.STARS_D2_ITA0102]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2001-02 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 450, communs + " hommes déjà présents en 2001-02");
}

console.log("\n6) Une carrière italienne depuis 2002-03");
{
  api.nouvellePartie("JUV", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2002-03" && api.anneeJeu() === 2002, "G.pays = ITA, « 2002-03 », 2002");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2005, "carrière rendue en 2005-06");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2002-03 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2002-03 : TOUT EST VERT");
