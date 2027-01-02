# Chantier : la version anglaise de Multiplex

Demandé par Vincent le 23 décembre 2026. Tout vit sur la branche `chantier/anglais`. Rien n'est en ligne, et le jeu français n'a pas bougé d'une lettre.

## Où on en est (2 janvier 2027)

Le jeu entier se joue en anglais, du choix du club à la fin de la carrière. Il reste 58 textes sans traduction, et c'est voulu pour presque tous : ils concernent le compte en ligne et le parrainage, éteints dans la version anglaise (voir les décisions plus bas).

| Zone | Textes traduits | Part des textes | Part des caractères |
|---|---|---|---|
| Accueil et choix du club | 325 / 325 | 100 % | 100 % |
| Match et téléscripteur | 1474 / 1474 | 100 % | 100 % |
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
| **Total** | 5262 / 5320 | 99 % | 99 % |

Écrans finis : accueil, choix du club et des 69 saisons, mot d'ouverture, match en direct et téléscripteur, stade en 3D, classement, effectif, fiche d'un joueur, mercato, club, travaux, finances, coupes, Europe, incidents, arcs, presse, bilan de saison, carrière d'entraîneur, salle des trophées, boutique, partage.

## Comment ça marche, et pourquoi

Le fichier `index.html` change tous les jours. Une copie traduite à la main serait donc périmée dès le lendemain. Il n'y a pas de copie : un programme lit le `index.html` du jour, y retrouve chaque texte, le remplace par sa traduction rangée dans `championnat/anglais/dico/`, et écrit une page anglaise complète. Le fichier français n'est jamais modifié.

Le programme ne cherche pas les phrases au hasard : il lit le code comme le ferait un navigateur (avec Acorn, un petit outil libre rangé dans le dossier). C'est plus sûr qu'un « rechercher et remplacer », qui aurait abîmé le code ou traduit un mot au mauvais endroit.

Quatre commandes suffisent, à lancer depuis `championnat/` :

- `node anglais/anglais.cjs construit` fabrique la page dans `anglais/sortie/` (dossier jamais envoyé sur GitHub).
- `node anglais/anglais.cjs manquants` liste les textes français sans traduction. Un texte oublié reste en français à l'écran, il ne casse rien.
- `node anglais/anglais.cjs orphelines` liste les traductions qui ne servent plus, parce que la phrase française a changé.
- `node anglais/anglais.cjs bilan` compte la part traduite.
- `node anglais/anglais.cjs angle-mort` montre les tout petits bouts de texte que le bilan ne compte pas (« , J5 », « (finale) »). Le « 100 % » ne les voit pas : il faut les lire de temps en temps.

Pour ajouter des traductions : `manquants "motif" lot.json` numérote les textes, on écrit un fichier de lignes `numéro|traduction`, puis `ajoute lot.json nom-du-dico fichier.txt` les range. Cette commande refuse un trou oublié et le tiret long.

**Les phrases à trous.** `{0}` est un trou, `<1>…</1>` une mise en gras. `{p:0|1 game|% games}` choisit entre singulier et pluriel. `{o:0}` écrit 1st, 2nd, 3rd. `{t:0}` retire un article français. `{d:0}` met l'article d'un championnat s'il en prend un (« the Premier League », mais « Division One »). `{i:0}` met une minuscule. `{y:0}` change des mètres en yards. `{club:0}` garde le nom du club et retire la remarque qui le suit. `{places:0}` écrit les places européennes de l'année. Quand un même mot français a deux sens, la clé porte le nom de l'endroit : `genSponsors::Signer` se dit « Sign », alors que « Signer » pour un joueur se dit « Sign him ».

**Les réglages.** `anglais/reglages.cjs` porte les retouches de code (12,500 au lieu de 12 500, 3.5M au lieu de 3,5 M). Si `index.html` change à l'un de ces endroits, la fabrication s'arrête et dit lequel.

## Vérifier

- `node anglais/joue-anglais.cjs [dossier] [saison] [club]` joue un vrai match sur téléphone et sur ordinateur, prend des captures et liste ce qui cloche.
- `node anglais/fantome-anglais.cjs --toutes` lâche le joueur fantôme sur la version anglaise et liste les phrases françaises qui restent. Ses contrôles qui lisent des mots français sonnent à tort (« tableau des buteurs », « article ») : c'est noté en tête du fichier.

Pour relire les phrases remplies, avec de vrais noms et de vrais nombres : `TEXTES=releve.txt node anglais/fantome-anglais.cjs --toutes`. Le fichier contient une phrase par tournure, dépêches, presse, écrans et direct compris. C'est là que se cachent les fautes, pas dans le dictionnaire.

