/* Réglages de la version anglaise. RETOUCHES : du code français dépendant de la langue, remplacé à l'identique
   [ce qu'on cherche, ce qu'on met, combien de fois ; -1 = autant qu'il y en a, au moins une].
   Si index.html change à cet endroit, la fabrication s'arrête et le dit : c'est ici qu'on corrige. */
module.exports={
  /* tables de noms propres, de chiffres et de réglages : rien à traduire */
  IGNORE_ZONES:/^(PRENOMS.*|NOMS|NOMS_(ANG|ITA|ESP|DEU|POR)|NATIONS_JOUEURS|NATIONS_DRAP|STARS.*|VIVIER.*|JOKERS.*|HISTO_JEUNE|BLASONS.*|CLASSEMENT_REEL.*|COACH_PRENOMS|COACH_NOMS|ART_.*|CLUBS_(ANG|ITA|ESP|DEU|POR|AMATEURS.*)|CLUBS|CLUBS_D2|CLUBS_EXTRA|PIGEON_ART|PROJOS_ART|STADE_EPOQUE.*|RIVAL.*|NUAGE|CONTACT_.*|MATCH3D_URL|MOTIFS_COMM|VOIES_TIR|MOTS_.*|accorde|deClub|aStade|fmtC)$/,
  IGNORE_TEXTES:new Set(["SM Caen","Le Mans","Le Havre AC","frappe de loin","débordement","percée"]) /* les trois derniers : des repères de la maquette 3D */,
  /* le fil du direct : la ligne anglaise garde sa phrase française dessous (cf. ecritDirect dans anglais.cjs) */
  ZONES_DIRECT:/^(COMM|BUT_.*|RATE_.*|ARRET_[A-Z]+|TEMPS_ADD|CORNER_ANNONCE|LIGNES_DATEES|APRES_.*|CAGADES|annonceTA|cornerDecor|ligneApresRouge|marque|annoteButs|comButs|tirsAuBut|simuleMatch|simuleReste|rejoueDepuis|genEvCoupe|corpsCoupe|finCoupe|jouerJournee|lanceMatch|directSemaine|tireMoment|moment[A-Z].*|resoutMoment.*|autoMoment.*)$/,
  ZONES:[
    ["Accueil et choix du club",/^(ecranAccueil|chrome|GROUPES_NAV|LIB_ECRAN|barreNav|PAYS|ecranVitrine.*|vitrine.*|ecranRetour|panneauCarrieres|ficheClubAccueil|grpAccueil|ACCROCHE.*|ACCUEIL.*|tirageMagie|proposeOuverture|ouvreCarriere|supprimePartie|renommePartie|carriere.*|ecranApropos|FORMES_JEU|motPresident|MOT_PRESIDENT|nouvellePartie|ilYA|logo.*|liensReseaux|objectif.*|statutClub|INTRO_GEN|introSaison|ecranIntro|LEGENDES_BOUT|texteErreur|sauvegardeLocale|message|confirme|saisie.*|demande[A-Z].*)$/],
    ["Match et téléscripteur",/^(COMM|BUT_.*|RATE_.*|ARRET.*|MONTEE.*|montee.*|APRES_.*|MITEMPS|ETAT|METEO.*|TEMPS_ADD|CORNER_ANNONCE|SUBS_.*|LIGNES_DATEES|BLESSURE_DIT|CAGADES|annonce.*|cornerDecor|simule.*|rejoueDepuis|annote.*|comButs|resumeMiTemps|ligne[A-Z].*|lanceMatch|jouerJournee|moment.*|tireMoment|duel.*|pen[A-Z].*|seanceTAB|TAB_TXT|tirsAuBut|ecranCalendrier|FORMATIONS|CONSIGNES|ouvreBanc|ouvreBlessure|verdictBanc|questionArret|arrets.*|briefAdverse|composDirect|rendCompos|directSemaine|flash.*|titreBut|marque|motifHdm|rendMultiplex|fabriqueMatch3D|declareBlessure|remplace.*|verdict.*|blocFormation|cable.*|raisonsMatch|prochainsRdv|enjeuDe|ouvreAvant.*|affiche.*|ICO|STADEDIRECT.*|stadeDirect.*|match3d.*|finirJournee|bandeauAvert|abandonneDirect|NB_MOTS|ACTES|bilanActe)$/],
    ["Classement et effectif",/^(ecranClassement|ecranEffectif|ecranClubVue|ouvreFiche|pictos|blocBio|BIO_.*|avis.*|AVIS.*|libLeadership|egoLib|venalLib|nommerCapitaine|titulariser|HISTO_JEUNE|histoJeune|ORIGINES|GABARITS|ANECDOTES|genHistoire|pointFaible|eff|fatigueSemaine|ficheFermee|motif[A-Z].*|NATIONS.*|HUMEURS|humeur.*|carnetHTML|ficheVie.*|moral.*|majMoral|veille.*|progression|ajouteJeune|selections|absLong|debriefSuivis)$/],
    ["Mercato",/^(ecranMercato|ouvreMarche|acheter.*|vend.*|vente.*|lister.*|offre.*|accepter.*|refuser.*|refus.*|pret.*|modalPret|rappelPret|retourPret|appliqueCoup|placeDispo|FLASH_.*|panneauFlash|saisirFlash|TONNERRE.*|coupDeTonnerre|ouvreTonnerre|transfertIA|msgMercato|finaliseAchat|presenteRecrue|quitteMaison|ETR_ACHETEURS|libProfil|profil.*|genRapport|demandePrime|soldePrime|joker.*|coup[A-Z][a-z]*Semaine)$/],
    ["Club et finances",/^(ecranClub|ecranFinances|STADE.*|STYLES_STADE|NIVEAUX_STADE|CENTRE.*|centre.*|CHATEAU.*|EFFET_PROJ|LIVR.*|lance(Projet|Centre)|carteLivraison.*|ouvreLivraison|SPONSORS.*|genSponsors|choisir(Sponsor|Equip)|EQUIPEMENTIERS.*|genEquip|STAFF.*|COACH_PHRASES|embaucherCoach|ouvreRecrutement|PRIX_BILLET|ouvreCaisse|ouvreMaillot|transvaser|CAMPUSPIX|fabriqueCampus3D|BARO.*|baroTribunes|conseilTribunes|surveillePresident|motDuPresident|RECORDS|crieRecord|stade.*|campus.*)$/],
    ["Coupes et Europe",/^(ecranCoupe.*|ecranEurope|ecranEuroMatch|coupe.*|COUPE.*|euro.*|EURO.*|COMPETS|genEvCoupe|corpsCoupe|finCoupe|panneauRdv|feuilleRdvHTML|apercuRotation|ROTATION_COUPE|lanceEuro.*|lanceCoupe.*|nomCompet|CLUBS_EUROPE.*|CLUBS_EXOTIQUES|panneauTreve)$/],
    ["Incidents, arcs et presse",/^(INCIDENTS|ouvreIncident|tireIncident|ARCS|arc.*|CONF_PRESSE|genPresse|HONNEURS_PAYS|MALEDICTIONS.*|NOMS_RIVALITES|TOURNOIS_ETE|INTRO_SAISONS|JAMAIS_CHAMPION|PREMIER_TITRE)$/],
    ["Fin de saison et carrière d'entraîneur",/^(finDeSaison|intersaison|ecranBilan|ecranReprise|vieillirClub|ecranEte|ecranLimoge|ecranFinCarriere|ecranEntraineur|contratEntraineur|livreDorHTML|LIB_COURT|PALIERS.*|.*Coach.*)$/],
    ["Présentation des saisons",/^(SAISONS|SAISONS_.*)$/],
    ["Boutique, défis et trophées",/^(BOUTIQUE.*|boutique.*|ecranBoutique|ecranTrophees|DEFIS.*|ouvreDefis|acheteLegende|ficheLegende|LEGENDES.*|carteLeg.*|partageSaison)$/],
    ["Compte et parrainage (masqués en anglais)",/^(fenetreCompte|nuage.*|propCompte|parrain.*|grilleParrain.*|cableParrainage|compte.*|PALIERS_PARRAIN|fenetreParrainage|retourDeLien)$/],
  ],
  RETOUCHES_TETE:[
    ['<html lang="fr">','<html lang="en-GB">'],
    ['<title>MULTIPLEX · le foot des années 90</title>','<title>MULTIPLEX · 90s football management</title>\n<link rel="alternate" hreflang="fr" href="https://multiplex.club/">\n<link rel="alternate" hreflang="en" href="https://multiplex.club/en/">'],
    ['content="fr_FR"','content="en_GB"'],
    ['content="MULTIPLEX · le foot des années 90, en direct"','content="MULTIPLEX · 90s football, live from every ground"'],
    ['content="https://multiplex.club/"','content="https://multiplex.club/en/"'],
    ['content="Le logo de Multiplex"','content="The Multiplex logo"'],
  ],
  RETOUCHES_JS:[
    // le stockage à part, les images un étage plus haut (la page anglaise vit dans /en/)
    ["localStorage","EN_STOCK",-1],
    ['"img/moments/','"../img/moments/',-1],
    ['href="confidentialite.html"','href="privacy.html"',-1], // la page anglaise, anglais/confidentialite-en.html, copiée à côté du jeu
    // le pied de l'accueil : le compte et le parrainage masqués avec leur point, et le lien vers la page de confidentialité
    ['<button class="act" id="bCompteAcc">☁️ ${compteLit()?"Mon compte":"Se connecter"}</button> · ','<span hidden><button class="act" id="bCompteAcc">☁️</button></span>'],
    ['<button class="act" id="bParrainAcc">🤝 Parrainage</button> · ','<a href="privacy.html" target="_blank" rel="noopener" style="color:inherit">Privacy</a> <button class="act" id="bParrainAcc" hidden>🤝</button>· '],
    // le compte en ligne est éteint : une carrière anglaise ne doit pas se mêler aux carrières françaises d'un même compte
    ['const NUAGE={url:"https://hemedkhebhllymdgvuka.supabase.co"','const NUAGE={url:""'],
    ['gc.count({path:"parcours/"+evt','gc.count({path:"en/parcours/"+evt'],
    // les nombres : 12,500 et 3.5M
    ['.replace(/\\B(?=(\\d{3})+(?!\\d))/g," ")','.replace(/\\B(?=(\\d{3})+(?!\\d))/g,",")'],
    ['.toLocaleString("fr-FR")+" M"','.toLocaleString("en-GB")+"M"'],
    ['return MMn(n,d)+" "+p.millions;','return MMn(n,d)+p.millions;'],
    ['.toFixed(d).replace(".",","); }','.toFixed(d); }'],
    ['return MM(n,d).replace(".",",");','return MM(n,d);'],
    ['return MF_C(n*p.taux/1e6)+" "+p.millions;','return MF_C(n*p.taux/1e6)+p.millions;'],
    ['.replace(/\\.?0+$/,"").replace(".",",");\n  return t+" "+p.millions;','.replace(/\\.?0+$/,"");\n  return t+p.millions;'],
    ['const MF_C=v=>String(Math.round(v*10)/10).replace(".",",");','const MF_C=v=>String(Math.round(v*10)/10);'],
    ["Math.round(n).toLocaleString('fr-FR')","Math.round(n).toLocaleString('en-GB')"],
    ["const fr=v=>String(Math.round(v*10)/10).replace('.',',')","const fr=v=>String(Math.round(v*10)/10)"],
    // le parrainage vit avec le compte : éteint lui aussi
    ['<div class="panel">\n     <h2>🤝 Parrainage</h2>\n     ${parrainageHTML()}\n   </div>',''],
    // la langue
    ['voisins.join(" et ")','voisins.join(" and ")',2],
    ['const liste=t=>t.length<2?t.join(""):t.slice(0,-1).join(", ")+" et "+t[t.length-1];','const liste=t=>t.length<2?t.join(""):t.slice(0,-1).join(", ")+" and "+t[t.length-1];'],
    ['G.news.unshift(libCoupeNat().toUpperCase()+" : "+tour.court+" : "+','G.news.unshift(libCoupeNat().toUpperCase()+": "+tour.court+": "+',-1],
    [' entamé")} : ${noms}.',' entamé")}: ${noms}${noms.endsWith("…")?"":"."}',-1],
    ['const deMT=nom=>{','const deMT=nom=>{ return nom;'],
    ['function voieTir(l){ const','function voieTir(l){ l=EN_fr(l); const'],
    ['const motifDe=l=>{ if(typeof l!=="string") return null;','const motifDe=l=>{ if(typeof l!=="string") return null; l=EN_fr(l);'],
    ['" · "+r+(r===1?"er":"e")','" · "+EN_o(r)'],
    // « formerly of Inter Milan », sans la glose du recruteur (« , not speaking to Lippi ») ; le cri du derby sans espace ; l'objectif sans double parenthèse
    ['.split("{club}").join(j.lieu)','.split("{club}").join(EN_club(j.lieu))'],
    ['nomRivalite(home.id,away.id).toUpperCase()+" ! "','nomRivalite(home.id,away.id).toUpperCase()+"! "'],
    ['<span class="dim">(${esc(b.obj)})</span>','<span class="dim">· ${esc(b.obj)}</span>'],
    // « 3-3 agg., on pens », sans double parenthèse
    ['(f.neutre?"":" cumul") + (f.tab?" (t.a.b.)":"")','(f.neutre?"":" agg.") + (f.tab?(f.neutre?" on pens":", on pens"):"")'],
    // un visiteur anglais arrive sur l'Angleterre de 1995-96
    ['let SAISON_ACCUEIL=SAISON_DEFAUT;','let SAISON_ACCUEIL="ANG-1995-96";'],
    ['code==="FR"&&ouv.includes(SAISON_DEFAUT)?SAISON_DEFAUT:ouv[0]','ouv.includes("ANG-1995-96")?"ANG-1995-96":(code==="FR"&&ouv.includes(SAISON_DEFAUT)?SAISON_DEFAUT:ouv[0])'],
    // le fil : les repères que le moteur relit, dans les deux langues
    ["/^COUP DE SIFFLET FINAL/","/^(?:COUP DE SIFFLET FINAL|FULL TIME)/",-1],
    ["/^MI-TEMPS/","/^(?:MI-TEMPS|HALF TIME)/",-1],
    ["/^MI-TEMPS|PROLONGATIONS/","/^MI-TEMPS|^HALF TIME|PROLONGATIONS|EXTRA TIME/"],
    ["/^MI/.test(x)","/^(?:MI|HALF)/.test(x)"],
    ["/temps additionnel/","/temps additionnel|added time/",-1],
    ["/^Rien n'a pu les départager/","/^(?:Rien n'a pu les départager|Nothing can separate them)/",-1],
    ["/^TIRS AU BUT/","/^(?:TIRS AU BUT|PENALTIES)/",-1],
    ["/Coup d'envoi/.test(x)","/Coup d'envoi|Kick-off/.test(x)"],
    ["/devant ([\\d\\s\\u00a0\\u202f]+) spectateurs/","/(?:devant|in front of) ([\\d\\s,\\u00a0\\u202f]+) (?:spectateurs|fans)/"],
    ["/devant ([\\d\\s ]+) spectateurs/","/(?:devant|in front of) ([\\d\\s, ]+) (?:spectateurs|fans)/"],
    ["!/remplaçant/.test(l)","!/remplaçant/.test(EN_fr(l))"],
    ["/TÊTE PLONGEANTE/","/TÊTE PLONGEANTE|DIVING HEADER/",-1],
    // la maquette 3D lit la phrase française pour choisir son animation
    ["info.ligne.x||''","EN_fr(info.ligne.x)||''",-1],
    ["const x=l.x||'', sc=l.sc||'';","const x=EN_fr(l.x)||'', sc=l.sc||'';"],
    // l'almanach et les dépêches se trient à leurs mots
    ["const MOTS_ECLAT=/champion|titre|","const MOTS_ECLAT=/champion|title|crowned|sensation|miracle|fairytale|jinx|curse|historic|unbeaten|thrash|humiliat|comeback|stunner|never|record|titre|"],
    ["const MOTS_SOUFRE=/scandale|","const MOTS_SOUFRE=/scandal|brown envelope|suitcase|judge|court|fine[ds]?\\b|doping|slush fund|investigation|inquiry|suspicion|sacked|resign|tabloid|nightclub|brawl|bust-up|betray|fixed|rigged|sunglasses|carrier bag|under your nose|scandale|"],
    ["/MF|FF|sponsor|SPONSOR|MERCATO|","/MF|FF|\\dM\\b|TRANSFER|bonus|BONUS|\\bfine|gate receipts|BUILDING|kit deal|\\bbank\\b|\\bloan|sponsor|SPONSOR|MERCATO|"],
    ["/^JUBILÉ : /.test(l)","/^TESTIMONIAL: /.test(l)"],
    ['l.startsWith("Retraite : ")','l.startsWith("Retired: ")'],
    ["/^(Champion|Vainqueur)/","/^(Champion|Winners|League champions)/"],
    ["/tabac|cigarette|apéritif|gentiane|whisky|bière|alcool/i","/tobacco|cigar|aperitif|whisky|beer|lager|booze|alcohol|bitter/i"],
    ['return t.replace(/^Français /, adj+" ");','return t.replace(/^French /, adj+" ");'],
  ],
};
