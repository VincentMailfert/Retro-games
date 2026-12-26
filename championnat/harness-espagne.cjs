/* Harnais de validation — LE HARNAIS DE PAYS, ESPAGNE (ESP-C, tâche de nuit du 25/12/2026)
   Troisième et dernière étape du lot structure qui précède l'Espagne. ESP-A a posé les clubs, ESP-B le
   cadre local (sièges, étés, noms, petits clubs de la Copa del Rey) ; celle-ci pose LE GARDIEN DU PLATEAU,
   c'est-à-dire le harnais que chacune des saisons espagnoles devra passer avant d'être livrée, comme
   `harness-allemagne.cjs` (DEU-C), `harness-italie.cjs` (ITA-C) et `harness-angleterre.cjs` (ANG-E) le font
   pour leur pays. C'est la copie fidèle de `harness-allemagne.cjs`.
   Il est GÉNÉRIQUE : il balaie `SAISONS` à la recherche des entrées `pays:"ESP"` et joue la batterie sur
   CHACUNE. Tant qu'aucune n'est enregistrée, il la joue sur un PLATEAU D'ESSAI bâti sur les vrais clubs
   d'ESP-A (effectifs procéduraux, exprès) : c'est une répétition générale, elle est annoncée comme telle,
   et les contrôles qui ne valent que sur de la donnée curée se taisent au lieu de mentir.
     A) les saisons espagnoles au registre : clé préfixée, champ pays, nom, titre, sous-titre
     B) le plateau : tailleD1("ESP", an) + 20, codes uniques, tous espagnols, métadonnées résolues,
        aucune équipe réserve en Primera
     C) les effectifs : postes, bornes, un gardien réel, et les comptes de la curation
     D) aucun doublon : dans la saison, contre les autres saisons espagnoles, et les prénoms
     E) le mur européen : aucun club des deux côtés, seize clubs au tableau, sièges = SIEGES_ESP
     F) le cadre du pays en situation : libellés, monnaie, coupe nationale, sélection, été
        (quatre sacres : 2008, 2010, 2012 et 2024)
     G) six saisons de carrière : aucune exception, vieillissement, calibrage, libellés stables
   Ce qui diffère de l'Allemagne, et pourquoi :
     - aucun club ALLEMAND non plus dans un plateau espagnol (le cinquième pays ne doit marcher sur les
       pieds d'aucun des quatre premiers), et la fiche résolue doit être celle de CLUBS_ESP ;
     - six codes partagés avec le vivier d'Europe (RMA, BAR, SEV, BET, DEP, ZAR) au lieu de cinq ;
     - la Primera a compté vingt-deux clubs en 1995-96 et 1996-97, mais le jeu la joue à vingt (écartés,
       règle de la D1 française 1997-98) tant que l'auteur n'a rien décidé d'autre : le harnais lit la taille
       dans `tailleD1("ESP", an)` et suivra seul une décision contraire de l'auteur ;
     - CLUBS_ESP porte huit ÉQUIPES RÉSERVES (le Castilla, le Barça B, Bilbao Athletic…), qui ont joué la
       Segunda mais ne peuvent pas monter en Primera : un plateau relevé ne doit en mettre aucune à l'élite
       (la montée en cours de carrière reste une règle de jeu ouverte, notée par ESP-A et ESP-B, à décider
       avec l'auteur) ;
     - l'Espagne a QUATRE étés de sacre, 2008 (Vienne), 2010 (Johannesburg), 2012 (Kiev) et 2024 (Berlin) :
       ils portent le marqueur, et aucun autre ;
     - les libellés ne changent pas d'époque (Primera División, Segunda División, Copa del Rey de 1990 à
       2026) : on vérifie qu'ils NE bougent PAS sur quatre saisons ;
     - le mur européen s'éprouve sur 1990 (le Real en C1, le Barça en C2), 1995 (DEUX clubs en Coupe des
       Coupes, le Deportivo et Saragosse, tenant du titre), 1998 (la dernière Coupe des Coupes, Majorque, et
       trois clubs en C1), 2000 (le Rayo Vallecano en C3 par le fair-play) et 2006 (Osasuna, reversé de la
       C1 en Coupe UEFA, listé en C1 seulement).
   Usage : node harness-espagne.cjs                                                                     */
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

