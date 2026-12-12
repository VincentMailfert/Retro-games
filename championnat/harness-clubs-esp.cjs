/* Harnais de validation — LES CLUBS ESPAGNOLS (ESP-A, v3.59)
   Première étape du lot structure qui précède l'Espagne, calquée sur harness-clubs-ita.cjs (ITA-A).
   Aucune saison espagnole n'est encore jouable : on vérifie que les quatre-vingt-six clubs existent, qu'ils
   disent vrai, qu'ils ne marchent sur les pieds d'aucun club français, anglais ni italien, et qu'une partie
   de ces trois pays n'a pas bougé.
   A) la table CLUBS_ESP se tient : 86 clubs, aucun trou, aucun chiffre absurde
   B) les identifiants : aucun ne vole celui d'un club français, anglais ou italien, et six SEULEMENT sont
      partagés avec le vivier de Coupe d'Europe, les six clubs espagnols qui y sont déjà
   C) metaClub retrouve chaque club espagnol
   D) les blasons : un par club, deux couleurs valides et différentes, un style connu, la palette maison
   E) les rivalités : symétriques, un rival par club, chacune nommée, aucune paire entre deux pays
   F) les époques : de 1990 à 2009, personne ne joue dans un stade qui n'existe pas encore
   G) la France, l'Angleterre et l'Italie n'ont pas bougé
   H) rien d'un libellé ne peut ouvrir une balise
   Usage : node harness-clubs-esp.cjs                                                             */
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

const api = new Function(script + "\n;return {CLUBS,CLUBS_D2,CLUBS_EXTRA,CLUBS_ANG,CLUBS_ITA,CLUBS_ESP,CLUBS_EUROPE,CLUBS_EUROPE_C2," +
  "CLUBS_EUROPE_C3,BLASONS,RIVAL,NOMS_RIVALITES,nomRivalite,metaClub,metaSaison,PRES_EPOQUE,STADE_EPOQUE," +
  "blason,esc};")();
const { CLUBS, CLUBS_D2, CLUBS_EXTRA, CLUBS_ANG, CLUBS_ITA, CLUBS_ESP, BLASONS, RIVAL, NOMS_RIVALITES, metaClub, metaSaison,
  PRES_EPOQUE, STADE_EPOQUE } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const ESP = CLUBS_ESP.map(c => c.id);
const SET_ESP = new Set(ESP);
const FR = [].concat(CLUBS, CLUBS_D2, CLUBS_EXTRA);
const SET_FR = new Set(FR.map(c => c.id));
const SET_ANG = new Set(CLUBS_ANG.map(c => c.id));
const SET_ITA = new Set(CLUBS_ITA.map(c => c.id));
const EURO = [].concat(api.CLUBS_EUROPE, api.CLUBS_EUROPE_C2, api.CLUBS_EUROPE_C3);
const BAREME = { 10: 95e6, 9: 75e6, 8: 58e6, 7: 42e6, 6: 36e6, 5: 26e6, 4: 18e6, 3: 13e6, 2: 8e6, 1: 6e6 };

