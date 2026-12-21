# Relevé FRA 2016-17

## Importé

Saison **FRA 2016-17** (Ligue 1 et Ligue 2), commencée par la tâche planifiée du 21/12/2026 sur la branche
`secours/2026-12-21`, interrompue vers 2 h (l'environnement de la tâche a refusé de relancer la lecture de
Transfermarkt après les pauses anti-robot), puis reprise le même jour avec l'accord de l'auteur. Script de relevé hors
dépôt, réécrit pour la saison, mêmes règles que pour FRA 2010-11 à 2015-16 ; septième saison française passée par
`releves/`.

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
MON, PSG, NIC, LYO, OM, BOR, NAN, STE, REN, GUI, LIL, ANG, TOU, MET, MTP, DIJ, CAE, LOR, NCY, BAS.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
STR, AMI, TRO, LEN, BRE, NIM, REI, LEH, GFC, NIO, ACA, CLE, SOC, VAN, BGP, TRS, AJA, ORL, RST, LAV.

**Écartés** : aucun. Les deux divisions ont vingt clubs, le plateau tombe juste.

**Pénalités** : **Orléans part avec quatre points de moins** (sanction de la DNCG confirmée le 1er mars 2017 pour
manquement à ses obligations de déclaration financière ; Wikipédia anglaise, « 2016–17 Ligue 2 »,
`adjust_points_ORL=-4`) : ses trente-huit points sont 3 × 11 + 9 − 4, écrits en `penalite: 4`. Orléans, dix-huitième,
se maintient en battant le Paris FC en barrage (Wikipédia française). Bastia, dernier de Ligue 1, est ensuite
rétrogradé administrativement en National.

**Aucun club neuf** : Strasbourg (`STR`, « RC Strasbourg ») et Amiens (`AMI`) sont au registre du jeu depuis les années
90 ; Amiens joue à la Licorne (stade daté de 1999 déjà au registre). L'identifiant Transfermarkt de **Strasbourg (667,
« RC Strasbourg Alsace »)** a été lu sur la page de championnat Ligue 2 (FR2) de Transfermarkt.com, saison_id 2016,
confirmé par le titre de sa page d'effectif servie, et ajouté à `releves/clubs-tm.json` ; les trente-neuf autres y étaient.

**Coups d'envoi** : **12 août 2016 en Ligue 1**, **29 juillet 2016 en Ligue 2** (Wikipédia française : « La saison débute
le 29 juillet 2016 »).

**Joueurs** : 1 375 lignes relevées (1 307 identifiants distincts, 68 hommes listés dans deux clubs), **760 retenus**
(400 en Ligue 1, 360 en Ligue 2). Les 80 pages ont été servies (`.com`, `.de` et `.co.uk`, un essai par domaine,
une requête toutes les six puis douze secondes) ; la vérification humaine a répondu sur les trois domaines cinq fois
pendant les pages, chaque fois suivie d'une pause de dix minutes, rien de contourné. Toutes les dates de naissance sont
sur les pages d'effectif ou dans les relevés FRA-2010-11 à FRA-2015-16 (même identifiant Transfermarkt).

**Arrivées recoupées à l'historique de transferts** : 398 hommes à interroger (« Joined » postérieur au coup d'envoi ou
absent, et les doublons), lus **dans l'ordre du temps de jeu** ; **322 servis** (six pauses de dix minutes sur
vérification humaine), la lecture s'arrêtant sur la limite de durée de la tâche. Les 76 non servis ont tous joué huit
minutes ou moins ; pour eux, la page d'effectif tranche (venu de la réserve ou des jeunes du club : présent ; venu d'un
autre club pendant la saison : arrivé en cours de saison), sinon `arrivee` 1.