Passage du 2 janvier : toujours aucun texte nouveau dans le jeu français. J'ai relu environ un millier de phrases des écrans, des dépêches et de la presse, et un échantillon du direct, puis corrigé une quarantaine de textes :

- Après une victoire dans le Classique ou dans un derby entre deux villes, la presse écrivait « The city is yours ». Elle écrit maintenant « The bragging rights are yours ».
- Une vingtaine de présentations de clubs mettaient le club au singulier (« Lazio is counting its pennies »). Elles suivent maintenant l'usage anglais, le pluriel.
- L'alerte « coup à faire » renvoyait à un écran « FIXTURES » qui n'existe pas. Elle renvoie à « MATCH ».
- Trois phrases de gaffe du gardien commençaient par une minuscule après un point d'exclamation.
- « 3-3 agg. (pens)) », « F. Bououden…. » et l'espace en trop après un guillemet ouvrant ont disparu. « The Champions League 1993-94 » devient « The 1993-94 Champions League ».
- Le Via del Mare, la Vallée du Cher et les Costières prennent leur article.

Contrôles du 2 janvier : 69 carrières rejouées après la dernière correction, sans plantage ni phrase française. Manchester United 1998-99, Roma 1999-00, Leeds 1995-96, Paris 1995-96 et Lyon 2001-02 joués au navigateur dans les deux tailles, sans faute. `index.html` est celui de main et dix harnais sont verts (principal, sauvegardes, textes d'Angleterre et d'Italie, Angleterre, moments, banc, mesure, répétitions, match 3D).

Passage du 1er janvier : le jeu français n'avait toujours pas de texte nouveau. J'ai donc relu une bonne partie des phrases produites par 69 carrières et corrigé une douzaine de défauts :

- Les stades prennent leur article : « at the Parc des Princes », « at the Vélodrome ».
- « A FC Metz defender » devient « an FC Metz defender ». Même chose pour RC, SC, AS, LOSC et les autres sigles.
- Le président disait « You're holding on to survival by 10 points away ». Il dit maintenant « You have survival in your grasp, with the pack 10 points away ».
- L'écran Europe annonçait la Coupe des coupes en 2008. Il donne maintenant les vraies compétitions de l'année.
- « 1-1 on pens » devient « 1-1 then pens ». La prime de coupe ne vient plus de la « FA » en France et en Italie.
- « THE RIVIERA DERBY ! », « the D1 » et les doubles parenthèses du bilan sont réparés.

