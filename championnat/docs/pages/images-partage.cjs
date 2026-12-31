/* Les images de partage (1200 × 630) de chaque page : la capture du jeu et le titre par-dessus.
   Demande Playwright.  node docs/pages/images-partage.cjs [adresse]  (sans adresse : toutes) */
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const IMG = path.join(__dirname, "..", "..", "pages-img"), b64 = f => fs.readFileSync(path.join(IMG, f)).toString("base64");
(async () => {
  const nav = await chromium.launch(), p = await nav.newPage({ viewport: { width: 1200, height: 630 } });
  for (const f of fs.readdirSync(path.join(__dirname, "contenus"))) {
    const c = require("./contenus/" + f); if (process.argv[2] && process.argv[2] !== c.adresse) continue;
    await p.setContent(`<style>@font-face{font-family:AB;src:url(data:font/woff2;base64,${b64("archivo-black.woff2")})}
      body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#0b1626;font-family:AB;color:#f2f5fa}
      img{position:absolute;inset:0;width:1200px;height:630px;object-fit:cover}
      .v{position:absolute;inset:auto 0 0 0;background:#0b1626;border-top:8px solid #ffd24a;padding:22px 44px 26px}
      h1{font-weight:400;font-size:42px;line-height:1.14;margin:0;text-wrap:balance}p{margin:0 0 6px;color:#ffd24a;font-style:italic;font-size:24px}</style>
      <img src="data:image/webp;base64,${b64(c.image + ".webp")}"><div class="v"><p>MULTIPLEX</p><h1>${c.h1}</h1></div>`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    const s = "partage-" + c.adresse.replace(/\//g, "-") + ".jpg"; await p.screenshot({ path: path.join(IMG, s), type: "jpeg", quality: 82 }); console.log("  ✓ " + s);
  }
  await nav.close();
})();
