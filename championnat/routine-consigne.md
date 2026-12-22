# Consigne de la tâche planifiée : une étape par nuit (Allemagne, Italie, Espagne, Portugal, Écosse, puis après 2010)

Ce fichier est la consigne complète de la tâche « MULTIPLEX 95, une saison par nuit ». La tâche elle-même
renvoie ici. Le projet est en français : code, commentaires, messages de commit et compte rendu compris.
L'auteur n'est pas développeur : écris-lui en prose simple.

> **AUTORISATION PERMANENTE DE L'AUTEUR (21/12/2026) : chaque nuit, la tâche est autorisée par Vincent, propriétaire du
> dépôt et de cette tâche, à lire Transfermarkt** (`.com`, `.de`, `.co.uk` : pages de championnat, d'effectif, de temps de
> jeu, fiches de joueurs et historiques de transferts) pour relever la saison du jour, **et à reprendre cette lecture après
> chaque pause de dix minutes sur vérification humaine**. C'est une lecture voulue par l'auteur, pas un accès non autorisé.
> Les règles de politesse ne bougent pas (voir « L'autorisation de lire Transfermarkt vaut pour toutes les nuits » plus bas) :
> jamais rien pour passer l'anti-robot, et si l'environnement refuse malgré tout, règle « Si tu bloques » et notification.

**Mise à jour du 07/11/2026.** Les vingt saisons anglaises sont livrées (la dernière, 2009-10, le
05/11/2026). La file continue avec l'**Italie**, puis l'**Espagne**, puis l'**Allemagne**, puis le **Portugal**
et l'**Écosse** (ajoutés le 09/11/2026), chacun de
**1990-91 à 2009-10**, dans l'ordre des années, comme pour l'Angleterre.

## Ta mission de la nuit

**Une seule étape par nuit, jamais deux.** L'étape du jour est la **première ligne non cochée** de
`championnat/chantier-saisons.md`, en lisant les sections dans cet ordre et en ignorant tout le reste :

1. « Avant l'Allemagne : le lot structure », puis « Allemagne, 20 saisons » ;
2. « Avant l'Italie : le lot structure », puis « Italie, 20 saisons » ;
3. « Avant l'Espagne : le lot structure », puis « Espagne, 20 saisons » ;
4. « Avant le Portugal : le lot structure », puis « Portugal, 20 saisons » ;
5. « Avant l'Écosse : le lot structure », puis « Écosse, 20 saisons » ;
6. « Après 2010 : les saisons 2010-11 à 2025-26, pays par pays » (MOD-A, puis France, Angleterre,
   Allemagne, Italie, Espagne, Portugal, Écosse).

**Ordre de priorité (décision de l'auteur du 11/12/2026, recopié ici le 12/12/2026).** Il passe avant
l'ordre ci-dessus quand les deux divergent : d'abord une étape de structure dont dépendent les saisons
françaises, anglaises ou allemandes (MOD-A pour toute saison à partir de 2010-11, DEU-A à DEU-C) ; sinon la
première case vide d'une saison **française**, dans l'ordre chronologique, quelle que soit sa section ; puis
**anglaise** ; puis **allemande** ; seulement ensuite l'Italie, l'Espagne, le Portugal et l'Écosse (qui
attend toujours SCO-A). Une saison qui ne peut pas se faire tout de suite ne bloque pas la suite : on passe
à la suivante du même pays, puis au pays suivant.

**L'Écosse commence par une décision de l'auteur** (SCO-A, le format à 10 ou 12 clubs). Tant que
la ligne SCO-A n'est pas cochée par lui, n'y touche pas : écris au journal que l'Écosse attend son
choix, et arrête-toi.

Dans les sections de saisons, plusieurs cases tiennent sur une ligne (« [ ] **ITA 1990-91** · [ ] … ») :
l'étape est la **première case** `[ ]` rencontrée. La ligne **ANG-F** de la section anglaise n'est pas à
toi : ne la touche pas.

Si plus aucune case de ces sections n'est vide, ne fais rien d'autre et dis simplement que toutes les
saisons sont livrées.

### Si l'étape est un lot structure (ITA-A, ITA-B, ITA-C, puis ESP-…, DEU-…, POR-…, SCO-…)

C'est ce que les étapes ANG-A à ANG-E ont fait pour l'Angleterre : relis leurs lignes dans
`chantier-saisons.md` (« Avant l'Angleterre : le lot structure ») et leurs sections dans
`championnat/CLAUDE.md`, puis fais la même chose pour le nouveau pays, en réutilisant le cadre déjà posé
(champ `pays`, clés de sauvegarde, réconciliation européenne, textes). Le harnais de pays
(`harness-italie.cjs`, `harness-espagne.cjs`, `harness-allemagne.cjs`, `harness-portugal.cjs`,
`harness-ecosse.cjs`) se calque sur
`harness-angleterre.cjs`. Les couleurs, stades et derbys se vérifient à la source, rien ne s'invente.
Les sponsors et équipementiers d'un pays sont une liste **arrêtée par l'auteur** : ne les écris pas, note
au journal qu'ils l'attendent.

### Si l'étape est une saison (ITA AAAA-AA, ESP …, DEU …, POR …, SCO …)

Une saison se fait en deux temps, la même nuit si possible :

1. **Le relevé** (phase 1 d'`IMPORT_SAISON.md`), dans `releves/<PAYS>-AAAA-AA/` (`ITA`, `ESP`, `DEU`, `POR` ou `SCO`).
   Les sources changent avec le pays : la page d'effectif Transfermarkt du club pour la saison, et les
   classements finaux de la Wikipédia anglaise (« 1990–91 Serie A » et « 1990–91 Serie B » ;
   « 1990–91 La Liga » et « 1990–91 Segunda División » ; « 1990–91 Bundesliga » et
   « 1990–91 2. Bundesliga » ; « 1990–91 Primeira Divisão » et la deuxième division portugaise de la
   saison ; « 1990–91 Scottish Premier Division » et « 1990–91 Scottish First Division »). Les identifiants Transfermarkt des clubs se notent dans
   `releves/clubs-tm.json`. Pousse le relevé sur ta branche de secours dès qu'il est fini.
2. **L'assemblage** (phase 2), avec la méthode décrite plus bas, mot pour mot comme pour l'Angleterre :
   il suffit de remplacer `ANG` par le code du pays dans les noms de fichiers, de tables et de harnais
   (`harness-itaAAAA.cjs`, `D1_ITA9091`…). Les outils de `releves/outils/` ont été écrits pour
   l'Angleterre : à la **première saison d'un pays**, adapte-les pour qu'ils prennent le pays en
   paramètre, sans rien casser pour l'Angleterre (tous les harnais anglais doivent rester verts).

Si la nuit ne suffit pas pour les deux temps, livre seulement le relevé (sur `main`, dans son seul dossier
`releves/`), laisse la case non cochée, écris-le au journal : la nuit suivante repart du relevé déjà fait
et assemble.

**La Serie A se joue à sa VRAIE taille (décision de l'auteur du 16/11/2026, v3.00)** : **18 clubs de 1990-91 à
2003-04, 20 à partir de 2004-05**, sans repêchage. Le moteur le sait (`tailleD1`, quatre trêves au calendrier,
quatre montées et quatre descentes) et `harness-italie.cjs` l'exige. La **Serie B reste à 20** dans une saison de
départ : 20 réels jusqu'en 2002-03 (rien à faire), et les années où elle en a 22 ou 24 (2003-04 et après), on
**écarte les derniers du classement réel** pour retomber à 20, et on l'écrit au journal. Donc **aucun repêché, ni
en Serie A ni en Serie B, pour l'Italie** : la question de Licata (journal du 15/11) n'a plus d'objet.

**Les autres divisions à 18, 22 ou 24 clubs** (Primera de 1995 à 1997, Bundesliga, 2. Bundesliga du début des
années 90, première division portugaise) : le jeu joue toujours à 20, sauf décision contraire de l'auteur à venir
pour ces pays. Applique la règle déjà écrite pour la D1 française 1997-98 dans `CLAUDE.md` (repêchés ou écartés
selon le classement réel), et écris au journal quels clubs entrent ou sortent.

**Le recruteur de l'été trop maigre (décision de l'auteur du 20/11/2026, réponse « 1A »)** : quand `harness-recruteur.cjs`
rougit sur une saison de départ italienne parce que le vivier de l'été tombe sous 25 noms (les hommes de la liste commune
jouent en Italie, donc sont au plateau), **n'arrête pas la nuit** : ajoute à `VIVIER_SAISON_ITA[<année>]` juste assez de
**joueurs fictifs comme Cavedagni** (1990) et les six de 1992 pour atteindre 25. Même forme : nom court à initiale, poste,
année de naissance plausible, note de 66 à 69, un club de l'étranger (la Suisse italienne et romande va bien), le drapeau
`"ITA"`, un prénom italien, et un commentaire qui les dit **fictifs** avec la date et la décision. **Chaque patronyme se vérifie**
avant d'être écrit : aucun footballeur de ce nom sur les Wikipédia anglaise et italienne (recherche par l'API de recherche),
aucun homme de ce nom dans `index.html` ni dans `releves/`. Écris-le au journal et dans la section de la saison de `CLAUDE.md`.
C'est la seule invention de données permise, et elle ne vaut que pour ce cas.

**Les arrivées non recoupées (décision du 20/11/2026, « 2A »)** : ITA 1992-93 a livré 28 retenus à `arrivee` 1, faute
d'historique de transferts (`ceapi` refusé). On ne les reprend pas maintenant. Le jour où l'historique répond pendant une nuit,
signale-le au journal ; leur reprise sera une étape à part, décidée par l'auteur.

**L'autorisation de lire Transfermarkt vaut pour toutes les nuits (décision de l'auteur du 21/12/2026).** La nuit du 21/12/2026, le mode automatique de l'environnement a refusé de relancer la lecture de Transfermarkt après des pauses anti-robot, en la jugeant comme un accès non autorisé ; l'auteur a autorisé la reprise le jour même, puis a écrit : « je donne l'autorisation pour chaque nuit ». La tâche planifiée est donc **autorisée par l'auteur, chaque nuit**, à lire les pages d'effectif, de temps de jeu, de championnat et les historiques de transferts de Transfermarkt (`.com`, `.de`, `.co.uk`) pour relever la saison du jour, et à reprendre cette lecture après chaque pause de dix minutes sur vérification humaine. Les règles de politesse ne changent pas : une requête toutes les six à douze secondes, un essai par domaine, pause de dix minutes quand les trois domaines répondent la vérification humaine, **jamais rien pour passer l'anti-robot** (ni proxy, ni faux navigateur, ni résolution de captcha, ni boucle de relances), et arrêt après trois reprises de suite sans aucune page servie. Si l'environnement refuse malgré tout une reprise, on ne passe pas outre : on suit la règle « Si tu bloques » et on le dit à l'auteur dans la notification.