console.log("A) La table CLUBS_ESP : quatre-vingt-six clubs décrits, pas esquissés");
{
  ok(CLUBS_ESP.length === 86, `la table compte ${CLUBS_ESP.length} clubs espagnols`);
  ok(SET_ESP.size === CLUBS_ESP.length, "aucun identifiant en double dans la table");
  const trous = CLUBS_ESP.filter(c => !c.id || !c.nom || !c.stade ||
    !Number.isFinite(c.cap) || !Number.isFinite(c.pres) || !Number.isFinite(c.budget));
  ok(trous.length === 0, `aucun champ manquant${trous.length ? " — " + trous.map(c => c.id).join(", ") : ""}`);
  const codes = CLUBS_ESP.filter(c => !/^[A-Z]{3}$/.test(c.id));
  ok(codes.length === 0, `tous les codes sont trois majuscules${codes.length ? " — " + codes.map(c => c.id).join(", ") : ""}`);
  ok(ESP.length === new Set(CLUBS_ESP.map(c => c.nom)).size, "aucun club ne porte le nom d'un autre");
  /* Les capacités : de Son Bibiloni (1 500 places, l'enceinte de Majorque B) au Camp Nou. Le plancher est
     bas à cause des équipes réserves, qui jouaient la Segunda dans leur centre d'entraînement. */
  const caps = CLUBS_ESP.filter(c => !(c.cap >= 1500 && c.cap <= 100000));
  ok(caps.length === 0, `toutes les capacités sont plausibles (${Math.min(...CLUBS_ESP.map(c => c.cap))} à ${Math.max(...CLUBS_ESP.map(c => c.cap))} places)${caps.length ? " — " + caps.map(c => c.id).join(", ") : ""}`);
  const pres = CLUBS_ESP.filter(c => !(c.pres >= 1 && c.pres <= 10 && Number.isInteger(c.pres)));
  ok(pres.length === 0, `tous les prestiges sont des entiers de 1 à 10${pres.length ? " — " + pres.map(c => c.id).join(", ") : ""}`);
  const hors = CLUBS_ESP.filter(c => c.budget !== BAREME[c.pres]);
  ok(hors.length === 0, `chaque budget suit le barème français du moteur${hors.length ? " — " + hors.map(c => c.id).join(", ") : ""}`);
  const parPres = {}; for (const c of CLUBS_ESP) parPres[c.pres] = (parPres[c.pres] || 0) + 1;
  ok(Object.keys(parPres).length >= 7, `le plateau est étagé : ${Object.keys(parPres).sort((a, b) => a - b).map(p => p + "→" + parPres[p]).join(" ")}`);
  ok(CLUBS_ESP.some(c => c.pres >= 9) && CLUBS_ESP.filter(c => c.pres <= 2).length >= 30,
    "il y a des géants et une longue queue de peloton");
  ok(metaClub("RMA").pres === 10 && metaClub("BAR").pres === 9 && metaClub("DEP").pres === 3,
    "en 1990, le Real de la Quinta del Buitre est au sommet, le Barça de Cruyff juste derrière, le Deportivo en Segunda");
  const RESERVES = ["RMC", "BRB", "BAT", "ATB", "MAB", "SVB", "VLB", "AML"];
  ok(RESERVES.every(id => SET_ESP.has(id)), "les huit équipes réserves qui ont joué la Segunda sont au registre");
}

console.log("B) Les identifiants ne marchent sur les pieds de personne");
{
  const volés = ESP.filter(id => SET_FR.has(id) || SET_ANG.has(id) || SET_ITA.has(id));
  ok(volés.length === 0, `aucun code espagnol ne reprend celui d'un club français, anglais ou italien${volés.length ? " — " + volés.join(", ") : ""}`);
  const espagnolsDEurope = EURO.filter(c => c.pays === "Espagne").map(c => c.id).sort();
  const partagés = ESP.filter(id => EURO.some(c => c.id === id)).sort();
  ok(espagnolsDEurope.join(",") === partagés.join(","),
    `les codes partagés avec l'Europe sont exactement les clubs espagnols du vivier : ${partagés.join(", ")}`);
  ok(partagés.length === 6, `ils sont six, et pas un de plus (${partagés.join(", ")})`);
  const autresEuro = ESP.filter(id => EURO.some(c => c.id === id && c.pays !== "Espagne"));
  ok(autresEuro.length === 0, `aucun club espagnol ne prend le code d'un club étranger du vivier${autresEuro.length ? " — " + autresEuro.join(", ") : ""}`);
  const CONTOURNES = { ABC: "Albacete", BGS: "Burgos CF", CLT: "Celta Vigo", CST: "Castellón", LGN: "Leganés",
    LRC: "Lorca Deportiva", PLM: "Palamós", RFE: "Racing Ferrol", SLM: "Salamanca", TRR: "Terrassa", VCF: "Valence CF" };
  const malCodés = Object.entries(CONTOURNES).filter(([id, nom]) => (metaClub(id) || {}).nom !== nom);
  ok(malCodés.length === 0, `les codes de contournement désignent le bon club${malCodés.length ? " — " + malCodés.map(x => x[0]).join(", ") : ""}`);
  ok(metaClub("CEL") === undefined && metaClub("VAL").nom !== "Valence CF" && metaClub("PAL").nom === "Palermo" &&
     metaClub("SAL").nom === "Salernitana" && metaClub("LOR").nom !== "Lorca Deportiva",
    "et CEL reste le Celtic, VAL Valence-sur-Rhône, PAL Palerme, SAL la Salernitana, LOR Lorient");
}

