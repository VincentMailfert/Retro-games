// Concepts de stade ultime, vue de la rue (même cadrage que l'aperçu du jeu : 760 x 420, sol à 350)
const f1=v=>Math.round(v*10)/10;
const GY=350, cx=380, X0=130, X1=630;
const R_=(x,y,w,h,c,ex='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${c}"${ex}/>`;
const Ln=(a,b,c,d,col,w,ex='')=>`<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}" stroke="${col}" stroke-width="${w}"${ex}/>`;
const arcP=(x,wd,yb,yt)=>`M${f1(x)} ${f1(yb)} V${f1(yt+wd/2)} A${f1(wd/2)} ${f1(wd/2)} 0 0 1 ${f1(x+wd)} ${f1(yt+wd/2)} V${f1(yb)} Z`;
let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
const COUL='#c8312f', OR='#e8b84a';
function scene(id, corps, halo='#ffd98a'){
  seed=11; let s=`<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg"><defs>
  <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a15"/><stop offset=".7" stop-color="#0c1d36"/><stop offset="1" stop-color="#173050"/></linearGradient>
  <radialGradient id="halo" cx=".5" cy=".75" r=".55"><stop offset="0" stop-color="${halo}" stop-opacity=".32"/><stop offset="1" stop-color="${halo}" stop-opacity="0"/></radialGradient>
  <radialGradient id="lampe"><stop offset="0" stop-color="#fffbe6" stop-opacity=".95"/><stop offset=".3" stop-color="#ffe58a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd24a" stop-opacity="0"/></radialGradient>
  <radialGradient id="vign" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#02060d" stop-opacity="0"/><stop offset="1" stop-color="#02060d" stop-opacity=".7"/></radialGradient>
  <linearGradient id="vitre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c8"/><stop offset=".55" stop-color="#ffd27a"/><stop offset="1" stop-color="#f0a040"/></linearGradient>
  </defs><rect width="760" height="420" fill="url(#ciel)"/>`;
  for(let i=0;i<60;i++) s+=`<circle cx="${f1(rnd()*760)}" cy="${f1(rnd()*200)}" r="${f1(.4+rnd()*.7)}" fill="#fff" opacity="${f1(.2+rnd()*.5)}"/>`;
  for(let x=0;x<760;){ const w=20+rnd()*40, h=30+rnd()*90; s+=R_(x,GY-h,w,h,'#0f1b2e'); for(let k=0;k<4;k++) s+=R_(x+4+rnd()*(w-8),GY-h+6+rnd()*(h-12),2.4,3,'#ffd88a',` opacity="${f1(.2+rnd()*.4)}"`); x+=w+rnd()*8; }
  s+=`<ellipse cx="${cx}" cy="${GY-40}" rx="360" ry="200" fill="url(#halo)"/>`;
  s+=R_(0,GY,760,70,'#0b1322')+R_(0,GY+30,760,26,'#080e1a');
  for(let x=10;x<760;x+=36) s+=R_(x,GY+42,18,1.4,'#3d4877');
  s+=corps;
  for(let i=0;i<46;i++){ const x=30+rnd()*700, c=['#f2f5fa','#ffd24a','#d8433a','#7ab0ff','#7cff6b'][i%5]; s+=R_(x,GY+4+rnd()*20,1.6,4.2,c,' opacity=".85"'); }
  for(const x of [40,110,650,720]) s+=`<circle cx="${x}" cy="${GY-22}" r="14" fill="url(#lampe)"/>`+Ln(x,GY+10,x,GY-20,'#1d2533',1.6)+`<circle cx="${x}" cy="${GY-22}" r="2.4" fill="#fff6d0"/>`;
  return s+`<rect width="760" height="420" fill="url(#vign)"/></svg>`;
}
const cadran=(x,y,r,PI_='#d3c49e')=>{ let s=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r+2.4)}" fill="${PI_}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fbf4dc"/>`;
  for(let k=0;k<12;k++){ const a=k/12*Math.PI*2; s+=Ln(x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72,x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9,'#2a2620',k%3?.5:1); }
  return s+`<path d="M${f1(x)} ${f1(y)} V${f1(y-r*.7)} M${f1(x)} ${f1(y)} L${f1(x+r*.45)} ${f1(y+r*.2)}" stroke="#1d1a16" stroke-width="1" stroke-linecap="round"/>`; };
