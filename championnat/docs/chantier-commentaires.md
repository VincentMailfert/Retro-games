# Chantier : des commentaires du direct bien plus variés

Demandé par Vincent le 23 décembre 2026, pour ses congés. Branche : `chantier/commentaires`. Rien ne part sur `main` sans son accord.
Ce document tient l'avancement. Les textes des directs lus ne sont jamais recopiés ici ni dans le jeu : on note des procédés et des chiffres.

## Troisième passage (26 décembre 2026, le soir)

**109 phrases neuves**, qui s'ajoutent aux 142 ci-dessous. La nouveauté : le fil se souvient de ce qui vient de se passer.

| Famille | Avant | Après | Matchs avant redite, après |
|---|---|---|---|
| sous un but, ce qu'il change dans ce match (18 situations) | 0 | 50 | une situation tous les 5 à 100 matchs |
| sous un carton jaune (premier du match, un partout, troisième averti) | 0 | 9 | 5 à 25 |
| résumé de mi-temps (7 cas, 2 de plus chacun) | 20 | 34 | un cas sort tous les 2 à 300 matchs |
| but en jeu ouvert | 39 | 47 | 24 |
| annonce d'un changement | 1 | 9 | six annonces différentes par match |
| but sur contre | 6 | 9 | 36 |
| contre raté | 6 | 9 | 71 |
| contre arrêté | 4 | 7 | 58 |
| deuxième jaune | 2 | 6 | plus de 300 |
| gardien averti | 6 | 9 | 46 |
| gardien expulsé | 6 | 8 | plus de 300 |

### Le fil se souvient
`annoteFil` relit le match une fois joué et glisse une phrase sous un but ou un jaune, moins de deux fois par match. Situations racontées :
l'ouverture du score, l'égalisation, le match retourné, la réponse en moins de quatre minutes, le but contre le cours du jeu, l'entrant qui
marque, le but à dix, le but qui suit un rouge, le but juste avant ou juste après la pause, celui des dernières minutes, le but de l'honneur,
l'écart qui se creuse ou se réduit, le but des visiteurs. Tout se déduit de ce qui est déjà écrit, donc la phrase dit vrai.
Les matchs de coupe racontés par l'ancien fil (`genEvCoupe`) ne l'ont pas encore.

### Dix exemples
1. « A. Cole était encore en survêtement tout à l'heure. Le voilà buteur. »
2. « Le zéro à zéro n'est plus. Peu de gens le pleurent. »
3. « Deux buts d'écart. Il paraît que c'est le score le plus dangereux. Lille demande à voir. »
4. « Des spectateurs partis en avance ont entendu la clameur depuis le parking. Ils hésitent à remonter. »
5. « Metz a un joueur de moins et un but de plus. Drôle de comptabilité. »
6. « Nantes avait déjà un pied dans le couloir des vestiaires. L'autre était mal placé. »
7. « Quelqu'un rapporte le ballon au rond central en courant. Ce n'est personne de chez Nice. »
8. « Lens a frappé à la porte toute la mi-temps. Chez Bastia, on a fait comme s'il n'y avait personne. »
9. « {A} retient l'attaquant par la cheville, avec l'air de chercher un gant. Jaune pour le gardien. »
10. « {A} élimine un défenseur, puis un autre, puis le premier, qui était revenu... BUUUT ! »

### Choix faits
- **L'annonce d'un changement** varie au début seulement. La fin reste « X entre à la place de Y. ». Un changement décidé par le joueur garde
  « Changement pour… ». Le harnais fraîcheur accepte maintenant tous les débuts.
- **« Rien à signaler depuis un moment »** ne sort plus dans les huit minutes qui suivent une occasion ou un but.
- **Les noms de clubs** : les phrases disaient « d'AS Monaco ». Elles disent « de l'AS Monaco », dans les résumés de mi-temps aussi.
- « La pause approche » pouvait sortir à la 30e minute. La phrase parle maintenant de la demi-heure.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra aussi mentionner `annoteFil` et `SUBS_ANNONCE`.

### Vérifications
- Les 128 harnais du dossier sont passés sans échec, pendant les toutes dernières retouches. Les cinq spécialisés et le principal ont été relancés ensuite, avec l'accord 3D, le match 3D,
  la fraîcheur, les arrêts, le moment et l'effectif : tous verts.
- Le harnais répétitions a une section M. Elle recompte chaque match et vérifie que chaque phrase de mémoire est vraie, et qu'une consigne
  changée ne touche pas à ce qui est déjà lu.
- Buts par match, à graines égales, trois séries de 8 000 matchs : 2,417 puis 2,429 ; 2,266 puis 2,284 ; 2,274 puis 2,262. Pas d'écart réel.
  Le fil gagne moins de deux lignes par match.
