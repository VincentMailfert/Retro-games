"""Analyse un visuel de quiz 1080x1350 : fond, bandes de la colonne carrière (Devine) ou case floutée (Flouté)."""
from PIL import Image; import numpy as np, sys, json
def plaque(png, out):
    a=np.asarray(Image.open(png).convert('RGB'))
    med=a[2:26].mean(axis=0).astype(np.uint8)        # une ligne de fond prise tout en haut, où il n'y a rien
    Image.fromarray(np.repeat(med[None],1920,axis=0)).save(out)
def devine(png):
    a=np.asarray(Image.open(png).convert('RGB')).astype(int)
    ref=a[2:26].mean(axis=0)
    def bandes(x0,x1,seuil=2):
        d=np.abs(a[:,x0:x1]-ref[None,x0:x1]).max(axis=2)
        on=(d>40).sum(axis=1)>seuil; b=[];s=None
        for y in range(380,1250):
            if on[y] and s is None: s=y
            if not on[y] and s is not None: b.append([s,y]); s=None
        return b
    b=bandes(530,850)
    # première et dernière bande : « Débuts » et « Fin de carrière » ; entre les deux, un club par bande
    lab0=[b[0][0]-6,b[0][1]+6]; lab1=[b[-1][0]-6,b[-1][1]+6]
    cs=[(s+e)//2 for s,e in b[1:-1]]
    bords=[lab0[1]]+[(cs[i]+cs[i+1])//2 for i in range(len(cs)-1)]+[lab1[0]]
    return [lab0]+[[bords[i],bords[i+1]] for i in range(len(cs))]+[lab1]

def floute(png):
    a=np.asarray(Image.open(png).convert('RGB')).astype(int)
    yel=(a[:,:,0]>200)&(a[:,:,1]>170)&(a[:,:,2]<120)
    rows=[y for y in range(420,1300) if yel[y,380:600].sum()>50]
    ys=[r for r in rows]; y0,y1=min(ys),max(ys)
    cols=np.where(yel[y0:y1+1,300:800].sum(axis=0)>10)[0]+300
    # cadre du tableau : bordure claire autour de la liste
    return {"case":[int(cols.min()),int(y0),int(cols.max()),int(y1)]}
if __name__=="__main__":
    kind,png=sys.argv[1:3]
    print(json.dumps(devine(png) if kind=='devine' else floute(png)))
