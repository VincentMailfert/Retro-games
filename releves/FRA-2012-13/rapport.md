# Relevé FRA 2012-13

## Importé

Saison **FRA 2012-13** (Ligue 1 et Ligue 2), relevée par la tâche planifiée du 17/12/2026 sur la branche
`secours/2026-12-17`, avec les outils de relevé de FRA 2010-11 et 2011-12 (troisième saison française passée par
`releves/`).

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
PSG, OM, LYO, NIC, STE, LIL, BOR, LOR, MTP, TOU, VAN, BAS, REN, REI, SOC, ETG, ACA, NCY, TRO, BRE.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
MON, GUI, NAN, CAE, ANG, LEH, DIJ, NIM, AJA, TRS, ARL, LEN, IST, CLE, NIO, CHA, LAV, LMN, SED, GFC.

**Écartés** : aucun. Les deux divisions ont vingt clubs, le plateau tombe juste.

**Pénalités** (Wikipédia anglaise) : Ajaccio −2 points en Ligue 1 (incidents d'un match contre Lyon en 2011-12),
Sedan et le Gazélec Ajaccio −3 points en Ligue 2. Elles sont dans `classementD1` et `classementD2`.

**Aucun club neuf au registre du jeu** : les trois montés du National, **Nîmes** (`NIM`), **Niort** (`NIO`) et le
**Gazélec Ajaccio** (`GFC`), sont dans `CLUBS_EXTRA` et `CLUBS_D2`. Nîmes avait déjà son identifiant Transfermarkt
(1160) ; ceux de Niort (1161, « Chamois Niortais FC ») et du Gazélec (3558, « Gazélec Ajaccio ») ont été lus sur la
page de championnat Ligue 2 (FR2) de Transfermarkt.com, saison_id 2012, et ajoutés à `releves/clubs-tm.json`.
Les trente-sept autres identifiants y étaient ; la page Ligue 1 (FR1) de la saison donne les mêmes.

**Coups d'envoi** (Wikipédia anglaise) : **10 août 2012 en Ligue 1**, **27 juillet 2012 en Ligue 2**.

**Joueurs** : 1 350 hommes relevés (1 298 identifiants distincts), **760 retenus** (400 en Ligue 1, 360 en
Ligue 2), tous présents au coup d'envoi. Les 80 pages ont été servies, 77 par Transfermarkt.com et trois par un
autre domaine après une vérification humaine de `.com` (un essai par domaine, sans insister) : le temps de jeu
d'Évian (`.de`, postes en allemand traduits), celui de Dijon (`.co.uk`) et l'effectif du Gazélec (`.de`). Trente-quatre
dates de naissance absentes des pages d'effectif ont été lues sur la fiche Transfermarkt du joueur.

**Arrivées recoupées à l'historique de transferts** : 453 hommes interrogés (les « Im Team seit » postérieurs à la
saison ou absents, toutes les arrivées dans la saison avec du temps de jeu, et les 52 doublons). **80 retenus**
doivent leur place à ce recoupement, dont vingt jeunes que Transfermarkt date de leur montée chez les pros alors
qu'ils étaient à la réserve ou chez les jeunes de leur club au coup d'envoi : Neal Maupay (Nice, seize ans, 758
minutes), Divock Origi (Lille), Jordan Roussillon (Sochaux), Serge Yago (Toulouse), Olivier Nguette (Valenciennes),
Wesley Cyprien et Alexis Plumain (Lens), Elhadji Ba (Le Havre), Jean-Pierre Nsame (Angers), Corentin Jean (Troyes),
Julien Marié (Dijon) et neuf autres. Le rapprochement de la réserve se fait au mot entier du nom du club (« Olymp.
Lyon B », « RC Lens U19 », « Toulouse B »), comme en 2011-12.

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** : au Paris SG, **Van der Wiel** (31 août),
**Lucas Moura** et **David Beckham** (janvier) ; à Marseille, **Joey Barton** (prêté le 31 août), Lucas Mendes, Romao,
Abdallah ; à Lyon, **Bisevac** et **Malbranque** ; à Bastia, **Landreau** (septembre), Sablé et Faty ; à Rennes,
**Makoun** (24 août) ; à Saint-Étienne, Mollo (janvier) ; en Ligue 2, **Zoumana Touré** (Le Havre, 28 juillet) et
**Tavarès** (Dijon, 30 juillet), arrivés juste après le coup d'envoi du 27 juillet. **Adrien Rabiot**, au Paris SG au
coup d'envoi, est prêté à Toulouse le 31 janvier : il compte au Paris SG, pas à Toulouse.

**Doublons** (52 hommes listés dans deux clubs) : chacun va au club du coup d'envoi d'après l'historique ; aucun
n'est retenu deux fois, et aucun n'était à deux clubs au coup d'envoi.

**Postes** : dix-sept ailiers passés en `A` dans les clubs qui n'avaient pas quatre attaquants présents au coup
d'envoi, et **un milieu offensif** (Adrien Regattin, Toulouse, qui n'avait que deux avant-centres et un ailier) ;
c'est écrit dans la `remarque` de chacun. Les milieux défensifs restent des milieux (Transfermarkt écrit « Defensive
Midfield », que le premier passage de l'outil rangeait par erreur en défense : corrigé avant le vérificateur).

**Pépites** : aucune forcée dans le relevé ; elles le sont à l'assemblage (`releves/outils/ajust-FRA-1213.json`).
Candidates vérifiées à l'historique, toutes au club ou chez ses jeunes au coup d'envoi : Kingsley Coman (Paris SG,
moins de 17 ans), Adrien Rabiot et Alphonse Areola (Paris SG), Anthony Martial (réserve de Lyon), Thomas Lemar
(réserve de Caen).

**Noms de saison proposés** : « Le Paris de Zlatan », « Zlatan règne sur Paris », « Ibra débarque au Parc ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2012-13` rend
**RELEVÉ VERT : FRA-2012-13, 40 clubs, 760 joueurs retenus.** Deux alertes : Niort et le Gazélec Ajaccio n'ont pas
de saison voisine connue (ni l'un ni l'autre n'a joué une saison relevée ou livrée récente) ; leur identité est
confirmée par la page de championnat Ligue 2 de Transfermarkt, qui donne leur identifiant.

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (« 2012–13 Ligue 1 » et
« 2012–13 Ligue 2 ») : le Paris SG champion (83 points), Nancy, Troyes et Brest relégués ; Monaco champion de
Ligue 2, Guingamp et Nantes promus ; Le Mans, Sedan et le Gazélec Ajaccio descendent.

**Contrôle 2 : identité des clubs** : les trente-huit autres clubs partagent chacun au moins trois hommes avec leur
effectif 2011-12 (relevé FRA-2011-12 ou tables du jeu), contrôle du vérificateur.

## Doutes

- **Un homme sans recoupement possible**, non retenu : Sana Zaniou (Toulouse, dix-sept ans, « not in squad »),
  dont l'historique ne nomme pas le club.
- **Trente-quatre retenus sans prénom** : les mononymes (Alex, Maxwell, Nenê, Hilton, Ilan, Jussiê…) et des hommes
  que Transfermarkt nomme déjà en toutes lettres (« Loïc Rémy », « Rod Fanni ») : le prénom s'écrit à l'assemblage
  quand le nom du jeu prend une initiale.
- **Hugo Lloris** est retenu à Lyon (présent au coup d'envoi, 270 minutes) alors qu'il part à Tottenham le 31 août :
  c'est la règle du coup d'envoi, comme Bocanegra à Saint-Étienne en 2011-12.
