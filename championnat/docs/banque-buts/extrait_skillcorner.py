"""Chantier de l'animation des buts (11/12/2026). Usage :
    python3 extrait_skillcorner.py DOSSIER/opendata/data/matches SORTIE.json [banque-existante.json]
Extrait des données ouvertes de SkillCorner (github.com/SkillCorner/opendata : vingt matchs de A-League 2024-25, les
22 joueurs et le ballon suivis 10 fois par seconde, plus les « dynamic events ») les actions qui finissent en but, au
même format que extrait_metrica.py : terrain 105 x 68, attaque vers +x, but adverse en x = +52,5, t = 0 à la frappe.
Si une banque existante est donnée, ses actions sont gardées et celles de SkillCorner s'y ajoutent.
Les fichiers de suivi (*_tracking_extrapolated.jsonl) sont stockés en LFS : les prendre sur media.githubusercontent.com."""
import csv, json, sys, math, os, glob
D, SORTIE = sys.argv[1], sys.argv[2]
EXIST = sys.argv[3] if len(sys.argv) > 3 else None
L, LG = 105.0, 68.0
PAS = 0.2; AVANT = 9.0; IPS = 10

def vrai(v): return str(v).lower() == 'true'
def num(v):
    try:
        f = float(v); return None if math.isnan(f) else f
    except (TypeError, ValueError): return None

