# Chantier : l'animation des buts

Demande de l'auteur, 04/12/2026. L'effet waouh du jeu doit venir de l'action du but : un petit pic de plaisir quand
le ballon finit au fond. Les célébrations sont un plus, pas la priorité. Les actions historiques rejouées ne
l'intéressent pas : on vise des actions crédibles, tirées du vrai football, pas la copie d'un but précis.

Il veut que Claude avance seul le plus possible : regarder lui-même, constituer lui-même la banque d'actions et
progresser dessus. Lui valide une fois par semaine, le vendredi, sur son téléphone, à partir d'une vidéo avant-après
de la même action. Rien ne part sur `main` sans son « publie ».

## Le premier constat : le piétinement

Le buteur arrivait dans la surface et semblait piétiner, sans que les défenseurs lui prennent le ballon ni qu'il
tire. Trois causes, toutes dans le bloc MATCH3D du prototype :

1. L'action s'étirait sur toute l'attente annoncée par la montée de tension (deux battements, donc 4,6 s en vitesse
   normale et 6 s en vitesse lente). Les joueurs couraient au ralenti pour tenir la durée.
2. Arrivé au pied du tireur, le ballon attendait la ligne du commentaire. Si elle tardait (vitesse lente, pause,
   arrêt du coach), le tireur restait planté balle au pied.
3. Dans l'action par défaut (la combinaison), le buteur recevait la passe puis restait un demi-mètre balle au pied,
   presque à l'arrêt, avant de frapper.

Corrections (04/12/2026, branche `chantier/animation-buts`) :

- une action dure au plus `T_ACTION` (3,4 s) à vitesse de vrai football ; en attendant, le jeu tourne normalement ;
- le tir n'attend plus le texte au-delà de `GRACE_TIR` (0,3 s) : l'image ne guette plus le suspense, c'est le texte
  qui la rattrape (la bannière « BUT ! » attend la ligne si le ballon est au fond avant elle) ;
- le buteur arrive lancé sur la passe, pousse le ballon d'une touche et frappe dans la foulée.

## Le banc d'essai des buts

`docs/banc-buts.cjs` rejoue chaque but des trois matchs du prototype, image par image et à l'identique (graine fixe,
horloge pilotée), de la montée de tension jusqu'au ballon au fond. Il sort une vidéo par but, une planche de huit
images et une mesure du piétinement (le ballon presque immobile au sol dans les trente derniers mètres, avant le but).

    node docs/banc-buts.cjs --sortie DOSSIER [--page autre-prototype.html] [--graine 7] [--delai 2300] [--buts 0:4,1:5]

Le pilote du prototype (hors bloc MATCH3D) reproduit désormais la montée de tension du jeu, et la scène expose
`sonde()` pour que le banc lise l'état image par image.

**Piège** : une rafale d'images d'un seul appel fait perdre son contexte 3D au navigateur sans carte graphique
(pelouse noire). Le banc avance d'une image par appel.

**Les actions de référence** : les trois matchs figés dans le prototype (PSG-NAN, LEN-LIL, STE-LYO, onze buts) avec
la graine 7. Tant qu'on ne relance pas `construit-match-3d.cjs`, chaque version rejoue exactement les mêmes buts,
ce qui permet l'avant-après. Si on le relance, garder une copie des anciens matchs pour comparer.

**Le stock d'images** : les vidéos et planches avant-après sont rangées dans le Drive Multiplex, dossier
« Banc des buts (avant-après) », un sous-dossier par date.

## Mesures (04/12/2026, quatre buts de référence : PSG-NAN l6, STE-LYO l8, LEN-LIL l3 et l25)

| Vitesse du direct | Version | Durée de l'action avant le tir | Piétinement total sur les quatre buts |
| --- | --- | --- | --- |
| Normale (2,3 s) | Avant (v3.45) | 4,6 s | 1,6 s |
| Normale (2,3 s) | Après | 3,4 s | 0,7 s |
| Lente (3 s) | Avant (v3.45) | 6 s | 1,4 s sur trois buts |
| Lente (3 s) | Après | 3,4 s | 0,3 s sur trois buts |