const epilogue = "\n;return {PAYS,SAISONS,SAISON_DEFAUT,SIEGES_ESP,CLUBS_ESP,CLUBS_DEU,CLUBS_ITA,CLUBS_ANG,CLUBS,CLUBS_D2,CLUBS_EXTRA," +
  "EUROCLUBS,COMPETS,CIBLE,PLANCHER,PRENOMS_VRAIS,CLUBS_AMATEURS,CLUBS_AMATEURS_ANG,CLUBS_AMATEURS_ITA,CLUBS_AMATEURS_DEU,CLUBS_AMATEURS_ESP," +
  "metaClub,metaSaison,nouvellePartie,jouerJournee,intersaison,anneeJeu,libDiv,tagDiv,libCoupeNat," +
  "libCoupeLigue,libChampion,natPays,honneurEte,adjPays,clubsAmateurs,plateauDeSaison,plateauEnCours," +
  "viviersEuroDe,vivierEuro,siegePays,euroInit,MM,UU,tailleD1,HONNEURS_PAYS," +
  "getG:function(){return G;}};";
const api = new Function(script + epilogue)();
const { PAYS, SAISONS, SIEGES_ESP, CLUBS_ESP, PRENOMS_VRAIS,
  CLUBS_AMATEURS, CLUBS_AMATEURS_ANG, CLUBS_AMATEURS_ITA, CLUBS_AMATEURS_DEU, CLUBS_AMATEURS_ESP } = api;

let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const idle = (m) => console.log("  · " + m);
const extrait = (l, n = 6) => l.slice(0, n).join(", ") + (l.length > n ? ` … (+${l.length - n})` : "");

const CODES_ESP = new Set(CLUBS_ESP.map(c => c.id));
const CODES_DEU = new Set((api.CLUBS_DEU || []).map(c => c.id));
const CODES_ITA = new Set((api.CLUBS_ITA || []).map(c => c.id));
const CODES_FR = new Set([].concat(api.CLUBS || [], api.CLUBS_D2 || [], api.CLUBS_EXTRA || []).map(c => c.id));
const CODES_ANG = new Set((api.CLUBS_ANG || []).map(c => c.id));
/* Les six codes qu'ESP-A partage EXPRÈS avec le vivier d'Europe, pour que la réconciliation joue. */
const PARTAGES = ["RMA", "BAR", "SEV", "BET", "DEP", "ZAR"];
/* Les huit équipes réserves de CLUBS_ESP (même liste que la section A de `harness-textes-esp.cjs`). */
const RESERVES = ["RMC", "BRB", "BAT", "ATB", "MAB", "SVB", "VLB", "AML"];

/* ---------------------------------------------------------------------------------------------------
   Le plateau d'essai de la répétition générale. Mêmes listes que `harness-textes-esp.cjs` (vingt clubs de
   Primera dont les six codes partagés, vingt autres clubs d'ESP-A dessous), pour qu'un écart entre les deux
   harnais se voie. Un PLATEAU D'ESSAI, pas un classement relevé. Effectifs PROCÉDURAUX, exprès. Le bas de
   tableau écarte les réserves, pour que le plateau d'essai respecte lui-même la règle de la section B.
   --------------------------------------------------------------------------------------------------- */
const ESSAI_D1 = ["RMA", "BAR", "SEV", "BET", "DEP", "ZAR", "VCF", "ATM", "ATH", "RSO",
  "CLT", "ESY", "MLL", "OVI", "SPG", "TEN", "RAC", "VLL", "OSA", "ALV"];
const CLE_ESSAI = "ESP-1990-91";
const cleDe = (an) => "ESP-" + an + "-" + String((an + 1) % 100).padStart(2, "0");
function plateauEssai(an = 1990) {
  return {
    pays: "ESP", an, titre: an + "-" + String((an + 1) % 100).padStart(2, "0"),
    nom: "Répétition générale", sous: "Plateau d'essai du harnais de pays, retiré aussitôt.",
    d1: ESSAI_D1.slice(0, api.tailleD1("ESP", an)),
    d2: CLUBS_ESP.map(c => c.id).filter(id => !ESSAI_D1.includes(id) && !RESERVES.includes(id)).slice(0, 20),
    starsD1: {}, starsD2: {},
    euroC1: SIEGES_ESP[an].C1, euroC2: SIEGES_ESP[an].C2, euroC3: SIEGES_ESP[an].C3,
  };
}

/* Les saisons espagnoles DU REGISTRE. Le jour où « ESP-1990-91 » entre dans `SAISONS`, elle est reprise
   ici toute seule et passe la batterie sans qu'on touche au harnais. */
let CLES = Object.keys(SAISONS).filter(k => (SAISONS[k].pays || "FR") === "ESP");
const REPET = CLES.length === 0;
if (REPET) { SAISONS[CLE_ESSAI] = plateauEssai(); CLES = [CLE_ESSAI]; }

