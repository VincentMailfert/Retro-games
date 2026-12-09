"""Chantier de l'animation des buts (09/12/2026). Usage : python3 extrait_metrica.py DOSSIER/sample-data/data SORTIE.json
Extrait des données ouvertes Metrica Sports les actions qui finissent en but, ramenées à des images clés
à l'échelle du terrain du jeu (105 x 68, attaque vers +x, but adverse en x = +52,5)."""
import csv, json, re, sys, math
D = sys.argv[1]; SORTIE = sys.argv[2]
L, LG = 105.0, 68.0
PAS = 0.2; AVANT = 9.0

def m(x, y):  # coordonnées Metrica [0,1] -> mètres centrés
    return (x - .5) * L, (y - .5) * LG

def lit_csv_tracking(f):
    with open(f) as h:
        r = csv.reader(h); next(r); nums = next(r); tete = next(r)
        noms = []
        for i, c in enumerate(tete):
            if c.startswith('Player') or c == 'Ball': noms.append((c.replace(' ', ''), i))
        fr = {}
        for row in r:
            k = int(row[1]); d = {}
            for n, i in noms:
                try:
                    x, y = float(row[i]), float(row[i + 1])
                    if not (math.isnan(x) or math.isnan(y)): d[n] = (x, y)
                except: pass
            fr[k] = d
    return fr

def jeux():
    for g in (1, 2):
        b = f'{D}/Sample_Game_{g}/Sample_Game_{g}_'
        H = lit_csv_tracking(b + 'RawTrackingData_Home_Team.csv'); A = lit_csv_tracking(b + 'RawTrackingData_Away_Team.csv')
        ev = []
        with open(b + 'RawEventsData.csv') as h:
            for e in csv.DictReader(h):
                f = lambda k: float(e[k]) if e[k] not in ('', 'NaN') else None
                ev.append(dict(equipe=e['Team'], type=e['Type'], sous=e['Subtype'], per=int(e['Period']), f0=int(e['Start Frame']), f1=int(e['End Frame']),
                               de=e['From'].replace(' ', ''), a=e['To'].replace(' ', ''), x0=f('Start X'), y0=f('Start Y'), x1=f('End X'), y1=f('End Y')))
        def pos(k):
            h = H.get(k, {}); a = A.get(k, {})
            d = {'Home:' + n: v for n, v in h.items() if n != 'Ball'}; d.update({'Away:' + n: v for n, v in a.items() if n != 'Ball'})
            if 'Ball' in h: d['Ball'] = h['Ball']
            return d
        for e in ev: e['de'] = e['equipe'] + ':' + e['de'] if e['de'] else ''; e['a'] = e['equipe'] + ':' + e['a'] if e['a'] else ''
        yield f'metrica-{g}', ev, pos
    # le match 3 : format FIFA EPTS
    b = f'{D}/Sample_Game_3/Sample_Game_3_'
    t = open(b + 'metadata.xml').read()
    equipe = {p: tm for p, tm in re.findall(r'<Player id="(P\d+)" teamId="(\w+)">', t)}
    nom = {p: n.replace(' ', '') for p, tm, n in re.findall(r'<Player id="(P\d+)" teamId="(\w+)">\s*<Name>([^<]*)</Name>', t)}
    chan = {c: p for c, p in re.findall(r'<PlayerChannel channelId="x" id="(\w+)_x" playerId="(P\d+)"/>', t)}
    specs = []
    for s0, s1, corps in re.findall(r'<DataFormatSpecification endFrame="(\d+)" separator=":" startFrame="(\d+)">(.*?)</DataFormatSpecification>', t, re.S):
        refs = [c[:-2] for c in re.findall(r'playerChannelId="(\w+)"', corps) if c.endswith('_x')]
        specs.append((int(s1), int(s0), refs))
    tm_nom = {'FIFATMA': 'Team A', 'FIFATMB': 'Team B'}
    fr = {}
    with open(b + 'tracking.txt') as h:
        for ligne in h:
            k, reste = ligne.strip().split(':', 1)
            k = int(k); joueurs, balle = reste.split(':')[0], reste.split(':')[1]
            sp = next((s for s in specs if s[0] <= k <= s[1]), specs[-1])
            d = {}
            for c, xy in zip(sp[2], joueurs.split(';')):
                x, y = xy.split(',')
                if x != 'NaN': p = chan[c]; d[tm_nom[equipe[p]] + ':' + nom[p]] = (float(x), float(y))
            bx, by = balle.split(',')[:2]
            if bx != 'NaN': d['Ball'] = (float(bx), float(by))
            fr[k] = d
    ev = []
    for e in json.load(open(b + 'events.json'))['data']:
        st = e.get('subtypes'); st = st if isinstance(st, list) else ([st] if st else [])
        eq = e['team']['name']
        ev.append(dict(equipe=eq, type=e['type']['name'], sous='-'.join(s['name'] for s in st), per=e['period'], f0=e['start']['frame'], f1=e['end']['frame'],
                       de=eq + ':' + e['from']['name'].replace(' ', '') if e.get('from') else '', a=eq + ':' + e['to']['name'].replace(' ', '') if e.get('to') else '',
                       x0=e['start']['x'], y0=e['start']['y'], x1=e['end']['x'], y1=e['end']['y']))
    yield 'metrica-3', ev, lambda k: fr.get(k, {})

def pas_nan(v): return v is not None and not (isinstance(v, float) and math.isnan(v))

