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

## La suite (boucle hebdomadaire)

1. La banque d'actions : extraire des données ouvertes de vrais matchs (Metrica Sports sample-data, positions des 22
   joueurs et du ballon à 25 images/s ; SkillCorner opendata ; StatsBomb open-data pour les événements) les actions
   qui finissent en but, les classer par type (combinaison, centre, contre, frappe de loin, une-deux, débordement)
   et les ramener à quelques images clés par joueur, à l'échelle du terrain du jeu.
2. Brancher ces scénarios dans `lanceAction` à la place des chorégraphies écrites à la main, avec des variations.
3. Ce qui fait un beau but à l'écran : deux ou trois passes rapides avant, un vrai geste qui déclenche, une frappe
   sèche, le gardien qui plonge, les filets qui tremblent, un ralenti très court.
4. Chaque semaine : une amélioration ciblée sur une branche, le banc rejoué avant et après, la vidéo comparée
   déposée dans le Drive le vendredi.