console.log(REPET
  ? "RÉPÉTITION GÉNÉRALE — aucune saison espagnole au registre, la batterie tourne sur un plateau d'essai.\n"
    + "Le jour où la première saison espagnole entre dans SAISONS, elle est prise ici automatiquement.\n"
  : `Saisons espagnoles au registre : ${CLES.length} (${extrait(CLES, 8)})\n`);

/* ===== A) Les saisons espagnoles au registre ===== */
console.log("A) Le registre : clé préfixée, champ pays, et les trois textes de la saison");
for (const cle of CLES) {
  const S = SAISONS[cle];
  ok(S.pays === "ESP", `${cle} : champ pays = "ESP" (la vérité sur le pays est le champ, pas la clé)`);
  ok(/^ESP-\d{4}-\d{2}$/.test(cle), `${cle} : clé préfixée du code pays, au créneau daté`);
  ok(Number.isInteger(S.an) && S.an >= 1990 && S.an <= 2025, `${cle} : année de base ${S.an} dans la fenêtre du chantier (1990-91 à 2025-26)`);
  const attenduTitre = S.an + "-" + String((S.an + 1) % 100).padStart(2, "0");
  ok(S.titre === attenduTitre, `${cle} : titre « ${S.titre} » = le créneau daté de son année`);
  ok(cle === "ESP-" + S.titre, `${cle} : la clé et le titre disent la même saison`);
  ok(typeof S.nom === "string" && S.nom.length > 0 && S.nom.length <= 34,
    `${cle} : nom de saison « ${S.nom} » (${(S.nom || "").length} caractères, trente-quatre au plus)`);
  ok(typeof S.sous === "string" && S.sous.length > 0, `${cle} : sous-titre présent`);
  const longs = [S.nom, S.sous].filter(t => /—/.test(t || ""));
  ok(longs.length === 0, `${cle} : aucun tiret long dans le nom ni le sous-titre`);
}

/* ===== B) Le plateau ===== */
console.log("\nB) Le plateau : tailleD1(\"ESP\", an) + 20, clubs espagnols uniques et résolus, aucune réserve à l'élite");
{
  const perdues = RESERVES.filter(id => !CODES_ESP.has(id));
  ok(perdues.length === 0, `les ${RESERVES.length} équipes réserves gardées sont bien des fiches de CLUBS_ESP${perdues.length ? " — " + extrait(perdues) : ""}`);
}
for (const cle of CLES) {
  const S = SAISONS[cle];
  /* La Primera a compté vingt-deux clubs en 1995-96 et 1996-97, mais le jeu joue à vingt, écartés selon le
     classement réel (règle de la D1 française 1997-98, routine-consigne.md), sauf décision contraire de
     l'auteur à venir. La taille se lit dans le moteur : si l'auteur décide un jour la vraie taille, comme
     pour la Serie A (v3.00), le harnais la suivra sans qu'on y touche. La Segunda reste à vingt. */
  const t1 = api.tailleD1("ESP", S.an);
  ok(S.d1.length === t1, `${cle} : ${S.d1.length} clubs à l'élite (le moteur en veut ${t1} pour ${S.an})`);
  ok(S.d2.length === 20, `${cle} : ${S.d2.length} clubs à l'échelon du dessous (le moteur en veut 20)`);
  const tous = S.d1.concat(S.d2);
  ok(new Set(tous).size === t1 + 20, `${cle} : ${t1 + 20} codes uniques, aucun club dans les deux divisions`);
  const inconnus = tous.filter(id => !CODES_ESP.has(id));
  ok(inconnus.length === 0, `${cle} : tous les clubs viennent de CLUBS_ESP${inconnus.length ? " — " + extrait(inconnus) : ""}`);
  const francais = tous.filter(id => CODES_FR.has(id));
  ok(francais.length === 0, `${cle} : aucun club français dans le plateau${francais.length ? " — " + extrait(francais) : ""}`);
  const anglais = tous.filter(id => CODES_ANG.has(id));
  ok(anglais.length === 0, `${cle} : aucun club anglais dans le plateau${anglais.length ? " — " + extrait(anglais) : ""}`);
  const italiens = tous.filter(id => CODES_ITA.has(id));
  ok(italiens.length === 0, `${cle} : aucun club italien dans le plateau${italiens.length ? " — " + extrait(italiens) : ""}`);
  const allemands = tous.filter(id => CODES_DEU.has(id));
  ok(allemands.length === 0, `${cle} : aucun club allemand dans le plateau${allemands.length ? " — " + extrait(allemands) : ""}`);
  /* Une équipe réserve a joué la Segunda, jamais la Primera : aucune à l'élite d'un plateau relevé. */
  const reservesElite = S.d1.filter(id => RESERVES.includes(id));
  ok(reservesElite.length === 0, `${cle} : aucune équipe réserve à l'élite${reservesElite.length ? " — " + extrait(reservesElite) : ""}`);
  /* metaClub cherche la France, l'Angleterre, l'Italie et l'Allemagne AVANT l'Espagne : un code espagnol
     qui en volerait un autre résoudrait sur le mauvais club. On exige donc la fiche de CLUBS_ESP. */
  const sansMeta = tous.filter(id => { const m = api.metaClub(id); return !m || CLUBS_ESP.indexOf(m) < 0; });
  ok(sansMeta.length === 0, `${cle} : toutes les métadonnées résolues sur la fiche espagnole${sansMeta.length ? " — " + extrait(sansMeta) : ""}`);
  const creux = tous.filter(id => { const m = api.metaClub(id); return !m || !m.stade || !m.cap; });
  ok(creux.length === 0, `${cle} : chaque club a son stade et sa capacité${creux.length ? " — " + extrait(creux) : ""}`);
  /* Le stade et le nom doivent être ceux de l'ANNÉE (les déménagements et renommages datés par ESP-A). */
  const horsEpoque = tous.filter(id => { const m = api.metaSaison(id, S.an); return !m || !m.stade || !m.cap; });
  ok(horsEpoque.length === 0, `${cle} : chaque club a un stade daté de ${S.an}${horsEpoque.length ? " — " + extrait(horsEpoque) : ""}`);
}

