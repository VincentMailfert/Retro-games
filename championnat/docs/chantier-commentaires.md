# Chantier : des commentaires bien plus variés

Demande de Vincent du 23 décembre 2026, pour ses congés. Le travail vit sur la branche `chantier/commentaires`.
Rien ne part sur `main`, donc rien n'est en ligne. Les textes de So Foot ne sont jamais recopiés ni rangés ici.

## Passage du 25 décembre 2026 (le premier)

**94 phrases neuves**, et une phrase fausse remplacée. Avant ce passage, un amateur relisait la même phrase de
hors-jeu tous les sept matchs. Il lui en faut maintenant dix-huit.

| Famille | Avant | Ajoutées | Après | Matchs avant de relire une phrase (avant → après) |
|---|---|---|---|---|
| hors-jeu | 6 | 9 | 15 | 7 → 18 |
| carton jaune | 16 | 11 | 27 | 7 → 12 |
| sauvetage d'un défenseur | 11 | 8 | 19 | 7 → 12 |
| choc et soins | 6 | 7 | 13 | 9 → 17 |
| suite d'un corner | 11 | 6 | 17 | 9 → 15 |
| corner d'un seul tenant | 9 | 4 | 13 | 15 → 21 |
| annonce d'un corner | 5 | 2 | 7 | non mesuré |
| ambiance | 25 | 10 | 35 | 10 → 14 |
| coup franc | 15 | 6 | 21 | 11 → 16 |
| action qui meurt | 17 | 3 | 20 | 17 → 18 |
| poteau | 6 | 2 | 8 | 18 → 23 |
| but refusé | 5 | 2 | 7 | 18 → 24 |
| état du match (reprise, creux, fin serrée, écart) | 15 | 11 | 26 | très variable |
| état du match, deux moments nouveaux | 0 | 6 | 6 | 27 et 43 |
| temps clair, pluie, froid | 10 | 7 | 17 | 8 → 18 pour le temps clair |

Mesure : 400 matchs avant, 400 après. Chiffres arrondis, le hasard les fait bouger d'un point ou deux.

### Les deux moments que le direct ne racontait pas
- **L'entame** : de la 3e à la 12e minute, tant que personne n'a marqué.
- **Le zéro à zéro qui dure** : de la 30e à la 44e minute, tant que personne n'a marqué.

### Dix exemples
1. Hors-jeu de {A}. Le passeur lui reproche d'être parti trop tôt, il reproche au passeur d'avoir donné trop tard. Ils ont raison tous les deux.
2. {A} réclame un carton pour l'adversaire en agitant la main. Il en obtient un, mais c'est le sien.
3. Trois défenseurs se jettent devant {A}. Le premier rate, le deuxième aussi, le troisième détourne. Voilà pourquoi ils étaient trois.
4. {A} se tient le visage, puis le genou, puis de nouveau le visage. Le soigneur attend qu'il se décide.
5. {A} compte ses pas, les recompte, s'élance... et sa frappe est contrée par le mur. Toute cette géométrie pour ça.
6. Un père explique le hors-jeu à son fils au premier rang. Autour d'eux, trois adultes écoutent aussi.
7. Un entraîneur a crié quelque chose de très important. Son latéral a levé le pouce. Il n'a rien entendu.
8. Le jardinier a bien travaillé : le ballon roule droit, ce sont les passes qui partent de travers.
9. L'entraîneur qui mène demande combien de temps il reste. On lui répond. Il redemande.
10. La transversale renvoie la frappe de {A}. Dans les tribunes, on a crié but, puis autre chose.

### Trois petites corrections au passage
- « Les vingt-deux acteurs reviennent. Un changement de chaque côté… » disait presque toujours faux : elle est remplacée.
- « Trois ans que c'est interdit à la main » (la passe en retrait) ne sort plus à partir de la saison 2000-01.
- « Lob parfait de X ! le gardien recule » : la majuscule manquait après un point. Elle est remise (`fmtC`).

### Contrôles
- Syntaxe bonne. Harnais verts : répétitions, principal, banc, blessure, coupes, multiplex, et aussi l'accord entre
  l'image et le texte (`harness-accord3d.cjs`) et le match en 3D.
- Buts : 2,45 par match avant, 2,41 après, en moyenne sur six séries de 15 120 matchs de chaque côté. Une série seule va
  de 2,37 à 2,47 : l'écart est du hasard, et ces phrases ne touchent pas au score.
- Joueur fantôme : deux séries de vingt carrières, tout est vert (graines 226425576 et 20261225).
- Quatre matchs relus en entier. Une phrase réécrite : deux blagues d'école pouvaient tomber dans le même match.

### Bloqué ou à signaler
- **L'envoi sur GitHub a été refusé** pendant ce passage : le dépôt n'était pas dans la liste autorisée de la tâche
  planifiée. Le travail a été remis à Vincent en fichier.
- **Sur le jeu d'avant ce passage**, le fantôme a sonné une fois : l'achat de L. Huard débite 1 850 000 au lieu de
  1 600 000. À rejouer sur `main` : `node fantome.cjs --graine 226425576 --carrieres 6 --saisons 3`. Pas étudié ici.
- Deux phrases anciennes vieillissent mal, pas touchées : la « machine » du hors-jeu qu'on aura « un jour » (dès 2018 elle
  existe), et « Trois ans que c'est interdit à la main », fausse aussi avant 1995.

## Ce que les directs ont appris (procédés, sans citation)
- L'ennui assumé : quand il ne se passe rien, le commentateur parle de son ennui, et c'est souvent le plus drôle.
- Le conseil donné au joueur, comme depuis un canapé, et le reproche fait à un joueur par son prénom.
- La vie autour du terrain : panneau publicitaire heurté, gens dans les tribunes, goûter de la mi-temps.
- Le choc entre deux coéquipiers, chacun accusant l'autre de ne pas avoir parlé.
- La promesse démentie : on annonce que le match va s'animer, et rien ne vient.
- Le petit club reçu comme un roi en coupe, dont chaque corner est fêté.
- Une équipe qui n'arrive plus à sortir de son camp, un latéral qui vit un calvaire face au même ailier.

### Directs déjà lus
- https://www.sofoot.com/articles/en-direct-lyon-marseille-2026
- https://www.sofoot.com/articles/en-direct-milizac-psg
- https://www.sofoot.com/articles/en-direct-stuttgart-lille
- https://www.sofoot.com/articles/en-direct-om-celta-de-vigo

(Les directs des lots 1 et 2 sont comptés dans `commentaires-lot1.md` et `commentaires-lot2.md`.)

## Familles encore pauvres
- Le carton du deuxième jaune : 2 phrases seulement.
- Les contres arrêtés (4), ratés (6) et réussis (6).
- Les fautes de gardien, jaune et rouge : 6 chacune.
- Le brouillard (3), le vent, la neige, la boue et l'été indien (4 chacun).
- Les annonces de changement : une seule tournure pour tous les changements ordinaires.
- Les jaunes restent la famille la plus relue, avec le sauvetage : douze matchs.

## Prochaine étape
1. Varier l'annonce des changements, sans casser les harnais qui lisent « entre à la place de ».
2. Étoffer les contres et le deuxième jaune.
3. Raconter une équipe enfermée dans son camp, et le petit club en coupe, seulement quand c'est vrai.
