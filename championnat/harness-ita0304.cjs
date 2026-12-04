/* Harnais de validation — SAISON DE DÉPART ITA 2003-04
   La quatorzième saison italienne, assemblée par la tâche planifiée le 04/12/2026, et relevée EN SECOURS : Transfermarkt
   n'a servi que 28 pages sur 76 (un seul passage sur .com, .de 405, le second passage refusé par l'environnement de la
   tâche) ; calcio-seriea.net est la source de référence des 38 clubs, et l'ordre des clubs de la fiche de chaque homme
   listé deux fois donne son club du coup d'envoi (30 août 2003 en Serie A, 7 septembre en Serie B).
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel, à sa vraie taille : la dernière Serie A à dix-huit, le Milan champion devant la Roma et la
      Juventus ; Perugia, Modena, Empoli et Ancona en bas ; la Serie B ramenée de vingt-quatre à vingt (Bari, Pescara,
      Avellino et Como écartés), Palermo champion ; Fiorentina, Genoa, Napoli et Salernitana en Serie B,
   2) les sièges de 2003,
   3) les hommes : Shevchenko, meilleur buteur et Ballon d'or 2004 ; Kaká, joueur de l'année ; Gilardino et Adriano à
      Parma ; Totti et Cassano ; Chevantón ; Toni, Lucarelli et Protti en Serie B,
   4) les arbitrages du relevé : les arrivées d'hiver à leur club du coup d'envoi (Adriano à Parma et non à l'Inter,
      Stanković à la Lazio, Vannucchi et Jeda pas à leur club d'hiver, Makinwa, Abeijón, Maietta, Biancolino et
      Minopoli venus d'un club écarté) ; Emerson sans nom libre, remplacé par Corvia ; Gattuso, Adriano et Brevi
      sous leur graphie ; Buscè et Foggia milieux à Empoli, Pepe et Brienza attaquants à Palermo,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons (dont l'été 2004, où la Serie A
      passe à vingt)
   Usage : node harness-ita0304.cjs                                                        */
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
  "SAISONS,STARS_ITA0203,STARS_D2_ITA0203,STARS_ITA0304,STARS_D2_ITA0304,D1_ITA0304,D2_ITA0304,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2003-04";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0304)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0304)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2003-04");
{
  dit(!!S && S.pays === "ITA" && S.an === 2003 && S.titre === "2003-04", "au registre : ITA, 2003, « 2003-04 »");
  dit(S.nom === "Les débuts de Kaká", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 18 && api.tailleD1("ITA", 2003) === 18 && api.tailleD1("ITA", 2004) === 20 && S.d2.length === 20, "la dernière Serie A à dix-huit clubs (vingt l'été suivant), la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 7)) === JSON.stringify(["MIL", "ROM", "JUV", "INT", "PAR", "LAZ", "UDI"]), "le Milan champion, devant la Roma, la Juventus, l'Inter, Parma, la Lazio et l'Udinese");
  dit(JSON.stringify(S.d1.slice(12)) === JSON.stringify(["RGC", "SIE", "PRG", "MOD", "EMP", "ANC"]), "la Reggina devant Siena ; Perugia (barrage perdu), Modena, Empoli et Ancona ferment l'élite");
  dit(JSON.stringify(S.d2.slice(0, 6)) === JSON.stringify(["PAL", "CAG", "LVR", "MES", "ATA", "FIO"]), "Palermo, Cagliari, Livorno, Messina et l'Atalanta, promus, puis la Fiorentina du barrage, ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(16)) === JSON.stringify(["SAL", "ALB", "HEL", "VEN"]), "Salernitana, AlbinoLeffe, Hellas Verona et Venezia la ferment");
  dit(!["BAI", "PES", "AVE", "COM"].some(c => S.d1.concat(S.d2).includes(c)), "Bari, Pescara, Avellino et Como, les quatre derniers des vingt-quatre, écartés");
  dit(["GEN", "SAL", "FIO", "NAP", "TRV", "ALB"].every(c => S.d2.includes(c)), "Genoa et Salernitana repêchés, la Fiorentina admise, Napoli, Treviso et AlbinoLeffe en Serie B");
  const avant = api.SAISONS["ITA-2002-03"].d1;
  dit(["SIE", "SAM", "LEC", "ANC"].every(c => S.d1.includes(c) && !avant.includes(c)), "les promus de 2002-03 en Serie A");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0304[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0304[c].length, 0);
  dit(n1 === 360 && n2 === 360, "720 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2003");
{
  const T = api.SIEGES_ITA[2003];
  dit(meme(S.euroC1, ["JUV", "INT", "MIL", "LAZ"]) && S.euroC2.length === 0 && meme(S.euroC3, ["PAR", "UDI", "ROM", "PRG"]), "Juventus, Inter, Milan et Lazio en C1 ; Parma, Udinese, Roma et Perugia en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2003]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("A. Shevchenko", "MIL") && note("A. Shevchenko")[3] === 90 && au("Kaká", "MIL") && note("Kaká")[3] === 82 && note("Kaká")[2] === 21, "Shevchenko, meilleur buteur et Ballon d'or 2004 (90), Kaká, vingt et un ans, joueur de l'année (82)");
  dit(au("A. Pirlo", "MIL") && au("C. Seedorf", "MIL") && au("P. Maldini", "MIL") && au("A. Nesta", "MIL") && au("Cafu", "MIL"), "Pirlo, Seedorf, Maldini, Nesta et Cafu au Milan");
  dit(au("A. Gilardino", "PAR") && note("A. Gilardino")[3] === 78 && au("Adriano", "PAR") && note("Adriano")[3] === 82, "Gilardino (vingt-trois buts, 78) et Adriano (82) à Parma");
  dit(au("F. Totti", "ROM") && note("F. Totti")[3] === 86 && au("A. Cassano", "ROM") && note("A. Cassano")[3] === 75, "Totti (86) et Cassano (75) à la Roma");
  dit(au("J. Chevantón", "LEC") && note("J. Chevantón")[3] === 77 && au("R. Baggio", "BRS") && au("G. Signori", "BGN") && au("D. Trezeguet", "JUV") && au("C. Vieri", "INT"), "Chevantón (77) à Lecce, Baggio à Brescia et Signori à Bologna pour leur dernière saison, Trezeguet, Vieri");
  dit(au("L. Toni", "PAL") && note("L. Toni")[3] === 75 && au("C. Lucarelli", "LVR") && note("C. Lucarelli")[3] === 74 && au("I. Protti", "LVR") && note("I. Protti")[3] === 72 && au("C. Riganò", "FIO"), "Toni, trente buts (75), Lucarelli (74) et Protti (72) à Livorno, Riganò à la Fiorentina");
  dit(au("D. Milito", "GEN") && au("Aldair", "GEN"), "Diego Milito et Aldair au Genoa");
  const tous = [].concat(...Object.values(api.STARS_ITA0304), ...Object.values(api.STARS_D2_ITA0304));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 720, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[\u200B-\u200F\u00A0]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(!au("Adriano", "INT") && au("D. Stanković", "LAZ") && !au("D. Stanković", "INT") && !au("I. Vannucchi", "EMP") && !au("Jeda", "PAL"), "Adriano à Parma et Stanković à la Lazio (l'Inter en janvier), Vannucchi pas à Empoli ni Jeda à Palermo (arrivés l'hiver)");
  dit(!au("S. Makinwa", "MOD") && !au("N. Abeijón", "CAG") && !au("D. Maietta", "PRG") && !au("R. Biancolino", "VEN") && !au("L. Minopoli", "PIA"), "Makinwa, Abeijón, Maietta, Biancolino et Minopoli, venus d'un club écarté en cours de saison, n'y sont pas");
  dit(!PAR_NOM.has("Emerson") && au("D. Corvia", "ROM"), "Emerson, sans nom libre, remplacé à la Roma par Corvia");
  dit(au("G. Gattuso", "MIL") && !PAR_NOM.has("Gennaro Gattuso") && au("O. A. Brevi", "ASC") && !PAR_NOM.has("O. Brevi"), "Gattuso et Brevi (passé à Ascoli) sous leur graphie du jeu");
  dit(note("A. Buscè")[1] === "M" && note("P. Foggia")[1] === "M" && au("A. Buscè", "EMP"), "Buscè et Foggia milieux à Empoli (ruolo=C)");
  const pal = api.STARS_D2_ITA0304.PAL.filter(t => t[1] === "A").map(t => t[0]);
  dit(pal.length >= 4 && pal.includes("S. Pepe") && pal.includes("F. Brienza") && pal.includes("L. Toni"), "Palermo a ses quatre attaquants, dont Pepe et Brienza (ruolo=A)");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0203, api.STARS_D2_ITA0203]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2002-03 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 450, communs + " hommes déjà présents en 2002-03");
}

console.log("\n6) Une carrière italienne depuis 2003-04");
{
  api.nouvellePartie("MIL", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2003-04" && api.anneeJeu() === 2003, "G.pays = ITA, « 2003-04 », 2003");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2006, "carrière rendue en 2006-07");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2003-04 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2003-04 : TOUT EST VERT");
