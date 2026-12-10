/* Harnais de validation — SAISON DE DÉPART ITA 2009-10
   La vingtième et dernière saison italienne du plan, assemblée par la tâche planifiée le 10/12/2026, et relevée SUR
   TRANSFERMARKT (effectifs, « Joined », minutes ; neuf pages refusées au premier passage, servies à la reprise unique) ;
   coups d'envoi du 22 août 2009 en Serie A et du 21 août en Serie B.
   `harness-italie.cjs` tient le cadre ; ici, les FAITS :
   1) le plateau réel : l'Inter de Mourinho, la Roma, le Milan, la Sampdoria, Palermo et Napoli en tête ; Atalanta, Siena et
      Livorno relégués ; la Serie B ramenée de vingt-deux à vingt (Gallipoli et Salernitana écartés), Lecce, Cesena et Brescia
      en tête,
   2) les sièges de 2009,
   3) les hommes : Milito, joueur de l'année ; Di Natale, meilleur buteur ; Pastore, meilleur jeune ; Maicon et Lúcio, dans
      l'équipe FIFA/FIFPro de l'année ; Miccoli et Pazzini ; Éder, Bianchi et Pinilla en Serie B,
   4) les arbitrages du relevé : Sneijder gardé à l'Inter (décision de l'auteur, v3.55) ; Pandev, Toni et Beckham, arrivés
      en janvier, hors des effectifs ; Felipe à
      l'Udinese ; Júlio César, le Marco Rossi de la Sampdoria, Nenê et César sans nom libre, chacun remplacé ; Gattuso,
      Castillo et Defendi sous leur graphie du jeu ; les attaquants de la rosa italienne ; Tomović et Jokić accentués,
   5) l'âge suivi d'une saison italienne à l'autre, 6) une carrière de trois saisons
   Usage : node harness-ita0910.cjs                                                        */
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
  "SAISONS,STARS_ITA0809,STARS_D2_ITA0809,STARS_ITA0910,STARS_D2_ITA0910,D1_ITA0910,D2_ITA0910,SIEGES_ITA,CLASSEMENT_REEL," +
  "PRENOMS_VRAIS,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const dit = (c, m) => (c ? ok(m) : fail(m));
const KEY = "ITA-2009-10";
const S = api.SAISONS[KEY];
const meme = (x, y) => JSON.stringify([...x].sort()) === JSON.stringify([...y].sort());

const PAR_NOM = new Map();
for (const [club, lst] of Object.entries(api.STARS_ITA0910)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 1 });
for (const [club, lst] of Object.entries(api.STARS_D2_ITA0910)) for (const t of lst) PAR_NOM.set(t[0], { club, t, div: 2 });
const au = (nom, club) => (PAR_NOM.get(nom) || {}).club === club;
const note = n => (PAR_NOM.get(n) || { t: [0, 0, 0, 0, 0] }).t;

