/* Harnais de validation — LES CLUBS PORTUGAIS (POR-A, v3.99)
   Première étape du lot structure qui précède le Portugal, calquée sur harness-clubs-deu.cjs (DEU-A).
   Aucune saison portugaise n'est encore jouable : on vérifie que les soixante-quatre clubs existent, qu'ils
   disent vrai, qu'ils ne marchent sur les pieds d'aucun club français, anglais, italien, espagnol ni allemand,
   et qu'une partie de ces cinq pays n'a pas bougé.
   A) la table CLUBS_POR se tient : 64 clubs, aucun trou, aucun chiffre absurde
   B) les identifiants : aucun ne vole celui d'un autre pays, et trois SEULEMENT sont partagés avec le vivier
      de Coupe d'Europe, les trois clubs portugais qui y sont déjà
   C) metaClub retrouve chaque club portugais
   D) les blasons : un par club aux couleurs relevées, deux couleurs valides et différentes, un style connu, la
      palette maison ; Lusitano VRSA, sans couleurs à la source, garde l'écu gris
   E) les rivalités : symétriques, un rival par club, chacune nommée, aucune paire entre deux pays
   F) les époques : les stades de l'Euro 2004 et les autres déménagements tombent à la bonne saison
   G) la France, l'Angleterre, l'Italie, l'Espagne et l'Allemagne n'ont pas bougé
   H) rien d'un libellé ne peut ouvrir une balise
   Usage : node harness-clubs-por.cjs                                                             */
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

const api = new Function(script + "\n;return {CLUBS,CLUBS_D2,CLUBS_EXTRA,CLUBS_ANG,CLUBS_ITA,CLUBS_ESP,CLUBS_DEU,CLUBS_POR,CLUBS_EUROPE,CLUBS_EUROPE_C2," +
  "CLUBS_EUROPE_C3,BLASONS,RIVAL,NOMS_RIVALITES,nomRivalite,metaClub,metaSaison,PRES_EPOQUE,STADE_EPOQUE," +
  "blason,esc};")();
const { CLUBS, CLUBS_D2, CLUBS_EXTRA, CLUBS_ANG, CLUBS_ITA, CLUBS_ESP, CLUBS_DEU, CLUBS_POR, BLASONS, RIVAL, NOMS_RIVALITES, metaClub, metaSaison,
  PRES_EPOQUE, STADE_EPOQUE } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const POR = CLUBS_POR.map(c => c.id);
const SET_POR = new Set(POR);
const FR = [].concat(CLUBS, CLUBS_D2, CLUBS_EXTRA);
const SET_FR = new Set(FR.map(c => c.id));
const SET_ANG = new Set(CLUBS_ANG.map(c => c.id));
const SET_ITA = new Set(CLUBS_ITA.map(c => c.id));
const SET_ESP = new Set(CLUBS_ESP.map(c => c.id));
const SET_DEU = new Set(CLUBS_DEU.map(c => c.id));
const EURO = [].concat(api.CLUBS_EUROPE, api.CLUBS_EUROPE_C2, api.CLUBS_EUROPE_C3);
const BAREME = { 10: 95e6, 9: 75e6, 8: 58e6, 7: 42e6, 6: 36e6, 5: 26e6, 4: 18e6, 3: 13e6, 2: 8e6, 1: 6e6 };
/* Le seul club sans couleurs à la source (POR-A, 26/12/2026) : Lusitano de Vila Real de Santo António, une saison
   en Divisão de Honra (1990-91). Il garde l'écu gris générique du dessinateur plutôt que des couleurs inventées. */
const SANS_COULEURS = ["LUS"];

