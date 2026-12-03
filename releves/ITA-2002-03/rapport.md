# Relevé ITA 2002-03

## Importé

- **Saison** : Serie A et Serie B 2002-03, relevées par la tâche planifiée le 03/12/2026, branche `secours/2026-12-03`.
- **Transfermarkt répond de nouveau, mais pas partout.** À 01:03 UTC, un essai par domaine sur la page d'effectif de la Roma :
  `.com` 200, `.co.uk` 200, `.de` 405 (vérification humaine). La saison se relève donc **sur Transfermarkt**, source de référence,
  par un passage poli (une requête toutes les huit secondes, aucune relance) sur `.com`, puis un seul passage sur `.co.uk` et un
  seul sur `.de` pour les pages refusées. **64 pages sur 76** sont servies ; restent refusées sur les trois domaines les pages
  d'effectif (naissances, dates d'arrivée) de **Bari, Cosenza, Messina et Modena**, et les pages de temps de jeu d'**Ancona,
  Cagliari, Catania, Hellas Verona, Piacenza, Ternana, Torino et Vicenza**. L'historique de transferts (`ceapi`) répond 405.
  FBref répond 403 à l'unique requête permise.
- **Les douze trous comblés par calcio-seriea.net** (source déjà éprouvée en 2000-01 et 2001-02) : la rosa de la saison donne la
  date de naissance complète des hommes de Bari, Cosenza, Messina et Modena ; la page des présences donne les **matchs joués** des
  hommes des huit autres clubs (`minutes` à `null` pour eux, ordre aux matchs joués, comme la Serie B des deux saisons d'avant).
  L'identifiant Transfermarkt reste celui de l'homme partout (la page qui manque d'un côté existe de l'autre).
- **Serie A, dix-huit clubs** : Juventus, Inter, Milan, Lazio, Parma, Udinese, Chievo, Roma, Brescia, Perugia, Bologna, Modena,
  Empoli, Reggina, Atalanta, Piacenza, Como, Torino. La Juventus de Lippi garde son titre (72 points) devant l'Inter et le Milan,
  qui bat la Juventus en finale de la Ligue des champions à Old Trafford (trois clubs italiens en demi-finale). Reggina et
  Atalanta à 38 points : la Reggina se sauve au barrage (0-0, 2-1). Atalanta, Piacenza, Como et Torino descendent.
- **Serie B, vingt clubs** : Siena (champion, premier titre), Sampdoria, Lecce, Ancona (promus), Triestina, Palermo, Ternana,
  Cagliari, Vicenza, Livorno, Bari, Venezia, Ascoli, Hellas Verona, Messina, Napoli, Catania, Genoa, Cosenza, Salernitana.
  **Aucun écarté, aucun repêché, aucune pénalité.** Le « caso Catania » (Catania, Genoa et Salernitana repêchés, la Serie B
  2003-04 passée à vingt-quatre) et la faillite de Cosenza ne touchent pas une saison de départ.
- **Trois clubs nouveaux dans `releves/clubs-tm.json`**, déjà dans `CLUBS_ITA` : **Siena (1387)**, **Livorno (1210)** et
  **Catania (1627)**, relevés sur la page de championnat Transfermarkt.com Serie B 2002-03.
- **720 joueurs retenus** (20 × 18 + 18 × 20), sur 1 436 lignes (1 295 hommes distincts).
- **Coup d'envoi** (Wikipédia italienne) : **le 14 septembre 2002 dans les deux divisions**, après deux semaines perdues au
  conflit des droits de télévision ; le mercato d'été fermait le 31 août.
- **Pépites** : aucune forcée au relevé.
- **Noms proposés** : « Le penalty de Shevchenko » (le 28 mai 2003 à Old Trafford, il marque le dernier tir au but de la première finale de Ligue des champions entre deux clubs italiens), « La finale des Italiens ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2002-03` : **deux rouges, expliqués** : **Palermo** (2 hommes en commun avec
  2001-02) et **Venezia** (1). C'est l'été où **Maurizio Zamparini**, propriétaire de Venezia, rachète Palermo et y emmène une
  partie de l'effectif vénitien (Maniero, Marasco, Conteh, Napoli…), pendant que Venezia repart d'un effectif neuf. Les deux
  identifiants (Palermo 458 « US Palermo », Venezia 607 « AC Venezia 1907 ») sont ceux de la page de championnat
  Transfermarkt de la saison, et **les 18 retenus de chacun sont tous dans la rosa calcio-seriea.net 2002-03 de leur club**
  (18/18 et 18/18) : ce sont les bons clubs. Quatre alertes : Triestina, Livorno, Ascoli et Catania n'ont pas de saison voisine
  relevée (montés de C1 ou absents depuis longtemps).
- **Classements** : recopiés de la Wikipédia anglaise, cohérents (214 victoires pour 214 défaites et 789 buts pour 789 en
  Serie A, 901 pour 901 en Serie B ; points recalculés à trois par victoire). Juventus championne, Siena championne de Serie B, promus et relégués
  conformes.
- **Les arrivées, sans historique de transferts.** Pour les 34 clubs dont la page d'effectif est servie, la colonne « Joined »
  (dernière arrivée) : **avant le 14 septembre 2002 = au club (2)** ; **pendant la saison = arrivé en cours de route (0)**, sauf
  montée de l'équipe de jeunes du même club (Rosina à Parma) ; **postérieure à la saison ou vide** = rien de prouvé : 2 si
  l'homme était au club dans le relevé ITA-2001-02, sinon 1 (règle « 2A »). Pour Bari, Cosenza, Messina et Modena, les notes des
  rosas Wikipédia italiennes (Godeas et von Schwedler à Bari, Vignaroli, Moretti et Marasco à Modena « acquistati durante la
  sessione invernale » ; Taldo, Zamboni, Pasino, Anaclerio, Chukwu, Said cédés l'hiver, donc présents au coup d'envoi).
  **Les 88 hommes listés dans deux clubs du plateau** vont au club du coup d'envoi : celui qui n'a pas de date d'arrivée en cours
  de saison ; à égalité, la date d'arrivée la plus récente avant le coup d'envoi (Matuzalém à Brescia et non à Parma, Rastelli à
  la Reggina et non à Napoli, Năstase et Mutarelli à Palermo et non au Genoa) ; l'autre ligne passe à `arrivee` 0. Batistuta
  (Inter, janvier), Guardiola (Brescia), Bjelanovic (Chievo), Amoruso et Caccia (Como), Bonazzoli et Diana (Reggina), Vugrinec
  et Siviglia (Atalanta), Sebastiano Rossi (Perugia) sont ainsi arrivés en cours de saison. **119 lignes à `arrivee` 0** ;
  **652 retenus à 2, 68 à 1**.
- **« Not in squad during this season »** : écartés (Ventola, Serena à l'Inter, Falsini et Torrisi à Parma…). Un homme absent de
  la page de temps de jeu de son club alors qu'elle est servie (Di Vaio et Matuzalém à Parma, Corradi à l'Inter, Cafu au Milan)
  n'y était pas : écarté.
- **Postes** : les ailiers de Transfermarkt sont rangés `M`. **Mutu** (Parma) et **Rastelli** (Reggina) passent en `A` : leurs
  clubs n'avaient que trois attaquants au coup d'envoi, et la rosa Wikipédia italienne de leur club les range `ruolo=A`.

## Doutes

- **Minutes manquantes pour huit clubs** (Ancona, Cagliari, Catania, Hellas Verona, Piacenza, Ternana, Torino, Vicenza) : leurs
  148 retenus s'ordonnent aux matchs joués de calcio-seriea.net. Jamais d'estimation.
- **Dates d'arrivée manquantes pour quatre clubs** (Bari, Cosenza, Messina, Modena) : sans note Wikipédia ni second club, un
  homme y passe pour présent au coup d'envoi (`arrivee` 1 ou 2 selon le relevé 2001-02).
- **« Joined » est la dernière arrivée** : un homme parti puis revenu, ou arrivé en cours de saison d'un club hors plateau sans
  date dans la saison, peut passer pour présent. Le jour où l'historique de transferts répond, les 68 retenus à 1 sont à recouper.
- **Doublons tranchés par la règle, pas par une date** : Bedin (Udinese, 2 matchs, puis Cosenza, 20), Brioschi (Bologna puis
  Cosenza), Storari (Napoli puis Messina), Belingheri (Siena retenu plutôt que Como, dates de juillet et août 2002), Superbi
  (Salernitana plutôt que Lecce).
- **33 lignes sans date de naissance retirées du relevé**, toutes à zéro match et absentes de la rosa calcio-seriea.net de leur
  club (jeunes de Messina et Cosenza surtout) ; **Giovanni Lorusso** (Hellas, « né en 1995 ») retiré, ligne fausse de la source.
  **Jonathan Bachini** (Brescia), absent de la page d'effectif comme les saisons d'avant : naissance reprise du relevé 2001-02.
- Prénoms laissés vides pour les mononymes (Adriano, Júnior, Mozart, Mamede, Aílton…).
