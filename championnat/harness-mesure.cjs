/* Harnais de validation — LA MESURE DU PARCOURS (v2.74)
   Le jeu envoie à GoatCounter quelques événements de parcours, chacun une seule fois par navigateur.
   A) rien ne part au harnais, ni en local, ni pour un nom d'événement inconnu
   B) en ligne, un événement part une fois et une seule, sous le chemin « parcours/… »
   C) GoatCounter pas encore chargé : rien n'est noté, l'événement repartira
   D) les retours J1, J7, J30 se calculent sur les jours de calendrier, même au changement d'heure
   E) le démarrage note la première visite, puis ne renvoie rien le même jour
   F) les points du parcours sont bien branchés dans le jeu
   G) le miroir dans la base (v3.41) : une ligne par étape, anonyme, rattrapage des anciennes, rien au harnais
   Usage : node harness-mesure.cjs                                                                      */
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
const appels = []; let repondOk = true;
global.fetch = (url, init) => { appels.push({ url, init, corps: JSON.parse(init.body) }); return Promise.resolve(repondOk === 409 ? { ok: false, status: 409 } : { ok: repondOk, status: repondOk ? 201 : 500 }); };
global.requestAnimationFrame = (cb) => setTimeout(cb, 0); global.cancelAnimationFrame = (id) => clearTimeout(id);

const api = new Function(script + "\n;return {mesure,mesureMatch,mesureNuage,mesureSource,mesureDemarrage,mesureRetoursDus,mesureLit,mesureJour,mesureEcart,MESURE_KEY,MESURE_EVTS};")();
const { mesure, mesureMatch, mesureNuage, mesureSource, mesureDemarrage, mesureRetoursDus, mesureLit, mesureJour, mesureEcart, MESURE_KEY, MESURE_EVTS } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const envois = [];
const faux = { count(o) { envois.push(o); } };
const vraiTimeout = global.setTimeout;
let timers = 0;
const enLigne = (host = "multiplex.club", proto = "https:") => { global.location = { protocol: proto, hostname: host }; window.__TEST__ = false; };
const remiseAZero = () => { ls._m = {}; envois.length = 0; timers = 0; appels.length = 0; repondOk = true; };
global.setTimeout = (fn, ms) => { timers++; return 0; }; // les relances ne doivent pas tourner pour de vrai

/* ===== A ===== */
console.log("A) Rien ne part au harnais, en local, ni pour un nom inconnu");
{
  remiseAZero(); window.goatcounter = faux; window.__TEST__ = true; global.location = { protocol: "https:", hostname: "multiplex.club" };
  ok(mesure("partie-lancee") === false && envois.length === 0, "au harnais (EN_TEST), aucun envoi");
  enLigne("localhost", "http:");
  ok(mesure("partie-lancee") === false && envois.length === 0, "en local (http://localhost), aucun envoi");
  enLigne("127.0.0.1");
  ok(mesure("partie-lancee") === false && envois.length === 0, "sur 127.0.0.1, aucun envoi");
  enLigne();
  ok(mesure("n-importe-quoi") === false && envois.length === 0, "un nom d'événement inconnu est refusé");
  ok(!ls._m[MESURE_KEY], "et rien n'est écrit dans le navigateur");
}

/* ===== B ===== */
console.log("B) En ligne, un événement part une fois et une seule");
{
  remiseAZero(); enLigne(); window.goatcounter = faux;
  ok(mesure("partie-lancee") === true, "la partie lancée part");
  ok(envois.length === 1 && envois[0].path === "parcours/partie-lancee" && envois[0].event === true,
    `sous le chemin « ${envois[0] && envois[0].path} », en événement`);
  mesure("partie-lancee"); mesure("partie-lancee");
  ok(envois.length === 1, "relancée deux fois, elle ne repart pas");
  ok(mesureLit().vus && mesureLit().vus["partie-lancee"] === mesureJour(), "le carnet note le jour de l'envoi");
  for (const e of MESURE_EVTS) mesure(e);
  ok(envois.length === MESURE_EVTS.length, `les ${MESURE_EVTS.length} événements partent chacun une fois : ${envois.map(x => x.path.slice(9)).join(", ")}`);
  ok(envois.every(x => Object.keys(x).sort().join() === "event,path,title"), "rien d'autre que le nom ne part (chemin, titre, drapeau d'événement)");
}

/* ===== C ===== */
console.log("C) GoatCounter pas encore chargé");
{
  remiseAZero(); enLigne(); window.goatcounter = undefined;
  ok(mesure("premier-match") === false && timers === 1, "l'événement attend et programme un nouvel essai");
  ok(!(mesureLit().vus || {})["premier-match"], "il n'est pas noté comme envoyé");
  ok(mesure("premier-match", 10) === false && timers === 1, "au dixième essai, il abandonne sans boucler");
  window.goatcounter = faux;
  ok(mesure("premier-match") === true && envois.length === 1, "le compteur arrivé, il part");
}