console.log("A) La table CLUBS_POR : soixante-quatre clubs décrits, pas esquissés");
{
  ok(CLUBS_POR.length === 64, `la table compte ${CLUBS_POR.length} clubs portugais`);
  ok(SET_POR.size === CLUBS_POR.length, "aucun identifiant en double dans la table");
  const trous = CLUBS_POR.filter(c => !c.id || !c.nom || !c.stade ||
    !Number.isFinite(c.cap) || !Number.isFinite(c.pres) || !Number.isFinite(c.budget));
  ok(trous.length === 0, `aucun champ manquant${trous.length ? " — " + trous.map(c => c.id).join(", ") : ""}`);
  const codes = CLUBS_POR.filter(c => !/^[A-Z]{3}$/.test(c.id));
  ok(codes.length === 0, `tous les codes sont trois majuscules${codes.length ? " — " + codes.map(c => c.id).join(", ") : ""}`);
  ok(POR.length === new Set(CLUBS_POR.map(c => c.nom)).size, "aucun club ne porte le nom d'un autre");
  /* Les capacités : du Campo Lacerda Pinto Barreiros de Carregado (1 000 places) à la Luz de 1985-1994 (120 000). */
  const caps = CLUBS_POR.filter(c => !(c.cap >= 1000 && c.cap <= 120000));
  ok(caps.length === 0, `toutes les capacités sont plausibles (${Math.min(...CLUBS_POR.map(c => c.cap))} à ${Math.max(...CLUBS_POR.map(c => c.cap))} places)${caps.length ? " — " + caps.map(c => c.id).join(", ") : ""}`);
  const pres = CLUBS_POR.filter(c => !(c.pres >= 1 && c.pres <= 10 && Number.isInteger(c.pres)));
  ok(pres.length === 0, `tous les prestiges sont des entiers de 1 à 10${pres.length ? " — " + pres.map(c => c.id).join(", ") : ""}`);
  const hors = CLUBS_POR.filter(c => c.budget !== BAREME[c.pres]);
  ok(hors.length === 0, `chaque budget suit le barème français du moteur${hors.length ? " — " + hors.map(c => c.id).join(", ") : ""}`);
  const parPres = {}; for (const c of CLUBS_POR) parPres[c.pres] = (parPres[c.pres] || 0) + 1;
  ok(Object.keys(parPres).length >= 6, `le plateau est étagé : ${Object.keys(parPres).sort((a, b) => a - b).map(p => p + "→" + parPres[p]).join(" ")}`);
  ok(CLUBS_POR.filter(c => c.pres >= 7).map(c => c.id).sort().join(",") === "BEN,FCP,SPO" && CLUBS_POR.filter(c => c.pres <= 2).length >= 40,
    "les trois grands, et une longue queue de peloton");
  ok(metaClub("BEN").pres === 9 && metaClub("FCP").pres === 9 && metaClub("SPO").pres === 7 && metaClub("BOA").pres === 5,
    "en 1990, Benfica et Porto dominent, le Sporting suit, Boavista est le quatrième");
  ok(metaClub("BEN").stade === "Estádio da Luz" && metaClub("BEN").cap === 120000 && metaClub("FCP").stade === "Estádio das Antas" && metaClub("FCP").cap === 95000,
    "la Luz à 120 000 et les Antas à 95 000 places, les chiffres de l'époque");
  const ILES = ["MRT", "NAC", "UMA", "STC"];
  ok(ILES.every(id => SET_POR.has(id)), "les trois clubs de Madère et Santa Clara des Açores sont au registre");
}

console.log("B) Les identifiants ne marchent sur les pieds de personne");
{
  const volés = POR.filter(id => SET_FR.has(id) || SET_ANG.has(id) || SET_ITA.has(id) || SET_ESP.has(id) || SET_DEU.has(id));
  ok(volés.length === 0, `aucun code portugais ne reprend celui d'un club français, anglais, italien, espagnol ou allemand${volés.length ? " — " + volés.join(", ") : ""}`);
  const portugaisDEurope = EURO.filter(c => c.pays === "Portugal").map(c => c.id).sort();
  const partagés = POR.filter(id => EURO.some(c => c.id === id)).sort();
  ok(portugaisDEurope.join(",") === partagés.join(","),
    `les codes partagés avec l'Europe sont exactement les clubs portugais du vivier : ${partagés.join(", ")}`);
  ok(partagés.length === 3, `ils sont trois, et pas un de plus (${partagés.join(", ")})`);
  const autresEuro = POR.filter(id => EURO.some(c => c.id === id && c.pays !== "Portugal"));
  ok(autresEuro.length === 0, `aucun club portugais ne prend le code d'un club étranger du vivier${autresEuro.length ? " — " + autresEuro.join(", ") : ""}`);
  const CONTOURNES = { AVC: "Alverca", DAV: "Desportivo Aves", GDC: "Chaves", CPM: "Campomaiorense", FMU: "Freamunde",
    GVI: "Gil Vicente", RIO: "Rio Ave", TRF: "Trofense" };
  const malCodés = Object.entries(CONTOURNES).filter(([id, nom]) => (metaClub(id) || {}).nom !== nom);
  ok(malCodés.length === 0, `les codes de contournement désignent le bon club${malCodés.length ? " — " + malCodés.map(x => x[0]).join(", ") : ""}`);
  ok(metaClub("POR").nom === "Portsmouth" && metaClub("FRE").nom === "SC Fribourg" && metaClub("ACA").nom !== "Académica",
    "et POR reste Portsmouth, FRE Fribourg, ACA n'est pas l'Académica");
}