**Jeunes rattrapés à la réserve ou chez les jeunes** (l'historique les y met au coup d'envoi) : vingt et un retenus,
dont **Jean-Kévin Duverne** (Lens, 3 694 minutes), **Loïc Goujon** (Auxerre), **Kelvin Amian** et Clément Michelin
(Toulouse), **Sofiane Alakouch** (Nîmes), Erwin Koffi et **Mattéo Guendouzi** (Lorient), **Ibrahima Konaté** (Sochaux),
Arnaud Nordin (Saint-Étienne). Kylian Mbappé est au club depuis janvier 2016 (date de la page d'effectif, antérieure au
coup d'envoi).

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** (parmi d'autres) : au Paris SG, Draxler
(janvier) ; à Nice, **Balotelli**, Belhanda (31 août) et Dante (23 août) ; à Marseille, **Payet** et Evra (janvier),
Sanson (janvier, retenu à Montpellier), Fanni et Vainqueur ; à Lyon, **Depay** (janvier) ; à Saint-Étienne, **Veretout**,
Saivet et Lacroix ; à Bordeaux, Lewczuk et Sankharé ; à Nantes, Stępiński ; à Montpellier, Sessègnon ; en Ligue 2,
**Adama Niane** (Troyes, 22 août, venu de la réserve de Nantes : le meilleur buteur de Ligue 2 n'est pas au plateau),
**Cristian López** (Lens, 31 août), Mangane (Strasbourg), Obraniak (Auxerre). **Bakayoko**, que la page d'effectif date de
2019 (retour de prêt), est à Monaco au coup d'envoi d'après l'historique : retenu.

**Doublons** (68 hommes listés dans deux clubs) : chacun va au club du coup d'envoi ; aucun n'est retenu deux fois.

**Postes** : dix-neuf ailiers passés en `A` dans les clubs qui n'avaient pas quatre attaquants présents au coup d'envoi
(Thauvin à Marseille, Cornet, Ghezzal et Kalulu à Lyon, Saint-Maximin et Danic à Bastia, Bouanga à Tours, Bouazza au
Red Star…), et **un milieu offensif, Zakarie Labidi** (Brest), faute de quatrième attaquant et d'ailier ; c'est écrit
dans la `remarque` de chacun. **Les deux Pierrick Cros du Red Star** sont retenus : le gardien né en 1991 (« P. Cros »,
le gardien de Sochaux au jeu) et le défenseur né en 1992, en nom entier comme en 2015-16.

**Pépites** : aucune forcée.

**Noms de saison proposés** : « Le Monaco de Mbappé », « La Principauté sacrée », « Les gamins de Jardim ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2016-17` rend
**RELEVÉ VERT : FRA-2016-17, 40 clubs, 760 joueurs retenus.** Une alerte : Amiens n'a pas de saison voisine relevée ou
livrée récente ; son identité est confirmée par la page de championnat Ligue 2 de Transfermarkt et par le titre de sa
page d'effectif servie.

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (« 2016–17 Ligue 1 », modèle du
classement, et « 2016–17 Ligue 2 ») : Monaco champion (95 points, 107 buts, huit points devant le Paris SG), Nice
troisième ; Nancy et Bastia relégués, Lorient dix-huitième battu en barrage par Troyes ; Strasbourg champion de Ligue 2,
Amiens deuxième, Troyes troisième ; Red Star et Laval descendent. Tous les clubs ont joué trente-huit matchs, victoires,
nuls, défaites et points se tiennent (Orléans avec sa pénalité).

**Contrôle 2 : identité des clubs** : les trente-neuf autres clubs partagent chacun au moins trois hommes avec un
effectif voisin (relevé FRA-2015-16 ou tables du jeu), contrôle du vérificateur.

**Contrôle 3 : les cas limites lus à la main** : Bakayoko (historique : à Monaco au coup d'envoi), Balotelli, Belhanda,
Dante, Payet, Evra, Depay, Draxler, Niane et Cristian López sont conformes à l'historique.

## Doutes

- **Les historiques non servis** : soixante-seize hommes, tous à huit minutes de jeu ou moins, tranchés par la page
  d'effectif ou laissés à `arrivee` 1 ; aucun ne pouvait entrer dans les retenus au temps de jeu. Deux gardiens à zéro
  minute, retenus pour faire les deux gardiens, viennent de la réserve de leur club d'après la page d'effectif ou
  l'historique : Yehvann Diouf (Troyes, page seule) et Bobby Allain (Red Star).
- **Quinze retenus sans prénom** : les mononymes (Jemerson, Fabinho, Marquinhos, Maxwell, Jesé, Dalbert, Rafael,
  Rolando, Malcom, Mexer, Éder, Somália, Hilton, Cafú, Jordan) ; le prénom s'écrit à l'assemblage si le nom du jeu prend
  une initiale.
- **La lecture a été coupée une fois par l'environnement de la tâche** (vers 2 h) ; elle a repris le même jour avec
  l'accord de l'auteur, aux mêmes règles. Rien n'a été contourné.