Le ballon va aussi plus vite pendant l'action (15 à 30 m/s au lieu de 9 à 20). Le piétinement le plus visible
avant la correction : le buteur reste 0,7 s balle au pied, presque à l'arrêt, avant de frapper (but de Despeyroux).

**Piège du banc, corrigé le jour même** : le premier pilote du prototype annonçait la ligne suivante dès qu'un but
tombait, et l'action suivante volait la place du but avant qu'il soit marqué. Les toutes premières mesures (« six buts
sur dix jamais marqués ») venaient de là, pas du jeu : au jeu, le direct attend le ballon au fond avant d'annoncer la
suite. Le pilote fait désormais pareil. Toujours vérifier qu'un défaut vu au banc existe aussi au jeu.

**Limite du Drive** : le connecteur refuse un fichier de plus de 7,5 Mo environ. Comprimer les vidéos avant de
les déposer (ffmpeg -crf 30, ou une largeur de 540 pixels).

## Semaine du 09/12/2026 : la banque d'actions, et un premier essai mis de côté

**La banque existe.** `docs/banque-buts/extrait_metrica.py` lit les trois matchs des données ouvertes de Metrica Sports
(github.com/metrica-sports/sample-data : les 22 joueurs et le ballon, 25 images par seconde), repère les dix buts, et
range chacun dans `docs/banque-buts.json` : neuf secondes de positions avant la frappe, une image toutes les 0,2 s, au
terrain du jeu (105 x 68, attaque vers +x, t = 0 à la frappe), pour le buteur (A), les passeurs (P1, P2…), deux appels
(R1, R2), les quatre défenseurs les plus proches (D1 à D4) et le gardien (G), plus les touches de balle, la durée du tir
et l'endroit où il entre. Huit buts sont utilisables (les deux autres sont des reprises sans possession avant) :
trois centres (dont deux têtes), une combinaison, trois une-deux, une frappe de loin (23 m).
`node docs/construit-banque-buts.cjs` en tire une version compacte de 36 Ko (`docs/banque-buts/banque-compacte.json`,
ou directement dans le prototype dès que le moteur porte les marqueurs `BANQUE_BUTS`).

Pour refaire : `git clone --depth 1 https://github.com/metrica-sports/sample-data` puis
`python3 docs/banque-buts/extrait_metrica.py sample-data/data docs/banque-buts.json`.

**L'essai dans le moteur, non retenu.** Le patch `docs/banque-buts/essai-moteur-2026-12-09.patch` (bloc MATCH3D) rejoue
une vraie action à la place de la chorégraphie écrite à la main, pour les buts dans le jeu (combinaison, face-à-face,
frappe, centre, aile) : les joueurs prennent les rôles, le buteur nommé garde le tir, le ballon suit les vraies passes,
la frappe part du vrai point et entre au vrai endroit. Mesures sur six buts (le banc enrichi, `docs/mesure-buts.cjs`) :

| Mesure, 4 s avant le but | Avant (v3.52) | Essai |
| --- | --- | --- |
| Joueurs au-dessus de 10 m/s (cumul) | 8 à 16 s | 5 à 7 s |
| Pointe de vitesse d'un joueur | 27 à 35 m/s | 14 à 29 m/s |
| Ballon qui saute (plus de 45 m/s au sol) | 2 à 19 images | 0 à 2 images |
| Piétinement | 0,04 à 0,36 s | 0 à 0,16 s |

Les chiffres sont meilleurs, mais **à l'oeil ce n'est pas clairement mieux**, donc rien n'est proposé. Deux raisons :

1. **La compacité du vrai football devient une mêlée.** Les figurines sont bien plus grandes que nature (ECHELLE 2,75) :
   un bloc défensif réel à deux mètres de l'attaquant donne à l'écran un paquet de huit joueurs collés autour du ballon.
   Les écarter (4 m des porteurs, 3 m entre eux) ne suffit pas : les défenseurs libres du jeu, et la ligne du hors-jeu,
   convergent aussi. L'ancienne chorégraphie, moins vraie, se lit mieux (le buteur dans l'espace).
2. **Le ballon du jeu n'est presque jamais là où la vraie action commence.** Avec huit actions, il faut souvent une
   longue passe d'approche (jusqu'à 2,4 s) avant une seconde de vrai match : on voit surtout la passe d'approche.

