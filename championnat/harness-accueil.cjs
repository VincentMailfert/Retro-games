/* Harnais de validation — L'ACCUEIL EN DOUCEUR (v3.43)
   A) qui y a droit : la première carrière d'un navigateur, jamais au harnais, ni avec une carrière, un compte ou une partie déjà lancée
   B) le calendrier : une nouveauté par soir (rien, vie du club, marché, caisse, vie du club), puis tout redevient normal
   C) ce qui ne s'affiche pas n'arrive pas : pas d'incident ni de conférence hors des soirs « vie du club », aucun arc armé
   D) la chaîne du soir : tonnerre, marché, maillot et caisse se taisent hors de leur soir
   E) un défi réussi devient une ligne du débrief ; la proposition de compte attend la sixième journée
   F) sans accueil, rien ne change (le même tirage qu'avant)
   Usage : node harness-accueil.cjs                                                                         */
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
const ls = { _m: {}, get length() { return Object.keys(this._m).length; }, key(i) { return Object.keys(this._m)[i] ?? null; },
  getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } };
const generic = makeStub();
global.document = new Proxy(function () {}, {
  get(_t, p) { if (p === Symbol.toPrimitive) return () => ""; return generic; },
  set() { return true; }, apply() { return generic; }, has() { return true; }, construct() { return generic; },
});
global.window = { __TEST__: true, addEventListener() {}, removeEventListener() {}, scrollTo() {}, localStorage: ls, location: { href: "" }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
global.localStorage = ls; global.navigator = { userAgent: "harness" };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.getComputedStyle = () => makeStub();
global.requestAnimationFrame = () => 0; global.cancelAnimationFrame = () => {};
global.fetch = () => Promise.resolve({ ok: false, status: 0, text: async () => "" });
const vraiTimeout = global.setTimeout; global.setTimeout = () => 0; global.setInterval = () => 0;

const api = new Function(script + "\n;return {accueilPremiere,enAccueil,accueilSlot,accueilFiltre,ouvreDefis,propAMontrer,nouvellePartie,jouerJournee,DEFI_DE,MESURE_KEY,COMPTEKEY,getG:function(){return G;}};")();
const { accueilPremiere, enAccueil, accueilSlot, accueilFiltre, ouvreDefis, propAMontrer, nouvellePartie, jouerJournee, DEFI_DE, MESURE_KEY, COMPTEKEY, getG } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const horsTest = (f) => { window.__TEST__ = false; try { return f(); } finally { window.__TEST__ = true; } };

/* ===== A ===== */
console.log("A) Qui y a droit");
{
  ls._m = {};
  ok(accueilPremiere() === false, "au harnais : jamais");
  ok(horsTest(() => accueilPremiere()) === true, "un navigateur neuf : oui");
  ls._m[MESURE_KEY] = JSON.stringify({ vus: { "partie-lancee": "2026-11-01" } });
  ok(horsTest(() => accueilPremiere()) === false, "une partie déjà lancée sur ce navigateur : non");
  ls._m = {}; ls._m[COMPTEKEY] = JSON.stringify({ rt: "x", at: "y", uid: "u" });
  ok(horsTest(() => accueilPremiere()) === false, "un joueur connecté à son compte : non");
  ls._m = {};
  ok(/const accueil=!suite && accueilPremiere\(\);[^\n]*\n\s*if\(!suite\) mesure\("partie-lancee"\)/.test(script), "nouvellePartie le décide AVANT que la mesure note la partie lancée");
  ok(/if\(accueil\) G\.accueil=true;\s*\n\s*if\(suite\) return;/.test(script), "l'été d'une carrière d'entraîneur ne relance pas l'accueil");
}

/* ===== B ===== */
console.log("B) Une nouveauté par soir");
{
  nouvellePartie("NAN", "1995-96"); const G = getG(); G.accueil = true;
  const vu = [];
  for (let j = 0; j <= 7; j++) { G.journee = j; vu.push(`${j}:${accueilSlot()}`); }
  ok(vu.join(" ") === "0:tout 1:null 2:club 3:marche 4:caisse 5:club 6:tout 7:tout", "J1 rien, J2 la vie du club, J3 le marché, J4 la caisse, J5 la vie du club, puis tout : " + vu.join(" "));
  G.journee = 3; G.saisonIdx = 2;
  ok(!enAccueil(), "la saison suivante n'est jamais un accueil");
  G.saisonIdx = 1; G.accueil = false;
  ok(!enAccueil(), "sans le drapeau, pas d'accueil");
}

/* ===== C et F ===== */
console.log("C) Ce qui ne s'affiche pas n'arrive pas · F) sans accueil, rien ne change");
{
  const compte = (accueil) => {
    const par = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }; let arcs = 0;
    for (let n = 0; n < 160; n++) {
      nouvellePartie("NAN", "1995-96"); const G = getG(); G.accueil = accueil;
      for (let j = 1; j <= 5; j++) {
        G.intro = null; jouerJournee();
        if (G.incident || G.confPresse) par[G.journee]++;
        if (G.arc) arcs++;
      }
    }
    return { par, arcs };
  };
  const avec = compte(true), sans = compte(false);
  ok(avec.par[1] === 0 && avec.par[3] === 0 && avec.par[4] === 0, `avec l'accueil, aucun incident ni conférence les soirs 1, 3 et 4 (${JSON.stringify(avec.par)})`);
  ok(avec.par[2] > 30 && avec.par[5] > 30, "mais bien les soirs « vie du club », 2 et 5");
  ok(avec.arcs === 0, "aucun arc ne s'arme pendant l'accueil");
  ok(sans.par[1] > 30 && sans.par[3] > 30 && sans.par[4] > 30, `sans accueil, la vie du club tombe comme avant à chaque soir (${JSON.stringify(sans.par)})`);
}

