# Relevé ITA 2006-07 (tâche planifiée du 07/12/2026, branche secours/2026-12-07)

**Relevé de secours, sans Transfermarkt** (décision de l'auteur du 30/11/2026). À l'ouverture de la nuit, un essai par domaine sur
la page d'effectif de l'Inter : `.com` répond « Human Verification » (page de 2 331 octets, aucune ligne de joueur), `.de` et
`.co.uk` 405. FBref (une page, celle des statistiques de la Serie A 2006-07) répond 403 : **aucune minute**, tous les retenus
sont à `minutes: null` et ordonnés aux matchs joués.

## Importé

- **Serie A, vingt clubs, classement officiel avec les pénalités du Calciopoli** (Fiorentina −15, Reggina −11, Milan −8,
  Lazio −3, Siena −1, dans le champ `penalite`) : Inter 97, Roma 75, Lazio 62, Milan 61, Palermo 58, Fiorentina 58, Empoli 54,
  Atalanta 50, Sampdoria 49, Udinese 46, Livorno 43, Parma 42, Catania 41, Reggina 40, Siena 40, Torino 40, Cagliari 40,
  Chievo 39, Ascoli 27, Messina 26. À égalité de points, l'ordre de la page.
- **Serie B, vingt-deux clubs, ramenée à vingt** : Crotone (21e) et Pescara (22e) écartés. Pénalités : Juventus −9 (trente
  points au départ, réduits en appel), Arezzo −6, Triestina −1, Pescara −1. Juventus, Napoli et Genoa montent.
- **Effectifs** : rosas et présences calcio-seriea.net des 42 clubs (1 375 lignes, 760 retenus : 400 en haut, 360 en bas).
  1 070 lignes retrouvent leur homme dans les relevés italiens précédents par le numéro calcio-seriea.net, 19 par le nom
  entier et la date de naissance (graphie, prénom et identifiant Transfermarkt repris) ; 286 sont nouvelles. **611 retenus
  ont un identifiant Transfermarkt** (repris des relevés précédents), 149 seulement leur numéro `csn`.
- **Le coup d'envoi** (9 septembre 2006 dans les deux divisions) : 97 hommes listés dans deux clubs, chacun tranché par
  l'ordre des clubs de sa fiche calcio-seriea.net sur la ligne 06-07 (97 fiches lues). **408 retenus à `arrivee` 2** (au même
  club dans le relevé ITA-2005-06), **352 à 1** (règle « 2A »), 97 lignes à 0 (le second club des doubles).
- Graphies des nouveaux étrangers retenus prises sur la Wikipédia anglaise (calcio-seriea.net écrit sans accents et met le
  nom d'usage brésilien en capitales devant le patronyme) : Zápotočný, Knežević, Ríos, Petráš, Višković, Simón, Amodio,
  Juan Manuel Vargas, Jean-Alain Boumsong, Nicki Bille Nielsen, José Ignacio Castillo, Juliano Vicentini, William Barbosa ;
  noms d'usage **Maicon**, **Maxwell** et **Rubinho**.
- Noms proposés : « Mancini file seul en tête » (retenu : « Les dix-sept victoires de l'Inter » reprenait le mot « sept » de 2001-02, refusé par `harness-noms.cjs`), « La Juventus en purgatoire », « L'Inter des dix-sept victoires ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2006-07` : **1 défaut : relevé NON conforme**, sur le contrôle d'identité du
  Genoa (un seul retenu en commun avec 2004-05), expliqué ci-dessous ; tout le reste vert (classements avec pénalités,
  quotas 20/18, minimums de poste, 760 retenus, aucun identifiant en double). Alertes : Napoli, Frosinone et Spezia sans
  saison voisine connue.
- Champion, promus et relégués conformes à la Wikipédia anglaise (Inter champion ; Chievo, Ascoli et Messina relégués ;
  Juventus, Napoli et Genoa promus).
- Non-régression : les clubs de 2005-06 restés dans la même division retrouvent leurs hommes par le numéro calcio-seriea.net
  (Milan 13 des 20 retenus déjà retenus en 2005-06, Inter 12, Roma 12, Juventus 9 après les départs de l'été du Calciopoli).

## Doutes

- **Genoa** : en Serie B en 2004-05 (premier sur le terrain, placé dernier par le « caso Genoa »), en Serie C1 en 2005-06, il
  revient refait de fond en comble ; un seul des dix-huit retenus était déjà au Genoa de 2004-05. Le club est bien le sien
  (numéro 3025 de calcio-seriea.net, Di Vaio, Criscito, Milanetto, Adaílton, Rubinho). Le vérificateur rougit donc sur lui,
  comme sur le Torino refondé l'an dernier.
- **Ballotta** (Lazio, né le 3 avril 1964, onze matchs) a quarante-deux ans au coup d'envoi : le vérificateur refuse toute
  ligne au-delà de quarante et un ans, et le jeu ne l'accepte pas. Il est retiré du relevé ; Berni est le deuxième gardien.
- Napoli, Frosinone et Spezia : aucune saison voisine connue, identité non contrôlée par le vérificateur (numéros 3030,
  3024 et 3034 de calcio-seriea.net).
- 31 retenus sans prénom (noms d'usage et nouveaux étrangers non vérifiés).
- Les arrivées ne sont pas recoupées (aucun historique de transferts) : un homme arrivé de l'étranger en janvier peut être
  retenu à `arrivee` 1.
