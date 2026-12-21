"""Joueur flouté : réel avec le tableau redessiné en grand (lisible sur téléphone).
python3 faire_floute.py visuel.png donnees.json NN spec.json
Le haut (logo, numéro, titre, club) et le bas (« Ta réponse en commentaire ») viennent du visuel du post.
Le tableau est redessiné depuis donnees.json : lignes [{xi, nom, p, age, note, cible}], cible = la ligne floutée.
"""
import json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent)); import analyse
png, donnees, n, sortie = sys.argv[1:5]
png = pathlib.Path(png).resolve(); pl = png.with_name(png.stem + "-plaque.png"); analyse.plaque(png, pl)
L = json.load(open(donnees))[n]["lignes"]
X, Y, W, BAS = 60, 418, 960, 1266
h = (BAS - Y - 6) // (len(L) + 1); font = round(h * 0.7)
i = next(k for k, r in enumerate(L) if r["cible"])
c = [dict(x=50,y=40,w=300,h=105,t=0.0,a='fade'), dict(x=905,y=30,w=150,h=90,t=0.15,a='pop'),
     dict(x=80,y=140,w=920,h=75,t=0.35,a='tampon'), dict(x=80,y=212,w=940,h=95,t=0.9,a='tampon'),
     dict(x=150,y=330,w=780,h=80,t=1.7,a='slide'),
     dict(x=0,y=1278,w=1080,h=72,t=7.2,a='fade',dessus=1)]
ph = round(h * 0.6); fy = Y + 3 + (i + 1) * h + (h - ph) / 2
spec = dict(png=png.as_uri(), plaque=pl.as_uri(), clips=c, duree=10.6,
            tableau=dict(x=X, y=Y, w=W, rowh=h, font=font, t=2.3, dur=3.0, lignes=L),
            halo=dict(x=X + 3 + 70, y=round(fy), w=240, h=ph, m=7, t=5.9, voile=0.2),
            fin={"quand": "Gratuit · PC et mobile"})
json.dump(spec, open(sortie, "w"), ensure_ascii=False); print(h, font)
