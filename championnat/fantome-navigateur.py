"""LE NOUVEAU VENU FANTÔME (v3.42) : un inconnu découvre multiplex.club sur son téléphone, sans rien savoir du jeu.
Il arrive sur l'accueil, clique ce qui saute aux yeux, choisit un club, et joue jusqu'à cinq matchs. Deux profils :
  - le pressé : « Laisser la magie opérer », puis le bouton le plus visible à chaque écran ;
  - le passionné : « Choisir mon club », un pays et un club au hasard, et il ouvre parfois un autre onglet du menu.
On note : les erreurs de la page, les écrans où il reste coincé (rien à cliquer, ou il tourne en rond), le nombre de
clics et de secondes avant le coup d'envoi du premier match, et le nombre de mots à lire sur chaque écran rencontré.
Usage : python3 fantome-navigateur.py [--essais N] [--graine N] [--captures dossier] [--json fichier]
Prérequis : playwright pour Python et Chromium ; three.module.js 0.160.0 dans /tmp/fonts/three-0.160.0/build/
(npm pack three@0.160.0), sinon la 3D reste éteinte et le jeu se rabat sur ses dessins, ce qui reste un bon test.
Rien ne part sur internet : la page est ouverte depuis le disque, toute requête extérieure est coupée."""
import json, os, random, sys, time
from playwright.sync_api import sync_playwright

ICI = os.path.dirname(os.path.abspath(__file__))
URL = "file://" + os.path.join(ICI, "index.html")
THREE = "/tmp/fonts/three-0.160.0/build/three.module.js"
def arg(n, d):
    return sys.argv[sys.argv.index("--" + n) + 1] if "--" + n in sys.argv else d
ESSAIS = int(arg("essais", 4)); GRAINE = int(arg("graine", int(time.time()) % 100000))
CAPT = arg("captures", "/tmp/fantome-captures"); SORTIE = arg("json", None)
BUDGET_S = int(arg("budget", 420))  # au-delà, le parcours est noté « temps dépassé »
os.makedirs(CAPT, exist_ok=True)
PRIO = ["bLance", "bOuvreSaison", "bGo", "bIntro", "bJouer", "bMpxNext", "bNext", "bBil", "bInter"]

ETAT = """(PRIO)=>{
  const vis=e=>e&&!e.disabled&&e.offsetParent!==null&&e.getBoundingClientRect().width>0;
  const txt=e=>e.textContent.trim().replace(/\\s+/g,' ').slice(0,40);
  const libre=x=>{const r=x.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){x.scrollIntoView({block:'center'});}
    const q=x.getBoundingClientRect();const e=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);return e&&(e===x||x.contains(e));};
  const fen=['fiche','msgbox'].map(i=>document.getElementById(i)).filter(e=>e&&getComputedStyle(e).display!=='none'&&e.querySelector('button'));
  const calques=fen.length?fen:[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return s.position==='fixed'&&+s.zIndex>0&&vis(e)&&e.querySelector('button');});
  const enCalque=calques.length?[...calques[calques.length-1].querySelectorAll('button')].filter(vis).map(b=>b.id||txt(b)):[];
  const g=(typeof G!=='undefined'&&G)?G:null;
  const h=document.querySelector('#fiche h2, #msgbox h2, #app h2, #app h1');
  return {jeu:!!g, journee:g?g.journee:null, finie:g?!!g.finie:false, vire:g?g.vire:null,
    direct:document.body.classList.contains('mode-direct'), ecran:typeof ECRAN!=='undefined'?ECRAN:null,
    titre:h?txt(h):'', calque:enCalque,
    prio:PRIO.filter(id=>vis(document.getElementById(id))&&libre(document.getElementById(id))),
    magie:vis(document.getElementById('bMagie')), choisir:vis(document.getElementById('bChoisir')),
    clubs:[...document.querySelectorAll('.startclub')].filter(vis).length,
    pays:[...document.querySelectorAll('.accPays')].filter(vis).map(txt),
    vite:vis(document.getElementById('bVite')),
    big:[...document.querySelectorAll('button.big')].filter(b=>vis(b)&&libre(b)).map(b=>b.id||txt(b)),
    menu:[...document.querySelectorAll('nav button, nav a')].filter(vis).map(b=>b.id||txt(b)),
    mots:(document.body.innerText.match(/\\S+/g)||[]).length};
}"""