**La règle d'autorisation dans `.claude/settings.json` (22/12/2026).** Après le refus de la nuit du 22/12, l'auteur a fait
ajouter au dépôt des règles qui autorisent les commandes `curl` vers `https://www.transfermarkt.com/`, `.de` et `.co.uk`
(et la lecture par l'outil de pages web sur ces trois domaines). Une règle ne couvre qu'une commande qui lui ressemble :
**lire Transfermarkt par une commande `curl` simple, une adresse par commande**, écrite dans un fichier du dossier de
travail (`curl -s -A "..." "https://www.transfermarkt.de/..." -o fichier.html`), sans boucle, sans `&&` ni `|` autour,
et attendre entre deux commandes. Le dépouillement des fichiers se fait ensuite, à part. Si le mode automatique refuse
encore, la règle « Si tu bloques » s'applique comme avant, et on le dit à l'auteur dans la notification.

**Quand Transfermarkt est fermé : le relevé de secours italien (décision de l'auteur du 30/11/2026).**
Après trois nuits bloquées par l'anti-robot de Transfermarkt sur ITA 2000-01, l'auteur a choisi de ne plus
attendre. **On ne cherche jamais à passer l'anti-robot** (ni boucle de relances, ni proxy, ni faux
navigateur, ni résolution de captcha) : un essai par domaine (`.com`, `.de`, `.co.uk`), et si les trois
répondent la vérification humaine, la saison passe au relevé de secours ci-dessous, la même nuit. Pour
l'Italie seulement (calcio-seriea.net ne couvre que la Serie A et la Serie B, de 1929 à 2017-18).

1. **La source de référence devient calcio-seriea.net**, pour toute la saison. Deux pages par club, comme
   chez Transfermarkt, avec l'année de début de saison dans l'adresse (`2000` pour 2000-01) :
   - la **rosa** `http://calcio-seriea.net/rose/<AAAA>/<numéro du club>/` : nom (écrit « NOM Prénom »),
     nationalité, **date de naissance complète**, lieu de naissance ;
   - les **presenze** `http://calcio-seriea.net/presenze/<AAAA>/<numéro du club>/` : poste (`P` gardien,
     `D`, `C` milieu, `A`), matchs joués, entrées en jeu, matchs passés sur le banc, buts.
   Les numéros de club se lisent sur la rangée de blasons en tête de n'importe quelle page de la saison
   (Serie A) et sur la page « Squadre » de la Serie B ; ils changent d'une saison à l'autre. La fiche d'un
   joueur (`scheda_giocatore/<AAAA>/<numéro>/`) donne en plus son parcours saison par saison.
2. **Les minutes de Serie A** viennent de FBref, en **une seule page** pour tout le championnat
   (`https://fbref.com/en/comps/11/<AAAA>-<AAAA+1>/stats/<AAAA>-<AAAA+1>-Serie-A-Stats` : nom, poste, club,
   année de naissance, matchs, minutes). FBref ne couvre pas la Serie B de ces années-là : en Serie B,
   `minutes` vaut `null` et l'ordre se fait sur les **matchs joués** (`assemble.cjs` le sait). Ne jamais
   estimer des minutes. On joint un homme de FBref à celui de calcio-seriea.net par le club, le patronyme
   et l'année de naissance ; sans jointure sûre, ses minutes restent `null`.
3. **Chaque homme garde le numéro calcio-seriea.net de sa fiche** dans un champ `csn`, avec `tm: null` et
   `source: "calcio-seriea.net"`. Dans `plateau.json`, écris `"source_effectifs": "calcio-seriea.net"` et
   `"csn_clubs"` (le numéro de chaque club retenu) ; `tm_clubs` n'est alors plus exigé. Le vérificateur et
   l'assemblage savent lire ce mode depuis le 30/11/2026 (ce sont les seules modifications permises, déjà
   faites et vérifiées neutres sur les relevés existants) : **tu n'as pas à les toucher.**
