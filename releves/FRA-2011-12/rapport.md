# Relevé FRA 2011-12

## Importé

Saison **FRA 2011-12** (Ligue 1 et Ligue 2), relevée par la tâche planifiée du 16/12/2026 sur la branche
`secours/2026-12-16`, avec les mêmes outils que FRA 2010-11 (deuxième saison française passée par les outils de
`releves/`).

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
MTP, PSG, LIL, LYO, BOR, REN, STE, TOU, ETG, OM, NCY, VAN, NIC, SOC, BRE, ACA, LOR, CAE, DIJ, AJA.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
BAS, REI, TRO, SED, CLE, TRS, GUI, MON, NAN, IST, ANG, LEN, ARL, CHA, LEH, LAV, LMN, MET, BLG, AMI.

**Écartés** : aucun. Les deux divisions ont vingt clubs, le plateau tombe juste.

**Aucun club neuf** : les trois montés du National, **Bastia** (`BAS`), **Guingamp** (`GUI`) et **Amiens** (`AMI`),
sont au registre du jeu depuis la base 95-96. Leurs identifiants Transfermarkt (595, 855 et 1416) ont été lus sur la
page de championnat Ligue 2 (FR2) de Transfermarkt.com, saison_id 2011, et ajoutés à `releves/clubs-tm.json`
(`pays: "FRA"`). Les trente-sept autres y étaient depuis FRA 2010-11 ; la page Ligue 1 (FR1) de la saison donne les
mêmes identifiants.

**Coups d'envoi** (Wikipédia anglaise) : **6 août 2011 en Ligue 1**, **29 juillet 2011 en Ligue 2**.

**Joueurs** : 1 329 hommes relevés (1 269 identifiants distincts), **760 retenus** (400 en Ligue 1, 360 en
Ligue 2), tous présents au coup d'envoi. Les 80 pages (effectif détaillé et temps de jeu des 40 clubs) ont toutes
été servies par Transfermarkt.com du premier coup ; onze dates de naissance absentes des pages d'effectif (des
hommes listés seulement au temps de jeu) ont été lues sur leur fiche Transfermarkt.

**Arrivées recoupées à l'historique de transferts** : 378 hommes interrogés (tous les « Im Team seit » postérieurs à
la saison ou absents, les arrivées dans la saison avec du temps de jeu, les dates de naissance manquantes et les 60
doublons). **76 retenus** doivent leur place à ce recoupement, dont **quinze jeunes que Transfermarkt date de leur
montée chez les pros** alors qu'ils étaient à la réserve de leur club au coup d'envoi : **Lucas Digne** (Lille, monté
en janvier, 1 413 minutes), **Samuel Umtiti** (Lyon, janvier, 1 602 minutes), **Sadio Mané** et Kwame Nsor (Metz),
**Romain Saïss** (Clermont), Joseph Lopy (Sochaux), Cheick Diarra et Abdoulaye Sané (Rennes), Amadou Soukouna
(Toulouse), Stéphane Bahoken (Nice), Florian Pinteaux (Monaco), Jean-Pierre Nsame (Angers), Lalaïna Nomenjanahary
(Lens), Yunis Abdelhamid (Arles-Avignon), Yassin Chadili (Boulogne). La réserve se reconnaît au nom du club dans
l'historique (« LOSC Lille B », « Olymp. Lyon B », « FC Metz B ») ; l'outil a appris cette fois à rapprocher
« LOSC Lille B » de « Lille » et « Boulogne B » de « US Boulogne ».

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** : au Paris SG, **Lugano** (27 août),
**Alex**, **Maxwell** et **Thiago Motta** (janvier) ; à Lille, **Joe Cole** (prêté le 31 août) et Nolan Roux
(janvier) ; à Lyon, Bakary Koné, Dabo et Fofana (fin août) ; à Saint-Étienne, **Lemoine** (10 août) et **Gradel** ; à
Dijon, **Kakuta** ; à Nantes, **Krychowiak** (91 minutes à Bordeaux au coup d'envoi, sorti au temps de jeu, il n'est
nulle part au plateau) ; en Ligue 2, Fomen (Clermont, 1er août) et Louvion (Le Havre, 3 août), arrivés quelques
jours après le coup d'envoi du 29 juillet. **Florian Thauvin**, à la réserve de Grenoble au coup d'envoi, arrive à
Bastia le 10 août : il n'est pas au plateau.

**Doublons** (60 hommes listés dans deux clubs) : chacun va au club du coup d'envoi d'après l'historique ; aucun
n'est retenu deux fois.

**Postes** : dix-huit ailiers passés en `A` dans les clubs qui n'avaient pas quatre attaquants présents au coup
d'envoi (Rennes, Brest, Ajaccio, Lorient, Bastia, Reims, Sedan, Guingamp, Istres, Lens, Arles-Avignon, Le Havre,
Boulogne), écrit dans la `remarque` de chacun. Le Havre et Boulogne n'avaient qu'un attaquant de pointe.

**Pépites** : aucune forcée dans le relevé ; les cinq pépites de la saison (Kanté, Areola, Pléa, Kurzawa, Ntep)
sont forcées à l'assemblage (`releves/outils/ajust-FRA-1112.json`), chacune vérifiée à l'historique.

**Noms de saison proposés** : « La Paillade au paradis », « Girard décroche la lune », « Le titre de la Paillade ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2011-12` rend
**RELEVÉ VERT : FRA-2011-12, 40 clubs, 760 joueurs retenus.** (une alerte : Amiens n'a pas de saison voisine
connue, son dernier passage au jeu est 2008-09 ; son identité est confirmée par la page de championnat Ligue 2 de
Transfermarkt.)

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (« 2011–12 Ligue 1 » et
« 2011–12 Ligue 2 ») : Montpellier champion (82 points), Caen, Dijon et Auxerre relégués ; Bastia champion de
Ligue 2, Reims et Troyes promus ; Metz, Boulogne et Amiens relégués en National.

**Contrôle 2 : identité des clubs** : les trente-neuf autres clubs partagent chacun au moins trois hommes avec leur
effectif 2010-11 (relevé FRA-2010-11 ou tables du jeu), contrôle du vérificateur.

## Doutes

- **Onze hommes sans recoupement possible**, aucun retenu : trois jeunes du Paris SG à zéro minute (També, Baldé,
  Kalifa Coulibaly, à « Paris SG B » que l'outil ne rapproche pas du club), Polomat (« St-Étienne U19 »), Thomasson
  (« Thonon Év. U19 », 44 minutes), Masuaku (« FCVA U19 »), Diacko Fofana (« Nizza U19 », 61 minutes), Phojo
  (Monaco, 80 minutes), Poko (Bordeaux), Yéboah (Dijon), Rivieyran (Auxerre, 288 minutes, premier départ de la
  réserve de Strasbourg).
- **Dix-neuf retenus sans prénom** : des mononymes (Hilton, Nenê, Ceará, Brandão, Jussiê, Ilan…), comme le veut la
  règle.
- **Paulão** (Saint-Étienne, défenseur né en 1982, 870 minutes) n'a aucun nom libre : « Paulão » est déjà un
  avant-centre du vivier européen. Il est remplacé à l'assemblage par Carlos Bocanegra, présent au coup d'envoi.
