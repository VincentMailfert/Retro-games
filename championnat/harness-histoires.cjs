/* Harnais headless : LES HISTOIRES DE LA SAISON (chantier/histoires, 29/12/2026)
   A) le feuilleton « Le rebouteux du chapiteau » : TOUS les chemins, dans trois pays, joueur présent, guéri, reblessé ou parti
   A2) le feuilleton « La cloche a disparu » : les trois coupables, toutes les routes, derby gagné, nul, perdu ou introuvable
   A3) le feuilleton « Le but a rétréci » : les trois inspections, avec et sans victoire, buteur présent ou parti
   A4) le feuilleton « La moustache du président » : sortis, toujours dedans ou retombés, avec le vrai classement
   B) les vingt-quatre incidents : tous les choix, les deux côtés de chaque pile ou face, effets bornés, conditions tenues
   C) chaque phrase vraie dans son contexte (score, série, adversaire, année)
   D) la sauvegarde : une carte en attente et un feuilleton en cours survivent à un rechargement, une vieille partie se relit
   E) un feuilleton vécu ne revient pas avant trois saisons
   F) des saisons entières jouées pour de vrai, chaque feuilleton mené à son dénouement
   Usage : node harness-histoires.cjs                                                                     */
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
function makeStub() {
  let stub; const fn = function () { return stub; };
  stub = new Proxy(fn, { get(_t, p) { if (p === Symbol.toPrimitive) return () => ""; if (p === "length") return 0; return stub; },
    set() { return true; }, apply() { return stub; }, has() { return true; }, construct() { return stub; } });
  return stub;
}
const ls = { _m: {}, get length() { return Object.keys(this._m).length; }, key(i) { return Object.keys(this._m)[i] ?? null; },
  getItem(k) { return this._m[k] ?? null; }, setItem(k, v) { this._m[k] = String(v); }, removeItem(k) { delete this._m[k]; } };
global.document = makeStub();
global.window = { __TEST__: true, addEventListener() {}, removeEventListener() {}, localStorage: ls, location: { href: "" }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
global.localStorage = ls; global.navigator = { userAgent: "harness" };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.getComputedStyle = () => makeStub(); global.requestAnimationFrame = () => 0; global.cancelAnimationFrame = () => {};
global.setTimeout = () => 0; global.setInterval = () => 0;
const api = new Function(script + "\n;return {nouvellePartie,jouerJournee,intersaison,migre,armeArc,appliqueArc,ARCS,INCIDENTS,SAISONS,clubById,classement," +
  "accorde,libChoix,relieIncident,tireIncident,dernierMatchClub,prochainMatchDe,refusDepart,sauvegardeLocale,chargeLocale,anneeJeu,MM,_etoileBlessee,_joueurArc,_derbyProche,_scoreDerby,_receptions,_prochaineReception,_avantCentre,cagesInviolees,preteurDe,matchsRestants,_matchsAvant,_dateApres,_enZoneRouge,ventreMou,rangDe,ordinal,moisJeu,RIVAL,lettreDeTravers," +
  "getG:function(){return G;},setG:function(x){G=x;}};")();
const { ARCS, INCIDENTS, SAISONS } = api;

let FAILS = 0;
const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { console.error("  ✗ " + m); FAILS++; } };
const vraiHasard = Math.random;
const avec = (h, fn) => { Math.random = typeof h === "function" ? h : () => h; try { return fn(); } finally { Math.random = vraiHasard; } };
const reel = fn => { window.__TEST__ = false; try { return fn(); } finally { window.__TEST__ = true; } };
const moi = () => api.clubById(api.getG().monClub);
const photo = () => JSON.stringify(api.getG()), remet = s => { api.setG(JSON.parse(s)); api.migre(); };

/* la photo légère, pour les milliers de chemins : votre club et les comptes, rien d'autre (la partie entière pèse un demi-mégaoctet) */
const COMPTES = ["tresorerie", "budget", "confiance", "reput", "buzz", "journee"];
const mini = () => { const G = api.getG(), c = moi(); return JSON.stringify({ k: COMPTES.map(x => G[x]), l: [G.presse.length, G.news.length], j: c.joueurs, f: c.forme }); };
const remini = s => { const G = api.getG(), o = JSON.parse(s), c = moi(); COMPTES.forEach((x, i) => { if (o.k[i] == null) delete G[x]; else G[x] = o.k[i]; });
  G.presse.splice(0, G.presse.length - o.l[0]); G.news.splice(0, G.news.length - o.l[1]); G.notifs = []; c.joueurs = o.j; c.forme = o.f; };