/* ===== C) Les effectifs ===== */
console.log("\nC) Les effectifs curés : postes, bornes, gardien réel, et les comptes");
for (const cle of CLES) {
  const S = SAISONS[cle];
  const curee = Object.keys(S.starsD1 || {}).length > 0;
  if (!curee) { idle(`${cle} : plateau d'essai aux effectifs procéduraux, les contrôles de curation se taisent`); continue; }
  const tous = S.d1.concat(S.d2);
  const pb = [];
  for (const id of tous) {
    const L = (S.d1.includes(id) ? S.starsD1 : S.starsD2)[id];
    if (!L || !L.length) { pb.push(id + " vide"); continue; }
    if (L.length < 14) pb.push(id + " maigre (" + L.length + ")");
    for (const t of L) {
      if (!["G", "D", "M", "A"].includes(t[1])) pb.push(id + " poste invalide " + t[0]);
      if (!(t[2] >= 15 && t[2] <= 40)) pb.push(id + " âge hors bornes " + t[0] + " " + t[2]);
      if (!(t[3] >= 55 && t[3] <= 90)) pb.push(id + " note hors bornes " + t[0] + " " + t[3]);
      if (!(t[4] >= t[3] && t[4] <= 97)) pb.push(id + " potentiel incohérent " + t[0]);
    }
    if (!L.some(t => t[1] === "G")) pb.push(id + " sans gardien réel");
  }
  ok(pb.length === 0, `${cle} : ${tous.length} effectifs valides (postes, 15-40 ans, notes ≤ 90, pot ≥ note)${pb.length ? " — " + extrait(pb) : ""}`);
  const nD1 = S.d1.reduce((s, id) => s + (S.starsD1[id] || []).length, 0);
  const nD2 = S.d2.reduce((s, id) => s + (S.starsD2[id] || []).length, 0);
  ok(nD1 === 20 * S.d1.length, `${cle} : ${nD1} hommes à l'élite (attendu 20 × ${S.d1.length})`);
  ok(nD2 === 18 * S.d2.length, `${cle} : ${nD2} hommes en dessous (attendu 18 × ${S.d2.length})`);
  const maigres = tous.filter(id => ((S.d1.includes(id) ? S.starsD1 : S.starsD2)[id] || []).length < 10);
  ok(maigres.length <= 3, `${cle} : ${maigres.length} club(s) sous dix hommes documentés (la règle du chantier en tolère trois)${maigres.length ? " — " + extrait(maigres) : ""}`);
}

