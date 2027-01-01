/* LES PAGES À LIRE DU SITE (chantier/pages, décembre 2026)
   Fabrique, à partir des contenus rangés dans contenus/, les pages HTML publiées à côté du jeu,
   puis sitemap.xml et robots.txt. Rien n'est écrit à la main dans les pages : on modifie le contenu, on relance.
     node docs/pages/construit-pages.cjs            écrit les pages
     node docs/pages/construit-pages.cjs --verifie  ne touche à rien, dit si les pages en place sont à jour
   Pour ajouter une page : un fichier de plus dans contenus/ (voir ceux qui existent), puis images-partage.cjs.
   Les nombres de saisons et de clubs sont lus dans le jeu : relancer après l'arrivée d'une saison. */
const fs = require("fs"), path = require("path");
const RACINE = path.join(__dirname, "..", ".."), SITE = "https://multiplex.club/", ICI = path.join(__dirname, "contenus");
const erreurs = [], verifie = process.argv.includes("--verifie");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const brut = s => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/* ---- les chiffres du jeu, lus dans index.html ---- */
function chiffres() {
  const html = fs.readFileSync(path.join(RACINE, "index.html"), "utf8");
  const bloc = html.slice(html.indexOf("const SAISONS={"));
  const cles = [...bloc.slice(0, bloc.indexOf("\n};")).matchAll(/^\s*"((?:[A-Z]{3}-)?(?:19|20)\d\d-\d\d)"\s*:\s*\{/gm)].map(m => m[1]);
  const plus = JSON.parse(html.match(/const SAISONS_OUVERTES_EN_PLUS=(\[[^\]]*\])/)[1]);
  const an = k => +k.replace(/^[A-Z]{3}-/, "").slice(0, 4);
  const fr = cles.filter(k => !/^[A-Z]{3}-/.test(k)).sort();
  const clubs = new Set();
  for (const m of html.matchAll(/\bD[12]_[A-Z0-9_]+\s*=\s*\[([^\]]*)\]/g)) for (const c of m[1].matchAll(/"([A-Z0-9]{2,4})"/g)) clubs.add(c[1]);
  const max = Math.max(...cles.map(an));
  return { saisons: cles.length, ouvertes: cles.filter(k => (an(k) - 1990) % 3 === 0 || plus.includes(k)).length,
    clubs: Math.floor(clubs.size / 10) * 10, finFR: fr[fr.length - 1], derniere: cles.map(k => k.replace(/^[A-Z]{3}-/, "")).sort().pop(), fin: max + 1 };
}
const N = chiffres();
if (N.saisons < 60 || N.clubs < 200) erreurs.push("chiffres du jeu mal lus : " + JSON.stringify(N));

const PAGES = fs.readdirSync(ICI).filter(f => f.endsWith(".cjs")).map(f => require(path.join(ICI, f))).sort((a, b) => a.ordre - b.ordre || a.adresse.length - b.adresse.length);
const DATES = JSON.parse(fs.readFileSync(path.join(__dirname, "dates.json"), "utf8")); // adresse : [première mise en page, dernière modification]
const base = p => "../".repeat(p.adresse.split("/").length);
const url = p => SITE + p.adresse + "/";
const remplit = (s, p) => s.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (k === "base") return base(p); if (!(k in N)) erreurs.push(p.adresse + " : repère inconnu " + k); return N[k]; });
const JEU = { "@type": "VideoGame", "@id": SITE + "#jeu", name: "Multiplex", url: SITE, inLanguage: "fr", genre: ["Gestion sportive", "Football"],
  gamePlatform: "Navigateur web", applicationCategory: "Game", operatingSystem: "Tous", playMode: "SinglePlayer", isAccessibleForFree: true,
  image: SITE + "img/partage.png", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } };
const EDITEUR = { "@type": "Organization", name: "Multiplex", url: SITE, logo: SITE + "img/partage.png" };

