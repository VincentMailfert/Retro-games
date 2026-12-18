# Relevé FRA 2013-14

## Importé

Saison **FRA 2013-14** (Ligue 1 et Ligue 2), relevée par la tâche planifiée du 18/12/2026 sur la branche
`secours/2026-12-18`, avec un script de relevé hors dépôt réécrit pour la nuit (mêmes règles que pour FRA 2010-11 à
2012-13) ; quatrième saison française passée par `releves/`.

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
PSG, MON, LIL, STE, LYO, OM, BOR, LOR, TOU, BAS, REI, REN, NAN, ETG, MTP, GUI, NIC, SOC, VAN, ACA.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
MET, LEN, CAE, NCY, NIO, DIJ, BRE, TRS, ANG, TRO, CRE, LEH, ARL, CLE, NIM, AJA, LAV, CHA, IST, CAB.

**Écartés** : aucun. Les deux divisions ont vingt clubs, le plateau tombe juste.

**Pénalités** : aucune. Monaco avait été privé de deux points pour le comportement de ses supporters la saison
d'avant, sanction annulée le 13 août 2013 (Wikipédia anglaise, « 2013–14 Ligue 1 ») : les quatre-vingts points de
Monaco sont pleins.

**Un club neuf au registre du jeu : le CA Bastia** (`CAB`), le Cercle athlétique bastiais, champion de CFA en 2012 et
monté du National en 2013. Son stade d'Erbajolo n'étant pas aux normes de la Ligue 2, il joue au **stade Armand-Cesari**,
celui du Sporting (16 000 places, infobox de la Wikipédia anglaise) ; il joue **en noir**, une couleur réservée aux
arbitres qu'il a obtenu le droit de porter à la fin des années 1970 (Wikipédia française, « Cercle athlétique
bastiais »). Il entre dans `CLUBS_EXTRA`, `BLASONS` (noir et blanc, uni) et `MALEDICTIONS` (le mot du club) avant la
vérification. **Créteil** (`CRE`) était déjà au registre depuis 99/00. Les identifiants Transfermarkt de Créteil (2067,
« US Créteil-Lusitanos ») et du CA Bastia (28559, « CA Bastia (- 2017) ») ont été lus sur la page de championnat Ligue 2
(FR2) de Transfermarkt.com, saison_id 2013, et ajoutés à `releves/clubs-tm.json` ; les trente-huit autres y étaient, et la
page Ligue 1 (FR1) de la saison donne les mêmes.

**Coups d'envoi** (Wikipédia anglaise) : **9 août 2013 en Ligue 1**, **2 août 2013 en Ligue 2**.

**Joueurs** : 1 360 hommes relevés (1 284 identifiants distincts), **760 retenus** (400 en Ligue 1, 360 en Ligue 2), tous
présents au coup d'envoi. Les 80 pages ont été servies : 65 par Transfermarkt.com, 14 par `.de` et une par `.co.uk`
après une vérification humaine de `.com` (un essai par domaine, postes allemands traduits). L'effectif de Guingamp a
été refusé par les trois domaines au premier passage et servi par `.de` au second, quelques minutes plus tard.
Quarante-cinq dates de naissance absentes des pages d'effectif ont été lues sur la fiche Transfermarkt du joueur.

**Arrivées recoupées à l'historique de transferts** : 401 hommes interrogés (les « Im Team seit » postérieurs à la
saison ou absents, toutes les arrivées dans la saison avec du temps de jeu, et les 76 doublons). **106 retenus** doivent
leur place à ce recoupement, dont vingt jeunes que Transfermarkt date de leur montée chez les pros alors qu'ils étaient
à la réserve ou chez les jeunes de leur club au coup d'envoi : **Corentin Tolisso** (Lyon, 1 475 minutes), Rémi Walter
(Nancy), Baptiste Santamaria et Jonathan Gradit (Tours), Marco Ilaimaharitra (Sochaux), Demba Camara (Ajaccio), Brahim Ben
Daoud (Arles-Avignon), Grégoire Lefebvre (Auxerre), Enzo Crivelli (Bordeaux), Lys Mousset (Le Havre), Serhou Guirassy
(Laval) et neuf autres. La réserve se reconnaît au nom du club dans l'historique (« Olymp. Lyon B », « Brest B »,
« Stade Laval B », « Nizza U19 »), au mot entier, en tenant compte de tous les noms que l'historique donne au club ; pour
Bastia, le Sporting et le CA sont tenus séparés.

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** : à Monaco, **Kondogbia** et **Berbatov**
(fin d'été et janvier), Abdennour, Elderson et Sergio Romero ; au Paris SG, **Yohan Cabaye** (janvier) ; à Marseille,
**Florian Thauvin** (2 septembre) et Lemina ; à Saint-Étienne, Trémoulinas, Erdinç et Mollo ; à Rennes, Toivonen,
Grosicki, Kadir et M'Bengue ; à Toulouse, Aguilar, Chantôme et Braithwaite ; à Bastia, Boudebouz et Krasić ; à Évian,
Jesper Hansen (12 août) ; à Montpellier, M'Baye Niang (janvier) ; en Ligue 2, Lecomte (Dijon, 23 août), Falette (Brest,
12 août), Da Silva (Clermont, 21 août), Ngando et Pléa (Auxerre), Givet (Arles-Avignon), Naby Keïta (Istres, 30 août).
**Alphonse Areola** est à Lens, prêté par le Paris SG le 23 juillet ; **Marcel Tisserand** est à Monaco au coup
d'envoi (prêté à Lens le 20 janvier 2014 seulement).