console.log("C) metaClub retrouve chaque club portugais");
{
  const perdus = POR.filter(id => !metaClub(id));
  ok(perdus.length === 0, `les ${POR.length} clubs sont retrouvés par leur code${perdus.length ? " — " + perdus.join(", ") : ""}`);
  const faux = POR.filter(id => metaClub(id).nom !== CLUBS_POR.find(c => c.id === id).nom);
  ok(faux.length === 0, `et c'est bien le bon club qui revient${faux.length ? " — " + faux.join(", ") : ""}`);
  ok(metaClub("PSG").nom === "Paris Saint-Germain" && metaClub("ARS").nom === "Arsenal" && metaClub("JUV").nom === "Juventus" && metaClub("BAR").nom === "FC Barcelone" && metaClub("BAY").nom === "Bayern Munich",
    "les clubs français, anglais, italiens, espagnols puis allemands passent toujours d'abord");
  const vivier = EURO.filter(c => c.pays === "Portugal");
  ok(vivier.every(c => metaClub(c.id).nom === c.nom), "les trois grands portent le même nom dans la table et dans le vivier d'Europe");
}

console.log("D) Les blasons : un par club, deux couleurs, un style connu");
{
  const AVEC = POR.filter(id => !SANS_COULEURS.includes(id));
  const sans = AVEC.filter(id => !BLASONS[id]);
  ok(sans.length === 0, `les ${AVEC.length} clubs aux couleurs relevées ont leur blason${sans.length ? " — " + sans.join(", ") : ""}`);
  ok(SANS_COULEURS.every(id => !BLASONS[id]), `et ${SANS_COULEURS.join(", ")}, sans couleurs à la source, n'en a pas d'inventé`);
  const hex = /^#[0-9a-f]{6}$/;
  const sales = AVEC.filter(id => !hex.test(BLASONS[id].a) || !hex.test(BLASONS[id].b));
  ok(sales.length === 0, `toutes les couleurs sont des hex à six chiffres${sales.length ? " — " + sales.join(", ") : ""}`);
  const plates = AVEC.filter(id => BLASONS[id].a === BLASONS[id].b);
  ok(plates.length === 0, `aucun blason n'a deux fois la même couleur${plates.length ? " — " + plates.join(", ") : ""}`);
  const styles = new Set(["uni", "v", "ray", "diag"]);
  const inconnus = AVEC.filter(id => !styles.has(BLASONS[id].st));
  ok(inconnus.length === 0, `tous les styles sont connus du dessinateur${inconnus.length ? " — " + inconnus.join(", ") : ""}`);
  const paletteFR = new Set(Object.keys(BLASONS).filter(k => SET_FR.has(k)).flatMap(k => [BLASONS[k].a, BLASONS[k].b]));
  const horsPalette = AVEC.flatMap(id => [BLASONS[id].a, BLASONS[id].b].filter(c => !paletteFR.has(c)).map(c => id + ":" + c));
  ok(horsPalette.length === 0, `aucune couleur hors de la palette maison, et aucune exception${horsPalette.length ? " — " + horsPalette.join(", ") : ""}`);
  ok(BLASONS.BEN.a === "#d40026" && BLASONS.FCP.a === "#0a3580" && BLASONS.FCP.st === "ray" && BLASONS.SPO.a === "#1c7c3a" && BLASONS.SPO.st === "ray",
    "Benfica en rouge, Porto rayé bleu et blanc, le Sporting cerclé de vert (rayé, comme les QPR)");
  ok(BLASONS.BOA.a === "#111111" && BLASONS.BOA.b === "#ffffff" && BLASONS.MRT.a === "#d40026" && BLASONS.MRT.b === "#1c7c3a" && BLASONS.PAC.a === "#f7d917",
    "Boavista noir et blanc, Marítimo rouge et vert (le drapeau de la République), Paços jaune");
  let mauvais = [];
  for (const id of POR) for (const t of [18, 28, 44]) {
    const s = api.blason(metaClub(id), t);
    if (!/^<svg /.test(s) || !s.includes("</svg>") || /undefined|NaN/.test(s)) mauvais.push(id + "@" + t);
  }
  ok(mauvais.length === 0, `les ${POR.length} blasons se dessinent en 18, 28 et 44 px, l'écu gris compris${mauvais.length ? " — " + mauvais.slice(0, 5).join(", ") : ""}`);
}

