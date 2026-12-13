/* LE BANC D'ESSAI DES BUTS (chantier animation des buts, 04/12/2026)
   Rejoue, image par image et à l'identique (même graine, même horloge), chaque but des matchs du prototype
   docs/prototype-match-3d.html, de la montée de tension jusqu'au ballon au fond, et en tire :
   - une vidéo par but (25 images/s) et une planche de huit images, pour comparer avant/après la même action ;
   - une mesure du piétinement : combien de temps le porteur du ballon reste quasi immobile dans les trente
     derniers mètres avant que le tir parte.
   Usage, depuis championnat/ :
     node docs/banc-buts.cjs --sortie DOSSIER [--page autre-prototype.html] [--graine 7] [--delai 2300] [--three CHEMIN/three.module.js] [--buts 0:4,1:5]
   Il faut Playwright et Chrome, ffmpeg pour les vidéos, et three@0.160.0 (le CDN est remplacé par le fichier local). */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : d; };
const SORTIE = path.resolve(arg("sortie", "banc-sortie"));
const GRAINE = +arg("graine", 7);
const THREE = arg("three", path.join(path.dirname(require.resolve("three", { paths: [process.cwd(), path.join(process.env.HOME || "", "outils"), "/home/claude/outils"] })), "three.module.js"));
const PAGE = path.resolve(arg("page", path.join(__dirname, "prototype-match-3d.html")));
const IPS = 25, PAS = 1000 / IPS;
const DELAI = +arg("delai", 2300);   // la vitesse du direct : 3000 (lente), 2300 (normale), 950 (rapide)

(async () => {
  fs.mkdirSync(SORTIE, { recursive: true });
  // un navigateur neuf par but : sans carte graphique, il ne rend pas ses contextes 3D assez vite
  let nav = null;
  const ouvre = async (match = 0) => { if (nav) await nav.close();
  nav = await chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined,
      args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
    const ctx = await nav.newContext({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
    await ctx.route(/cdn\.jsdelivr\.net\/npm\/three@/, r => r.fulfill({ path: THREE, contentType: "text/javascript" }));
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await ctx.addInitScript(g => {
      let t = 0, id = 0; const q = [];
      performance.now = () => t;
      window.requestAnimationFrame = cb => { q.push([++id, cb]); return id; };
      window.cancelAnimationFrame = i => { const k = q.findIndex(e => e[0] === i); if (k >= 0) q.splice(k, 1); };
      window.__pas = ms => { t += ms; const l = q.splice(0); for (const [, cb] of l) { try { cb(t); } catch (e) { console.error(e); } } };
      let a = g; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    }, GRAINE);
    const page = await ctx.newPage();
    page.on("pageerror", e => console.error("  ! page :", e.message));
    await page.goto("file://" + PAGE + "?match=" + match);
    if (arg("fete", "")) await page.evaluate(f => { window.__fete = f; }, arg("fete", ""));   // une célébration précise (13/12/2026)
    /* la bannière « BUT ! » du prototype couvre le but au moment où le filet tremble ; le jeu, lui, ne la passe pas à la
       scène (son propre flash attend delaiFilet) : on la cache pour filmer ce que le joueur voit (09/12/2026) */
    await page.addStyleTag({ content: "#alerte,.groupe,#banniere{display:none!important}" });
    await page.waitForFunction(() => window.__banc && window.__pas, null, { timeout: 30000 }); return page; };
  let page = await ouvre();
  const matchs = await page.evaluate(() => window.__banc.matchs());
  await page.close();
  let liste = [];
  const choix = arg("buts", null);
  if (choix) liste = choix.split(",").map(s => s.split(":").map(Number));
  else matchs.forEach((idxs, m) => idxs.forEach(i => liste.push([m, i])));
  const bilan = [];
  for (const [m, i] of liste) {
    page = await ouvre(m);
    const nom = `but-m${m}-l${i}`, dos = path.join(SORTIE, nom); fs.rmSync(dos, { recursive: true, force: true }); fs.mkdirSync(dos);
    // le coup d'envoi, puis dix secondes sans filmer pour que les équipes entrent et que le jeu tourne
    await page.evaluate(([m, i, d]) => { window.__banc.vitesse(d); window.__banc.depart(m, i, 10000); }, [m, i, DELAI]);
    // une image par appel : une rafale d'images d'un coup fait perdre le contexte 3D au navigateur (pelouse noire)
    for (let k = 0; k < 250; k++) await page.evaluate(p => window.__pas(p), PAS);
    const traces = []; let n = 0, apresBut = -1;
    for (let k = 0; k < IPS * 22; k++) {
      await page.evaluate(p => window.__pas(p), PAS);
      const s = await page.evaluate(() => window.__banc.sonde());
      traces.push(s);
      await page.locator("#scene").screenshot({ path: path.join(dos, String(n++).padStart(4, "0") + ".png") });
      if (apresBut < 0 && s && s.phase === "but") apresBut = k;
      if (apresBut >= 0 && k - apresBut > IPS * +arg("apres", 3)) break;
    }
    fs.writeFileSync(path.join(dos, "traces.json"), JSON.stringify(traces));
    /* le piétinement : le ballon presque immobile au sol (moins de 1,5 m/s) dans les trente derniers mètres, pendant que
       le jeu tourne, avant le but. On compte le total et la plus longue séquence d'un seul tenant. */
    let pietine = 0, plusLong = 0, cours = 0;
    for (let k = 1; k < traces.length; k++) {
      const s = traces[k], p = traces[k - 1];
      if (!s || !p || s.phase !== "jeu") { cours = 0; if (s && s.phase === "but") break; continue; }
      const v = Math.hypot(s.ballon[0] - p.ballon[0], s.ballon[2] - p.ballon[2]) * IPS;
      const immobile = Math.abs(s.ballon[0]) > s.L / 2 - 30 && s.ballon[1] < 1 && v < 1.5;
      if (immobile) { pietine += 1 / IPS; cours += 1 / IPS; plusLong = Math.max(plusLong, cours); } else cours = 0;
    }
    try {
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(IPS), "-i", path.join(dos, "%04d.png"), "-pix_fmt", "yuv420p", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", path.join(SORTIE, nom + ".mp4")]);
      const pas = Math.max(1, Math.floor(n / 8));
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(dos, "%04d.png"), "-vf", `select='not(mod(n\\,${pas}))',scale=360:-1,tile=4x2`, "-frames:v", "1", path.join(SORTIE, nom + "-planche.png")]);
    } catch (e) { console.error("  ! ffmpeg :", e.message); }
    const r = { but: nom, images: n, pietinement_s: +pietine.toFixed(2), plus_long_s: +plusLong.toFixed(2), duree_s: +(n / IPS).toFixed(1) };
    bilan.push(r); console.log(JSON.stringify(r));
  }
  fs.writeFileSync(path.join(SORTIE, "bilan.json"), JSON.stringify({ graine: GRAINE, date: new Date().toISOString(), buts: bilan }, null, 1));
  await nav.close();
})().catch(e => { console.error(e); process.exit(1); });
