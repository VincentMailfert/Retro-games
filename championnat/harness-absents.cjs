/* Harnais headless : UN ABSENT SE VOIT AVANT DE SIGNER (v3.82, retour de l'auteur du 22/12/2026 : une recrue achetée
   alors qu'elle était blessée pour sept journées, sans que rien ne le dise). On rend les VRAIS écrans (hors mode test
   pour les fenêtres), on relit le HTML posé, et on vérifie que chacun dit la blessure et la suspension, et se tait
   pour un joueur disponible.   Usage : node harness-absents.cjs [chemin/index.html]                                */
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
const api = new Function(script + "\n;return {nouvellePartie,clubById,acheter,modalPret,ouvreFiche,ecranMercato,ecranClubVue,panneauFlash,ouvreMarche,onze,refusEmprunt,filtre:()=>MERCF,getG:()=>G};")();
let FAILS = 0; const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) FAILS++; };
const fiche = () => els.fiche.innerHTML, vide = () => { els.fiche.innerHTML = ""; };
api.nouvellePartie("LEH"); const G = api.getG(); G.journee = 2; G.budget = 9e8;
const v = G.clubs.find(c => c.id !== G.monClub && c.joueurs.some(j => j.pos !== "G" && !api.refusEmprunt(j) && !api.onze(c).includes(j)));
const j = v.joueurs.find(x => x.pos !== "G" && !api.refusEmprunt(x));
const nom0 = j.nom.split(" ").pop(); // le nom de famille : la fiche écrit le prénom en entier
const essai = (nom, rendu) => {
  j.bless = 0; j.susp = 0; const h0 = rendu(); ok(h0.includes(nom0) && !/blessé \d|Blessé<|suspendu \d|Suspendu</.test(h0), nom + " : rien pour un joueur disponible");
  j.bless = 7; ok(/blessé 7 j\.|Blessé, indisponible encore 7 journées\"|Blessé<\/b>, indisponible encore 7 journées/.test(rendu()), nom + " : la blessure de 7 journées est dite");
  j.bless = 0; j.susp = 1; ok(/suspendu 1 j\.|Suspendu encore 1 journée\"|Suspendu<\/b> encore 1 journée\./.test(rendu()), nom + " : la suspension d'une journée est dite");
  j.susp = 0; };
for (const c of G.clubs.concat(G.autre || [])) for (const x of c.joueurs) { x.bless = 0; x.susp = 0; }
essai("liste du mercato", () => { api.filtre().txtF = nom0; api.filtre().sel = null; api.ecranMercato(); return els.listeM.innerHTML; });
essai("fiche du mercato", () => { api.filtre().sel = j.uid; api.ecranMercato(); return els.ficheM.innerHTML; });
essai("effectif d'un club adverse", () => { let h = ""; const app = els.app || document.getElementById("app"); app.innerHTML = ""; api.ecranClubVue(v.id); for (const k in els) if (/Retour au classement/.test(els[k].innerHTML)) h += els[k].innerHTML; return h; });
essai("fiche d'un joueur", () => { vide(); api.ouvreFiche(j); return fiche(); });
essai("fenêtre de prêt", () => { vide(); api.modalPret(j, "in"); return fiche(); });
G.flash = { kind: "solde", club: v.id, uid: j.uid, prix: 1e6, plein: 2e6, motif: "essai", jour: G.journee };
essai("coup à faire", () => api.panneauFlash());
window.__TEST__ = false;
essai("confirmation d'achat", () => { vide(); api.acheter(j); return fiche(); });
essai("marché de la semaine", () => { vide(); G._marcheVu = null; api.ouvreMarche(() => {}); return fiche(); });
console.log(FAILS ? `\n${FAILS} ÉCHEC(S)` : "\nTOUT EST VERT"); process.exit(FAILS ? 1 : 0);
