# Relevé ITA 2005-06 (tâche planifiée du 06/12/2026, branche secours/2026-12-06)

**Relevé de secours, sans Transfermarkt** (décision de l'auteur du 30/11/2026). À 01:04 UTC, un essai par domaine sur la page
d'effectif de la Roma : `.com` et `.de` répondent « Human Verification » (page de 2 331 octets, aucune ligne de joueur), `.co.uk` 405.
FBref (une page, celle des statistiques de la Serie A 2005-06) répond 403 « Just a moment… » : **aucune minute**, tous les retenus
sont à `minutes: null` et ordonnés aux matchs joués.

## Importé

- **Serie A, vingt clubs, classement du terrain** (avant les sanctions du Calciopoli de l'été 2006) : Juventus 91, Milan 88, Inter 76,
  Fiorentina 74, Roma 69, Lazio 62, Chievo 54, Palermo 52, Livorno 49, Parma 45, Empoli 45, Ascoli 43, Udinese 43, Sampdoria 41,
  Reggina 41, Cagliari 39, Siena 39, Messina 31, Lecce 29, Treviso 21. Le classement officiel (Juventus dernière et reléguée, titre
  donné à l'Inter, trente points de moins au Milan, à la Fiorentina et à la Lazio) n'est pas un classement aux points, comme celui
  de la Serie B 2004-05 : on garde le terrain, comme la nuit dernière pour la Juventus. À égalité de points, l'ordre de la page.
- **Serie B, vingt-deux clubs, ramenée à vingt** : Cremonese (21e) et Catanzaro (22e) écartés. Atalanta et Catania montent,
  le Torino par les play-off (contre le Mantova).
- **Effectifs** : rosas et présences calcio-seriea.net des 42 clubs (1 406 lignes, 760 retenus : 400 en haut, 360 en bas).
  1 118 lignes retrouvent leur homme dans les relevés italiens précédents par le numéro calcio-seriea.net (graphie, prénom et
  identifiant Transfermarkt repris) ; 288 sont nouvelles. **657 retenus ont un identifiant Transfermarkt** (repris des relevés
  précédents), 103 seulement leur numéro `csn`.
- **Le coup d'envoi** (27 août 2005 en Serie B, 28 août en Serie A) : 120 hommes listés dans deux clubs, chacun tranché par l'ordre
  des clubs de sa fiche calcio-seriea.net sur la ligne 05-06 (120 fiches lues), sauf six hommes du Torino (voir Doutes).
  **404 retenus à `arrivee` 2** (au même club dans le relevé ITA-2004-05, ou arrivée prouvée), **356 à 1** (règle « 2A »),
  120 lignes à 0 (le second club des doubles).
- Graphies des 29 nouveaux étrangers prises sur la Wikipédia anglaise (calcio-seriea.net écrit sans accents) : Lobonț, Figo
  (Luís), Kovač, Andújar, Zapata (Cristián), Bremec (Nicolás), Giménez (Damián), Piocelle (Sébastien), Ildefons Lima ; noms
  d'usage **Doni** et **César Prates**. Les nouveaux Italiens prennent le prénom de calcio-seriea.net ; les nouveaux étrangers
  non vérifiés gardent un prénom vide.
- Noms proposés : « L'orage du Calciopoli », « Avant l'orage de Berlin ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2005-06` : **3 défaut(s) : relevé NON conforme**, les trois sur le contrôle
  d'identité (TOR 0 homme en commun avec 2004-05, ARE 2, PES 2), expliqués ci-dessous ; tout le reste vert (classements,
  quotas 20/18, minimums de poste, 760 retenus, aucun identifiant en double).
- Champion, promus et relégués conformes à la Wikipédia anglaise (Juventus première sur le terrain ; Treviso, Lecce et
  Messina derniers ; Atalanta, Catania et Torino promus).
- Non-régression : les clubs de 2004-05 restés dans la même division retrouvent leurs hommes par le numéro calcio-seriea.net
  (Milan 16 des 20 retenus déjà au Milan en 2004-05, Juventus 14, Inter 15, Roma 13).

## Doutes

- **Torino, refondé** : le Torino Calcio n'est pas inscrit (10 août 2005), la Società Civile Campo Torino reprend le titre par
  le lodo Petrucci (16 août), Urbano Cairo rachète le 1er septembre ; **les trois premières journées du Torino sont reportées et
  son premier match se joue le 10 septembre** (calcio-seriea.net, partite). Six hommes listés aussi dans leur ancien club
  (Taibi à l'Atalanta, Balestri à la Reggina, Rosina à Parma, Fantini à la Fiorentina, Muzzi à la Lazio, Edusei à la Sampdoria,
  zéro ou un match chacun) sont donnés au Torino : la Wikipédia italienne (« Torino Football Club 2005-2006 ») les range dans la
  « sessione estiva », avant ce premier match, comme le coup d'envoi de la Serie B 1992-93 anglaise n'était pas celui de la Premier
  League. Sans eux, le Torino n'avait que trois attaquants. Les arrivées d'hiver (Abbruscato, Vryzas, Melara, Gallo, Ferrarese,
  Lazetić) restent à 0. Le vérificateur rougit donc sur le Torino (aucun homme en commun avec le Torino Calcio de 2004-05).
- **Arezzo et Pescara refaits à l'été** : cinq et quatre hommes de 2004-05 encore dans leur rosa, deux seulement parmi les
  retenus. Les clubs sont bien les leurs (numéros 2996 et 3009 de calcio-seriea.net, Floro Flores et Abbruscato buteurs
  d'Arezzo, Gautieri et Tognozzi à Pescara).
- Mantova, Rimini et Avellino : aucune saison voisine connue, identité non contrôlée par le vérificateur (numéros 3007, 3011,
  2998 de calcio-seriea.net).
- 28 retenus sans prénom (noms d'usage et nouveaux étrangers non vérifiés).
- Les arrivées ne sont pas recoupées (aucun historique de transferts) : un homme arrivé de l'étranger en janvier peut être
  retenu à `arrivee` 1.
