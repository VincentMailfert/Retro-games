# Chantier : des commentaires du direct bien plus variés

Demandé par Vincent le 23 décembre 2026, pour ses congés. Branche : `chantier/commentaires`. Rien ne part sur `main` sans son accord.
Ce document tient l'avancement. Les textes des directs lus ne sont jamais recopiés ici ni dans le jeu : on note des procédés et des chiffres.

## Neuvième passage (1er janvier 2027, le soir)

**112 phrases neuves**, qui s'ajoutent aux 779 des passages précédents. Les cinq premiers passages sont en ligne depuis la v4.02.
Les sixième, septième, huitième et neuvième attendent sur la branche.

La mesure a fait apparaître un nouvel oubli : l'annonce du corner. Elle revenait tous les 12 matchs, et aucun passage ne l'avait recomptée depuis le
deuxième. C'était la phrase la plus usée du jeu. Viennent ensuite les deux phrases qui précèdent un but ou une grosse occasion, comme prévu.

| Famille | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| annonce d'un corner | 14 | 32 | 12 | 27 |
| centre à reprendre (première et seconde phrase) | 9 et 9 | 15 et 15 | 18 et 17 | 29 et 28 |
| combinaison | 9 et 8 | 13 et 13 | 21 et 19 | 32 et 32 |
| face à face | 9 et 8 | 13 et 13 | 25 et 19 | 39 et 34 |
| frappe simple | 11 et 13 | 14 et 19 | 30 et 20 | 39 et 29 |
| dribble | 8 et 8 | 10 et 11 | 28 et 25 | 34 et 33 |
| ballon qui traîne | 9 et 8 | 11 et 11 | 29 et 25 | 35 et 35 |
| débordement | 7 et 7 | 9 et 9 | 27 et 27 | 37 et 37 |
| carton jaune | 62 | 66 | 26 | 27 |
| ambiance | 68 | 73 | 28 | 30 |
| coup franc | 37 | 41 | 29 | 32 |
| sauvetage d'un défenseur | 47 | 50 | 29 | 31 |
| hors-jeu | 27 | 30 | 30 | 34 |
| **neuf**, le fil : deux buts coup sur coup | 0 | 5 | | 47 |
| **neuf**, le fil : l'occasion juste après un but encaissé | 0 | 5 | | 85 |
| **neuf**, le fil : l'occasion de la fin, à égalité | 0 | 4 | | 152 |
| **neuf**, le fil : l'occasion de la fin, avec un but de retard | 0 | 4 | | 185 |
| **neuf**, le fil : l'équipe balayée qui n'encaisse plus | 0 | 4 | | 231 |

Mesure : 3 000 matchs avant, 3 000 après, même graine. Plus aucune famille ne se redit en moins de 27 matchs. L'objectif de 25 est atteint partout.

### Ce que le fil remarque de nouveau
- **Deux buts coup sur coup** (`coupDouble`) : la même équipe marque deux fois en cinq minutes, sans but adverse entre les deux et sans la pause au milieu.
- **La réponse manquée** (`reagit`) : une équipe encaisse, puis se crée une occasion dans les quatre minutes.
- **L'occasion de la fin** (`finNul`, `finPresque`) : entre la 85e et la 90e, à égalité ou avec un but de retard. Une fois par match au plus.
- **L'équipe balayée qui tient** (`tient15`) : elle a au moins trois buts de retard, et n'a rien encaissé depuis un quart d'heure. Une fois par match au plus.

### Dix exemples
1. « Le ballon ne reste jamais deux secondes au même endroit, et les défenseurs arrivent toujours à l'adresse d'avant… »
2. « {B} a déjà décidé, et le gardien aimerait beaucoup savoir quoi… »
3. « Ça monte sur le côté, et devant le but, c'est déjà l'heure de pointe… »
4. « Corner pour Lens. Leur plus grand joueur arrive dans la surface, et trois défenseurs découvrent son existence… »
5. « {A} se retient de protester pendant trois secondes. C'était son record : jaune. »
6. « {A} revenait d'une position de hors-jeu. Il n'était pas encore arrivé. »
7. « {A} arme, et un défenseur de {D} glisse sous la frappe comme une lettre sous une porte. Contré ! »
8. « Le banc de Nice réclame la fin du match. L'arbitre ne prend pas de commandes. »
9. « Cannes a enfin trouvé la bonne organisation. Il aurait fallu la trouver trois buts plus tôt. »
10. « Un but maintenant, et {B} avait sa statue. Il aura une tape dans le dos. »

### Choix faits
- **Les deux situations qui parlent d'un but tout récent s'arrêtent à la pause.** « On se félicitait encore » serait faux après un quart d'heure de vestiaire.
- **Trois situations ne sortent qu'une fois par match** : l'occasion de la fin, dans ses deux versions, et l'équipe balayée. Une phrase de ce genre perd son sel à la deuxième.
- **Le vœu exprimé à la reprise est abandonné** : il obligerait le jeu à se contredire ou à se donner raison plus tard, et la phrase sonnait artificielle.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra aussi mentionner `coupDouble`, `reagit`, `finNul`, `finPresque`, `tient15`
  et le réglage `une`.