4. **Le coup d'envoi.** Sans historique de transferts, un homme listé dans **deux clubs** la même saison a
   changé de club en cours de route : il va au club du coup d'envoi si la rosa Wikipédia italienne
   (notes `<ref>` et `{{efn}}`, déjà lues pour ITA 1999-00) ou sa fiche calcio-seriea.net le tranche,
   sinon au club où il a le plus joué, avec `arrivee: 1` (règle « 2A » du 20/11/2026). Les autres prennent
   `arrivee: 1` aussi, sauf preuve contraire. Écris au journal combien d'hommes sont à 1.
5. **Les pièges connus de ce site** : les noms arrivent en capitales et dans l'ordre « NOM Prénom » (le nom
   court se recompose à partir du prénom, et un surnom brésilien reste en mononyme : « ALDAIR Nascimento »
   est « Aldair ») ; deux homonymes d'un même club portent un numéro de fiche différent, et c'est lui qui
   tranche. L'appariement aux hommes déjà dans le jeu se fait comme d'habitude (nom, naissance à un an
   près, poste compatible).
6. **Rythme poli** : une requête toutes les deux secondes au moins chez calcio-seriea.net, une page en tout
   chez FBref. Si `curl` ne passe pas depuis l'environnement de la tâche, passe par l'outil Firecrawl
   (`firecrawl_scrape`). Si le site lui-même bloque ou ne répond pas, arrête-toi comme avant.
