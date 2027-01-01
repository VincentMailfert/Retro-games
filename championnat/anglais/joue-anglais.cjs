/* Joue la version anglaise dans un vrai navigateur et cherche ce qui cloche : français resté, « undefined », débordement, erreur.
     node anglais/anglais.cjs construit && node anglais/joue-anglais.cjs [dossier des captures] [clé de saison] [id du club]
   Sort en erreur si un écran plante ou affiche undefined / NaN. Les phrases françaises repérées sont listées à la fin. */
const {chromium}=require("playwright"), http=require("http"), fs=require("fs"), path=require("path");
const DOS=path.resolve(process.argv[2]||path.join(__dirname,"sortie","captures")), SAISON=process.argv[3]||"ANG-1995-96", CLUB=process.argv[4]||"LEE";
fs.mkdirSync(DOS,{recursive:true});
const RAC=path.join(__dirname,"..");
const srv=http.createServer((q,r)=>{ let u=decodeURIComponent(q.url.split("?")[0]); u=u.startsWith("/en/")?path.join(__dirname,"sortie",u.slice(4)||"index.html"):path.join(RAC,u==="/"?"index.html":u);
  fs.readFile(u,(e,d)=>{ if(e){ r.writeHead(404); return r.end(); } r.writeHead(200,{"Content-Type":u.endsWith(".html")?"text/html; charset=utf-8":u.endsWith(".png")?"image/png":"application/octet-stream"}); r.end(d); }); });