console.log("E) Les derbys portugais se tiennent debout");
{
  const paires = POR.filter(id => RIVAL[id]);
  ok(paires.length === 14, `${paires.length} clubs portugais ont un rival désigné (sept derbys)`);
  const bancals = paires.filter(id => RIVAL[RIVAL[id]] !== id);
  ok(bancals.length === 0, `chaque rivalité est réciproque${bancals.length ? " — " + bancals.join(", ") : ""}`);
  const mixtes = paires.filter(id => !SET_POR.has(RIVAL[id]));
  ok(mixtes.length === 0, `aucun club portugais n'a de rival étranger${mixtes.length ? " — " + mixtes.join(", ") : ""}`);
  const autres = [...SET_FR, ...SET_ANG, ...SET_ITA, ...SET_ESP, ...SET_DEU].filter(id => RIVAL[id] && SET_POR.has(RIVAL[id]));
  ok(autres.length === 0, `et aucun club d'un autre pays n'a de rival portugais${autres.length ? " — " + autres.join(", ") : ""}`);
  const anonymes = paires.filter(id => !(NOMS_RIVALITES[id + "-" + RIVAL[id]] || NOMS_RIVALITES[RIVAL[id] + "-" + id]));
  ok(anonymes.length === 0, `chaque derby porte un nom${anonymes.length ? " — " + anonymes.join(", ") : ""}`);
  const noms = Object.values(NOMS_RIVALITES);
  ok(new Set(noms).size === noms.length, `les ${noms.length} noms de derby du jeu sont tous différents`);
  const clésMortes = Object.keys(NOMS_RIVALITES).filter(k => k.split("-").some(id => !metaClub(id)));
  ok(clésMortes.length === 0, `aucun nom de derby ne cite un club inconnu${clésMortes.length ? " — " + clésMortes.join(", ") : ""}`);
  ok(api.nomRivalite("SPO", "BEN") === "Le derby de Lisbonne" && api.nomRivalite("BOA", "FCP") === "Le derby de l'Invicta" &&
     api.nomRivalite("VGU", "BRG") === "Le derby du Minho" && api.nomRivalite("NAC", "MRT") === "Le derby de Madère",
    "à l'œil : Lisbonne, Porto, le Minho et Madère se lisent dans les deux sens");
  ok(RIVAL.BEN !== "FCP" && RIVAL.FCP !== "BEN", "O Clássico Benfica-Porto reste hors de la table (RIVAL est un pour un), comme le Clásico et le Klassiker");
  ok(api.nomRivalite("PSG", "OM") === "Le Classique" && api.nomRivalite("RMA", "ATM") === "Le derby de Madrid" && api.nomRivalite("SCH", "DOR") === "Le Revierderby",
    "et le Classique, le derby de Madrid comme le Revierderby n'ont pas bougé");
}

