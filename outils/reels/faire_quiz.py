import json, sys, pathlib, subprocess
sys.path.insert(0,'/home/claude/reels/specs'); import analyse
R=pathlib.Path('/home/claude/reels')
FIN={"quand":"Gratuit · PC et mobile"}
def devine(nom):
    png=R/f"src/{nom}.png"; pl=R/f"src/{nom}-plaque.png"; analyse.plaque(png,pl)
    it=analyse.devine(str(png))
    c=[dict(x=50,y=40,w=300,h=105,t=0.0,a='fade'), dict(x=905,y=30,w=150,h=90,t=0.15,a='pop'),
       dict(x=240,y=140,w=600,h=75,t=0.35,a='tampon'), dict(x=240,y=212,w=620,h=118,t=0.9,a='tampon'),
       dict(x=0,y=515,w=430,h=600,t=1.7,a='grand')]
    t=2.5
    for s,e in it:
        c.append(dict(x=420,y=s,w=440,h=e-s,t=round(t,2),a='slide')); t+=0.7
    c.append(dict(x=0,y=1265,w=1080,h=85,t=round(t+0.2,2),a='fade'))
    sil_y=520+ (1110-520)*0.30
    spec=dict(png=png.as_uri(),plaque=pl.as_uri(),clips=c,duree=round(t+2.9,2),
              q=dict(x=245,y=sil_y,t=round(t+0.6,2),size=210),fin=FIN)
    return spec
def floute(nom):
    png=R/f"src/{nom}.png"; pl=R/f"src/{nom}-plaque.png"; analyse.plaque(png,pl)
    x0,y0,x1,y1=analyse.floute(str(png))['case']
    c=[dict(x=50,y=40,w=300,h=105,t=0.0,a='fade'), dict(x=905,y=30,w=150,h=90,t=0.15,a='pop'),
       dict(x=80,y=140,w=920,h=75,t=0.35,a='tampon'), dict(x=80,y=212,w=940,h=95,t=0.9,a='tampon'),
       dict(x=280,y=330,w=520,h=80,t=1.7,a='slide'),
       dict(x=350,y=415,w=390,h=862,t=2.3,a='wipe',dur=3.0),
       dict(x=0,y=1278,w=1080,h=72,t=7.2,a='fade',dessus=1)]
    cx,cy=(x0+x1)/2,(y0+y1)/2
    spec=dict(png=png.as_uri(),plaque=pl.as_uri(),clips=c,duree=10.6,
              halo=dict(x=x0,y=y0,w=x1-x0,h=y1-y0,t=5.9,voile=1),fin=FIN)
    return spec
if __name__=="__main__":
    nom=sys.argv[1]
    spec=devine(nom) if 'devine' in nom else floute(nom)
    json.dump(spec,open(R/f"specs/{nom}.json","w"),ensure_ascii=False); print(spec['duree'])
