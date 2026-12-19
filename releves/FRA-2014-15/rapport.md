# Relevé FRA 2014-15

## Importé

Saison **FRA 2014-15** (Ligue 1 et Ligue 2), relevée par la tâche planifiée du 19/12/2026 sur la branche
`secours/2026-12-19`, avec un script de relevé hors dépôt réécrit pour la nuit (mêmes règles que pour FRA 2010-11 à
2013-14) ; cinquième saison française passée par `releves/`.

**Ligue 1 : 20 clubs retenus**, dans l'ordre du classement final :
PSG, LYO, MON, OM, STE, BOR, MTP, LIL, REN, GUI, NIC, BAS, CAE, NAN, REI, LOR, TOU, ETG, MET, LEN.

**Ligue 2 : 20 clubs retenus**, dans l'ordre du classement final :
TRO, GFC, ANG, DIJ, NCY, BRE, LEH, LAV, AJA, SOC, NIO, CLE, NIM, CRE, TRS, VAN, ACA, ORL, CHA, ARL.

**Écartés** : aucun. Les deux divisions ont vingt clubs, le plateau tombe juste.

**Pénalités** : aucune au classement de la saison. Lens, dont la montée avait été annulée par la justice
administrative le 29 janvier 2015 (décision portée en appel), finit de toute façon dernier ; Nîmes, d'abord rétrogradé
le 17 mars 2015 pour des matchs arrangés la saison d'avant, voit la sanction levée le 20 mai 2015 et remplacée par
des points de pénalité pour la saison suivante (Wikipédia anglaise, « 2014–15 Ligue 1 » et « 2014–15 Ligue 2 ») :
les quarante-six points de Nîmes sont pleins. Arles-Avignon, dernier, est ensuite rétrogradé en CFA par la DNCG.

**Un club neuf au registre du jeu : l'US Orléans** (`ORL`), champion du National 2013-14, de retour en deuxième
division plus de vingt ans après sa relégation administrative de 1991-92. Il joue au **stade de la Source**
(**7 533 places**, infobox de la Wikipédia anglaise, rénové en 2011, 2014 et 2015 ; la Wikipédia française donne 8 200)
en **jaune et rouge**, maillot jaune à parements rouges, la guêpe pour emblème (Wikipédia française, « Union sportive
Orléans Loiret football », section « Historique des couleurs »). Il entre dans `CLUBS_EXTRA`, `BLASONS` (jaune et
rouge, uni) et `MALEDICTIONS` (le mot du club) avant la vérification. Son identifiant Transfermarkt (10868,
« US Orléans ») a été lu sur la page de championnat Ligue 2 (FR2) de Transfermarkt.com, saison_id 2014, et ajouté à
`releves/clubs-tm.json` ; les trente-neuf autres y étaient, et les pages FR1 et FR2 de la saison donnent les mêmes.

**Coups d'envoi** : **8 août 2014 en Ligue 1** (Wikipédia anglaise), **1er août 2014 en Ligue 2** (page de la
première journée de Ligue 2 sur Transfermarkt.com : huit matchs le 1er août, un le 2, un le 4).

**Joueurs** : 1 308 hommes relevés (1 262 identifiants distincts), **760 retenus** (400 en Ligue 1, 360 en Ligue 2), tous
présents au coup d'envoi. Les 80 pages ont été servies : 70 par Transfermarkt.com, 7 par `.de` et une par `.co.uk`
après une vérification humaine de `.com` (un essai par domaine, postes allemands traduits). **Les fiches de joueur
ont toutes répondu par une vérification humaine** : les dates de naissance absentes des pages d'effectif (49 hommes,
listés seulement au temps de jeu) ont été reprises des relevés FRA-2010-11 à FRA-2013-14 quand le même identifiant
Transfermarkt y figurait (37), sinon lues sur **Wikidata** par l'identifiant Transfermarkt (propriété P2446, neuf
hommes, écrit dans leur `remarque`) ou sur la Wikipédia anglaise (Robert Maah, Orléans, 25 février 1985). Deux hommes
sans aucune date de naissance trouvable, ni poste pour l'un, jamais utilisés, sont sortis de la liste : Jacov
Zalevschi (Clermont, « not in squad ») et Yassir Douich (Arles-Avignon, zéro minute).

**Arrivées recoupées à l'historique de transferts** : 461 hommes interrogés (les « Im Team seit » postérieurs à la
saison ou absents, toutes les arrivées dans la saison avec du temps de jeu, les « not in squad » et les 46 doublons),
tous servis. **94 retenus** doivent leur place à ce recoupement, dont **vingt-quatre jeunes** que Transfermarkt date de
leur montée chez les pros alors qu'ils étaient à la réserve ou chez les jeunes de leur club au coup d'envoi :
**Benjamin Pavard** et Adama Traoré (Lille), Cédric Yambéré (Bordeaux), Vincent Koziello et Albert Rafetraniaina
(Nice), Alexander Djiku (Bastia), Yann Bodiger (Toulouse), Marvin Diop (Ajaccio), Jean-Luc Dompé, Moussa Niakhaté et
Lyes Houri (Valenciennes), Dylan Louiserre (Le Havre), **Marcus Thuram** (Sochaux, sept minutes), Gauthier Gallon
(Nîmes) et dix autres. La réserve se reconnaît au nom du club dans l'historique (« Ol. Nîmes B », « LOSC Lille B »,
« AC Arles U19 »), par un mot significatif commun avec un des noms que l'historique donne à l'équipe première ; pour
Bastia, le Sporting et le CA sont tenus séparés, pour Ajaccio l'ACA et le Gazélec, et le Paris SG ne reconnaît que ses
propres équipes (« Paris SG B »).

