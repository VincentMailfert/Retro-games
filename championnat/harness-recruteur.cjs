/* Harnais de validation — LE RAPPORT DU RECRUTEUR, SAISON PAR SAISON (v1.69)
   Retour de l'auteur : « David Sommeil en D2 à Caen en 2003 », « on voit toujours les mêmes », « leur note aussi ».
   Vérifie : pour chaque saison de départ, un vivier de vrais noms tirés de la liste de CET été (club, âge, note),
   personne qui soit déjà sous contrat en France, des listes qui changent vraiment d'un été à l'autre, la relève
   à chaque intersaison, le relais après la dernière liste, la reprise d'une vieille sauvegarde, zéro tiret long.
   Usage : node harness-recruteur.cjs                                                                        */
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const script = html.slice(html.indexOf("<script>") + "<script>".length, html.lastIndexOf("</script>"));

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

const epilogue = "\n;return {clubDuLieu,genFlashLibre,LIEU_CLUB,nouvellePartie,jouerJournee,intersaison,anneeJeu,SAISONS,VIVIER_SAISON,genRapport,migre,nomLong,joueurDeVivier,VIVIER_SAISON_ANG,VIVIER_SAISON_ITA,VIVIER_PEPITES_ITA,CLUBS_ITA,SIEGES_ITA,libProfil,getG:function(){return G;}};";
const api = new Function(script + epilogue)();

let FAILS = 0;
const fail = (m) => { console.error("  ✗ " + m); FAILS++; };
const ok = (m) => console.log("  ✓ " + m);
const noms = (G) => { const l = []; for (const t in (G.vivier || {})) for (const e of G.vivier[t]) l.push(e); return l; };
const employes = (G) => { const s = new Set(); for (const c of G.clubs.concat(G.autre || [])) for (const j of c.joueurs) s.add(j.nom); return s; };
/* chaque entrée du vivier doit sortir, telle quelle, de la liste de l'été `an` */
function conforme(G, an, etiquette) {
  const L = api.VIVIER_SAISON[an], par = {}; for (const e of L) par[e[0]] = e;
  // une carrière anglaise lit aussi ses Anglais de l'étranger (VIVIER_SAISON_ANG), qui priment sur la liste de l'été
  if (G.pays === "ANG") for (const e of (api.VIVIER_SAISON_ANG[an] || [])) par[e[0]] = e;
  // une carrière italienne lit ses pépites de Serie B et ses Italiens de l'étranger (ITA 1990-91, 18/11/2026 : la référence
  // ne lisait que la liste anglaise, et Di Matteo et Albertini sortaient « absents de la liste »)
  if (G.pays === "ITA") { for (const e of (api.VIVIER_PEPITES_ITA[an] || [])) if (!par[e[0]]) par[e[0]] = e; for (const e of (api.VIVIER_SAISON_ITA[an] || [])) par[e[0]] = e; }
  const emp = employes(G), v = noms(G);
  const faux = [];
  for (const e of v) {
    const r = par[e[0]];
    if (!r) { faux.push(e[0] + " absent de la liste " + an); continue; }
    if (e[5] !== r[5]) faux.push(e[0] + " à " + e[5] + " (liste : " + r[5] + ")");
    if (e[2] !== an - r[2]) faux.push(e[0] + " a " + e[2] + " ans (attendu " + (an - r[2]) + ")");
    if (e[3] !== r[3] || e[4] !== r[4]) faux.push(e[0] + " note " + e[3] + "/" + e[4] + " (liste " + r[3] + "/" + r[4] + ")");
    if (emp.has(e[0])) faux.push(e[0] + " est aussi sous contrat en France");
  }
  if (faux.length) fail(etiquette + " : " + faux.slice(0, 5).join(" ; "));
  return { v, faux };
}

/* ===== A) Chaque saison de départ ===== */
console.log("A) Chaque saison de départ a son vivier d'époque");
for (const k in api.SAISONS) {
  try {
    const S = api.SAISONS[k];
    api.nouvellePartie(S.d1[0], k);
    const G = api.getG(), an = api.anneeJeu();
    if (!api.VIVIER_SAISON[an]) { fail(k + " : pas de liste pour l'été " + an); continue; }
    const { v, faux } = conforme(G, an, k);
    if (v.length < 25) fail(k + " : vivier maigre (" + v.length + " noms)");
    if (G.rapport.length !== 4) fail(k + " : " + G.rapport.length + " cartes au lieu de 4");
    const sansPrenom = G.rapport.filter(o => /^\p{Lu}\. /u.test(o.j.nom) && api.nomLong(o.j.nom) === o.j.nom).map(o => o.j.nom);
    if (sansPrenom.length) fail(k + " : carte sans prénom : " + sansPrenom.join(", "));
    if (!faux.length && v.length >= 25) ok(k + " : " + v.length + " noms de l'été " + an + ", ex. " + G.rapport.map(o => o.j.nom + " (" + o.j.lieu + ", " + o.j.note + ")").slice(0, 2).join(" · "));
  } catch (e) { fail("exception " + k + " : " + e.stack); }
}

