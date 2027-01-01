/* Un match en direct d'une saison donnée, photographié dans le jeu lui-même (1200 × 785, png).
   Demande Playwright, three@0.160.0 et les polices du jeu (npm pack @fontsource/vt323, silkscreen, ibm-plex-sans, archivo-black, dépliées dans un dossier).
     node docs/pages/captures-direct.cjs <adresse locale du jeu> <three.module.js> <dossier des polices> <clé de saison> <code du club> <sortie.png> [minute]
   Ensuite : webp dans pages-img/, sous un nom qui commence par « direct ». */
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const [adresse, three, polices, saison, club, sortie, minute = 30] = process.argv.slice(2);
const P = [["VT323", "vt323", 400], ["Silkscreen", "silkscreen", 400], ["Silkscreen", "silkscreen", 700], ["IBM Plex Sans", "ibm-plex-sans", 400], ["IBM Plex Sans", "ibm-plex-sans", 600], ["IBM Plex Sans", "ibm-plex-sans", 700], ["Archivo Black", "archivo-black", 400]];
const css = P.map(([n, d, g]) => `@font-face{font-family:'${n}';font-weight:${g};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(polices, d, "package/files", `${d}-latin-${g}-normal.woff2`)).toString("base64")})}`).join("\n");
(async () => {
  const nav = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] });
  const p = await nav.newPage({ viewport: { width: 1200, height: 785 } });
  p.on("pageerror", e => console.log("  erreur : " + e.message));
  await p.route("**/three.module.js", r => r.fulfill({ path: three, contentType: "text/javascript", headers: { "access-control-allow-origin": "*" } }));
  await p.route("https://fonts.googleapis.com/**", r => r.fulfill({ contentType: "text/css", body: css }));
  await p.goto(adresse); await p.waitForTimeout(3000);
  console.log(await p.evaluate(([s, c]) => {
    nouvellePartie(c, s);
    const chez = () => (G.calendrier || G.cal)[G.journee].some(m => (m.h && m.h.id || m.h || m[0]) === c);
    let n = 0; try { while (!chez() && n++ < 4) jouerJournee(); } catch (e) { return "calendrier : " + e.message; }
    montre("calendrier"); return "journée " + (G.journee + 1);
  }, [saison, club]));
  await p.waitForTimeout(1000);
  for (let i = 0; i < 12 && !await p.evaluate(() => !!document.getElementById("ticker")); i++) { // le mot d'ouverture et les fenêtres d'avant-match, fermés un par un
    console.log("  on passe : " + await p.evaluate(() => { const v = e => e.offsetParent, b = [...document.querySelectorAll("#msgbox button, #fiche button")].filter(v).pop() || [...document.querySelectorAll("button.big")].filter(v)[0]; if (b) b.click(); else montre("calendrier"); return b ? b.textContent.trim() : "rien"; }));
    await p.waitForTimeout(900);
  }
  await p.evaluate(() => { const b = document.getElementById("bJouer"); if (b) b.click(); else lanceMatch(false); });
  const min = () => p.evaluate(() => { const t = document.querySelector(".tMin"); return t ? parseInt(t.textContent) || 0 : 0; });
  for (let i = 0; i < 400; i++) {
    await p.waitForTimeout(700);
    if (await min() >= +minute) break;
    await p.evaluate(() => { const v = document.getElementById("vR"); if (v && !v.classList.contains("on")) v.click(); const m = document.getElementById("msgbox"); const b = m && [...m.querySelectorAll("button")].filter(x => x.offsetParent).pop(); if (b) b.click(); });
  }
  await p.screenshot({ path: sortie }); console.log("  ✓ " + sortie + " à la " + await min() + "e minute");
  await nav.close();
})();