console.log("F) De 1990 à 2009, les stades suivent la source");
{
  const clésS = Object.keys(STADE_EPOQUE).filter(k => SET_POR.has(k));
  const clésP = Object.keys(PRES_EPOQUE).filter(k => SET_POR.has(k));
  ok(clésS.length >= 14 && clésP.length >= 14, `${clésS.length} clubs déménagent ou voient leur stade changer, ${clésP.length} changent de standing dans la fenêtre`);
  const malRangées = [];
  for (const k of clésS) { let d = 0; for (const [a] of STADE_EPOQUE[k]) { if (a <= d || a < 1990 || a > 2010) malRangées.push(k + "/" + a); d = a; } }
  for (const k of clésP) { let d = 0; for (const [a] of PRES_EPOQUE[k]) { if (a <= d || a < 1990 || a > 2010) malRangées.push(k + "/" + a); d = a; } }
  ok(malRangées.length === 0, `toutes les dates sont dans la fenêtre et rangées dans l'ordre${malRangées.length ? " — " + malRangées.join(", ") : ""}`);
  const cassés = [];
  for (let an = 1990; an <= 2009; an++) for (const id of POR) {
    const m = metaSaison(id, an);
    if (!m || !m.stade || !m.nom || !(m.cap >= 1000 && m.cap <= 120000) || !(m.pres >= 1 && m.pres <= 10) || !(m.budget > 0)) cassés.push(id + "/" + an);
  }
  ok(cassés.length === 0, `64 clubs × 20 saisons = ${64 * 20} fiches d'époque, toutes tenables${cassés.length ? " — " + cassés.slice(0, 6).join(", ") : ""}`);
  const FAITS = [
    ["BEN", 1993, "Estádio da Luz", 120000], ["BEN", 1994, "Estádio da Luz", 78000], ["BEN", 2003, "Estádio da Luz", 68100],
    ["FCP", 1996, "Estádio das Antas", 95000], ["FCP", 1997, "Estádio das Antas", 48297], ["FCP", 2003, "Estádio do Dragão", 50033],
    ["SPO", 2002, "Estádio José Alvalade", 75000], ["SPO", 2003, "Estádio José Alvalade", 50095],
    ["BRG", 2002, "Estádio 1º de Maio", 28000], ["BRG", 2003, "Estádio Municipal de Braga", 30286],
    ["BEM", 2002, "Estádio Mário Duarte", 12000], ["BEM", 2003, "Estádio Municipal de Aveiro", 32830],
    ["ACO", 2002, "Estádio Municipal de Coimbra", 15000], ["ACO", 2003, "Estádio Cidade de Coimbra", 29622],
    ["VGU", 2002, "Estádio Municipal de Guimarães", 15000], ["VGU", 2003, "Estádio D. Afonso Henriques", 30029],
    ["BOA", 2003, "Estádio do Bessa Século XXI", 28263], ["GVI", 2003, "Estádio Adelino Ribeiro Novo", 8500], ["GVI", 2004, "Estádio Cidade de Barcelos", 12046],
    ["FAR", 2003, "Estádio de São Luís", 7000], ["FAR", 2004, "Estádio Algarve", 30305], ["LLT", 1990, "Estádio Municipal de Loulé", 5000],
    ["NAC", 1997, "Estádio dos Barreiros", 17000], ["NAC", 1998, "Estádio Eng.º Rui Alves", 2500], ["NAC", 2007, "Estádio da Madeira", 5200],
    ["MRT", 2008, "Estádio dos Barreiros", 17000], ["MRT", 2009, "Estádio dos Barreiros", 5000],
    ["UMA", 2007, "Estádio dos Barreiros", 17000], ["UMA", 2008, "Campo Adelino Rodrigues", 2000],
  ];
  const fauxFaits = FAITS.filter(([id, an, st, cap]) => metaSaison(id, an).stade !== st || metaSaison(id, an).cap !== cap);
  ok(fauxFaits.length === 0, `les ${FAITS.length} faits de stade vérifiés tombent juste${fauxFaits.length ? " — " + fauxFaits.map(([i, a, s]) => `${i}/${a} attendait ${s}, trouve ${metaSaison(i, a).stade}`).join(" ; ") : ""}`);
  const HIST = [
    ["BEN", 1990, 9], ["BEN", 2001, 7], ["BEN", 2005, 9], ["FCP", 2002, 9], ["FCP", 2003, 10], ["SPO", 2000, 8],
    ["BOA", 2001, 7], ["BOA", 2008, 3], ["VGU", 2006, 3], ["VGU", 2007, 5], ["BEL", 1991, 3], ["NAC", 2004, 4],
    ["ACO", 1990, 2], ["ACO", 2002, 3], ["FAR", 2002, 1], ["SGS", 2002, 1],
  ];
  const fauxHist = HIST.filter(([id, an, p]) => metaSaison(id, an).pres !== p);
  ok(fauxHist.length === 0, `les ${HIST.length} standings d'époque tombent juste${fauxHist.length ? " — " + fauxHist.map(([i, a, p]) => `${i}/${a} attendait ${p}, trouve ${metaSaison(i, a).pres}`).join(" ; ") : ""}`);
  ok(metaSaison("FCP", 2003).budget === Math.round(metaSaison("FCP", 2002).budget * 10 / 9 / 1e6) * 1e6, "le budget de Porto suit son sacre européen (prestige 9 → 10)");
}