### Vérifications
- Les 130 harnais du dossier ont tourné. Un seul a rougi, celui des effectifs (voir « Repéré, pas touché »). Les six demandés ont été relancés à la fin, tous verts.
- Le harnais répétitions recompte les cinq situations neuves dans le fil affiché, sans passer par le code du jeu. Il contrôle aussi les 32 annonces de corner.
- Buts par match, trois séries de 8 000 matchs, avant puis après : 2,340 et 2,322 ; 2,246 et 2,229 ; 2,365 et 2,390. Pas d'écart réel.
- Fantôme : 20 carrières vertes (graine 20270101).
- Cinq matchs relus en entier, avec les phrases qui précèdent les actions, de 1992 à 2017, en France, en Angleterre et en Italie. Plus une centaine d'actions isolées et
  trente extraits des situations neuves. Cette relecture a donné les deux premiers choix ci-dessus.

## Huitième passage (31 décembre 2026, le soir)

**98 phrases neuves**, qui s'ajoutent aux 681 des passages précédents. Les cinq premiers passages sont en ligne depuis la v4.02.
Les sixième, septième et huitième attendent sur la branche.

Ce passage répare un oubli. Avant un but ou une grosse occasion, le direct affiche deux phrases qui font monter la tension. Aucun passage ne les
avait mesurées. Elles se redisaient tous les 7 à 13 matchs, contre 26 et plus pour tout le reste. C'étaient donc les phrases les plus usées du jeu.

| Les deux phrases avant l'action (première, puis seconde) | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| une-deux et combinaison | 4 et 3 | 9 et 8 | 9 et 7 | 20 et 18 |
| ballon qui traîne | 5 et 3 | 9 et 8 | 14 et 8 | 25 et 22 |
| centre à reprendre | 5 et 5 | 9 et 9 | 9 et 9 | 17 et 16 |
| face à face | 5 et 4 | 9 et 8 | 13 et 9 | 25 et 18 |
| frappe simple | 7 et 8 | 11 et 13 | 17 et 10 | 27 et 17 |
| débordement | 3 et 3 | 7 et 7 | 11 et 11 | 25 et 25 |
| dribble | 4 et 4 | 8 et 8 | 13 et 11 | 25 et 22 |
| départ d'un contre | 10 | 14 | 19 | 27 |
| lob | 5 et 5 | 7 et 7 | 29 et 29 | 40 et 40 |
| erreur d'un défenseur (seconde) | 3 | 5 | 34 | 61 |
| erreur du gardien | 3 et 3 | 5 et 5 | 43 et 43 | 85 et 85 |

| Le reste | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| carton jaune | 59 | 62 | 26 | 27 |
| sauvetage d'un défenseur | 44 | 47 | 27 | 29 |
| mi-temps, un but d'écart | 11 | 13 | 27 | 31 |
| ambiance | 65 | 68 | 28 | 29 |
| coup franc | 36 | 37 | 28 | 29 |
| le fil : quatre buts d'écart et plus | 3 | 5 | | 150 |
| le fil : le but de l'honneur | 2 | 4 | | plus de 300 |
| le fil : deuxième rouge de la même équipe | 2 | 4 | | plus de 300 |
| le fil : un rouge de chaque côté | 2 | 4 | | plus de 300 |
| **neuf**, le fil : le bois touché une deuxième fois | 0 | 4 | | 176 |

Mesure : 3 040 matchs avant, 3 040 après, même graine.

### Ce que le fil remarque de nouveau
- **Encore le bois** (`boisEncore`) : la même équipe touche le poteau ou la barre pour la deuxième fois. Cela arrive un match sur 43 environ.

### Dix exemples
1. « Entre deux défenseurs, il y avait un trou. Maintenant, il y a {B}… »
2. « Tout le monde attend la passe, {B} n'a pas l'air au courant… »
3. « Il y a un dribbleur lancé, et des défenseurs très polis qui s'écartent… »
4. « La passe est lente, {B} ne l'est pas… »
5. « {B} a laissé tout le monde derrière, le gardien aurait aimé que quelqu'un reste… »
6. « Il y a un ballon perdu dans la surface, et {B} aime beaucoup les objets trouvés… »
7. « Le gardien a le ballon au pied et trois idées, ce qui fait deux de trop… »
8. « Metz touche du bois, et ce n'est pas la première fois. D'habitude, ça porte bonheur. »
9. « Un supporter de Lille demande à son voisin combien ça fait. Le voisin aussi a arrêté de compter. »
10. « Un but sépare les deux équipes. Lens trouve que ce n'est pas assez, Nice trouve que c'est déjà trop. »

### Choix faits
- **Ces deux phrases ne disent jamais comment l'action finit.** Elles précèdent les buts comme les ratés. Elles ne nomment ni le geste, ni la distance.
  Chacune reste dans sa famille : une phrase de dribble ne précède jamais une tête.
- **Le gardien n'ouvre jamais une phrase après un point.** Quand le jeu ne connaît pas son nom, il écrit « le gardien », sans majuscule.
- **Les montées qui commencent par « Mais »** n'ont pas bougé : c'est un choix de Vincent.
- **Le deuxième poteau se dit « encore »**, sans compte. Un tir raté peut déjà avoir touché le montant dans une autre famille de phrases.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra aussi mentionner `boisEncore`.

### Vérifications
- Les 130 harnais du dossier ont tourné. Un seul a rougi, celui des formations. Il rougit aussi par hasard sur `main` (voir « Repéré, pas touché »).
- Le harnais répétitions contrôle maintenant les 197 phrases de montée : pas de tiret long, pas de doublon, pas de gardien sans majuscule.
  Sa section M recompte aussi le deuxième poteau dans le fil affiché, sans passer par le code du jeu.