- Fantôme : 20 carrières (graine 20261227), tout est vert. Six matchs relus en entier, en France, en Angleterre et en Italie.

## Premier et deuxième passages (25 et 26 décembre 2026)

Les passages du 25 et du 26 décembre étaient partis chacun de `main`, sans se voir. Ils sont maintenant réunis sur cette branche.
**142 phrases neuves** au total. Les deux passages en avaient écrit 174 ou 175 : 33 racontaient la même blague que l'autre et ont été retirées.

| Famille | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| annonce du temps additionnel | 1 | 5 | 1 | 5 |
| annonce d'un corner | 5 | 14 | 4 | 12 |
| hors-jeu | 6 | 17 | 7 | 19 |
| carton jaune | 16 | 32 | 7 | 13 |
| sauvetage d'un défenseur | 11 | 24 | 7 | 15 |
| choc et soins | 6 | 15 | 8 | 20 |
| suite d'un corner | 11 | 21 | 9 | 18 |
| corner d'un seul tenant | 9 | 13 | 15 | 21 |
| ambiance | 25 | 46 | 11 | 19 |
| coup franc | 15 | 23 | 12 | 19 |
| action qui meurt | 17 | 20 | 16 | 18 |
| poteau | 6 | 8 | 17 | 24 |
| but refusé | 5 | 7 | 18 | 26 |
| temps mort (55e à 72e) | 3 | 9 | 13 | 39 |
| reprise (46e à 50e) | 2 | 6 | 30 | 79 |
| fin serrée à égalité | 3 | 5 | 43 | 78 |
| fin serrée à un but | 4 | 6 | 46 | 67 |
| écart creusé | 3 | 5 | 83 | 130 |
| entame (3e à 12e, tant que c'est 0-0) | 0 | 3 | | 25 |
| zéro à zéro qui dure (30e à 44e) | 0 | 3 | | 37 |
| temps clair | 3 | 6 | 11 | 24 |
| pluie | 4 | 6 | 32 | 51 |
| froid | 3 | 5 | non mesuré | non mesuré |

Mesure : 3 000 matchs avant, 3 000 après. « Matchs avant redite » : variantes divisées par passages par match.

### Dix exemples
1. « {A} jure qu'il était sur la ligne. Il y était, mais de l'autre côté. Hors-jeu. »
2. « {A} arrive en retard sur le ballon et pile à l'heure sur la cheville. Carton jaune. »
3. « Le capitaine réclame du calme en hurlant. »
4. « Un père explique le hors-jeu à son fils au premier rang. Autour d'eux, trois adultes écoutent aussi. »
5. « {A} cherche le second poteau et trouve un photographe. Six mètres. »
6. « {A} se tient le visage, puis le genou, puis de nouveau le visage. Le soigneur attend qu'il se décide. »
7. « Les gardiens ont changé de côté, et les virages ont changé de victime. »
8. « L'entraîneur qui mène demande combien de temps il reste. On lui répond. Il redemande. »
9. « Trois hommes sautent sur le même ballon, aucun ne le touche, et chacun accuse les deux autres. »
10. « Des centaines de téléphones filment le virage. Dans le virage, on filme les téléphones. » (à partir de 2011)

### Choix faits
- **Des phrases datées.** `LIGNES_DATEES` donne à une phrase sa première et sa dernière saison. Le filtre est dans `pickNR`, donc il vaut
  pour toutes les familles. Il remplace la petite liste `AMB_AVANT_2000`.
- **Des phrases anciennes qui disaient faux.** « Trois ans que c'est interdit à la main » ne sort plus qu'en 1995-96. « Un jour on aura une
  machine » s'arrête en 2015-16. « Les vingt-deux acteurs reviennent, un changement de chaque côté » a été remplacée.
- **Du français remis d'aplomb.** « Dans les bras de le gardien », et « le gardien » sans majuscule. Les phrases sont corrigées, et `fmtC`
  met la majuscule après un point pour les prochaines.
- **À la réunion**, trois phrases du temps mort étaient tombées dans la famille du zéro à zéro. Elles ont été remises à leur place.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra mentionner `LIGNES_DATEES` et `TEMPS_ADD`.

### Vérifications après réunion
- Verts : répétitions (avec sa section L), principal, banc, blessure, coupes, multiplex, accord 3D, match 3D, moment, arrêts, centre, cadenas.
- Buts par match, à graines égales, deux séries de 8 000 matchs : 2,444 avant et 2,447 après ; 2,251 avant et 2,258 après. Pas d'écart réel.
  Les scores ne sont plus identiques un à un : les deux nouveaux moments font tirer une phrase là où il n'y en avait pas.
- Fantôme : 20 carrières (graine 20261226), tout est vert. L'achat de L. Huard mal débité, signalé le 25 (graine 226425576), ne se
  reproduit pas sur cette branche. La cause n'a pas été cherchée.
- Quatre matchs relus en entier.

## Directs déjà lus (So Foot, par Firecrawl)
- https://www.sofoot.com/articles/en-direct-lyon-marseille-2026
- https://www.sofoot.com/articles/en-direct-milizac-psg
- https://www.sofoot.com/articles/en-direct-stuttgart-lille
- https://www.sofoot.com/articles/en-direct-om-celta-de-vigo
- https://www.sofoot.com/articles/en-direct-psg-paris-fc-2026-12
- https://www.sofoot.com/articles/en-direct-marseille-nice-2026-12
- https://www.sofoot.com/articles/en-direct-psg-mamelodi-sundowns
- https://www.sofoot.com/articles/en-direct-lyon-union-saint-gilloise
- https://www.sofoot.com/articles/en-direct-lens-bodo-glimt
- https://www.sofoot.com/articles/en-direct-aston-villa-psg-2026
Le 26 décembre au soir, les dix directs de la page sont tous lus. Il faut attendre les prochains, ou remonter les pages suivantes.
Les directs des lots 1 et 2 sont comptés dans `commentaires-lot1.md` et `commentaires-lot2.md`, sans leurs adresses.

## Procédés relevés, sans citation
- L'ennui assumé : quand le match est mou, le commentateur parle de son ennui plutôt que de meubler.
- Se dédire dans la minute : annoncer que rien ne se passe, ou que le match va s'animer, et être démenti aussitôt.
- Le bulletin météo ou vestimentaire minuscule, donné avec le plus grand sérieux.
- Interpeller le joueur ou l'arbitre, lui donner un conseil, comme depuis un canapé.
- La vie autour du terrain : panneau heurté, gens dans les tribunes, goûter de la mi-temps.
- Le choc entre deux coéquipiers, chacun accusant l'autre de ne pas avoir parlé.
- La série constatée : le troisième averti de la même équipe en quelques minutes.
- Le petit club reçu comme un roi en coupe, dont chaque corner est fêté.
- Une équipe qui n'arrive plus à sortir de son camp, un latéral qui vit un calvaire face au même ailier.
- Les « premiers » du match, notés comme des records : premier corner, première faute, premier ballon touché par le gardien.
- Le décompte tenu en public : le sixième hors-jeu de la même équipe, l'heure de jeu passée sans un tir cadré.
- La fausse bonne nouvelle : l'occasion racontée avec regret, puis « de toute façon, il était hors-jeu ».
- Le pronostic d'un amateur lancé au début, ressorti à la pause.
- La question posée au lecteur quand il ne se passe rien, et le but qui répond deux minutes plus tard.
- Le héros du soir, nommé à chaque action jusqu'à en devenir un refrain.
- Le contre-pied sur la passe facile manquée par celui qui réussissait tout.

## Situations que le jeu ne raconte pas encore
- La série de corners ou de hors-jeu d'une même équipe (celle des cartons est faite).
- Le tir raté, puis « il était hors-jeu de toute façon ».
- L'homme du match qui revient dans chaque action (le fil a de quoi compter).
- Le ballon perdu bêtement sur une touche, juste après un carton.
- Le remplaçant qui se montre dès son entrée sans marquer (celui qui marque est fait).
- L'équipe enfermée dans son camp et le petit club en coupe, seulement quand c'est vrai.

## Familles encore pauvres
- Les cartons jaunes : 32 phrases, mais 13 matchs avant redite. C'est la famille où l'on retombe le plus vite sur la même.
- Le sauvetage d'un défenseur (15 matchs), le coup franc, l'action qui meurt et la suite d'un corner (18 matchs chacun).
- Le brouillard (3), le vent, la neige, la boue et l'été indien (4 chacun).
- Les changements sur blessure (4) et l'appel du gardien remplaçant (3).
- L'ambiance des soirs de coupe dans l'ancien fil (`COUPE_AMB`) : 6 phrases, assez plates.

## Repéré, pas touché
- Un but contre son camp peut recevoir une passe décisive.

## Prochaine étape
1. Les cartons jaunes et les sauvetages, les deux familles qui se répètent le plus vite.
2. L'ambiance des soirs de coupe, et `annoteFil` pour l'ancien fil de coupe.
3. La météo : brouillard, vent, neige, boue, été indien.
4. La série de hors-jeu ou de corners, et le joueur qu'on retrouve dans toutes les actions.
