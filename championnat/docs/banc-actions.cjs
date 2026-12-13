/* LE BANC DES ACTIONS SANS BUT (chantier de l'animation, 12/12/2026). Joue N secondes de direct d'un match du prototype,
   sans filmer (rapide), et mesure, pendant les actions qui ne finissent pas en but (arrêts, tirs à côté, poteaux…),
   avant la frappe : les joueurs au-dessus de 10 m/s, la pointe de vitesse, et le ballon qui « saute » (plus de 45 m/s).
   Usage, depuis championnat/ : node docs/banc-actions.cjs [--page autre.html] [--match 0] [--secondes 240] [--graine 7] */
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : d; };
const PAGE = path.resolve(arg("page", path.join(__dirname, "prototype-match-3d.html")));
const THREE = path.join(path.dirname(require.resolve("three", { paths: [process.cwd(), "/home/claude/outils"] })), "three.module.js");
const M = +arg("match", 0), SEC = +arg("secondes", 240), GRAINE = +arg("graine", 7), IPS = 25, PAS = 1000 / IPS;
(async () => {
  const nav = await chromium.launch({ executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const ctx = await nav.newContext({ viewport: { width: 360, height: 640 } });
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/three@/, r => r.fulfill({ path: THREE, contentType: "text/javascript" }));
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await ctx.addInitScript(g => { let t = 0, id = 0; const q = []; performance.now = () => t;
    window.requestAnimationFrame = cb => { q.push([++id, cb]); return id; }; window.cancelAnimationFrame = i => { const k = q.findIndex(e => e[0] === i); if (k >= 0) q.splice(k, 1); };
    window.__pas = (ms, n) => { const out = []; for (let k = 0; k < n; k++) { t += ms; const l = q.splice(0); for (const [, cb] of l) { try { cb(t); } catch (e) {} } out.push(window.__banc && window.__banc.sonde()); } return out; };
    let a = g; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }, GRAINE);
  const page = await ctx.newPage(); page.on("pageerror", e => console.error("  ! page :", e.message));
  await page.goto("file://" + PAGE + "?match=" + M);
  await page.waitForFunction(() => window.__banc && window.__pas, null, { timeout: 30000 });
  await page.evaluate(() => { window.__banc.vitesse(2300); window.__banc.depart(+new URLSearchParams(location.search).get("match") || 0, 2, 300); });
  const T = []; for (let k = 0; k < SEC * IPS; k += 25) T.push(...await page.evaluate(([p, n]) => window.__pas(p, n), [PAS, 25]));
  await nav.close();
  console.log('images', T.length, 'avec action', T.filter(s => s && s.act).length, 'nulles', T.filter(s => !s).length, JSON.stringify(T.filter((s,i)=>i%150===0).map(s=>[s.phase, s.act&&s.act.genre, s.act&&+s.act.u.toFixed(2), s.act&&s.act.uTir])));
  const par = {}; let pire = 0;
  for (let k = 1; k < T.length; k++) { const s = T[k], p = T[k - 1]; const a = s && s.act, b = p && p.act;
    if (!a || !b || a.genre === "but" || a.u >= a.uTir || s.phase !== "jeu") continue;
    const g = par[a.genre] || (par[a.genre] = { images: 0, rapides: 0, sauts: 0, vmax: 0 }); g.images++;
    s.joueurs.forEach((q, j) => { const r = p.joueurs[j]; if (!q || !r || q[3]) return; const v = Math.hypot(q[0] - r[0], q[1] - r[1]) * IPS;
      if (v > 10) g.rapides += 1 / IPS; g.vmax = Math.max(g.vmax, v); });
    if (Math.hypot(s.ballon[0] - p.ballon[0], s.ballon[2] - p.ballon[2]) * IPS > 45) { g.sauts++; if (process.argv.includes("--detail")) console.log(" saut", a.genre, "u", a.u.toFixed(2), "uTir", a.uTir, "T", a.T, "tempo", a.tempo, "y", s.ballon[1].toFixed(1), "v", (Math.hypot(s.ballon[0] - p.ballon[0], s.ballon[2] - p.ballon[2]) * IPS).toFixed(0), JSON.stringify(p.ballon), JSON.stringify(s.ballon), "u-1", b.u.toFixed(3), b.genre); } }
  for (const [g, v] of Object.entries(par)) console.log(g.padEnd(10), "images", String(v.images).padStart(5), "| >10 m/s", v.rapides.toFixed(1), "s-joueur | vmax", v.vmax.toFixed(1), "| sauts ballon", v.sauts);
})().catch(e => { console.error(e); process.exit(1); });