/* ===== B) Le cas signalé ===== */
console.log("B) David Sommeil n'est plus à Caen en 2003");
try {
  api.nouvellePartie(api.SAISONS["2003-04"].d1[0], "2003-04");
  const s = noms(api.getG()).find(e => e[0] === "D. Sommeil");
  if (s) fail("D. Sommeil figure encore au vivier 2003 (" + s[5] + ")"); else ok("D. Sommeil absent du vivier 2003");
  const caen = noms(api.getG()).filter(e => /Caen/.test(e[5]));
  if (caen.length) fail("des joueurs « de Caen » dans le vivier 2003 : " + caen.map(e => e[0]).join(", ")); else ok("plus personne n'y est annoncé à Caen");
} catch (e) { fail("exception cas Sommeil : " + e.stack); }

/* ===== C) Des listes qui changent d'un été à l'autre ===== */
console.log("C) Toujours les mêmes ?");
{
  const ans = Object.keys(api.VIVIER_SAISON).map(Number).sort((a, b) => a - b);
  let pire = 0, paire = "";
  for (let i = 0; i + 1 < ans.length; i++) {
    const a = new Set(api.VIVIER_SAISON[ans[i]].map(e => e[0])), b = api.VIVIER_SAISON[ans[i + 1]].map(e => e[0]);
    const communs = b.filter(n => a.has(n)).length, r = communs / b.length;
    if (r > pire) { pire = r; paire = ans[i] + "→" + ans[i + 1]; }
  }
  if (pire > 0.55) fail("deux étés consécutifs partagent " + Math.round(pire * 100) + " % de leurs noms (" + paire + ")");
  else ok("d'un été au suivant, au plus " + Math.round(pire * 100) + " % de noms en commun (" + paire + ")");
  const a95 = new Set(api.VIVIER_SAISON[1995].map(e => e[0])), b99 = api.VIVIER_SAISON[1999].map(e => e[0]);
  const r = b99.filter(n => a95.has(n)).length / b99.length;
  if (r > 0.5) fail("1995 et 1999 partagent " + Math.round(r * 100) + " % de leurs noms");
  else ok("à quatre ans d'écart (1995 / 1999), " + Math.round(r * 100) + " % de noms en commun");
  // un même homme ne garde pas la même note dix ans de suite
  const notes = {}; for (const an of ans) for (const e of api.VIVIER_SAISON[an]) (notes[e[0]] = notes[e[0]] || []).push(e[3]);
  const figes = Object.keys(notes).filter(n => notes[n].length >= 4 && new Set(notes[n]).size === 1);
  if (figes.length) fail("note figée sur 4 étés ou plus : " + figes.join(", ")); else ok("aucune note figée sur quatre étés");
}

/* ===== D) La relève à chaque intersaison, puis le relais après la dernière liste ===== */
console.log("D) Carrière 2004-05 → 2010-11 : la liste suit l'été, puis le relais");
try {
  api.nouvellePartie(api.SAISONS["2004-05"].d1[0], "2004-05");
  for (let s = 0; s < 6; s++) {
    for (let d = 0; d < 38; d++) api.jouerJournee();
    const G = api.getG(); G.vire = null;
    api.intersaison();
    const an = api.anneeJeu(), G2 = api.getG();
    if (api.VIVIER_SAISON[an]) { const { faux } = conforme(G2, an, "été " + an); if (!faux.length) ok("été " + an + " : vivier relevé sur la liste de l'année (" + noms(G2).length + " noms)"); }
    else {
      const v = noms(G2);
      if (v.length < 20) fail("été " + an + " (après la dernière liste) : vivier maigre (" + v.length + ")");
      else if (G2.rapport.length !== 4) fail("été " + an + " : " + G2.rapport.length + " cartes");
      else ok("été " + an + " : l'ancien vieillissement prend le relais (" + v.length + " noms)");
    }
  }
} catch (e) { fail("exception carrière : " + e.stack); }