/* ===== D ===== */
console.log("D) Les retours J1, J7, J30");
{
  const d = (p, a, vus) => mesureRetoursDus({ premier: p, vus }, a).join(",");
  ok(d("2026-11-01", "2026-11-01") === "", "le jour même : aucun retour");
  ok(d("2026-11-01", "2026-11-02") === "retour-j1", "le lendemain : J1");
  ok(d("2026-11-01", "2026-11-08") === "retour-j1,retour-j7", "une semaine après : J1 et J7");
  ok(d("2026-11-01", "2026-12-01") === "retour-j1,retour-j7,retour-j30", "trente jours après : les trois");
  ok(d("2026-11-01", "2026-11-08", { "retour-j1": "2026-11-02" }) === "retour-j7", "un retour déjà envoyé ne revient pas");
  ok(mesureEcart("2026-10-24", "2026-10-25") === 1 && mesureEcart("2026-03-28", "2026-03-29") === 1, "le changement d'heure ne fausse pas le compte des jours");
  ok(mesureRetoursDus({}, "2026-11-08").length === 0, "sans première visite connue, aucun retour");
}

/* ===== E ===== */
console.log("E) Le démarrage");
{
  remiseAZero(); enLigne(); window.goatcounter = faux;
  mesureDemarrage();
  ok(mesureLit().premier === mesureJour() && envois.map(x => x.path).join() === "parcours/premiere-visite", "première fois : la date est notée, la première visite part");
  mesureDemarrage();
  ok(envois.length === 1, "relancé le même jour : rien de plus");
  ls._m[MESURE_KEY] = JSON.stringify({ premier: "2000-01-01", vus: { "premiere-visite": "2000-01-01" } });
  envois.length = 0; mesureDemarrage();
  ok(envois.map(x => x.path.slice(9)).join() === "retour-j1,retour-j7,retour-j30", "un ancien joueur qui revient : ses trois retours partent");
  ls._m[MESURE_KEY] = "{pas du json";
  envois.length = 0; let plante = false; try { mesureDemarrage(); } catch (e) { plante = true; }
  ok(!plante && mesureLit().premier === mesureJour(), "un carnet abîmé ne fait rien planter : il repart à neuf");
}

/* ===== F ===== */
console.log("F) Les points du parcours sont branchés");
{
  const corps = (nom) => { const i = script.indexOf("function " + nom + "("); return script.slice(i, i + 900); };
  ok(/mesure\("partie-lancee"\)/.test(corps("nouvellePartie")) && /if\(!suite\) mesure/.test(corps("nouvellePartie")), "nouvellePartie : la partie lancée, sauf l'été d'une carrière d'entraîneur");
  ok(/mesureMatch\(\)/.test(corps("finirJournee")) && /mesure\("premier-match"\)/.test(corps("mesureMatch")), "finirJournee : le premier match (par mesureMatch)");
  ok(/mesure\("invitation-partagee"\)/.test(corps("cableParrainage")), "le bouton « Partager mon lien » compte l'invitation");
  ok(/mesure\("saison-finie"\)/.test(corps("finDeSaison")), "finDeSaison : la première saison finie");
  ok(/mesure\("compte-cree"\)/.test(corps("compteInscription")), "compteInscription : le compte créé");
  ok(/setTimeout\(mesureDemarrage/.test(script), "le démarrage du jeu appelle mesureDemarrage");
  ok(!/mesure\([^)]*\)/.test(corps("migre")), "migre (une vieille sauvegarde relue) n'envoie rien");
}

