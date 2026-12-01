/* LE JOUEUR FANTÔME (v3.42, plan tiré de l'article de Felix Rieseberg, demande de l'auteur du 01/12/2026)
   Un joueur qui ne dort jamais : il tire au hasard une saison parmi TOUTES celles du jeu (ouvertes ou non),
   un club, un mode (classique ou carrière d'entraîneur), puis il joue plusieurs saisons d'affilée comme un
   joueur pressé : il accepte ou refuse les offres au hasard, choisit un sponsor, ouvre tous les écrans.
   Tout est tiré d'une GRAINE : une anomalie se rejoue à l'identique avec la même graine.
   Il surveille :
   - les plantages (une exception, où qu'elle naisse) ;
   - les chiffres cassés : budget, trésorerie, points, buts, notes, âges qui ne sont plus des nombres ;
   - les effectifs impossibles : moins de onze joueurs, un même joueur dans deux clubs ;
   - le calendrier : une saison qui ne finit pas, des clubs qui n'ont pas joué le même nombre de matchs ;
   - les écrans : un « undefined », un « NaN » ou un « [object Object] » affiché au joueur ;
   - la sauvegarde : une carrière qui ne se relit pas à l'identique.
   Usage : node fantome.cjs [--graine N] [--carrieres N] [--saisons N] [--saison CLE] [--toutes] [--json fichier]
   --toutes : une carrière par saison du jeu (toutes, ouvertes ou non), au lieu d'un tirage au hasard.
   Sortie : « TOUT EST VERT » ou la liste des anomalies, chacune avec de quoi la rejouer. Code 1 si anomalie. */
const fs = require("fs");
const path = require("path");

const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : d; };
const GRAINE = +arg("graine", Date.now() % 1e9);
const NB_CARRIERES = +arg("carrieres", 10);
const NB_SAISONS = +arg("saisons", 3);
const SAISON_FORCEE = arg("saison", null);
const SORTIE_JSON = arg("json", null);
const TOUTES = process.argv.includes("--toutes"); // une carrière par saison du jeu, dans l'ordre

/* ---- le hasard, rejouable ---- */
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
let hasard = mulberry32(GRAINE);
Math.random = () => hasard();
const R = () => hasard(), PICK = (a) => a[Math.floor(R() * a.length)];

/* ---- le décor : un navigateur en carton, comme les harnais ---- */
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
function nouveauLS() {
  return { _m: {}, get length() { return Object.keys(this._m).length; }, key(i) { return Object.keys(this._m)[i] ?? null; },
    getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } };
}
const noeud = () => { const n = { _h: "", style: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
  querySelector: () => makeStub(), querySelectorAll: () => [] }; // comme dans un navigateur : ce que le jeu vient d'écrire existe
  Object.defineProperty(n, "innerHTML", { get() { return n._h; }, set(v) { n._h = String(v); } }); return n; };