console.log("1) Le plateau réel de 2009-10");
{
  dit(!!S && S.pays === "ITA" && S.an === 2009 && S.titre === "2009-10", "au registre : ITA, 2009, « 2009-10 »");
  dit(S.nom === "Le triplé de Mourinho", "son nom : « " + S.nom + " »");
  dit(S.d1.length === 20 && api.tailleD1("ITA", 2009) === 20 && S.d2.length === 20, "la Serie A à vingt clubs, la Serie B à vingt");
  dit(JSON.stringify(S.d1.slice(0, 6)) === JSON.stringify(["INT", "ROM", "MIL", "SAM", "PAL", "NAP"]), "l'Inter, la Roma, le Milan, la Sampdoria, Palermo et Napoli en tête");
  dit(JSON.stringify(S.d1.slice(17)) === JSON.stringify(["ATA", "SIE", "LVR"]), "Atalanta, Siena et Livorno relégués");
  dit(JSON.stringify(S.d2.slice(0, 3)) === JSON.stringify(["LEC", "CES", "BRS"]), "Lecce, Cesena et Brescia ouvrent la Serie B");
  dit(JSON.stringify(S.d2.slice(17)) === JSON.stringify(["TRI", "PAD", "MAN"]), "Triestina, Padova et Mantova la ferment");
  dit(!["GAL", "SAL"].some(c => S.d1.concat(S.d2).includes(c)), "Gallipoli et Salernitana, les deux derniers des vingt-deux, écartés");
  const avant = api.SAISONS["ITA-2008-09"];
  dit(["BAI", "PAR", "LVR"].every(c => S.d1.includes(c) && avant.d2.includes(c)), "Bari, Parma et Livorno, montés de Serie B");
  dit(["TOR", "RGC", "LEC"].every(c => S.d2.includes(c) && avant.d1.includes(c)), "Torino, Reggina et Lecce descendus de Serie A");
  dit(["CES", "CRO", "PAD"].every(c => S.d2.includes(c) && !avant.d1.concat(avant.d2).includes(c)), "Cesena, Crotone et Padova, montés de Lega Pro");
  const R = api.CLASSEMENT_REEL[KEY];
  dit(!!R && R.d1 === S.d1.join(" ") && R.d2 === S.d2.join(" "), "le vrai classement (CLASSEMENT_REEL) est exactement le plateau, dans l'ordre");
  const n1 = S.d1.reduce((s, c) => s + api.STARS_ITA0910[c].length, 0), n2 = S.d2.reduce((s, c) => s + api.STARS_D2_ITA0910[c].length, 0);
  dit(n1 === 400 && n2 === 360, "760 vrais joueurs (" + n1 + " + " + n2 + ")");
}
console.log("\n2) Les sièges européens de 2009");
{
  const T = api.SIEGES_ITA[2009];
  dit(meme(S.euroC1, ["INT", "JUV", "MIL", "FIO"]) && S.euroC2.length === 0 && meme(S.euroC3, ["LAZ", "GEN", "ROM"]), "Inter, Juventus, Milan et Fiorentina en C1 ; Lazio, Genoa et Roma en C3");
  dit(meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3), "les trois listes concordent avec SIEGES_ITA[2009]");
}
console.log("\n3) Les hommes de la saison");
{
  dit(au("D. Milito", "INT") && note("D. Milito")[3] === 88, "Milito, joueur de l'année, vingt-deux buts et la finale de Madrid (88)");
  dit(au("A. Di Natale", "UDI") && note("A. Di Natale")[3] === 85, "Di Natale, meilleur buteur avec vingt-neuf buts (85)");
  dit(au("J. Pastore", "PAL") && note("J. Pastore")[3] === 76, "Pastore, meilleur jeune (76)");
  dit(au("Maicon", "INT") && note("Maicon")[3] === 84 && au("Lúcio", "INT") && note("Lúcio")[3] === 82, "Maicon (84) et Lúcio (82), dans l'équipe FIFA/FIFPro de l'année");
  dit(au("S. Eto'o", "INT") && au("J. Zanetti", "INT") && au("E. Cambiasso", "INT") && au("M. Balotelli", "INT") && au("T. Motta", "INT"), "Eto'o, Zanetti, Cambiasso, Balotelli et Thiago Motta à l'Inter");
  dit(au("F. Miccoli", "PAL") && note("F. Miccoli")[3] === 78 && au("G. Pazzini", "SAM") && note("G. Pazzini")[3] === 78, "Miccoli et Pazzini, dix-neuf buts chacun (78)");
  dit(au("F. Totti", "ROM") && au("D. De Rossi", "ROM") && au("Júlio Sérgio", "ROM"), "Totti, De Rossi et Júlio Sérgio à la Roma");
  dit(au("Ronaldinho", "MIL") && au("A. Pato", "MIL") && au("T. Silva", "MIL") && au("A. Pirlo", "MIL") && au("K. Huntelaar", "MIL"), "Ronaldinho, Pato, Thiago Silva, Pirlo et Huntelaar au Milan");
  dit(au("G. Buffon", "JUV") && au("Diego", "JUV") && au("F. Cannavaro", "JUV") && au("F. Melo", "JUV"), "Buffon, Diego, Cannavaro et Felipe Melo à la Juventus");
  dit(au("Éder", "EMP") && note("Éder")[3] === 75 && au("R. Bianchi", "TOR") && note("R. Bianchi")[3] === 75 && au("M. Pinilla", "GRO") && note("M. Pinilla")[3] === 73, "en Serie B, Éder, vingt-six buts (75), Bianchi (75) et Pinilla (73)");
  const tous = [].concat(...Object.values(api.STARS_ITA0910), ...Object.values(api.STARS_D2_ITA0910));
  dit(tous.every(t => t[2] >= 15 && t[2] <= 40 && t[3] >= 55 && t[3] <= 90 && t[4] >= t[3]), "âges de 15 à 40 ans, notes de 55 à 90, potentiel ≥ note");
  const sansPrenom = [...PAR_NOM.keys()].filter(n => /^[A-ZÀ-ÝŁŠŽČ][a-z]*\. /.test(n) && !(n in api.PRENOMS_VRAIS));
  dit(sansPrenom.length === 0, "chaque nom à initiale a son entrée de prénom" + (sansPrenom.length ? " — " + sansPrenom.slice(0, 8).join(", ") : ""));
  dit(PAR_NOM.size === 760, "aucun nom court porté par deux hommes (" + PAR_NOM.size + " noms)");
  dit(![...PAR_NOM.keys()].some(n => /^[A-Z][a-z]+\. /.test(n)), "aucune forme courte à initiale de plusieurs lettres");
  dit(![...PAR_NOM.keys()].some(n => /[\u200b-\u200f\u00a0]|&#/.test(n)), "aucun caractère invisible ni entité HTML dans un nom");
}
console.log("\n4) Les arbitrages du relevé");
{
  dit(!au("G. Pandev", "INT") && !au("L. Toni", "ROM") && !PAR_NOM.has("D. Beckham"), "Pandev, Toni et Beckham, arrivés en janvier, hors des effectifs");
  dit(au("W. Sneijder", "INT") && note("W. Sneijder")[3] === 88 && !PAR_NOM.has("R. Quaresma"), "Sneijder, arrivé une semaine après la première journée, gardé à l'Inter par décision de l'auteur (88), à la place de Quaresma");
  dit(au("Felipe", "UDI"), "Felipe à l'Udinese, cédé à la Fiorentina en janvier");
  dit(au("H. Crespo", "GEN") && au("D. Suazo", "INT") && au("S. Floccari", "GEN"), "Crespo et Floccari au Genoa, Suazo à l'Inter : partis en janvier, au club du coup d'envoi");
  dit(!PAR_NOM.has("Júlio César") && au("P. Orlandoni", "INT") && au("F. Toldo", "INT"), "Júlio César, sans nom libre, remplacé à l'Inter par Orlandoni, gardien pour gardien");
  dit(au("Marco Rossi", "GEN") && au("D. Franceschini", "SAM"), "Marco Rossi au Genoa ; le défenseur de la Sampdoria, sans nom libre, remplacé par Franceschini");
  dit(!au("Nenê", "CAG") && au("C. Lupatelli", "CAG") && !au("César", "PAD") && au("G. Giovannini", "PAD"), "Nenê et César, sans nom libre, remplacés par Lupatelli et Giovannini");
  dit(au("G. Gattuso", "MIL") && !PAR_NOM.has("Gennaro Gattuso") && au("J. I. Castillo", "FIO") && !PAR_NOM.has("J. Castillo") && au("M. Defendi", "LEC") && !PAR_NOM.has("Marino Defendi"), "Gattuso, Castillo et Defendi sous leur graphie du jeu");
  dit(note("J. Biabiany")[1] === "A" && note("D. Oliveira")[1] === "A" && note("F. Brienza")[1] === "A" && note("F. Volpe")[1] === "A" && note("B. Bergougnoux")[1] === "A", "Biabiany, Diego Oliveira, Brienza, Volpe et Bergougnoux attaquants (rosas Wikipédia italiennes)");
  dit(au("G. Marilungo", "LEC") && au("A. Baclet", "LEC") && api.PRENOMS_VRAIS["A. Baclet"] === "Alain", "Marilungo et Alain Baclet à Lecce");
  dit(au("N. Tomović", "GEN") && au("B. Jokić", "CHI") && au("S. Kjær", "PAL"), "Tomović, Jokić et Kjær sous la graphie de la Wikipédia anglaise");
}
console.log("\n5) D'une saison italienne à l'autre");
{
  const A = new Map(); for (const T of [api.STARS_ITA0809, api.STARS_D2_ITA0809]) for (const c in T) for (const t of T[c]) A.set(t[0], t);
  const ecarts = [...PAR_NOM.entries()].filter(([n, v]) => A.has(n) && v.t[2] - A.get(n)[2] !== 1).map(([n]) => n);
  dit(ecarts.length === 0, "un homme présent en 2008-09 a pris un an exactement" + (ecarts.length ? " — " + ecarts.slice(0, 6).join(", ") : ""));
  const communs = [...PAR_NOM.keys()].filter(n => A.has(n)).length;
  dit(communs >= 500, communs + " hommes déjà présents en 2008-09");
}

console.log("\n6) Une carrière italienne depuis 2009-10");
{
  api.nouvellePartie("INT", KEY);
  const G = api.getG();
  dit(G.pays === "ITA" && G.saison === "2009-10" && api.anneeJeu() === 2009, "G.pays = ITA, « 2009-10 », 2009");
  dit(api.libDiv(1) === "Serie A", "l'élite s'appelle « Serie A »");
  let ex = null;
  try { for (let s = 0; s < 3; s++) { for (let j = 0; j < 38; j++) api.jouerJournee(); api.getG().vire = null; api.intersaison(); } } catch (e) { ex = e; }
  dit(!ex, "trois saisons jouées sans exception" + (ex ? " — " + ex.message : ""));
  const G2 = api.getG();
  dit(G2.clubs.concat(G2.autre || []).flatMap(c => (c.joueurs || []).filter(j => j.age > 38)).length === 0, "personne au-delà de trente-huit ans");
  dit(api.anneeJeu() === 2012, "carrière rendue en 2012-13");
}

console.log("");
if (FAILS) { console.error("❌ HARNAIS ITA 2009-10 : " + FAILS + " ÉCHEC(S)"); process.exit(1); }
console.log("✅ HARNAIS ITA 2009-10 : TOUT EST VERT");