- Buts par match, trois séries de 7 980 matchs, avant puis après : 2,328 et 2,361 ; 2,270 et 2,265 ; 2,373 et 2,363. Pas d'écart réel.
- Fantôme : 20 carrières vertes (graine 20261234).
- Quatre matchs relus en entier, avec les phrases de montée, de 1992 à 2016, en France, en Angleterre et en Italie. Plus une centaine d'actions
  isolées, lues avec leurs deux phrases et leur issue. Deux phrases ont été réécrites après cette relecture.

## Septième passage (30 décembre 2026, le soir)

**101 phrases neuves**, qui s'ajoutent aux 580 des passages précédents, et 5 anciennes retirées. Les cinq premiers passages sont en ligne depuis la v4.02.
Le sixième et celui-ci attendent sur la branche. Trois axes : le résumé de mi-temps, le fil après un rouge ou un corner, et quatre situations neuves.

| Le fil | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| série d'avertis | 6 | 9 | 28 | 44 |
| les corners qui s'additionnent | 3 | 7 | 30 | 70 |
| première occasion tardive | 3 | 7 | 33 | 76 |
| rouge dans la première demi-heure | 2 | 5 | 36 | 91 |
| but juste après le rouge d'en face | 2 | 5 | 47 | 157 |
| l'équipe à dix attaque | 2 | 5 | 51 | 140 |
| même joueur, deuxième occasion | 4 | 6 | 53 | 94 |
| but juste avant la pause | 3 | 6 | 59 | 158 |
| rouge : l'équipe mène | 2 | 4 | 72 | 141 |
| rouge : le score est nul | 2 | 4 | 85 | 165 |
| rouge : l'équipe perd | 2 | 4 | 100 | 206 |
| rouge en fin de match | 2 | 4 | 105 | 210 |
| **neuf** : le bois, puis le filet | 0 | 4 | | 50 |
| **neuf** : but refusé, puis but accordé | 0 | 4 | | 60 |
| **neuf** : buteur, puis averti | 0 | 5 | | 72 |
| **neuf** : il rate, puis il marque | 0 | 5 | | 108 |

| Famille | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| mi-temps, un but d'écart | 6 | 11 | 14 | 27 |
| mi-temps, deux buts et plus | 5 | 8 | 30 | 48 |
| mi-temps fermée | 6 | 9 | 30 | 42 |
| mi-temps à égalité avec des buts | 4 | 7 | 39 | 68 |
| carton jaune | 57 | 59 | 24 | 25 |
| ambiance | 58 | 65 | 24 | 27 |
| coup franc | 31 | 36 | 25 | 29 |
| sauvetage d'un défenseur | 41 | 44 | 25 | 27 |
| suite d'un corner | 33 | 36 | 26 | 29 |
| action qui meurt | 29 | 34 | 27 | 31 |
| choc et soins | 20 | 24 | 27 | 34 |
| temps clair | 11 | 14 | 33 | 40 |
| hors-jeu | 28 | 27 | 32 | 31 |

Mesure : 2 888 matchs avant, 2 888 après, même graine, une seule série. Les situations rares bougent beaucoup d'une mesure à l'autre.

### Ce que le fil remarque de nouveau
- **Le raté réparé** (`rachat`) : le joueur manque une occasion, et marque dans les vingt minutes. S'il a obligé le gardien à un arrêt entre-temps, rien ne se dit.
- **Le but enfin accordé** (`compte`) : la même équipe s'était vu refuser un but dans les quarante-cinq minutes précédentes.
- **Le bois, puis le filet** (`bois`) : même principe, après un poteau ou une barre.
- **Le buteur averti** (`buteurJaune`) : il a déjà marqué dans le match, et il prend un jaune.
Un raté, un but refusé ou un poteau ne sert qu'une fois : au but suivant, le fil n'y revient pas.

### Dix exemples
1. « On allait parler longtemps du raté de {B}. Il vient de changer de sujet. »
2. « Après le but refusé, le but accordé. Metz a gagné en appel. »
3. « Le bois avait sauvé Lille une fois. Il n'avait pas promis de le faire tout le match. »
4. « Au résumé, on verra {B} marquer, puis se faire avertir. Sa mère éteindra entre les deux. »
5. « Bastia a un but d'avance et le sourire. Nice a quarante-cinq minutes pour reprendre les deux. »
6. « L'entraîneur de Nantes avait travaillé toute la semaine sur un plan à onze. Il lui reste le dos de la feuille. »
7. « Chez Lens, tout le monde devait couvrir la place de l'absent. Tout le monde, donc personne. »
8. « {A} tape d'abord dans le poteau de corner, puis dans le ballon. Des deux, c'est le drapeau qui a le plus bougé. »
9. « {A} s'appuie sur un partenaire, qui s'appuie sur un partenaire, qui s'appuie sur un joueur de {D}. C'était la passe de trop. »
10. « Une ola part du virage, prend de l'élan, et meurt devant la tribune officielle. Personne n'est surpris. »

### Choix faits
- **Les grandes familles ont été relues, et cinq phrases retirées** : un carton jaune, un hors-jeu, une suite de corner, un soin et un sauvetage. Elles étaient
  plates, ou trop proches d'une autre. Quatre des cinq sont dans la version en ligne : elles n'y disparaîtront qu'à la prochaine mise en ligne.
