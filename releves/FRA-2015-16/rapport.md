# Relevé FRA 2015-16

## Importé

Saison **FRA 2015-16** (Ligue 1 et Ligue 2), relevée par la tâche planifiée du 20/12/2026 sur la branche
`secours/2026-12-20`, avec un script de relevé hors dépôt réécrit pour la nuit (mêmes règles que pour FRA 2010-11 à
2014-15) ; sixième saison française passée par `releves/`.

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
PSG, LYO, MON, NIC, LIL, STE, CAE, REN, ANG, BAS, BOR, MTP, OM, NAN, LOR, GUI, TOU, REI, GFC, TRO.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
NCY, DIJ, MET, LEH, RST, LEN, CLE, AJA, TRS, BRE, BGP, VAN, LAV, NIM, SOC, NIO, ACA, ETG, CRE, PFC.

**Écartés** : aucun. Les deux divisions ont vingt clubs, le plateau tombe juste.

**Pénalités** : **Nîmes part avec huit points de moins** (sanction des matchs arrangés de 2013-14, prononcée le
20 mai 2015 à la place de la rétrogradation ; Wikipédia anglaise, « 2015–16 Ligue 2 », `startpoints_NIM=-8`) : ses
quarante-trois points sont 3 × 13 + 12 − 8, écrits en `penalite: 8`. Évian Thonon Gaillard, dix-huitième, est ensuite
rétrogradé administrativement en CFA pour raisons financières.

