/* Harnais de validation — LE CADRE DES PAYS (ANG-A, v1.80)
   Première étape du lot structure qui précède l'Angleterre. Aucune saison étrangère n'est encore ajoutée :
   ce qui se vérifie ici, c'est que le cadre existe, qu'il dit vrai, et SURTOUT qu'il ne change pas d'un
   octet ce qu'une partie française affichait avant lui.
   A) la table PAYS se tient : chaque pays décrit, aucun trou, aucun taux absurde
   B) les libellés de divisions suivent le pays ET l'année, et la France ne bouge jamais
   C) le champ `pays` de SAISONS, et la convention de clé (nue en France, préfixée ailleurs)
   D) les montants : plus de devise (v2.73), « M » et la même échelle dans tous les pays
   E) le pays REGARDÉ n'est pas le pays joué : l'accueil, la carrière, et la vieille sauvegarde
   F) et tout cela arrive jusqu'à l'écran : sélecteur groupé, bandeaux, onglet de coupe
   G) rien d'un libellé ne peut ouvrir une balise
   Usage : node harness-pays.cjs                                                                        */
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
/* un vrai petit nœud pour #app : il retient la page que le jeu lui écrit, seul moyen de lire l'écran
   d'accueil et le bandeau en jeu tels qu'un joueur les voit */