**Arrivés après le coup d'envoi, donc pas retenus dans leur club d'arrivée** (parmi d'autres) : à Monaco,
Stekelenburg et Wallace ; à Saint-Étienne, Théophile-Catherine (19 août) ; à Bordeaux, Contento, Ilori, Chantôme et
Kiese Thelin ; à Montpellier, Lucas Barrios ; à Lille, Boufal et Frey ; à Nice, **Alassane Pléa** (28 août) et Eduardo ;
à Guingamp, Pied et Yatabaré ; à Bastia, Marange, Danic, Sio et Ongenda ; à Caen, **Emiliano Sala** et Yahia ; à Reims,
N'Gog ; à Metz, **Florent Malouda** et Maïga ; en Ligue 2, Bréchet et Boutaïb (Gazélec), Martins Pereira (Troyes),
Mulumba et Fontaine (Auxerre), Diédhiou et Hunou (Clermont), Piquionne (Créteil), et onze hommes d'Arles-Avignon dont
Mamadou Niang et Zebina. **Lucas Ocampos** est à Monaco au coup d'envoi (prêté à Marseille le 2 février 2015).

**Doublons** (46 hommes listés dans deux clubs) : chacun va au club du coup d'envoi d'après l'historique ; aucun n'est
retenu deux fois.

**Postes** : dix-neuf ailiers passés en `A` dans les douze clubs qui n'avaient pas quatre attaquants présents au coup
d'envoi (N'Jie et Ghezzal à Lyon, Gradel et Hamouma à Saint-Étienne, Rony Lopes et Ryan Mendes à Lille, Ntep à Rennes,
Ngbakoto à Metz…) ; c'est écrit dans la `remarque` de chacun. Les milieux défensifs restent des milieux.

**Pépites** : aucune forcée dans le relevé ; elles le sont à l'assemblage (`releves/outils/ajust-FRA-1415.json`).
Candidates, toutes au club ou chez ses jeunes au coup d'envoi : Allan Saint-Maximin (Saint-Étienne, 530 minutes),
Presnel Kimpembe (réserve du Paris SG, 15 minutes), Nicolas Pépé (réserve d'Angers, 348 minutes), Ismaël Bennacer
(moins de 19 ans d'Arles-Avignon, 422 minutes), Mike Maignan (Paris SG, troisième gardien).

**Noms de saison proposés** : « Le grand chelem parisien », « Lacazette, roi de Gerland », « Le quadruplé de Laurent Blanc ».

## Vérifié

**Vérificateur** : `node releves/verifie-releve.cjs releves/FRA-2014-15` rend
**RELEVÉ VERT : FRA-2014-15, 40 clubs, 760 joueurs retenus.** Une alerte : Orléans n'a pas de saison voisine connue
(jamais joué une saison relevée ou livrée) ; son identité est confirmée par la page de championnat Ligue 2 de
Transfermarkt, qui donne son identifiant, et par le titre de ses pages d'effectif servies.

**Contrôle 1 : champion, promus et relégués**, conformes à la Wikipédia anglaise (« 2014–15 Ligue 1 » et
« 2014–15 Ligue 2 ») : le Paris SG champion (83 points, huit de plus que Lyon), Évian Thonon Gaillard, Metz et Lens
relégués ; Troyes champion de Ligue 2, le Gazélec Ajaccio et Angers promus ; Orléans, Châteauroux et Arles-Avignon
descendent. Tous les clubs ont joué trente-huit matchs, et victoires, nuls, défaites et points se tiennent.

**Contrôle 2 : identité des clubs** : les trente-neuf autres clubs partagent chacun au moins trois hommes avec leur
effectif 2013-14 (relevé FRA-2013-14 ou tables du jeu), contrôle du vérificateur.

**Contrôle 3 : le rapprochement des réserves** : le premier passage ne reconnaissait ni « Ol. Nîmes B » (Nîmes n'avait
plus qu'un gardien présent au coup d'envoi, Gauthier Gallon étant compté arrivé en novembre) ni « Paris SG B »
(Kimpembe) ; le rapprochement se fait désormais par mot significatif commun, et les cinquante-neuf noms de réserve
reconnus ont été relus un par un (aucun « CA Bastia » pris pour le Sporting, aucun Gazélec pour l'ACA).

## Doutes

- **Deux hommes sortis de la liste faute de date de naissance** (Zalevschi, Douich), sans effet sur le plateau.
- **Trente retenus sans prénom** : les mononymes (Maxwell, Marquinhos, David Luiz, Lucas Moura, Fabinho, Mariano,
  Hilton, Rincón…) et des hommes que Transfermarkt nomme en toutes lettres ; le prénom s'écrit à l'assemblage quand le
  nom du jeu prend une initiale.
- **Le script de relevé a été réécrit pour la nuit** sans contre-épreuve sur une saison déjà livrée (les fiches de
  joueur refusées ont pris le temps de la nuit) ; ses règles sont celles des quatre relevés précédents, et les cas
  limites lus à la main (Paris SG, Monaco, Marseille, Lyon, Orléans, Nîmes) sont conformes à l'historique.
- **Fabinho** (Monaco) est retenu par le tri aux minutes ; il garde au jeu la graphie « Fabinho Tavares » (décision de
  l'auteur du 18/12/2026).