const drapeau=(x,y,h,c=COUL)=>Ln(x,y,x,y-h,'#20262a',1)+`<path d="M${f1(x)} ${f1(y-h)} q5 -1.5 9 .8 q-4 1.4 -9 4.2 Z" fill="${c}"/><circle cx="${f1(x)}" cy="${f1(y-h)}" r="1" fill="${OR}"/>`;

/* A. LE PALAIS DE CRISTAL : une nef de fonte et de verre, un transept voûté plus haut, des bas-côtés en gradins */
function cristal(){
  const FE='#eef0ea', FE2='#b9c4c6', VE='#9fc9d6', IN='#ffe3a0'; let s=`<defs><linearGradient id="verre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7eef4" stop-opacity=".55"/><stop offset=".6" stop-color="#ffe6a6" stop-opacity=".85"/><stop offset="1" stop-color="#ffc870"/></linearGradient></defs>`;
  const tier=(x0,x1,yb,yt,pas)=>{ let o=R_(x0,yt,x1-x0,yb-yt,'url(#verre)'); for(let x=x0;x<=x1;x+=pas) o+=Ln(x,yt,x,yb,FE,x%(pas*3)<pas?1.4:.7); for(let y=yt+ (yb-yt)/3;y<yb;y+=(yb-yt)/3) o+=Ln(x0,y,x1,y,FE,.6); return o+R_(x0-2,yt-2.6,x1-x0+4,2.6,FE)+R_(x0-2,yt,x1-x0+4,.8,FE2); };
  const voute=(x0,x1,yb,ry,ribs)=>{ const rx=(x1-x0)/2, c=(x0+x1)/2; let o=`<path d="M${f1(x0)} ${f1(yb)} A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(x1)} ${f1(yb)} Z" fill="url(#verre)"/>`;
    for(let i=1;i<ribs;i++){ const t=i/ribs*Math.PI, x=c-Math.cos(t)*rx, y=yb-Math.sin(t)*ry; o+=Ln(x,yb,x,y,FE,.6); }
    for(const k of [.35,.7]) o+=`<path d="M${f1(x0)} ${f1(yb-ry*k*.6)} A${f1(rx)} ${f1(ry*(1-k*.6))} 0 0 1 ${f1(x1)} ${f1(yb-ry*k*.6)}" fill="none" stroke="${FE}" stroke-width=".5" opacity=".7"/>`;
    return o+`<path d="M${f1(x0)} ${f1(yb)} A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(x1)} ${f1(yb)}" fill="none" stroke="${FE}" stroke-width="2"/>`; };
  // arbres et lustres de l'intérieur, devinés derrière le verre
  // bas-côtés en gradins
  s+=tier(X0,X1,GY,GY-34,8)+tier(X0+26,X1-26,GY-34,GY-62,8)+voute(X0+46,X1-46,GY-62,30,40);
  // le transept : un grand arc de verre en éventail, plus haut que tout
  const tw=120, tx0=cx-tw/2, tx1=cx+tw/2, yT=GY-62;
  s+=R_(tx0,GY-92,tw,92,'url(#verre)'); for(let x=tx0;x<=tx1;x+=10) s+=Ln(x,GY-92,x,GY,FE,1);
  for(const y of [GY-34,GY-62]) s+=R_(tx0-3,y-2.6,tw+6,2.6,FE);
  s+=`<path d="M${f1(tx0)} ${f1(GY-92)} A${f1(tw/2)} ${f1(tw*.62)} 0 0 1 ${f1(tx1)} ${f1(GY-92)} Z" fill="url(#verre)"/>`;
  for(let q=1;q<16;q++){ const a=Math.PI+q*Math.PI/16; s+=Ln(cx,GY-92,cx+Math.cos(a)*tw/2,GY-92+Math.sin(a)*tw*.62,FE,q%4?.6:1.2); }
  for(const k of [.33,.66]) s+=`<path d="M${f1(cx-tw/2*k)} ${f1(GY-92)} A${f1(tw/2*k)} ${f1(tw*.62*k)} 0 0 1 ${f1(cx+tw/2*k)} ${f1(GY-92)}" fill="none" stroke="${FE}" stroke-width="1"/>`;
  s+=`<path d="M${f1(tx0-4)} ${f1(GY-92)} A${f1(tw/2+4)} ${f1(tw*.62+4)} 0 0 1 ${f1(tx1+4)} ${f1(GY-92)}" fill="none" stroke="${FE}" stroke-width="3"/>`+R_(tx0-6,GY-94,tw+12,3,FE);
  s+=cadran(cx,GY-92-tw*.62*.55,10,FE);
  // les palmiers et les lustres qu'on devine derrière le verre
  for(const x of [X0+60,X0+120,X1-60,X1-120]){ s+=Ln(x,GY,x,GY-40,'#7a5a2a',1.4,' opacity=".6"'); for(let k=0;k<6;k++){ const a=-Math.PI/2+(k-2.5)*.45; s+=`<path d="M${x} ${GY-40} q${f1(Math.cos(a)*10)} ${f1(Math.sin(a)*10-4)} ${f1(Math.cos(a)*16)} ${f1(Math.sin(a)*12+4)}" fill="none" stroke="#3f7a3a" stroke-width="1.6" opacity=".6"/>`; } }
  for(const x of [cx-30,cx,cx+30]) s+=`<circle cx="${x}" cy="${GY-70}" r="9" fill="url(#lampe)"/>`+Ln(x,GY-92,x,GY-72,'#8a7a50',.5);
  // drapeaux tout le long du faîte, et la grande entrée
  for(let x=X0+60;x<=X1-60;x+=30) if(Math.abs(x-cx)>tw/2+6) s+=drapeau(x,GY-62-Math.sqrt(Math.max(0,1-((x-cx)/((X1-X0-92)/2))**2))*30,14,(x/30)%2<1?COUL:'#f4f1e8');
  s+=drapeau(cx,GY-92-tw*.62-3,22);
  s+=`<path d="${arcP(cx-16,32,GY,GY-34)}" fill="#3a3122"/><path d="${arcP(cx-13,26,GY,GY-31)}" fill="#ffe2a0"/>`+Ln(cx,GY-31,cx,GY,'#3a3122',1);
  s+=R_(X0-6,GY-2,X1-X0+12,4,'#cfd4cf');
  return scene('cristal', s, '#fff0c0');
}

