# Relevé ITA 2008-09 (tâche planifiée du 09/12/2026, branche secours/2026-12-09)

**Relevé de secours, sans Transfermarkt** (décision de l'auteur du 30/11/2026). À l'ouverture de la nuit (01:02 UTC), un essai
par domaine sur la page d'effectif de l'Inter : `.com` et `.de` répondent 405 (la vérification humaine, page de 2 331 octets) ;
`.co.uk` sert l'effectif, puis la page des statistiques, mais passe à la vérification humaine dès la troisième page (l'historique
de transferts d'un joueur). On ne cherche pas à passer l'anti-robot : la saison est relevée en secours. FBref (une page, celle
des statistiques de la Serie A 2008-09) répond 403 : **aucune minute**, tous les retenus sont à `minutes: null` et ordonnés aux
matchs joués (à égalité, le moins souvent entré en jeu d'abord).

## Importé

- **Serie A, vingt clubs, classement final, aucune pénalité** : Inter 84, Juventus 74, Milan 74, Fiorentina 68, Genoa 68,
  Roma 63, Udinese 58, Palermo 57, Cagliari 53, Lazio 50, Atalanta 47, Napoli 46, Sampdoria 46, Siena 44, Catania 43,
  Chievo 38, Bologna 37, Torino 34, Reggina 31, Lecce 30. La Juventus devant le Milan, la Fiorentina devant le Genoa et
  Napoli devant la Sampdoria à la confrontation directe (ordre et notes de la page).
- **Serie B, vingt-deux clubs, ramenée à vingt** : Avellino (21e, deux points de pénalité) et Treviso (22e, un point de
  pénalité) écartés. Ascoli garde sa pénalité d'un point (51 points, 16e). Bari champion, Parma deuxième, Livorno troisième et
  promu par les barrages ; Rimini, 18e, descendu après le barrage contre Ancona, reste à sa place du classement.
- **Effectifs** : rosas et présences calcio-seriea.net des 40 clubs retenus (80 pages, plus les rosas d'Avellino et de Treviso
  pour repérer les hommes passés par eux ; 1 297 lignes, 760 retenus : 400 en haut, 360 en bas). Numéros des clubs lus sur les
  pages « Squadre » `info/2008/1330` et `info/2008/3061`. 1 005 lignes retrouvent leur homme dans les relevés italiens
  précédents par le numéro calcio-seriea.net, 10 par le nom entier et la date de naissance (graphie, prénom et identifiant
  Transfermarkt repris) ; 282 sont nouvelles. **495 retenus ont un identifiant Transfermarkt** (repris des relevés précédents),
  265 seulement leur numéro `csn`.
- **Le coup d'envoi** (30 août 2008 dans les deux divisions, d'après « Serie A 2008-2009 » et « Serie B 2008-2009 » de la
  Wikipédia italienne) : 76 hommes listés dans deux clubs (dont quatre passés par Avellino ou Treviso), chacun tranché par
  l'ordre des clubs de sa fiche calcio-seriea.net sur la saison 08-09 (76 fiches lues) ; 72 lignes passent ainsi à `arrivee` 0.
  Puis **les 40 pages Wikipédia italiennes de saison des clubs** : les notes de la rosa (« acquistato durante la sessione
  invernale ») et, nouveau cette saison, **le tableau « Acquisti » de la section « Sessione invernale »** du mercato (la page de
  la Juventus, par exemple, ne note rien dans sa rosa mais range Chimenti dans les achats de janvier). 47 hommes listés dans un
  seul club passent à `arrivee` 0 (Beckham au Milan, Larrivey à Cagliari, Colucci à Chievo, Krajčík à la Reggina, Edinho à
  Lecce, Berni à la Salernitana, Chimenti à la Juventus, Zimling et Belardi à l'Udinese). Aucun conflit entre les deux sources
  sur les hommes listés deux fois. Les notes « acquistato durante la sessione estiva, a stagione in corso » ne sont pas une
  preuve (le mercato d'été ferme le 1er septembre, deux jours après le coup d'envoi) : Quaresma, signé le 1er septembre, reste à
  `arrivee` 1. **438 retenus à `arrivee` 2** (au même club dans le relevé ITA-2007-08), **322 à 1** (règle « 2A »), 119 lignes
  à 0.
- **Les postes** : celui des présences calcio-seriea.net (`P`, `D`, `C`, `A`), sauf deux hommes du Genoa. Avec les seuls postes
  de la source, le Genoa n'avait que trois attaquants présents au coup d'envoi (Milito, Figueroa, Romero) : **Sculli et
  Palladino sont notés attaquants (`ruolo=A`) par la rosa Wikipédia italienne du club**, comme dans les relevés précédents ;
  ils passent attaquants.
- Graphies des nouveaux étrangers retenus prises sur la Wikipédia anglaise (calcio-seriea.net écrit sans accents) : Jovetić,
  Ménez, Sánchez, Kjær, Carrizo, Zárate, Denis, Zúñiga, Brandão, Košický, Džemaili, Säumel, Rakić (translittéré « Djordje Rakić » : le jeu ne lit pas « Đ » comme une initiale), Riise, Coelho, Oliveira,
  da Costa, Cardaccio (« CARDACIO » chez calcio-seriea.net) ; noms d'usage **Thiago Motta**, **Júlio Baptista**, **Felipe Melo**
  et **Ronaldinho**.
- Noms proposés : « Les adieux de Maldini » (retenu), « Milito et Motta à Marassi », « Le premier titre de Mourinho ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2008-09` : **RELEVÉ VERT** (40 clubs, 760 retenus). Alertes : Sassuolo,
  Salernitana, Cittadella et Ancona sans saison voisine connue (montés de Serie C1), identité non contrôlée.
- Champion, promus et relégués conformes à la Wikipédia anglaise (Inter champion ; Torino, Reggina et Lecce relégués ; Bari,
  Parma et Livorno promus).

## Doutes

- **Alberto Fontana** (Palermo, né le 23 janvier 1967) a quarante et un ans : il passe le vérificateur de relevé (quarante et un
  ans tout juste) mais pas l'assemblage, qui le retire ; Ujkani le remplace.
- **Figueroa** (Genoa) n'a joué aucun match et est parti en cours de saison hors des fenêtres de mercato : il était au club au
  coup d'envoi et complète les quatre attaquants.
- Sassuolo, Salernitana, Cittadella et Ancona : aucune saison voisine connue, identité non contrôlée par le vérificateur
  (numéros 3079, 3078, 3067 et 3062 de calcio-seriea.net).
- 28 retenus sans prénom (noms d'usage et graphies reprises sans prénom).
- Les arrivées d'été ne sont pas recoupées (aucun historique de transferts).