Outils ajoutés : la sonde de la scène donne la position des joueurs (`joueurs`), `docs/mesure-buts.cjs DOSSIER` mesure
vitesses, chevauchements et sauts du ballon. **Piège du banc** : ne mesurer que pendant l'action (`act` posé) ; la remise
en place au coup d'envoi téléporte tout le monde et fausse la pointe de vitesse.

**Le stock** : Drive « Banc des buts (avant-après) », sous-dossier 2026-12-09 : les six vidéos de référence de la v3.52
(buts 0:6, 1:3, 1:21, 2:8, 0:4, 2:3, graine 7, vitesse normale), deux avant-après de l'essai et deux planches.

## Le gardien qui plonge et le filet qui tremble (09/12/2026, suite demandée par l'auteur)

Dans le bloc MATCH3D :

- **Le plongeon** part plus tôt (au cinquième du trajet du tir au lieu du tiers), monte plus haut (1,35 m au lieu de
  0,9) et couche le corps plus franchement. Sur un but, le gardien plonge à 1,4 à 2,8 m du ballon (3 à 6 m avant) :
  on le voit manquer de peu. Battu, il reste allongé 1,7 s, les deux bras tendus (`j.etire`), au lieu de se relever
  aussitôt.
- **Le filet** : le fond du but ne glisse plus d'un bloc. C'est une toile maillée (`panFiletSouple`) où le ballon creuse
  une poche à l'endroit exact où il entre. La poche monte à 2,4 m, puis la toile revient en ondulant pendant plus
  d'une seconde (`filetPoche`) et blanchit sous le choc. Le ballon s'enfonce avec elle puis retombe le long de la
  toile, au lieu de tomber tout de suite au sol. `FILET_T` (0,3 s) est le temps du ballon entre la ligne et le fond.
- **Le gardien ne glisse plus vers le rond central** (retour de l'auteur le jour même : « le gardien glisse au sol en
  position allongée vers le rond central après avoir plongé »). Défaut ancien, rendu plus visible par le plongeon plus
  long : pendant la fête, le gardien battu visait sa place de formation, vingt-cinq mètres devant son but, et s'y
  rendait encore couché. Désormais il reste dans ses buts pendant la fête, et un gardien allongé ne se déplace plus :
  il finit sa glissade, se relève, puis bouge.
- **Le banc** cache la bannière « BUT ! » du prototype : elle couvrait le but au moment même où le filet tremble. Le jeu
  ne la passe pas à la scène (son flash attend `delaiFilet`), donc les vidéos montrent maintenant ce que voit le joueur.

**Piège de comparaison** : changer le plongeon change aussi les arrêts d'avant le but, donc le tirage des secondes
suivantes. Sur certains buts, l'action d'avant n'est plus tout à fait la même. Le but 2:3 (Abou) reste le plus
comparable. Vidéos : Drive, sous-dossier 2026-12-09, fichiers « gardien-filet-avant-apres ».

## La suite (boucle hebdomadaire)

1. **Lisibilité d'abord** : avant de rebrancher la banque, garder la vraie action pour le ballon, le buteur et le dernier
   passeur seulement, et laisser les défenseurs en ligne avec un écart à l'échelle des figurines (ou étirer toute l'action
   d'un facteur 1,5 autour du ballon). Rejouer le patch du 09/12 avec ça et regarder le but 2:3, qui sert de test.
2. **Plus d'actions** : SkillCorner opendata (neuf matchs suivis, 10 images/s) pour monter vers trente buts, et choisir
   celle dont le départ tombe près du ballon du jeu (la passe d'approche disparaît). StatsBomb open-data pour classer.
3. Brancher la banque dans `lanceAction` quand elle se lit bien (le patch du 09/12 en est la base).
4. Ce qui fait un beau but à l'écran : deux ou trois passes rapides avant, un vrai geste qui déclenche, une frappe
   sèche, un ralenti très court (le plongeon et le filet sont faits, 09/12/2026 ; le ralenti à la frappe, 18/12/2026).
5. Chaque semaine : une amélioration ciblée sur une branche, le banc rejoué avant et après, la vidéo comparée
   déposée dans le Drive.

## Semaine du 11/12/2026 : le tempo, la lisibilité, et une banque cinq fois plus grosse

Travail mené seul, à la demande de l'auteur (« avance en autonomie sur l'animation des joueurs »), sur la branche
`chantier/animation-lisible`. Rien sur `main`, rien de greffé dans le jeu : tout est dans le prototype.