/* ===== E) Une sauvegarde d'avant v1.69 ===== */
console.log("E) Reprise d'une vieille sauvegarde");
try {
  api.nouvellePartie(api.SAISONS["2003-04"].d1[0], "2003-04");
  const G = api.getG();
  G.vivier = { "Pépite de Division 2": [["D. Sommeil", "D", 29, 81, 81, "SM Caen (D2)"]], "En froid avec son club — décote": [["R. Baggio", "A", 36, 70, 70, "Milan AC, barré par la concurrence"]] };
  delete G._vivierAn;
  api.migre();
  const v = noms(G);
  if (v.some(e => e[0] === "D. Sommeil")) fail("la vieille sauvegarde garde Sommeil à Caen");
  else conforme(G, 2003, "sauvegarde reprise").faux.length || ok("le vivier est refait sur la liste 2003 au chargement");
} catch (e) { fail("exception migration : " + e.stack); }

/* ===== E bis) Jamais un joueur de son propre championnat (v3.92) ===== */
console.log("E bis) Le recruteur ne propose personne de votre club ni de votre championnat");
try {
  let vus = 0; const faux = new Set();
  const regarde = (G, o, ou) => { vus++; const c = api.clubDuLieu(o.j.lieu); if (c && (c.id === G.monClub || o.type !== "Pépite de Division 2")) faux.add(ou + " : " + o.j.nom + " (" + o.j.lieu + ")"); };
  for (const k in api.SAISONS) for (const id of [api.SAISONS[k].d1[0], k === "ANG-2008-09" ? "MUN" : k === "ITA-1995-96" ? "BRS" : api.SAISONS[k].d2[0]]) {
    api.nouvellePartie(id, k); const G = api.getG();
    for (let n = 0; n < 40; n++) {
      const R = api.genRapport(); if (R.length !== 4) faux.add(k + " : " + R.length + " cartes");
      for (const o of R) regarde(G, o, k + " " + id);
      const f = api.genFlashLibre(); if (f) regarde(G, f, k + " " + id + " (coup à faire)");
    }
  }
  if (faux.size) fail([...faux].slice(0, 8).join(" ; ")); else ok(vus + " offres relues sur toutes les saisons");
  // le cas signalé, et la partie déjà commencée qui porte encore la carte
  api.nouvellePartie("MUN", "ANG-2008-09"); const G = api.getG();
  if (!api.clubDuLieu("Manchester Utd") || api.clubDuLieu("Manchester Utd").id !== "MUN") fail("« Manchester Utd » n'est pas reconnu");
  // v3.93 : Berbatov est dans l'effectif de United, donc hors du vivier ; la carte d'une partie commencée avant se refait à la main
  const b = ["D. Berbatov", "A", 27, 85, 85, "Manchester Utd"];
  if (noms(G).some(e => e[0] === "D. Berbatov")) fail("Berbatov est à la fois à Manchester United et au vivier");
  else {
    G.rapport[2] = { j: api.joueurDeVivier(b, "International confirmé"), type: "International confirmé", prix: 99e6 };
    api.migre();
    if (api.getG().rapport.some(o => o.j.nom === "D. Berbatov") || api.getG().rapport.length !== 4) fail("la partie en cours garde Berbatov");
    else ok("Berbatov n'est plus proposé à Manchester United, partie en cours comprise");
  }
} catch (e) { fail("exception propre championnat : " + e.stack); }

/* ===== F) Zéro tiret long, nationalités ===== */
console.log("F) Ce que la carte affiche");
try {
  let tirets = [];
  for (const k of ["1993-94", "1997-98", "2004-05"]) {
    api.nouvellePartie(api.SAISONS[k].d1[0], k);
    for (const t in api.getG().vivier) if (/—/.test(t)) tirets.push(t);
    for (const e of noms(api.getG())) if (/—/.test(e[5])) tirets.push(e[5]);
  }
  if (tirets.length) fail("tiret long sur une carte : " + [...new Set(tirets)].join(" | ")); else ok("aucun tiret long dans les profils ni les clubs");
  const z = api.joueurDeVivier(["Z. Zidane", "M", 25, 89, 91, "Juventus"], "Français de l'étranger");
  const h = api.joueurDeVivier(["T. Henry", "A", 26, 92, 92, "Arsenal"], "Vétéran en fin de carrière");
  const r = api.joueurDeVivier(["Ronaldo", "A", 21, 92, 97, "Inter Milan"], "International confirmé");
  if (z.nat !== "FR" || h.nat !== "FR" || r.nat !== "ETR") fail("nationalités : Zidane " + z.nat + ", Henry " + h.nat + ", Ronaldo " + r.nat);
  else ok("Zidane et Henry signent Français, Ronaldo étranger");
} catch (e) { fail("exception affichage : " + e.stack); }