- **Une phrase est datée** : le défenseur couché derrière le mur ne sort qu'à partir de 2018-19.
- **Le résumé de mi-temps nomme toujours l'équipe qui mène.** Le harnais l'exige, trois phrases ont été tournées autrement pour cela.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra aussi mentionner `rachat`, `compte`, `bois` et `buteurJaune`.

### Vérifications
- Les 130 harnais du dossier sont passés, tous verts. Deux phrases ont été retouchées pendant ce temps. Ont donc été relancés ensuite, tous verts :
  répétitions, principal, banc, blessure, coupes, multiplex, accord 3D, match 3D, fraîcheur, arrêts, moment, effectif.
- La section M du harnais répétitions recompte les quatre situations neuves dans le fil affiché, sans passer par le code du jeu.
- Buts par match, trois séries de 8 076 matchs, avant puis après : 2,437 et 2,408 ; 2,261 et 2,263 ; 2,285 et 2,311. Pas d'écart réel.
- Fantôme : 20 carrières vertes (graine 20261233).
- Six matchs relus en entier, de 1995 à 2019, en France, en Angleterre et en Italie, plus une quarantaine d'extraits des situations neuves et des rouges.

## Sixième passage (29 décembre 2026, le soir)

**99 phrases neuves**, qui s'ajoutent aux 481 des passages précédents. D'abord ce que le fil dit sous un but et sous un carton : ces phrases
revenaient bien plus vite que les autres. Puis le hors-jeu, le poteau, le but refusé et les blessures, qui attendaient leur tour.

| Le fil, sous un évènement | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| les visiteurs passent devant | 2 | 7 | 12 | 56 |
| deux buts d'écart | 3 | 8 | 14 | 42 |
| troisième ou cinquième averti | 3 | 6 | 14 | 25 |
| but dans les dix premières minutes | 2 | 5 | 15 | 33 |
| un jaune de chaque côté | 2 | 5 | 22 | 68 |
| premier jaune du match | 4 | 6 | 26 | 40 |
| encore pris au piège du hors-jeu | 3 | 6 | 26 | 63 |
| ouverture du score | 4 | 9 | 27 | 70 |
| but au retour des vestiaires | 2 | 5 | 28 | 76 |
| but à dix | 2 | 4 | 30 | 64 |
| égalisation | 5 | 10 | 32 | 80 |
| réponse immédiate | 3 | 5 | 33 | 56 |
| match retourné | 3 | 5 | 37 | 61 |
| écart réduit à un but | 2 | 4 | 42 | 105 |
| but juste avant la pause | 2 | 3 | 49 | 66 |
| **neuf** : but sur la première occasion | 0 | 6 | | 67 |
| **neuf** : deux buts de retard au moins, et l'égalisation | 0 | 4 | | 190 |
| **neuf** : deux buts de retard au moins, et devant | 0 | 3 | | 760 |
| **neuf** : le troisième changement est fait | 0 | 5 | | non mesuré |

| Famille | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| carton jaune | 52 | 57 | 21 | 23 |
| sauvetage d'un défenseur | 37 | 41 | 23 | 26 |
| suite d'un corner | 29 | 33 | 24 | 27 |
| hors-jeu | 23 | 28 | 25 | 32 |
| poteau | 10 | 15 | 28 | 42 |
| but refusé | 8 | 11 | 29 | 39 |
| scène de blessure | 6 | 9 | | |
| changement sur blessure | 4 | 8 | | |
| gardien remplaçant appelé par un rouge | 3 | 5 | | |

Mesure : 3 040 matchs avant, 3 040 après, même graine. D'une mesure à l'autre, ces chiffres bougent d'un ou deux points.

### Ce que le fil remarque de nouveau
- **La remontée** : une équipe a eu au moins deux buts de retard, et elle égalise ou passe devant. La phrase donne le bon nombre de buts.
- **Première occasion, premier but** : à partir de la 25e minute, l'équipe n'avait encore rien montré devant le but.
- **Le troisième changement** (`APRES_BANC`, `annoteBanc`) : entre la 55e et la 80e, une fois par match au plus, deux journées sur cinq environ.
  La phrase suit la troisième entrée de l'équipe, donc le compte est toujours juste. Si vous changez la consigne ou le banc, elle est recalculée.

### Dix exemples
1. « Le Havre AC menait de deux buts. Relisez cette phrase lentement, c'est ce que fait tout leur banc. »
2. « Arsenal avait un avantage. C'était bien, un avantage. »
3. « Une occasion, un but : Auxerre est du genre à faire ses courses en trois minutes, avec une liste. »
4. « Les visiteurs ont oublié d'être polis : les voilà devant. »
5. « Un but, ça se remonte. Deux, ça se discute. Chez Lens, la discussion est animée. »
6. « Sur le banc de Metz, on demande aux joueurs de se calmer. Avec de grands gestes très énervés. »
7. « {A} frappe, le gardien est battu, le poteau non. Il fait un très bon match, ce poteau. »
8. « {A} arrête son adversaire des deux bras, comme on retrouve un cousin. L'arbitre n'est pas de la famille : jaune. »
9. « Toute une tribune crie que {A} n'y était pas. Elle est à cent mètres de l'action, mais elle est formelle. Hors-jeu quand même. »
10. « L'entraîneur de Nice a joué ses trois cartes. Il lui reste la voix, et il s'en sert. »

