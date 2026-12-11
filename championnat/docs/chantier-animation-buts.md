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

## Semaine du 11/12/2026 : la banque branchée, lisible et à vitesse réelle (v3.56, branche `chantier/animation-buts-2026-12-11`)

Le patch du 09/12 est rebranché dans le bloc MATCH3D, avec quatre changements :

1. **Seuls ceux qui touchent le ballon prennent la vraie course** (le buteur, le ou les derniers passeurs). Les appels,
   les défenseurs et le gardien du vrai match ne sont plus recopiés : à l'échelle des figurines, ils faisaient la mêlée.
   Les défenseurs gardent la ligne du hors-jeu du jeu, mais sur un vrai but elle se tient 3 m devant l'attaquant le plus
   avancé (1,4 avant), avec 6 m entre deux défenseurs et 3,5 m d'écart avec les porteurs de l'action, et aucun défenseur
   ne court à plus de 8 m/s (sinon il glissait en travers du but pour rester devant).
2. **Le piège caché de l'essai du 09/12 : le vrai match passait en accéléré.** Passe d'approche plus vrai match duraient
   jusqu'à 5 s, ramenées dans les 2,7 s de l'action avant le tir : les joueurs couraient à deux fois leur vitesse.
   Désormais le temps réel tient dans 0,8 T à 10 % près, sinon l'action n'est pas retenue.
3. **Un vrai but peut partir plus tôt** : jusqu'à `T_REEL` (4,6 s, soit les deux battements de la montée de tension en
   vitesse normale) au lieu de `T_ACTION` (3,4 s), puisqu'il se joue à vitesse réelle. `lanceAttente` essaie une fois
   (`lanceAction(info, r, true)`) ; s'il n'y a pas de vrai but qui tienne, rien n'est engagé et l'action écrite à la
   main part à 3,4 s comme avant. En vitesse rapide (1,9 s d'annonce), c'est presque toujours l'action écrite.
4. **La passe d'approche raccourcie** : 1,2 s au plus pour laisser aux joueurs le temps d'arriver (2,4 avant), jamais un
   ballon à plus de 28 m/s, et le vrai match glisse vers le ballon du jeu (`GLISSE`, 3 m/s au plus) pour rejoindre sa
   vraie géométrie aux deux tiers de la fenêtre. Le choix pèse plus lourd la distance du buteur à sa course (`dA*1.2`).

**Mesures** (graine 7, vitesse normale, 4 s avant le ballon au fond ; `docs/mesure-buts.cjs`, plus la foule autour du
ballon : joueurs à moins de 5 m, moyenne sur les 3 dernières secondes) :

| But | Pointe de vitesse (v3.55 → v3.56) | Cumul au-dessus de 10 m/s | Ballon qui saute | Foule à 5 m | Vrai match rejoué |
| --- | --- | --- | --- | --- | --- |
| 0:6 | 32 → 20 m/s | 13,1 → 5,8 s | 17 → 1 | 0,97 → 0,97 | centre, 1,6 s |
| 1:3 | 34 → 25 m/s | 16,2 → 5,6 s | 18 → 1 | 1,15 → 1,13 | centre, 2,4 s |
| 1:21 | 24 → 20 m/s | 10,2 → 1,8 s | 2 → 0 | 1,55 → 2,09 | combinaison, 2,8 s |
| 2:8 | 38 → 24 m/s | 8,7 → 2,4 s | 15 → 1 | 1,75 → 1,13 | combinaison, 2,2 s |
| 2:3 | 19 → 8 m/s | 8,1 → 0 s | 4 → 1 | 2,01 → 2,45 | une-deux, 3,0 s |

À l'oeil : l'action monte du milieu vers le but au lieu de traverser le terrain en deux secondes, plus de sprint à
trente mètres par seconde, plus de ballon qui saute. Restent : un petit paquet près du but sur 1:21 et 2:3 (défenseurs
de la ligne, attaquants libres du jeu), et le piétinement remonte un peu (0,04 à 0,56 s contre 0,04 à 0,28) parce que
les vrais buteurs contrôlent parfois avant de frapper.

**Le stock** : Drive « Banc des buts (avant-après) », sous-dossier 2026-12-11 : cinq avant-après côte à côte, les planches
(avant en haut, après en bas), et les vidéos de référence de la v3.55 et de la v3.56 pour la semaine suivante.

**Piège du banc** : pour lancer la version de `main`, la copier hors de `docs/` après coup ou ne pas la committer
(`git show origin/main:championnat/docs/prototype-match-3d.html > …`).

## La suite (boucle hebdomadaire)

1. **Plus d'actions** : c'est maintenant le vrai frein. Avec huit buts, deux sur cinq tombent souvent sur l'action écrite
   (aucun vrai but ne tient dans le temps), et les autres rejouent toujours les trois mêmes. SkillCorner opendata (cloné
   sans peine le 11/12 : neuf matchs, 10 images/s, `data/matches`) pour monter vers trente buts, choisis pour que le
   buteur et le ballon de départ tombent près de ceux du jeu. StatsBomb open-data pour classer.
2. La foule près du but : les attaquants libres du jeu (ceux qui n'ont pas de rôle) convergent encore vers la surface.
3. Ce qui fait un beau but à l'écran : un vrai geste qui déclenche, une frappe sèche, un ralenti très court.
4. Chaque semaine : une amélioration ciblée sur une branche, le banc rejoué avant et après, la vidéo comparée
   déposée dans le Drive.
