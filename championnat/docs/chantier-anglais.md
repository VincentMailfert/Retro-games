# Chantier : la version anglaise de Multiplex

Demandé par Vincent le 23 décembre 2026. Tout vit sur la branche `chantier/anglais`. Rien n'est en ligne, et le jeu français n'a pas bougé d'une lettre.

## Où on en est (30 décembre 2026)

Le jeu entier se joue en anglais, du choix du club à la fin de la carrière. Il reste 59 textes sans traduction, et c'est voulu pour presque tous : ils concernent le compte en ligne et le parrainage, éteints dans la version anglaise (voir les décisions plus bas).

| Zone | Textes traduits | Part des textes | Part des caractères |
|---|---|---|---|
| Accueil et choix du club | 325 / 325 | 100 % | 100 % |
| Match et téléscripteur | 1473 / 1474 | 100 % | 100 % |
| Classement et effectif | 470 / 470 | 100 % | 100 % |
| Mercato | 245 / 245 | 100 % | 100 % |
| Club et finances | 803 / 803 | 100 % | 100 % |
| Coupes et Europe | 277 / 279 | 99 % | 100 % |
| Incidents, arcs et presse | 1079 / 1079 | 100 % | 100 % |
| Fin de saison et carrière d'entraîneur | 150 / 150 | 100 % | 100 % |
| Présentation des saisons | 138 / 138 | 100 % | 100 % |
| Boutique, défis et trophées | 91 / 91 | 100 % | 100 % |
| Compte et parrainage (masqués en anglais) | 1 / 57 | 2 % | 1 % |
| divers | 209 / 209 | 100 % | 100 % |
| **Total** | 5261 / 5320 | 99 % | 99 % |

Écrans finis : accueil, choix du club et des 69 saisons, mot d'ouverture, match en direct et téléscripteur, stade en 3D, classement, effectif, fiche d'un joueur, mercato, club, travaux, finances, coupes, Europe, incidents, arcs, presse, bilan de saison, carrière d'entraîneur, salle des trophées, boutique, partage.

## Comment ça marche, et pourquoi

Le fichier `index.html` change tous les jours. Une copie traduite à la main serait donc périmée dès le lendemain. Il n'y a pas de copie : un programme lit le `index.html` du jour, y retrouve chaque texte, le remplace par sa traduction rangée dans `championnat/anglais/dico/`, et écrit une page anglaise complète. Le fichier français n'est jamais modifié.

Le programme ne cherche pas les phrases au hasard : il lit le code comme le ferait un navigateur (avec Acorn, un petit outil libre rangé dans le dossier). C'est plus sûr qu'un « rechercher et remplacer », qui aurait abîmé le code ou traduit un mot au mauvais endroit.

Quatre commandes suffisent, à lancer depuis `championnat/` :

- `node anglais/anglais.cjs construit` fabrique la page dans `anglais/sortie/` (dossier jamais envoyé sur GitHub).
- `node anglais/anglais.cjs manquants` liste les textes français sans traduction. Un texte oublié reste en français à l'écran, il ne casse rien.
- `node anglais/anglais.cjs orphelines` liste les traductions qui ne servent plus, parce que la phrase française a changé.
- `node anglais/anglais.cjs bilan` compte la part traduite.

Pour ajouter des traductions : `manquants "motif" lot.json` numérote les textes, on écrit un fichier de lignes `numéro|traduction`, puis `ajoute lot.json nom-du-dico fichier.txt` les range. Cette commande refuse un trou oublié et le tiret long.

**Les phrases à trous.** `{0}` est un trou, `<1>…</1>` une mise en gras. `{p:0|1 game|% games}` choisit entre singulier et pluriel. `{o:0}` écrit 1st, 2nd, 3rd. `{t:0}` retire un article français. Quand un même mot français a deux sens, la clé porte le nom de l'endroit : `genSponsors::Signer` se dit « Sign », alors que « Signer » pour un joueur se dit « Sign him ».

**Les réglages.** `anglais/reglages.cjs` porte les retouches de code (12,500 au lieu de 12 500, 3.5M au lieu de 3,5 M). Si `index.html` change à l'un de ces endroits, la fabrication s'arrête et dit lequel.

## Vérifier

- `node anglais/joue-anglais.cjs [dossier] [saison] [club]` joue un vrai match sur téléphone et sur ordinateur, prend des captures et liste ce qui cloche.
- `node anglais/fantome-anglais.cjs --toutes` lâche le joueur fantôme sur la version anglaise et liste les phrases françaises qui restent. Ses contrôles qui lisent des mots français sonnent à tort (« tableau des buteurs », « article ») : c'est noté en tête du fichier.