### Choix faits
- **La remontée passe avant le match retourné et l'égalisation simple.** Quand deux situations sont vraies, le fil raconte la plus forte. Un but
  après la 86e minute garde toutefois sa propre phrase.
- **Le troisième changement est choisi sans tirage au hasard**, d'après la journée et la minute.
- **Trois phrases de blessure réécrites** pendant les vérifications : on ne comprenait pas assez vite que l'homme sortait blessé.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra aussi mentionner `annoteBanc` et `APRES_BANC`.

### Vérifications
- Les 130 harnais du dossier sont passés. Un seul a rougi, celui des blessures, à cause des trois phrases ci-dessus. Après correction, il est vert
  trois fois de suite. Ont été relancés ensuite, tous verts : répétitions, principal, banc, coupes, multiplex, accord 3D, match 3D, fraîcheur, arrêts, moment, effectif.
- La section M du harnais répétitions recompte la remontée et la première occasion dans le fil affiché, et vérifie le troisième changement.
- Buts par match, trois séries de 9 120 matchs, avant puis après : 2,317 et 2,306 ; 2,323 et 2,346 ; 2,344 et 2,316. Pas d'écart réel.
- Fantôme : 20 carrières vertes (graine 20261232). La graine 20261229 redonne l'anomalie de Nantes déjà décrite dans « Repéré, pas touché ».
- Sept matchs relus en entier, de 1991 à 2013, en France, en Angleterre et en Italie, plus toutes les phrases du fil retouchées, avec des noms de clubs difficiles.

## Cinquième passage (28 décembre 2026, le soir)

**121 phrases neuves**, qui s'ajoutent aux 360 des passages précédents. D'abord les lignes les plus lues (buts, tirs manqués, arrêts), puis les
familles restées pauvres, puis ce que le fil ne disait pas encore : l'expulsion, l'équipe à dix, l'équipe enfermée dans son camp.

| Famille | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| but en jeu ouvert | 47 | 60 | 23 | 29 |
| tir manqué | 26 | 39 | 27 | 40 |
| arrêt du gardien | 29 | 38 | 30 | 39 |
| corner d'un seul tenant | 13 | 22 | 21 | 37 |
| suite d'un corner | 25 | 29 | 20 | 23 |
| carton jaune | 45 | 52 | 19 | 22 |
| sauvetage d'un défenseur | 33 | 37 | 20 | 23 |
| ambiance | 52 | 58 | 22 | 25 |
| coup franc | 27 | 31 | 22 | 25 |
| action qui meurt | 26 | 29 | 24 | 27 |
| choc et soins | 18 | 20 | 25 | 28 |
| but sur contre | 9 | 11 | 35 | 41 |
| contre arrêté | 7 | 9 | 54 | 70 |
| contre raté | 9 | 12 | 75 | 90 |
| entame de match | 3 | 8 | 27 | 66 |
| zéro à zéro qui dure | 3 | 7 | 39 | 85 |
| fin serrée à égalité | 5 | 7 | 90 | 107 |
| temps clair | 8 | 11 | 24 | 32 |
| le fil, après une occasion (4 situations) | 0 | 12 | | |
| le fil, après un rouge (7 situations) | 0 | 14 | | |

Mesure : 2 850 matchs avant, 2 850 après, même graine. Plus aucune famille ne se redit en moins de 22 matchs, contre 19 avant.

### Ce que le fil remarque de nouveau
- **Après un rouge** (`APRES_ROUGE`) : le deuxième expulsé de la même équipe, un expulsé de chaque côté, l'expulsion dans la première demi-heure,
  celle des dix dernières minutes, l'équipe réduite qui mène, qui perd, ou qui est à égalité. Rien pour un gardien : la ligne suivante dit déjà qui prend les gants.
- **Après une occasion** (`APRES_OCC`) : l'équipe à dix qui tient (un match sur 31), l'équipe à dix qui attaque (un sur 31), la première occasion
  qui arrive après la 35e minute (un sur 11), et l'équipe enfermée dans son camp (un sur 18). Cette dernière demande quatre actions d'un côté et aucune de l'autre en douze minutes.

### Dix exemples
1. « Crochet de {A}. Le défenseur part acheter le journal, le ballon part au fond. BUUUT ! »
2. « Face à face, {A} attend que le gardien bouge. Le gardien bouge. BUT ! »
3. « {A} frappe de toutes ses forces. Le ballon quitte le terrain, puis la tribune, puis probablement la commune. »
4. « Seul devant le gardien, {A} essaie de passer entre les jambes. Elles étaient fermées. »
5. « Le rebond est pour {A}, tout près du but. Il l'envoie en tribune, comme un très bon défenseur. »
6. « Un spectateur avait promis un festival à son beau-frère. Il y a zéro à zéro, et le beau-frère ne dit rien, mais il regarde. »
7. « {A} demande le une-deux. Il donne le un, il n'y a pas de deux. Ballon pour {D}. »
8. « Un virage a sorti une immense banderole. Elle est à l'envers, et personne ne veut être le premier à le dire. »
9. « Saint-Étienne a un joueur de plus et ne sait pas encore où le mettre. »
10. « Se faire expulser si près de la fin, c'est quitter le restaurant juste avant le dessert. »

### Choix faits
- **Les changements ne disent toujours rien du score.** Le jeu remplace poste pour poste. « Un défenseur entre pour protéger l'avance » serait donc
  presque toujours faux. L'idée est abandonnée, sauf si le banc change un jour de règle.