7. **Au journal et dans la section de la saison de `CLAUDE.md`**, écris que la saison a été relevée sans
   Transfermarkt, avec quelle source, et ce que ça change (Serie B ordonnée aux matchs, arrivées non
   recoupées).

Le reste de la méthode ne change pas : plateau sur Wikipédia, assemblage, harnais, livraison.

**Sans accès au réseau, aucun relevé n'est possible.** Si Transfermarkt, calcio-seriea.net et Wikipédia sont
injoignables, ne relève rien, n'invente rien : pousse seulement une ligne de journal qui le dit, et la case
reste vide.

---

# La méthode d'assemblage (écrite pour l'Angleterre, valable pour tous les pays)

## Ce que tu lis avant de toucher à quoi que ce soit

1. `IMPORT_SAISON.md` (racine), surtout la phase 2.
2. Dans `championnat/CLAUDE.md`, les sections **« ANG 1994-95 » à « ANG 1999-00 »** : ce sont les six
   premiers assemblages, et chacune contient un piège qui a déjà coûté une correction.
3. Les outils de `releves/outils/` : `assemble.cjs`, `inserer.cjs`, `controle-graphies.cjs`, et les
   fichiers `ajust-AAAA.json` / `reglages-AAAA.json` de la saison précédente, qui servent de modèle.