console.log("C) metaClub retrouve chaque club espagnol");
{
  const perdus = ESP.filter(id => !metaClub(id));
  ok(perdus.length === 0, `les ${ESP.length} clubs sont retrouvés par leur code${perdus.length ? " — " + perdus.join(", ") : ""}`);
  const faux = ESP.filter(id => metaClub(id).nom !== CLUBS_ESP.find(c => c.id === id).nom);
  ok(faux.length === 0, `et c'est bien le bon club qui revient${faux.length ? " — " + faux.join(", ") : ""}`);
  ok(metaClub("PSG").nom === "Paris Saint-Germain" && metaClub("ARS").nom === "Arsenal" && metaClub("JUV").nom === "Juventus",
    "les clubs français, anglais puis italiens passent toujours d'abord");
}

console.log("D) Les blasons : un par club, deux couleurs, un style connu");
{
  const sans = ESP.filter(id => !BLASONS[id]);
  ok(sans.length === 0, `les ${ESP.length} clubs ont leur blason${sans.length ? " — " + sans.join(", ") : ""}`);
  const hex = /^#[0-9a-f]{6}$/;
  const sales = ESP.filter(id => !hex.test(BLASONS[id].a) || !hex.test(BLASONS[id].b));
  ok(sales.length === 0, `toutes les couleurs sont des hex à six chiffres${sales.length ? " — " + sales.join(", ") : ""}`);
  const plates = ESP.filter(id => BLASONS[id].a === BLASONS[id].b);
  ok(plates.length === 0, `aucun blason n'a deux fois la même couleur${plates.length ? " — " + plates.join(", ") : ""}`);
  const styles = new Set(["uni", "v", "ray", "diag"]);
  const inconnus = ESP.filter(id => !styles.has(BLASONS[id].st));
  ok(inconnus.length === 0, `tous les styles sont connus du dessinateur${inconnus.length ? " — " + inconnus.join(", ") : ""}`);
  const vus = {}; for (const id of ESP) vus[BLASONS[id].st] = (vus[BLASONS[id].st] || 0) + 1;
  ok(Object.keys(vus).length >= 4, `le plateau n'est pas monotone : ${Object.keys(vus).map(s => s + "→" + vus[s]).join(" ")}`);
  const paletteFR = new Set(Object.keys(BLASONS).filter(k => SET_FR.has(k)).flatMap(k => [BLASONS[k].a, BLASONS[k].b]));
  const horsPalette = ESP.flatMap(id => [BLASONS[id].a, BLASONS[id].b].filter(c => !paletteFR.has(c)).map(c => id + ":" + c));
  ok(horsPalette.length === 0, `aucune couleur hors de la palette maison, et aucune exception${horsPalette.length ? " — " + horsPalette.join(", ") : ""}`);
  ok(BLASONS.BAR.st === "ray" && BLASONS.BAR.a === "#1c4fa0" && BLASONS.BAR.b === "#7a1f3d", "le Barça est rayé de bleu et de grenat");
  ok(BLASONS.RMA.a === "#ffffff" && BLASONS.VCF.a === "#ffffff" && BLASONS.SEV.a === "#ffffff", "le Real, Valence et Séville en blanc");
  ok(["ATM", "ATH", "SPG"].every(id => BLASONS[id].st === "ray" && BLASONS[id].a === "#d40026" && BLASONS[id].b === "#ffffff"),
    "l'Atlético, l'Athletic et le Sporting rayés de rouge et de blanc");
  ok(BLASONS.BET.a === "#1c7c3a" && BLASONS.BET.st === "ray" && BLASONS.VIL.a === "#f7d917" && BLASONS.CLT.a === "#37a6dc" && BLASONS.RAY.st === "diag",
    "le Betis rayé de vert, Villarreal jaune, le Celta ciel, le Rayo à l'écharpe");
  let mauvais = [];
  for (const id of ESP) for (const t of [18, 28, 44]) {
    const s = api.blason(metaClub(id), t);
    if (!/^<svg /.test(s) || !s.includes("</svg>") || /undefined|NaN/.test(s)) mauvais.push(id + "@" + t);
  }
  ok(mauvais.length === 0, `les ${ESP.length} blasons se dessinent en 18, 28 et 44 px${mauvais.length ? " — " + mauvais.slice(0, 5).join(", ") : ""}`);
}