**Le constat du banc, mesuré sur les six buts de référence (graine 7, vitesse normale).** Avant, le ballon filait au ras
du sol à plus de 45 m/s pendant 15 à 18 images sur quatre buts sur six, et un joueur courait jusqu'à 30 à 37 m/s. La
cause : la chorégraphie écrite à la main tenait dans T secondes quoi qu'il arrive, même quand la première passe allait
chercher un coéquipier à cinquante mètres.

**1. Le tempo des buts.** On déforme le temps de l'action avant la frappe : chaque passe reçoit au moins le temps d'un
ballon appuyé (27 m/s au sol, 22 en l'air, 30 pour une transversale de plus de trente mètres), chaque course celui d'un
homme qui sprinte (9,5 m/s). L'action dure ce qu'il faut, 1,8 fois le temps prévu au plus (`ACT.tempo`). Pendant ce
temps, l'action ne se précipite plus quand la ligne du commentaire tombe (`avanceAction` : sans ça, tout le retard se
rattrapait en un quart de seconde, passes à 70 m/s comprises). La bannière « BUT ! » attendait déjà le ballon au fond.

**2. La lisibilité autour du buteur.** Les figurines sont 2,75 fois plus grandes que nature : une ligne de défense
collée au buteur faisait un paquet de maillots. Sur un but : la ligne s'écarte de son couloir (4,5 m de côté, 3,5 m entre
défenseurs), elle est battue après la dernière passe (elle ne recule plus), elle ne court jamais plus vite qu'un homme ;
celui qui presse court trois mètres et demi derrière le porteur au lieu de viser le ballon ; un joueur qui suit l'action
écarte les autres, à une allure d'homme.

**3. La banque : de 8 à 42 vrais buts.** `docs/banque-buts/extrait_skillcorner.py` lit les vingt matchs ouverts de
SkillCorner (A-League 2024-25, 10 images/s, fichiers de suivi en LFS : les prendre sur media.githubusercontent.com, le
proxy refuse `git lfs`). Les deux sources sont fusionnées dans `docs/banque-buts.json` ; `construit-banque-buts.cjs` ne
garde que les six dernières secondes (146 Ko dans le prototype). Écartés : les tirs dont le ballon n'entre pas dans les
2,5 s, ceux qui mettent plus de 1,6 s à entrer (parade, rebond), les coups de pied arrêtés, et le second tir d'un même
but. Pour refaire : `python3 docs/banque-buts/extrait_skillcorner.py DOSSIER/opendata/data/matches docs/banque-buts.json docs/banque-buts.json`.

**4. La vraie action, seulement quand elle colle.** Le patch du 09/12 est rebranché, avec quatre garde-fous : on ne
garde du vrai match que le ballon, le buteur et ceux qui touchent le ballon (les défenseurs et les appels reprennent le
jeu) ; on peut décaler l'action (4 m vers l'arrière ou 12 m vers le but, 8 m en large) ; on ne la prend jamais au
milieu d'une passe ; elle se joue à vitesse réelle (T = durée réelle). Et surtout, **si elle demande une passe
d'approche de plus de 1,2 s ou qu'un joueur sprinte au-delà de 9 m/s pour être à sa place, on la refuse** et la
chorégraphie reprend la main. Sur les six buts de référence, deux sont joués en vraie action (Abou, Collot), quatre en
chorégraphie retravaillée.

| Mesure, 4 s avant le but | Avant (v3.53) | Après |
| --- | --- | --- |
| Pointe de vitesse d'un joueur | 19 à 37 m/s | 12 à 27 m/s (14 au plus hors vraie action) |
| Joueurs au-dessus de 10 m/s (cumul) | 8 à 16 s | 1,6 à 9 s |
| Ballon qui saute (plus de 45 m/s au sol) | 2 à 18 images | 1 à 4 images |
| Chevauchements | 0 à 0,6 s | 0 |