/* B. LES ARÈNES : trois étages d'arcades de pierre antique sur une ellipse, un attique, et le vélum aux couleurs du club */
function arenes(){
  const PI_='#dcc69a', PIO='#b79f70', PIF='#9a835a', IN='#ffb45a'; let s=`<defs><radialGradient id="feu" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#ffe0a0"/><stop offset=".6" stop-color="#ff9a40"/><stop offset="1" stop-color="#7a2a10"/></radialGradient></defs>`;
  const R0=(X1-X0)/2, N=21, etages=[[GY,GY-38,'dor'],[GY-38,GY-74,'ion'],[GY-74,GY-110,'cor']], yAtt=GY-130;
  // vélum : une toile tendue au-dessus, en bandes aux couleurs du club
  for(let i=0;i<16;i++){ const xa=X0+6+i*(R0*2-12)/16, xb=xa+(R0*2-12)/16, k=.78; s+=`<path d="M${f1(xa)} ${yAtt-18} L${f1(xb)} ${yAtt-18} L${f1(cx+(xb-cx)*k)} ${yAtt-30} L${f1(cx+(xa-cx)*k)} ${yAtt-30} Z" fill="${i%2?COUL:'#f4ead2'}" opacity=".85"/>`; }
  s+=`<path d="M${X0+6} ${yAtt-18} H${X1-6}" stroke="#7a1d18" stroke-width="1.2"/>`;
  for(let i=0;i<=16;i++){ const x=X0+6+i*(R0*2-12)/16; s+=Ln(x,yAtt-20,cx+(x-cx)*.78,yAtt-30,'#e8d8b0',.4,' opacity=".6"'); }
  s+=R_(X0,yAtt,X1-X0,GY-yAtt,PI_);
  for(let i=0;i<=N;i++){ const t=-Math.PI/2+i*Math.PI/N, x=cx+Math.sin(t)*R0, sh=Math.cos(t); }
  // les arcades, resserrées vers les bords pour faire sentir la courbe
  for(const [yb,yt,ordre] of etages){
    s+=R_(X0,yt,X1-X0,4,PIO)+R_(X0,yt+4,X1-X0,1,PIF);
    for(let i=0;i<N;i++){ const ta=-Math.PI/2+i*Math.PI/N, tb=ta+Math.PI/N, xa=cx+Math.sin(ta)*R0, xb=cx+Math.sin(tb)*R0, w=xb-xa, m=(xa+xb)/2, sh=.55+.45*Math.cos((ta+tb)/2);
      const aw=w*.62, ytop=yt+7;
      s+=`<path d="${arcP(m-aw/2,aw,yb-2,ytop)}" fill="url(#feu)" opacity="${f1(.55+.4*sh)}"/>`;
      s+=`<path d="M${f1(m-aw/2-1)} ${f1(ytop+aw/2)} A${f1(aw/2+1)} ${f1(aw/2+1)} 0 0 1 ${f1(m+aw/2+1)} ${f1(ytop+aw/2)}" fill="none" stroke="${PIO}" stroke-width="1.4" stroke-dasharray="1.2 1.2"/>`;
      if(ordre==='dor'&&i%2===0){ s+=Ln(m,yb-2,m,yb-10,'#3a2210',.6)+`<circle cx="${f1(m)}" cy="${f1(yb-12)}" r="5" fill="url(#lampe)" opacity=".7"/>`; }
      const cw=Math.max(1.6,w*.13*sh+.6); s+=R_(xb-cw/2,yt+5,cw,yb-yt-5,sh>.5?'#e8d4a8':PIO)+R_(xb-cw/2-.8,yt+5,cw+1.6,1.6,PIO);
      if(ordre==='cor') s+=`<circle cx="${f1(xb)}" cy="${f1(yt+8)}" r="${f1(cw*.5)}" fill="${PIO}"/>`; }
    s+=R_(X0,yb-2,X1-X0,2,PIF); }
  // l'attique : petites baies carrées, consoles et mâts du vélum
  s+=R_(X0,yAtt-3,X1-X0,3,PIO);
  for(let i=0;i<N*2;i++){ const t=-Math.PI/2+(i+.5)*Math.PI/(N*2), x=cx+Math.sin(t)*R0, sh=Math.cos(t); if(i%2) s+=R_(x-2*sh,yAtt+6,4*sh+.4,5,'#ffb45a',` opacity="${f1(.4+.5*sh)}"`); else { s+=Ln(x,yAtt+18,x,yAtt-20,'#6a5434',1)+R_(x-1.2,yAtt+15,2.4,2,PIO); } }
  // le grand portail d'honneur, au centre, avec son fronton et le nom
  s+=`<path d="M${f1(cx-26)} ${GY} V${f1(GY-30)} L${cx} ${f1(GY-46)} L${f1(cx+26)} ${f1(GY-30)} V${GY} Z" fill="${PI_}" stroke="${PIF}" stroke-width=".6"/><path d="${arcP(cx-12,24,GY,GY-30)}" fill="url(#feu)"/>`;
  s+=`<path d="M${f1(cx-20)} ${f1(GY-33)} L${cx} ${f1(GY-43)} L${f1(cx+20)} ${f1(GY-33)} Z" fill="none" stroke="${PIF}" stroke-width=".7"/>`+`<circle cx="${cx}" cy="${f1(GY-37)}" r="2.8" fill="${COUL}" stroke="${OR}" stroke-width=".6"/>`;
  for(const sg of [-1,1]) s+=R_(cx+sg*22-2,GY-30,4,30,'#ecdab0');
  s+=`<g fill="#9a7a40">`; for(const sg of [-1,1]){ const x=cx+sg*44; s+=`<path d="M${x-6} ${GY} v-3 h12 v3 Z"/><path d="M${x-3} ${GY-3} v-6 l-3 -4 l4 -2 l2 -6 l2 6 l4 2 l-3 4 v6 Z"/>`; } s+='</g>';
  for(const x of [cx-60,cx+60]) s+=`<circle cx="${x}" cy="${GY-130-20}" r="10" fill="url(#lampe)" opacity=".5"/>`;
  return scene('arenes', s, '#ffb45a');
}