const STYLE = `@font-face{font-family:'Archivo Black';src:url(BASEpages-img/archivo-black.woff2) format('woff2');font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#0b1626;color:#d9e4f2;font:17px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;-webkit-text-size-adjust:100%}
a{color:#ffd24a}a:focus-visible{outline:3px solid #f2f5fa;outline-offset:2px}
.haut{background:#ffd24a;color:#16243c}
.haut div{max-width:1000px;margin:0 auto;padding:0 16px;display:flex;justify-content:space-between;align-items:center;gap:12px}
.haut a{color:#16243c;text-decoration:none;font-weight:700;font-size:15px;padding:12px 0}
.haut .marque{font-family:'Archivo Black',Impact,sans-serif;font-style:italic;font-weight:400;font-size:19px;letter-spacing:.5px}
.haut nav{display:flex;gap:18px}
main{max-width:1000px;margin:0 auto;padding:18px 16px 48px}
.texte{max-width:680px}
.fil{font-size:14px;color:#9db1cc;margin:0 0 14px}.fil a{color:#9db1cc}
h1{font:400 clamp(28px,5.2vw,46px)/1.12 'Archivo Black',Impact,sans-serif;color:#f2f5fa;margin:0 0 16px;max-width:860px;text-wrap:balance}
h2{font:700 23px/1.25 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#f2f5fa;margin:38px 0 8px}
h3{font-size:18px;color:#f2f5fa;margin:26px 0 4px}
.an{white-space:nowrap}
p{margin:0 0 14px}
.chapo{font-size:20px;line-height:1.55;color:#f2f5fa;max-width:720px;margin-bottom:22px}
figure{margin:24px 0}figure img,.st img{display:block;width:100%;height:auto;background:#e8e0cf}
figcaption{font-size:14px;color:#9db1cc;margin-top:6px}
.jouer{display:inline-block;background:#ffd24a;color:#16243c;font-weight:700;font-size:18px;text-decoration:none;padding:14px 26px;border-bottom:5px solid #b38f22}
.jouer:hover{background:#ffde78}
.enjeu{background:#10233f;border-left:5px solid #ffd24a;padding:20px 20px 24px;margin:40px 0;max-width:720px}
.enjeu h2{margin-top:0}
.tab{overflow-x:auto;margin:14px 0 8px}
table{border-collapse:collapse;width:100%;max-width:760px;font-variant-numeric:tabular-nums;font-size:15px;line-height:1.3}
th,td{padding:8px 7px;text-align:right;border-bottom:1px solid #1f3a5f}
th{color:#9db1cc;font-weight:600;font-size:13px}
th[scope=row]{text-align:left;color:#f2f5fa;font-size:15px}
td.pts{font-weight:700;color:#ffd24a}
.note{display:block;font-weight:400;font-size:13px;color:#9db1cc}
.st{display:grid;grid-template-columns:1fr;gap:8px 28px;margin:44px 0}
.st h2{margin:0 0 2px}.lieu{color:#9db1cc;font-size:15px;margin-bottom:8px}
.cartes{display:grid;grid-template-columns:1fr;gap:26px;margin:28px 0;padding:0;list-style:none}
.cartes img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;background:#e8e0cf}
.cartes h2,.cartes h3{margin:10px 0 4px;font-size:20px;line-height:1.25}.cartes p{font-size:16px;margin:0}
.sources{font-size:14px;line-height:1.7;color:#9db1cc;margin-top:44px;border-top:1px solid #1f3a5f;padding-top:14px}
.sources h2{font-size:16px;margin:0 0 6px}.sources ul{margin:0;padding-left:18px}.sources a{color:#c6d5e8}
footer{border-top:1px solid #1f3a5f;color:#9db1cc;font-size:14px}footer div{max-width:1000px;margin:0 auto;padding:20px 16px 34px}footer a{color:#c6d5e8}
@media(min-width:720px){.st{grid-template-columns:1.05fr 1fr;align-items:center}.st:nth-of-type(even) .im{order:2}.cartes{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.pt{display:none}th,td{padding:8px 5px}.haut nav{gap:14px}.haut a{font-size:14px}}`;

/* Le compteur de visites du jeu (GoatCounter, sans cookie) : en ligne seulement. */
const COMPTEUR = `<script>if(location.protocol==="https:"&&/(^|\\.)multiplex\\.club$/.test(location.hostname)){var g=document.createElement("script");g.async=true;g.src="https://gc.zgo.at/count.js";g.setAttribute("data-goatcounter","https://d1manager.goatcounter.com/count");document.head.appendChild(g)}</script>`;