def clique(pg, cible):
    return pg.evaluate("""(a)=>{const vis=e=>e&&e.offsetParent!==null;
      const e=document.getElementById(a)||[...document.querySelectorAll('button')].find(x=>vis(x)&&x.textContent.trim().replace(/\\s+/g,' ').slice(0,40)===a);
      if(!e)return false; e.scrollIntoView({block:'center'}); e.click(); return true;}""", cible)

def essai(p, n, profil, alea):
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, is_mobile=True, has_touch=True, locale="fr-FR")
    ctx.route("**/*", lambda r: r.fulfill(path=THREE, content_type="application/javascript")
              if "three.module.js" in r.request.url and os.path.exists(THREE)
              else (r.continue_() if r.request.url.startswith(("file:", "data:", "blob:")) else r.abort()))
    pg = ctx.new_page(); erreurs = []
    pg.on("pageerror", lambda e: erreurs.append("PAGE : " + str(e).split("\n")[0][:200]))
    pg.on("console", lambda m: erreurs.append("CONSOLE : " + m.text[:200]) if m.type == "error" and "net::" not in m.text and "Failed to load" not in m.text else None)
    pg.on("dialog", lambda d: d.accept())
    t0 = time.time(); pg.goto(URL); pg.wait_for_timeout(2500)
    journal, ecrans, reperes, bloque = [], {}, {}, None
    dernier, memes, inactif, menu_vu = "", 0, 0, False
    for etape in range(420):
        if time.time() - t0 > BUDGET_S: bloque = {"etape": etape, "ecran": "temps dépassé", "budget_s": BUDGET_S}; pg.screenshot(path=f"{CAPT}/temps-{n}-{profil}.png"); break
        st = pg.evaluate(ETAT, PRIO)
        sig = f"{st['ecran']}|{st['titre']}|{','.join(st['calque'][:3])}"
        if sig not in ecrans: ecrans[sig] = st["mots"]
        if st["jeu"] and "club_choisi" not in reperes: reperes["club_choisi"] = (etape, round(time.time() - t0))
        if (st["direct"] or (st["journee"] or 0) >= 1) and "premier_match" not in reperes: reperes["premier_match"] = (etape, round(time.time() - t0))
        if (st["journee"] or 0) >= 5:
            reperes["cinq_matchs"] = (etape, round(time.time() - t0)); break
        if st["vire"]: reperes["renvoye"] = (etape, round(time.time() - t0)); break
        act = None
        if st["calque"]: act = st["calque"][0] if alea.random() < 0.75 else alea.choice(st["calque"])
        elif st["direct"] and not (st["big"] or st["prio"]):
            clique(pg, "vR"); pg.wait_for_timeout(900); inactif = 0; continue  # on regarde le match en accéléré
        elif st["direct"]: act = (st["big"] or st["prio"])[0]  # le coup de sifflet : la suite
        elif not st["jeu"] and profil == "pressé" and st["magie"]: act = "bMagie"
        elif not st["jeu"] and profil == "passionné" and st["clubs"]:
            if st["pays"] and alea.random() < 0.5 and not reperes.get("pays"):
                reperes["pays"] = True; pg.evaluate("(i)=>[...document.querySelectorAll('.accPays')].filter(e=>e.offsetParent)[i].click()", alea.randrange(len(st["pays"]))); pg.wait_for_timeout(700); continue
            pg.evaluate("(k)=>{const l=[...document.querySelectorAll('.startclub')].filter(e=>e.offsetParent);const e=l[k%l.length];e.scrollIntoView({block:'center'});e.click();}", alea.randrange(1000)); act = "carte de club"
        elif not st["jeu"] and profil == "passionné" and st["choisir"]: act = "bChoisir"
        elif st["prio"]:
            act = st["prio"][0]
            if act == "bJouer" and st["jeu"] and (st["journee"] or 0) >= 1 and st["vite"]: act = "bVite"  # après le premier, il veut aller vite
            if profil == "passionné" and st["jeu"] and st["menu"] and not menu_vu and alea.random() < 0.2:
                menu_vu = True; act = alea.choice(st["menu"])
        elif st["big"]: act = st["big"][0]
        elif st["jeu"] and st["menu"]:  # égaré dans un onglet : il revient au match, comme tout le monde
            m = [x for x in st["menu"] if "Match" in x]
            if m and dernier != f"{st['journee']}:{m[0]}": act = m[0]
        if act is None:
            inactif += 1; pg.wait_for_timeout(1000)
            if inactif >= 8:
                bloque = {"etape": etape, "ecran": sig, "etat": st}; pg.screenshot(path=f"{CAPT}/bloque-{n}-{profil}.png"); break
            continue
        inactif = 0
        if act != "carte de club" and not clique(pg, act): act += " (introuvable)"
        lab = f"{st['journee']}:{act}"; journal.append(lab)
        memes = memes + 1 if lab == dernier else 0; dernier = lab
        if memes >= 6:
            bloque = {"etape": etape, "ecran": sig, "tourne_en_rond": act, "etat": st}; pg.screenshot(path=f"{CAPT}/en-rond-{n}-{profil}.png"); break
        pg.wait_for_timeout(4500 if act == "bMagie" else 1300 if act in ("carte de club", "bIntro") else 650)  # le tirage de la magie dure trois secondes
    pg.screenshot(path=f"{CAPT}/fin-{n}-{profil}.png")
    club = pg.evaluate("()=>typeof G!=='undefined'&&G?(G.monClub+' · '+G.saison):null")
    b.close()
    courants = ("bVite", "bMpxNext", "bJouer", "bIntro", "bLance", "bMagie", "bChoisir", "carte de club", "bNext", "bGo", "bOuvreSaison")
    fenetres = sum(1 for l in journal if l.split(":", 1)[1] not in courants and "Match" not in l)
    return {"essai": n, "profil": profil, "club": club, "reperes": reperes, "fenetres_avant_5_matchs": fenetres, "bloque": bloque, "erreurs": sorted(set(erreurs))[:12],
            "clics": len(journal), "duree_s": round(time.time() - t0), "ecrans": [{"ecran": k, "mots": v} for k, v in ecrans.items()],
            "journal": journal[-60:]}

