"""Story Instagram Multiplex « Nouvelle saison » (1080x1920, JPG).
Usage : python3 story-saison.py chemin/vers/championnat/index.html CLE-SAISON "Accroche d'une phrase." sortie.jpg
  L'appel « Réécris l'histoire avec le club de ton choix sur multiplex.club » est fixe, ajouté par le gabarit.
  CLE-SAISON : la clé de la saison dans SAISONS (ex. ITA-1999-00, ou 1999-00 pour la France).
Polices : dossiers fontsource décompressés dans FONTS (défaut /tmp/fonts), comme carrousel.py.
Le logo (logo.svg) doit être à côté de ce script.
Zones sûres d'une story : rien d'important dans les 250 px du haut ni les 340 px du bas."""
import asyncio, glob, html, os, sys
from playwright.async_api import async_playwright
from PIL import Image

ICI = os.path.dirname(os.path.abspath(__file__))
F = os.environ.get("FONTS", "/tmp/fonts")
def fonte(motif):
    r = glob.glob(f"{F}/**/{motif}", recursive=True); return r[0] if r else ""

LIGUE = {"FR": "Division 1", "ANG": "Premier League", "ITA": "Serie A", "ESP": "Liga",
         "ALL": "Bundesliga", "POR": "Liga portugaise", "ECO": "Championnat d'Écosse"}

def drapeau(pays):  # petits drapeaux en pixels, 15x10
    r = lambda x, y, w, h, c: f"<rect x='{x}' y='{y}' width='{w}' height='{h}' fill='{c}'/>"
    trois = lambda a, b, c: r(0, 0, 5, 10, a) + r(5, 0, 5, 10, b) + r(10, 0, 5, 10, c)
    d = {
        "FR": trois("#1f4fa8", "#f2f2f2", "#e23a3a"),
        "ITA": trois("#1d9a52", "#f2f2f2", "#e23a3a"),
        "ANG": r(0, 0, 15, 10, "#f2f2f2") + r(6, 0, 3, 10, "#d32f3a") + r(0, 4, 15, 2, "#d32f3a"),
        "ESP": r(0, 0, 15, 10, "#c8202f") + r(0, 3, 15, 4, "#ffc400"),
        "ALL": r(0, 0, 15, 4, "#151515") + r(0, 3, 15, 4, "#dd0000") + r(0, 7, 15, 3, "#ffce00"),
        "POR": r(0, 0, 6, 10, "#0b7a3b") + r(6, 0, 9, 10, "#da291c") + r(4, 3, 4, 4, "#ffd24a"),
        "ECO": r(0, 0, 15, 10, "#1d5fb4") + "".join(r(x, round(x * 10 / 15), 2, 1, "#f2f2f2") + r(x, 9 - round(x * 10 / 15), 2, 1, "#f2f2f2") for x in range(0, 15)),
    }.get(pays, r(0, 0, 15, 10, "#6f7f98"))
    return f"<svg class=drap viewBox='0 0 15 10' shape-rendering='crispEdges'>{d}</svg>"