/* C. L'OPÉRA : beaux-arts, loggia d'arcades, colonnes jumelées, attique à statues dorées, coupole de cuivre vert */
function opera(){
  const PI_='#e9dcbd', PIO='#c4b28a', PIF='#9d8a62', CU='#5f9e8a', CUF='#3e7466'; let s='';
  const pav=(x0,x1,yt,dome)=>{ let o=R_(x0,yt,x1-x0,GY-yt,PI_)+R_(x0,GY-16,x1-x0,16,PIO); for(let y=GY-12;y<GY;y+=4) o+=Ln(x0,y,x1,y,PIF,.4);
    o+=R_(x0-3,yt-4,x1-x0+6,4,PIO)+R_(x0-3,yt-6,x1-x0+6,2,PI_);
    const m=(x0+x1)/2; o+=`<path d="${arcP(m-9,18,GY-16,yt+20)}" fill="url(#vitre)"/>`+Ln(m,yt+29,m,GY-16,'#5a4a30',.6)+`<circle cx="${f1(m)}" cy="${f1(yt+11)}" r="5" fill="${PIO}"/><circle cx="${f1(m)}" cy="${f1(yt+11)}" r="3" fill="#ffd27a"/>`;
    for(const sg of [-1,1]) o+=R_(m+sg*14-2,yt+4,4,GY-16-yt-4,'#f4ead2')+R_(m+sg*14-3,yt+4,6,2,PIO);
    if(dome){ o+=`<path d="M${f1(x0+4)} ${f1(yt-6)} Q${f1(m)} ${f1(yt-40)} ${f1(x1-4)} ${f1(yt-6)} Z" fill="${CU}"/>`; for(let k=1;k<6;k++){ const x=x0+4+k*(x1-x0-8)/6; o+=`<path d="M${f1(x)} ${f1(yt-6)} Q${f1(m+(x-m)*.4)} ${f1(yt-26)} ${f1(m)} ${f1(yt-23)}" fill="none" stroke="${CUF}" stroke-width=".7"/>`; }
      o+=R_(m-2,yt-30,4,6,OR)+`<circle cx="${f1(m)}" cy="${f1(yt-32)}" r="2" fill="${OR}"/>`; }
    return o; };
  // corps de bâtiment, loggia d'arcades au rez-de-chaussée, colonnes jumelées à l'étage
  const yC=GY-96; s+=R_(X0+60,yC,X1-X0-120,GY-yC,PI_);
  s+=R_(X0+60,GY-40,X1-X0-120,40,PIO)+R_(X0+60,GY-42,X1-X0-120,2,PI_);
  for(let i=0;i<7;i++){ const x=cx-105+i*35; s+=`<path d="${arcP(x-11,22,GY,GY-36)}" fill="url(#vitre)"/><path d="M${f1(x-12)} ${f1(GY-25)} A12 12 0 0 1 ${f1(x+12)} ${f1(GY-25)}" fill="none" stroke="${PIF}" stroke-width="1.2" stroke-dasharray="1 1"/>`; }
  for(let i=0;i<8;i++){ const x=cx-122.5+i*35; for(const d of [-3.5,3.5]) s+=R_(x+d-1.8,yC+10,3.6,GY-42-yC-10,'#f6eed8')+R_(x+d-2.6,yC+9,5.2,2.4,OR)+R_(x+d-2.6,GY-45,5.2,2,PIO);
    if(i<7) s+=`<path d="${arcP(x+8,19,GY-46,yC+18)}" fill="url(#vitre)" opacity=".9"/><circle cx="${f1(x+17.5)}" cy="${f1(yC+13)}" r="3.4" fill="${OR}" opacity=".9"/>`; }
  s+=R_(X0+57,yC-6,X1-X0-114,6,PIO)+R_(X0+57,yC-9,X1-X0-114,3,PI_);
  for(let x=X0+60;x<X1-60;x+=3) s+=R_(x,yC,1.6,2,PIF);
  // l'attique et son nom, les statues dorées, les groupes équestres
  s+=R_(cx-120,yC-24,240,15,PI_)+R_(cx-122,yC-26,244,2.4,PIO);
  s+=`<text x="${cx}" y="${f1(yC-13.5)}" text-anchor="middle" font-family="Silkscreen,monospace" font-size="8" fill="#6a5432" letter-spacing="1">ACADÉMIE NATIONALE DU FOOTBALL</text>`;
  for(let i=0;i<9;i++){ const x=cx-112+i*28; s+=`<path d="M${f1(x-2)} ${f1(yC-26)} v-6 l1 -4 h2 l1 4 v6 Z" fill="${OR}"/><circle cx="${f1(x)}" cy="${f1(yC-37.5)}" r="1.6" fill="${OR}"/>`; }
  for(const sg of [-1,1]){ const x=cx+sg*128; s+=`<path d="M${f1(x-10)} ${f1(yC-26)} l4 -10 l6 -4 l6 2 l4 -6 l2 6 l-4 4 v8 Z" fill="${OR}"/>`; }
  // la coupole centrale de cuivre vert, couronnée d'une lyre dorée en ballon
  const yD=yC-26; s+=R_(cx-52,yD-14,104,14,PI_); for(let i=0;i<8;i++) s+=`<circle cx="${f1(cx-44+i*12.6)}" cy="${f1(yD-7)}" r="3.2" fill="#ffd27a"/>`;
  s+=`<path d="M${f1(cx-50)} ${f1(yD-14)} Q${cx} ${f1(yD-90)} ${f1(cx+50)} ${f1(yD-14)} Z" fill="${CU}"/>`;
  for(let k=1;k<10;k++){ const x=cx-50+k*10; s+=`<path d="M${f1(x)} ${f1(yD-14)} Q${f1(cx+(x-cx)*.35)} ${f1(yD-58)} ${cx} ${f1(yD-52)}" fill="none" stroke="${CUF}" stroke-width=".8"/>`; }
  s+=`<path d="M${f1(cx-50)} ${f1(yD-14)} Q${cx} ${f1(yD-90)} ${f1(cx+50)} ${f1(yD-14)}" fill="none" stroke="${OR}" stroke-width="1"/>`;
  s+=R_(cx-6,yD-62,12,10,PI_)+`<path d="M${cx-7} ${f1(yD-62)} Q${cx} ${f1(yD-72)} ${cx+7} ${f1(yD-62)} Z" fill="${CU}"/>`+`<circle cx="${cx}" cy="${f1(yD-78)}" r="6.5" fill="none" stroke="${OR}" stroke-width="1.6"/><circle cx="${cx}" cy="${f1(yD-78)}" r="3.6" fill="${COUL}"/>`+Ln(cx,yD-72,cx,yD-70,OR,1.4);
  // les deux pavillons d'angle à petites coupoles
  s+=pav(X0,X0+64,GY-110,true)+pav(X1-64,X1,GY-110,true);
  for(const x of [X0+10,X1-10]) s+=drapeau(x,GY-116,18);
  // l'escalier d'honneur et les candélabres
  for(let k=0;k<3;k++) s+=R_(cx-110+k*4,GY-3+(k-2)*-1,220-k*8,1.4,'#c9b993');
  for(const x of [cx-130,cx+130,cx-60,cx+60]) s+=Ln(x,GY,x,GY-18,'#2a2418',1.2)+`<circle cx="${x}" cy="${GY-20}" r="9" fill="url(#lampe)"/>`+`<circle cx="${x}" cy="${GY-20}" r="2" fill="#fff6d0"/>`;
  return scene('opera', s, '#ffe0a0');
}

