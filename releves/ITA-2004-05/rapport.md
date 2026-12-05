# Relevé ITA 2004-05

## Importé

- **Saison** : Serie A et Serie B 2004-05, relevées par la tâche planifiée le 05/12/2026, branche `secours/2026-12-05`.
- **Transfermarkt n'a servi que 43 pages sur 84.** À 01:02 UTC, un essai par domaine sur la page d'effectif de la Roma :
  `.com` 200, `.de` 405, `.co.uk` 405. Un seul passage poli sur `.com` (une requête toutes les huit secondes, **aucune
  relance**) : 43 pages servies, 41 refusées (405, la vérification humaine). La page de championnat Serie B a répondu 405.
  L'historique de transferts (`ceapi`) et FBref n'ont pas été essayés.
- **La saison passe donc au relevé de secours** (décision de l'auteur du 30/11/2026) : **calcio-seriea.net est la source de
  référence pour les 42 clubs** (`source_effectifs`, `csn_clubs`, un numéro `csn` pour 754 des 760 retenus), et les pages
  Transfermarkt servies la complètent (minutes, postes fins, date d'arrivée « Joined »).
  - Effectif **et** temps de jeu : Milan, Inter, Sampdoria, Palermo, Roma, Chievo, Bologna, Atalanta, Empoli, Piacenza,
    Catania, Salernitana, Crotone.
  - Effectif seul (matchs de calcio-seriea.net, `minutes: null`) : Messina, Reggina, Lecce, Cagliari, Ternana, Triestina, Genoa.
  - Temps de jeu seul (naissance du relevé précédent par l'identifiant, sinon de calcio-seriea.net) : Juventus, Udinese,
    Livorno, Fiorentina, Brescia, Treviso, Ascoli, Modena, Cesena (et Venezia, écarté).
  - **Aucune page** : Lazio, Siena, Parma, Torino, Perugia, Hellas Verona, Bari, AlbinoLeffe, Arezzo, Pescara (et Catanzaro,
    écarté). Leurs hommes viennent de calcio-seriea.net ; **169 retenus** retrouvent identifiant et graphie Transfermarkt dans
    les relevés italiens précédents (même date de naissance complète, et le nom **et** le prénom : sans le prénom, les jumeaux
    Antonio et Emanuele Filippini de la Lazio prenaient la même ligne). **35 retenus restent sans identifiant Transfermarkt**
    (ils ont tous leur numéro calcio-seriea.net) ; leur nom est recomposé depuis calcio-seriea.net, et sept sont écrits selon la
    Wikipédia anglaise (Óscar López, Davide Chiumiento, Fábio Simplício, Guilherme do Prado, Ferreira Pinto, Papa Waigo, Joelson).
- **Minutes** : connues pour 422 retenus ; **338 retenus à `minutes: null`**, ordonnés aux matchs joués. Jamais d'estimation.
- **Serie A, vingt clubs**, la première saison à vingt depuis 1987-88 : Juventus, Milan, Inter, Udinese, Sampdoria, Palermo,
  Messina, Roma, Livorno, Reggina, Lecce, Cagliari, Lazio, Siena, Chievo, Fiorentina, Parma, Bologna, Brescia, Atalanta.
  La Juventus de Capello première (86 points, sept devant le Milan), titre retiré en 2006 par le Calciopoli sans être réattribué :
  le classement du terrain est gardé. Parma bat Bologna au barrage de maintien ; Bologna, Brescia et l'Atalanta descendent.
- **Serie B, vingt-deux clubs.** Le Genoa finit premier sur le terrain (76 points) puis la FIGC le place dernier pour le match
  arrangé contre Venezia (« caso Genoa ») : le classement final de la Wikipédia anglaise met donc un club à 76 points sous un
  club à 26, ce que le vérificateur refuse à bon droit. **Le classement retenu est celui du terrain**, comme pour la Juventus en
  Serie A, et les deux derniers sont écartés : **Venezia et Catanzaro** (règle de la consigne pour la Serie B). Avec le
  classement officiel, c'est le Genoa qui serait sorti à la place de Venezia. Pénalités : Modena et Bari un point, Crotone trois.
  **La ligne d'Empoli de la Wikipédia anglaise porte les buts du Genoa (72-44)** : ceux d'Empoli (58-36) viennent de la
  « Classifica finale » de la Wikipédia italienne, et les buts marqués et encaissés de la division retombent d'accord (1 098).
- **Arezzo (4255) et Crotone (4083)** ajoutés à `releves/clubs-tm.json`, lus sur Wikidata (P7223) ; Crotone confirmé par sa page
  Transfermarkt servie, Arezzo à confirmer.
- **760 joueurs retenus** (20 × 20 + 18 × 20), sur 1 535 lignes.
- **Coups d'envoi** (Wikipédia italienne) : **11 septembre 2004 en Serie A**, **10 septembre 2004 en Serie B**.
- **Pépites** : aucune forcée au relevé.
- **Noms proposés** : « Le titre effacé de Turin » (le premier titre de la Serie A à vingt, retiré à la Juventus par le
  Calciopoli et jamais réattribué), « Lucarelli, enfant de Livourne ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2004-05` : **un rouge, expliqué** : **Catania** (un homme en commun avec 2003-04,
  Firmani). C'est l'été où Antonino Pulvirenti rachète le club à Riccardo Gaucci (président de la rosa Wikipédia italienne
  « Calcio Catania 2004-2005 », Gaucci en 2003-04) et où Pietro Lo Monaco refait l'effectif : quinze des dix-huit retenus ont
  une date « Joined » de l'été 2004 sur la page Transfermarkt de Catania (1627, servie), et **dix-sept des dix-huit sont dans
  la rosa calcio-seriea.net de Catania** (2977) ; le dix-huitième, Salvatore Miceli, y est sous une autre date de naissance et
  sa fiche donne Catania avant Catanzaro. Quatre alertes : Arezzo, Cesena, Crotone et Pescara n'ont pas de saison voisine
  relevée.
- **Classements** : Wikipédia anglaise (module Sports table), points recalculés à trois par victoire, pénalités comprises.
- **Le coup d'envoi.** 129 hommes sont listés dans deux clubs (ou trois). **62** se tranchent par la date « Joined » (un seul
  club sans arrivée en cours de saison) ; **64** par leur **fiche calcio-seriea.net** (91 fiches lues), dont l'ordre des clubs
  sur la ligne 04-05 est chronologique (Pazzini Atalanta puis Fiorentina, Bozhinov Lecce puis Fiorentina, Gautieri Atalanta puis Piacenza) ; trois
  n'ont de place nulle part (zéro match ou absents des deux pages). Règles de 2002-03 pour « Joined » : avant le coup d'envoi =
  au club (2) ; pendant la saison = arrivé en cours de route (0), sauf montée des jeunes du club ; absente ou postérieure = 2
  si l'homme était au club dans le relevé ITA-2003-04, sinon 1 (règle « 2A »). « Not in squad during this season » écarte, et un
  homme absent de la page de temps de jeu servie de son club n'y était pas. **529 retenus à 2, 231 à 1**, 125 lignes à 0.
- **Postes** : ceux de Transfermarkt quand l'homme y est (ailiers au milieu), sinon ceux de calcio-seriea.net (P, D, C, A).
  Brescia n'avait que trois attaquants : **Sculli** passe en attaque (A chez calcio-seriea.net, `ruolo=A` dans la rosa
  Wikipédia italienne « Brescia Calcio 2004-2005 »).
- Une ligne de Transfermarkt sans valeur (Gianluca Doveri, Chievo, « né en 1991 », absent de l'effectif) est retirée.

## Doutes

- **Le Genoa gardé, Venezia écarté** : c'est la lecture du classement du terrain. Si l'auteur préfère le classement officiel
  (Genoa dernier), il faut écarter le Genoa à la place de Venezia et refaire l'assemblage.
- **231 retenus à `arrivee` 1** : sans historique de transferts ni page d'effectif pour une moitié des clubs, une arrivée d'hiver
  venue de l'étranger ou de Serie C ne se voit pas (la fiche calcio-seriea.net ne connaît que la Serie A et la Serie B).
- Les 35 noms sans identifiant Transfermarkt sont recomposés depuis calcio-seriea.net, qui écrit sans accents.