async def main(jeu, cle, accroche, sortie):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        await pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith("file:") else r.abort())
        await pg.goto("file://" + os.path.abspath(jeu)); await pg.wait_for_timeout(1500)
        S = await pg.evaluate("""(cle)=>{
          const S=SAISONS[cle]; if(!S) return null;
          const L=[]; for(const n of ['CLUBS','CLUBS_D2','CLUBS_EXTRA','CLUBS_ANG','CLUBS_ITA','CLUBS_ESP','CLUBS_ALL','CLUBS_POR','CLUBS_ECO']){ try{ const v=eval(n); if(Array.isArray(v)) L.push(...v); }catch(e){} }
          const NM={}; L.forEach(c=>{ if(!NM[c.id]) NM[c.id]=c.nom; });
          const clubs=S.d1.map(c=>{ const m=/src="([^"]+)"/.exec(maillotFace(c,null,0.7)||''); return {nom:NM[c]||c, src:m?m[1]:null}; });
          return {pays:S.pays, titre:S.titre, nom:S.nom, clubs};
        }""", cle)
        if not S: sys.exit(f"Saison {cle} introuvable dans SAISONS")
        logo = open(os.path.join(ICI, "logo.svg")).read()
        maillots = "".join(f"<img src='{c['src']}' alt=''>" for c in S["clubs"] if c["src"])
        e = html.escape
        ligue = "Ligue 1" if S['pays'] == "FR" and int(S['titre'][:4]) >= 2002 else LIGUE.get(S['pays'], '')  # la D1 s'appelle Ligue 1 depuis 2002-03
        n = len(S['clubs']); cols = 6 if n % 6 == 0 or n <= 18 else 5; rangs = -(-n // cols); taille = 118 if rangs <= 3 else 92
        page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:VT;src:url(file://{fonte('vt323-latin-400-normal.woff2')})}}
@font-face{{font-family:Silk;src:url(file://{fonte('silkscreen-latin-400-normal.woff2')})}}
@font-face{{font-family:Plex;font-weight:400;src:url(file://{fonte('ibm-plex-sans-latin-400-normal.woff2')})}}
@font-face{{font-family:Plex;font-weight:600;src:url(file://{fonte('ibm-plex-sans-latin-600-normal.woff2')})}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1920px;background:#0b1626;color:#e8eef8;font-family:Plex,sans-serif;overflow:hidden;
  background:radial-gradient(ellipse at 50% 18%,#16304f 0%,#0b1626 60%);
  display:flex;flex-direction:column;align-items:center;padding:290px 100px 360px;justify-content:space-between}}
.tag{{display:inline-block;background:#ff6f61;color:#0b1626;font-family:Silk;font-size:54px;letter-spacing:6px;padding:18px 44px;transform:skewX(-10deg)}}
.tag span{{display:inline-block;transform:skewX(10deg)}}
.ligue{{margin-top:76px;display:flex;align-items:center;gap:24px;font-size:42px;font-weight:600;color:#fff}}
.drap{{width:66px;height:44px;box-shadow:0 0 0 3px #0b1626,0 0 0 6px #27466e}}
.nom{{margin-top:26px;font-family:VT;font-size:68px;line-height:1;color:#ffd24a;text-align:center}}
.acc{{margin-top:34px;font-size:34px;line-height:1.45;color:#c9d4e4;text-align:center;max-width:820px}}
.grille{{display:grid;grid-template-columns:repeat({cols},1fr);margin:50px 0 40px;gap:{"18px 22px" if rangs <= 3 else "12px 22px"};transform:rotate(-3deg);
  border:4px solid #ffd24a;padding:30px 34px;background:#0e1d33;box-shadow:12px 12px 0 #e8452c}}
.grille img{{width:{taille}px;height:{taille}px;image-rendering:pixelated}}
.appel{{margin-top:30px;font-size:36px;line-height:1.4;font-weight:600;color:#fff;text-align:center}}
.appel b{{color:#ffd24a;font-weight:600}}
.haut{{display:flex;flex-direction:column;align-items:center}}
.pied{{width:440px}}
.url{{margin-top:22px;text-align:center;font-family:VT;font-size:44px;color:#7e96b5;letter-spacing:1px}}
</style></head><body>
<div class=haut><div class=tag><span>NOUVELLE SAISON</span></div>
<div class=ligue>{drapeau(S['pays'])}<span>{e(ligue)}&nbsp;{e(S['titre'])}</span></div>
<div class=nom>« {e(S['nom'])} »</div>
<div class=acc>{e(accroche)}</div><div class=appel>Réécris l'histoire avec le club de ton choix<br>sur <b>multiplex.club</b></div></div>
<div class=grille>{maillots}</div>
<div class=pied>{logo}</div>
</body></html>"""
        t = os.path.abspath(sortie) + ".html"; open(t, "w").write(page)
        await pg.set_viewport_size({"width": 1080, "height": 1920})
        await pg.unroute("**/*")
        await pg.goto("file://" + t); await pg.wait_for_timeout(800)
        png = sortie + ".png"; await pg.screenshot(path=png)
        await b.close()
    Image.open(png).convert("RGB").save(sortie, quality=92); os.remove(png); os.remove(t); print(sortie)

asyncio.run(main(*sys.argv[1:5]))
