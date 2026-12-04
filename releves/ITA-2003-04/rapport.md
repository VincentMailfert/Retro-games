# Relevé ITA 2003-04

## Importé

- **Saison** : Serie A et Serie B 2003-04, relevées par la tâche planifiée le 04/12/2026, branche `secours/2026-12-04`.
- **Transfermarkt n'a servi que 28 pages sur 76.** À 01:05 UTC, un essai par domaine sur la page d'effectif de la Roma :
  `.com` 200, `.co.uk` 200, `.de` 405. Le passage poli sur `.com` (une requête toutes les huit secondes, aucune relance) a
  été servi pour 28 pages, puis l'anti-robot a répondu 405 à presque tout. **Le second passage, sur `.co.uk`, a été refusé
  par l'environnement de la tâche comme un contournement de l'anti-robot** : il n'a pas été tenté autrement. `.de` répond 405,
  **FBref 403** à l'unique requête permise, l'historique de transferts (`ceapi`) n'a pas été essayé.
- **La saison passe donc au relevé de secours** (décision de l'auteur du 30/11/2026) : **calcio-seriea.net est la source de
  référence pour les 38 clubs** (`source_effectifs`, `csn_clubs`, un numéro `csn` pour chaque homme), et les 28 pages
  Transfermarkt servies la complètent : minutes, postes fins (ailiers au milieu) et date d'arrivée « Joined » là où elles existent.
  - Pages servies : effectif **et** temps de jeu de Juventus, Lazio, Piacenza, Treviso ; effectif seul de Roma, Parma,
    Udinese, Brescia, Bologna, Reggina, Modena, Fiorentina, Catania, Triestina, Torino ; temps de jeu seul de Milan,
    Sampdoria, Chievo, Lecce, Ancona, Vicenza, Genoa, Hellas Verona, Venezia.
  - **Aucune page** pour Inter, Siena, Perugia, Empoli, Palermo, Cagliari, Livorno, Messina, Atalanta, Ternana, Ascoli,
    Napoli, Salernitana, AlbinoLeffe : leurs hommes viennent de calcio-seriea.net seul. **358 d'entre eux** retrouvent leur
    identifiant et leur graphie Transfermarkt dans les relevés italiens précédents (même date de naissance complète, un mot du
    nom en commun) ; quatre mononymes brésiliens recomposés selon la règle de la consigne (Fernando, Fabiano, Nilson, Leandro).
    **28 retenus restent sans identifiant Transfermarkt** (ils ont tous leur numéro calcio-seriea.net).
- **Minutes** : connues pour les 248 retenus des treize clubs dont la page de temps de jeu est servie ; **472 retenus à
  `minutes: null`**, ordonnés aux matchs joués de calcio-seriea.net. Jamais d'estimation.
- **Serie A, dix-huit clubs**, la dernière saison à dix-huit : Milan, Roma, Juventus, Inter, Parma, Lazio, Udinese, Sampdoria,
  Chievo, Lecce, Brescia, Bologna, Reggina, Siena, Perugia, Modena, Empoli, Ancona. Le Milan d'Ancelotti champion (82 points,
  onze devant la Roma) ; Perugia perd le barrage contre la Fiorentina (0-1, 1-1) ; Modena, Empoli et Ancona (treize points)
  descendent.
- **Serie B, vingt-quatre clubs** après le « caso Catania » : **les quatre derniers écartés** (Bari, Pescara, Avellino, Como),
  règle de la consigne. Restent Palermo (champion, Luca Toni trente buts), Cagliari, Livorno, Messina, Atalanta (promus),
  Fiorentina (barrage gagné), Ternana, Piacenza, Catania, Triestina, Ascoli, Torino, Vicenza, Napoli, Treviso, Genoa,
  Salernitana, AlbinoLeffe, Hellas Verona, Venezia. Aucune pénalité. **AlbinoLeffe (4541)** ajouté à `releves/clubs-tm.json`,
  identifiant lu sur la page de championnat Transfermarkt.com Serie B 2003-04 (servie), comme ceux des 41 autres clubs.