function controleTableau(p) {
  const L = p.tableau.lignes, v = p.tableau.vdeux ? 2 : 3, m = L.map(l => l[1] + l[2] + l[3]);
  if (new Set(m).size !== 1 || m[0] !== 2 * (L.length - 1)) erreurs.push(p.adresse + " : nombre de matchs incohérent " + [...new Set(m)]);
  const pts = l => l[1] * v + l[2] - ((p.tableau.retraits || {})[l[0]] || 0); // retraits : { club : points de sanction }
  for (const l of L) if (pts(l) !== l[6]) erreurs.push(`${p.adresse} : ${l[0]} devrait avoir ${pts(l)} points, pas ${l[6]}`);
  const som = i => L.reduce((a, l) => a + l[i], 0);
  if (som(1) !== som(3)) erreurs.push(p.adresse + ` : ${som(1)} victoires pour ${som(3)} défaites`);
  if (som(4) !== som(5)) erreurs.push(p.adresse + ` : ${som(4)} buts pour, ${som(5)} contre`);
  for (let i = 1; i < L.length; i++) if (L[i][6] > L[i - 1][6]) erreurs.push(p.adresse + " : classement mal rangé à " + L[i][0]);
}
function tableau(p) {
  const T = p.tableau, d = T.vdeux; controleTableau(p);
  return `<h2 id="classement">${esc(T.titre)}</h2>
<div class="tab"><table>
<thead><tr><th scope="col">Rang</th><th scope="col" style="text-align:left">Club</th><th scope="col">Pts</th><th scope="col"><abbr title="Victoires">V</abbr></th><th scope="col"><abbr title="Nuls">N</abbr></th><th scope="col"><abbr title="Défaites">D</abbr></th><th scope="col" class="pt"><abbr title="Buts pour">Bp</abbr></th><th scope="col" class="pt"><abbr title="Buts contre">Bc</abbr></th><th scope="col"><abbr title="Différence de buts">Diff</abbr></th>${d ? '<th scope="col">À 3 pts</th>' : ""}</tr></thead>
<tbody>
${T.lignes.map((l, i) => { const df = l[4] - l[5]; return `<tr><td>${i + 1}</td><th scope="row">${esc(l[0])}${l[7] ? `<span class="note">${esc(l[7])}</span>` : ""}</th><td class="pts">${l[6]}</td><td>${l[1]}</td><td>${l[2]}</td><td>${l[3]}</td><td class="pt">${l[4]}</td><td class="pt">${l[5]}</td><td>${df > 0 ? "+" : ""}${df}</td>${d ? `<td>${l[1] * 3 + l[2]}</td>` : ""}</tr>`; }).join("\n")}
</tbody></table></div>${d ? '\n<p class="note">Une victoire valait deux points. La dernière colonne donne le total avec trois points par victoire.</p>' : ""}`;
}
const carte = (p, q, h) => `<li><a href="${base(p)}${q.adresse}/"><img src="${base(p)}pages-img/${q.vignette || q.image}.webp" width="1200" height="${hauteur(q.vignette || q.image)}" loading="lazy" alt="${esc(q.alt)}"></a><${h}><a href="${base(p)}${q.adresse}/">${esc(q.h1)}</a></${h}><p>${esc(q.court)}</p></li>`;
/* Les espaces insécables de la typographie française, dans le texte seulement (ni balises, ni script, ni style). */
const insecables = h => h.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/).map((t, i) => i % 2 ? t :
  t.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (\d{3})\b/g, "$1\u00a0$2")
   .replace(/(\d+(?:e|er)?) (places|points|buts|matchs|minute|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|spectateurs|personnes)\b/g, "$1\u00a0$2")
   .replace(/\b(\d)-(\d)\b/g, "$1\u2011$2")).join("");
const an = p => +p.adresse.match(/(\d{4})-\d+$/)[1]; // l'année du coup d'envoi, lue dans l'adresse
const hauteur = i => /^direct/.test(i) ? 785 : /^jeu-/.test(i) ? 768 : 675;

