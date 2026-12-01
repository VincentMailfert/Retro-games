/* Harnais de validation — SAISON DE DÉPART ITA 2000-01
   La onzième saison italienne, assemblée par la tâche planifiée le 01/12/2026, et la PREMIÈRE RELEVÉE SANS
   TRANSFERMARKT (anti-robot sur les trois domaines) : relevé de secours calcio-seriea.net (décision de l'auteur du
   30/11/2026), aucune minute, le club du coup d'envoi tranché par la fiche calcio-seriea.net des hommes listés dans
   deux clubs et par les pages Wikipédia italiennes de saison des clubs.
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel, à sa vraie taille : la Roma championne devant la Juventus et la Lazio ; Vicenza, Napoli et Bari
      relégués avec la Reggina battue au barrage par Verona ; Torino, Piacenza, Chievo et Venezia promus ;
      Crotone, Siena et Cittadella, montés de C1, et Ancona en Serie B,
   2) les sièges de 2000,
   3) les hommes : Batistuta, Totti et Montella à la Roma ; Crespo, meilleur buteur, et Nesta à la Lazio ;
      Shevchenko au Milan ; Zidane, Del Piero et Trezeguet à la Juventus ; Pirlo, forcé, à l'Inter ; Caccia en Serie B,
   4) les arbitrages du relevé de secours : les arrivées d'hiver écartées (Kaladze, Pablo García, Dalmat, Poborský,
      Edmundo) ; les hommes de deux clubs à leur club du coup d'envoi (Sensini à la Lazio et non à Parma, Gillet à Bari,
      Gilardino à Verona) ; Emerson sans nom libre, remplacé par Rinaldi ; Valtolina et Aurellio sous leur graphie,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0001.cjs                                                        */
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
  "SAISONS,STARS_ITA9900,STARS_D2_ITA9900,STARS_ITA0001,STARS_D2_ITA0001,D1_ITA0001,D2_ITA0001,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2000-01";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0001)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0001)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2000-01");
{
  dit(!!S && S.pays === "ITA" && S.an === 2000 && S.titre === "2000-01", "au registre : ITA, 2000, « 2000-01 »");
  dit(S.nom === "La Louve de Batistuta", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 18 && api.tailleD1("ITA", 2000) === 18 && S.d2.length === 20, "la Serie A à dix-huit clubs, sa vraie taille, et la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["ROM", "JUV", "LAZ", "PAR", "INT", "MIL"]), "la Roma championne, devant la Juventus, la Lazio, Parma, l'Inter et le Milan");
  dit(JSON.stringify(S.d1.slice(12)) === JSON.stringify(["LEC", "HEL", "RGC", "VIC", "NAP", "BAI"]), "Lecce sauvé à la classifica avulsa, Verona au barrage ; la Reggina, Vicenza, Napoli et Bari ferment l'élite");
  dit(JSON.stringify(S.d2.slice(0, 4)) === JSON.stringify(["TOR", "PIA", "CHI", "VEN"]), "Torino, Piacenza, Chievo et Venezia, les quatre promus, ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(16)) === JSON.stringify(["TRV", "MZA", "RAV", "PES"]), "Treviso, Monza, Ravenna et Pescara, relégués, la ferment");
  dit(["VIC", "NAP", "ATA", "BRS"].every(c => S.d1.includes(c)) && ["TOR", "VEN", "CAG", "PIA"].every(c => S.d2.includes(c)), "les promus de 1999-00 en Serie A, ses relégués en Serie B");
  const avant = api.SAISONS["ITA-1999-00"].d1.concat(api.SAISONS["ITA-1999-00"].d2);
  dit(["CRO", "SIE", "CIT", "ANC"].every(c => S.d2.includes(c) && !avant.includes(c)), "Crotone, Siena, Cittadella et Ancona, montés de C1, en Serie B");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0001[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0001[c].length, 0);
  dit(n1 === 360 && n2 === 360, "720 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2000");
{
  const T = api.SIEGES_ITA[2000];
  dit(meme(S.euroC1, ["LAZ", "JUV", "MIL", "INT"]) && S.euroC2.length === 0 && meme(S.euroC3, ["PAR", "ROM", "FIO", "UDI"]), "Lazio, Juventus, Milan et Inter en C1, Parma, Roma, Fiorentina et Udinese en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2000]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("G. Batistuta", "ROM") && note("G. Batistuta")[3] === 86 && au("F. Totti", "ROM") && note("F. Totti")[3] === 82 && au("V. Montella", "ROM") && au("Cafu", "ROM") && au("W. Samuel", "ROM"), "Batistuta (86), Totti (82), Montella, Cafu et Samuel à la Roma championne");
  dit(au("H. Crespo", "LAZ") && note("H. Crespo")[3] === 85 && au("A. Nesta", "LAZ") && note("A. Nesta")[3] === 83 && au("P. Nedvěd", "LAZ") && au("J. S. Verón", "LAZ"), "Crespo, meilleur buteur (85), Nesta (83), Nedvěd et Verón à la Lazio");
  dit(au("A. Shevchenko", "MIL") && note("A. Shevchenko")[3] === 89 && note("A. Shevchenko")[2] === 24 && au("P. Maldini", "MIL") && au("G. Gattuso", "MIL"), "Shevchenko, vingt-quatre ans (89), Maldini et Gattuso au Milan");
  dit(au("Z. Zidane", "JUV") && note("Z. Zidane")[3] === 90 && au("A. Del Piero", "JUV") && au("D. Trezeguet", "JUV") && au("E. van der Sar", "JUV"), "Zidane (90), Del Piero, Trezeguet et van der Sar à la Juventus");
  dit(au("C. Vieri", "INT") && au("A. Pirlo", "INT") && note("A. Pirlo")[2] === 21 && au("C. Seedorf", "INT") && au("S. Frey", "INT"), "Vieri, Pirlo (forcé, vingt et un ans), Seedorf et Frey à l'Inter");
  dit(au("R. Baggio", "BRS") && au("D. Hübner", "BRS") && note("D. Hübner")[3] === 74 && au("E. Chiesa", "FIO") && note("E. Chiesa")[3] === 80 && au("F. Toldo", "FIO") && au("G. Buffon", "PAR"), "Roberto Baggio et Hübner à Brescia, Chiesa (80) et Toldo à la Fiorentina, Buffon à Parma");
  dit(au("A. Cassano", "BAI") && note("A. Cassano")[2] === 18 && au("L. Toni", "VIC") && au("Roberto Sosa", "UDI"), "Cassano, dix-huit ans, Toni à Vicenza, Roberto Sosa à l'Udinese");
  dit(au("N. Caccia", "PIA") && note("N. Caccia")[3] === 73 && au("C. Grabbi", "TER") && au("F. Flachi", "SAM") && au("M. Ferrante", "TOR"), "Caccia, meilleur buteur de Serie B (73), Grabbi, Flachi et Ferrante");
  const tous = [].concat(...Object.values(api.STARS_ITA0001), ...Object.values(api.STARS_D2_ITA0001));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 720, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[​-‏ ]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé de secours");
{
  dit(!PAR_NOM.has("K. K'aladze") && !PAR_NOM.has("G. Pablo García") && !PAR_NOM.has("S. Dalmat") && !PAR_NOM.has("K. Poborský") && !PAR_NOM.has("Edmundo") && !PAR_NOM.has("Athirson"), "Kaladze, Pablo García, Dalmat, Poborský, Edmundo et Athirson, arrivés l'hiver, écartés");
  dit(!PAR_NOM.has("N. Sensini") && !PAR_NOM.has("M. Tonetto") && !PAR_NOM.has("D. Baggio") && au("A. Lombardo", "LAZ"), "Sensini et Dino Baggio (Lazio puis Parma, Parma puis Lazio) et Tonetto (Bologna puis Lecce) hors de leur second club ; Lombardo à la Lazio, son club du coup d'envoi");
  dit(au("J. Gillet", "BAI") && au("A. Gilardino", "HEL") && au("D. Baccin", "NAP") && au("Giacomo Tedesco", "NAP"), "Gillet à Bari, Gilardino à Verona, Baccin et Tedesco à Napoli : partis de Serie B avant le coup d'envoi de la Serie A");
  dit(!PAR_NOM.has("D. De Ascentis") && !PAR_NOM.has("P. Castellini") && au("M. Ferrante", "TOR"), "De Ascentis et Castellini, « acquistati a stagione in corso » au Torino, écartés ; Ferrante au Torino, parti en janvier");
  dit(!PAR_NOM.has("Emerson") && au("A. Rinaldi", "ROM"), "Emerson, sans nom libre, remplacé à la Roma par Rinaldi");
  dit(au("F. N. Valtolina", "VEN") && au("C. D. Aurellio", "COS") && !PAR_NOM.has("F. Valtolina") && !PAR_NOM.has("C. Aurellio"), "Valtolina et Aurellio sous leur graphie du jeu de 1999-00");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA9900, api.STARS_D2_ITA9900]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 1999-00 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 430, communs + " hommes déjà présents en 1999-00");
}

console.log("\n6) Une carrière italienne depuis 2000-01");
{
  api.nouvellePartie("ROM", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2000-01" && api.anneeJeu() === 2000, "G.pays = ITA, « 2000-01 », 2000");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2003, "carrière rendue en 2003-04");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2000-01 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2000-01 : TOUT EST VERT");
