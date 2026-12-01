# Relevé ITA 2000-01 (relevé de secours, sans Transfermarkt)

## Importé

- **Saison** : Serie A et Serie B 2000-01, branche `secours/2026-12-01`.
- **Source des effectifs : calcio-seriea.net**, selon la décision de l'auteur du 30/11/2026. Le 01/12/2026 à 01:03 UTC,
  la page d'effectif de la Roma répondait 405 (vérification humaine AWS WAF) sur transfermarkt.com, .de et .co.uk
  (un essai par domaine). FBref répondait lui aussi par une vérification anti-robot (Cloudflare, 403 « challenge »)
  à l'unique requête permise : **aucune minute n'est relevée**, `minutes` vaut `null` partout et l'ordre se fait sur
  les matchs joués (puis les titularisations, puis les feuilles de match sur le banc).
- **Plateau** : Serie A à dix-huit (Roma championne, 75 points, devant la Juventus 73 et la Lazio 69 ; Vicenza,
  Napoli, Bari et la Reggina, battue au barrage par Verona, descendent) ; Serie B à vingt (Torino champion, Piacenza,
  Chievo et Venezia montent ; Treviso, Monza, Ravenna, Pescara descendent). Aucun écarté, aucun repêché, aucune pénalité.
- **720 joueurs retenus** (18 × 20 + 20 × 18), tous identifiés par leur numéro de fiche calcio-seriea.net (`csn`),
  `tm: null`, `source: "calcio-seriea.net"`, dates de naissance complètes. 1 285 hommes relevés en tout (38 rosas,
  38 pages de présences).
- **Arrivées en cours de saison** (147 entrées à `arrivee` 0, jamais retenues) : lues dans les notes des rosas et les
  tableaux de calciomercato des 38 pages de saison de club de la Wikipédia italienne (« acquistato nella sessione
  invernale », « a stagione in corso », « a ottobre »…), plus les hommes listés dans deux clubs (voir plus bas).
  Les coups d'envoi : 30 septembre 2000 en Serie A (retardée par les Jeux de Sydney), 3 septembre en Serie B ; une
  arrivée « en septembre » compte donc comme tardive en Serie B seulement.
- **Les 95 hommes listés dans deux (ou trois) clubs** : leur fiche calcio-seriea.net range leurs clubs de 2000-01
  dans l'ordre chronologique (vérifié sur des cas connus : Pirlo Inter puis Brescia, Lombardo Lazio puis Sampdoria,
  Ferrante Torino puis Inter, Sensini Lazio puis Parma). L'homme va au **premier club**, sauf quand il quitte un club
  de Serie B pendant le mercato d'été (fermé fin septembre cette année-là) pour un club de Serie A : il était alors au
  club de Serie A au coup d'envoi du 30 septembre (Gillet à Bari, Baccin et Tedesco à Napoli, Tatti à Perugia,
  Wikipédia : « ceduto durante la sessione estiva »). Gilardino va à Verona : son transfert est annoncé par La Gazzetta
  dello Sport du 28 septembre 2000 (cité par la page Piacenza 2000-2001).
- **Tous les retenus sont à `arrivee` 1** (720) : sans historique de transferts, la présence au coup d'envoi n'est pas
  recoupée date par date (règle « 2A » du 20/11/2026), seulement par l'absence de preuve contraire.
- **Noms** : la graphie de la rosa Wikipédia italienne quand l'homme y figure (accents, mononymes brésiliens : Cafu,
  Aldair, Emerson, Adaílton), sinon « Prénom Nom » recomposé depuis « NOM Prénom » de calcio-seriea.net.
  557 retenus ont déjà leur nom court dans le jeu.
- **Noms proposés** : « Le scudetto de Capello », « La Louve de Batistuta », « Le printemps de Sydney ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2000-01` : « RELEVÉ VERT : ITA-2000-01, 38 clubs, 720 joueurs retenus. »
  (quatre alertes : Crotone, Ancona, Siena et Cittadella n'ont pas de saison voisine relevée, identité non contrôlée
  par le vérificateur ; ce sont les pages calcio-seriea.net de ces clubs, numéros 2895, 2890, 2905 et 2893, lues par
  leur nom sur la page « Squadre » de la Serie B.)
- Champion, promus et relégués conformes aux pages anglaise et italienne.
- **Une correction du classement** : la page anglaise donne à Piacenza 51 buts pour et 34 contre, ce qui déséquilibre
  la Serie B (940 pour, 945 contre). La page italienne et le total de calcio-seriea.net donnent 48-26 : retenu.
- Contrôle de non-régression : les effectifs de la Roma et de la Lazio relevés ici recoupent ceux de 1999-00 dans le
  jeu (Totti, Delvecchio, Montella, Cafu, Aldair, Tommasi ; Nesta, Nedvěd, Verón, Simeone, Salas).

## Doutes

- **Aucune minute** (FBref fermé) : les notes de l'assemblage reposent sur les matchs joués.
- **Arrivées non recoupées** : un homme venu de l'étranger ou de Serie C en cours de saison, que la page Wikipédia de
  son club ne signale pas, a pu rester retenu. Les mentions « a stagione in corso » ont été prises comme preuves
  d'arrivée tardive (Torino : De Ascentis, Castellini, Venturin, Peralta ; Lazio : Poborský, Castromán ; Lecce : Ingesson).
- Mezzano est listé à Chievo puis à la Reggina, avec deux notes contraires (cédé l'été selon Chievo, arrivé en janvier
  selon la Reggina) : il n'est retenu nulle part. Matzuzzi (Sampdoria, « cédé et acquis l'hiver ») non plus.
- Sommese (Torino puis Vicenza, « a stagione in corso ») reste au Torino, son premier club.
- 14 retenus sans prénom (mononymes).