const APP = noeud(), FICHE = noeud();
const generic = makeStub();
global.document = new Proxy(function () {}, {
  get(_t, p) { if (p === "getElementById") return id => (id === "app" ? APP : id === "fiche" ? FICHE : generic); if (p === Symbol.toPrimitive) return () => ""; return generic; },
  set() { return true; }, apply() { return generic; }, has() { return true; }, construct() { return generic; },
});
global.window = { __TEST__: true, addEventListener() {}, removeEventListener() {}, scrollTo() {}, scroll() {}, location: { href: "" }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
global.navigator = { userAgent: "fantome" };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.getComputedStyle = () => makeStub();
global.requestAnimationFrame = () => 0; global.cancelAnimationFrame = () => {};
global.fetch = () => Promise.resolve({ ok: false, status: 0, text: async () => "", json: async () => ({}) }); // jamais de réseau
const vraiSetTimeout = global.setTimeout;
global.setTimeout = () => 0; global.setInterval = () => 0; // aucune minuterie du jeu ne tourne pour de vrai

const ECRANS = ["ecranCalendrier", "ecranClassement", "ecranCoupe", "ecranEurope", "ecranEffectif", "ecranMercato",
  "ecranFinances", "ecranClub", "ecranBoutique", "ecranTrophees"];
const epilogue = "\n;return {nouvellePartie,jouerJournee,intersaison,offresDebut,preparerEte,basculeSaison,classement,clubById," +
  "sauvegardeLocale,chargeLocale,partiesListe,SAISONS,choisirSponsor,accepterOffreExt,refuserOffreExt,accepterOffrePret,refuserOffrePret," +
  "ecranBilan,ecranEte," + ECRANS.join(",") + ",getG:function(){return G;},getPARTIE:function(){return PARTIE;}};";
let api;
function appareil() { const ls = nouveauLS(); global.localStorage = ls; global.window.localStorage = ls; return new Function(script + epilogue)(); }

/* ---- le carnet des anomalies ---- */
const anomalies = [], STATS = { saisons: 0, matchs: 0, buts: 0 };
let ctx = {};
function note(type, detail, extra) {
  const cle = type + "|" + String(detail).split("\n")[0].slice(0, 160);
  const deja = anomalies.find(a => a.cle === cle);
  if (deja) { deja.fois++; return; }
  anomalies.push(Object.assign({ cle, type, detail: String(detail).slice(0, 1500), fois: 1,
    rejouer: `node fantome.cjs --graine ${GRAINE} --carrieres ${ctx.n + 1} --saisons ${NB_SAISONS}` + (SAISON_FORCEE ? ` --saison ${SAISON_FORCEE}` : "") + (TOUTES ? " --toutes" : "") }, ctx, extra || {}));
}
const nombre = (x) => typeof x === "number" && isFinite(x);

/* ---- ce qu'on vérifie ---- */
function verifieEtat(moment) {
  const G = api.getG();
  for (const k of ["budget", "tresorerie", "confiance"]) if (G[k] != null && !nombre(G[k])) note("chiffre", `G.${k} = ${G[k]} (${moment})`);
  const moi = api.clubById(G.monClub);
  if (!moi) { note("club", `mon club ${G.monClub} introuvable (${moment})`); return; }
  if (moi.joueurs.length < 11) note("effectif", `mon effectif n'a que ${moi.joueurs.length} joueurs (${moment})`);
  const vus = new Map();
  for (const c of G.clubs) {
    for (const k of ["pts", "j", "bp", "bc"]) if (c[k] != null && !nombre(c[k])) note("chiffre", `${c.id}.${k} = ${c[k]} (${moment})`);
    for (const j of c.joueurs) {
      if (!nombre(j.note)) note("chiffre", `note de ${j.nom} (${c.id}) = ${j.note} (${moment})`);
      if (!nombre(j.age) || j.age < 14 || j.age > 45) note("chiffre", `âge de ${j.nom} (${c.id}) = ${j.age} (${moment})`);
      if (j.uid != null) { if (vus.has(j.uid) && vus.get(j.uid) !== c.id) note("effectif", `${j.nom} est à la fois à ${vus.get(j.uid)} et à ${c.id} (${moment})`); vus.set(j.uid, c.id); }
    }
  }
}
function verifieFinSaison() {
  const G = api.getG();
  const js = new Set(G.clubs.map(c => c.j));
  if (js.size > 1) note("calendrier", `en fin de saison, les clubs n'ont pas joué le même nombre de matchs : ${[...js].join(", ")}`);
  const attendu = 2 * (G.clubs.length - 1), joues = [...js][0];
  if (js.size === 1 && joues !== attendu) note("calendrier", `en fin de saison, chaque club a joué ${joues} matchs au lieu de ${attendu} (${G.clubs.length} clubs)`);
  const buts = G.clubs.reduce((t, c) => t + (c.bp || 0), 0), parMatch = buts / Math.max(1, G.clubs.length * joues / 2);
  if (parMatch < 1.6 || parMatch > 3.6) note("calendrier", `${parMatch.toFixed(2)} but par match sur la saison, hors des clous (1,6 à 3,6)`);
  STATS.saisons++; STATS.buts += buts; STATS.matchs += G.clubs.length * joues / 2;
  const cl = api.classement();
  if (cl.length !== G.clubs.length) note("calendrier", `le classement compte ${cl.length} clubs pour ${G.clubs.length}`);
}
const SALE = /\bundefined\b|\bNaN\b|\[object Object\]/;
function rendEcrans(liste) {
  for (const e of liste) {
    APP._h = ""; FICHE._h = "";
    try { api[e](); }
    catch (err) { note("écran", `${e} plante : ${err.message}`, { pile: (err.stack || "").split("\n").slice(0, 6).join("\n") }); continue; }
    for (const [nom, n] of [["app", APP], ["fiche", FICHE]]) {
      const m = n._h.match(SALE);
      if (m) { const i = n._h.indexOf(m[0]); note("affichage", `${e} affiche « ${m[0]} » : …${n._h.slice(Math.max(0, i - 90), i + 40).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")}…`); }
    }
  }
}
function verifieSauvegarde() {
  const G = api.getG(), avant = { j: G.journee, s: G.saison, b: Math.round(G.budget || 0), club: G.monClub, n: G.clubs.length };
  const reel = (f) => { window.__TEST__ = false; try { return f(); } finally { window.__TEST__ = true; } }; // la sauvegarde se tait au harnais
  try {
    if (!reel(() => api.sauvegardeLocale(true))) { note("sauvegarde", "la sauvegarde a échoué"); return; }
    const pid = api.getPARTIE() && api.getPARTIE().id;
    if (!pid) { note("sauvegarde", "pas d'identifiant de carrière après la sauvegarde"); return; }
    reel(() => api.chargeLocale(pid));
    const H = api.getG(), apres = { j: H.journee, s: H.saison, b: Math.round(H.budget || 0), club: H.monClub, n: H.clubs.length };
    if (JSON.stringify(avant) !== JSON.stringify(apres)) note("sauvegarde", `relue différente : ${JSON.stringify(avant)} devient ${JSON.stringify(apres)}`);
  } catch (err) { note("sauvegarde", `plantage : ${err.message}`, { pile: (err.stack || "").split("\n").slice(0, 6).join("\n") }); }
}

/* ---- les gestes du joueur pressé ---- */
function gestesDeLaSemaine() {
  const G = api.getG();
  if (G.offresSponsor && G.offresSponsor.length) api.choisirSponsor(Math.floor(R() * G.offresSponsor.length), () => {});
  if (G.offreExt) (R() < 0.3 ? api.accepterOffreExt : api.refuserOffreExt)();
  if (G.offrePret) (R() < 0.3 ? api.accepterOffrePret : api.refuserOffrePret)();
  G.intro = null;
}
function joueSaison() {
  const G0 = api.getG(), max = (G0.calendrier ? G0.calendrier.length : 38) + 6;
  for (let k = 0; k < max && !api.getG().finie && !api.getG().vire; k++) {
    const G = api.getG(); ctx.journee = G.journee + 1;
    gestesDeLaSemaine();
    const avant = G.journee;
    api.jouerJournee();
    if (api.getG().journee === avant && !api.getG().finie && !api.getG().vire) { note("calendrier", `la journée ${avant + 1} ne passe pas`); return false; }
    if (R() < 0.12) rendEcrans([PICK(ECRANS)]);
    if (k % 6 === 5) verifieEtat("journée " + ctx.journee);
  }
  const G = api.getG();
  if (!G.finie && !G.vire) { note("calendrier", `saison toujours pas finie après ${max} journées (journée ${G.journee})`); return false; }
  return true;
}

/* ---- une carrière ---- */
function carriere(n) {
  const cles = Object.keys(api.SAISONS);
  const k = SAISON_FORCEE || (TOUTES ? cles[n] : PICK(cles)), S = api.SAISONS[k];
  const entr = R() < 0.4;
  ctx = { n, saison: k, mode: entr ? "entraîneur" : "classique", saisonJouee: 1 };
  if (entr) {
    const offres = api.offresDebut(k);
    if (!offres.length) { note("départ", `aucune offre d'entraîneur pour ${k}`); return; }
    const o = PICK(offres); ctx.club = o.id;
    api.nouvellePartie(o.id, k, o);
  } else {
    const id = PICK(R() < 0.6 ? S.d1 : (S.d2 && S.d2.length ? S.d2 : S.d1)); ctx.club = id;
    api.nouvellePartie(id, k);
  }
  verifieEtat("départ");
  rendEcrans(ECRANS);
  for (let s = 1; s <= NB_SAISONS; s++) {
    ctx.saisonJouee = s; ctx.saisonCle = api.getG().saison;
    if (!joueSaison()) return;
    const G = api.getG();
    if (G.vire && !G.finie) { // renvoyé en cours de route : l'écran du renvoi doit s'afficher, et la carrière s'arrête là
      rendEcrans(["ecranCalendrier"]); ctx.fin = `renvoyé à la journée ${G.journee} (${G.vire})`; return;
    }
    verifieEtat("fin de saison"); verifieFinSaison();
    rendEcrans(["ecranBilan", "ecranClassement"]);
    if (s === 1) verifieSauvegarde();
    if (s === NB_SAISONS) return;
    if (G.mode === "entraineur") {
      api.preparerEte(); const E = api.getG().ete;
      rendEcrans(["ecranEte"]);
      if (!E || E.fin || !E.offres || !E.offres.length) { ctx.fin = E && E.fin ? "dernière saison du jeu" : "plus d'offre"; return; }
      api.basculeSaison(PICK(E.offres));
    } else {
      if (G.vire) { ctx.fin = "renvoyé (" + G.vire + ")"; return; }
      api.intersaison();
    }
    verifieEtat("intersaison");
  }
}

/* ---- la nuit ---- */
const t0 = Date.now(), parcours = [];
let nb = NB_CARRIERES;
if (TOUTES) nb = Object.keys(appareil().SAISONS).length;
console.log(`LE JOUEUR FANTÔME · graine ${GRAINE} · ${TOUTES ? "toutes les saisons" : NB_CARRIERES + " carrières"} · ${NB_SAISONS} saisons chacune`);
for (let n = 0; n < nb; n++) {
  hasard = mulberry32(GRAINE + n * 7919); // chaque carrière a son propre fil : on la rejoue sans rejouer les précédentes
  api = appareil();
  const t = Date.now();
  try { carriere(n); }
  catch (err) { note("plantage", err.message, { pile: (err.stack || "").split("\n").slice(0, 8).join("\n") }); }
  const G = api.getG();
  const ligne = `${String(n + 1).padStart(2)} · ${ctx.saison} · ${ctx.mode} · ${ctx.club} · ${ctx.saisonJouee} saison(s)` +
    (G ? ` · ${G.saison} J${G.journee}` : "") + (ctx.fin ? ` · ${ctx.fin}` : "") + ` · ${((Date.now() - t) / 1000).toFixed(1)} s`;
  parcours.push(ligne); console.log("  " + ligne);
}
const rapport = { graine: GRAINE, carrieres: NB_CARRIERES, saisons: NB_SAISONS, duree_s: Math.round((Date.now() - t0) / 1000),
  stats: STATS, parcours, anomalies: anomalies.map(({ cle, ...a }) => a) };
if (SORTIE_JSON) fs.writeFileSync(SORTIE_JSON, JSON.stringify(rapport, null, 1));
console.log(`\n${STATS.saisons} saisons jouées, ${STATS.matchs} matchs, ${(STATS.buts / Math.max(1, STATS.matchs)).toFixed(2)} but par match, en ${rapport.duree_s} s`);
if (!anomalies.length) console.log("TOUT EST VERT");
else {
  console.log(`\n✗ ${anomalies.length} ANOMALIE(S)`);
  for (const a of anomalies) console.log(`- [${a.type}] ${a.detail.split("\n")[0]}  (×${a.fois} · ${a.saison} ${a.mode} ${a.club} · saison ${a.saisonJouee} J${a.journee || 0})\n    rejouer : ${a.rejouer}` + (a.pile ? "\n    " + a.pile.split("\n").slice(1, 4).join("\n    ") : ""));
}
global.setTimeout = vraiSetTimeout;
process.exit(anomalies.length ? 1 : 0);
