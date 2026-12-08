# Relevé ITA 2007-08 (tâche planifiée du 08/12/2026, branche secours/2026-12-08)

**Relevé de secours, sans Transfermarkt** (décision de l'auteur du 30/11/2026). À l'ouverture de la nuit (01:02 UTC), un essai
par domaine sur la page d'effectif de l'Inter : `.com`, `.de` et `.co.uk` répondent 405 (la vérification humaine, page de
2 331 octets). FBref (une page, celle des statistiques de la Serie A 2007-08) répond 403 : **aucune minute**, tous les retenus
sont à `minutes: null` et ordonnés aux matchs joués.

## Importé

- **Serie A, vingt clubs, classement final** : Inter 85, Roma 82, Juventus 72, Fiorentina 66, Milan 64, Sampdoria 60,
  Udinese 57, Napoli 50, Atalanta 48, Genoa 48, Palermo 47, Lazio 46, Siena 44, Cagliari 42, Torino 40, Reggina 40,
  Catania 37, Empoli 36, Parma 34, Livorno 30. Atalanta devant le Genoa et le Torino devant la Reggina à la confrontation
  directe (ordre de la page). La pénalité de trois points de Cagliari a été annulée : aucune pénalité en Serie A.
- **Serie B, vingt-deux clubs, ramenée à vingt** : Spezia (21e, un point de pénalité) et Cesena (22e) écartés. Chievo,
  Bologna et Lecce (barrages) montent.
- **Effectifs** : rosas et présences calcio-seriea.net des 42 clubs (1 368 lignes, 760 retenus : 400 en haut, 360 en bas).
  1 068 lignes retrouvent leur homme dans les relevés italiens précédents par le numéro calcio-seriea.net, 8 par le nom
  entier et la date de naissance (graphie, prénom et identifiant Transfermarkt repris) ; 293 sont nouvelles. **549 retenus
  ont un identifiant Transfermarkt** (repris des relevés précédents), 211 seulement leur numéro `csn`.
- **Le coup d'envoi** (25 août 2007 dans les deux divisions) : 99 hommes listés dans deux clubs, chacun tranché par l'ordre
  des clubs de sa fiche calcio-seriea.net sur la ligne 07-08 (99 fiches lues). Puis **les rosas des 42 pages Wikipédia
  italiennes de saison des clubs** : 53 hommes listés dans un seul club et notés « acquistato durante la sessione
  invernale » passent à `arrivee` 0 (Pato au Milan, Sissoko à la Juventus, Maniche à l'Inter, Bianchi, Dabo, Radu et Rozehnal
  à la Lazio, Storari et Cossu à Cagliari). Les notes « acquistato durante la sessione estiva, a stagione in corso » ne sont
  pas prises comme preuve : la saison de ces clubs commence par la Coupe d'Italie, mi-août, et le mercato d'été ferme le
  31 août ; ces hommes ont pu arriver avant ou après le 25 août, ils restent à `arrivee` 1. **418 retenus à `arrivee` 2**
  (au même club dans le relevé ITA-2006-07), **342 à 1** (règle « 2A »), 153 lignes à 0.
- Graphies des nouveaux étrangers retenus prises sur la Wikipédia anglaise (calcio-seriea.net écrit sans accents) :
  Grygera, Salihamidžić, Inler, Janković, Jarolím, Larrivey, Martínez, Álvarez, Barreto, Hallfreðsson, Tristán, Mariga,
  Feczesin, Vass, Handanović, Bognár, Kenesei ; noms d'usage **Juan**, **Cicinho**, **Tiago**, **Danilo** et **Pelé**.
- Noms proposés : « Ibrahimović surgit au Tardini » (retenu), « Le triplé de l'Inter », « Le Tardini sous l'orage ».

## Vérifié

- `node releves/verifie-releve.cjs releves/ITA-2007-08` : **2 défauts : relevé NON conforme**, expliqués ci-dessous
  (Cagliari à trois attaquants, identité d'Avellino) ; tout le reste vert (classements, quotas 20/18, 760 retenus, aucun
  identifiant en double). Alertes : Pisa, Grosseto et Ravenna sans saison voisine connue.
- Champion, promus et relégués conformes à la Wikipédia anglaise (Inter champion ; Empoli, Parma et Livorno relégués ;
  Chievo, Bologna et Lecce promus).

## Doutes

- **Cagliari n'a que trois attaquants au coup d'envoi** (Acquafresca, Larrivey, Matri) : Jeda et Cossu sont arrivés en
  janvier (rosa Wikipédia italienne), Ragatzu n'est pas dans la rosa calcio-seriea.net, et aucun milieu n'est noté
  attaquant par une source. Comme la Pistoiese de 1999-00, le club reste à trois attaquants, le vérificateur rouge sur ce
  seul minimum.
- **Avellino** : en Serie C1 en 2006-07, l'effectif est refait ; aucun retenu en commun avec 2005-06 (deux hommes de la rosa,
  De Marco et Ragosta, y étaient déjà). Le club est bien le sien (numéro 3041 de calcio-seriea.net, Pellicori, Kenesei,
  Di Cecco). Le vérificateur rougit donc sur lui, comme sur le Genoa l'an dernier.
- **Ballotta** (Lazio, né le 3 avril 1964, vingt-neuf matchs) a quarante-trois ans au coup d'envoi : le vérificateur refuse
  toute ligne au-delà de quarante et un ans. Il est retiré du relevé, comme en 2006-07 ; Muslera et Berni gardent la Lazio.
- **Pato** (Milan) a signé en août 2007 mais n'a pu jouer qu'à partir de janvier, à dix-huit ans ; la rosa Wikipédia italienne
  le range dans le mercato d'hiver : il n'est pas retenu.
- Pisa, Grosseto et Ravenna : aucune saison voisine connue, identité non contrôlée par le vérificateur (numéros 3054, 3048
  et 3055 de calcio-seriea.net).
- 34 retenus sans prénom (noms d'usage et graphies reprises sans prénom).
- Les arrivées d'été ne sont pas recoupées (aucun historique de transferts).