Contrôles du 1er janvier : 207 carrières après correction, trois pour chacune des 69 saisons, sans plantage ni phrase française. Stoke 2008-09, Juventus 2004-05, Lens 2015-16, puis Manchester City 2003-04, Cagliari 1995-96, Caen 1990-91 et Leeds 1990-91 joués au navigateur dans les deux tailles, sans faute. Une partie française ouverte avant une partie anglaise dans le même navigateur est restée identique, à la lettre près. `index.html` est celui de main et neuf harnais sont verts (principal, sauvegardes, textes d'Angleterre, Angleterre, moments, banc, mesure, répétitions, match 3D).

Passage du 31 décembre : le jeu français n'avait pas de texte nouveau. J'ai donc relu tous les textes, puis environ 6 600 phrases produites par des carrières entières. J'ai corrigé une quarantaine de défauts :

- Le premier écran proposait « Sign in » et ouvrait la fenêtre du compte, en français et sans serveur derrière. Le lien a disparu et la fenêtre ne peut plus s'ouvrir.
- « Relegated to the Division One », « 1 matchdays », « J5 », « a first goal for W. Rooney for England » et d'autres phrases bancales sont réparées.
- Les distances sont en yards, comme dans la bouche d'un commentateur anglais.
- Dix-huit villes de petits clubs étrangers étaient en français (Douvres, Lisbonne, Bénévent).
- La page de confidentialité existe en anglais, avec un lien « Privacy » au pied de l'accueil.

Contrôles du 31 décembre : deux fois 69 carrières dans toutes les époques, sans plantage ni phrase française. Leeds 1995-96 et Naples 1990-91 joués au navigateur dans les deux tailles, sans faute. Côté français, `index.html` est identique à celui de main, et sept harnais sont verts (principal, sauvegardes, mesure, compte, moments, banc, Angleterre).

Passage du 30 décembre : 181 saisons jouées en anglais dans toutes les époques et les trois pays, aucun plantage, aucun « undefined », plus aucune phrase française dans les écrans, les dépêches et la presse. Leeds 1995-96 et Lens 1998-99 joués au navigateur dans les deux tailles, sans faute. Le stade en 3D a été vérifié sur un match, il choisit bien ses actions. Côté français, `index.html` est identique à celui de main ; le harnais principal et huit autres harnais (sauvegardes, répétitions, stade 3D, mesure, compte, moments, banc, textes d'Angleterre) sont verts.

## Les choix faits

1. **Des sauvegardes à part.** Tout ce que la page anglaise écrit dans le navigateur porte le préfixe `multiplex_en:`. Une partie anglaise ne peut ni lire ni abîmer une partie française.
2. **Des statistiques à part.** Les étapes du parcours partent sous `en/parcours/…`. Attention, le miroir de la base (la revue du lundi) ne reçoit rien de la version anglaise.
3. **Le compte en ligne et le parrainage sont éteints.** Sinon une carrière anglaise se serait mêlée aux françaises dans le même compte.
4. **L'accueil s'ouvre sur l'Angleterre de 1995-96.** La France et l'Italie restent à un clic.
5. **La phrase française reste cachée sous chaque commentaire du direct.** Le stade en 3D choisit ses animations en lisant les mots français. Sans cela, il aurait fallu réécrire le stade.
6. **On adapte, on ne traduit pas.** Les blagues intraduisibles sont remplacées par d'autres du même genre. Josiane devient Mrs Josephs et Gégé devient Reg Bremner. Les marques, les noms de clubs français et les villages inventés de la Coupe de France restent en français : c'est leur charme.
7. **Les noms de clubs étrangers sont ceux qu'emploie un Anglais** : AC Milan, Napoli, Red Star Belgrade. Ceux des listes du recruteur sont dans `anglais/clubs-etrangers.json`.

8. **Les distances sont en yards**, converties par le programme. Les montants restent en « M », sans devise, comme en français.
9. **La page de confidentialité anglaise dit seulement ce qui est vrai pour la version anglaise** : pas de compte, un compteur de visites, un formulaire de contact. Elle est dans `anglais/confidentialite-en.html`.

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
2. **Le compte en ligne en anglais.** Soit on le laisse éteint au lancement (recommandé), soit on ajoute la langue de chaque carrière dans la base, puis on traduit les 56 textes et les emails, et on complète la page de confidentialité.
3. **Le passage d'une langue à l'autre.** Il n'y a encore aucun lien entre les deux versions. Un petit « English » au pied de l'accueil français suffirait, mais il touche `index.html`, donc il attend ton accord.
4. **Le slogan**, « Retro football, full volume », et l'onglet « Comps ». Les deux te plaisent-ils ?
5. **Une relecture par un Anglais.** Les textes ont été écrits et relus par Claude seul. Une heure avec un amateur de foot britannique vaudrait de l'or sur les commentaires du direct.

6. **La page « Privacy ».** C'est un texte qui t'engage : relis `anglais/confidentialite-en.html` avant la mise en ligne.

7. **Deux défauts repérés dans le jeu français**, que je n'ai pas touchés. Quand un joueur libre vient d'un club suivi d'une remarque, la phrase du mercato donne : « Le nouvel entraîneur de Inter Milan, en froid avec Lippi lui a fait comprendre… ». Et l'écran Europe annonce encore « C2 » après 1999, alors que le vainqueur de la coupe part en C3. Les deux sont réglés en anglais. Veux-tu la même correction en français ?

## Mettre en ligne, le jour venu

Fusionner la branche, puis ajouter une ligne à `.github/workflows/publication.yml`, juste après la copie du jeu :

    node championnat/anglais/anglais.cjs construit _site/en/index.html

Dans le même fichier, ajouter `--exclude='anglais/'` à la commande `rsync`, sinon la page de confidentialité anglaise partirait aussi à une adresse inutile.

La version anglaise se refabriquera alors toute seule à chaque publication. Un risque à connaître : si `index.html` change à l'endroit d'une retouche, cette ligne s'arrête en erreur et bloquerait la mise en ligne du jeu français. Il faudra donc la rendre non bloquante (ajouter `|| true`), ce qui laisserait la page anglaise absente jusqu'à la réparation.

## Limites connues

- Les textes français ajoutés à `index.html` après ce chantier sortiront en français jusqu'à leur traduction. `manquants` les donne.
- Si le joueur recharge la page au milieu d'une partie, le stade en 3D peut jouer une action passe-partout pour les phrases déjà écrites.
- Sur téléphone, un nom très long du mercato se coupe par « … », comme en français.
- Sur un téléphone de 390 points de large, le dernier bouton sous le direct (« Teams », « Compos » en français) touche le bord du cadre. C'est pareil dans les deux langues, je n'y ai pas touché.
- Les pays pas encore ouverts (Allemagne, Espagne, Portugal) ont leurs étés traduits, mais n'ont pas été relus à l'écran.

## Prochaine étape

Refabriquer la page avec le jeu du jour et traduire les nouveautés. Le reste attend les réponses de Vincent.