/* ===== Les Anglais de l'étranger (ANG-F a, v1.98) ===== */
console.log("Les Anglais de l'étranger : vus de Liverpool, les compatriotes sont anglais");
try {
  const VA = api.VIVIER_SAISON_ANG, ans = Object.keys(VA).map(Number);
  if (!(ans.length === 20 && ans.every(a => a >= 1990 && a <= 2009 && VA[a].length >= 1))) fail("il manque des étés aux Anglais de l'étranger : " + ans.join(","));
  else ok("vingt étés, de 1990 à 2009, chacun avec au moins un Anglais de l'étranger");
  const malForme = []; for (const a of ans) for (const e of VA[a]) if (e.length !== 8 || e[6] !== "ANG" || !e[7] || /—/.test(e[5])) malForme.push(a + " " + e[0]);
  if (malForme.length) fail("entrées mal formées : " + malForme.join(", ")); else ok("toutes au format de VIVIER_SAISON, drapeau « ANG », prénom renseigné");
  // carrière anglaise 1995 : la catégorie des compatriotes ne contient QUE des Anglais, dite « Anglais de l'étranger »
  const k = Object.keys(api.SAISONS).find(c => api.SAISONS[c].pays === "ANG" && api.SAISONS[c].an === 1995);
  api.nouvellePartie(api.SAISONS[k].d1[5], k);
  const G = api.getG(), comp = (G.vivier["Français de l'étranger"] || []).map(e => e[0]);
  const nomsA = new Set(VA[1995].map(e => e[0]));
  if (!comp.length || comp.some(n => !nomsA.has(n))) fail("compatriotes d'une carrière anglaise : " + comp.join(", "));
  else ok("carrière anglaise : la catégorie des compatriotes ne porte que des Anglais (" + comp.join(", ") + ")");
  if (noms(G).some(e => e[0] === "D. Deschamps" || e[0] === "M. Desailly") && comp.some(n => /Deschamps|Desailly/.test(n))) fail("un Français reste compatriote en Angleterre");
  if (api.libProfil("Français de l'étranger") !== "Anglais de l'étranger" || api.libProfil("Pépite de Division 2") !== "Pépite de Division One")
    fail("libellés anglais : " + api.libProfil("Français de l'étranger") + " / " + api.libProfil("Pépite de Division 2"));
  else ok("affichés « Anglais de l'étranger » et « Pépite de Division One », la clé de sauvegarde ne bouge pas");
  const g = api.joueurDeVivier(G.vivier["Français de l'étranger"][0], "Français de l'étranger");
  const d = (G.vivier["International confirmé"] || []).find(e => e[0] === "D. Deschamps") || (G.vivier["Français en quête de come-back"] || []).find(e => e[0] === "D. Deschamps");
  if (g.nat !== "ANG") fail(g.nom + " signe " + g.nat + " au lieu de ANG"); else ok(g.nom + " signe Anglais");
  if (d && api.joueurDeVivier(d, "International confirmé").nat !== "FR") fail("Deschamps ne signe plus Français vu d'Angleterre");
  // carrière française : aucun nom propre aux Anglais de l'étranger, et le libellé reste la clé
  api.nouvellePartie(api.SAISONS["1995-96"].d1[0], "1995-96");
  const fr = new Set(noms(api.getG()).map(e => e[0])), seulsA = [...nomsA].filter(n => !api.VIVIER_SAISON[1995].some(e => e[0] === n));
  if (seulsA.some(n => fr.has(n))) fail("un Anglais de l'étranger s'invite dans une carrière française : " + seulsA.filter(n => fr.has(n)).join(", "));
  else if (api.libProfil("Français de l'étranger") !== "Français de l'étranger") fail("le libellé français a bougé");
  else ok("carrière française : pas un nom de plus, et « Français de l'étranger » reste tel quel");
} catch (e) { fail("exception Anglais de l'étranger : " + e.stack); }

