# Réels Multiplex

Depuis le 14 décembre 2026, Vincent veut que tous les posts Multiplex soient des vidéos (réels), jamais des images ni des carrousels.
Ce dossier fabrique ces réels : une page HTML animée, filmée image par image par Playwright, encodée en MP4 par ffmpeg.

Format : 1080x1920, 30 images par seconde, muet à la sortie de filmer.py (la série nouveautes reçoit ensuite sa musique, voir « Musique »). Le texte important reste entre 285 et 1635 pixels de haut.
Chaque réel se termine par la fin validée de la loterie : logo, « Prends les rênes de ton club », « et réécris l'histoire. », bouton JOUER qui pulse, multiplex.club.
Règles de Vincent : aucun plan de moins de 0,5 s, pas de fondu entre plans, pas d'image fantôme, pas de reflet qui balaie, texte jamais ton sur ton.

## Lancer

    mkdir -p /tmp/fonts && cd /tmp/fonts && npm pack @fontsource/vt323 @fontsource/archivo-black @fontsource/ibm-plex-sans && for f in *.tgz; do tar xzf $f && mv package ${f%.tgz}; done
    cd medias/outils/reels
    FONTS=/tmp/fonts SRC=$PWD python3 filmer.py SERIE contenu.json sortie.mp4            # la vidéo
    FONTS=/tmp/fonts SRC=$PWD python3 filmer.py SERIE contenu.json sortie.mp4 --stills 2,6,11   # images fixes pour vérifier

## Séries (SERIE = nom des fichiers .js et .css)

- avis : Avis de recherche. contenu = une entrée de serie.json (n, qui, quoi, pour, case) + blasonSvg + fin {quand, titre}. Voir faire_avis.py.
- quiz : Devine le joueur et Joueur flouté, construits à partir du visuel 1080x1350 du post (png, plaque de fond, morceaux révélés un par un). Voir faire_quiz.py et analyse.py.
- floute (Joueur flouté, depuis le 21 déc. 2026) : le tableau n'est plus découpé dans le visuel, il est redessiné en grand et clair depuis floute-donnees.json (relevé des visuels, vérifié à l'œil). `python3 faire_floute.py quiz-floute-NN.png floute-donnees.json NN spec.json`, puis `filmer.py quiz spec.json …`.
- ligne : La ligne cachée. contenu = n, titre, sous, unite, lignes [[rang, nom ou null, détail, valeur]], fin. Voir faire_ligne.py.
- nouveautes : réel du jeudi.
      {"couverture": {"titre": "3 nouveautés dans Multiplex cette semaine 🤩", "image": "file:///chemin/capture-la-plus-belle.png"},
       "diapos": [{"kick": "NOUVEAU", "titre": "…", "texte": "… **gras** …", "images": ["file:///chemin/capture.png"], "disposition": "ligne"}],
       "fin": {"quand": "Gratuit · PC et mobile"}}

Champ fin, pour toutes les séries : quand (petite ligne au-dessus), titre (HTML, <b> en jaune), sous. Par défaut : « Prends les rênes de ton club » et « et réécris l'histoire. ».

Les vidéos vont dans medias/videos/<serie>/ et sont servies par https://raw.githubusercontent.com/VincentMailfert/Retro-games/medias/videos/<serie>/<fichier>.mp4 (pour Buffer : upload_asset avec cette adresse, puis post Instagram type reel, shouldShareToFeed true).

## Miniature (couverture dans la grille Instagram)

Instagram prend la première image du réel si on ne lui dit rien. Pour toutes les séries, le post Buffer doit donc porter `thumbnailOffset` (en millisecondes) sur une image où le titre et le visuel sont complets.
Nouveautés : la couverture (titre + capture du jeu en vitrine) est complète dès la première image et tient 2,4 s. Mettre `thumbnailOffset: 1000`. La vitrine est `couverture.image`, sinon la première capture des diapos : choisir la plus belle image du jeu de la semaine (match 3D, stade), pas un menu.
Vérifier avant de programmer : `--stills 1` puis regarder la zone 3:4 du milieu (de 240 à 1680 pixels de haut), c'est ce que montre la grille du profil.

## Musique (réels nouveautés)

Depuis le 23 décembre 2026, Vincent veut la musique 8 bits sur les réels nouveautés. Même famille que le thème de la loterie et de Metz 98, mélodie originale.

    python3 musique.py video-muette.mp4 sortie.mp4 NOMBRE_DE_NOUVEAUTES

Elle se cale toute seule sur la durée (couverture 2,4 s, 5 s par nouveauté, fin 3,8 s). L'image n'est pas réencodée. Si ces durées changent dans nouveautes.js ou base.js, changer aussi FIN et T dans musique.py. Les autres séries restent muettes.
