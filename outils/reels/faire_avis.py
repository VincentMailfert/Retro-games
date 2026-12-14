import json, re, pathlib
R=pathlib.Path('/home/claude/reels')
S=json.load(open(R/'src/serie.json'))
DE={1:"du FC Metz",2:"de l'OM",3:"de l'ASSE",4:"de l'AS Monaco",5:"de l'AJA",6:"des Girondins"}
for p in S:
    svg=(R/f"src/blason-{p['blason']}.svg").read_text()
    svg=re.sub(r'font-family="[^"]*"','font-family="VCR,monospace"',svg).replace('font-weight="bold"','font-weight="normal"')
    d,club=DE[p['n']].split(' ',1)
    spec=dict(p, blasonSvg=svg, fin={"quand":p['case'],"titre":f"Prends les rênes<br>{d} <b>{club}</b>"})
    json.dump(spec,open(R/f"specs/avis-{p['n']:02d}.json","w"),ensure_ascii=False)
print('ok')