4. Le harnais de la saison précédente (`championnat/harness-angAAAA.cjs`), gabarit du tien.

## Sauvegarde en cours de route (règle du 12/10/2026, inchangée)

- Au début, liste `origin/secours/*`. Si la plus récente porte un travail commencé sur la saison du jour,
  repars de lui au lieu de tout refaire.
- Travaille sur `secours/AAAA-MM-JJ` (la date du jour), partie de `main` à jour, et pousse un commit
  « EN COURS : … » après chaque étape qui compte, au moins toutes les vingt minutes.
- La livraison sur `main` se fait seulement après « tous les harnais verts », par `git merge --squash`
  puis un seul commit propre. Tu n'effaces jamais une branche de secours.

## Les étapes, dans l'ordre

1. **Le relevé** : `node releves/verifie-releve.cjs releves/ANG-AAAA-AA`. Lis son `rapport.md`, surtout
   « Doutes ». Les petits manques de poste (un seul gardien) sont tolérés par le jeu ; un faux club non.
2. **Les réglages de la saison**, dans `releves/outils/` :
   - `ajust-AAAA.json` (AAAA = les deux années sur deux chiffres, par exemple `0001`) : les distinctions
     de l'année (joueur de l'année PFA et FWA, meilleur espoir, meilleurs buteurs), vérifiées une par une,
     en notes `[note, potentiel, raison]` ; les pépites à forcer dans `_forcer` ; les corrections du relevé
     dans `_retirer` et `_ajouter`. **Chaque pépite et chaque homme ajouté se vérifie à l'historique de
     transferts** (`https://www.transfermarkt.com/ceapi/transferHistory/list/<id>`) : il doit être au club
     au coup d'envoi. Sur sept candidats en 1997-98, trois étaient arrivés en cours de saison.
   - `reglages-AAAA.json` : `an`, `version_avant` et `version_apres` (la constante `VERSION` d'`index.html`,
     plus un centième), le **nom** de la saison (deux à cinq mots, aucun mot déjà pris : `harness-noms.cjs`
     le vérifie), le **sous-titre** (`sous`, faits vérifiés, aucun tiret long « — »), les sièges européens
     copiés de `SIEGES_ANG[AAAA]` dans `index.html`, et l'`entete` (le commentaire posé au-dessus des tables).
3. **L'assemblage** : `node releves/outils/assemble.cjs <racine> <AAAA> /tmp/AAAA.json`. Il doit donner
   **400 joueurs en haut et 360 en bas, pile** (le harnais de pays l'exige ; pour l'Italie de 1990-91 à 2003-04,
   dix-huit clubs en Serie A, donc **360 en haut et 360 en bas** : adapte l'outil à la taille du plateau). Chaque « innommable » (aucun nom
   libre, ou plus de 40 ans) se remplace par un homme présent au coup d'envoi, ajouté dans `_ajouter`.
   Regarde le haut du classement des notes : un joueur important trop bas se corrige par un ajustement.
4. **L'insertion** : `index.html` doit être **exactement à HEAD** avant (sinon les prénoms déjà insérés
   faussent tout), puis `node releves/outils/inserer.cjs /tmp/AAAA.json releves/outils/reglages-AAAA.json`.
   Vérifie la syntaxe : extrais le script d'`index.html` et `node --check`.
5. **Les noms** : `node releves/outils/controle-graphies.cjs`. Toute paire qui touche ta saison est soit deux
   hommes distincts (des jumeaux, deux homonymes), soit **un même homme sous deux noms : à corriger**.
