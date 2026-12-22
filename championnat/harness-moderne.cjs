/* Harnais de validation — L'ÉPOQUE MODERNE (MOD-A, v3.60, 13/12/2026)
   L'étape de structure qui ouvre les saisons 2010-11 à 2025-26. Le moteur avait été écrit pour 1990-2010 ;
   ce harnais garde chacune des bornes trouvées et corrigées, pour qu'aucune saison moderne ne les rouvre.
   A) les étés internationaux de 2014 à 2024, par pays (France, Angleterre, Italie), vérifiés à la source
   B) les deux étés qui ne sont pas pairs : l'Euro 2020 joué en 2021, le Mondial du Qatar joué l'hiver 2022
   C) le nom des coupes d'Europe suit l'année : Ligue Europa dès 2009-10, Ligue Europa Conférence dès 2021-22
   D) la qualification suit l'époque : plus de Coupe des Coupes après 1998-99, la Conférence dès 2021-22
   E) le mot d'ouverture : l'Euro 2020 annoncé pour 2021, le Qatar en pleine saison
   F) le reste du moteur ne borne rien à 2010 : années, libellés, tailles, listes datées
   Usage : node harness-moderne.cjs                                                                     */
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

const epilogue = "\n;return {PAYS,HONNEURS_PAYS,honneurEte,voitPays,COMPETS,nomCompet,TOURNOIS_ETE,TOURNOIS_HIVER," +
  "SAISONS,nouvellePartie,jouerJournee,intersaison,anneeJeu,tailleD1,echangesDiv,libDiv,tagDiv," +
  "SPONSORS_RINGARDS,SPONSORS_PROPRES,SPONSORS_SULFUREUX,EQUIPEMENTIERS,SPONSORS_RINGARDS_ANG,SPONSORS_PROPRES_ANG," +
  "SPONSORS_SULFUREUX_ANG,EQUIPEMENTIERS_ANG,SPONSORS_RINGARDS_ITA,SPONSORS_PROPRES_ITA,SPONSORS_SULFUREUX_ITA,EQUIPEMENTIERS_ITA," +
  "getG:function(){return G;}};";
const api = new Function(script + epilogue)();
const { PAYS, HONNEURS_PAYS, honneurEte, voitPays, COMPETS, nomCompet, TOURNOIS_ETE, TOURNOIS_HIVER, SAISONS } = api;

let echecs = 0;
const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { echecs++; console.log("  ✗ ÉCHEC : " + m); } };

