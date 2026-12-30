/* Greffe des FICHES DES VRAIS STADES dans le jeu.
   La source est la liste CLUBS de docs/prototype-vrais-stades.html. Chaque entrée porte `jeu`, la liste des noms exacts que
   ce stade a dans le jeu (Parc Lescure et Chaban-Delmas : un seul stade, une seule fiche). Ce script réécrit la table
   STADES_VRAIS de index.html à partir de ces fiches. Rejouable : deux passes donnent le même fichier.
   Usage, depuis championnat/ :  node docs/greffe-vrais-stades.cjs [--verifie]   (--verifie : compare sans écrire) */
const fs = require("fs"), path = require("path");
const proto = fs.readFileSync(path.join(__dirname, "prototype-vrais-stades.html"), "utf8").replace(/\r\n/g, "\n");
const d = proto.indexOf("const CLUBS = ["), f = proto.indexOf("\n];", d);
if (d < 0 || f < d) throw new Error("Liste CLUBS introuvable dans le prototype");
const src = proto.slice(d, f);
/* l'objet qui commence à l'accolade i, recopié tel quel jusqu'à son accolade fermante */
const objet = i => { let n = 0; for (let k = i; k < src.length; k++) { if (src[k] === "{") n++; else if (src[k] === "}" && --n === 0) return src.slice(i, k + 1); } throw new Error("Accolade non fermée"); };
const lignes = [], alias = [], vus = new Set();
for (let i = src.indexOf("{pays:"); i >= 0; i = src.indexOf("{pays:", i + 1)) {
  const E = objet(i), nom = (E.match(/stade:(?:'([^']+)'|"([^"]+)")/) || []).slice(1).join(""), jeu = E.match(/jeu:(\[[^\]]*\])/);
  if (!jeu) throw new Error("Pas de nom de jeu (`jeu`) pour " + nom);
  const k = E.indexOf("fiche:{"); if (k < 0) throw new Error("Pas de fiche pour " + nom);
  const fiche = objet(i + k + 6).replace(/\s*\n\s*/g, " ").replace(/'/g, '"').replace(/\.\.\.BETON\b/g, "...A3_BETON");
  const noms = new Function("return " + jeu[1])();
  for (const n of noms) { if (vus.has(n)) throw new Error("Deux fiches pour " + n); vus.add(n); }
  lignes.push("  " + JSON.stringify(noms[0]) + ":" + fiche + ",");
  for (const n of noms.slice(1)) alias.push([n, noms[0]]);        // un stade à deux noms : le deuxième renvoie à la même fiche
}
const DEBUT = "const STADES_VRAIS={\n", FIN = "\n};\n";
const table = DEBUT + lignes.join("\n") + FIN
  + (alias.length ? "for(const [autre,nom] of " + JSON.stringify(alias) + ") STADES_VRAIS[autre]=STADES_VRAIS[nom];   // un même stade sous deux noms\n" : "");
const cible = path.join(__dirname, "..", "index.html"), html = fs.readFileSync(cible, "utf8");
const a = html.indexOf(DEBUT); if (a < 0) throw new Error("Table STADES_VRAIS introuvable dans index.html");
let b = html.indexOf(FIN, a) + FIN.length;
if (html.startsWith("for(const [autre,nom] of ", b)) b = html.indexOf("\n", b) + 1;
const neuf = html.slice(0, a) + table + html.slice(b);
if (neuf === html) console.log("Rien à changer : " + vus.size + " noms de stades, table à jour.");
else if (process.argv.includes("--verifie")) { console.log("La table du jeu n'est pas celle du prototype."); process.exit(1); }
else { fs.writeFileSync(cible, neuf); console.log("STADES_VRAIS régénérée : " + vus.size + " noms de stades."); }