resultats = []
with sync_playwright() as p:
    for n in range(ESSAIS):
        profil = "pressé" if n % 2 == 0 else "passionné"
        r = essai(p, n, profil, random.Random(GRAINE + n))
        resultats.append(r)
        rp = r["reperes"]
        print(f"{n + 1}. {profil:9} · {r['club'] or 'aucun club'} · premier match : {rp.get('premier_match', ('-', '-'))[0]} clics / {rp.get('premier_match', ('-', '-'))[1]} s"
              f" · {'5 matchs OK' if 'cinq_matchs' in rp else ('renvoyé' if 'renvoye' in rp else 'PAS 5 MATCHS')} · {len(r['erreurs'])} erreur(s)"
              + f" · {r['fenetres_avant_5_matchs']} fenêtres à fermer"
              + (f" · BLOQUÉ sur {r['bloque']['ecran']}" if r["bloque"] else ""), flush=True)
        for e in r["erreurs"]: print("     " + e)
anomalies = [r for r in resultats if r["erreurs"] or r["bloque"] or not ({"cinq_matchs", "renvoye"} & set(r["reperes"]))]
verbeux = sorted({(e["ecran"], e["mots"]) for r in resultats for e in r["ecrans"]}, key=lambda x: -x[1])[:6]
print("\nÉcrans les plus bavards : " + " · ".join(f"{m} mots ({s.split('|')[0]} {s.split('|')[1][:30]})" for s, m in verbeux))
if SORTIE: json.dump({"graine": GRAINE, "essais": resultats}, open(SORTIE, "w"), ensure_ascii=False, indent=1)
print("TOUT EST VERT" if not anomalies else f"✗ {len(anomalies)} PARCOURS À REGARDER (captures dans {CAPT})")
sys.exit(1 if anomalies else 0)