L'action d'un but dure plus longtemps (jusqu'à 2,5 s de plus quand le ballon part de loin) : c'est le prix d'un ballon
qui ne téléporte plus. **À regarder par l'auteur** avant toute greffe : trois avant-après (Meyrieu, Despeyroux, Abou).

**Pièges de cette semaine.** (1) Étirer T sans toucher à la course de rattrapage aggrave tout (passes à 70 m/s) :
l'action rattrapait son retard dès que la ligne tombait. (2) Étirer T uniformément ne suffit pas : la longue ouverture
du début réclame onze secondes à elle seule ; il faut déformer le temps passe par passe. (3) Avec une banque plus grosse,
le moteur choisissait des centres en plein vol (le centreur nommé n'était jamais vu centrer). (4) Le banc tourne deux
fois plus lentement si on lance deux bancs à la fois sur deux cœurs : un seul à la fois, cinq minutes pour six buts.

## 12/12/2026 : la règle du hors-jeu, toujours

Retour de l'auteur sur les avant-après du 11/12 : « respecte toujours la règle du hors-jeu ». Deux de mes changements
de la veille pouvaient la casser : l'allure plafonnée de la ligne (elle ne remontait plus assez vite derrière un
attaquant lancé) et la ligne « battue » trop tôt (0,22 avant la frappe, au lieu du départ de la dernière passe).

- La ligne n'est battue qu'au départ de la DERNIÈRE passe (`uPasse`, le début du dernier vol du ballon avant la
  frappe). Jusque-là, la règle passe avant l'allure et les écarts : un défenseur au moins reste devant l'attaquant le
  plus avancé.
- Les attaquants qui ne suivent pas l'action écrite restent en deçà de l'avant-dernier adversaire (`ligneHJ`).
- Garde-fou de dernier recours, à chaque image : tant que la dernière passe n'est pas partie, deux adversaires au moins
  (gardien compris) sont au niveau ou en deçà de l'attaquant le plus avancé dans la moitié adverse ; sinon le défenseur
  le plus proche recule d'office. C'est lui qui a tout réglé : les clés de la ligne seules laissaient encore la défense
  2 à 5 m derrière l'attaquant sur trois buts, sans que j'aie trouvé pourquoi (à creuser : le garde-fou fait parfois
  reculer un défenseur d'un coup, ce qui remonte la pointe de vitesse à 23 m/s sur le but de Despeyroux).
- Nouveau banc : `node docs/mesure-hors-jeu.cjs DOSSIER` vérifie chaque image jusqu'à la dernière passe, avec 0,3 m de
  tolérance. La sonde donne désormais, pour chaque joueur, son camp et s'il est gardien, et l'instant de la dernière
  passe.

Mesure sur les six buts de référence : **aucun hors-jeu** (avant le garde-fou : 133 images en hors-jeu sur trois buts,
jusqu'à 5,8 m).

**Greffé dans le jeu le 12/12/2026 (v3.57, branche `chantier/animation-lisible`)**, sur le « 1a 2a » de l'auteur : la
version au hors-jeu tenu va dans le jeu, sur la branche seulement, et les buts un peu plus longs lui conviennent.
`harness-match3d.cjs` vert ; `fantome-navigateur.py` (un parcours, cinq matchs en 3D) : zéro erreur. En attente de son
« publie » pour `main`.

## 12/12/2026, suite autonome du matin

- **Le défenseur qui reculait d'un coup** : le garde-fou du hors-jeu anticipe d'une demi-seconde la course de
  l'attaquant et fait reculer le défenseur à 11 m/s au plus ; le recul d'office ne sert plus qu'en secours. Reste un
  pic isolé d'une image à 21-23 m/s sur certains buts (contre un recul de plusieurs mètres d'un coup avant).
- **Plus de vraies actions** : le décalage d'une vraie action peut aller jusqu'à 15 m vers l'arrière et 10 m en largeur,
  tant que la frappe reste à la distance que la ligne raconte (10 m « à bout portant », 24 m pour un but ordinaire,
  34 m pour une frappe de loin). Sur les onze buts du banc : **4 en vraie action** (Sibierski, Collot, Abou, plus un),
  7 en chorégraphie retravaillée. Une vraie action n'est plus rejouée deux fois dans les quatre derniers buts d'un match
  (au banc, chaque but recharge la page : deux buts de suite peuvent donc y montrer la même).
- **Hors-jeu** : aucun sur les onze buts.
- **Pas fait, et c'est voulu** : le tempo à allure humaine pour les actions sans but (arrêts, tirs ratés, hors-jeu
  sifflés). Pour un but, la bannière attend le ballon au fond ; pour un arrêt, rien n'attend l'image, qui prendrait
  du retard sur le commentaire. Question posée à l'auteur.

## 12/12/2026, après-midi : v3.57 en ligne, puis le tempo des actions sans but (v3.58, sur la branche)

**v3.57 publiée** sur le « publie » de l'auteur (fusion de `main` dans la branche, puis la branche poussée sur `main` ;
la publication GitHub est passée).

