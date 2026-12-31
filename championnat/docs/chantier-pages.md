# Chantier : des pages en plus pour le site

Demandé par Vincent le 23 décembre 2026. Branche : `chantier/pages`. Rien ne part sur `main` sans son accord, et aucune indexation n'a été demandée.
Ce document tient l'avancement.

## Premier passage (31 décembre 2026)

L'accès d'abord : la branche a été créée et poussée sans difficulté. Les passages du 25 au 29 décembre n'avaient rien laissé sur GitHub, tout part donc d'ici.

**À savoir : deux autres versions existent.** Les passages des 27 et 29 décembre avaient chacun fabriqué huit pages, sans pouvoir les pousser. Ils les ont envoyées à Vincent en fichiers (`chantier-pages.bundle` et `chantier-pages-2026-12-29.bundle`), dans leurs conversations. Ce passage l'a appris à la toute fin, par la base Notion « Boucles ouvertes », et n'a pas pu les ouvrir d'ici. La version de cette branche a donc été faite sans elles.

### Ce que Google voyait du site

- **Une seule adresse, et une page vide.** La page d'accueil ne contient aucun texte : c'est le jeu qui l'écrit, une fois lancé. Or elle pèse 4,6 Mo et Google ne lit que les 2 premiers Mo d'une page. Il reçoit donc un programme coupé au milieu, qui ne peut pas démarrer. C'est sans doute la première cause du silence de Google. Source : [Search Engine Land, le fonctionnement de Googlebot en 2026](https://searchengineland.com/google-explains-how-crawling-works-in-2026-473110).
- **Le titre** est « MULTIPLEX · le foot des années 90 ». Il ne dit pas que c'est un jeu.
- **La description** annonçait 60 saisons jusqu'en 2010. Le jeu en a 69, jusqu'en 2018-19.
- **Il manquait** l'adresse canonique, les données structurées, `robots.txt` et `sitemap.xml`.

### Ce que les gens trouvent aujourd'hui

Quatre recherches essayées : jeu de manager de foot rétro gratuit en ligne, jeu comme Championship Manager 97, Multiplex football rétro, et l'histoire d'une saison.
Pour les jeux, les réponses sont surtout des fiches Steam, l'App Store, des sites de petits jeux et de vieux articles sur Championship Manager. Peu de pages en français présentent un jeu gratuit, rétro et sans installation. **Multiplex n'est sorti dans aucune.**
Pour les saisons, les réponses sont presque toutes des pages Wikipédia en anglais : des tableaux, peu de récits. C'est là qu'une page en français, bien racontée, a une place.

### Le plan, dans l'ordre, et pourquoi

1. **Présenter le jeu**, avec des questions et réponses. C'est la page qui répond à « jeu de manager foot rétro gratuit », et celle qu'une IA peut citer.
2. **Raconter les saisons ouvertes à tous**, une par une. Le lecteur peut jouer aussitôt ce qu'il vient de lire. On commence par les plus connues.
3. **Raconter les vrais stades.** Le jeu a des images que personne d'autre n'a.
4. **Une page par pays**, plus tard, quand chaque pays aura au moins quatre saisons racontées. Avant, elle serait creuse.

## Les pages prêtes

| Adresse | Sujet |
|---|---|
| `/jeu-manager-foot-retro/` | Le jeu, avec huit questions et réponses |
| `/saisons/` | Le sommaire des saisons racontées |
| `/saisons/division-1-1995-96/` | Le doublé d'Auxerre, l'OM en D2 |
| `/saisons/premier-league-1995-96/` | Les douze points de Newcastle |
| `/saisons/division-1-1993-94/` | Paris champion, Marseille rétrogradé |
| `/saisons/division-1-1999-2000/` | Monaco, Calais et Gueugnon |
| `/saisons/serie-a-1990-91/` | Le seul titre de la Sampdoria |
| `/stades/` | Douze stades des années 90 |

**Les sources.** Elles sont écrites au bas de chaque page, et rangées dans `docs/pages/contenus/` (champ `sources`). Les classements viennent de RSSSF ou de Wikipédia. Le générateur refait les comptes de chaque tableau (points, matchs, buts pour et contre) et refuse d'écrire une page fausse.

**Là où les sources se contredisaient :**
- Inter - Sampdoria : le 4 ou le 5 mai 1991. Retenu le 5, date de RSSSF.
- Calais 2000 : l'UEFA parle de quatre clubs de l'élite battus. Le détail des matchs en montre deux (Strasbourg et Bordeaux), plus deux clubs de D2. Retenu le détail.
- Saison 1993-94 : la liste des relégués de Wikipédia ne colle pas avec son propre tableau. Retenu le tableau.
- Le premier but de Gueugnon : 65e ou 66e minute. La page dit « peu après l'heure de jeu ».