const FR=/(?:^|[^\p{L}])(?:le|les|des|une|du|et|est|dans|pour|avec|sur|votre|vos|vous|aux|qui|pas|saison|journées?|joueurs?|buts?|matchs|au|à|ce|cette|son|ses|leur|mais|plus|par|sans|sous|chez|il|elle|ils|sont|a été|aucune?|première?|dernière?)(?=$|[^\p{L}])/iu;
const CLUBS=/\b(Le Havre|Le Mans|Red Star|AS |La Beaujoire|du Roudourou|Parc des Princes|Stade )/;
(async()=>{
  await new Promise(ok=>srv.listen(0,ok)); const base="http://127.0.0.1:"+srv.address().port+"/en/";
  const nav=await chromium.launch(); const trouve=new Map(), fautes=[];
  for(const [nom,w,h] of [["tel",390,844],["ordi",1366,768]]){
    const ctx=await nav.newContext({viewport:{width:w,height:h}, reducedMotion:"reduce"}); const p=await ctx.newPage();
    await p.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
    p.on("pageerror",e=>fautes.push(nom+" : "+e.message)); p.on("console",m=>{ if(m.type()==="error"&&!/ERR_FAILED|Failed to load/.test(m.text())) fautes.push(nom+" console : "+m.text()); });
    let n=0;
    const regarde=async(ecran,photo=true)=>{ await p.waitForTimeout(250);
      const r=await p.evaluate(()=>{ const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let t;
        while((t=w.nextNode())){ const e=t.parentElement; if(!e||/^(SCRIPT|STYLE)$/.test(e.tagName)) continue; const s=t.nodeValue.replace(/\s+/g," ").trim(); if(s) out.push(s); }
        document.querySelectorAll("[title],[aria-label],[placeholder]").forEach(e=>["title","aria-label","placeholder"].forEach(a=>{ const s=e.getAttribute(a); if(s) out.push(s); }));
        const larg=document.documentElement.scrollWidth-window.innerWidth;
        const deb=[...document.querySelectorAll("button,.panel,td,th,h2,h3")].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflowX!=="auto"&&e.clientWidth>0).slice(0,6).map(e=>e.tagName+"."+e.className+" « "+e.innerText.slice(0,40).replace(/\n/g," ")+" »");
        return {out,larg,deb}; });
      for(const s of r.out){ if(/undefined|NaN|\[object|\{\d\}/.test(s)) fautes.push(nom+" "+ecran+" : « "+s.slice(0,120)+" »"); if(FR.test(s.replace(CLUBS,""))||/[ᵉʳ]/.test(s)){ if(!trouve.has(s)) trouve.set(s,ecran); } }
      if(r.larg>2) fautes.push(nom+" "+ecran+" : la page déborde de "+r.larg+" px");
      if(r.deb.length) console.log("  débordement possible, "+nom+" "+ecran+" : "+r.deb.join(" ; "));
      if(photo) await p.screenshot({path:path.join(DOS,nom+"-"+String(++n).padStart(2,"0")+"-"+ecran+".png")});
    };
    await p.goto(base); await p.waitForTimeout(700); await regarde("vitrine");
    await p.evaluate(s=>{ SAISON_ACCUEIL=s; ecranAccueil(); },SAISON); await regarde("accueil");
    await p.evaluate(c=>ficheClubAccueil(c),CLUB); await regarde("fiche-club");
    await p.evaluate(()=>{ fermeFiche(); ecranEntraineur(); }); await regarde("entraineur");
    await p.evaluate(()=>{ fermeFiche(); ecranTrophees(); }); await regarde("trophees");
    await p.evaluate(()=>{ try{ fermeFiche(); }catch(e){} ecranApropos(); }); await regarde("apropos");
    await p.evaluate(([c])=>{ ecranAccueil(); ficheClubAccueil(c); },[CLUB]);
    await p.evaluate(([s,c])=>{ fermeFiche(); nouvellePartie(c, s); montre("calendrier"); },[SAISON,CLUB]).catch(e=>fautes.push("nouvellePartie : "+e.message));
    await regarde("intro");
    const vide=async()=>{ for(let k=0;k<12;k++){ const ouvert=await p.evaluate(()=>{ const m=document.getElementById("msgbox"), f=document.getElementById("fiche"); const b=x=>x&&x.offsetParent!==null&&x.innerText.trim()?x:null; const x=b(m)||b(f); if(!x) return false; const l=[...x.querySelectorAll("button")].filter(b=>!b.disabled&&b.offsetParent); if(!l.length) return false; l[l.length-1].click(); return true; }); if(!ouvert) break; await regarde("fenetre",false); } };
    for(const e of ["calendrier","effectif","mercato","club","finances","classement","coupe","europe","boutique"]){ await p.evaluate(x=>{ G.intro=null; montre(x); },e).catch(x=>fautes.push(e+" : "+x.message)); await regarde(e); }
    await p.evaluate(()=>{ ouvreFiche(clubById(G.monClub).joueurs[3]); }).catch(x=>fautes.push("ouvreFiche : "+x.message)); await regarde("fiche-joueur"); await p.evaluate(()=>{ window._penEnCours=false; fermeFiche(); });
    // un vrai match au téléscripteur, à toute vitesse
    await p.evaluate(()=>montre("calendrier"));
    const b=await p.$("text=/PLAY THE MATCH|READ ON|KICK-OFF/i"); if(b){ await b.click(); await p.waitForTimeout(600); await regarde("match-debut");
      for(let k=0;k<70;k++){ await p.waitForTimeout(700); if(k===12) await regarde("match-milieu"); else await regarde("match",false);
        await p.evaluate(()=>{ try{ const x=[...document.querySelectorAll("#fiche button, #msgbox button")].filter(b=>b.offsetParent&&!b.disabled); if(x.length) x[0].click(); }catch(e){} });
        if(await p.evaluate(()=>/FULL TIME/.test(document.body.innerText)&&!!document.querySelector("#mpx, .mpx, #bMpxSuite, .rdvSemaine")).catch(()=>false)) break; }
      await regarde("match-fin"); }
    // quelques saisons au pas de course : tous les textes de notification, de presse et d'intersaison
    await p.evaluate(()=>{ window._penEnCours=false; try{ fermeFiche(); }catch(e){} });
    await p.evaluate(()=>montre("calendrier")).catch(()=>{}); await vide(); await regarde("apres-match");
    await ctx.close();
  }
  await nav.close(); srv.close();
  console.log("\nFrançais repéré à l'écran ("+trouve.size+") :"); for(const [s,e] of trouve) console.log("  ["+e+"] "+s.slice(0,200));
  console.log("\nFautes ("+fautes.length+") :"); for(const f of [...new Set(fautes)]) console.log("  ✗ "+f);
  process.exit(fautes.length?1:0);
})();
