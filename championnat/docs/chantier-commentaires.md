# Chantier : des commentaires du direct bien plus variés

Demandé par Vincent le 23 décembre 2026, pour ses congés. Branche : `chantier/commentaires`. Rien ne part sur `main` sans son accord.
Ce document tient l'avancement. Les textes des directs lus ne sont jamais recopiés ici ni dans le jeu : on note des procédés et des chiffres.

## Où on en est (26 décembre 2026)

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

Les directs des lots 1 et 2 sont comptés dans `commentaires-lot1.md` et `commentaires-lot2.md`, sans leurs adresses.
Encore à lire : psg-mamelodi-sundowns, lyon-union-saint-gilloise, lens-bodo-glimt, aston-villa-psg-2026.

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

## Situations que le jeu ne raconte pas encore
- La série de cartons ou de corners d'une même équipe (le fil a de quoi compter).
- Le ballon perdu bêtement sur une touche, juste après un carton.
- Le but des dernières minutes, raconté comme tel ; le but juste après la reprise ; celui qui punit l'équipe qui dominait.
- Le remplaçant qui se montre dès son entrée.
- L'équipe enfermée dans son camp et le petit club en coupe, seulement quand c'est vrai.

## Familles encore pauvres
- Le carton du deuxième jaune : 2 phrases.
- Les contres arrêtés (4), ratés (6) et réussis (6). Les fautes de gardien, jaune et rouge (6 chacune).
- Le brouillard (3), le vent, la neige, la boue et l'été indien (4 chacun).
- Les annonces de changement : une seule tournure pour tous les changements ordinaires.
- Les résumés de mi-temps : 2 à 4 par cas, un par match.
- Les buts : 39 phrases et 20 matchs avant redite, mais c'est la ligne la plus lue.

## Repéré, pas touché
- « Rien à signaler depuis un moment » peut tomber dix minutes après un but.
- Un but contre son camp peut recevoir une passe décisive.

## Prochaine étape
1. Les résumés de mi-temps et les buts, en jeu ouvert et en contre.
2. Le deuxième jaune, puis l'annonce des changements, sans casser les harnais qui lisent « entre à la place de ».
3. Une première situation neuve : la série de cartons.