**Ce qui vient du jeu, pas d'une source extérieure :** les âges et les clubs de quelques joueurs (Zidane, Henry, Thuram, Anelka en 1995-96 ; Barthez, Desailly, Deschamps en 1993-94), lus dans les effectifs déjà relevés.

## Ce qui a changé dans le jeu (`index.html`)

Quatre retouches, sans toucher aux règles, à la version ni aux sauvegardes :
1. Un petit texte s'affiche pendant le chargement, à la place de l'écran vide, avec trois liens. Le jeu le remplace dès qu'il démarre. C'est ce que Google lira.
2. L'adresse canonique et la fiche du jeu pour les moteurs.
3. La description dit « près de 70 saisons, de 1990 à 2019 ».
4. Un lien « Histoires de saisons » dans le pied de l'accueil.

## Ce qui a été vérifié

- Site assemblé en local avec les commandes exactes de `publication.yml` : toutes les pages, `robots.txt` et `sitemap.xml` y sont, et l'accueil garde son adresse. **Rien à changer dans la publication.**
- Les huit pages ouvertes au téléphone (390 px) et sur ordinateur (1280 px) : rien ne déborde, aucune image absente, aucune erreur.
- 174 liens et images internes contrôlés, aucun mort. Données structurées lisibles, titres tous différents, canoniques justes.
- L'accueil coupé à 2 Mo, comme le lit Google : le texte et les liens apparaissent. L'accueil entier : le jeu démarre comme avant.
- `harness.cjs`, `harness-accueil.cjs` et `harness-cadenas.cjs` : tous verts.
- Pas vérifié : les données structurées dans l'outil de Google lui-même, qui demande une page en ligne.

## Ce qui attend un choix de Vincent

1. **Quelle version garder.** Conseil : celle de cette branche, déjà rangée et vérifiée, puis y reprendre les pages des deux autres versions qui lui manquent, s'il y en a. Ensuite seulement, mettre en ligne en réunissant la branche dans `main`.
2. **Le titre de l'accueil.** Conseil : « Multiplex, jeu de manager de foot rétro gratuit ». Il n'a pas été changé, c'est le nom de la marque.
3. **Un lien direct vers une saison.** Le jeu ne sait pas encore s'ouvrir sur une saison précise. Les pages expliquent où la choisir sur l'accueil. Une adresse du genre `/?saison=1995-96` éviterait cette étape.
4. **Le compteur de visites.** Les nouvelles pages utilisent le même que le jeu, sans cookie, pour savoir lesquelles sont lues.
5. **La signature.** Les pages sont signées « Multiplex ». Une signature à son nom donnerait plus de poids aux yeux de Google.

## Ce qui reste à faire

- Les saisons ouvertes suivantes : D1 1990-91, D1 1996-97, D1 2000-01, Premier League 1996-97 et 1999-2000, Serie A 1993-94 et 1999-2000.
- Les pages par pays, ensuite.
- Alléger la page d'accueil (sortir le programme du jeu dans un fichier à part) aiderait aussi Google et les téléphones. C'est un vrai chantier, à décider à part.

## À soumettre à la Search Console, une fois en ligne, dans cet ordre

D'abord le plan du site : `https://multiplex.club/sitemap.xml`. Puis, une par une :

1. `https://multiplex.club/`
2. `https://multiplex.club/jeu-manager-foot-retro/`
3. `https://multiplex.club/saisons/`
4. `https://multiplex.club/saisons/division-1-1995-96/`
5. `https://multiplex.club/stades/`
6. `https://multiplex.club/saisons/premier-league-1995-96/`
7. `https://multiplex.club/saisons/division-1-1993-94/`
8. `https://multiplex.club/saisons/division-1-1999-2000/`
9. `https://multiplex.club/saisons/serie-a-1990-91/`

## Ajouter une page

1. Écrire un fichier dans `docs/pages/contenus/`, sur le modèle des autres, et sa date dans `docs/pages/dates.json`.
2. `node docs/pages/images-partage.cjs <adresse>` pour l'image de partage (demande Playwright).
3. `node docs/pages/construit-pages.cjs` écrit les pages, le plan du site et `robots.txt`.

Les nombres de saisons et de clubs sont lus dans le jeu. Après l'arrivée d'une saison, relancer l'étape 3. `captures-stades.cjs` refait les images des stades.
