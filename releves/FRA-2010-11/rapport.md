# Relevé FRA 2010-11

## Importé

Saison **FRA 2010-11** (Ligue 1 et Ligue 2), relevée par la tâche planifiée du 14/12/2026 sur la branche
`secours/2026-12-14`. C'est la **première saison française relevée avec les outils de `releves/`** : les vingt
saisons françaises d'avant ont été relevées à la main, directement dans le jeu.

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
LIL, OM, LYO, PSG, SOC, REN, BOR, TOU, AJA, STE, LOR, VAN, NCY, MTP, CAE, BRE, NIC, MON, LEN, ARL.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
ETG, ACA, DIJ, LMN, SED, ANG, CLE, BLG, LEH, REI, IST, TRS, NAN, CHA, LAV, TRO, MET, VNS, NIM, GRE.

**Écartés** : aucun. Les deux divisions ont vingt clubs, le plateau tombe juste.

**Club neuf** : **Évian Thonon Gaillard** (`ETG`, Transfermarkt 14171), champion de Ligue 2, absent du registre
du jeu. Il y est entré avec cette saison (`CLUBS_EXTRA`, blason, mot du club), comme Arles-Avignon en 2009-10 :
Parc des Sports d'Annecy, 15 660 places (infobox de la Wikipédia anglaise ; le club y joue de 2010 à 2016 parce
que le stade Joseph-Moynat de Thonon n'est pas aux normes et que l'UEFA a refusé Genève le 8 juin 2010), rose et
blanc depuis 2009 (Wikipédia française, « Couleurs et écussons »).

**Identifiants Transfermarkt** des quarante clubs : lus sur les pages de championnat Ligue 1 (FR1) et Ligue 2
(FR2) de Transfermarkt.com, saison_id 2010, et ajoutés à `releves/clubs-tm.json` (`pays: "FRA"`).

**Joueurs** : 1 292 hommes relevés (1 244 identifiants distincts), **760 retenus** (400 en Ligue 1, 360 en
Ligue 2), tous présents au coup d'envoi (7 août 2010 en Ligue 1, 6 août en Ligue 2).

**Arrivées recoupées à l'historique de transferts** : 253 hommes interrogés (tous les « Im Team seit »
postérieurs à la saison, absents, ou dans la saison avec du temps de jeu, et tous les doublons). 59 retenus
doivent leur place à ce recoupement : Mandanda, Lovren, Guilavogui, Sako, Morel, Mvuemba, Carlos Sánchez…
(au club depuis longtemps, Transfermarkt ne garde que la dernière arrivée), Pejcinovic (à Nice depuis le 16
juillet 2010), et cinq jeunes que Transfermarkt date de leur montée chez les pros alors qu'ils étaient à la
réserve de leur club au coup d'envoi : Haïdara (Nancy), Boly (Auxerre), Moulin et M'Baye Niang (Caen), Djibril
Sidibé (Troyes), Ben Yedder (Toulouse).

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** : Gourcuff (Lyon, 25 août : il est
à Bordeaux au coup d'envoi, 172 minutes, et sort au temps de jeu), Rémy (Marseille, 19 août : retenu à Nice,
180 minutes), Gignac (Marseille, 20 août : 77 minutes à Toulouse, sorti au temps de jeu), Rozehnal (Lille,
prêté le 31 août), Fanni (Marseille en janvier : retenu à Rennes).

**Doublons** (48 hommes listés dans deux clubs) : chacun va au club du coup d'envoi ; quatre se tranchent par
l'historique (D'Ulivo prêté à Ajaccio le 1er août, Tenema N'Diaye prêté à Metz le 1er juillet ; Maazou et
Othon arrivés en cours de saison dans leurs deux clubs, retenus nulle part).

**Postes** : quatorze ailiers ou milieux offensifs passés en `A` dans les clubs qui n'avaient pas quatre attaquants
présents au coup d'envoi (Rennes, Bordeaux, Lorient, Brest, Angers, Clermont, Le Havre, Reims, Istres), écrit dans
la `remarque` de chacun.

**Pépites** : aucune forcée dans le relevé ; les cinq pépites de la saison (Grenier, Kondogbia, Thauvin, Kurzawa,
Veretout) sont forcées à l'assemblage (`releves/outils/ajust-FRA-1011.json`), chacune vérifiée à l'historique.

**Noms de saison proposés** : « Le réveil des Dogues », « Les Dogues au sommet », « Lille, enfin ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2010-11` rend
**RELEVÉ VERT : FRA-2010-11, 40 clubs, 760 joueurs retenus.** (une alerte : Évian n'a pas de saison voisine
connue, son identité n'est pas contrôlée par les hommes partagés ; elle l'est par sa page Transfermarkt.)
Le vérificateur a appris la France le 14/12/2026 (registre `CLUBS` + `CLUBS_D2` + `CLUBS_EXTRA`, tables sans
suffixe `STARS_0910`, vingt clubs par division, l'OM à deux lettres) ; il rend exactement le même verdict
qu'avant sur les trente-cinq relevés anglais et italiens.

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (« 2010–11 Ligue 1 » et
« 2010–11 Ligue 2 ») : Lille champion (76 points), Monaco, Lens et Arles-Avignon relégués ; Évian Thonon
Gaillard champion de Ligue 2, Ajaccio et Dijon promus ; Vannes, Nîmes et Grenoble relégués en National.

**Contrôle 2 : identité des clubs** : les trente-neuf clubs déjà au jeu partagent chacun au moins trois hommes
avec leur effectif 2009-10 (contrôle du vérificateur) ; Évian est confirmé par sa page de championnat.

## Doutes

- **Sept hommes sans recoupement possible** (historique muet ou club de jeunes au nom différent : « Brest B »,
  « Nizza U19 », « Stade Laval B ») : Bova (Brest, 9 minutes), Palun, Malaga et Bahoken (Nice), Lhuissier et
  Sablé (Laval), Kakou (Vannes, à Béziers au coup d'envoi). Aucun n'est retenu.
- **Youssef Mokhtari** (Metz) : Transfermarkt n'a pas sa date de naissance (N/A) ; le 5 mars 1979 vient de la
  Wikipédia anglaise. Il n'est pas retenu.
- **Dix-sept retenus sans prénom** : des mononymes (Nenê, Gervinho, Brandão, Adriano, Cristiano…), comme le
  veut la règle.
- **Yoann Gourcuff** n'est nulle part au plateau : présent à Bordeaux au coup d'envoi, il n'y joue que 172
  minutes avant Lyon. C'est la règle du coup d'envoi, appliquée sans exception.