/* ===== Les Italiens de l'étranger (ITA-F a, v2.86) ===== */
console.log("Les Italiens de l'étranger : vus de Turin, les compatriotes sont italiens");
try {
  const VI = api.VIVIER_SAISON_ITA, ans = Object.keys(VI).map(Number);
  if (!(ans.length === 20 && ans.every(a => a >= 1990 && a <= 2009))) fail("les étés des Italiens de l'étranger : " + ans.join(","));
  else ok("vingt étés, de 1990 à 2009");
  /* Les trois joueurs FICTIFS de l'été 1993 (décision de l'auteur « 1A » du 20/11/2026, ajoutés le 21/11/2026 par ITA 1993-94)
     ne sont pas des Italiens de l'étranger réels : l'été 1993 doit rester sans AUCUN homme réel, ce que vérifie la ligne suivante. */
  const FICTIFS_1993 = new Set(["R. Scarpellotti", "D. Mazzolarini", "C. Cardellotti"]);
  const vides = ans.filter(a => !VI[a].filter(e => !(a === 1993 && FICTIFS_1993.has(e[0]))).length);
  if (vides.join() !== "1993") fail("étés vides inattendus : " + vides.join(",")); else ok("un seul été vide, 1993, où aucun Italien ne joue à l'étranger");
  const malForme = []; for (const a of ans) for (const e of VI[a]) if (e.length !== 8 || e[6] !== "ITA" || !e[7] || /—/.test(e[5]) || !"GDMA".includes(e[1]) || e[3] > e[4]) malForme.push(a + " " + e[0]);
  if (malForme.length) fail("entrées mal formées : " + malForme.join(", ")); else ok("toutes au format de VIVIER_SAISON, drapeau « ITA », prénom renseigné, note sous le potentiel");
  const doublons = []; for (const a of ans) { const v = VI[a].map(e => e[0]); if (new Set(v).size !== v.length) doublons.push(a); }
  if (doublons.length) fail("un joueur deux fois le même été : " + doublons.join(",")); else ok("aucun joueur en double dans un été");
  // une carrière italienne d'essai en 1997 (l'été le plus garni), sur les clubs d'ITA-A
  const ids = api.CLUBS_ITA.map(c => c.id), S = api.SIEGES_ITA[1997], CLE = "ITA-ESSAI-REC";
  api.SAISONS[CLE] = { pays: "ITA", an: 1997, titre: "1997-98", nom: "Essai", d1: ids.slice(0, 18), d2: ids.slice(18, 38), starsD1: {}, starsD2: {},
    euroC1: S.C1, euroC2: S.C2, euroC3: S.C3, sous: "Essai" };
  api.nouvellePartie(ids[3], CLE);
  const G = api.getG(), comp = (G.vivier["Français de l'étranger"] || []).map(e => e[0]);
  const nomsI = new Set(VI[1997].map(e => e[0]));
  if (!comp.length || comp.some(n => !nomsI.has(n))) fail("compatriotes d'une carrière italienne : " + comp.join(", "));
  else ok("carrière italienne : la catégorie des compatriotes ne porte que des Italiens (" + comp.length + ", dont " + comp.slice(0, 3).join(", ") + ")");
  if (api.libProfil("Français de l'étranger") !== "Italien de l'étranger" || api.libProfil("Pépite de Division 2") !== "Pépite de Serie B")
    fail("libellés italiens : " + api.libProfil("Français de l'étranger") + " / " + api.libProfil("Pépite de Division 2"));
  else ok("affichés « Italien de l'étranger » et « Pépite de Serie B », la clé de sauvegarde ne bouge pas");
  const g = api.joueurDeVivier(G.vivier["Français de l'étranger"][0], "Français de l'étranger");
  if (g.nat !== "ITA") fail(g.nom + " signe " + g.nat + " au lieu de ITA"); else ok(g.nom + " signe Italien");
  delete api.SAISONS[CLE];
  // carrière anglaise : Zola, à Chelsea, n'est pas un compatriote ; signé quand même, il reste italien
  const k = Object.keys(api.SAISONS).find(c => api.SAISONS[c].pays === "ANG" && api.SAISONS[c].an === 1997);
  if (k) {
    api.nouvellePartie(api.SAISONS[k].d1[2], k);
    const compA = (api.getG().vivier["Français de l'étranger"] || []).map(e => e[0]);
    if (compA.some(n => nomsI.has(n) && !api.VIVIER_SAISON_ANG[1997].some(e => e[0] === n))) fail("un Italien devient compatriote en Angleterre");
    else ok("carrière anglaise : aucun Italien parmi les compatriotes");
  }
  if (api.joueurDeVivier(["G. Zola", "A", 31, 85, 85, "Chelsea"], "International confirmé").nat !== "ITA") fail("Zola ne signe pas Italien vu d'ailleurs");
  else ok("vu d'ailleurs, Zola signe Italien et non « étranger » anonyme");
  // carrière française : aucun nom propre aux Italiens de l'étranger
  api.nouvellePartie(api.SAISONS["1995-96"].d1[0], "1995-96");
  const fr = new Set(noms(api.getG()).map(e => e[0])), seulsI = [...new Set(VI[1995].map(e => e[0]))].filter(n => !api.VIVIER_SAISON[1995].some(e => e[0] === n));
  if (seulsI.some(n => fr.has(n))) fail("un Italien de l'étranger s'invite dans une carrière française : " + seulsI.filter(n => fr.has(n)).join(", "));
  else ok("carrière française : pas un nom de plus");
} catch (e) { fail("exception Italiens de l'étranger : " + e.stack); }

