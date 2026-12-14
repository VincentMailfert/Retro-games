"""Filme un réel Multiplex image par image et l'encode en MP4 (1080x1920, 30 i/s, muet).
python3 filmer.py SERIE spec.json sortie.mp4 [--stills 1,5,9]
SERIE = avis | devine | floute | ligne  (fichiers moteur/SERIE.js et moteur/SERIE.css)
"""
import asyncio, glob, json, os, pathlib, re, subprocess, sys
from playwright.async_api import async_playwright

ICI = pathlib.Path(__file__).parent
RACINE = ICI.parent
FPS = 30

# Polices : dossier où « npm pack @fontsource/... » a été déballé (FONTS), et dossier du logo et de la police VCR (SRC)
FONTS = pathlib.Path(os.environ.get("FONTS", RACINE/"fonts"))
SRC = pathlib.Path(os.environ.get("SRC", RACINE/"src"))
def polices(css):
    def rempl(m):
        nom = m.group(1).split("/")[-1]
        if m.group(1).startswith("../src/"): return f'url("{(SRC/nom).as_uri()}")'
        trouve = glob.glob(f"{FONTS}/**/{nom}", recursive=True)
        if not trouve: sys.exit(f"Police introuvable : {nom} (dossier {FONTS})")
        return f'url("{pathlib.Path(trouve[0]).as_uri()}")'
    return re.sub(r'url\("?(\.\./[^")]+)"?\)', rempl, css)
def page(serie, spec):
    css = polices((ICI/"base.css").read_text() + (ICI/f"{serie}.css").read_text())
    logo = (SRC/"logo.svg").read_text()
    js = (ICI/"base.js").read_text() + "\n" + (ICI/f"{serie}.js").read_text()
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>
<div id="fond"></div><div id="lignes"></div><div id="scene"></div><div id="vign"></div><div id="crt"></div>
<script>const LOGO={json.dumps(logo)};window.SPEC={json.dumps(spec, ensure_ascii=False)};</script>
<script>{js}</script></body></html>"""

async def filmer(serie, spec, sortie, stills=None):
    pages = pathlib.Path(os.environ.get("PAGES", "/tmp/reels-pages")); pages.mkdir(parents=True, exist_ok=True)
    h = pages/(pathlib.Path(sortie).stem + ".html"); h.write_text(page(serie, spec))
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1080, "height": 1920})
        await pg.goto(h.as_uri())
        await pg.evaluate("document.fonts.ready")
        # précharge les images de la scène
        await pg.evaluate("rend(0)"); await pg.wait_for_timeout(600)
        if stills:
            for t in stills:
                await pg.evaluate(f"rend({t})"); await pg.wait_for_timeout(50)
                await pg.screenshot(path=str(pathlib.Path(sortie).with_suffix(f".t{t}.jpg")), type="jpeg", quality=90)
            await b.close(); return
        d = await pg.evaluate("duree()")
        n = int(round(d * FPS))
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(sortie)],
                              stdin=subprocess.PIPE)
        for i in range(n):
            await pg.evaluate(f"rend({i / FPS})")
            ff.stdin.write(await pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close(); ff.wait()
        await b.close()
    return d

if __name__ == "__main__":
    serie, specf, sortie = sys.argv[1:4]
    stills = [float(x) for x in sys.argv[5].split(",")] if len(sys.argv) > 5 and sys.argv[4] == "--stills" else None
    spec = json.load(open(specf))
    print(asyncio.run(filmer(serie, spec, sortie, stills)))