actions = []
for dos in sorted(glob.glob(os.path.join(D, '*'))):
    mid = os.path.basename(dos)
    fm = os.path.join(dos, f'{mid}_match.json'); fe = os.path.join(dos, f'{mid}_dynamic_events.csv'); ft = os.path.join(dos, f'{mid}_tracking_extrapolated.jsonl')
    if not (os.path.exists(fm) and os.path.exists(fe) and os.path.exists(ft)) or os.path.getsize(ft) < 10000: continue
    meta = json.load(open(fm))
    equipe = {p['id']: p['team_id'] for p in meta['players']}
    poste = {p['id']: p['player_role']['acronym'] for p in meta['players']}
    nom = {p['id']: p['short_name'] for p in meta['players']}
    ev = [e for e in csv.DictReader(open(fe)) if e['event_type'] == 'player_possession']
    for e in ev:
        e['f0'] = int(e['frame_start']); e['f1'] = int(e['frame_end']); e['pid'] = int(e['player_id']); e['tid'] = int(e['team_id'])
    ev.sort(key=lambda e: e['f0'])
    # les tirs qui finissent au fond : la possession se termine par un tir, et le tir mène au but
    tirs = []
    for i, s in enumerate(ev):
        if s['end_type'] != 'shot' or not vrai(s['lead_to_goal']): continue
        # le but suit-il ce tir directement ? la possession suivante doit être un engagement de l'autre équipe (ou rien)
        tirs.append(i)
    if not tirs: continue
    fenetres = []
    for i in tirs:
        s = ev[i]; kTir = s['f1']
        fenetres.append((kTir - int(AVANT * IPS) - 2, kTir + 3 * IPS, i))
    besoin = set()
    for a, b, _ in fenetres: besoin.update(range(a, b + 1))
    fr = {}
    with open(ft) as h:
        for ligne in h:
            # lecture rapide : le numéro d'image est en tête de ligne
            k = int(ligne[10:ligne.index(',')])
            if k not in besoin: continue
            d = json.loads(ligne)
            P = {p['player_id']: (p['x'], p['y']) for p in d['player_data'] if p.get('x') is not None}
            bd = d['ball_data']
            if bd and bd.get('x') is not None: P['Ball'] = (bd['x'], bd['y'], bd.get('z') or 0)
            fr[k] = P
    dernierBut = -999
    for a, b, i in fenetres:
        s = ev[i]; kTir = s['f1']; eq = s['tid']; buteur = s['pid']
        if kTir <= dernierBut + 5: print('même but, tir suivant écarté', mid, kTir); continue
        sens = 1 if s['attacking_side'] == 'left_to_right' else -1
        def tr(xy): return round(xy[0] * sens, 2), round(xy[1] * sens, 2)
        P = fr.get(kTir, {})
        if buteur not in P or 'Ball' not in P: print('buteur ou ballon absent', mid, kTir); continue
        # le ballon au fond : la première image où il passe la ligne (ou la dernière connue, au plus 2,5 s)
        kBut = None
        for k in range(kTir, kTir + 25):
            Bk = fr.get(k, {}).get('Ball')
            if Bk and Bk[0] * sens >= L / 2 - .3: kBut = k; break
        if kBut is None: print('ballon jamais au fond', mid, kTir, nom.get(buteur)); continue
        dernierBut = kBut
        # la possession de l'équipe : on remonte tant que la même équipe a le ballon, au plus AVANT secondes
        k0 = kTir - int(AVANT * IPS); debut = s['f0']; seq = [s]
        for e in reversed(ev[:i]):
            if e['period'] != s['period'] or e['f1'] < k0: break
            if e['tid'] != eq: debut = max(debut, e['f1']); break
            seq.insert(0, e); debut = e['f0']
        debut = max(debut, k0)
        seq = [e for e in seq if e['f1'] >= debut]
        role = {buteur: 'A'}; n = 0
        for e in reversed(seq):
            p = e['pid']
            if p not in role and p in P: n += 1; role[p] = 'P%d' % n
        bx, by = P[buteur]
        mates = sorted([p for p in P if p != 'Ball' and equipe.get(p) == eq and p not in role and poste.get(p) != 'GK'], key=lambda p: math.dist(P[p], (bx, by)))
        for j, p in enumerate(mates[:2]): role[p] = 'R%d' % (j + 1)
        adv = [p for p in P if p != 'Ball' and equipe.get(p) not in (None, eq)]
        gks = [p for p in adv if poste.get(p) == 'GK']
        gk = gks[0] if gks else min(adv, key=lambda p: abs(P[p][0] * sens - L / 2)); role[gk] = 'G'
        defs = sorted([p for p in adv if p != gk], key=lambda p: math.dist(P[p], (bx, by)))
        for j, p in enumerate(defs[:4]): role[p] = 'D%d' % (j + 1)
        t0 = kTir - int(AVANT * IPS)
        images = {}; balle = []
        k = t0
        while k <= kBut + 2:
            Pk = fr.get(k, {})
            t = round((k - kTir) / IPS, 2)
            for p, r in role.items():
                if p in Pk: images.setdefault(r, []).append([t, *tr(Pk[p])])
            if 'Ball' in Pk: balle.append([t, *tr(Pk['Ball'][:2])])
            k += int(PAS * IPS)
        touches = []
        for j, e in enumerate(seq):
            p = e['pid']
            if p not in role: continue
            if e is s:
                g = 'tir'; vers = None; f1 = kBut
            else:
                nxt = seq[j + 1] if j + 1 < len(seq) else s
                hp = vrai(e.get('high_pass')); bz0 = fr.get(e['f1'], {}).get('Ball')
                g = 'centre' if hp and bz0 and abs(bz0[1]) > 14 and bz0[0] * sens > 25 else 'passe'
                vers = role.get(nxt['pid']); f1 = nxt['f0']
            B0 = fr.get(e['f1'], {}).get('Ball'); B1 = fr.get(f1, {}).get('Ball')
            if not B0: continue
            x0, z0 = tr(B0[:2]); x1, z1 = tr(B1[:2]) if B1 else (None, None)
            touches.append(dict(t=round((e['f1'] - kTir) / IPS, 2), j=role[p], geste=g, x=x0, z=z0, vers=vers, t1=round((f1 - kTir) / IPS, 2), x1=x1, z1=z1))
        tete = vrai(s.get('is_header'))
        tirx, tirz = tr(P['Ball'][:2])
        dist = math.hypot(L / 2 - tirx, tirz)
        passes = [tc for tc in touches if tc['geste'] != 'tir']
        der = passes[-1] if passes else None
        js = [tc['j'] for tc in passes]
        unedeux = any(js[q] == js[q + 2] and js[q] != js[q + 1] for q in range(len(js) - 2)) or (any(tc['j'] == 'A' for tc in passes[:-1]) and der and der['vers'] == 'A')
        if dist > 20: typ = 'frappe de loin'
        elif der and (der['geste'] == 'centre' or (tete and abs(der['z']) > 12)): typ = 'centre'
        elif der and abs(der['z']) > 20 and der['x'] > 30: typ = 'débordement'
        elif unedeux: typ = 'une-deux'
        elif passes and passes[0]['x'] < 0 and (kTir - debut) / IPS < 10: typ = 'contre'
        else: typ = 'combinaison'
        if not passes and dist <= 20: typ = 'percée'
        # un penalty ou un coup franc direct n'est pas une action : le jeu a déjà sa chorégraphie pour ça
        arrete = s['start_type'] in ('penalty', 'free_kick') or s['game_interruption_before'] in ('penalty', 'free_kick_direct')
        if arrete: print('coup de pied arrêté écarté', mid, kTir); continue
        Bf = fr.get(kBut, {}).get('Ball')
        actions.append(dict(id=f"skillcorner-{mid}-{s['period']}-{kTir}", source=f"SkillCorner opendata, match {mid} ({meta['home_team']['short_name']} - {meta['away_team']['short_name']}), période {s['period']}, image {kTir}, but de {nom.get(buteur)}",
                            type=typ, tete=tete, distanceTir=round(dist, 1), passes=len(passes), possession=round((kTir - debut) / IPS, 1),
                            utilisable=(kTir - debut) / IPS >= 2 and len(images.get('A', [])) > 20 and (kBut - kTir) / IPS <= 1.6, dureeTir=round((kBut - kTir) / IPS, 2),
                            but=dict(z=tr(Bf[:2])[1] if Bf else tirz), tir=dict(x=tirx, z=tirz), touches=touches, joueurs=images, ballon=balle))
        print(mid, s['period'], kTir, typ, 'tête' if tete else '', f'{dist:.0f} m', len(passes), 'passes', f'{(kTir-debut)/IPS:.1f} s', nom.get(buteur))

anciennes = json.load(open(EXIST))['actions'] if EXIST else []
anciennes = [a for a in anciennes if not a['id'].startswith('skillcorner-')]
json.dump(dict(echelle='mètres, terrain 105 x 68, attaque vers +x, but en x = +52,5 ; t en secondes, 0 = la frappe', pas=PAS, actions=anciennes + actions),
          open(SORTIE, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(actions), 'actions SkillCorner,', len(anciennes), 'déjà en banque')
