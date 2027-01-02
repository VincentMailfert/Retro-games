# Chantier : les vrais stades

Demande de Vincent du 23 décembre 2026 : « avoir plus de stades, plein de stades ». Tout est sur la branche
`chantier/vrais-stades`. Rien n'est en ligne. Vincent valide à son retour.

## Où on en est

- **Au départ : 16 fiches.** Les saisons ouvertes (France, Angleterre, Italie) comptent 249 stades différents. 233 n'avaient pas de fiche.
- **Au 2 janvier : 39 fiches pour 42 noms de stades.** Il en reste 207 sans fiche.
- Les planches : `2026-12-30.jpg`, `2026-12-31.jpg`, `2027-01-01.jpg` et `2027-01-02.jpg`, dans `docs/planches-stades/` (nos propres rendus, deux vues par stade).
- Les passages du 24 au 29 décembre n'avaient rien laissé sur GitHub. Celui du 30 a pu pousser normalement.
- **À rapprocher** : le passage du 27 décembre a laissé son travail dans un fichier, `chantier-vrais-stades-2026-12-27.bundle`, joint à sa conversation. Ce fichier n'était pas accessible le 30. Ses fiches ne sont donc pas ici, et certaines peuvent faire double emploi avec celles du 30.

## Comment ajouter un stade

1. Ajouter une entrée dans `CLUBS`, dans `docs/prototype-vrais-stades.html`. Le champ `jeu` donne les noms exacts du stade dans le jeu.
2. Lancer `node docs/greffe-vrais-stades.cjs` : la table `STADES_VRAIS` du jeu est réécrite à partir de la page.
3. Ne jamais corriger la table directement dans `index.html`.

Ce script est nouveau. Avant tout ajout, il a redonné les 16 fiches existantes au caractère près.

## Faits le 30 décembre 2026

Une limite vaut pour tous : aucune photo n'a pu être ouverte pendant ce passage. Les formes viennent de textes. Les couleurs, la
pente des toits et les petits détails sont donc à regarder par un œil de supporter.