/* ===== G ===== */
console.log("G) Le miroir dans la base");
const attend = () => new Promise(r => vraiTimeout(r, 5));
(async () => {
  await attend(); // les réponses des sections précédentes finissent d'arriver avant de repartir à neuf
  remiseAZero(); window.__TEST__ = true; global.location = { protocol: "https:", hostname: "multiplex.club" };
  mesure("partie-lancee"); mesureNuage("partie-lancee");
  ok(appels.length === 0, "au harnais, rien ne part vers la base");
  enLigne("localhost", "http:"); mesure("partie-lancee");
  ok(appels.length === 0, "en local non plus");

  await attend(); remiseAZero(); enLigne(); window.goatcounter = faux; global.location.search = "?utm_source=Instagram"; global.document = { referrer: "" };
  mesureDemarrage(); await attend();
  const c = appels[0] && appels[0].corps;
  ok(appels.length === 1 && c.evt === "premiere-visite" && c.premier === mesureJour() && c.source === "instagram" && c.version, "première visite : une ligne avec la date, la provenance et la version");
  ok(Object.keys(c).sort().join() === "appareil,evt,premier,source,version,visiteur" && /^[0-9a-f-]{36}$/.test(c.visiteur), "rien de personnel : un numéro tiré au hasard, l'étape, la date, la provenance, la version, le type d'appareil");
  { const mA = new Function(script.slice(script.indexOf("function mesureAppareil("), script.indexOf("function mesureAppareilIci(")) + ";return mesureAppareil;")();
    ok(mA(true, 390, 844) === "telephone" && mA(true, 844, 390) === "telephone" && mA(true, 820, 1180) === "tablette" && mA(false, 1366, 768) === "ordinateur", "l'appareil : téléphone, tablette ou ordinateur, rien de plus (v3.87)"); }
  { const mH = new Function(script.slice(script.indexOf("function mesureHorsPremier("), script.indexOf("function mesure(evt, essai)")) + ";return mesureHorsPremier;")(); // v3.89 (nuit du 23/12/2026) : trois anciens joueurs avaient envoyé « coup-envoi » et « mi-temps » des semaines après leur premier match
    ok(mH("coup-envoi", { vus: { "premier-match": "2026-12-01" } }) === true && mH("coup-envoi", { nv: { "premier-match": 1 } }) === true && mH("mi-temps", { vus: { "premier-match": "2026-12-01" } }) === true, "un navigateur qui a déjà fini un match n'envoie ni « coup-envoi » ni « mi-temps » (v3.89)");
    ok(mH("coup-envoi", {}) === false && mH("coup-envoi", { vus: { "partie-lancee": "x" } }) === false && mH("mi-temps", { vus: { "coup-envoi": "x" } }) === false && mH("mi-temps", { nv: { "coup-envoi": 1 }, vus: { "premier-match": "x" } }) === false && mH("premier-match", { vus: { "premier-match": "x" } }) === false, "un nouveau venu les envoie, dans l'ordre, et les autres étapes ne sont pas touchées (v3.89)"); }
  ok(/\/rest\/v1\/parcours$/.test(appels[0].url) && appels[0].init.headers.Prefer === "return=minimal" && !appels[0].init.headers.Authorization, "insertion seule avec la clé publique, sans rien relire");
  mesureDemarrage(); await attend();
  ok(appels.length === 1, "relancé : la première visite ne repart pas");

  for (let i = 0; i < 6; i++) mesureMatch(); await attend();
  const evts = appels.map(a => a.corps.evt);
  ok(evts.filter(e => e === "premier-match").length === 1 && evts.filter(e => e === "cinq-matchs").length === 1 && mesureLit().matchs === 6, "six matchs : le premier match et les cinq matchs partent, une fois chacun");
  ok(appels.every(a => a.corps.visiteur === c.visiteur), "toujours le même numéro pour ce navigateur");

  await attend(); remiseAZero(); enLigne(); repondOk = 409; mesure("compte-cree"); await attend();
  ok((mesureLit().nv || {})["compte-cree"] === 1, "un doublon refusé par la base (409) compte comme déjà fait");
  await attend(); remiseAZero(); enLigne(); repondOk = false; global.location.search = "";
  mesure("partie-lancee"); await attend();
  ok(appels.length === 1 && !(mesureLit().nv || {})["partie-lancee"] && (mesureLit().vus || {})["partie-lancee"], "la base ne répond pas : GoatCounter compte quand même, le miroir reste à faire");
  repondOk = true; mesureDemarrage(); await attend();
  ok(appels.some(a => a.corps.evt === "partie-lancee") && (mesureLit().nv || {})["partie-lancee"] === 1, "au démarrage suivant, l'étape en souffrance est rattrapée");

  await attend(); remiseAZero(); enLigne();
  ls._m[MESURE_KEY] = JSON.stringify({ premier: "2026-10-12", vus: { "premiere-visite": "2026-10-12", "partie-lancee": "2026-10-12", "retour-j1": "2026-10-13" } });
  mesureDemarrage(); await attend();
  const rattr = appels.map(a => a.corps.evt).sort().join();
  ok(/partie-lancee/.test(rattr) && /premiere-visite/.test(rattr) && /retour-j7/.test(rattr) && appels.every(a => a.corps.premier === "2026-10-12"), "un joueur d'avant la v3.41 : ses étapes passées sont rattrapées, avec sa vraie date d'arrivée");

  ok(mesureSource("", "https://l.instagram.com/?u=x") === "instagram.com", "venu d'Instagram : instagram.com");
  ok(mesureSource("", "https://www.google.fr/") === "google.fr", "venu de Google : google.fr");
  ok(mesureSource("", "https://multiplex.club/loterie") === "direct" && mesureSource("", "") === "direct", "venu du site lui-même ou de nulle part : direct");
  ok(mesureSource("?utm_source=x%20<script>", "") === "xscript", "une provenance bricolée est nettoyée");

  global.setTimeout = vraiTimeout;
  console.log(FAILS ? `\n✗ ${FAILS} ÉCHEC(S)` : "\nTOUT EST VERT");
process.exit(FAILS ? 1 : 0);
})();
