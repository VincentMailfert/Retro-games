/* Les maquettes des vrais stades, photographiées de jour dans le jeu lui-même (1600 × 900, png).
   Demande Playwright et une copie de three@0.160.0 (npm pack three@0.160.0).
     node docs/pages/captures-stades.cjs <adresse locale du jeu> <chemin de three.module.js> <dossier de sortie> ["Nom du stade"]
   Ensuite : réduire à 1200 × 675 en webp dans pages-img/. */
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const [adresse, three, sortie, seul] = process.argv.slice(2);
const COUL = { "Parc des Princes": ["#1d2f6f", "#c8231f"], "Vélodrome": ["#ffffff", "#5fb4e5"], "Geoffroy-Guichard": ["#1f8a4c", "#ffffff"], "Félix-Bollaert": ["#e8b21c", "#c8231f"],
  "La Beaujoire": ["#f3d21b", "#1f8a4c"], "Gerland": ["#ffffff", "#1d2f6f"], "Parc Lescure": ["#14284f", "#ffffff"], "Saint-Symphorien": ["#8a1c2b", "#f4edd8"], "San Siro": ["#c8231f", "#1d4f9c"],
  "Delle Alpi": ["#ffffff", "#1b1b1b"], "Olimpico": ["#8a1c2b", "#e8b21c"], "Luigi Ferraris": ["#1d4f9c", "#ffffff"] };
(async () => {
  const nav = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] });
  const p = await nav.newPage({ viewport: { width: 1600, height: 900 } });
  await p.route("**/three.module.js", r => r.fulfill({ path: three, contentType: "text/javascript", headers: { "access-control-allow-origin": "*" } }));
  await p.goto(adresse); await p.waitForTimeout(5000); fs.mkdirSync(sortie, { recursive: true });
  const noms = await p.evaluate(() => {
    const f = window.fabriqueMatch3D; // de jour, bien centré
    window.fabriqueMatch3D = (T, o) => { o.heure = "jour"; o.decalage = 0; const m = f(T, o), z = m.zoom; m.zoom = () => z.call(m, .78); return m; };
    const st = document.createElement("style"); st.textContent = ".a3Ecran,.a3Voile{display:none!important}"; document.head.appendChild(st);
    return Object.keys(STADES_VRAIS);
  });
  for (const n of noms.filter(n => !seul || n === seul)) {
    await p.evaluate(([n, c]) => { clearTimeout(A3_T); const F = STADES_VRAIS[n], e = JSON.parse(JSON.stringify(F.fiche || F)); e.cap = e.cap || 40000; e.aff = e.aff || .9;
      accueil3dMonte(e, { id: "", a: c[0], b: c[1] }, null, null); }, [n, COUL[n] || ["#c8231f", "#ffffff"]]);
    await p.waitForTimeout(5000);
    const s = path.join(sortie, n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z]+/g, "-").toLowerCase() + ".png");
    await p.screenshot({ path: s }); console.log("  ✓ " + s);
  }
  await nav.close();
})();