**Doublons** (76 hommes listés dans deux clubs) : chacun va au club du coup d'envoi d'après l'historique ; aucun n'est
retenu deux fois.

**Postes** : quinze ailiers passés en `A` dans les clubs qui n'avaient pas quatre attaquants présents au coup d'envoi
(Kalou à Lille, Hamouma et Gradel à Saint-Étienne, Salibur à Clermont, Ntep et Sammaritano à Auxerre…) ; c'est écrit dans
la `remarque` de chacun. Les milieux défensifs restent des milieux.

**Pépites** : aucune forcée dans le relevé ; elles le sont à l'assemblage (`releves/outils/ajust-FRA-1314.json`).
Candidates vérifiées à l'historique, toutes au club ou chez ses jeunes au coup d'envoi : Kingsley Coman (Paris SG),
Nabil Fekir (Lyon), Thomas Lemar (Caen), Allan Saint-Maximin (Saint-Étienne), Clément Lenglet (réserve de Nancy).

**Noms de saison proposés** : « Falcao sur le Rocher », « Le Rocher remonte en flèche », « Guingamp lève la Coupe ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2013-14` rend
**RELEVÉ VERT : FRA-2013-14, 40 clubs, 760 joueurs retenus.** Deux alertes : Créteil et le CA Bastia n'ont pas de saison
voisine connue (Créteil n'a plus joué une saison relevée ou livrée depuis 2006-07, le CA Bastia n'en a jamais joué) ; leur
identité est confirmée par la page de championnat Ligue 2 de Transfermarkt, qui donne leur identifiant.

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (« 2013–14 Ligue 1 » et
« 2013–14 Ligue 2 ») : le Paris SG champion (89 points), Sochaux, Valenciennes et Ajaccio relégués ; Metz champion de
Ligue 2, Lens et Caen promus ; Istres et le CA Bastia descendent (Châteauroux, dix-huitième, sauvé par les décisions de la
DNCG).

**Contrôle 2 : identité des clubs** : les trente-huit autres clubs partagent chacun au moins trois hommes avec leur
effectif 2012-13 (relevé FRA-2012-13 ou tables du jeu), contrôle du vérificateur.

**Contrôle 3 : non-régression des filtres** : le même script, relancé sur le Paris SG et Nice de 2012-13 (saison_id 2012,
coups d'envoi du 10 août et du 27 juillet 2012), retrouve **exactement** les vingt retenus de chacun des deux clubs du
relevé FRA-2012-13 déjà livré (même identifiants Transfermarkt, mêmes arrivées pour tous les retenus). Seuls quatre jeunes
non retenus de Nice (Hassen, Rougeaux, Gautier Lloris, Constant) restent à `null` faute d'historique servi pendant ce
contrôle, sans effet sur le plateau.

## Doutes

- **Un homme sans recoupement possible**, non retenu : Eliott Sorin (Dijon, dix-huit minutes), que l'historique place
  aux moins de 21 ans d'Helsingborg au coup d'envoi, sans arrivée à Dijon dans la saison.
- **Trente-deux retenus sans prénom** : les mononymes (Maxwell, Alex, Marquinhos, Lucas, Mariano…) et des hommes que
  Transfermarkt nomme en toutes lettres ; le prénom s'écrit à l'assemblage quand le nom du jeu prend une initiale.
- **Florian Thauvin** n'est retenu nulle part : il appartient à Lille au coup d'envoi (sans y figurer à l'effectif de la
  saison) et signe à Marseille le 2 septembre.
- **Fabinho** (Monaco) est retenu par le tri aux minutes, mais « Fabinho » est déjà au jeu pour un autre homme : sur décision
  de l'auteur (18/12/2026), il entre à l'assemblage sous « Fabinho Tavares » (v3.74).