**v3.58 (branche `chantier/animation-lisible`, pas en ligne)**, choix de l'auteur « 1A » : le tempo à allure humaine
vaut pour toute action qui finit sur une frappe (arrêt, tir à côté, contré), et **le commentaire attend l'image**.
- Côté maquette : `delaiAction(l)` dit dans combien de millisecondes l'action lancée pour la ligne `l` arrive à sa
  frappe (0 si ce n'est pas son action). Hors but, l'action ne s'étire que d'1,2 s au plus et le direct n'attend que
  1,3 s au plus (promesse faite à l'auteur : « une seconde de plus, au pire ») ; un but garde 1,8 fois et 2,5 s.
- Côté jeu : dans les deux directs (`lanceMatch` et `directSemaine`), avant d'écrire une ligne, `match3dDelaiAction`
  ; si l'image n'a pas encore frappé, la ligne attend, une seule fois (`lg._attendu`).
- `delaiFilet` corrigé : au tempo étiré, la frappe pouvait être encore à venir quand la ligne tombait ; il compte
  désormais le temps qui reste avant elle.
- Nouveau banc sans film, rapide : `node docs/banc-actions.cjs [--secondes 200] [--detail]`. Sur 200 s du match 0,
  graine 7, pointe de vitesse d'un joueur avant la frappe : arrêts 136 → 37 m/s, tirs à côté 97 → 40, contrés
  64 → 25 ; ballon qui saute un peu moins souvent (arrêts 60 % → 43 % des images). Le plafond d'1,2 s ne permet pas
  de tout corriger : il faudrait des passes plus courtes dans la chorégraphie.
- **Deux défauts anciens repérés par ce banc, pas encore traités** : sur une annonce de corner, le ballon traverse
  50 m à 150 m/s ; sur une action qui « meurt », le ballon se téléporte (plus de 800 m/s sur une image).
- `harness-match3d.cjs` vert ; `fantome-navigateur.py` : cinq matchs en 3D, zéro erreur.

## 13/12/2026 : les deux vieux défauts (choix de l'auteur, « 2A »), dans la v3.61

- **Le ballon qui se téléportait** : dans `avanceAction`, entre deux segments du ballon (un trou de 0,22 à 0,25 par
  exemple), on prenait le DERNIER segment de l'action, qui retenait alors comme point de départ la position du
  moment ; quand son tour venait, le ballon y revenait d'un coup (plus de 800 m/s, surtout après un corner, quand le
  ballon repartait au point de corner en plein centre). On prend maintenant le segment le plus récent déjà commencé.
- **Le corner annoncé et les actions sans frappe** : le tempo à allure humaine vaut aussi pour elles (tout le temps de
  l'action est déformé, une seconde de plus au plus), et le direct les attend jusqu'au suspens (1,3 s au plus).
- Banc des actions sans but, 200 s du match 0, avant → après : actions qui meurent, pointe 1 180 → 80 m/s et ballon
  qui saute 19 → 4 images ; arrêts 136 → 23 m/s et 34 → 4 images ; contrés 64 → 26 m/s ; tirs à côté 97 → 30 m/s.
  **Reste le corner annoncé** : la passe vers l'aile part parfois de soixante mètres ; elle passe de 150 à 80 m/s,
  ce qui reste trop vite. Il faudrait que l'action commence plus près, pas qu'elle dure plus.
- Buts : aucun hors-jeu ; `harness-match3d.cjs` vert ; `fantome-navigateur.py` cinq matchs, zéro erreur.
- **v3.61** = `main` v3.60 fusionnée dans la branche + l'animation. La poussée sur `main` a été bloquée par le mode
  automatique (sécurité) : elle attend une approbation explicite de l'auteur.

## 13/12/2026, soir : v3.61 en ligne, puis le corner annoncé (v3.62, sur la branche)

**v3.61 publiée** sur l'approbation explicite de l'auteur (« j'approuve la mise en ligne de la 3.61 ») ; publication
GitHub passée.

**v3.62 (branche, pas en ligne)**, choix de l'auteur « 2A » :
- **Corner annoncé** : la passe vers l'aile fait trente mètres au plus (le receveur la prend en chemin et file vers la
  ligne de but, d'où le défenseur la sort en corner), au lieu de partir de là où était le ballon.
- **Le ballon qui rejoint son porteur** : au début d'une action, le ballon n'est pas toujours au pied de celui qui doit
  le porter ; il le rejoint à 30 m/s au plus au lieu de sauter jusqu'à lui en une image (120 à 170 m/s au banc).
- Banc des actions sans but (200 s, match 0) : corner annoncé, ballon qui saute 48 → 20 images ; arrêts 4 → 0 ;
  actions qui meurent 4 → 1. Banc des buts (quatre buts) : ballon qui saute **0** partout, aucun hors-jeu.
- `harness-match3d.cjs` vert ; `fantome-navigateur.py` cinq matchs, zéro erreur. Attend l'approbation de l'auteur.

## 13/12/2026, nuit : v3.62 en ligne, puis les célébrations (v3.63, sur la branche)

**v3.62 publiée** sur l'approbation explicite de l'auteur ; publication GitHub passée.

**v3.63 (branche, pas en ligne)**, choix de l'auteur « 2A » (finir le moment du but) :
- **Trois fêtes de plus, toutes des années 90** (`FETES`, neuf au total) : le **plongeon** (le buteur se jette ventre à
  terre et glisse, ceux qui arrivent à moins de six mètres plongent avec lui, Coupe du monde 94) ; la **danse** (il
  file vers le drapeau de corner côté bancs et se déhanche, un bras en l'air, là où il est arrivé au bout d'1,8 s :
  Italia 90) ; le **chut** (il s'arrête, dos à la caméra face aux tribunes, le doigt sur la bouche).
- **Les battus rentrent au pas** (2,6 m/s), tête basse, au lieu de traverser la fête au trot pour regagner leur place.
- **On ne lève les bras qu'en arrivant** : à plus de douze mètres du buteur, un coéquipier court, simplement.
- Piège payé : le plongeon couche le joueur avec un ordre de rotation `YXZ` ; la rotation de chaque image le remet à
  `XYZ` (sinon la pile humaine et les chutes suivantes partaient de travers).
- Pour essayer une fête précise au banc : `node docs/banc-buts.cjs --buts 2:3 --fete plongeon --apres 4.5`.
- `harness-match3d.cjs` vert ; `fantome-navigateur.py` cinq matchs, zéro erreur. Attend l'approbation de l'auteur.
- Limite connue : la célébration dure 3,2 s (le direct reprend ensuite) ; le buteur n'a souvent pas le temps
  d'atteindre le drapeau, d'où la danse « là où il est arrivé ».

## 13/12/2026, fin de soirée : v3.63 en ligne, puis cinq secondes de fête (v3.64, sur la branche)

**v3.63 publiée** sur l'approbation explicite de l'auteur.

**v3.64 (branche, pas en ligne)**, choix de l'auteur « 2A » (cinq secondes de fête) :
- `CELEBRATION` passe de 3,2 à 5 s ; la danse attend 3,2 s (ou d'être au drapeau) au lieu d'1,8.
- **Découverte en chemin : dans le jeu, la fête se jouait sous le panneau du but.** `celebreFlash` couvre l'écran d'un
  voile sombre et pose le tableau lumineux au milieu, pile sur le buteur, pendant cinq secondes. Avec la maquette 3D,
  le panneau se range désormais en haut de l'écran, sans voile (`haut:match3dActif()`, classe `#butFlash.haut`).
  Le panneau dure toujours cinq secondes (ou jusqu'au toucher), ce qui couvre la fête entière.
- Au banc du prototype, le pilote reprend le direct plus tôt que le jeu (il n'a pas le panneau de cinq secondes) : la
  fête y est coupée vers 4 s. Ce n'est pas le cas dans le jeu.
- `harness-match3d.cjs` vert ; `fantome-navigateur.py` cinq matchs, zéro erreur. Attend l'approbation de l'auteur.

## Semaine du 18/12/2026 : le ralenti du but (branche `chantier/animation-buts-2026-12-18`)

La semaine précédente (v3.57 à v3.64) était déjà sur `main` : nouvelle branche ouverte depuis `main` v3.72.

**Le constat.** Au banc, sur les quatre buts de référence, la frappe se jouait au plan moyen : vingt-deux joueurs grands
comme des fourmis, et le ballon allait au fond en 0,3 à 0,5 s (8 à 13 images). Le gros plan n'arrivait qu'une fois le
ballon dans le filet, pour la fête. Le moment du but, celui qui doit donner le petit pic de plaisir, passait trop vite et
trop loin pour qu'on le voie.

**Le changement (bloc MATCH3D).** Sur un tir qui va au fond, le temps du jeu ralentit d'un coup au contact du pied
(`RALENTI.bas` = 0,36 de la vitesse, atteint en 5 % du trajet), reste lent jusqu'à la moitié du vol, puis revient à
pleine vitesse avant la ligne (85 % du trajet) : le ballon frappe le filet à sa vraie vitesse. Tout ralentit ensemble,
le pied du tireur, le plongeon, le ballon (`ralentiBut()` multiplie le pas du jeu dans `image`). En même temps, la
caméra se resserre en un quart de seconde sur le ballon et le but (`cadrage`, cas « ralenti »), puis enchaîne sur le gros
plan de la fête, déjà en place.
- Le ralenti ne commence qu'à la frappe (`a.recue`) : l'image ne guette jamais la ligne du commentaire, et `delaiAction`
  ne bouge pas.
- `delaiFilet` compte le temps ajouté (`ralentiEnPlus`, intégré sur le reste du vol) : la bannière du jeu attend
  toujours le ballon au fond, une seconde de filet comprise.
- La sonde donne `ral` (le facteur du moment). `window.__sansRalenti` l'éteint.

**Mesures du banc (graine 7, vitesse normale, buts 0:6, 1:3, 1:21, 2:8).** Jusqu'à la frappe, les deux versions sont
identiques image pour image (frappe aux images 240, 240, 135 et 240). De la frappe au ballon au fond : 11, 13, 8 et 11
images avant ; 22, 26, 15 et 22 après, soit 0,3 à 0,5 s de plus par but. Le reste est inchangé : piétinement identique
(0,36, 0,2, 0 et 0,08 s), aucun hors-jeu, ballon qui saute 0 partout. Mesuré sur la v3.72 : pointe de vitesse d'un
joueur 22 à 26 m/s (`mesure-buts.cjs` compte par image filmée ; en ralenti, ses vitesses paraissent plus basses qu'elles
ne sont, le lire avec `ral`).

**À l'oeil.** Le but se voit enfin : la frappe, le gardien qui part, le ballon qui file sont grands à l'écran, et le
filet tremble de près. Limite assumée, à trancher par l'auteur : le resserrement annonce le but une demi-seconde avant
que le ballon entre. Le pylône d'éclairage passe parfois devant le but dans le cadre serré.

**Observation du banc, à vérifier au jeu avant d'y toucher** : dans le prototype, la ligne du but (« BUUUT ! ») s'affiche
deux ou trois images avant la frappe. Le jeu, lui, attend `match3dDelaiAction` ; le pilote du prototype ne le fait
peut-être pas.

**Le stock** : Drive « Banc des buts (avant-après) », sous-dossier 2026-12-18 : quatre avant-après, huit planches, et les
quatre vidéos de référence de la v3.72 (« reference-v372-… »).

`harness-match3d.cjs` et `harness.cjs` verts. Attend le « publie » de l'auteur.

**La suite, dans l'ordre :** (1) le vrai geste qui déclenche (un crochet, une feinte de frappe avant le tir, pris dans
la banque) ; (2) plus de vraies actions dans la banque (StatsBomb pour classer, monter vers cinquante buts) pour
dépasser 4 buts sur 11 en vraie action ; (3) un ralenti aussi sur le poteau, si l'auteur veut garder le suspense.
