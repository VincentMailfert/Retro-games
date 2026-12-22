"""LE NOUVEAU VENU FANTÔME (v3.42) : un inconnu découvre multiplex.club sur son téléphone, sans rien savoir du jeu.
Il arrive sur l'accueil, clique ce qui saute aux yeux, choisit un club, et joue jusqu'à cinq matchs. Deux profils :
  - le pressé : « Laisser la magie opérer », puis le bouton le plus visible à chaque écran ;
  - le passionné : « Choisir mon club », un pays et un club au hasard, et il ouvre parfois un autre onglet du menu.
On note : les erreurs de la page, les écrans où il reste coincé (rien à cliquer, ou il tourne en rond), le nombre de
clics et de secondes avant le coup d'envoi du premier match, et le nombre de mots à lire sur chaque écran rencontré.
Usage : python3 fantome-navigateur.py [--essais N] [--graine N] [--captures dossier] [--json fichier]
Prérequis : playwright pour Python et Chromium ; three.module.js 0.160.0 dans /tmp/fonts/three-0.160.0/build/
(npm pack three@0.160.0). Sans lui, la 3D reste éteinte et le contrôle de la 3D (controle_3d, v3.70) est sauté : il le dit.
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
        # v3.85 : le tout premier direct d'un navigateur part en vitesse « Rapide » (essai décidé le 22/12/2026)
        if st["direct"] and (st["journee"] or 0) == 0 and "vitesse_vue" not in reperes:
            reperes["vitesse_vue"] = True
            if pg.evaluate("()=>tickerDelai!==VITESSES.vR"): erreurs.append("PREMIER MATCH : le tout premier direct ne part pas en vitesse Rapide")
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
        # v3.73 : « Confirmer » ne doit pas écraser la ligne qu'il confirme (marché de la semaine, maillot nu : sur téléphone,
        # le bouton prenait toute la largeur et le nom se lisait un mot par ligne, sous le bouton)
        if "Signer" in act:
            pg.wait_for_timeout(250)
            ecrase = pg.evaluate("""()=>[...document.querySelectorAll('.bMkSig.big, .bMaSig.big')].filter(b=>b.offsetParent&&b.previousElementSibling)
              .map(b=>Math.round(100*b.getBoundingClientRect().width/Math.max(1,b.parentElement.getBoundingClientRect().width))).filter(p=>p>70)""")
            if ecrase: erreurs.append(f"MISE EN PAGE : après « {act[:20]} », le bouton Confirmer écrase sa ligne (il prend {ecrase[0]} % de la largeur)")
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

SONDE_GL = """(()=>{ window.__gl={crees:0, perdus:0};
  const orig=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(t,...a){ const deja=this.__ctx, c=orig.call(this,t,...a);
    if(c && !deja && /webgl/.test(t)){ this.__ctx=c; __gl.crees++; this.addEventListener('webglcontextlost',()=>__gl.perdus++); }
    return c; }; })();"""

def controle_3d(p):
    """LA 3D VUE PAR LE FANTÔME (v3.70, constat de l'auteur du 16/12/2026 : sur son PC, la carte graphique du navigateur avait
    planté, plus aucun match ne passait en 3D, et le fantôme n'avait rien vu, parce qu'il ne regardait que les erreurs et que le
    jeu retombe sur ses dessins sans en écrire). Trois contrôles, une fois par nuit :
      1. l'accueil, une minute : combien de fois il ouvre la carte graphique (jusqu'en v3.68, un contexte WebGL neuf par stade
         du défilé, sept par minute ; depuis la v3.70, un seul pour tout le défilé) ;
      2. le premier direct : la maquette 3D est-elle vraiment à l'écran ?
      3. la carte graphique qui lâche en plein match : le direct doit retomber sur ses dessins, sans toile noire."""
    if not os.path.exists(THREE): return ["three.module.js absent : contrôle de la 3D sauté"], {}
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
    ctx = b.new_context(viewport={"width": 1280, "height": 800}, device_scale_factor=1, locale="fr-FR")
    ctx.add_init_script(SONDE_GL)
    ctx.route("**/*", lambda r: r.fulfill(path=THREE, content_type="application/javascript") if "three.module.js" in r.request.url
              else (r.continue_() if r.request.url.startswith(("file:", "data:", "blob:")) else r.abort()))
    pg = ctx.new_page(); pg.on("dialog", lambda d: d.accept()); soucis, mesures = [], {}
    pg.goto(URL); pg.wait_for_timeout(60000)
    n = pg.evaluate("__gl.crees"); mesures["contextes_accueil_1_min"] = n
    if n > 3: soucis.append(f"l'accueil a ouvert la carte graphique {n} fois en une minute (2 attendus : le test de départ et le défilé)")
    if not pg.evaluate("!!document.querySelector('canvas.a3Toile.vu')"): soucis.append("l'accueil n'affiche pas son stade en 3D")
    for _ in range(40):  # jusqu'au premier coup d'envoi, par la magie
        if pg.evaluate("document.body.classList.contains('mode-direct')"): break
        st = pg.evaluate(ETAT, PRIO)
        act = st["calque"][0] if st["calque"] else ("bMagie" if not st["jeu"] and st["magie"] else (st["prio"] or st["big"] or [None])[0])
        if act: clique(pg, act)
        pg.wait_for_timeout(4500 if act == "bMagie" else 1300)
    try: pg.wait_for_function("!!document.querySelector('#stDirect.en3d canvas.st3d')", timeout=15000); mesures["direct_en_3d"] = True
    except Exception: mesures["direct_en_3d"] = False; soucis.append("le premier direct ne montre pas la maquette 3D (le jeu est resté sur ses dessins)")
    if mesures["direct_en_3d"]:
        pg.evaluate("()=>{ const cv=document.querySelector('canvas.st3d'); const gl=cv.getContext('webgl2')||cv.getContext('webgl'); gl.getExtension('WEBGL_lose_context').loseContext(); }")
        pg.wait_for_timeout(2500)
        r = pg.evaluate("()=>({toile:!!document.querySelector('canvas.st3d'), en3d:!!document.querySelector('#stDirect.en3d'), dessins:!!(typeof STD!=='undefined'&&STD&&STD.tic)})")
        mesures["perte_en_match"] = r
        if r["toile"] or r["en3d"] or not r["dessins"]: soucis.append(f"la carte graphique lâche en plein match et le direct ne retombe pas sur ses dessins ({r})")
    pg.screenshot(path=f"{CAPT}/controle-3d.png"); b.close()
    return soucis, mesures

ECRANS_VUS = ["ecranCalendrier", "ecranEffectif", "ecranMercato", "ecranFinances", "ecranClub", "ecranClassement", "ecranCoupe", "ecranEurope"]
OEIL = """()=>{
  const vis=e=>e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden';
  const vides=[...document.querySelectorAll('#app *')].filter(e=>{ if(!vis(e)||e.children.length||e.textContent.trim()) return false;
      if(/^(INPUT|TEXTAREA|SELECT|CANVAS|IMG|PROGRESS|HR|BUTTON|svg|path|rect|circle)$/i.test(e.tagName)||e.closest('svg')) return false;
      const r=e.getBoundingClientRect(), s=getComputedStyle(e);
      return r.width>120&&r.height>8&&parseFloat(s.borderTopWidth)>0&&s.borderTopStyle!=='none'&&!/rgba\\(0, 0, 0, 0\\)|transparent/.test(s.borderTopColor)&&s.backgroundImage==='none'; })
    .map(e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className?'.'+String(e.className).trim().split(/\\s+/).join('.'):''));
  const t=document.getElementById('app').innerText, m=t.match(/\\bundefined\\b|\\bNaN\\b|\\[object Object\\]|\\bnull\\b/);
  const img=[...document.images].filter(i=>vis(i)&&i.complete&&i.naturalWidth===0).length;
  return {vides, sale:m?m[0]+' : …'+t.slice(Math.max(0,m.index-50),m.index+30).replace(/\\s+/g,' ')+'…':null, img};
}"""

def controle_ecrans(p):
    """L'ŒIL DU JOUEUR, EN AUTOMATIQUE (v3.72, ratissage du 17/12/2026 : sur ordinateur, le mercato montrait un cadre vide à
    droite du marché tant qu'aucun joueur n'était choisi, et aucun contrôle ne regardait les écrans avec des yeux). Une fois par
    nuit, sur ordinateur puis sur téléphone, une partie neuve et les huit grands écrans. Sur chacun : pas de cadre bordé vide
    (un panneau qui attend son contenu se cache), pas de « undefined », « NaN », « null » ni « [object Object] » à l'écran,
    pas d'image cassée. Ce contrôle ne juge pas la mise en page : un texte qui déborde reste l'affaire des captures."""
    soucis = []
    for nom, larg, haut, mobile in (("ordinateur", 1366, 768, False), ("téléphone", 390, 844, True)):
        b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
        ctx = b.new_context(viewport={"width": larg, "height": haut}, device_scale_factor=1, is_mobile=mobile, has_touch=mobile, locale="fr-FR")
        ctx.route("**/*", lambda r: r.fulfill(path=THREE, content_type="application/javascript") if "three.module.js" in r.request.url and os.path.exists(THREE)
                  else (r.continue_() if r.request.url.startswith(("file:", "data:", "blob:")) else r.abort()))
        pg = ctx.new_page(); pg.on("dialog", lambda d: d.accept()); erreurs = []
        pg.on("pageerror", lambda e: erreurs.append(str(e).split("\n")[0][:200]))
        pg.goto(URL); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{ const S=SAISONS['1995-96']; nouvellePartie(S.d1[0], '1995-96'); }"); pg.wait_for_timeout(800)
        clique(pg, "bIntro"); pg.wait_for_timeout(600)
        for e in ECRANS_VUS:
            pg.evaluate("(e)=>{ ['fiche','msgbox'].forEach(i=>{const n=document.getElementById(i); if(n) n.style.display='none';}); window[e](); }", e); pg.wait_for_timeout(500)
            r = pg.evaluate(OEIL)
            for v in r["vides"]: soucis.append(f"{e} sur {nom} : un cadre vide à l'écran ({v})")
            if r["sale"]: soucis.append(f"{e} sur {nom} : texte cassé à l'écran ({r['sale']})")
            if r["img"]: soucis.append(f"{e} sur {nom} : {r['img']} image(s) cassée(s)")
        for x in sorted(set(erreurs)): soucis.append(f"erreur de page sur {nom} pendant le tour des écrans : {x}")
        b.close()
    return soucis

def controle_petit_ecran(p):
    """LE DIRECT SUR UN PETIT TÉLÉPHONE (v3.77, ratissage du 20/12/2026, première nuit jouée en 320 x 568). Sous 390 px de large,
    la rangée de commandes du direct (vitesse, pause, voix, consigne, Banc, Compos) demandait 366 px : elle élargissait la grille,
    le fil du match était coupé à droite et le bouton « Compos » sortait de l'écran. 360 px, c'est la largeur de la plupart des
    téléphones Android ; le fantôme ne jouait qu'en 390. Une fois par nuit, en 320 puis en 360 : une partie neuve, le coup
    d'envoi, et rien de visible ne doit dépasser le bord droit de l'écran pendant le direct."""
    soucis = []
    for larg, haut in ((320, 568), (360, 740)):
        b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
        ctx = b.new_context(viewport={"width": larg, "height": haut}, device_scale_factor=1, is_mobile=True, has_touch=True, locale="fr-FR")
        ctx.route("**/*", lambda r: r.fulfill(path=THREE, content_type="application/javascript") if "three.module.js" in r.request.url and os.path.exists(THREE)
                  else (r.continue_() if r.request.url.startswith(("file:", "data:", "blob:")) else r.abort()))
        pg = ctx.new_page(); pg.on("dialog", lambda d: d.accept())
        pg.goto(URL); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{ const S=SAISONS['1995-96']; nouvellePartie(S.d1[0], '1995-96'); }"); pg.wait_for_timeout(800)
        for _ in range(10):
            if pg.evaluate("document.body.classList.contains('mode-direct')"): break
            if not clique(pg, "bIntro"): clique(pg, "bJouer")
            pg.wait_for_timeout(900)
        if not pg.evaluate("document.body.classList.contains('mode-direct')"): soucis.append(f"en {larg} px, le direct ne s'ouvre pas"); b.close(); continue
        pg.wait_for_timeout(2000)
        hors = pg.evaluate("""()=>{ const W=innerWidth, out=[]; for(const e of document.querySelectorAll('#ticker, #ctlTactique, #ctlTactique button, #ctlVitesse button')){
          if(!e.offsetParent) continue; const r=e.getBoundingClientRect(); if(r.width>0 && r.right>W+1) out.push((e.id||e.textContent.trim().slice(0,12))+' jusqu\u2019à '+Math.round(r.right)+' px'); } return out.slice(0,4); }""")
        if hors: soucis.append(f"en {larg} px, le direct dépasse de l'écran : " + ", ".join(hors))
        b.close()
    return soucis

resultats = []
with sync_playwright() as p:
    soucis_3d, mesures_3d = controle_3d(p)
    print("Contrôle de la 3D : " + (" · ".join(f"{k} = {v}" for k, v in mesures_3d.items()) or "-")
          + (" · ✗ " + " ; ".join(soucis_3d) if soucis_3d else " · rien à signaler"), flush=True)
    soucis_ecrans = controle_ecrans(p)
    print("Tour des écrans : " + ("✗ " + " ; ".join(soucis_ecrans) if soucis_ecrans else "rien à signaler"), flush=True)
    soucis_petit = controle_petit_ecran(p)
    print("Direct sur petit écran : " + ("✗ " + " ; ".join(soucis_petit) if soucis_petit else "rien à signaler"), flush=True)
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
anomalies += [{"controle_3d": s} for s in soucis_3d if "absent" not in s]
anomalies += [{"tour_des_ecrans": s} for s in soucis_ecrans]
anomalies += [{"petit_ecran": s} for s in soucis_petit]
verbeux = sorted({(e["ecran"], e["mots"]) for r in resultats for e in r["ecrans"]}, key=lambda x: -x[1])[:6]
print("\nÉcrans les plus bavards : " + " · ".join(f"{m} mots ({s.split('|')[0]} {s.split('|')[1][:30]})" for s, m in verbeux))
if SORTIE: json.dump({"graine": GRAINE, "controle_3d": {"mesures": mesures_3d, "soucis": soucis_3d}, "tour_des_ecrans": soucis_ecrans, "petit_ecran": soucis_petit, "essais": resultats}, open(SORTIE, "w"), ensure_ascii=False, indent=1)
print("TOUT EST VERT" if not anomalies else f"✗ {len(anomalies)} PARCOURS À REGARDER (captures dans {CAPT})")
sys.exit(1 if anomalies else 0)