/* ===== Les pépites de Serie B (ITA-F d, v2.88) ===== */
console.log("Les pépites de Serie B : de vrais jeunes Italiens, sous la clé de toujours");
try {
  const VP = api.VIVIER_PEPITES_ITA, ans = Object.keys(VP).map(Number);
  if (!(ans.length === 20 && ans.every(a => a >= 1990 && a <= 2009 && VP[a].length >= 1))) fail("étés des pépites : " + ans.join(","));
  else ok("vingt étés, chacun avec au moins une pépite de Serie B");
  const mal = []; for (const a of ans) for (const e of VP[a]) if (e.length !== 8 || e[6] !== "ITA" || (!e[7] && /^\p{Lu}\. /u.test(e[0])) /* écrit en toutes lettres, le nom porte déjà son prénom (v3.86) */ || !/\(Serie B\)$/.test(e[5]) || e[3] > e[4] || a - e[2] > 24 || /—/.test(e[5])) mal.push(a + " " + e[0]);
  if (mal.length) fail("pépites mal formées : " + mal.join(", ")); else ok("format tenu, club suivi de « (Serie B) », vingt-quatre ans au plus");
  const ids = api.CLUBS_ITA.map(c => c.id), S = api.SIEGES_ITA[1995], CLE = "ITA-ESSAI-PEP";
  api.SAISONS[CLE] = { pays: "ITA", an: 1995, titre: "1995-96", nom: "Essai", d1: ids.slice(0, 18), d2: ids.slice(18, 38), starsD1: {}, starsD2: {},
    euroC1: S.C1, euroC2: S.C2, euroC3: S.C3, sous: "Essai" };
  api.nouvellePartie(ids[3], CLE);
  const G = api.getG(), pep = (G.vivier["Pépite de Division 2"] || []).map(e => e[0]);
  const attendus = VP[1995].map(e => e[0]);
  if (!attendus.every(n => pep.includes(n))) fail("pépites d'une carrière italienne 1995 : " + pep.join(", "));
  else ok("carrière italienne 1995 : Pirlo, Gattuso et les autres sont dans le vivier (" + pep.length + ")");
  const p = api.joueurDeVivier(G.vivier["Pépite de Division 2"].find(e => e[0] === "A. Pirlo"), "Pépite de Division 2");
  if (p.nat !== "ITA" || p.age !== 16) fail("Pirlo signe " + p.nat + " à " + p.age + " ans"); else ok("Pirlo signe Italien, à seize ans");
  if (api.libProfil("Pépite de Division 2") !== "Pépite de Serie B") fail("libellé : " + api.libProfil("Pépite de Division 2")); else ok("affichée « Pépite de Serie B »");
  delete api.SAISONS[CLE];
  api.nouvellePartie(api.SAISONS["1995-96"].d1[0], "1995-96");
  const fr = (api.getG().vivier["Pépite de Division 2"] || []).map(e => e[0]);
  if (fr.some(n => attendus.includes(n))) fail("une pépite italienne dans une carrière française"); else ok("carrière française : aucune pépite italienne");
} catch (e) { fail("exception pépites de Serie B : " + e.stack); }

console.log(FAILS ? "\n" + FAILS + " échec(s)" : "\nTout est vert.");
process.exit(FAILS ? 1 : 0);
