# Relevé FRA 2017-18

## Importé

Saison **FRA 2017-18** (Ligue 1 et Ligue 2). La tâche de nuit du 22/12/2026 s'est arrêtée sur la première page
Transfermarkt, refusée par l'environnement de la tâche ; la saison a été relevée le même jour en séance, avec
l'accord de l'auteur. Script de relevé hors dépôt, réécrit pour la saison, mêmes règles que pour FRA 2010-11 à 2016-17 ;
huitième saison française passée par `releves/`.

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
PSG, MON, LYO, OM, REN, BOR, STE, NIC, NAN, MTP, DIJ, GUI, AMI, ANG, STR, CAE, LIL, TOU, TRO, MET.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
REI, NIM, ACA, LEH, BRE, CLE, LOR, PFC, CHA, SOC, AJA, ORL, VAN, LEN, NIO, GFC, NCY, BGP, QRM, TRS.

**Écartés** : aucun, les deux divisions ont vingt clubs. **Aucune pénalité.** Toulouse, dix-huitième, se maintient en
barrage contre Ajaccio (3-0 et 1-0, Wikipédia anglaise « 2017–18 Ligue 2 »).

**Un club neuf : l'US Quevilly-Rouen Métropole** (`QRM`), vice-champion du National 2016-17, en Ligue 2 pour la première
fois depuis 1972 (Wikipédia française). Stade **Robert-Diochon, 12 018 places** (tableau des stades de « 2017–18 Ligue 2 »),
**jaune et rouge** (infobox : couleurs « Jaune et rouge », cadre `#EA171F`, écriture `#FEF000`). Identifiant Transfermarkt
**7124** lu sur la page de championnat Ligue 2 (FR2) de Transfermarkt.de, saison_id 2017, confirmé par le titre de sa
page d'effectif (« Quevilly - Rouen Métropole »), ajouté à `releves/clubs-tm.json`.

**Coups d'envoi** : **4 août 2017 en Ligue 1**, **28 juillet 2017 en Ligue 2** (Wikipédia française).

**Joueurs** : 1 359 lignes relevées (1 310 identifiants distincts, 49 hommes listés dans deux clubs), **760 retenus**
(400 en Ligue 1, 360 en Ligue 2). Les 80 pages ont été servies par `.de` du premier coup, à une page toutes les dix
secondes, sans une seule vérification humaine. Toutes les dates de naissance sont sur les pages d'effectif, sauf une,
reprise d'un relevé précédent par le même identifiant (Cyril Fogacci, non retenu).

**Arrivées recoupées à l'historique de transferts** : 396 hommes à interroger (arrivée postérieure au coup d'envoi ou
absente, et tous les doublons), lus dans l'ordre du temps de jeu ; **les 396 servis**. Il reste 27 hommes à `arrivee` 1,
tous sans conséquence (aucun n'aurait été retenu au temps de jeu).

**Jeunes rattrapés à la réserve ou chez les jeunes** (l'historique ou la page d'effectif les y met au coup d'envoi) :
treize retenus, dont **Jules Koundé** (Bordeaux), Moussa Sylla (Monaco), Ignatius Ganago (Nice), Samuel Moutoussamy
(Nantes), Kouadio-Yves Dabila (Lille), Modibo Sagnan et William Bianda (Lens).

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** (parmi d'autres) : **Kylian Mbappé** au Paris
SG (prêté le 31 août : il est retenu à **Monaco**, où il a joué le premier match), **Tanguy Ndombélé** à Lyon (31 août),
Jordan Amavi à l'OM (10 août), Rémy Cabella à Saint-Étienne, Gaël Kakuta à Amiens, Max Gradel à Toulouse, Wesley Sneijder
à Nice. **Neymar**, arrivé de Barcelone le 3 août, la veille du coup d'envoi de la Ligue 1, est retenu au Paris SG.

**Doublons** (49 hommes listés dans deux clubs) : chacun va au club du coup d'envoi ; aucun n'est retenu deux fois.

**Postes** : vingt-deux ailiers passés en `A` dans les clubs qui n'avaient pas quatre attaquants présents au coup d'envoi
(Di María au Paris SG, Thauvin, Ocampos et N'Jie à l'OM, Ismaïla Sarr à Rennes, Pépé et Luiz Araújo à Lille, Benrahma à
Châteauroux…), et deux milieux offensifs, Mathias Autret (Brest) et Saifeddine Alami (Paris FC), faute de quatrième
attaquant et d'ailier ; c'est écrit dans la `remarque` de chacun. Un ailier ne passe en `A` que si son club garde cinq
milieux.

**Pépites** : aucune forcée au relevé.

**Nom de saison proposé** : « Le transfert du siècle ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2017-18` ne rend qu'un rouge, le contrôle d'identité du
**Paris FC** (deux noms courts retenus en commun avec la dernière saison connue du club, 2015-16). Ce n'est pas un faux
club : la page d'effectif servie s'intitule « Paris FC - Kader im Detail 17/18 », l'identifiant (10004) est celui de
`clubs-tm.json`, sept hommes de la saison portent le même identifiant Transfermarkt qu'en 2015-16, et **17 des 18 retenus
figurent dans l'article « Saison 2017-2018 du Paris Football Club »** de la Wikipédia française (le dix-huitième, Patrick
Etshimi, n'y est pas nommé). L'effectif a été refait après la descente en National (2016-17), puis le club a été repêché
en Ligue 2 à la place de Bastia. Même jurisprudence que la Reggiana et la Fidelis Andria (ITA). Deux alertes :
Châteauroux et Quevilly-Rouen n'ont pas de saison voisine relevée.

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (modèles « 2017–18 Ligue 1 table » et
« 2017–18 Ligue 2 table ») : le Paris SG champion (29 victoires, 93 points, 108 buts), Monaco et Lyon derrière ; Troyes et
Metz descendent ; Reims champion de Ligue 2 avec 88 points, Nîmes deuxième ; Bourg-Péronnas, Quevilly-Rouen et Tours
descendent. Tous les clubs ont joué trente-huit matchs, victoires, nuls, défaites et points se tiennent.

**Contrôle 2 : identité des clubs** : les trente-sept autres partagent chacun au moins trois hommes avec un effectif
voisin (contrôle du vérificateur).

**Contrôle 3 : les cas limites lus à la main** : Neymar (3 août), Mbappé (31 août), Ndombélé, Amavi, Balotelli (à Nice
depuis 2016), Payet (rentré à l'OM en janvier 2017) sont conformes à l'historique ou à la page d'effectif.

## Doutes

- **Le Paris FC** rougit le contrôle d'identité (voir plus haut) : effectif refait, identité prouvée par trois sources.
- **Dix-neuf retenus sans prénom** : les mononymes (Neymar, Marquinhos, Fabinho, Marcelo, Rafael, Malcom, Dante, Jemerson,
  Jesé, Jorge, Marçal, Rolando, Mexer, Pablo, Hilton, Somália, Cafú, Jordan, Dankler) ; le prénom s'écrit à l'assemblage si
  le nom du jeu prend une initiale.
- **Vingt-sept hommes à `arrivee` 1** (arrivée que ni la page ni l'historique ne tranchent) : aucun n'est retenu.