console.log("E) Les derbys espagnols se tiennent debout");
{
  const paires = ESP.filter(id => RIVAL[id]);
  ok(paires.length >= 30, `${paires.length} clubs espagnols ont un rival désigné`);
  const bancals = paires.filter(id => RIVAL[RIVAL[id]] !== id);
  ok(bancals.length === 0, `chaque rivalité est réciproque${bancals.length ? " — " + bancals.join(", ") : ""}`);
  const mixtes = paires.filter(id => !SET_ESP.has(RIVAL[id]));
  ok(mixtes.length === 0, `aucun club espagnol n'a de rival étranger${mixtes.length ? " — " + mixtes.join(", ") : ""}`);
  const autres = [...SET_FR, ...SET_ANG, ...SET_ITA].filter(id => RIVAL[id] && SET_ESP.has(RIVAL[id]));
  ok(autres.length === 0, `et aucun club français, anglais ou italien n'a de rival espagnol${autres.length ? " — " + autres.join(", ") : ""}`);
  const anonymes = paires.filter(id => !(NOMS_RIVALITES[id + "-" + RIVAL[id]] || NOMS_RIVALITES[RIVAL[id] + "-" + id]));
  ok(anonymes.length === 0, `chaque derby porte un nom${anonymes.length ? " — " + anonymes.join(", ") : ""}`);
  const noms = Object.values(NOMS_RIVALITES);
  ok(new Set(noms).size === noms.length, `les ${noms.length} noms de derby du jeu sont tous différents`);
  const clésMortes = Object.keys(NOMS_RIVALITES).filter(k => k.split("-").some(id => !metaClub(id)));
  ok(clésMortes.length === 0, `aucun nom de derby ne cite un club inconnu${clésMortes.length ? " — " + clésMortes.join(", ") : ""}`);
  ok(api.nomRivalite("ATM", "RMA") === "Le derby de Madrid" && api.nomRivalite("ESY", "BAR") === "Le derby barcelonais" &&
     api.nomRivalite("BET", "SEV") === "Le derby de Séville" && api.nomRivalite("RSO", "ATH") === "Le derby basque",
    "à l'œil : Madrid, Barcelone, Séville et le Pays basque se lisent dans les deux sens");
  ok(api.nomRivalite("PSG", "OM") === "Le Classique" && api.nomRivalite("MIL", "INT") === "Le derby de la Madonnina",
    "et le Classique comme la Madonnina n'ont pas bougé");
}