/* ===== D ===== */
console.log("D) La chaîne du soir");
{
  nouvellePartie("NAN", "1995-96"); const G = getG(); G.accueil = true;
  const soir = (j) => { G.journee = j; G.tonnerre = { de: "PSG", vers: "OM" }; G._marcheVu = G._caisseVu = G._maillotVu = null; accueilFiltre(); return G; };
  soir(1);
  ok(G.tonnerre === null && G._marcheVu === 1 && G._caisseVu === 1 && G._maillotVu === 1, "J1 : tonnerre, marché, maillot et caisse se taisent");
  soir(3);
  ok(G._marcheVu === null && G._caisseVu === 3, "J3 : le marché parle, la caisse se tait");
  soir(4);
  ok(G._marcheVu === 4 && G._maillotVu === null, "J4 : la caisse (ou le maillot nu) parle, le marché se tait");
  ok(G.tonnerre === null, "le coup de tonnerre se tait pendant tout l'accueil");
  G.journee = 6; G.tonnerre = { de: "PSG", vers: "OM" }; G._marcheVu = null; accueilFiltre();
  ok(G.tonnerre !== null && G._marcheVu === null, "J6 : tout reparle");
  ok(/accueilFiltre\(\);[^\n]*\n\s*const finChaine=/.test(script), "le filtre passe juste avant la chaîne des fenêtres de la semaine");
  ok(/G\._promoVue===G\.journee \|\| enAccueil\(\)\)\{ return suite\(\); \}/.test(script), "la promo « tribunes scolaires » se tait pendant l'accueil");
}

/* ===== E ===== */
console.log("E) Le défi dans le débrief, le compte plus tard");
{
  nouvellePartie("NAN", "1995-96"); const G = getG(); G.accueil = true; G.journee = 2;
  const id = Object.keys(DEFI_DE)[0];
  G.defisNeufs = [id]; G.notifs = ["Une dépêche"];
  let suite = 0; ouvreDefis(() => suite++);
  ok(suite === 1 && G.defisNeufs.length === 0 && /^🎯 Défi réussi : /.test(G.notifs[0]) && G.notifs.length === 2, "pendant l'accueil, le défi réussi ouvre le débrief : « " + G.notifs[0] + " »");
  ok(!/undefined|NaN/.test(G.notifs[0]), "la ligne est propre");
  G.journee = 6; G.defisNeufs = [id]; G.notifs = []; ouvreDefis(() => {});
  ok(G.notifs.length === 0, "après l'accueil, il garde sa fenêtre (rien ajouté au débrief)");
  G.journee = 3; ls._m = {};
  ok(horsTest(() => propAMontrer()) === false, "pendant l'accueil, pas de proposition de compte au débrief");
  G.journee = 6;
  ok(horsTest(() => propAMontrer()) === true, "à la sixième journée, elle revient");
}

global.setTimeout = vraiTimeout;
console.log(FAILS ? `\n✗ ${FAILS} ÉCHEC(S)` : "\nTOUT EST VERT");
process.exit(FAILS ? 1 : 0);
