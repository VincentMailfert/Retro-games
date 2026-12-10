# Relevé ITA 2009-10

Relevé fait par la tâche planifiée du 10/12/2026 (branche `secours/2026-12-10`), **sur Transfermarkt** : cette nuit, les trois domaines ont servi la page d'effectif de la Roma au premier essai, la saison n'a donc pas eu besoin du relevé de secours calcio-seriea.net. FBref a répondu 403 (il n'est pas utile ici : Transfermarkt donne les minutes).

## Importé

- **Classements** : Wikipédia anglaise, « 2009–10 Serie A » (vingt clubs, aucune pénalité) et « 2009–10 Serie B » (vingt-deux clubs ; Crotone −2, Ancona −2, Salernitana −6). L'Inter 82 points, la Roma 80, le Milan 70 ; Atalanta, Siena et Livorno relégués. Lecce, Cesena et Brescia (par les play-off) montent.
- **Le plateau** : la Serie A entière ; la Serie B ramenée de vingt-deux à vingt en écartant **Gallipoli (21e) et Salernitana (22e)**, les deux derniers du classement réel. Coups d'envoi lus sur la Wikipédia italienne : **22 août 2009 en Serie A, 21 août 2009 en Serie B**.
- **Effectifs** : les pages d'effectif détaillé (« Joined », naissance, poste) et de temps de jeu (matchs, minutes, « Not in squad » / « Not used ») des 40 clubs retenus et de Salernitana, 82 pages sur `.com`, une toutes les cinq secondes. Neuf pages (temps de jeu de Cagliari et Mantova, effectif et temps de jeu de Bologna, effectifs de Lecce, Grosseto, AlbinoLeffe, Piacenza et Ancona) ont reçu la vérification humaine au premier passage ; une seule reprise dix minutes plus tard, comme le prévoit `IMPORT_SAISON.md`, les a toutes servies.
- **Cinq clubs ajoutés à `releves/clubs-tm.json`** : Sassuolo (6574), Cittadella (4084), Grosseto (4333), Frosinone (8970) et Mantova (2581), lus sur la page Transfermarkt « Serie B 2009/2010 » et confirmés par le titre de leur page d'effectif.
- **1 649 lignes** sur les 40 clubs, **760 retenus** (20 par club de Serie A, 18 par club de Serie B), triés aux minutes, avec les minimums de poste. **Toutes les minutes viennent de Transfermarkt** (aucune à `null`).
- **Arrivées** : « Joined » avant le coup d'envoi → 2 ; pendant la saison → 0 ; après la saison ou absente → recoupée par le relevé ITA-2008-09 (même club, par l'identifiant Transfermarkt ou le nom et la naissance), puis par l'historique de transferts. **721 retenus à 2, 39 à 1** (règle « 2A »), 211 lignes à 0.
- **Graphies et prénoms** repris des relevés italiens précédents quand l'homme y est (673 retenus gardent aussi leur numéro calcio-seriea.net) ; 615 retenus ont déjà leur nom court dans le jeu.

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2009-10` : **RELEVÉ VERT** (trois alertes attendues : Cesena, Crotone et Padova n'ont aucune saison voisine relevée).
- **L'historique de transferts** a répondu seize fois, puis la vérification humaine : on ne l'a pas forcé, les cas restants gardent `arrivee` 1 (règle « 2A »).
- **Les hommes listés dans deux clubs** (137 cas) : 36 tranchés par la dernière arrivée datée avant le coup d'envoi (Pandev à la Lazio, Crespo et Suazo au Genoa, Floccari au Genoa), 93 où un seul club était possible (l'autre arrivée en cours de saison), 8 par le temps de jeu ou l'historique (Almirón à Bari, Dessena à Cagliari, Iunco à Cittadella, Marilungo à Lecce, Ceravolo à l'Atalanta, arrivé dans la session d'été selon la page Wikipédia italienne du club).
- **Felipe** (Udinese puis Fiorentina) : le temps de jeu le donnait à la Fiorentina ; le tableau « Sessione invernale » de la page Wikipédia italienne « Udinese Calcio 2009-2010 » le dit cédé en janvier. Il est rendu à l'Udinese (`arrivee` 2), et mis à 0 à la Fiorentina.
- **Arrivés après le coup d'envoi, donc hors des effectifs** : **Sneijder** (« Joined » 29 août 2009, une semaine après la première journée), Pandev à l'Inter, Toni à la Roma, Beckham au Milan, Mariga à l'Inter.

## Doutes

- **Attaquants manquants, corrigés par la rosa Wikipédia italienne du club** (`ruolo=A`) : Biabiany (Parma), Diego Oliveira (Cittadella), Brienza (Reggina), Volpe et Šedivec (Triestina), Bergougnoux (Lecce) passent attaquants ; chacun le dit dans sa `remarque`.
- **Deux hommes absents de la page d'effectif de leur club** mais présents sur celle du temps de jeu : **Marilungo** (Lecce, né le 9 août 1989, prêté par la Sampdoria à l'été) et **Schiattarella** (Ancona, né le 30 mai 1987), naissances prises sur la Wikipédia italienne.
- **Six lignes sans naissance retirées** (non retenues, zéro ou presque zéro minute) : Bertoncini et Ragusa (Genoa), Di Tacchio (Fiorentina), Righini (Cesena), Camilleri (Reggina), et le doublon de Marilungo à la Sampdoria.
- **Gallipoli n'a pas d'identifiant Transfermarkt au registre** et n'a pas été relevé (club écarté, liste vide dans `joueurs.json`).
- **Burdisso** était à l'Inter au coup d'envoi selon les dates de Transfermarkt (prêté à la Roma juste après) : non retenu nulle part (non utilisé par l'Inter).
- 39 retenus restent à `arrivee` 1 faute d'historique de transferts.