console.log("F) De 1990 à 2009, personne ne joue dans un stade qui n'existe pas encore");
{
  const clésS = Object.keys(STADE_EPOQUE).filter(k => SET_ESP.has(k));
  const clésP = Object.keys(PRES_EPOQUE).filter(k => SET_ESP.has(k));
  ok(clésS.length >= 15 && clésP.length >= 20, `${clésS.length} clubs déménagent ou voient leur stade renommé, ${clésP.length} changent de standing dans la fenêtre`);
  const malRangées = [];
  for (const k of clésS) { let d = 0; for (const [a] of STADE_EPOQUE[k]) { if (a <= d || a < 1990 || a > 2010) malRangées.push(k + "/" + a); d = a; } }
  for (const k of clésP) { let d = 0; for (const [a] of PRES_EPOQUE[k]) { if (a <= d || a < 1990 || a > 2010) malRangées.push(k + "/" + a); d = a; } }
  ok(malRangées.length === 0, `toutes les dates sont dans la fenêtre et rangées dans l'ordre${malRangées.length ? " — " + malRangées.join(", ") : ""}`);
  const cassés = [];
  for (let an = 1990; an <= 2009; an++) for (const id of ESP) {
    const m = metaSaison(id, an);
    if (!m || !m.stade || !m.nom || !(m.cap >= 1500 && m.cap <= 100000) || !(m.pres >= 1 && m.pres <= 10) || !(m.budget > 0)) cassés.push(id + "/" + an);
  }
  ok(cassés.length === 0, `86 clubs × 20 saisons = ${86 * 20} fiches d'époque, toutes tenables${cassés.length ? " — " + cassés.slice(0, 6).join(", ") : ""}`);
  const FAITS = [
    ["RSO", 1992, "Atotxa"], ["RSO", 1993, "Anoeta"],
    ["ESY", 1996, "Sarrià"], ["ESY", 1997, "Montjuïc"], ["ESY", 2008, "Montjuïc"], ["ESY", 2009, "Cornellà-El Prat"],
    ["MLL", 1998, "Lluís Sitjar"], ["MLL", 1999, "Son Moix"],
    ["LPA", 2002, "Insular"], ["LPA", 2003, "Gran Canaria"],
    ["REC", 2000, "Colombino"], ["REC", 2001, "Nuevo Colombino"],
    ["GET", 1997, "Las Margaritas"], ["GET", 1998, "Coliseum Alfonso Pérez"],
    ["MUR", 2005, "La Condomina"], ["MUR", 2006, "Nueva Condomina"],
    ["ALM", 2003, "Juan Rojas"], ["ALM", 2004, "Juegos Mediterráneos"],
    ["CMP", 1992, "Santa Isabel"], ["CMP", 1993, "San Lázaro"],
    ["JAE", 2000, "La Victoria"], ["JAE", 2001, "Nuevo La Victoria"],
    ["VCF", 1993, "Luis Casanova"], ["VCF", 1994, "Mestalla"],
    ["BET", 1996, "Benito Villamarín"], ["BET", 1997, "Manuel Ruiz de Lopera"], ["BET", 2009, "Manuel Ruiz de Lopera"],
    ["OSA", 2004, "El Sadar"], ["OSA", 2005, "Reyno de Navarra"],
    ["LEV", 1998, "Nou Estadi del Llevant"], ["LEV", 1999, "Ciutat de València"],
    ["RMC", 2005, "Ciudad Deportiva"], ["RMC", 2006, "Alfredo Di Stéfano"],
    ["RMA", 2009, "Santiago Bernabéu"], ["BAR", 1990, "Camp Nou"], ["ATM", 2009, "Vicente Calderón"], ["ATH", 2009, "San Mamés"],
  ];
  const fauxFaits = FAITS.filter(([id, an, st]) => metaSaison(id, an).stade !== st);
  ok(fauxFaits.length === 0, `les ${FAITS.length} faits de stade vérifiés tombent juste${fauxFaits.length ? " — " + fauxFaits.map(([i, a, s]) => `${i}/${a} attendait ${s}, trouve ${metaSaison(i, a).stade}`).join(" ; ") : ""}`);
  ok(metaSaison("OVI", 1999).cap === 23500 && metaSaison("OVI", 2000).cap === 30500, "Oviedo garde le nom de Carlos Tartiere, mais le nouveau stade de 2000 a ses propres places");
  ok(metaSaison("BET", 2010).stade === "Benito Villamarín", "et le Villamarín retrouve son nom en 2010");
  const HIST = [
    ["BAR", 1990, 9], ["BAR", 1991, 10], ["BAR", 2000, 9], ["BAR", 2005, 10],
    ["DEP", 1990, 3], ["DEP", 1992, 6], ["DEP", 1999, 8], ["DEP", 2008, 5],
    ["VIL", 1990, 1], ["VIL", 2005, 6], ["ATM", 2000, 5], ["ATM", 2002, 6],
    ["VCF", 2001, 8], ["SEV", 2006, 7], ["OVI", 2001, 2], ["RMA", 2009, 10],
  ];
  const fauxHist = HIST.filter(([id, an, p]) => metaSaison(id, an).pres !== p);
  ok(fauxHist.length === 0, `les ${HIST.length} standings d'époque tombent juste${fauxHist.length ? " — " + fauxHist.map(([i, a, p]) => `${i}/${a} attendait ${p}, trouve ${metaSaison(i, a).pres}`).join(" ; ") : ""}`);
  ok(metaSaison("DEP", 1992).budget === metaSaison("DEP", 1990).budget * 2, "le budget du Deportivo double avec la montée de Lendoiro (prestige 3 → 6)");
}