function page(p) {
  const B = base(p), hub = PAGES.find(x => x.type === "liste"), titre = p.titre, desc = remplit(p.description, p), [cree, modif] = DATES[p.adresse] || [];
  if (!cree) erreurs.push(p.adresse + " : pas de date dans dates.json");
  if (titre.length > 62) erreurs.push(p.adresse + " : titre de " + titre.length + " signes"); 
  if (desc.length > 162 || desc.length < 90) erreurs.push(p.adresse + " : description de " + desc.length + " signes");
  for (const i of [p.image + ".webp", "partage-" + p.adresse.replace(/\//g, "-") + ".jpg"]) if (!fs.existsSync(path.join(RACINE, "pages-img", i))) erreurs.push(p.adresse + " : image absente " + i);
  const partage = SITE + "pages-img/partage-" + p.adresse.replace(/\//g, "-") + ".jpg";
  const filArbre = [["Multiplex", SITE]].concat(p.type === "saison" ? [["Saisons", url(hub)]] : [], [[p.type === "saison" ? p.titre.split(" :")[0] : p.type === "jeu" ? "Le jeu" : p.type === "stades" ? "Stades" : "Saisons", url(p)]]);
  const graphe = [{ "@type": "BreadcrumbList", itemListElement: filArbre.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) }];
  const autres = PAGES.filter(q => q !== p && q.type !== "liste");
  let corps = "";
  const tete = `<figure><img src="${B}pages-img/${p.image}.webp" width="1200" height="${hauteur(p.image)}" fetchpriority="high" alt="${esc(p.alt)}"><figcaption>${esc(p.legende)}</figcaption></figure>`;
  const article = { "@type": "Article", headline: p.h1, description: desc, inLanguage: "fr", image: [partage], datePublished: cree, dateModified: modif, mainEntityOfPage: url(p), author: EDITEUR, publisher: EDITEUR };
  if (p.type === "saison") {
    graphe.unshift(article);
    corps = `${tete}<div class="texte">${p.corps}</div>
${tableau(p)}
<div class="texte">${p.apresTableau}</div>
<section class="enjeu"><h2>Rejouer cette saison</h2><p>${esc(p.jeu.texte)}</p><p>Sur l'accueil du jeu, choisissez <b>${esc(p.jeu.pays)}</b>, puis la saison <b>« ${esc(p.jeu.nom)} · ${esc(p.jeu.titre)} »</b>. Elle est ouverte à tous, gratuitement.</p><a class="jouer" href="${B}">▶ Jouer à Multiplex</a></section>`;
  } else if (p.type === "stades") {
    graphe.unshift({ ...article, about: p.stades.map(s => ({ "@type": "StadiumOrArena", name: s.nom, address: { "@type": "PostalAddress", addressLocality: s.ville } })) });
    corps = p.stades.map((s, i) => `<section class="st" id="${s.id}"><div class="im"><img src="${B}pages-img/${s.id}.webp" width="1200" height="675"${i ? ' loading="lazy"' : ' fetchpriority="high"'} alt="${esc(s.nom)}, ${esc(s.ville)}, reconstitué en 3D dans Multiplex"></div><div><h2>${esc(s.nom)}</h2><p class="lieu">${esc(s.ville)} · ${esc(s.club)}</p><p>${esc(s.texte)}</p></div></section>`).join("\n")
      + `<div class="texte">${p.corps}</div><p><a class="jouer" href="${B}">▶ Jouer à Multiplex</a></p>`;
  } else if (p.type === "jeu") {
    const faq = p.faq.map(([q, r]) => [q, remplit(r, p)]);
    graphe.unshift({ ...JEU, description: desc }, { "@type": "FAQPage", mainEntity: faq.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) });
    corps = `<p><a class="jouer" href="${B}">▶ Jouer gratuitement</a></p>${tete}<div class="texte">${p.corps}
<h2>Questions fréquentes</h2>
${faq.map(([q, r]) => `<h3>${esc(q)}</h3><p>${esc(r)}</p>`).join("\n")}</div><p><a class="jouer" href="${B}">▶ Jouer à Multiplex</a></p>`;
  } else {
    const L = PAGES.filter(q => q.type === "saison").sort((a, b) => an(a) - an(b) || a.ordre - b.ordre);
    graphe.unshift({ "@type": "CollectionPage", name: p.h1, description: desc, url: url(p), inLanguage: "fr", isPartOf: { "@type": "WebSite", name: "Multiplex", url: SITE },
      mainEntity: { "@type": "ItemList", itemListElement: L.map((q, i) => ({ "@type": "ListItem", position: i + 1, url: url(q), name: q.h1 })) } });
    corps = `<ul class="cartes">${L.map(q => carte(p, q, "h2")).join("\n")}</ul>`;
  }
  const suite = p.type === "liste" ? PAGES.filter(q => q.type === "stades" || q.type === "jeu") : p.type === "saison" ? [autres.filter(q => q.type === "saison")[(p.ordre) % (autres.filter(q => q.type === "saison").length)], PAGES.find(q => q.type === "stades")] : autres.filter(q => q.type === "saison").slice(0, 2);
  const actif = q => q === p ? ' aria-current="page"' : "";
  const [jeu, stades] = ["jeu", "stades"].map(t => PAGES.find(q => q.type === t));
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(p)}">
<meta name="theme-color" content="#0b1626">
<meta property="og:type" content="${p.type === "jeu" || p.type === "liste" ? "website" : "article"}">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Multiplex">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(p)}">
<meta property="og:image" content="${partage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.alt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='4' fill='%230b1626'/%3E%3Cpath d='M4 18 6 6h4l2 6 4-6h4l-2 12h-4l1-6-3 4h-1l-2-4-1 6z' fill='%23ffd24a'/%3E%3C/svg%3E">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graphe }).replace(/</g, "\\u003c")}</script>
<style>${STYLE.replace("BASE", B)}</style>
${COMPTEUR}
</head>
<body>
<header class="haut"><div><a class="marque" href="${B}">MULTIPLEX</a><nav aria-label="Rubriques"><a href="${B}${hub.adresse}/"${actif(hub)}>Saisons</a><a href="${B}${stades.adresse}/"${actif(stades)}>Stades</a><a href="${B}${jeu.adresse}/"${actif(jeu)}>Le jeu</a></nav></div></header>
<main>
<p class="fil">${filArbre.map(([n, u], i) => i === filArbre.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${u === SITE ? B : B + u.slice(SITE.length)}">${esc(n)}</a> › `).join("")}</p>
<h1>${esc(p.h1).replace(/\b\d{4}-\d{2,4}\b/g, '<span class="an">$&</span>')}</h1>
<p class="chapo">${esc(p.chapo)}</p>
${remplit(corps, p)}
<section><h2>À lire aussi</h2><ul class="cartes">${suite.map(q => carte(p, q, "h3")).join("\n")}</ul></section>
${p.sources.length ? `<section class="sources"><h2>Sources</h2><ul>${p.sources.map(([n, u]) => `<li><a href="${esc(u)}" rel="noopener">${esc(n)}</a></li>`).join("")}</ul></section>` : ""}
</main>
<footer><div>Multiplex est un jeu indépendant et gratuit, sans lien avec les clubs, les ligues ni les joueurs cités. Les images sont des captures du jeu. <a href="${B}confidentialite.html">Confidentialité</a></div></footer>
</body>
</html>
`;
  if (/—/.test(html)) erreurs.push(p.adresse + " : tiret long");
  return insecables(html);
}

const sorties = {};
for (const p of PAGES) sorties[p.adresse + "/index.html"] = page(p);
const dernier = Object.values(DATES).map(d => d[1]).sort().pop();
sorties["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>${SITE}</loc><lastmod>${dernier}</lastmod></url>
${PAGES.map(p => `<url><loc>${url(p)}</loc><lastmod>${DATES[p.adresse][1]}</lastmod></url>`).join("\n")}
</urlset>
`;
sorties["robots.txt"] = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`;
if (erreurs.length) { console.error("À CORRIGER, rien n'est écrit :\n  " + erreurs.join("\n  ")); process.exit(1); }
let ecarts = 0;
for (const [f, c] of Object.entries(sorties)) {
  const d = path.join(RACINE, f);
  if (verifie) { if (!fs.existsSync(d) || fs.readFileSync(d, "utf8") !== c) { console.log("  ✗ pas à jour : " + f); ecarts++; } continue; }
  fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, c); console.log("  ✓ " + f + " (" + Math.round(Buffer.byteLength(c) / 1024) + " Ko)");
}
console.log(verifie ? (ecarts ? ecarts + " fichier(s) à refaire" : "TOUT EST À JOUR") : "chiffres du jeu : " + JSON.stringify(N));
process.exit(ecarts ? 1 : 0);