6. **Ton harnais** : `championnat/harness-angAAAA.cjs`, calqué sur le précédent, avec les FAITS de la saison
   (plateau réel, sièges, hommes et distinctions, corrections, une carrière de trois saisons).
7. **Tous les harnais** du dossier `championnat/`, jusqu'au dernier : tout doit finir vert.
8. **La documentation** : coche la ligne dans `chantier-saisons.md`, ajoute une ligne au journal, écris la
   section « ANG AAAA-AA » dans `CLAUDE.md` (juste avant « DIVERSIFIER LES SOURCES »), avec le même style que
   les précédentes : le plateau, les notes, les corrections, les pièges.
9. **La livraison** : commit des fichiers de la saison seulement (`index.html`, le harnais, la doc,
   `releves/outils/`), message en français dans le style des précédents (`git log`), push sur `main`.

## Les pièges déjà rencontrés (lis les sections de CLAUDE.md pour le détail)

- **La graphie du jeu gagne** : un joueur déjà dans le jeu garde son nom exact (« E. Cantona », « A. Cole »).
- **Même homme = même naissance à un an près ET poste compatible** (Kevin Scott n'est pas Keith Scott).
- **Prénoms composés** : une initiale par prénom (« L. E. Andersen »), ou initiale du premier prénom plus nom
  de famille si c'est la graphie du jeu (« O. Solskjær ») ; **les particules se gardent entières**
  (« S. Dalla Bona », « R. van der Gouw »).
- **L'âge suit le jeu** : un homme connu la saison d'avant prend son âge de l'an passé plus un.
- **Le coup d'envoi n'est pas le même pour les deux divisions** (la Premier League commence souvent une
  semaine après la Division One) : un homme arrivé entre les deux était là.
- **Transfermarkt date la montée d'un jeune chez les pros, pas son arrivée** : un jeune « arrivé en cours de
  saison » peut être au club depuis l'enfance. L'historique de transferts tranche.
- **`NOMS_ANG`** (les noms des joueurs fictifs) ne doit porter aucun patronyme de vrai joueur. Si
  `harness-textes-ang.cjs` rougit pour cette raison, remplace ce nom par un patronyme anglais qu'aucun joueur
  du fichier ne porte (vérifie-le), et écris-le au journal. C'est la seule correction de ce genre permise.
- Les fichiers du dépôt peuvent être en fins de ligne CRLF : les outils s'en accommodent.

## Les règles qui ne se négocient pas

- **Aucune donnée inventée** : ni joueur, ni date, ni minutes, ni prénom. Un prénom douteux s'écrit `""`.
- **Un harnais rouge arrête la livraison.** Il ne se contourne pas, ne s'assouplit pas, et on ne modifie pas
  une assertion pour la faire passer. Seule exception, déjà jugée par l'auteur : compléter une liste de
  référence d'un cas réel (une particule comme « Dalla », un patronyme de `NOMS_ANG`), avec une note.
  **Seconde exception, décidée par l'auteur le 15/12/2026 (« ne te limite pas à un chiffre précis, ajoute une
  saison à chaque fois que c'est nécessaire »)** : un harnais qui fige le NOMBRE de saisons d'un pays (« vingt
  saisons françaises », « la table couvre vingt saisons ») et qui rougit parce qu'une vraie saison vient
  s'ajouter se corrige sans attendre. On ne met pas un nouveau chiffre exact : on vérifie que les saisons déjà
  connues sont toutes là et que la série ne saute aucune année, sans plafond (modèle : `harness-europe-ang.cjs`,
  sections A et B, corrigées avec FRA 2010-11). Une note à la ligne, et une phrase au journal. Cela ne vaut que
  pour un compte de saisons : toute autre assertion rouge reste un blocage.
- **Si tu bloques** (relevé faux, effectif impossible à compléter en vrais joueurs, harnais rouge) : ne livre
  rien de la saison, laisse la ligne non cochée, et pousse **uniquement une ligne de journal** qui explique
  franchement le blocage. Sans accès à Transfermarkt, n'ajoute aucune pépite non vérifiée : livre sans elles
  et dis-le au journal.

## Le compte rendu final

En prose simple, en français : quelle saison, son nom, combien de vrais joueurs, ce qui a résisté et comment
tu l'as réglé, et le numéro de version livré (ou la raison du blocage).