- **Le duel feuilleton est abandonné** : le jeu ne sait pas quels joueurs se marquent, la phrase inventerait.
- **On ne dit pas « à neuf »** après un deuxième rouge : un blessé non remplacé rendrait le compte faux.
- **Trois phrases anciennes corrigées.** « Laisse les siens à dix » pouvait sortir sur le deuxième expulsé. « Face à le gardien » n'est pas français.
  « Plus que Auxerre » non plus.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra mentionner `APRES_ROUGE`.

### Vérifications
- Les 129 harnais du dossier sont passés, tous verts. Cinq phrases ont été retouchées ensuite. Les six demandés, l'accord 3D et le match 3D
  ont été relancés, tous verts.
- La section M du harnais répétitions recompte les onze nouvelles situations dans le fil affiché, sans passer par le code du jeu.
- Buts par match, à graines égales, trois séries de 8 550 matchs : 2,460 puis 2,452 ; 2,246 puis 2,244 ; 2,295 puis 2,287. Pas d'écart réel.
- Fantôme : deux fois 20 carrières (graines 20261230 et 20261231), tout est vert.
- Six matchs relus en entier, dont cinq de 2003 à 2017, en France, en Angleterre et en Italie. Plus trois extraits de chaque nouvelle situation.

## Quatrième passage (27 décembre 2026, le soir)

**109 phrases neuves**, qui s'ajoutent aux 251 des passages précédents. Deux chantiers : les familles qui se répétaient le plus vite, et un
fil qui remarque aussi ce qui revient hors des buts.

| Famille | Avant | Après | Matchs avant redite, avant | après |
|---|---|---|---|---|
| carton jaune | 32 | 45 | 13 | 19 |
| sauvetage d'un défenseur | 24 | 33 | 15 | 21 |
| suite d'un corner | 21 | 25 | 17 | 20 |
| coup franc | 23 | 27 | 18 | 21 |
| action qui meurt | 20 | 26 | 19 | 24 |
| hors-jeu | 17 | 23 | 19 | 26 |
| ambiance | 46 | 52 | 19 | 22 |
| choc et soins | 15 | 18 | 21 | 25 |
| poteau | 8 | 10 | 22 | 27 |
| but refusé | 7 | 8 | 27 | 30 |
| temps clair | 6 | 8 | 18 | 23 |
| pluie | 6 | 8 | 38 | 51 |
| boue | 4 | 7 | 45 | 81 |
| vent | 4 | 8 | 46 | 88 |
| froid | 5 | 7 | 55 | 69 |
| été indien | 4 | 10 | 56 | 157 |
| brouillard | 3 | 7 | 67 | 158 |
| neige | 4 | 7 | 174 | 318 |
| le fil remarque (8 situations, ci-dessous) | 0 | 25 | | |
| mi-temps à zéro à zéro avec des occasions | 4 | 8 | | |

Mesure : 3 000 matchs avant, 3 000 après, même graine, toutes les journées de la saison. Plus aucune famille ne se redit en moins de 18 matchs.

### Le fil remarque ce qui revient
`APRES_OCC`, lu par `annoteFil`, glisse une phrase après une occasion, un corner ou un hors-jeu : l'entrant qui se montre tout de suite, le joueur
qui a une deuxième puis une troisième occasion, le gardien qui arrête tout, l'équipe qui attaque sans marquer, les corners qui s'additionnent,
l'attaque qui retombe dans le piège du hors-jeu. `APRES_JAUNE` gagne l'entrant averti à peine arrivé. En tout, 2,1 phrases de mémoire par match, contre 1,9 avant.

### Dix exemples
1. « {A} rate l'immanquable, tombe à genoux... puis aperçoit le drapeau. Hors-jeu : rarement un homme aura été aussi content de l'être. »
2. « Le mur est à neuf mètres, dit l'arbitre. À sept, dit {A}. À côté, dit le ballon. »
3. « {A} prend le ballon, l'homme et un bout de pelouse. L'arbitre met jaune, le jardinier aurait mis rouge. »
4. « Un ailier est parti dans le couloir il y a deux minutes. On est toujours sans nouvelles. » (brouillard)
5. « La mascotte a retiré sa tête pour respirer. Dans la tribune familiale, trois enfants viennent de grandir d'un coup. » (à partir de 1998)
6. « {A} joue le une-deux avec l'arbitre, bien malgré lui. L'arbitre ne rend pas le ballon, et {D} non plus. »
7. « Frappe de {A} contrée, reprise contrée, troisième essai contré. Devant le but de {D}, on a monté un mur sans permis. »
8. « {A} est à terre, il a très mal. Le ballon passe tout près, et il n'a plus mal du tout. »
9. « Les papiers gras de la tribune ont pris possession du rond central. Ils défendent bien, et en bloc. » (vent)
10. « Encore Anderson. Il est dans tous les coups, il ne lui manque que le bon. »

### Choix faits
- **Une mi-temps pleine de frayeurs n'est plus « fermée ».** Le résumé ne comptait que les tirs. Il disait « les deux gardiens auraient pu lire le
  journal » après une barre transversale et deux sauvetages. Il compte maintenant aussi les poteaux, les buts refusés, les sauvetages et les coups francs.
- **Pas de chiffre quand il peut être faux.** Le fil dit « encore » plutôt que « le troisième corner », parce qu'un arrêt du gardien peut avoir
  raconté un corner de plus sans l'annoncer.