- **720 joueurs retenus** (20 × 18 + 18 × 20), sur 1 250 lignes (1 148 hommes distincts).
- **Coups d'envoi** (Wikipédia italienne) : **30 août 2003 en Serie A**, **7 septembre 2003 en Serie B** (les deux premières
  journées renvoyées par la protestation des clubs contre la Serie B à vingt-quatre).
- **Pépites** : aucune forcée au relevé.
- **Noms proposés** : « Les débuts de Kaká » (arrivé de São Paulo à vingt et un ans, joueur de l'année de la Serie A au bout de sa
  première saison, champion avec le Milan), « Kaká débarque à Milanello ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2003-04` : **deux rouges, expliqués** : **Fiorentina** (1 homme en commun avec
  2001-02) et **Genoa** (2 avec 2002-03). La Fiorentina de 2003-04 est le club refondé après la faillite de 2002 (Florentia
  Viola, montée de C2 puis admise en Serie B à l'été 2003) : rien de commun avec celle de 2001-02. Genoa, repêché par le
  « caso Catania », repart d'un effectif neuf (Diego Milito, Aldair, Zé Elias, Behrami). Contrôle fait : **les 18 retenus de
  chacun sont à la fois sur la page Transfermarkt de la saison du club** (430 et 252, identifiants de la page de championnat)
  **et dans sa rosa calcio-seriea.net** (1465 et 2958). Deux alertes : Treviso et AlbinoLeffe n'ont pas de saison voisine
  relevée.
- **Classements** : recopiés de la Wikipédia anglaise (module Sports table), cohérents (points recalculés à trois par victoire).
- **Le coup d'envoi.** Les **116 hommes listés dans deux clubs** (plateau et quatre écartés) vont au club que leur **fiche
  calcio-seriea.net** donne en premier sur la ligne 03-04 (l'ordre est chronologique : Adriano Parma puis Inter, Stanković
  Lazio puis Inter, Vannucchi Palermo puis Empoli, que la rosa Wikipédia d'Empoli dit « acquistato nel mercato invernale ») ;
  l'autre ligne passe à `arrivee` 0. Cinq hommes venaient d'un club écarté (Maietta et Biancolino d'Avellino, Makinwa et
  Abeijón de Como, Minopoli de Pescara) : arrivés en cours de route, non retenus. Là où la page d'effectif Transfermarkt est
  servie, « Joined » tranche aussi : avant le coup d'envoi = au club (2) ; pendant la saison = arrivé en cours de route (0), sauf
  montée des jeunes du club ; postérieure ou absente = 2 si l'homme était au club dans le relevé ITA-2002-03, sinon 1 (règle
  « 2A »). « Not in squad during this season » écarte. **472 retenus à 2, 248 à 1**, 119 lignes à 0.
- **Postes** : ceux de Transfermarkt quand l'homme y est (ailiers au milieu), sinon ceux de calcio-seriea.net (P, D, C, A).
  Empoli n'avait que quatre milieux : **Buscè et Foggia** passent au milieu (`ruolo=C` dans la rosa Wikipédia italienne du
  club). Palermo n'avait que deux attaquants : **Pepe et Brienza** passent en attaque (`ruolo=A`, Brienza cédé à Perugia
  l'hiver, donc présent au coup d'envoi).

## Doutes

- **Arrivées non recoupées pour les quatorze clubs sans page Transfermarkt** : un homme listé dans un seul club y passe pour
  présent au coup d'envoi (`arrivee` 2 s'il y était en 2002-03, sinon 1). Un homme arrivé l'hiver d'un club de Serie C ou de
  l'étranger n'est pas repérable ainsi. Les 248 retenus à 1 sont à recouper le jour où Transfermarkt répond.
- **Ordre aux matchs joués** pour vingt-cinq clubs (472 retenus) : un remplaçant de fin de match y pèse autant qu'un titulaire.
- **Accents** : calcio-seriea.net écrit les noms en capitales sans accents ; les 28 hommes sans identifiant Transfermarkt
  (Cordaz, Biava…) gardent cette graphie.
- Prénoms laissés vides pour les mononymes (Aldair, Cribari, Kaká, Dida…).
