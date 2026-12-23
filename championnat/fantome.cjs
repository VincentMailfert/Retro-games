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
const APP = noeud(), FICHE = noeud(), LISTEM = noeud(); // 23/12/2026 : la liste du marché (#listeM) s'écrivait dans le vide du décor, donc ni les prix à zéro ni les noms de division n'y étaient lus
const generic = makeStub();
global.document = new Proxy(function () {}, {
  get(_t, p) { if (p === "getElementById") return id => (id === "app" ? APP : id === "fiche" ? FICHE : id === "listeM" ? LISTEM : generic); if (p === Symbol.toPrimitive) return () => ""; return generic; },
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
const epilogue = "\n;return {nomLong,accorde:(typeof accorde==='function'?accorde:null),numJ:(typeof numJ==='function'?numJ:null),VIVIERS_TOUS:[VIVIER_SAISON,VIVIER_SAISON_ANG,VIVIER_SAISON_ITA,VIVIER_PEPITES_ITA],monteeUn:(typeof monteeUn==='function'?monteeUn:null),onzeDe:onze,nouvellePartie,jouerJournee,intersaison,offresDebut,preparerEte,basculeSaison,classement,clubById," +
  "sauvegardeLocale,chargeLocale,partiesListe,SAISONS,choisirSponsor,accepterOffreExt,refuserOffreExt,accepterOffrePret,refuserOffrePret," +
  "ecranBilan,ecranEte,fenetreOuverte,prixAchat,valeur,finaliseAchat,venteEclair,listerVente,empruntJoueur,preteJoueur,rappelPret,refusEmprunt,refusDepart," +
  "tarifPret,dureesPret,titulariser,mettreAuRepos,nommerCapitaine,ouvreRecrutement,embaucherCoach,remercierCoach,genCandidatsCoach,STAFF_POSTES," +
  "lanceProjet,STADE_PROJETS,lanceCentre,motifCentre,coutCentre,CENTRE3D,monteeCentre,transvaser,signeJoker,saisirFlash,choisirEquip," +
  "dispo,salaire,anneeJeu,tagDiv,INCIDENTS,motDerby:(typeof motDerby===\"function\"?motDerby:null),classementAbstrait,echangesSaison,MM,prog,DEFIS,DEFIS_CLUB,BOUTIQUE,achete,achatPossible,soldePoints,prixArticle,LEGENDES_BOUT,acheteLegende,achatLegPossible,byUid," + ECRANS.join(",") + ",getG:function(){return G;},getPARTIE:function(){return PARTIE;},panneauCarrieres,ficheDe,divCarte,libDiv,tagDiv};";
let api;
/* LA FEUILLE DE MATCH VOYAGE AVEC LE RÉSULTAT (20/12/2026). Le jeu vide sa table des changements au coup de sifflet final : pour
   savoir qui était sur la pelouse, le décor range le onze de départ des deux clubs dans le résultat du match (R._xi), au moment
   où le moteur le construit. Le jeu en ligne n'est pas touché : la ligne n'est ajoutée qu'ici. Si l'ancre disparaît un jour du
   jeu, verifieFeuille le dit (« feuille de match illisible ») au lieu de se taire. */
const ANCRE_XI = "const R={sh,sa,ev,aff,prolong,tab,faits:FAITS,gk:{h:gkH?gkH.uid:null,a:gkA?gkA.uid:null}};";
const scriptXI = script.split(ANCRE_XI).join(ANCRE_XI + " R._xi={};for(const c of [home,away]){const p=CHANGEMENTS[c.id];if(p)R._xi[c.id]=p.xi.map(j=>j.uid);}");
function appareil() { const ls = nouveauLS(); global.localStorage = ls; global.window.localStorage = ls; return new Function(scriptXI + epilogue)(); }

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
/* AUCUN VRAI JOUEUR EN DOUBLE (21/12/2026, v3.78). Un joueur venu du vivier (recrue joker, joueur libre de l'affaire flash,
   rapport du recruteur) n'existe qu'une fois dans le jeu. Le bug : l'affaire flash d'un joueur libre, annoncée la veille,
   faisait signer une seconde fois l'homme qu'on venait de prendre comme joker. Même nom, même âge, deux fiches. */
function verifieClones(moment) {
  const G = api.getG(), vus = new Map();
  for (const c of G.clubs.concat(G.autre || [])) for (const j of c.joueurs) { if (!j.reel || !j.lieu) continue;
    const k = j.nom + "|" + j.age + "|" + j.pos, d = vus.get(k);
    if (d && d.uid !== j.uid) note("clone", `${j.nom} (${j.age} ans, ex-${j.lieu}) existe en deux exemplaires : ${d.club} et ${c.id} (${moment})`);
    vus.set(k, { uid: j.uid, club: c.id }); }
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
  // invariants du foot (19/12/2026) : le premier est champion au palmarès et lui seul, et les coupes ont un vainqueur
  const rang = cl.findIndex(c => c.id === G.monClub) + 1, titre = (G.palmares || []).some(p => p.includes(G.saison) && /^Champion/.test(p));
  if (rang === 1 && !titre) note("fin de saison", `premier en ${G.saison}, mais aucun titre de champion au palmarès`);
  if (rang !== 1 && titre) note("fin de saison", `un titre de champion ${G.saison} au palmarès en finissant ${rang}e`);
  if (G.coupe && !G.coupe.vainqueur) note("fin de saison", `la coupe nationale ${G.saison} n'a pas de vainqueur`);
  if (G.euro && G.euro.compet && !G.euro.vainqueur && !G.euro.elimine) note("fin de saison", `la coupe d'Europe ${G.saison} n'a pas de vainqueur`);
}
const SALE = /\bundefined\b|\bNaN\b|\[object Object\]/;
function rendEcrans(liste) {
  for (const e of liste) {
    APP._h = ""; FICHE._h = ""; LISTEM._h = "";
    try { api[e](); }
    catch (err) { note("écran", `${e} plante : ${err.message}`, { pile: (err.stack || "").split("\n").slice(0, 6).join("\n") }); continue; }
    for (const [nom, n] of [["app", APP], ["fiche", FICHE], ["liste du marché", LISTEM]]) {
      const m = n._h.match(SALE);
      // (21/12/2026, v3.78) « N titulaires cuits : … » nomme autant d'hommes qu'il en compte (quatre au plus, puis « … »).
      // Le bug : le compte était celui des hommes cuits, la liste celle de tous les entamés du onze.
      { const tc = n._h.match(/(\d+) titulaires? (?:cuits?|entamés?)\s*: ([^<]*?)(…?)\.<\/p>/); // on lit jusqu'à la fin du paragraphe : un nom porte un point (« S. Falette »)
        if (tc) { const dits = +tc[1], cites = tc[2].split(", ").filter(Boolean).length;
          if (cites !== Math.min(4, dits) || (!!tc[3]) !== (dits > 4)) note("texte", `${e} : « ${tc[0].slice(0, 110)} » compte ${dits} et nomme ${cites}${tc[3] ? " et plus" : ""}`); } }
      // 23/12/2026 (v3.89) : le marché écrivait « D1 » et « D2 » sur la fiche et les lignes, quand le bandeau dit « L1 » depuis 2002-03
      if (e === "ecranMercato") { const d = /<b class="fort">D([12])<\/b>/.exec(n._h); // l'étiquette courte de l'époque peut être « D2 » (France d'avant 2002, Second Division anglaise) : on la compare à tagDiv
        if (d && api.tagDiv(+d[1]) !== "D" + d[1]) note("époque", `le marché écrit « D${d[1]} » quand l'étiquette de la division est « ${api.tagDiv(+d[1])} »`); }
      const z = n._h.match(PRIX_NUL); if (z) note("argent", `${e} affiche un prix à zéro : …${n._h.slice(Math.max(0, z.index - 80), z.index + 40).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")}…`);
      // v3.86 : l'article devant le nom du club, dans le texte tel qu'il est affiché
      { const x = n._h.replace(/<[^>]*>/g, " ").replace(/\s+/g, " "), a = ARTICLE_FAUX.exec(x); if (a) note("article", `${e} affiche : …${x.slice(Math.max(0, a.index - 60), a.index + 50)}…`); }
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
  gestesComplets();
}
/* ---- LES GESTES DU JOUEUR COMPLET (v3.51) ----
   Jusqu'en v3.50, le fantôme ne touchait ni au mercato, ni aux prêts, ni au staff, ni aux travaux, ni à la
   boutique : le bug « tous les joueurs à 0 » (v3.27) a vécu 14 jours sous son nez. Désormais il fait tout ce
   qu'un vrai joueur peut faire, et il vérifie l'ARGENT de chaque geste : ce qu'on achète coûte plus que zéro,
   ce qu'on vend rapporte plus que zéro, et la somme qui bouge est bien celle qui était annoncée.
   COUVERTURE compte combien de fois chaque geste a vraiment eu lieu : un geste jamais fait sur une longue nuit
   est signalé, pour qu'un nouveau trou ne passe plus inaperçu. */
const COUVERTURE = {};
const fait = (g) => { COUVERTURE[g] = (COUVERTURE[g] || 0) + 1; };
const moiC = () => api.clubById(api.getG().monClub);
const autresJoueurs = () => { const G = api.getG(); return G.clubs.filter(c => c.id !== G.monClub).flatMap(c => c.joueurs).filter(j => !j.pretIn && !j.pretOut && !j.legende); };
const argent = () => { const G = api.getG(); return { b: G.budget, t: G.tresorerie }; };
function prixSain(quoi, prix, detail) { if (!(prix > 0) || !nombre(prix)) { note("argent", `${quoi} à un prix impossible : ${prix} (${detail})`); return false; } return true; }
function bouge(quoi, avant, attenduB, attenduT) { // l'écart réel de budget et de trésorerie, contre l'écart annoncé
  const a = argent(), dB = Math.round(a.b - avant.b), dT = Math.round(a.t - avant.t);
  if (attenduB != null && dB !== Math.round(attenduB)) note("argent", `${quoi} : le budget transferts bouge de ${dB} au lieu de ${Math.round(attenduB)}`);
  if (attenduT != null && dT !== Math.round(attenduT)) note("argent", `${quoi} : la trésorerie bouge de ${dT} au lieu de ${Math.round(attenduT)}`);
}
const GESTES = {
  // le mercato : on lit TOUS les prix (c'est ce que voit le joueur), puis on signe parfois, avec ou sans prime
  acheter() {
    const G = api.getG(); if (!api.fenetreOuverte()) return;
    const autres = autresJoueurs();
    const faux = autres.filter(j => !(api.prixAchat(j) > 0) || api.prixAchat(j) < api.valeur(j));
    if (faux.length) note("argent", `mercato : des joueurs affichés à un prix impossible (ex. ${api.prixAchat(faux[0])})\n${faux.length} sur ${autres.length}, dont ${faux[0].nom}`);
    const j = PICK(autres); if (!j) return;
    const prix = api.prixAchat(j); if (!(prix > 0) || prix > G.budget) return;
    const prime = R() < 0.4 && G.tresorerie > 2e6 ? Math.round(prix * 0.05 / 1e5) * 1e5 : 0;
    const av = argent(); api.finaliseAchat(j, prix, prime);
    if (j.club !== G.monClub) return note("mercato", `${j.nom} acheté ${prix} mais toujours hors de mon club`);
    bouge(`achat de ${j.nom}`, av, -prix, prime ? -prime : null); fait("acheter");
  },
  // la vente éclair : on brade, l'argent doit rentrer
  vendre() {
    const moi = moiC(); if (moi.joueurs.length <= 18) return;
    const j = PICK(moi.joueurs.filter(x => !x.pretIn && !x.legende)); if (!j || api.refusDepart(moi, j)) return;
    const prix = Math.round(api.valeur(j) * 0.6 / 1e5) * 1e5; if (!prixSain("vente éclair de " + j.nom, prix, "60 % de sa valeur")) return;
    const av = argent(); api.venteEclair(j);
    if (moi.joueurs.includes(j)) return note("mercato", `vente éclair de ${j.nom} confirmée, mais il est toujours dans l'effectif`);
    if (!(argent().b > av.b) && !(argent().t > av.t)) note("argent", `vente éclair de ${j.nom} (${prix}) : pas un centime n'est rentré`);
    fait("vendre");
  },
  listerVente() { const j = PICK(moiC().joueurs.filter(x => !x.pretIn && !x.legende)); if (!j) return; api.listerVente(j); fait("listerVente"); },
  // les prêts : le tarif est payé ou encaissé, et le joueur rentre chez lui à la fin (vérifié dans verifiePrets)
  emprunter() {
    const G = api.getG(); const d = api.dureesPret(); if (!d.length) return;
    const j = PICK(autresJoueurs().filter(x => !api.refusEmprunt(x))); if (!j) return;
    const tarif = api.tarifPret(j); if (!prixSain("emprunt de " + j.nom, tarif, "tarif par journée")) return;
    api.empruntJoueur(j, PICK(d).d, tarif); if (j.club === G.monClub) fait("emprunter");
  },
  preter() {
    const G = api.getG(), moi = moiC(); const d = api.dureesPret(); if (!d.length || moi.joueurs.length <= 18) return;
    const j = PICK(moi.joueurs.filter(x => !x.pretIn && !x.pretOut && !x.legende && !api.refusDepart(moi, x))); if (!j) return;
    const tarif = api.tarifPret(j); if (!prixSain("prêt de " + j.nom, tarif, "tarif par journée")) return;
    api.preteJoueur(j, PICK(d).d, tarif); if (j.club !== G.monClub) fait("preter");
  },
  rappeler() { const p = (api.getG().prets || []).find(x => x.sens === "out"); if (!p) return; api.rappelPret(p.uid); fait("rappeler"); },
  // l'effectif
  titulariser() { const j = PICK(moiC().joueurs); if (j) { api.titulariser(j); fait("titulariser"); } },
  repos() { const j = PICK(moiC().joueurs); if (j) { api.mettreAuRepos(j); if (R() < 0.7) api.mettreAuRepos(j); fait("repos"); } },
  capitaine() { const j = PICK(moiC().joueurs); if (j) { api.nommerCapitaine(j); fait("capitaine"); } },
  // le staff : l'indemnité d'embauche sort bien de la caisse
  embaucher() {
    const G = api.getG(), poste = PICK(api.STAFF_POSTES); api.ouvreRecrutement(poste.id);
    const idx = Math.floor(R() * 3), av = argent(), avant = G.staff ? G.staff[poste.id] : null;
    api.embaucherCoach(idx);
    const apres = G.staff ? G.staff[poste.id] : null;
    if (apres && apres !== avant) { // un coach a vraiment signé : son indemnité doit être sortie de la caisse
      if (Math.round(av.t - G.tresorerie) > 0) fait("embaucher");
      else note("argent", `coach embauché au poste ${poste.id} sans rien payer`);
    }
    if (R() < 0.2) { api.remercierCoach(poste.id); fait("remercier"); }
  },
  // les travaux du stade et du centre : le coût annoncé sort de la trésorerie, pas un centime de plus ni de moins
  stade() {
    const G = api.getG(), c = moiC(); if (G.chantier) return;
    const p = PICK(api.STADE_PROJETS.filter(x => x.dispo(c))); if (!p) return;
    const cout = p.cout(c, p.niv(c)); if (!prixSain("chantier " + p.id, cout, "stade") || cout > G.tresorerie) return;
    const av = argent(); api.lanceProjet(p.id); if (!G.chantier) return;
    bouge("chantier " + p.id, av, 0, -cout); fait("stade");
  },
  centre() {
    const G = api.getG(), fams = Object.keys(api.CENTRE3D.FAM).concat(["chateau"]), fam = PICK(fams);
    if (api.motifCentre(fam)) return;
    const cout = api.coutCentre(fam); if (!prixSain("centre " + fam, cout, "travaux du centre") || cout > G.tresorerie) return;
    const av = argent(); api.lanceCentre(fam); if (!(G.campus && G.campus.chantier)) return;
    bouge("centre " + fam, av, 0, -cout); fait("centre");
  },
  monteeCentre() { const n = moiC().joueurs.length; api.monteeCentre(PICK(["G", "D", "M", "A"])); if (moiC().joueurs.length > n) fait("monteeCentre"); },
  // les finances : un transvasement ne crée ni ne détruit d'argent, à part les frais annoncés
  transvaser() {
    const G = api.getG(), sens = R() < 0.5 ? "caisse" : "mercato", src = sens === "caisse" ? G.budget : G.tresorerie;
    if (!(src > 1e6)) return; const m = Math.round(src * (0.1 + 0.3 * R()) / 1e5) * 1e5, av = argent();
    api.transvaser(sens, m);
    const perte = Math.round((av.b + av.t) - (G.budget + G.tresorerie));
    if (perte < 0 || perte > m * 0.5) note("argent", `transvasement de ${m} (${sens}) : ${perte} perdus en route`);
    fait("transvaser");
  },
  // les occasions de la semaine : recrue joker, affaire flash, équipementier
  joker() {
    const G = api.getG(); if (!G.rapport || !G.rapport.length) return; const k = Math.floor(R() * G.rapport.length), o = G.rapport[k];
    if (!o || !prixSain("joker " + (o.j && o.j.nom), o.prix, "rapport du recruteur") || o.prix > G.budget) return;
    const av = argent(); api.signeJoker(k, true); if (G.budget === av.b) return;
    bouge("joker " + o.j.nom, av, -o.prix, null); fait("joker");
  },
  flash() { const G = api.getG(); if (!G.flash) return; if (G.flash.prix != null && G.flash.kind !== "libre") prixSain("affaire flash", G.flash.prix, G.flash.kind); api.saisirFlash(true); fait("flash"); },
  equip() { const G = api.getG(); if (!G.offresEquip || !G.offresEquip.length) return; api.choisirEquip(Math.floor(R() * G.offresEquip.length), () => {}); fait("equip"); },
  // la boutique de points : chaque article et chaque légende coûte plus que zéro, et le solde baisse d'autant
  boutique() {
    for (const A of api.BOUTIQUE) prixSain("article " + A.art, api.prixArticle(A.art), "boutique");
    const A = PICK(api.BOUTIQUE.filter(a => !api.achatPossible(a.art))); if (!A) return;
    const s0 = api.soldePoints(); if (api.achete(A.art)) { if (api.soldePoints() !== s0 - api.prixArticle(A.art)) note("argent", `article ${A.art} : le solde passe de ${s0} à ${api.soldePoints()}`); fait("boutique"); }
  },
  legende() {
    const L = PICK(api.LEGENDES_BOUT), ver = R() < 0.5 ? "top" : "jeune", dur = PICK(["un", "trois", "toujours"]);
    if (api.achatLegPossible(L, ver, dur)) return; if (api.acheteLegende(L, ver, dur)) fait("legende");
  },
};
const POIDS = { acheter: 0.25, vendre: 0.04, listerVente: 0.05, emprunter: 0.05, preter: 0.04, rappeler: 0.03, titulariser: 0.15, repos: 0.08,
  capitaine: 0.02, embaucher: 0.03, stade: 0.04, centre: 0.04, monteeCentre: 0.03, transvaser: 0.04, joker: 0.3, flash: 0.3, equip: 1, boutique: 0.05, legende: 0.03 };
function gestesComplets() {
  for (const [g, p] of Object.entries(POIDS)) {
    if (R() > p) continue;
    try { GESTES[g](); }
    catch (err) { note("plantage", `geste ${g} : ${err.message}`, { pile: (err.stack || "").split("\n").slice(0, 6).join("\n") }); }
  }
  const G = api.getG(); if (FICHE) FICHE._h = ""; G.intro = null;
}
// un prêt ne fait pas disparaître de joueur : chaque prêt pointe vers un joueur qui existe, chez le bon club
function verifiePrets(moment) {
  const G = api.getG();
  for (const p of G.prets || []) {
    const j = api.byUid(p.uid);
    if (!j) { note("prêt", `un prêt (${p.sens}) pointe vers un joueur disparu (${moment})`); continue; }
    if (p.sens === "in" && j.club !== G.monClub) note("prêt", `${j.nom}, emprunté, n'est plus chez moi alors que le prêt court (${moment})`);
    if (p.sens === "out" && j.club === G.monClub) note("prêt", `${j.nom}, prêté, est revenu alors que le prêt court (${moment})`);
    if (!(p.tarif > 0)) note("argent", `prêt de ${j.nom} à un tarif de ${p.tarif} (${moment})`);
  }
}
// ce que le joueur VOIT au mercato : jamais un prix à zéro
const PRIX_NUL = /(ACHETER : |mPrix[^>]*>|Prix demandé : <b[^>]*>)0,0\b/;

/* UN SEUL PUBLIC PAR SOIR (v3.73, invariant du ratissage du 18/12/2026). Il protège un chiffre que le joueur lit à trois
   endroits : la phrase du coup d'envoi (« devant 16 038 spectateurs »), la feuille de match, et la ligne de billetterie
   des dépêches. Jusqu'en v3.72 la billetterie recomptait le public après le match (classement et forme déjà changés) :
   deux chiffres pour le même soir, sept matchs à domicile sur dix. Le public ne dépasse jamais non plus les places. */
const SPECT = /([\d\s\u00a0\u202f]+) spectateurs/;
function verifieAffluence(r) {
  if (!r || !r.res || !r.monMatch || !r.monMatch.ev) return;
  const G = api.getG(), e = r.res.find(x => x.mien); if (!e || e.h.id !== G.monClub) return;
  const l0 = r.monMatch.ev.find(x => x.m === 0 && SPECT.test(x.x || "")), nb = (G.news || []).find(x => /Billetterie/.test(x) && x.startsWith("J" + (api.numJ ? api.numJ(G.journee) : G.journee) + " "));
  if (!l0 || !nb) return;
  const dit = +SPECT.exec(l0.x)[1].replace(/\D/g, ""), caisse = +SPECT.exec(nb.slice(nb.indexOf(" : ")))[1].replace(/\D/g, "");
  if (dit !== caisse) note("affluence", `${FMTN(dit)} spectateurs annoncés au coup d'envoi, ${FMTN(caisse)} à la billetterie (J${G.journee}, ${e.h.id} reçoit ${e.a.id})`);
  if (dit > e.h.cap || caisse > e.h.cap) note("affluence", `${Math.max(dit, caisse)} spectateurs pour ${e.h.cap} places (J${G.journee}, ${e.h.id})`);
}
/* LE FIL DU MATCH SE TIENT (v3.73, même nuit). Deux choses qu'un joueur lisait de travers jusqu'en v3.72 :
   (1) un remplaçant marquait, passait ou prenait un carton AVANT la ligne qui annonce son entrée, à la même minute ;
   (2) la ligne de but « passe trop courte d'un défenseur de X » nommait le club du buteur au lieu de celui qui défend. */
function verifieFil(r) {
  if (!r || !r.res || !r.monMatch || !r.monMatch.ev) return;
  const G = api.getG(), ev = r.monMatch.ev, ou = `J${G.journee}`;
  if (!(ev[0] && ev[0].m === 0 && ev[0].t === "sys")) note("fil", `le fil ne commence pas par le coup d'envoi (${ou})`);
  const jaunes = {}, an = parseInt(G.saison, 10);
  // 23/12/2026 (v3.93, décision 19) : des phrases du direct disaient faux. « X croit ouvrir le score » quand le score est déjà ouvert,
  // et un jaune « au moment du changement » sans changement à cette minute.
  { let buts = 0; for (const l of ev) { const x = String(l.x || "");
      if (l.t !== "but" && /ouvrir le score|ouvre le score/.test(x) && buts > 0) note("fil", `« ${x.slice(0, 70)} » alors que le score est déjà ouvert (${ou}, ${l.m}e)`);
      if (l.c && /au moment du changement/.test(x) && !ev.some(y => y.ic === "sub" && Math.abs(y.m - l.m) <= 1)) note("fil", `un carton « au moment du changement » sans changement (${ou}, ${l.m}e) : ${x.slice(0, 60)}`);
      if (l.t === "but" && l.g) buts++; } }
  ev.forEach((l, i) => {
    if (l.ic === "sub" && l.uid) for (let k = i - 1; k >= 0 && ev[k].m === l.m; k--) { const x = ev[k];
      if ((x.g && (x.g.uid === l.uid || x.g.pasUid === l.uid)) || (x.c && x.c.uid === l.uid)) note("fil", `à la ${l.m}e, le remplaçant agit avant la ligne de son entrée : « ${String(x.x).slice(0, 70)}… » puis « ${String(l.x).slice(0, 70)} » (${ou})`); }
    if (l.c && l.c.uid && !l.c.rouge) { jaunes[l.c.uid] = (jaunes[l.c.uid] || 0) + 1; if (jaunes[l.c.uid] === 2) note("fil", `${l.c.nom} (${l.c.cote}) prend un deuxième jaune à la ${l.m}e et reste sur le terrain (${ou})`); }
    if (an >= 2000 && /années 90/.test(String(l.x))) note("fil", `une phrase des années 90 en ${G.saison} : « ${String(l.x).slice(0, 80)}… » (${ou})`);
    if (l.t === "but" && l.g) { const c = api.clubById(l.g.cote); if (c && String(l.x).includes("défenseur de " + c.nom)) note("fil", `la ligne de but nomme en défense le club du buteur : « ${String(l.x).slice(0, 90)}… » (${l.g.but}, ${l.g.cote}, ${ou})`); }
  });
}
const FMTN = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ");

/* LE CONTRE NE RACONTE PAS LE GARDIEN (v3.73, même nuit). La montée d'un contre nomme celui qui vole le ballon et celui qui le
   perd : jusqu'en v3.72 ils étaient tirés parmi les onze, gardien compris (« D. Subasic surgit » dans la défense d'en face).
   Soixante tirages par saison, avec un hasard à part pour ne pas décaler celui de la carrière. */
function verifieContre() {
  if (typeof api.monteeUn !== "function") return;
  const G = api.getG(), A = G.clubs[0], D = G.clubs[1], champ = [A, D].flatMap(c => c.joueurs.filter(j => j.pos !== "G").map(j => j.nom));
  const gk = [A, D].map(c => (api.onzeDe(c).find(j => j.pos === "G") || {}).nom).filter(n => n && !champ.includes(n));
  const sv = Math.random; Math.random = mulberry32(4242);
  try { for (let i = 0; i < 60; i++) { const t = String(api.monteeUn({ contre: true, but: "" }, [], A, D, 10)), g = gk.find(n => t.includes(n));
    if (g) { note("fil", `un contre raconte le gardien ${g} en joueur de champ : « ${t} »`); break; } } }
  catch (err) { note("plantage", `verifieContre : ${err.message}`); }
  Math.random = sv;
}
/* LES DÉCISIONS DU 18/12/2026 (v3.73), gardées ici : (1) personne ne « honore sa première sélection » s'il avait déjà le
   niveau de la sélection et 23 ans le jour où la carrière a commencé (Ibrahimović, Thiago Silva, Falcao) ; (2) un club ne
   joue plus dans un stade qu'il a quitté (Lille à Grimonprez-Jooris en 2013-14). Les deux jaunes sans rouge et la phrase
   des années 90 lue après 2000 sont dans verifieFil. */
const STADES_QUITTES = { LIL: [2004, "Grimonprez-Jooris"], GRE: [2008, "Lesdiguières"], LMN: [2011, "Léon-Bollée"], VAN: [2011, "Nungesser"], LEH: [2012, "Jules-Deschaseaux"], NIC: [2014, "Stade du Ray"] };
function verifieEpoque() {
  const G = api.getG(), an = parseInt(G.saison, 10), moi = api.clubById(G.monClub);
  // le stade : au premier jour de la carrière seulement. Le jeu pose le stade d'époque à la création de la partie et ne fait pas
  // déménager un club en cours de carrière (pareil dans tous les pays) : le contrôler plus tard serait une fausse alerte.
  if (!ctx.stadesVus) { ctx.stadesVus = true;
  for (const c of G.clubs.concat(G.autre || [])) { const q = STADES_QUITTES[c.id]; if (q && an >= q[0] && c.stade === q[1]) note("époque", `${c.nom} joue à ${c.stade} en ${G.saison}, un stade quitté en ${q[0]}`); } }
  // v3.77 : hors de France, une dépêche ne parle pas de « Division 1 » (le mot d'accueil d'un club de deuxième division anglais
  // ou italien disait « Cap sur la remontée en Division 1 » au lieu de « Premier League » ou « Serie A »)
  if (G.pays && G.pays !== "FR") for (const l of G.news || []) if (/Division [12]\b/.test(l)) { note("époque", `une dépêche parle de division française dans une carrière ${G.pays} : « ${String(l).slice(0, 90)} »`); break; }
  if (!ctx.anciens) ctx.anciens = new Set(moi.joueurs.filter(j => j.note >= 84 && j.age >= 23 && !j.selA).map(j => j.nom));
  for (const l of G.news || []) { const m = /^ÉQUIPE NATIONALE : (.+) honore sa première sélection/.exec(l); if (m && ctx.anciens.has(m[1])) { note("époque", `« première sélection » pour ${m[1]}, qui avait déjà le niveau et l'âge d'un international au début de la carrière (${G.saison})`); ctx.anciens.delete(m[1]); } }
}
/* LES INVARIANTS DU FOOT (passés ici le 19/12/2026). Ce sont les règles qu'un vrai championnat ne viole jamais. Le ratissage
   de nuit les a tenues trois nuits de suite (17, 18 et 19/12/2026) dans son script à part, sans une fausse alerte : elles
   tournent maintenant ici, à chaque journée de chaque carrière. Ce qu'elles protègent :
   - le classement : victoires + nuls + défaites = matchs joués, points = 3 victoires + nuls (hors retrait de points), autant
     de buts marqués que de buts encaissés dans la division, autant de victoires que de défaites, un match d'écart au plus ;
   - les matchs : le score du soir est celui qui entre au classement, les points suivent le score, les buteurs d'un club
     marquent autant que lui, le fil du direct compte les mêmes buts que le score et se lit dans l'ordre des minutes ;
   - les joueurs : un suspendu ou un blessé ne joue pas, la fiche d'un joueur dit le club où il est, onze hommes sur la
     feuille avec un seul gardien, personne en double, aucun indisponible ; note, valeur, salaire et absences restent sensés ;
   - l'argent : un absent vaut moins qu'en forme (v3.69), jamais moins de 40 %, et ne s'achète pas plus cher ; la trésorerie
     des Finances et le budget du mercato affichent les vrais chiffres ;
   - la fin de saison : le premier est champion au palmarès, les coupes ont un vainqueur, l'âge avance d'un an, les compteurs
     et le classement repartent de zéro, les derniers descendent, le champion de D2 monte, le calendrier est complet.
   Trois habitudes du jeu à ne pas prendre pour des bugs : le but d'un moment de match ou d'un match truqué s'ajoute après
   le fil ; un effectif décimé aligne ce qu'il a, gardien dans le champ compris ; un calendrier à dix-huit garde des dates vides. */
function photoFoot() {
  const G = api.getG(), P = { tab: {}, jo: [] };
  for (const c of G.clubs) { P.tab[c.id] = { bp: c.bp, bc: c.bc, pts: c.pts };
    for (const j of c.joueurs) P.jo.push({ j, c: c.id, buts: j.buts || 0, passes: j.passes || 0, matchs: j.matchs || 0, abs: (j.susp || 0) > 0 || (j.bless || 0) > 0 }); }
  P.news = new Set(G.news || []); P.presse = new Set(G.presse || []);
  return P;
}
function verifieFoot(P, r, k) {
  const G = api.getG(), ou = `J${G.journee}`;
  // le classement
  let sbp = 0, sbc = 0, sg = 0, sp = 0; const js = [];
  for (const c of G.clubs) {
    if (c.g + c.n + c.p !== c.j) note("classement", `${c.id} : ${c.g} victoires + ${c.n} nuls + ${c.p} défaites ne font pas ${c.j} matchs (${ou})`);
    if (c.pts !== 3 * c.g + c.n && !(c.penalite || c.retrait)) note("classement", `${c.id} : ${c.pts} points pour ${c.g} victoires et ${c.n} nuls (${ou})`);
    sbp += c.bp; sbc += c.bc; sg += c.g; sp += c.p; js.push(c.j);
  }
  if (sbp !== sbc) note("classement", `${sbp} buts marqués pour ${sbc} encaissés dans la division (${ou})`);
  if (sg !== sp) note("classement", `${sg} victoires pour ${sp} défaites dans la division (${ou})`);
  if (Math.max(...js) - Math.min(...js) > 1) note("classement", `plus d'un match d'écart entre deux clubs : ${Math.min(...js)} et ${Math.max(...js)} (${ou})`);
  const cl = api.classement();
  for (let i = 1; i < cl.length; i++) if (cl[i].pts > cl[i - 1].pts) { note("classement", `${cl[i].id} est classé derrière ${cl[i - 1].id} avec plus de points (${ou})`); break; }
  // les matchs
  if (r && r.res) for (const m of r.res) for (const [c, pour, contre] of [[m.h, m.sh, m.sa], [m.a, m.sa, m.sh]]) {
    const a = P.tab[c.id]; if (!a) continue;
    if (c.bp - a.bp !== pour || c.bc - a.bc !== contre) note("match", `${m.h.id} ${m.sh}-${m.sa} ${m.a.id}, mais ${c.id} prend +${c.bp - a.bp} et -${c.bc - a.bc} au classement (${ou})`);
    if (c.pts - a.pts !== (pour > contre ? 3 : pour === contre ? 1 : 0)) note("match", `${c.id} prend ${c.pts - a.pts} point(s) pour un ${pour}-${contre} (${ou})`);
    let db = P.jo.filter(x => x.c === c.id).reduce((t, x) => t + ((x.j.buts || 0) - x.buts), 0);
    // 23/12/2026 : un jeune appelé en renfort le soir même n'était pas sur la photo d'avant-match ; son but compte pour son club (fausse alerte MUL 3-2 GUE, F. Nguema)
    if (db !== pour) { P.uids = P.uids || new Set(P.jo.map(x => x.j.uid)); db += c.joueurs.filter(j => !P.uids.has(j.uid)).reduce((t, j) => t + (j.buts || 0), 0); }
    if (db !== pour) note("match", `${c.id} marque ${pour} but(s), ses joueurs en comptent ${db} (${m.h.id} ${m.sh}-${m.sa} ${m.a.id}, ${ou})`);
  }
  if (r && r.res && r.monMatch && r.monMatch.ev) { const mm = r.monMatch, e = r.res.find(x => x.mien);
    if (e) { const buts = mm.ev.filter(x => x.t === "but" && x.g), nh = buts.filter(b => b.g.cote === e.h.id).length, na = buts.filter(b => b.g.cote === e.a.id).length, dern = buts[buts.length - 1];
      if (!mm.moment && !mm._truque && (nh !== e.sh || na !== e.sa)) note("match", `${e.h.id} ${e.sh}-${e.sa} ${e.a.id}, mais le fil du direct compte ${nh}-${na} (${ou})`);
      if (dern && !mm.moment && (dern.g.sh !== e.sh || dern.g.sa !== e.sa)) note("match", `le dernier but du fil annonce ${dern.g.sh}-${dern.g.sa}, le score final est ${e.sh}-${e.sa} (${ou})`);
      for (let i = 1; i < mm.ev.length - 1; i++) if (mm.ev[i].m < mm.ev[i - 1].m) { note("fil", `le fil remonte le temps : la ${mm.ev[i - 1].m}e puis la ${mm.ev[i].m}e (${ou})`); break; } } }
  // les joueurs
  for (const x of P.jo) if (x.abs && (x.j.matchs || 0) > x.matchs) note("joueur", `${x.j.nom} (${x.c}) a joué alors qu'il était suspendu ou blessé (${ou})`);
  for (const c of G.clubs.concat(G.autre || [])) for (const j of c.joueurs) {
    if (j.club !== c.id) note("joueur", `la fiche de ${j.nom} dit ${j.club}, il est dans l'effectif de ${c.id} (${ou})`);
    // la note va de 20 à 99. Seule exception, voulue par le jeu (v1.78) : le coach de VOTRE club pousse un joueur jusqu'à six
    // points au-dessus de son potentiel. Une légende à 98 peut donc afficher 100 ou 101 (signalé à l'auteur le 19/12/2026).
    if (!(j.note >= 20 && j.note <= (c.id === G.monClub ? Math.max(99, (j.pot || 0) + 6) : 99))) note("joueur", `${j.nom} (${c.id}) a une note de ${j.note} (${ou})`);
    const v = api.valeur(j), sal = api.salaire(j);
    if (!(v > 0) || v > 2e9) note("argent", `${j.nom} (${c.id}) vaut ${v} (${ou})`);
    if (!(sal > 0) || sal > 5e6) note("argent", `${j.nom} (${c.id}) touche ${sal} (${ou})`);
    if (j.susp < 0 || j.bless < 0 || (j.susp || 0) > 40 || (j.bless || 0) > 60) note("joueur", `${j.nom} (${c.id}) : suspension ${j.susp}, blessure ${j.bless} (${ou})`);
    if ((j.matchs || 0) > G.journee + 1) note("joueur", `${j.nom} (${c.id}) a ${j.matchs} matchs à la journée ${G.journee}`);
    if ((j.susp || 0) > 0 || (j.bless || 0) > 0) { const sain = Object.assign({}, j, { susp: 0, bless: 0 }), vs = api.valeur(sain);
      if (!(v < vs) && vs > 2e5) note("argent", `${j.nom} (${c.id}), absent, vaut ${v} : autant qu'en forme (${vs}) (${ou})`);
      if (v < vs * 0.39) note("argent", `${j.nom} (${c.id}), absent, perd plus de 60 % de sa valeur : ${v} pour ${vs} (${ou})`);
      if (api.prixAchat(j) > api.prixAchat(sain)) note("argent", `${j.nom} (${c.id}) s'achète plus cher absent qu'en forme (${ou})`); }
  }
  for (const c of G.clubs) { const xi = api.onzeDe(c), g = xi.filter(j => j.pos === "G").length, libres = c.joueurs.filter(api.dispo);
    if (xi.length !== 11) note("joueur", `${c.id} aligne ${xi.length} joueurs (${ou})`);
    // un seul gardien, sauf effectif décimé : avec moins de dix joueurs de champ valides, le jeu bouche les trous avec ses gardiens
    if (g !== 1 && (g > 1 ? libres.filter(j => j.pos !== "G").length >= 10 : libres.some(j => j.pos === "G"))) note("joueur", `${c.id} aligne ${g} gardien(s) dans son onze (${ou})`);
    if (new Set(xi).size !== xi.length) note("joueur", `${c.id} aligne deux fois le même homme (${ou})`);
    if (xi.some(j => !api.dispo(j)) && libres.length >= 11) note("joueur", `${c.id} aligne un indisponible : ${xi.filter(j => !api.dispo(j)).map(j => j.nom).join(", ")} (${ou})`); }
  // l'argent à l'écran, une journée sur cinq
  if (k % 5 === 0) { const lit = (e, somme, quoi) => { APP._h = ""; try { api[e](); } catch (err) { return; } const t = APP._h.replace(/<[^>]*>/g, " ");
      if (t.length > 200 && ![0, 1, 2].some(d => t.includes(api.MM(somme, d)))) note("argent", `${e} n'affiche pas ${quoi} (${api.MM(somme, 1)}) (${ou})`); APP._h = ""; FICHE._h = ""; };
    lit("ecranFinances", G.tresorerie, "la vraie trésorerie"); lit("ecranMercato", G.budget, "le vrai budget"); }
}
/* LES TABLEAUX, LA PRESSE ET LES EFFECTIFS DE DÉPART (passés ici le 22/12/2026, après trois nuits vertes dans le script du
   ratissage : les contrôles du 19/12 tenus les 19, 20 et 21/12, ceux du 20/12 tenus les 20, 21 et 22/12). Ce que ça protège :
   - les buteurs et les passeurs : un club ne donne pas plus de passes décisives qu'il ne marque de buts, et qui a un but, une
     passe ou un titre d'homme du match à son compteur a joué au moins un match ;
   - l'écran du classement : chaque ligne affiche les vrais chiffres (joués, gagnés, nuls, perdus, buts, différence, points),
     et le tableau des buteurs ouvre sur le vrai meilleur total ;
   - la revue de presse : « X en tête avec N points » nomme le vrai premier et ses vrais points, et aucune dépêche ni aucun
     titre de presse ne sort avec « undefined », « NaN », « null » ou « [object Object] » ;
   - le départ d'une carrière : chaque club a au moins seize joueurs, deux gardiens, quatre défenseurs, quatre milieux et deux
     attaquants, tous entre 15 et 42 ans, avec un nom, et un stade qui a des places ;
   - la fin de saison : un club qui n'était pas relégable est encore en première division la saison d'après.
   Restent dans le script à part (claude/fantome-invariants.cjs) : « un homme du match par rencontre » (deux fausses alertes
   de mon script, il repart à une nuit), « pas deux joueurs du même nom dans un club » (deux joueurs inventés peuvent tomber
   sur le même nom, selon les dés), et tout ce qui sonne encore et attend une décision de l'auteur. */
function verifieTableaux(P, r, k) {
  const G = api.getG(), ou = `J${G.journee}`;
  if (r && r.res) {
    const dp = {}; for (const x of P.jo) dp[x.c] = (dp[x.c] || 0) + ((x.j.passes || 0) - x.passes);
    for (const m of r.res) for (const [c, pour] of [[m.h, m.sh], [m.a, m.sa]]) if ((dp[c.id] || 0) > pour) note("tableau", `${c.id} marque ${pour} but(s) et ses joueurs donnent ${dp[c.id]} passes décisives (${m.h.id} ${m.sh}-${m.sa} ${m.a.id}, ${ou})`);
    for (const c of G.clubs) for (const j of c.joueurs) if (((j.buts || 0) > 0 || (j.passes || 0) > 0 || (j.hdm || 0) > 0) && !((j.matchs || 0) > 0)) note("tableau", `${j.nom} (${c.id}) compte ${j.buts || 0} but(s), ${j.passes || 0} passe(s) et ${j.hdm || 0} titre(s) d'homme du match sans avoir joué un match (${ou})`);
  }
  // l'écran du classement, une journée sur cinq
  if (k % 5 === 0 && r && r.res) { APP._h = ""; try { api.ecranClassement(); } catch (e) { APP._h = ""; }
    const h = APP._h; APP._h = ""; FICHE._h = "";
    if (h) { const cl = api.classement(), lignes = h.split('<tr class="click').slice(1).map(x => x.split("</tr>")[0].replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]*>/g, "|").split("|").map(y => y.trim()).filter(Boolean));
      if (lignes.length !== cl.length) note("tableau", `l'écran du classement montre ${lignes.length} lignes pour ${cl.length} clubs (${ou})`);
      else cl.forEach((c, i) => { const d = c.bp - c.bc, vrai = [c.j, c.g, c.n, c.p, c.bp, c.bc, (d > 0 ? "+" : "") + d, c.pts].map(String), vu = lignes[i].slice(-8);
        if (vu.join(",") !== vrai.join(",")) note("tableau", `l'écran du classement affiche ${vu.join(" ")} pour ${c.id}, les vrais chiffres sont ${vrai.join(" ")} (${ou})`); });
      const top = G.clubs.reduce((m, c) => c.joueurs.reduce((n, j) => Math.max(n, j.buts || 0), m), 0), prem = /<b>(\d+)<\/b>/.exec((h.split("<h2>Buteurs</h2>")[1] || "").split("</table>")[0]);
      if (top > 0 && (!prem || +prem[1] !== top)) note("tableau", `le tableau des buteurs ouvre sur ${prem ? prem[1] : "rien"} but(s), le meilleur buteur en a ${top} (${ou})`); } }
  // ce que le joueur lit ce soir-là : dépêches et revue de presse
  const lus = (G.news || []).filter(x => !P.news.has(x)).concat((G.presse || []).filter(x => !P.presse.has(x))).map(x => String(x).replace(/<[^>]*>/g, ""));
  for (const x of lus) { const m = /^« .*(en tête avec|fauteuil de leader|rattrapera|mène la danse|d'en haut)/.exec(x) && /(\d+) points/.exec(x); // cinq tournures depuis la v3.87
    if (m) { const c0 = api.classement()[0]; if (!x.includes(c0.nom.replace(/^Le /, "")) || c0.pts !== +m[1]) note("phrase", `la presse écrit « ${x.slice(0, 70)} », le premier est ${c0.nom} avec ${c0.pts} points (${ou})`); }
    if (/undefined|NaN|\[object|\bnull\b/.test(x)) note("phrase", `une phrase cassée : « ${x.slice(0, 110)} » (${ou})`); }
}
/* v3.81 : sur l'accueil, la petite carte d'une carrière (« Vos autres carrières ») dit la division comme la grande. Elle écrivait
   « D1 » ou « D2 » pour tous les pays : Arsenal « Premier League » en tête de liste devenait « D1 » une ligne plus bas, la Juventus
   aussi. On dessine l'étagère avec la carrière en cours en deuxième position, et on y cherche le vrai nom de sa division. */
function verifieCartes() {
  const G = api.getG(); let h = "";
  try { const p = Object.assign({ id: "fantome", k: "fantome", nom: null, maj: 1 }, api.ficheDe(G)); h = api.panneauCarrieres([Object.assign({}, p, { id: "fantome0" }), p]); }
  catch (e) { note("accueil", `l'étagère des carrières plante : ${e.message}`); return; }
  const ligne = (h.split('class="carLigne"')[1] || "").replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]*>/g, " "), att = api.divCarte(api.ficheDe(G));
  if (!ligne) { note("accueil", "l'étagère des carrières ne montre pas la deuxième carrière"); return; }
  if (!ligne.includes(att)) note("accueil", `la petite carte d'une carrière ${G.pays || "FR"} ne dit pas « ${att} » : « ${ligne.replace(/\s+/g, " ").trim().slice(0, 90)} »`);
  if (/undefined|NaN|\[object|\bnull\b/.test(ligne)) note("accueil", `la petite carte d'une carrière est cassée : « ${ligne.replace(/\s+/g, " ").trim().slice(0, 90)} »`);
}
/* v3.85 : LES PHRASES QUI DISAIENT FAUX (décisions de l'auteur du 22/12/2026). Une finale se gagne (« Finale : QUALIFIÉ ! … à domicile »),
   aucune monnaie n'est nommée (« Zéro franc »), une grande gueule ne vante un carton que s'il a eu lieu cette saison et une coupe
   d'Europe que si son club la joue, et la première division française s'appelle Ligue 1 à partir de 2002-03. */
function verifieDits(P) {
  const G = api.getG(), ou = `J${G.journee}`, S = api.SAISONS[ctx.saison];
  const lus = (G.news || []).filter(x => !P.news.has(x)).concat(G.notifs || []).map(x => String(x).replace(/<[^>]*>/g, ""));
  for (const x of lus) {
    if (/Finale : (QUALIFIÉ|[^.]*à domicile)|Finale : .* élimine /.test(x)) note("phrase", `une finale racontée comme un tour : « ${x.slice(0, 90)} » (${ou})`);
    if (/zéro franc|\d francs?\b/i.test(x)) note("phrase", `une monnaie nommée : « ${x.slice(0, 90)} » (${ou})`); }
  const adv = G.declar && G.clubs.find(c => c.nom === G.declar.club);
  if (adv) { const m = /on leur en a passé (\S+)\./.exec(G.declar.txt);
    if (m) { let b = 0; for (const jour of G.histo || []) for (const r of jour) { if (r.h === adv.id && r.a === G.monClub) b = r.sh; else if (r.a === adv.id && r.h === G.monClub) b = r.sa; }
      if (["", "", "", "trois", "quatre", "cinq", "six", "sept"][b] !== m[1]) note("phrase", `${adv.nom} dit en avoir passé ${m[1]}, le dernier duel en a vu ${b} (${ou})`); }
    if (/Coupe d'Europe/.test(G.declar.txt) && ctx.saisonJouee === 1 && ctx.mode === "classique") { const E = [].concat(S.euroC1 || [], S.euroC2 || [], S.euroC3 || []).map(x => Array.isArray(x) ? x[0] : x);
      if (!E.includes(adv.id) && !(G.euro && (G.euro.vivants || []).includes(adv.id))) note("phrase", `${adv.nom} parle de sa Coupe d'Europe sans la jouer (${ou})`); } }
  if ((G.pays || "FR") === "FR") { const an = parseInt(G.saison, 10); if (api.libDiv(1, an) !== (an >= 2002 ? "Ligue 1" : "Division 1")) note("époque", `la première division s'appelle « ${api.libDiv(1, an)} » en ${G.saison}`); }
}
/* v3.86 : LE MÉNAGE (décisions 10, 11, 14 et 17 de l'auteur, 22/12/2026). L'article suit le nom du club, on ne dit pas « 1ᵉ place »
   ni « Ligue des Champions » avant 1992 ; la phrase de la saison parle de votre club ; un seul gardien par onze, aucun gardien
   boucher, aucune note au-dessus de 99 ; un cola de région ne sort pas de sa région ; la carte d'une carrière dit le vrai nombre
   de journées ; le prénom du recruteur est celui qu'on affiche. */
const ARTICLE_FAUX = /(^|[^\p{L}])(de|à|De|À) (Le (Havre|Mans)|Girondins|(SM|SC|FC|RC|LB|CS|AS|AJ|OGC|AC|US) \p{Lu}|Stade \p{Lu}|Olympique|Juventus|Inter\b)|(^|[^\p{L}])[Dd]e Arsenal/u;
const COLAS = { "Breizh Cola": ["REN", "GUI", "LOR", "BRE", "BRI", "VNS"], "Corsica Cola": ["BAS", "CAB", "ACA", "GFC"], "Elsass Cola": ["STR", "MUL"] };
function verifieMenage(P, r) {
  const G = api.getG(), ou = `J${G.journee}`, an = parseInt(G.saison, 10);
  const lus = (G.news || []).filter(x => !P.news.has(x)).concat(G.notifs || [], G.presse || [], r && r.monMatch && r.monMatch.ev ? r.monMatch.ev.map(l => l.x || "") : []).map(x => (api.accorde || String)(String(x).replace(/<[^>]*>/g, ""))); // tout passe par esc() à l'écran, qui accorde
  for (const x of lus) {
    if (ARTICLE_FAUX.test(x)) note("article", `« ${ARTICLE_FAUX.exec(x)[0].trim()} » : « ${x.slice(0, 90)} » (${ou})`);
    if (/\b1ᵉ(?!ʳ)/.test(x)) note("phrase", `« 1ᵉ » : « ${x.slice(0, 90)} » (${ou})`);
    if (an < 1992 && /Ligue des Champions/i.test(x)) note("époque", `la Ligue des Champions en ${G.saison} : « ${x.slice(0, 90)} »`);
    if (/▲ \+0 /.test(x)) note("phrase", `une hausse de zéro : « ${x.slice(0, 90)} » (${ou})`); }
  const ph = G.alm && G.alm.phrase && String(G.alm.phrase.t), moi = api.clubById(G.monClub);
  if (ph && !ph.includes(moi.nom.replace(/^Le /, "")) && ((G.presseAil || []).includes(ph) || /^« (Correction|Sensation|Exploit) |en tête avec|buteur que toute/.test(ph))) { const o = G.clubs.find(c => c.id !== G.monClub && ph.includes(c.nom)); if (o) note("phrase", `« Ce qu'on disait de vous » parle de ${o.nom} : « ${ph.slice(0, 90)} »`); }
  const res = r && r.res ? r.res : (G.histo || []).slice(-1)[0] || [];
  for (const m of res.concat(r && r.monMatch ? [r.monMatch] : [])) for (const id of Object.keys(m._xi || {})) { const c = api.clubById(id); if (!c) continue;
    const g = m._xi[id].map(u => c.joueurs.find(j => j.uid === u)).filter(j => j && j.pos === "G"); if (g.length > 1) note("feuille", `${c.nom} aligne ${g.length} gardiens (${ou})`); }
  for (const c of G.clubs) for (const j of c.joueurs) { if (j.note > 99) note("chiffre", `${j.nom} (${c.nom}) est noté ${j.note} sur 100 (${ou})`);
    if (j.pos === "G" && j.agress > 7) note("caractère", `${j.nom}, gardien de ${c.nom}, est un « boucher notoire »`); }
  for (const o of (G.offresSponsor || []).concat(G.sponsor ? [G.sponsor] : [])) if (COLAS[o.nom] && !COLAS[o.nom].includes(G.monClub)) note("sponsor", `${o.nom} s'affiche à ${moi.nom}`);
  const f = api.ficheDe(G), vrai = 2 * (G.clubs.length - 1);
  if (f.tot !== vrai || f.journee > vrai) note("calendrier", `la carte dit J${f.journee}/${f.tot || 38} dans une division qui joue ${vrai} journées`);
}
function verifiePrenoms() {
  if (!api.VIVIERS_TOUS || !api.nomLong) { note("données", "listes du recruteur illisibles"); return; }
  const tous = L => Array.isArray(L) ? (typeof L[0] === "string" ? [L] : [].concat(...L.map(tous))) : L && typeof L === "object" ? [].concat(...Object.values(L).map(tous)) : [];
  const ko = new Set(); for (const e of tous(api.VIVIERS_TOUS)) if (e[7] && /^\p{Lu}\.[ -]/u.test(e[0]) && !api.nomLong(e[0]).startsWith(e[7] + " ")) ko.add(`${e[0]} s'affiche « ${api.nomLong(e[0])} », le recruteur dit ${e[7]}`);
  for (const x of ko) note("prénom", x);
}
/* v3.85 : un vrai joueur prend un an d'une saison de départ à la suivante. 293 hommes de 1996-97 avaient un an de retard. On tolère
   quelques homonymes et dates incertaines (moins de 3 % d'une saison), pas une table entière décalée. Une fois par nuit, sur les données. */
function verifieAges() {
  const lit = S => { const m = new Map(); for (const T of [S.starsD1, S.starsD2]) for (const c of Object.keys(T || {})) for (const e of T[c]) m.set(c + "|" + e[0] + "|" + e[1], e[2]); return m; };
  for (const k of Object.keys(api.SAISONS)) { const S = api.SAISONS[k], av = Object.keys(api.SAISONS).find(q => api.SAISONS[q].an === S.an - 1 && (api.SAISONS[q].pays || "FR") === (S.pays || "FR")); if (!av) continue;
    const A = lit(api.SAISONS[av]), B = lit(S); let n = 0, ko = []; for (const [c, age] of B) if (A.has(c)) { n++; if (age !== A.get(c) + 1) ko.push(c); }
    if (n > 30 && ko.length > n * 0.03) note("données", `${ko.length} joueurs sur ${n} n'ont pas pris un an entre ${av} et ${k} : ${ko.slice(0, 3).join(", ")}`); }
}
function verifieDepart() {
  if (!verifieDepart.ages) { verifieDepart.ages = true; verifieAges(); verifiePrenoms(); }
  if (ctx.departVu) return; ctx.departVu = true; verifieCartes();
  const G = api.getG();
  for (const c of G.clubs.concat(G.autre || [])) { const nb = (p) => c.joueurs.filter(j => j.pos === p).length;
    if (c.joueurs.length < 16) note("départ", `${c.nom} commence ${G.saison} avec ${c.joueurs.length} joueurs`);
    if (nb("G") < 2) note("départ", `${c.nom} commence ${G.saison} avec ${nb("G")} gardien(s)`);
    for (const [p, min, nom] of [["D", 4, "défenseur"], ["M", 4, "milieu"], ["A", 2, "attaquant"]]) if (nb(p) < min) note("départ", `${c.nom} commence ${G.saison} avec ${nb(p)} ${nom}(s)`);
    for (const j of c.joueurs) { if (!(j.age >= 15 && j.age <= 42)) note("départ", `${j.nom} (${c.nom}) a ${j.age} ans au départ de ${G.saison}`);
      if (!j.nom || /undefined|null|NaN/.test(j.nom)) note("départ", `un joueur de ${c.nom} s'appelle « ${j.nom} » au départ de ${G.saison}`); }
    if (!(c.cap > 0) || !c.nom) note("départ", `le club ${c.id} n'a pas de nom ou pas de stade au départ de ${G.saison} (${c.nom}, ${c.cap} places)`); }
}
/* La fin de saison : la photo se prend avant l'intersaison, la vérification après. */
function photoSaison() {
  const G = api.getG(), cl = api.classement(), ages = new Map();
  for (const c of G.clubs.concat(G.autre || [])) for (const j of c.joueurs) ages.set(j.uid, j.age);
  return { ages, div: G.div, saison: G.saison, an: api.anneeJeu(), premier: cl[0].id, derniers: G.div === 1 ? cl.slice(-api.echangesSaison().desc).map(c => c.id) : [], moi: G.monClub,
    saufs: G.div === 1 ? cl.slice(0, cl.length - api.echangesSaison().desc).map(c => c.id) : [] }; // saufs : ceux qui ne sont pas relégables (22/12/2026)
}
function verifieIntersaison(A, classique) {
  const G = api.getG();
  for (const c of G.clubs.concat(G.autre || [])) for (const j of c.joueurs) { const a = A.ages.get(j.uid);
    // l'âge : en carrière classique seulement. L'été d'un entraîneur recharge les vrais effectifs de la saison suivante, et un
    // joueur inventé peut y porter le nom d'un vrai (C. Fleming à Middlesbrough, 28 ans en 1990-91, 23 ans en 1991-92).
    if (classique && a != null && j.age !== a + 1) note("intersaison", `${j.nom} (${c.id}) passe de ${a} à ${j.age} ans d'une saison à l'autre`);
    if ((j.buts || 0) !== 0 || (j.matchs || 0) !== 0) note("intersaison", `${j.nom} (${c.id}) commence la saison avec ${j.buts} but(s) et ${j.matchs} match(s)`); }
  for (const c of G.clubs) if (c.j || c.pts || c.bp || c.bc || c.g || c.n || c.p) note("intersaison", `${c.id} commence la saison ${G.saison} avec un classement entamé`);
  if (api.anneeJeu() !== A.an + 1) note("intersaison", `après ${A.saison} vient ${G.saison}`);
  if (new Set(G.clubs.map(c => c.id)).size !== G.clubs.length || G.clubs.some(c => (G.autre || []).some(x => x.id === c.id))) note("intersaison", `un club est deux fois au plateau de ${G.saison}`);
  const att = 2 * (G.clubs.length - 1), paires = new Set();
  if (G.calendrier.filter(d => d.length).length !== att) note("intersaison", `${G.calendrier.filter(d => d.length).length} journées au calendrier pour ${G.clubs.length} clubs (${G.saison})`);
  for (const d of G.calendrier) { const vusJ = new Set(); for (const [h, a] of d) {
    if (vusJ.has(h) || vusJ.has(a)) note("intersaison", `un club joue deux fois dans la même journée (${h}/${a}, ${G.saison})`); vusJ.add(h); vusJ.add(a);
    if (paires.has(h + ">" + a)) note("intersaison", `${h} reçoit ${a} deux fois (${G.saison})`); paires.add(h + ">" + a); } }
  if (!classique) return; // un entraîneur change de club l'été : la montée et la descente se lisent dans la carrière classique
  const d1 = (G.div === 1 ? G.clubs : (G.autre || [])).map(c => c.id);
  if (A.div === 1) { for (const id of A.derniers) if (d1.includes(id)) note("intersaison", `${id}, relégable en ${A.saison}, est encore en première division en ${G.saison}`);
    if (!d1.includes(A.premier)) note("intersaison", `${A.premier}, champion ${A.saison}, n'est plus en première division`);
    for (const id of A.saufs || []) if (!d1.includes(id)) note("intersaison", `${id}, qui n'était pas relégable en ${A.saison}, n'est plus en première division en ${G.saison}`); }
  else if (!d1.includes(A.premier)) note("intersaison", `${A.premier}, champion de deuxième division en ${A.saison}, ne monte pas`);
}
/* QUI EST SUR LA PELOUSE (passé ici le 20/12/2026, après trois nuits vertes dans le script du ratissage : 18, 19 et 20/12).
   On relit le fil du match avec la feuille : onze de départ, changements, expulsions. Ce que ça protège : le buteur et le
   passeur sont sur le terrain au moment du but, le passeur n'est pas le buteur, celui qui sort y était et celui qui entre n'y
   était pas, l'averti et l'expulsé y étaient, jamais plus de onze par équipe, l'homme du match a joué, et un expulsé est
   suspendu ensuite. C'est en écrivant ces contrôles que deux bugs de la v3.72 sont sortis (le remplaçant qui marque avant
   d'entrer, la ligne de but qui nomme le mauvais club). */
function verifieFeuille(r) {
  if (!r || !r.res || !r.monMatch || !r.monMatch.ev) return;
  const G = api.getG(), mm = r.monMatch, e = r.res.find(x => x.mien), ou = `J${G.journee}`; if (!e) return;
  const XI = mm._xi || {};
  if (!XI[e.h.id] || !XI[e.a.id]) { note("feuille", `feuille de match illisible : le décor ne trouve plus le onze de départ (${ou})`); return; }
  const terrain = {}, joue = new Set(), rouges = [];
  for (const c of [e.h, e.a]) { terrain[c.id] = new Set(XI[c.id]); XI[c.id].forEach(u => joue.add(u)); }
  for (const l of mm.ev) {
    if (l.ic === "sub" && terrain[l.cote]) {
      if (!terrain[l.cote].has(l.out)) note("feuille", `le remplacé n'était pas sur le terrain : « ${String(l.x).slice(0, 80)} » (${ou})`);
      terrain[l.cote].delete(l.out);
      if (terrain[l.cote].has(l.uid)) note("feuille", `le remplaçant était déjà sur le terrain : « ${String(l.x).slice(0, 80)} » (${ou})`);
      terrain[l.cote].add(l.uid); joue.add(l.uid); }
    if (l.c && l.c.rouge && l.c.uid && terrain[l.c.cote]) { if (!terrain[l.c.cote].has(l.c.uid) && !l.c.gardien) note("feuille", `${l.c.nom} (${l.c.cote}) est expulsé à la ${l.m}e sans être sur le terrain (${ou})`); terrain[l.c.cote].delete(l.c.uid); rouges.push(l.c); }
    if (l.c && !l.c.rouge && l.c.uid && terrain[l.c.cote] && !terrain[l.c.cote].has(l.c.uid)) note("feuille", `${l.c.nom} (${l.c.cote}) est averti à la ${l.m}e sans être sur le terrain (${ou})`);
    if (l.t === "but" && l.g && terrain[l.g.cote]) {
      if (l.g.uid && !terrain[l.g.cote].has(l.g.uid)) note("feuille", `${l.g.but} (${l.g.cote}) marque à la ${l.m}e sans être sur le terrain${joue.has(l.g.uid) ? ", il était déjà sorti" : ", il n'est pas sur la feuille"} (${ou})`);
      if (l.g.pas && (l.g.pasUid === l.g.uid || l.g.pas === l.g.but)) note("feuille", `${l.g.but} se fait la passe à lui-même à la ${l.m}e (${ou})`);
      if (l.g.pas && l.g.pasUid && !terrain[l.g.cote].has(l.g.pasUid)) note("feuille", `${l.g.pas} (${l.g.cote}) donne une passe décisive à la ${l.m}e sans être sur le terrain (${ou})`); }
  }
  for (const c of [e.h, e.a]) if (terrain[c.id].size > 11) note("feuille", `${c.id} finit le match à ${terrain[c.id].size} sur le terrain (${ou})`);
  if (G.hdm && G.hdm.uid != null && !joue.has(G.hdm.uid)) note("feuille", `l'homme du match, ${G.hdm.nom}, n'a pas joué le match (${ou})`);
  for (const c of rouges) { const j = api.byUid(c.uid); if (j && !(j.susp > 0)) note("feuille", `${c.nom} (${c.cote}) est expulsé et n'est pas suspendu ensuite (${ou})`); }
}
/* v3.77 : un record n'en est pas un après un seul match. Le premier record d'une carrière se pose en silence (c'est la règle du
   jeu), mais le soir du premier match, quand deux de vos joueurs marquaient, le plus jeune « battait » l'autre et le débrief
   criait « RECORD DEPUIS VOTRE ARRIVÉE : plus jeune buteur ». On ne veut aucun record crié tant qu'un seul match a été joué.
   (« HISTOIRE DU CLUB » reste permis : celui-là se compare au vrai record du club, pas à votre premier match.) */
function verifieRecords() {
  const G = api.getG(); if (ctx.saisonJouee !== 1 || G.journee !== 1) return;
  const l = (G.notifs || []).find(x => /RECORD DEPUIS VOTRE ARRIVÉE/.test(x));
  if (l) note("phrase", `un record crié après un seul match : « ${String(l).slice(0, 110)} »`);
}
function joueSaison() {
  verifieContre(); verifieEpoque(); verifieDepart();
  const G0 = api.getG(), max = (G0.calendrier ? G0.calendrier.length : 38) + 6;
  for (let k = 0; k < max && !api.getG().finie && !api.getG().vire; k++) {
    const G = api.getG(); ctx.journee = G.journee + 1;
    gestesDeLaSemaine();
    const avant = G.journee;
    { const P = photoFoot(), r = api.jouerJournee(); verifieAffluence(r); verifieFil(r); verifieEpoque(); verifieFoot(P, r, k); verifieTableaux(P, r, k); verifieDits(P); verifieMenage(P, r); verifieRecords(); verifieFeuille(r); }
    if (api.getG().journee === avant && !api.getG().finie && !api.getG().vire) { note("calendrier", `la journée ${avant + 1} ne passe pas`); return false; }
    if (R() < 0.12) rendEcrans([PICK(ECRANS)]);
    if (k % 6 === 5) { verifieEtat("journée " + ctx.journee); verifiePrets("journée " + ctx.journee); verifieClones("journée " + ctx.journee); }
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
  if (R() < 0.35) api.prog().defis = api.DEFIS.concat(api.DEFIS_CLUB).map((d, t) => ({ id: d.id, t })); // un joueur qui a déjà réussi ses défis : il a des points à dépenser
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
      const AV = photoSaison(); api.preparerEte(); const E = api.getG().ete;
      rendEcrans(["ecranEte"]);
      if (!E || E.fin || !E.offres || !E.offres.length) { ctx.fin = E && E.fin ? "dernière saison du jeu" : "plus d'offre"; return; }
      api.basculeSaison(PICK(E.offres)); verifieIntersaison(AV, false);
    } else {
      if (G.vire) { ctx.fin = "renvoyé (" + G.vire + ")"; return; }
      const AV = photoSaison(); api.intersaison(); verifieIntersaison(AV, true);
    }
    verifieEtat("intersaison");
  }
}

/* AUCUN TIRET LONG DANS LES TEXTES DES SAISONS (v3.77, nuit du 19/12/2026). La règle du jeu interdit le tiret long dans tout
   ce qu'un joueur lit. Deux présentations de saison en portaient encore (2001-02 et 2003-04), à l'écran du choix du club. */
function verifieTextes() {
  const S = appareil().SAISONS;
  { // 23/12/2026 (v3.93, décision 19) : « un jeune du centre de formation » n'est ni un titulaire de 25 ans, ni un prêté ; Paris-Marseille n'est pas un derby
    const a0 = appareil(), inc = (a0.INCIDENTS || []).find(x => x.id === "jeune"); ctx = { n: 0, saison: "-", mode: "textes", club: "-", saisonJouee: 0 };
    if (!inc || inc.test({ age: 25, titu: true }) || inc.test({ age: 19, titu: true }) || !inc.test({ age: 19, titu: false })) note("texte", "l'incident « un jeune du centre de formation » peut tomber sur un titulaire ou un joueur de plus de 21 ans");
    if (typeof a0.motDerby !== "function" || a0.motDerby("PSG", "OM") !== "Classique" || a0.motDerby("OM", "PSG") !== "Classique" || a0.motDerby("LYO", "STE") !== "derby") note("texte", "Paris-Marseille est encore appelé « derby »"); }
  for (const k of Object.keys(S)) for (const ch of ["sous", "nom", "titre"]) if (typeof S[k][ch] === "string" && S[k][ch].includes("\u2014")) {
    const i = S[k][ch].indexOf("\u2014"); ctx = { n: 0, saison: k, mode: "textes", club: "-", saisonJouee: 0 };
    note("texte", `un tiret long dans la présentation de la saison ${k} : « …${S[k][ch].slice(Math.max(0, i - 40), i + 30)}… »`); }
}

/* ---- la nuit ---- */
const t0 = Date.now(), parcours = [];
let nb = NB_CARRIERES;
if (TOUTES) nb = Object.keys(appareil().SAISONS).length;
console.log(`LE JOUEUR FANTÔME · graine ${GRAINE} · ${TOUTES ? "toutes les saisons" : NB_CARRIERES + " carrières"} · ${NB_SAISONS} saisons chacune`);
verifieTextes();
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
console.log("couverture des gestes : " + Object.keys(POIDS).map(g => `${g} ${COUVERTURE[g] || 0}`).join(" · "));
rapport.couverture = COUVERTURE;
if (nb >= 40) for (const g of Object.keys(POIDS)) if (!COUVERTURE[g]) note("couverture", `le geste « ${g} » n'a jamais eu lieu en ${nb} carrières : le fantôme ne le teste plus`);
if (SORTIE_JSON) fs.writeFileSync(SORTIE_JSON, JSON.stringify(Object.assign(rapport, { anomalies: anomalies.map(({ cle, ...a }) => a) }), null, 1));
if (!anomalies.length) console.log("TOUT EST VERT");
else {
  console.log(`\n✗ ${anomalies.length} ANOMALIE(S)`);
  for (const a of anomalies) console.log(`- [${a.type}] ${a.detail.split("\n")[0]}  (×${a.fois} · ${a.saison} ${a.mode} ${a.club} · saison ${a.saisonJouee} J${a.journee || 0})\n    rejouer : ${a.rejouer}` + (a.pile ? "\n    " + a.pile.split("\n").slice(1, 4).join("\n    ") : ""));
}
global.setTimeout = vraiSetTimeout;
process.exit(anomalies.length ? 1 : 0);