actions = []
for src, ev, pos in jeux():
    for i, s in enumerate(ev):
        if s['type'] != 'SHOT' or 'GOAL' not in s['sous']: continue
        eq = s['equipe']; kTir = s['f0']; kFin = s['f1']
        sens = 1 if s['x0'] > .5 else -1   # vers quel but
        def tr(xy):
            x, y = m(*xy); return round(x * sens, 2), round(y * sens, 2)
        # le début de la possession : on remonte tant que l'équipe garde le ballon, au plus AVANT secondes
        k0 = kTir - int(AVANT * 25)
        debut = kTir
        for e in reversed(ev[:i]):
            if e['per'] != s['per'] or e['f0'] < k0: break
            if e['equipe'] != eq and e['type'] not in ('CHALLENGE', 'CARD'):
                debut = e['f1']; break
            debut = e['f0']
        debut = max(debut, k0)
        seq = [e for e in ev[:i + 1] if e['per'] == s['per'] and e['f0'] >= debut - 1 and e['equipe'] == eq and e['type'] in ('PASS', 'SHOT', 'BALL LOST', 'CHALLENGE', 'SET PIECE', 'RECOVERY')]
        seq = [e for e in seq if e['type'] in ('PASS', 'SHOT')]
        acteurs = []
        for e in seq:
            for p in (e['de'], e['a']):
                if p and p not in acteurs: acteurs.append(p)
        buteur = s['de']
        P = pos(kTir)
        if buteur not in P: print('buteur absent', src, kTir); continue
        bx, by = P[buteur]
        # rôles : buteur A, porteurs du ballon (P1, P2...), deux appels proches, quatre défenseurs proches, gardien adverse
        role = {buteur: 'A'}; n = 0
        for p in reversed(acteurs):
            if p not in role and p in P: n += 1; role[p] = 'P%d' % n
        mates = sorted([p for p in P if p.startswith(eq + ':') and p not in role], key=lambda p: math.dist(P[p], (bx, by)))
        for j, p in enumerate(mates[:2]): role[p] = 'R%d' % (j + 1)
        adv = [p for p in P if p != 'Ball' and not p.startswith(eq + ':')]
        but_x = 1.0 if sens > 0 else 0.0
        gk = min(adv, key=lambda p: abs(P[p][0] - but_x)); role[gk] = 'G'
        defs = sorted([p for p in adv if p != gk], key=lambda p: math.dist(P[p], (bx, by)))
        for j, p in enumerate(defs[:4]): role[p] = 'D%d' % (j + 1)
        t0 = kTir - int(AVANT * 25)   # les positions couvrent toujours neuf secondes ; la possession dit d'où l'on peut partir
        images = {}; balle = []
        k = t0
        while k <= kFin + 2:
            Pk = pos(k)
            t = round((k - kTir) / 25, 2)
            for p, r in role.items():
                if p in Pk: images.setdefault(r, []).append([t, *tr(Pk[p])])
            if 'Ball' in Pk: balle.append([t, *tr(Pk['Ball'])])
            k += int(PAS * 25)
        touches = []
        for e in seq:
            if e['de'] in role and pas_nan(e['x0']):
                g = 'tir' if e['type'] == 'SHOT' else ('centre' if 'CROSS' in e['sous'] else 'passe')
                touches.append(dict(t=round((e['f0'] - kTir) / 25, 2), j=role[e['de']], geste=g, x=tr((e['x0'], e['y0']))[0], z=tr((e['x0'], e['y0']))[1],
                                    vers=role.get(e['a']), t1=round((e['f1'] - kTir) / 25, 2), x1=tr((e['x1'], e['y1']))[0] if pas_nan(e['x1']) else None, z1=tr((e['x1'], e['y1']))[1] if pas_nan(e['x1']) else None))
        tete = 'HEAD' in s['sous']
        tirx, tirz = tr((s['x0'], s['y0']))
        dist = math.hypot(L / 2 - tirx, tirz)
        passes = [tc for tc in touches if tc['geste'] != 'tir']
        der = passes[-1] if passes else None
        # le type, du plus évident au plus général
        js = [tc['j'] for tc in passes]
        unedeux = any(js[a] == js[a + 2] and js[a] != js[a + 1] for a in range(len(js) - 2)) or any(tc['j'] == 'A' for tc in passes[:-1]) and der and der['vers'] == 'A'
        if dist > 20: typ = 'frappe de loin'
        elif der and (der['geste'] == 'centre' or (tete and abs(der['z']) > 12)): typ = 'centre'
        elif der and abs(der['z']) > 20 and der['x'] > 30: typ = 'débordement'
        elif unedeux: typ = 'une-deux'
        elif passes and passes[0]['x'] < 0 and (s['f0'] - debut) / 25 < 10: typ = 'contre'
        else: typ = 'combinaison'
        if not passes and dist <= 20: typ = 'percée'
        actions.append(dict(id=f"{src}-{s['per']}-{kTir}", source=f"Metrica Sports sample-data, {src.replace('metrica-', 'match ')}, période {s['per']}, image {kTir}",
                            type=typ, tete=tete, distanceTir=round(dist, 1), passes=len(passes), possession=round((kTir - debut) / 25, 1),
                            utilisable=(kTir - debut) / 25 >= 2, dureeTir=round((kFin - kTir) / 25, 2), but=dict(z=tr((s['x1'], s['y1']))[1]), tir=dict(x=tirx, z=tirz), touches=touches, joueurs=images, ballon=balle))
        print(src, s['per'], kTir, typ, 'tête' if tete else '', f'{dist:.0f} m', len(passes), 'passes', f'{(kTir-debut)/25:.1f} s')
json.dump(dict(echelle='mètres, terrain 105 x 68, attaque vers +x, but en x = +52,5 ; t en secondes, 0 = la frappe', pas=PAS, actions=actions),
          open(SORTIE, 'w'), ensure_ascii=False, separators=(',', ':'))
