import json, pathlib
R=pathlib.Path('/home/claude/reels')
src=(R/'src/fabriquer-serie.py').read_text()
ns={}; exec(src[src.index('SERIE = ['):src.index('def ligne')], ns)
for p in ns['SERIE']:
    spec=dict(n=p['n'],titre=p['titre'],sous=p['sous'],unite=p['unite'],lignes=[list(l) for l in p['lignes']],
              fin={"quand":"Gratuit · PC et mobile","titre":"Tous ces joueurs<br>sont dans <b>Multiplex</b>" if p['n'] not in (3,7) else "Tous ces clubs<br>sont dans <b>Multiplex</b>","sous":"Prends les rênes de ton club."})
    json.dump(spec,open(R/f"specs/ligne-cachee-{p['n']:02d}.json","w"),ensure_ascii=False)
print('ok')