/* ===== D) Aucun doublon, et les prénoms ===== */
console.log("\nD) Aucun doublon de nom, et chaque vrai joueur a son prénom");
for (const cle of CLES) {
  const S = SAISONS[cle];
  if (!Object.keys(S.starsD1 || {}).length) { idle(`${cle} : effectifs procéduraux, le contrôle des doublons curés se tait`); continue; }
  const ou = {};
  for (const id in S.starsD1) for (const t of S.starsD1[id]) (ou[t[0]] = ou[t[0]] || []).push("D1:" + id);
  for (const id in S.starsD2) for (const t of S.starsD2[id]) (ou[t[0]] = ou[t[0]] || []).push("D2:" + id);
  const dup = Object.entries(ou).filter(([, s]) => s.length > 1);
  ok(dup.length === 0, `${cle} : aucun joueur dans deux clubs${dup.length ? " — " + extrait(dup.map(([n, s]) => n + " (" + s.join("+") + ")")) : ""}`);
  /* Le prénom composé avalé par le patronyme. Même liste de particules que `harness-allemagne.cjs` au jour
     d'ESP-C : on la complète ici, avec une note, pour chaque cas réel qu'une saison espagnole rencontrera
     (seule exception admise à la règle « on ne touche pas aux assertions »). */
  const PARTICULES = new Set(["Le", "La", "Les", "De", "Del", "Della", "Da", "Das", "Dos", "Di", "Du",
    "Van", "Von", "Der", "Ten", "Ter", "El", "Al", "Ben", "Bin", "Mac", "Mc", "O", "Saint", "San",
    "Mio", "Sarr", "Aït", "Dalla", "Santa",
    /* ITA 1990-91 : Rafael Martín Vázquez (Torino), double nom espagnol, déjà blanchi par harness9293 (OM). */
    "Martín",
    /* ITA 1993-94 : Julio César Dely Valdés (Cagliari), double nom panaméen, déjà « J. Dely Valdés » dans les saisons françaises. */
    "Dely"]);
  const suspects = Object.keys(ou).filter(n => {
    const m = /^[A-ZÀ-Þ]\.(-[A-ZÀ-Þ]\.)? ([A-ZÀ-Þ][a-zà-ÿ']+) [A-ZÀ-Þ]/.exec(n);
    return m && !PARTICULES.has(m[2]);
  });
  ok(suspects.length === 0, `${cle} : aucun prénom composé avalé par le patronyme${suspects.length ? " — " + extrait(suspects) : ""}`);
  const INI = /^\p{Lu}\.(?:[-\s]\p{L}\.)* /u;
  const aIni = Object.keys(ou).filter(n => INI.test(n));
  const sansPrenom = aIni.filter(n => !Object.prototype.hasOwnProperty.call(PRENOMS_VRAIS, n));
  ok(sansPrenom.length === 0, `${cle} : les ${aIni.length} noms à initiale ont leur entrée dans PRENOMS_VRAIS${sansPrenom.length ? " — " + extrait(sansPrenom) : ""}`);
  const faux = aIni.filter(n => { const p = PRENOMS_VRAIS[n]; return p && p[0].normalize("NFD")[0].toUpperCase() !== n[0].normalize("NFD")[0].toUpperCase(); });
  ok(faux.length === 0, `${cle} : chaque prénom commence par l'initiale affichée${faux.length ? " — " + extrait(faux) : ""}`);
}
/* D'une saison espagnole à l'autre, un même nom court désigne le MÊME homme : l'âge doit avancer
   exactement du nombre d'années qui séparent les deux saisons. */
if (CLES.length > 1) {
  const curees = CLES.filter(k => Object.keys(SAISONS[k].starsD1 || {}).length).sort((a, b) => SAISONS[a].an - SAISONS[b].an);
  const ageDe = (cle) => { const S = SAISONS[cle], m = {};
    for (const T of [S.starsD1, S.starsD2]) for (const id in T) for (const t of T[id]) m[t[0]] = t[2]; return m; };
  const ecarts = [];
  for (let i = 1; i < curees.length; i++) {
    const A = ageDe(curees[i - 1]), B = ageDe(curees[i]);
    const d = SAISONS[curees[i]].an - SAISONS[curees[i - 1]].an;
    for (const n in B) if (n in A && B[n] - A[n] !== d) ecarts.push(`${n} ${curees[i - 1]}→${curees[i]} (${A[n]}→${B[n]}, attendu +${d})`);
  }
  ok(ecarts.length === 0, `un nom court désigne le même homme d'une saison espagnole à l'autre${ecarts.length ? " — " + extrait(ecarts) : ""}`);
} else idle("une seule saison espagnole : le contrôle d'identité d'une saison à l'autre attend la suivante");

/* ===== E) Le mur européen ===== */
console.log("\nE) Le mur européen : on ne joue pas un club le mardi ET le samedi");
/* Plusieurs années, choisies pour leurs délégations : 1990 (le Real en C1, le Barça en Coupe des Coupes),
   1995 (DEUX clubs en Coupe des Coupes, le Deportivo et Saragosse, tenant du titre), 1998 (la dernière Coupe
   des Coupes, Majorque, et trois clubs en C1), 2000 (le Rayo Vallecano en Coupe UEFA par le fair-play) et
   2006 (Osasuna, reversé de la C1 en Coupe UEFA, n'est listé qu'en C1). Leçon d'ANG-E : une seule année ne
   prouve rien. */
const EPREUVES = REPET ? [1990, 1995, 1998, 2000, 2006].map(an => {
  const k = cleDe(an); SAISONS[k] = plateauEssai(an); return k;
}) : CLES;
for (const cle of EPREUVES) {
  const S = SAISONS[cle];
  const T = SIEGES_ESP[S.an];
  const meme = (a, b) => (a || []).slice().sort().join(",") === (b || []).slice().sort().join(",");
  const concordent = T && meme(S.euroC1, T.C1) && meme(S.euroC2, T.C2) && meme(S.euroC3, T.C3);
  if (REPET) { idle(`${cle} : sièges recopiés de SIEGES_ESP par le plateau d'essai (recoupement circulaire, sans valeur ici)`); }
  else ok(concordent, `${cle} : les sièges européens sont ceux de SIEGES_ESP[${S.an}]`);
  // MOD-A (v3.60) : de 2021-22 on, la case C2 porte la Ligue Europa Conférence (nomCompet) : la borne se ferme là
  if (S.an >= 1999 && S.an < 2021) ok((S.euroC2 || []).length === 0, `${cle} : euroC2 vide, la Coupe des Coupes a disparu en 1999`);
  const vus = new Set(); const croise = [];
  for (const k of ["euroC1", "euroC2", "euroC3"]) for (const id of (S[k] || [])) { if (vus.has(id)) croise.push(id); vus.add(id); }
  ok(croise.length === 0, `${cle} : aucun club dans deux compétitions${croise.length ? " — " + extrait(croise) : ""}`);
  const plateau = api.plateauDeSaison(S);
  const hors = [...vus].filter(id => !plateau.has(id));
  if (REPET) idle(`${cle} : ${hors.length} siège(s) hors du plateau d'essai, sans valeur ici${hors.length ? " (" + extrait(hors) + ")" : ""}`);
  else ok(hors.length === 0, `${cle} : chaque club à siège est au plateau, donc il a un vestiaire${hors.length ? " — " + extrait(hors) : ""}`);

  const sel = S.d1[0];
  api.nouvellePartie(sel, cle);
  const G = api.getG();
  const enCours = api.plateauEnCours();
  const attendus = S.d1.length + S.d2.length; // suit tailleD1("ESP", an), comme le plateau
  ok(enCours.size === attendus, `${cle} : la carrière ouvre sur ${attendus} clubs${enCours.size !== attendus ? " — " + enCours.size : ""}`);
  const desDeuxCotes = (G.europe || []).filter(c => enCours.has(c.id)).map(c => c.id);
  ok(desDeuxCotes.length === 0, `${cle} : aucun club du championnat ne traîne dans le vivier d'Europe${desDeuxCotes.length ? " — " + extrait(desDeuxCotes) : ""}`);
  const partagesRestes = PARTAGES.filter(id => plateau.has(id) && (G.europe || []).some(c => c.id === id));
  ok(partagesRestes.length === 0, `${cle} : les codes partagés par ESP-A au plateau ont bien quitté le vivier${partagesRestes.length ? " — " + extrait(partagesRestes) : ""}`);
  const auChampionnat = new Set();
  for (const c of G.clubs.concat(G.autre)) for (const j of c.joueurs) if (j.reel) auChampionnat.add(j.nom);
  const surDeuxTerrains = [];
  for (const c of (G.europe || [])) for (const j of c.joueurs) if (j.reel && auChampionnat.has(j.nom)) surDeuxTerrains.push(j.nom + " (" + c.id + ")");
  ok(surDeuxTerrains.length === 0, `${cle} : aucun joueur curé sur deux terrains${surDeuxTerrains.length ? " — " + extrait(surDeuxTerrains) : ""}`);
  /* `vivierEuro` rend des IDENTIFIANTS (piège payé par ANG-E) : on travaille sur les ids, et on le vérifie. */
  for (const compet of ["C1", "C2", "C3"]) {
    const t = api.vivierEuro(compet, false);
    ok(t.every(x => typeof x === "string"), `${cle} : le tableau de ${compet} est une liste d'identifiants`);
    ok(t.length === 16, `${cle} : tableau de ${compet} à seize clubs${t.length !== 16 ? " — " + t.length : ""}`);
    const siege = api.siegePays(compet);
    const intrus = t.filter(id => enCours.has(id) && id !== siege);
    ok(intrus.length === 0, `${cle} : hors le siège national (${siege || "aucun"}), aucun club du championnat au tableau de ${compet}${intrus.length ? " — " + extrait(intrus) : ""}`);
    ok(t.filter(id => enCours.has(id)).length <= 1, `${cle} : au plus un club du championnat au tableau de ${compet}, comme en France`);
    ok(new Set(t).size === t.length, `${cle} : aucun club deux fois au tableau de ${compet}`);
    const creux = t.filter(id => !(G.europe || []).some(c => c.id === id) && !enCours.has(id));
    ok(creux.length === 0, `${cle} : chaque club du tableau de ${compet} a un vestiaire${creux.length ? " — " + extrait(creux) : ""}`);
  }
}
if (REPET) for (const k of EPREUVES) if (k !== CLE_ESSAI) delete SAISONS[k];

/* ===== F) Le cadre du pays, en situation ===== */
console.log("\nF) Le cadre du pays : libellés, monnaie, coupe, sélection, été international");
/* En répétition générale, on joue le cadre sur quatre années, 1990, 1994, 2006 et 2008 : l'été « an + 2 »
   tombe alors sur 1992 (l'Espagne absente de l'Euro, sans marqueur), sur 1996 (le quart perdu à Wembley, sans
   marqueur), sur 2008 (LE sacre de Vienne) et sur 2010 (LE sacre de Johannesburg). Les deux autres sacres,
   2012 et 2024, sont hors de la fenêtre de SIEGES_ESP : on les relit à part, dans HONNEURS_PAYS. */
const SACRES = [2008, 2010, 2012, 2024];
const CADRE = REPET ? [1990, 1994, 2006, 2008].map(an => { const k = cleDe(an); if (!SAISONS[k]) SAISONS[k] = plateauEssai(an); return k; }) : CLES;
for (const cle of CADRE) {
  const S = SAISONS[cle];
  api.nouvellePartie(S.d1[0], cle);
  const G = api.getG();
  ok(G.pays === "ESP", `${cle} : G.pays = "ESP"`);
  ok(G.saison === S.titre, `${cle} : G.saison = « ${G.saison} » (le créneau daté, pas la clé)`);
  ok(api.anneeJeu() === S.an, `${cle} : anneeJeu() = ${api.anneeJeu()}`);
  ok(api.libDiv(1) === "Primera División" && api.tagDiv(1) === "PD", `${cle} : l'élite s'appelle « ${api.libDiv(1)} » (${api.tagDiv(1)})`);
  ok(api.libDiv(2) === "Segunda División" && api.tagDiv(2) === "SD", `${cle} : l'échelon du dessous s'appelle « ${api.libDiv(2)} » (${api.tagDiv(2)})`);
  ok(api.libCoupeNat() === "Copa del Rey", `${cle} : la coupe nationale est la « ${api.libCoupeNat()} »`);
  ok(api.libChampion() === "champion d'Espagne", `${cle} : « ${api.libChampion()} »`);
  ok(api.natPays() === "ESP", `${cle} : la sélection nationale appelle la nationalité ESP`);
  ok(api.UU(70) === "70" && api.MM(1e8) === "100,0 M", `${cle} : les montants s'écrivent sans devise, à l'échelle française (${api.UU(70)}, ${api.MM(1e8)})`);
  /* L'été international se raconte d'Espagne, et SEULS les étés 2008, 2010, 2012 et 2024 portent le marqueur. */
  const anEte = S.an + 2, ete = api.honneurEte(anEte);
  if (ete) {
    const sacre = ete.includes(PAYS.ESP.triomphe);
    ok(sacre === SACRES.includes(anEte), `${cle} : l'été ${anEte} ${SACRES.includes(anEte) ? "proclame" : "ne proclame pas"} un sacre espagnol`);
    ok(!/LA FRANCE/.test(ete), `${cle} : l'été ${anEte} ne parle pas de la France en capitales`);
  } else idle(`${cle} : l'été ${anEte} est muet, rien à relire`);
  /* La Copa del Rey se joue contre les petits clubs ESPAGNOLS : aucun village français, anglais, italien ni allemand. */
  const petits = api.clubsAmateurs();
  ok(petits === CLUBS_AMATEURS_ESP, `${cle} : le tirage de coupe pioche dans les petits clubs espagnols`);
  ok(petits.length >= 24, `${cle} : ${petits.length} petits clubs espagnols (le tableau en réclame 24)`);
  const nomsAilleurs = new Set(CLUBS_AMATEURS.concat(CLUBS_AMATEURS_ANG, CLUBS_AMATEURS_ITA, CLUBS_AMATEURS_DEU).map(c => c.nom));
  const villages = Object.values(G.coupe || {}).filter(Array.isArray).flat(2).filter(x => x && x.nom).map(x => x.nom);
  const intrus = villages.filter(nom => nomsAilleurs.has(nom));
  ok(intrus.length === 0, `${cle} : aucun village français, anglais, italien ni allemand dans la Copa del Rey${intrus.length ? " — " + extrait(intrus) : ""}`);
}
/* Les deux derniers sacres, hors de la fenêtre de SIEGES_ESP, se relisent dans la table : le marqueur en
   2012 et en 2024, et la table entière n'en porte que quatre. */
{
  const etes = Object.keys(api.HONNEURS_PAYS.ESP || {}).map(Number).filter(a => api.HONNEURS_PAYS.ESP[a].includes(PAYS.ESP.triomphe));
  ok(etes.sort((a, b) => a - b).join(",") === SACRES.join(","), `quatre étés espagnols portent le marqueur de sacre, ${SACRES.join(", ")} (${etes.join(", ") || "aucun"})`);
}
if (REPET) for (const k of CADRE) if (k !== CLE_ESSAI) delete SAISONS[k];

/* ===== G) Six saisons de carrière ===== */
console.log("\nG) Six saisons de carrière depuis l'Espagne : exceptions, vieillissement, calibrage");
{
  const cle = CLES[0], S = SAISONS[cle];
  let totalButs = 0, totalMatchs = 0;
  const departs = [S.d1[0], S.d1[10], S.d2[0]];
  const NS = 6;
  for (const dep of departs) {
    try {
      api.nouvellePartie(dep, cle);
      let casse = false;
      for (let s = 0; s < NS && !casse; s++) {
        for (let d = 0; d < 38; d++) api.jouerJournee();
        const G = api.getG();
        let bp = 0, jSum = 0;
        for (const c of G.clubs) { bp += c.bp; jSum += c.j; }
        totalButs += bp; totalMatchs += jSum / 2;
        G.vire = null;
        api.intersaison();
        let mx = 0, vieux = null;
        for (const c of api.getG().clubs) for (const j of c.joueurs) { if (j.age > mx) mx = j.age; if (j.age >= 36) vieux = j; }
        if (vieux) { ok(false, `${dep} : joueur de 36 ans et plus encore actif après vieillissement — ${vieux.nom} (${vieux.age})`); casse = true; }
        else if (mx > 35) { ok(false, `${dep} : âge max ${mx} > 35`); casse = true; }
      }
      if (!casse) ok(true, `${dep} : ${NS} saisons jouées sans exception, âge max ≤ 35`);
      ok(api.getG().pays === "ESP", `${dep} : la carrière est toujours espagnole après ${NS} intersaisons`);
    } catch (e) { ok(false, `exception en carrière espagnole (${dep}) : ${e.stack}`); }
  }
  const gpm = totalButs / totalMatchs;
  console.log(`— Calibrage espagnol : ${gpm.toFixed(3)} buts/match sur ${Math.round(totalMatchs)} matchs —`);
  ok(gpm >= 2.0 && gpm <= 2.8, `calibrage dans la plage du moteur (cible ~2,3) : ${gpm.toFixed(3)}`);

  /* Comme l'Italie et l'Allemagne, l'Espagne ne change pas de libellés en cours de route (Primera División,
     Segunda División, Copa del Rey sur toute la fenêtre). Quatre saisons d'affilée, les mêmes mots à chaque coup d'envoi. */
  api.nouvellePartie(S.d1[0], cle);
  const vus = [];
  for (let s = 0; s < 4; s++) {
    vus.push({ an: api.anneeJeu(), e: api.libDiv(1), t: api.tagDiv(1), d: api.libDiv(2), c: api.libCoupeNat() });
    for (let d = 0; d < 38; d++) api.jouerJournee();
    api.getG().vire = null; api.intersaison();
  }
  ok(vus.every(v => v.e === "Primera División" && v.t === "PD" && v.d === "Segunda División" && v.c === "Copa del Rey"),
    `les libellés tiennent quatre saisons d'affilée (${vus.map(v => v.an).join(", ")}) : Primera División, Segunda División, Copa del Rey`);
  ok(vus.every((v, i) => v.an === S.an + i), `l'année avance d'une unité à chaque intersaison (${vus.map(v => v.an).join(" → ")})`);
}

if (REPET) delete SAISONS[CLE_ESSAI];
console.log(FAILS === 0 ? "\n✅ HARNAIS ESPAGNE : TOUT EST VERT" : "\n❌ HARNAIS ESPAGNE : " + FAILS + " ÉCHEC(S)");
process.exit(FAILS === 0 ? 0 : 1);
