/* Harnais de validation — LA NATIONALITÉ DES JOUEURS (essai du 23/12/2026, France 2003-04)
   A) la table se tient : un homme, un pays, un drapeau dessiné et un article pour chaque pays
   B) la saison 2003-04 est couverte en entier, et les repères connus sont justes
   C) les homonymes et les inconnus n'ont pas de drapeau
   D) chacun est appelé par son pays, et l'été 2006 comme l'été 2018 ne sacrent que les Français
   Usage : node harness-nationalites.cjs                                                              */
const fs = require("fs"), path = require("path");
let tete = fs.readFileSync(path.join(__dirname, "harness-pays.cjs"), "utf8");
tete = tete.slice(tete.indexOf("const html"), tete.indexOf("const api = "));
const api = new Function("fs", "path", "__dirname", tete +
  'return new Function(script+"\\n;return {PAYS,SAISONS,LEGENDES:typeof LEGENDES===\'undefined\'?[]:LEGENDES,NATIONS_JOUEURS,NATIONS_LE,NATIONS_DRAP,NAT_PAR_NOM,natDuNom,natConnue,natSel,drapNat,drapJ,nomNation,nouvellePartie,selections,getG:()=>G};")();')(fs, path, __dirname);
let FAILS = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };

console.log("A) La table");
{
  const vus = new Map(), doubles = [], faux = [];
  for (const k in api.NATIONS_JOUEURS) for (const e of api.NATIONS_JOUEURS[k].split("|")) {
    if (!/^[^\/|]+\/\d\d$/.test(e)) faux.push(k + ":" + e);
    const n = e.slice(0, e.lastIndexOf("/")); if (vus.has(n)) doubles.push(n); vus.set(n, k);
  }
  ok(!faux.length, "toutes les entrées ont la forme nom/année" + (faux.length ? " : " + faux.slice(0, 5) : ""));
  ok(!doubles.length, `aucun nom rangé dans deux pays (${vus.size} noms)` + (doubles.length ? " : " + doubles : ""));
  const nus = Object.keys(api.NATIONS_JOUEURS).filter(k => !api.NATIONS_LE[k] || !api.nomNation(k) || !/<svg/.test(api.drapNat(k)));
  ok(!nus.length, `les ${Object.keys(api.NATIONS_JOUEURS).length} pays ont un nom et un drapeau` + (nus.length ? " : " + nus : ""));
  const casse = Object.keys(api.NATIONS_JOUEURS).filter(k => /NaN|undefined|\*|<\/?\w[^>]*</.test(api.drapNat(k)));
  ok(!casse.length, "aucun dessin cassé" + (casse.length ? " : " + casse : ""));
}
console.log("B) France 2003-04");
{
  const S = api.SAISONS["2003-04"], sans = []; let n = 0;
  for (const t of [S.starsD1, S.starsD2]) for (const c in t) for (const j of t[c]) if (S.d1.includes(c) || S.d2.includes(c)) { n++; if (!api.natDuNom(j[0], j[2], 2003)) sans.push(j[0]); }
  ok(n === 760 || n > 700, `${n} joueurs lus`); ok(!sans.length, "tous ont un pays" + (sans.length ? " : " + sans : ""));
  const rep = { "D. Drogba": "CIV", "Juninho": "BRA", "F. Barthez": "FR", "Mido": "EGY", "D. Van Buyten": "BEL", "F. Morientes": "ESP", "D. Prso": "CRO", "E. Adebayor": "TOG", "P. Evra": "FR", "J.-C. Darcheville": "FR", "Pauleta": "POR", "M. Essien": "GHA", "É. Carrière": "FR", "S. Nonda": "COD" };
  for (const k in rep) ok((api.NAT_PAR_NOM.get(k) || [])[0] === rep[k], `${k} : ${(api.NAT_PAR_NOM.get(k) || ["absent"])[0]}`);
}
console.log("C) Homonymes et inconnus");
ok(api.natDuNom("Edmílson", 26, 1997) === null && api.natDuNom("Edmílson", 27, 2003) === "BRA", "l'Edmílson du PSG de 1997 n'est pas celui de Lyon");
ok(api.natDuNom("M. Diallo", 29, 2015) === null, "le M. Diallo de Guingamp n'est pas celui de Nantes");
ok(api.natDuNom("Zz Inconnu", 25, 2003) === null && api.drapNat(null) === "", "un inconnu n'a pas de drapeau");
console.log("D) Les sélections");
{
  const joue = (c, k) => { api.nouvellePartie(c, k); const G = api.getG(), m = G.clubs.find(x => x.id === c); m.joueurs.forEach(j => { j.selA = j.selEsp = j.selVu = false; }); return [G, m]; };
  let [G, m] = joue("OM", "2003-04");
  const d = m.joueurs.find(j => j.nom === "D. Drogba"), b = m.joueurs.find(j => j.nom === "F. Barthez");
  d.age = 22; d.nom = "D. Drogba"; d.note = 86; const vraiAge = 25; // trop jeune de trois ans : l'année de naissance ne colle plus
  ok(api.natConnue(d) === null, "à trois ans d'écart, on ne dit plus rien");
  d.age = vraiAge; d.selVu = true; d.selA = false; G.news.length = 0;
  api.selections();
  ok(d.selA && G.news.some(x => /Drogba honore sa première sélection avec la Côte d'Ivoire/.test(x)), "Drogba est appelé par la Côte d'Ivoire : " + G.news.find(x => /Drogba/.test(x)));
  ok(b.selA && api.natSel(b) === "FR", "Barthez, par la France");
  ok(api.natSel(d) !== "FR", "Drogba ne sera pas champion avec la France");
  const gen = m.joueurs[3]; gen.reel = false; gen.nat = "FR"; ok(api.natConnue(gen) === "FR", "un joueur inventé est du pays");
  [G, m] = joue("PSG", "2015-16");
  const z = m.joueurs.find(j => j.nom === "Z. Ibrahimović"); if (z) ok(api.natConnue(z) === null || api.natConnue(z) === "SWE", "Ibrahimović n'est jamais annoncé français : " + api.natConnue(z));
}
console.log("E) Une ligne par joueur (demande de l'auteur du 23/12/2026)");
{
  const src = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  ok(/<td class="effNom">\$\{drapJ\(j,js\)\}\$\{esc\(j\.nom\)\}<\/td>/.test(src), "dans l'effectif, la case du nom ne porte que le drapeau et le nom");
  ok(!/absNom|effSt\b/.test(src), "plus rien ne s'écrit sous un nom");
}
console.log(FAILS ? `\n${FAILS} ÉCHEC(S)` : "\nTout est vert"); process.exit(FAILS ? 1 : 0);