console.log("G) Une partie française, anglaise, italienne, espagnole ou allemande ne bouge pas");
{
  ok(CLUBS.length === 20 && CLUBS_D2.length === 20 && CLUBS_ANG.length === 72 && CLUBS_ITA.length === 74 && CLUBS_ESP.length === 86 && CLUBS_DEU.length === 78,
    `les tables française, anglaise, italienne, espagnole et allemande sont intactes (${CLUBS.length} + ${CLUBS_D2.length}, ${CLUBS_ANG.length}, ${CLUBS_ITA.length}, ${CLUBS_ESP.length}, ${CLUBS_DEU.length})`);
  ok(metaClub("PSG").stade === "Parc des Princes" && metaClub("ARS").stade === "Highbury" && metaClub("MIL").stade === "San Siro" && metaClub("BAR").stade === "Camp Nou" && metaClub("BAY").stade === "Olympiastadion",
    "les fiches témoins répondent comme avant");
  ok(metaSaison("ARS", 2006).stade === "Emirates Stadium" && metaSaison("ESY", 2009).stade === "Cornellà-El Prat" && metaSaison("BAY", 2005).stade === "Allianz Arena" && metaSaison("OM", 1998).cap === 60000,
    "et les époques aussi (Emirates 2006, Cornellà 2009, Allianz Arena 2005, Vélodrome 1998)");
  ok(BLASONS.LIV.a === "#b8001f" && BLASONS.PSG.a === "#0a3580" && BLASONS.JUV.a === "#ffffff" && BLASONS.BAR.b === "#7a1f3d" && BLASONS.BAY.a === "#d40026",
    "les blasons de Liverpool, du PSG, de la Juventus, du Barça et du Bayern n'ont pas bougé");
  ok(["BEN", "FCP", "SPO"].every(id => BLASONS[id]),
    "les trois clubs portugais du vivier ont désormais leurs couleurs, y compris en Coupe d'Europe");
}

console.log("H) Aucun libellé portugais ne peut ouvrir une balise");
{
  const tous = CLUBS_POR.flatMap(c => [c.nom, c.stade])
    .concat(Object.keys(STADE_EPOQUE).filter(k => SET_POR.has(k)).flatMap(k => STADE_EPOQUE[k].filter(e => e[1] !== null).map(e => e[1])))
    .concat(Object.values(NOMS_RIVALITES));
  const sales = tous.filter(t => /[<>"&]/.test(String(t)));
  ok(sales.length === 0, `aucun des ${tous.length} libellés ne porte de chevron, de guillemet ni d'esperluette${sales.length ? " — " + sales.join(", ") : ""}`);
  ok(tous.every(t => String(t).trim()), "et aucun n'est vide");
  ok(api.esc("Le derby de l'Invicta").includes("Invicta") && api.esc("Estádio Eng.º Rui Alves").includes("º") && api.esc("Águeda").includes("Á"),
    "l'apostrophe de l'Invicta, l'ordinal de la Choupana et l'accent d'Águeda traversent l'échappement");
}

console.log(FAILS === 0 ? "\n✅ CLUBS PORTUGAIS : TOUT EST VERT" : "\n❌ CLUBS PORTUGAIS : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS ? 1 : 0);
