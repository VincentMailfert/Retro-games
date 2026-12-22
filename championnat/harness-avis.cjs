/* Harnais headless : L'AVIS DU RECRUTEUR (v3.83, retour de l'auteur du 22/12/2026 : Tévez et Luyindula lisaient la même phrase).
   Les étoiles suivent le plafond, la phrase le chemin qui reste.   Usage : node harness-avis.cjs [chemin/index.html] */
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(process.argv[2] || path.join(__dirname, "index.html"), "utf8");
const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
const els = {};
function el() { const e = { innerHTML: "", style: {}, dataset: {}, value: "", classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
  querySelector: () => el(), querySelectorAll: () => [], addEventListener() {}, removeEventListener() {}, appendChild() {}, setAttribute() {}, getAttribute() { return null; },
  insertAdjacentHTML(_p, h) { e.innerHTML += h; }, focus() {}, remove() {}, closest() { return null; }, scrollTo() {}, getContext() { return null; }, getBoundingClientRect() { return { width: 0, height: 0, top: 0, left: 0 }; } }; return e; }
const ls = { _m: {}, getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } };
global.document = { getElementById: id => els[id] || (els[id] = el()), querySelector: () => el(), querySelectorAll: () => [], createElement: () => el(), addEventListener() {}, removeEventListener() {}, body: el(), head: el(), documentElement: el() };
global.window = { __TEST__: true, addEventListener() {}, removeEventListener() {}, localStorage: ls, location: { href: "", search: "", hash: "" }, matchMedia: () => ({ matches: false, addEventListener() {} }), scrollTo() {} };
global.localStorage = ls; global.navigator = { userAgent: "harness" }; global.location = global.window.location;
global.requestAnimationFrame = () => 0; global.cancelAnimationFrame = () => {}; global.getComputedStyle = () => ({});
const api = new Function(script + "\n;return {nouvellePartie,avisRecruteur,ouvreFiche,ecranMercato,filtre:()=>MERCF,getG:()=>G};")();
let FAILS = 0; const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
api.nouvellePartie("LEH"); const G = api.getG(); G.staff = {};
const J = (age, note, pot, plus) => Object.assign({ age, note, pot, pos: "A", club: "EXT" }, plus);
const avis = (...a) => api.avisRecruteur(J(...a)), et = s => (s.match(/★/g) || []).length;
const tevez = avis(19, 78, 89), luy = avis(24, 75, 84), messi = avis(22, 93, 97);
console.log("  Tévez : " + tevez + "\n  Luyindula : " + luy + "\n  Messi, 22 ans : " + messi);
ok(et(tevez) === 4 && /19 ans/.test(tevez), "Tévez : quatre étoiles, et son âge");
ok(et(luy) === 2 && /faudra un coach/.test(luy), "Luyindula : deux étoiles, et il lui faut un coach");
ok(et(messi) === 5 && /pas fini/.test(messi), "Messi à 22 ans : cinq étoiles");
G.staff = { attaque: { tier: 2, salaire: 1 } };
ok(/Votre coach/.test(avis(24, 75, 84, { club: G.monClub })), "avec un coach d'attaque chez vous, la phrase le dit");
ok(/faudra un coach/.test(avis(24, 75, 84)), "le coach ne compte pas pour le joueur d'un autre club"); G.staff = {};
let mono = true, propre = true, vu = new Set();
for (let age = 16; age <= 38; age++) for (let note = 30; note <= 99; note++) { let av = -1;
  for (let pot = note; pot <= 99; pot++) { const s = avis(age, note, pot), n = et(s); if (n < av) mono = false; av = n; vu.add(s.replace(/\d+/, "N"));
    if (/undefined|NaN|—|\.\./.test(s) || !/\.$/.test(s)) propre = false; } }
ok(mono, "un plafond plus haut ne donne jamais moins d'étoiles"); ok(propre, "toutes les phrases sont propres (" + vu.size + " différentes)");
ok(et(avis(29, 80, 94)) === 2, "à 29 ans, seule la note compte");
ok(et(avis(24, 90, 88)) === 4, "un joueur au-dessus de son plafond garde le niveau de sa note");
const v = G.clubs.find(c => c.id !== G.monClub).joueurs[0]; Object.assign(v, { age: 19, note: 78, pot: 89 });
api.ouvreFiche(v); ok(els.fiche.innerHTML.includes("★★★★ Il a tout"), "la fiche du joueur affiche l'avis");
G.journee = 2; api.filtre().sel = v.uid; api.ecranMercato(); ok(els.ficheM.innerHTML.includes("★★★★ Il a tout"), "la fiche du mercato affiche l'avis");
console.log(FAILS ? `\n${FAILS} ÉCHEC(S)` : "\nTOUT EST VERT"); process.exit(FAILS ? 1 : 0);