/* ===== A) les étés de 2014 à 2024 ===== */
console.log("A) Les étés internationaux de l'époque moderne, vus de chaque pays");
const MODERNES = [2014, 2016, 2018, 2021, 2023, 2024];
const VAINQ = { 2014: "Allemagne", 2016: "Portugal", 2018: "France", 2021: "Italie", 2023: "Argentine", 2024: "Espagne" };
const PAYS_DU = { FR: /Bleus|France/i, ANG: /Angleterre/i, ITA: /Italie/i };
for (const c of ["FR", "ANG", "ITA"]) {
  const T = HONNEURS_PAYS[c];
  ok(MODERNES.every(a => typeof T[a] === "string" && T[a].length >= 120),
    `${c} : les six dépêches modernes sont écrites (${MODERNES.join(", ")})`);
  const faux = MODERNES.filter(a => !new RegExp(VAINQ[a], "i").test(T[a] || ""));
  ok(faux.length === 0, `${c} : chaque dépêche nomme le vrai vainqueur${faux.length ? " — " + faux.join(", ") : ""}`);
  const muets = MODERNES.filter(a => !PAYS_DU[c].test(T[a] || ""));
  ok(muets.length === 0, `${c} : chaque dépêche parle du pays de la carrière${muets.length ? " — " + muets.join(", ") : ""}`);
  const sales = Object.entries(T).filter(([, t]) => /[<>"—]/.test(t)).map(([a]) => a);
  ok(sales.length === 0, `${c} : ni chevron, ni guillemet droit, ni tiret long${sales.length ? " — " + sales.join(", ") : ""}`);
  ok(!(2022 in T) && !(2020 in T) && !Object.keys(T).some(a => +a > 2024),
    `${c} : ni 2020, ni 2022, rien après 2024 (la table s'arrête où s'arrête la vérification)`);
}
{
  const sacres = c => Object.entries(HONNEURS_PAYS[c]).filter(([, t]) => t.includes(PAYS[c].triomphe)).map(([a]) => +a).sort((a, b) => a - b).join(",");
  ok(sacres("FR") === "1998,2000,2018", `France : trois sacres lus comme tels, 1998, 2000 et 2018 (${sacres("FR")})`);
  ok(sacres("ITA") === "2006,2021", `Italie : deux sacres, 2006 et l'Euro 2020 joué en 2021 (${sacres("ITA")})`);
  ok(sacres("ANG") === "", `Angleterre : aucun sacre, malgré deux finales d'Euro (${sacres("ANG") || "aucun"})`);
  ok(/Wembley/.test(HONNEURS_PAYS.ANG[2021]) && /Berlin/.test(HONNEURS_PAYS.ANG[2024]),
    "les deux finales anglaises perdues sont là : Wembley en 2021, Berlin en 2024");
  ok(/Islande/.test(HONNEURS_PAYS.ANG[2016]) && /Macédoine du Nord/.test(HONNEURS_PAYS.ITA[2023]) && /Suède/.test(HONNEURS_PAYS.ITA[2018]),
    "les éliminations qui ont marqué : l'Islande à Nice, la Suède puis la Macédoine du Nord en barrage");
  ok(/Moscou/.test(HONNEURS_PAYS.FR[2018]) && /Croatie/.test(HONNEURS_PAYS.FR[2018]),
    "le sacre français de 2018 : 4-2 contre la Croatie à Moscou");
  // la fête des internationaux suit le marqueur : non-régression des anciens étés
  ok(HONNEURS_PAYS.FR[1998] === "ÉTÉ 98 · COUPE DU MONDE EN FRANCE : LA FRANCE CHAMPIONNE DU MONDE ! Un 3-0 en finale qui restera à jamais.",
    "non-régression : l'été 98 français est identique à l'octet près");
}

/* ===== B) les deux étés qui ne sont pas pairs ===== */
console.log("\nB) L'Euro 2020 joué en 2021, le Qatar joué l'hiver 2022");
for (const c of ["FR", "ANG", "ITA"]) {
  voitPays(c, 1995, false);
  ok(honneurEte(2020) === undefined && /^ÉTÉ 2021 · /.test(honneurEte(2021) || "") && /Euro 2020|EURO 2020/.test(honneurEte(2021) || ""),
    `${c} : l'été 2020 est muet, l'Euro 2020 se raconte à l'été 2021`);
  ok(honneurEte(2022) === undefined && /^HIVER 2022 · /.test(honneurEte(2023) || "") && /Qatar/.test(honneurEte(2023) || ""),
    `${c} : la fin de 2021-22 est muette, le Qatar se raconte à la fin de 2022-23, sous « HIVER 2022 »`);
}
voitPays("FR", 1995, false);

/* ===== C) le nom des coupes suit l'année ===== */
console.log("\nC) Le nom des coupes d'Europe suit l'année");
ok(nomCompet("C3", 1995) === "Coupe UEFA" && nomCompet("C3", 2008) === "Coupe UEFA" && nomCompet("C3", 2009) === "Ligue Europa" && nomCompet("C3", 2025) === "Ligue Europa",
  "C3 : Coupe UEFA jusqu'en 2008-09, Ligue Europa dès 2009-10");
ok(nomCompet("C2", 1995) === "Coupe des Coupes" && nomCompet("C2", 2020) === "Coupe des Coupes" && nomCompet("C2", 2021) === "Ligue Europa Conférence",
  "C2 : Coupe des Coupes (jusqu'en 1998-99, puis vide), Ligue Europa Conférence dès 2021-22");
ok([1992, 2009, 2024, 2025].every(a => nomCompet("C1", a) === "Ligue des Champions") && [1990, 1991].every(a => nomCompet("C1", a) === "Coupe des clubs champions"), "C1 : Coupe des clubs champions jusqu'en 1991-92, Ligue des Champions ensuite (v3.86)");
voitPays("FR", 2008, false);
const c3a = COMPETS.C3.nom;
voitPays("FR", 2009, false);
const c3b = COMPETS.C3.nom;
voitPays("FR", 2021, false);
const c2c = COMPETS.C2.nom;
voitPays("FR", 1995, false);
ok(c3a === "Coupe UEFA" && c3b === "Ligue Europa" && c2c === "Ligue Europa Conférence" && COMPETS.C3.nom === "Coupe UEFA",
  "à l'accueil, COMPETS lit l'année regardée (2008 : Coupe UEFA, 2009 : Ligue Europa, 2021 : Conférence)");
try {
  api.nouvellePartie(SAISONS["2009-10"].euroC3[0], "2009-10");
  const G = api.getG();
  ok(G.euro.compet === "C3" && COMPETS.C3.nom === "Ligue Europa",
    `en carrière 2009-10, ${G.monClub} joue la Ligue Europa (et l'écran de la coupe, l'accueil et le mot d'ouverture lisent ce nom)`);
  api.nouvellePartie("BOR", "1995-96");
  ok(api.getG().euro.compet === "C3" && COMPETS.C3.nom === "Coupe UEFA",
    "non-régression : en 1995-96, Bordeaux joue toujours la Coupe UEFA");
  api.nouvellePartie("PSG", "1995-96");
  ok(api.getG().euro.compet === "C2" && COMPETS.C2.nom === "Coupe des Coupes", "non-régression : le PSG de 1995-96 joue la Coupe des Coupes");
} catch (e) { ok(false, "exception C : " + e.stack); }

/* ===== D) la qualification suit l'époque ===== */
console.log("\nD) La qualification européenne suit l'époque de la saison qui vient");
function finitAvec(cle, clubId, regle) { // joue 37 journées, règle la fin, joue la 38e, passe l'intersaison (où se décide l'Europe)
  api.nouvellePartie(clubId, cle);
  for (let d = 0; d < 37; d++) api.jouerJournee();
  regle(api.getG());
  api.jouerJournee();
  api.getG().vire = null;
  api.intersaison();
  return api.getG().euroCompet;
}
function coupeGagnee(G) { G.coupe = G.coupe || {}; G.coupe.vainqueur = G.monClub; }
try {
  // un club de D2 qui gagne la coupe nationale : seule la branche « coupe » peut le qualifier
  const k97 = "1997-98", k98 = "1998-99", k09 = "2009-10";
  const e97 = finitAvec(k97, SAISONS[k97].d2[10], coupeGagnee);
  ok(e97 === "C2", `fin de 1997-98 : le vainqueur de la coupe va en Coupe des Coupes 1998-99, la dernière (${e97})`);
  const e98 = finitAvec(k98, SAISONS[k98].d2[10], coupeGagnee);
  ok(e98 === "C3", `fin de 1998-99 : la Coupe des Coupes n'existe plus, le vainqueur de la coupe va en Coupe UEFA (${e98})`);
  const e09 = finitAvec(k09, SAISONS[k09].d2[10], coupeGagnee);
  ok(e09 === "C3", `fin de 2009-10 : le vainqueur de la coupe va en Ligue Europa (${e09})`);
  // le cinquième de D1 : rien avant 2021, la Conférence ensuite (saison d'essai, an 2021, sur le plateau de 2009-10)
  const cinquieme = G => {
    const autres = G.clubs.filter(c => c.id !== G.monClub);
    G.clubs.forEach(c => { c.pts = 0; c.bp = 0; c.bc = 0; });
    autres.forEach((c, i) => { c.pts = 400 - (i < 4 ? i : i + 1) * 10; });
    G.clubs.find(c => c.id === G.monClub).pts = 400 - 4 * 10;
    if (G.coupe) G.coupe.vainqueur = null;
  };
  const e5a = finitAvec(k09, SAISONS[k09].d1[12], cinquieme);
  ok(e5a === null, `fin de 2009-10 : le cinquième de D1 ne joue pas l'Europe (${e5a})`);
  const CLE = "ESSAI-2021-22";
  SAISONS[CLE] = Object.assign({}, SAISONS[k09], { an: 2021, titre: "2021-22", nom: "Essai moderne", euroC1: [], euroC2: [], euroC3: [] });
  try {
    const e5b = finitAvec(CLE, SAISONS[CLE].d1[12], cinquieme);
    ok(e5b === "C2", `fin de 2021-22 (essai) : le cinquième de D1 va en Ligue Europa Conférence (${e5b})`);
    const eC = finitAvec(CLE, SAISONS[CLE].d2[10], coupeGagnee);
    ok(eC === "C3", `fin de 2021-22 (essai) : le vainqueur de la coupe va en Ligue Europa, pas en Conférence (${eC})`);
    api.nouvellePartie(SAISONS[CLE].d1[12], CLE);
    ok(api.anneeJeu() === 2021 && COMPETS.C2.nom === "Ligue Europa Conférence" && COMPETS.C3.nom === "Ligue Europa",
      "une carrière ouverte en 2021 lit les noms de 2021");
  } finally { delete SAISONS[CLE]; }
} catch (e) { ok(false, "exception D : " + e.stack); }

/* ===== E) le mot d'ouverture ===== */
console.log("\nE) Le mot d'ouverture annonce le bon tournoi au bon moment");
ok(!(2020 in TOURNOIS_ETE) && /Euro 2020/.test(TOURNOIS_ETE[2021] || ""), "l'Euro 2020 s'annonce pour juin 2021, pas pour juin 2020");
ok(!(2022 in TOURNOIS_ETE) && /Qatar/.test(TOURNOIS_HIVER[2022] || ""), "le Qatar n'est pas un tournoi de juin : il tombe au milieu de 2022-23");
ok(/Allemagne/.test(TOURNOIS_ETE[2024] || "") && /États-Unis/.test(TOURNOIS_ETE[2026] || ""), "l'Euro 2024 en Allemagne et le Mondial 2026 en Amérique du Nord s'annoncent");
ok(TOURNOIS_ETE[1998] === "LA COUPE DU MONDE, EN FRANCE" && TOURNOIS_ETE[2012] === "l'Euro, en Pologne et en Ukraine",
  "non-régression : les annonces d'avant n'ont pas bougé");

/* ===== F) le reste du moteur ===== */
console.log("\nF) Le reste du moteur ne borne rien à 2010");
ok([2010, 2015, 2023, 2025].every(a => api.tailleD1("FR", a) === 20 && api.tailleD1("ANG", a) === 20 && api.tailleD1("ITA", a) === 20),
  "les divisions restent à vingt (la Ligue 1 à dix-huit dès 2023-24 se règle par repêchés ou écartés, comme en 1997-98)");
ok([2010, 2020, 2025].every(a => { const e = api.echangesDiv("FR", a, 20); return e.desc === 3 && e.mont === 3; }), "trois montées et trois descentes, toutes les années");
ok(PAYS.ANG.div1(2015) === "Premier League" && PAYS.ANG.div2(2015) === "Championship" && PAYS.ITA.div1(2020) === "Serie A",
  "les libellés de division tiennent après 2010 (Premier League, Championship, Serie A)");
{
  const listes = ["SPONSORS_RINGARDS", "SPONSORS_PROPRES", "SPONSORS_SULFUREUX", "EQUIPEMENTIERS"];
  const vides = [];
  for (const suf of ["", "_ANG", "_ITA"]) for (const b of listes) {
    const L = api[b + suf];
    for (let a = 2010; a <= 2025; a++) if (!L.some(s => (!s.de || a >= s.de) && (!s.a || a <= s.a))) vides.push(b + suf + " " + a);
  }
  ok(vides.length === 0, `aucune liste datée (sponsors, équipementiers) n'est vide entre 2010 et 2025${vides.length ? " — " + vides.slice(0, 5).join(", ") : ""}`);
}
try { // la saison suivante se nomme bien au-delà de 2010 (format AAAA-AA)
  const CLE = "ESSAI-2024-25";
  SAISONS[CLE] = Object.assign({}, SAISONS["2009-10"], { an: 2024, titre: "2024-25", nom: "Essai moderne", euroC1: [], euroC2: [], euroC3: [] });
  try {
    api.nouvellePartie(SAISONS[CLE].d1[3], CLE);
    const G = api.getG();
    ok(api.anneeJeu() === 2024 && G.saison === "2024-25", `une carrière ouverte en 2024 s'appelle « ${G.saison} »`);
    for (let d = 0; d < 38; d++) api.jouerJournee();
    ok(api.getG().journee >= 38, "et une saison de 2024-25 se joue jusqu'à la 38e journée sans exception");
  } finally { delete SAISONS[CLE]; }
} catch (e) { ok(false, "exception F : " + e.stack); }

console.log("\n" + (echecs ? `✗ ${echecs} ÉCHEC(S)` : "✓ TOUT EST VERT"));
process.exit(echecs ? 1 : 0);
