const fs=require('fs');let h=fs.readFileSync('/home/claude/retro-games/championnat/harness-pays.cjs','utf8');
h=h.slice(0,h.indexOf('let FAILS')).replace('{PAYS,','{PAYS,TXT:PRENOMS_VRAIS,').replace(/__dirname/g,'"/home/claude/retro-games/championnat"');
h+=`;const o={};for(const k in SAISONS){const S=SAISONS[k];o[k]={an:S.an,pays:S.pays||"FR",d1:S.starsD1,d2:S.starsD2,l1:S.d1,l2:S.d2};}
fs.writeFileSync('/home/claude/work/tables.json',JSON.stringify({o,pre:api.TXT}));process.exit(0)`;
fs.writeFileSync('/tmp/t.cjs',h);require('/tmp/t.cjs');