**Deux clubs neufs au registre du jeu** (Red Star y était, en deuxième division de 1996-97 à 1998-99 : il garde ses métadonnées, le stade
Bauer, même si la saison se joue à Beauvais, au stade Pierre-Brisson, Bauer n'étant pas homologué) :
- **le Paris FC** (`PFC`), monté du National au dernier jour (0-0 contre le CA Bastia) : **stade Charléty, 20 000
  places** (tableau des stades de « 2015–16 Ligue 2 », Wikipédia anglaise ; l'infobox du stade donne aujourd'hui
  19 142), **bleu marine et blanc** (couleurs du club de 2002 à 2018, Wikipédia française, « Paris Football Club »,
  section « Couleurs et logos ») ; le club né en 1969 qui a fondé le Paris SG en 1970 avec le Stade Saint-Germain avant
  la séparation de 1972 ;
- **Bourg-Péronnas** (`BGP`, Football Bourg-en-Bresse Péronnas 01), monté du National au dernier jour (1-0 contre
  Boulogne), **première saison en Ligue 2** de son histoire (Wikipédia française) : **stade Marcel-Verchère, 11 400
  places**, le stade du rugby de Bourg (le stade de Péronnas n'est pas homologué ; les premiers matchs à Gueugnon),
  **bleu et blanc** (« Historiquement, la couleur du maillot est le bleu à domicile et blanc à l'extérieur »,
  Wikipédia française, couleur de cadre 006AB8).
Ils entrent dans `CLUBS_EXTRA`, `BLASONS` et `MALEDICTIONS` avant la vérification. Les identifiants Transfermarkt
de Red Star (1154), Bourg-Péronnas (2972) et du Paris FC (10004) ont été lus sur la page de championnat Ligue 2 (FR2) de
Transfermarkt.com, saison_id 2015, et ajoutés à `releves/clubs-tm.json` ; les trente-sept autres y étaient, et les
pages FR1 et FR2 de la saison donnent les mêmes.

**Coups d'envoi** : **7 août 2015 en Ligue 1** (Wikipédia anglaise), **31 juillet 2015 en Ligue 2** (Wikipédia
française : « La saison commence le 31 juillet 2015 », premier but d'Angelo Fulgini à Niort).

**Joueurs** : 1 314 hommes relevés (1 267 identifiants distincts), **760 retenus** (400 en Ligue 1, 360 en Ligue 2), tous
présents au coup d'envoi. Les 80 pages ont été servies : 60 par Transfermarkt.com, 14 par `.de` et 6 par `.co.uk`
après une vérification humaine de `.com` (un essai par domaine ; le temps de jeu de Nice, refusé par les trois au
premier passage, servi par `.de` au second). Les capitaines (une icône dans le lien du nom) échappaient au premier
script ; corrigé avant tout le reste. **Dates de naissance** : quatorze hommes n'apparaissent qu'au temps de jeu (partis
en cours de saison) ; neuf ont leur date dans les relevés FRA-2010-11 à FRA-2014-15 (même identifiant Transfermarkt),
cinq sur **Wikidata** par l'identifiant Transfermarkt (propriété P2446, écrit dans leur `remarque`) : Ivan Cavaleiro,
Hélder Costa, Aly Ndom, Damjan Đoković, Patrick Olsen.

**Arrivées recoupées à l'historique de transferts** : 435 hommes à interroger (les « Im Team seit » postérieurs au coup
d'envoi ou absents, les « not in squad » et les doublons). **L'anti-robot de Transfermarkt a répondu par une
vérification humaine sur les trois domaines à plusieurs reprises** (vers 1 h 18, 1 h 32, 1 h 36 et 1 h 54) : chaque
fois, pause de dix minutes et reprise là où on en était, sans rien contourner, au rythme d'une requête toutes les six
secondes. Les historiques ont été lus **dans l'ordre de ce qui décide des effectifs** (les hommes assez utilisés pour
entrer dans les vingt ou dix-huit, puis le reste) : **242 servis**, dont tous ceux qui pouvaient changer un retenu.
Pour les cinquante arrivées de la saison dont l'historique n'a pas été servi, la page d'effectif dit d'où venait l'homme
(colonne « arrivé de ») : venu d'un autre club, il compte arrivé en cours de saison (Selemani à Niort, Appindangoyé à
Évian, Pellenard et Mohsni au Paris FC…) ; venu de la réserve de son club, il y était au coup d'envoi. Les hommes
restés sans historique ni preuve gardent `arrivee` 1 et ne sont pas retenus (aucun n'avait le temps de jeu pour l'être).
**67 retenus** doivent leur place à ce recoupement, dont **vingt-deux jeunes** que Transfermarkt date de leur montée
chez les pros alors qu'ils étaient à la réserve ou chez les jeunes de leur club au coup d'envoi : **Kylian Mbappé**
(moins de 19 ans de Monaco, 496 minutes), **Ousmane Dembélé** (réserve de Rennes, 2 112 minutes), **Adam Ounas**
(Bordeaux), **Issa Diop** (moins de 19 ans de Toulouse), **Jérôme Onguéné** et Jeando Fuchs (Sochaux), Frank Anguissa
(Marseille), Junior Sambia (Niort), Gautier Larsonneur (Brest : sans lui, un seul gardien), Brahim Konaté (Auxerre)…
Les trente-quatre noms de réserve reconnus ont été relus un par un (« Paris SG B » pour le seul Paris SG, « Paris FC B »
pour le seul Paris FC, « AC Ajaccio B » pour l'ACA).

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** (parmi d'autres) : au Paris SG, Layvin
Kurzawa (à Monaco au coup d'envoi, 27 août) ; à Lyon, Yanga-Mbiwa, **Mathieu Valbuena** (11 août) et Sergi Darder ; à
Monaco, Fábio Coentrão ; à Nice, Ricardo Pereira et Le Bihan ; à Marseille, Isla, Rolando, Cabella, Lucas Silva et
Fletcher ; à Nantes, Sabaly, Cana et Gillet ; à Caen, Rodelin ; en Ligue 2, Pedretti (Nancy, 1er août, le lendemain du
coup d'envoi), Gimbert et Duhamel (Le Havre), Hunou (Clermont), Mounié (Nîmes). **Florian Thauvin** est à Marseille au
coup d'envoi (vendu à Newcastle le 19 août 2015, revenu en prêt le 31 janvier 2016) et **Anthony Martial** à Monaco
(parti à Manchester United le 1er septembre) : tous deux retenus dans leur club du coup d'envoi.

**Doublons** (47 hommes listés dans deux clubs) : chacun va au club du coup d'envoi d'après l'historique ; aucun n'est
retenu deux fois.

**Postes** : vingt-huit ailiers passés en `A` dans les vingt clubs qui n'avaient pas quatre attaquants présents au coup
d'envoi (Ghezzal et Cornet à Lyon, Boufal à Lille, Hamouma et Monnet-Paquet à Saint-Étienne, N'Koudou et Alessandrini à
Marseille, Sliti et Bouazza au Red Star…), et **un milieu offensif, Jason Berthomier** (Bourg-Péronnas), qui n'avait
ni quatrième attaquant ni ailier : c'est écrit dans la `remarque` de chacun.

**Pépites** : aucune forcée dans le relevé ; Mbappé et Dembélé entrent au temps de jeu. Candidats à l'assemblage :
Presnel Kimpembe (Paris SG, 696 minutes), Christopher Nkunku (réserve du Paris SG, 332 minutes).

**Noms de saison proposés** : « Le bouquet final d'Ibra », « Le record d'Ibra », « Ibra signe et s'en va ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2015-16` rend
**RELEVÉ VERT : FRA-2015-16, 40 clubs, 760 joueurs retenus.** Trois alertes : Red Star, Bourg-Péronnas et le Paris FC
n'ont pas de saison voisine relevée ou livrée récente ; leur identité est confirmée par la page de championnat Ligue 2
de Transfermarkt, qui donne leurs identifiants, et par le titre de leurs pages d'effectif servies.

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (« 2015–16 Ligue 1 » et
« 2015–16 Ligue 2 ») : le Paris SG champion (96 points, trente et un de plus que Lyon), Reims, le Gazélec Ajaccio et
Troyes relégués ; Nancy champion de Ligue 2, Dijon et Metz promus ; Évian, Créteil et le Paris FC descendent. Tous les
clubs ont joué trente-huit matchs, et victoires, nuls, défaites et points se tiennent (Nîmes avec sa pénalité).

**Contrôle 2 : identité des clubs** : les trente-sept autres clubs partagent chacun au moins trois hommes avec leur
effectif 2014-15 (relevé FRA-2014-15 ou tables du jeu), contrôle du vérificateur.

**Contrôle 3 : les cas limites lus à la main** : Thauvin (historique : Marseille → Newcastle le 19 août 2015), Martial,
Kurzawa, Valbuena, Darder, Mbappé, Dembélé, Larsonneur, Pape Sané (Bourg-Péronnas : la page d'effectif le dit arrivé de
Caen le 1er février 2016, l'historique le prête à Bourg tout l'été) et Julien Begue (arrivé de Guingamp le 2 janvier
2016) sont conformes à l'historique.

## Doutes

- **Les historiques non servis** (cent quarante-sept hommes peu ou pas utilisés laissés à `arrivee` 1, et cinquante arrivées de la saison lues à
  la colonne « arrivé de ») : l'anti-robot a coupé la lecture plusieurs fois. Aucun n'avait le temps de jeu pour entrer
  dans les retenus ; un jeune de réserve resté sans historique a pu être compté absent à tort, sans effet sur le plateau.
- **Dix-sept retenus sans prénom** : les mononymes (Marquinhos, Maxwell, David Luiz, Lucas Moura, Fabinho, Rafael,
  Wallace…) et des hommes que Transfermarkt nomme en toutes lettres ; le prénom s'écrit à l'assemblage quand le nom du
  jeu prend une initiale.
- **Le script de relevé a été réécrit pour la nuit** ; ses règles sont celles des cinq relevés précédents, et les cas
  limites lus à la main sont conformes à l'historique.
- **Rafael** (Lyon) et **Fabinho** (Monaco) n'ont pas de nom libre : « Fabinho Tavares » (décision de l'auteur du
  18/12/2026) et « Rafael da Silva » à l'assemblage.