### Stadium de Toulouse (`Stadium municipal`)
- **Vérifié** : enceinte ovale en béton ; toile blanche tout autour depuis 1998, sans poteaux ; balcon ajouté au-dessus de la tribune nord ; éclairage tenu par la charpente.
- **Doutes** : la version montrée est celle de 1998, pour toutes les saisons. L'ovale est approché par des virages très arrondis. Le violet vient des couleurs du club ; les vrais sièges violets et blancs datent de 2007.
- **Sources** : [École d'architecture de Toulouse](http://www.map.toulouse.archi.fr/stade/construct/index2.html), [Atelier Ferret](https://archiferret.eu/projects/restructuration-lourde-du-stadium-de-toulouse/), [PSS](https://www.pss-archi.eu/immeubles/FR-31555-8664.html), [StadiumDB](https://stadiumdb.com/stadiums/fra/stade_de_toulouse).

### La Mosson, Montpellier (`La Mosson`)
- **Vérifié** : la grande tribune d'honneur de 1997, à trois niveaux, est la seule sans toit ; des tribunes d'angle relient les quatre côtés ; quatre mâts de 50 mètres ; sièges bleus et orange.
- **Doutes** : le jeu ne sait dessiner que deux niveaux. La tribune d'honneur est au sud en vrai ; elle est placée au fond de l'image pour ne pas cacher la pelouse. Avant 1997 elle n'existait pas, mais le jeu la montre aussi. La hauteur des trois autres tribunes est estimée.
- **Sources** : [copie de l'article Wikipédia français](https://areq.net/lang/fr/Stade_de_la_Mosson.html), [StadiumDB](https://stadiumdb.com/stadiums/fra/stade_de_la_mosson), [The Stadium Guide](https://www.stadiumguide.com/?p=4554), [Football Tripper](https://footballtripper.com/?p=282).

### La Meinau, Strasbourg (`La Meinau`)
- **Vérifié** : état de 1984 ; quatre tribunes de même hauteur, à deux étages (15 puis 24 gradins) ; quarts de virage entre elles ; toit en tôle d'acier sur soixante poutres ; projecteurs sous le toit.
- **Doutes** : le bleu du bord du toit et du bas des virages n'est pas vérifié. Les soixante mâts et leurs câbles au-dessus du toit ne sont pas dessinés. Le toit couvre un peu moins qu'en vrai pour laisser voir la touche.
- **Sources** : [copie de l'article Wikipédia français](https://areq.net/lang/fr/Stade_de_la_Meinau.html), [The Stadium Guide](https://www.stadiumguide.com/stade-meinau/).

### Abbé-Deschamps, Auxerre (`Abbé-Deschamps`)
- **Vérifié** : quatre tribunes ; la plus grande est la tribune d'honneur (6 506 places) ; les deux tribunes derrière les buts, à deux étages, datent de 1994 (5 270 et 5 350 places) ; en face, la petite tribune (3 342 places).
- **Doutes** : les coins ouverts sont déduits du projet de 2025, qui prévoit de « fermer complètement le stade ». Les quatre pylônes et le toit des deux tribunes latérales ne sont confirmés par aucune source lue. Avant 1994, les tribunes derrière les buts étaient plus modestes.
- **Sources** : [Stades et spectateurs](https://stades-spectateurs.com/photos-stade-abbe-deschamps-auxerre.html), [Techno-Science](https://www.techno-science.net/fr/definitions/stade-de-l-abbe-deschamps), [The Stadium Guide](https://www.stadiumguide.com/?p=5527), [Football Ground Guide](https://footballgroundguide.com/leagues/auxerre.html).

### Route de Lorient et Roazhon Park, Rennes (`Route de Lorient`, `Roazhon Park`)
- **Vérifié** : état d'après 2004 ; quatre tribunes couvertes à toit plat, reliées par des angles ; la tribune Vilaine est la plus basse ; les deux tribunes derrière les buts se ressemblent, avec un étage haut plus grand ; façade rouge de la tribune Lorient.
- **Doutes** : le rouge fait ici le tour du stade, alors que les sources ne le citent que pour la tribune Lorient. L'éclairage sous les toits n'est pas vérifié. **Avant 1999, le stade était tout autre** (quatre tribunes dépareillées, toiles tendues de 1987) ; le jeu montre pourtant la version moderne dès 1990.
- **Sources** : [copie de l'article Wikipédia français](https://areq.net/lang/fr/Roazhon_Park.html), [StadiumDB](https://stadiumdb.com/stadiums/fra/stade_route_de_lorient), [The Stadium Guide](https://www.stadiumguide.com/?p=3101), [Football Tripper](https://footballtripper.com/?p=272).

### Chaban-Delmas, Bordeaux (`Chaban-Delmas`)
- C'est le Parc Lescure sous son nouveau nom : il partage désormais sa fiche. Avant, Bordeaux perdait son vrai stade à partir de la saison 2001-02.

## Faits le 31 décembre 2026

Encore une fois, aucune photo n'a pu être ouverte. **Les couleurs des murs et des toits sont donc choisies de mémoire ou d'après les
matériaux cités**, sauf mention contraire. Partout, le toit couvre un peu moins qu'en vrai pour laisser voir la touche.

### Parc OL, Lyon (`Parc OL`)
- **Vérifié** : cuvette de 59 000 places ; grande toile qui déborde tout autour du stade ; murs en béton brut, sans peinture.
- **Doutes** : le débord du toit et ses poteaux inclinés comme des troncs, la vraie signature du stade, ne sont pas dessinés : le moteur n'a pas cette pièce. Une source parle de quatre niveaux pour le bâtiment ; le jeu n'en dessine que deux en tribune. La hauteur des tribunes et la légère vague du toit sont estimées. Les virages bleu et rouge ne sont pas montrés.
- **Sources** : [RIBA Journal](https://ribaj.com/products/stade-de-lyon), [Dezeen](https://www.dezeen.com/?p=909622), [StadiumDB](https://stadiumdb.com/stadiums/fra/parc_ol), [copie de l'article Wikipédia français](https://areq.net/lang/fr/Parc_Olympique_lyonnais.html).

### Allianz Riviera, Nice (`Allianz Riviera`)
- **Vérifié** : cuvette moderne et fermée ; trois niveaux de tribunes ; charpente en bois et métal, visible sous une membrane transparente ; lignes ondulées ; toit à 42 mètres.
- **Doutes** : deux niveaux dessinés au lieu de trois. La transparence de la membrane n'est pas rendue : le toit est blanc, avec ses poutres couleur bois. L'onde est légère, et les tribunes latérales plus hautes que les autres sont une supposition. L'extérieur des virages est rouge, alors que la membrane fait tout le tour (voir « À trancher »).
- **Sources** : [Wilmotte](https://www.wilmotte.com/en/?p=5568), [dossier de presse Vinci](https://www.vinci.com/vinci/actualites-v3.nsf/DD3B5E6F5732845DC1257BEC004FB4D6/$File/DPAllianz-Riviera.pdf), [Football Ground Guide](https://footballgroundguide.com/clubs/ogc-nice), [StadiumDB](https://stadiumdb.com/stadiums/fra/allianz_riviera).

### Michel-d'Ornano, Caen (`Michel-d'Ornano`)
- **Vérifié** : état de 1993 ; deux niveaux de tribunes tout autour ; 18,50 mètres de haut, la pelouse étant creusée six mètres sous le sol ; couleur beige ; projecteurs sous le toit, donc aucun pylône ; toit sans poteaux.
- **Doutes** : les virages fermés sont déduits des places d'angle et de l'idée d'« arènes romaines » du projet. Les sièges étaient verts jusqu'en 2016 ; le jeu les peint aux couleurs du club. L'extérieur des virages est bleu nuit au lieu de beige.
- **Sources** : [copie de l'article Wikipédia français](https://areq.net/lang/fr/Stade_Michel-d'Ornano.html), [StadiumDB](https://stadiumdb.com/stadiums/fra/stade_michel_dornano), [Football Tripper](https://footballtripper.com/?p=2252).

### Roudourou, Guingamp (`Roudourou`)
- **Vérifié** : état d'après 2007 ; la tribune présidentielle, à deux niveaux ; en face, une tribune plus basse qui a reçu un balcon en 2007 ; deux tribunes plus petites derrière les buts ; toutes couvertes.
- **Doutes** : deux des quatre coins sont fermés en vrai ; le jeu ne sait faire que tout ouvert ou tout fermé, ils sont donc tous ouverts. **Les quatre pylônes ne sont confirmés par aucune source lue.** De 1990 à 1997, les buts n'avaient que des gradins découverts ou une butte en herbe ; le jeu montre pourtant la version de 2007.
- **Sources** : [copie de l'article Wikipédia français](https://areq.net/lang/fr/Stade_de_Roudourou.html), [StadiumDB](https://stadiumdb.com/stadiums/fra/stade_de_roudourou), [Football Tripper](https://footballtripper.com/?p=264).

### Villa Park, Aston Villa (`Villa Park`)
- **Vérifié** : état de 1994 à 2000 ; le Holte End, reconstruit en 1994, est de loin la plus grande tribune (13 501 places, deux niveaux) ; North Stand et Doug Ellis Stand à deux niveaux ; plus de pylônes, les projecteurs sont sur les tribunes latérales.
- **Doutes** : l'ancienne Trinity Road de 1922, avec ses pignons et ses vitraux, est une tribune simple à deux niveaux, sans son fronton. La grande tribune à trois niveaux de 2001 n'est pas montrée. Depuis 1996, un coin est relié en bas ; il est ouvert ici. La brique est de mémoire.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/Villa_Park), [Football Tripper](https://footballtripper.com/?p=208), [Football Ground Guide](https://footballgroundguide.com/clubs/villa-park-aston-villa).

### Goodison Park, Everton (`Goodison Park`)
- **Vérifié** : la tribune principale de 1971, à trois niveaux, domine le stade ; Bullens Road et Gwladys Street à deux niveaux ; Park End, refaite en 1994, à un seul niveau et la plus petite.
- **Doutes** : deux niveaux dessinés au lieu de trois pour la tribune principale. Le coin entre Bullens Road et Gwladys Street est relié en vrai ; il est ouvert ici. L'église du coin et les croisillons des balcons ne sont pas dessinés. **L'éclairage** : une source décrit quatre pylônes posés en 1957 sans dire quand ils sont partis ; la fiche met les projecteurs sur les toits, de mémoire. Le bleu des murs est de mémoire. Avant 1994, Park End était différente.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/Goodison_Park), [Football Ground Guide](https://footballgroundguide.com/clubs/goodison-park-everton), [Football Tripper](https://footballtripper.com/?p=187), [The Stadium Guide](https://www.stadiumguide.com/goodison/).

## Faits le 1er janvier 2027

Aucune photo n'a pu être ouverte ce jour-là non plus. **Les couleurs des murs et des toits sont de mémoire**, sauf mention
contraire. Le toit couvre souvent un peu moins qu'en vrai pour laisser voir la pelouse.

### Marcel-Picot, Nancy (`Marcel-Picot`)
- **Vérifié** : état d'après les travaux de 1999 à 2003 ; enceinte entièrement fermée ; 20 087 places, toutes assises et couvertes ; tribunes d'angle ; environ 21 mètres de haut (estimation de la source).
- **Doutes** : aucune source ne donne le nombre d'étages en tribune. La tribune principale en a deux ici et les autres un seul : c'est une supposition. L'éclairage sous le toit, le gris des murs et le bord rouge du toit ne sont pas vérifiés. Avant 1999, le stade était ouvert et dépareillé ; le jeu montre pourtant la version moderne dès 1990.
- **Sources** : [site du club](https://www.asnl.net/72/stade_presentation), [PSS](https://www.pss-archi.eu/immeubles/FR-54526-16264.html), [Alynia, un des architectes](https://www.alynia-architecten.nl/?p=1015), [The Stadium Guide](https://www.stadiumguide.com/?p=1487).

### Auguste-Bonal, Sochaux (`Auguste-Bonal`)
- **Vérifié** : état de 2000 ; gradins continus, entièrement couverts ; deux étages au nord, au sud et à l'est ; charpente en épicéa du Haut-Jura, d'où les poutres couleur bois.
- **Doutes** : les angles arrondis viennent de la « parfaite continuité des gradins » décrite par l'architecte, sans plus de détail. La tribune ouest, celle des loges, est dessinée à un seul étage par déduction. L'éclairage sous le toit n'est pas vérifié. **Les sièges sont bleus en vrai** ; le jeu les peint surtout en jaune, la couleur du club. Avant 1997, le stade était tout autre.
- **Sources** : [L2 Architectes](https://www.l2architectes.com/projets/stade-auguste-bonal-20-005-places/), [Montagnes du Jura](https://en.montagnes-du-jura.fr/sit/le-stade-bonal), [Arianis](https://arianis.fr/stade-bonal), [StadiumDB](https://stadiumdb.com/stadiums/fra/stade_auguste_bonal), [Techno-Science](https://www.techno-science.net/fr/definitions/stade-auguste-bonal).

### White Hart Lane, Tottenham (`White Hart Lane`)
- **Vérifié** : état de 1998 ; stade entièrement fermé ; quatre tribunes à deux étages ; plus de pylônes depuis 1990, les projecteurs sont sur les tribunes est et ouest.
- **Doutes** : la tribune est un peu plus haute que les autres ici ; c'est de mémoire. Le coq doré et les deux écrans géants dans le toit ne sont pas dessinés. Les quelques piliers de la tribune est non plus. De 1990 à 1998, la tribune nord n'avait qu'un étage. La brique claire des murs est de mémoire.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/White_Hart_Lane), [Around the Grounds](https://www.aroundthegrounds.org/grounds-hub/other-grounds/white-hart-lane/), [The Stadium Guide](https://www.stadiumguide.com/whitehartlane/), [StadiumDB](https://stadiumdb.com/stadiums/eng/white_hart_lane).

### Stamford Bridge, Chelsea (`Stamford Bridge`)
- **Vérifié** : état de 2001 ; quatre côtés droits, près de la pelouse ; la tribune est de 1974, à trois étages, et la tribune ouest de 2001, à trois étages aussi, dominent ; Matthew Harding et Shed End, derrière les buts, en ont deux.
- **Doutes** : deux étages dessinés au lieu de trois. **Les coins sont ouverts ici, de mémoire ; certains sont peut-être reliés en vrai.** L'éclairage sur les toits et la brique des murs ne sont pas vérifiés. De 1990 à 1994, le stade gardait la forme d'un grand ovale avec des gradins debout loin de la pelouse : le jeu montre pourtant la version de 2001.
- **Sources** : [Soccerblog, visite de 2007](https://soccerblog-craig.blogspot.com/2007/09/stamford-bridge.html), [TFC Stadiums](https://tfcstadiums.com/stamford-bridge-architecture/), [stamford-bridge.com](https://stamford-bridge.com/bridge.php), [Football Ground Guide](https://footballgroundguide.com/clubs/chelsea).

### St James' Park, Newcastle (`St James' Park`)
- **Vérifié** : état de 2000 ; Milburn Stand et Leazes End, côte à côte, à deux étages et bien plus hauts que le reste ; East Stand et Gallowgate End, à un seul étage ; les quatre coins fermés ; toit de verre d'un seul tenant sur les deux grandes tribunes.
- **Doutes** : le verre est rendu par un blanc opaque. Au coin des deux grandes tribunes, le toit descend d'une marche, alors qu'il est d'un seul tenant en vrai. L'éclairage sous le toit n'est pas vérifié. **De 1993 à 2000, les quatre côtés avaient à peu près la même hauteur** ; le jeu montre déjà la version de 2000.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/St_James%27_Park), [Football Tripper](https://footballtripper.com/?p=198), [The Stadium Guide](https://www.stadiumguide.com/stjamespark/), [Football Ground Guide](https://footballgroundguide.com/clubs/st-james-park-newcastle-united).

### Ewood Park, Blackburn (`Ewood Park`)
- **Vérifié** : état de 1994 ; Jack Walker Stand (11 000 places), Blackburn End et Darwen End (8 000 chacune), à deux étages et qui se ressemblent ; Riverside Stand, de 1988, à un seul étage et la plus petite.
- **Doutes** : les pylônes, les toits blancs et la brique rouge ne viennent que de la description d'une affiche vendue en ligne, une source faible. Les coins ouverts sont de mémoire. De 1990 à 1994, le stade était plus ancien et plus petit.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/Ewood_Park), [Football Tripper](https://footballtripper.com/?p=1821), [Football Ground Guide](https://footballgroundguide.com/clubs/ewood-park-blackburn-rovers), [To The 92](https://tothe92.co.uk/groundguide/blackburn.html), [l'affiche](https://www.fab-art.co/products/ewood-park-blackburn-aerial-painting-art-print-49585-1793721241790).

## Faits le 2 janvier 2027

Aucune photo n'a pu être ouverte ce jour-là non plus. **Les couleurs des murs et des toits sont de mémoire ou choisies au
plus simple.** Les toits couvrent nettement moins qu'en vrai, pour laisser voir les buts et la touche pendant le match.

### Furiani, Bastia (`Furiani`, `Armand-Cesari`)
- **Vérifié** : état de 2011 ; tribunes nord (1997, 5 500 places) et sud (2011, 6 000 places) à deux étages et couvertes, le long du terrain ; tribunes est et ouest bien plus petites (2 490 et 2 990 places). À l'est, le deuxième étage et le toit prévus n'ont jamais été construits.
- **Doutes** : la tribune ouest sans toit est déduite des travaux récents, qui créent une couverture « au-dessus des tribunes Est et Ouest ». Les pylônes, les coins ouverts et les couleurs ne sont pas vérifiés. Avant 1997, le stade était beaucoup plus modeste ; le jeu montre pourtant la version de 2011 dès 1990.
- **Sources** : [The Stadium Guide](https://stadiumguide.com/?p=10491), [StadiumDB](https://stadiumdb.com/stadiums/fra/stade_armand_cesari), [Wikipédia](https://en.wikipedia.org/wiki/Stade_Armand-Cesari), [Batiweb](https://www.batiweb.com/actualites/architecture/renovation-stade-armand-cesari-furiani-bois-acier-49763).

### Le Moustoir, Lorient (`Le Moustoir`)
- **Vérifié** : état de 2010 ; tribune présidentielle à l'est (1998, plus de 6 000 places, la plus grande) ; tribune nord des supporters (5 000 places) ; tribune sud de 2010 (4 500 places, dont 2 700 en bas et 1 800 en haut, 19 mètres de haut) ; tribune d'honneur de 1959 à l'ouest, la plus petite (un peu plus de 2 500 places). Le coin des visiteurs, entre le nord et l'honneur, n'est pas couvert.
- **Doutes** : les deux étages de la présidentielle sont une supposition, à cause de ses loges. Les pylônes sont de mémoire. Le coin des visiteurs est laissé vide. Le bois de la tribune sud n'est pas dessiné : le moteur ne sait pas donner une couleur à un seul mur. Avant 1998, le stade était plus petit.
- **Sources** : [Wikipédia](https://fr.wikipedia.org/wiki/Stade_Yves_Allainmat), [PSS](https://www.pss-archi.eu/immeubles/FR-56121-13401.html), [Football Tripper](https://footballtripper.com/?p=276), [livret d'accueil du FC Lorient](https://entreprises.fcmetz.com/sites/default/files/images/livret_daccueil_fcl-1-9.pdf).

### Elland Road, Leeds (`Elland Road`)
- **Vérifié** : état de 1993 ; East Stand à deux étages, de loin la plus haute (environ 15 000 places aujourd'hui, 17 000 à l'ouverture), avec un toit sans poteaux ; West Stand de 1957 et South Stand de 1974, à deux étages ; Revie Stand, le Kop, au nord ; les quatre coins ont des places, et le bas des gradins fait le tour du stade.
- **Doutes** : les quatre coins sont couverts ici, sans preuve. Le coin sud-est aux sièges jaunes, la « part de fromage », n'est pas dessiné : il faudrait une couleur par coin. L'éclairage sous le toit n'est pas vérifié : les grands pylônes de 1974 ont peut-être tenu quelques années de plus. De 1990 à 1992, l'ancienne Lowfields Stand était encore là.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/Elland_Road), [Around the Grounds](https://www.aroundthegrounds.org/grounds-hub/premier-league/elland-road/), [Football Tripper](https://footballtripper.com/?p=1819), [The Stadium Guide](https://stadiumguide.com/?p=2345).

### Hillsborough, Sheffield Wednesday (`Hillsborough`)
- **Vérifié** : état de 1996 ; South Stand à deux étages, la plus grande (11 352 places) ; North Stand de 1961 à un seul étage, toit sans poteaux (9 255 places) ; le Kop, à l'est, couvert depuis 1986 (11 210 places) ; West Stand, côté Leppings Lane, à deux étages (6 658 places).
- **Doutes** : le coin nord-ouest, qui avait des gradins sans toit, est laissé vide. L'horloge de la South Stand n'est pas dessinée. Les projecteurs sur les toits sont attestés pour 2022, pas pour les années 90. Le bleu des murs est de mémoire. Avant 1996, la South Stand n'avait pas son étage du haut.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/Hillsborough_Stadium), [Football Ground Guide](https://footballgroundguide.com/clubs/hillsborough-sheffield-wednesday), [The Stadium Guide](https://www.stadiumguide.com/hillsborough/).

### Maine Road, Manchester City (`Maine Road`)
- **Vérifié** : état de 1995 ; quatre tribunes dépareillées ; Kippax à trois étages, alors la plus haute du pays ; Main Stand en face, avec un toit de couleur crème ; Platt Lane (1993, 4 548 places), la plus basse ; North Stand des années 1970, toit sans poteaux ; grands pylônes démontés en 1990 et remplacés par des projecteurs sur les toits.
- **Doutes** : la Kippax n'a que deux étages ici, le moteur ne va pas plus loin. Le toit de la Main Stand était en tonneau : il est plat ici. La couleur crème n'est attestée que pour lui, mais elle habille les quatre toits. Les coins sont laissés ouverts : un angle couvert touchait la Main Stand, et de petites tribunes provisoires s'y sont ajoutées dès 1997. La brique rouge est de mémoire. De 1990 à 1994, la Kippax était une immense tribune debout.
- **Sources** : [Blue Moon](https://www.bluemoon-mcfc.co.uk/History/Stadia/Stadium.aspx?id=7), [Wikipédia](https://en.wikipedia.org/wiki/Maine_Road), [MCIVTA](https://mcivta.com/?p=10353), [Gary James, les pylônes](https://gjfootballarchive.com/2023/06/15/maine-road-100-day-29/), [Football Ground Guide](https://footballgroundguide.com/clubs/manchester-city-maine-road).

### San Paolo, Naples (`San Paolo`)
- **Vérifié** : état de 1990 ; cuvette ovale avec piste d'athlétisme ; 28 grands portiques d'acier en L tout autour, qui portent le toit ; toit en panneaux translucides ; parement en travertin.
- **Doutes** : le troisième anneau de 1990 se fond ici dans l'étage du haut. Le vide entre le haut des gradins et le toit est réduit. Les 56 nervures de béton de la façade ne sont pas dessinées. Le toit, qui couvre presque tout en vrai, ne couvre ici que la moitié des gradins. Le gris de l'acier est un choix. **Les sièges étaient rouges en vrai** ; le jeu les peint en bleu, la couleur du club.
- **Sources** : [Wikipédia](https://en.wikipedia.org/wiki/Stadio_San_Paolo), [We Build Value](https://www.webuildvalue.com/it/curiosita-infrastrutture/stadio-san-paolo-napoli.html), [Geopop](https://www.geopop.it/perche-il-terzo-anello-dello-stadio-maradona-di-napoli-e-inaccessibile-al-pubblico/), [FAI](https://fondoambiente.it/luoghi/stadio-san-paolo-a-fuorigrotta).

## Contrôles du 2 janvier

- Rendu regardé dans le jeu pour les six clubs : écran Club et match, au téléphone (390 px) et sur ordinateur (1366 px), et la vue en grand des deux côtés. Rien ne flotte et les deux buts se voient. Personne n'a comparé ces rendus à une photo.
- Corrigé en route : les toits cachaient la touche, et le but le plus proche à Lorient, Leeds, Sheffield et Naples. Ils ont été reculés.
- Petit défaut accepté : à Leeds, le toit fait une marche entre les coins et les tribunes.
- `harness-stade.cjs`, `harness-match3d.cjs`, `harness-accueil.cjs` et `harness.cjs` : tous verts.

## Contrôles du 1er janvier

- Rendu regardé dans le jeu pour les six clubs : écran Club et match, au téléphone (390 px) et sur ordinateur (1366 px), et la vue en grand des deux côtés. Rien ne flotte et la pelouse reste visible. Personne n'a comparé ces rendus à une photo.
- Corrigé en route : une marche dans le toit à Nancy et à Sochaux, et les tribunes de Stamford Bridge, qui mordaient sur la touche. À Newcastle, un toit en pente douce a été essayé puis retiré : il flottait au-dessus du vide.
- `harness-stade.cjs`, `harness-match3d.cjs`, `harness-accueil.cjs` et `harness.cjs` : tous verts.

## Contrôles du 31 décembre

- Rendu regardé dans le jeu pour les six clubs : écran Club, vue en grand des deux côtés et match, au téléphone (390 px) et sur ordinateur (1366 px). Rien ne flotte et la pelouse reste visible. Personne n'a comparé ces rendus à une photo.
- Première version corrigée : les toits mangeaient la touche, les coins de Nice étaient en dents de scie, et les deux buts de Goodison étaient inversés.
- `harness-stade.cjs`, `harness-match3d.cjs`, `harness-accueil.cjs` et `harness.cjs` : tous verts.

## Contrôles du 30 décembre

- Rendu regardé dans le jeu pour les six clubs : écran Club et match, au téléphone (390 px) et sur ordinateur (1366 px). Rien ne flotte et la pelouse reste visible.
- Petit défaut accepté : dans les virages nord de Toulouse, la toile monte par petites marches.
- Le match regardé est toujours joué chez le club de la fiche ; pour l'essai, le premier match a été retourné à domicile.
- `harness-stade.cjs`, `harness-match3d.cjs`, `harness-accueil.cjs` et `harness.cjs` : tous verts.

## À trancher par Vincent

- **Un stade reconstruit sans changer de nom** (Rennes, Toulouse, La Mosson, le Vélodrome) n'a qu'une fiche, donc qu'un seul visage de 1990 à 2018. Une fiche par époque demanderait une petite retouche du jeu. Elle n'a pas été faite. Villa Park, le Roudourou, les six stades du 1er janvier et ceux du 2 janvier sont dans le même cas. C'est à Stamford Bridge et à St James' Park que l'écart se voit le plus.
- **L'extérieur des virages** prend la couleur des sièges, pas celle de la façade. Cela se voit à Nice (rouge), à Caen (bleu nuit), à Nancy (rouge), à Sochaux (bleu), à Newcastle (noir) et sur les côtés des tribunes à Lorient (orange), comme déjà à Strasbourg. La correction est petite, mais elle touche le moteur 3D et changerait aussi des stades déjà validés : elle attend un accord.

## Prochaine étape

1. **Pierre-Mauroy, Lille** : bien documenté ([Detail](https://www.detail.de/de_en/multi-purpose-venue-grand-stade-de-lille-metropole-16641), [Greisch](https://www.greisch.com/en/projet/pierre-mauroy-stadium-in-lille/)). Ses deux poutres géantes au-dessus du toit demandent une nouvelle pièce dans le moteur. `Grand Stade Lille Métropole` partagera sa fiche.
2. **Matmut Atlantique, Bordeaux** : sa forêt de fines colonnes blanches demande aussi une nouvelle pièce.
3. **Stade du Ray, Nice** : tribune d'honneur de 1952 à l'est, démolie en 1992 et remplacée par une tribune tubulaire provisoire ; grande tribune de 1979 en face ; environ 20 mètres de haut ([PSS](https://www.pss-archi.eu/immeubles/FR-06088-8659.html)). Il manque les toits, les pylônes et les tribunes derrière les buts.
4. **Boleyn Ground, West Ham** : bien documenté. Tribune ouest de 2001, 15 000 places, deux étages et deux rangées de loges, avec deux tourelles en façade ; Bobby Moore Stand (1993) et Centenary Stand (1995) à deux étages ; East Stand de 1969, la plus petite ([copie de l'article Wikipédia](https://dic.academic.ru/dic.nsf/enwiki/707213), [Around the Grounds](https://www.aroundthegrounds.org/grounds-hub/other-grounds/boleyn-ground/), [StadiumDB](https://stadiumdb.com/stadiums/eng/upton_park)). Les deux tourelles, sa signature, demandent une nouvelle pièce : le moteur ne sait en poser que quatre, une par coin.
5. **San Nicola, Bari** : bien documenté ([Renzo Piano](https://www.rpbw.com/project/san-nicola-football-stadium), [The Stadium Guide](https://stadiumguide.com/?p=1916), [Structurae](https://structurae.net/en/structures/san-nicola-stadium)). Son étage du haut est coupé en 26 pétales séparés : cela demande une nouvelle pièce.
6. Ensuite, sans nouvelle pièce : Jules-Deschaseaux, Grimonprez-Jooris, stade de l'Aube, puis l'Angleterre (Selhurst Park, Riverside Stadium, Highfield Road, The Dell), puis l'Italie (Artemio Franchi, Ennio Tardini, Friuli).

La tâche automatique s'arrête après le 3 janvier 2027. La suite dépend de Vincent : relire les planches, dire quels stades
garder, puis décider de la mise en ligne.

## Liste restante

Les noms sont ceux du jeu. Les années vont de la première à la dernière saison de départ où le club y joue, première et deuxième divisions confondues.

### France, stades vus en première division
- Stade du Ray : OGC Nice 1990-2012 (15 saisons d'élite, 17000 places)
- Jules-Deschaseaux : Le Havre AC 1990-2011 (12 saisons d'élite, 12500 places)
- Grimonprez-Jooris : LOSC Lille 1990-2003 (11 saisons d'élite, 17000 places)
- Stade de l'Aube : Troyes AC 1996-2018 (9 saisons d'élite, 13000/20400 places)
- La Bocca : AS Cannes 1990-2001 (7 saisons d'élite, 12000 places)
- François-Coty : AC Ajaccio 1998-2018 (7 saisons d'élite, 10000 places)
- Nungesser : US Valenciennes-Anzin 1990-2010 (6 saisons d'élite, 22000 places)
- Léon-Bollée : Le Mans UC72 1991-2009 (6 saisons d'élite, 17000 places)
- Stadium Lille Métropole : LOSC Lille 2006-2011 (6 saisons d'élite, 18000 places)
- Pierre-Mauroy : LOSC Lille 2013-2018 (6 saisons d'élite, 50000 places)
- Jean-Bouin : Angers SCO 1990-2018 (5 saisons d'élite, 18000 places)
- Auguste-Delaune : Stade de Reims 1990-2018 (5 saisons d'élite, 15000/20500 places)
- Francis-Le Blé : Brest Armorique FC 1990-2018 (4 saisons d'élite, 15000 places)
- Louis-Dugauguez : CS Sedan-Ardennes 2000-2012 (4 saisons d'élite, 24000 places)
- Gaston-Gérard : Dijon FCO 2004-2018 (4 saisons d'élite, 12000/16000 places)
- Parc des Sports d'Annecy : Évian Thonon Gaillard 2010-2015 (4 saisons d'élite, 15660 places)
- Matmut Atlantique : Girondins Bordeaux 2015-2018 (4 saisons d'élite, 42000 places)
- Venoix : SM Caen 1990-1992 (3 saisons d'élite, 11500 places)
- Bon-Rencontre : SC Toulon 1990-1997 (3 saisons d'élite, 15000 places)
- Costières : Nîmes Olympique 1990-2018 (3 saisons d'élite, 18000 places)
- Francis-Turcan : FC Martigues 1992-2001 (3 saisons d'élite, 8500 places)
- Stade du Hainaut : US Valenciennes-Anzin 2011-2018 (3 saisons d'élite, 25000 places)
- Gaston-Petit : LB Châteauroux 1991-2018 (2 saisons d'élite, 17000 places)
- Stadium Nord : ES Wasquehal 1997-2002, LOSC Lille 2004-2005 (2 saisons d'élite, 18000 places)
- La Licorne : Amiens SC 1999-2018 (2 saisons d'élite, 12500 places)
- Stade des Alpes : Grenoble Foot 38 2007-2018 (2 saisons d'élite, 20000 places)
- Bernard-Bardin : FC Istres 1990-2013 (1 saisons d'élite, 8000 places)
- Parc des Sports : Olympique avignonnais 1990-1990, FC Annecy 1990-1990, AC Arles-Avignon 2009-2014 (1 saisons d'élite, 7000/12000/17500 places)
- Mezzavia : Gazélec Ajaccio 1991-2018 (1 saisons d'élite, 5000 places)
- Émile-Albeau : CS Sedan-Ardennes 1992-1999 (1 saisons d'élite, 12000 places)
- Jean-Laville : FC Gueugnon 1993-2007 (1 saisons d'élite, 9000 places)
- Stade de la Libération : US Boulogne 2007-2011 (1 saisons d'élite, 8700 places)
- Grand Stade Lille Métropole : LOSC Lille 2012-2012 (1 saisons d'élite, 50000 places)

### Angleterre, stades vus en première division
- Boleyn Ground : West Ham United 1990-2009 (15 saisons d'élite, 26000/35300 places)
- Selhurst Park : Wimbledon 1991-2002, Crystal Palace 1990-2008, Charlton Athletic 1990-1990 (15 saisons d'élite, 26300 places)
- Riverside Stadium : Middlesbrough 1995-2009 (13 saisons d'élite, 34900 places)
- Highfield Road : Coventry City 1990-2004 (11 saisons d'élite, 23500 places)
- The Dell : Southampton 1990-2000 (11 saisons d'élite, 15200 places)
- Reebok Stadium : Bolton Wanderers 1997-2009 (10 saisons d'élite, 25000 places)
- Loftus Road : Queens Park Rangers 1990-2009, Fulham 2002-2003 (8 saisons d'élite, 18400 places)
- The Valley : Charlton Athletic 1992-2007 (8 saisons d'élite, 15000/20000/26500 places)
- Stadium of Light : Sunderland 1997-2009 (8 saisons d'élite, 42000/48300 places)
- Fratton Park : Portsmouth 1990-2009 (7 saisons d'élite, 19200 places)
- Craven Cottage : Fulham 1999-2009 (7 saisons d'élite, 19000/22000 places)
- City of Manchester Stadium : Manchester City 2003-2009 (7 saisons d'élite, 48000 places)
- City Ground : Nottingham Forest 1990-2009 (6 saisons d'élite, 30600 places)
- Filbert Street : Leicester City 1991-2001 (6 saisons d'élite, 22000 places)
- St Andrew's : Birmingham City 1992-2009 (6 saisons d'élite, 28000 places)
- Carrow Road : Norwich City 1990-2007 (6 saisons d'élite, 21400 places)
- Pride Park : Derby County 1997-2009 (6 saisons d'élite, 33600 places)
- Bramall Lane : Sheffield United 1990-2009 (5 saisons d'élite, 30400 places)
- JJB Stadium : Wigan Athletic 2003-2009 (5 saisons d'élite, 25100 places)
- Portman Road : Ipswich Town 1990-2009 (4 saisons d'élite, 22600/30300 places)
- The Hawthorns : West Bromwich Albion 1990-2009 (4 saisons d'élite, 25300 places)
- St Mary's Stadium : Southampton 2001-2007 (4 saisons d'élite, 32500 places)
- Emirates Stadium : Arsenal 2006-2009 (4 saisons d'élite, 60400 places)
- Roker Park : Sunderland 1990-1996 (2 saisons d'élite, 22500 places)
- Baseball Ground : Derby County 1990-1996 (2 saisons d'élite, 18300 places)
- Boundary Park : Oldham Athletic 1990-1995 (2 saisons d'élite, 13500 places)
- Molineux : Wolverhampton Wanderers 1990-2009 (2 saisons d'élite, 25000/28500 places)
- Valley Parade : Bradford City 1997-2002 (2 saisons d'élite, 14000/18000/25100 places)
- Vicarage Road : Watford 1990-2009 (2 saisons d'élite, 22000 places)
- Madejski Stadium : Reading 2002-2009 (2 saisons d'élite, 24200 places)
- Britannia Stadium : Stoke City 2003-2009 (2 saisons d'élite, 28400 places)
- Kenilworth Road : Luton Town 1990-2005 (2 saisons d'élite, 10200 places)
- KC Stadium : Hull City 2005-2009 (2 saisons d'élite, 25400 places)
- Burnden Park : Bolton Wanderers 1993-1996 (1 saisons d'élite, 25000 places)
- Oakwell : Barnsley 1990-2009 (1 saisons d'élite, 23000 places)
- Turf Moor : Burnley 1994-2009 (1 saisons d'élite, 20000/22500 places)
- Walkers Stadium : Leicester City 2002-2009 (1 saisons d'élite, 32500 places)
- Plough Lane : Wimbledon 1990-1990 (1 saisons d'élite, 13000 places)

### Italie, stades vus en première division
- Artemio Franchi : Fiorentina 1990-2009, Siena 2000-2009 (24 saisons d'élite, 15373/43147 places)
- Ennio Tardini : Parma 1990-2009 (19 saisons d'élite, 27906 places)
- Friuli : Udinese 1990-2009 (17 saisons d'élite, 25144 places)
- Atleti Azzurri d'Italia : Atalanta 1990-2009, Alzano Virescit 1999-1999, AlbinoLeffe 2003-2009 (15 saisons d'élite, 23439 places)
- Sant'Elia : Cagliari 1990-2009 (15 saisons d'élite, 40919 places)
- Marcantonio Bentegodi : Hellas Verona 1990-2006, Chievo Verona 1994-2009 (13 saisons d'élite, 39211 places)
- Renato Dall'Ara : Bologna 1990-2009 (12 saisons d'élite, 36532 places)
- Via del Mare : Lecce 1990-2009 (10 saisons d'élite, 30534 places)
- San Nicola : Bari 1990-2009 (9 saisons d'élite, 58270 places)
- Oreste Granillo : Reggina 1999-2009 (9 saisons d'élite, 27543 places)
- Mario Rigamonti : Brescia 1990-2009 (8 saisons d'élite, 19550 places)
- Leonardo Garilli : Piacenza 1991-2009 (8 saisons d'élite, 21668 places)
- Renato Curi : Perugia 1994-2004 (7 saisons d'élite, 23625 places)
- Carlo Castellani : Empoli 1996-2009 (7 saisons d'élite, 16284 places)
- Renzo Barbera : Palermo 2002-2009 (6 saisons d'élite, 36365 places)
- Olimpico di Torino : Torino 2006-2009, Juventus 2006-2009 (6 saisons d'élite, 28177 places)
- Romeo Menti : Vicenza 1993-2009 (5 saisons d'élite, 12000 places)
- Armando Picchi : Livorno 2002-2009 (5 saisons d'élite, 14267 places)
- Pino Zaccheria : Foggia 1990-1997 (4 saisons d'élite, 25085 places)
- Giovanni Zini : Cremonese 1990-1998 (4 saisons d'élite, 16003 places)
- Angelo Massimino : Catania 2002-2009 (4 saisons d'élite, 23266 places)
- Cino e Lillo Del Duca : Ascoli 1990-2009 (3 saisons d'élite, 12461 places)
- Pierluigi Penzo : Venezia 1991-2003 (3 saisons d'élite, 12048 places)
- San Filippo : Messina 2004-2007 (3 saisons d'élite, 38722 places)
- Mirabello : Reggiana 1990-1994 (2 saisons d'élite, 15500 places)
- Alberto Braglia : Modena 1990-2009, Sassuolo 2008-2009 (2 saisons d'élite, 21092 places)
- Del Conero : Ancona 1992-2009 (2 saisons d'élite, 23967 places)
- Euganeo : Padova 1994-2009, Cittadella 2000-2001 (2 saisons d'élite, 32420 places)
- Arena Garibaldi : Pisa 1990-2008 (1 saisons d'élite, 12508 places)
- Dino Manuzzi : Cesena 1990-2009 (1 saisons d'élite, 23900 places)
- Adriatico : Pescara 1990-2005 (1 saisons d'élite, 20476 places)
- Arechi : Salernitana 1990-2008 (1 saisons d'élite, 31300 places)
- Giuseppe Sinigaglia : Como 1994-2002 (1 saisons d'élite, 13602 places)
- Giglio : Reggiana 1995-1998 (1 saisons d'élite, 21525 places)
- Omobono Tenni : Treviso 1997-2007 (1 saisons d'élite, 10000 places)

### Stades vus seulement en deuxième division (les trois pays)
Pierre-Pibarot ; Paul-Lignon ; Stade de l'Ill ; Francis-Le-Basser ; Robert-Diochon ; Pierre-Brisson ; Vallée du Cher ; Bauer ; Bram ; Jacques-Rimbault ; Marcel-Tribut ; Aimé-Giral ; Georges-Pompidou ; Bayard ; René-Gaillard ; Fred-Aubert ; Moulonguet ; La Colombière ; Rébeilleau ; Dominique-Duvauchelle ; Lesdiguières ; Gabriel-Montpied ; Léo-Lagrange ; Louis-Michel ; Jean-Antoine-Moueix ; Stade de la Rabine ; MMArena ; Stade Océane ; Stade de la Source ; Marcel-Verchère ; Charléty ; Stade de la Méditerranée ; Victoria Ground ; Alfred McAlpine Stadium ; Vale Park ; Prenton Park ; Roots Hall ; Blundell Park ; Elm Park ; Manor Ground ; County Ground ; Edgeley Park ; Gresty Road ; Gigg Lane ; Deepdale ; Priestfield ; The New Den ; Bescot Stadium ; Millmoor ; Ninian Park ; Home Park ; Withdean ; Ricoh Arena ; Layer Road ; Ashton Gate ; Bloomfield Road ; Liberty Stadium ; Keepmoat Stadium ; Cardiff City Stadium ; Glanford Park ; Meadow Lane ; The Den ; Ayresome Park ; Boothferry Park ; Abbey Stadium ; Upton Park ; Twerton Park ; Goldstone Ground ; London Road ; Griffin Park ; Silvio Appiani ; Porta Elisa ; Dorico ; Erasmo Iacovone ; Giovanni Celeste ; Partenio ; San Vito ; Comunale ; Giuseppe Grezar ; Cosimo Puttilli ; Alberto Pinto ; La Favorita ; Brianteo ; Degli Ulivi ; Paolo Mazza ; Libero Liberati ; Aci e Galatea ; Bruno Benelli ; Marcello Melani ; Teofilo Patini ; Alfredo Giraud ; Bruno Recchioni ; Ezio Scida ; Nereo Rocco ; Città di Arezzo ; Danilo Martelli ; Romeo Neri ; Matusa ; Alberto Picco ; Carlo Zecchini ; Pier Cesare Tombolato.

### Allemagne (saisons pas encore ouvertes)
- Tivoli (Alemannia Aachen ; puis Neuer Tivoli 2009, prestige 2)
- Wersestadion (Rot Weiss Ahlen, prestige 1)
- Erzgebirgsstadion (Erzgebirge Aue, prestige 1)
- Rosenaustadion (FC Augsbourg ; puis Impuls Arena 2009, prestige 2)
- Karl-Liebknecht-Stadion (SV Babelsberg, prestige 1)
- Olympiastadion (Bayern Munich ; puis Allianz Arena 2005, prestige 9)
- Alm (Arminia Bielefeld ; puis SchücoArena 2003, prestige 2)
- Ruhrstadion (VfL Bochum ; puis rewirpowerSTADION 2006, prestige 4)
- Olympiastadion (Blau-Weiß 90 Berlin, prestige 1)
- Sportforum (Chemnitzer FC ; puis Stadion an der Gellertstraße 1999, prestige 2)
- Stadion der Freundschaft (Energie Cottbus, prestige 2)
- Böllenfalltor (Darmstadt 98, prestige 2)
- Westfalenstadion (Borussia Dortmund ; puis Signal Iduna Park 2005, prestige 5)
- Rudolf-Harbig-Stadion (Dynamo Dresde, prestige 3)
- Rheinstadion (Fortuna Düsseldorf ; puis Paul-Janes-Stadion 2002, LTU arena 2004, Esprit Arena 2009, prestige 4)
- Stadion an der Hamburger Straße (Eintracht Brunswick ; puis Eintracht-Stadion 2008, prestige 2)
- Steigerwaldstadion (Rot-Weiß Erfurt, prestige 1)
- Georg-Melches-Stadion (Rot-Weiss Essen, prestige 2)
- Südstadion (Fortuna Cologne, prestige 1)
- Dreisamstadion (SC Fribourg ; puis badenova-Stadion 2004, prestige 2)
- Bornheimer Hang (FSV Francfort ; puis Frankfurter Volksbank Stadion 2006, Commerzbank-Arena 2008, Frankfurter Volksbank Stadion 2009, prestige 1)
- Playmobil-Stadion (Greuther Fürth, prestige 2)
- Heidewaldstadion (FC Gütersloh, prestige 1)
- Niedersachsenstadion (Hanovre 96 ; puis AWD-Arena 2002, AWD-Arena 2004, prestige 3)
- TSV-Kampfbahn (TSV Havelse, prestige 1)
- Olympiastadion (Hertha Berlin, prestige 4)
- Kurt-Wabbel-Stadion (Hallescher FC, prestige 1)
- Dietmar-Hopp-Stadion (Hoffenheim ; puis Rhein-Neckar-Arena 2008, prestige 2)
- Waldstadion (FC Hombourg, prestige 2)
- Ostseestadion (Hansa Rostock ; puis Ostseestadion 2001, DKB-Arena 2007, prestige 3)
- Volksparkstadion (Hambourg SV ; puis Volksparkstadion 2000, AOL Arena 2001, HSH Nordbank Arena 2006, prestige 6)
- Tuja-Stadion (FC Ingolstadt, prestige 1)
- Jahnstadion (Jahn Ratisbonne, prestige 1)
- Ernst-Abbe-Sportfeld (Carl Zeiss Iéna, prestige 2)
- Fritz-Walter-Stadion (1. FC Kaiserslautern, prestige 5)
- Stadion Oberwerth (TuS Coblence, prestige 1)
- Müngersdorfer Stadion (1. FC Cologne ; puis RheinEnergieStadion 2003, prestige 6)
- Wildparkstadion (Karlsruher SC, prestige 4)
- Bruno-Plache-Stadion (VfB Leipzig ; puis Zentralstadion 1991, null 1995, prestige 2)
- Lohmühle (VfB Lübeck, prestige 1)
- Ulrich-Haberland-Stadion (Bayer Leverkusen ; puis BayArena 1998, prestige 6)
- Bruchwegstadion (Mayence 05, prestige 2)
- Hindenburgstadion (SV Meppen ; puis Emslandstadion 1992, Vivaris Arena Emsland 2005, prestige 1)
- Bökelberg (Borussia Mönchengladbach ; puis Borussia-Park 2004, prestige 5)
- Wedaustadion (MSV Duisbourg ; puis MSV-Arena 2003, prestige 3)
- Städtisches Stadion (1. FC Nuremberg ; puis Frankenstadion 1991, easyCredit-Stadion 2005, prestige 4)
- Niederrheinstadion (Rot-Weiß Oberhausen, prestige 1)
- Bieberer Berg (Kickers Offenbach, prestige 2)
- Donnerschwee (VfB Oldenburg ; puis Marschweg-Stadion 1991, prestige 1)
- Bremer Brücke (VfL Osnabrück ; puis Piepenbrock-Stadion 1995, Osnatel-Arena 2004, prestige 2)
- Preußenstadion (Preußen Münster, prestige 1)
- Röntgen-Stadion (FC Remscheid, prestige 1)
- Stadion an der Kreuzeiche (SSV Reutlingen, prestige 1)
- Ludwigsparkstadion (1. FC Sarrebruck, prestige 2)
- Parkstadion (Schalke 04 ; puis Arena AufSchalke 2001, Veltins-Arena 2005, prestige 4)
- Hermann-Löns-Stadion (SC Paderborn ; puis Paragon Arena 2008, Energieteam Arena 2009, prestige 1)
- Leimbachstadion (Sportfreunde Siegen, prestige 1)
- Waldstadion (Eintracht Francfort ; puis Commerzbank-Arena 2005, prestige 6)
- Lohrheidestadion (SG Wattenscheid, prestige 2)
- Waldau (Stuttgarter Kickers ; puis Neckarstadion 1991, null 1992, Gazi-Stadion auf der Waldau 2004, prestige 2)
- Stahlstadion (Stahl Brandebourg ; puis Stadion am Quenz 1992, prestige 1)
- Wilhelm-Koch-Stadion (FC St. Pauli ; puis Millerntor-Stadion 1999, prestige 3)
- Alsenweg (Waldhof Mannheim ; puis Carl-Benz-Stadion 1993, prestige 2)
- Willy-Sachs-Stadion (Schweinfurt 05, prestige 1)
- Mommsenstadion (Tennis Borussia Berlin, prestige 1)
- Moselstadion (Eintracht Trèves, prestige 1)
- Grünwalder Stadion (TSV 1860 Munich ; puis Olympiastadion 1995, Grünwalder Stadion 2004, Allianz Arena 2005, prestige 2)
- Grotenburg-Stadion (KFC Uerdingen, prestige 3)
- Sportpark Unterhaching (SpVgg Unterhaching ; puis Generali Sportpark 2003, prestige 2)
- Donaustadion (SSV Ulm, prestige 1)
- Alte Försterei (Union Berlin ; puis Friedrich-Ludwig-Jahn-Sportpark 2008, null 2009, prestige 1)
- Neckarstadion (VfB Stuttgart ; puis Gottlieb-Daimler-Stadion 1993, Mercedes-Benz Arena 2008, prestige 6)
- Wacker-Arena (Wacker Burghausen, prestige 1)
- Brita-Arena (Wehen Wiesbaden, prestige 1)
- Weserstadion (Werder Brême, prestige 6)
- Elsterweg (VfL Wolfsburg ; puis Volkswagen Arena 2002, prestige 2)
- Stadion am Zoo (Wuppertaler SV, prestige 1)
- Westsachsenstadion (FSV Zwickau, prestige 1)

### Espagne (saisons pas encore ouvertes)
- Carlos Belmonte (Albacete, prestige 1)
- Nuevo Mirador (Algeciras, prestige 1)
- José Rico Pérez (Alicante, prestige 1)
- Juan Rojas (Almería ; puis Juegos Mediterráneos 2004, prestige 1)
- Mendizorrotza (Alavés, prestige 2)
- Federación Malagueña (Atlético Malagueño, prestige 1)
- Cerro del Espino (Atlético Madrid B, prestige 1)
- San Mamés (Athletic Bilbao, prestige 5)
- Vicente Calderón (Atlético Madrid, prestige 6)
- Román Suárez Puerta (Real Avilés, prestige 1)
- El Vivero (Badajoz ; puis Nuevo Vivero 1999, prestige 1)
- Camp Nou (FC Barcelone, prestige 9)
- Lezama (Bilbao Athletic, prestige 1)
- Benito Villamarín (Real Betis ; puis Manuel Ruiz de Lopera 1997, null 2010, prestige 4)
- El Plantío (Burgos CF, prestige 1)
- Mini Estadi (FC Barcelone B, prestige 1)
- Ramón de Carranza (Cádiz, prestige 2)
- La Rosaleda (CD Málaga, prestige 2)
- Balaídos (Celta Vigo, prestige 3)
- Santa Isabel (Compostela ; puis San Lázaro 1993, prestige 1)
- La Condomina (Ciudad de Murcia, prestige 1)
- Nuevo Arcángel (Córdoba, prestige 2)
- Castalia (Castellón, prestige 2)
- Cartagonova (Cartagena, prestige 1)
- Riazor (Deportivo La Corogne, prestige 3)
- San Pablo (Écija, prestige 1)
- Ipurua (Eibar, prestige 1)
- Santo Domingo (Polideportivo Ejido, prestige 1)
- Martínez Valero (Elche, prestige 2)
- Sarrià (Espanyol ; puis Montjuïc 1997, Cornellà-El Prat 2009, prestige 4)
- Francisco de la Hera (Extremadura, prestige 1)
- Vilatenim (Figueres, prestige 1)
- Las Margaritas (Getafe ; puis Coliseum Alfonso Pérez 1998, prestige 1)
- Nou Estadi de Tarragona (Gimnàstic, prestige 1)
- Montilivi (Girona, prestige 1)
- La Victoria de Pinos Puente (Granada 74, prestige 1)
- José Rico Pérez (Hércules, prestige 2)
- El Alcoraz (Huesca, prestige 1)
- La Victoria (Real Jaén ; puis Nuevo La Victoria 2001, prestige 1)
- Nou Estadi del Llevant (Levante ; puis Ciutat de València 1999, prestige 2)
- Luis Rodríguez de Miguel (Leganés ; puis Butarque 1998, prestige 1)
- Camp d'Esports (Lleida, prestige 2)
- Las Gaunas (Logroñés, prestige 2)
- Insular (Las Palmas ; puis Gran Canaria 2003, prestige 3)
- Francisco Artés Carrasco (Lorca Deportiva, prestige 1)
- Anxo Carro (Lugo, prestige 1)
- Son Bibiloni (Majorque B, prestige 1)
- Municipal de Marbella (Marbella, prestige 1)
- Romano (Mérida, prestige 1)
- La Rosaleda (Málaga, prestige 3)
- Lluís Sitjar (Majorque ; puis Son Moix 1999, prestige 3)
- La Condomina (Real Murcia ; puis Nueva Condomina 2006, prestige 2)
- Los Pajaritos (Numancia, prestige 1)
- Los Arcos (Orihuela, prestige 1)
- El Sadar (Osasuna ; puis Reyno de Navarra 2005, prestige 4)
- O Couto (Ourense, prestige 1)
- Carlos Tartiere (Real Oviedo ; puis Carlos Tartiere 2000, prestige 3)
- Nou Estadi de Palamós (Palamós, prestige 1)
- El Toralín (Ponferradina, prestige 1)
- Pasarón (Pontevedra, prestige 1)
- El Sardinero (Racing Santander, prestige 3)
- Vallecas (Rayo Vallecano, prestige 2)
- El Plantío (Real Burgos, prestige 2)
- Colombino (Recreativo Huelva ; puis Nuevo Colombino 2001, prestige 2)
- A Malata (Racing Ferrol, prestige 1)
- Santiago Bernabéu (Real Madrid, prestige 10)
- Ciudad Deportiva (Real Madrid Castilla ; puis Alfredo Di Stéfano 2006, prestige 1)
- Atotxa (Real Sociedad ; puis Anoeta 1993, prestige 5)
- Stadium Gal (Real Unión, prestige 1)
- Nova Creu Alta (Sabadell, prestige 2)
- Las Llanas (Sestao, prestige 1)
- Ramón Sánchez Pizjuán (Séville FC, prestige 5)
- Helmántico (Salamanca, prestige 2)
- El Molinón (Sporting Gijón, prestige 4)
- José Ramón Cisneros Palacios (Sevilla Atlético, prestige 1)
- Heliodoro Rodríguez López (Tenerife, prestige 3)
- Salto del Caballo (Toledo, prestige 1)
- Olímpic de Terrassa (Terrassa, prestige 1)
- Pepe Gonçálvez (Universidad Las Palmas, prestige 1)
- Luis Casanova (Valence CF ; puis Mestalla 1994, prestige 6)
- Municipal de Vecindario (Vecindario, prestige 1)
- El Madrigal (Villarreal, prestige 1)
- El Madrigal (Villarreal B, prestige 1)
- José Zorrilla (Real Valladolid, prestige 4)
- Chapín (Xerez, prestige 1)
- La Romareda (Real Saragosse, prestige 4)

### Portugal (saisons pas encore ouvertes)
- Estádio Municipal de Coimbra (Académica ; puis Estádio Cidade de Coimbra 2003, prestige 2)
- Estádio do Fontelo (Académico Viseu, prestige 1)
- Estádio Municipal de Águeda (Águeda, prestige 1)
- Estádio da Medideira (Amora, prestige 1)
- Complexo Desportivo FC Alverca (Alverca, prestige 1)
- Estádio Municipal Vale do Romeiro (Benfica Castelo Branco, prestige 1)
- Estádio do Restelo (Belenenses, prestige 4)
- Estádio Mário Duarte (Beira-Mar ; puis Estádio Municipal de Aveiro 2003, prestige 3)
- Estádio da Luz (Benfica ; puis Estádio da Luz 1994, Estádio da Luz 2003, prestige 9)
- Complexo Desportivo Fernando Mamede (Beja, prestige 1)
- Estádio do Bessa (Boavista ; puis Estádio do Bessa Século XXI 2003, prestige 5)
- Estádio 1º de Maio (SC Braga ; puis Estádio Municipal de Braga 2003, prestige 4)
- Campo da Verderena (Barreirense, prestige 1)
- Estádio Capitão César Correia (Campomaiorense, prestige 1)
- Campo José Lacerda Pinto Barreiros (Carregado, prestige 1)
- Estádio do CD Aves (Desportivo Aves, prestige 1)
- Estádio José Gomes (Estrela Amadora, prestige 3)
- Estádio Patalino (O Elvas, prestige 1)
- Estádio António Coimbra da Mota (Estoril, prestige 2)
- Estádio Padre Sá Pereira (Esposende, prestige 1)
- Estádio Comendador Manuel Violas (Espinho, prestige 2)
- Estádio Municipal 22 de Junho (Famalicão, prestige 2)
- Estádio de São Luís (Farense ; puis Estádio Algarve 2004, prestige 3)
- Estádio Municipal de Fátima (Fátima, prestige 1)
- Estádio Dr. José Vieira de Carvalho (FC Maia, prestige 1)
- Estádio das Antas (FC Porto ; puis Estádio das Antas 1997, Estádio do Dragão 2003, prestige 9)
- Estádio Marcolino de Castro (Feirense, prestige 1)
- Estádio Dr. Machado de Matos (Felgueiras, prestige 1)
- Complexo Desportivo do SC Freamunde (Freamunde, prestige 1)
- Estádio Municipal de Chaves (Chaves, prestige 3)
- Estádio de São Miguel (Gondomar, prestige 1)
- Estádio Adelino Ribeiro Novo (Gil Vicente ; puis Estádio Cidade de Barcelos 2004, prestige 2)
- Estádio Municipal de Albufeira (Imortal, prestige 1)
- Estádio Comendador Henrique Amorim (União Lamas, prestige 1)
- Estádio do Leça FC (Leça, prestige 1)
- Estádio Municipal de Loulé (Louletano ; puis Estádio Algarve 2004, prestige 1)
- Estádio Municipal de Vila Real de Santo António (Lusitano VRSA, prestige 1)
- Estádio do Mar (Leixões, prestige 2)
- Estádio Comendador Joaquim de Almeida Freitas (Moreirense, prestige 1)
- Estádio Municipal de Marco de Canaveses (Marco, prestige 1)
- Estádio dos Barreiros (Marítimo ; puis Estádio dos Barreiros 2009, prestige 4)
- Estádio dos Barreiros (Nacional ; puis Estádio Eng.º Rui Alves 1998, Estádio da Madeira 2007, prestige 2)
- Estádio Municipal José Bento Pessoa (Naval, prestige 1)
- Estádio José Arcanjo (Olhanense, prestige 1)
- Estádio Carlos Osório (Oliveirense, prestige 1)
- Estádio Alfredo Marques Augusto (Olivais e Moscavide, prestige 1)
- Estádio Marques da Silva (Ovarense, prestige 1)
- Estádio da Mata Real (Paços de Ferreira, prestige 2)
- Estádio Municipal 25 de Abril (Penafiel, prestige 2)
- Estádio Municipal de Portimão (Portimonense, prestige 2)
- Estádio dos Arcos (Rio Ave, prestige 2)
- Estádio Municipal José dos Santos Pinto (Sporting Covilhã, prestige 1)
- Estádio Engenheiro Vidal Pinheiro (Salgueiros, prestige 3)
- Estádio José Alvalade (Sporting Portugal ; puis Estádio José Alvalade 2003, prestige 7)
- Estádio de São Miguel (Ponta Delgada) (Santa Clara, prestige 1)
- Estádio Abel Alves de Figueiredo (Tirsense, prestige 2)
- Estádio Manuel Marques (Torreense, prestige 1)
- Estádio do CD Trofense (Trofense, prestige 1)
- Estádio Municipal de Leiria (União Leiria, prestige 2)
- Estádio dos Barreiros (União Madeira ; puis Campo Adelino Rodrigues 2008, prestige 2)
- Estádio Municipal de Guimarães (Vitória Guimarães ; puis Estádio D. Afonso Henriques 2003, prestige 5)
- Estádio do FC Vizela (Vizela, prestige 1)
- Estádio do Varzim SC (Varzim, prestige 1)
- Estádio do Bonfim (Vitória Setúbal, prestige 4)
