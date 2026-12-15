/* Harnais de validation — LES CLUBS ALLEMANDS (DEU-A, v3.66)
   Première étape du lot structure qui précède l'Allemagne, calquée sur harness-clubs-esp.cjs (ESP-A).
   Aucune saison allemande n'est encore jouable : on vérifie que les soixante-dix-huit clubs existent, qu'ils
   disent vrai, qu'ils ne marchent sur les pieds d'aucun club français, anglais, italien ni espagnol, et
   qu'une partie de ces quatre pays n'a pas bougé.
   A) la table CLUBS_DEU se tient : 78 clubs, aucun trou, aucun chiffre absurde
   B) les identifiants : aucun ne vole celui d'un autre pays, et cinq SEULEMENT sont partagés avec le vivier
      de Coupe d'Europe, les cinq clubs allemands qui y sont déjà
   C) metaClub retrouve chaque club allemand
   D) les blasons : un par club, deux couleurs valides et différentes, un style connu, la palette maison
   E) les rivalités : symétriques, un rival par club, chacune nommée, aucune paire entre deux pays
   F) les époques : de 1990 à 2009, personne ne joue dans un stade qui n'existe pas encore
   G) la France, l'Angleterre, l'Italie et l'Espagne n'ont pas bougé
   H) rien d'un libellé ne peut ouvrir une balise
   Usage : node harness-clubs-deu.cjs                                                             */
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
const generic = makeStub();
global.document = new Proxy(function () {}, {
  get(_t, p) { if (p === Symbol.toPrimitive) return () => ""; return generic; },
  set() { return true; }, apply() { return generic; }, has() { return true; }, construct() { return generic; },
});
global.window = { __TEST__: true, addEventListener() {}, removeEventListener() {}, localStorage: ls, location: { href: "" }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
global.localStorage = ls; global.navigator = { userAgent: "harness" };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.getComputedStyle = () => makeStub();
global.requestAnimationFrame = (cb) => setTimeout(cb, 0); global.cancelAnimationFrame = (id) => clearTimeout(id);

const api = new Function(script + "\n;return {CLUBS,CLUBS_D2,CLUBS_EXTRA,CLUBS_ANG,CLUBS_ITA,CLUBS_ESP,CLUBS_DEU,CLUBS_EUROPE,CLUBS_EUROPE_C2," +
  "CLUBS_EUROPE_C3,BLASONS,RIVAL,NOMS_RIVALITES,nomRivalite,metaClub,metaSaison,PRES_EPOQUE,STADE_EPOQUE," +
  "blason,esc};")();
const { CLUBS, CLUBS_D2, CLUBS_EXTRA, CLUBS_ANG, CLUBS_ITA, CLUBS_ESP, CLUBS_DEU, BLASONS, RIVAL, NOMS_RIVALITES, metaClub, metaSaison,
  PRES_EPOQUE, STADE_EPOQUE } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const DEU = CLUBS_DEU.map(c => c.id);
const SET_DEU = new Set(DEU);
const FR = [].concat(CLUBS, CLUBS_D2, CLUBS_EXTRA);
const SET_FR = new Set(FR.map(c => c.id));
const SET_ANG = new Set(CLUBS_ANG.map(c => c.id));
const SET_ITA = new Set(CLUBS_ITA.map(c => c.id));
const SET_ESP = new Set(CLUBS_ESP.map(c => c.id));
const EURO = [].concat(api.CLUBS_EUROPE, api.CLUBS_EUROPE_C2, api.CLUBS_EUROPE_C3);
const BAREME = { 10: 95e6, 9: 75e6, 8: 58e6, 7: 42e6, 6: 36e6, 5: 26e6, 4: 18e6, 3: 13e6, 2: 8e6, 1: 6e6 };

console.log("A) La table CLUBS_DEU : soixante-dix-huit clubs décrits, pas esquissés");
{
  ok(CLUBS_DEU.length === 78, `la table compte ${CLUBS_DEU.length} clubs allemands`);
  ok(SET_DEU.size === CLUBS_DEU.length, "aucun identifiant en double dans la table");
  const trous = CLUBS_DEU.filter(c => !c.id || !c.nom || !c.stade ||
    !Number.isFinite(c.cap) || !Number.isFinite(c.pres) || !Number.isFinite(c.budget));
  ok(trous.length === 0, `aucun champ manquant${trous.length ? " — " + trous.map(c => c.id).join(", ") : ""}`);
  const codes = CLUBS_DEU.filter(c => !/^[A-Z]{3}$/.test(c.id));
  ok(codes.length === 0, `tous les codes sont trois majuscules${codes.length ? " — " + codes.map(c => c.id).join(", ") : ""}`);
  ok(DEU.length === new Set(CLUBS_DEU.map(c => c.nom)).size, "aucun club ne porte le nom d'un autre");
  /* Les capacités : de la Kampfbahn de Havelse (3 500 places) à l'Olympiastadion de Berlin. */
  const caps = CLUBS_DEU.filter(c => !(c.cap >= 3000 && c.cap <= 100000));
  ok(caps.length === 0, `toutes les capacités sont plausibles (${Math.min(...CLUBS_DEU.map(c => c.cap))} à ${Math.max(...CLUBS_DEU.map(c => c.cap))} places)${caps.length ? " — " + caps.map(c => c.id).join(", ") : ""}`);
  const pres = CLUBS_DEU.filter(c => !(c.pres >= 1 && c.pres <= 10 && Number.isInteger(c.pres)));
  ok(pres.length === 0, `tous les prestiges sont des entiers de 1 à 10${pres.length ? " — " + pres.map(c => c.id).join(", ") : ""}`);
  const hors = CLUBS_DEU.filter(c => c.budget !== BAREME[c.pres]);
  ok(hors.length === 0, `chaque budget suit le barème français du moteur${hors.length ? " — " + hors.map(c => c.id).join(", ") : ""}`);
  const parPres = {}; for (const c of CLUBS_DEU) parPres[c.pres] = (parPres[c.pres] || 0) + 1;
  ok(Object.keys(parPres).length >= 6, `le plateau est étagé : ${Object.keys(parPres).sort((a, b) => a - b).map(p => p + "→" + parPres[p]).join(" ")}`);
  ok(CLUBS_DEU.some(c => c.pres >= 9) && CLUBS_DEU.filter(c => c.pres <= 2).length >= 30,
    "il y a un géant et une longue queue de peloton");
  ok(metaClub("BAY").pres === 9 && metaClub("SCH").pres === 4 && metaClub("WOB").pres === 2,
    "en 1990, le Bayern domine, Schalke est en 2. Bundesliga, Wolfsburg n'est encore personne");
  const EST = ["HRO", "DRE", "LOK", "CFC", "JEN", "ERF", "HFC", "STA"];
  ok(EST.every(id => SET_DEU.has(id)), "les huit clubs de l'Est entrés à la réunification (1991-92) sont au registre");
}

console.log("B) Les identifiants ne marchent sur les pieds de personne");
{
  const volés = DEU.filter(id => SET_FR.has(id) || SET_ANG.has(id) || SET_ITA.has(id) || SET_ESP.has(id));
  ok(volés.length === 0, `aucun code allemand ne reprend celui d'un club français, anglais, italien ou espagnol${volés.length ? " — " + volés.join(", ") : ""}`);
  const allemandsDEurope = EURO.filter(c => c.pays === "Allemagne").map(c => c.id).sort();
  const partagés = DEU.filter(id => EURO.some(c => c.id === id)).sort();
  ok(allemandsDEurope.join(",") === partagés.join(","),
    `les codes partagés avec l'Europe sont exactement les clubs allemands du vivier : ${partagés.join(", ")}`);
  ok(partagés.length === 5, `ils sont cinq, et pas un de plus (${partagés.join(", ")})`);
  const autresEuro = DEU.filter(id => EURO.some(c => c.id === id && c.pays !== "Allemagne"));
  ok(autresEuro.length === 0, `aucun club allemand ne prend le code d'un club étranger du vivier${autresEuro.length ? " — " + autresEuro.join(", ") : ""}`);
  const CONTOURNES = { HBS: "Hertha Berlin", LVK: "Bayer Leverkusen", SVW: "Waldhof Mannheim", STA: "Stahl Brandebourg",
    HFC: "Hallescher FC", OLB: "VfB Oldenburg", BAB: "SV Babelsberg" };
  const malCodés = Object.entries(CONTOURNES).filter(([id, nom]) => (metaClub(id) || {}).nom !== nom);
  ok(malCodés.length === 0, `les codes de contournement désignent le bon club${malCodés.length ? " — " + malCodés.map(x => x[0]).join(", ") : ""}`);
  ok(metaClub("HER").nom === "Hércules" && metaClub("LEV").nom === "Levante",
    "et HER reste Hércules, LEV Levante");
}

console.log("C) metaClub retrouve chaque club allemand");
{
  const perdus = DEU.filter(id => !metaClub(id));
  ok(perdus.length === 0, `les ${DEU.length} clubs sont retrouvés par leur code${perdus.length ? " — " + perdus.join(", ") : ""}`);
  const faux = DEU.filter(id => metaClub(id).nom !== CLUBS_DEU.find(c => c.id === id).nom);
  ok(faux.length === 0, `et c'est bien le bon club qui revient${faux.length ? " — " + faux.join(", ") : ""}`);
  ok(metaClub("PSG").nom === "Paris Saint-Germain" && metaClub("ARS").nom === "Arsenal" && metaClub("JUV").nom === "Juventus" && metaClub("BAR").nom === "FC Barcelone",
    "les clubs français, anglais, italiens puis espagnols passent toujours d'abord");
}

console.log("D) Les blasons : un par club, deux couleurs, un style connu");
{
  const sans = DEU.filter(id => !BLASONS[id]);
  ok(sans.length === 0, `les ${DEU.length} clubs ont leur blason${sans.length ? " — " + sans.join(", ") : ""}`);
  const hex = /^#[0-9a-f]{6}$/;
  const sales = DEU.filter(id => !hex.test(BLASONS[id].a) || !hex.test(BLASONS[id].b));
  ok(sales.length === 0, `toutes les couleurs sont des hex à six chiffres${sales.length ? " — " + sales.join(", ") : ""}`);
  const plates = DEU.filter(id => BLASONS[id].a === BLASONS[id].b);
  ok(plates.length === 0, `aucun blason n'a deux fois la même couleur${plates.length ? " — " + plates.join(", ") : ""}`);
  const styles = new Set(["uni", "v", "ray", "diag"]);
  const inconnus = DEU.filter(id => !styles.has(BLASONS[id].st));
  ok(inconnus.length === 0, `tous les styles sont connus du dessinateur${inconnus.length ? " — " + inconnus.join(", ") : ""}`);
  const paletteFR = new Set(Object.keys(BLASONS).filter(k => SET_FR.has(k)).flatMap(k => [BLASONS[k].a, BLASONS[k].b]));
  const horsPalette = DEU.flatMap(id => [BLASONS[id].a, BLASONS[id].b].filter(c => !paletteFR.has(c)).map(c => id + ":" + c));
  ok(horsPalette.length === 0, `aucune couleur hors de la palette maison, et aucune exception${horsPalette.length ? " — " + horsPalette.join(", ") : ""}`);
  ok(BLASONS.BAY.a === "#d40026" && BLASONS.DOR.a === "#f7d917" && BLASONS.DOR.b === "#111111" && BLASONS.WER.a === "#1c7c3a",
    "le Bayern en rouge, Dortmund en jaune et noir, le Werder en vert");
  ok(BLASONS.SCH.a === "#0a3580" && BLASONS.TSV.a === "#37a6dc" && BLASONS.STP.a === "#7a1f3d" && BLASONS.SGE.st === "ray",
    "Schalke bleu roi, 1860 bleu ciel, Sankt Pauli brun (grenat), Francfort rayé");
  let mauvais = [];
  for (const id of DEU) for (const t of [18, 28, 44]) {
    const s = api.blason(metaClub(id), t);
    if (!/^<svg /.test(s) || !s.includes("</svg>") || /undefined|NaN/.test(s)) mauvais.push(id + "@" + t);
  }
  ok(mauvais.length === 0, `les ${DEU.length} blasons se dessinent en 18, 28 et 44 px${mauvais.length ? " — " + mauvais.slice(0, 5).join(", ") : ""}`);
}

console.log("E) Les derbys allemands se tiennent debout");
{
  const paires = DEU.filter(id => RIVAL[id]);
  ok(paires.length === 44, `${paires.length} clubs allemands ont un rival désigné (vingt-deux derbys)`);
  const bancals = paires.filter(id => RIVAL[RIVAL[id]] !== id);
  ok(bancals.length === 0, `chaque rivalité est réciproque${bancals.length ? " — " + bancals.join(", ") : ""}`);
  const mixtes = paires.filter(id => !SET_DEU.has(RIVAL[id]));
  ok(mixtes.length === 0, `aucun club allemand n'a de rival étranger${mixtes.length ? " — " + mixtes.join(", ") : ""}`);
  const autres = [...SET_FR, ...SET_ANG, ...SET_ITA, ...SET_ESP].filter(id => RIVAL[id] && SET_DEU.has(RIVAL[id]));
  ok(autres.length === 0, `et aucun club d'un autre pays n'a de rival allemand${autres.length ? " — " + autres.join(", ") : ""}`);
  const anonymes = paires.filter(id => !(NOMS_RIVALITES[id + "-" + RIVAL[id]] || NOMS_RIVALITES[RIVAL[id] + "-" + id]));
  ok(anonymes.length === 0, `chaque derby porte un nom${anonymes.length ? " — " + anonymes.join(", ") : ""}`);
  const noms = Object.values(NOMS_RIVALITES);
  ok(new Set(noms).size === noms.length, `les ${noms.length} noms de derby du jeu sont tous différents`);
  const clésMortes = Object.keys(NOMS_RIVALITES).filter(k => k.split("-").some(id => !metaClub(id)));
  ok(clésMortes.length === 0, `aucun nom de derby ne cite un club inconnu${clésMortes.length ? " — " + clésMortes.join(", ") : ""}`);
  ok(api.nomRivalite("SCH", "DOR") === "Le Revierderby" && api.nomRivalite("WER", "HSV") === "Le Nordderby" &&
     api.nomRivalite("TSV", "BAY") === "Le derby de Munich" && api.nomRivalite("MGL", "KOE") === "Le derby du Rhin",
    "à l'œil : la Ruhr, le Nord, Munich et le Rhin se lisent dans les deux sens");
  ok(api.nomRivalite("PSG", "OM") === "Le Classique" && api.nomRivalite("RMA", "ATM") === "Le derby de Madrid",
    "et le Classique comme le derby de Madrid n'ont pas bougé");
}

console.log("F) De 1990 à 2009, personne ne joue dans un stade qui n'existe pas encore");
{
  const clésS = Object.keys(STADE_EPOQUE).filter(k => SET_DEU.has(k));
  const clésP = Object.keys(PRES_EPOQUE).filter(k => SET_DEU.has(k));
  ok(clésS.length >= 30 && clésP.length >= 25, `${clésS.length} clubs déménagent ou voient leur stade renommé, ${clésP.length} changent de standing dans la fenêtre`);
  const malRangées = [];
  for (const k of clésS) { let d = 0; for (const [a] of STADE_EPOQUE[k]) { if (a <= d || a < 1990 || a > 2010) malRangées.push(k + "/" + a); d = a; } }
  for (const k of clésP) { let d = 0; for (const [a] of PRES_EPOQUE[k]) { if (a <= d || a < 1990 || a > 2010) malRangées.push(k + "/" + a); d = a; } }
  ok(malRangées.length === 0, `toutes les dates sont dans la fenêtre et rangées dans l'ordre${malRangées.length ? " — " + malRangées.join(", ") : ""}`);
  const cassés = [];
  for (let an = 1990; an <= 2009; an++) for (const id of DEU) {
    const m = metaSaison(id, an);
    if (!m || !m.stade || !m.nom || !(m.cap >= 3000 && m.cap <= 100000) || !(m.pres >= 1 && m.pres <= 10) || !(m.budget > 0)) cassés.push(id + "/" + an);
  }
  ok(cassés.length === 0, `78 clubs × 20 saisons = ${78 * 20} fiches d'époque, toutes tenables${cassés.length ? " — " + cassés.slice(0, 6).join(", ") : ""}`);
  const FAITS = [
    ["BAY", 2004, "Olympiastadion"], ["BAY", 2005, "Allianz Arena"],
    ["TSV", 1994, "Grünwalder Stadion"], ["TSV", 1995, "Olympiastadion"], ["TSV", 2005, "Allianz Arena"],
    ["MGL", 2003, "Bökelberg"], ["MGL", 2004, "Borussia-Park"],
    ["SCH", 2000, "Parkstadion"], ["SCH", 2001, "Arena AufSchalke"], ["SCH", 2005, "Veltins-Arena"],
    ["WOB", 2001, "Elsterweg"], ["WOB", 2002, "Volkswagen Arena"],
    ["DOR", 2004, "Westfalenstadion"], ["DOR", 2005, "Signal Iduna Park"],
    ["VFB", 1992, "Neckarstadion"], ["VFB", 1993, "Gottlieb-Daimler-Stadion"], ["VFB", 2008, "Mercedes-Benz Arena"],
    ["LVK", 1997, "Ulrich-Haberland-Stadion"], ["LVK", 1998, "BayArena"],
    ["SVW", 1992, "Alsenweg"], ["SVW", 1993, "Carl-Benz-Stadion"],
    ["HOF", 2007, "Dietmar-Hopp-Stadion"], ["HOF", 2008, "Rhein-Neckar-Arena"],
    ["AAC", 2008, "Tivoli"], ["AAC", 2009, "Neuer Tivoli"],
    ["SKI", 1990, "Waldau"], ["SKI", 1991, "Neckarstadion"], ["SKI", 1992, "Waldau"],
    ["LOK", 1991, "Zentralstadion"], ["LOK", 1995, "Bruno-Plache-Stadion"],
    ["HSV", 2001, "AOL Arena"], ["KOE", 2003, "RheinEnergieStadion"], ["DUS", 2004, "LTU arena"],
    ["WER", 2009, "Weserstadion"], ["KAI", 2009, "Fritz-Walter-Stadion"], ["HBS", 2009, "Olympiastadion"],
  ];
  const fauxFaits = FAITS.filter(([id, an, st]) => metaSaison(id, an).stade !== st);
  ok(fauxFaits.length === 0, `les ${FAITS.length} faits de stade vérifiés tombent juste${fauxFaits.length ? " — " + fauxFaits.map(([i, a, s]) => `${i}/${a} attendait ${s}, trouve ${metaSaison(i, a).stade}`).join(" ; ") : ""}`);
  ok(metaSaison("HSV", 1999).cap === 61300 && metaSaison("HSV", 2000).cap === 57000, "le Volksparkstadion reconstruit sur place a ses propres places");
  ok(metaSaison("UNI", 2008).stade === "Friedrich-Ludwig-Jahn-Sportpark" && metaSaison("UNI", 2009).stade === "Alte Försterei",
    "et Union rentre à la Alte Försterei en 2009");
  const HIST = [
    ["BAY", 1990, 9], ["BAY", 2000, 10], ["DOR", 1990, 5], ["DOR", 1997, 8], ["DOR", 2005, 5],
    ["KAI", 1991, 6], ["KAI", 1996, 4], ["KAI", 1997, 6], ["KAI", 2006, 3],
    ["SCH", 1990, 4], ["SCH", 2001, 7], ["HBS", 1991, 2], ["HBS", 1999, 6],
    ["WOB", 2009, 6], ["HOF", 2008, 4], ["MGL", 1999, 3],
  ];
  const fauxHist = HIST.filter(([id, an, p]) => metaSaison(id, an).pres !== p);
  ok(fauxHist.length === 0, `les ${HIST.length} standings d'époque tombent juste${fauxHist.length ? " — " + fauxHist.map(([i, a, p]) => `${i}/${a} attendait ${p}, trouve ${metaSaison(i, a).pres}`).join(" ; ") : ""}`);
  ok(metaSaison("HOF", 2008).budget === metaSaison("HOF", 2007).budget * 2, "le budget de Hoffenheim double avec la montée (prestige 2 → 4)");
}

console.log("G) Une partie française, anglaise, italienne ou espagnole ne bouge pas");
{
  ok(CLUBS.length === 20 && CLUBS_D2.length === 20 && CLUBS_ANG.length === 72 && CLUBS_ITA.length === 74 && CLUBS_ESP.length === 86,
    `les tables française, anglaise, italienne et espagnole sont intactes (${CLUBS.length} + ${CLUBS_D2.length}, ${CLUBS_ANG.length}, ${CLUBS_ITA.length}, ${CLUBS_ESP.length})`);
  ok(metaClub("PSG").stade === "Parc des Princes" && metaClub("ARS").stade === "Highbury" && metaClub("MIL").stade === "San Siro" && metaClub("BAR").stade === "Camp Nou",
    "les fiches témoins répondent comme avant");
  ok(metaSaison("ARS", 2006).stade === "Emirates Stadium" && metaSaison("ESY", 2009).stade === "Cornellà-El Prat" && metaSaison("OM", 1998).cap === 60000,
    "et les époques aussi (Emirates 2006, Cornellà 2009, Vélodrome 1998)");
  ok(BLASONS.LIV.a === "#b8001f" && BLASONS.PSG.a === "#0a3580" && BLASONS.JUV.a === "#ffffff" && BLASONS.BAR.b === "#7a1f3d", "les blasons de Liverpool, du PSG, de la Juventus et du Barça n'ont pas bougé");
  ok(["BAY", "DOR", "WER", "KAI", "MGL"].every(id => BLASONS[id]),
    "les cinq clubs allemands du vivier ont désormais leurs couleurs, y compris en Coupe d'Europe");
}

console.log("H) Aucun libellé allemand ne peut ouvrir une balise");
{
  const tous = CLUBS_DEU.flatMap(c => [c.nom, c.stade])
    .concat(Object.keys(STADE_EPOQUE).filter(k => SET_DEU.has(k)).flatMap(k => STADE_EPOQUE[k].filter(e => e[1] !== null).map(e => e[1])))
    .concat(Object.values(NOMS_RIVALITES));
  const sales = tous.filter(t => /[<>"&]/.test(String(t)));
  ok(sales.length === 0, `aucun des ${tous.length} libellés ne porte de chevron, de guillemet ni d'esperluette${sales.length ? " — " + sales.join(", ") : ""}`);
  ok(tous.every(t => String(t).trim()), "et aucun n'est vide");
  ok(api.esc("Le derby de l'Erzgebirge").includes("Erzgebirge") && api.esc("Preußenstadion").includes("ß"),
    "l'apostrophe de l'Erzgebirge et l'eszett de Münster traversent l'échappement");
}

console.log(FAILS === 0 ? "\n✅ CLUBS ALLEMANDS : TOUT EST VERT" : "\n❌ CLUBS ALLEMANDS : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS ? 1 : 0);