- **L'ancien fil de coupe est abandonné.** Les étapes précédentes voulaient l'enrichir. Vérification faite, les soirs de coupe passent déjà par le moteur
  du championnat, mémoire du fil comprise. `genEvCoupe` ne sert plus qu'en secours. Ses six phrases plates (`COUPE_AMB`) sont remplacées par
  l'ambiance du championnat. Au passage, un arrêt pouvait y porter la pastille d'un tir raté : c'est corrigé.
- `const VERSION` et `CLAUDE.md` n'ont pas bougé. À la mise en ligne, `CLAUDE.md` devra mentionner `APRES_OCC` et la disparition de `COUPE_AMB`.

### Vérifications
- Les 128 harnais du dossier sont passés. Un seul a rougi, l'accord 3D : il prenait un « tacle glissé » de défenseur pour un carton. La phrase a été réécrite, et ce harnais relancé est vert.
  Ont été relancés après cette retouche, tous verts : répétitions, principal, banc, blessure, coupes, multiplex, accord 3D, match 3D.
- La section M du harnais répétitions recompte les nouvelles situations dans le fil affiché, et vérifie la minute d'entrée des remplaçants.
- Buts par match, à graines égales, trois séries de 8 000 matchs : 2,357 puis 2,327 ; 2,202 puis 2,205 ; 2,370 puis 2,359. L'écart moyen est
  de un centième, dans le bruit de la mesure. Aucune de ces phrases ne touche au score.
- Fantôme : 20 carrières vertes (graine 20261228). Une deuxième série (graine 20261229) donne une anomalie, décrite dans « Repéré, pas touché ».
- Six matchs relus en entier, tous de la saison 1995-96. La relecture sur une saison récente reste à faire.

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
- https://www.sofoot.com/articles/en-direct-losc-bayern-munich
- https://www.sofoot.com/articles/en-direct-olympique-lyonnais-lillestrom
- https://www.sofoot.com/articles/en-direct-arsenal-manchester-city-2026-11
- https://www.sofoot.com/articles/en-direct-auxerre-marseille-2026
- https://www.sofoot.com/articles/en-direct-ol-monaco-2026
- https://www.sofoot.com/articles/en-direct-marseille-le-mans
- https://www.sofoot.com/articles/en-direct-rb-leipzig-lens
- https://www.sofoot.com/articles/en-direct-psg-as-roma
- https://www.sofoot.com/articles/en-direct-toulouse-paris-saint-germain
- https://www.sofoot.com/articles/en-direct-marseille-levski-sofia
- https://www.sofoot.com/articles/en-direct-nice-psg-2026-11
- https://www.sofoot.com/articles/en-direct-rennes-lille-2026-11
- https://www.sofoot.com/articles/en-direct-italie-france-2026
- https://www.sofoot.com/articles/en-direct-lille-lyon-2026-11
- https://www.sofoot.com/articles/en-direct-atletico-fc-barcelone
- https://www.sofoot.com/articles/en-direct-lens-marseille-2026
- https://www.sofoot.com/articles/en-direct-france-turquie-2026
- https://www.sofoot.com/articles/en-direct-lens-come
- https://www.sofoot.com/articles/en-direct-psg-lorient-2026-11
- https://www.sofoot.com/articles/en-direct-psg-troyes
- https://www.sofoot.com/articles/en-direct-bodo-glimt-lille
- https://www.sofoot.com/articles/en-direct-lille-lens-2026-10
- https://www.sofoot.com/articles/en-direct-villarreal-psg
- https://www.sofoot.com/articles/en-direct-le-havre-psg-2026
- https://www.sofoot.com/articles/en-direct-real-sociedad-lyon
- https://www.sofoot.com/articles/en-direct-om-toulouse-2026

