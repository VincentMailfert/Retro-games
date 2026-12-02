# Relevé ITA 2001-02

## Importé

- **Saison** : Serie A et Serie B 2001-02, relevées par la tâche planifiée le 02/12/2026, branche `secours/2026-12-02`.
- **Relevé de secours, sans Transfermarkt** (décision de l'auteur du 30/11/2026). À 01:02 UTC, un essai par domaine : la page
  d'effectif de la Roma répond 405 (vérification humaine) sur `.de` et `.co.uk` ; `.com` répond une fois, mais l'environnement de
  la tâche a refusé la requête suivante (temps de jeu et historique de transferts) comme un contournement de l'anti-robot. Je
  n'ai donc rien relevé chez Transfermarkt. **FBref répond 403** (anti-robot) à l'unique requête permise : **aucune minute**,
  les effectifs s'ordonnent aux matchs joués, puis aux titularisations, puis aux feuilles de match passées sur le banc.
- **Serie A, dix-huit clubs** : Juventus, Roma, Inter, Milan, Chievo, Lazio, Bologna, Perugia, Atalanta, Parma, Torino, Piacenza,
  Brescia, Udinese, Hellas Verona, Lecce, Fiorentina, Venezia. La Juventus de Lippi championne le 5 mai 2002 (71 points, victoire
  à Udine) devant la Roma (70) et l'Inter (69), battue à l'Olimpico par la Lazio le dernier jour. Le Chievo, promu, cinquième.
  Verona, Lecce, Fiorentina (en faillite, repartie en C2) et Venezia descendent.
- **Serie B, vingt clubs** : Como, Modena, Reggina, Empoli (promus), Napoli, Bari, Salernitana, Ancona, Vicenza, Palermo,
  Sampdoria, Siena, Cagliari, Genoa, Cosenza, Messina, Ternana (reléguée puis repêchée), Cittadella, Pistoiese, Crotone.
  **Aucun écarté, aucun repêché, aucune pénalité.**
- **Quatre clubs sans saison voisine relevée** (Como, Modena, Palermo, Messina, montés de C1) : tous déjà dans `CLUBS_ITA`.
- **720 joueurs retenus** (20 × 18 + 18 × 20), sur 1 228 lignes de calcio-seriea.net (1 170 hommes distincts).
- **Coups d'envoi** (Wikipédia italienne) : **le 26 août 2001** dans les deux divisions (un anticipo le samedi 25 en Serie A).
  Le mercato d'été fermait le 31 août : un homme « acquistato nella sessione estiva, a stagione in corso » est arrivé après.
- **Pépites** : aucune forcée au relevé.
- **Noms proposés** : « Le 5 mai de l'Udinese », « Le Chievo des miracles », « La Vieille Dame d'Udine ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2001-02` : **RELEVÉ VERT** (quatre alertes : Como, Modena, Palermo et Messina
  n'ont pas de saison voisine relevée ; leurs retenus sont tous dans la rosa Wikipédia de leur club).
- **Classements** : recopiés de la Wikipédia anglaise, cohérents (219 victoires pour 219 défaites et 806 buts pour 806 en Serie A ;
  261 pour 261 et 934 pour 934 en Serie B). La somme des buts de chaque club chez calcio-seriea.net retombe sur ses buts pour,
  aux buts contre son camp près. Juventus championne, Como champion de Serie B, promus et relégués conformes.
- **Les arrivées, sans historique de transferts** : (1) les notes des rosas des 38 pages Wikipédia italiennes de saison des clubs,
  noms de `ref` résolus sur toute la page (« Acquistato nella sessione invernale », « a stagione in corso », « tra le sessioni »,
  « dopo l'inizio della stagione ») ; (2) les tableaux de calciomercato d'hiver quand la page en a ; (3) **la fiche calcio-seriea.net
  des 57 hommes listés dans plusieurs clubs**, qui range les clubs dans l'ordre chronologique : l'homme va au premier, à `arrivee` 0
  aux suivants (Liverani à Perugia et non à la Lazio, Bazzani à Venezia, Adriano à l'Inter et non à la Fiorentina, Şükür à l'Inter
  et non à Parma, O'Neill à la Juventus, Pinga au Torino). Une fiche a une note `[1]` dans la ligne de saison (Córdova, Perugia puis
  Crotone), lue à la main. **137 lignes à `arrivee` 0**, dont Cufré (« acquistato a settembre », tableau de calciomercato) à la Roma, Cauet au Torino,
  Dainelli à Verona, Córdoba et O'Neill à Perugia, Montezine, Bonomi et Rastelli à Napoli, Margiotta à Vicenza, Kamara à Modena.
  **Les 720 retenus sont à `arrivee` 1** (règle « 2A ») : l'historique de transferts n'a pas pu être lu.
- **Genoa** : trois attaquants seulement au coup d'envoi (Carparelli, Francioso, Bracaletti ; Mhadhebi et Mihalcea arrivés
  après). **Laurent Sanda**, milieu chez calcio-seriea.net, est rangé attaquant (`ruolo=A`) par la rosa Wikipédia italienne du
  club : passé en `A`, écrit dans sa remarque.
- **Rosa Wikipédia** : 716 des 720 retenus y sont retrouvés ; les quatre autres y sont sous une autre graphie (Kaladze
  « Kakhaber », Shevchenko « Ševčenko », Jørgensen, Dunđerski).
- **Identité des clubs** : le vérificateur retrouve au moins trois hommes communs avec la saison 2000-01 du jeu pour les 34 clubs
  qui en ont une ; aucun test de non-régression sur une saison déjà livrée n'a été refait (les pages 2000-01 n'ont pas été
  relues cette nuit).

## Doutes

- **Aucune minute** (FBref fermé) : l'ordre des retenus suit les matchs joués, puis les titularisations, puis le banc.
- **Aucun historique de transferts** : un homme arrivé en cours de saison qui n'a ni note dans la rosa Wikipédia de son club ni
  second club chez calcio-seriea.net passe pour présent au coup d'envoi.
- **Andrea Sussi** : sa fiche met Brescia avant la Genoa, mais la rosa du Genoa le dit « ceduto a stagione in corso » et celle de
  Brescia « acquistato nel calciomercato autunnale » : les notes des rosas l'emportent (Genoa au coup d'envoi, non retenu, zéro match).
- **Ahn Jung-hwan** (Perugia) : nom écrit « Jung Hwan Ahn » comme en 2000-01, pour retrouver la graphie du jeu.
- Prénoms laissés vides pour les mononymes (Cafu, Aldair, Emerson, Serginho, Rui Costa, Zé Maria, Pinga, Amauri, Matuzalém…).