/* le relevé des textes : rien de cassé, pas de tiret long, pas de roman */
const FAUTES = new Set(), TEXTES = new Set();
function lis(t, ou, max) {
  const s = api.accorde(t); TEXTES.add(s);
  if (typeof t !== "string" || !t.trim()) FAUTES.add(ou + " : texte vide");
  if (/undefined|NaN|\[object|null|—|function|=>|\$\{/.test(s)) FAUTES.add(ou + " : " + s.slice(0, 120));
  if (/ {2}|\.\.\.\.| ,|(?<!\p{L})(?:de|à) les? (?!\p{Lu})(?=(?:club|président|stade|maire|vestiaire|joueurs)\b)/u.test(s)) FAUTES.add(ou + " (typographie) : " + s.slice(0, 120));
  if (s.length > max) FAUTES.add(ou + " : trop long (" + s.length + " signes)");
}
/* les ordres de grandeur du jeu, relevés sur les cartes d'avant */
const BORNES = { arg: 1.5e6, moral: 10, reput: 6, conf: 10, buzz: 2, moralJ: 12, egoJ: 2, noteJ: 2, blessJ: 11 };
function bornes(e, ou) { for (const k in e || {}) { if (k === "presse") { lis(e[k], ou + " presse", 160); continue; }
  if (!(k in BORNES)) FAUTES.add(ou + " : effet inconnu « " + k + " »"); else if (!Number.isFinite(e[k]) || Math.abs(e[k]) > BORNES[k]) FAUTES.add(ou + " : effet hors bornes " + k + " " + e[k]); } }
function saine(ou) { const G = api.getG(), c = moi();
  if (![G.tresorerie, G.budget, G.confiance, G.reput].every(Number.isFinite)) FAUTES.add(ou + " : un compte du club n'est plus un nombre");
  if (G.confiance < 0 || G.confiance > 100 || G.reput < 0 || G.reput > 100 || (G.buzz || 0) > 4) FAUTES.add(ou + " : jauge du club hors de 0-100");
  for (const j of c.joueurs) if (!(j.moral >= 5 && j.moral <= 100) || !(j.bless >= 0) || !Number.isFinite(j.note)) FAUTES.add(ou + " : joueur cassé " + j.nom); }

const cleDe = (pays, an) => Object.keys(SAISONS).find(k => (SAISONS[k].pays || "FR") === pays && SAISONS[k].an === an);
const DECORS = [["FR", 1995], ["FR", 2015], ["ANG", 1998], ["ITA", 1996]].map(([p, a]) => [p, a, cleDe(p, a)]);
function ouvre(cle, n, rang) { api.nouvellePartie(SAISONS[cle].d1[rang || 0], cle); for (let i = 0; i < n; i++) api.jouerJournee(); const G = api.getG(); G.vire = null; G.incident = null; G.confPresse = null; G.arc = null; return G; }

/* ===== A) le feuilleton, tous les chemins ===== */
console.log("A) Le rebouteux du chapiteau, tous les chemins");
const A = ARCS.chapiteau, FINS = new Set(); let chemins = 0, vusEtats = new Set();
{
  // entre deux chapitres : ce que la partie a pu faire (gagner ou pas, guérir, se reblesser, vendre l'homme)
  const suites = [
    ["gagné, le temps passe", (a, g) => { moi().forme.push(1, 0); const j = api._joueurArc(a); if (j) j.bless = Math.max(0, j.bless - g); }],
    ["pas gagné, le temps passe", (a, g) => { moi().forme.push(0, -1); const j = api._joueurArc(a); if (j) j.bless = Math.max(0, j.bless - g); }],
    ["guéri d'un coup", a => { moi().forme.push(-1); const j = api._joueurArc(a); if (j) j.bless = 0; }],
    ["reblessé", a => { moi().forme.push(1); const j = api._joueurArc(a); if (j) j.bless = 3; }],
    ["une seule journée d'infirmerie", a => { moi().forme.push(-1); const j = api._joueurArc(a); if (j) j.bless = 1; }],
    ["vendu", a => { moi().joueurs = moi().joueurs.filter(j => j.uid !== a.uid); }],
  ];
  const joue = (beat, a, prof, trace) => {
    const b = A.beats[beat](a); if (!b) { FAUTES.add("chapitre " + beat + " vide"); return; }
    lis(b.txt, "chapitre " + beat, 480);
    if (!(b.choix.length >= 2 && b.choix.length <= 3)) FAUTES.add(beat + " : " + b.choix.length + " choix");
    const j = api._joueurArc(a);
    if (j && beat !== "b1" && /déjà debout|est de retour|a tenu\./.test(b.txt) && j.bless > 0) FAUTES.add(beat + " : dit guéri un homme encore blessé");
    if (j && /encore \d+ journées|encore une journée/.test(b.txt)) { const n = /une journée/.test(b.txt) ? 1 : +/encore (\d+)/.exec(b.txt)[1]; if (n !== j.bless) FAUTES.add(beat + " : annonce " + n + " journées, il en reste " + j.bless); }
    if (/a gagné|une victoire, et/.test(b.txt) && !moi().forme.slice(a.mark || 0).includes(1)) FAUTES.add(beat + " : parle d'une victoire qui n'a pas eu lieu");
    if (/plus gagné|pas de victoire|pas une victoire/.test(b.txt) && moi().forme.slice(a.mark || 0).includes(1)) FAUTES.add(beat + " : oublie une victoire");
    const depart = mini();
    b.choix.forEach((c, i) => { const deja = new Set(); [0.01, 0.55, 0.99].forEach(h => {
      remini(depart); const x = JSON.parse(JSON.stringify(a)), ou = beat + "/" + c.lib.slice(0, 30);
      lis(c.lib, ou, 75);
      const out = avec(h, () => A.beats[beat](x).choix[i].go(x)); // le chapitre relu sur l'état du moment, comme à l'écran
      if (mini() !== depart) FAUTES.add(ou + " : go() a touché la partie");
      lis(out.res, ou + " (suite)", 330); bornes(out.eff, ou);
      const avant = api._joueurArc(x), b0 = avant && avant.bless;
      api.appliqueArc(x, out); saine(ou);
      const apres = api._joueurArc(x);
      if (/déclaré apte/.test(out.res) && !(apres && apres.bless === 0)) FAUTES.add(ou + " : dit apte un homme encore blessé");
      if (/Deux journées de gagnées/.test(out.res) && !(b0 - apres.bless === 2)) FAUTES.add(ou + " : deux journées promises, " + (b0 - apres.bless) + " rendues");
      if (/repart à l'infirmerie|Rechute\./.test(b.txt) && apres && !(apres.bless > 0) && !/temps de gagné/.test(out.res)) FAUTES.add(ou + " : une rechute sans blessure");
      const sig = JSON.stringify([out.res, out.eff, out.data, out.next]); if (deja.has(sig)) return; deja.add(sig); // les deux faces donnent la même suite
      if (!out.next) { FINS.add(out.res); chemins++; return; }
      if (prof >= 3 || !A.beats[out.next]) { FAUTES.add(ou + " : le feuilleton ne finit pas"); return; }
      const g = out.gap || 1; if (g < 1 || g > 5) FAUTES.add(ou + " : écart de " + g + " journées");
      x.mark = moi().forme.length; const apresChoix = mini();
      for (const [nom, fait] of suites) { remini(apresChoix); const y = JSON.parse(JSON.stringify(x)); fait(y, g); vusEtats.add(out.next + nom); joue(out.next, y, prof + 1, trace.concat(i)); }
    }); });
  };
  for (const [pays, an, cle] of DECORS) {
    const G = ouvre(cle, 9), star = moi().joueurs.slice().sort((x, y) => y.note - x.note)[1];
    moi().joueurs.forEach(j => { j.bless = 0; });
    if (A.cond()) FAUTES.add("s'arme sans blessé");
    star.bless = 3; if (A.cond()) FAUTES.add("s'arme pour trois journées");
    star.bless = 4; if (!A.cond()) FAUTES.add("ne s'arme pas pour quatre journées");
    const jr = G.journee; G.journee = 29; if (A.cond()) FAUTES.add("s'arme trop tard pour finir"); G.journee = jr;
    for (const n of pays === "FR" && an === 1995 ? [4, 6, 11] : [5]) { star.bless = n; const a = A.start(); a.mark = moi().forme.length; const p = mini(); joue("b1", a, 1, []); remini(p); }
    ok(true, `${pays} ${an} : parcouru depuis ${G.monClub}`);
  }
  // guéri à la boutique entre l'armement et l'ouverture
  const a = { uid: moi().joueurs[0].uid, nom: moi().joueurs[0].nom }; moi().joueurs[0].bless = 0; joue("b1", a, 3, []);
  ok(chemins > 1000, `${chemins} chemins menés jusqu'à un dénouement, jamais plus de trois chapitres`);
  ok(FINS.size >= 3, `${FINS.size} dénouements différents`);
}

/* ===== A2) la cloche, calée sur un vrai derby du calendrier ===== */
console.log("A2) La cloche a disparu, tous les chemins");
{
  const A = ARCS.cloche, FINS = new Set(); let chemins = 0, decors = 0;
  const forme = moiF => { moi().forme.push(...moiF); };
  const joue = (beat, a, prof) => {
    const G = api.getG(), b = A.beats[beat](a); lis(b.txt, "cloche " + beat, 480);
    if (b.choix.length !== 3) FAUTES.add("cloche " + beat + " : " + b.choix.length + " choix");
    if (/a gagné depuis/.test(b.txt) !== moi().forme.slice(a.mark || 0).includes(1) && beat === "b2" && G.journee <= a.jour) FAUTES.add("cloche b2 : se trompe sur les résultats");
    const m = api._scoreDerby(a);
    if (beat === "b3") { const dit = /gagné, (\d+) - (\d+)/.exec(b.txt), nul = /Un nul/.test(b.txt), per = /perdu, (\d+) - (\d+)/.exec(b.txt);
      if (!m ? (dit || nul || per) : m.mes > m.ses ? !(dit && +dit[1] === m.mes && +dit[2] === m.ses) : m.mes < m.ses ? !(per && +per[1] === m.ses && +per[2] === m.mes) : !nul) FAUTES.add("cloche b3 : raconte un autre score que " + JSON.stringify(m));
      if (/excuses pour la radio/.test(b.txt) !== (a.accuse && a.coupable !== "jeunes")) FAUTES.add("cloche b3 : la radio est mal racontée"); }
    if (a.accuse && beat === "b3" && a.coupable !== "jeunes" && !b.choix.some(c => /excuses/.test(c.lib))) FAUTES.add("cloche b3 : accusé à tort, et pas d'excuses possibles");
    const depart = mini();
    b.choix.forEach((c, i) => { const deja = new Set(); [0.01, 0.65, 0.99].forEach(h => {
      remini(depart); const x = JSON.parse(JSON.stringify(a)), ou = "cloche " + beat + "/" + c.lib.slice(0, 30); lis(c.lib, ou, 75);
      const out = avec(h, () => A.beats[beat](x).choix[i].go(x)); if (mini() !== depart) FAUTES.add(ou + " : go() a touché la partie");
      const sig = JSON.stringify(out); if (deja.has(sig)) return; deja.add(sig);
      lis(out.res, ou + " (suite)", 360); bornes(out.eff, ou); api.appliqueArc(x, out); saine(ou);
      const G = api.getG();
      if (!out.next) { FINS.add(out.res); chemins++; if (/enveloppe est rendue/.test(b.txt) && !(out.eff.arg >= 0.3e6)) FAUTES.add(ou + " : l'enveloppe rendue n'est pas rentrée en caisse"); return; }
      if (prof >= 3) { FAUTES.add(ou + " : ne finit pas"); return; }
      if (out.gap < 1 || out.gap > 4) FAUTES.add(ou + " : écart de " + out.gap);
      x.mark = moi().forme.length; const apres = mini(), jr = G.journee, H = G.histo;
      const suites = out.next === "b2" ? [[1, 0], [0, -1]].map(f => () => forme(f)) : [[3, 1], [1, 1], [0, 2], null].map(s => () => { if (s) { G.histo = H.slice(); while (G.histo.length <= x.jour) G.histo.push([]); G.histo[x.jour] = [i % 2 ? { h: G.monClub, a: x.rival, sh: s[0], sa: s[1] } : { h: x.rival, a: G.monClub, sh: s[1], sa: s[0] }]; } forme([s ? Math.sign(s[0] - s[1]) : 0]); });
      for (const fait of suites) { remini(apres); G.journee = jr + out.gap; fait(); joue(out.next, JSON.parse(JSON.stringify(x)), prof + 1); G.histo = H; }
      G.journee = jr;
    }); });
  };
  for (const [pays, an, cle] of DECORS) {
    const club = SAISONS[cle].d1.find(id => SAISONS[cle].d1.includes(api.RIVAL[id])); api.nouvellePartie(club, cle);
    let vu = null; for (let d = 0; d < 34 && !vu; d++) { api.jouerJournee(); const G = api.getG(); G.vire = null; G.incident = null; G.confPresse = null; if (G.confiance < 25) G.confiance = 45; vu = api._derbyProche(); }
    if (!vu) { FAUTES.add("aucun derby trouvé pour " + club); continue; }
    const G = api.getG(), paire = G.calendrier[vu.jour].find(p => p.includes(club));
    if (!paire.includes(api.RIVAL[club]) || vu.jour <= G.journee || vu.jour > G.journee + 4) FAUTES.add("le derby annoncé n'est pas au calendrier");
    const jr = G.journee;
    for (const reste of [4, 3, 2, 1]) { G.journee = vu.jour - reste; if (G.journee < 1) continue;
      for (const coupable of ["lucien", "jeunes", "loubet"]) { const a = Object.assign(A.start(), { coupable, mark: moi().forme.length }), p = mini(); joue("b1", a, 1); remini(p); } }
    G.journee = vu.jour; if (api._derbyProche() && api._derbyProche().jour === vu.jour) FAUTES.add("s'arme le jour même du derby"); G.journee = jr; decors++;
    // le vrai match : on joue jusqu'au lendemain du derby et on relit son score
    const a = A.start(); while (api.getG().journee <= a.jour) { api.jouerJournee(); api.getG().vire = null; }
    const s = api._scoreDerby(a), f = moi().forme.slice(-1)[0]; ok(s && Math.sign(s.mes - s.ses) === f, `${pays} ${an} : ${club} contre ${a.nomRival}, le vrai score relu au lendemain (${s && s.mes + " - " + s.ses})`);
  }
  const solo = SAISONS[DECORS[0][2]].d1.find(id => !SAISONS[DECORS[0][2]].d1.includes(api.RIVAL[id])); ouvre(DECORS[0][2], 6); api.nouvellePartie(solo, DECORS[0][2]);
  let jamais = true; for (let d = 1; d < 34; d++) { api.getG().journee = d; if (api._derbyProche()) jamais = false; } ok(jamais, `sans rival dans la division (${solo}), la cloche reste accrochée`);
  ok(decors === DECORS.length && chemins > 1000, `${chemins} chemins menés jusqu'à un dénouement`); ok(FINS.size >= 3, `${FINS.size} dénouements différents`);
}

/* ===== A3) le but trop petit, calé sur une vraie panne de buts à domicile ===== */
console.log("A3) Le but a rétréci, tous les chemins");
{
  const A = ARCS.petitbut, FINS = new Set(), CAS = new Set(); let chemins = 0;
  const pose = (jour, mes, ses) => { const G = api.getG(), p = G.calendrier[jour].find(x => x[0] === G.monClub); while (G.histo.length <= jour) G.histo.push([]);
    G.histo[jour] = [{ h: p[0], a: p[1], sh: mes, sa: ses }]; };
  const joue = (beat, a, prof) => {
    const G = api.getG(), b = A.beats[beat](a), ou0 = "petitbut " + beat; lis(b.txt, ou0, 480);
    if (b.choix.length !== 3) FAUTES.add(ou0 + " : " + b.choix.length + " choix");
    const j = api._joueurArc(a), r = api._receptions(1)[0];
    if (beat === "b2") { const dit = /(\d+) - (\d+)/.exec(b.txt), su = r.jour >= a.jour;
      if (su !== !!dit || (su && !(+dit[1] === r.mes && +dit[2] === r.ses && b.txt.includes(r.adv)))) FAUTES.add(ou0 + " : raconte un autre score");
      if (/a marqué depuis/.test(b.txt) && !(j && j.buts > a.buts)) FAUTES.add(ou0 + " : invente un but"); if (/n'a pas marqué/.test(b.txt) && j.buts > a.buts) FAUTES.add(ou0 + " : oublie un but"); }
    if (beat === "b3") { const g = moi().forme.slice(a.mark || 0).includes(1); if (/avez gagné/.test(b.txt) !== g || /Pas de victoire/.test(b.txt) === g) FAUTES.add(ou0 + " : se trompe sur les résultats");
      const juste = !!a.neuf || (a.route === "nuit" && !a.grand); if (/: au millimètre\. Il avait/.test(b.txt) !== juste) FAUTES.add(ou0 + " : la mesure contredit l'histoire");
      if (/trop petit|de moins/.test(b.txt) && a.grand) FAUTES.add(ou0 + " : un grand but dit petit"); if (/trop grand|de trop/.test(b.txt) && !a.grand) FAUTES.add(ou0 + " : un petit but dit grand");
      CAS.add(juste ? "juste" : a.plan ? "distrait" : "faux"); }
    const depart = mini();
    b.choix.forEach((c, i) => { const deja = new Set(); [0.01, 0.45, 0.99].forEach(h => {
      remini(depart); const x = JSON.parse(JSON.stringify(a)), ou = ou0 + "/" + c.lib.slice(0, 30); lis(c.lib, ou, 75);
      const out = avec(h, () => A.beats[beat](x).choix[i].go(x)); if (mini() !== depart) FAUTES.add(ou + " : go() a touché la partie");
      const sig = JSON.stringify(out); if (deja.has(sig)) return; deja.add(sig);
      lis(out.res, ou + " (suite)", 330); bornes(out.eff, ou); api.appliqueArc(x, out); saine(ou);
      if (!out.next) { FINS.add(out.res); chemins++; return; }
      if (prof >= 3 || !(out.gap >= 1 && out.gap <= 5)) { FAUTES.add(ou + " : ne finit pas, ou écart de " + out.gap); return; }
      x.mark = moi().forme.length; const apres = mini(), jr = G.journee, H = G.histo;
      const buteur = k => { const y = api._joueurArc(x); if (y) y.buts = (y.buts || 0) + k; }, part = () => { moi().joueurs = moi().joueurs.filter(y => y.uid !== x.uid); };
      const suites = out.next === "b2" ? [[0, 0, 0], [1, 1, 1], [1, 2, 0], [3, 1, 2], [0, 1, "part"], null].map(s => () => { if (!s) return; G.histo = H.slice(); pose(x.jour, s[0], s[1]); s[2] === "part" ? part() : buteur(s[2]); moi().forme.push(Math.sign(s[0] - s[1])); }) : [1, 0].map(f => () => moi().forme.push(f));
      for (const fait of suites) { remini(apres); G.journee = jr + out.gap; fait(); joue(out.next, JSON.parse(JSON.stringify(x)), prof + 1); G.histo = H; }
      G.journee = jr;
    }); });
  };
  for (const [pays, an, cle] of DECORS) {
    const G = ouvre(cle, 12, 2), r = api._receptions(3); let ici = 0;
    r.forEach(m => pose(m.jour, 2, 0)); if (A.cond()) FAUTES.add("s'arme alors que ça marque à la maison");
    for (const buts of [0, 1]) { r.forEach((m, i) => pose(m.jour, i ? 0 : buts, 1)); let garde = 0; while (!A.cond() && garde++ < 4) G.journee++;
      if (!A.cond()) { FAUTES.add("ne s'arme pas sur une vraie panne (" + cle + ")"); continue; }
      const a = A.start(); a.mark = moi().forme.length; if (a.marques !== buts || G.calendrier[a.jour].every(p => p[0] !== G.monClub) || a.jour < G.journee) FAUTES.add("mauvais départ");
      const p = mini(); joue("b1", a, 1); remini(p); moi().joueurs = moi().joueurs.filter(j => j.uid !== a.uid); joue("b1", a, 1); remini(p); ici++; G.histo.length = 12; G.journee = 12; }
    G.journee = 28; if (A.cond()) FAUTES.add("s'arme trop tard pour finir"); ok(ici === 2, `${pays} ${an} : parcouru depuis ${G.monClub}`);
  }
  ok(CAS.size === 3, "les trois inspections ont eu lieu : but juste, inspecteur distrait, but faux"); ok(chemins > 1000 && FINS.size >= 3, `${chemins} chemins menés jusqu'à ${FINS.size} dénouements différents`);
}

/* ===== A4) la moustache, calée sur la vraie zone rouge ===== */
console.log("A4) La moustache du président, tous les chemins");
{
  const A = ARCS.moustache, FINS = new Set(), CAS = new Set(); let chemins = 0;
  const rang = r => { const G = api.getG(), l = G.clubs.filter(c => c.id !== G.monClub); l.forEach((c, i) => { c.pts = 60 - i * 2; }); moi().pts = 60 - r * 2 + 3; }; // vous met exactement à la place r
  const joue = (beat, a, prof) => {
    const G = api.getG(), b = A.beats[beat](a), ou0 = "moustache " + beat, rg = api.rangDe(G).rang, rouge = api._enZoneRouge(); lis(b.txt, ou0, 560);
    if (b.choix.length !== 3) FAUTES.add(ou0 + " : " + b.choix.length + " choix");
    if (rouge !== rg > G.clubs.length - (G.clubs.length === 18 && G.div === 1 ? 4 : 3)) FAUTES.add(ou0 + " : la zone rouge n'est pas celle du jeu");
    if (/[Ss]ortis de la zone rouge/.test(b.txt) === rouge && beat !== "b1") FAUTES.add(ou0 + " : se trompe de zone au rang " + rg);
    const mots = { deux: 2, trois: 3, quatre: 4, cinq: 5 }, vrai = G.calendrier.slice(G.journee, beat === "b2" ? a.fin : 99).filter(d => d.some(x => x.includes(G.monClub))).length;
    const d = beat === "b2" ? /il reste (\p{L}+) matchs|(il ne reste qu'un match)/u.exec(b.txt) : beat === "b3" ? /Il reste (\d+) matchs|(Il ne reste qu'un match)/.exec(b.txt) : null;
    if (d && (d[2] ? 1 : mots[d[1]] || +d[1]) !== vrai) FAUTES.add(ou0 + " : annonce " + d[0] + ", il en reste " + vrai); if (beat !== "b1" && !d) FAUTES.add(ou0 + " : ne dit pas ce qu'il reste à jouer");
    if (beat === "b2" && rouge && /pourtant gagné/.test(b.txt) !== moi().forme.slice(a.mark || 0).includes(1)) FAUTES.add(ou0 + " : se trompe sur les résultats");
    if (beat === "b3") { CAS.add(rouge ? (a.dehors ? "retombés" : "toujours") : "sortis"); if (!rouge && !b.txt.includes(api.ordinal(rg))) FAUTES.add(ou0 + " : mauvais rang"); }
    const depart = mini();
    b.choix.forEach((c, i) => { const deja = new Set(); [0.01, 0.52, 0.99].forEach(h => {
      remini(depart); const x = JSON.parse(JSON.stringify(a)), ou = ou0 + "/" + c.lib.slice(0, 30); lis(c.lib, ou, 75);
      const out = avec(h, () => A.beats[beat](x).choix[i].go(x)); if (mini() !== depart) FAUTES.add(ou + " : go() a touché la partie");
      const sig = JSON.stringify(out); if (deja.has(sig)) return; deja.add(sig);
      lis(out.res, ou + " (suite)", 360); bornes(out.eff, ou); api.appliqueArc(x, out); saine(ou);
      if (/rembours/.test(out.res) !== (out.eff.arg === -0.4e6)) FAUTES.add(ou + " : le remboursement raconté n'est pas celui de la caisse");
      if (!out.next) { FINS.add(out.res); chemins++; return; }
      if (prof >= 3 || !(out.gap >= 1 && out.gap <= 5)) { FAUTES.add(ou + " : ne finit pas, ou écart de " + out.gap); return; }
      x.mark = moi().forme.length; const apres = mini(), jr = G.journee, pts = G.clubs.map(y => y.pts);
      for (const [f, rr] of [[1, G.clubs.length - 6], [1, G.clubs.length], [0, G.clubs.length]]) { remini(apres); G.journee = jr + out.gap; moi().forme.push(f); rang(rr); joue(out.next, JSON.parse(JSON.stringify(x)), prof + 1); G.clubs.forEach((y, n) => { y.pts = pts[n]; }); }
      G.journee = jr;
    }); });
  };
  for (const [pays, an, cle] of DECORS) {
    const G = ouvre(cle, 12, 2); let ici = 0; rang(G.clubs.length);
    G.journee = 25; if (A.cond()) FAUTES.add("la moustache s'arme avant le printemps");
    for (const jr of [26, 28, 30]) { G.journee = jr; rang(G.clubs.length - 8); if (A.cond()) FAUTES.add("s'arme hors de la zone rouge"); rang(G.clubs.length);
      if (!A.cond()) { FAUTES.add("ne s'arme pas à la date " + jr + " (" + cle + ")"); continue; }
      const a = A.start(); a.mark = moi().forme.length; if (api._matchsAvant(a.fin) !== 5 || api._matchsAvant(a.mi) !== 2 || a.fin > 37) FAUTES.add("les cinq matchs promis n'y sont pas (" + cle + ", " + jr + ")");
      const p = mini(); joue("b1", a, 1); remini(p); ici++; }
    G.journee = 34; if (A.cond()) FAUTES.add("s'arme trop tard pour finir"); ok(ici === 3, `${pays} ${an} : parcouru depuis ${G.monClub}, division de ${G.clubs.length}`);
  }
  ok(CAS.size === 3, "les trois fins de course ont eu lieu : sortis, toujours dedans, retombés"); ok(chemins > 500 && FINS.size >= 3, `${chemins} chemins menés jusqu'à ${FINS.size} dénouements différents`);
  { ouvre(DECORS[0][2], 12, 2); const G = api.getG(); G.journee = 28; rang(G.clubs.length); const arme = (fait, h, v) => { G.arc = null; G._arcFait = fait; G.arcsVus = v || {}; avec(h, () => reel(() => api.armeArc())); return G.arc && G.arc.id; };
    ok(arme(true, 0.01) === "moustache", "au printemps, dans la zone rouge, elle s'ouvre même après un premier feuilleton"); ok(!arme(true, 0.01, { moustache: 1 }), "mais une seule fois"); rang(5); ok(!arme(true, 0.01), "et aucun autre ne vient en second"); }
  const G = ouvre(cleDe("ITA", 1996), 12); G.journee = 16; const vrai = G.calendrier.slice(16).filter(d => d.length).length;
  ok(vrai < G.calendrier.length - 16 && api.matchsRestants() === vrai, `dans une division de dix-huit, les trêves ne comptent pas comme des matchs (${vrai}, et non ${G.calendrier.length - 16})`);
}

/* ===== B et C) les vingt-quatre incidents ===== */
console.log("B) Les vingt-quatre incidents, tous les choix");
const NEUFS = ["caricature", "cabestan", "prime_radio", "panneau", "gala", "stagiaire", "fauteuil", "cantine", "gateau", "ane", "flocage", "mariage", "meules", "pere_noel", "statue", "car", "chanson", "classeur", "tisane", "tableau3", "pari_derby", "neige", "memoires", "ventre_mou"];
{
  const carte = id => INCIDENTS.find(i => i.id === id);
  ok(NEUFS.every(id => carte(id) && carte(id).choix.length === 3), "les vingt-quatre cartes sont au catalogue, trois choix chacune");
  ok(new Set(INCIDENTS.map(i => i.id)).size === INCIDENTS.length, `aucun doublon parmi les ${INCIDENTS.length} cartes`);
  ok(NEUFS.every(id => new RegExp("[{,\\s]" + id + ":\"").test(script)), "chacune a son titre de fenêtre");
  const miens = G => G.histo.map(h => h.find(x => x.h === G.monClub || x.a === G.monClub)).filter(Boolean).slice(-3);
  const pose = { // on met la partie dans la situation que la carte raconte
    caricature: () => { const G = api.getG(), h = G.histo[G.histo.length - 1], m = h.find(x => x.h === G.monClub || x.a === G.monClub);
      if (m.h === G.monClub) { m.sh = 1; m.sa = 3; } else { m.sh = 3; m.sa = 1; } moi().forme.splice(-3, 3, 0, -1, -1); },
    cabestan: () => { api.getG().confiance = 42; }, prime_radio: () => moi().forme.splice(-3, 3, 1, 1, 1),
    panneau: () => { const c = moi(), m = c.joueurs.find(j => j.pos === "M"); c.joueurs.push(Object.assign({}, m, { uid: "essai", nom: "Essai", note: 60, capitaine: false })); // un effectif à 16 n'a personne à vendre, et c'est voulu
      moi().joueurs.forEach(j => { j.note = Math.max(j.note, 80); }); }, gala: () => { moi().joueurs[0].note = 80; moi().joueurs[0].bless = 0; moi().joueurs[0].susp = 0; }, stagiaire: () => {},
    fauteuil: () => { moi().joueurs[0].age = 35; moi().joueurs[0].note = 78; }, cantine: () => pose.caricature(),
    gateau: () => { moi().pts = 99; api.getG().journee = 20; }, ane: () => { moi().pts = -1; api.getG().journee = 30; },
    flocage: () => { moi().joueurs[0].nom = "Bernardin"; moi().joueurs[0].note = 75; },
    mariage: () => { const G = api.getG(); G.tresorerie = -2e6; while (api.prochainMatchDe(G).dom) G.journee++; },
    meules: () => { const G = api.getG(); miens(G).forEach(m => { if (m.h === G.monClub) m.sa = 0; else m.sh = 0; }); while (!api.prochainMatchDe(G)) G.journee++; },
    pere_noel: () => { api.getG().journee = 17; }, statue: () => { api.getG().tresorerie = 25e6; api.getG().confiance = 70; },
    car: () => { const G = api.getG(); while (!api.prochainMatchDe(G) || api.prochainMatchDe(G).dom) G.journee++; }, chanson: () => { moi().joueurs.find(j => j.pos === "A").buts = 12; },
    classeur: () => { const G = api.getG(), j = moi().joueurs.find(x => x.pos === "M"); j.pretIn = true; G.prets.push({ uid: j.uid, sens: "in", proprio: G.clubs.find(c => c.id !== G.monClub).id, debut: 9, fin: 20, tarif: 1 }); },
    tisane: () => moi().forme.splice(-3, 3, 0, 0, 0),
    tableau3: () => { const G = api.getG(), m = miens(G).slice(-1)[0]; if (m.a === G.monClub) { m.a = m.h; m.h = G.monClub; } m.sh = 5; m.sa = 1; },
    pari_derby: () => { const G = api.getG(), m = miens(G).slice(-1)[0], adv = m.h === G.monClub ? "a" : "h"; api.RIVAL[G.monClub] = m[adv]; pose.caricature(); },
    neige: () => { const G = api.getG(); G.journee = 20; while (!api.prochainMatchDe(G) || !api.prochainMatchDe(G).dom) G.journee++; },
    memoires: () => { api.getG().saisonIdx = 4; },
    ventre_mou: () => { const G = api.getG(); G.journee = 34; G.clubs.forEach((c, i) => { c.pts = i < 7 ? 80 - i : 20 - i / 2; }); moi().pts = 45; G.clubs.filter(c => c.id !== G.monClub).slice(0, 7).forEach((c, i) => { c.pts = 80 - i; }); G.clubs.filter(c => c.id !== G.monClub).slice(7).forEach((c, i) => { c.pts = 20 - i; }); } };
  const RIVAUX = Object.assign({}, api.RIVAL);
  let n = 0;
  for (const [pays, an, cle] of DECORS) for (const id of NEUFS) {
    ouvre(cle, 10, 3); pose[id](); const inc = carte(id), cible = moi().joueurs.find(inc.test);
    if (id === "neige" && pays === "ITA") { if (cible) FAUTES.add("neige : il neige en Italie"); n += 12; continue; }
    if (!cible) { FAUTES.add(id + " " + pays + " : personne ne remplit la condition dans sa propre situation (" + cle + ", " + moi().joueurs.length + " joueurs)"); continue; }
    const txt = inc.txt(cible); lis(txt, id, 330);
    if (id === "caricature" && !(txt.includes("3 - 1") && txt.includes(api.dernierMatchClub().adv))) FAUTES.add("caricature : mauvais score");
    if (id === "stagiaire" && !txt.includes(api.prochainMatchDe(api.getG()).nom)) FAUTES.add("stagiaire : mauvais adversaire");
    if ((id === "panneau" || id === "gala") && !txt.includes(cible.nom)) FAUTES.add(id + " : le joueur n'est pas nommé");
    if (id === "cantine" && !(txt.includes("3 - 1") && txt.includes(api.dernierMatchClub().adv))) FAUTES.add("cantine : mauvais score");
    if (id === "gateau" && !(txt.includes("reste " + api.matchsRestants() + " matchs") && api.libChoix(inc.choix[2], cible).includes(api.classement()[1].nom))) FAUTES.add("gateau : mauvais compte ou mauvais deuxième");
    if (id === "ane" && !txt.includes("reste " + api.matchsRestants() + " matchs")) FAUTES.add("ane : mauvais compte de matchs");
    if (id === "fauteuil" && !txt.includes(cible.nom + " a " + cible.age + " ans")) FAUTES.add("fauteuil : mauvais âge");
    if (id === "flocage" && !(txt.includes("«\u00a0" + api.lettreDeTravers(cible.nom) + "\u00a0»") && api.lettreDeTravers(cible.nom) !== cible.nom.toUpperCase())) FAUTES.add("flocage : le nom n'est pas de travers");
    if (id === "mariage" && !txt.includes(api.prochainMatchDe(api.getG()).nom)) FAUTES.add("mariage : mauvais adversaire");
    if (id === "car" && !txt.includes(api.prochainMatchDe(api.getG()).nom)) FAUTES.add("car : mauvais adversaire");
    if (id === "chanson" && !txt.includes(cible.nom + " et ses 12 buts")) FAUTES.add("chanson : mauvais buteur ou mauvais compte");
    if (id === "classeur" && !txt.includes(cible.nom + " vous est prêté par " + api.preteurDe(cible).nom)) FAUTES.add("classeur : mauvais prêteur");
    if (id === "tableau3" && !(txt.includes("5 - 1 contre " + api.dernierMatchClub().adv) && txt.includes("un 3 - 1"))) FAUTES.add("tableau3 : mauvais score");
    if (id === "pari_derby" && !(txt.includes("perdu 3 - 1") && txt.includes(api.dernierMatchClub().adv))) FAUTES.add("pari_derby : mauvais score ou mauvais rival");
    if (id === "neige" && !(txt.includes(api.prochainMatchDe(api.getG()).nom) && api.moisJeu() <= 1)) FAUTES.add("neige : mauvais visiteur ou mauvais mois");
    if (id === "memoires" && !txt.includes("4ᵉ saison")) FAUTES.add("memoires : mauvais compte de saisons");
    if (id === "ventre_mou" && !(txt.includes("Encore " + api.matchsRestants() + " matchs") && txt.includes(api.ordinal(api.classement().findIndex(c => c.id === api.getG().monClub) + 1)))) FAUTES.add("ventre_mou : mauvais compte");
    if (id === "pere_noel" && api.moisJeu() !== 11) FAUTES.add("pere_noel : Noël hors de décembre");
    const depart = mini(), uid = cible.uid;
    inc.choix.forEach((c, i) => [0.01, 0.5, 0.6, 0.99].forEach(h => {
      remini(depart); const j = moi().joueurs.find(x => x.uid === uid), G = api.getG(), ou = id + " choix " + (i + 1);
      G.reput = G.reput == null ? 60 : G.reput; const av = { t: G.tresorerie, c: G.confiance, r: G.reput, m: moi().joueurs.map(x => x.moral), n: moi().joueurs.length, b: j.bless };
      lis(api.libChoix(c, j), ou, 75); const res = avec(h, () => c.issue(j)); lis(res, ou + " (suite)", 330); saine(ou); n++;
      if (Math.abs(G.tresorerie - av.t) > 1.5e6 || Math.abs(G.confiance - av.c) > 10 || Math.abs(G.reput - av.r) > 6) FAUTES.add(ou + " : effet hors des ordres de grandeur");
      const rien = G.tresorerie === av.t && G.confiance === av.c && G.reput === av.r && moi().joueurs.length === av.n && moi().joueurs.every((x, k) => x.moral === av.m[k]);
      if (rien) FAUTES.add(ou + " : un choix sans effet");
      if (/s'en va/.test(res) !== (moi().joueurs.length === av.n - 1)) FAUTES.add(ou + " : le départ raconté n'est pas celui de l'effectif");
      if (/tour de reins/.test(res) && !(j.bless > av.b && res.includes(j.nom))) FAUTES.add(ou + " : un tour de reins sans blessure");
      if (/boite/.test(res) && !(j.bless > av.b)) FAUTES.add(ou + " : il boite sans être blessé");
    }));
  }
  ok(n === DECORS.length * NEUFS.length * 12, `${n} dénouements rendus dans ${DECORS.length} décors (France, Angleterre, Italie)`);

  console.log("C) Chaque phrase vraie dans son contexte");
  ouvre(DECORS[0][2], 10, 3); const f = moi().forme, tous = id => moi().joueurs.some(carte(id).test);
  f.splice(-3, 3, 1, -1, -1); ok(!tous("caricature"), "pas de caricature quand une victoire est encore toute fraîche");
  f.splice(-3, 3, 1, 1, 0); ok(!tous("prime_radio"), "pas de prime promise sans trois victoires de rang");
  api.getG().confiance = 70; ok(!tous("cabestan"), "Cabestan ne vient pas quand le président est content");
  moi().joueurs.forEach(j => { j.note = 85; j.legende = true; }); ok(!tous("panneau"), "aucun panneau devant la maison d'une légende");
  moi().joueurs.forEach(j => { j.legende = false; }); moi().joueurs = moi().joueurs.slice(0, 16); ok(!tous("panneau"), "ni quand l'effectif est au plancher réglementaire");
  const j0 = moi().joueurs[0], nb = moi().joueurs.length; j0.note = 85; const r = carte("panneau").choix[2].issue(j0);
  ok(moi().joueurs.length === nb && /raccroché/.test(r), "et si le plancher est atteint entre-temps, on raccroche sans vendre");
  moi().joueurs.forEach(j => { j.bless = 2; }); ok(!tous("gala"), "le maire ne demande pas un blessé");
  ok(carte("stagiaire").de === 2010, "le compte officiel du club attend 2010");
  ouvre(DECORS[0][2], 10, 3); api.getG().journee = 30; moi().pts = 99; ok(tous("gateau") && !tous("ane"), "premier : le gâteau, jamais l'âne"); moi().pts = -1; ok(!tous("gateau") && tous("ane"), "dernier au printemps : l'âne, jamais le gâteau");
  api.getG().journee = 15; ok(!tous("ane"), "pas d'âne du maintien en automne"); api.getG().journee = 36; moi().pts = 99; ok(!tous("gateau"), "pas de gâteau du titre à la veille de la fin");
  api.getG().journee = 12; while (!api.prochainMatchDe(api.getG()).dom) api.getG().journee++; api.getG().tresorerie = -3e6; ok(!tous("mariage"), "pas de mariage sur la pelouse la semaine où l'on reçoit");
  while (api.prochainMatchDe(api.getG()).dom) api.getG().journee++; ok(tous("mariage"), "mais il a lieu quand on se déplace"); api.getG().tresorerie = 5e6; ok(!tous("mariage"), "et jamais quand la caisse est pleine");
  moi().joueurs.forEach(j => { j.age = 33; }); ok(!tous("fauteuil"), "pas de fauteuil à bascule avant trente-quatre ans"); ok(api.lettreDeTravers("Petit") === null && api.lettreDeTravers("Bernardin") === "BERANRDIN", "un nom court ne se rate pas, un nom long en échange deux");
  {
    ouvre(DECORS[0][2], 10, 3); const G = api.getG(), G3 = () => miens(G);
    pose.meules(); ok(api.cagesInviolees(3) && tous("meules"), "trois matchs sans but encaissé : les meules arrivent"); const m = G3()[1]; if (m.h === G.monClub) m.sa = 1; else m.sh = 1; ok(!tous("meules"), "un seul but encaissé, et le fromager garde tout");
    const noel = []; for (let d = 0; d < 38; d++) { G.journee = d; if (tous("pere_noel")) noel.push(api.moisJeu()); } ok(noel.length === 3 && noel.every(x => x === 11), "le Père Noël ne passe qu'en décembre");
    G.journee = 10; G.tresorerie = 5e6; G.confiance = 80; ok(!tous("statue"), "pas de statue quand la caisse est modeste"); G.tresorerie = 30e6; G.confiance = 40; ok(!tous("statue"), "ni quand le président vous boude");
    while (!api.prochainMatchDe(G) || !api.prochainMatchDe(G).dom) G.journee++; ok(!tous("car"), "le car ne tombe pas en panne quand on joue chez soi");
    moi().joueurs.forEach(j => { j.buts = 7; j.pretIn = false; }); ok(!tous("chanson") && !tous("classeur"), "pas de chanson avant huit buts, pas de classeur sans prêté");
    moi().joueurs[0].pretIn = true; G.prets = []; ok(!tous("classeur"), "et un prêté dont le club a disparu ne casse rien");
  }
  {
    Object.assign(api.RIVAL, RIVAUX); ouvre(DECORS[0][2], 10, 3); const G = api.getG();
    moi().forme.splice(-3, 3, 0, 0, 1); ok(!tous("tisane"), "pas de tisane quand on vient de gagner");
    pose.tableau3(); ok(tous("tableau3"), "cinq buts à la maison : le tableau s'arrête à trois"); G.stade.ecran = 1; ok(!tous("tableau3"), "mais jamais quand le stade a son écran géant"); G.stade.ecran = 0;
    const m = miens(G).slice(-1)[0]; m.sh = 3; ok(!tous("tableau3"), "ni pour trois buts"); m.sh = 5; m.h = m.a; m.a = G.monClub; ok(!tous("tableau3"), "ni à l'extérieur"); ok(carte("tableau3").a === 2004, "et les chiffres de bois ne passent pas 2004");
    pose.caricature(); delete api.RIVAL[G.monClub]; ok(!tous("pari_derby"), "pas de pari perdu contre un club qui n'est pas le rival"); Object.assign(api.RIVAL, RIVAUX);
    const mois = new Set(); for (let d = 0; d < 38; d++) { G.journee = d; if (tous("neige")) mois.add(api.moisJeu()); } ok([...mois].sort().join() === "0,1", "il ne neige qu'en janvier et en février"); pose.neige(); G.stade.chauffante = 1; ok(!tous("neige"), "et jamais sur une pelouse chauffée"); G.stade.chauffante = 0;
    G.saisonIdx = 2; ok(!tous("memoires"), "pas de mémoires avant la troisième saison"); G.saisonIdx = 1;
    pose.ventre_mou(); ok(tous("ventre_mou"), "le ventre mou se constate à quatre matchs de la fin"); moi().pts = 22; ok(!tous("ventre_mou"), "mais pas tant que la descente reste possible"); moi().pts = 66; ok(!tous("ventre_mou"), "ni tant que l'Europe reste à portée");
  }
  let mal = 0; for (const s of Object.values(SAISONS)) for (const d of [s.starsD1, s.starsD2]) for (const k in d || {}) for (const e of d[k]) { const n = String(e[0]).split(" ").pop().toUpperCase(), t = api.lettreDeTravers(e[0]); if (t && (t === n || [...t].sort().join("") !== [...n].sort().join(""))) mal++; } ok(!mal, "tous les noms du jeu passent au flocage : jamais juste, jamais une lettre de perdue");
  const tire = (cle, n) => { ouvre(cle, 10, 3); const s = new Set(); for (let i = 0; i < n; i++) { api.getG().incidentsRecents = []; const x = api.tireIncident(); if (x) s.add(x.inc.id); } return s; };
  ok(!tire(DECORS[0][2], 1500).has("stagiaire"), "1500 tirages en 1995 : jamais le stagiaire"); ok(tire(DECORS[1][2], 1500).has("stagiaire"), "1500 tirages en 2015 : il finit par se tromper de compte");
}
{
  const l = [...FAUTES]; ok(!l.length, l.length ? l.length + " faute(s) :\n      " + l.slice(0, 12).join("\n      ") : `${TEXTES.size} textes relus : rien de cassé, pas de tiret long, effets dans les bornes`);
  const vrais = new Set(); for (const s of Object.values(SAISONS)) for (const d of [s.starsD1, s.starsD2]) for (const k in d || {}) for (const e of d[k]) vrais.add(String(e[0]).split(" ").pop());
  const inv = ["Octave", "Pinson", "Cabestan", "Fourchon", "Bricard", "Loubet", "Vidalenc", "Rosalie", "Grandgousier", "Barthélemy", "Aristote", "Taupin", "Sautereau", "Tournebride", "Bonnefoy", "Castagnier", "Figasse", "Sommeval", "Célestin", "Papelard"].filter(x => vrais.has(x)); ok(!inv.length, "les vingt personnages inventés ne portent le nom d'aucun joueur du jeu" + (inv.length ? " : " + inv : ""));
}

/* ===== D) la sauvegarde ===== */
console.log("D) La sauvegarde");
{
  const G = ouvre(DECORS[0][2], 10, 3), j = moi().joueurs[2], k = moi().joueurs[3];
  for (const id of ["boite", "bagarre", "panneau"]) {
    G.incident = null; const inc = INCIDENTS.find(i => i.id === id); api.getG().incident = inc.duo ? { inc, j: moi().joueurs[2], k: moi().joueurs[3] } : { inc, j: moi().joueurs[2] };
    remet(photo()); const x = api.getG().incident;
    ok(x && typeof x.inc.txt === "function" && x.j === moi().joueurs[2] && (!inc.duo || x.k === moi().joueurs[3]), `une carte en attente (${id}) se relit, et vise le vrai joueur, pas sa copie`);
  }
  api.getG().incident = { inc: { id: "disparue" }, j }; remet(photo()); ok(api.getG().incident === null, "une carte qui n'existe plus au catalogue s'efface sans bruit");
  api.getG().incident = { inc: INCIDENTS[0], j: moi().joueurs[2] }; const s = JSON.parse(photo()); s.clubs.find(c => c.id === s.monClub).joueurs.splice(2, 1); api.setG(s); api.migre(); ok(api.getG().incident === null, "ni celle d'un joueur parti");
  const star = moi().joueurs.slice().sort((a, b) => b.note - a.note)[0]; star.bless = 6;
  api.getG().arc = { id: "chapiteau", beat: "b1", prochaine: api.getG().journee, data: A.start() }; remet(photo());
  ok(A.beats.b1(api.getG().arc.data).txt.includes(star.nom), "le feuilleton en cours reprend au même chapitre");
  const v = JSON.parse(photo()); delete v.arcsVus; delete v.arc; delete v.incident; api.setG(v); api.migre();
  ok(api.getG().arcsVus && api.getG().arc === null && api.getG().incident === null, "une partie d'avant, sans ces champs, se relit");
  for (let i = 0; i < 5; i++) api.jouerJournee(); ok(true, "et elle se joue");
}

/* ===== E et F) des carrières entières ===== */
console.log("E) Des carrières entières, chaque feuilleton mené au bout");
{
  let arcs = 0, finis = 0, revus = 0, coupes = 0, neufs = {}; const errs = new Set();
  for (let c = 0; c < 10; c++) {
    const [, , cle] = DECORS[c % DECORS.length]; ouvre(cle, 0, c); const vus = {};
    for (let s = 1; s <= 5; s++) {
      for (let d = 0; d < 38; d++) {
        const g = api.getG(); g.vire = null; if (g.confiance < 25) g.confiance = 45;
        try {
          api.jouerJournee(); const G = api.getG();
          if (G.incident) { const { inc, j, k } = G.incident; if (NEUFS.includes(inc.id)) neufs[inc.id] = (neufs[inc.id] || 0) + 1;
            lis(inc.txt(j, k), inc.id + " en carrière", 400); const ch = inc.choix[Math.floor(vraiHasard() * inc.choix.length)]; api.libChoix(ch, j, k); ch.issue(j, k); G.incident = null; saine(inc.id + " en carrière"); }
          else if (!G.confPresse && G.journee < 38) { const x = G.arc; reel(() => api.armeArc()); if (!x && G.arc) { arcs++; const id = G.arc.id; if (vus[id] && s - vus[id] < 3) revus++; vus[id] = s; } }
          if (G.arc && G.journee >= G.arc.prochaine && G.journee < 38) {
            const b = ARCS[G.arc.id].beats[G.arc.beat](G.arc.data), o = b.choix[Math.floor(vraiHasard() * b.choix.length)].go(G.arc.data); lis(b.txt, G.arc.id + " en carrière", 520); api.appliqueArc(G.arc.data, o); saine(G.arc.id);
            if (o.next) { G.arc.beat = o.next; G.arc.prochaine = G.journee + (o.gap || 1); G.arc.data.mark = moi().forme.length; } else { G.arc = null; finis++; } }
        } catch (e) { errs.add(e.stack.split("\n").slice(0, 2).join(" ")); }
      }
      if (api.getG().arc) coupes++; api.getG().vire = null; api.intersaison();
    }
  }
  ok(!errs.size, errs.size ? [...errs].slice(0, 3).join("\n      ") : "cinquante saisons sans exception");
  ok(arcs > 0 && finis === arcs && !coupes, `${arcs} feuilletons ouverts, ${finis} dénoués, ${coupes} coupé par la fin de saison`);
  ok(!revus, "aucun feuilleton revu avant trois saisons");
  console.log("    (cartes neuves croisées : " + (Object.entries(neufs).map(([a, b]) => a + " " + b).join(", ") || "aucune") + ")");
  const l = [...FAUTES]; ok(!l.length, l.length ? l.slice(0, 8).join("\n      ") : "et pas un texte cassé en route");
}
console.log(FAILS ? `\n❌ HISTOIRES : ${FAILS} échec(s)` : "\n✅ HISTOIRES : TOUT EST VERT");
process.exit(FAILS ? 1 : 0);