Les pages 1, 2 et 3 sont toutes lues (vérifié le 31 décembre). La suite se lit à l'adresse sofoot.com/lives/page/4 (« ?page=4 » rend la première).
En page 4, il reste : bayer-leverkusen-marseille, psg-lyon-2026 et barcelone-real-madrid-2026, tous précédés de « en-direct- ».
Ces matchs peuvent avoir servi au lot 2, qui a dépouillé 55 directs sans noter leurs adresses.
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
- Le changement commenté pour ce qu'il dit de l'entraîneur : un défenseur qui entre, annoncé comme une audace.
- Le décompte des tirs cadrés, donné pour souligner l'ennui.
- Le premier tir d'une équipe salué alors qu'il est raté : au moins, il compte.
- L'information parfaitement inutile, donnée avec sérieux, puis assumée comme telle.
- Les deux mêmes joueurs qui se cherchent depuis le coup d'envoi, suivis comme un feuilleton.
- L'équipe à dix qui joue mieux qu'à onze.
- La question absurde posée en plein temps mort, dont la réponse tombe deux minutes plus tard, sur une vraie action.
- Le compliment à l'envers : saluer la technique d'une passe qui finit hors du terrain.
- L'anecdote sans rapport, suivie d'excuses parce qu'il n'y a pas d'occasions.
- Le petit promu mené de deux buts qui continue de jouer, pris au sérieux de plus en plus tard.
- L'image qui résume une mi-temps entière : un long débordement pour gagner une simple touche.
- Le joueur qui fête un corner concédé comme un but.
- Le carton pris par un joueur remplacé dans la minute.
- L'obsession vestimentaire : un maillot jugé affreux au début, dont on reparle à chaque dégagement.
- Le jugement sévère sur un joueur, puis la parenthèse ajoutée après coup : il marque trois minutes plus tard.
- La petite victoire saluée comme un exploit : le plus faible a eu le ballon pendant deux minutes.
- L'histoire refaite au conditionnel : si ce geste-là rentrait, on ne parlait plus que de ça.
- Le tireur qui glisse au moment de frapper, commenté avec beaucoup de compréhension.
- Le corner qui ne donne rien, remarqué parce que, d'habitude, l'équipe en tire une occasion.
- Le joueur qui rate tout seul face au but, puis se rattrape quelques minutes après.
- Le but annulé que personne ne comprend, et la question posée à la cantonade.
- L'entraîneur qui contrôle le ballon au bord de la touche, plus applaudi que ses joueurs.
- Le vœu d'un beau spectacle formulé à la reprise, puis regretté dix minutes plus tard.
- Le bon point et le mauvais point de la même action, donnés à la suite.
- Le tir si mou qu'il est compté comme une passe au gardien.
- L'attaquant qui s'écroule dans un duel, et l'arbitre qui ne s'y laisse pas prendre.
- Les tirs trop hauts d'une même équipe, attribués à un compte à régler avec la tribune derrière le but.
- La déroute vécue de l'intérieur : le commentateur manque d'idées en même temps que la défense, et finit par parler d'autre chose.
- L'exploit à l'envers : un quart d'heure sans encaisser, salué comme une performance.
- Le gardien seul debout au milieu du naufrage, loué à chaque arrêt pendant que les autres sont oubliés.
- Le décompte des tentatives d'un même attaquant, tenu jusqu'au but qui l'arrête enfin.
- Le match si terne qu'on donne rendez-vous dans un mois pour vérifier que tout le monde l'a oublié.
- Le ballon qu'on ne tire pas : l'équipe si à l'aise dans la surface qu'elle en oublie de frapper.
- Le remplaçant célèbre filmé sur le banc, attendu toute la soirée, puis buteur.
- Le match joué dès le premier quart d'heure : le commentateur cherche de quoi parler pendant l'heure qui reste.
- Les buts qui tombent trop vite pour être racontés, résumés ensuite d'un bloc.
- L'œil sur un autre terrain : le commentateur avoue suivre surtout le match d'à côté, et en donne les buts.
- Le score très lourd où la petite embellie des battus réveille le stade pendant une minute.
- Le gardien sans réputation qui arrête tout, et dont le prénom devient un cri.
- Le changement apprécié pour une raison étrangère au football : le nom du sortant était difficile à écrire.
- Le coup de sifflet final ou la décision de l'arbitre expliqués par son envie de rentrer chez lui tranquille.
- La promesse prudente à la pause : la suite sera meilleure, ou du moins on l'espère.

## Situations que le jeu ne raconte pas encore
- Le penalty du match, raconté avant et après (il n'existe qu'à la 90e).
- Le ballon perdu bêtement sur une touche, juste après un carton.
- Le petit club en coupe, seulement quand c'est vrai.
- Le match plié avant la demi-heure, avec trois buts d'écart. Le jeu ne parle d'un score lourd qu'à partir de la 60e.
- Les nouvelles d'un autre terrain, si le jeu connaît le score au bon moment.

## Familles encore pauvres
- Le carton jaune (66 phrases) et l'annonce du corner (32) : 27 matchs. Puis la seconde phrase du centre (28), celles de la frappe simple et du centre (29).
- La suite d'un corner (36), l'ambiance (73), le sauvetage (50), l'action qui meurt (34) et le but en jeu ouvert (60), autour de 30 matchs.
- Tout est maintenant au même niveau. Ajouter partout rapporte de moins en moins : il vaut mieux remplacer les phrases faibles.

## Repéré, pas touché
- Un but contre son camp peut recevoir une passe décisive.
- Le fantôme a signalé, graine 20261229, carrière 11 (Toulouse 2013-14, journée 9), que Nantes « parle de sa Coupe d'Europe sans la jouer ». Cela vient des
  déclarations de presse, que cette branche ne modifie pas. La cause n'a pas été cherchée. Le même tirage sur la version d'avant n'a rien signalé, mais
  les carrières n'y sont pas les mêmes.
- Le harnais des formations rougit de temps en temps, sans rapport avec les commentaires. Il compte les équipes qui ferment le jeu chez le plus fort,
  et en exige six. Sur 25 lancements, il rougit 3 fois sur `main` et 5 fois ici. L'écart est dans le hasard. Le seuil serait à revoir.
- Le harnais des effectifs rougit de temps en temps : il trouve un club sous le nombre minimal de joueurs. Il rougit aussi sur `main`. En deux séries de
  80 lancements, il a rougi 6 fois sur `main` et 13 ou 14 fois ici. Dans la plus grande série, c'est 5 contre 8 sur 60. Ce passage ne touche à aucun effectif,
  donc le hasard est l'explication la plus probable, mais ce n'est pas prouvé. À revérifier avant la mise en ligne.

## Prochaine étape
1. Relire les grandes familles avec sévérité, et remplacer les phrases les plus plates plutôt que d'en ajouter.
2. Le match plié avant la demi-heure : une phrase du fil ou de l'état du match.
3. Revérifier le harnais des effectifs, puis décider de la mise en ligne des passages six à neuf. Elle attend l'accord de Vincent.
4. Lire la fin de la page 4, puis la page 5.