console.log("G) Une partie française, anglaise ou italienne ne bouge pas");
{
  ok(CLUBS.length === 20 && CLUBS_D2.length === 20 && CLUBS_ANG.length === 72 && CLUBS_ITA.length === 74,
    `les tables française, anglaise et italienne sont intactes (${CLUBS.length} + ${CLUBS_D2.length}, ${CLUBS_ANG.length}, ${CLUBS_ITA.length})`);
  ok(metaClub("PSG").stade === "Parc des Princes" && metaClub("ARS").stade === "Highbury" && metaClub("MIL").stade === "San Siro",
    "les fiches témoins répondent comme avant");
  ok(metaSaison("ARS", 2006).stade === "Emirates Stadium" && metaSaison("JUV", 2006).stade === "Olimpico di Torino" && metaSaison("OM", 1998).cap === 60000,
    "et les époques aussi (Emirates 2006, Olimpico 2006, Vélodrome 1998)");
  ok(BLASONS.LIV.a === "#b8001f" && BLASONS.PSG.a === "#0a3580" && BLASONS.JUV.a === "#ffffff", "les blasons de Liverpool, du PSG et de la Juventus n'ont pas bougé");
  ok(["RMA", "BAR", "SEV", "BET", "DEP", "ZAR"].every(id => BLASONS[id]),
    "les six clubs espagnols du vivier ont désormais leurs couleurs, y compris en Coupe d'Europe");
}

console.log("H) Aucun libellé espagnol ne peut ouvrir une balise");
{
  const tous = CLUBS_ESP.flatMap(c => [c.nom, c.stade])
    .concat(Object.keys(STADE_EPOQUE).filter(k => SET_ESP.has(k)).flatMap(k => STADE_EPOQUE[k].filter(e => e[1] !== null).map(e => e[1])))
    .concat(Object.values(NOMS_RIVALITES));
  const sales = tous.filter(t => /[<>"&]/.test(String(t)));
  ok(sales.length === 0, `aucun des ${tous.length} libellés ne porte de chevron, de guillemet ni d'esperluette${sales.length ? " — " + sales.join(", ") : ""}`);
  ok(tous.every(t => String(t).trim()), "et aucun n'est vide");
  ok(api.esc("Camp d'Esports").includes("Esports") && api.esc("Le derby de l'Andalousie méditerranéenne").includes("Andalousie"),
    "les apostrophes du Camp d'Esports et de l'Andalousie traversent l'échappement");
}

console.log(FAILS === 0 ? "\n✅ CLUBS ESPAGNOLS : TOUT EST VERT" : "\n❌ CLUBS ESPAGNOLS : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS ? 1 : 0);
