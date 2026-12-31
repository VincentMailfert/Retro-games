module.exports = {
  adresse: "jeu-manager-foot-retro", type: "jeu", ordre: 0,
  titre: "Multiplex, le jeu de manager de foot rétro gratuit",
  h1: "Multiplex, un jeu de manager de foot rétro, gratuit et sans installation",
  description: "Multiplex est un jeu de manager de foot rétro gratuit, en français, dans le navigateur : France, Angleterre et Italie, de 1990 à {{fin}}, vrais clubs et effectifs.",
  court: "Ce que c'est, comment on y joue, ce qui est gratuit, et les réponses aux questions qu'on se pose avant de commencer.",
  image: "direct", vignette: "jeu-club", alt: "Un match en direct dans Multiplex : le stade en 3D à gauche, le téléscripteur qui raconte le match à droite",
  legende: "Un match en direct : le stade à gauche, le téléscripteur à droite.",
  chapo: "Vous choisissez une saison, un club, et vous en devenez l'entraîneur et le président. Le match se suit en direct, comme à la radio le samedi soir, avec les buts des autres stades qui tombent. Tout se passe dans le navigateur, sur ordinateur comme au téléphone.",
  corps: `
<h2>Un championnat d'époque, et c'est vous qui décidez</h2>
<p>Multiplex propose {{saisons}} saisons de départ, de 1990-91 à {{derniere}}, en France, en Angleterre et en Italie. Dans chaque pays, les deux premières divisions sont jouables. Les effectifs sont ceux de l'époque : Zidane est à Bordeaux en 1995, Cantona à Manchester, Vialli à la Sampdoria.</p>
<p>À partir de là, l'histoire est la vôtre. Vous composez l'équipe, vous vendez, vous achetez, vous parlez au vestiaire à la mi-temps. La saison terminée, une autre commence, avec les montées, les descentes et les jeunes qui poussent.</p>

<figure><img src="{{base}}pages-img/jeu-effectif.webp" width="1200" height="768" loading="lazy" alt="L'effectif de l'Olympique de Marseille en 1995-96 dans Multiplex"><figcaption>L'effectif de Marseille au départ de la saison 1995-96, en Division 2.</figcaption></figure>

<h2>Pourquoi ce nom</h2>
<p>Dans les années 90, le samedi soir, on suivait tous les matchs à la fois, l'oreille collée au transistor. Un but à Lens, on file à Bollaert ; un penalty à Marseille, on repart au Vélodrome. Cela s'appelait le multiplex. Le jeu essaie de retrouver ce plaisir-là.</p>

<h2>En quoi il diffère des autres jeux de manager</h2>
<p>Les grands jeux du genre simulent le football d'aujourd'hui dans le moindre détail, et demandent beaucoup de temps. Multiplex va dans l'autre sens. On comprend l'écran en deux minutes, une journée de championnat se joue pendant un trajet en train, et tout se passe hier. Ici, on ne cherche pas la prochaine pépite du championnat brésilien : on se demande ce que serait devenu Auxerre si Guy Roux avait eu trois attaquants de plus.</p>

<figure><img src="{{base}}pages-img/jeu-club.webp" width="1200" height="768" loading="lazy" alt="L'écran du club de Marseille dans Multiplex, avec le stade Vélodrome en maquette"><figcaption>L'écran du club, avec son stade à faire grandir.</figcaption></figure>`,
  faq: [
    ["Multiplex est-il vraiment gratuit ?", "Oui. Il n'y a ni abonnement ni publicité. Ceux qui le souhaitent peuvent offrir un café à l'auteur, mais cela ne donne aucun avantage dans le jeu."],
    ["Faut-il installer quelque chose ou créer un compte ?", "Non. Le jeu s'ouvre dans le navigateur, à l'adresse multiplex.club. Le compte est facultatif : il sert seulement à retrouver ses carrières sur plusieurs appareils."],
    ["Peut-on y jouer sur téléphone ?", "Oui, sur téléphone, tablette et ordinateur. Les écrans s'adaptent."],
    ["Quels championnats et quelles saisons sont disponibles ?", "La France de 1990-91 à {{finFR}}, l'Angleterre et l'Italie de 1990-91 à 2009-10, avec deux divisions par pays. Cela fait {{saisons}} saisons et plus de {{clubs}} clubs."],
    ["Toutes les saisons sont-elles ouvertes dès le début ?", "Non. {{ouvertes}} saisons sont jouables tout de suite, dans les trois pays. Les autres s'ouvrent avec des clés, et on gagne une clé en devenant champion de première division."],
    ["Les joueurs et les clubs sont-ils réels ?", "Oui, les noms, les clubs et les effectifs viennent de l'époque. Les notes sont l'avis de l'auteur, et les données restent approximatives. Le jeu n'utilise pas les écussons officiels et n'est lié à aucun club ni à aucune ligue."],
    ["Ma partie est-elle sauvegardée ?", "Oui, automatiquement, dans votre navigateur. On peut mener quatre carrières en parallèle. Avec un compte, on les retrouve aussi en ligne."],
    ["Peut-on commencer en deuxième division ?", "Oui. C'est même une des meilleures façons de jouer : prendre Marseille en Division 2 en 1995 et le ramener dans l'élite, par exemple."],
  ],
  sources: [],
};
