module.exports = {
  adresse: "saisons/division-1-1999-2000", type: "saison", ordre: 4,
  titre: "Division 1 1999-2000 : Monaco, Calais et Gueugnon",
  h1: "Division 1 1999-2000 : Monaco champion, les petits au Stade de France",
  description: "Classement, buteurs et histoire de la saison 1999-2000 : le Monaco de Trezeguet et Simone, l'OM sauvé à la différence de buts, Calais et Gueugnon en finale.",
  court: "Monaco marque 69 buts, Marseille se sauve pour deux buts, et deux petits clubs s'invitent au Stade de France à quinze jours d'écart.",
  image: "louis-ii", alt: "Le stade Louis-II de Monaco et ses arches, reconstitué en 3D dans le jeu Multiplex",
  legende: "Le stade Louis-II et ses arches, dans Multiplex.",
  chapo: "Le champion s'appelle Monaco, avec la meilleure attaque du pays. Mais au printemps 2000, la France du football regarde ailleurs : un club de Division 2 et une équipe d'amateurs jouent chacun une finale au Stade de France.",
  corps: `
<h2>Monaco et son duo</h2>
<p>L'équipe de Claude Puel prend le titre avec 65 points, sept de plus que le Paris Saint-Germain. C'est le septième de l'histoire du club. Elle marque 69 buts en trente-quatre matchs, quinze de plus que la deuxième attaque du championnat.</p>
<p>Deux hommes en fournissent l'essentiel. David Trezeguet en met vingt-deux, Marco Simone vingt et un : quarante-trois à eux deux, plus de six buts monégasques sur dix. Derrière eux, l'Argentin Marcelo Gallardo est élu meilleur joueur de la saison. Aucun des deux buteurs n'est pourtant le premier du classement. C'est Sonny Anderson, vingt-trois buts avec Lyon, qui les devance d'un rien.</p>

<h2>Marseille à deux buts du vide</h2>
<p>Regardez le bas du tableau. Marseille est quinzième avec 42 points. Nancy est seizième avec 42 points, et descend. Entre les deux, il n'y a que la différence de buts : zéro pour l'OM, moins deux pour Nancy. Un an plus tôt, Marseille se battait pour le titre. Le Havre et Montpellier accompagnent les Lorrains en Division 2.</p>

<h2>Gueugnon, le 22 avril</h2>
<p>La finale de la Coupe de la Ligue oppose le Paris Saint-Germain, futur deuxième du championnat, au FC Gueugnon, club de Division 2. Plus de 75 000 personnes sont au Stade de France. Marcelo Trapasso ouvre le score peu après l'heure de jeu, Sylvain Flauto ajoute le second dans les dernières minutes. 2-0 pour Gueugnon. Aucun autre club hors de l'élite n'a jamais gagné cette Coupe, qui n'existe plus aujourd'hui.</p>

<h2>Calais, le 7 mai</h2>
<p>Quinze jours plus tard, c'est au tour du Calais Racing Union, qui joue en CFA, le quatrième niveau, avec des amateurs. Il a éliminé deux clubs de Division 2 aux tirs au but, Lille puis Cannes. Il a ensuite battu deux clubs de l'élite : Strasbourg, 2-1, et Bordeaux, 3-1 après prolongation.</p>
<p>En finale contre Nantes, devant 78 717 spectateurs, Jérôme Dutitre donne même l'avantage aux Calaisiens avant la pause. Antoine Sibierski égalise, puis marque encore dans le temps additionnel. 2-1 pour Nantes. On a retenu le nom du perdant.</p>`,
  tableau: { titre: "Le classement final", lignes: [
    ["Monaco",20,5,9,69,38,65,"Champion"],["Paris Saint-Germain",16,10,8,54,40,58],["Lyon",16,8,10,45,42,56],["Bordeaux",15,9,10,52,40,54],["Lens",14,7,13,42,41,49],["Saint-Étienne",13,9,12,46,47,48],["Sedan",13,9,12,43,44,48],["Auxerre",13,8,13,37,39,47],["Strasbourg",13,7,14,42,52,46],["Bastia",11,12,11,43,39,45],["Metz",9,17,8,38,33,44],["Nantes",12,7,15,39,40,43],["Rennes",12,7,15,44,48,43],["Troyes",13,4,17,36,52,43],["Marseille",9,15,10,45,45,42],["Nancy",11,9,14,43,45,42,"Relégué"],["Le Havre",9,7,18,30,52,34,"Relégué"],["Montpellier",7,10,17,39,50,31,"Relégué"]] },
  apresTableau: `
<h2>Metz, l'équipe qui ne savait pas finir</h2>
<p>Une curiosité pour la route : Metz n'a perdu que huit matchs, moins que le champion, et possède la meilleure défense du pays avec 33 buts encaissés. Mais il a fait dix-sept nuls, un match sur deux. Résultat : onzième, à vingt et un points de Monaco. Depuis que la victoire vaut trois points, ne pas perdre ne suffit plus.</p>`,
  jeu: { pays: "France", nom: "Le bug de l'an 2000", titre: "1999-00", texte: "Le vrai championnat ne comptait que dix-huit clubs cette année-là. Multiplex en aligne vingt : Lorient et Sochaux sont repêchés. Vous pouvez aussi prendre Gueugnon en Division 2 et refaire le coup d'avril." },
  sources: [
    ["RSSSF, France 1999/2000 (classement, buteurs, coupes)", "https://rsssf.org/tablesf/fran00.html"],
    ["Wikipédia (en), 1999–2000 French Division 1", "https://en.wikipedia.org/wiki/1999%E2%80%932000_French_Division_1"],
    ["Wikipédia (en), saison 1999-2000 de l'AS Monaco", "https://en.wikipedia.org/wiki/1999%E2%80%932000_AS_Monaco_FC_season"],
    ["beIN Sports, Gueugnon bat le PSG", "https://www.beinsports.com/en/football/news/this-day-in-sport-french-minnows-stun-psg/1453611"],
    ["UEFA, le souvenir de Calais", "https://www.uefa.com/news-media/news/01b4-0f84878bb65f-f6f7a82d426b-1000--calais-rekindle-french-cup-dreams"],
  ],
};