/* D. LA CITADELLE : remparts de pierre à la Vauban, bastions à échauguettes, porte monumentale à pont-levis, douves */
function citadelle(){
  const PI_='#c9bb98', PIO='#a3946f', PIF='#7e7152', HE='#2d5a32'; let s=`<defs><linearGradient id="eau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3550"/><stop offset="1" stop-color="#0a1628"/></linearGradient></defs>`;
  const yR=GY-74;   // haut des remparts
  // les douves au pied, où se reflète la lumière
  s+=R_(X0-30,GY-8,X1-X0+60,10,'url(#eau)'); for(let i=0;i<30;i++) s+=R_(X0-20+rnd()*(X1-X0+40),GY-6+rnd()*6,3+rnd()*8,.8,'#ffd88a',` opacity="${f1(.2+rnd()*.4)}"`);
  // la tribune derrière les remparts, qu'on devine pleine et éclairée
  s+=`<path d="M${X0+30} ${yR} L${X0+60} ${yR-40} H${X1-60} L${X1-30} ${yR} Z" fill="#3a1a18"/>`;
  for(let i=0;i<260;i++){ const y=yR-4-rnd()*34, k=(yR-y)/40, x=X0+30+k*30+rnd()*(X1-X0-60-k*60); s+=R_(x,y,1.6,1.6,['#d8433a','#f2f5fa','#ffd24a','#c8312f'][i%4],' opacity=".8"'); }
  for(const x of [X0+70,X1-70]){ s+=Ln(x,yR-38,x,yR-78,'#1d2533',1.6)+R_(x-9,yR-86,18,8,'#1d2533'); for(let k=0;k<4;k++) s+=`<circle cx="${f1(x-6+k*4)}" cy="${f1(yR-82)}" r="1.4" fill="#fff6d0"/>`; s+=`<circle cx="${x}" cy="${f1(yR-82)}" r="20" fill="url(#lampe)" opacity=".7"/>`; }
  // les courtines : murs de pierre en talus, appareil réglé, cordon et parapet herbu
  const mur=(x0,x1)=>{ let o=`<path d="M${f1(x0)} ${GY-6} L${f1(x0+6)} ${yR} H${f1(x1-6)} L${f1(x1)} ${GY-6} Z" fill="${PI_}"/>`;
    for(let y=yR+6;y<GY-6;y+=6){ const sh=(y-yR)/(GY-6-yR)*6; o+=Ln(x0+6-sh,y,x1-6+sh,y,PIO,.5); for(let x=x0+8+((y/6)%2)*7;x<x1-8;x+=14) o+=Ln(x,y,x,y+6,PIO,.4); }
    return o+R_(x0+4,yR-3,x1-x0-8,3.4,'#ddd0ad')+R_(x0+6,yR-9,x1-x0-12,6,HE)+R_(x0+6,yR-9,x1-x0-12,1.4,'#3f7a44'); };
  s+=mur(X0+40,cx-48)+mur(cx+48,X1-40);
  // les bastions en pointe, aux deux bouts, avec leurs échauguettes
  for(const sg of [-1,1]){ const xb=sg<0?X0:X1, xi=sg<0?X0+60:X1-60, xp=xb-sg*0;
    s+=`<path d="M${f1(xb-sg*14)} ${GY-6} L${f1(xb)} ${yR+8} L${f1(xi)} ${yR-6} L${f1(xi+sg*24)} ${GY-6} Z" fill="${PI_}"/><path d="M${f1(xb)} ${yR+8} L${f1(xi)} ${yR-6} L${f1(xi+sg*24)} ${GY-6} L${f1(xi+sg*10)} ${GY-6} Z" fill="${PIO}" opacity=".5"/>`;
    for(let y=yR+4;y<GY-6;y+=6) s+=Ln(xb-sg*((y-yR)/80*14),y,xi+sg*((y-yR)/80*24),y,PIF,.4,' opacity=".6"');
    s+=`<path d="M${f1(xb)} ${yR+8} L${f1(xi)} ${yR-6}" stroke="#ddd0ad" stroke-width="2.4"/>`;
    const ex=xb+sg*2, ey=yR+6; s+=`<path d="M${f1(ex-6)} ${ey} h12 v-14 h-12 Z" fill="${PI_}"/><path d="M${f1(ex-7)} ${ey-14} L${ex} ${ey-26} L${f1(ex+7)} ${ey-14} Z" fill="#3a4250"/><path d="M${f1(ex-6)} ${ey} q6 8 12 0" fill="${PIO}"/>`+R_(ex-1.2,ey-11,2.4,5,'#ffd27a')+drapeau(ex,ey-26,14); }
  // la porte monumentale : avant-corps à bossages, fronton à trophées, horloge, pont-levis
  const pw=96; s+=R_(cx-pw/2,yR-36,pw,GY-6-(yR-36),PI_);
  for(let y=yR-30;y<GY-6;y+=7){ s+=Ln(cx-pw/2,y,cx+pw/2,y,PIO,.7); for(let x=cx-pw/2+((y/7)%2)*8;x<cx+pw/2;x+=16) s+=Ln(x,y,x,y+7,PIO,.6); }
  s+=`<path d="M${f1(cx-pw/2-4)} ${f1(yR-36)} L${cx} ${f1(yR-62)} L${f1(cx+pw/2+4)} ${f1(yR-36)} Z" fill="#ddd0ad" stroke="${PIF}" stroke-width=".8"/>`+cadran(cx,yR-46,7.5,'#ddd0ad');
  for(const sg of [-1,1]) s+=`<path d="M${f1(cx+sg*pw/2-4)} ${f1(yR-36)} v-8 l-3 -3 l4 -6 l4 6 l-3 3 v8 Z" fill="${OR}"/>`+R_(cx+sg*30-3,yR-34,6,GY-6-(yR-34),'#ddd0ad');
  s+=R_(cx-pw/2-3,yR-38,pw+6,3,'#ddd0ad');
  s+=`<text x="${cx}" y="${f1(yR-28)}" text-anchor="middle" font-family="Silkscreen,monospace" font-size="5.2" fill="#5a4a2a" letter-spacing=".3">PORTE DES CHAMPIONS</text>`;
  s+=`<path d="${arcP(cx-18,36,GY-6,yR-14)}" fill="#24180e"/><path d="${arcP(cx-15,30,GY-6,yR-11)}" fill="url(#vitre)"/>`;
  for(let x=cx-12;x<cx+15;x+=5) s+=Ln(x,yR-8,x,GY-26,'#2a1d10',1.2); s+=Ln(cx-15,GY-26,cx+15,GY-26,'#2a1d10',1.6);
  s+=`<path d="M${f1(cx-15)} ${GY-6} L${f1(cx-19)} ${GY+8} H${f1(cx+19)} L${f1(cx+15)} ${GY-6} Z" fill="#6a4a26"/>`; for(let x=cx-16;x<cx+18;x+=4) s+=Ln(x,GY-6,x-(x-cx)*.1,GY+8,'#4a3218',.6);
  for(const sg of [-1,1]) s+=Ln(cx+sg*18,yR-10,cx+sg*18,GY+8,'#1a1a1a',.6);
  return scene('citadelle', s, '#ffcf80');
}
module.exports={cristal,arenes,opera,citadelle};