const APP = { _h: "", querySelector: () => null, querySelectorAll: () => [] };
Object.defineProperty(APP, "innerHTML", { get() { return APP._h; }, set(v) { APP._h = String(v); } });
const generic = makeStub();
global.document = new Proxy(function () {}, {
  get(_t, p) { if (p === "getElementById") return id => (id === "app" ? APP : generic); if (p === Symbol.toPrimitive) return () => ""; return generic; },
  set() { return true; }, apply() { return generic; }, has() { return true; }, construct() { return generic; },
});
global.window = { __TEST__: true, addEventListener() {}, removeEventListener() {}, localStorage: ls, location: { href: "" }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
global.localStorage = ls; global.navigator = { userAgent: "harness" };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.getComputedStyle = () => makeStub();
global.requestAnimationFrame = (cb) => setTimeout(cb, 0); global.cancelAnimationFrame = (id) => clearTimeout(id);

const api = new Function(script + "\n;return {PAYS,voitPays,paysVu,anVu,paysDeSaison,libDiv,tagDiv,libCoupeNat," +
  "libCoupeLigue,libChampion,adjPays,libEcran,MM,MMv,MMC,MMn,UU,FMT,MF_C,PALIERS_D2,SAISONS,SAISON_DEFAUT," +
  "nouvellePartie,ecranAccueil,chrome,migre,esc,anneeJeu,divCarte,EN_TEST:true," +
  "getG:function(){return G;},setG:function(x){G=x;},setAccueil:function(k){SAISON_ACCUEIL=k;}};")();
const { PAYS, SAISONS, voitPays, libDiv, tagDiv, MM, MMv, MMC, MMn, UU, FMT, MF_C } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const cles = Object.keys(SAISONS);

/* ===== A) la table PAYS se tient ===== */
console.log("A) La table PAYS : un pays décrit, pas un pays esquissé");
{
  const codes = Object.keys(PAYS);
  ok(codes.length >= 2 && codes.includes("FR") && codes.includes("ANG"),
    `la table connaît ${codes.length} pays, dont la France et l'Angleterre : ${codes.join(", ")}`);
  const champs = ["code", "nom", "adj", "drapeau", "coupe", "coupeLigue", "champion", "millions", "monNom"]  // `unite` est vide depuis la v2.73 : plus de devise;
  const trous = [];
  for (const c of codes) {
    for (const f of champs) if (!PAYS[c][f] || !String(PAYS[c][f]).trim()) trous.push(c + "." + f);
    for (const f of ["div1", "div2", "tag1", "tag2"]) if (typeof PAYS[c][f] !== "function") trous.push(c + "." + f);
  }
  ok(trous.length === 0, `aucun champ vide ni manquant sur aucun pays${trous.length ? " — " + trous.join(", ") : ""}`);
  const codeFaux = codes.filter(c => PAYS[c].code !== c);
  ok(codeFaux.length === 0, `chaque entrée porte son propre code${codeFaux.length ? " — " + codeFaux.join(", ") : ""}`);
  // la lire (ITA, v2.68) vaut bien moins qu'un franc : un taux plausible va d'un huitième (la livre) à mille
  const tauxFaux = codes.filter(c => !(PAYS[c].taux > 0 && PAYS[c].taux <= 1000));
  ok(tauxFaux.length === 0, `tous les taux d'affichage sont plausibles${tauxFaux.length ? " — " + tauxFaux.join(", ") : ""}`);
  ok(PAYS.FR.taux === 1, "la France est la référence : son taux vaut exactement 1, donc elle ne convertit rien");
  // deux pays ne peuvent pas porter la même coupe nationale, sinon le libellé ne distingue plus rien
  const coupes = new Set(codes.map(c => PAYS[c].coupe));
  ok(coupes.size === codes.length, "chaque pays a sa propre coupe nationale, aucune en double");
}

/* ===== B) les libellés de divisions ===== */
console.log("B) Les divisions se nomment par pays ET par année");
{
  // La France ne bouge pas : la D1 devient la Ligue 1 en 2002 dans les sous-titres, jamais dans le moteur.
  voitPays("FR", 1995, false);
  const ansFR = [1990, 1995, 1999, 2002, 2005, 2009];
  const toutDiv1 = ansFR.map(a => libDiv(1, a)), toutDiv2 = ansFR.map(a => libDiv(2, a));
  ok(ansFR.every((a, i) => toutDiv1[i] === (a >= 2002 ? "Ligue 1" : "Division 1")), `v3.85 (décision du 22/12/2026) : en France, l'élite est la « Division 1 » jusqu'en 2001-02, la « Ligue 1 » ensuite (${new Set(toutDiv1).size} libellé)`);
  ok(ansFR.every((a, i) => toutDiv2[i] === (a >= 2002 ? "Ligue 2" : "Division 2")), `et l'antichambre suit : « Division 2 », puis « Ligue 2 » (${new Set(toutDiv2).size} libellé)`);
  ok(ansFR.every(a => tagDiv(1, a) === (a >= 2002 ? "L1" : "D1") && tagDiv(2, a) === (a >= 2002 ? "L2" : "D2")), "les étiquettes courtes françaises suivent : « D1 » et « D2 », puis « L1 » et « L2 »");

  // L'Angleterre, elle, change deux fois de vocabulaire : c'est le détail d'époque du cadre.
  voitPays("ANG", 1990, false);
  ok(libDiv(1, 1990) === "First Division" && libDiv(1, 1991) === "First Division",
    "en Angleterre, l'élite est la First Division jusqu'en 1991-92");
  ok(libDiv(1, 1992) === "Premier League" && libDiv(1, 2009) === "Premier League",
    "puis la Premier League à partir de 1992-93, et jusqu'au bout");
  ok(libDiv(2, 1990) === "Second Division", "l'échelon du dessous est la Second Division jusqu'en 1991-92");
  ok(libDiv(2, 1992) === "Division One" && libDiv(2, 2003) === "Division One",
    "la Division One de 1992-93 à 2003-04");
  ok(libDiv(2, 2004) === "Championship" && libDiv(2, 2009) === "Championship",
    "et le Championship à partir de 2004-05");
  ok(tagDiv(1, 1991) === "D1" && tagDiv(1, 1992) === "PL",
    "le bandeau d'une carrière anglaise passe donc de « D1 » à « PL » tout seul, en 1992");
  ok(tagDiv(2, 1991) === "D2" && tagDiv(2, 1992) === "DIV1" && tagDiv(2, 2004) === "CH",
    "et l'étiquette de l'antichambre suit : « D2 », puis « DIV1 » (pas « D1 », réservé à l'élite), puis « CH »");
  ok(api.divCarte({pays:"ANG", saison:"1995-96", div:1}) === "Premier League" && api.divCarte({pays:"ANG", saison:"1995-96", div:2}) === "Division One"
     && api.divCarte({saison:"1995-96", div:1}) === "Division 1" && api.divCarte({pays:"FR", saison:"2005-06", div:2}) === "Ligue 2",
    "la carte d'une carrière à l'accueil dit la division dans SON pays (une carte sans pays reste française)");
  // la coupe et la formule de titre suivent le pays
  ok(api.libCoupeNat() === "FA Cup" && api.libCoupeLigue() === "League Cup", "la coupe nationale anglaise est la FA Cup, la coupe de la ligue la League Cup");
  ok(api.libChampion() === "champion d'Angleterre" && api.adjPays() === "anglaise", "« champion d'Angleterre », et l'adjectif qui va avec");
  voitPays("FR", 1995, false);
  ok(api.libCoupeNat() === "Coupe de France" && api.libChampion() === "champion de France",
    "et de retour en France, la Coupe de France et le champion de France, inchangés");
  // les paliers d'objectif de la 2e division nomment leur division : la table est paresseuse, donc elle suit
  const pFR = api.PALIERS_D2()[0];
  voitPays("ANG", 1992, false);
  const pANG = api.PALIERS_D2()[0];
  voitPays("FR", 1995, false);
  ok(pFR.court === "le titre de Division 2" && pANG.court === "le titre de Division One",
    "l'objectif du président se dit dans la langue du pays : « le titre de Division 2 » / « le titre de Division One »");
  // un pays inconnu retombe sur la France, jamais sur un libellé vide
  voitPays("ZZZ", 1995, false);
  ok(api.paysVu().code === "FR" && libDiv(1) === "Division 1", "un code de pays inconnu retombe sur la France, il ne casse rien");
  voitPays("FR", 1995, false);
}

/* ===== C) le champ `pays` et la convention de clé ===== */
console.log("C) Chaque saison dit de quel pays elle est");
{
  const sans = cles.filter(k => !SAISONS[k].pays);
  ok(sans.length === 0, `les ${cles.length} saisons portent un champ pays${sans.length ? " — sauf " + sans.join(", ") : ""}`);
  const inconnus = cles.filter(k => !PAYS[SAISONS[k].pays]);
  ok(inconnus.length === 0, `et chaque pays cité existe dans la table${inconnus.length ? " — " + inconnus.join(", ") : ""}`);
  ok(api.paysDeSaison("une-clé-qui-n-existe-pas") === "FR",
    "l'absence de champ vaut « FR » : une sauvegarde d'avant le cadre reste une carrière française, sans migration");
  // la convention : clé nue = France, clé préfixée = tout autre pays
  const maljoint = cles.filter(k => {
    const p = SAISONS[k].pays, nue = /^\d{4}-\d{2}$/.test(k);
    return p === "FR" ? !nue : !k.startsWith(p + "-");
  });
  ok(maljoint.length === 0,
    `la clé suit la convention partout : nue en France, préfixée du code ailleurs${maljoint.length ? " — " + maljoint.join(", ") : ""}`);
  ok(/^\d{4}-\d{2}$/.test(api.SAISON_DEFAUT) && SAISONS[api.SAISON_DEFAUT].pays === "FR",
    `la saison par défaut reste française et sa clé reste nue (« ${api.SAISON_DEFAUT} »)`);
  // ce qui est une CLÉ du moteur n'est pas un libellé : on n'y touche pas
  ok(script.includes('"Pépite de Division 2"'),
    "« Pépite de Division 2 » est restée intacte : c'est une clé du vivier, sérialisée, pas un libellé");
}

/* ===== D) les montants ===== */
console.log("D) Les montants : plus de devise depuis la v2.73, « M » partout et la même échelle partout");
{
  /* Choix de l'auteur (12/11/2026) : ni francs, ni livres, ni lires. Un montant s'écrit en millions suivis de
     « M », il vaut la même chose dans tous les championnats, et les petits prix (un billet) restent un chiffre seul. */
  const SOMMES = [0, 1e5, 450000, 2500, 12e6, 23.4e6, 1e8, 78500];
  const ecarts = [];
  for (const pays of Object.keys(PAYS)) {
    voitPays(pays, 1995, false);
    for (const v of SOMMES) {
      for (const d of [0, 1, 2]) {
        if (MM(v, d) !== (v / 1e6).toFixed(d).replace(".", ",") + " M") ecarts.push(`${pays} MM(${v},${d})`);
        if (MMv(v, d) !== (v / 1e6).toFixed(d).replace(".", ",") + " M") ecarts.push(`${pays} MMv(${v},${d})`);
        if (MMn(v, d) !== (v / 1e6).toFixed(d).replace(".", ",")) ecarts.push(`${pays} MMn(${v},${d})`);
      }
      if (MMC(v) !== MF_C(v / 1e6) + " M") ecarts.push(`${pays} MMC(${v})`);
    }
  }
  ok(ecarts.length === 0, `dans tous les pays, les millions s'écrivent pareil, sur ${SOMMES.length} montants × 3 décimales${ecarts.length ? " — " + ecarts.slice(0, 5).join(", ") : ""}`);
  const vus = Object.keys(PAYS).map(c => { voitPays(c, 1995, false); return [MM(100e6, 1), UU(70), UU(45000), UU(1.2e6)].join(" | "); });
  ok(new Set(vus).size === 1, `la même somme se lit pareil en ${Object.keys(PAYS).join(", ")} : ${vus[0]}`);
  voitPays("FR", 1995, false);
  ok(UU(70) === "70" && UU(10) === "10", "un petit prix, comme un billet, reste un chiffre seul : « 70 »");
  ok(UU(45000) === "0,05 M" && UU(150000) === "0,15 M" && UU(1.2e6) === "1,2 M" && UU(12e6) === "12 M" && UU(2500) === "0,003 M",
    `un salaire ou un sponsor passe en millions : ${UU(45000)}, ${UU(150000)}, ${UU(1.2e6)}, ${UU(12e6)}, ${UU(2500)}`);
  const unites = new Set([MM(1e6), MMv(1e6), MMC(1e6), UU(1e6)].map(x => x.replace(/[\d.,\s]/g, "")));
  ok(unites.size === 1 && unites.has("M"), `aucun helper n'écrit de devise : ${[...unites].join(" / ")}`);
  ok(!/FF|MF|£|\bL\b/.test([MM(1e6), UU(70), UU(5e5), MMC(3e6)].join(" ")), "plus aucun FF, MF, £ ni L à l'écran");
}

/* ===== E) le pays regardé n'est pas le pays joué ===== */
console.log("E) Le pays REGARDÉ, et non le pays joué");
{
  const S = SAISONS[api.SAISON_DEFAUT];
  api.nouvellePartie(S.d1[0], api.SAISON_DEFAUT);
  const G = api.getG();
  ok(G.pays === "FR", "une carrière neuve note son pays dans G (« " + G.pays + " »)");
  ok(api.paysVu().code === "FR" && api.anVu() === G.anBase, `et le pays regardé devient le sien, à la bonne année (${api.anVu()})`);
  // en carrière, l'année n'est pas figée : elle est relue, donc elle avance d'une saison à l'autre
  G.saisonIdx = 3;
  ok(api.anVu() === G.anBase + 2, `l'année regardée suit la carrière : saison 3 → ${api.anVu()}`);
  G.saisonIdx = 1;
  // une sauvegarde d'avant la v1.80 n'a pas de champ pays : migre la rend française, sans rien perdre
  delete G.pays;
  voitPays("ANG", 1990, false);
  api.migre();
  ok(api.getG().pays === "FR", "une carrière d'avant le cadre est rattrapée par migre() : elle devient française");
  ok(api.paysVu().code === "FR", "et le pays regardé repasse au sien, même si l'accueil regardait ailleurs");
  // l'accueil regarde la saison choisie, PAS la carrière chargée : « Mes carrières » ne vide pas G
  api.setAccueil(api.SAISON_DEFAUT);
  api.ecranAccueil();
  ok(api.paysVu().code === "FR" && api.anVu() === S.an,
    `à l'accueil, le pays et l'année sont ceux de la saison choisie (${api.anVu()}), pas ceux de la carrière en mémoire`);
}

/* ===== F) et tout cela arrive jusqu'à l'écran ===== */
console.log("F) L'écran : sélecteur de pays, puis de saison, bandeaux au bon libellé");
{
  api.setAccueil(api.SAISON_DEFAUT);
  api.ecranAccueil();
  let page = APP._h;
  /* DEPUIS LA v1.93, LE JEU A DEUX PAYS, et depuis la v1.94 l'accueil choisit le pays avant la
     saison : une rangée de drapeaux, puis un <select> qui ne liste que les saisons du pays regardé. */
  const clesFR = cles.filter(k => (SAISONS[k].pays || "FR") === "FR");
  const clesANG = cles.filter(k => SAISONS[k].pays === "ANG");
  ok(clesANG.length >= 1, `le registre porte ${clesANG.length} saison(s) anglaise(s) : ${clesANG.join(", ")}`);
  const btnFR = (page.match(/<button class="mChip accPays[^"]*" data-pays="FR"[^>]*>/) || [""])[0];
  const btnANG = (page.match(/<button class="mChip accPays[^"]*" data-pays="ANG"[^>]*>/) || [""])[0];
  ok(/accPays on"/.test(btnFR) && !/disabled/.test(btnFR), "la rangée de pays s'ouvre sur la France, allumée");
  const btnPays = code => (page.match(new RegExp('<button class="mChip accPays[^"]*" data-pays="' + code + '"[\\s\\S]*?</button>')) || [""])[0];
  ok(btnANG && !/disabled/.test(btnANG) && !/accPays on"/.test(btnANG) && !btnPays("ANG").includes("bientôt"),
    "l'Angleterre a sa saison : son bouton est cliquable, éteint, et plus « bientôt »");
  /* L'ITALIE AVANT SES SAISONS (v2.68) : un pays de la table sans saison jouable reste visible, grisé et
     « bientôt » ; le jour où sa première saison entre dans SAISONS, ce contrôle s'inverse tout seul. */
  for (const code of Object.keys(PAYS).filter(c => c !== "FR" && c !== "ANG")) {
    const b = btnPays(code), aSaison = cles.some(k => SAISONS[k].pays === code);
    ok(b && (aSaison ? !/disabled/.test(b) && !b.includes("bientôt") : /disabled/.test(b) && b.includes("bientôt")),
      `${PAYS[code].nom} a son drapeau à l'accueil, ${aSaison ? "cliquable" : "grisé et « bientôt »"}`);
  }
  ok(!page.includes("<optgroup"), "le sélecteur de saison n'est plus groupé : le pays se choisit au-dessus");
  ok((page.match(/<option /g) || []).length === clesFR.length && !page.includes('value="ANG-'),
    `la France regardée, il liste ses ${clesFR.length} saisons et pas une anglaise`);
  // un pays de la table sans saison reste montré, grisé : on en ajoute un faux le temps du contrôle
  PAYS.ZZZ = Object.assign({}, PAYS.ANG, { code: "ZZZ", nom: "Pays d'essai" });
  try {
    api.ecranAccueil();
    // le drapeau est un petit dessin (<svg>) posé avant le nom : on cherche « bientôt » dans le bouton, dessin compris
    ok(/data-pays="ZZZ" disabled>(?:(?!<\/button>)[\s\S])*<span[^>]*>bientôt</.test(APP._h), "un pays sans saison jouable est montré grisé : « bientôt »");
  } finally { delete PAYS.ZZZ; api.ecranAccueil(); page = APP._h; }
  // l'Angleterre regardée : son bouton s'allume, et le sélecteur ne liste que ses saisons
  api.setAccueil(clesANG[0]);
  api.ecranAccueil();
  ok(/accPays on" data-pays="ANG"/.test(APP._h) && (APP._h.match(/<option /g) || []).length === clesANG.length,
    `l'Angleterre regardée, son bouton s'allume et le sélecteur ne liste que ses ${clesANG.length} saison(s)`);
  api.setAccueil(api.SAISON_DEFAUT);
  api.ecranAccueil();
  page = APP._h;
  ok(page.includes("DIVISION 1") && page.includes("DIVISION 2"), "les deux colonnes de clubs s'annoncent « DIVISION 1 » et « DIVISION 2 »");
  // depuis la v2.23 (choix de l'auteur), le bandeau de l'accueil porte la devise du jeu et non plus la division
  ok(/class="r">Gestion de football rétro</.test(page), "et le bandeau de l'accueil dit « Gestion de football rétro »");
  ok(!/undefined/.test(page), "aucun « undefined » n'a fuité dans la page");

  /* AVANT 1992, L'ÉLITE ANGLAISE S'APPELLE « FIRST DIVISION », et c'est le détail d'époque
     d'ANG-A. La v1.93 l'éprouvait sur une FAUSSE saison de 1990 enregistrée le temps du
     contrôle, parce que 1995-96 ne pouvait pas le montrer. Depuis la v2.00, ANG 1990-91 est
     une VRAIE saison du registre : le contrôle se joue sur elle, le faux plateau disparaît,
     et ce qu'on prouve ici n'est plus un montage mais ce que le joueur voit. */
  const AVANT92 = clesANG.filter(k => SAISONS[k].an < 1992);
  ok(AVANT92.length >= 1, `le registre porte ${AVANT92.length} saison(s) anglaise(s) d'avant 1992 : ${AVANT92.join(", ") || "aucune"}`);
  if (AVANT92.length) {
    api.setAccueil(AVANT92[0]);
    api.ecranAccueil();
    page = APP._h;
    ok(page.includes("FIRST DIVISION") && page.includes("SECOND DIVISION"),
      `choisie, ${AVANT92[0]} annonce « FIRST DIVISION » et « SECOND DIVISION »`);
    ok(/class="r">Gestion de football rétro</.test(page), "et le bandeau de l'accueil garde « Gestion de football rétro », quel que soit le pays");
    ok(!page.includes("DIVISION 2"), "plus une seule « DIVISION 2 » française à l'écran");
    ok(/accPays on" data-pays="ANG"/.test(page) && (page.match(/<option /g) || []).length === clesANG.length,
      `l'Angleterre regardée, son bouton est allumé et le sélecteur ne liste que ses ${clesANG.length} saisons`);
    api.setAccueil(api.SAISON_DEFAUT);
    api.ecranAccueil();
  }

  // le bandeau EN JEU, et l'onglet de la coupe nationale
  api.nouvellePartie(SAISONS[api.SAISON_DEFAUT].d1[0], api.SAISON_DEFAUT);
  api.chrome("classement", "<p>corps</p>");
  const jeu = APP._h;
  ok(/class="divTag[^"]*">D1</.test(jeu), "en jeu, le bandeau d'une carrière française porte toujours l'étiquette « D1 »");
  ok(jeu.includes("Coupe de France"), "et l'onglet de la coupe s'appelle « Coupe de France »");
  ok(api.libEcran("coupe") === "Coupe de France" && api.libEcran("classement") === "Classement",
    "libEcran ne corrige que la coupe, il laisse les autres onglets tranquilles");
  voitPays("ANG", 1992, false);
  ok(api.libEcran("coupe") === "FA Cup", "et vu d'Angleterre, le même onglet s'appelle « FA Cup »");
  voitPays("FR", 1995, false);
}

/* ===== G) rien d'un libellé ne peut ouvrir une balise ===== */
console.log("G) Aucun libellé ne peut ouvrir une balise");
{
  const tous = [];
  for (const c of Object.keys(PAYS)) {
    const p = PAYS[c];
    tous.push(p.nom, p.adj, p.coupe, p.coupeLigue, p.champion, p.millions, p.monNom); // `unite` vide depuis la v2.73
    for (const a of [1990, 1992, 2004, 2009]) tous.push(p.div1(a), p.div2(a), p.tag1(a), p.tag2(a));
  }
  const sales = tous.filter(t => /[<>&"]/.test(String(t)));
  ok(sales.length === 0, `aucun des ${tous.length} libellés ne porte de chevron, d'esperluette ni de guillemet${sales.length ? " — " + sales.join(", ") : ""}`);
  const vides = tous.filter(t => !String(t).trim());
  ok(vides.length === 0, "et aucun n'est vide");
  /* LE DRAPEAU N'EST PAS UN LIBELLÉ : depuis qu'il est dessiné (un <svg> écrit dans le fichier, rendu tel quel
     à l'accueil), il porte forcément des chevrons. Ce qu'on garde, c'est qu'il ne soit QUE un dessin : une
     seule balise <svg> fermée, des formes simples, ni script, ni lien, ni attribut « on… ». */
  const drapeaux = Object.keys(PAYS).map(c => [c, String(PAYS[c].drapeau || "")]);
  const louches = drapeaux.filter(([, d]) => !/^<svg [^>]*>[\s\S]*<\/svg>$/.test(d) || (d.match(/<svg/g) || []).length !== 1
    || /<(?!\/?(svg|rect|path|circle|polygon|g)\b)/.test(d) || /\son\w+\s*=|javascript:|href/i.test(d));
  ok(louches.length === 0, `les ${drapeaux.length} drapeaux sont de simples dessins, sans rien d'exécutable${louches.length ? " — " + louches.map(x => x[0]).join(", ") : ""}`);
}

console.log(FAILS === 0 ? "\n✅ CADRE DES PAYS : TOUT EST VERT" : "\n❌ CADRE DES PAYS : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS ? 1 : 0);