Passage du 30 décembre : 181 saisons jouées en anglais dans toutes les époques et les trois pays, aucun plantage, aucun « undefined », plus aucune phrase française dans les écrans, les dépêches et la presse. Leeds 1995-96 et Lens 1998-99 joués au navigateur dans les deux tailles, sans faute. Le stade en 3D a été vérifié sur un match, il choisit bien ses actions. Côté français, `index.html` est identique à celui de main ; le harnais principal et huit autres harnais (sauvegardes, répétitions, stade 3D, mesure, compte, moments, banc, textes d'Angleterre) sont verts.

## Les choix faits

1. **Des sauvegardes à part.** Tout ce que la page anglaise écrit dans le navigateur porte le préfixe `multiplex_en:`. Une partie anglaise ne peut ni lire ni abîmer une partie française.
2. **Des statistiques à part.** Les étapes du parcours partent sous `en/parcours/…`. Attention, le miroir de la base (la revue du lundi) ne reçoit rien de la version anglaise.
3. **Le compte en ligne et le parrainage sont éteints.** Sinon une carrière anglaise se serait mêlée aux françaises dans le même compte.
4. **L'accueil s'ouvre sur l'Angleterre de 1995-96.** La France et l'Italie restent à un clic.
5. **La phrase française reste cachée sous chaque commentaire du direct.** Le stade en 3D choisit ses animations en lisant les mots français. Sans cela, il aurait fallu réécrire le stade.
6. **On adapte, on ne traduit pas.** Les blagues intraduisibles sont remplacées par d'autres du même genre. Josiane devient Mrs Josephs et Gégé devient Reg Bremner. Les marques, les noms de clubs français et les villages inventés de la Coupe de France restent en français : c'est leur charme.
7. **Les noms de clubs étrangers sont ceux qu'emploie un Anglais** : AC Milan, Napoli, Red Star Belgrade. Ceux des listes du recruteur sont dans `anglais/clubs-etrangers.json`.

## Le glossaire

Le ton : léger, un peu moqueur, jamais méchant, comme un commentateur du samedi après-midi. Anglais britannique. Un club est un pluriel (« Leeds are top »). Guillemets “ ”. Jamais de tiret long.

| Français | Anglais |
|---|---|
| Le plaisir du foot rétro (slogan) | Retro football, full volume |
| Laisser la magie opérer | Leave it to fate |
| Choisir mon club | Pick my club |
| Carrière d'entraîneur | Manager career |
| Salle des trophées, défis, boutique | Trophy room, challenges, shop |
| Match, Équipe, Club, Compétitions | Match, Team, Club, Comps |
| Effectif, mercato | Squad, transfers |
| Journée, J12 | Matchday, MD 12 |
| Mercato d'été ouvert | Summer window open |
| Le recruteur | The scout |
| Téléscripteur | Vidiprinter |
| Multiplex (le soir de match) | Around the grounds |
| Coup d'envoi, mi-temps, coup de sifflet final | Kick-off, half time, full time |
| Temps additionnel, prolongations, tirs au but | Added time, extra time, penalties |
| Prudent, équilibré, offensif | Cautious, balanced, attacking |
| Banc, compos | Bench, teams |
| Titulaire, remplaçant | Starter, substitute |
| Gardien, défenseur, milieu, attaquant | Goalkeeper, defender, midfielder, attacker (lettres G, D, M, A) |
| Note, forme, moral | Rating, fitness, morale |
| Vestiaire, tribunes | Dressing room, stands |
| Président, trésorier | Chairman, treasurer |
| Trésorerie, budget | Bank, transfers |
| Montée, descente, maintien | Promotion, relegation, survival |
| Diff., Pts, J | GD, Pts, P |
| Petit Poucet | The minnows, the giant-killers |
| 32es, 16es, 8es de finale | Round of 64, round of 32, round of 16 |
| Coupe de France, Serie A, Division 1 | inchangés |
| Coupe des clubs champions, Coupe des coupes | European Cup, Cup Winners' Cup |
| Débrief | Debrief |

## Ce qui attend une décision de Vincent

1. **L'adresse.** Tout est prêt pour `multiplex.club/en/`. C'est le plus simple, et je le recommande. Un défaut : les deux versions se partagent la mémoire du navigateur, que quatre carrières remplissent presque. Quelqu'un qui joue beaucoup dans les deux langues verra donc plus tôt le message « mémoire pleine ». Rien n'est effacé, mais la partie en cours ne s'enregistre plus tant qu'il n'a pas fait de place. Une adresse comme `en.multiplex.club` aurait sa propre mémoire, mais demande un réglage chez OVH et un autre hébergement.
2. **Le compte en ligne en anglais.** Soit on le laisse éteint au lancement (recommandé), soit on ajoute la langue de chaque carrière dans la base, puis on traduit les 56 textes, les emails et la page de confidentialité.
3. **Le passage d'une langue à l'autre.** Il n'y a encore aucun lien entre les deux versions. Un petit « English » au pied de l'accueil français suffirait, mais il touche `index.html`, donc il attend ton accord.
4. **Le slogan**, « Retro football, full volume », et l'onglet « Comps ». Les deux te plaisent-ils ?
5. **Une relecture par un Anglais.** Les textes ont été écrits et relus par Claude seul. Une heure avec un amateur de foot britannique vaudrait de l'or sur les commentaires du direct.

## Mettre en ligne, le jour venu

Fusionner la branche, puis ajouter une ligne à `.github/workflows/publication.yml`, juste après la copie du jeu :

    node championnat/anglais/anglais.cjs construit _site/en/index.html

La version anglaise se refabriquera alors toute seule à chaque publication. Un risque à connaître : si `index.html` change à l'endroit d'une retouche, cette ligne s'arrête en erreur et bloquerait la mise en ligne du jeu français. Il faudra donc la rendre non bloquante (ajouter `|| true`), ce qui laisserait la page anglaise absente jusqu'à la réparation.

## Limites connues

- Les textes français ajoutés à `index.html` après ce chantier sortiront en français jusqu'à leur traduction. `manquants` les donne.
- Si le joueur recharge la page au milieu d'une partie, le stade en 3D peut jouer une action passe-partout pour les phrases déjà écrites.
- La page de confidentialité n'existe qu'en français. Le lien anglais y mène quand même.
- Sur téléphone, un nom très long du mercato se coupe par « … », comme en français.
- Les pays pas encore ouverts (Allemagne, Espagne, Portugal) ont leurs étés traduits, mais n'ont pas été relus à l'écran.

## Prochaine étape

Refabriquer la page avec le jeu du jour, traduire les nouveautés, puis relire le direct à voix haute : c'est là qu'une phrase bancale se verra le plus. Ensuite, attendre les réponses de Vincent.
