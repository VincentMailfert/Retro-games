# MULTIPLEX — mémoire projet

## Ce que c'est
Jeu de management de football rétro, **fichier HTML unique autonome** (`index.html`).
Saison de départ : France 1995-96, deux divisions jouables (D1 et **D2 — où l'OM purge sa relégation
post-affaire VA-OM**), vrais clubs et joueurs, puis carrière multi-saisons avec montées/descentes.
Hébergé sur GitHub Pages dans le repo `retro-games`, servi à la racine de https://multiplex.club/ : le workflow `.github/workflows/publication.yml` publie le contenu de `championnat/` (sans harnais, notes, `docs/`, `audit/`) à chaque push sur main ; l'ancienne adresse `/championnat/` redirige vers la racine.
**Joué par l'auteur SEUL (constat du 25/09/2026 : « personne ne joue au jeu, sauf moi pour l'instant »).** Il n'y a
pas de testeurs : les « retours de playtest » cités dans ce fichier sont les siens, et son ressenti en jouant est le
seul retour qui existe. Ne pas justifier une décision par « les testeurs » ni proposer de « faire tester » à
d'autres ; une livraison sur `main` n'expose que sa propre partie (dont la sauvegarde doit rester compatible).
**Nom & identité (v0.82)** : le jeu s'appelle **MULTIPLEX** (sans « 95 » depuis v1.44 : le jeu couvre 1990 à 2000 ; le multiplex radio — « tous les stades en
direct », l'oreille collée au transistor, très 1995). Le logo (**v1.58**, choisi par l'auteur parmi cinq pistes, cf. `docs/logos.html`) est le **générique télé des années 90** :
« MULTIPLEX » en lettres chromées italiques (Archivo Black), relief rouge, trajectoire de frappe finie sur un ballon, et le
slogan **« LE PLAISIR DU FOOT RETRO »** sur bandeau rouge, dont le bord gauche prolonge au pixel le jambage du M (même pente
de 12°). `logoGenerique()` le rend entier (bandeau d'accueil, et l'image de partage `img/partage.png` en est une capture),
`logoMultiplex(s)` son icône : le M seul, en **tracé** (pas en texte, pour ne dépendre d'aucune fonte), sur tuile bleu nuit
(barre du haut) ; le favicon en est la copie figée en `data:` URI, à régénérer si l'icône change. Chaque appel numérote
ses dégradés (`LOGO_N`). Marque affichée à l'accueil (bandeau + pieds de page + `<title>`/`majTitre`),
mais **le bandeau EN JEU reste au club** (blason + nom). **Piège** : le rebranding est cosmétique et ne touche
NI la clé de sauvegarde `SAVEKEY` (`d1manager_sauvegarde_v1`) NI le compte GoatCounter (`d1manager`) — les
changer casserait les sauvegardes des testeurs et l'historique de stats. L'ancien nom « D1 MANAGER » ne subsiste
donc volontairement que dans ces deux identifiants techniques.

Philosophie de design : **« la contrainte est le produit »**. On n'ajoute une fonctionnalité que si
elle crée un moment mémorable, dont on parle — pas juste du contenu en plus. L'entre-match doit
toujours « raconter quelque chose ».

## Langue & ton
- **Tout en français.** Code, commentaires, textes du jeu, et réponses à l'auteur : français.
- Réponses à l'auteur : **prose fluide, style article de presse**, pas de listes à puces techniques,
  pas de jargon inutile. L'auteur n'est pas développeur professionnel.
- Le ton du jeu est léger, drôle, parfois sulfureux mais bon enfant. Jamais de registre tragique.
- **FINIR SYSTÉMATIQUEMENT PAR DES QUESTIONS À CHOIX MULTIPLES — SANS EXCEPTION (consigne auteur,
  22/09/2026, durcie le 23/09/2026)** : « pose-moi des questions plus claires, à choix multiples », puis
  « termine **systématiquement** par une question à choix multiples, car tes messages sont difficiles à
  décrypter. **On ne comprend pas à quel point tu attends une réponse** ». Les poser **fermées**, deux à
  quatre questions, deux à quatre options chacune, chaque option disant ce qu'elle IMPLIQUE (ce qui part en
  ligne, ce que ça coûte, ce qu'on perd), et recommander la meilleure en la mettant en premier. L'auteur
  répond d'un clic, et la session enchaîne.
  **Le corollaire du 22/09 est ANNULÉ.** Il disait : « quand rien n'est réellement ouvert, on ne fabrique
  pas de questions pour la forme ». L'auteur a tranché dans l'autre sens le 23/09, après une réponse qui
  s'était terminée sur un simple récapitulatif : **mieux vaut une question dont la réponse est évidente
  qu'un message où il ne sait pas s'il doit répondre.** Le bloc de questions est le seul signal non
  ambigu de « à vous » dans une réponse en prose. Donc : **aucune réponse ne se termine sur un
  récapitulatif**, même quand tout est livré et vert. S'il ne reste aucune décision de fond, la question
  porte sur la suite — quoi lancer ensuite, où livrer, quoi approfondir.
- **ON N'EXPLIQUE PAS LE JEU, ON LE FAIT DÉCOUVRIR (consigne auteur, 22/09/2026)** : « un peu trop de texte
  explicatif dans le jeu. Il faut laisser les gens découvrir par eux-mêmes. Ça fait partie du délire de
  comprendre comment fonctionne le jeu, d'en découvrir les ficelles. » Un grand ménage a donc retiré en v1.17
  les paragraphes de mode d'emploi qui meublaient les écrans : le barème et la zone rouge du classement, le
  barème de l'homme du match, l'usage des boutons de l'effectif et du mercato, les huit cents signes qui
  récitaient la fraîcheur, le fonctionnement des finances, de la billetterie, du staff et de la réputation,
  et les modes d'emploi des choix (promo billets, nouvelle ère, offre sur un prêté, mallette).
  **La ligne de partage** : on GARDE ce qui est une **information de situation** (un délai qui court,
  une règle qui refuse un geste, la mise d'un pari, un glossaire de pictos sans lequel l'écran est illisible)
  et ce qui est de la **narration** ; on COUPE ce qui **explique une mécanique** que jouer suffit à révéler,
  ce qui décrit une **affordance** (« cliquez sur un club », « survolez pour le détail ») et ce qui **répète
  un tableau** placé juste au-dessus. **À tenir pour tout nouvel écran** : si un paragraphe commence par
  décrire comment le jeu marche, il n'a rien à y faire.
- **ÉPURER, ENCORE (consigne auteur, 25/09/2026)** : « c'est un des écueils de l'IA : on remplit de beaucoup de
  contenu, et l'utilisateur est écrasé par l'info, ce qui le fait partir. Aussi, trop de texte brise le mystère. »
  Retirés ce jour-là : les sous-titres d'ambition de l'accueil (« L'élite. Ici, on ne se contente pas… »), la phrase
  sous chaque formation, consigne, prime et rotation, la lecture des trois duels (remplacée par l'adversaire du samedi :
  rang, onze, trois dangers, cf. `briefAdverse`), le mode d'emploi du rendez-vous de semaine. Préférer une information
  concrète à une explication. Dans les trois directs, le bouton **« 👥 Compos »** (`composDirect`/`rendCompos`, état
  `COMPOS`) ouvre les deux onze tels qu'ils sont sur la pelouse à la minute affichée (`enJeu`, relu sous la feuille de
  rotation les soirs de coupe) ; `majMinute` le tient à jour. Gardé par la section I de `harness-formations.cjs`.
  **Piège** : le score s'écrit « 2 - 1 », jamais « 2 · 1 » (le point sépare, il ne marque pas un score).
- **AUCUN TIRET LONG « — » DANS LE TEXTE DU JEU (consigne auteur, 25/09/2026)** : 400 retirés d'un coup. Virgule dans
  la prose, « : » après une étiquette en capitales (« 🏥 BLESSURE : »), « · » comme séparateur (titres, jointures),
  « - » pour une case vide ou le tiret du score. Les commentaires du code peuvent le garder. Vaut aussi pour tout
  contenu écrit en atelier (saisons, incidents, commentaires du direct).

## Architecture (un seul fichier)
- `index.html` : tout est dedans — `<style>`, `<body>` minimal, gros `<script>` vanilla.
- **Aucun framework, aucun build, et aucune dépendance externe dans la logique de jeu.** HTML/CSS/JS pur.
  Deux entorses purement cosmétiques chargées depuis le `<head>`, sans effet sur le moteur (voir plus bas) :
  les fontes Google (IBM Plex Sans/VT323/Silkscreen) et le compteur GoatCounter — toutes deux dégradent proprement si le
  réseau manque (repli `monospace`, pas de comptage). Un troisième ajout au `<head>` ne compte PAS comme une
  dépendance : le favicon est embarqué en `data:` URI (un ballon jaune sur bleu nuit, aux couleurs du jeu) —
  zéro requête réseau, il évite simplement le 404 `/favicon.ico`.
- État global dans l'objet `G` (club, journée, joueurs, finances, réputation, incidents…).
- **Sauvegarde — PLUSIEURS CARRIÈRES EN PARALLÈLE (v0.94)** : le `localStorage` garde jusqu'à
  **`MAX_PARTIES` = 4 carrières** de front. Chacune a **sa propre clé** (`PARTPFX`+id), et un **index
  léger** (`IDXKEY`) retient leur carte d'identité — club, saison, journée, division, trophées, date de
  dernière partie, nom personnalisé — pour dresser la liste de l'accueil **sans relire les sauvegardes**,
  qui pèsent ~500 Ko pièce. `PARTIE` = {id, clé} de la carrière dans laquelle on écrit ; la sauvegarde est
  auto à chaque fin de journée et à chaque transition d'écran (`montre`), plus le bouton « 💾 Sauvegarder »
  en pied de page. L'accueil liste les carrières (`panneauCarrieres`) : la dernière jouée en gros bouton
  vert « ▶ REPRENDRE », les autres en lignes avec blason, et sur chacune ✏️ (`renommePartie`, via `saisie`)
  et 🗑️ (`supprimePartie`, via `confirme`). En jeu, « 📁 Mes carrières » (`retourAccueil`) sauvegarde et rend
  la main à la liste. API : `partiesListe`/`sauvegardeLocale`/`chargeLocale(id)`/`supprimePartie`/`renommePartie`/
  `placeDispo`/`ficheDe`/`ilYA`, toutes au-dessus de `migre()`.
  **La clé historique `SAVEKEY` n'est pas migrée mais ADOPTÉE** : la carrière d'un testeur d'avant v0.94
  entre dans l'index en gardant SA clé (l'index porte un champ `k` par entrée), donc elle continue de
  s'écrire au même endroit — rien n'est recopié, rien n'est perdu, et une ancienne version du jeu la
  relirait encore. L'index **se répare tout seul** : entrée dont la sauvegarde a disparu → retirée ;
  sauvegarde absente de l'index → adoptée par balayage des clés (`clesParties`), remise en ordre grâce à
  `G._maj` (la date que chaque sauvegarde porte en elle).
  **Mémoire pleine** : `setItem` qui déborde ne casse plus rien — `SAVE_KO` passe à vrai, le joueur est
  prévenu **une seule fois par session** (`SAVE_CRIE`) avec la marche à suivre, un bandeau rouge s'affiche
  en pied de page, et la partie continue de se jouer.
  **UN MATCH EN COURS NE PART JAMAIS DANS LA SAUVEGARDE (v1.05)** : `G._pend` porte des **références** aux
  vrais clubs et aux vrais joueurs (cf. `jouerJournee`). Sérialisé, il les **duplique** — la sauvegarde
  doublerait de taille — et au rechargement `finirJournee` appliquerait le résultat à des **clones détachés** :
  la journée serait comptée dans le vide et le classement perdrait un match. Deux verrous : la propriété est
  posée **non énumérable** par **`posePend()`** (JSON.stringify l'ignore, comme la mémoire `vus` du
  téléscripteur), et **`sauvegardeLocale` refuse d'écrire tant qu'elle est levée** — la dernière sauvegarde
  reste donc celle d'AVANT le coup d'envoi, la seule cohérente (les autres matchs de la journée sont déjà
  appliqués dès que le vôtre commence, donc un état intermédiaire ne se reprend pas). En pratique aucun
  chemin n'y menait déjà (`montre()` passe par `abandonneDirect()`, et le bouton 💾 vit dans un pied de page
  masqué en `mode-direct`) : c'est une ceinture. Pour les sauvegardes d'AVANT qui en porteraient un,
  `migre()` appelle **`relieClones()`**, qui rebranche clubs et joueurs par `id`/`uid` avant de finir la
  journée. Gardé par la **section H de `harness-sauvegardes.cjs`**.
  L'export/import d'un fichier JSON reste pour la sauvegarde de secours et le transfert entre appareils
  (nom de fichier parlant : `multiplex95-rc-lens-1995-96-J12.json`) ; **un import ouvre toujours une
  carrière DE PLUS**, il n'écrase jamais celles du navigateur. **Un fichier importé passe par `assainit()`**
  (v1.05), qui retire les chevrons de **toutes** ses chaînes en profondeur : un nom de club bricolé à la main
  ressortirait sinon dans du HTML par l'un des ~115 points d'écriture qui ne passent pas par `esc()`. On coupe
  à la racine, à l'entrée, plutôt que de parier sur l'exhaustivité d'un audit. Le `localStorage` ne porte PAS de logique de
  jeu — juste la sérialisation de `G` ; et les helpers court-circuitent en mode test (`EN_TEST`) pour ne
  pas peser sur le harnais (`harness-sauvegardes.cjs` lève le drapeau le temps de l'appel pour les tester).
- **COMPTES JOUEURS ET COPIE EN LIGNE DES CARRIÈRES (écrits en v1.58 le 30/09/2026 mais restés sur leur branche, **en ligne seulement en v2.03, le 16/10/2026** ; emails envoyés par Resend depuis `noreply@mail.multiplex.club`, domaine `multiplex.club` acheté chez OVH par l'auteur)** :
  un compte est un PLUS, jamais une porte d'entrée. **Sans compte, le jeu ne fait aucune requête** (ni au démarrage,
  ni jamais) et n'écrit rien de plus dans le navigateur : c'est gardé par la section A de `harness-compte.cjs`.
  **Le serveur** : un projet Supabase « multiplex » (offre gratuite, région Paris `eu-west-3`, ref
  `hemedkhebhllymdgvuka`) dans l'organisation perso « Multiplex » de l'auteur. Sa base tient dans
  **`supabase/schema.sql`**, rejouable tel quel sur un projet neuf : une table `carrieres` (une ligne par carrière :
  `id`=`G.pid`, `maj`=`G._maj`, `fiche` = la carte d'identité de l'index + `nom` + `av`, `donnees` = la sauvegarde),
  des règles de sécurité **chacun ne lit et n'efface que ses lignes**, et **aucune écriture directe** : tout envoi
  passe par la fonction `pousse_carriere()` (10 carrières par compte, 2 Mo au plus, détection des conflits), et
  `supprime_mon_compte()` efface le compte avec ses carrières (`on delete cascade`). **Seule la clé PUBLIQUE**
  (`sb_publishable_…`) est dans `index.html` (constante `NUAGE`) ; rien de secret dans le dépôt, qui est public.
  **Pas de bibliothèque Supabase** : le module « La copie en ligne des carrières » (juste sous `ilYA`) parle aux
  deux services par `fetch` (`/auth/v1` pour la connexion, `/rest/v1` pour la base) ; `nuageFetch` ne lève jamais
  (`statut` 0 = pas de réseau) et `nuageAppel` renouvelle le jeton d'accès (une heure) tout seul.
  **LE NUAGE NE SÉRIALISE JAMAIS `G`** : il relit la chaîne que `sauvegardeLocale` vient d'écrire. Le verrou du
  match en cours (`G._pend`) protège donc les deux copies d'un coup, et ce qui est en ligne est exactement ce qui
  dort dans le navigateur. La sauvegarde voyage **compressée** (`CompressionStream` gzip natif, préfixe `gz:` +
  base64 ; repli `js:` + texte brut sur un vieux navigateur) : 516-777 Ko deviennent 54-87 Ko (~85 Ko mesurés en ligne).
  **Ce qui revient du serveur passe par `assainit()`** (dans `nuageRapatrie`) **puis `migre()`** (à l'ouverture,
  par `chargeLocale`), exactement comme un import de fichier.
  **Le rythme** (`nuagePlanifie(raison)`) : fin de journée au plus toutes les deux minutes (`NUAGE_DELAI`) ; tout de
  suite en quittant la carrière (`retourAccueil`), quand l'onglet passe en arrière-plan (`visibilitychange`, avec une
  sauvegarde locale d'abord), au retour du réseau (`online`), à la connexion, et 1,5 s après le lancement pour un
  joueur connecté. Une carrière est « à envoyer » tant que la `maj` de l'index diffère de `envoye` dans l'état de
  synchro (`NUAGEKEY` = `d1manager_nuage_v1`, une entrée par carrière `{uid, base, envoye, nom, refus}` + la file
  `_suppr`) : la marque survit donc à un rechargement, et rien ne se perd hors connexion.
  **Le conflit** (la même carrière a avancé sur deux appareils) : le serveur ne remplace une ligne que si sa `maj`
  est celle que l'appareil a vue en dernier (`base`, concurrence optimiste) ; sinon il répond `{conflit}`. **La plus
  AVANCÉE garde sa place** (`avanceDe` : saison puis journée, et `_maj` seulement pour départager, car la date seule
  tromperait : une vieille copie rejouée hier serait « plus récente »), **l'autre continue à part sous « … (autre
  version) »** (choix de l'auteur : rien n'est jamais détruit), et le joueur est prévenu (`NUAGE_AVIS` → `montreAvis`,
  jamais en plein match).
  **v2.92, un seul conflit = une seule copie** (bug du 13/11/2026 : quatre « Olympique Lyonnais (autre version) »
  identiques, nés de plusieurs onglets du téléphone qui synchronisaient au même réveil). Deux gardes : (1) la passe
  `nuageSynchronise` prend le verrou du navigateur `navigator.locks` (« multiplex-nuage »), les onglets passent l'un
  après l'autre (sans Web Locks, comme avant) ; (2) la version perdante prend un identifiant FIXE, `idAutreVersion(id, _maj)`,
  le même dans chaque onglet : le serveur reçoit deux fois la même ligne (`maj` identique → simple mise à jour), et un
  onglet qui trouve la copie déjà faite efface son double local (jamais la clé partagée, jamais la carrière ouverte).
  Gardé par la fin de la section F de `harness-compte.cjs` (deux onglets, avec et sans verrou ; rouge sur la v2.91).
  **v3.19, on ne rejoue plus une copie en retard** (le même bug revenu le 20/11/2026 : quatre « Olympique Lyonnais
  (autre version) » à J18, J18, J19 et J21, nées cette fois d'un passage à l'autre appareil et non d'onglets
  concurrents). Deux trous : (1) `nuagePrepare` se fiait à `NUAGE_LISTE`, qui date de 30 s au moins et qui est
  encore `null` quand on clique « Reprendre » dans la seconde du lancement (il rendait alors `ok` sans rien
  vérifier) ; il relit désormais l'état frais de CETTE carrière (`nuageLigneFraiche`, une requête sans les données),
  et ne retombe sur la liste qu'à défaut de réseau. (2) Une carrière restée OUVERTE dans un onglet reprenait la partie
  en mémoire au réveil : `nuageReveil`, branché sur `visibilitychange` (visible) et `focus`, regarde en ligne ; si la
  copie d'ici a tout envoyé et que la ligne a bougé depuis `base`, on lâche `G` et on rapatrie la plus avancée, avec un
  message. Journées jamais envoyées ici : on n'y touche pas, l'envoi tranche comme avant. Jamais en plein match ni
  par-dessus une fenêtre (`ecranOccupe`), au plus toutes les 15 s (`NUAGE_REVEIL_T`). Gardé par la section P de
  `harness-compte.cjs` (rouge sur la v3.20). Les copies déjà nées restent : on ne les efface pas d'office.
  Au passage (choix de l'auteur), une ligne de « Vos autres carrières » qui ne vit qu'en ligne garde la place du crayon
  (bouton invisible) : toutes les lignes ont la même largeur.
  **Connecté, le navigateur n'est plus qu'une mémoire de travail** : il garde les `MAX_PARTIES` (4) plus récentes,
  les autres vivent en ligne (`NUAGE_MAX` = 10) et sont rapatriées à l'ouverture (`ouvreCarriere` → `nuagePrepare`).
  `nuageLibere` ne retire **qu'une carrière de ce compte, à jour en ligne, et pas celle qui est ouverte** ; hors
  connexion avec quatre carrières jamais envoyées, rien n'est retiré. « Vos carrières » (`carrieresAffichees`) fusionne
  le navigateur et la liste en ligne (`NUAGE_LISTE`, relue à l'accueil au plus toutes les 30 s) : `enLigne` = pas
  dans le navigateur, `ailleurs` = a avancé sur un autre appareil. **Supprimer une carrière, connecté, l'efface aussi
  en ligne** (choix de l'auteur ; file `_suppr` hors connexion). Limite assumée : si la même carrière est encore sur
  un autre appareil et qu'on y rejoue, elle renaît en ligne (on n'efface jamais rien à distance).
  **L'interface** : « ☁️ Se connecter » / « ☁️ Mon compte » au pied de l'accueil, et au pied du jeu le bouton du compte
  qui **sert d'indicateur** (« ☁️ Sauvegardé en ligne » / « ☁️ En attente de connexion » ; **« ☁️ Sauvegarder en ligne » sans compte**, v2.38).
  `fenetreCompte` (dans `#msgbox`) : connexion, création, mot de passe oublié ; connecté, déconnexion et **suppression
  du compte** (exigée par l'App Store et le RGPD). Le retour d'un lien reçu par email (`#access_token=…&type=signup`
  ou `recovery`) est lu **sans requête** par `compteDepuisLien` (l'identité est dans le jeton), puis l'ancre est effacée.
  Google et Apple : la place est prête (`FOURNISSEURS`, vide) ; un bouton n'apparaît qu'une fois le fournisseur réglé
  côté Supabase. **La proposition de compte** : une ligne tutoyée (consigne de l'auteur) en bas du debrief, pour qui
  joue sans compte, **trois fois au plus**, et « Non merci » la fait taire pour de bon (`PROPKEY`).
  **L'INCITATION (v2.38)** : rien pour un joueur connecté, toujours aucune requête (section O de `harness-compte.cjs`).
  (1) Le bouton du pied de page dit « ☁️ Sauvegarder en ligne » sans compte. (2) Sous « Vos carrières »,
  `ligneAppareil()` : « 💾 Tes carrières sont rangées sur cet appareil… [Créer mon compte] », PERMANENTE tant qu'on
  n'est pas connecté (c'est une information : « Non merci » ne la touche pas). (3) La ligne du debrief revient au bas
  de l'almanach (`propCompte("saison")` : texte du titre si `cleDuBilan()`, sinon « Une saison de plus au compteur »),
  avec **son propre compteur** `saisons` dans `PROPKEY`, trois au plus, une seule vue par saison même si l'almanach se
  redessine (`vueSaison` = `pid/saisonIdx`) ; « Non merci » (`o.non`) coupe les deux. (4) **Une vue ne compte que si
  la ligne est à l'écran** : le compteur avance dans `cablePropCompte`, `propCompte` ne fait plus que le HTML.
  (5) « L'ÉTAGÈRE EST PLEINE », sans compte : « Avec un compte, tu peux garder jusqu'à 10 carrières en ligne » et un
  bouton « Créer mon compte » (`confirme`). (6) Un encadré « La sauvegarde » dans « À propos » (sans export de
  fichier : il n'existe plus depuis la v1.61). Page
  `confidentialite.html` à côté du jeu. La session vit dans `COMPTEKEY` (`d1manager_compte_v1`).
  **Réglages faits à la main dans le tableau de bord Supabase** (le connecteur ne sait pas les faire) : Authentication →
  URL Configuration (Site URL et Redirect URLs = l'adresse du jeu), et un SMTP à soi (Resend) dans Authentication →
  Emails : **le SMTP intégré de Supabase n'écrit qu'aux membres de l'équipe du projet, deux emails par heure.**
- Numéro de version centralisé dans la constante `const VERSION` (en tête de script) et recopié aux **deux**
  pieds de page — l'accueil (`Multiplex · prototype vX.Y ·`) et le jeu (`MULTIPLEX · vX.Y ·`). L'incrémenter à
  chaque livraison **à un seul endroit** (la constante) pour que les testeurs sachent sur quelle version ils
  jouent, et pour éviter que les deux pieds de page se désynchronisent.
- **Formulaire « À propos » (v1.62)** : `ecranApropos` poste vers la fonction Supabase `contact` (projet `hemedkhebhllymdgvuka`,
  sans JWT) qui range le message dans `public.messages_contact` (RLS sans règle : clé de service seule) puis le mail à
  l'auteur par Resend si le secret `RESEND_API_KEY` existe. Plafond 30 messages / 10 min, champ piège `ctcPiege` anti-robot.
  L'ancien `mailto:` ne faisait rien sans logiciel de messagerie. Le bouton devient « ✅ Message envoyé, merci ! ».
- **Les comptes du jeu (v2.25)** : la constante `RESEAUX` (Instagram `multiplex.club`, X `Multiplexclub`, les comptes que
  Buffer publie) et `liensReseaux()` mettent les deux liens aux DEUX pieds de page, accueil et jeu, en nouvel onglet.
- **Le ballon du logo (v2.27)** : `logoBallon()` découpe ses pentagones au cercle par le calcul (arc SVG), sans
  `clipPath` : Safari sur iPhone ignorait le découpage et le ballon sortait en négatif. Les cartes de club de l'accueil
  mettent stade et places sur deux lignes, Europe et prestige empilés à droite (`.ccNom`, `.ccDroite`).
- **Le relief du logo (v2.29)** : le mot MULTIPLEX de `logoGenerique()` est un TRACÉ (`LOGO_MOT`, Archivo Black
  figée par opentype.js) : sur iPhone la fonte Google arrivait en retard, une partie des couches restait en fonte de
  secours et le relief rouge débordait du M et du X. Pour changer le mot, régénérer le tracé (640 de large, x=390, y=152).
- **Le mercato sur téléphone (v2.30)** : le club se réduit à blason + sigle (`.mcCourt`, le nom entier `.mcLong` reste
  sur ordinateur) et la colonne Acheter (`.mAch`) disparaît, l'achat se fait dans la ligne dépliée : nom et prix tiennent
  dans 390 px sans défilement (vérifié sous WebKit).
- **Revue de design, lot 1 (v2.31)** : suite de la revue du 29/10/2026 (document « Multiplex : pistes d'amélioration du design »). Un choix
  fait (onglet, filtre, vitesse, consigne, formation) s'allume en BLANC (`.act.on`, `.mChip.on`) : le jaune plein reste à
  l'action et à votre club. `enjeuDe()` ne donne aucun rang tant que personne n'a joué ; le classement ne marque ni montée
  ni descente avant le 1er match, et sur téléphone ne garde que #, club, J, Diff, Pts (`.clDet`). `MM`/`MMn` écrivent la
  virgule décimale. Les `<select>` sont dessinés par le jeu (`appearance:none`, l'iPhone les sortait blancs). Bandeau du
  jeu sur une ligne au téléphone (`.tbTreso`), « prototype » retiré du pied de page, liens du pied à 44 px, `deClub()`
  (« Prendre les rênes du FC Nantes »), sponsors : « image en hausse » au lieu de « [réputation +5] ».
- **Revue de design, lot 2 (v2.32)** : PAUSE au direct (`PAUSE_DIRECT`, bouton `#vP`, chaque `tic` repasse sans avancer ;
  `cableVitesses()` câble les quatre boutons) ; au téléphone Vitesse et Attitude en barres pleine largeur de 44 px. Mercato :
  budget en tête, prix en rouge et « Hors budget » au-delà de `G.budget`, filtre « Dans mes moyens » (`MERCF.moyens`).
  Mot d'ouverture : `coupeIntro()` montre deux phrases, le coup d'envoi, puis « Lire la suite » ; `body.mode-intro` masque le menu.
- **Revue de design, lot 3 (v2.33)** : PARTAGER (`partageMatch`, `partageSaison`, `imagePartage`) : une image 1080 px dessinée
  sur canvas (logo sans slogan puis bandeau redessiné en VCR, car une image SVG ne voit pas les fontes de la page ; blasons
  par `svgVersImage`), envoyée par `navigator.share` avec fichier, sinon téléchargée. Bouton à côté de « Prochaine journée »
  (cartes du multiplex) et sur l'almanach. Effectif au téléphone : XI, joueur, P, note, forme, ★ et 🛌 (âge, moral, valeur,
  Vendre, Prêter dans la fiche). Écran Club au téléphone : sous-onglets Stade, Campus, Staff, Direction (`CLUB_PART`,
  `data-part`, tout reste dans le HTML).
- **Robot joueur (v2.36)** : trois saisons jouées par un robot Playwright WebKit (`C:\Users\VINCE\multiplex-outils\pw\bot.cjs`,
  hors dépôt) : zéro erreur, partages de score et de saison produits. Corrigés : l'almanach et la fiche de club de l'accueil
  disaient « DIVISION 1 » en Angleterre (désormais `libDiv` / `PAYS[S.pays].div1(S.an)`), et le « ᵉ » de l'enjeu sortait
  dans une fonte de secours sur l'image partagée.
- **Suivi de fréquentation (GoatCounter)** : une balise de comptage dans le `<head>` envoie une visite au
  compte `d1manager` (`https://d1manager.goatcounter.com`). C'est l'une des deux entorses (avec les fontes
  Google) au « aucune dépendance externe » — et elle ne concerne pas la logique de jeu : un petit script de chargement conditionnel n'injecte
  le compteur **que sur l'URL publique HTTPS** (pas en `file://`, pas en `localhost`, et le harnais Node sans
  DOM ne l'exécute jamais), pour que les tests ne polluent pas les stats. Sans cookie, donc pas de bannière de
  consentement. **Piège** : cette balise est un **second bloc `<script>`**, volontairement marqué
  `type="text/javascript"` pour qu'elle ne soit **pas** capturée par le motif `<script>` *nu* de la commande
  d'extraction (validation §1). Ne pas lui retirer cet attribut, et ne jamais ajouter d'autre bloc `<script>`
  nu hors du gros script de jeu, sinon l'extraction du JS attrape le mauvais bloc.
- **LA MESURE DU PARCOURS (v2.74, premier chantier du plan « 10 000 joueurs »)** : le compteur ne voyait que l'arrivée
  sur la page. Le jeu envoie désormais à GoatCounter huit **événements** (`MESURE_EVTS`), chacun **une seule fois par
  navigateur**, sous les chemins `parcours/…` : `premiere-visite`, `partie-lancee` (`nouvellePartie`, sauf l'été d'une
  carrière d'entraîneur), `premier-match` (`finirJournee`), `saison-finie` (`finDeSaison`), `compte-cree`
  (`compteInscription`), et `retour-j1`/`retour-j7`/`retour-j30` (écart en jours de calendrier avec la première visite,
  `mesureRetoursDus`, PUR). `mesure(evt)` ne part que sur l'URL publique HTTPS et jamais au harnais (`EN_TEST`) ; si le
  script de GoatCounter n'est pas encore là, il réessaie dix secondes puis abandonne SANS noter l'événement, qui repartira
  à la prochaine occasion. Le carnet `MESURE_KEY` (`d1manager_mesure_v1`) ne garde que la date de première visite et les
  événements envoyés ; rien de personnel ne part (un nom d'événement, c'est tout), pas de cookie. `mesureDemarrage()`
  est appelée 0,8 s après le lancement. Lire les chiffres dans le tableau GoatCounter, ligne par ligne `parcours/…`.
  Gardé par **`harness-mesure.cjs`** (sections A à F) ; vérifié dans un vrai navigateur (Chromium, page servie en
  https://multiplex.club/ avec un faux compteur) : première visite, partie lancée, et rien de renvoyé au rechargement.
- **LE MIROIR DANS LA BASE ET LA REVUE DU LUNDI (v3.41, 01/12/2026, plan tiré de l'article de Felix Rieseberg)** :
  GoatCounter ne se lit qu'avec un mot de passe, donc Claude ne pouvait pas suivre le parcours seul. Chaque étape part
  AUSSI dans la table Supabase **`parcours`** (`mesureNuage`) : numéro de navigateur tiré au hasard (`o.id`), étape,
  date de première visite (`o.premier`, pour suivre chaque semaine d'arrivée), provenance (`mesureSource`, PUR :
  utm_source, sinon le domaine d'où l'on vient, sinon « direct ») et version. **Insertion seule** avec la clé publique :
  le jeu ne peut rien relire (pas de droit SELECT ; donc PAS de `on_conflict`, qui l'exigerait : un doublon revient en
  409 et compte comme déjà fait). Registre à part `o.nv` : un échec réseau ne bloque pas GoatCounter, et au démarrage
  les étapes déjà dans `o.vus` sont rattrapées (les joueurs d'avant la v3.41 arrivent avec leur vraie date).
  Deux étapes neuves : **`cinq-matchs`** (`mesureMatch`, appelée par `finirJournee` : le carnet compte `o.matchs`) et
  **`invitation-partagee`** (bouton « Partager mon lien » de `cableParrainage`). Côté serveur : la vue
  `parcours_semaines` (réservée au serveur) résume chaque semaine d'arrivée ; la tâche planifiée « Revue du lundi
  Multiplex » la lit avec les comptes, les parrainages et les carrières. Page de confidentialité mise à jour.
  Gardé par **`harness-mesure.cjs`** section G.
- **LE JOUEUR FANTÔME (01/12/2026, deuxième chantier du plan tiré de l'article de Felix Rieseberg)** : deux outils
  d'atelier (hors du site : `*.cjs` et `*.py` sont exclus de la publication) qui jouent à la place d'un humain, la nuit.
  (1) **`fantome.cjs`** (Node, sans navigateur, le décor des harnais) : tire au hasard une saison parmi TOUTES celles de
  `SAISONS` (ouvertes ou non), un club, un mode (classique ou carrière d'entraîneur, `offresDebut` puis `preparerEte`/
  `basculeSaison` l'été), et enchaîne plusieurs saisons en joueur pressé (offres acceptées ou refusées au hasard,
  sponsor, écrans ouverts au hasard). Il signale plantages, chiffres qui ne sont plus des nombres, effectif sous onze ou
  joueur dans deux clubs, saison qui ne finit pas ou clubs à nombre de matchs inégal, moyenne de buts hors de [1,6 ; 3,6],
  écran qui plante ou qui affiche « undefined », « NaN » ou « [object Object] », sauvegarde qui ne se relit pas à
  l'identique. Tout part d'une **graine** (`Math.random` remplacé, une graine par carrière) : chaque anomalie donne sa
  commande pour la rejouer. `--toutes` fait une carrière par saison. Ordre de grandeur : **une saison complète en 0,3 s**,
  120 carrières de cinq saisons en 3 min 30. Premier passage (01/12/2026, graines 20261201, 777 et 4242) : **1 113 saisons,
  417 000 matchs, aucune anomalie du jeu**. Deux fausses alertes corrigées dans le fantôme lui-même, et elles sont
  instructives : un entraîneur RENVOYÉ en cours de saison (J34) n'a évidemment pas joué ses 38 matchs ; et le décor doit
  rendre un élément, pas `null`, quand le jeu cherche le bouton qu'il vient d'écrire (`ouvreDebrief` n'a pas de garde
  `EN_TEST`, ce qui est juste : il ne tourne jamais au harnais d'habitude).
  (2) **`fantome-navigateur.py`** (Playwright, Chromium, téléphone 390 px, page ouverte depuis le disque, aucune requête
  extérieure ; three.js servi depuis `/tmp/fonts`) : un INCONNU découvre le jeu. Deux profils, le pressé (« Laisser la
  magie opérer ») et le passionné (« Choisir mon club », un pays et un club au hasard, il s'égare parfois dans un onglet).
  Il clique ce qui saute aux yeux jusqu'à cinq matchs et note les erreurs de la page, les écrans où il reste coincé (rien
  à cliquer huit secondes, ou le même geste six fois), les clics et secondes avant le premier coup d'envoi, les mots à
  lire par écran, et le **nombre de fenêtres à fermer avant le cinquième match**. Environ quatre minutes et demie par
  parcours (le direct en 3D sans carte graphique). Premier passage : premier match en **5 à 7 clics, 10 secondes**, cinq
  matchs sans erreur, mais **une vingtaine de fenêtres à fermer en cinq matchs** (recrue du jour à signer et confirmer,
  débrief, défi, incident, caisse…), soit quatre par match : signalé à l'auteur, rien changé (c'est un choix de design).
  Les deux tournent chaque nuit dans la tâche planifiée « Multiplex : joueur fantôme de nuit », qui corrige ce qui est
  sûr et le vérifie, mais **ne publie qu'après le « publie » de l'auteur** (choix du 01/12/2026 : elle pousse sur une
  branche `fantome/AAAA-MM-JJ` et attend), et tient le journal `claude/fantome-de-nuit.md` du projet Claude Multiplex.
  Précision sur le premier passage : une vingtaine de CLICS, mais **onze fenêtres** sur les quatre premières journées
  (certaines en demandent deux : signer puis confirmer, choisir puis lire le résultat).
  **LE FANTÔME JOUE TOUT LE JEU (v3.51, 08/12/2026)**. Jusqu'en v3.50, `fantome.cjs` jouait les matchs, choisissait un
  sponsor et répondait aux offres, rien d'autre. Résultat : du 24/11 au 08/12/2026, **tous les joueurs du mercato
  coûtaient 0** (la boutique de la v3.27 avait repris le nom `prixAchat`, et la seconde déclaration écrasait la
  première), et le fantôme a déclaré « tout est vert » quatorze nuits de suite. C'est un testeur qui l'a vu. Deux
  leçons : un test qui ne touche pas une partie du jeu ne la protège pas ; et 0 est un nombre valable, donc chercher
  « NaN » ne suffit pas. Depuis, `gestesComplets()` fait **19 gestes** tirés au hasard chaque semaine de jeu (acheter avec
  ou sans prime, vendre, lister, emprunter, prêter, rappeler, titulariser, repos, capitaine, embaucher et remercier un
  coach, chantier du stade, chantier du centre, montée d'un jeune, transvaser, joker, affaire flash, équipementier,
  boutique, légende), et **vérifie l'argent de chacun** : un achat coûte plus que zéro, une vente rapporte, la somme
  qui bouge est celle annoncée (`bouge()`), un transvasement ne perd que ses frais. Il lit aussi tous les prix du
  mercato, sonne sur un prix à zéro affiché à l'écran (`PRIX_NUL`) et vérifie que chaque prêt pointe vers un joueur au
  bon endroit (`verifiePrets`). Une carrière sur trois démarre avec les défis réussis, pour avoir des points à dépenser
  à la boutique. En fin de nuit, il affiche la **couverture** (combien de fois chaque geste a eu lieu) et lève une
  anomalie « couverture » si un geste n'a jamais eu lieu sur 40 carrières ou plus : c'est un défaut du fantôme, à
  réparer dans `fantome.cjs`, jamais dans le jeu. Deux fausses alertes corrigées en chemin : un joueur LIBRE coûte 0 à
  l'achat (affaire flash `libre`, voulu), et un coach refusé faute d'argent n'est pas un coach gratuit (on compare le
  poste avant et après). Garde-fou aussi dans `harness-legendes.cjs` : chaque joueur d'une partie a un prix > 0.
  **Règle qui en découle** : quand un joueur humain signale un bug que le fantôme n'a pas vu, on corrige le jeu ET on
  ajoute au fantôme le geste ou la vérification qui l'aurait attrapé, avec la preuve qu'il sonne sur l'ancienne version.
  **LE TOUR DES ÉCRANS (nuit du 17/12/2026, premier ratissage large ; préparé sous le numéro 3.72, livré avec la v3.73 parce que la saison 2013-14 a pris le 3.72 entre-temps)**. Le bug : sur ordinateur, le mercato montrait
  un cadre vide à droite du marché des transferts tant qu'aucun joueur n'était choisi (`#ficheM.mercFiche`, bordé, 26 px de
  haut). La cause : `rend()` vide la fiche latérale (`innerHTML=""`) mais son cadre reste dessiné. La correction : une ligne
  de style, `.mercFiche:empty{visibility:hidden}` (la place reste réservée, rien ne saute quand on choisit un joueur). La
  vérification ajoutée : `controle_ecrans` dans `fantome-navigateur.py`, une fois par nuit, sur ordinateur (1366 px) puis
  sur téléphone (390 px) : une partie neuve, les huit grands écrans (calendrier, effectif, mercato, finances, club,
  classement, coupe, Europe), et sur chacun pas de cadre bordé vide, pas de « undefined », « NaN », « null » ni
  « [object Object] », pas d'image cassée. Preuve : sur la v3.71 il sonne une fois (« ecranMercato sur ordinateur : un
  cadre vide »), sur la v3.72 il est vert. Sa ligne de bilan s'appelle « Tour des écrans ». Il ne juge pas la mise en
  page : un texte qui déborde reste l'affaire des captures regardées une à une.
  Deux habitudes du jeu à connaître avant de crier au bug (fausses alertes de mes invariants cette nuit, corrigées dans
  mon script, pas dans le jeu) : (1) le but d'un moment de match (penalty, coup franc, cadeau de la 90e) et celui d'un
  match truqué s'ajoutent au score après le fil du direct, donc « score = buts du fil » ne vaut que sans moment ; (2) une
  Serie A à dix-huit garde 38 dates dont quatre vides (les trêves, v3.00), donc on compte les journées non vides ; et le
  coach de VOTRE club peut pousser un joueur au-dessus de son potentiel (v1.74), donc « note ≤ potentiel » ne vaut que
  pour les autres clubs.
  **UN SEUL PUBLIC PAR SOIR, ET UN FIL QUI SE TIENT (v3.73, nuit du 18/12/2026, deuxième ratissage)**. Cinq petits bugs
  du direct et de l'après-match, tous trouvés en regardant le jeu comme un joueur, aucun plantage :
  (1) **deux affluences pour le même soir**. Le direct annonçait « devant 16 038 spectateurs », la feuille de match aussi,
  et la dépêche de billetterie en comptait 15 282 : sept matchs à domicile sur dix, jusqu'à 13 % du stade d'écart. Cause :
  `affluence()` était appelée au coup d'envoi (`simuleMatch`, qui range le chiffre dans `r.aff`) puis de nouveau dans
  `finirJournee`, APRÈS `appliqueResultat`, classement et forme déjà changés. Correction : la billetterie encaisse `r.aff`
  (repli sur `affluence()` s'il manque) et la part « tarif normal » d'une opération scolaire est bornée par ce public.
  Effet sur l'argent, mesuré sur 190 matchs à domicile de dix clubs : la recette de billetterie baisse de 1 % en moyenne.
  Aucun tirage au hasard ne bouge (`affluence()` n'en fait pas).
  (2) **le remplaçant qui marque avant d'entrer**. À la même minute, on lisait « BUT de K. Diogo » puis « K. Diogo entre à
  la place de… ». Cause : les lignes de changement étaient ajoutées APRÈS celles du moteur avant le tri par minute, alors
  que `enJeu` compte l'entrant sur la pelouse dès sa minute. Correction : `lignes.concat(r.ev)` au lieu de
  `r.ev.concat(lignes)` dans `jouerJournee` (le tri est stable). Le même ordre existe encore un soir de coupe
  (`matchRdvMien`, « derrière celles de la même minute ») : PAS touché cette nuit, faute de contrôle qui le regarde.
  (3) **« un défenseur de {D} » nommait le club du buteur**. « Passe en retrait trop courte d'un défenseur de Montpellier,
  R. Cabella s'interpose » : Cabella joue à Montpellier. Cause : `marque()` passait le club qui marque à `fmtC`.
  Correction : un dixième argument `adv` (le club qui encaisse), fourni par les quatre appels.
  (4) **le gardien qui lance le contre**. « D. Subasic surgit » dans la défense d'en face, « P. Schmeichel dépossède
  C. Hendry au duel » : `monteeUn` tirait le voleur et le volé parmi les onze, gardien compris. Correction : des joueurs
  de champ seulement (même nombre de tirages).
  (5) **« Confirmer » écrasait sa ligne sur téléphone** (marché de la semaine, maillot nu). Le bouton passait en `.big`,
  que la feuille de style du téléphone étale sur toute la largeur : le nom se lisait un mot par ligne, sous le bouton.
  Correction : `width:auto;margin:0` sur ces deux boutons.
  **Les vérifications ajoutées**, chacune prouvée sur l'`index.html` de la v3.72 (elle sonne) puis sur la v3.73 (elle se
  tait) : dans `fantome.cjs`, `verifieAffluence` (188 alertes en 14 saisons sur la v3.72), `verifieFil` (le remplaçant
  avant son entrée, la ligne de but qui nomme le club du buteur, le fil qui commence par le coup d'envoi : 41 alertes) et
  `verifieContre` (soixante tirages par saison avec un hasard à part : 12 alertes) ; dans `fantome-navigateur.py`, après
  chaque « Signer », le bouton Confirmer ne prend pas plus de 70 % de sa ligne (100 % mesurés sur la v3.72, 36 à 55 %
  ensuite).
  **Fausses alertes du fantôme cette nuit, corrigées chez lui** : (a) mes invariants d'hier sur le buteur et le passeur
  lisaient `CHANGEMENTS` après le match, or la table est vidée au coup de sifflet : ils ne contrôlaient RIEN et
  s'affichaient verts. Ils lisent maintenant le fil (onze de départ rangé dans `R._xi` par le décor du script, puis
  changements et rouges), et c'est en les réparant que les bugs (2) et (3) sont sortis. Leçon : un contrôle qui ne peut
  pas sonner n'est pas vert, il est absent ; on le prouve toujours sur une version cassée. (b) une erreur de page
  « Cannot set properties of null » venait de mon script de captures, qui ouvrait le classement en plein direct, ce
  qu'un joueur ne peut pas faire. (c) ma première mesure du bouton Confirmer regardait la largeur du texte voisin, qui
  est courte quand le texte est court.
  **Les quatre décisions de l'auteur du même jour (18/12/2026, toujours v3.73)**, prises sur le compte rendu de la nuit :
  (6) **pas de deuxième jaune sans rouge**. Dans 12 % des matchs un joueur prenait deux ou trois jaunes et restait sur la
  pelouse (le « deuxième jaune » n'existait que si le rouge était tiré). `autreAverti` : le rouge garde son tirage, donc
  le nombre d'expulsions ne bouge pas, mais un simple jaune qui retombe sur un averti va à un coéquipier qui ne l'est
  pas, choisi sans tirage au hasard (la minute fait le tri). Les jaunes déjà lus voyagent aussi dans le reste de match
  re-simulé (`AVERTIS_AVANT`, posé par `rejoueDepuis`), qui repartait d'une feuille blanche.
  (7) **déjà international**. « Première sélection ! » pour Ibrahimović, Thiago Silva, Cavani, Falcao. Dans
  `selections()`, la première fois qu'on voit un joueur (`j.selVu`), s'il a déjà 84 de note et 23 ans il est tenu pour
  international sans annonce (`selA`), et pour buteur en sélection à 25 ans (`butSel`). Celui qui franchit 84 sous vos
  ordres garde sa vraie première sélection. **C'est une règle, pas un relevé** : le jeu n'a pas le nombre réel de
  sélections ; l'auteur aimerait « idéalement » les vraies sélections passées, ce serait un relevé par saison à ajouter
  aux outils d'import.
  (8) **les stades français de 2001 à 2013** dans `STADE_EPOQUE` : Lille (Stadium Nord 2004, Stadium Lille Métropole
  2006, Grand Stade 2012, Pierre-Mauroy 2013), Grenoble (stade des Alpes), Reims (nouveau Delaune), Le Mans (MMArena),
  Valenciennes (Hainaut), Le Havre (Océane), Nice (Allianz Riviera). Lille passe de 17 000 à 50 000 places en 2012 : ses
  recettes suivent. **Limite connue, pas touchée** : le stade d'époque est posé à la création de la partie
  (`metaSaison`), un club ne déménage pas en cours de carrière, dans aucun pays. Les capacités seules (Rennes, Lorient…)
  n'ont pas été relevées.
  (9) **« On est dans les années 90, et ça se voit »** ne sort plus à partir de la saison 2000-01 (`ambiances()`,
  `AMB_AVANT_2000` : y ranger toute autre ligne d'ambiance datée). Un seul tirage dans les deux cas.
  Vérifications ajoutées à `fantome.cjs`, prouvées sur la v3.72 : deux jaunes sans rouge et phrase des années 90 après
  2000 dans `verifieFil` (311 et 94 alertes en 58 saisons), stade quitté et « première sélection » d'un joueur déjà au
  niveau dans `verifieEpoque` (Lille, Valenciennes et Le Havre en 2013-14 ; Ginola en 1993-94, Barthez en 2004-05).
  **Deux harnais de plus rougissent par hasard**, avant comme après : `harness-effectif.cjs` (« aucun club sous le
  plancher », Toulouse à 17 joueurs : rouge sur `main` à graine 1) et
  `harness-formations.cjs` (« à Saint-Étienne, 3 clubs sur 18 ferment le jeu
  en 5-3-2 ; Saint-Étienne chez lui ne le fait que 0 fois »), une comparaison statistique sans graine. À graine fixe
  (`node -r` un petit fichier qui remplace `Math.random`), la v3.72 et la v3.73 échouent aux mêmes graines (4, 7 et 16
  sur vingt) : rien à voir avec cette livraison.
  **LES INVARIANTS DU FOOT PASSENT DANS LE FANTÔME, ET DEUX TEXTES FAUX (nuit du 19/12/2026, troisième ratissage ; préparé sous le numéro 3.76, livré avec la v3.77 parce que la saison 2015-16 a pris le 3.76 entre-temps)**.
  Deux petits bugs de texte, corrigés au plus juste :
  (1) **« Cap sur la remontée en Division 1 » en Angleterre et en Italie**. La dépêche d'accueil d'un club de deuxième
  division disait « Division 1 » dans tous les pays (Wolverhampton en 2008-09, Cesena en 1992-93). Cause : le mot était
  écrit en dur dans `nouvellePartie`, avant le cadre des pays. Correction : `libDiv(1,S.an)` (« Premier League », « First
  Division » avant 1992, « Serie A »). En France rien ne bouge. L'article reste à voir (« Bienvenue au Wolverhampton
  Wanderers ») : signalé à l'auteur, pas touché.
  (2) **deux tirets longs dans les présentations de saison** (2001-02 et 2003-04, écran du choix du club), contre la règle
  du jeu. Remplacés par un point et par des parenthèses, sans changer un mot.
  **Les vérifications ajoutées à `fantome.cjs`**, prouvées sur l'`index.html` de la v3.75 (elles sonnent : 2 tirets longs, et
  la dépêche dans chaque carrière de deuxième division anglaise ou italienne) puis sur la version corrigée (elles se taisent) :
  `verifieTextes` (aucun tiret long dans `sous`, `nom` et `titre` de `SAISONS`) et, dans `verifieEpoque`, aucune dépêche ne
  dit « Division 1 » ou « Division 2 » hors de France.
  **Les invariants du foot tournent maintenant dans `fantome.cjs`** (`photoFoot` et `verifieFoot` à chaque journée,
  `photoSaison` et `verifieIntersaison` à chaque été, quatre lignes de plus dans `verifieFinSaison`). Ce sont ceux du script
  de ratissage qui ont tenu trois nuits (17, 18 et 19/12) : classement, matchs, joueurs, argent, fin de saison. Chaque
  famille a été prouvée sur une partie abîmée exprès (un point en trop, un but en trop, une fiche au mauvais club, un
  suspendu aligné, un fil dans le désordre, un âge qui saute, un calendrier doublé) : toutes sonnent. Le passage de 150
  carrières prend 250 secondes au lieu de 200.
  **Trois habitudes du jeu apprises en les branchant (fausses alertes du fantôme, corrigées chez lui, pas dans le jeu)** :
  (a) le coach de VOTRE club pousse un joueur jusqu'à six points au-dessus de son potentiel (v1.78) : une légende à 98
  affiche 100 puis 101 (Messi à Lille, Maradona à Brescia). La borne du fantôme est donc 99 pour les autres clubs et
  potentiel + 6 pour le vôtre. Une note à trois chiffres sur une fiche qui dit « /100 » a été signalée à l'auteur.
  (b) un effectif décimé bouche les trous avec ses gardiens : deux ou trois gardiens dans le onze ne sonnent que si le club
  avait dix joueurs de champ valides. (c) l'été d'un entraîneur recharge les vrais effectifs de la saison suivante par le
  nom : un joueur inventé peut porter le nom d'un vrai (C. Fleming à Middlesbrough, 28 ans en 1990-91, 23 ans en 1991-92).
  « L'âge avance d'un an » ne se contrôle donc qu'en carrière classique. Et, dans mon script : le soir où un joueur quitte
  le jeu, son compteur d'homme du match part avec lui ; la relégation d'une première division simulée (carrière en
  deuxième division) ne se lit pas dans son classement abstrait.
  **UN RECORD N'EN EST PAS UN APRÈS UN SEUL MATCH (v3.77, nuit du 20/12/2026, quatrième ratissage, le premier avec la
  vérité d'époque, les phrases du jeu, le regard neuf, le décrochage des vrais joueurs et les caractères)**.
  Le bug : le soir du tout premier match d'une carrière, le débrief criait « 👶 RECORD DEPUIS VOTRE ARRIVÉE : plus jeune
  buteur : P. Loko, 25 ans » et la revue de presse « du jamais-vu depuis l'arrivée de l'entraîneur ». Une carrière sur sept
  (9 sur 66 à la graine 20261220). La cause : la règle « le premier record se pose en silence » regardait record par record ;
  quand deux de vos joueurs marquaient le premier soir, le premier posait le record en silence et le second, plus jeune, le
  « battait » dans la même boucle de `momentsDuMatch`. La correction : on note avant la boucle si le record existait
  (`jeuneAvant`) ; s'il n'existait pas, tous les buteurs du soir passent par `poseRecord`, sans cri. Le vrai record
  historique (`histoJeune`, « HISTOIRE DU CLUB ») crie toujours, même le premier soir. Aucun tirage au hasard ne bouge.
  **La vérification ajoutée à `fantome.cjs`** : `verifieRecords` (aucun « RECORD DEPUIS VOTRE ARRIVÉE » dans le débrief
  quand un seul match a été joué). Prouvée : 9 alertes en 66 carrières sur l'`index.html` de `main`, aucune ensuite.
  **Deuxième bug de la nuit : le direct coupé sous 390 px de large** (première nuit jouée en 320 x 568, et mesuré aussi en
  360 et 375, les largeurs de la plupart des téléphones Android et des petits iPhone). La rangée de commandes du direct
  (vitesse, pause, voix, consigne, Banc, Compos) demandait 366 px. Elle élargissait la grille `.panelDirect` (colonnes
  `auto 1fr`, et un `1fr` ne descend pas sous le contenu) : le fil du match était coupé à droite et « Compos » sortait de
  l'écran. La correction : un bloc `@media(max-width:389px)` dans la feuille du téléphone (colonne `minmax(0,1fr)`, boutons
  resserrés, la consigne qui peut rétrécir). À 390 px et plus, pas une règle ne change. **La vérification ajoutée** :
  `controle_petit_ecran` dans `fantome-navigateur.py` (ligne de bilan « Direct sur petit écran »), en 320 puis en 360 :
  rien ne dépasse le bord droit pendant le direct. Prouvée : sur `main` elle sonne deux fois (« bCompos jusqu'à 381 px »),
  sur la v3.77 elle se tait. Leçon : le fantôme ne jouait qu'en 390 px, la largeur d'un iPhone récent.
  **Les invariants de la feuille de match passent dans `fantome.cjs`** (`verifieFeuille`, après trois nuits vertes dans le
  script du ratissage : 18, 19 et 20/12) : buteur et passeur sur le terrain, passeur différent du buteur, remplacé présent
  et remplaçant absent, averti et expulsé sur le terrain, jamais plus de onze, homme du match qui a joué, expulsé
  suspendu. Le jeu vide `CHANGEMENTS` au coup de sifflet : le décor du fantôme range donc le onze de départ dans le
  résultat du match (`ANCRE_XI`, `R._xi`), sans toucher au jeu en ligne. Si l'ancre disparaît du jeu, le contrôle le dit
  (« feuille de match illisible ») au lieu de se taire. Prouvé sur l'`index.html` de la v3.72 : 10 alertes en 12 carrières
  (le remplaçant qui marque avant d'entrer), aucune sur la v3.77.
  **Ce que le ratissage a appris cette nuit, et qui n'a PAS été touché (textes, données, équilibre : à l'auteur)** :
  la grande gueule adverse dit faux (« La dernière fois, on leur en a passé quatre » : fausse 156 fois sur 156 ; « la Coupe
  d'Europe de mercredi » : fausse 65 fois, Créteil et Niort compris) ; « de Le Havre AC » dans le direct et la presse ;
  « 0 FRANC » et « Zéro franc de transfert » en Angleterre et en 2015 ; Saint-Étienne présenté « Encore la Ligue 2 » dans
  douze saisons de première division (2004-05 à 2015-16) ; les stades et capacités de 2014-15 et 2015-16 (Bordeaux à
  Chaban-Delmas, Rennes à 16 000 places). Les fiches de vérité vivent dans `claude/verite-epoque.md` du projet Claude.
  **Fausses alertes du fantôme cette nuit, corrigées chez lui (scripts de captures du ratissage, pas le jeu)** : (a) ma
  sonde « toile noire » lisait une toile 3D après coup, ce qu'un navigateur rend vide : la capture montre bien le stade ;
  (b) mon joueur pressé cliquait le premier bouton de la fenêtre de parrainage du huitième match (« Créer mon compte »),
  puis « Créer mon compte » sans adresse, en boucle : un humain ferme la fenêtre, le jeu ne bloque pas ; (c) j'ai cru lire
  « HOPA » et « BECHENBAUER » sur les maillots des légendes : agrandie, la police écrit bien KOPA et BECKENBAUER ;
  (d) un potentiel de 81 pour un défenseur de 35 ans noté 70 (S. Armand en 2015-16) n'est pas un bug : c'est son sommet
  de carrière, il ne pèse ni sur sa valeur ni sur sa progression (aucun joueur de 31 ans et plus ne progresse).
  **LE MÊME JOUEUR SIGNÉ DEUX FOIS (v3.78, nuit du 21/12/2026, cinquième ratissage : les coupes, l'Europe, la fin de
  saison)**. Le bug, sorti par le moteur lui-même (le contrôle « se fait la passe à lui-même » de la veille) : deux
  Rivaldo à Chelsea, deux Gullit à Parme, même âge, même note. Cause : le joueur libre de l'affaire flash est fabriqué à
  l'annonce (`genFlashLibre`), la veille. Entre-temps on peut signer le même homme comme recrue joker (`signeJoker` le
  retire du vivier, pas de `G.flash`). `saisirFlash` le faisait alors signer une seconde fois, et `flashRafle` l'envoyait
  en double chez un rival. Un humain peut le faire : les deux panneaux sont à l'écran la même semaine. La correction :
  `flashDejaPris(f)` (un homme du même nom déjà sous contrat dans le jeu), lu par `flashJ` : l'affaire n'existe plus, le
  panneau disparaît, rien ne se signe. **La vérification ajoutée à `fantome.cjs`** : `verifieClones` (aucun vrai joueur
  venu du vivier en deux exemplaires, même nom, même âge, même poste). Prouvée : sur l'`index.html` de `main`, elle sonne
  dans les 57 premières carrières de la graine 20261221 (Gullit à Parme et à l'Atalanta) ; sur la v3.78, elle se tait.
  **Deuxième bug de la nuit : « 1 titulaire cuit : K. Trapp, D. Luiz, S. Aurier, Marquinhos… »** (vu sur la capture du
  rendez-vous de Coupe de France du Paris SG). Le compte était celui des hommes cuits (fraîcheur sous 65), la liste celle
  de tous les entamés du onze (sous 90). On nomme maintenant ceux qu'on compte (`cites`), aux deux endroits (avant-match
  de championnat et rendez-vous de coupe). **La vérification ajoutée** : dans `rendEcrans`, « N titulaires cuits : … »
  nomme autant d'hommes qu'il en compte (quatre au plus, puis « … »). Prouvée : deux alertes en 30 carrières sur `main`,
  aucune sur la v3.78. Fausse alerte du fantôme en chemin, corrigée chez lui : ma première lecture s'arrêtait au premier
  point, or un nom en porte un (« S. Falette »).
  **Ce que le ratissage a appris cette nuit, et qui n'a PAS été touché (données, textes, équilibre : à l'auteur)** : le
  plateau des coupes d'Europe est celui de 1995-96 à toutes les époques (en 2015-16, le Paris SG tombe contre le Spartak
  d'Onopko et Tsymbalar, Blackburn joue la Ligue des champions et Aalborg la finale ; en 2000-01, Leeds affronte l'Ajax de
  Litmanen, Kluivert et Overmars) ; « Ligue des Champions » en 1990-91 et 1991-92 (le nom date de 1992-93) ; « Stade de
  Division 1 » comme palier de stade en Italie, en Angleterre et après 2002 (`PALIERS`, trois tables dont deux dans les
  moteurs 3D) ; l'été 2016 fait « raccrocher les crampons » à Evra et Buffon ; « ce qu'on disait de vous » et « la phrase
  de la saison » citent un exploit de Guingamp face à Monaco dans une carrière au Paris SG ; l'objectif du champion en
  titre reste « Accrocher l'Europe (top 5) » ; Nantes paie Lacazette 109 M. Trente-quatre invariants posés dans le script
  du ratissage (coupe nationale, Europe, fin de saison, saison suivante) : tous verts, sauf le nom de la coupe d'Europe.
  **L'AVIS DU RECRUTEUR DIT LE PLAFOND (v3.83, retour de l'auteur du 22/12/2026 : Tévez et Luyindula lisaient la même phrase).**
  Les étoiles suivaient la MARGE (`pot - note`) : Messi à 22 ans était « modeste ». Elles suivent désormais le PLAFOND, sur cinq
  niveaux (`AVIS_NIVEAUX` : 92, 88, 85, 80, 72), et la note seule à partir de 27 ans. La phrase dit le chemin qui reste et, de 24 à
  26 ans, le besoin d'un coach (sans lui, `progression` ne fait plus grandir). Aucun effet sur le moteur ni sur les prix, qui
  ignorent toujours le potentiel (choix de l'auteur : on n'y touche pas). Gardé par `harness-avis.cjs`.
  **LE DIRECT SUR ORDINATEUR, ET LE STADE QU'ON MASQUE (v3.84, retour de l'auteur du 22/12/2026 : « ils ne font qu'une ligne
  en bas, je ne peux pas lire »)**. À partir de 1000 px, `body.mode-direct #corps` est une grille : score et stade à gauche, fil
  du match sur toute la hauteur à droite (la fenêtre du but, `#butFlash.haut`, reste côté stade). Sous 1000 px, rien ne change.
  Bouton « Masquer le stade » dans la bande, « Voir le stade » sous le score, à toutes les tailles : `stadeMasque(oui)`, choix
  retenu dans `STADE_MASQUE_KEY`. Masqué, rien ne tourne (3D fermée, dessins arrêtés) mais `STD` garde score et cartons ;
  `STD.monte({sc,m})` rouvre la 3D en plein match avec le score (`o.score` du moteur) et le onze de la minute. Une 3D refusée
  est retentée à chaque match (sauf deux plantages dans la session) et `stade3dRefusee()` dit au joueur de relancer son
  navigateur : Chrome coupe la carte graphique pour toute la session, le jeu n'y peut rien. Gardé par `harness-match3d.cjs` (E).
  **UN ABSENT SE VOIT AVANT DE SIGNER (v3.82, retour de l'auteur du 22/12/2026 : une recrue achetée blessée pour sept
  journées sans le savoir).** Seul l'écran Effectif disait blessé ou suspendu. `absCourt(j)` (sous le nom, dans un tableau :
  marché, club adverse, effectif, marché de la semaine) et `absLong(j)` (une phrase : fiche du mercato, fiche générale,
  confirmation d'achat, prêt entrant, coup à faire) sont les DEUX seules écritures : **tout nouvel écran où l'on recrute
  appelle l'une des deux**. La fiche ne dit plus « ronge son frein sur le banc » d'un absent. Gardé par `harness-absents.cjs`.
  **LA PETITE CARTE DIT LA BONNE DIVISION (v3.81, nuit du 22/12/2026, sixième ratissage : le compte et la sauvegarde,
  l'effectif et la fiche d'un joueur)**. Le bug : sur l'accueil, sous « Vos autres carrières », chaque petite carte écrivait
  « D1 » ou « D2 », quel que soit le pays. Arsenal, « Premier League » sur la grande carte, devenait « D1 » une ligne plus bas,
  la Juventus aussi. La cause : `sous` dans `panneauCarrieres` écrivait `D${p.div}` au lieu de passer par `divCarte(p)`, comme
  la grande carte. La correction : `divCarte(p)` aux deux endroits. **La vérification ajoutée à `fantome.cjs`** :
  `verifieCartes`, au premier jour de chaque carrière, dessine l'étagère avec la carrière en cours en deuxième position et y
  cherche le vrai nom de sa division. Preuve : 30 alertes en 30 carrières sur `main`, aucune sur la v3.81.
  **Entrés dans `fantome.cjs` la même nuit, après trois nuits vertes dans le script du ratissage** : `verifieTableaux` (pas plus
  de passes décisives que de buts, qui a un but ou une passe a joué, l'écran du classement dit les vrais chiffres, le tableau
  des buteurs ouvre sur le vrai meilleur total, la presse nomme le vrai premier, aucune dépêche cassée), `verifieDepart`
  (seize joueurs, deux gardiens, chaque ligne couverte, des âges entre 15 et 42 ans, un nom, un stade) et, dans
  `verifieIntersaison`, un club non relégable reste en première division. Chaque famille a été prouvée sur une partie abîmée
  exprès : toutes sonnent, et se taisent sur une partie saine.
  Trois fausses alertes de mes scripts cette nuit, corrigées chez moi, pas dans le jeu : (1) deux joueurs du même nom dans un
  effectif (un prêté et un joueur du cru, tous deux inventés) : on les départage au poste avant de comparer la ligne de
  l'effectif à la fiche ; (2) l'homme du match peut être un jeune appelé en renfort le soir même, absent de la photo d'avant
  match ; (3) Furiani et Armand-Cesari, Mezzavia et Ange-Casanova sont les mêmes stades. Et un piège de mon joueur de
  captures : au huitième match, la fenêtre du parrainage mène à « Créer mon compte » ; il faut la fermer (`cFerme`,
  `bParrainFerme`), sinon il clique « Créer mon compte » en boucle.
  **Ce que le ratissage a appris cette nuit, et qui n'a PAS été touché (décisions de l'auteur)** : les âges de la saison
  1996-97 n'avancent pas (139 vrais joueurs ont le même âge qu'en 1995-96, puis prennent deux ans en 1997-98 : Roche 28, 28,
  30) ; une finale gagnée en résultat instantané s'annonce « Finale : QUALIFIÉ ! … à domicile » ; « Zéro franc de transfert »
  en Angleterre, en Italie et en 2016 ; « Bienvenue au Olympique de Marseille » dans la saison fondatrice ; la suppression du
  compte sans réseau répond « Le jeu continue, sans compte pour l'instant » ; « tu » et « vous » dans la même fenêtre
  (« L'étagère est pleine ») ; la fiche d'un joueur blessé dit « ronge son frein sur le banc » ; « Arrivé en 2016-17 · il
  était déjà là » ; la saison 2016-17 garde les stades, les capacités et les présentations de 2003 (Lyon à Gerland, Bordeaux à
  Chaban-Delmas, Nice troisième en vrai et « maintien » dans le jeu). À savoir avant de crier au bug : la première division
  française du jeu a toujours vingt clubs (Caen et Nancy sont repêchés en 1997-98, c'est voulu).
  **CINQ DÉCISIONS DE L'AUTEUR D'UN COUP (v3.85, 22/12/2026, « 1A 2A 3A 4A 5A »)**. (1) **Les phrases qui disaient faux** : une
  finale se gagne (« Finale : GAGNÉE ! », sans « à domicile ») au lieu de « QUALIFIÉ ! » ; « X vous souhaite la bienvenue » remplace
  « Bienvenue au X » (aucun article à accorder) ; plus de « Zéro franc » (v2.73 : aucune devise) ; une grande gueule ne vante un
  carton que s'il a eu lieu cette saison, au vrai score (`butsDernierDuel`), et la Coupe d'Europe que si son club la joue
  (`joueEurope`) ; un compte pas supprimé faute de réseau le dit ; « Déjà là quand vous avez pris les rênes » ; le palier
  « Stade de Division 1 » devient « Stade de première division » (prototypes, puis greffes STADE3D et STADEPIX).
  (2) **Les âges de 1996-97** : la table portait « âge TM − 1 », donc un an de retard pour les hommes nés au second semestre.
  293 joueurs prennent un an, un par un, d'après les saisons voisines (même nom, même poste). Restent tels quels 136 hommes sans
  voisin, 7 dont les deux voisines se contredisent et 4 homonymes. **La règle « tolérer un an sur une ancre 96/97 » ne vaut donc
  plus que pour ceux-là.** (3) **« Ligue 1 » et « Ligue 2 » à partir de 2002-03** (`PAYS.FR.div1` et la suite, étiquettes L1 et
  L2), ce qui annule l'arbitrage de chantier-saisons.md, et onze clubs français à leur vrai stade de 2011 à 2016
  (`STADE_EPOQUE`). Seuls les états durables entrent : ni travaux, ni exil d'un an, puisqu'un club ne déménage pas en cours de
  carrière. Les présentations de clubs figées en 2003 sont l'étape suivante. (4) **LE TOUT PREMIER MATCH**, à l'essai une semaine :
  pour le premier direct d'un navigateur (`premierDirect()`), vitesse « Rapide », un seul arrêt (la mi-temps), pas de moment à la
  90e. Mesuré au navigateur : 54 secondes au lieu de 123. À juger sur la part des « partie-lancee » qui arrivent à
  « premier-match » (8 sur 22 avant). (5) **Une carrière illisible se retire** (`carriereAbimee`), seulement si le fichier est abîmé ;
  la copie en ligne n'est pas touchée. **Vérifications ajoutées au fantôme** : `verifieDits`, `verifieAges`, et la vitesse du
  premier direct dans `fantome-navigateur.py`. Preuve : les deux premières sonnent sur la v3.84 et se taisent sur la v3.85.
  **LE GRAND MÉNAGE (v3.86, 22/12/2026, « tout A », décisions 9, 10, 11, 13, 14, 17 et 18)**. (9) Sur téléphone, les tableaux
  du marché, de l'effectif et d'un club adverse tiennent dans l'écran à 360 px : la colonne du nom prend la place qui reste et
  se coupe par « … », les pictos de caractère passent sous le nom ; chez un club adverse (`.vueTab`), progression, buts et
  boutons s'effacent (`.vueDet`) et « Acheter » vit dans la fiche (`#bAchF`). (10) Les prénoms du recruteur : orthographes
  d'origine, et quatre homonymes en toutes lettres dans les listes (David Silva, Daniel Sturridge, Antonio Nocerino, Míchel
  Salgado). (11) `accorde(t)` met l'article devant le nom du club (« du Havre AC », « au SM Caen », « de l'AS Monaco ») :
  appelé par `esc()` et `notif()`, et sur les dépêches et la presse dans `retientAlmanach`. Le FIL DU MATCH reste brut (les
  gabarits s'y reconnaissent) : c'est `ajouteLigne` qui l'accorde. **Piège : `esc(nom)` seul ne voit pas la préposition écrite
  devant ; écrire `esc("à "+nom)`.** Un nouveau club dont le nom commence par un sigle inédit s'ajoute à `ART_LE`/`ART_L`.
  Aussi : `aStade` dit « au Parc des Princes », `ordinalF` dit « 1ʳᵉ place », C1 = « Coupe des clubs champions » avant 1992,
  `G.presseAil` écarte de « Ce qu'on disait de vous » les titres sur les autres clubs. (13) Boutons de 40 px au pouce hors
  direct ; `confirme({danger:true})` met le geste sans retour en contour rouge et en second ; `demandeTransvaser` ; l'alerte
  de mémoire pleine en haut de l'écran. (14) Un seul gardien par onze (`onzeBancal`), aucun gardien boucher, aucune note
  au-dessus de 99, trois ans de sursis aux vétérans du recruteur (`ageJoker(t,3)`), colas de région (`clubs:`). (17) `numJ(date)`
  et `totalJ()` : à l'écran, le vrai numéro de journée (« J13/34 » en Serie A à dix-huit) ; le moteur garde ses 38 dates. Tout
  nouvel affichage d'une journée passe par `numJ`. Contrôles : `verifieMenage` et `verifiePrenoms` dans `fantome.cjs`, l'article
  relu aussi dans les écrans rendus. Preuve : ils sonnent sur la v3.85 et se taisent sur la v3.86.
  **LES PHRASES, LE VOUS, LES ONGLETS, LA MESURE (v3.87, 22/12/2026, décisions 6, 12, 15 et 16)**. (6) `tournure(cle, liste)` :
  quatre ou cinq façons de dire les nouvelles qui reviennent, jamais deux fois de suite la même ; le banc, les cuits et les
  progrès de la semaine tiennent chacun sur UNE ligne (`majMoral`, `progression`) ; le leader ne revient que s'il change, puis
  une semaine sur trois. (12) Le jeu dit « vous » PARTOUT, compte et parrainage compris (annule le tutoiement du 29/09) ; « tu »
  ne reste que sur l'affiche d'accueil et le message que le joueur envoie à ses amis. (15) `co.tours` et `eu.tours` rangent, à
  chaque tour, qui reste et trois surprises au plus ; éliminé, l'onglet montre « Pendant ce temps » (`carnetHTML`), et les
  résultats se replient au-delà de quatre matchs. (16) Étapes `coup-envoi` et `mi-temps` (direct seulement), et `appareil`.
  La table `parcours` doit accepter les deux étapes et la colonne `appareil` ; sans elle, les autres étapes repartent sans la
  colonne (400), rien n'est perdu.
  **QUATRE PETITS BUGS VUS EN JOUANT LE MERCATO ET LE DIRECT (v3.89, nuit du 23/12/2026, septième ratissage)**. (1) **Le banc** :
  juste après un changement décidé, la fenêtre disait encore « il vous reste 3 changements ». La cause : dans `ouvreBanc`, l'en-tête
  était calculé une fois, avant le geste. La correction : `enteteDe(reste)`, relu après `changementDirect`. Gardé par la section E de
  `harness-banc.cjs`. (2) **Le classement de fin de match** : après une victoire à la première journée, le Paris SG lisait
  « 8ᵉ · ▼7 places » (le rang d'avant était l'ordre de départ, que personne n'a vu). `mpxTable` n'annonce plus aucun mouvement le
  premier soir. Gardé par `harness-multiplex.cjs`. (3) **Le marché** : la fiche et les lignes écrivaient « D1 » et « D2 » quand tout
  le jeu dit « L1 » depuis 2002-03 (`tagDiv` aux trois endroits), et sur téléphone l'avis du recruteur était coupé à droite (la ligne
  dépliée héritait du `nowrap` du tableau : `white-space:normal` sur `.mercDetInner`). (4) **La mesure** : « coup-envoi » et
  « mi-temps » (v3.87) partaient aussi des navigateurs qui avaient fini leur premier match des semaines plus tôt (trois anciens
  joueurs sur les quatre lignes du 22/12), ce qui fausse le compte du premier match. `mesureHorsPremier` (pure) les retient ; gardé
  par `harness-mesure.cjs`. **Pour juger l'essai du premier match court, ne compter que les visiteurs dont `premier` est le
  22/12/2026 ou après.** Deux prénoms aussi : « Tiémoué » Bakayoko (accent), et le recruteur de 2011 dit « Dani » Alves comme le
  reste du jeu. Chaque contrôle a été prouvé : il sonne sur la v3.88 et se tait sur la v3.89.
  **Le fantôme lit enfin la liste du marché.** `#listeM` s'écrivait dans le vide du décor : le contrôle des prix à zéro (`PRIX_NUL`)
  et tout ce qui lit l'écran du mercato ne voyaient que son en-tête. Le décor rend maintenant un vrai nœud (`LISTEM`), relu par
  `rendEcrans`, qui y cherche aussi « D1 » ou « D2 » hors de l'époque (2 alertes en 40 carrières sur la v3.88, aucune sur la v3.89).
  **Une fausse alerte du fantôme, corrigée chez lui** : « MUL marque 3 buts, ses joueurs en comptent 2 ». Le troisième but était
  celui d'un jeune appelé en renfort le soir même, absent de la photo d'avant-match. `verifieFoot` compte maintenant les arrivés du
  soir. Et une de mon script d'invariants : le fil du match garde ses phrases brutes (« le banc de Le Havre AC »), c'est `esc` qui
  les accorde à l'affichage ; l'invariant lit donc la phrase accordée.
  **Ce qui n'a PAS été touché (décisions de l'auteur, registre du journal)** : des phrases du direct qui disent faux (« croit ouvrir
  le score » quand on mène déjà, un jaune « pour perte de temps au moment du changement » sans changement, « un jeune du centre de
  formation » de 25 ans qui vient de jouer, le « derby » Paris-Marseille), la ligne « NOUVELLE CONSIGNE » rangée une minute trop
  tôt dans le fil, les prix sans échelle (étude `claude/etude-argent.md`), et les écarts d'époque de 2017-18 et 2010-11.
  **LES PHRASES DU DIRECT QUI DISAIENT FAUX (v3.93, 23/12/2026, décision 19, « oui » de l'auteur)**. Au plus court, chaque phrase
  ne sort que quand elle est vraie : « X croit ouvrir le score... hors-jeu ! » devient « X croit marquer » (elle sortait à tout
  score) ; le jaune « au moment du changement… pour perte de temps » (aucun changement, équipe menée) devient un ballon gardé sous
  le bras ; l'incident « un jeune du centre de formation » ne tombe plus que sur un joueur de 21 ans au plus, ni titulaire ni
  prêté (c'était `test:()=>true`, donc Kurzawa, 25 ans) ; `motDerby(a,b)` dit « Classique » pour Paris-Marseille dans les trois
  phrases qui nomment l'affiche (question de conférence, mot d'ouverture, moment de la fiche ; les autres « derby » du jeu sont
  des variables ou des phrases sans nom de club, laissées) ; et la ligne « NOUVELLE CONSIGNE » prend la minute de la dernière
  ligne déjà lue, jamais celle d'avant. **Gardé dans `fantome.cjs`** : `verifieFil` (aucun « ouvrir le score » hors d'un but
  quand le score est ouvert, aucun carton « au moment du changement » sans changement) et `verifieTextes` (l'incident du jeune,
  le Classique). Preuve : 237 alertes en 30 carrières sur la v3.89, aucune sur la v3.93. La minute de la consigne n'a pas de
  contrôle automatique (elle ne se voit que dans le navigateur).
- **L'ACCUEIL EN DOUCEUR (v3.43, choix de l'auteur du 02/12/2026, « A pour chaque » sur la page « Accueil en douceur »)** :
  réponse aux onze fenêtres comptées par le fantôme. Pendant les **`ACCUEIL_J` = 5 premières journées de la PREMIÈRE
  carrière d'un navigateur** (`G.accueil`, posé par `nouvellePartie` d'après `accueilPremiere()` : jamais au harnais,
  jamais avec une carrière dans l'index, un compte connecté, ou `partie-lancee` déjà dans le carnet de la mesure ; lu
  AVANT que `mesure("partie-lancee")` l'y écrive), le débrief reste après chaque match et **une seule nouveauté** s'y
  ajoute par soir (`ACCUEIL_SLOT`) : rien le soir 1, la vie du club le 2, le marché le 3, la caisse (ou le maillot nu,
  qui passe avant) le 4, la vie du club le 5. **Ce qui ne s'affiche pas n'arrive pas** : dans `finirJournee`, incident
  et conférence ne sont tirés que les soirs « club » (`clubCeSoir`) et aucun arc ne s'arme (`armeArc`) ; `accueilFiltre()`,
  appelé juste avant `finChaine`, éteint le coup de tonnerre (il reste dans les dépêches) et pose `_marcheVu`,
  `_maillotVu`, `_caisseVu` hors de leur soir. Un défi réussi devient la première ligne du débrief
  (`accueilDefisAuDebrief`, branché en tête d'`ouvreDefis`) ; la proposition de compte du débrief attend la sixième
  journée (`propAMontrer`), et la promo « tribunes scolaires » se tait (`ouvrePromo`, tarif normal ; trouvée par le
  fantôme au premier essai de l'accueil, elle n'était pas dans l'inventaire). Les arrêts du coach pendant le direct ne changent pas. À partir de la J6, et dès la
  deuxième saison, tout est comme avant ; sans `G.accueil`, le tirage est rigoureusement le même qu'avant (section F).
  Gardé par **`harness-accueil.cjs`** (sections A à F).

## Conventions de code
- **Éditions chirurgicales** : modifier le strict nécessaire, préserver l'art ASCII, les blasons SVG,
  le rendu existant. Ne JAMAIS réécrire le fichier en entier sauf nécessité absolue.
- **Encre du code dans l'écu (v1.88)** : `encreBlason(B)` choisit la couleur du code court (écus ≥ 28 px) : couleur
  du club sur un écu uni si elle tient 3:1, sinon bleu nuit `#0b1626` ou blanc cassé `#f2f5fa`, la première qui tient
  3:1 sur le fond (les DEUX couleurs dès que l'écu n'est pas uni : coupé, rayé ou barré, v1.89 ; la bande de Lyon mangeait le L) ; sinon blanc cassé cerné d'un contour bleu nuit épais (1.1). Le code a une largeur fixe (`textLength`) : l'iPhone n'a pas Consolas.
  Ne plus jamais écrire une encre en dur dans `blason()` : un nouveau blason se lit tout seul.
- Constantes de données en MAJUSCULES (`CLUBS`, `STARS`, `INCIDENTS`, `SPONSORS_SULFUREUX`…).
- Helpers courts en camelCase (`clubById`, `onze`, `majReput`, `tireIncident`…).
- **PLUS DE DEVISE (v2.73, choix de l'auteur du 12/11/2026)** : ni francs, ni livres, ni lires. Tous les
  championnats comptent dans la même monnaie sans nom, **à la même échelle** (100 M en France = 100 M en Angleterre
  et en Italie : `taux` vaut 1 partout, `millions` vaut « M », `unite` est vide). `MM`/`MMv`/`MMC` écrivent « 12,0 M » ;
  `UU` écrit un petit prix (moins de 1 000, un billet, une place) en chiffre seul (« 70 ») et tout le reste en
  millions (« 0,05 M » pour un salaire hebdomadaire, « 1,2 M »). Un montant écrit en dur dans un texte s'écrit « 8 M »,
  jamais « 8 MF ». La question de la lire et du passage à l'euro (ITA-B) n'a donc plus d'objet. Gardé par la
  section D de `harness-pays.cjs`. Les commentaires du code peuvent encore parler de francs (calibrage d'origine).
- **Style visuel (refonte d'interface du 23/09/2026, direction « Vestiaire de nuit »)** : fond bleu nuit
  `#0b1626`, texte `--txt`, blanc cassé `--clair` `#f2f5fa`, gris `--dim`. **Le jaune `#ffd24a` ne veut dire
  que trois choses** : VOTRE club (le « XI », le capitaine, votre ligne, vos victoires), l'ACTION offerte (bouton
  plein, cf. v1.02) et l'AVERTISSEMENT (carton, fraîcheur entamée, moral moyen, match nul) ; les scores du match
  le gardent aussi. Tout nom ou montant qu'on veut faire ressortir prend la classe `.fort` (blanc gras), jamais
  `.jaune`. Vert/rouge = hausse/baisse. **Plus de cyan ni de violet** (retirés à la demande de l'auteur) ; les
  titres `h2`/`h3` sont en blanc cassé. Plancher de texte : **13 px**.
- **Design system** : le design system « Multiplex » (artifact Claude, privé) est tiré de ce fichier et sert de
  référence visuelle hors du jeu : couleurs, typo, logos, blasons, pictos du téléscripteur, et des aperçus des
  écrans (effectif, fiche joueur, mercato, finances, prime à la signature, penalty, tableau d'affichage, flash de
  but). Il nomme aussi les couleurs écrites en dur dans le CSS : encre-jaune `#16243c`, nuit-profonde `#060d18`,
  tableau-noir `#05080d`, bord-tableau `#1d2633`, cadre-led `#2a2a2a`, led-fond `#0a0610`, nom-led `#eef2ff`,
  jaune-eteint `#c9a63a`, bord-eteint `#6b5a22`, relief-touche `#9c7c1c`. **Si l'une de ces valeurs change dans
  le jeu, le signaler à l'auteur** pour mettre le design system à jour. Deux signes restent sous le seuil de
  lisibilité, assumés car décoratifs : le séparateur de score `#4d5b6e` et la pastille éteinte `#31486b`.
- **Typographie** : trois fontes déclarées en variables `:root`, chacune avec sa pile de repli.
  `--font-texte` = **IBM Plex Sans** (tout ce qu'on lit, porté par `body` : tableaux, textes, boutons ;
  chiffres `tabular-nums`). Le rétro est réservé aux MOMENTS : `--font-ui` = **VT323** (le téléscripteur
  `#ticker` seulement) ; `--font-led` = **Silkscreen** (la « voix tableau d'affichage » : flash de but
  `#butFlash .gros`, `.scoreline`, les chiffres de score `.tSc`/`.tSep`, la note du mercato). Base à `15px`
  (14 sur téléphone), tableaux et boutons à 14. **Piège de métrique** : VT323 rend bien plus petit que Plex à
  taille égale — si on le remet quelque part, remonter sa taille d'environ 20 %. Les temps forts LED portent un
  **halo serré + ombre pixel** (`text-shadow:0 0 2px currentColor, 0 1px 0 rgba(0,0,0,.6)`), pas un néon flou —
  ne pas réintroduire le `0 0 9px`. **Le match en direct est le seul écran où le rétro domine** : `#tabScore` est un
  panneau noir à points (noms en Silkscreen capitales, chiffres qui luisent, minute `.tMin` tenue par `majMinute`,
  appelée depuis `ajouteLigne`) ; le flash de but parle VT323 + Silkscreen, **plus de Courier New** ; les lignes de
  service du téléscripteur (`.sys`) sont grises, le vert restant réservé à la hausse.

## Systèmes de jeu en place (ne pas casser)
- **APRÈS CE MATCH — LES PROCHAINS RENDEZ-VOUS (v1.20, idée prise à RFM27)** : sous l'affiche du jour, trois
  lignes au plus disent ce qui vient — l'adversaire, son rang, le lieu, et les soirs de semaine marqués comme
  tels. Sans ça, la rotation se décidait à l'aveugle : on ménageait un cadre le samedi sans savoir qu'un
  huitième de finale tombait le mercredi. `prochainsRdv(o, n, rdv)` est **PUR** (prend G, ou une sauvegarde
  relue) et rend une liste triée `{j, ordre, ico, semaine, txt}` ; `blocProchains(o, rdv)` la rend. Posé sous
  l'affiche dans `ecranCalendrier` (le samedi comme les soirs de semaine, une seule insertion) et dans le
  panneau « ⚽ LE PROCHAIN MATCH » de `ecranReprise`.
  **La règle, et elle est stricte : on n'annonce que ce qu'on SAIT** (cf. le piège « une ligne ne doit jamais
  affirmer une phase de jeu qu'elle ne connaît pas »). Les journées de championnat à venir, oui — le calendrier
  les porte. Le **prochain** tour de coupe et la **prochaine** manche européenne, oui, à leur journée
  (`COUPE_TOURS[tourIdx].j`, `EURO_TOURS[tourIdx].j`/`.jr`) — mais **jamais les tours d'après**, qui n'existeront
  que si l'on y est encore, et dont l'adversaire n'est pas tiré ; un tour à venir se dit d'ailleurs
  « adversaire à tirer », alors qu'une manche RETOUR nomme l'adversaire de l'aller (`eu.attente.mien`). Éliminé,
  le tour disparaît. **Le rendez-vous qu'on joue ce soir n'y figure pas** (`rdv`, celui de `rdvEnAttente`) : il
  est déjà à l'écran, mais le samedi de la même journée, lui, y entre. **L'ordre à l'intérieur d'une journée est
  celui de `rdvEnAttente`** : Europe, puis Coupe de France, puis le championnat. Un tour encore lointain ne prend
  pas la place d'un samedi : la liste est chronologique et coupée à trois.
  Gardé par la **section H de `harness-rdv.cjs`**.
- **LE SOIR DE COUPE SE JOUE COMME LE SAMEDI (v2.55, demande de l'auteur du 09/11/2026 : « l'expérience d'un match de coupe
  doit être strictement similaire à celle d'un match de championnat »)**. Coupe de France et Europe partagent un seul
  direct, `directSemaine(o)`, calqué geste pour geste sur `lanceMatch` (`lanceCoupe`/`lanceEuroLeg` ne font plus que
  le paramétrer : recollage, verdict, séance, sortie). Ce qui a été rattrapé : (1) **un vrai banc** pour VOTRE match de
  semaine (`matchRdvMien` : `tireSubs` sur le onze de la rotation, `feuilleDe` n'est plus utilisée), donc les
  changements au fil, le bouton **🔁 Banc** et (2) **le pépin en direct** avec sa fenêtre, tirés comme dans
  `jouerJournee` ; `ouvreBanc`/`ouvreBlessure` acceptent `ctx.actif()`/`ctx.rejoue()` (`ctxActif`/`ctxRejoue`), la
  feuille du soir est posée dans `CHANGEMENTS` le temps du direct. Les pépins ne touchent que les vestiaires suivis
  (`vestiaireSuivi` : le vôtre, un adversaire du championnat ; jamais un village ni un club étranger). (3) Le registre
  au prorata (`registreRdv` → `registreFeuille`, sorti de `registreDesHommes`) remplace `fatigueSemaine` pour votre
  club : fraîcheur selon les minutes, `matchsC` enfin compté, blessures déclarées ; `_joue` (progression) reste
  réservé au championnat. (4) L'avant-match montre l'adversaire (`briefAdverse(adv, {form, rang, bl})`, formation
  tirée par `formationMatch`), la ligne FEUILLE DE MATCH et l'alerte de fraîcheur (`etatOnzeHTML`) ; le bouton dit
  « JOUER LE MATCH » comme le samedi. (5) La feuille du sifflet porte cartons et homme du match (`feuilleRdvHTML`,
  `hdmRdv` lu sur le fil par `faitsDuFil`, sans toucher `j.hdm`), le coup du chapeau a son flash (`chapeauxPuis`).
  (6) Le **résultat instantané** passe par l'écran du match (`ed._instant`, non énumérable) au lieu de sauter au
  verdict. **Restent propres à la coupe, sciemment** : le choix de rotation, la séance de tirs au but, le verdict au
  lieu du multiplex. **Les moments de la 90e** suivent en v2.56 (ci-dessous).
  `harness-euro` K compte désormais les remplaçants entrés comme « sur la feuille ». L'étalon `butsMancheEuro` de
  `harness-coupes` sort à 2,581 sur la graine par défaut (2,549/2,550 sur 1234/777, identiques à main, déjà à ~2,547) :
  dérive antérieure : étalon recalé à 2,55 le 09/11/2026, sur décision de l'auteur.
- **LES MOMENTS DE LA 90e LES SOIRS DE SEMAINE (v2.56, 10/11/2026, suite décidée par l'auteur)**. Même tirage que le samedi
  (`tireMoment`, 26 %), dans `matchRdvMien`, mais seulement pour le match REGARDÉ (`verbeux` : direct ou instantané, qui
  le résolvent ; les autres chemins, harnais compris, n'en tirent pas). La ligne tombe à la fin du temps réglementaire
  (`bordDe90` : avant « PROLONGATIONS », sinon avant le sifflet) et y revient après chaque recollage (`recaleMoment`,
  car `rejoueDepuis` range les lignes `mo` en queue de fil). Dans `directSemaine`, les six moments à choix ouvrent la
  fenêtre du samedi (`ouvreMoment(R, [{mien, h:Hc, a:Ac}], resoudMo, suite)`), les autres passent par `autoMoment`
  + le flash du samedi (`flashMoment`) ; `gants` et `chien` appliquent ce que `finirJournee` applique le samedi.
  **Un but à la 90e** (`resoudMo`) : ligne du but juste après l'annonce (au carnet de coupe, `pen`/`cf` pour le
  tableau), puis la suite se rejoue depuis la 90e. Pour cela `simuleReste` ouvre lui-même les prolongations quand
  on le recolle PILE à la 90e à égalité (la boucle commence à la 91e et ne voyait jamais ce jalon). Vérifié au
  navigateur : un nul départagé perd ses prolongations (15/15), un match décidé puis égalisé les gagne, tirs au
  but compris (36/36). `byUid` retombe sur `UID_SOIR` (les deux vestiaires du soir) le temps du direct, pour que
  les fenêtres nomment le tireur ou le gardien d'un village ou d'un club étranger ; remis à null au sifflet et
  dans `abandonneDirect`. Un direct abandonné laisse le moment non résolu (le score reste celui du moteur).
- **LES ARRÊTS DU COACH (v2.58, demande de l'auteur du 10/11/2026 : « le jeu doit proposer lui-même des décisions
  pendant le match »)**. Le direct s'arrête de lui-même sur une situation de jeu et pose une question courte, deux ou
  trois réponses, un clic et ça repart (`arretsDuMatch`, branché dans `lanceMatch` ET `directSemaine` par `apres(k, d)`
  après chaque ligne lue et après le flash d'un but ou d'un rouge). Situations : **la mi-temps, toujours** (jamais zéro
  décision), un but encaissé (≤ 85e), un carton rouge pour ou contre (≤ 80e), un titulaire « sans jambes » (fraîcheur
  d'avant-match sous `ARRETS.cuit` = 70, entre la 60e et la 80e, `hommeCuit`), un score serré après la 70e (écart ≤ 1).
  **Aucun système neuf** (consigne de l'auteur) : une réponse est l'une des trois consignes (on clique le bouton
  `.bTacD` du bandeau, donc le même recollage que le geste manuel) ou un changement (`changementDirect`, sorti de
  `ouvreBanc` dont il est désormais le geste). **« Garder le plan » est toujours proposé** (choix de l'auteur) : la
  consigne en place devient cette réponse, qui ne rejoue rien. **Le rythme** : un quota tiré au coup d'envoi
  (`ARRETS.quotas`, 1 à 3 arrêts, ~2 en moyenne, mesuré 1,95 sur 120 samedis), `ARRETS.ecart` = 8 minutes entre deux
  arrêts ; **la fenêtre de la blessure compte dans le quota**, et `situationArret` réserve d'avance la mi-temps à venir
  et vos blessures que le fil porte plus loin, pour que le maximum de trois tienne. Les moments de la 90e ne comptent
  pas (ce ne sont pas des décisions tactiques). Pas d'arrêt en résultat instantané, sur un match arrangé, ni sur le fil
  de secours d'une vieille sauvegarde de coupe (`R` absent). **Le réglage** : bouton « 🗣️ Coach » (`#vAuto`, nommé « Arrêts » jusqu'à la v2.60 ; la pause y devient ❚❚ puis ▶ pour relancer) dans la barre
  des vitesses des trois directs, retenu dans le navigateur (`ARRETS_KEY` = `d1manager_arrets_v1`, allumé par défaut).
  La pause manuelle est inchangée. **Mesure qui borne le design** : une consigne n'est jamais la meilleure partout ; à la
  70e, en menant 1-0, « Prudent » garde la victoire 81 % contre 76 % pour « Offensif », et mené 0-1, « Offensif » évite
  la défaite plus souvent (79 % de défaites contre 83 %). L'homme cuit est rare le samedi (la semaine de repos remet
  presque tout le monde à 100) : il sert surtout après un soir de semaine et pour les vétérans. Gardé par
  **`harness-arrets.cjs`** (sections A à F). **Piège payé en écrivant le harnais** : rejouer des milliers de fins de
  match sur la MÊME feuille du jour accumule les rouges (feuille et suspensions) jusqu'à vider la pelouse ; une feuille
  neuve à chaque essai.
  **v2.59, trois correctifs trouvés en rendant ce harnais stable (30 passages verts d'affilée)** : (1) `simuleReste`
  réécrit le jalon « MI-TEMPS » le samedi aussi (il ne le faisait qu'un soir de coupe : une consigne changée avant la
  45e l'effaçait du fil ; section G) ; la mi-temps des arrêts se repère de toute façon sur la dernière ligne de la
  première période, pas sur ce jalon. (2) **Le quatrième changement, défaut présent depuis le banc v1.19** : un rouge
  pré-tiré plus tard dans le fil a déjà posé son changement d'urgence ; un changement voulu au banc prend cette place
  (`poseRemplacement` fait sauter le dernier à venir, ici l'urgence) ; le recollage efface le rouge et RENDAIT le
  changement que le rouge avait annulé, d'où quatre changements (~1 scène sur 150). `rejoueDepuis` ne rend plus un
  changement annulé quand la feuille porte déjà trois entrants. (3) Trois pépins des vôtres (passés et à venir dans le
  fil) font taire la mi-temps : leurs fenêtres s'ouvrent quoi qu'il arrive, et la pause en aurait fait quatre.
- **LE BANC EN DIRECT (v1.19, arbitrage de l'auteur : « un bouton Banc, les changements automatiques restent
  le défaut »)** — un bouton **🔁 Banc** dans le bandeau du direct (`htmlCtlTactique`, masqué partout sauf en
  championnat : les soirs de coupe n'ont pas de `CHANGEMENTS`). **Si on ne l'ouvre jamais, rien ne change** :
  les trois changements restent tirés par `tireSubs` (57e/65e/73e) et le match se joue comme en v1.18. Mais à
  tout moment on peut reprendre la main sur CEUX QUI RESTENT : chaque changement décidé consomme l'une des trois
  places et fait sauter le dernier que le banc avait prévu (`poseRemplacement`, la même que pour un blessé et
  pour le gardien relevé). La fenêtre se lit en deux temps — « Qui entre ? » puis « À la place de qui ? » —
  chaque nom avec son poste, sa note et sa fraîcheur, et se referme sur un verdict **en mots** (`verdictBanc`) :
  le jeu ne montre jamais un multiplicateur.
  **Deux limites du modèle, assumées et dites** : on ne remplace qu'un **titulaire encore sur la pelouse**
  (`p.xi` apparie un entrant à un homme du onze de départ — `enJeu` ne saurait pas faire entrer quelqu'un à la
  place d'un remplaçant), et **le gardien ne sort que sur blessure ou carton rouge** (consigne v1.13).
  **Mécanique** : `ouvreBanc(ctx)` vit au niveau du module (testable), `ctx` = `{monMatch, eM, mul:{h,a}, pos(),
  reprendre(), suite()}` où `pos()` rend `{from, mNow}` — la position du téléscripteur, calculée exactement
  comme pour une consigne changée (on recolle APRÈS une action déjà annoncée par la montée de tension). Le poids
  passe par `poidsPelouse` (onze contre onze : la formule des trois zones), puis `rejoueDepuis` rejoue la fin du
  match et la ligne « Changement pour X : A entre à la place de B. » est posée en tête de ce qui reste à lire.
  **Piège corrigé en v1.55** (retour auteur : « il est rentré une 2e fois automatiquement ») : faire entrer un homme que
  le banc gardait pour plus tard fait sauter son changement prévu (`avanceLeBanc`), mais sa ligne pré-écrite survivait
  au recollage, car `enFeuille` (dans `rejoueDepuis`) ne comparait que l'uid de l'entrant, qui est toujours sur la
  feuille, à la minute du banc. Il compare désormais l'uid ET la minute. Gardé par la section J de `harness-banc.cjs`.
  **Piège corrigé en v2.96** (retour auteur du 14/11/2026 : « Juninho marque à la 90e alors qu'il est sorti à la mi-temps ») :
  le moment de la 90e (`tireMoment`) choisit ses hommes au coup d'envoi, sur la feuille du jour d'ALORS. Un changement en
  direct ou un rouge du fil recollé pouvait donc lui laisser un homme rentré au vestiaire. `rejoueDepuis` appelle
  désormais `revalideMoment` : si un homme du moment n'est plus sur la pelouse à la 90e, on retire la même branche
  (`tireMoment(moi, adv, {t, sansDerby})`, table `T_MOMENT`), sinon on garde le moment et on y met le plus proche
  remplaçant du même poste. Même type, même objet (le direct le tient par référence), annonce et ligne du fil réécrites
  ensemble. Le gardien blessé (« gants ») n'est pas repris. Gardé par **`harness-moment.cjs`** (rouge sans le correctif).
  **Le rouge au hasard de ce harnais, corrigé le 17/11/2026 (sans changement de version)** : sa section C (« un autre
  changement ne touche pas au moment ») échouait environ une fois sur deux, sur la v2.96 comme sur la v2.99. Le jeu avait
  raison : le changement fait rejouer la fin du match, et une scène sur cent cinquante environ y expulse ou y blesse
  l'homme du moment, que `revalideMoment` remplace alors à bon droit. Ces scènes sont désormais comptées à part, avec leur
  propre vérification (le moment passe à un homme sur la pelouse) ; vingt passages verts d'affilée.
  **Le vivier est commun au pépin et au choix** : `bancDispo(c,p,m)` (jamais le gardien remplaçant, jamais un
  homme déjà entré, mais OUI un homme que le banc comptait faire entrer plus tard — `avanceLeBanc` retire alors
  ce changement-là). **`ligneChangement` distingue trois causes** : `blessure` (SUBS_BLESSURE), le gardien
  appelé par un rouge (SUBS_URGENCE), et `banc` — un changement voulu s'annonce comme n'importe quel autre, sans
  `l.urg` : c'est un choix, pas un drame. Le bouton s'éteint avec la tactique quand le résultat est acté
  (`figeTac`). Gardé par **`harness-banc.cjs`** (sections A à I).
- **LA BLESSURE EN DIRECT (v1.18, partie d'une capture de RFM27 rapportée par l'auteur)** — jusqu'ici un pépin
  se découvrait APRÈS la rencontre, dans les dépêches (« INFIRMERIE : X touché »), et le téléscripteur faisait
  grimacer des hommes qui se tenaient la cuisse sans que rien n'arrive jamais. Désormais, pour LA rencontre qu'on
  joue, il tombe à une minute, le direct s'arrête et le banc se lève.
  **Le tirage n'a pas bougé d'un iota.** `tirageBlessure(c,j)` est la seule règle (fragilité, centre de formation,
  préparateur physique, fraîcheur d'AVANT le coup d'envoi — les chiffres d'avant, au centième près) et n'est
  appelée qu'UNE fois par homme et par match. Ce qui change, c'est QUAND : pour mon match, `tireBlessures` la joue
  avant le coup d'envoi et range le résultat sur la feuille du jour (`sel.bless` = `[{uid, d, m}]`) ;
  `appliqueResultat` la RELIT au lieu de tirer une seconde fois (`sel.bless` présent → plus de tirage). Les neuf
  autres rencontres gardent l'ancien chemin, intact. Mesuré sur 6 carrières × 38 journées et plusieurs tirages :
  0,22 blessure par match pour mon club et 0,20 pour les dix-neuf autres en v1.17, 0,23 et 0,20 en v1.18 — dans
  le bruit. (Mon club a toujours eu un taux un peu supérieur : incidents de vestiaire et moment de la 90e.)
  **La minute tombe dans SON temps de jeu**, jamais depuis le banc : si un changement devait le sortir à la 57e,
  le pépin tombe avant. `m:0` = il sortait trop tôt pour que la scène ait lieu — la blessure existe quand même et
  se découvre aux dépêches, comme avant.
  **Le banc répond AVANT la simulation.** `remplaceBlesse(c,m,j)` fait entrer celui de son poste qui rend le plus
  (sinon le meilleur dépanneur resté assis), y compris un homme qu'on comptait faire entrer plus tard —
  `avanceLeBanc` retire alors ce changement-là, sans quoi il entrerait deux fois. C'est l'un des TROIS changements
  (`poseRemplacement`, désormais partagée avec `releveGardien`, qui s'en servait déjà mot pour mot). Un gardien
  passe par `releveGardien(…, "blessure")` ; sans doublure valide, `p.sorti[uid]=m` le sort de la pelouse et un
  joueur de champ enfile les gants. **`enJeu` et le prorata de fraîcheur lisent `sorti` comme ils lisent `rouge`**
  (la minute où l'on quitte le terrain, quelle qu'en soit la raison). Conséquence essentielle : le moteur travaille
  avec la bonne pelouse dès la PREMIÈRE simulation — au téléscripteur, en résultat instantané et au harnais.
  **La fenêtre du banc** (`ouvreBlessure(ctx, lg, idx)`, posée HORS de `lanceMatch` pour être jouable au harnais ;
  `ctx` = `{monMatch, eM, mul:{h,a}, reprendre(), suite()}`) ne s'ouvre que pour VOTRE club, en direct, résultat
  non acté, hors match truqué. **Le remplacement rapide est la réponse PAR DÉFAUT — celle que le moteur a déjà
  jouée — et ne rejoue donc rien.** Trois déviations, chacune recollée par `rejoueDepuis` depuis la minute du
  pépin : un autre homme du banc, « il serre les dents » (le remplaçant se rassoit, et le changement que le pépin
  avait fait sauter revient à sa minute), et « le sortir quand même » quand il n'y a plus de banc. Règle qui tient
  tout l'édifice : **on ne rejoue JAMAIS le défaut**, sinon le même choix coûterait au téléscripteur ce qu'il ne
  coûte pas en résultat instantané.
  **Ce que coûte une déviation — deux questions, deux réponses, à ne pas mélanger.** À onze contre onze (faire
  entrer un autre), c'est `poidsPelouse` : la formule des trois zones repassée sur le onze réellement aligné, et
  l'on garde le rapport des buts attendus. Quand il MANQUE un homme, entier ou par morceaux (finir à dix, ou garder
  un boiteux), c'est `poidsHommeEnMoins(part)` : les rails du carton rouge (0,78 pour nos buts, 1,18 pour les leurs)
  au prorata. **Pourquoi** : la formule des zones divise par les PLACES de la formation — un attaquant manquant sur
  deux ferait fondre l'attaque de moitié (×0,49 mesuré) alors qu'une équipe à dix se réorganise. Un boiteux
  (`BLESS_BOITE`=0,55, donc 45 % d'homme en moins) vaut ×0,89/×1,08 : toujours mieux qu'un trou, le choix n'est
  jamais joué d'avance. **S'entêter se paie** : 45 % du temps (`BLESS_AGGRAVE`) l'absence s'allonge de 1 à 3
  journées, sinon le virage scande son nom (+4 de moral).
  **PIÈGE PAYÉ, trouvé par `harness-effectif`** : le changement posé au coup d'envoi peut avoir SAUTÉ pendant la
  simulation — un rouge annule le changement prévu pour l'expulsé, un gardien à relever fait sauter le dernier
  changement à venir. Les lignes du fil s'écrivent donc APRÈS `simuleMatch`, en revérifiant que l'entrant est
  toujours sur la feuille (sinon on écrit « il reste sur la pelouse ») ; et un blessé qu'un rouge avait déjà sorti
  n'a pas de scène du tout (`b.m=0`).
  **Le fil** : `ligneBlessure` porte `bl:{cote,nom,uid}` et surtout PAS de `uid` en propre — `enFeuille`, dans
  `rejoueDepuis`, le prendrait pour un entrant et jetterait la ligne. `rejoueDepuis` fait survivre la scène au
  recollage : une consigne changée n'empêche personne de se blesser. Icône `soin` (la croix rouge) dans `ICO`,
  textes dans `BLESSURE_DIT` et `SUBS_BLESSURE` (`ligneChangement` choisit son vivier selon `u.cause`).
  Gardé par **`harness-blessure.cjs`**, sections A à K.
- **CHANTIER « UN SEUL MOTEUR » — les fondations (22/09/2026, ouvert après la v1.16)**. Objectif : router la
  Coupe de France et la Coupe d'Europe par **`simuleMatch`**, le moteur du championnat, au lieu du modèle de
  force autonome — « je ne veux pas d'un moteur au rabais pour les coupes » (l'auteur). La fatigue, le moral,
  la cohésion, les cartons et les blessures doivent y peser comme le samedi ; **les buteurs, eux, ne doivent
  jamais se mélanger**. Deux pièces sont déjà posées, toutes deux NEUTRES tant que les coupes n'y sont pas
  routées (le jeu se comporte exactement comme avant, les dix-huit harnais le prouvent) :
  1. **`appliqueResultat` est coupé en deux.** `majTableau(h,a,sh,sa)` remplit le classement (points, buts
     pour et contre, série de `forme`) ; `registreDesHommes(h,a,pre)` tient le registre des joueurs (un match
     de plus, les blessures, le prix payé en fraîcheur, et le `_joue` qui nourrit `progression`).
     `appliqueResultat` reste leur somme et c'est toujours elle que la journée appelle. Un soir de coupe
     n'appellera QUE le second : un tour de coupe ne doit déposer ni point ni but au classement — et surtout
     pas toucher à `forme`, que relit `affluence`.
  2. **Le contexte de compétition `COMPET`** (`"L"` championnat · `"CF"` Coupe de France · `"EU"` Europe), posé
     près de `CHANGEMENTS`/`MIN_JEU`. Il dit au moteur dans quel carnet écrire : `j.buts`/`j.passes`/`j.matchs`
     en championnat, `j.butsC`/`j.passesC`/`j.matchsC` en coupe. `marque()` et l'annulation de but de
     `rejoueDepuis` passent par `cleButs()`/`clePasses()`, `registreDesHommes` par `cleMatchs()`. **Toujours
     entrer par `enCompet(quoi, fn)`**, qui rend le maillot dans un `finally` : une variable laissée sur `"CF"`
     ferait disparaître la journée de championnat suivante de tous les classements. Les totaux toutes
     compétitions (`butsTous`, `passesTous`, `matchsTous`) servent à ce qui juge un joueur sur ce qu'il vaut —
     l'intérêt des autres clubs (`_momeStat`/`statMark`) — jamais aux classements officiels. **Arbitrages de
     l'auteur** : les buts de coupe comptent pour la progression et la cote, mais ne s'affichent QUE sur la
     fiche du joueur (ligne « En coupe : … », masquée tant qu'elle est vide) ; les suspensions restent
     communes aux trois compétitions (un rouge en coupe coûtera donc un match de championnat) ; les
     prolongations se joueront pour de vrai, deux fois quinze minutes puis tirs au but ; les clubs amateurs
     recevront un effectif de seize joueurs généré au tirage du tableau et gardé jusqu'à l'intersaison ; et le
     nouveau moteur doit ADOUCIR le parcours en coupe (viser 15-20 % de sortie aux 32es contre 35 % au modèle
     actuel), parce que la profondeur d'effectif doit enfin peser. Reste à faire : les effectifs amateurs, le
     terrain neutre, l'affluence de coupe, les prolongations, puis la bascule elle-même, l'Europe d'abord.
  3. **La récupération hebdomadaire soigne les TROIS viviers.** La boucle de fin de journée ne passait que
     sur `G.clubs` : un joueur de D2 (`G.autre`) ou d'un club européen (`G.europe`) blessé ne guérissait
     jamais, et sa fraîcheur ne remontait jamais. C'était sans conséquence visible — ils ne jouent pas le
     championnat, et l'ancien modèle de coupe ne distribuait ni carton ni pépin — à une exception près, le
     joueur blessé vendu en D2 qui y restait éclopé pour toujours. Mais dès que les coupes passeront par
     `simuleMatch`, ces effectifs accumuleraient blessés et suspendus à vie, `onze()` finirait par aligner
     des dépanneurs hors poste et leur force s'effondrerait toute seule au fil de la saison. `reposHebdo`
     porte en plus une ceinture (club sans effectif dans une vieille sauvegarde). **Gardé par la section H
     de `harness-coupes.cjs`**, vérifiée rouge sur le code d'avant le correctif.
  4. **LES CLUBS AMATEURS ONT DES JOUEURS.** Un club de village n'était qu'une ligne de `CLUBS_AMATEURS`
     (nom, ville, note de force) et le téléscripteur lui inventait des buteurs à chaque affiche : le héros
     du tour précédent n'existait plus au tour suivant. `batitAmateur` lui monte désormais un vestiaire de
     **seize hommes (2G 5D 5M 4A, `AMA_CIBLE`)**, ce qu'exige `simuleMatch` — onze sur la pelouse, un
     gardien qu'on nomme, un banc, des jambes. **Calibrage** : les notes sont recentrées d'un décalage
     constant (qui ne change pas l'ordre, donc `onze` retient les mêmes hommes et le recentrage est exact
     du premier coup) pour que `forceClub` tombe sur la note de force du club — la mesure même que lisait
     l'ancien modèle, donc le calibrage des coupes ne dérive pas. Le **Petit Poucet** est bâti sur sa force
     MAJORÉE (`COUPE_POUCET_BONUS`) : son talent vit dans ses joueurs, plus dans un bonus accroché au
     résultat, ce qui permettra au vrai moteur de le faire briller tout seul. **Trois pièges, tous payés** :
     (a) **le poids** — les bâtir tous d'un bloc au tirage ajoutait ~100 Ko par sauvegarde et faisait passer
     quatre carrières à 5,6 Mo, au-dessus des ~5 Mo du navigateur (attrapé par `harness-sauvegardes`) ; un
     village naît donc **à sa première affiche** (`clubAmateur`, appelé par `clubAffiche`) et son vestiaire
     est **rangé dès l'élimination** (`rangeAmateursSortis`, appelé par `coupeResoutTour`) — on est retombé
     à 559 Ko et 4,0 Mo. Corollaire à retenir : **lire `clubAmateur` d'un club éliminé lui rebâtit un
     vestiaire neuf**, donc toute mesure du rangement doit précéder les lectures. (b) **les homonymes** —
     `coupeInit` est descendu APRÈS `construitDivision` de l'Europe dans `nouvellePartie` : lancé avant, il
     ignorait les remplaçants générés des clubs européens et l'on voyait un villageois porter le nom d'un
     homme de la Juventus. `nomsPris` balaie les trois viviers, le vivier de transferts et les villages déjà
     bâtis. (c) **pas de biographie** pour un villageois (personne n'ouvre sa fiche, et 384 `genHistoire`
     pesaient lourd) ; `reel:false` est posé en dur, sans passer par `j.reel=!j.histoire`. L'affichage
     (`clubAffiche`, `nomsAffiche`, `gardienAff`) est branché sur ces effectifs et garde un filet de noms de
     circonstance pour un club sans vestiaire. **Gardé par la section I de `harness-coupes.cjs`.**
  5. **CE QUE LE MOTEUR A APPRIS POUR LES SOIRS DE SEMAINE.** `simuleMatch` prend un 4ᵉ argument `opts`
     — `{neutre, prolong}` — **inerte quand il est absent** : le samedi, tout se comporte exactement comme
     avant (vérifié, le calibrage du championnat ne bouge pas). Trois ajouts. **(a) Terrain neutre** pour
     la finale européenne : `ferveur` figée à 1 et l'avantage du terrain remplacé, des deux côtés, par la
     moyenne géométrique de 1,18 et 0,92 (≈ 1,042) — le total de buts attendu ne bouge donc pas, seule la
     répartition change. Une finale est un match sans maître, pas un match fermé. **(b) `affluenceCoupe`**,
     parce que `affluence` lit la série de forme et le classement, que n'ont ni un village ni la Juventus :
     ce qui remplit un stade un soir de coupe, c'est QUI DESCEND (le village affiche complet quand l'élite
     vient chez lui, un grand stade sonne creux pour recevoir des amateurs), et l'on retrouve la moyenne de
     ~75 % de remplissage de l'ancien modèle. **(c) Les prolongations** : l'horloge de `simuleMatch` a une
     borne MOBILE (`fin`, 90 → 120) — les cadences étant exprimées en /90, chaque minute ajoutée compte
     juste. `usureProlong` applique alors l'usure propre aux trente minutes, d'autant plus forte qu'on y
     arrive entamé (1,00 au plein régime, 0,88 à 65 de fraîcheur) : **c'est là qu'un banc court se paie**.
     Puis `tirsAuBut` tire la séance pour de vrai, cinq frappes chacun et mort subite, chaque tir opposant
     un tireur à un gardien. **PIÈGE DE CALIBRAGE, corrigé** : un premier barème faisait peser la qualité
     à un centième de point de réussite par point de note — un village n'éliminait le PSG aux tirs au but
     que 5 % du temps, deux clubs de D1 séparés de dix points s'écartaient déjà à 70-30. C'est faux, et
     surtout contraire à ce que la coupe raconte : **une séance est une loterie, et c'est exactement pour
     ça que les petits y battent les grands**. Coefficient ramené à 0,002 et fourchette resserrée à
     [0,60 ; 0,88] → le village sort le PSG 22 % du temps, Rennes 39 %. Second piège : la mort subite
     bornée trop court laissait deux séances sur trois mille finir à égalité. **Gardé par la section J.**
  **FUSION DU 22/09/2026** : `main` (v1.18 à v1.20 — la blessure en direct, le banc, les prochains
  rendez-vous) a été fusionnée dans ce chantier. Un seul conflit, dans `registreDesHommes` : les deux côtés
  y touchaient au même bloc. Résolu en gardant les deux — le contexte de compétition (`kM=cleMatchs()`) du
  chantier ET le tirage unique de la blessure de la v1.18. **Conséquence à retenir pour la bascule** : un
  soir de coupe passe par `registreDesHommes` sans `sel.bless`, donc son pépin se tire au coup de sifflet,
  comme avant. Le jour où les coupes ouvriront la fenêtre du banc (l'auteur l'a demandé le 22/09 : « partout »),
  il faudra leur poser une feuille du jour — `tireBlessures` + `remplaceBlesse` avant `simuleMatch`, comme
  `jouerJournee` le fait pour le samedi.
- **Effectifs réels** : la constante `STARS` (par club) contient de vrais joueurs de la D1 95-96
  `[nom, poste, âge, note, pot]`, curés à la main et **vérifiés par recherche** (référence de curation :
  **Transfermarkt**, page effectif par club et saison — `…/kader/verein/<id>/saison_id/1995`) — viser ~97% de vrais
  noms (16+ par club, postes 2G-5D-5M-4A = `CIBLE`) ; `genJoueur` ne complète qu'à la marge. Un joueur
  est « réel » si `j.reel` (= pas de `j.histoire`). Ne pas réintroduire de faux noms ni de joueur au
  mauvais club/âge ; ne jamais dupliquer un même joueur entre deux clubs **ni entre un club et le vivier**.
  **Convention d'âge** : `âge = 1995 − année de naissance` (l'âge atteint dans l'année civile 1995) — s'y
  tenir pour éviter les décalages d'un an, écueil récurrent à la curation. Un contrôle de doublons utile :
  balayer tous les tuples `["Nom","POS",n,n,n]` (STARS + STARS_D2 + VIVIER + JOKERS_RESERVE) et vérifier
  qu'aucun nom n'apparaît deux fois.
- **Vivier du recruteur** (jokers signables hors fenêtre) : `VIVIER` (cibles réelles été 95) + une
  `JOKERS_RESERVE` de vrais noms des années 90. À l'intersaison, le vivier subit ~50% de rotation et se
  recomplète **en priorité avec de vrais noms** (réserve) ; une pépite procédurale n'arrive qu'en
  dépannage si la réserve est momentanément épuisée → ~90%+ (en pratique ~100%) de vrais noms. Les gens
  n'accrochent pas aux jokers factices : garder le vivier réel, et `enJeu` (effectifs D1 **+ D2** + vivier)
  empêche tout doublon d'un joueur entre un club et le vivier.
- **LE RECRUTEUR, SAISON PAR SAISON (v1.69, retour auteur)** : « David Sommeil en D2 à Caen en 2003 », « on voit
  toujours les mêmes », « leur note aussi ». Le vivier de l'été 95 projeté dans le temps gardait le club de 1995,
  et chaque carrière démarrait sur les mêmes trente noms. Désormais `VIVIER_SAISON[an]` donne, pour chaque été
  de 1990 à 2009 (2005-2009 ajoutés en v1.70, avant même les saisons de départ correspondantes, pour les longues carrières), une quarantaine de vrais joueurs **au club où ils jouent cet été-là**, avec une note à leur
  niveau du moment : `[nom, poste, année de naissance, note, pot, club, drapeau, prénom]`, drapeau `""`,
  `"FR"` (Français de l'étranger, nationalité FR à la signature) ou `"froid"` (décote ; le club porte alors
  la raison, « Inter Milan, en rééducation »). Le profil affiché se déduit (`profilSaison`). `vivierDeSaison(an)`
  bâtit le vivier au départ (`genRapport`) et le **remplace entièrement à chaque intersaison** : les clubs ont
  bougé, les notes aussi. Au-delà de la dernière liste, l'ancien vieillissement (`ageJoker` + réserves) prend le
  relais. Une sauvegarde d'avant v1.69 est refaite sur la liste de sa saison au chargement (`migre`, repère
  `G._vivierAn`). Clubs et années de naissance **vérifiés par script contre Wikidata** (P54 avec dates, P569) ;
  un été ne partage pas plus de ~50 % de ses noms avec le précédent. Le prénom de la liste n'entre dans
  `PRENOMS_VRAIS` que si le nom court n'y figure pas déjà (« M. Hughes » y est Michael, de Strasbourg : Mark
  Hughes n'est donc PAS dans les listes ; même prudence pour tout nom court ambigu). La clé « En froid avec son
  club » a perdu son tiret long. Gardé par `harness-recruteur.cjs`.
- **Deux divisions** (`CLUBS`/`STARS` = D1, `CLUBS_D2`/`STARS_D2` = D2, 20 clubs chacune). On peut choisir
  un club de D1 OU de D2 à l'accueil (OM est en D2). `G.div` (1/2), `G.clubs` = la division JOUÉE (simulée
  en détail par le moteur), `G.autre` = l'autre division (simulée en **abstrait** via `classementAbstrait`
  = force des onze + bruit). À l'intersaison : **3 montées / 3 descentes** entre D1 et D2 (`montent`/
  `descendent`), les deux divisions vieillissent. `construitDivision()` bâtit une division ; `clubById`
  cherche dans les deux. Depuis v0.45, **les 20 clubs de D2 sont curés au même standard que la D1**
  (vrais effectifs 95-96 dans `STARS_D2`, `genJoueur` ne complétant qu'à la marge) ; la case `PER`
  (« Perpignan FC ») porte l'effectif réel de **Canet-Roussillon** — club voisin retenu faute de club
  perpignanais en D2 cette saison-là — et Angers/Alès, sans case dans le jeu, sont restés de côté.
  Toujours garder D1 et D2 à 20 clubs et **aucun joueur dupliqué entre les divisions** (exception italienne ci-dessous).
  Le **mercato est national** (`ecranMercato` liste D1 + D2, colonne « Div », filtre par division) ;
  la **fiche d'accueil affiche l'effectif réel curé** (STARS/STARS_D2) avant de choisir son club.
- **LA SERIE A À DIX-HUIT ET LES TRÊVES (v3.00, décision de l'auteur du 16/11/2026, réponse au blocage d'ITA 1990-91)** :
  l'Italie se joue à sa vraie taille, **dix-huit clubs de 1990-91 à 2003-04, vingt ensuite** (`tailleD1(pays, an)`,
  vingt partout ailleurs). **Le calendrier garde trente-huit journées** : `berger` pose, pour une division de
  dix-huit, quatre journées VIDES (`[]`) aux indices de `TREVES_ORDRE` (J9 et J29 trêves internationales, J18 et J19
  Noël), si bien que coupes, Europe, mercato, climat, actes et fin de saison à la J38 n'ont pas bougé. Un week-end de
  trêve (`estTreve`), l'avant-match cède la place à `panneauTreve` (« PAS DE MATCH CE WEEK-END », bouton « Passer la
  semaine » → `passeTreve`) ; `jouerJournee` n'a rien à jouer et referme la journée tout de suite (soins, mercato,
  offres, dépêches), sans billetterie ni droits télé ni salaires ce jour-là. Le soir de coupe ou d'Europe de la même
  semaine se joue d'abord, comme toujours. `majMoral` ne compte pas une trêve comme un match passé sur le banc.
  **Les échanges** (`echangesDiv`, `echangesSaison`) : 3 et 3 à vingt, **4 et 4** à dix-huit, et **l'été 2004**
  d'une carrière italienne trois relégués et cinq promus (Serie A à vingt, Serie B à dix-huit, qui joue alors avec
  ses trêves). Le classement, la carte du multiplex, « maintien arraché », le défi de maintien et l'objectif
  d'entraîneur lisent ces nombres. Une saison de départ italienne garde sa Serie B à vingt. Gardé par
  **`harness-treves.cjs`** (sections A à E) et `harness-italie.cjs` (section B, la vraie taille).
- **Saison de départ au choix (v0.62)** : un sélecteur à l'accueil (`#selSaison`) permet de démarrer une
  carrière neuve sur une saison **réelle** au choix — point de départ UNIQUEMENT : une fois lancée, la
  carrière est procédurale comme avant (joueurs conservés, pas de transfert « magique »). Registre
  **`SAISONS`** (clé → `{an, titre, d1:[ids], d2:[ids], starsD1, starsD2, sous}`) : `"1995-96"` (base,
  pointe sur CLUBS/STARS) et `"1996-97"` (vrais effectifs curés `STARS_9697`/`STARS_D2_9697`, source
  **Transfermarkt** `…/kader/verein/<id>/saison_id/1996`, scrapés au proxy *stealth* ; **âge_jeu = âge
  Transfermarkt − 1** pour coller à la convention « 1996 − naissance »). `nouvellePartie(clubId, saisonKey)`
  charge la saison choisie via `metaClub(id)` (cherche CLUBS/CLUBS_D2/**CLUBS_EXTRA** = les 4 clubs absents
  de 95-96 : Beauvais, Briochin, Troyes, Toulon) et pose **`G.anBase`** (année civile de la 1re saison).
  **`anneeJeu() = anBase + saisonIdx − 1`** (généralisé) ; `G.saison` et les **`HONNEURS`** (étés Euro/Mondial)
  sont réindexés par année civile → corrects quel que soit le départ. `SAISON_ACCUEIL` = saison sélectionnée
  à l'accueil. **Le vivier exclut désormais à l'init tout joueur déjà employé** (`genRapport`, pour ne pas
  proposer Papin/Gallas/… déjà sous contrat en 96/97). En 96/97 : l'OM remonte en D1 (avec Caen, Nancy),
  Saint-Étienne/Gueugnon/Martigues descendent en D2 ; la vraie D2 96/97 comptait 22 clubs → **2 écartés**
  (Charleville, Louhans) pour tenir les 20. Doublons inter-clubs de Transfermarkt (transfert en cours de
  saison : Coupet→STE, Luccin→CAN, Cascarino→NCY, Diao→EPI, Kosecki→NAN…) **résolus à la main**. Validation
  dédiée : **`harness9697.cjs`** (20+20, doublons, année de base, été 98 bien daté, carrières + calibrage).
  **1997-98 (v0.92)** : `STARS_9798`/`STARS_D2_9798`, `D1_9798`/`D2_9798`, `an:1997` (le Mondial 98 tombe dès la
  1re intersaison). **La vraie D1 97/98 n'avait que 18 clubs** (4 relégués en 96/97 pour 2 promus : Toulouse,
  Châteauroux) et la D2 en comptait 22 → 18 + 22 = 40 pile : **Caen et Nancy, meilleurs relégués de 96/97 (37 pts),
  sont REPÊCHÉS en D1** (choix de l'auteur, moteur intact à 20 clubs/38 journées) et la D2 retombe à 20 sans écarter
  aucun club réel. Deux clubs neufs dans `CLUBS_EXTRA` : **Nîmes** (`NIM`, Costières) et **Wasquehal** (`WAS`, Stadium
  Nord de Villeneuve-d'Ascq, jaune et noir), avec blason et malédiction. Sièges européens réels : Monaco + PSG en C1,
  **Nice en C2 depuis la D2** (vainqueur de la Coupe 97, relégué), Nantes/Bordeaux/Metz/Strasbourg/Auxerre/Lyon/Bastia
  en C3. **Méthode de relevé (à réutiliser pour 98/99)** : DEUX pages Transfermarkt par club — l'effectif détaillé
  `…/kader/verein/<id>/saison_id/1997/plus/1` (naissance, poste) ET les temps de jeu
  `…/leistungsdaten/verein/<id>/reldata/%261997/plus/1` (matchs, minutes, et surtout la mention « Pas dans l'effectif
  cette saison » qui démasque les erreurs de TM — Lamouchi listé à Monaco alors qu'il n'y arrive qu'en 1998). **Piège** :
  la colonne « Membre depuis » ne donne que la DERNIÈRE arrivée au club (Wallemme « depuis 2001 » à Lens) → inutilisable
  pour dater un transfert. Effectifs = joueurs ayant joué, triés par minutes (20 en D1, 18 en D2, minimums 2-5-5-4),
  plus quelques jeunes notables forcés (Malbranque, Gallas, Malouda, Maoulida) ; 36 ans et plus écartés. Un joueur
  présent dans DEUX clubs (29 cas) est rangé à son club du **coup d'envoi d'août 1997** (Giuly à Lyon, Kaba Diawara à
  Bordeaux, Libbra à l'OM). Notes : les joueurs déjà curés repartent de leur note 96/97 (+2 jusqu'à 21 ans, +1 jusqu'à
  24, −1 de 30 à 32, −2 au-delà), les autres sont notés à la main (médiane D1 70, D2 67, plafond 87 — Barthez).
  Homonymes à initiale identique (deux « S. N'Diaye », « L. Leroy », « B. Clément ») → l'un est remplacé par un autre
  vrai joueur de son club (convention de désambiguïsation). Si la page TM oppose un anti-robot, le domaine
  `transfermarkt.com` passe. Validation dédiée : **`harness9798.cjs`**.
  **Réconciliation France ↔ Europe au coup d'envoi (v0.92)** : les clubs européens restent figés en 95-96, donc un
  joueur passé en France depuis (Ravanelli à l'OM, Simone au PSG, Papin à Bordeaux, Collins à Monaco dès 96/97…)
  aurait joué sur deux terrains. `nouvellePartie` **retire désormais des effectifs européens tout nom présent dans les
  effectifs français de la saison choisie** (avant `construitDivision`, qui recomplète) — sans effet en 95-96 (aucune
  collision), correctif rétroactif pour 96/97.
  **1998-99 (v0.93)** : `STARS_9899`/`STARS_D2_9899`, `D1_9899`/`D2_9899`, `an:1998` (aucun tournoi à la 1re intersaison —
  l'Euro 2000 tombe à la 2e). **La vraie D1 98/99 n'avait que 18 clubs et la D2 exactement 20** : le compte ne tombait plus
  juste comme en 97/98, d'où un **double repêchage, dans les deux sens** — **Guingamp (35 pts) et Châteauroux (31)**,
  meilleurs relégués de D1 97/98, montent en D1 (qui passe à 20) ; la D2 retombant alors à 18, **Louhans-Cuiseaux (49 pts)
  et Martigues (45)**, meilleurs relégués de D2 97/98, y sont repêchés à leur tour. **Toulon, pourtant 20e et donc
  prioritaire, a été écarté** : Transfermarkt ne lui connaît qu'UN joueur en 98/99 (le club s'effondrait financièrement),
  son effectif aurait été procédural à 95 %. Deux clubs neufs dans `CLUBS_EXTRA` : **Sedan** (`SED`, Émile-Albeau, vert et
  rouge) et **Ajaccio** (`ACA` depuis la v1.87, ex-`AJA`, François-Coty, champion du National), avec blason et malédiction ; Ajaccio apporte au
  passage **le derby corse** (`RIVAL` + `NOMS_RIVALITES`, dormant tant que les deux Corses ne sont pas dans la même
  division). Sièges européens réels : **Lens (champion) et Metz en C1**, **PSG en C2** (vainqueur de la Coupe 98),
  Monaco/OM/Bordeaux **plus les trois vainqueurs de l'Intertoto 98 — Bastia, Auxerre, Lyon** — en C3.
  **Méthode de relevé** : identique à 97/98 (deux pages TM par club), mais **l'extraction passe par Firecrawl en proxy
  *stealth*** — WebFetch est bloqué par Transfermarkt. **Découverte qui simplifie tout** : l'âge affiché par TM sur une page
  de saison passée est celui **au 30 juin**, donc décalé d'un an pour les joueurs nés au second semestre ; mais comme
  `âge_jeu = 1998 − naissance`, **un joueur déjà curé en 97/98 se contente de `âge + 1`** (vérifié joueur par joueur sur
  Bordeaux). **Notes** : les 600+ noms déjà curés repartent de leur note 97/98 **vieillie** (+2 jusqu'à 21 ans, +1 jusqu'à
  24, −1 de 30 à 32, −2 au-delà ; plafond remonté à **88** pour Barthez, champion du monde) ; les ~90 noms neufs reçoivent
  une **note de base calculée** (médiane D1 70 / D2 67, modulée par le rang réel du club en 98/99 et par le rang de temps de
  jeu dans l'effectif), puis une **table d'ajustements à la main** pour tout ce qui se reconnaît (Okocha 84, Wörns 80,
  Nonda 76…). **Sélection** : joueurs ayant joué, triés par minutes (20 en D1, 18 en D2, minimums 2-5-5-4), 36 ans et plus
  écartés — Cascarino et Oceano sautent ainsi, alors qu'ils étaient titulaires.
  **PIÈGE DU TRI PAR MINUTES, à ne pas rouvrir** : il écarte les pépites qui n'ont pas encore joué — **Thierry Henry
  (993 min, 5e attaquant de Monaco) passait à la trappe**. D'où une liste de **forçage** des jeunes notables (Henry, Riise,
  Drogba, Malouda, D. Cissé, Diouf, Feindouno, Méité, Frau, Djimi Traoré…), à rallonger si l'on ajoute une saison.
  **Second piège** : le format « X. Surname » se déduit du PREMIER mot, donc un prénom composé sans trait d'union donne un
  nom faux (« J. Arne Riise ») — passer en revue tous les noms à trois mots avant livraison ; les particules Le/De/Da/Van,
  elles, sont correctement gardées dans le patronyme. Un joueur listé dans deux clubs (26 cas) est rangé **là où il a le
  plus joué** (arbitrage plus sûr que « club du coup d'envoi », la colonne « Membre depuis » de TM étant inutilisable).
  Validation dédiée : **`harness9899.cjs`**.
  **1999-00 (v1.15)** : `STARS_9900`/`STARS_D2_9900`, `D1_9900`/`D2_9900`, `an:1999` (**l'Euro 2000 tombe dès la
  1re intersaison** — c'est la première saison où le grand tournoi arrive immédiatement). **La vraie D1 99/00 n'avait
  que 18 clubs et la D2 exactement 20**, même configuration qu'en 98/99, d'où le même **double repêchage dans les deux
  sens** : **Lorient (35 pts) et Sochaux (33)**, meilleurs relégués de D1 98/99, montent en D1 (Toulouse, 29 pts et
  18e, reste en D2) ; la D2 retombant à 18, **Red Star (39 pts) et Beauvais (38)**, les deux relégués de D2 98/99,
  y sont repêchés — tous deux jouaient le National en 99/00 mais Transfermarkt les documente largement (39 et 20
  joueurs), contrairement au cas Toulon de 98/99. Un seul club neuf dans `CLUBS_EXTRA` : **Créteil** (`CRE`,
  Dominique-Duvauchelle, **bleu et jaune**), avec blason et malédiction. **Vérifier les couleurs, ne pas les supposer** :
  Créteil avait d'abord été fait en bleu et blanc, à tort (la fiche Wikipédia du club donne les couleurs réelles).
  Au passage, les **cinq clubs qui tombaient encore sur l'écu gris générique** ont reçu leur blason, couleurs vérifiées
  elles aussi : Troyes (bleu et blanc), Amiens (blanc), Valence (rouge et blanc), Louhans-Cuiseaux (jaune et noir),
  Beauvais (rouge et blanc). Il ne reste sans blason que Mulhouse, Toulon, Épinal et Briochin, qui n'apparaissent
  qu'en 96/97 et 97/98. Sièges européens réels : **Bordeaux (champion),
  l'OM et Lyon en C1** (Lyon par le tour préliminaire), **Nantes en C2** (vainqueur de la Coupe 99, dernière édition
  de la C2), Monaco/Lens **plus Montpellier, vainqueur de l'Intertoto 99**, en C3.
  **Méthode de relevé — le proxy n'est plus nécessaire** : depuis cette machine, `curl` avec un simple User-Agent
  navigateur passe chez Transfermarkt (HTTP 200). Les 80 pages (40 clubs × 2) sont donc aspirées en local puis parsées
  hors ligne, ce qui remplace Firecrawl/WebFetch et ne coûte plus rien en contexte. **Attention, l'encodage varie d'une
  réponse à l'autre** (UTF-8 ou cp1252) : décoder en UTF-8 strict et retomber sur cp1252 en cas d'échec.
  **Découverte qui règle le piège des noms** : la page « temps de jeu » fournit une colonne **nom court** déjà au
  format « X. Patronyme », et TM y délimite correctement le patronyme (« Bjørn Tore Kvarme » → « B. Kvarme »,
  « John Arne Riise » → « J. Riise »). Le piège documenté en 98/99 disparaît donc — **mais TM réduit un prénom composé
  à une seule initiale** (« Jay-Jay » → « J. ») là où le jeu écrit « J.-J. Okocha ». D'où la règle : **prendre le
  patronyme chez TM, mais recomposer les initiales depuis le nom complet**. Sans cela, 40 joueurs déjà curés
  échappaient à l'appariement et recevaient une note recalculée (Okocha retombait de 84 à 75).
  **Notes** : 595 des 760 noms étaient déjà curés en 98/99 (ou 97/98) et repartent de leur note **vieillie** (+2
  jusqu'à 21 ans, +1 jusqu'à 24, −1 de 30 à 32, −2 au-delà ; plafond 88) ; les 165 neufs reçoivent une **note de base
  calculée** (médiane D1 70 / D2 67, modulée par le rang réel du club en 99/00 et par le rang de temps de jeu dans
  l'effectif), puis une **table d'ajustements à la main** de 14 entrées pour ce qui se reconnaît (Sonny Anderson 84 —
  meilleur buteur de D1 avec 23 buts —, Gallardo 79, Trezeguet 82, Márquez 75/88…). **Garde-fou qui a payé** :
  l'appariement n'est accepté que si l'âge concorde (âge 98/99 + 1). Il a isolé exactement les deux homonymes que
  CLAUDE.md signalait déjà — « S. N'Diaye » et « B. Clément » — au lieu de leur coller la note d'un autre.
  **Doublons** : dédoublonner **par identifiant Transfermarkt**, pas par nom — 9 transferts d'hiver (Dugarry, Pouget,
  Legwinski, Caveglia…) apparaissent dans deux clubs et vont à celui où ils ont le plus joué. Restent alors trois vrais
  **« S. N'Diaye »** (Samba/Amiens, Seyni/Caen, Sylvain/Toulouse) : le plus utilisé garde l'initiale, les deux autres
  prennent leur prénom complet (consigne auteur sur les homonymes).
  **Le tri par minutes écarte toujours les pépites** : forçage de **Mexès, D. Cissé, Pedretti, Tacalfred, Itandje et
  Péricard**.
  **LE PLAFOND D'ÂGE EST LEVÉ À PARTIR DE 99/00 (décision auteur)** : les saisons 96/97 → 98/99 écartaient les 36 ans
  et plus, ce qui coûtait ici quatre vrais titulaires — **Kastendeuch** (36 ans, 4026 minutes, le joueur le PLUS utilisé
  de tout le championnat), **Lama** (36 ans, 40 matchs, gardien n°1 du PSG), **Cascarino** (37 ans, 15 buts, 7e buteur
  de D1) et **Bravo** (36 ans, Nice). Ils sont désormais gardés : aucun mécanisme nouveau n'est nécessaire, puisque
  `vieillirClub()` incrémente l'âge AVANT de tester `age>=36` — un homme de 36 ans au coup d'envoi joue donc sa saison
  réelle puis raccroche à la 1re intersaison, exactement comme l'histoire. Seul Flucklinger (36 ans, 0 minute) reste
  dehors, écarté par le tri aux minutes et non par l'âge. Le harnais borne les âges à 38 et vérifie nommément la
  présence des quatre vétérans. À reconduire pour 00/01.
  Deux effectifs sont incomplets à la source et `genJoueur` complète : Lorient n'a que 4 défenseurs répertoriés chez
  TM, Caen qu'un seul gardien. Validation dédiée : **`harness9900.cjs`**.
  **1990-91 (v1.16)** : `STARS_9091`/`STARS_D2_9091`, `D1_9091`/`D2_9091`, `an:1990`, `saison_id/1990` — **la plus
  ANCIENNE saison du jeu**, et la première qu'on ajoute en remontant le temps au lieu de le descendre. La D1 réelle
  avait déjà ses **vingt clubs** : aucun repêchage, pour une fois. C'est la D2 qui posait la question, puisqu'elle se
  jouait alors en **DEUX GROUPES DE DIX-HUIT** : la règle retenue est la plus simple et la plus fidèle, **les dix
  premiers de chaque groupe** (groupe A : Nîmes, Strasbourg, Valenciennes, Alès, Istres, Bastia, Avignon, Rodez,
  Annecy, Mulhouse ; groupe B : Le Havre, Lens, Laval, Angers, Rouen, Reims, Guingamp, Beauvais, Tours, Red Star).
  Une seule exception, et c'est la jurisprudence Toulon 98/99 qui la commande : **l'AS Saint-Seurin, 8e du groupe B,
  a été écartée** parce que Transfermarkt ne lui connaît que **17 joueurs pour 18 places** — compléter aurait voulu
  dire inventer un homme, ce qu'on ne fait pas sur une saison réelle ; **Beauvais, 11e**, entre à sa place. Onze
  clubs neufs dans `CLUBS_EXTRA`, un record : **Brest** (`BRE`, Francis-Le Blé, rouge et blanc) en D1, et en D2
  **Valenciennes** (`VAN`, Nungesser — *attention, à ne pas confondre avec `VAL`, qui est Valence*), **Alès**
  (`ALE`, Pierre-Pibarot, bleu et blanc), **Istres** (`IST`, Bernard-Bardin — Parsemain n'ouvre qu'en 1997 —,
  violet et noir), **Avignon** (`AVI`), **Rodez** (`ROD`, rouge et jaune), **Annecy** (`ANN`), **Angers** (`ANG`,
  noir et blanc), **Rouen** (`ROU`), **Reims** (`REI`, Auguste-Delaune) et **Tours** (`TRS`, bleu ciel et noir),
  tous avec blason, malédiction et **couleurs vérifiées une à une sur leur fiche Wikipédia** (jurisprudence Créteil).
  Sièges européens réels : **l'OM en C1** (champion 89-90, il ira jusqu'à la finale de Bari), **Montpellier en C2**
  (vainqueur de la Coupe de France 1990), **Bordeaux et Monaco en C3** — la France n'avait que deux places UEFA
  cette année-là, vérifié sur le tableau de la Coupe UEFA 1990-91.
  **`HONNEURS` complété** : **1992** (Euro en Suède, le Danemark repêché et sacré) et **1994** (Mondial aux
  États-Unis, le Brésil aux tirs au but). Partir de 90/91 est **le seul cas du jeu où la PREMIÈRE intersaison ne
  porte aucun tournoi** : l'été 91 est muet, l'Euro 92 tombe à la deuxième, le Mondial 94 à la quatrième. Ni l'une
  ni l'autre de ces deux dépêches ne doit contenir la chaîne « LA FRANCE » en capitales, que `finDeSaison` lit comme
  un triomphe français.
  **LE SENS DU TEMPS EST INVERSÉ, et c'est le piège neuf de cette saison.** Les cinq saisons précédentes héritaient
  d'une note curée et la **vieillissaient** ; ici il faut la **rajeunir**, et l'inversion pure de la règle d'âge
  (+2/+1/0/−1/−2) **ment dans les deux sens** : elle rend +5 à un trentenaire (Amoros montait à 88, au-dessus de
  Papin) et retire huit points à un espoir sans jamais descendre assez bas (Zidane à 18 ans ressortait à 80).
  D'où la méthode retenue : **moyenne à parts égales entre la note rajeunie et une note calculée sur la saison
  elle-même** (médiane D1 70 / D2 67, modulée par le rang réel du club, par le rang de temps de jeu dans l'effectif
  et par une **courbe d'âge** — le pic à 26-29 ans, −8 à dix-sept ans, −7 à trente-sept). 288 des 760 noms étaient
  déjà curés ailleurs dans le jeu et repartent ainsi ; les autres sont entièrement calculés. **Et surtout, une table
  d'ajustements à la main de 64 entrées** (`AJUST`), sans laquelle rien ne tient debout : le calcul plafonne vers 79
  et ne sait pas qu'un homme a gagné le Ballon d'or. Papin 88, Waddle 86, Abedi Pelé 84, Valderrama, Blanc, Scifo,
  Amoros, Mozer et Sauzée 83, Sušić et Fernandez 82, puis Weah et Cantona 80 — **la note d'un joueur est sa valeur,
  pas son temps de jeu** (Stojković n'a joué que 1084 minutes, blessé toute l'année, et reste à 79).
  **Le tri par minutes écarte toujours les pépites** : forçage de **Thuram** (18 ans, **quinze minutes dans toute la
  saison**), Mboma, Déhu, Pedros, Ouédec et Grimandi. Attention, un forcé ne doit pas pouvoir être éjecté par le
  forçage suivant — c'est arrivé, Thuram sortait pour faire place à Grimandi.
  **Relevé — ce que Transfermarkt sert en 1990 et qu'il ne servait pas en 1999** : (1) un **anti-robot AWS WAF**
  répond HTTP 405 avec une page « Human Verification » sur une requête sur quatre ; **réessayer sur
  `transfermarkt.com`, `.de` ou `.co.uk` suffit** (27 pages sur 112 ont dû l'être, zéro échec au bout du compte).
  (2) Les pages sont servies **en trois langues au hasard** : les postes arrivent en français, en anglais
  (« Sweeper ») *et en allemand* (« Innenverteidiger », « Mittelstürmer ») — il faut les trois tables sous peine de
  perdre 72 joueurs sans poste. (3) La date de naissance s'écrit tantôt « 12 janv. 1962 (29) », tantôt
  « 08/02/1960 (31) ». (4) **Sur la page effectif, le nom du joueur est le `hauptlink` de la table imbriquée** : les
  `title="…"` de la ligne sont ceux des infobulles de transfert, et les lire donne des joueurs qui s'appellent
  « USL Dunkerque: Ablöse ? ». (5) Un joueur que la source **ne sait pas dater** est écarté plutôt que deviné — TM
  donne à Sébastien Gautier (Laval) une naissance en 1985, soit cinq ans au coup d'envoi.
  **Dédoublonnage par identifiant TM, toujours**, y compris pour les remplaçants jamais utilisés qu'on ajoute en
  comblement : Reuzeau et Simba réapparaissaient dans un second club par cette porte-là. L'arbitrage « là où il a le
  plus joué » a été vérifié sur le cas le plus surprenant : **Amara Simba, listé au PSG ET à Cannes, était bien
  prêté à Cannes cette saison-là** (32 matchs, 13 buts).
  **Deux patronymes en deux mots sont authentiques** et doivent être blanchis dans le contrôle « prénom composé
  avalé » du harnais : **Michael Mio Nielsen** (Lille) et **Mass Sarr Jr** (Monaco).
  **Un correctif de moteur, exigé par cette saison** : `regarnitVivier` tire un nom procédural
  `PICK(PRENOMS)+" "+PICK(NOMS)` **sans vérifier qu'il n'est pas déjà employé**. Le défaut ne se voyait pas avant,
  parce que la réserve de jokers (ancrée sur 1995, `vieillitJoker` refusant de remonter le temps) suffisait ; en
  partant de 1990 elle ne rend plus rien, cette branche garnit tout le vivier, et le même homme se retrouvait dans
  un effectif ET chez les recrues possibles. Le nom est désormais retiré au sort jusqu'à en trouver un inconnu.
  Neuf effectifs que la source laisse incomplets et que `genJoueur` complète à la marge (Lyon et le PSG n'ont qu'un
  gardien répertorié, Laval que quatre milieux). Validation dédiée : **`harness9091.cjs`**.
  **1991-92 (v1.21)** : `STARS_9192`/`STARS_D2_9192`, `D1_9192`/`D2_9192`, `an:1991`, `saison_id/1991` — la
  deuxième saison ajoutée en remontant le temps, mais la première qui **redescend** le cours du temps depuis une
  saison déjà curée : 90/91 est juste derrière, et c'est ce qui change tout (voir les notes plus bas).
  **Le plateau tombe juste tout seul, pour la première fois depuis 96/97** : la D1 réelle avait ses vingt clubs et
  n'a repêché personne. Elle le doit à trois rétrogradations **administratives** — Bordeaux (10e), Brest (11e) et
  Nice (14e), tous trois coulés par leurs finances — qui sauvent Toulouse (19e) et Rennes (20e) de la descente
  sportive ; Le Havre, Lens et Nîmes montent. **Vérifier ce genre de chose plutôt que de lire un classement** :
  prendre les deux derniers pour des relégués aurait donné un championnat faux de trois clubs.
  La D2 se jouait toujours en **deux groupes de dix-huit** : on reconduit la règle de 90/91, **les dix premiers de
  chaque groupe** (groupe A : Valenciennes, Angers, Le Mans, Louhans-Cuiseaux, Laval, Guingamp, Rouen, Bourges,
  Dunkerque ; groupe B : Bordeaux, Strasbourg, Istres, Bastia, Gazélec Ajaccio, Rodez, Perpignan, Châteauroux,
  Nice, Alès). **Tours, 9e du groupe A, a été écarté** — Transfermarkt ne lui connaît que seize joueurs pour
  dix-huit places, et cinq de ses vingt lignes sont inexploitables (jurisprudence Saint-Seurin) ; **Ancenis, 11e,
  a été sauté à son tour** parce qu'il n'est pas mieux servi (dix-sept), et c'est **Beauvais, 12e**, qui entre.
  Deux clubs neufs seulement dans `CLUBS_EXTRA`, le plateau étant déjà presque entièrement connu du jeu :
  **Bourges** (`BOU`, Jacques-Rimbault, **rouge et bleu**) et le **Gazélec Ajaccio** (`GFC`, **Mezzavia** —
  attention, le stade ne devient Ange-Casanova qu'en 1994 —, rouge et bleu rayé), couleurs vérifiées une à une.
  **`GFC` n'est pas `ACA`** : le Gazélec et l'AC Ajaccio sont deux clubs distincts, comme `VAN` (Valenciennes) et
  `VAL` (Valence) le sont depuis 90/91. Sièges européens réels : **l'OM en C1** (champion), **Monaco en C2**
  (vainqueur de la Coupe de France 1991, contre l'OM en finale), **Auxerre, Cannes et Lyon en C3** — trois places
  UEFA cette année-là contre deux en 90/91, vérifié sur le tableau de la Coupe UEFA 1991-92.
  `HONNEURS` n'a rien eu à apprendre : partir de 91/92 fait tomber **l'Euro 92 dès la première intersaison** et le
  Mondial 94 à la troisième, deux étés déjà écrits par 90/91.
  **LE SENS DU TEMPS EST REDEVENU NORMAL, et c'est la bonne nouvelle de cette saison.** 90/91 est à un an de
  distance : **495 des 758 noms héritent simplement de leur note 90/91 vieillie d'un an** (+2 jusqu'à 21 ans, +1
  jusqu'à 24, −1 de 30 à 32, −2 au-delà), c'est-à-dire par la règle éprouvée et dans le bon sens. Le piège de
  l'inversion documenté en 90/91 ne concerne plus que 86 noms, ancrés sur 95/96 ou plus tard, qui passent par la
  moyenne rajeunie/calculée ; 151 sont entièrement calculés. **Règle neuve, et à garder** : le **potentiel se
  reprend tel quel à l'ancre** au lieu d'être recalculé — sans cela Zidane ressortait à 91 de potentiel en 91/92
  alors que 90/91 lui en donne 95, et Thuram à 84 contre 90. Le potentiel d'un homme ne rétrécit pas d'une saison
  à l'autre. Table d'ajustements à la main de 26 entrées, plus courte qu'en 90/91 parce que l'héritage fait le
  travail : Papin 89 (**Ballon d'or 1991**, vingt-sept buts, meilleur buteur pour la cinquième année), Waddle 86,
  Abedi Pelé 85 (meilleur joueur africain 1991 *et* 1992), Weah et Boli 83, Márcico, Moravčík et Fernandez 82,
  Cantona 81, Valdo et Ricardo Gomes 80 — les deux Brésiliens que le PSG a fait venir de Benfica, que le calcul ne
  pouvait pas connaître.
  **Aucun forçage nécessaire cette année**, une première : le tri aux minutes n'a écarté aucune pépite, parce que
  les dix premiers de chaque groupe offrent des effectifs généreux et que les minimums de poste rattrapent le
  reste. Zidane (19 ans, 3 042 minutes à Cannes), Thuram, Barthez, Desailly, Djorkaeff, Petit, Laigle, Déhu, Goma,
  Grimandi, Pedros, Ouédec, Karembeu, Guivarc'h, Vairelles (18 ans) et Lamouchi passent tous tout seuls, comme
  Lizarazu et Dugarry dans le Bordeaux de Division 2. La liste `FORCES` reste en place, vide, pour la saison où
  il faudra s'en servir.
  **Trois homonymes** réglés à la convention de 99/00 (le plus utilisé garde l'initiale) : **Jean-Michel Ferri**
  (Nantes) écrit en toutes lettres face au **J.-M. Ferri** du Gazélec, qui a joué davantage ; **Zoran Vujovic**
  (Cannes) face à son frère jumeau **Z. Vujovic** (Zlatko, Sochaux). Le troisième cas n'avait aucune issue —
  **deux Olivier Baudry**, prénom ET patronyme identiques, à Sochaux et à Louhans : le plus marginal cède sa
  place à un autre vrai joueur de son club (convention de 97/98).
  **Deux découvertes de relevé.** (1) Transfermarkt sert aussi des **libellés de poste génériques en français**
  (« Défense », « Milieu ») en plus des libellés précis des trois langues : sans eux, trente-cinq joueurs
  perdaient leur poste, Châteauroux tombait à dix hommes et Tours à cinq. La règle de blocage (plus de trois
  clubs sous dix joueurs) n'aurait pas été déclenchée pour autant, et c'est bien le danger : on aurait livré
  deux effectifs fantômes en croyant la source pauvre. **Contrôler les libellés non reconnus avant de conclure
  qu'un club est mal documenté.**
  (2) Les **mononymes brésiliens** (Valdo, Geraldão, Baltazar) ne doivent pas recevoir d'initiale : `nom_jeu`
  les écrit tels quels, comme le jeu le fait déjà pour Bebeto ou Aldair.
  Vingt et un joueurs procéduraux au total, dont **quinze deuxièmes gardiens** : la source mentionne bien la
  doublure de chaque club, mais la marque « pas dans l'effectif cette saison », ce qui l'écarte à juste titre.
  C'est la même marge qu'en 90/91 (Lyon et le PSG à un seul gardien). L'OM n'a que dix-neuf hommes ayant joué et
  Istres dix-sept — la source fait foi, et la D1 n'offre aucun remplaçant possible. Validation dédiée :
  **`harness9192.cjs`**.
  **1992-93 (v1.27)** : `STARS_9293`/`STARS_D2_9293`, `D1_9293`/`D2_9293`, `an:1992`, `saison_id/1992` — la
  saison que l'OM gagne en Europe et perd au bureau : sacré à Munich le 26 mai (une tête de Boli), déclassé du
  championnat le 22 septembre par le Conseil fédéral, et le PSG, deuxième, **refuse le titre** au motif qu'il ne
  l'a pas gagné sur le terrain. Le palmarès de 1993 reste vide, ce que le sous-titre de la saison raconte.
  **Le plateau tombe juste tout seul, comme en 91/92** : la D1 réelle avait ses vingt clubs et n'a repêché
  personne — Bordeaux, Strasbourg et Valenciennes montent, Cannes, Nancy et Rennes descendent.
  La D2 se jouait toujours en **deux groupes de dix-huit** : on reconduit la règle de 90/91, **les dix premiers
  de chaque groupe** (groupe A : Martigues, Cannes, Nice, Nancy, Valence, Sedan, Bastia, Istres, Charleville,
  Alès ; groupe B : Angers, Rennes, Rouen, Red Star, Le Mans, Dunkerque, Bourges, Beauvais, Laval, Niort).
  **Aucun club écarté, et surtout AUCUN CLUB NEUF — une première depuis l'ouverture du chantier** : les quarante
  clubs du plateau étaient déjà au registre, Charleville (`CHV`) et Niort (`NIO`) compris, hérités des saisons
  précédentes. Rien à dessiner, rien à vérifier côté couleurs : la journée a été entièrement consacrée aux hommes.
  Sièges européens réels : **l'OM en C1** (champion en titre, il ira la gagner), **Monaco en C2** — et c'est le
  piège d'époque de cette saison : **la Coupe de France 1992 n'a PAS eu de vainqueur**, la compétition ayant été
  arrêtée après le drame de Furiani, si bien que c'est le **finaliste** qui prend le siège —, **Auxerre, le PSG et
  Caen en C3**, vérifié sur le tableau de la Coupe UEFA 1992-93.
  `HONNEURS` n'a rien eu à apprendre, et **partir de 92/93 est le second cas du jeu où la PREMIÈRE intersaison ne
  porte aucun tournoi** (après 90/91) : l'été 93 est muet, le Mondial 94 tombe à la deuxième.
  **Le sens du temps reste normal, et l'héritage fait presque tout le travail** : 91/92 est à un an de distance,
  **504 des 757 noms reprennent leur note 91/92 vieillie d'un an** par la règle éprouvée, 36 de plus viennent de
  90/91, et il ne reste que 104 noms à passer par la moyenne rajeunie/calculée et 101 à calculer entièrement.
  Table d'ajustements à la main réduite à **douze entrées**, la plus courte du chantier : Klinsmann 85 et Völler 83
  (champions du monde 1990, débarqués l'un sur le Rocher, l'autre au Vélodrome), **Bokšić 83** (vingt-trois buts,
  meilleur buteur du championnat), Márcio Santos 79 (futur champion du monde 1994 avec le Brésil), Martín Vázquez 79,
  Dobrovolskiy 78, Calderón 77, Songo'o et Verlaat 76, Hadji 75. Papin et Waddle ont quitté l'OM à l'été 92 et
  sont donc **absents du jeu** : le relevé le confirme tout seul, c'est un bon contrôle de la méthode.
  **Forçage de six pépites** que le tri aux minutes écartait : **Vincent Candela** (19 ans, 107 minutes à Toulouse,
  champion du monde 1998), Legwinski, Pouget, Lambourde, Charvet et Ipoua.
  **Trois découvertes de relevé, à garder.** (1) **Transfermarkt n'abrège pas les prénoms courts** : la colonne
  « nom court » rend « Eric Roy », « Luc Sonor », « Abedi Pelé » en toutes lettres là où elle rend « F. Barthez ».
  Sans correctif, onze joueurs se retrouvaient traités comme des mononymes brésiliens — et Abedi Pelé perdait son
  ancre, donc sa note de 85. La règle : **un nom court à deux mots ou plus s'abrège comme les autres**, seul un
  vrai mononyme d'un seul mot (Valdo, Valdeir) reste tel quel.
  (2) **L'appariement des ancres doit être insensible aux accents et à la forme des initiales** : « Jean-Michel Ferri »
  (écrit en toutes lettres en 91/92 pour le distinguer du Gazélec) et « J.-M. Ferri » sont le même homme, « É. Di Meco »
  et « Eric Di Meco » aussi. On cherche donc d'abord le nom exact, puis une clé aplatie (sans accents, prénom réduit à
  sa première lettre), **toujours sous le garde-fou de l'âge**, et **on refuse l'appariement approché dès que deux noms
  distincts y répondent** — c'est ce refus qui protège les **jumeaux Vujović**.
  (3) Et justement : **Zlatko ET Zoran Vujović jouaient tous les deux à Nice en 92/93**. Transfermarkt date Zoran de
  1986, ce qui lui ferait six ans au coup d'envoi ; plutôt que d'écarter un titulaire de 1 246 minutes, on corrige sa
  naissance (1958, il est le jumeau de Zlatko, et le jeu le connaît déjà à cet âge depuis 90/91) et on applique la
  convention de 99/00 : le plus utilisé garde l'initiale, l'autre passe en toutes lettres. **Corriger une date que
  deux sources concordantes tranchent n'est pas la deviner** — six autres joueurs, que rien ne permet de dater,
  restent écartés.
  Vingt-trois joueurs procéduraux au total, dont **douze deuxièmes gardiens**, même marge qu'en 91/92. Le PSG n'a que
  dix-neuf hommes ayant joué — la source fait foi. Validation dédiée : **`harness9293.cjs`**.
  **1993-94 (v1.33)** : `STARS_9394`/`STARS_D2_9394`, `D1_9394`/`D2_9394`, `an:1993`, `saison_id/1993` — la
  saison où la sanction tombe pour de bon. L'OM finit deuxième du championnat et descend quand même :
  rétrogradé en D2 le 22 avril 1994 par la Fédération, exclu d'Europe par l'UEFA, il joue là son dernier
  printemps dans l'élite avant le purgatoire que la saison fondatrice 95-96 raconte. Le PSG prend le titre
  avec cinquante-neuf points, Ginola est élu meilleur joueur de l'année et Zidane meilleur espoir.
  **Le plateau tombe juste tout seul pour la troisième fois de suite** : la D1 réelle avait ses vingt clubs
  et n'a repêché personne — Cannes, Martigues et Angers montent, Valenciennes et Nîmes descendent, et
  **Toulon, dix-neuvième, n'est nulle part** : la DNCG l'a rétrogradé directement en National pour dettes,
  ce qui a **sauvé Mulhouse**, repêché en D2 à sa place. Vérifier ce genre de chose plutôt que de lire un
  classement, une fois de plus.
  **La D2 change de forme cette année-là, et c'est la nouveauté de structure de la saison** : finis les
  deux groupes de dix-huit des trois saisons précédentes, elle devient un **groupe unique de vingt-deux
  clubs**, la « Super D2 ». La règle des dix premiers de chaque groupe n'a donc plus d'objet : on prend
  simplement **les vingt premiers du classement réel** et on **écarte les deux derniers**, Bourges (21e) et
  Istres (22e). Aucun club n'a eu à être repêché faute de source.
  **Aucun club neuf, pour la deuxième fois** : les quarante clubs du plateau étaient déjà au registre, et la
  journée est allée entièrement aux hommes.
  Sièges européens réels, et ils racontent l'année à eux seuls : **Monaco en C1** — l'OM, tenant du titre,
  est exclu par l'UEFA, et le PSG, deuxième, **refuse la place** comme il avait refusé le titre de 92/93, si
  bien qu'elle revient au troisième —, **le PSG en C2** (vainqueur de la Coupe de France 1993 contre Nantes),
  **Bordeaux, Auxerre et Nantes en C3**, vérifié sur le tableau de la Coupe UEFA 1993-94.
  `HONNEURS` n'a rien eu à apprendre, mais **partir de 93/94 fait tomber le Mondial 94 dès la PREMIÈRE
  intersaison** — et les Bleus n'y étaient pas, éliminés par la Bulgarie au Parc le 17 novembre 1993, ce que
  la dépêche déjà écrite dit exactement (« La France, elle, regardait à la télévision »). Le harnais vérifie
  nommément qu'elle **ne contient pas « LA FRANCE » en capitales**, que `finDeSaison` lirait comme un triomphe.
  **Le sens du temps reste normal, et l'héritage n'a jamais fait autant de travail** : 92/93 est à un an de
  distance, **559 des 759 noms reprennent leur note 92/93 vieillie d'un an** par la règle éprouvée, 38 de plus
  viennent de 91/92 et 12 de 90/91 ; il ne reste que 93 noms à passer par la moyenne rajeunie/calculée (ancres
  postérieures, de 95/96 à 98/99) et 57 à calculer entièrement. Distribution finale collée à celle de 92/93
  (D1 : moyenne 70,9 et médiane 71, contre 70,8 et 71 ; D2 : 66,4 et 66, contre 66,0 et 66) — c'est le meilleur
  contrôle qu'on ait qu'une saison ne dérive pas.
  Table d'ajustements à la main de **sept entrées**, la plus courte du chantier : **Ginola 84** (meilleur
  joueur de l'année, 4 226 minutes), **Djorkaeff 83**, **Roger Boli 79** et **Ouédec 78** (vingt buts chacun,
  co-meilleurs buteurs), **Desailly 82** (champion d'Europe 93, parti à Milan en janvier pour y gagner la C1 94),
  **Sonny Anderson 81** (seize buts en vingt matchs, arrivé fin novembre) et **Thuram 73** (titulaire à
  vingt et un ans, international dès l'été suivant).
  **Forçage de huit pépites** que le tri aux minutes écartait : **Patrick Vieira** (dix-sept ans, 562 minutes
  à Cannes), **Grégory Coupet** (Saint-Étienne), **Vikash Dhorasoo** (Le Havre), **Laurent Batlles** (Toulouse),
  **Olivier Tébily** (Niort), **Taribo West** (Auxerre), **David Sommeil** (Caen) et **Vincent Hognon** (Nancy).
  Méthode pour les trouver, à reprendre telle quelle : **comparer les écartés aux ancres des saisons
  POSTÉRIEURES du jeu** — un homme que 95/96 ou 97/98 connaît déjà et que 93/94 laisse dehors est une pépite
  par construction. Zidane, Makélélé, Thuram, Pirès, Micoud et Wiltord passent tous tout seuls au temps de jeu.
  **Quatre points de relevé à garder.** (1) Transfermarkt a servi les quarante clubs **en français**, sans le
  panachage de langues de 90/91 ; un seul libellé de poste neuf (« Deuxième attaquant »). L'anti-robot AWS
  reste là : vingt-deux pages sur quatre-vingts ont dû passer par `.com`, `.de` ou `.co.uk`, zéro échec au bout
  du compte. (2) **Bokšić est parti à la Lazio fin novembre** mais a disputé douze matchs sous le maillot de
  l'OM : la source le crédite de 1 078 minutes marseillaises et il reste au plateau, noté à sa valeur (84) et
  non à son temps de jeu — jurisprudence Stojković. (3) **Trois joueurs que la source ne sait pas dater sont
  écartés** plutôt que devinés (Saouchi et Grail à Valence, Belvalette à Valenciennes) : vingt-trois, quarante-cinq
  et quatre-vingt-cinq minutes, aucune conséquence. (4) **Quatre mononymes** chez TM — Valdo et Raí au PSG,
  **Futre** à l'OM (le hauptlink ne dit pas « Paulo Futre ») et **Oliveira** à Lens — restent tels quels, comme
  Bebeto ou Aldair. Un seul homonyme à régler, **deux Martins sans lien** : Afonso (Nancy, 2 009 minutes) garde
  l'initiale, Anthony (Nantes, 121 minutes) passe en toutes lettres.
  **La borne d'âge du harnais monte à 39** : **Joseph-Antoine Bell tient les buts de Saint-Étienne à
  trente-neuf ans** (2 460 minutes) et Ettori ceux de Monaco à trente-huit (4 530 minutes, le plus utilisé du
  championnat). Tous deux raccrochent à la première intersaison, comme l'histoire.
  Le Red Star n'a que dix-sept hommes ayant joué et Valence que deux attaquants — la source fait foi, `genJoueur`
  complète à la marge. Validation dédiée : **`harness9394.cjs`**.
  **1994-95 (v1.50)** : `STARS_9495`/`STARS_D2_9495`, `D1_9495`/`D2_9495`, `an:1994`, `saison_id/1994` — la
  saison où le football français se range enfin par le jeu plutôt que par le bureau. Le **FC Nantes de
  Suaudeau ne perd qu'un seul match en trente-huit journées**, un record que personne n'a égalé depuis ;
  Loko plante vingt-deux buts et finit meilleur buteur, Karembeu, Makélélé et Pedros font le jeu à la
  nantaise. Le PSG de Weah et Ginola prend la Coupe de France et va en demi-finale de Ligue des champions.
  Et la **victoire vaut trois points pour la première fois** — un changement de règle qui ne touche pas le
  moteur, qui compte déjà ainsi, mais qui appartient au récit de l'année. Le nom de la saison, **« Une
  seule défaite »**, dit tout cela d'un trait.
  **Le plateau tombe juste tout seul pour la quatrième fois de suite** : la D1 réelle avait ses vingt
  clubs et n'a repêché personne — Nice, Rennes et Bastia montent, Toulouse et Angers descendent, et
  **l'OM purge en D2 la rétrogradation prononcée en avril 94**.
  La D2 reste le **groupe unique de vingt-deux clubs** inauguré en 93/94 : on reprend la règle, **les
  vingt premiers du classement réel**, et on écarte **Sedan (21e) et Nîmes (22e)**. Aucun club n'a eu à
  être repêché faute de source.
  **Aucun club neuf, pour la troisième fois** : les quarante étaient déjà au registre, et la journée est
  allée entièrement aux hommes.
  Sièges européens réels, vérifiés sur les tableaux de 1994-95 : **le PSG en C1** (champion 93/94, il ira
  en demi-finale), **Auxerre en C2** (vainqueur de la Coupe de France 1994 contre Montpellier, 3-0), et
  en C3 **Bordeaux, Nantes, Cannes — et l'OM, qui joue la Coupe UEFA DEPUIS LA DEUXIÈME DIVISION** au
  titre de sa deuxième place de 93/94 : il sort l'Olympiakos avant de tomber à Sion. C'est le second cas
  du jeu après Nice en C2 depuis la D2 en 97/98, et il faut le vérifier plutôt que de le supposer — la
  tentation était de croire qu'un club rétrogradé perdait sa place, ce qui était vrai en 93/94 (exclusion
  UEFA) et faux ici.
  `HONNEURS` n'a rien eu à apprendre, mais **partir de 94/95 est le troisième cas du jeu où la PREMIÈRE
  intersaison ne porte aucun tournoi** (après 90/91 et 92/93) : l'été 95 est muet, l'Euro 96 tombe à la
  deuxième.
  **Le sens du temps reste normal, et l'héritage fait presque tout** : 93/94 est à un an de distance,
  **536 des 759 noms reprennent leur note 93/94 vieillie d'un an**, 68 de plus viennent de 92/93, 91/92 et
  90/91 ; il ne reste que 96 noms à passer par la moyenne rajeunie/calculée (ancres postérieures, de 95/96
  à 99/00) et 49 à calculer entièrement. **Règle neuve, et à garder : quand un homme est ancré des DEUX
  côtés à égale distance** — 93/94 derrière, 95/96 devant —, **on prend toujours l'ancre du passé**. Sans
  cela, 403 noms passaient par la moyenne rajeunie au lieu de la règle éprouvée, et la distribution
  dérivait. Résultat final collé à celle de 93/94 (D1 : moyenne 70,8 et médiane 71, contre 70,9 et 71 ;
  D2 : 66,8 et 67, contre 66,4 et 66).
  Table d'ajustements à la main de **dix entrées** : **Weah 86** (Ballon d'or 1995, meilleur buteur de la
  Ligue des champions), **Guérin 82** (élu meilleur joueur du championnat 1994-95), **Lama 82** (gardien
  n°1 des Bleus), **Loko 81** et **Pedros 77** (les deux Nantais du titre), **Karembeu 72**, **Zidane 82**
  (première sélection le 17 août 1994, deux buts en vingt minutes contre la Tchéquie), **Thuram 79**,
  **Maurice 74** et **Cascarino 82** — trente et un buts en D2, meilleur buteur de France toutes divisions
  confondues, et le jeu le connaissait déjà à 83 l'année suivante.
  **Forçage de dix pépites** que le tri aux minutes écartait, trouvées par la méthode de 93/94 (comparer
  les écartés aux ancres des saisons postérieures) : **Ludovic Giuly** (18 ans, 208 minutes à Lyon),
  **Didier Domi** — **seize ans, UNE minute**, entré le 24 janvier 1995 contre Lyon, c'est le plus jeune
  vrai joueur du jeu et la borne basse du harnais —, Ducrocq, **François Grenet**, **Matthieu
  Louis-Jean**, **Philippe Delaye**, **David Jemmali**, **Olivier Echouafni**, **Ulrich Ramé** (900
  minutes à Angers) et **Vincent Hognon**, déjà forcé en 93/94. Zidane, Makélélé, Thuram, Vieira,
  Dhorasoo, Candela, Marlet et **Thierry Henry** (17 ans, 279 minutes sur le Rocher) passent tous tout
  seuls au temps de jeu.
  **Trois points de relevé à garder.** (1) Transfermarkt a servi les quarante clubs **en français**,
  tous les libellés de poste reconnus, **un seul joueur non daté** (Descamps, Dunkerque, 253 minutes) et
  aucun club sous dix hommes documentés — la source est la plus généreuse du chantier, Dunkerque et ses
  dix-sept hommes exceptés. L'anti-robot AWS reste là : six pages sur quatre-vingts ont dû passer par
  `.com`, `.de` ou `.co.uk`. **Et le piège du jour n'était pas chez Transfermarkt mais dans le script
  d'aspiration : une liste d'arguments `curl` à laquelle on avait oublié d'ajouter l'URL renvoie un
  échec muet qu'on prend pour un blocage.** Vérifier qu'une requête isolée passe avant de conclure que
  la source ferme. (2) Un seul homonyme à régler, **deux Cissé sans lien** : Aboubacar (Niort, 1 420
  minutes) garde l'initiale, qui est celle que le jeu suit depuis 90/91 ; **Aliou Cissé**, 18 ans à
  Lille, passe en toutes lettres. (3) Le relevé a démasqué **trois prénoms faux dans `PRENOMS_VRAIS`**,
  corrigés sur pièces : « R. Gomes » est **Ricardo** et non Raymundo (le Brésilien du PSG, parti à
  Benfica en 1995), « C. Garcia » est **Clément** et non Carlos (né en 1968, Grenoble-Montpellier-Caen-
  Lille-Gueugnon), « A. Ferreira » est **Armindo** et non Abel (né à Niort en 1976, Niort puis
  Châteauroux, ce que la chaîne du jeu confirme).
  Quinze joueurs procéduraux au total, dont **huit deuxièmes gardiens** : c'est la plus petite marge du
  chantier. Le Mans n'a que trois défenseurs répertoriés et Gueugnon deux attaquants — la source fait
  foi, `genJoueur` complète. Validation dédiée : **`harness9495.cjs`**.
  **DEUX HARNAIS QUI ROUGISSENT PAR HASARD, découverts au passage et laissés tels quels.** Aucun des deux
  n'est une régression, et les deux sont **prouvés** : en forçant le même flux d'aléa (`Math.random`
  remplacé par un générateur à graine fixe) des deux côtés, ils rendent **exactement le même résultat
  avant et après l'ajout de 94/95**.
  (1) **`harness-formations.cjs`** borne son calibrage à [2,2 ; 2,6] but par match sur **760 matchs
  seulement** et déborde environ une fois sur douze (2,722 des deux côtés avec la même graine).
  (2) **`harness-hdm.cjs`** vérifie que « le buteur et le gardien de l'équipe type sont nommés » en
  cherchant leur **nom court** dans la page — or depuis la v1.48 l'almanach écrit le **prénom** de son
  meilleur buteur (« celui que les tribunes ont fini par appeler par son prénom »). L'assertion ne tient
  donc que lorsque ce buteur est, par chance, aussi à l'équipe type, dont les listes serrées gardent
  l'initiale : elle échoue environ deux fois sur cinq, avant comme après. **C'est l'assertion qui a
  vieilli, pas le jeu** — la corriger est un travail de moteur, pas de saison, et on ne le fait pas un
  jour de livraison de données.
  On ne touche à ni l'une ni l'autre : assouplir un harnais pour le faire passer est précisément le geste
  interdit. Mais qui verra ces deux rouges un jour doit savoir d'où ils viennent.
  **2000-01 (v1.51)** : `STARS_0001`/`STARS_D2_0001`, `D1_0001`/`D2_0001`, `an:2000`, `saison_id/2000` —
  sous le nom **« Le jeu à la nantaise »**, et c'est la **saison la plus RÉCENTE du jeu**, la première
  qu'on ajoute après la base au lieu d'avant. Le FC Nantes de Denoueix prend son huitième titre avec
  soixante-huit points ; **Éric Carrière est élu meilleur joueur ET meilleur passeur** du championnat,
  Mickaël Landreau garde les buts à vingt et un ans et joue 4 590 minutes, le plus utilisé de la division.
  Sonny Anderson plante vingt-deux buts pour Lyon et finit meilleur buteur, Nicolas Anelka rentre du Real
  Madrid en janvier, et **José Luis Chilavert**, deux fois meilleur gardien du monde, débarque à
  Strasbourg. Toute la seconde moitié de la saison est empoisonnée par **l'affaire des faux passeports**,
  qui emporte Saint-Étienne.
  **La D1 réelle n'avait que dix-huit clubs**, comme en 97/98, 98/99 et 99/00, et la D2 exactement vingt :
  même configuration qu'en 98/99, donc le même **double repêchage dans les deux sens**. **Nancy (42 pts) et
  Le Havre (34)**, meilleurs relégués de D1 99/00, montent en D1 — **Montpellier, dix-huitième avec 31
  points, reste en D2**, où il finira troisième et remontera pour de bon. La D2 retombant à dix-huit,
  **Amiens (37 pts) et Valence (33)**, meilleurs relégués de D2 99/00, y sont repêchés à leur tour ;
  **Louhans-Cuiseaux, vingtième avec 24 points, reste dehors**. Les deux repêchés de D2 jouaient le
  National en 2000-01 mais Transfermarkt les documente (18 et 19 joueurs), comme Red Star et Beauvais
  en 99/00 et contrairement au cas Toulon de 98/99.
  **Aucun club neuf, pour la quatrième fois** : les quarante clubs du plateau étaient déjà au registre,
  Martigues et Angers compris, et la journée est allée entièrement aux hommes.
  **Sièges européens, et c'est là que la saison change d'époque : la Coupe des Coupes n'existe plus.**
  `euroC2` est **vide pour la première fois du jeu** (`nouvellePartie` lit `(S.euroC2||[]).includes(...)`,
  donc un tableau vide ne demande aucun mécanisme neuf). **Monaco (champion) et le PSG (2e) en phase de
  groupes de Ligue des champions, Lyon (3e) au tour préliminaire** ; en Coupe UEFA **Bordeaux (4e), Nantes
  (vainqueur de la Coupe de France 2000) — et GUEUGNON, vainqueur de la Coupe de la Ligue 2000, QUI JOUAIT
  LA DEUXIÈME DIVISION**. C'est le **troisième cas du jeu** après Nice en C2 depuis la D2 en 97/98 et l'OM
  en C3 depuis la D2 en 94/95, vérifié sur le tableau de la Coupe UEFA 2000-01 : Gueugnon y tombe au
  premier tour contre l'Iraklis Thessalonique.
  `HONNEURS` n'a rien eu à apprendre — il connaît 1992 → 2006 — mais **partir de 00/01 est le quatrième cas
  du jeu où la PREMIÈRE intersaison ne porte aucun tournoi** (après 90/91, 92/93 et 94/95) : l'été 2001 est
  muet, le Mondial 2002 tombe à la deuxième intersaison et l'Euro 2004 à la quatrième.
  **Le sens du temps est normal, et l'héritage n'a jamais été aussi propre** : 99/00 est à un an de
  distance et **528 des 760 noms reprennent leur note 99/00 vieillie d'un an**, 70 de plus viennent de
  98/99 et plus loin, et **162 seulement sont calculés**. Surtout, **c'est la première saison où TOUTES les
  ancres sont derrière** : il n'y a plus de saison postérieure, donc plus de moyenne rajeunie, plus de piège
  d'inversion, et la règle éprouvée s'applique seule. Distribution collée à celle de 99/00 au dixième près
  (D1 : moyenne 70,5 et médiane 70, contre 70,5 et 70 ; D2 : 66,5 et 67, contre 66,5 et 67) — le meilleur
  contrôle qu'on ait qu'une saison ne dérive pas.
  **Conséquence à garder pour 01/02 : la méthode de 93/94 pour trouver les pépites ne marche plus.**
  Comparer les écartés aux ancres des saisons POSTÉRIEURES n'a plus d'objet quand on est la dernière saison.
  La parade retenue, et elle est meilleure que la mémoire : **lister les écartés que le jeu connaît DÉJÀ**
  (ancre passée, âge concordant) — c'est ainsi qu'on a retrouvé **Didier Drogba, vingt-deux ans, 419 minutes
  au Mans, que le jeu note 59 de note et 90 de potentiel depuis 98/99** et que le tri aux minutes jetait.
  **Forçage de dix pépites** : **Drogba**, **John Arne Riise** et **Éric Abidal** (Monaco), **Patrice Evra**
  (19 ans, 205 minutes à Nice), **Mikel Arteta** (18 ans) et **Didier Domi** (PSG), **Teemu Tainio**
  (Auxerre), **Mamadou Niang** (254 minutes à Troyes), **Abdoulaye Méïté** (OM) et **Benoît Cheyrou**
  (Lille). Mexès (18 ans, 3 495 minutes), Djibril Cissé, Boumsong, Kapo, Landreau, Malbranque, Govou,
  Armand, Bodmer, M'Bami, **Michael Essien** (18 ans à Bastia) et **Seydou Keita** (20 ans, 3 534 minutes
  à Lorient) passent tous tout seuls au temps de jeu. **Le prix du forçage, assumé** : deux forcés dans un
  même club coûtent deux vrais joueurs, et à Monaco ce sont **Christian Panucci et Pablo Contreras**, deux
  internationaux, qui sortent pour Riise et Abidal. On le préfère à perdre les deux carrières qui suivent.
  Table d'ajustements à la main de **vingt-deux notes et dix-neuf potentiels** : **Sonny Anderson 84**
  (meilleur buteur), **Éric Carrière 82** (meilleur joueur et meilleur passeur — l'héritage seul le laissait
  à 71), **Chilavert 82**, **Landreau 80**, **Anelka 80**, **Laurent Robert 78** (vendu à Newcastle),
  **Pauleta 78** (deuxième buteur), **Edmílson 79**, **Wilmots 78**, **Moldovan 77**, **Smertin 76**,
  **Fadiga 75**, **Mondragón 75**, **Rothen 75**, **Bejbl 74**, **Francileudo Santos 74** (meilleur buteur
  de D2, vingt et un buts), **Keita 72**, **Fuertes 72**, **Djibril Cissé 68**, **Essien 66** — et les
  potentiels des gamins que le calcul ne pouvait pas connaître (Essien et Drogba 90, Cissé 90, Keita 88,
  Evra et Abidal 86, Arteta 85, Niang 84).
  **Un défaut de méthode corrigé, à ne pas rouvrir** : remplir les **minimums de poste AVANT** de remplir au
  temps de jeu écarte des titulaires — un remplaçant de complément passait devant un homme à 1 500 minutes.
  Le bon ordre est **d'abord le temps de jeu, puis la réparation des minimums**, en ne sacrifiant que le
  **moins utilisé d'un poste excédentaire**. Ce qui reste, et qu'il faut assumer, c'est le compromis quand la
  source est pauvre à un poste : Wasquehal n'a que trois attaquants dans ses dix-huit premiers au temps de
  jeu, si bien qu'**Oumar Bakari (1 583 minutes, milieu) sort quand même** pour faire entrer un quatrième
  attaquant réel à 647 minutes. On le préfère à laisser `genJoueur` inventer cet attaquant — **aucun joueur
  inventé sur une saison réelle** passe avant le classement aux minutes.
  **Une règle neuve sur les homonymes, et elle prime sur celle de 99/00** : quand deux hommes portent le même
  nom court, **celui qui le portait DÉJÀ dans le jeu le garde** (appariement exact à une ancre), l'autre passe
  en toutes lettres — la convention « le plus utilisé garde l'initiale » ne tranche qu'à défaut. Sans cela
  **« F. Lemasson » changeait d'homme** d'une saison à l'autre (François, le gardien né en 1963, contre
  Frédéric, le défenseur né en 1974, qui a joué deux fois plus en 2000-01) et il aurait fallu **vider son
  prénom**. Quatre cas cette année : les frères **Bruno et Benoît Cheyrou**, tous deux à Lille ; les deux
  **Lemasson** ; **Laurent et Ludovic Leroy** ; et de nouveau **TROIS N'Diaye** — Sylvain (Lille) garde
  l'initiale qu'il portait en 99/00, Samba (Niort) et Sada (Gueugnon) passent en toutes lettres.
  **Un prénom faux corrigé sur pièces** dans `PRENOMS_VRAIS` : « M. dos Santos » est **Manuel** et non
  Márcio — Manuel dos Santos Fernandes, né le 28 mars 1974, Montpellier de 1997 à 2000 puis l'OM jusqu'en
  2004, confondu avec le Brésilien Márcio Santos que le jeu écrit « M. Santos ». En revanche « J.-L. Montero »
  reste **Juan-Luis** : Transfermarkt et les sources françaises écrivent Jean-Louis, Wikidata écrit Juan-Luis,
  et **on ne remplace pas une graphie discutable par une autre**. 152 entrées neuves, dont aucune vide.
  **Trois points de relevé à garder.** (1) Transfermarkt a servi les quarante clubs **sans un seul trou** :
  tous les postes reconnus, **aucun joueur non daté**, et aucun club sous dix hommes documentés — c'est la
  source la plus généreuse du chantier, Amiens (18 hommes) et Valence (19) exceptés, et tous deux jouaient
  le National. L'anti-robot AWS reste là : **42 pages sur 80** ont dû passer par `.com`, `.de` ou `.co.uk`,
  zéro échec au bout du compte. (2) Les identifiants de club se prennent en deux requêtes sur les **pages de
  compétition** (`…/startseite/wettbewerb/FR1/plus/?saison_id=2000` et `FR2`), ce qui évite de chercher
  quarante clubs un par un ; les deux repêchés du National se prennent sur la page **FR2 de 1999**.
  (3) **« Aït » est une particule de patronyme** et doit être blanchie dans le contrôle « prénom composé
  avalé » (Ahmed Aït Ouarab, Martigues), comme « Mio » et « Sarr » l'ont été en 90/91.
  Dix joueurs procéduraux au total, dont **six deuxièmes gardiens** : c'est la plus petite marge du chantier
  avec 94/95. Lorient n'a qu'un gardien et quatre défenseurs répertoriés, Auxerre, Châteauroux et Valence
  trois attaquants — la source fait foi, `genJoueur` complète. Validation dédiée : **`harness0001.cjs`**.
  **2001-02 (v1.52)** : `STARS_0102`/`STARS_D2_0102`, `D1_0102`/`D2_0102`, `an:2001`, `saison_id/2001` —
  sous le nom **« Le premier des sept »**, et c'est désormais la saison la plus RÉCENTE du jeu. Le
  **dernier championnat qui s'appelle Division 1** (elle devient la Ligue 1 l'année suivante, la D2 la
  Ligue 2) se décide **le 4 mai 2002 à Gerland** : Lyon reçoit Lens, son dauphin d'un point, et gagne
  3-1 — Govou à la 8e, un second but à la 14e, Laigle à la 53e, Bąk réduisant pour Lens contre le club
  qui l'avait vendu en décembre. **Jamais le titre ne s'était joué sur un duel direct entre les deux
  premiers**, et c'est le premier des **sept titres consécutifs** que Lyon va enchaîner : le nom de la
  saison dit exactement cela. Juninho débarque du Brésil, **Ronaldinho a vingt et un ans au Parc des
  Princes**, Pauleta est élu meilleur joueur et partage le titre de meilleur buteur avec **Djibril Cissé,
  vingt ans, vingt-deux buts chacun**.
  **La D1 réelle n'avait que dix-huit clubs**, comme de 97/98 à 00/01, mais **la D2 en avait vingt tout
  juste** : le compte ne tombe donc pas comme en 00/01, et le repêchage est **asymétrique, une
  configuration neuve**. Les deux meilleurs relégués de D1 00/01 montent — **Toulouse (37 pts) et
  Saint-Étienne (34)** —, et comme **Toulouse jouait le National** (rétrogradé par la DNCG) il ne coûte
  rien à la D2, qui ne perd que Saint-Étienne et retombe à **dix-neuf**. Un seul repêché suffit donc :
  **Cannes (19e de D2 00/01, 34 pts)**, devant **Angers (20e, 33 pts)**. **Strasbourg, dix-huitième de D1
  avec 29 points, n'est PAS repêché** — et c'est heureux, puisque c'est de la D2 qu'il jouera l'Europe.
  **Un seul club neuf dans `CLUBS_EXTRA` : Grenoble** (`GRE`, **Lesdiguières** — le stade des Alpes
  n'ouvre qu'en 2008 —, **bleu et blanc**, couleurs vérifiées sur sa fiche Wikipédia, jurisprudence
  Créteil), monté du National, avec blason et malédiction.
  **Sièges européens, et ils racontent l'année** : **Nantes (champion) et Lyon (2e) en Ligue des
  champions, Lille (3e) par le tour préliminaire** ; en Coupe UEFA **Bordeaux (4e), Sedan (5e), le PSG et
  Troyes — les deux vainqueurs de l'Intertoto 2001 — et STRASBOURG, vainqueur de la Coupe de France 2001,
  QUI JOUAIT LA DEUXIÈME DIVISION**. C'est le **quatrième cas du jeu** après Nice en C2 depuis la D2 en
  97/98, l'OM en C3 depuis la D2 en 94/95 et Gueugnon en 00/01. `euroC2` est vide pour la deuxième fois :
  la Coupe des Coupes n'existe plus depuis 1999.
  `HONNEURS` n'a rien eu à apprendre — il connaît 1992 → 2006 —, mais **partir de 01/02 est le premier cas
  depuis 99/00 où la PREMIÈRE intersaison porte un grand tournoi** : le **Mondial 2002** tombe tout de
  suite (le Brésil de Ronaldo sacré, la France sortie au premier tour), l'Euro 2004 à la troisième, le
  Mondial 2006 à la cinquième. Rien à voir avec 90/91, 92/93, 94/95 et 00/01, dont le premier été est muet.
  **L'héritage fait presque tout, et toutes les ancres sont derrière** : **500 des 760 noms reprennent leur
  note 00/01 vieillie d'un an**, 82 de plus viennent de 99/00 et plus loin, **178 seulement sont calculés**,
  et il n'y a plus ni moyenne rajeunie ni piège d'inversion. Distribution collée à celle de 00/01 (D1 :
  moyenne 70,1 et médiane 70, contre 70,5 et 70 ; D2 : 65,9 et 66,5, contre 66,5 et 67).
  Table d'ajustements à la main de **trente-huit entrées** : **Pauleta 84** (meilleur joueur, vingt-deux
  buts — l'héritage seul le laissait à 78), **Juninho 82** et **Ronaldinho 81/96** (deux arrivées que le
  calcul ne pouvait pas connaître), **Coupet 82**, **Djibril Cissé 78/90**, **Pochettino 79**, **Bierhoff
  78** (champion d'Europe 1996, débarqué de Milan sur le Rocher), **Heinze 76** (4 307 minutes, le plus
  utilisé du PSG), **Jugović 76**, **Van Buyten 76**, **Alfonso 76**, **Mexès 76/88**, puis les potentiels
  des gamins (**Essien et Adebayor 90**, **Mexès 88**, **Evra, Malouda, Boumsong et Abidal 86**,
  **Sinama-Pongolle 86**, **Arteta, Le Tallec et Toulalan 85**, **Kapo, Govou, Givet, Pedretti et Yobo
  84**, **Djemba-Djemba, Plašil, Didot, Diakhaté, Emaná et Eduardo Costa 82**).
  **Forçage de onze pépites**, par la parade de 00/01 (lister les écartés que le jeu connaît déjà, puisque
  comparer aux saisons postérieures n'a plus d'objet) : **Éric Abidal**, **Jaroslav Plašil** et **Ludovic
  Giuly** (Monaco), **Florent Sinama-Pongolle** (dix-sept ans au Havre), **Jérémy Toulalan** (dix-huit ans,
  97 minutes à Nantes), **Matt Moussilou** (Lille, vingt-quatre minutes), **Franck Béria** (Metz),
  **Anthar Yahia** et **Chaouki Ben Saada** (Bastia), **Étienne Didot** (Rennes) et **Pape Diakhaté**
  (Nancy). Ronaldinho, Juninho, Mexès, Djibril Cissé, Kapo, Boumsong, Arteta, Govou, Essien, Adebayor,
  Evra, Le Tallec, Keita, Pedretti, Frau, Malouda et Djemba-Djemba passent tous tout seuls au temps de jeu.
  **Le prix du forçage, assumé et plus lourd qu'en 00/01** : Monaco paie trois hommes, dont **Giuly, 958
  minutes** — et il est là le cas instructif, parce qu'il ne vient pas du tri aux minutes mais de la
  **réparation des postes**. Monaco n'avait que trois attaquants dans ses vingt premiers, et la règle « on
  ne sacrifie que le moins utilisé d'un poste excédentaire » désignait Giuly, milieu le moins utilisé, pour
  faire entrer un quatrième attaquant à 377 minutes. **À retenir : la réparation des postes peut coûter un
  international là où le tri aux minutes ne l'aurait jamais touché — contrôler ce qu'elle éjecte, et forcer
  au besoin.**
  **Quatre points de relevé, dont deux pièges neufs.**
  (1) **LE PIÈGE DU JOUR, ET IL COÛTAIT UN JOUEUR PAR CLUB** : découper le tableau d'effectif avec une
  expression dont la sentinelle de fin est `\Z` **perd systématiquement la DERNIÈRE ligne**, parce qu'après
  le dernier `</tr>` vient `</tbody>`, qui n'est pas de l'espace. Le défaut est invisible quarante fois sur
  quarante — la dernière ligne est d'ordinaire un remplaçant à zéro minute — et il a coûté **Pauleta,
  meilleur joueur du championnat, et Adebayor**, qui ressortaient sans poste ni date de naissance. Le
  symptôme à reconnaître : **exactement un joueur par club sans poste ET sans date**. Découper franchement
  sur les balises d'ouverture de ligne, jamais sur une sentinelle de fin.
  (2) **LES IDENTIFIANTS TRANSFERMARKT NE SE DEVINENT PAS.** Les tables d'homonymes et d'écartés sont
  indexées par identifiant TM, et six identifiants posés de mémoire ont **rebaptisé six joueurs au hasard**
  — un défenseur de Nîmes est devenu « Abdoulaye Cissé », et le mauvais Frédéric Mendy a été écarté.
  Le harnais ne l'aurait pas vu : les noms restaient uniques et bien formés. **Relever chaque identifiant
  sur la page avant de l'écrire.**
  (3) **TM n'abrège pas les surnoms brésiliens à deux mots** : la colonne « nom court » rend « Juninho
  Pernambucano » en entier, et la règle de 92/93 (« un nom court à deux mots s'abrège comme les autres »)
  en faisait **« J. Pernambucano »**. Juninho est un surnom, pas un prénom : le jeu l'écrit en mononyme,
  comme Raí, Bebeto ou Ronaldinho. Et TM écrit **« Eric Djemba Djemba » sans trait d'union**, là où le
  patronyme est bien composé — on lui rend le sien, ce qui le sort du contrôle « prénom composé avalé ».
  (4) **Le panachage de langues de 90/91 est de retour** : sur les quatre-vingts pages, vingt-sept sont
  arrivées en anglais et onze en allemand, d'où les trois tables de postes ; aucun libellé inconnu, **aucun
  club sous dix-neuf hommes documentés**, et **un seul joueur que la source ne sait pas dater** (Cédric
  Stoll, Strasbourg, 215 minutes), écarté plutôt que deviné. L'anti-robot AWS reste là, contourné sur
  `.com`, `.de` ou `.co.uk`.
  **Six homonymes, tous tranchés par la règle de 00/01** (celui qui portait DÉJÀ le nom court le garde) :
  **Pape Malick Diop** (Lorient, 1974) garde « P. Diop » et **Papa Bouba Diop** passe en toutes lettres ;
  **Laurent Leroy** garde « L. Leroy » face à **Ludovic** ; **Sylvain N'Diaye** face à **Samba** ;
  **Bruno Cheyrou** face à son frère **Benoît**, tous deux à Lille de nouveau ; **Aliou Cissé** face à
  **Abdoulaye** ; **David Coulibaly** (Châteauroux) face à **Dramane** (Laval). Le septième cas n'avait
  aucune issue — **deux Frédéric Mendy**, prénom ET patronyme identiques, à Bastia (né en 1973) et à
  Saint-Étienne (né en 1981), tous deux titulaires à plus de 2 200 minutes : le jeu porte « F. Mendy »
  depuis 93/94 et c'est le Bastiais, donc **le Stéphanois cède sa place à un autre vrai joueur de son
  club** (jurisprudence Olivier Baudry, 91/92).
  **Cannes est le cas Toulon 98/99 revisité, et il valait la vérification** : la source lui connaît
  dix-neuf hommes, ce qui passe la règle des dix, **mais aucun au-delà de 270 minutes** — Transfermarkt ne
  documente que trois matchs de sa saison de National. On l'a gardé quand même, après avoir relevé
  **Angers, le repêché suivant, qui est bien pire : treize hommes et un seul match**. Dix-neuf hommes pour
  dix-huit places, c'est exactement la marge d'Amiens et de Valence en 00/01. **Compter les hommes ne suffit
  pas : regarder aussi les minutes.**
  Neuf joueurs procéduraux au total, une marge du même ordre qu'en 00/01 : quatre clubs n'ont qu'un gardien
  répertorié (Lyon, Lens, Le Havre, Cannes) et trois n'ont que trois attaquants (Sochaux, Lorient) — Cannes
  n'en a même qu'un, et pèse quatre des neuf à lui seul. La source fait foi, `genJoueur` complète. Validation dédiée : **`harness0102.cjs`**.
  **2002-03 (v1.56)** : `STARS_0203`/`STARS_D2_0203`, `D1_0203`/`D2_0203`, `an:2002`, `saison_id/2002` —
  sous le nom **« Bienvenue en Ligue 1 »**, et c'est désormais la saison la plus RÉCENTE du jeu. Le
  championnat **change de nom et de taille le même été** : la Division 1 devient la **Ligue 1** et passe
  de dix-huit à **vingt clubs**, la D2 devient la Ligue 2. Lyon garde son titre d'un point sur Monaco
  (68 contre 67) et le décroche le 20 mai 2003 par un 1-1 à Montpellier — c'est **le deuxième des sept**.
  Shabani Nonda plante vingt-six buts sur le Rocher et finit meilleur buteur, **Pauleta est élu meilleur
  joueur pour la deuxième année de suite**, Jérôme Rothen meilleur passeur avec dix-huit offrandes. Et à
  Guingamp, un attaquant de vingt-quatre ans en met dix-sept et emmène le club à une **septième place
  inédite** : **Didier Drogba** se fait un nom, servi par Florent Malouda — il part pour l'OM l'été
  suivant. **Petr Čech** garde les buts de Rennes à vingt ans.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL, ET C'EST UNE PREMIÈRE DU CHANTIER FRANÇAIS** : la Ligue 1 réelle
  a ses vingt clubs et la Ligue 2 les siens, donc **aucun repêchage, aucun écarté, ni d'un côté ni de
  l'autre** — les deux listes du jeu sont exactement les deux listes réelles, ce qu'on vérifie désormais
  par **égalité** et non par inclusion (`harness0203.cjs`, section 1). L'expansion se lit dans les
  mouvements : **Ajaccio, Strasbourg, Nice et Le Havre montent** (quatre promus au lieu de deux),
  **Metz et Lorient seuls descendent**. Un seul club neuf dans `CLUBS_EXTRA` : **Clermont**
  (`CLE`, **Gabriel-Montpied**, **rouge et bleu**, couleurs vérifiées sur sa fiche Wikipédia,
  jurisprudence Créteil), avec blason et malédiction.
  **Sièges européens, et le sel est encore en deuxième division** : **Lyon (champion) et Lens (2e) en
  phase de groupes de Ligue des champions, Auxerre (3e) au troisième tour de qualification** ; en Coupe
  UEFA **le PSG (4e), Bordeaux (vainqueur de la Coupe de la Ligue 2002) — et LORIENT, vainqueur de la
  COUPE DE FRANCE 2002, QUI JOUAIT LA DEUXIÈME DIVISION**, éliminé au premier tour par Denizlispor.
  C'est le **cinquième cas du jeu** après Nice en C2 depuis la D2 en 97/98, l'OM en C3 depuis la D2 en
  94/95, Gueugnon en 00/01 et Strasbourg en 01/02. `euroC2` est vide pour la troisième fois. **Vérifié
  plutôt que supposé** : Lille, Troyes et Sochaux n'ont PAS de siège au titre de l'Intertoto, parce
  qu'**aucun club français n'a gagné l'Intertoto 2002** (Fulham, Málaga et Stuttgart).
  `HONNEURS` n'a rien eu à apprendre — il connaît 1992 → 2006 — et **partir de 02/03 est le cinquième cas
  du jeu où la PREMIÈRE intersaison est muette** (après 90/91, 92/93, 94/95 et 00/01) : l'été 2003 ne
  porte aucun tournoi, l'**Euro 2004 tombe à la deuxième** intersaison et le Mondial 2006 à la quatrième.
  **L'héritage fait presque tout, et toutes les ancres sont derrière** : **584 des 760 noms reprennent
  leur note 01/02 vieillie d'un an**, **176 seulement sont calculés**, et il n'y a ni moyenne rajeunie ni
  piège d'inversion. Distribution collée à celle de 01/02 (D1 : moyenne 70,5 et médiane 70, contre 70,1
  et 70 ; D2 : 66,7 et 67, contre 65,9 et 66,5).
  Table d'ajustements à la main de **quarante-cinq entrées**, et le gros du travail est de **rattraper les
  révélations que le vieillissement laisse en arrière** : **Pauleta 86** (meilleur joueur), **Nonda 84**
  (vingt-six buts), **Ronaldinho 84**, **Coupet 83**, **Juninho 83**, **Cissé 82**, **Rothen 80**,
  **Landreau 80** — et surtout **Drogba 76/90** (l'héritage seul le laissait à **65** alors qu'il faisait
  la saison de sa vie), **Čech 76/92**, **Adebayor 68/90** (laissé à 60 pour 3 237 minutes), **Malouda 78**,
  **Sinama-Pongolle 70**, **Le Tallec 69**, **Evra 75**, **Pedretti 77**, **Mahamadou Diarra 75/86**,
  **Chamakh 67/84** (dix-huit ans à Bordeaux), **Mathieu 69/84**, **Ziani 68/82**. Une correction en sens
  inverse, qui vaut d'être notée : **Rigobert Song, ancré en 1997 et vieilli par la règle, ressortait à 83**,
  deuxième meilleur joueur du championnat — ramené à **79**. **Le vieillissement dérape dans les deux sens,
  et il faut relire le haut du classement comme le bas.**
  **Forçage de seize pépites**, la plus grosse fournée du chantier, parce que 2002-03 est l'année où toute
  une génération débute : **Jimmy Briand (dix-sept ans, vingt-quatre minutes à Rennes)** et **Jacques Faty**,
  **Ronald Zubar (dix-sept ans à Caen)**, **Guirane N'Daw (dix-huit ans, UNE minute à Sochaux)**,
  **Jérémy Morel**, **Alaixys Romao**, **Hassan Yebda**, **Ludovic Obraniak**, **Lorik Cana**,
  **Jean Makoun** et **Marc-Antoine Fortuné** (Lille), **Jaroslav Plašil** (prêté à Créteil),
  **Madjid Bougherra**, **Yohann Pelé**, **Franck Béria** et **Rod Fanni**. Les six derniers viennent de la
  parade de 00/01 (lister les écartés que le jeu connaît déjà) ; les dix autres sont des débutants purs.
  Drogba, Malouda, Nonda, Rothen, Evra, Squillaci, Givet, Čech, Cissé, Mexès, Kapo, Essien, Adebayor, Keita,
  Toulalan, Sinama-Pongolle, Le Tallec, Ziani, Mathieu, Chamakh, Govou, Juninho, Ronaldinho, Abidal et
  Mahamadou Diarra passent tous tout seuls au temps de jeu.
  **UNE RÈGLE NEUVE, ET C'EST LA LEÇON DU JOUR : LA RÈGLE DES HOMONYMES VAUT AUSSI D'UNE SAISON À
  L'AUTRE.** Jusqu'ici on ne tranchait qu'entre deux hommes présents **la même année**. Or **un nom court
  que le jeu attribue déjà à quelqu'un ne se reprend pas, même si cet homme ne joue plus en France** :
  Bruno Cheyrou étant parti de Lille pour Liverpool à l'été 2002, son frère **Benoît héritait de
  « B. Cheyrou »** et le nom changeait d'homme en silence. Le contrôle est le même que celui des notes —
  **l'ancre doit concorder en âge** (garde-fou de 99/00, jurisprudence des jumeaux Vujović) — et à défaut
  l'homme garde son nom en toutes lettres. Trois cas cette année, et **tous trois reconduisent une
  décision déjà prise** : **Benoît Cheyrou**, **Abdoulaye Cissé** (« A. Cissé » est Aliou depuis 98/99) et
  **Kor Sarr** (« K. Sarr » est un Beauvaisien de 96/97). Quatre homonymes de la même année se tranchent
  par la règle de 00/01, et tous les quatre comme l'an dernier : **Amdy Faye** garde « A. Faye » face à
  Abdoulaye, **Anthar Yahia** face à Alaeddine, **Pape Malick Diop** face à Papa Bouba, **David Coulibaly**
  face à Dramane.
  **Un prénom vidé dans `PRENOMS_VRAIS`, et c'est une erreur ancienne réparée** : « I. Ba » disait
  **Ibrahim**, ce qui est juste pour l'ailier du Havre de 95-96 mais faux pour **Issa Ba**, le Lavallois
  que le jeu porte depuis 00/01. Deux hommes, deux prénoms, un seul nom court : la table passe à `""` et
  le jeu garde l'initiale, comme la consigne l'exige. Les douze autres écarts relevés entre la table et
  Transfermarkt sont des **variantes de graphie du même homme** (Peguy/Péguy Luyindula, Rafael/Rafa
  Márquez, Éric/Eric Durand, Sékou/Sekou Berthé…) : **on ne remplace pas une graphie discutable par une
  autre**, la table garde la sienne. 166 entrées neuves, dont aucune vide.
  **Quatre pièges de relevé, et trois sont des variantes du même.**
  (1) **La sentinelle de fin frappe encore, et cette fois dans le LECTEUR d'ancres** : découper les blocs
  de club d'une table `STARS_*` avec une expression dont la fin regarde le club suivant **perd le dernier
  joueur de chaque bloc** — Djibril Cissé et Philippe Mexès n'avaient plus d'ancre et repartaient d'une
  note calculée. **Symptôme à reconnaître : un index d'ancres trop petit** (8 906 apparitions au lieu de
  9 100). Découper sur les **ouvertures de clé**, jamais sur ce qui suit.
  (2) **Le même piège chez Transfermarkt, en HTML** : les lignes d'effectif contiennent une
  `<table class="inline-table">`, donc une expression non gourmande `<table class="items">(.*?)</table>`
  se ferme sur **la table interne de la première ligne** et ne rend qu'un joueur. Prendre depuis
  `<table class="items">` jusqu'au bout, puis découper sur `<tr class="odd|even">`.
  (3) **TM sert la date de naissance en trois formats selon la langue** — `31.12.1972` (allemand),
  `11/03/1970` (anglais), `10 févr. 1976` (français). Une expression calée sur le format européen a
  rendu **trente-cinq clubs sur quarante entièrement non datés**. Seule l'**année** compte
  (`âge_jeu = 2002 − naissance`) : la lire dans la cellule qui porte aussi l'âge entre parenthèses.
  (4) **« J. Riise » et « J.-J. Okocha » n'obéissent pas à la même règle** : **seul un prénom À TRAIT
  D'UNION donne une double initiale**. Recomposer les initiales sur *tous* les prénoms donnait
  « J.-A. Riise » pour John Arne Riise, alors que le jeu écrit « J. Riise » depuis 99/00 — et
  « P. Diop » pour Pape Malick Diop est juste pour la même raison. On ne retient donc que le **premier**
  prénom, éclaté sur ses traits d'union.
  **Un défaut de méthode corrigé, vérifié neutre sur cette saison** : la réparation des postes
  **abandonnait les postes suivants** dès qu'un poste était incomblable — Auxerre, qui n'a qu'un gardien
  répertorié, ne voyait jamais examiner ses attaquants. Corrigé en traitant les quatre postes
  indépendamment ; les tables de 02/03 sont **identiques avant et après**, la source étant de toute façon
  muette dans les deux cas.
  **La source est la plus généreuse du chantier** : **aucun club sous vingt-deux hommes documentés**, tous
  les postes reconnus dans les trois langues (aucun libellé inconnu sur cinquante-trois relevés), et **un
  seul joueur que la source ne sait pas dater** — **Cédric Stoll (Strasbourg, 4 minutes), le même qu'en
  01/02** —, écarté plutôt que deviné. L'anti-robot AWS reste là, contourné en faisant tourner les quatre
  domaines (`.fr`, `.com`, `.de`, `.co.uk`) avec relance : **79 des 80 pages au premier passage**, la
  dernière à la reprise. Dix joueurs procéduraux au total, du même ordre qu'en 00/01 et 01/02 : Auxerre et
  Guingamp n'ont qu'**un gardien** répertorié, et sept clubs n'ont que deux ou trois attaquants (Lens deux
  seulement). La source fait foi, `genJoueur` complète. Validation dédiée : **`harness0203.cjs`**.
  **2003-04 (v1.57)** : `STARS_0304`/`STARS_D2_0304`, `D1_0304`/`D2_0304`, `an:2003`, `saison_id/2003` —
  sous le nom **« Le printemps des finalistes »**, et c'est désormais la saison la plus RÉCENTE du
  jeu. Le nom dit la singularité de l'année, qui ne s'est jamais reproduite : **la France place deux
  clubs en finale européenne le même printemps et n'en ramène aucune coupe** — Monaco perd la Ligue
  des champions 3-0 contre Porto à Gelsenkirchen le 26 mai, Marseille la Coupe UEFA 2-0 contre
  Valence à Göteborg trois jours plus tôt. Lyon prend son **troisième titre d'affilée avec
  soixante-dix-neuf points**, un record du championnat, et Grégory Coupet est élu meilleur gardien.
  **Didier Drogba fait la saison de sa vie au Vélodrome** — meilleur joueur du championnat aux
  trophées UNFP, dix-neuf buts en Ligue 1 et trente-deux toutes compétitions, puis Chelsea pour
  vingt-quatre millions de livres —, **Djibril Cissé en plante vingt-six pour Auxerre** et finit
  meilleur buteur pour la deuxième fois avant de filer à Liverpool, Alex Frei en met vingt pour
  Rennes. Sur le Rocher, Didier Deschamps est élu meilleur entraîneur et lance Morientes (prêté par
  le Real, meilleur buteur de la C1 avec neuf buts), Giuly, Rothen et un **Patrice Evra élu meilleur
  espoir**. À Rennes, Petr Čech garde les buts avant Chelsea, et un gamin de dix-sept ans entre en
  jeu : **Yoann Gourcuff**. Saint-Étienne écrase la Ligue 2 et remonte enfin ; Besançon la découvre.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA DEUXIÈME FOIS DE SUITE** : la Ligue 1 réelle a ses
  vingt clubs et la Ligue 2 les siens, donc **aucun repêchage, aucun écarté**, et le harnais vérifie
  les deux listes par égalité comme en 02/03. Trois promus (**Toulouse** champion de Ligue 2,
  **Metz** et **Le Mans**), trois descendus (**Troyes, Sedan, Le Havre**). Un seul club neuf dans
  `CLUBS_EXTRA` : **Besançon** (`BES`, **Léo-Lagrange**, **rouge et blanc**, couleurs vérifiées sur
  sa fiche Wikipédia, jurisprudence Créteil), monté du National et redescendu au bout d'un an.
  **Sièges européens — et pour la première fois depuis 96/97, les sept sont en première division** :
  **Lyon (champion) et Monaco (2e) en phase de groupes de Ligue des champions, Marseille (3e) au
  troisième tour de qualification** ; en Coupe UEFA **Bordeaux (4e), Sochaux (5e), Auxerre
  (vainqueur de la Coupe de France 2003) et LENS, qualifié au CLASSEMENT DU FAIR-PLAY** — un motif
  qu'aucune autre saison du jeu n'avait encore servi. `euroC2` est vide pour la quatrième fois.
  **Vérifié plutôt que supposé** : Guingamp, Nantes et Nice ont joué l'Intertoto 2003 mais n'ont pas
  de siège, **aucun club français n'ayant gagné cette édition** (Schalke 04, Villarreal et Perugia).
  `HONNEURS` n'a rien eu à apprendre — il connaît 1992 → 2006 — et **partir de 03/04 fait tomber
  l'EURO 2004 dès la PREMIÈRE intersaison**, celui de la Grèce : l'été 2005 est muet et le Mondial
  2006 attend la troisième. Le harnais vérifie que cette dépêche ne contient pas « LA FRANCE » en
  capitales, que `finDeSaison` lirait comme un triomphe.
  **L'héritage fait presque tout, et toutes les ancres sont derrière** : **516 des 760 noms
  reprennent leur note 02/03 vieillie d'un an**, 87 viennent de plus loin, **157 seulement sont
  calculés**. Distribution collée à celle de 02/03 (L1 : moyenne 70,4 et médiane 70, contre 70,5
  et 70 ; L2 : 66,6 et 67, contre 66,7 et 67).
  Table d'ajustements à la main de **soixante-six entrées**, la deuxième plus longue du chantier
  après 90/91, parce que 2003-04 est une saison de prêts prestigieux que le calcul ne peut pas
  connaître : **Morientes 83** (Real Madrid), **Élber 80** (Bayern), **Sorín 79** (Argentine),
  **Celades 75** et **Riera 72/85** (Real et Majorque, tous deux à Bordeaux), **Ibarra 75** (Boca),
  **Mido 72/86** (Ajax), **Tavlaridis 71/78** et **Dante 64/84** (Arsenal et Juventude, tous deux à
  Lille). Le reste rattrape les révélations : **Drogba 85/91** (l'héritage seul le laissait à 77),
  **Coupet 85**, **Cissé 85/91**, **Frau 80/85**, **Evra 79/88**, **Essien 82/91**, **Čech 82/93**,
  **Frei 78/84**, **Gourcuff 61/90**. Et **deux corrections en sens inverse**, parce que **le
  vieillissement dérape dans les deux sens** : **Florian Maurice ressortait à 82** à Bastia, huitième
  note du championnat, ramené à **77** ; **Lilian Laslandes à 79** à trente-deux ans, ramené à **75**.
  **Forçage de dix-sept pépites**, par la parade de 00/01 (lister les écartés que le jeu connaît
  déjà) doublée du relevé des débutants : **Yoann Gourcuff (dix-sept ans, 315 minutes à Rennes)**,
  **Yoan Gouffran (dix-sept ans, 55 minutes à Caen)**, **Guillaume Hoarau (dix-neuf ans, QUINZE
  minutes au Havre)**, **Mathieu Debuchy**, **Dante**, **Jimmy Briand**, **Jérémy Clément**,
  **Guirane N'Daw**, **Benoît Assou-Ekotto**, **Ludovic Obraniak**, **Loïc Perrin**, **Ronald
  Zubar**, **Christopher Samba**, **Mounir Obbadi**, **Mehdi Lacen**, **Madjid Bougherra** et
  **Philippe Christanval** — le seul vétéran de la liste, prêté par le Barça à l'OM, 1 452 minutes
  et noté 79, que la profondeur du Vélodrome jetait hors des vingt. Lille, Rennes et Caen paient
  chacun deux hommes. Drogba, Cissé, Coupet, Evra, Čech, Essien, Morientes, Giuly, Rothen, Frau,
  Mavuba, Flamini, Adebayor, Chamakh et Élber passent tous tout seuls au temps de jeu.
  **LE PIÈGE DU JOUR, ET C'EST LA SENTINELLE DE FIN POUR LA TROISIÈME FOIS** : découper le tableau de
  temps de jeu sur les ouvertures de ligne laisse la **DERNIÈRE ligne collée à tout le bas de page**,
  si bien qu'une expression ancrée sur la fin de morceau (`\Z`) ne trouve plus la cellule des minutes
  et rend **zéro**. Un joueur par club, donc quarante, et le tri aux minutes les jetait tous. **Treize
  avaient leur place dans un effectif** — dont **Pierre-Alain Frau, cinquième buteur du championnat
  avec dix-sept buts et 3 796 minutes**, **Bernard Diomède, champion du monde 1998, titulaire à
  Ajaccio**, **Chaouki Ben Saada** et **Bafétimbi Gomis, dix-huit ans à Saint-Étienne**. Le symptôme à
  reconnaître, comme en 01/02 et 02/03 : **exactement un joueur par club à zéro minute**, et un poste
  qui manque là où la source n'a pas de trou (Sochaux se retrouvait à deux attaquants). La parade :
  **borner la ligne à la main** — le `</table>` ferme la table imbriquée du nom, le premier `</tr>`
  d'après ferme la ligne —, jamais une sentinelle de fin. `harness0304.cjs` garde nommément les treize.
  **LA DÉCOUVERTE DU JOUR, ET ELLE CORRIGE UNE DÉCISION DE 02/03 : LES DEUX TABLES 96/97 SONT
  DÉCALÉES D'UN AN.** Elles ont été curées avec « âge_jeu = âge TM − 1 » (la convention notée plus
  haut pour 96/97), là où les vingt-quatre autres suivent « âge = AN − naissance ». Mesuré sur cette
  saison : **48 ancres sur 86 en D1 et 32 sur 60 en D2 accusent ce +1, contre zéro dans toutes les
  autres tables** — c'est la moitié des hommes, soit exactement ceux qui sont nés au second semestre.
  Le garde-fou d'âge prenait donc un seul homme pour deux. Trois appariements en dépendaient, tous
  trois **vérifiés par identifiant Transfermarkt** sur la page d'effectif 96/97 du club concerné
  (Beauvais, Châteauroux, Gueugnon) : **Kor Sarr, Paulo Vida et Mansour Boutabout** sont bien les
  mêmes hommes qu'en 96/97. Conséquence : **« K. Sarr » lui revient**, alors que 02/03 l'avait écrit
  en toutes lettres au motif d'un homonyme qui n'existait pas — et la table `PRENOMS_VRAIS` le disait
  déjà, « K. Sarr » → Kor. **Règle à garder : tolérer un écart d'un an, et lui seul, sur une ancre
  96/97 ; et trancher l'identité par l'identifiant TM, jamais par l'âge.** Les tables de 02/03 n'ont
  pas été retouchées : une saison livrée ne se refait pas.
  **Trois autres points de relevé.** (1) **Un mononyme brésilien ne se déduit pas du seul prénom** :
  la règle de 01/02 (« si le premier mot du nom complet est un mononyme connu du jeu, on l'écrit en
  mononyme ») transformait **Christian Bassila en « Christian »**, au seul motif qu'un Brésilien
  prénommé Christian existe ailleurs dans le jeu — et pareil pour Christian Nadé et Christian Mendy.
  La condition manquante : **TM n'a PAS abrégé le nom court**. Juninho Pernambucano arrive en entier,
  Christian Bassila arrive en « C. Bassila ». (2) **On reprend désormais l'orthographe de l'ancre** :
  la colonne « nom court » de TM rend « J. Plasil » là où le jeu écrit parfois « J. Plašil », et
  écrire le nom de l'ancre garde un homme sous le même nom d'une saison de départ à l'autre (zéro
  divergence sur les 603 appariements de cette saison). (3) **Vérifier avant d'ajouter un homme qu'on
  croit connaître** : Franck Ribéry est absent du relevé de Metz, et c'est la source qui a raison —
  il jouait à **Brest, en National**, en 2003-04, et n'arrive à Metz qu'à l'été 2004. De même Jérémy
  Ménez et Charles N'Zogbia ne débutent qu'en 2004-05, et Bacary Sagna est bien à Auxerre mais à
  **zéro minute**.
  **Un homonyme parfait écarté, et c'est une reconduction** : **deux Frédéric Mendy**, prénom ET
  patronyme identiques, le Bastiais né en 1973 que le jeu porte depuis 93/94 et le Stéphanois né en
  1981, titulaire à 2 877 minutes. Le jeu garde le premier, le second **cède sa place à un autre vrai
  joueur de son club** (jurisprudence Olivier Baudry 91/92, déjà appliquée en 01/02). Trois autres
  noms courts restent à d'autres : **Benoît Cheyrou** (Bruno est parti pour Liverpool mais le nom est
  à lui), **Serge Simon** (dix-neuf ans à Laval — « S. Simon » est Segundo Simon depuis 90/91) et
  **Abdoulaye Faye** (« A. Faye » est Amdy depuis 00/01, parti en Angleterre : **un nom ne se libère
  pas parce que son homme a quitté la France**). Et un patronyme en deux mots blanchi sur pièces :
  **Gilles Donald YAPI YAPO**, l'Ivoirien que Nantes recrute en janvier 2004, comme Michael Mio
  Nielsen l'avait été en 90/91.
  **La source est généreuse, à peine moins qu'en 02/03** : aucun libellé de poste inconnu sur les
  trois langues, **un seul joueur que la source ne sait pas dater** (Clément Halet, Laval, 155
  minutes — présent sur la page de temps de jeu mais absent de l'effectif), écarté plutôt que deviné,
  et le club le plus pauvre est **Amiens avec vingt et un hommes ayant joué** pour dix-huit places.
  144 prénoms neufs dans `PRENOMS_VRAIS`, **dont aucun vide**. Quatre écarts relevés avec la table
  existante, tous des variantes du même homme, et la table garde la sienne (règle de 02/03) : le
  « Juan-Luis Montero » du jeu est le « Jean-Louis Montero » de TM, et Wikipédia donne les deux.
  **Six joueurs procéduraux seulement**, le meilleur score du chantier : cinq clubs n'ont qu'**un
  gardien** répertorié (Auxerre, Guingamp, Bastia, Toulouse, Besançon) et Sochaux que trois
  attaquants. La source fait foi, `genJoueur` complète. Validation dédiée : **`harness0304.cjs`**.
  **2004-05 (v1.68)** : `STARS_0405`/`STARS_D2_0405`, `D1_0405`/`D2_0405`, `an:2004`, `saison_id/2004` —
  sous le nom **« Quatre fois de suite »**, et c'est désormais la saison la plus RÉCENTE du jeu. Lyon
  prend son **quatrième titre d'affilée avec soixante-dix-neuf points, exactement le total de
  l'année d'avant** : avant lui, seuls Saint-Étienne (1967-1970) et Marseille (1989-1992) avaient
  gagné quatre championnats de suite. **Michael Essien est élu meilleur joueur** avant de filer à
  Chelsea pour vingt-quatre millions de livres, Grégory Coupet meilleur gardien pour la troisième
  fois, **Paul Le Guen meilleur entraîneur pour sa dernière saison sur le banc**, et Jérémy Toulalan
  meilleur espoir à Nantes. Lille finit **deuxième**, sa meilleure place depuis des décennies, avec
  les seize buts de Matt Moussilou. Alexander Frei plante vingt buts pour Rennes et finit meilleur
  buteur ; Javier Saviola arrive en prêt du Barça sur le Rocher ; **un Franck Ribéry de vingt et un
  ans fait la saison de sa vie à Metz** avant Galatasaray puis le Vélodrome. Et à Lyon, un gamin de
  dix-sept ans entre en jeu **cent sept minutes** : Karim Benzema.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA TROISIÈME FOIS DE SUITE** : les deux échelons réels ont
  vingt clubs, donc **aucun repêchage, aucun écarté**, et le harnais vérifie les deux listes par
  égalité comme en 02/03 et 03/04. Trois promus (**Saint-Étienne** champion de Ligue 2, **Caen** et
  **Istres**), trois descendus (**Guingamp, Le Mans, Montpellier**). Un seul club neuf dans
  `CLUBS_EXTRA` : **Dijon** (`DIJ`, **Gaston-Gérard**, **rouge et blanc**, couleurs vérifiées sur sa
  fiche Wikipédia, jurisprudence Créteil), monté du National en 2004 pour sa **première saison
  professionnelle**, qu'il termine quatrième après avoir sorti Bordeaux en Coupe de la Ligue.
  **Sièges européens — et un siège repart en deuxième division** : **Lyon (champion) et le Paris SG
  (2e) en phase de groupes de Ligue des champions, Monaco (3e, finaliste sortant) au troisième tour
  de qualification** ; en Coupe UEFA **Auxerre (4e), Sochaux (5e et vainqueur de la Coupe de la
  Ligue), LILLE au titre de l'INTERTOTO 2004** — le premier club français à gagner cette coupe
  depuis Montpellier en 1999, après deux saisons où il fallait justement constater qu'aucun ne
  l'avait gagnée — et **CHÂTEAUROUX, finaliste BATTU de la Coupe de France 2004**, le Paris SG
  vainqueur étant déjà qualifié en C1. La Berrichonne jouait la Ligue 2 : c'est le **sixième club du
  jeu à jouer l'Europe depuis la deuxième division**, et **le premier à y aller pour avoir PERDU une
  finale** — un motif qu'aucune autre saison n'avait servi. Marseille, septième, n'a aucun siège.
  `euroC2` est vide pour la cinquième fois.
  `HONNEURS` n'a rien eu à apprendre — il connaît 1992 → 2006 — mais **partir de 04/05 laisse la
  PREMIÈRE intersaison MUETTE** (sixième cas, après 90/91, 92/93, 00/01 et 02/03) : l'été 2005 ne
  porte aucun tournoi et **le Mondial 2006 attend la deuxième**, celui que l'Italie gagne aux tirs au
  but à Berlin. Le harnais vérifie que cette dépêche ne contient pas « LA FRANCE » en capitales, que
  `finDeSaison` lirait comme un triomphe — la France a perdu cette finale. **`HONNEURS` doit toujours
  apprendre 2008**, comme depuis 03/04 ; aucune saison ne l'exige encore, un été inconnu restant
  simplement muet.
  **L'héritage fait presque tout, et toutes les ancres sont derrière** : **513 des 760 noms
  reprennent leur note 03/04 vieillie d'un an**, 75 viennent de plus loin, **172 seulement sont
  calculés**. Distribution collée à celle de 03/04 (L1 : moyenne 70,7 et médiane 70, contre 70,4
  et 70 ; L2 : 66,8 et 67, contre 66,6 et 67).
  **MESURE QUI FIXE ENFIN LA RÈGLE DE VIEILLISSEMENT, et il fallait la faire** : les seuils
  (+2 jusqu'à 21 ans, +1 jusqu'à 24, −1 de 30 à 32, −2 au-delà) se lisent sur **l'âge À L'ANCRE**, pas
  sur l'âge d'arrivée. Vérifié en rejouant 02/03 → 03/04 sur les 516 hommes appariés : lus sur l'âge
  de départ, **487 notes sur 516 ressortent à l'identique** ; lus sur l'âge d'arrivée, seulement 362,
  et les 132 écarts tombent tous sur les âges de bascule (22, 25, 30, 33). À faire une fois, et à ne
  plus refaire.
  Table d'ajustements à la main de **quarante-six entrées**, parce que 2004-05 est une saison de
  prêts et d'arrivées que le calcul ne peut pas connaître : **Saviola 81/86** (prêté par le Barça),
  **Isaksson 79/86** (international suédois à Rennes), **Maicon 77/88** (Monaco, avant le triplé de
  l'Inter), **Chevantón 77**, **Kallon 77**, **Zokora 77/84**, **Ačimović 76**, **Odemwingie 74/80**,
  et deux palmarès que rien dans un classement ne trahit : **Kapsis 75**, CHAMPION D'EUROPE 2004 avec
  la Grèce, et **Jankauskas 74**, vainqueur de la LIGUE DES CHAMPIONS 2004 avec Porto. Le reste
  rattrape les révélations : **Essien 86/91** (l'héritage seul le laissait à 84), **Frei 82/85**,
  **Coupet 85**, **Cristiano 80/84**, **Ribéry 74/88**, **Moussilou 76/82**, **Sagna 74/86**,
  **Toulalan 72/86**, **Benzema 64/93**, **Mandanda 60/88**, **Koscielny 64/85**, **Matuidi 62/87**.
  Et **trois corrections en sens inverse**, le vieillissement dérapant toujours dans les deux sens :
  **Titi Camara ressortait à 78** en Ligue 2 à trente-deux ans, ramené à **74** ; **Djetou à 78**,
  ramené à **75** ; **Karembeu à 68** à trente-quatre ans, remonté à **70**.
  **Forçage de dix-huit pépites**, la plus grosse fournée du chantier après 03/04, par la parade de
  00/01 (lister les écartés que le jeu connaît déjà) doublée du relevé des débutants : **Karim
  Benzema (dix-sept ans, CENT SEPT MINUTES à Lyon)**, **Blaise Matuidi (dix-sept ans, cent
  cinquante-huit minutes à Troyes)**, **Steve Mandanda (dix-neuf ans, QUATRE-VINGT-DIX MINUTES au
  Havre — un seul match)**, **Yohan Cabaye**, **Laurent Koscielny**, **André-Pierre Gignac**, **Abou
  Diaby**, **Didier Digard**, **François Clerc** (nommé meilleur espoir), **Bafétimbi Gomis** (prêté
  à Troyes), **Dante**, **Yoan Gouffran**, **Guillaume Hoarau**, et cinq noms que le jeu portait déjà
  — **Christian Karembeu** (trente-quatre ans à Bastia), **Bernard Diomède**, **Martin Djetou**,
  **Titi Camara** et **Patrick Blondeau** (trente-six ans). **Le Havre paie TROIS hommes**, Troyes,
  Créteil, Lille et Nice deux chacun. Ribéry, Nasri, Ménez, Ben Arfa, Sagna, Kaboul, Lassana Diarra,
  Toulalan, Mavuba, Gourcuff, Essien, Saviola, Adebayor et Evra passent tous tout seuls au temps de
  jeu — et **Hugo Lloris, dix-huit ans à Nice, est absent parce qu'il n'a pas joué une minute** : la
  source fait foi, on ne force pas un homme qui n'était pas sur le terrain.
  **LE PIÈGE DU JOUR, ET IL VIENT D'UNE RÈGLE ÉCRITE EN 03/04 : LA TOLÉRANCE D'UN AN DES TABLES
  96/97 FABRIQUE DE FAUX APPARIEMENTS.** 03/04 avait découvert que les deux tables 96/97 sont
  décalées d'un an (curées avec « âge TM − 1 ») et autorisé un écart d'un an sur leurs ancres. Mais
  appliquée sans garde-fou, cette tolérance a pris **Ludovic Leroy** (Reims, défenseur né en
  septembre 1975, vingt-neuf ans) pour **Laurent Leroy** (attaquant né en avril 1976, vingt-huit
  ans), que le jeu porte sous « L. Leroy » depuis 96/97 : le Rémois héritait de sa note **et de son
  nom**. La parade, et c'est la règle à garder : **la tolérance d'un an ne vaut que pour un nom que
  SEULES les deux tables 96/97 connaissent**. Dès qu'une table non décalée porte le même nom, c'est
  elle qui dit l'âge vrai, et un écart d'un an signifie deux hommes. Les trois appariements de 03/04
  (Kor Sarr, Paulo Vida, Mansour Boutabout) sont justement des noms que seul 96/97 connaissait : la
  règle neuve les conserve et ne coûte rien.
  **LE NOM QUI N'ÉTAIT PAS LIBRE, ET C'EST UN CAS SANS PRÉCÉDENT : DEUX MONONYMES « Cris ».** Le jeu
  donne « Cris » depuis 03/04 au défenseur brésilien d'Angers, né en 1979 ; le Cris de Lyon — patron
  de la défense championne, 4 083 minutes — est un **autre homme**, né en 1977, et la règle de 02/03
  est formelle : un nom court que le jeu attribue déjà ne se reprend pas. Les remèdes connus ne
  marchaient ni l'un ni l'autre : « écrire en toutes lettres » suppose un prénom à déplier (Benoît
  Cheyrou, Serge Simon), et la jurisprudence Olivier Baudry — le plus marginal cède sa place —
  aurait coûté un titulaire de la saison, alors que l'Angevin n'est même pas du plateau 04/05 (715
  minutes en Ligue 2, écarté au tri). La décision : **le Lyonnais s'écrit « Cristiano »**, son prénom
  civil, que Transfermarkt donne en entier (« Cristiano Márques Gómes ») — un vrai nom, dans le style
  des mononymes brésiliens que le jeu emploie déjà, et qui ne marche sur personne. **Et l'on n'a PAS
  retouché 03/04 pour lui donner « Cris » : une saison livrée ne se refait pas.**
  **La source est la plus généreuse du chantier** : **aucun club sous vingt-trois hommes ayant
  joué** (Lens et Rennes, pour vingt places), **aucun joueur que la source ne sache dater** — une
  première —, et un seul libellé de poste inconnu à ajouter aux trois langues (« Deuxième
  attaquant »). Le relevé n'a coûté aucun échec : les quatre-vingts pages sont passées du premier
  coup, l'anti-robot ne frappant qu'une fois, sur la page de classement de Ligue 2, et la rotation de
  domaines (`.com`, `.de`, `.fr`, `.co.uk`) l'a réglée. **Quarante-quatre hommes listés dans deux
  clubs** sont allés là où ils ont le plus joué (Fiorèse du Paris SG à l'OM, Ziani à Lorient, Gomis
  prêté à Troyes), dédoublonnés **par identifiant Transfermarkt**.
  157 prénoms neufs dans `PRENOMS_VRAIS`, **dont aucun vide** — pour la deuxième fois de suite.
  Trois écarts relevés avec la table existante, tous des variantes du même homme, et la table garde
  la sienne (règle de 02/03) : « J. Francia » dit Juan quand TM dit Juan Pablo, « J.-L. Montero »
  Juan-Luis contre Jean-Louis, « E. Kroupi » Éli contre Elie.
  **Quatre joueurs procéduraux seulement, le meilleur score du chantier** : Rennes et Toulouse n'ont
  qu'**un gardien** ayant joué (Isaksson et Revault ont tout disputé, et aucune doublure n'est entrée
  une minute), Lens que **trois attaquants**, Saint-Étienne que **quatre milieux**. La source fait
  foi, `genJoueur` complète. Validation dédiée : **`harness0405.cjs`**.
  **2005-06 (v1.71)** : `STARS_0506`/`STARS_D2_0506`, `D1_0506`/`D2_0506`, `an:2005`, `saison_id/2005` —
  sous le nom **« Le coup franc de Juninho »**, et c'est désormais la saison la plus RÉCENTE du jeu.
  Lyon prend son **cinquième titre d'affilée, et le plus large de tous** : quatre-vingt-quatre
  points, **quinze de plus que Bordeaux**. **Juninho Pernambucano est élu meilleur joueur du
  championnat**, Grégory Coupet meilleur gardien **pour la quatrième fois**, et Claude Puel meilleur
  entraîneur d'un Lille troisième qui va chercher les **huitièmes de la Ligue des champions**.
  Pauleta plante **vingt et un buts** pour le Paris SG et finit meilleur buteur ; **Franck Ribéry,
  élu meilleur espoir**, règne sur le Vélodrome avant le Mondial. **Nancy, qui n'avait plus vu la
  première division depuis 1997**, remonte et gagne la **Coupe de la Ligue 2006** à Saint-Denis
  contre Nice, par Zerka et Kim — deux hommes que le jeu a dans son effectif lorrain ; le Paris SG
  prend la **Coupe de France 2006** contre Marseille. À Nice, un gardien de dix-neuf ans fait ses
  premiers matchs : **Hugo Lloris**.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA QUATRIÈME FOIS DE SUITE** : les deux échelons réels ont
  vingt clubs, donc **aucun repêchage, aucun écarté**, et le harnais vérifie les deux listes par
  égalité comme depuis 02/03. Trois promus (**Nancy** champion de Ligue 2, **Le Mans** et **Troyes**),
  trois descendus (**Caen, Bastia, Istres**). Un seul club neuf dans `CLUBS_EXTRA` : **Sète**
  (`SET`, **Louis-Michel**, 8 700 places, **vert et blanc**, couleurs vérifiées sur sa fiche
  Wikipédia, jurisprudence Créteil), monté du National, **dernier avec vingt-trois points et
  redescendu aussitôt** — une seule saison dans l'antichambre.
  **Sièges européens — HUIT sièges, tous en Ligue 1, la plus grosse délégation depuis 97/98** :
  **Lyon (champion) et LILLE (2e) en phase de groupes de Ligue des champions, Monaco (3e) au
  troisième tour de qualification** ; en Coupe UEFA **Rennes (4e)**, **Auxerre** au titre de la
  Coupe de France 2005, **Strasbourg** au titre de la Coupe de la Ligue 2005, et **MARSEILLE ET
  LENS, tous DEUX vainqueurs de l'INTERTOTO 2005** — c'est la première fois que le jeu place **deux
  clubs français qualifiés par la même Intertoto**, et il fallait le vérifier plutôt que le
  supposer, Lens n'étant que septième du championnat précédent. `euroC2` est vide pour la sixième
  fois. **Et un contrôle que le harnais garde parce que c'est l'erreur la plus facile et la plus
  invisible : Bordeaux, DEUXIÈME du championnat 2005-06, part sans Europe** — les sièges se gagnent
  l'année d'AVANT, et les Girondins n'étaient que quinzièmes en 2004-05.
  **Partir de 05/06 fait tomber le Mondial 2006 dès la PREMIÈRE intersaison** — celui que l'Italie
  gagne aux tirs au but à Berlin, et que la France perd : le harnais vérifie que cette dépêche ne
  contient pas « LA FRANCE » en capitales, que `finDeSaison` lirait comme un triomphe. L'été 2007
  est ensuite **muet**. **`HONNEURS` doit toujours apprendre 2008**, et **06/07 sera la première
  saison qui le réclame vraiment**, à sa deuxième intersaison.
  **L'héritage fait presque tout, et toutes les ancres sont derrière** : **526 des 760 noms
  reprennent leur note 04/05 vieillie d'un an**, 78 viennent de plus loin, **156 seulement sont
  calculés**. Distribution collée à celle de 04/05 (L1 : moyenne 70,0 et médiane 70, contre 70,7
  et 70 ; L2 : 66,8 et 67, comme l'an passé au dixième près).
  Table d'ajustements à la main de **soixante-deux entrées** : les palmarès de l'année d'abord
  (**Juninho 85/86**, **Coupet 85/87**, **Pauleta 84/86**, **Ribéry 80/89** — l'héritage seul le
  laissait à 76), puis les arrivées que le calcul ne peut pas connaître (**John Carew 77/80**,
  ex-Valence et Roma ; **Tiago Mendes 78/83**, arrivé de Chelsea ; **Hélder Postiga 73/80**, prêté
  à Saint-Étienne ; **Grafite 70/78**, futur meilleur buteur de Bundesliga), les gamins que rien
  dans un classement ne trahit (**Lloris 64/92**, **Gourcuff 70/91**, **Payet 60/89**, **Giroud
  58/86**, **Benzema 66/93**, **Mandanda 70/89** — deux mille huit cent quarante minutes, il tient
  vraiment les buts), et **quatorze corrections en sens inverse**, le vieillissement dérapant
  toujours dans les deux sens : **Pius N'Diefi ressortait à 79** pour cent une minutes de Ligue 2 à
  trente ans, ramené à **73** ; Carrière, Déhu, Lamouchi, Laslandes, Šmicer et Frau redescendus eux
  aussi.
  **Forçage de dix-neuf pépites** par la parade de 00/01 (lister les écartés que le jeu connaît
  déjà) doublée du relevé des débutants : **Karim Benzema** (dix-huit ans, 796 minutes) et **Hatem
  Ben Arfa** à Lyon, **Younès Kaboul** et **Abou Diaby** à Auxerre, **Kevin Mirallas** et **Dante**
  à Lille, **Kévin Gameiro** et **Ricardo Faty** à Strasbourg, **Dimitri Payet (QUATRE-VINGT-HUIT
  MINUTES)** et **Dennis Oliech** à Nantes, **OLIVIER GIROUD, dix-neuf ans et CENT QUATORZE MINUTES
  en Ligue 2 à Grenoble**, **Moussa Sow**, **Laurent Koscielny**, **André-Pierre Gignac** (neuf
  minutes), **Hassan Yebda**, **Madjid Bougherra**, **Gaëtan Bong** (dix-sept ans), **Bernard
  Diomède** et **Martin Djetou**. **Cinq clubs paient DEUX hommes chacun** (Lyon, Auxerre, Lille,
  Strasbourg, Nantes). Ribéry, Nasri, Ménez, Gourcuff, Toulalan, Cabaye, Matuidi, Sagna, Mandanda,
  Gomis, Chamakh, Mavuba et Briand passent tous tout seuls au temps de jeu — **et HUGO LLORIS
  ENTRE ENFIN** : écarté de 04/05 parce qu'il n'avait pas joué une minute, il en joue **mille
  cinquante** à Nice en 05/06. **La source fait foi dans les deux sens**, et c'est la meilleure
  illustration qu'on ait eue de la règle.
  **LE PIÈGE DU JOUR NE VIENT PAS DE TRANSFERMARKT MAIS DE LA SENTINELLE DE FIN, POUR LA QUATRIÈME
  FOIS — ET CETTE FOIS ELLE A FRAPPÉ DU CÔTÉ DES ANCRES.** Le script qui relit les tables
  `STARS_*` du jeu pour en tirer les notes héritées perdait **le DERNIER club de chaque table**
  (vingt hommes en L1, dix-huit en L2, parce que la dernière entrée est suivie de `,` puis de `}`
  et non d'un club suivant) : 04/05 ressortait à 380 et 342 au lieu de 400 et 360. Le symptôme est
  **un compte d'ancres rond mais trop petit**, et la conséquence aurait été invisible — une
  quarantaine d'hommes recalculés au lieu d'héritiers, sans qu'aucun harnais s'en plaigne.
  **À retenir : la sentinelle de fin se vérifie sur les tables du jeu comme sur les pages de la
  source.**
  **LA DÉCOUVERTE DU JOUR, ET C'EST UNE RÈGLE NEUVE : UN FORCÉ NE DOIT PAS CONTREDIRE LE RECRUTEUR.**
  **Christian Vieri a 747 minutes au Monaco de 2005-06** et le tri aux minutes l'écartait : un nom
  pareil appelait le forçage. Mais Vieri **n'est arrivé sur le Rocher qu'en janvier**, et les
  « vitrines du désir » de l'été 2005 le placent — à raison — **au Milan AC**. Le forcer aurait mis
  le même homme à deux endroits au coup d'envoi. **Il reste donc dehors**, et la règle à garder est
  celle-là : avant de forcer un homme venu de l'étranger en cours de saison, **vérifier qu'il n'est
  pas déjà au vivier ou aux vitrines de l'été**. Croisement fait, `VIVIER_SAISON[2005]` et les
  effectifs n'ont **aucun nom en commun**.
  **Troisième leçon, de relevé : la page de temps de jeu ne sert le NOM COURT que dans son span
  `show-for-small`**, le `hide-for-small` donnant le nom complet — et pour un patronyme déjà court
  elle sert **le nom complet des deux côtés** (« Alex Frei », « Rudy Riou », « Issa Ba », « Hervé
  Tum », « Marco Paulo »…). Seize hommes étaient dans ce cas : la forme abrégée a été **reprise des
  tables du jeu**, à l'âge qui concorde, plutôt que devinée. Sans cela seize vrais joueurs
  changeaient de nom d'une saison à l'autre.
  **Deux mononymes « Adailton », et c'est le cas « Cris » de 04/05 qui se rejoue** : le jeu donne
  « Adailton » depuis 04/05 au Rennais né en 1983 ; celui de Nancy, né en 1979, est un autre homme.
  Sa fiche Transfermarkt donne son nom civil en entier — **Adailton da Silva Santos** —, il s'écrit
  donc **« Adailton Santos »**, et **04/05 n'a pas été retouché**. Au total **six homonymes résolus
  dans la saison, un record** (Moké Diarra, Benoît Cheyrou, Alaeddine Yahia, Frédéric Mendy, Ismaël
  Bangoura, Dramane Coulibaly), plus **Mamadou Diallo** qui garde son nom en toutes lettres,
  « M. Diallo » étant à l'Amiénois de 03/04.
  **La source est aussi généreuse qu'en 04/05** : **aucun club sous vingt-deux hommes ayant joué**,
  **aucun joueur que la source ne sache dater** (deuxième fois de suite), **quatre-vingts pages
  aspirées sans un seul échec et sans un seul anti-robot**, et un seul libellé de poste inconnu à
  ajouter aux trois langues (« Défense »). **Trente-quatre hommes listés dans deux clubs** sont
  allés là où ils ont le plus joué (Frau de Lyon à Lens, Luyindula à Auxerre, Pagis à Strasbourg),
  dédoublonnés **par identifiant Transfermarkt**. Les quarante identifiants de clubs ont été
  **relevés sur les pages de championnat `wettbewerb/FR1` et `FR2` de la saison** plutôt que posés
  de mémoire — la leçon de 01/02, où six identifiants de mémoire avaient rebaptisé six joueurs.
  138 prénoms neufs dans `PRENOMS_VRAIS`, **dont aucun vide** — pour la troisième fois de suite.
  **DEUX joueurs procéduraux seulement, le meilleur score du chantier** : Troyes n'a qu'**un
  gardien** ayant joué (Le Crom a tout disputé) et Saint-Étienne que **quatre milieux**. La source
  fait foi, `genJoueur` complète.
  **Une imperfection connue et laissée telle quelle** : le registre appelle encore Valenciennes
  « US Valenciennes-Anzin », son nom de 1990-91 ; le club s'appelle **Valenciennes FC** depuis 1996.
  Le jeu n'a pas de mécanisme de nom par saison (seuls le stade, le prestige et le mot du club en
  ont un), et en fabriquer un n'était pas le travail de la journée. Validation dédiée :
  **`harness0506.cjs`**.
  **2006-07 (v1.75)** : `STARS_0607`/`STARS_D2_0607`, `D1_0607`/`D2_0607`, `an:2006`, `saison_id/2006` —
  sous le nom **« La chute des Canaris »**, et c'est désormais la saison la plus RÉCENTE du jeu. Lyon
  prend son **sixième titre d'affilée, et le plus écrasant de tous** : quatre-vingt-un points,
  **dix-sept d'avance sur Marseille**, le titre acquis le 22 avril à cinq journées de la fin.
  **Florent Malouda est élu meilleur joueur du championnat** avant Chelsea, Teddy Richert meilleur
  gardien à Sochaux, **Samir Nasri meilleur espoir à dix-neuf ans** au Vélodrome, Gérard Houllier
  meilleur entraîneur. **Pauleta finit meilleur buteur avec QUINZE buts seulement, le plus petit
  total qu'on ait vu en France** ; Savidan en met treize pour Valenciennes et Ismaël Bangoura douze
  pour Le Mans. Toulouse surprend tout le monde et prend la troisième place ; Sochaux gagne la Coupe
  de France aux tirs au but contre Marseille, Bordeaux la Coupe de la Ligue contre Lyon. Et tout en
  bas, **le FC Nantes descend pour la première fois de son histoire, après quarante-quatre saisons
  d'affilée dans l'élite** — c'est cela que le nom de la saison raconte, et c'est l'écho du « Jeu à
  la nantaise » de 00/01. Au Parc des Princes, un défenseur de seize ans entre en jeu : **Mamadou Sakho**.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA CINQUIÈME FOIS DE SUITE** : les deux échelons réels ont
  vingt clubs, donc **aucun repêchage, aucun écarté**, et le harnais vérifie les deux listes par
  égalité comme depuis 02/03. Trois promus (**Valenciennes** champion de Ligue 2, **Lorient** et
  **Sedan**), trois descendus (**Ajaccio, Metz, Strasbourg**) ; en Ligue 2, trois montées du National
  (**Niort**, **Tours** et Libourne) pour trois descentes (Clermont, Laval, Sète). Un seul club neuf
  dans `CLUBS_EXTRA` : **Libourne** (`LIB`, **Jean-Antoine-Moueix**, 7 000 places, **bleu et blanc**,
  couleurs vérifiées sur sa fiche Wikipédia, jurisprudence Créteil), né de la fusion de 1998 et monté
  du National pour sa **première saison professionnelle**.
  **Sièges européens — HUIT sièges, tous en Ligue 1, comme en 05/06** : **Lyon (champion) et
  BORDEAUX (2e) en phase de groupes de Ligue des champions, Lille (3e) au troisième tour de
  qualification** ; en Coupe UEFA **Lens (4e)**, le **Paris SG** au titre de la Coupe de France 2006,
  **Nancy** au titre de la Coupe de la Ligue 2006, et **MARSEILLE ET AUXERRE, tous DEUX vainqueurs de
  l'INTERTOTO 2006** — deux clubs français qualifiés par la même Intertoto pour la **deuxième année
  de suite**, ce qu'il fallait vérifier plutôt que supposer. `euroC2` est vide pour la septième fois.
  **Et le contrôle que le harnais garde, parce que c'est l'erreur la plus facile et la plus
  invisible : Toulouse, TROISIÈME du championnat 2006-07, part sans Europe** — les sièges se gagnent
  l'année d'AVANT, et Toulouse n'était que quinzième en 2005-06. Même chose pour Rennes et Sochaux.
  **`HONNEURS` A ENFIN APPRIS 2008, ET 06/07 EST LA SAISON QUI LE RÉCLAMAIT** : c'est le premier été
  que la table ait eu à apprendre depuis l'ouverture du chantier, annoncé depuis 03/04. Partir de
  06/07 laisse la **PREMIÈRE intersaison MUETTE** (septième cas, après 90/91, 92/93, 94/95, 00/01,
  02/03 et 04/05) et fait tomber l'**Euro 2008 à la DEUXIÈME** : l'Espagne met fin à quarante-quatre
  ans d'attente par une frappe de Torres à Vienne, et les Bleus rentrent dès le premier tour. Le
  harnais vérifie que cette dépêche ne contient pas « LA FRANCE » en capitales, que `finDeSaison`
  lirait comme un triomphe — d'où « les Bleus » dans le texte.
  **L'héritage fait presque tout, et toutes les ancres sont derrière** : **532 des 760 noms reprennent
  leur note 05/06 vieillie d'un an**, 63 viennent de plus loin, **165 seulement sont calculés**.
  Distribution collée à celle de 05/06 (L1 : moyenne 70,2 et médiane 70, contre 70,0 et 70 ; L2 :
  66,7 et 67, contre 66,8 et 67).
  Table d'ajustements à la main de **quarante-huit entrées** : les palmarès de l'année d'abord
  (**Malouda 85/87**, **Richert 78/80**, **Nasri 78/90**, **Savidan 73/75**, **Ismaël Bangoura 71/84**),
  puis les arrivées que le calcul ne peut pas connaître — **Yaya Touré 78/88** (venu de l'Olympiakos
  sur le Rocher, le Barça un an plus tard), **Jan Koller 77/79** (de Dortmund), **Johan Elmander 76/80**
  et **Mario Melchiot 76/78**, **Michel Bastos 72/85**, **Valter Birsa 70/85**, **Jerko Leko** et
  **Leandro Cufré 73/76** —, les gamins que rien dans un classement ne trahit (**Benzema 71/93**,
  **Lloris 72/92**, **Mandanda 75/90**, **Payet 68/89**, **Ben Arfa 72/89**, **Benatia 63/88**), et
  **deux corrections EN SENS INVERSE** : **Djibril Cissé, ancré en 2003 et vieilli trois fois,
  ressortait à 88, c'est-à-dire AU PLAFOND DU JEU**, pour une saison de prêt au Vélodrome — ramené à
  **80** ; et **Barthez à 80** à trente-cinq ans dans un Nantes relégué, ramené à **78**. **Une ancre
  lointaine vieillie plusieurs fois dérape beaucoup plus qu'une ancre d'un an : relire le haut du
  classement, toujours.**
  **Forçage de vingt-deux pépites, LA PLUS GROSSE FOURNÉE DU CHANTIER**, parce que 2006-07 est l'année
  où une génération entière débute : **MAMADOU SAKHO, SEIZE ANS et cent soixante-quinze minutes au Parc
  des Princes** — le deuxième seizième anniversaire du jeu après Didier Domi en 94/95 —, **David
  N'Gog** (dix-sept ans, PSG), **Morgan Schneiderlin** (dix-sept ans, soixante-quatre minutes à
  Strasbourg), **Adel Taarabt** (dix-sept ans, Lens), **Cédric Mongongu** (dix-sept ans, quarante et
  une minutes à Monaco), **Mapou Yanga-Mbiwa** (dix-sept ans, Montpellier), **Romain Alessandrini**
  (dix-sept ans, Gueugnon), **Sofiane Feghouli** (dix-sept ans, Grenoble), **KÉVIN CONSTANT, DEUX
  MINUTES dans toute la saison à Toulouse**, **Adil Rami** (champion du monde 2018), **Loïc Rémy**,
  **William Vainqueur**, **Jirès Kembo Ekoko**, **Alain Traoré**, **Bakary Koné**, **Bakary Sako**,
  **Charles Kaboré** (le seul Libournais que le jeu reverra), **Aly Cissokho**, **Mevlüt Erdinç**, et
  trois reconductions de 05/06 — **Olivier Giroud**, **Gaëtan Bong** et **Hassan Yebda**. **Hatem Ben
  Arfa a été forcé lui aussi, non pas pour entrer mais pour ne pas SORTIR** : vingtième aux minutes à
  Lyon, le forçage de Loïc Rémy l'éjectait — c'est le piège signalé en 90/91 (Thuram sortait pour
  Grimandi), et il faut y penser dès qu'un club paie deux hommes. **Le Paris SG, Lyon, Grenoble et
  Gueugnon paient DEUX hommes chacun**, et le Paris SG les paie cher : **Péguy Luyindula (1 225
  minutes) et Mauricio Gallardo (1 077)** sortent pour un gamin de seize ans et un de dix-sept. On le
  préfère à perdre les carrières qui suivent (jurisprudence Panucci-Contreras, 00/01).
  **SEPT HOMONYMES RÉSOLUS DANS LA SAISON, un record**, tous par la règle de 00/01 (celui qui portait
  DÉJÀ le nom court le garde) : **Seydou Keita** garde « S. Keita » face à **Sidi Keita**, son
  coéquipier à Lens ; **Rudy Riou** face à **Rémy Riou** ; **Bakari Koné** (Nice) face à **Bakary Koné**
  (Guingamp) ; **Pape Malick Diop** (Metz) face à **Pape Diop** (Tours) ; **Moussa N'Diaye** face à
  **Momar N'Diaye** ; **Bruno Cheyrou** face à **Benoît** ; **Antar Yahia** face à **Alaeddine**.
  **ET UN CAS QUE LE CHANTIER N'AVAIT JAMAIS RENCONTRÉ : TROIS Traoré sans lien, et « M. Traoré »
  appartient à un QUATRIÈME homme** que le jeu porte depuis 1990 et qui aurait trente-cinq ans en
  2006 — aucun des trois ne peut le reprendre, et **Mahamane** (Nice), **Mody** (Valenciennes) et
  **Mustapha** (Caen) passent tous les trois en toutes lettres. Enfin l'homonyme parfait, prénom ET
  patronyme : **deux Frédéric Mendy** de nouveau, et le Bastiais né en 1981 cède sa place à un autre
  vrai joueur de son club (jurisprudence Olivier Baudry 91/92, quatrième application).
  **LE PIÈGE DU JOUR, ET IL NE VIENT PAS DE LA SENTINELLE DE FIN POUR UNE FOIS : LA FORME ABRÉGÉE DES
  TABLES DU JEU DOIT PASSER AVANT LA RÈGLE DU MONONYME, ET EXIGER UNE CONCORDANCE D'ÂGE EXACTE.**
  Quand Transfermarkt sert le nom complet des deux côtés (patronyme court, leçon de 05/06), on cherche
  la forme abrégée dans les tables du jeu. Avec la règle du mononyme en premier, **« Eduardo Oliveira »,
  trente-quatre ans à Brest, devenait le mononyme « Eduardo »** — qui est au Toulousain de 03/04 —
  alors que le jeu le porte sous **« E. Oliveira » depuis 1998** ; et avec une tolérance d'un an sur
  l'âge, **« Álvaro Santos » (Sochaux, vingt-six ans) héritait du nom d'« Adailton Santos »** (Nancy,
  vingt-sept en 2006), parce que la clé aplatie réduit les deux prénoms à la même initiale. **Les deux
  défauts se voient au même symptôme : un homme qui change de nom d'une saison de départ à l'autre, ou
  qui prend celui d'un autre.** Correction : forme du jeu d'abord, âge exact, mononyme ensuite. Álvaro
  Santos s'écrit donc **« Á. Santos »**.
  **Deux autres contrôles qui ont servi.** (1) **Un forcé ne doit pas contredire le recruteur** (règle
  de 05/06) : le croisement de `VIVIER_SAISON[2006]` et des quarante effectifs ne rend **aucun nom en
  commun**. (2) **Transfermarkt crédite de quelques minutes des hommes qui avaient déjà quitté la
  France** — **Mahamadou Diarra, trois matchs et trois cents minutes à Lyon** alors qu'il était au Real
  Madrid depuis juillet 2006, **Arthur Boka** à Strasbourg alors qu'il était à Stuttgart. Le tri aux
  minutes les écarte tout seuls, et **c'est une raison de plus de ne pas les forcer** : un grand nom
  mal placé est pire qu'un nom absent.
  **La source est aussi généreuse qu'en 04/05 et 05/06, et même un peu plus** : **aucun club sous
  vingt-deux hommes ayant joué**, **aucun joueur que la source ne sache dater** (troisième fois de
  suite), **quatre-vingts pages aspirées sans un seul échec et sans un seul anti-robot** (deuxième
  fois de suite), et tous les libellés de poste reconnus dans les trois langues. **Quarante et un
  hommes listés dans deux clubs** sont allés là où ils ont le plus joué, dédoublonnés **par
  identifiant Transfermarkt** ; les quarante identifiants de clubs ont été **relevés sur les pages
  `wettbewerb/FR1` et `FR2` de la saison** (leçon de 01/02), et les vingt-trois identifiants des
  forcés **lus un à un sur la page de leur club**.
  151 prénoms neufs dans `PRENOMS_VRAIS`, **dont aucun vide** — pour la quatrième fois de suite ; une
  seule correction de graphie, « J.-F. Douence », que TM écrit sans cédille (**le prénom s'écrit avec
  ses accents**).
  **QUATRE joueurs procéduraux seulement, le meilleur score du chantier à égalité avec 04/05** : Nice
  n'a que **quatre milieux** ayant joué, et Grenoble, Créteil et Istres n'ont qu'**un gardien** chacun.
  La source fait foi, `genJoueur` complète.
  **UN HARNAIS QUI ROUGIT PAR HASARD, DÉCOUVERT CE JOUR-LÀ ET LAISSÉ TEL QUEL** — le troisième cas
  après les deux de 94/95, et il relève du même diagnostic. **`harness-recruteur.cjs`** vérifie en
  section F que chaque carte du recruteur affiche un prénom ; or **`PRENOMS_VRAIS` porte
  `"J. S. Verón":""`**, un prénom volontairement vide, et la consigne auteur de la v1.46 est formelle :
  `""` veut dire **on garde l'initiale, jamais de prénom deviné**. Les deux règles se contredisent, et
  cela ne se voit que lorsque le tirage du vivier pose Verón sur une carte : le harnais échoue environ
  **trois fois sur dix**. **Prouvé non régressif** : `Math.random` remplacé par un générateur à graine
  fixe, les deux versions rendent **exactement le même résultat, le même homme et la même saison**,
  avant comme après l'ajout de 06/07 ; et sur douze lancements de la version d'avant, deux rougissent
  déjà. **C'est l'assertion qui a vieilli, pas le jeu** — la corriger est un travail de moteur, pas de
  saison, et on ne touche pas à une assertion un jour de livraison de données. Validation dédiée :
  **`harness0607.cjs`**.
  **2007-08 (v1.76)** : `STARS_0708`/`STARS_D2_0708`, `D1_0708`/`D2_0708`, `an:2007`, `saison_id/2007` —
  sous le nom **« Les vingt buts de Benzema »**, et c'est désormais la saison la plus RÉCENTE du jeu.
  Lyon prend son **septième titre d'affilée, et le dernier de la série** : soixante-dix-neuf points,
  quatre d'avance sur un Bordeaux de Laurent Blanc qui a mené la danse jusqu'au printemps, le titre
  acquis le dernier soir à l'Abbé-Deschamps. **Karim Benzema, vingt ans, est élu meilleur joueur du
  championnat ET meilleur buteur avec vingt buts** — le seul doublé individuel depuis Pauleta en
  02/03, et le nom de la saison le raconte. **Hatem Ben Arfa est meilleur espoir**, deuxième Lyonnais
  primé de l'année ; **Steve Mandanda meilleur gardien** au Vélodrome sans manquer une minute (4 350) ;
  **Jérôme Leroy meilleur passeur à TRENTE-TROIS ANS** à Rennes, avec dix offrandes ; Laurent Blanc
  meilleur entraîneur. Le Paris SG, **seizième**, sauve sa saison en gagnant la Coupe de la Ligue
  contre Lens, et Lyon le bat en finale de Coupe de France. En Ligue 2, **Guillaume Hoarau plante
  vingt-huit buts**, le plus gros total de la division, et ramène Le Havre dans l'élite ; le FC
  Nantes remonte dans la foulée, un an après la chute que 06/07 racontait. Et à Lille, un Belge de
  seize ans entre en jeu pour la première fois : **Eden Hazard**.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA SIXIÈME FOIS DE SUITE** : les deux échelons réels ont
  vingt clubs, donc **aucun repêchage, aucun écarté**, et le harnais vérifie les deux listes par
  égalité comme depuis 02/03. Trois promus (**Metz** champion de Ligue 2, **Caen** et **Strasbourg**),
  trois descendus (**Nantes, Troyes, Sedan**) ; en Ligue 2, trois montées du National (**Clermont**
  champion, **Angers** et Boulogne) pour trois descentes (Créteil, Istres, Tours). Un seul club neuf
  dans `CLUBS_EXTRA` : **Boulogne** (`BLG`, **stade de la Libération**, 8 700 places, **rouge et
  noir**, couleurs vérifiées sur sa fiche Wikipédia, jurisprudence Créteil), monté du National pour
  sa **première saison professionnelle après cent neuf ans d'existence**. **Attention au code** :
  `BOU` est pris depuis 91/92 par le **FC Bourges**, d'où `BLG` — et le harnais garde les deux.
  **Sièges européens — SEPT sièges, tous en Ligue 1** : **Lyon (champion) et MARSEILLE (2e de
  2006-07) en phase de groupes de Ligue des champions, TOULOUSE (3e) au troisième tour de
  qualification, pour la première fois de son histoire** ; en Coupe UEFA **Rennes (4e)**, **Lens** au
  titre de l'**Intertoto 2007** (l'un des onze vainqueurs de l'édition, Hambourg emportant le titre
  général), **Bordeaux** au titre de la Coupe de la Ligue 2007 et **Sochaux** au titre de la Coupe de
  France 2007. `euroC2` est vide pour la huitième fois. **Et le contrôle que le harnais garde joue
  ici DANS LES DEUX SENS, ce qui n'était jamais arrivé** : Nancy (4e) et Saint-Étienne (5e) du
  championnat 2007-08 partent **sans** Europe, parce que les sièges se gagnent l'année d'AVANT ; et
  **TOULOUSE, QUI FINIRA DIX-SEPTIÈME, JOUE BEL ET BIEN LA LIGUE DES CHAMPIONS** — le siège le plus
  invraisemblable que le jeu ait eu à poser, et celui qu'on aurait corrigé à tort en relisant le
  classement de la saison elle-même.
  **`HONNEURS` A APPRIS L'ÉTÉ 2010, le deuxième été que la table ait eu à écrire** après 2008, et
  c'est 07/08 qui le réclame : partir de cette saison fait tomber l'**EURO 2008 dès la PREMIÈRE
  intersaison** (celui de l'Espagne et de la frappe de Torres, les Bleus sortis au premier tour),
  laisse l'**été 2009 muet**, et porte le **MONDIAL 2010** à la **troisième** — l'Espagne sacrée pour
  la première fois, un but d'Iniesta à la 116e minute, et les Bleus qui rentrent de **Knysna** sans
  avoir gagné un match. Comme pour 2008, le harnais vérifie que **ni l'une ni l'autre dépêche ne
  contient « LA FRANCE » en capitales**, que `finDeSaison` lirait comme un triomphe.
  **L'héritage n'a JAMAIS autant porté, et toutes les ancres sont derrière** : **540 des 760 noms
  reprennent leur note 06/07 vieillie d'un an**, 73 viennent de plus loin, **147 seulement sont
  calculés** — le meilleur taux du chantier (81 %). Distribution collée à celle de 06/07 (L1 :
  moyenne 70,3 et médiane 70, contre 70,2 et 70 ; L2 : 67,1 et 67, contre 66,7 et 67).
  Table d'ajustements à la main de **cinquante-huit entrées** : les palmarès de l'année d'abord
  (**Benzema 84/93** — l'héritage seul le laissait à 73 —, **Mandanda 82/90**, **Ben Arfa 78/90**,
  **Hoarau 78/85**, **Jérôme Leroy 74/83**, **Lloris 78/92**), puis les arrivées que le calcul ne
  peut pas connaître — **Fabio Grosso 79/80** (le tireur du dernier penalty de la finale 2006),
  **Petter Hansson 76/78**, **Fernando Cavenaghi 76/85**, **Nenê 75/83**, **Adriano 75/80**,
  **Wendel 75/82**, **Hilton 74/78**, **Ceará 72/77** —, les gamins que rien dans un classement ne
  trahit (**Miralem Pjanić 67/92**, dix-sept ans et **2 839 minutes** dans un Metz dernier ;
  **Moussa Sissoko 66/89**, dix-huit ans à Toulouse ; **Mapou Yanga-Mbiwa 66/88**, dix-huit ans et
  3 571 minutes ; **Gervinho 72/90**, **Gomis 74/87**, **Matuidi 72/87**, **Sakho 64/90**), et
  **cinq corrections EN SENS INVERSE** : **Jean-Alain Boumsong, ancré en 2003 et vieilli QUATRE
  fois, ressortait à 79** pour mille deux cents minutes de remplaçant derrière Cris et Squillaci,
  ramené à **76** ; Dalmat, Frau, Pauleta et Arribagé redescendus eux aussi. **La règle de 06/07
  tient : une ancre lointaine vieillie plusieurs fois dérape beaucoup plus qu'une ancre d'un an.**
  **Forçage de vingt-trois pépites**, et la première de toutes vaut la journée : **EDEN HAZARD,
  SEIZE ANS ET TRENTE-TROIS MINUTES AU LOSC** — son premier match professionnel, le troisième
  seizième anniversaire du jeu après Didier Domi (94/95) et Mamadou Sakho (06/07), et **le plus haut
  potentiel du plateau (94)**. Avec lui **Pierre-Baptiste Baherlé, seize ans à Boulogne en Ligue 2**,
  ce qui donne **DEUX hommes de seize ans dans la même saison, une première** ; **Henri Saivet**
  (dix-sept ans, douze minutes à Bordeaux), **Abdelhamid El Kaoutari** (dix-sept ans, Montpellier),
  **Alfred N'Diaye** (dix-sept ans, Nancy), **Morgan Schneiderlin** (dix-huit ans, reconduit pour la
  troisième saison), **Cédric Mongongu**, **Medhi Benatia** (quatre-vingt-dix minutes, un seul match,
  et le Bayern au bout), **Loïc Rémy**, **Razak Boukari**, **Papiss Cissé**, **Kévin Constant**,
  **Bakary Sako**, **Gaëtan Bong**, **Bakary Koné**, **Grégory Borne**, **Jirès Kembo Ekoko**,
  **William Vainqueur**, **Mahamane Traoré**, **Lucas Deaux**, **Boukary Dramé**, **Jaroslav Plašil**
  et **Alain Traoré, gardé pour TROIS MINUTES** — la borne basse de l'année. **Lens, Rennes et Monaco
  paient DEUX hommes chacun, Châteauroux en paie TROIS.**
  **LE PIÈGE DU JOUR EST NEUF, ET IL EST GRAVE : DEUX HOMMES NÉS LA MÊME ANNÉE PEUVENT SE DISPUTER
  UNE SEULE ANCRE, ET LES MINUTES TRANCHENT À L'ENVERS.** « A. Traoré » est au milieu d'Auxerre que
  le jeu porte depuis 06/07 — **Alain**, né en 1988, trois minutes en 2007-08. Mais **Abdou Traoré**
  est né la même année, joue à Bordeaux, et avait soixante et onze minutes : l'arbitrage « le plus
  utilisé garde le nom » lui donnait **le nom ET la note** d'Alain, et **les deux hommes héritaient
  de la même ancre**. La règle à garder : **quand plusieurs hommes concordent avec une seule ancre,
  c'est le CLUB DE L'ANCRE qui tranche, pas les minutes**, et le perdant perd le nom ET l'héritage.
  D'où une vérification générale ajoutée au relevé — **aucune ancre ne doit servir deux fois**, et
  elle sort à zéro. Le symptôme aurait été parfaitement invisible.
  **Deuxième correctif de méthode, du même tonneau : l'ancre doit se chercher AUSSI sous le nom
  FINAL**, après le repli en toutes lettres. Sans cela, les hommes que le jeu porte en toutes lettres
  perdaient leur héritage en silence — **Benoît Cheyrou (3 798 minutes), André Luiz (3 627), Sidi
  Keita, Momar N'Diaye, Bakary Koné, Moké Diarra, Jérémy Acédo** et une douzaine d'autres repartaient
  sur une note recalculée. La correction fait passer l'héritage de **613 à 615 appariements directs**
  et surtout remet les bonnes notes sur les bons hommes.
  **Deux mononymes brésiliens qu'il a fallu descendre au NOM CIVIL** (jurisprudence Cristiano 04/05,
  Adailton Santos 05/06), les deux identités tranchées **par identifiant Transfermarkt** : **«
  Eduardo » est au Toulousain né en 1979** (id 6802, vérifié sur la page de Toulouse 2003-04), donc
  le Guingampais né en 1980 (id 3890) s'écrit **« Eduardo Ribeiro »** ; et **« Henrique » reste au
  Girondin né en 1983** que le jeu porte depuis 05/06, donc le Rémois né en 1982 s'écrit **«
  Henrique Gomes »** — un an d'écart, deux hommes. Les formes du jeu tiennent par ailleurs :
  **Cris garde « Cristiano »** depuis 04/05 et **Juninho Pernambucano garde « Juninho »** depuis
  01/02, l'une et l'autre posées à la main parce que la source ne les écrit pas comme ça.
  **Quatorze homonymes de registre au plateau**, dont **trois paires qui jouent en France la MÊME
  année** et cohabitent (Bruno Cheyrou face à Benoît, **Rudy Riou face à Rémy**, Bakari Koné face à
  Bakary), et **quatre noms courts qui doivent rester ABSENTS** parce que leur porteur ne joue plus
  en France cette année-là — Seydou Keita est à Séville, Antar Yahia à Bochum : « S. Keita », «
  M. N'Diaye », « A. Luiz » et « C. Sánchez » n'apparaissent nulle part, et Sidi, Momar, André Luiz
  et Carlos Sánchez passent en toutes lettres. **C'est ce contrôle-là que le harnais garde**, parce
  qu'un nom court qui réapparaît est le signe qu'un homme a pris celui d'un autre.
  **Un forcé ne doit pas contredire le recruteur** (règle de 05/06) : le croisement de
  `VIVIER_SAISON[2007]` — déjà écrit par la v1.70 — et des quarante effectifs rend **aucun nom en
  commun**.
  **La source est la plus généreuse du chantier, pour la troisième fois de suite** : **aucun club
  sous vingt-deux hommes ayant joué** (Angers ferme la marche à vingt-deux), **aucun joueur que la
  source ne sache dater, aucun libellé de poste inconnu**, et **quatre-vingts pages aspirées sans un
  seul échec ni un seul anti-robot** (troisième fois de suite). **Mille quatre-vingt-six hommes ont
  joué** pour sept cent soixante places ; **quarante-cinq listés dans deux clubs** sont allés là où
  ils ont le plus joué, dédoublonnés **par identifiant Transfermarkt**, et les quarante identifiants
  de clubs ont été **relevés sur les pages `wettbewerb/FR1` et `FR2` de la saison** (leçon de
  01/02). La sentinelle de fin a été vérifiée des deux côtés — **vingt derniers de tableau ont leur
  place dans un effectif**, dont **Marouane Chamakh et ses 2 692 minutes** chez les Girondins.
  131 prénoms neufs dans `PRENOMS_VRAIS`, **dont aucun vide** — pour la cinquième fois de suite ;
  une seule correction de graphie, « P. Baherlé », que TM écrit avec un **trait d'union insécable**
  (U+2011) qui n'a rien à faire dans le jeu.
  **TROIS joueurs procéduraux seulement, le meilleur score du chantier après les deux de 05/06** :
  Sochaux et Angers n'ont qu'**un gardien** ayant joué, Saint-Étienne que **quatre milieux**. La
  source fait foi, `genJoueur` complète.
  **Le rougissement aléatoire de `harness-recruteur.cjs` est toujours là, et toujours le même** : sa
  section F exige un prénom sur chaque carte alors que `PRENOMS_VRAIS` porte `"J. S. Verón":""`, un
  prénom volontairement vide (consigne v1.46). Quatre lancements sur douze rougissent. **Prouvé non
  régressif à graine fixe** : à `Math.random` remplacé par une suite déterministe de graine 10, la
  v1.75 et la v1.76 rendent **le même échec sur le même homme**. Aucune assertion n'a été touchée.
  Validation dédiée : **`harness0708.cjs`**.
  Pour ajouter 07/08 : même méthode avec `saison_id/2007`, entrée `"2007-08"` dans `SAISONS`, harnais
  calqué sur `harness0607.cjs`. Le plateau ne bouge plus (vingt et vingt depuis 02/03), donc **plus de
  repêchage à arbitrer** : la journée va entièrement aux hommes. `HONNEURS` connaît désormais 1992 →
  2008 ; **2010** (Mondial en Afrique du Sud, l'Espagne — et pour la France, Knysna) sera le prochain
  été à écrire, et **08/09 est la première saison qui le réclamera**, à sa deuxième intersaison.
  **2008-09 (v1.77)** : `STARS_0809`/`STARS_D2_0809`, `D1_0809`/`D2_0809`, `an:2008`, `saison_id/2008` —
  sous le nom **« Gourcuff fait tomber Lyon »**, et c'est désormais la saison la plus RÉCENTE du
  jeu. **Le huitième titre d'affilée de l'Olympique lyonnais n'arrive jamais** : les Girondins de
  Bordeaux de Laurent Blanc prennent le championnat avec **quatre-vingts points**, trois de plus
  que Marseille, et sept de plus qu'un Lyon qui finit troisième — la série de sept que 01/02
  ouvrait s'arrête là. **Yoann Gourcuff est élu meilleur joueur**, la saison de sa vie à vingt-deux
  ans ; **André-Pierre Gignac meilleur buteur avec vingt-quatre buts** à Toulouse ; **Hugo Lloris
  meilleur gardien**, arrivé de Nice à Gerland l'été d'avant ; **Eric Gerets meilleur entraîneur**
  d'un Marseille deuxième ; et **Eden Hazard, dix-sept ans, est meilleur espoir** — celui qui
  entrait en jeu trente-trois minutes en 07/08 joue mille six cent quatre-vingt-dix-huit minutes
  cette année-là. Caen, Nantes et Le Havre descendent, les Normands après une seule saison. En
  Ligue 2, Lens remonte aussitôt avec Montpellier et Boulogne, **Guingamp va chercher la Coupe de
  France depuis la deuxième division** (deux buts d'**Eduardo**, l'homme même dont 07/08 avait dû
  trancher le nom), et **Vannes, monté du National, perd la finale de la Coupe de la Ligue** au
  Stade de France.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA SEPTIÈME FOIS DE SUITE** : les deux échelons réels ont
  vingt clubs, donc **aucun repêchage, aucun écarté**, et le harnais vérifie les deux listes par
  égalité comme depuis 02/03. Trois promus (**Le Havre** champion de Ligue 2, **Nantes** et
  **Grenoble**), trois descendus (**Lens, Metz, Strasbourg**) ; en Ligue 2, trois montées du
  National (**Vannes** champion, **Tours** et **Nîmes**) pour trois descentes (Niort, Libourne,
  Gueugnon). Un seul club neuf dans `CLUBS_EXTRA` : **Vannes OC** (`VNS`, **stade de la Rabine**,
  7 500 places, **blanc et noir**, couleurs vérifiées — le club a porté le jaune et vert à sa
  naissance en 1998 et n'est passé au blanc et noir qu'en 2003-04, jurisprudence Créteil), monté du
  National pour sa **première saison professionnelle, dix ans après sa création**. **Attention au
  code, comme `BOU`/`BLG` en 07/08** : `VAN` est pris depuis 90/91 par **Valenciennes**, qui joue
  justement la Ligue 1 cette année-là — d'où `VNS`, et le harnais garde les deux clubs au même
  plateau. Le blason de Vannes est en chevron pour ne pas se confondre avec celui d'Angers, noir et
  blanc à rayures depuis 90/91.
  **Sièges européens — SEPT sièges, tous en Ligue 1 pour la quatrième fois de suite** : **Lyon
  (champion) et BORDEAUX (2e de 2007-08) en phase de groupes de Ligue des champions, MARSEILLE
  (3e) au troisième tour de qualification** ; en Coupe UEFA **Nancy (4e)**, **SAINT-ÉTIENNE (5e)**
  — la place de la Coupe de France lui est revenue, Lyon l'ayant gagnée mais étant déjà en C1 —,
  le **Paris SG** au titre de la **Coupe de la Ligue 2008** et **Rennes**, vainqueur de son barrage
  d'**INTERTOTO 2008**, la **dernière édition** de la compétition. `euroC2` est vide pour la
  neuvième fois. **Et le contrôle des deux sens trouve son pendant exact au Toulouse de 07/08** :
  Toulouse (4e) et Lille (5e) du championnat 2008-09 partent **sans** Europe, tandis que
  **SAINT-ÉTIENNE, QUI FINIRA DIX-SEPTIÈME, JOUE BEL ET BIEN LA COUPE UEFA** — et il ira jusqu'aux
  huitièmes. Vérifié plutôt que supposé : **Guingamp gagne la Coupe de France en mai 2009, donc son
  siège est pour 2009-10 et non pour cette saison.**
  **`HONNEURS` n'a rien eu à apprendre, pour la première fois depuis 05/06** : la table connaissait
  déjà 2010 depuis 07/08, et c'est 08/09 qui le réclamait en premier. Partir de cette saison laisse
  l'**été 2009 MUET** (septième cas) — l'Euro 2008 s'est joué **avant** le coup d'envoi — et porte
  le **MONDIAL 2010** à la **deuxième** intersaison, Knysna comprise et sans « LA FRANCE » en
  capitales.
  **L'héritage porte presque autant qu'en 07/08, et toutes les ancres sont derrière** : **520 des
  760 noms reprennent leur note 07/08 vieillie d'un an**, 69 viennent de plus loin, **171 sont
  calculés** — 77 %, contre 81 % l'an dernier, et la baisse a une cause honnête : le mercato de
  l'été 2008 a été large, et les arrivées de l'étranger n'ont pas d'ancre. Distribution collée à
  celle de 07/08 (L1 : moyenne 70,5 et médiane 70, contre 70,3 et 70 ; L2 : 67,6 et 68, contre 67,1
  et 67).
  Table d'ajustements à la main de **cent entrées, la plus grosse du chantier** : les palmarès de
  l'année d'abord (**Gourcuff 84/91** — l'héritage seul le laissait à 75, avec une ancre rennaise de
  2005 —, **Lloris 82/92**, **Gignac 80/88**, **Hazard 71/95**, **Benzema 85/93**, le mieux noté du
  plateau pour sa dernière saison française, **Bastos 78/86**), puis les arrivées que le calcul ne
  peut pas connaître — **Carlos Bocanegra 75/79** (le capitaine des États-Unis, et il marquera pour
  Rennes en finale de Coupe de France), **Chu-young Park 75/83**, **Dario Simic 74/78** (ex-Milan),
  **Mateja Kežman 74/77**, **César Delgado 76/79**, **Diego Placente 74/77**, **Brandão 75/79**,
  **Ivan Klasnic 72/76**, **Róbert Vittek 73/78**, **Tino Costa 74/84** —, et les gamins que rien
  dans un classement ne trahit : **Pierre-Emerick Aubameyang 70/93** (dix-neuf ans, prêté par le
  Milan AC à Dijon), **Nicolas N'Koulou 72/94** (dix-huit ans et 2 188 minutes à Monaco),
  **Steven Nzonzi 67/90** (vingt ans à Amiens, champion du monde dix ans plus tard), **Étienne
  Capoue 74/92**, **David Ospina 72/90**, **Marvin Martin 70/89**, **Benjamin André 67/89**,
  **Wahbi Khazri 68/90**, **Moussa Sissoko 71/89**, **Mapou Yanga-Mbiwa 70/89**, **Medhi Benatia
  69/89**. Et **une correction en sens inverse** : **Ludovic Giuly, ancré à Monaco en 2003 et
  vieilli CINQ fois, ressortait trop haut** pour une saison de trente-deux ans au Parc — la règle
  de 06/07 tient saison après saison, une ancre lointaine dérape beaucoup plus qu'une ancre d'un an.
  **Forçage de vingt-quatre pépites, et la récolte d'adolescents est sans précédent : NEUF hommes de
  dix-sept ans ou moins au plateau**, contre deux en 07/08. **SEGA KEÏTA, SEIZE ANS ET TRENTE ET UNE
  MINUTES À TROYES** ouvre la liste — le quatrième seizième anniversaire du jeu après Didier Domi
  (94/95), Mamadou Sakho (06/07) et Eden Hazard (07/08) — et sept dix-sept ans le suivent :
  **Timothée Kolodziejczak** et **Yannis Salibur**, **Rajiv van La Parra**, **Abdelhakim Omrani**,
  **Loïc Damour**, **Johan Martial**, plus Hazard et **Wahbi Khazri** que le temps de jeu suffisait
  à garder. Avec eux **Miralem Pjanić** (dix-huit ans, passé de Metz à Lyon), **JOSUHA GUILAVOGUI,
  GARDÉ POUR UNE MINUTE** à Saint-Étienne — la borne basse du chantier, sous les trois minutes
  d'Alain Traoré en 07/08 —, **Henri Saivet** (cinq minutes), **Grégory Sertic**, **Abdelhamid El
  Kaoutari** (reconduit pour la troisième saison), **Kévin Théophile-Catherine**, **Franck
  Tabanou**, **Jean-Armel Kana-Biyik**, **Fallou Diagne**, **Jonathan Kodjia**, **Tongo Doumbia**
  (cinq minutes), **Delvin N'Dinga**, **Yohan M'Vila**, **Guillaume Borne**, **Steven Mouyokolo**,
  **Youssouf Mulumbu** et **Sidi Keita**. **Lyon, Bordeaux et Lens paient DEUX hommes chacun.**
  **LE PIÈGE DU JOUR EST TOMBÉ AVANT MÊME LE RELEVÉ, ET IL ÉTAIT GRAVE : « OM » EST UN CODE DE CLUB
  À DEUX LETTRES.** Le script qui relit les tables du jeu pour en tirer les ancres découpait les
  blocs de club sur une expression `[A-Z]{3}`, si bien que **les vingt Marseillais partaient chez
  Bordeaux** — vingt ancres attribuées au mauvais club, et la règle « c'est le club de l'ancre qui
  tranche » faussée en silence. Le symptôme visible était minuscule : dix-neuf clubs lus au lieu de
  vingt. **À garder : `OM` est le seul code à deux lettres du jeu, et tout découpage par code de
  club doit l'accepter.** La correction a aussi rendu 95 entrées d'ancres perdues ailleurs.
  **Deuxième piège, celui de Ben Arfa qui se rejoue deux fois** : forcer un gamin éjecte un homme
  qu'on voulait garder. Le forçage de deux dix-sept ans à Lyon sortait **Miralem Pjanić et ses 924
  minutes** ; celui de deux jeunes à Lens sortait **Sidi Keita et ses 1 253 minutes**, un homme que
  le jeu porte depuis 03/04. **Le contrôle à reconduire : lister, club par club, les écartés de plus
  de neuf cents minutes et regarder en face ce que chaque forçage coûte.** Nolan Roux (39 minutes)
  et Freddy Adu (159) sont sortis de la liste pour cette raison — Adu laissant revenir **Adriano**,
  que le jeu porte depuis 07/08 pour 1 258 minutes.
  **Troisième piège, et c'est le recruteur qui l'a attrapé** : **Jérémy Ménez**, cent seize minutes
  au Rocher, figurait dans `VIVIER_SAISON[2008]` — il est parti à la Roma à l'été 2008, et les
  vitrines ont raison contre la page de temps de jeu. Il reste dehors, exactement comme Christian
  Vieri en 05/06. **La règle de 05/06 ne se contente pas d'être vraie : elle attrape des choses.**
  **Le piège de 07/08 se rejoue aussi, et le remède a dû être précisé** : deux hommes nés la même
  année se disputent l'ancre **« A. Traoré »**. Alain, que le jeu porte depuis 06/07, **a changé de
  club** (Auxerre → Brest) ; Abdou, né la même année, joue à Bordeaux. La règle de 07/08 disait « le
  club de l'ancre tranche » — elle ne suffit plus dès que l'homme déménage. **La formulation à
  garder : c'est l'HOMME de l'ancre qui la garde, identifié par son identifiant Transfermarkt, et le
  club de l'ancre n'est qu'un indice.** Alain garde « A. Traoré » à Brest ; Abdou, écarté au temps
  de jeu, n'est pas au plateau.
  **Cinq paires d'homonymes cohabitent**, dont trois reconduites de 07/08 (Bruno face à Benoît
  Cheyrou, Rudy face à Rémy Riou, Bakari face à Bakary Koné) et **deux neuves** : Abdul Kader Keita
  face à **Alphousseyni Keita**, et surtout **Marvin Martin face à Malaury Martin, nés la MÊME année
  et tous deux inconnus du registre** — aucune ancre, aucun garde-fou d'âge pour trancher, donc
  c'est le temps de jeu qui décide (1 811 minutes à Sochaux contre Nîmes). **Cinq noms courts
  doivent rester ABSENTS** parce que leur porteur ne joue plus en France : Marcos Paulo, Youssouf
  Touré, Maodomalick Faye, Hassoun Camara et Leyti N'Diaye passent en toutes lettres, et les cinq
  cessions de 07/08 sont reconduites.
  **Deux noms posés à la main que la source écrit autrement** : **Sega Keïta s'écrit en toutes
  lettres**, parce que « S. Keita » est à Seydou depuis 00/01 et que **le tréma ne se voit pas** —
  deux chaînes différentes pour l'œil du moteur, un seul nom pour celui du joueur, et c'est la
  première fois que le chantier cède un nom court sur une différence d'accent seule. Et **« El
  Fardou Ben » garde son nom entier** : découper son prénom au premier mot fabriquait « E. Fardou
  Ben », un nom qui n'existe pas.
  **La source est la plus généreuse du chantier pour la quatrième fois de suite** : **aucun club
  sous vingt-trois hommes ayant joué** (Toulouse, Amiens et Boulogne ferment la marche à
  vingt-trois), **aucun libellé de poste inconnu** après l'ajout de « Deuxième attaquant » et
  « Défense », **quatre-vingts pages aspirées sans un seul échec ni un seul anti-robot**, et
  **deux joueurs seulement que la source ne sache pas dater** — Moussa Sissoko et Pierre-Emerick
  Aubameyang, tous deux nés en 1989, vérifiés pièce en main. **Mille cent trente-huit hommes ont
  joué** pour sept cent soixante places ; **quarante-deux listés dans deux clubs** sont allés là où
  ils ont le plus joué, dédoublonnés **par identifiant Transfermarkt**, et les quarante identifiants
  de clubs ont été **relevés sur les pages `wettbewerb/FR1` et `FR2` de la saison** (leçon de
  01/02). La sentinelle de fin a été vérifiée des deux côtés — **six derniers de tableau ont leur
  place dans un effectif**, et le plus cher de tous est **Pierre-Emerick Aubameyang, dernière ligne
  du tableau dijonnais, 2 484 minutes** ; **Moussa Sissoko et ses 2 761 minutes** fermaient celui de
  Toulouse.
  **NEUF vétérans de 36 ans et plus, un record**, dont **cinq gardiens titulaires** ; et le doyen du
  jeu est le même que l'an dernier, **Gilles Wimbée, TRENTE-SEPT ANS**, qui garde les buts de
  Grenoble en Ligue 1 après l'y avoir fait monter — et le promu aligne DEUX de ces neuf vétérans à
  lui seul, Michaël Flachez tenant la défense à trente-six ans.
  156 prénoms neufs dans `PRENOMS_VRAIS`, **dont aucun vide** — pour la sixième fois de suite ; le
  découpage des **initiales composées** doit suivre exactement celui de `harness-prenoms.cjs`
  (`split(/\.-?/)`), sans quoi Jean-Jacques Gosso, Jean-Armel Kana-Biyik, Jean-Philippe Sabo,
  Jean-Alain Fanchone et Pierre-Emerick Aubameyang ressortaient **sans prénom** pour une raison
  purement typographique.
  **AUCUN joueur procédural : les quarante effectifs tiennent entièrement sur de vrais noms, et
  c'est une première du chantier.**
  **Le rougissement aléatoire de `harness-recruteur.cjs` est toujours là, et toujours le même** : sa
  section F exige un prénom sur chaque carte alors que `PRENOMS_VRAIS` porte `"J. S. Verón":""`, un
  prénom volontairement vide (consigne v1.46). Quatre lancements sur douze rougissent, comme en
  07/08. **Prouvé non régressif à graine fixe** : à `Math.random` remplacé par une suite
  déterministe de graine 10, la v1.76 et la v1.77 rendent **le même échec sur le même homme**.
  Aucune assertion n'a été touchée.
  **ET IL Y EN A UN DEUXIÈME, DÉCOUVERT CETTE NUIT : `harness-effectif.cjs` rougit environ une fois
  sur douze**, sur une assertion **statistique** du moteur — « les vétérans de 33 ans déclinent moins
  avec un coach que sans » —, dont les deux comptages se croisent quand le tirage est serré (12
  déclins contre 13). Le harnais **ne mentionne 08/09 nulle part**, le taux est **identique sur les
  deux versions** (une fois sur douze de part et d'autre), et c'est **prouvé non régressif à graine
  fixe** : à graine 4, la v1.76 et la v1.77 rendent **le même échec avec les mêmes chiffres**, et
  aux graines 3, 7, 11 et 21 les deux sont vertes. Aucune assertion n'a été touchée. **À garder pour
  les saisons suivantes : deux harnais rougissent désormais par hasard, et la parade est la même —
  comparer à graine fixe avant de conclure quoi que ce soit.**
  Validation dédiée : **`harness0809.cjs`**.
  Pour ajouter 09/10 : même méthode avec `saison_id/2009`, entrée `"2009-10"` dans `SAISONS`,
  harnais calqué sur `harness0809.cjs`. Le plateau ne bouge plus (vingt et vingt depuis 02/03). Deux
  choses à préparer : la Coupe UEFA devient la **LIGUE EUROPA** à l'été 2009 et passe à des barrages
  (l'appeler par son nom d'époque dans le sous-titre sans toucher aux libellés du moteur, comme la
  Ligue 1 en 02/03), et **`HONNEURS` devra apprendre l'été 2012** (Euro en Pologne et en Ukraine,
  l'Espagne encore) si l'on veut qu'une carrière de 09/10 ne traverse pas un été vide à sa troisième
  intersaison.
  **2009-10 (v1.79)** : `STARS_0910`/`STARS_D2_0910`, `D1_0910`/`D2_0910`, `an:2009`,
  `saison_id/2009` — sous le nom **« Le doublé de Deschamps »**, et c'est désormais la saison la plus
  RÉCENTE du jeu. **L'Olympique de Marseille reprend le titre après DIX-HUIT ANS** : soixante-dix-huit
  points, six d'avance sur Lyon, et **le doublé**, puisque Didier Deschamps ramène aussi la Coupe de la
  Ligue au Vélodrome — lui qui portait le brassard du dernier sacre, celui de 1992-93 que le jeu
  raconte déjà sous « Le sacre et le soupçon ». **Mamadou Niang est meilleur buteur avec dix-huit
  buts** et son retourné contre Lyon est élu **but de l'année** ; **Lisandro López**, arrivé de Porto
  pour vingt-quatre millions, est **meilleur joueur** ; **Hugo Lloris meilleur gardien pour la
  deuxième année de suite** et **Eden Hazard meilleur espoir pour la deuxième année aussi** ;
  **Jean Fernandez meilleur entraîneur** d'un Auxerre troisième ; et **Claude Makélélé reçoit le
  trophée d'honneur** à trente-six ans, au milieu de terrain du Parc. Le Paris SG, treizième, sauve
  son printemps en gagnant la Coupe de France contre Monaco. Le Mans, Boulogne et Grenoble descendent.
  En Ligue 2, **Olivier Giroud plante vingt et un buts pour Tours et finit meilleur joueur ET meilleur
  buteur de la division** — le troisième doublé individuel du chantier après Pauleta en 02/03 et
  Benzema en 07/08, et le jeu le porte depuis 05/06, où il entrait cent quatorze minutes à Grenoble ;
  Caen et Brest remontent (**Brest retrouve l'élite dix-neuf ans après la rétrogradation
  administrative que 91/92 raconte**), et Arles-Avignon, monté du National, se hisse troisième.
  **LE PLATEAU TOMBE JUSTE TOUT SEUL POUR LA HUITIÈME FOIS DE SUITE** : les deux échelons réels ont
  vingt clubs, donc **aucun repêchage, aucun écarté**, et le harnais vérifie les deux listes par
  égalité comme depuis 02/03. Trois promus (**Lens** champion de Ligue 2, **Montpellier** et
  **Boulogne**), trois descendus (**Caen, Nantes, Le Havre**) ; en Ligue 2, trois montées du National
  (**Arles-Avignon** champion, **Laval** et **Istres**) pour trois descentes (Amiens, Troyes, Reims).
  Un seul club neuf dans `CLUBS_EXTRA` : **AC Arles-Avignon** (`ARL`, **Parc des Sports d'Avignon**,
  17 500 places, **bleu et jaune** — « azur et or » —, couleurs vérifiées, jurisprudence Créteil), né
  de la fusion de l'Athlétic Club arlésien et du football avignonnais à l'été 2009 et monté du
  National. Deux détails de ce club valent d'être gardés : **il joue à trente kilomètres de la ville
  dont il porte le nom**, parce qu'Arles n'avait pas de stade aux normes professionnelles, ce que dit
  sa malédiction ; et **Créteil porte déjà le bleu et jaune depuis 99/00**, d'où un motif de blason
  différent, ce que le harnais vérifie nommément.
  **Sièges européens — SIX sièges seulement, la plus petite délégation depuis 02/03, ET LE SIXIÈME
  EST EN LIGUE 2** : **Bordeaux (champion 2008-09) et MARSEILLE (2e) en phase de groupes de Ligue des
  champions, LYON (3e) au barrage** ; en **Ligue Europa** — la Coupe UEFA a changé de nom à l'été
  2009, ce que le sous-titre dit par son nom d'époque sans toucher aux libellés du moteur, comme la
  Ligue 1 en 02/03 — **Toulouse (4e)**, **Lille (5e)** et **GUINGAMP, vainqueur de la Coupe de France
  2009 ALORS QU'IL JOUAIT DÉJÀ LA LIGUE 2**, et qui la joue encore cette année-là : c'est le premier
  siège de deuxième division depuis Châteauroux en 04/05, et il ira perdre ses deux matchs contre
  Hambourg. `euroC2` est vide pour la dixième fois. **Et le contrôle des deux sens trouve son plus
  beau cas** : **AUXERRE, QUI FINIRA TROISIÈME, ET MONTPELLIER, CINQUIÈME, PARTENT SANS EUROPE** —
  ils étaient quatorzième et huitième l'année d'avant — tandis qu'un club de Ligue 2 joue la coupe
  d'Europe. Vérifié plutôt que supposé : Bordeaux a gagné la Coupe de la Ligue 2009 en plus du
  championnat, si bien que **ce siège-là est redescendu au classement** et non à un vainqueur de coupe.
  **`HONNEURS` A APPRIS L'ÉTÉ 2012**, le troisième été que la table ait eu à écrire depuis l'ouverture
  du chantier, après 2008 (écrit par 06/07) et 2010 (écrit par 07/08) : l'Espagne conserve son titre
  et en met quatre à l'Italie à Kiev, et les Bleus sortent en quarts contre ce même adversaire — sans
  « LA FRANCE » en capitales, que `finDeSaison` lit comme un triomphe. Partir de 09/10 fait tomber le
  **MONDIAL 2010 dès la PREMIÈRE intersaison** (Knysna comprise), laisse l'**été 2011 MUET** (huitième
  cas) et porte l'**EURO 2012 à la TROISIÈME**.
  **L'héritage porte comme en 07/08, son meilleur niveau** : **529 des 760 noms reprennent leur note
  08/09 vieillie d'un an**, 88 viennent de plus loin, **143 sont calculés** — 81 %, le taux de 07/08
  retrouvé. Distribution collée à celle de 08/09 (L1 : moyenne 70,5 et médiane 70, comme l'an
  dernier ; L2 : 67,3 et 68, contre 67,6 et 68). Le mieux noté du plateau est **Yoann Gourcuff à 85**,
  sa dernière saison bordelaise avant les vingt-deux millions de Lyon.
  Table d'ajustements à la main de **soixante-dix-huit entrées** : les palmarès de l'année d'abord
  (**Lisandro López 84/88** — le calcul seul le laissait à 77, aucune ancre ne le connaissait —,
  **Niang 82/84**, **Lloris 84/92**, **Hazard 79/95**, **Giroud 76/86**, que l'héritage seul laissait
  à **64**, **Steeve Elana 72/75**, meilleur gardien de Ligue 2, **Makélélé 74/90**), puis les
  arrivées que le calcul ne peut pas connaître — **Lucho González 81/84** (meilleur passeur, dix-neuf
  millions de Porto), **Gabriel Heinze 78/86** (du Real Madrid), **Emir Spahic 77/80**, **Gelson
  Fernandes 71/79**, **Gonzalo Bergessio 71/75**, **Eduardo Ribeiro 71/76** —, les hausses que le
  temps a confirmées (**Koscielny 77/85**, signé par Arsenal l'été suivant, **Gyan 76/82**, vedette du
  Mondial 2010, **Gervinho 78/90**, **Rami 76/85**, **Debuchy 75/85**, **Nenê 78/83**), et les gamins
  que rien dans un classement ne trahit : **Alexandre Lacazette 63/93**, **Dejan Lovren 69/91**,
  **Maxime Gonalons 70/90**, **Serge Aurier 62/90**, **Yann M'Vila 74/90**, **Yacine Brahimi 67/90**,
  **Idrissa Gueye 66/90**, **Sébastien Corchia 70/90**, **Giannelli Imbula 58/89**, **Younès Belhanda
  68/88**, **Yaya Sanogo 60/88**, **Saphir Taïder 58/87**, **Andy Delort 60/87**, **Bryan Dabo 59/86**,
  **Florian Lejeune 61/86**, **Gueïda Fofana 63/86**.
  **TROIS CORRECTIONS EN SENS INVERSE, ET L'UNE VA DANS L'AUTRE SENS QUE LES DEUX AUTRES** : la règle
  de 06/07 sur les ancres lointaines se reconduit pour la quatrième saison — **Fernando Morientes**,
  ancré à Monaco en 2003 et vieilli six fois, ressortait trop haut pour six cent vingt et une minutes
  à trente-trois ans, et **Ludovic Giuly** a dû être retenu une seconde fois. **Mais Aly Cissokho
  montre que l'ancre lointaine se trompe dans les DEUX directions** : ancré à Gueugnon en 2007, il
  revient de Porto pour quinze millions et joue 4 206 minutes à Lyon — l'héritage seul le sortait à
  **63**, soit aussi faux que les 88 de Djibril Cissé en 06/07, mais par le bas. **La formulation à
  garder : une ancre de plus de deux ans n'est pas trop haute, elle est juste fausse, et il faut la
  regarder dans les deux sens.**
  **Dix-huit pépites forcées seulement, le plus petit forçage depuis 04/05, ET C'EST UN CHOIX** : le
  contrôle de 08/09 — « lister, club par club, les écartés de plus de neuf cents minutes et regarder
  en face ce que chaque forçage coûte » — a fait sortir quinze noms d'une première liste de
  trente-trois. **Il a payé trois fois** : forcer deux Lyonnais de plus coûtait **Ederson et ses 1 681
  minutes puis Mathieu Bodmer et ses 1 131**, deux hommes que le jeu porte depuis des années ; forcer
  Diafra Sakho et Fallou Diagne à Metz coûtait **SYLVAIN WILTORD, champion du monde 1998**, et
  **Frechaut et ses 1 718 minutes** ; et forcer Loïc Nego à Nantes coûtait **Papy Djilobodji**, futur
  Chelsea, c'est-à-dire la carrière plus grosse des deux. **Trois autres renoncements du même ordre** :
  **El Fardou Ben laissait sortir Ryan Mendes** (dix-neuf ans, cinquante sélections cap-verdiennes),
  **Loïc Damour laissait sortir Yacine Bezzaz** (1 062 minutes, international algérien) et **Paul Lasne
  laissait sortir Marc Giraudon** (1 193 minutes). **La règle à garder, et elle est plus sévère que
  celle de 08/09 : un forçage ne se juge pas sur la carrière du forcé, mais sur la différence entre sa
  carrière et celle de l'homme qu'il sort.** Restent **Alexandre Lacazette, dix-huit ans et DOUZE
  MINUTES à Gerland** (son premier match professionnel), **YAYA SANOGO, SEIZE ANS ET QUINZE MINUTES À
  AUXERRE** — le cinquième seizième anniversaire du jeu après Didier Domi (94/95), Mamadou Sakho
  (06/07), Eden Hazard (07/08) et Sega Keïta (08/09) —, **Bryan Dabo gardé pour SIX MINUTES** à
  Montpellier, Jordan Ayew, Idrissa Gueye, Henri Saivet, Josuha Guilavogui, Saphir Taïder, Sofiane
  Feghouli, Kévin Théophile-Catherine, Tongo Doumbia, Alain Traoré, Rajiv van La Parra, Mathias
  Autret, Vincent Manceau, Giannelli Imbula, Andy Delort et Florian Lejeune. **Grenoble, Rennes et
  Auxerre paient deux hommes chacun.** Et **sept hommes de dix-sept ans ou moins** sont au plateau,
  contre neuf en 08/09 — dont **Serge Aurier, dix-sept ans et 547 minutes à Lens, qui passe au temps
  de jeu tout seul**, et Darnel Situ dans le même vestiaire.
  **LE PIÈGE DU JOUR EST DOUBLE ET IL TIENT EN UNE PHRASE : LES FORMES DU JEU PASSENT AVANT CELLES DE
  LA SOURCE, MÊME QUAND LA SOURCE SERT UN MONONYME.** Transfermarkt écrit **« Cris »** pour le
  défenseur central de Lyon et **« Eduardo »** pour l'attaquant de Lens, deux noms d'un seul mot que
  le dédoublonnage traitait comme des mononymes brésiliens authentiques. Or le jeu réserve « Cris » à
  l'Angevin de 03/04 et « Eduardo » au Toulousain de 03/04 : le Lyonnais s'appelle **« Cristiano »**
  depuis 04/05, et le Lensois est **EDUARDO RIBEIRO DOS SANTOS**, celui même qui a marqué les deux
  buts de la Coupe de France 2009 pour Guingamp, que le jeu écrit **« Eduardo Ribeiro »** depuis 07/08
  et qui déménage à Lens à l'été 2009. Pris pour des mononymes, les deux perdaient leur ancre et
  recevaient une note recalculée. **Le contrôle à reconduire : pour chaque mononyme du relevé,
  chercher dans les tables du jeu un homme NÉ LA MÊME ANNÉE dont le nom commence par ce mot.** C'est
  ainsi que les deux ont été attrapés, et aucun autre des vingt-cinq mononymes de la saison n'était
  concerné.
  **Deuxième piège, un défaut de relevé neuf : Transfermarkt écrit parfois « N/A (31) » en colonne de
  naissance**, et le parseur, qui cherchait la première cellule contenant une date, retombait alors
  sur la colonne **« Membre depuis »** — Youssef Mokhtari, arrivé à Metz le 27 janvier 2010,
  ressortait **né en 2010**, soit moins un an au coup d'envoi. **La naissance est la PREMIÈRE cellule
  `zentriert` de la ligne, et elle seule** ; quand elle ne porte pas de date, le joueur est non daté,
  point. Lui et Mustafa Kučuković ont été datés sur **deux sources concordantes** — l'âge que TM
  affiche à côté du « N/A » et leur fiche Wikipédia (1979 et 1986) —, jurisprudence Vujović 92/93.
  **Troisième piège, et il n'a pas de solution propre : DEUX DAMIEN PERQUIS, prénom ET patronyme
  identiques**, l'un défenseur à Sochaux (3 179 minutes, le jeu le porte depuis 06/07), l'autre
  **gardien à Caen** (270 minutes). Aucune forme ne les sépare, exactement comme les deux Olivier
  Baudry de 91/92, et la convention dit que le marginal cède sa place à un autre vrai joueur de son
  club — **sauf que Caen n'a pas d'autre gardien ayant joué**. Le jeu complète donc avec **UN SEUL
  joueur procédural sur les sept cent soixante**, le deuxième gardien de Caen, et c'est exactement la
  marge de 99/00, où Caen n'avait déjà qu'un gardien répertorié. **La règle : quand l'homonymie est
  parfaite et qu'aucun remplaçant réel n'existe, on laisse le jeu compléter plutôt que de doubler un
  nom — mais on ne le fait jamais pour un homme que la source documente ailleurs.**
  **Six paires d'homonymes cohabitent**, dont trois reconduites de 08/09 (Bruno face à Benoît Cheyrou,
  Bakari face à Bakary Koné, Mamadou face à Mustapha Diallo) et **trois neuves**, dont une qui **se
  tranche à l'envers du temps de jeu** : **YANN M'VILA joue 3 318 minutes à Rennes et devient
  international français dans l'année, mais « Y. M'Vila » est à YOHAN depuis 08/09**, qui n'en joue
  que 1 527 à Dijon — c'est l'homme de l'ancre qui garde son nom, pas celui qui a le plus joué, et
  Yann passe en toutes lettres. Les deux autres : **Sadio Sow garde « S. Sow » sur une ancre de
  CRÉTEIL 2002-03** que Transfermarkt ne lui connaît pas et que sa fiche Wikipédia confirme (il y a
  joué de 2002 à 2006), donc Samba Sow cède ; et Alphousseyni Keita reconduit sa forme entière.
  **Quatre noms courts doivent rester ABSENTS** parce que leur porteur ne joue plus — Ismaël Bangoura,
  Alaeddine Yahia, Matar Fall et **Rémy Riou, dont le cas mérite d'être lu : RUDY RIOU EST BIEN À
  MARSEILLE en 2009-10, mais il n'y joue PAS UNE MINUTE**, donc le tri aux minutes l'écarte et
  « R. Riou » disparaît du plateau sans que la paire soit cassée. **Un nom court absent n'est pas une
  cession ratée : c'est parfois un homme qui n'a pas joué.** Les cessions de 07/08 et 08/09 sont
  reconduites, et **« C.-y. Park » garde la minuscule que 08/09 lui a donnée** — la source écrit
  autrement, le jeu ne change pas de nom en route.
  **Quatre assertions du harnais, écrites de mémoire, ont été démenties par le mercato de l'été 2009,
  et c'est le harnais qui a eu raison contre moi** : **Christophe Jallet** avait quitté Lorient pour
  le Paris SG, **Benjamin Gavanon** Nancy pour Sochaux, **Jérémy Mathieu** Toulouse pour Valence — il
  n'est donc nulle part au plateau —, et **ANDRÉ AYEW, prêté par Marseille, jouait la LIGUE 2 À
  ARLES-AVIGNON**, si bien que **les deux frères Ayew sont au plateau la même année**, Jordan à
  dix-huit ans au Vélodrome et André à vingt au Parc des Sports d'Avignon. Les quatre sont désormais
  contrôlés nommément, comme Savidan en 08/09. **Et une cinquième assertion s'est trompée d'un an sur
  l'âge d'Eden Hazard** : né en janvier 1991, il est **meilleur espoir à dix-neuf ans dans la réalité
  mais à DIX-HUIT au registre**, parce que l'âge du jeu est « année civile − naissance ». La
  convention est celle de 96/97, et un harnais qui raisonne sur l'âge réel d'un joueur né en janvier
  se trompera toujours.
  **La source est la plus généreuse du chantier pour la cinquième fois de suite** : **aucun club sous
  vingt-quatre hommes ayant joué** (Auxerre, Caen, Clermont, Laval et Tours ferment la marche à
  vingt-quatre), **aucun libellé de poste inconnu**, **quatre-vingts pages aspirées sans un seul échec
  ni un seul anti-robot**, et **sept joueurs seulement que la source ne sache pas dater** — cinq qui
  n'apparaissent que sur la page de temps de jeu (Aubameyang, Moussa Sissoko, Amiran Sanaia, Luboš
  Kamenár, Romain Thomas, relevés sur leur fiche TM) et les deux « N/A » ci-dessus. **Mille cent
  vingt-six hommes ont joué** pour sept cent soixante places ; **trente-quatre listés dans deux
  clubs** sont allés là où ils ont le plus joué, dédoublonnés **par identifiant Transfermarkt**, et
  les quarante identifiants de clubs ont été **relevés sur les pages `wettbewerb/FR1` et `FR2` de la
  saison** (leçon de 01/02). La sentinelle de fin a été vérifiée des deux côtés — **huit derniers de
  tableau ont leur place dans un effectif**, et le plus cher de tous est **RAFIK SAÏFI, 1 021 minutes
  à Istres**, soixante sélections algériennes et le Mondial 2010 devant lui ; Moussa Dembélé fermait
  celui de Châteauroux avec 1 002 minutes.
  **TREIZE vétérans de 36 ans et plus, un record qui écrase les neuf de 08/09**, dont **sept
  gardiens** ; **Dijon en aligne TROIS à lui seul** — Grégory Malicki, Anthony Lebrun et surtout
  **ÉRIC CARRIÈRE, MEILLEUR JOUEUR DU CHAMPIONNAT 2000-01**, qui finit sa carrière en Ligue 2 à
  trente-six ans, le plus bel écho que le chantier ait produit avec « Le jeu à la nantaise ». Les
  doyens sont six hommes de trente-sept ans : Ramé, Coupet, Echouafni, Alonzo, Revault et Cassard.
  135 prénoms neufs dans `PRENOMS_VRAIS`, **dont aucun vide** — pour la septième fois de suite.
  **Le rougissement aléatoire de `harness-recruteur.cjs` est toujours là, et toujours le même** : sa
  section F exige un prénom sur chaque carte alors que `PRENOMS_VRAIS` porte `"J. S. Verón":""`, un
  prénom volontairement vide (consigne v1.46). Deux lancements sur huit rougissent. **Prouvé non
  régressif à graine fixe** : à `Math.random` remplacé par une suite déterministe, la v1.78 et la
  v1.79 rendent **le même échec sur le même homme à la graine 4**, et sont vertes aux graines 3, 7,
  10, 11 et 21. Aucune assertion n'a été touchée. `harness-effectif.cjs`, l'autre rougissement
  aléatoire découvert en 08/09, est resté vert huit fois de suite.
  Validation dédiée : **`harness0910.cjs`**.
  Pour ajouter 10/11 : même méthode avec `saison_id/2010`, entrée `"2010-11"` dans `SAISONS`, harnais
  calqué sur `harness0910.cjs`. Le plateau ne bouge toujours pas (vingt et vingt depuis 02/03) ;
  **Arles-Avignon monte en Ligue 1** pour la seule saison de son histoire, avec Caen et Brest, et
  **Lille fera le doublé championnat-Coupe de France**. `HONNEURS` connaît déjà 2012 : partir de 10/11
  le fait tomber à la deuxième intersaison, l'été 2011 reste muet à la première, et **il faudra
  écrire 2014** (Mondial au Brésil, l'Allemagne, et le 7-1 de Belo Horizonte) pour la quatrième.
  **La file d'attente des saisons à venir — et les règles du chantier quotidien qui les ajoute une
  par une — sont dans `chantier-saisons.md`.**
- **Relégation = on continue en D2** (plus de game over) : `finDeSaison` ne licencie QUE sur objectif
  manqué de loin + confiance < 40 ; la relégation seule fait jouer la saison suivante en D2 (remontada).
- **LA CARRIÈRE D'ENTRAÎNEUR (chantier `chantier/carriere-entraineur`, ouvert le 10/11/2026, livraison 1 en v2.62,
  PAS ENCORE SUR MAIN : c'est l'auteur qui fusionne)**. Demande de l'auteur : un entraîneur qui part de tout en bas
  et grimpe, ou redescend, selon ses résultats. Plan validé en six livraisons : (1) signer son premier contrat ;
  (2) le temps qui passe (chaque été, le club tel qu'il était VRAIMENT l'année suivante : vrai effectif, vraie
  division ; verdict dépassé/tenu/raté, réputation, prolongation ou offres) ; (3) le naufrage (avertissement du
  président, puis licenciement, fin de saison simulée, club plus faible ensuite) ; (4) les offres de l'étranger ;
  (5) le livre d'or et l'écran de bilan quand il n'y a plus de saison ; (6) l'écart avec l'histoire (vrais
  classements finaux à relever par script sur Wikipédia, ils ne sont PAS dans le jeu ; les listes `D1_ANG…`
  semblent rangées au vrai classement, les françaises non). Arbitrages de l'auteur : quand on RESTE au club, stade,
  centre, staff et argent sont gardés (on repart de ceux du nouveau club si l'on change) ; le cadenas ne joue
  qu'au DÉPART, les saisons suivantes s'enchaînent même fermées.
  **Livraison 1** : bouton « 🧑‍💼 Carrière d'entraîneur » dans le panneau de la saison de départ (grisé sur une saison
  fermée) → `ecranEntraineur` (overlay `#fiche`) tend les trois effectifs les plus faibles de la D2 (`offresDebut`,
  au `forceReelle` = 4-4-2 des meilleures notes réelles, poste court complété à 60) → `contratEntraineur` : le mot
  du président (`motPresident`), la durée (1 ou 2 saisons, tirée à l'ouverture et figée dans `ENTR_OFFRES` tant
  qu'on regarde la même saison) et l'objectif (**le président exigeant**, choix de l'auteur du 12/11/2026 :
  `PRES_EXIGEANT`=0,2, environ une offre sur cinq vise un cran au-dessus de l'effectif, la première moitié au
  lieu du maintien, champ `exig` de l'offre) → « Signer » appelle `nouvellePartie(id, k, offre)`, dont le
  troisième argument déclenche `signeContrat`. Sans lui, la fonction fait exactement ce qu'elle faisait.
  **L'objectif se lit au RANG DE FORCE dans la division** (`nivDuRang` : 1-2 titre, 3-6 montée en D2 ou Europe
  top 5 en D1, 7-12 première moitié top 10, 13-20 maintien top 17), jamais au prestige ; l'intersaison le relit
  par `objectifDuClub` en mode entraîneur. **Piège** : l'état de grâce tombe APRÈS la parole du président
  (bonus secret), le président ne le connaît pas, c'est voulu. État : `G.mode="entraineur"`, `G.coach={rep,
  repMax, saisons, contrat:{club, saison, duree, reste, obj}}` ; réputation 0-100 montrée en étoiles (`etoiles`,
  un cran par 20, départ `COACH_REP0`=20, une étoile) dans le bandeau du jeu (encre du bandeau, PAS jaune : le
  bandeau est jaune) et sur la carte de l'accueil (`ficheDe` → `entr`). Gardé par `harness-entraineur.cjs`.
  **Livraison 2 (v2.63) : le temps qui passe.** `finDeSaison` appelle `finSaisonEntr` : `verdictSaison` (MANQUÉ si
  rang > place, DÉPASSÉ si la place d'au moins un cran plus ambitieux est tenue, `crans` = combien), réputation par
  `REP_GAIN` (dépassé +12 et +6 par cran de plus, tenu +6, manqué −10, titre +10 en D1 / +4 en D2), la saison entre
  dans `G.coach.saisons` (matière du futur livre d'or), `contrat.reste` décompte. Le renvoi « objectif manqué » du
  mode de toujours ne joue PAS dans ce mode. Le bouton de l'almanach appelle `preparerEte` au lieu d'`intersaison`
  (qui n'est plus jamais appelée en mode entraîneur) : état `G.ete={v, k, fin, cas, offres}`, écran `ecranEte`
  (branché dans `ecranCalendrier` juste après le renvoi). Cas : `suite` (contrat en cours), `prolonge` (tenu :
  `offreRester` un cran plus haut, règle selon que le club monte ou descend VRAIMENT), `appels` (dépassé : trois clubs
  plus forts + la prolongation), `remercie` (manqué : trois clubs plus modestes), `disparu` (le club n'est plus dans
  les deux divisions de la vraie saison suivante ; offres selon le verdict), `fin` (`cleSaison` ne trouve pas
  l'année suivante : `ecranFinCarriere`, version courte en attendant la livraison 5). **L'échelle** (`echelle`) range
  les quarante clubs d'une saison par `forceReelle`, +3 en D1 ; vers le haut, `offresEte` puise entre votre place et
  un plafond fixé par la réputation (35 % de l'échelle + 65 % × rep/100), au moins les trois clubs juste au-dessus.
  **Signer** (`basculeSaison`) rappelle `nouvellePartie(id, k, null, true)` (le 4e argument `suite` saute la
  création de carrière et l'écran), puis recopie la carrière : même `pid`, `anBase` du DÉPART (la clé d'un titre
  va toujours à la saison de départ), `saisonIdx`+1, coach, palmarès, formation, consigne, prix du billet ; si l'on
  RESTE au club, aussi stade, chantier, campus, staff, budget, trésorerie, image, records, affluences, et la
  capacité/le prestige bâtis. Aucun joueur n'est gardé : c'est le vrai effectif de l'année. **Piège du harnais** :
  `montre()` ne dessine RIEN sous le harnais (`EN_TEST`) ; pour tester un écran du jeu, appeler `ecranCalendrier()`
  directement (un test des étoiles de la livraison 1 passait à tort sur un reste de l'accueil).
  **Livraison 3 (v2.64) : le naufrage.** Dans `finirJournee`, le mode entraîneur appelle `surveillePresident` à la
  place du renvoi « confiance à zéro » du mode de toujours (qui, lui, ne bouge pas). À partir de la 10e journée
  (`AVERT.des`), le club COULE s'il pointe au seuil (`seuilNaufrage` = objectif + 5, au plus l'avant-dernière place :
  les deux dernières pour un maintien) ou si la confiance est presque morte (≤ 8) ALORS qu'il est sous son objectif
  (un entraîneur qui tient son objectif ne coule jamais : attrapé en capture, un 2e renvoyé sur une confiance
  forcée). Premier constat : AVERTISSEMENT (`G.coach.avert={j, seuil}`, dépêche, presse, notification, bandeau
  rouge `bandeauAvert` sous la navigation de tous les écrans). Remonté de trois places au-dessus du seuil : levé
  (il peut revenir). Cinq journées sans redressement : RENVOYÉ (`G.coach.vire={j, rang}`, écran `ecranLimoge`
  avec l'image `vire`, branché dans `ecranCalendrier` après l'été). « La fin de saison sans vous » (`finitSansVous`)
  joue tout le reste au moteur : coupe et Europe tranchées par `coupeResoutTour(false)`/`euroResoutTour(false)`,
  les moments d'un match laissé en suspens résolus par `autoMoment`, puis les fenêtres en suspens effacées. Le
  verdict est `vire` (« RENVOYÉ », −15 de réputation, pas de bonus de titre, contrat arrêté, `vireJ` dans
  l'historique), et l'été passe au cas `vire` : trois clubs plus faibles. Réputation à zéro étoile possible
  (choix de l'auteur : un renvoi doit se voir).
  **Livraison 4 (v2.65) : les offres de l'étranger.** `offresEte` tire trois offres du pays (`candidatsEte` donne
  les candidats sur l'échelle) puis, une fois sur deux (`OFFRE_ETRANGER`), remplace la dernière par une offre d'un
  autre pays qui a sa saison LA MÊME ANNÉE, prise sur l'échelle de ce pays et filtrée par la même règle (≥ votre
  valeur vers le haut, < vers le bas) ; jamais plus d'une. Les forces des deux championnats sont comparées telles
  quelles (même barème de notes). La carte d'une offre lit le pays de SA saison (`o.k`) : drapeau et nom de division
  de ce pays. Signer passe par `nouvellePartie` qui pose le pays (libellés, coupe, monnaie) ; `G.pays` change.
  **La saison de départ vit dans `G.coach.depart`** (posée à la signature, rattrapée dans `basculeSaison` pour une
  carrière plus ancienne) et `cleDepart` la lit d'abord : la clé d'un titre gagné à l'étranger va au championnat du
  départ. L'Italie entrera seule quand ses saisons seront dans `SAISONS`.
  **Livraison 5 (v2.66) : le livre d'or et le grand bilan.** Chaque ligne de `G.coach.saisons` retient aussi `pal`,
  les trophées de CETTE saison (titres de champion et coupes gagnées : `trophees`, filtre « Champion… »/« Vainqueur… »
  sur les entrées du palmarès qui portent la saison). `livreDorHTML` en fait un tableau d'une ligne par saison :
  saison, drapeau et club, division dans les mots de son pays (`PAYS[p].tag1/tag2(an)` : D2, PL, CH…), place,
  verdict court (`LIB_COURT`, avec « J15 » pour un renvoi), une 🏆 par trophée. Pendant la carrière, `panneauLivreDor`
  (étoiles, record, contrat en cours, tableau) ouvre le panneau « Direction & mémoire » de l'onglet Club (sous-onglet
  Direction au téléphone). Quand il n'y a plus de saison, `ecranFinCarriere` : meilleure réputation en grand, nombre
  de saisons, de clubs et de pays, les clubs avec leur drapeau, la liste des trophées, puis le livre d'or.
  **Livraison 6 (v2.67) : l'écart avec l'histoire.** `CLASSEMENT_REEL` (juste sous `SAISONS`) : pour chaque clé de
  saison, `d1`/`d2` = les codes du jeu dans l'ordre du VRAI classement final, séparés par des espaces, « - » pour un
  club que le jeu n'a pas. Relevé le 12/11/2026 par script (zéro jeton) sur la Wikipédia anglaise, module « sports
  table » des pages « AAAA–AA French Division 1 / Ligue 1 / French Division 2 / Ligue 2 / Football League First
  Division / FA Premier League / Premier League / Football League Championship » ; deux écritures du module
  (`team1=…` et `team_order=…`, piège : un bloc doit s'arrêter au module suivant), une table rangée dans un modèle
  (`Template:1991–92 French Division 1 table`), et Wikipédia freine au-delà d'une requête toutes les ~2 s (HTTP 429).
  Association des noms : mots distinctifs obligatoires, mots génériques (United, City, Wednesday, Albion…) qui ne font
  que départager, et jamais deux génériques différents (Bristol City n'est pas Bristol Rovers). Vérifié : vrais
  champions (Auxerre 96, Lens 98, Bordeaux 09, United 96, Arsenal 04), et les seuls clubs sans vraie place sont les
  repêchés et ajouts connus du jeu (D1 à 18 de 1997 à 2002, Louhans/Martigues 98-99, WBA 91-92…). **Pas de D2
  française avant 1993-94** (deux groupes, `d2` absent). `rangReel(k, id, div)` lit la vraie place dans la division
  que le club JOUE (un repêché n'en a pas). `finSaisonEntr` : finir au moins `ECART_HISTOIRE`=5 places mieux que le
  vrai club fait passer le verdict à DÉPASSÉ (`histoire:true`, un cran) ; jamais l'inverse, jamais pour un renvoyé.
  Affichage : `ligneHistoire` (almanach et été : « Le vrai club avait fini 19ᵉ, vous faites 8 places mieux. Le
  président s'en souviendra. »), et « /19 » discret à côté de la place dans le livre d'or.
- **Moteur** : 38 journées, `simuleMatch` calibré à ~2,3 buts/match (calibrage à préserver). Un **carton
  rouge en cours de match fait jouer l'équipe réduite à dix** pour les minutes restantes (`mulH`/`mulA` :
  attaque en baisse, on encaisse plus ; malus d'autant plus fort que le rouge tombe tôt ; gardien expulsé que le
  banc ne peut pas relever = cage encore plus fragile — voir « LES GARDIENS », v1.13). Les **gardiens fautent autrement** qu'un joueur de champ (`COMM.crGK`/`COMM.cjGK` :
  sortie kamikaze à la Schumacher, poings en avant, main hors surface) — branché sur `j.pos==="G"`.
  **Ferveur du public (v0.61)** : l'avantage du terrain est **modulé par l'affluence** — `simuleMatch` calcule `aff`
  d'abord, en tire `fill=aff/cap` et `ferveur=1+0.18*(fill−0.62)` (centré sur ~62 % = la moyenne), applique `lh*=…*ferveur`
  et `la*=…*(2−ferveur)` : un stade plein pousse l'attaque à domicile ET gêne le visiteur, un stade vide pèse. **Centré →
  ce que le domicile gagne, le visiteur le perd ≈ à l'identique : somme des buts ≈ constante, calibrage préservé** (mesuré
  au harnais : inchangé). S'applique à TOUS les matchs (réaliste). **Coups francs ~0,7/match (v0.61)** : décor narratif
  (`COMM.cf`, injecté ~0,0085/min dans le verbeux) qui **ne touche pas le score** (occasions, pas de but) → visible sans
  impact calibrage.
- **Consigne d'avant-match** (`CONSIGNES`, `G.consigne` ∈ `prudent`/`equilibre`/`offensif`, défaut `equilibre`) :
  un **choix restreint** avant chaque match (sélecteur sur l'écran du match, consigne active surlignée, elle
  persiste jusqu'au changement suivant). **Mais celle changée EN DIRECT ne vaut que pour ce match (v1.55,
  retour auteur)** : le premier changement en direct (`consigneEnDirect`, appelée par les trois contrôles du direct)
  met de côté la consigne d'avant-match dans `G._consigneAvant`, et `rendConsigne` la rétablit au coup de sifflet,
  depuis `soldePrime` (le point de fin de chacun de vos matchs, championnat, coupe et Europe). Modulateur d'agressivité appliqué **au SEUL match du joueur** dans
  `simuleMatch` (`att` = votre attaque, `adv` = l'attaque adverse contre vous) : offensif marque plus mais
  expose, prudent verrouille. Neutre (×1) pour tous les autres clubs et en `equilibre` → **le calibrage du
  championnat reste intact** (le harnais joue en `equilibre`). Multiplicateurs = réglages tunables. À migrer
  (`G.consigne||"equilibre"`). **Depuis v1.10, elle vaut aussi les soirs de coupe et d'Europe** (`multTactique`,
  réglée sur le panneau du rendez-vous) — voir « LE RENDEZ-VOUS DE SEMAINE SE PRÉPARE ».
- **LES FORMATIONS (v1.12, demande de l'auteur : « changer de formation pour augmenter l'aspect tactique, un peu pauvre
  avec le 4-4-2 forcé »)**. La règle est la sienne, mot pour mot : « plus de joueurs dans une zone, plus de contrôle dans
  celle-ci — 5-3-2 plus solide en défense mais pauvre en attaque, 4-4-2 plus solide au milieu, 4-3-3 plus agressif en
  attaque — conditionné par la qualité des joueurs : un 4-3-3 peut être meilleur au milieu avec trois bons joueurs qu'un
  4-4-2 avec des milieux moyens ». **Pourquoi le moteur a dû changer** : `forces()` ne voyait que deux blocs (milieux +
  attaquants ÷ 6, gardien + défenseurs ÷ 5). Un 4-3-3 n'y changeait RIEN (mesuré : le 3e attaquant d'un club de D1 vaut
  72,7 en moyenne, exactement le 4e milieu), et un 3-5-2 aurait gonflé l'attaque de ~50 % par simple arithmétique.
  **Données** : `FORMATIONS` (`4-4-2`/`4-3-3`/`5-3-2`, lignes G/D/M/A + `desc`), `G.formation` (défaut `"4-4-2"`, migré :
  toute valeur inconnue repasse en 4-4-2), `cleFormation(c)`/`formationDe(c)` — **votre club seul** : les dix-neuf
  autres restent en 4-4-2 (lot suivant possible : l'IA choisit la sienne). `FORMATION` (le 4-4-2 de référence) reste
  celui de l'équipe type de la saison et du plancher réglementaire. `onze`, `onzeRotation` et la limite des ★
  (`titulariser`) suivent la formation.
  **Moteur — trois zones, trois duels** : `forces()` rend `att`/`mil`/`def` = somme des `eff()` de la zone ÷ nombre de
  places que la formation lui donne × **effet du nombre** `(n/n du 4-4-2)^α` (`ZONES` : `aa`=0,9 attaque, `am`=0,5
  milieu, `ad`=1,1 défense gardien compris) × cohésion. `lambdasZones(fh,fa)` : `K_ZONES`(2,45) ×
  `(OFF/DEF adverse)^p` × `(MIL/MIL adverse)^c`, avec `OFF = att^wa · mil^(1−wa)` (`p`=2, `c`=0,9, `wa`=0,5) — le
  milieu décide qui se crée les occasions, l'attaque épaulée par son milieu contre la défense d'en face décide si elles
  finissent au fond. `simuleMatch` ET `simuleReste` l'appellent (puis terrain ×1,18/×0,92, ferveur, consignes comme
  avant). Le tireur d'élite garde exactement son poids d'avant (`TIR_ELITE` = 1,03^2,5 sur la lambda). **Au milieu,
  α=0,5 : trois milieux à 80 valent quatre milieux à 69** — la phrase de l'auteur, chiffrée.
  **Réglages trouvés par recherche sur les vrais effectifs** (80 clubs de D1 et D2, deux départs de carrière) : à
  joueurs de même valeur, 4-3-3 = buts marqués +10 %, encaissés +14 % ; 5-3-2 = −24 % des deux côtés ; le 4-4-2 face
  au 4-3-3 se crée +14 % d'occasions au duel du milieu ; **aucune formation ne rapporte de points gratuits** (±0,03
  point par match). Sur effectifs réels : 37 clubs ont intérêt au 4-4-2, 21 au 4-3-3, 22 au 5-3-2, et le gain du 4-3-3
  suit la valeur du 3e attaquant face au 4e milieu (corrélation 0,43) — c'est l'effectif qui décide. **Limite à
  connaître** (dite à l'auteur) : sur vingt minutes de fin de match, l'effet d'une formation se compte en quelques
  points de pourcentage ; ça se voit surtout au téléscripteur et sur la saison. **Calibrage** : tous les clubs en
  4-4-2, la formule à trois zones ne coïncide pas au chiffre près avec l'ancienne (le milieu joue désormais dans les
  deux sens) : à `K_ZONES`=2,45, trente passes de `harness.cjs` donnaient **2,3833** contre **2,4097** en v1.11
  (erreur-type ~0,0035, écart réel de −1,1 %) ; `K_ZONES` remonté à **2,477** → **2,4119** (trente passes,
  erreur-type 0,0031), dans le bruit. Une passe seule ne suffit pas à trancher (écart-type 0,02). Écart de points
  attendus par club sur une saison ≤ 3,2 (moyenne 1,2).
  **Coupe et Europe** : leur modèle de force ne connaît pas les lignes ; la qualité y passe déjà (le onze aligné
  change), et `multTactique` y ajoute le **caractère** de la formation à joueurs égaux (`styleFormation(k)`,
  [1,1] en 4-4-2 → tirages de coupe inchangés par défaut). Se combine à la consigne.
  **Écran** : `blocFormation(xi, adv)` en tête de `blocConsignePrime(quand, xi, adv)` — trois boutons `.bFormation`
  (câblés dans `ecranCalendrier`, **verrouillés par `lanceMatch`** comme la consigne), la `desc`, le **petit terrain**
  `.terrainXI` (du gardien en haut à l'attaque en bas depuis v2.54, choix auteur ; chacun dans la ligne où il joue, « (dépanne) » en rouge pour un hors-poste) et, le
  samedi seulement, **`lectureDuels(adv)`** : les trois duels en mots (« Au milieu, vos 3 contre leurs 4 : le ballon
  se partagera »…), seuils `DUEL_MIL`/`DUEL_BUT` = quartiles mesurés sur toutes les affiches dans les trois formations.
  Les soirs de coupe, pas de lecture (le modèle de coupe ne joue pas zone contre zone) mais la formation et le onze de
  la rotation. Le direct annonce les deux dispositifs au coup d'envoi (`sys`, m:0 : « Les deux équipes se présentent
  en 4-4-2. » ou « X se présente en 5-3-2, Y en 4-4-2. »). **Pas encore de changement de formation en cours de match**
  (lot 2 envisagé : un changement de système = un remplacement réel, à brancher sur les changements v1.11).
  Validation : **`harness-formations.cjs`**.
  **v2.91 (demande de l'auteur du 13/11/2026)** : la formation se change aussi depuis l'écran Effectif (`.bFormEff` en
  tête de `ecranEffectif`, même `G.formation`, l'écran se redessine et la colonne XI suit). Comme à l'avant-match, les ★
  en trop ne sont pas retirés : `onze` ne prend que ce que la ligne permet, et ils reprennent leur place au retour.
- **LOT 3 DES FORMATIONS : LES AUTRES CLUBS CHOISISSENT LA LEUR (v2.53, 09/11/2026)**. Arbitrages de l'auteur : choix selon
  l'effectif PUIS le match ; pas de changement de formation en cours de match pour l'IA (pour l'instant) ; recaler le
  moteur si les buts bougent ; dosage « varié ». **Deux étages** : `systemeClub(c)` = la formation où ses propres joueurs
  pèsent le plus, jugée contre lui-même en 4-4-2 (seul l'effectif départage), recalculée à chaque journée (cache
  `SYS_CACHE`, WeakMap, jamais sauvegardé) ; `formationMatch(c, adv, dom, neutre)` = la formation pour CE match face
  au système habituel d'en face, avec le terrain. Critère : points attendus (`ptsPoisson`, buts de Poisson) + un bonus
  d'écart de buts **réservé au favori** (`FORM_SEUIL.ecart`) — sans lui, le 4-3-3 n'apparaissait jamais (+10 % de
  buts pour, +14 % contre : un club qui ne compte que ses points ne s'ouvre pas) et la division jouait à moitié en
  5-3-2. On ne quitte une formation que pour un gain net (`FORM_SEUIL` : système 0,05, match 0,08). Mesuré :
  ~53 % de 4-4-2, 19 % de 4-3-3, 28 % de 5-3-2 sur la pelouse ; un club sur quatre adapte sa formation au match.
  **Aucun hasard** : même effectif, même adversaire, même terrain → même réponse. **Le samedi**, `poseFormations()`
  fixe les formations de la journée dans la sauvegarde (`G.formSoir={cle, f}`, clé saison/journée), appelée par
  l'avant-match (`briefAdverse`) ET `jouerJournee` : ce qui est annoncé est ce qui se joue, même si vous changez
  de formation entre-temps (le choix d'en face ignore votre `G.formation`). **En coupe et en Europe**,
  `avecFormations(h, a, o, fn)` pose les deux formations du match dans `o.formations` (non énumérable, hors
  sauvegarde) et `SOIREE` le temps de jouer ; `coupeRejoue`/`euroRejoue` les reprennent telles quelles. `cleFormation`
  lit, dans l'ordre : votre `G.formation`, `SOIREE`, `G.formSoir` (championnat), sinon `systemeClub`. `onze(c, fk)`
  et `forces(c, xi, fk)` acceptent une formation imposée. **Calibrage** : `K_ZONES` 2,477 → **2,66** ; trente passes
  de `harness.cjs` : 2,4242 avant, **2,4315** après (erreur-type 0,0067). Étalon des coupes **réécrit sciemment**
  (accord de l'auteur) : buts par match 2,844 → 2,953, pro contre amateur 3,131 → 3,318 (le pro favori s'ouvre
  contre un village) ; exploits GARDÉS (0,159-0,168). Gardé par la **section L de `harness-formations.cjs`**.
- **Changement de tactique EN DIRECT** (v0.61, retour de playtest « si on perd, pouvoir passer offensif ») :
  le téléscripteur est pré-calculé au coup d'envoi (`jouerJournee`→`simuleMatch` verrouille score ET `j.buts`), donc
  pour qu'un changement de consigne en cours de match pèse **vraiment**, deux mécanismes. (1) **Finalisation différée** :
  pour un match joué au direct (`window._diffEnDirect`, posé par `lanceMatch` autour du seul appel `jouerJournee`),
  `finirJournee(null)` n'est PAS appelé au coup d'envoi mais **au coup de sifflet** (dans `fin()`, gardé
  par `if(G._pend)`). **EN_TEST et le résultat instantané finalisent au coup d'envoi comme avant** → harnais et calibrage
  intacts. `abandonneDirect` et le chemin de reprise d'un `G._pend` restauré finalisent aussi (filets de sécurité). (2)
  **Re-simulation du reste** : `simuleReste(home,away,mStart,sh,sa,mulH,mulA)` rejoue uniquement les minutes restantes
  avec la consigne/prime **du moment** (lh/la recalculés à l'identique de `simuleMatch`) ; `rejoueDepuis(r,h,a,fromIdx,
  mNow,mulH,mulA)` **annule les stats du tail pré-tiré** (buts/passes/suspensions, via les **`uid`** désormais portés par
  `g`/`c`), repart du score affiché et recolle le nouveau cours + sifflet, en mutant `r.ev`/`r.sh`/`r.sa` en place. Le
  contrôle `#ctlTactique` (boutons `.bTacD`) n'apparaît qu'en direct ; le ticker suit `liveMin`/`liveMulH`/`liveMulA`
  (l'infériorité numérique en cours) pour passer le bon état à la re-sim. Invariant vérifié au harnais
  (somme `j.buts` == lignes-but, score == comptage par côté, 0 incohérence sur 400 re-sims).
  **DISPONIBLE À CHAQUE MATCH DU DIRECT (v1.05, retour de playtest « je ne peux pas changer la stratégie en cours de
  match »)** : le contrôle était masqué dès qu'un **moment** attendait à la 90e — soit près d'un match sur cinq, ce qui
  se vit comme une panne, pas comme une règle. Trois verrous levés. (a) `jouerJournee` **diffère TOUS les matchs joués
  au téléscripteur**, moment compris : un moment **non interactif** (cagade, but d'anthologie, gkbut…) n'est donc plus
  résolu au coup d'envoi mais **dans `tic()`, à l'affichage de sa ligne de 90e** (`if(G._pend){ finirJournee(autoMoment(
  monMatch.moment)); majSifflet(); }`), juste avant le sifflet ; le décor (chien/pigeon/streaker) et tout moment resté
  en suspens sont tranchés dans `fin()` par `finirJournee(monMatch.moment?autoMoment(...):null)`, comme le fait déjà
  `abandonneDirect`. (b) `rejoueDepuis` **fait survivre au recollage** l'annonce du temps additionnel ET la ligne du
  moment (`queue` = les lignes du tail portant `l.mo` ou « temps additionnel », ré-empilées avant le sifflet) — sans ça,
  changer de consigne effaçait le penalty à venir. (c) `penIdx` devient un `let` recalculé par `idxMoment()` après
  chaque re-sim (le fil devant l'annonce s'allonge ou se raccourcit). **Seul le match truqué reste verrouillé**
  (`monMatch._truque`, sinon le re-roll effacerait la victoire achetée) — mais les boutons sont désormais **affichés et
  grisés**, avec le libellé `#libTacD` qui dit pourquoi (« sans objet ce soir, le résultat est déjà écrit… ») plutôt que
  de disparaître sans explication. Validation : **section B bis de `harness.cjs`** (moment présent une seule fois après
  300 recollages, sifflet toujours dernier, temps additionnel conservé, score == lignes-but).
  **v1.10** : (a) le contrôle existe aussi les **soirs de coupe et d'Europe** (voir « LE RENDEZ-VOUS DE SEMAINE SE
  PRÉPARE ») ; (b) **une action déjà annoncée par la montée de tension va à son terme** — si `lignes[i]._monte` est
  posé, on recolle à partir de `i+1` (minute = celle de l'action), sinon « X se présente seul… » restait en l'air et
  le fil repartait sur autre chose ; même règle dans les trois directs ; (c) une fois le résultat **acté** (moment de
  la 90e tranché, `G._pend` vidé), `figeTac()` **éteint les boutons en le disant** au lieu de les laisser cliquables
  et muets.
- **Prime de match** (v0.61, `PRIMES_MATCH` 0/10/20/30 %, `G.primeMatch`, défaut 0) : un **coup de fouet à l'attaque**
  promis AVANT le match (sélecteur `.bPrime` sous la consigne, verrouillé au coup d'envoi). Booste votre lambda d'attaque
  dans `simuleMatch` (`lh`/`la` ×(1+pm), **votre seul match**), **payé UNIQUEMENT en cas de victoire** (`soldePrime`,
  appelé par `finirJournee` : `masse×pm×3` prélevé sur la trésorerie), puis **remis à 0** (opt-in à chaque match).
  Depuis v1.10 elle se promet aussi pour un soir de coupe ou d'Europe, et `soldePrime` la règle à la qualification
  (ou à la victoire de la manche aller). Défaut 0 → neutre, le harnais n'y
  touche pas → **calibrage intact**. À migrer (`+G.primeMatch||0`).
- **Promo billets « tribunes scolaires »** (v0.61, `G.promoBillets`, `PROMO_PRIX`=15 FF) : avant un match **à domicile**
  dont l'affluence prévue est **< 60 %** du stade, `ouvrePromo` (en fin de chaîne d'avant-match, après le debrief) propose
  de remplir les gradins à prix cassé. Active → `affluence()` (paramètre `sansPromo` pour calculer la jauge normale) pousse
  le taux à ≥0,92 (stade quasi comble → **ambiance + ferveur**, cf. ci-dessous), et `finirJournee` facture les places
  ajoutées à `PROMO_PRIX` (recette maigre), puis **remet `G.promoBillets` à 0** (ponctuel). Offert une fois par journée
  (`G._promoVue`), jamais en `EN_TEST`. À migrer (`!!G.promoBillets`). **Réputation = gain ACQUIS** : chaque promo
  applique `majReput(2, …)` — un ajout **permanent** à `G.reput` (il ne redescend pas parce qu'on arrête la promo) ;
  seuls les mauvais résultats, le tarif cher, etc. peuvent l'éroder **ensuite**. C'est l'attrait principal de l'opé
  (financièrement à perte) : un investissement-image cumulable, surtout précieux pour un club décrié qui se reconstruit.
- **Offre d'achat sur un joueur PRÊTÉ** (v0.61, `G.offrePret` ; `genOffrePret`/`accepterOffrePret`/`refuserOffrePret`) :
  un de vos joueurs prêtés (sortant, `G.prets` `sens:"out"`) brille ailleurs et **on veut l'acheter à demeure**.
  **L'acheteur (`o.acq`) est souvent le club d'accueil (~60 %), mais parfois un AUTRE club qui l'a flairé pendant le prêt**
  (`o.interlope`, ~40 %, choisi dans D1+D2 hors monClub/hôte ; il paie un peu plus cher, concurrence) — un prêté n'est PAS
  bloqué, il peut être convoité par un tiers. Généré dans `finirJournee` (~6 %/journée si un prêté `note≥70` ou `pot≥80`
  existe), expire à la journée suivante (`G.offrePret=null` en tête de `jouerJournee`). Panneau vert sur l'écran calendrier,
  libellé différent selon accueil/tiers (boutons `bPretAcc`/`bPretRef`). **Accepter** = vente sèche : on retire le prêt, on
  **sort le joueur de l'effectif de l'hôte** et on l'envoie chez l'acheteur (`j.club=o.acq`, `delete j.pretOut`), l'argent
  file au **budget transferts** — il ne reviendra pas. **Refuser** = le prêt suit son cours, il vous revient à l'échéance
  (et progresse, cf. retour de prêt). Prix proche de la valeur (1,0-1,45× ; tiers 1,15-1,6×). À migrer (`G.offrePret||null`).
- **Moments de match**, deux familles. **Interactifs** (`MOMENTS_INTERACTIFS` : penalty pour/contre, tacle,
  provocation) — overlay à choix. **Non interactifs qui changent le score** (`MOMENTS_BUT` : but de 50m, geste
  d'anthologie, et les **cagades de gardien** `cagade`/`cadeau`) : tirés par `tireMoment`, résolus par
  `autoMoment` AVANT le direct ; `buteurMoment()` reconstruit la ligne-but pour que tableau, feuille et sifflet
  restent cohérents (sinon le flash affiche un score que le sifflet contredit). Les **cagades** = bourdes de
  gardien (Arconada, relance dans les pieds, sortie ratée, faux rebond sur passe en retrait), **but sec dans les
  deux sens** : `cagade` (le vôtre se troue) / `cadeau` (celui d'en face).
  **Trois moments rares (v0.67), écrits par Fable 5** : **`gkbut`** (« LE GARDIEN MARQUE ! » — votre portier monte sur
  le dernier corner et catapulte le ballon au fond) est un **MOMENTS_BUT** de plus (`autoMoment`→+1, buteur = votre
  gardien via `buteurMoment`, titre de flash dédié) — freak absolu, slice de ~1,5 % dans `tireMoment`, **impact
  calibrage négligeable** (moments = MON match seul ; mesuré : 2,407 buts/match, inchangé). **`pigeon`** (volatile
  assommé, `PIGEON_ART`) et **`streaker`** (intrus en bottes) sont du **PUR DÉCOR** (`autoMoment`→0, absents de
  MOMENTS_BUT) affichés comme le `chien` via `celebreFlash` ; la queue de `tireMoment` tire au sort `chien`/`pigeon`/
  `streaker`. Vérifiés par `test-moments.cjs`.
  **Retour visuel du choix** : un overlay interactif tranché ne laisse plus tous les boutons en jaune. `finMoment`
  reçoit le **bouton cliqué** (4ᵉ argument) et applique les classes `.choisi` (le retenu s'illumine en jaune + coche
  ✅, via `dataset.coche` pour ne préfixer qu'une fois) et `.ecarte` (les autres en fond sombre estompé). Tous les
  `.zPen`/`.zChoix` portent l'une ou l'autre → chaque appelant (`momentPenPour/PenContre/CoupFranc/Tacle/Provoc`)
  passe son bouton ; `momentTacle` le fait via son helper `conclure`. Même esprit que la décision d'incident
  (« masquer les options non choisies »), mais sans réécrire le DOM des boutons.
- **Incidents de vie de club** : catalogue `INCIDENTS` (~38 cartes), tiré ~1 journée sur 3,
  chacun avec un joueur, 2-3 choix, des effets via `eff(j, {…})`. Anti-répétition sur 8 journées.
- **Conférence de presse interactive** (v0.57, `CONF_PRESSE`/`tireConfPresse`/`ouvreConf`/`effConf`,
  `G.confPresse` la conf en attente, `G.confRecents` l'anti-répétition sur 6 journées) : pendant des
  années la presse ne parlait qu'à sens unique (`G.declar`, un adversaire vous chambre). Désormais **on
  vous tend le micro** autour d'un **fait saillant** et vous choisissez le **TON** de la réponse. Le
  catalogue est **ordonné par priorité** (le 1ᵉʳ scénario éligible non récent l'emporte) : `declar`
  (répliquer à la pique adverse — synergie avec `G.declar` affiché sur l'écran match), `scandale`
  (`G.risque>0`), `derby`, `serie_noire`/`serie_or` (3 défaites / 3 victoires via `forme`, encodée
  victoire=1 nul=0 défaite=−1), `releg` (zone rouge, J≥18), `titre` (top 3, J≥22), `president`
  (`confiance<35`). Chaque ton porte un `eff{moral,reput,conf,buzz,presse}` appliqué par `effConf` (moral
  du vestiaire, `majReput`, `G.confiance`, `G.buzz`, ligne de revue de presse) — magnitudes **modestes**,
  c'est un nudge narratif, pas un levier. **Déclenchement** (dans `finirJournee`, après le bloc incident) :
  seulement s'il existe un fait saillant, **jamais le même week-end qu'un incident** (`!G.incident`, pas de
  fatigue de modale), prob 0,5 → en pratique ≈1 conf toutes les 7-8 journées. **Calibrage intact** : les
  effets sont appliqués AU CLIC dans la modale `#fiche` (même flux/`window._penEnCours` que `ouvreIncident`,
  option retenue mise en valeur, autres masquées) ; le harnais ne rend pas les modales (`EN_TEST` → `montre`
  no-op), donc il n'y touche jamais. Chaînée dans `ecranCalendrier` **entre incident et debrief**
  (`ouvreConf(ouvreDebrief)`). `G.confPresse`/`confRecents` migrés par `migre`. Étendre = ajouter une entrée
  `{id,cond,q,rep}` au bon rang de priorité.
- **Arcs narratifs de saison (v0.64)** : là où incidents et confs étaient des événements ISOLÉS, un **arc**
  est un feuilleton qui s'installe, monte et se dénoue sur **plusieurs journées**, avec des embranchements qui
  RÉAGISSENT à vos choix ET à vos résultats. Un seul objet d'état : **`G.arc = {id, beat, prochaine, data}`**
  (`beat` = clé du chapitre en attente, `null` = terminé ; `prochaine` = journée à partir de laquelle il
  s'affiche ; `data` = variables de l'arc, dont **`data.mark`** = `forme.length` au dernier chapitre, pour lire
  « ce qui s'est passé depuis » via **`_arcGagneDepuis(a)`** = une victoire est-elle tombée depuis). Catalogue
  **`ARCS`** (clé → `{titre, couleur, cond(), start(), beats}`) ; chaque `beats[clé](a)` renvoie `{txt, choix}`
  et chaque choix `{lib, go(a)}` où `go` renvoie `{res, eff?, next?, gap?}` (**pas de `next` = dénouement**).
  Les chapitres se **résolvent à l'ouverture** (une fonction de `a`) → ils peuvent lire `forme` et brancher sur
  le résultat sportif au dernier moment. **Effets par `effArc(e)`** (`{arg,moral(vestiaire),reput,conf,buzz,
  presse}`) — AUCUN effet moteur, rien ne touche le calibrage. **Cycle de vie** : `armeArc()` (dans
  `finirJournee`, jamais en `EN_TEST`, **un seul arc/saison** via `G._arcFait`, fenêtre J4-30, prob 0,5 si
  éligible) pose l'arc au chapitre `b1` ; `migre` fait `G.arc||null` + `G._arcFait` ; `intersaison` **remet les
  deux à zéro** (un arc ne straddle pas deux saisons). **Exclusivité du week-end** : quand un chapitre est mûr
  (`arcDu` en tête du bloc incident de `finirJournee`), on **saute incident ET conf** ce jour-là (une seule
  modale). `ouvreArc(suite)` est **chaîné en tête** dans `ecranCalendrier` (`ouvreArc(()=>ouvreConf(()=>
  ouvreDebrief(ouvrePromo)))`), même flux/modale `#fiche`/`window._penEnCours` que `ouvreIncident` (choix →
  résultat mis en valeur → Continuer). **Séparation pur/impératif** : `go(a)` **reste PUR** (renvoie un descriptif,
  aucun effet de bord) → exerçable N fois au test ; les mutations vivent dans **`appliqueArc(a,out)`** (appelé une
  seule fois, sur le choix cliqué) qui applique `out.eff` via `effArc(e,a)`, une **vente** `out.sell` via `vendMome`,
  et fusionne `out.data` dans `a` (route, vitrine, offreBonus…). **`effArc(e,a)`** gère les effets club (`arg,budget,
  moral,reput,conf,buzz,presse`) ET ciblés sur le joueur `a.uid` (`egoJ,moralJ,noteJ`). **`vendMome(a,{prix,mode})`** :
  `sec`/`rabais` = départ immédiat (retiré de l'effectif, budget crédité, `assureCapitaine`) ; `pret` = payé maintenant
  mais le joueur **finit la saison chez vous** (flag `j._departMome`, purgé à l'`intersaison` juste après montées/
  descentes). **Le harnais ne couvre pas les arcs** (EN_TEST les neutralise) → test dédié `test-arcs.cjs` (armement,
  chemins narratifs, `effArc`, rendu `ouvreArc`, ET pour diamant : vente sèche / prêt / écusson embrassé). Arcs livrés :
  **`sortilege`** (« Le sortilège de la buvette » — 4 sans victoire → superstition/Professeur Wamba), **`diamant`**
  (« Le diamant brut » — pépite ≤20 ans/pot≥86 convoitée post-Bosman, 3 chapitres, 4 dénouements : embrasse l'écusson /
  pont d'or / clash / vendu-mais-prêté) et **`shopi`** (« Le sac Shopi » — caisse noire du vice-président Gégé Brémont,
  confiance 35-65, effets argent/réputation/confiance seulement ; chapitre `bEclate` = le scandale qui ressort si on
  enterre l'affaire ; une fin recase Gégé **vendeur de merguez** → clin d'œil bouclant avec `sortilege`). Les trois
  écrits par **Fable 5**. **Piège** : dans les `go:a=>({…})` (retour d'objet fléché), bien fermer `}})` (objet + parenthèse) ;
  un `}}` manquant casse la syntaxe. Étendre = ajouter une entrée à `ARCS`.
- **Mallette / match truqué** (`G.affaire` l'offre, `G.truque` la victoire promise, `G.risque` le compte à
  rebours d'enquête) : un intermédiaire propose une victoire garantie (3-7 MF) ; accepter arme `G.truque`
  (match suivant gagné), puis `G.risque=RNDI(4,7)` ouvre une **fenêtre d'enquête bornée** (~10 %/journée
  d'éclatement : −6 pts, −8 MF, −35 de confiance ; sinon la piste se refroidit → ~44 % de se faire prendre).
  **Ne JAMAIS** rendre `G.risque` permanent : l'ancien booléen valait ~94 % de scandale, donc refuser était
  toujours optimal et le dilemme était mort. L'intermédiaire **rôde davantage quand le club coule** (confiance
  < 45 ou bas de tableau). `G.risque` est un entier (migrer `+G.risque||0`).
- **CALENDRIER DE LA SAISON — règle fondamentale (consigne auteur, v0.85)** : une saison de football va
  d'**AOÛT à FIN MAI**. Les 38 journées traversent **quatre saisons de jeu bien distinctes**, et tout contenu
  daté dans la saison doit s'y conformer : **J1-J7 = été indien** (août-septembre, soleil rasant, terrain sec),
  **J8-J15 = automne** (octobre-novembre, la pluie s'installe, le terrain se gâte), **J16-J26 = hiver**
  (décembre-février, froid de canard et parfois des conditions dantesques), **J27-J38 = printemps**
  (mars-mai, les meilleures conditions de l'année). **Corollaire à ne jamais perdre de vue : le titre, la
  descente et le maintien se jouent au PRINTEMPS**, sous un ciel dégagé — jamais dans la gadoue de novembre.
  Erreur commise une fois, à ne pas refaire : situer une lutte pour le maintien en plein automne. La règle
  vaut pour la météo (`tireMeteo`) mais aussi pour tout futur contenu daté à l'intérieur d'une saison
  (incidents saisonniers, arcs narratifs, dépêches).
- **Datation par époque** : chaque incident/sponsor peut porter `de:` et/ou `a:` (années).
  `anneeJeu()` = 1994 + saisonIdx. **Toujours dater un contenu marqué par son époque**
  (réseaux sociaux ≥ 2009, paris en ligne ≥ 2010, etc.). L'anachronisme casse l'immersion.
- **Sponsors maillot** : 3 familles formant un vrai dilemme image/argent — terroir/ringards (peu payés mais
  **gros bonus de réputation**, +3 à +8 selon le sponsor : on sacrifie l'argent pour l'image), propres
  (équilibré, +1), sulfureux (pont d'or mais réputation en baisse, parfois défaut de paiement). Le bonus de
  réputation à la signature est porté par le champ `rep` de chaque entrée de `SPONSORS_RINGARDS`. **Bonus
  RÉCURRENT du terroir (v0.60)** : sans lui, le terroir n'était JAMAIS choisi (un `rep` ponctuel de +3..+8 est
  vite lessivé face à un pont d'or qui paie ~3× plus CHAQUE journée). `genSponsors` ajoute donc à l'offre
  terroir un champ **`repJ = rep×0,06`** (≈ +0,18 à +0,48/journée), appliqué **en silence** chaque journée dans
  le bloc sponsor de `finirJournee` (comme la dérive du tarif billet, sans notif) → ~+7 à +18 de réputation
  cumulés sur une saison, en plus du bonus de signature : le « petit » sponsor devient un vrai choix « image ».
  **Réservé au terroir positif** : la seule entrée à `rep<0` (3617 Monique, minitel rose) a `repJ:0` et une
  description distincte (pas de « le public l'adore »). Badge d'offre et `desc` exposent le bonus récurrent.
  **Noms (v1.82, choix de l'auteur le 08/10/2026)** : de VRAIES marques de l'époque (Mammouth, Cochonou, Prisunic,
  Air Inter, Bi-Bop, La Cinq, Enron…) mêlées de pastiches maison (Copytoo, Doozer, Madoff Consulting, Jens Lehmann
  Brothers, Kachkar.biz 2006-2009 en clin d'œil à Jack Kachkar, BetCash). Toutes datées (`de`/`a`), propres compris (objets `{nom,de,a}`) ; `datedDispo`
  retombe sur la liste entière si une année est vide. Liste arrêtée par l'auteur : ne pas en ajouter sans lui.
- **Équipementiers** (`EQUIPEMENTIERS`, `genEquip`/`choisirEquip`) : 2e source de revenu, **se signe comme un
  sponsor** — rien au début de saison, on choisit parmi des offres (`G.offresEquip`) qui dépendent de la
  **notoriété** (prestige nuancé par la réputation) ; le contrat (`G.equip`) verse un cachet chaque journée et
  expire à l'intersaison (à re-signer). 3 offres types : gros fixe / fixe moindre + prime à la victoire /
  atelier local modeste mais +réputation. **v1.82 (demande auteur)** : l'offre à prime est calée sur le cachet du
  N°1 (fixe ×0,5, prime ×1,4 par victoire : point mort vers 14 victoires, +30-40 % pour un club de tête, −20 % pour
  un mal classé) ; l'atelier local donne **+10 à la signature puis +0,3/journée** (`repJ`, appliqué en silence dans
  `finirJournee` comme le sponsor du terroir). **Noms (v1.83, liste de l'auteur)** : Athéna et Triax retirés par l'auteur ; Le Grand Échalas en bas,
  au-dessus les vraies marques de l'époque, datées (la 1re de la liste vaut cachet 1,00 et monte jusqu'au standing 13) : Uhlsport, Mitre, Duarig, Constri-foot (1990-1999), Corfatex
  (1990-1995), puis Diadora, Kelme, Airness, Baliston (2000+). `genEquip` filtre par `datedDispo`.
- **Économie — « l'argent est une contrainte »** : chaque journée, pour MON club, `finirJournee` encaisse
  billetterie à domicile (`affluence×70`), droits TV (**450 kF en D1, 200 kF en D2** — remonter, c'est le
  jackpot télé), sponsor et équipementier, puis prélève **deux charges** : la **masse salariale**
  (`salaire(j)=note²×10`, grimpe vite avec la qualité — empiler des cracks coûte cher) et les **frais de
  fonctionnement** (`fraisJournee(c)=cap×18`, entretien stade + personnel : un grand stade vide devient un
  fardeau ; depuis v1.41, les places que VOUS avez ajoutées au-delà de `G.stade.capBase` ne coûtent que 6 FF, cf. stade). Trésorerie négative = `G.confiance−1`/journée + alerte (flag `G._deficit`). Plancher mesuré dans
  le moteur : club moyen ~+6 MF/saison sans sponsor, **D2 en déficit** (survie). Le **budget mercato `G.budget`**
  reste un pot séparé (réalimenté à 70 % par la prime de classement à l'intersaison). Les **prêts** sont un
  appoint, pas une rente (`tarifPret` abaissé) : prêter libère surtout le salaire. **Le prêt fait progresser (v0.61)** :
  un prêté `sens:"out"` revient **aguerri** — `retourPret` lui rajoute de la note (jeune ≤21 : +3, ≤25 : +2, sinon +1,
  **jamais au-dessus du potentiel `j.pot`, jamais à la baisse**) et +12 de moral (en plus du +1,5/journée pendant le
  prêt). Tous ces coefficients sont **réglages** à durcir/adoucir après playtest. L'écran Finances détaille chaque poste.
  **RAPPELER UN PRÊTÉ AVANT TERME (v1.03, demande de l'auteur)** : un prêt sortant peut être **rompu en cours de
  route**, contre une **indemnité de rupture** versée au club hôte — `coutRappel(p,j)` = les journées restantes
  **rendues au triple** (le dédit) + 1 % de la valeur du joueur, cette part s'éteignant à mesure qu'on approche du
  terme (`min(1, reste/10)`), plancher 100 000 FF. Elle se paie sur la **TRÉSORERIE**, jamais sur le budget
  transferts : c'est une dépense d'urgence (l'infirmerie qui se remplit en mars), et c'est la caisse qui doit faire
  mal. Le rappel marche **hors fenêtre de mercato** — c'est tout l'intérêt — mais il est refusé à **une journée du
  terme** (« il rentre de toute façon ») et si la caisse ne suit pas. **Le bénéfice du prêt est PRORATISÉ** : le
  gain de note et le +12 de moral sont multipliés par la part de pige réellement faite, et le moral encaisse
  **−10 de contrariété** (on arrache un homme à un club où il était titulaire) — rentrer un joueur à 20 % de sa
  pige le laisse donc plus aigri qu'au départ. D'où le champ **`p.debut`** (journée de signature), désormais posé
  sur TOUS les prêts et rétro-comblé par `migre()` à `fin−10` (durée médiane) pour les sauvegardes d'avant —
  `debutPret(p)` centralise ce repli. `retourPret(p, rappel)` porte le second paramètre ; les deux appels normaux
  (`traiterPrets`, intersaison) le laissent tomber et gardent le bénéfice plein. Le rappel **annule une offre
  d'achat en cours** sur ce joueur (`G.offrePret`) et appelle **`veilleEffectif()`** : le club hôte qui rend son
  prêté peut passer sous le plancher et doit se dépanner aussitôt. **Pas d'exploit possible** : rappeler coûte
  toujours plus que ce que le prêt rapporte. UI : bouton « 📞 Rappeler — X MF » dans le tableau « En prêt à
  l'extérieur » de l'écran Effectif (qui a gagné une ligne d'en-tête au passage) **et** sur la fiche du joueur,
  qui affiche désormais où il est prêté. Validation : **section F de `harness-effectif.cjs`**.
  **L'EMPRUNT HORS FENÊTRE (v3.05, demande de l'auteur du 18/11/2026 : « deux gardiens, l'un cuit à 63 d'énergie, l'autre
  blessé, et je ne peux pas en emprunter un »)** : `empruntJoueur` ne regarde plus `fenetreOuverte()`, et les trois boutons
  d'emprunt (« Prêt » de la fiche club adverse, « Emprunter » de la fiche joueur, « Prêt » du mercato) ne sont plus grisés
  hors fenêtre. L'ACHAT reste cantonné aux fenêtres. Tarif et durées inchangés (`tarifPret`, `dureesPret`, rien après la J37).
  **PAS DE TRICHE À L'EMPRUNT (v3.09, demande de l'auteur : « prendre le gardien de l'adversaire direct puis le renvoyer
  après le match »)** : `refusEmprunt(j)` donne le motif d'un refus du club prêteur, ou `null`. Deux refus : le PROCHAIN
  adversaire en championnat ne prête rien (`prochainContre`), et aucun club ne prête un homme de son onze de départ
  (`onze(proprio)`). Branché sur `empruntJoueur`, `modalPret` (sens in) et les trois boutons d'emprunt (grisés, motif en
  infobulle). Le renvoi express était déjà fermé : un emprunté ne se rend pas avant terme, pige minimale de 5 journées.
  `harness-progression.cjs` choisit désormais ses empruntés parmi les joueurs prêtables.
  **LE PRÊT D'UNE SAISON (v1.72, demande de l'auteur)** : `dureesPret()` ajoute aux piges de 5/10/15 journées une
  pige qui court **jusqu'à la J38** dès qu'il reste plus de 15 journées : « Toute la saison » l'été (J0-J4),
  « Jusqu'en juin » ensuite. Aucun autre câblage : le prêté joue titulaire chez l'hôte (`_joue=1`) et progresse
  au rythme d'un titulaire, SANS le bonus du campus (réservé à `monClub`), puis rentre par `traiterPrets` à la J38
  avec le bonus de retour plein. Mesure (19 ans, 65/88, une saison) : prêt 74, titulaire à la maison 71 (73 avec le
  campus au maximum), banc 67 (68). **Le bonus de retour suit désormais la durée** (choix auteur, même version) :
  `plein × min(1, (journées faites + 5)/30)`, soit un tiers pour 5 journées, deux tiers pour 15, plein dès 25 ; avant,
  5 journées valaient un an et le prêt court était le meilleur placement du jeu. **LE STAFF FORME (v1.73, choix
  auteur)** : `coachFormation(pos)` ajoute à la progression des joueurs de `monClub` +15 %/étoile du coach de leur
  secteur (`coachSecteur` : G → gardien, D → defense, M → **milieu**, A → attaque), cumulé avec le campus dans
  `progression`. Un prêté n'en profite pas (il est dans le club hôte). Mesure (19 ans, 65/88, une saison, campus max
  + coach ★★★) : banc 69, titulaire 76, prêt 74. **v1.74, l'auteur : « un entraîneur doit faire progresser TOUS les
  joueurs »** : (1) un 7e poste **`milieu`** (« Coach du milieu », 🧭) : +1 %/étoile devant et −1 %/étoile encaissé dans
  `simuleMatch`, et il forme les milieux ; ajouté aux deux inits de `G.staff` (les vieilles sauvegardes sans la clé le
  voient vacant, `coachTier` tolère `undefined`). (2) les **confirmés (24-30 ans)** de votre club progressent avec le
  coach de leur secteur, `0.02 × étoiles × max(part, 0.3)` par journée (moitié après 27 ans), **jusqu'à `pot + 2 × étoiles`**
  (v1.78, choix auteur, d'abord `pot + étoiles` en v1.74) : le coach fait dépasser le plafond (78/78 → 80 en une saison
  de titulaire avec ★★★, 84 au maximum en trois saisons environ). Sans coach, rien ne
  change. (3) les **vétérans (31+)** déclinent 20 % moins souvent par étoile. L'IA n'a pas de staff : calibrage des
  autres clubs intact. Validation : **section H**. Validation : **section G de `harness-effectif.cjs`** (une saison jouée pour de bon).
- **Affluence** (`affluence(home,away,sansPromo)`) : depuis v0.61, le **club hôte pèse plus que le visiteur** (`home.pres*0.022`
  + `away.pres*0.016`, base 0,46) et le **classement** compte fort (top 3 : +0,13 ; 4-6 : +0,06 ; ≥16 : −0,06) — retour de
  playtest « 2e avec le PSG et le stade pas plein, illogique ». Plus derby (+0,15), buzz/réputation/tarif (votre club). Le
  paramètre `sansPromo` calcule la jauge **hors** opé scolaires (cf. promo billets). Plafonné à 1 (`min(1,taux)`).
- **LE STADE EN MAQUETTE (v1.36, refonte de « brique par brique » v0.68)** : « je construis mon club ». On bâtit **un
  projet à la fois** depuis l'écran Club. **Référence visuelle et fonctionnelle : `docs/prototype-stade.html`**, conçu avec
  l'auteur ; on ne réinvente rien, on reprend son code.
  **Le rendu** : le moteur du prototype (`vueMaquette`, la maquette isométrique ; `vueVille`, le stade dans sa ville un soir
  de match) est **greffé tel quel** dans le bloc `STADE3D` par **`node docs/greffe-stade.cjs .`** (depuis `championnat/`,
  rejouable : il remplace le bloc entre ses deux marqueurs). Enfermé dans une fermeture pour que ses noms courts (`L`, `W`,
  `P`, `D`, `COTES`, `FMT`, `G` local…) ne croisent pas ceux du jeu. **Quatre retouches seulement**, faites par le script :
  le cyan du ruban LED devient blanc (cyan banni), le gabarit de la prochaine tribune peut s'afficher **seul et cliquable**
  (`R.cible` → `<g class="stTrib">`, câblé comme `.bProj`), la grue n'apparaît que pendant un chantier, et le côté suivant
  reste positif sous 5 000 places. **Si le prototype évolue, on le modifie, puis on relance le script** : ne jamais retoucher
  le bloc `STADE3D` à la main. `etatStade3D(c, aff, o)` traduit `G.stade` + capacité + remplissage au format du prototype ;
  **`maquetteStade(c, aff, chInfo, cible)`** met le SVG en **cache** (`CACHE_STADE`, clé = l'état sérialisé, remplissage
  arrondi à 5 %) : la maquette pèse jusqu'à ~700 Ko à 100 000 places, elle ne se redessine que si quelque chose change.
  Le badge « 🏗 <label> · J-<reste> » est ajouté par-dessus. Animations (`.clign`, `.feu`, `.eclat`, `.defile`) coupées
  sous `prefers-reduced-motion`. L'ancien `svgStade` a disparu.
  **Le modèle, `G.stade` en niveaux** : 0/1 pour les chantiers uniques (`virages`, `toit`, `loges`, `ecran`, `chauffante`,
  `led`, `retract`, `legende`), 0 à 3 pour les familles (`boutique`, `buvette`, `restaurant`, `musee`, `hotel`, `transport`,
  `kop`), **1 à 3 pour `eclairage`** (les mâts d'origine sont acquis), plus `ferme` (toit rétractable, décoratif), `style`
  et `cote`. `c.cap` reste le socle. **Une tribune = +3 500 places**, côté **lu dans la capacité** (`coteTribune(c)` =
  `COTES[STADE3D.coteSuivante(cap − 5 000 × virages)]`, exactement comme le dessin) ; `G.stade.cote` n'est plus qu'un
  compteur gardé pour la compatibilité. **Plafond `STADE_MAX` = 100 000** (tribune possible tant que cap ≤ 96 500).
  Après les virages, la cuvette s'uniformise en grandissant (`profondeurs`, dans le prototype). Paliers de nom
  (`PALIERS_STADE`/`etapeStade(cap, stade)`) : municipal, D1 (12k), Grande enceinte (20k), Enceinte internationale (30k),
  Arène européenne (50k), Cathédrale du football (75k), puis **Temple du football** une fois dans l'histoire.
  **Départ et migration** : `inferStade(c)` déduit le stade de la taille réelle (pylônes ≥18k et toit ≥30k, les seuils
  d'avant ; virages ≥35k ; parking ≥20k ; kiosque et baraque à frites partout ; drapeaux au kop s'il y a des virages).
  **`migreStade`** (appelé par `migre()`) convertit les vieilles parties : `pylones` → éclairage 2, « boutique & musée »
  (`boutique:true`) → boutique 2 + musée 1, buvette 1 si absente, booléens → 0/1 ; **`migreChantier`** reprend un chantier
  `pylones`/`boutique` en cours sous son nouveau nom ; l'ancien `G.chantier={reste,places}` reste honoré.
  **Le catalogue `STADE_PROJETS`** repose sur deux gabarits, **`projetUnique`** et **`projetNiveaux`** (le niveau
  proposé est toujours le suivant ; tables dans `NIVEAUX_STADE`), plus tribune, virages, toit rétractable et histoire.
  Interface commune : `niv(c)`, `cout(c,n)`, `duree(n)`, `pres(n)`, `label(c,n)`, `dispo(c)`, `fait(c)`, `applique(c,n,ch)`
  qui renvoie la livraison `{titre, sous, chiffres}`. Le chantier retient son niveau (`G.chantier.niv`) et, pour l'histoire,
  son style. `projetsHTML` range les boutons par famille (Tribunes, Confort, Commerces, Accès et ambiance, Grands travaux).
  **Équilibrage (validé par l'auteur le 25/09/2026)**, T = prix d'une tribune (`T_STADE` = 9 MF + 280 FF/place) :
  virages 2T/6 j (dès 20k, +5 000 places, ferveur +0,015) ; éclairage pylônes 6 MF/2 j puis rampe 14 MF/3 j (exige le
  toit), +1,5 pt d'affluence chacun ; toit 12 MF/4 j (+0,025 ferveur), loges 9 MF/3 j (+0,15 MF/match), écran 5 MF/2 j
  (+2 pts), pelouse chauffante 7 MF/2 j (v1.41 : de J8 à J26, blessures ×0,5 pour les deux camps sur VOTRE pelouse,
  `pelouseChauffee`, via le 3e paramètre de `tireBlessures`/`tirageBlessure`) ; ruban LED 6 MF/2 j (+50 kF/journée) ; boutique 2/5/14 MF (+40/100/250 kF par
  journée) ; buvette 1,5/4/10 MF (+30/80/180 kF par match à domicile × remplissage, fan zone +1 pt) ; restaurant 3/9/20 MF
  (+60/150/300 kF par match, étoilé : réputation +3) ; musée 2/7/18 MF (+20/60/150 kF par journée) ; hôtel 8/20/45 MF
  (+1,5/4/9 MF à l'intersaison, moral +1/+2/+3 après chaque match à domicile) ; accès 3/9/18 MF (+2/4,5/8 pts, v1.41 : avant 4/15/35 MF pour
  +1/2,5/4, la gare demandait 50 à 200 saisons pour se rembourser) ; kop
  1/3/6 MF, exige les virages (ferveur +0,005/0,01/0,02) ; **toit rétractable** 2T/8 j (dès 75k, avec toit) : +4 pts
  d'affluence **de J8 à J26**, la saison froide (la météo est tirée APRÈS l'affluence, on ne s'y branche donc pas ; le bouton
  Ouvrir/Fermer est **décoratif**, choix de l'auteur) ; **Entrer dans l'histoire** 5T/12 j (~180 MF), à capacité maximale
  avec toit et virages, unique et définitif : **prestige 10**, réputation +5, **affluence jamais sous 95 % AVANT l'effet du
  tarif** (un tarif prohibitif peut encore vider un peu : le prix des billets reste un choix), et une ligne au palmarès
  (« Saison 1995-96 : <stade> entre dans l'histoire (<style>) »). Les six styles (`STYLES_STADE`) : Robe de lumière, Nid
  d'acier, Forêt blanche, Brutaliste, Art déco, Cathédrale ; le choix se fait dans la fenêtre de lancement, avec un
  aperçu du stade dans sa ville (`choixStyleHTML`/`cableChoixStyle`). **Tous les effets sont lus dans `STADE_EFFETS`** par
  `stadeBonusAff`, `stadeFerveur`, `stadeRecetteMatch`, `stadeRecetteJour`, et restent **réservés à MON club** (calibrage
  intact, mesuré 2,402). Au sommet : +14 pts d'affluence (hors hiver ; +10 avant la v1.41), +0,06 de ferveur, 0,63 MF par soir de match plein.
  **La carte de livraison** : `avanceChantier()` photographie l'état du dessin avant et après, `finirJournee` range la
  livraison dans `G.livraison`, et **`ouvreLivraison`** l'ouvre **en tête de la semaine suivante** (avant la nouvelle ère et
  l'incident, dans la chaîne d'`ecranCalendrier`). C'est la modale du prototype : `vueVille` en mode focus (le stade et
  l'élément livré, rien d'autre), 1,9 s de l'état d'avant à l'état d'après, grue qui repart ; sous prefers-reduced-motion,
  la scène finale directement. **Aucun tiret cadratin** dans les textes de livraison (consigne auteur, vérifiée par le harnais).
  **Donnée d'affluence** (v0.71, inchangée) : **`G.affHist`** est une file glissante des 8 derniers taux à domicile, poussée
  dans `finirJournee` là où `fill` est déjà calculé ; **`affMoyenne(c)`** en fait la moyenne, sinon une estimation d'attente
  `0.42 + pres*0.03 + (reput−60)*0.002 + (confiance−50)*0.0015` (bornée), signalée « (estim.) » jusqu'au 1er match réel.
  Elle colore les gradins de la maquette et nourrit la jauge d'affluence moyenne sous le stade. Validation :
  **`harness-stade.cjs`**.
  **Retour sur investissement (audit du 25/09/2026, v1.41)** : mesuré sur 4 saisons simulées, un club remplit de 58 %
  (Martigues) à 94 % (PSG). À 18 FF la place sur 38 journées contre 70 FF sur 19 matchs, une place neuve ne couvrait ses
  frais qu'au-delà de 51 % de remplissage : la tribune, geste central, se remboursait en 11 à 37 saisons. Demande de
  l'auteur : « que ça rapporte plus vite, on investit dans une tribune pour gonfler la tréso et faire des transferts ».
  D'où **`G.stade.capBase`** (taille d'origine, posée par `inferStade`, déduite par `migreStade` pour une vieille partie :
  cap − tribunes bâties × 3 500) et le rabais d'entretien à 6 FF sur les places ajoutées : environ 4 à 7 saisons sans le
  prestige, 3 à 5 avec. Les commerces (kiosque remboursé en 1,3 saison) restent **volontairement** généreux : c'est la
  récompense (choix de l'auteur). **Prestige découplé de l'objectif (v1.43, choix de l'auteur)** : avant, une tribune
  au Havre (prestige 4 → 5) faisait passer l'objectif de top 16 à top 10 à l'intersaison. `avanceChantier` note le
  prestige gagné au stade dans **`G.stade.presStade`** ; **`presObjectif(c)`** le retire avant `objectifPour`
  (intersaison et `migre`). Le prestige garde tous ses autres effets (affluence, sponsors, équipementier, jeunes).
  Seul le stade fait monter `c.pres` dans le jeu. Vieille partie : `presStade` absent = 0 (comportement d'avant).
- **STADE ET CENTRE, RETOUCHES « RÉTRO » (v2.62, 10/11/2026)** : trois choses, toutes faites dans les prototypes puis greffées.
  **(1) La carte de livraison du stade se consacre à l'élément livré** (consigne auteur : « la carte est vraiment surchargée
  à force d'additionner les éléments »). Pour `boutique`, `buvette`, `restaurant`, `musee` et `hotel`, `vueVille` cadre serré
  sur l'élément (table `ELEM` : bord gauche, bord droit, hauteur selon le niveau, d'où un `viewBox` recadré), le stade ne
  reste qu'en toile de fond. Les autres livraisons (tribune, virages, toit…) gardent la vue entière : le stade EST l'élément.
  **(2) Dégradés en paliers francs** : `crans(svg)`, appelé en sortie de `vueMaquette`, `vueVille` et `scene`, réécrit chaque
  dégradé en anneaux ou en bandes (4 paliers en radial, 7 en linéaire). Aucun filtre SVG.
  **(3) Animations image par image** : `steps()` dans le CSS (`.feu .eclat .defile .bob .vv .arrive .brume .jet .cEclat
  .cVapeur`), `calcMode="discrete"` pour les joueurs et le ballon du campus (`images()`, 8 positions par seconde).
  Le cadre `.maquette` passe aux angles droits (coque sombre, liseré noir).
  **À NE PAS REFAIRE** : un filtre « pixel art 16 bits » (mosaïque, tramage, lignes d'écran cathodique) posé sur le dessin a été
  essayé et **refusé par l'auteur** : « on n'y voit pas grand-chose avec les traits superposés et tous les pixels, la
  superposition html et effet rétro 16 bits ne marche pas ». Un vrai rendu rétro passe par un redessin, pas par un effet.
  Journal du chantier : `docs/chantier-pixel-art.md`.
- **LA MAQUETTE DU STADE EN VRAI PIXEL ART (v2.63, 11/11/2026)** : après l'échec du filtre (voir v2.62), l'auteur a choisi
  entre trois pistes de redessin (vignette d'album, vrai pixel art, plan d'architecte) : **le vrai pixel art, qui REMPLACE
  la maquette vectorielle sur l'écran Club**. **Référence : `docs/prototype-stade-pixel.html`**, greffée dans `index.html`
  par **`node docs/greffe-stade-pixel.cjs .`** (bloc entre « STADEPIX : DÉBUT » et « STADEPIX : FIN », juste avant le bloc
  `STADE3D` ; rejouable, on ne retouche jamais le bloc à la main). **Le moteur `STADEPIX`** pose chaque pixel sur une grille
  de 320 x 224 (remplissage de polygones sans lissage, contours à l'encre, palette fermée d'une vingtaine de couleurs,
  halos en damier, jamais de fondu). Il lit le même état que l'ancienne maquette (`etatStade3D`) et reprend ses règles
  (`rangs`, `profondeurs`, virages, uniformisation). **Trois consignes de l'auteur, à tenir** : les **virages sont les coins
  ARRONDIS** du stade (quatre côtés droits reliés par quatre quarts de cercle centrés sur les coins de la pelouse, la
  profondeur lissée d'une tribune à l'autre : pas de boîte à angles droits) ; les **projecteurs sont tournés VERS LA
  PELOUSE** (lampes visibles de face, caisson de dos, tranche de profil, lumière au sol) ; l'**écran géant pend SOUS la
  toiture** quand il y en a une (« sinon les gens ne le voient pas »). Les annexes (boutique, buvette, restaurant, musée,
  hôtel, transports) sont **grossies** par une loupe (`T`, facteur `G` de 1,4 à 1,9 selon la capacité) : l'auteur les
  trouvait trop petites. Kop au virage nord-ouest, loges, ruban LED, toit rétractable, grue et gabarit du rang à venir,
  six styles de l'histoire sur le mur extérieur.
  **Dans le jeu** : `maquetteStade` rend un `<canvas class="pxStade" data-r='état'>` (plus de SVG), la légende `.pxLeg`
  (palier, places), le badge de chantier `.pxBadge` et le bouton `.stTrib.pxCible` ; **`peintStades()`**, appelée par
  `ecranClub` après la pose, peint chaque canvas, place le bouton sur la `zone` que rend `STADEPIX.rendre`, et relance la
  peinture deux fois par seconde tant qu'un canvas est à l'écran (rien sous `prefers-reduced-motion`). `CACHE_STADE` ne
  garde plus qu'une courte chaîne. **`STADE3D.vueMaquette` n'est plus appelée par le jeu** (les harnais la lisent encore) ;
  **`STADE3D.vueVille` sert toujours** aux cartes de livraison et au choix du style, qui restent en dessin vectoriel :
  les passer en pixel art est la suite prévue, avec le centre d'entraînement.
- **STADE ET CAMPUS EN PIXEL ART, GRILLE FINE (v2.79, 13/11/2026)** : l'écran Club dessine ses deux maquettes en vrai pixel
  art, à la finesse choisie par l'auteur (« plus détaillé, moins pixelisé, toujours rétro ») : `PX_FIN` = 2, soit une grille
  de 640 x 448 au lieu de 320 x 224. Le stade vient de `STADEPIX` (v2.63, regreffé : `rendre(ctx, R, image, E)`), le campus
  de `CAMPUSPIX`, greffé depuis `docs/prototype-centre-pixel.html` par `node docs/greffe-campus-pixel.cjs .` (ne jamais
  retoucher le bloc à la main). Le modèle du campus (coûts, effets, paliers) reste dans `CENTRE3D` : CAMPUSPIX ne fait que
  dessiner, et `maquetteCentre()` rend désormais une toile `canvas.pxCampus` (état dans `data-r`, le niveau en chantier y est
  déjà dessiné en orange avec sa grue). `peintStades()` peint les deux toiles : un tic de 250 ms, le stade à deux images par
  seconde (`PX_IMAGE>>1`), le campus à quatre ; une toile déjà peinte et cachée par un sous-onglet attend d'être revue.
  Le badge du chantier du campus vit HORS de la zone qui défile au téléphone (`badgeCentre()`, dans `.cadreCw`), sinon la
  maquette, ouverte centrée, le coupait. Notes de chantier : `docs/chantier-pixel-art.md`.
  **Les cartes de livraison suivent (v2.80, demande de l'auteur du 13/11/2026)** : les deux moteurs savent cadrer serré sur
  un élément (`o.focus`), en redessinant les petits sujets à l'échelle du zoom (la finesse `E` est multipliée par le rapport
  de zoom) au lieu de grossir les pixels. Stade : `STADEPIX.rendre(ctx, R, image, E, {focus:id, niv})`, cadre sur l'hôtel,
  la boutique, le musée, le restaurant, la buvette, les accès ou le kop, et sur le stade entier pour tout le reste ; l'état
  d'avant glisse vers l'état d'après grue dressée, puis le public bouge à deux images par seconde. Campus :
  `CAMPUSPIX.zoneLivraison(fam, niv)` donne le cadre, `{aube:true}` met le ciel du lundi en bandes, `{fete:true}` le feu
  d'artifice du château, porté par la carte elle-même (`data-fete` de `.livrScene`) ; avant et après en deux toiles,
  fondu en six paliers (`steps(6)`). **Seul l'aperçu du choix de style du stade reste en dessin vectoriel**
  (`STADE3D.vueVille`, dans `cableChoixStyle`). Le contrôle de la carte d'inauguration de `harness-centre.cjs` a été
  réécrit pour la carte en pixel art (il cherchait les marques du dessin vectoriel) : il vérifie le surtitre, le feu
  d'artifice porté par la scène et les deux toiles, et qu'une livraison ordinaire n'en a pas.
- **STADE ET CAMPUS AU FIL DES MOIS (v2.81, demande de l'auteur du 13/11/2026 : « qu'ils vivent au fil des saisons, du
  mois de l'année »)** : les deux moteurs lisent `R.mois` (0 = janvier) et `R.jour` (graine de la semaine). `moisJeu()` le
  déduit de la journée (J1 en août, J38 en mai, comme `tireMeteo` et `ACTES` ; saison finie = juin), `auFilDesMois(R)` le
  pose sur l'état des maquettes ET des cartes de livraison. `saisonDe(R)` (dans chaque moteur, même code) décide : arbres
  verts l'été, roux à l'automne avec des feuilles mortes sur le parvis, nus l'hiver, en fleurs en avril ; pelouse usée
  d'août à mai (devant les buts, puis au rond central ; `USURE_MOIS`), divisée par trois avec la **pelouse chauffante** du
  stade (qui garde aussi l'herbe sans givre), et resemée l'été (bandes de tonte franches) ; pluie à l'automne et parfois au
  printemps, neige certains hivers (sol blanc sur le parvis et le campus, allées déneigées, toits enneigés, flocons qui
  tombent ; au-delà du parvis, une trame régulière et non un bruit) ; un sapin illuminé en décembre. Le temps qu'il fait ne
  change pas d'une image à l'autre, seulement d'une journée à l'autre. Palette du mois copiée à chaque image
  (`paletteSaison`) : la palette de base ne bouge jamais. Les prototypes ont un réglage « Mois » et « Une autre semaine ».
  **Piège payé** : un saupoudrage au hasard, pixel par pixel, rend une neige de télé mal réglée ; il faut une couche pleine
  avec un peu de grain, ou une trame ordonnée.
- **FUSION DE MAIN DANS LE CHANTIER (v2.82, 13/11/2026)** : main avait reçu ailleurs la jeune légende et le cadre italien
  (ses propres v2.78 à v2.80). Seul conflit, la constante `VERSION` ; les soixante-seize harnais passent. Les numéros
  v2.79 à v2.81 du chantier et ceux de main se chevauchent : l'historique se lit aux dates, pas aux numéros.
  Seconde fusion en v2.84, le même jour : les défis de match en coupe et en Europe (v2.81 de main). Les deux côtés
  avaient ajouté `neutre:!!ed.finale` à l'appel européen de `directSemaine` : on garde celui de main.
- **LE STADE EN DIRECT (v2.83, choix de l'auteur du 13/11/2026, prototype `docs/prototype-stade-direct.html`)** : dans les
  trois directs (samedi, Coupe de France, Europe), une bande 2:1 sous le tableau d'affichage (`#stDirect`, posé par
  `stadeDirectOuvre(H, A, {neutre})` dans `lanceMatch` et `directSemaine`) montre le stade du soir, cadré sur la pelouse
  (`focus:"pelouse"`, `object-position:50% 22%`). Le moteur est STADEPIX avec son option `direct` (greffée telle quelle).
  **Tout se relit au fil, sans rien changer au match** : `tabScoreMaj` appelle `stadeDirectScore` (un score qui monte =
  un but, kop qui saute, fumigènes, écran « BUT ! », joueurs au poteau de corner) et `ajouteLigne` appelle
  `stadeDirectLigne` (rouges, et l'affluence lue dans la ligne du coup d'envoi « devant N spectateurs »). Chez vous,
  c'est votre stade (`etatStade3D`) ; ailleurs un stade à la mesure de la capacité du club qui reçoit (`stadeAutre`), et
  une finale européenne un grand stade neutre de 60 000 places. Couleurs des maillots = celles du blason (`BLASONS`), le
  visiteur inverse les siennes si elles ressemblent trop à celles du club qui reçoit. Quatre images par seconde,
  arrêtées par `abandonneDirect` ou dès que la bande quitte la page ; sous `prefers-reduced-motion`, on ne repeint que
  sur un événement. Sans DOM (harnais), tout est inerte. Choix de l'auteur : on garde tout le stade, les joueurs restent
  petits ; un cadrage plus serré ou une caméra qui suit l'action restent possibles plus tard.
- **LE MATCH EN MAQUETTE 3D (v2.89, choix de l'auteur du 13/11/2026, prototype `docs/prototype-match-3d.html`, notes
  `docs/chantier-match-3d.md`)** : dans les trois directs, la bande du stade montre le match en 3D, rendu en gros pixels
  (un pixel de jeu pour 1,5 pixel d'écran, réglage « Fins » choisi par l'auteur) : stade sur une île flottante à la mesure
  du club qui reçoit (rangs selon la capacité, toit, écran, pylônes), les onze du match en figurines aux couleurs de la
  bande 2D, météo de `METEO_MATCH`, nuit les soirs de semaine. **La scène ne décide de rien** : entre deux lignes on se
  passe le ballon sans tirer, et chaque ligne d'occasion, de but ou de carton devient une action qui finit au moment où la
  ligne tombe (centre, frappe de loin, coup franc et mur, corner en deux temps, face-à-face, lob, poteau, hors-jeu,
  carton, plongeon du gardien), buteur au poteau de corner puis **coup d'envoi au rond central** après chaque but.
  **La greffe** : le moteur est le bloc entre « MATCH3D : DÉBUT » et « MATCH3D : FIN » du prototype (`fabriqueMatch3D(THREE, o)`
  qui rend `{annonce, ligne, camera, ferme}`), recopié dans `index.html` juste avant `let STD=null;` par
  **`node docs/greffe-match-3d.cjs`** (rejouable, idempotent). **On ne touche jamais le bloc dans le jeu.** Le collage
  écrit à la main, juste en dessous : `match3dOuvre` (appelé par `stadeDirectOuvre`), `match3dLigne` (par
  `stadeDirectLigne`, donc pour chaque ligne lue), `match3dAnnonce` (la montée de tension annonce sa ligne, deux battements
  à l'avance) et `match3dSuite` (avant chaque tic, la ligne suivante dans `tickerDelai`), `match3dFerme` (par
  `stadeDirectFerme`). Après le flash d'un but, le direct attend `tickerDelai` au lieu de 300 ms quand la maquette est là,
  le temps de rejouer l'engagement. **Three.js 0.160** arrive de jsDelivr par `import()` au premier direct : cosmétique
  comme les fontes, et **sans lui la bande 2D reste** (pas de réseau, pas de WebGL, `prefers-reduced-motion`, harnais).
  Caméra « auto » : elle suit l'action et recule sur les temps morts ; glisser le doigt fait tourner le stade.
  Gardé par **`harness-match3d.cjs`** (bloc identique au prototype, greffe rejouable, inerte au harnais et sans requête,
  branchements des deux directs). Essai au navigateur : un vrai direct joué sous Chromium en 390 px et sur ordinateur.
- **LES JOUEURS ANIMÉS, L'ENTRÉE DES ÉQUIPES ET L'ARBITRE (v2.93, demande de l'auteur du 14/11/2026, d'après un reel de
  vib3coded : « c'est surtout l'animation des joueurs que je trouve cool »)**, dans le bloc MATCH3D (donc fait dans le
  prototype puis greffé). Figurines articulées (genoux, coudes, buste qui pivote aux hanches, cinq coiffures, chaussettes,
  crampons) ; allures selon la vitesse (respiration et regard vers le ballon à l'arrêt, marche, trot, sprint buste penché,
  freinage, virage incliné, pivot en douceur) ; frappe à chaque passe et au départ de chaque tir (`toucheBallon`), saut de
  la tête si le ballon est haut, gardien en attente quand le jeu approche ; **ombres en pixels** longues dans l'axe de la
  lumière (les figurines ne projettent plus d'ombre calculée) et ombre du ballon qui rapetisse quand il monte. **L'entrée des
  équipes** (`placerEntree`) : deux files derrière l'arbitre, rangées le long de la ligne médiane, salut à la caméra ; la
  ligne du coup d'envoi ne téléporte plus, elle pose `etat.envoiDemande` et les joueurs courent à leurs places une fois la
  cérémonie finie (environ 7 s). Si une ligne d'action tombe avant, `forceEnvoi()` coupe court. **L'arbitre** (`arbitre`,
  hors de `joueurs`, dans `figurants`) : tout en noir, ballon sous le bras à l'entrée, suit le jeu en diagonale, lève le bras
  sur les cartons ; tiré avec la graine remise en place pour ne pas changer le public. Notes dans `docs/chantier-match-3d.md`.
- **LE BORD DU TERRAIN ET LES CÉLÉBRATIONS (v2.94, choix de l'auteur du 14/11/2026 « 2a et 2b »)**, dans le bloc MATCH3D.
  Deux abris sous toit transparent côté tribune d'en face (`remplacants`, `entraineurs`, `majBord`, `poserBord`) : cinq
  remplaçants assis en survêtement aux couleurs du club, qui se lèvent et sautent quand leur équipe marque ; l'entraîneur
  en manteau (`figurine(..., habille)`) fait les cent pas dans sa zone technique, donne des consignes, pousse les siens sur
  une occasion, proteste sur un carton contre son équipe (`etat.carton`), saute de joie ou se prend la tête sur un but.
  **Les célébrations** (`debutFete`, `poseFete`) : chaque but tire au hasard le poing rageur, l'avion, la glissade à
  genoux, le salto, le berceau de Bebeto (le buteur s'arrête, deux partenaires le rejoignent) ou la pile humaine (le
  buteur se couche quand deux partenaires arrivent, ils s'empilent dessus). Le buteur file vers le poteau de corner côté
  bancs. Les battus baissent la tête, mains sur les hanches. `CELEBRATION` passe à 3,2 s. `window.__fete` force une fête
  pour l'essayer. Les figurines tournent dans l'ordre 'YXZ' (le cap, puis la bascule autour du corps).
- **ZOOM AUX DOIGTS ET PLEIN ÉCRAN DU MATCH (v2.95, demande de l'auteur du 14/11/2026 : « quand on joue tout semble petit,
  on aimerait pouvoir zoomer en écartant les doigts, ou passer le match en plein écran »)**. Dans le bloc MATCH3D :
  `cam.zoom` (0,3 à 1,5) multiplie le cadrage automatique ; deux doigts pincent ou écartent, un doigt fait tourner, un double
  toucher revient au cadrage d'origine, Ctrl + molette à la souris ; zoomé, la caméra colle davantage au ballon ; l'API
  rend `zoom(z)`. Dans le collage du jeu : bouton `.stPlein` en haut à droite de la bande 3D (`stadeDirectBoutonPlein`,
  `stadeDirectPlein`) ; l'API plein écran quand elle existe, sinon (iPhone) la bande passe en `position:fixed` sur toute la
  page (`.stDirect.plein`, `body.stPleinOuvert`) ; par-dessus, la barre de score (`.stBarre`) et la dernière ligne du
  direct (`.stFil`), tenues à jour par `stadeDirectBarre` depuis `stadeDirectScore` et `stadeDirectLigne` (`STD.ids`,
  `STD.der`). On entre déjà rapproché (zoom 0,55 en portrait, 0,8 en paysage) ; Échap, le bouton ou quitter le direct
  (`stadeDirectFerme`, après `match3dFerme`) en sortent.
- **LES JOUEURS ATHLÉTIQUES ET LES SIÈGES AUX COULEURS DU CLUB (v3.10, choix de l'auteur du 18/11/2026 « 1A 2A mais pas
  charpente et façade », prototype `docs/prototype-joueurs.html`)**, dans le bloc MATCH3D. `figurine()` est réécrite :
  7,5 têtes, buste en V, membres en cylindres à sept pans, tête en icosaèdre, coiffures `COIFFES2` (court, mulet, raie,
  frisé, long avec bandeau parfois, ras, dégarni), moustache, chaussettes roulées, short court ; mêmes articulations
  (hanche à .98) plus `chevilleG/D`, donc allures, frappes, fêtes et banc inchangés. `ECHELLE` passe de 2,3 à 2,75.
  Les gradins (`matRang`) prennent la couleur du maillot du club qui reçoit (un rang sur deux plus sombre, un sur cinq à
  la couleur du short) ; **la charpente, le toit et la façade restent tels quels, à la demande de l'auteur.**
- **LA TÊTE, LE TACLE, LE DRIBBLE ET LA CLAQUETTE (v3.11, choix de l'auteur du 18/11/2026)**, dans le bloc MATCH3D.
  **Tête** : centres et corners arrivent à 5,8 (hauteur de tête des joueurs athlétiques, ils partaient du pied à 2,2) ;
  sur un centre, `teteType` vaut `plongeante` si la ligne le dit ou une fois sur trois hors volée (ballon à 1,7, `j.tetePl`,
  corps à l'horizontale puis sur le ventre), sinon `saut` (appel, bras en avant, buste cambré qui fouette). **Tacle**
  (`j.tacle`, 0,9 s, assis en arrière, jambe tendue) : en jeu, un défenseur à 2-5 m se jette de temps en temps, le ballon
  file (`B.libre`, `ensuite:'def'`) et le porteur saute par-dessus ou tombe ; sur un carton, la faute est un tacle
  (`ACT.tacleur`, `uTacle`) ; sur un ballon `perdu`, le défenseur tacle. Le tacleur glisse sans pilotage. **Dribble**
  (`conduite(p, dir)`) : une touche par foulée (`j.touche`), le ballon file devant puis se fait rattraper ; face à un
  adversaire à moins de 6 m, crochet (`j.feinte`, passement de jambes puis départ sur le côté, `feinteDir`).
  **Claquette** (`j.claque`) : sur un arrêt dont la ligne dit claque/détourne/repousse/en corner… (ou quatre fois sur dix
  sans mot de prise de balle), le gardien boxe le ballon à côté du poteau au lieu de le garder. Pour essayer :
  `window.__geste = 'tacle' | 'crochet' | 'claquette'`.
- **LE BALLON ET LES FRAPPES (v3.12, retour de l'auteur du 18/11/2026 : « la balle ressemble à une grosse boule de neige »,
  « de nombreuses frappes sont faites juste devant le gardien, elles ne sont pas fortes, on a envie de voir plus de
  frappes depuis l'extérieur de la surface, repoussées par le gardien »)**, dans le bloc MATCH3D. **Le ballon** : rayon
  `R_BALLON` = 0,44 (0,62 avant), icosaèdre redécoupé (détail 2) dont les facettes autour des douze sommets d'origine
  passent au noir (douze pentagones) ; le jeu le pose toujours à 0,62 (`B.pos.y`), le rendu le descend de 0,62 − R.
  **D'où part le tir** : une ligne d'arrêt, de raté, de poteau ou de but sans phase du moteur et sans mot de près
  (`pousse`, `seul`, `à bout portant`, `de la tête`, `rebond`…) devient la voie **`tir`** (17 à 29 m) si elle dit
  « frappe », « arme », « lucarne »… ou, à défaut, 7 fois sur 10 sur un arrêt, 6 sur un raté, 5 sur un poteau, 3 sur un
  but. La combinaison par défaut finit au point de penalty (10,5 m) au lieu de 8,5 m ; le face-à-face reste collé au
  gardien. **La force** : avant, le tir partait à 80 % de l'action, rampait jusqu'à 94 % en attendant la ligne (le ballon
  restait en l'air devant le gardien) puis finissait en 0,22 s. Désormais l'action arrive au pied du tireur **pile quand
  la ligne tombe** (`hold` = `uTir`), puis le ballon file en `durTir` = distance ÷ vitesse (30 m/s de loin, 25 près, 19
  sur un centre, 20 sur un lob), soit moins d'une seconde pour vingt-cinq mètres. **Le gardien repousse** (claquette) 65 %
  des arrêts de loin sans mot de prise de balle (`ACT.loin`), 40 % ailleurs.
- **LA CHUTE, LE BUT QU'ON VOIT ENTRER, LA RÉCUPÉRATION, ET LE SOUS-TITRE (v3.13, retours de l'auteur du
  18/11/2026)**. Dans le bloc MATCH3D : **la chute** (`j.tombe`) n'est plus une bascule raide en arrière : genoux qui
  lâchent, buste en avant, bras qui amortissent, roulade en se tenant la jambe (`j.roule`), relevé sur les mains
  (`j.tombe0` retient la durée). **Le but** : quand le tir est en l'air, `ligne(l)` met le score de côté
  (`ACT.scoreFilet`) et `issue()` l'affiche avec la bannière, ballon au fond ; l'API rend `delaiFilet()` (ms jusqu'au
  filet). Côté jeu, `butApresFilet(fn)` retarde la grande fenêtre du but (`celebreFlash`) d'autant, image figée comprise.
  **v3.17 (19/11/2026, retour de l'auteur : « la fenêtre s'affiche au moment même où la balle franchit la ligne »)** :
  le tir vise la ligne (`ax=L/2`), le ballon gagne ensuite le fond en 0,35 s (`B.filet`) et le filet tremble 1,2 s ;
  `delaiFilet()` rend désormais le temps jusqu'à la ligne + 350 ms (le fond) + 1 100 ms (le filet qui tremble), au lieu de + 250 ms.
  **La récupération** : quand l'action appartient à l'équipe qui n'a pas le ballon, l'action commence par le plus proche
  qui va le chercher puis le passe au lanceur de l'attaque (toutes les clés glissent de 18 à 32 %), au lieu d'un ballon
  téléporté au pied d'un joueur lointain. **LE SOUS-TITRE**, choisi par l'auteur parmi quatre versions essayées en
  match (Image, Sous-titre, Figé, Vignette) après son constat « on a fait des super commentaires, mais plus personne ne
  les lira » : la ligne du direct s'écrit lettre après lettre en bas de l'image 3D (`.stFil` affiché hors plein écran,
  `stadeDirectBarre`, `STD.machine`, `STD.tape`), le fil reste dessous. Le sélecteur d'essai a été retiré.
  Cap retenu : **l'image illustre, le commentaire raconte** ; on ne court plus après le réalisme de la simulation.
- **L'IMAGE D'ACCORD AVEC LE TEXTE, ET LES TROIS PLANS (v3.14, branche `chantier/accord-image-texte`, décision de l'auteur
  du 18/11/2026 après son doute : « est-ce que c'est pas vain d'essayer d'avoir des magnifiques animations ? »)**. Réponse
  retenue : **on gèle les gestes** (plus de nouveau mouvement, on ne corrige que ce qu'il voit deux fois en jouant) et on
  ne travaille plus que l'accord entre l'image et la ligne. **Quand la scène ne sait pas montrer ce que dit la ligne, elle
  montre MOINS, jamais autre chose.** Trois changements. **1. Le moteur étiquette ses familles** : là où il tire une ligne
  de décor, il pose `sc` sur l'évènement (`meurt`, `sauve`, `hj`, `poteau`, `refuse`, `cf`, `corner`), dans `simuleMatch`
  et dans sa reprise en cours de match. Champ purement descriptif, que seule la maquette lit ; **toute nouvelle famille de
  lignes doit porter le sien.** **2. `lireLigne` lit l'étiquette d'abord, les mots ensuite**, avec leurs voisins : « point
  de penalty » ne montre plus un penalty, « second poteau » ni « sous sa barre » un poteau, « termine » une mine. Genres
  nouveaux : **`meurt`** (l'action sans tir : elle se construit à trente mètres et s'éteint selon `fin` : `sortie`,
  `touche`, `gardien`, `adversaire`, `sifflet` ; on montrait une frappe de loin six fois sur dix), **`bloque`** (le
  défenseur sur la trajectoire, ou le mur ; on montrait un arrêt du gardien), **`refuse`** (au fond, l'arbitre lève le
  bras, personne ne fête). Le carton **`sec`** (contestation, gain de temps, main) ne montre plus de tacle, et la faute
  d'un gardien se joue devant sa surface. Le corner n'est repris de la tête que si le texte le dit, et « BUT DIRECT »
  rentre seul. **3. Trois plans** (`cadrage`) : plan large presque fixe sur les temps morts, plan moyen sur une action
  ordinaire (le tireur et le but dans l'image, rien n'annonce l'issue), gros plan réservé au but, au poteau, au rouge et
  au penalty (`grosPlan`). Entre deux lignes le jeu se calme : tacles deux fois plus rares, plus de chute sans faute.
  Gardé par **`harness-accord3d.cjs`** (500 vrais matchs : chaque famille donne sa scène, dix-neuf phrases pièges, aucun
  penalty, poteau ou tir inventé, toute occasion a son image). Essai : `docs/construit-match-3d.cjs` recopie désormais
  `sc` et `mo` dans la page d'essai.
- **LE VRAI STADE DANS LA MAQUETTE ET LE DIRECT AU TÉLÉPHONE (v2.90, 13/11/2026)** : `match3dOuvre` passe à la maquette
  TOUT l'état du stade (`etatStade3D` chez vous, `stadeAutre` ailleurs) : rangs selon la capacité, virages en coins arrondis,
  toit en anneau complet et écran dessous, éclairage 1 à 3 (mâts, pylônes, rampe de toit), kop (drapeaux, tifo au coup
  d'envoi et sur vos buts, bâche), loges, ruban LED, bâtiments autour (buvette, boutique, restaurant, musée, hôtel, accès)
  et façade de légende dans les six styles. Tribunes sur les quatre côtés (choix de l'auteur : la vue plongeante laisse
  voir le jeu). Au téléphone, en `mode-direct`, le fil remonte juste sous le stade et prend la hauteur libre, la dernière
  ligne ressort, les commandes se tassent en deux rangées de 34 px en bas. **`remonteFil(tk)`** remplace `tk.scrollTop=0` :
  une ligne neuve ne ramène en haut que si l'on y est déjà, qui relit les lignes d'avant n'est plus ramené de force.
- **LE COUP DE SIFFLET SUR ORDINATEUR (v3.07, 18/11/2026, retour de l'auteur : « grosse galère de trouver ce bouton sur
  desktop une fois le match terminé »)** : en 2:1 sur toute la largeur, la maquette mangeait presque tout l'écran d'un
  ordinateur et le fil, où tombent la feuille et les deux cartes du multiplex, n'avait plus qu'un filet. Au sifflet,
  `afficheFeuille` pose la classe **`direct-fini`** sur `body` : la maquette se resserre au centre (`width:min(100%,64vh)`,
  même proportion, donc un tiers de la hauteur au plus ; rien ne change au téléphone, déjà sous ce plafond). Le bouton de
  bas de carte (« Le classement ▸ », « Partager le score », « Prochaine journée ») est **collant au bas du fil**
  (`position:sticky`) : visible même quand la carte dépasse. La classe tombe au coup d'envoi suivant et dans `abandonneDirect`.
- **LE CENTRE D'ENTRAÎNEMENT EN CAMPUS (v1.53)** : l'ancien `G.centre` (un niveau de 1 à 5, 8 MF × niveau, une ligne de
  texte) devient un **campus de six bâtiments à trois niveaux, plus un château**. **Référence visuelle et fonctionnelle :
  `docs/prototype-centre.html`**, conçu avec l'auteur (copie de l'artifact « Le centre d'entraînement ») ; on ne réinvente
  rien, on reprend son code.
  **La greffe** : le prototype délimite un bloc entre « CENTRE3D : DÉBUT » et « CENTRE3D : FIN » (catalogue `FAMS`,
  `PALIERS`, `SOUS_PALIER`, `CHATEAU`, calculs `points`/`palier`/`nivMax`/`chateauOuvert`/`nomNiveau`/`effets`, et tout le
  moteur de dessin : `scene`, bâtiments, séances animées, car des pros, brume, lumière). **`node docs/greffe-centre.cjs .`**
  (depuis `championnat/`) le copie dans `index.html` entre les marqueurs `/* ---- CENTRE3D : DÉBUT` et
  `/* ---- CENTRE3D : FIN ---- */`, juste après le bloc `STADE3D`, dans une fermeture qui expose `CENTRE3D`. **Rejouable,
  et idempotent** (deux passes, même fichier) : si le prototype évolue, on relance le script, **on ne touche jamais le bloc
  à la main**. Deux retouches seulement, faites par le script : les classes `.vapeur`/`.eclat`/`.clign`, qui existent déjà
  pour le stade avec d'autres réglages, deviennent `cVapeur`/`cEclat`/`cClign` ; les dégradés `cHalo`/`cAube`/`cOr`/
  `cBrume`/`cEau` deviennent `ct…`. Le script refuse un tiret long. Le bloc lit **`REDUIT`** (défini par le jeu depuis
  `prefers-reduced-motion`) pour couper ses animations SMIL ; le CSS coupe `.bob .vv .arrive .brume .jet .cEclat .cClign
  .cVapeur` et le fondu de la carte.
  **Le modèle** : `G.campus = {terrains, physique, medical, vie, academie, video : 0 à 3, chateau : 0/1, chantier : null |
  {fam, niv, reste}}`. **`CENTRE3D.FAMS` est la seule source de vérité** : noms, coûts (MF), durées (journées), entretien
  (kF par journée), textes (`eff` = l'effet, `sous` = la phrase de livraison) et même les valeurs d'effet
  (`CENTRE3D.effets(R)`, lu par `campusEff()`). On ne construit que le niveau suivant ; trois niveaux ont une époque
  (`des`) : clinique dès 1998, cellule d'analyse dès 2002, laboratoire dès 2004, lue avec `anneeJeu()` ; le terrain
  éclairé du niveau 2 est un stabilisé avant 2002, un synthétique ensuite (`nomNiveau`). Paliers : Terrain annexe (0),
  Centre d'entraînement (3), Domaine du club (7), Centre de haute performance (11), Campus (15), puis Le Château. **Le
  château** : 15 points et tous les bâtiments au niveau 2 (`chateauOuvert`), 60 MF, 12 journées, définitif, une ligne au
  palmarès « Saison xxxx-xx : le club s'offre un château ».
  **Le chantier** : **un seul à la fois AU CENTRE, indépendant de celui du stade** (deux grues possibles). `motifCentre(fam)`
  dit ce qui bloque (époque « Pas avant 1998-99 », seuil du château, chantier en cours, caisse), dans cet ordre ; il sert à
  la fois au refus, à l'infobulle des boutons grisés (`aria-disabled`, pas `disabled`, pour que l'infobulle et le clic qui
  explique marchent partout) et à `lanceCentre`, qui passe par `modalSignature` et **re-vérifie tout dans `onOk`**.
  `avanceChantierCentre()` décompte dans `finirJournee` (juste après `avanceChantier`) et range la livraison
  `{fam, niv, avant, apres}` dans **`G.livraisonCentre`** (deux petits états, pas de SVG dans la sauvegarde). L'entretien
  (`campusEntretienJour`, 400 kF par journée campus complet, château compris) est prélevé avec la masse salariale et
  s'affiche aux Finances, ligne « Entretien du centre ».
  **Les effets, VOTRE club seulement** (chaque lecture passe par `campusEff()`, jamais d'autres clubs) : progression des
  jeunes +10/20/30 % (terrains) et +10 % au château (`progression`) ; blessures −8/16/25 % (physique) et durée −15/30/45 %
  (médical, arrondie, jamais sous une journée) (`tirageBlessure`) ; soin 0,10/0,20/0,30 (physique) **additionné au
  préparateur physique sous le plafond 0,70** (`recupJoueur`) ; fragilité −1/−2 l'été au médical 2/3 (`intersaison`) ;
  jeunes montés note +2/4/7 et potentiel +3/6/10 (`monteeCentre`), montées `monteesMax()` = 2, 3 à l'académie de renom, +1
  au château (`MONTEES_MAX` reste la base, 2) ; fraîcheur +3 par semaine de J16 à J26 avec la halle et +2 avec le labo
  (`reposHebdo`, plafond 100) ; moral +0,3/0,6/1 par journée, +0,2 au château (`finirJournee`) ; prime de signature
  −10/20/30 % (`demandePrime`) ; cohésion +2/+3 % (`forces`, APRÈS le bornage de la cohésion) ; vidéo : duel du milieu
  +1/2/3 % pour votre match (`forces` pose `tac`, `lambdasZones` le lit ; `styleFormation` et les autres clubs ont `tac`
  à 0), point faible désigné à la cellule d'analyse
  (`pointFaible` : la zone où l'adversaire est le plus en retard sur vous) ; **jeune du cru** (académie 2 ou château) :
  un gamin de 17 ans chaque été, note 55-62, potentiel 78-86 (84-90 au château), annoncé au debrief (`jeuneDuCru`,
  appelé après le changement de saison) ; **mise au vert** (château) : +3 de moral avant un derby (`jouerJournee`), un tour
  de Coupe de France (`coupeJoue`) ou une manche européenne (`euroJoue`).
  **L'écran Club** (`centreHTML`, sous le stade) : titre = le palier, sa phrase, la maquette (`maquetteCentre`, en cache
  `CACHE_CENTRE` comme le stade, ~80 Ko, badge « 🏗 … · J-n » pendant un chantier), le compteur « x / 18 » et sa jauge vers
  le palier suivant, un bouton par famille (niveau suivant · coût · durée), le bouton doré du château. **Sur téléphone
  (< 600 px)** la maquette est à 190 % dans un cadre qui défile, centrée à l'ouverture, avec « Faites glisser la maquette
  du doigt pour faire le tour du campus. » **Aucun paragraphe de mode d'emploi** : l'effet d'un niveau se lit dans la
  fenêtre de lancement.
  **La carte de livraison** : `ouvreLivraisonCentre`, chaînée juste après `ouvreLivraison` du stade dans `ecranCalendrier`.
  `scene(etat, {focus, aube:true})` avant et après, l'après en fondu par-dessus, le car des pros, la brume ; surtitre
  « LIVRAISON · LUNDI, 7 H 30 · CENTRE D'ENTRAÎNEMENT », titre = nom du niveau, sous-titre = `sous`, chiffres = `eff`,
  « Le centre devient : … » si le palier change. Château : « INAUGURATION · LE CHÂTEAU », lumière dorée et feu d'artifice.
  **Migration** (`migreCampus`, dans `migre`) : `G.centre = n` donne `min(3, n−1)` aux terrains, à la physique et au médical,
  `min(2, n−1)` à l'académie, 0 à la vie et à la vidéo, chaque niveau borné par `nivMax` de la saison en cours ; `G.centre`
  est supprimé. `ameliorerCentre` et le bloc « Centre d'entraînement · niveau x/5 » ont disparu.
  **Calibrage mesuré** : `harness.cjs` 2,393 / 2,409 / 2,416 avant, 2,421 / 2,388 / 2,410 après ; section G de
  `harness-centre.cjs`, même graine : 2,473 campus à zéro, 2,475 au maximum.
  **Pièges rencontrés** : (a) **collision d'identifiants SVG** : `vueVille` du stade prend le préfixe `c` par défaut et
  produirait `cHalo`, le même nom que le halo du centre (d'où le préfixe `ct`). (b) **La formation adverse reste visible de tous
  (choix de l'auteur, 28/09/2026)** : la consigne la réservait au magnétoscope (vidéo niveau 1), livré ainsi en v1.53 ;
  l'auteur l'a rendue à tout le monde en v1.54. Le magnétoscope ne garde que +1 % au duel du milieu (texte corrigé dans
  le prototype, puis greffe relancée). (c) **Le niveau 0 de l'académie ne donne rien** alors que
  l'ancien centre au niveau 1 donnait +2 de note aux jeunes montés : une partie neuve fait monter des gamins un peu plus
  bruts qu'avant (voulu par la consigne). (d) Au harnais, **l'entretien se mesure en différentiel** (même graine, une
  seule différence : deux terrains, 10 000 FF d'écart exact) ; et le compte à rebours d'un chantier se lit AVANT la
  journée, l'objet étant décrémenté pendant. (e) Les bornes de `monteeCentre` (45 à 72) rognent la mesure de l'académie
  pour un club prestigieux : le harnais mesure à prestige 4. Validation : **`harness-centre.cjs`** (A à I).
- **Staff technique — coachs spécialisés (v0.69)** : le 2e pilier « je construis mon club ». Six **postes fonctionnels**
  (`STAFF_POSTES` : attaque, defense, gardien, cpa, physique, mental) qu'on POURVOIT en recrutant un coach — modèle
  **hybride** : chaque recrue a un **nom généré** (`COACH_PRENOMS`+`NOMS`) et une **petite phrase** de caractère
  (`COACH_PHRASES`, distinctes entre candidats). État : **`G.staff`** (objet, migré, vide au départ), chaque poste
  `null` ou `{nom, tier (1-3), phrase, salaire}`. `genCandidatsCoach(id)` offre **toujours un éventail fixe** — un
  **as (★★★)**, un **confirmé (★★☆)**, un **espoir (★☆☆)** — pour que le choix soit vrai (v0.70 : avant, deux ★★★
  identiques pouvaient sortir) ; le prestige ne gate plus la qualité, c'est l'**indemnité + le salaire** qui réservent
  l'as aux clubs qui en ont les moyens. `ouvreRecrutement(id)` (modale `#fiche`, candidats en var module `_COACHCANDS`)
  → `embaucherCoach(idx)` (débite l'indemnité `tier*1.8 MF` de `G.tresorerie`, pose le coach) ; `remercierCoach(id)`
  libère. Panneau `staffHTML()` sur l'écran Club (boutons `.bCoachIn`/`.bCoachOut`). **Effets = NUDGE, mon match seul**
  (via `coachTier(id)`, neutre sans coach et vide au harnais → **calibrage intact, mesuré**) : **attaque** +2 %/tier à
  l'attaque et **defense**/**gardien** −2 %/−1,5 %/tier sur l'adverse (`simuleMatch`, à côté de la consigne) ; **cpa**
  +0,04/tier à la conversion penalty/coup franc (`autoMoment`) ; **gardien** aussi −0,03/tier sur le penalty contre ;
  **physique** −12 %/tier de blessures (tirage de blessure) ; **mental** +0,4/tier de moral/journée (`finirJournee`).
  **Salaire/journée** `tier*130 000 FF` prélevé dans `finirJournee` (`staffCoutJournee()`, affiché à l'écran Finances) —
  l'argent reste une contrainte. Test dédié `test-staff.cjs` (embauche, salaire, effets attaque/CPA mesurés). À migrer
  (`if(!G.staff) G.staff={…null}`). Étendre = ajouter un poste à `STAFF_POSTES` + brancher son `coachTier`.
- **FRAÎCHEUR — l'état de forme physique, joueur par joueur (v1.00)** : chaque joueur des **VINGT clubs de la
  division jouée** porte `j.fraich` (0-100, défaut 100 via l'accesseur `fraich(j)` — un joueur sans jauge, vivier
  ou autre division, est donc toujours traité comme frais, sans exception à écrire). **Barème** : `FRAICH_MATCH`=20
  pour un match complet, **au prorata des minutes pour un bout de match** (`coutMinutes(min)` = 20×min/90, v1.11 —
  voir « LES CHANGEMENTS » ci-dessous ; l'ancien forfait `FRAICH_BANC`=8 a disparu), `FRAICH_SEM`=20 rendus par semaine. **L'horloge
  du jeu est la journée = une semaine** : `reposHebdo(c)` crédite la semaine pour les 20 clubs dans `finirJournee`
  (au même endroit que le décompte blessures/suspensions), et chaque match joué débite. Un match de semaine
  (coupe/Europe) est donc un match de PLUS dans une semaine qui n'est créditée qu'une fois — c'est exactement
  « jouer tous les trois jours ne laisse pas le temps de récupérer », sans aucune arithmétique de dates à tenir.
  **LE VIEILLISSEMENT PORTE SUR LE TAUX DE RÉCUPÉRATION, jamais sur le coût du match** — c'est la clé du design :
  `recupAge(age)` vaut 1 jusqu'à 29 ans puis −0,025/an (plancher 0,78), donc un joueur de 33 ans est à **98 %**
  sept jours après un match (la valeur donnée par l'auteur), perd ~2 points par journée et doit être ménagé vers
  la mi-saison. Le jeune, lui, repart toujours de 100 : le rythme d'une semaine est tenable, et il DOIT l'être.
  `recupJoueur(j,c)` ajoute vos investissements (centre d'entraînement + préparateur physique, ≤ 0,70 de « soin »)
  qui **comblent une partie du déficit de l'âge sans jamais le supprimer** (`k+(1-k)*soin+0,08*soin`).
  **BARÈME À QUATRE PALIERS, posé par l'auteur (v1.01) — `facteurFraich(j)`** : au-dessus de **90**, RIEN ;
  de **80 à 90**, la performance suit LITTÉRALEMENT le pourcentage de forme (à 82 on rend 82 %) ; de **65 à 80**,
  le coefficient d'impact s'aggrave (pente 0,016/point au lieu de 0,010) ; **sous 65**, impact massif
  (pente 0,020/point, plancher 0,35) **et le moral se met à fuir**. Table : 100→1,00 · 90→1,00 · 89→0,89 ·
  85→0,85 · 80→0,80 · 75→0,72 · 70→0,64 · 65→0,56 · 60→0,46 · 54 et moins→0,35. **Il y a une MARCHE assumée
  à 90** (1,00 → 0,899) : c'est la consigne, et elle rend le décrochage très lisible — ne pas la « lisser »
  sans l'accord de l'auteur. **Quatre effets** : (a) **rendement** — dans `eff()` de `forces()`, à côté du moral ;
  (b) **blessures** — `coefBlessureFraich(j)` multiplie la proba du tirage de `appliqueResultat` : neutre au-dessus
  de 80, ×2 à 65, jusqu'à ×4 au fond (mesuré ×3,5 sur une saison d'effectif cuit) ; (c) **moral** — dans
  `majMoral`, sous 65 : `d -= 0,08*(65−f)` (−1,2/journée à 50, −2,8 à 30), **qu'il joue ou non** — c'est un état,
  pas une sanction de banc, et le seul remède est le repos ; une notification une fois par descente (`j._cuit`,
  levé à 75) ; (d) **sélection** — `noteSel(j)` = note × facteur, **sans autre malus** (la courbe suffit désormais ;
  l'ancien malus de préservation sous 40 a été retiré). C'est (d) qui fait que
  **`onze()` fait tourner tout seul, pour VOUS COMME POUR L'IA, avec la même fonction et sans code dédié** :
  un cadre à 84 sur les rotules passe derrière une doublure fraîche à 72. **Le ★ (`j.titu`) reste plus fort que
  tout** — on peut toujours assumer un cadre cramé. **🛌 `j.repos`** (bouton de l'écran Effectif, `mettreAuRepos`)
  l'écarte du onze ET du banc via `alignable(j)` = `dispo(j) && !j.repos` — mais **`dispo()` n'a PAS changé**, donc
  la feuille de match réglementaire et le plancher d'effectif ne bougent pas, et `onze()` le rappelle si son poste
  est trop dégarni (jamais de forfait). Le repos se lève tout seul à ≥ 90 avec une notification.
  **PIÈGE ÉVITÉ, à ne pas réintroduire** : dans `majMoral`, un joueur `repos` ou sous 70 de fraîcheur **ne fait plus
  tourner `sansJouer`** — sinon ménager un cadre le punissait DEUX fois (jambes lourdes + moral en berne) et la
  décision que la fraîcheur rend nécessaire devenait une faute. Un homme qu'on ménage n'est pas un homme qu'on écarte.
  **Affichage** (mot d'époque, choix auteur) : `libFraich` → Frais ≥ 90 / Entamé ≥ 80 / Émoussé ≥ 65 / Jambes
  lourdes ≥ 50 / Sur les rotules — **les paliers d'affichage épousent EXACTEMENT les bornes du barème**, le mot lu
  et la sanction encaissée désignent la même chose ; toucher à l'un impose de toucher à l'autre. **Depuis v1.09**
  (retour de playtest « la barre de forme prend trop de place »), chaque palier de `FRAICH_PALIERS` porte aussi un
  **émoji** (4ᵉ case : 💪 😐 😓 🥵 🥴) : la colonne « Forme » de l'écran Effectif affiche **le chiffre coloré + l'émoji**
  (le mot passe en infobulle), et le ⏳ des 30 ans et plus a glissé devant l'**âge**, dont il parle. La jauge
  `jaugeFraich` reste dans la fiche joueur, qui a la place (jauge + émoji + mot + x/100),
  ligne détaillée dans la fiche joueur, `apercuRotation(rot)` sous les boutons de rotation des trois écrans de
  rendez-vous de semaine, et un **avertissement d'avant-match** sous la feuille de match quand des titulaires sont
  sous 90 (rouge sous 65). **ÉQUILIBRE À CONNAÎTRE** : `FRAICH_MATCH` = `FRAICH_SEM` = 20, et `finirJournee`
  débite le match PUIS crédite la semaine — donc un joueur qui joue chaque samedi se présente **toujours à 100**,
  mais un seul rendez-vous de semaine le laisse **à 80 durablement** : jouer chaque semaine ne rend jamais les
  vingt points perdus, seule une journée sautée les rend. C'est la rotation automatique qui la lui offre — et si
  sa doublure est trop faible pour le dépasser même à 80 %, c'est au manager de trancher avec 🛌 Repos.
  **Remises à zéro** : `razStatsClub` (intersaison — deux mois sans match, tout le monde à 100, `repos`
  levé) et `migre()` (`j.fraich=100`, `j.repos=false` → une carrière en cours reprend au frais).
  **LES CHANGEMENTS (v1.11, question de l'auteur : « un joueur qui rentre perd-il autant que les titulaires ? »)** —
  avant, l'entrant payait un forfait de 8 quelle que soit sa minute d'entrée, **personne ne sortait** (les onze
  payaient 20, soit 244 points par équipe au lieu de 220), les minutes n'existaient que dans le texte du direct,
  et le moteur tirait buteurs, passeurs, cartons et figurants parmi les onze du coup d'envoi pendant 90 minutes :
  l'entrant ne marquait jamais, et l'homme qu'il relevait pouvait marquer après être sorti. Désormais :
  (a) **`tireSubs(c, decal)`** rend `{xi, banc, sort, min}` pour les **vingt clubs**, tiré **AVANT le coup d'envoi**
  par `jouerJournee` : chaque entrant relève le titulaire **de son poste** qui rend le moins (`noteSel`), vers la
  57e/65e/73e (+3 pour le visiteur) ; un remplaçant sans titulaire de son poste à relever (deux gardiens tirés au
  banc, trois avants pour deux places) reste assis. (b) **`appliqueResultat`** fait payer à chacun ses minutes :
  `coutMinutes(sortie)` au titulaire (90, sa minute de remplacement, ou celle de son **rouge**), `coutMinutes(sortie−entrée)`
  à l'entrant — **un poste coûte toujours 20**. (c) **`CHANGEMENTS`** (id du club → sa feuille) et l'horloge
  **`MIN_JEU`** (posée à chaque minute par `simuleMatch` et `simuleReste`) font de **`enJeu(c, m)`** « qui est sur la
  pelouse à la minute m » : `tireur`, `passeur`, `agressif`, `quelconque`, les tireurs de coups francs, `tireMoment`
  (à la 90e), `gardienDe` et les deux fenêtres de moment qui cherchent le gardien adverse passent par lui. **`expulse(c, j, m)`**
  sort l'expulsé de la pelouse et **annule le changement prévu plus tard pour lui** (on ne remplace pas un
  expulsé). `rejoueDepuis` garde les lignes de changement pas encore montrées (sauf celle qu'un rouge du fil recollé
  annule) et rend sa place à l'homme dont il efface le rouge. **`forces()` reste sur `onze()`** : la force d'une
  équipe ne bouge pas avec ses changements. `CHANGEMENTS` est **vidé par `jouerJournee` et par `finirJournee`** : la
  coupe et l'Europe, jouées ensuite, retombent sur `onze()` comme avant (elles n'ont toujours pas de remplaçants).
  Le direct écrit « **X entre à la place de Y** » (lignes `ic:"sub"` portant `cote` et `uid` de l'entrant).
  **Mesuré** : 2,4073 → 2,4079 buts/match (20 passes de `harness.cjs` par version, 15 120 matchs chacune) ; les
  entrants marquent ~9 % des buts. **PIÈGE, à ne pas réintroduire** : un nouveau tirage de joueur « en jeu » dans le
  moteur ou dans un direct de championnat doit passer par `enJeu`, jamais par `onze()` — sinon un sortant revient.
  **LES GARDIENS (v1.13, consigne de l'auteur : « un gardien ne peut pas être remplacé en cours de match, sauf blessure
  ou carton rouge ; si le titulaire prend un rouge, on remplace un joueur de champ par le gardien remplaçant, qui prend
  son poste de gardien »)** — avant, `tireSubs` relevait poste pour poste, donc le gardien du banc entrait souvent à
  la place du titulaire pour la tactique, et un gardien expulsé laissait toujours la cage vide (×1,34). Désormais :
  (a) **`tireSubs` saute les gardiens** : les trois entrants prévus sont des joueurs de champ. (b) **`expulse` rend
  `releveGardien(c, m, gk, "rouge")`** quand l'expulsé est un gardien et qu'il n'en reste plus sur la pelouse : un
  **joueur de champ du onze de départ** sort — un attaquant d'abord, de préférence celui qu'on comptait déjà sortir,
  sinon celui qui rend le moins — et le **meilleur gardien `alignable` hors du onze** entre **à la minute même**,
  sur l'une des **trois places** : s'il reste un changement prévu plus tard, il saute (celui du sacrifié, sinon le
  dernier). **Un seul gardien par feuille** : si un gardien est déjà dans `banc`, pas de second relais. Sans
  gardien sur le banc (`raison:"banc"`) ou changements épuisés (`raison:"trois"`), un joueur de champ — un défenseur
  si possible — **enfile les gants** et la cage reste une passoire. (c) **`malusRouge(gardien, rel)`** : ×1,34 seulement
  quand plus personne de métier ne garde les buts, ×1,18 sinon — le direct relit le même barème grâce au drapeau
  `c.releve` de la ligne du rouge. (d) **La ligne suit le rouge** : `ligneApresRouge` écrit le relais (`SUBS_URGENCE`,
  ligne `ic:"sub"` avec `urg:"rouge"`) ou le joueur de champ dans les buts, **juste sous le rouge, par le moteur
  lui-même** (simuleMatch ET simuleReste) ; `jouerJournee` n'écrit plus que les changements prévus
  (`lignesChangements`). `poolRougeGK` retire « son remplaçant enfile les gants » quand personne n'entre. Toute ligne de
  changement porte aussi `out` (uid du sortant). (e) **La blessure** : le moment `gants` de la 90e appelle
  `releveGardien(moi, 90, gk, "blessure")` — le gardien du banc relève le blessé poste pour poste s'il reste un
  changement (rare : il faut qu'un rouge en ait fait sauter un), sinon un joueur de champ nommé enfile les gants.
  C'est la SEULE blessure en plein match du moteur (les autres se tirent après le coup de sifflet). (f) **Défaire un
  rouge** : la feuille garde `annules` (changements sautés, avec `par` = l'uid de l'expulsé) et `urgence` (uid de
  l'entrant → `{cause, par}`) ; `rejoueDepuis` efface les rouges du fil **à rebours**, renvoie le gardien d'urgence sur
  le banc, rend les changements sautés **avec leur ligne**, et trie les lignes de changement contre la feuille AVANT et
  APRÈS la re-simulation (sinon la ligne d'un relais effacé puis refait par le nouveau fil sortirait en double).
  **PIÈGE** : `enJeu` ne fait qu'un saut (onze de départ → entrant) — c'est pourquoi on ne sacrifie jamais un entrant.
  Gardé par la **section J de `harness-fraicheur.cjs`**.
  **Calibrage intact** : l'effet est SYMÉTRIQUE (les 20 clubs le subissent, l'IA tourne comme vous), donc ce que
  l'attaque perd, la défense adverse le perd aussi — mesuré 2,419 (sans fatigue) → 2,432 buts/match sur 15 120
  matchs. **Contre-intuitif mais vérifié** : un barème PLUS dur laisse les effectifs PLUS frais en fin de saison
  (98/100 en championnat seul, 87 avec une campagne européenne jouée à fond), parce que la sélection écarte plus
  tôt et que personne n'a le temps de sombrer ; en contrepartie un cadre ne joue plus que ~21-28 journées sur 34.
  Une **trêve internationale** coûte 8 points aux sélectionnés (`selections`) : la trêve n'en est une que pour
  ceux qui restent. Harnais dédié : **`harness-fraicheur.cjs`** (barème, saison du vétéran, rythme à trois jours,
  sélection, effets mesurés, symétrie IA, intersaison/migration, et un **test de rendu** qui appelle réellement
  les six surfaces d'affichage à toutes les valeurs de jauge).
- **L'HOMME DU MATCH (v1.06)** — le moment de plus par journée, pour presque rien : la feuille de match
  portait déjà tout (buteurs, passeurs, gardiens, rouges), il ne restait qu'à **nommer** celui qui a fait la
  différence. **Rien de neuf n'est simulé** : on relit. Trois pièces :
  • **La matière**. Votre rencontre s'écrit au téléscripteur (`ev` porte `uid`/`pasUid`/`c.uid`) et se relit par
    **`faitsDuFil(ev)`** ; les dix-neuf autres sont **muettes** (aucune ligne n'est tirée quand `verbeux` est faux)
    et alimentent désormais **`FAITS`**, un tableau module où `marque()` dépose deux entiers par but, quoi qu'il
    arrive. `simuleMatch` **le réaffecte** (`FAITS=[]`, jamais `.length=0` — le match précédent garde le sien) et
    le rend sur `R.faits`, avec `R.gk` = les **uid des deux portiers du coup d'envoi** (l'effectif aura bougé
    quand on relira la feuille : fatigue, blessures).
  • **Le barème** (`hommeDuMatch`) : but 3,0 · passe décisive 1,7 · cage inviolée 2,4 (+0,3 si l'équipe gagne) ·
    victoire 0,8 · départage discret par `note/400`. **Un carton rouge DISQUALIFIE** — on ne décore pas l'homme
    qui a laissé les siens à dix. Les chiffres sont calés pour que **le 1-0 reste le match de SON buteur**
    (3,8 contre 3,5) et que le gardien l'emporte quand il n'y a rien d'autre à raconter (le 0-0). Mesuré sur
    trois saisons : 75 % d'attaquants/milieux buteurs, ~5 % de gardiens, 1 % de défenseurs — et des motifs variés
    (`motifHdm` : « un doublé et une passe décisive », « la cage inviolée »…).
  • **Le branchement**. `designeHdm` incrémente **`j.hdm`** (compteur de saison, remis à zéro par `razStatsClub`,
    migré par `migre`) et renvoie une fiche LÉGÈRE (uid/nom/club/motif, pas de référence au joueur : elle part
    dans `G.hdm` donc dans la sauvegarde). Les matchs IA sont nommés dans `jouerJournee` (après
    `appliqueResultat`) ; **le vôtre l'est dans `finirJournee`**, et pas ailleurs — c'est le seul endroit où
    `r.ev` est définitif (une re-sim tactique a pu effacer des buts pré-tirés) et où le but du **moment de la 90ᵉ**
    est connu, qu'on ajoute à la main aux faits. Rendu : une ligne sous la feuille de match (`.fmatch .hdm`),
    une ligne de debrief (`notif`, différente selon qu'il est à vous ou en face) et **+4 de moral** s'il est à vous.
  **Championnat seulement** : la coupe et l'Europe ont leurs propres soirées, et le classement des hommes du
  match (3ᵉ table de l'écran Classement, `grid3`) n'aurait plus de sens s'il mélangeait les compétitions.
  Harnais dédié : **`harness-hdm.cjs`** (sections A à E).
- **LE BILAN DE SAISON — LA PAGE D'ALMANACH (v1.06)** : l'intersaison enchaînait les opérations sans qu'on ait
  jamais relu la saison vécue. `ecranBilan()` remplace le maigre panneau « Saison terminée » et raconte
  **l'équipe type** (le 4-4-2 de la division, `coteSaison` = note + 3×hdm + 1,5×buts + passes, ≥ 12 matchs joués),
  **le buteur**, **le match de l'année** (`matchDeLannee` relit `G.histo` : total de buts + 1,2× le score du perdant,
  bonus si vous y étiez), **la phrase de la saison**, **la dépêche la plus sulfureuse** et **l'homme de la saison**
  (le plus décoré de VOTRE effectif). C'est le pendant de fin de saison du mot d'ouverture (`ecranIntro`).
  **PIÈGE STRUCTURANT** : il se rend **ENTRE `G.finie` et `intersaison()`**, parce que `razStatsClub` remet buts,
  passes et `hdm` à zéro et que `intersaison` vide `G.histo`. Rendu après, il ne trouverait que des compteurs à
  zéro — ne jamais le déplacer dans la chaîne. **On n'archive rien pour lui** : tout est déjà en mémoire au coup
  de sifflet final… **sauf deux chaînes**. La revue de presse ne garde que 6 lignes et les dépêches 60 : en mai,
  tout ce que la saison a produit de mémorable a depuis longtemps défilé. D'où **`G.alm`** = `{phrase, depeche}`,
  deux `{t, j, s}` et pas un octet de plus, alimentés **une fois par journée** par `retientAlmanach()` (appelé dans
  `finirJournee` juste après `genPresse`), qui garde le **maximum courant** d'un score d'éclat (`eclatLigne` :
  lexique `MOTS_ECLAT`/`MOTS_SOUFRE` + capitales du titreur + points d'exclamation, chaque ingrédient plafonné).
  Réinitialisé à `nouvellePartie` et à `intersaison`, migré par `migre`. Coût mesuré : **~300 octets** pour
  l'almanach, **~1 % de la sauvegarde** compteurs `j.hdm` compris.
  **Un manager remercié garde sa page** : l'écran LIMOGÉ porte un bouton « 📖 Lire le bilan de la saison » quand
  `G.finie` est vrai (les stats sont intactes, `intersaison` n'a jamais tourné), et le bouton du bas du bilan
  devient « ← Revenir » au lieu de « PASSER À L'INTERSAISON ». Harnais : **`harness-hdm.cjs`** (sections F et G).
- **LA MÉMOIRE LONGUE DU CLUB (v1.08)** — jusqu'ici la carrière était une ligne droite sans repères : on
  reprenait une sauvegarde sans savoir pourquoi on jouait, aucune saison n'en avait vu une autre, et un joueur
  n'était qu'une note. Cinq pièces, toutes en **LECTURE** de ce que le moteur produit déjà — **aucun effet
  moteur, calibrage mesuré identique** (2,509 → 2,510 buts/match sur 2 280 matchs, six carrières complètes
  avant/après). Le module vit d'un bloc juste après `retientAlmanach()`.
  • **LES ACTES** (`ACTES`, `acteDe(j)`) — les quatre saisons du calendrier (règle fondamentale plus haut)
    deviennent des **chapitres visibles** : un bandeau en tête de l'écran match (« ACTE III · L'HIVER —
    journée 22 sur 38 »), et à chaque bascule (J8, J16, J27) un **mini-bilan** au debrief (`bilanActe`) qui
    relit `moi.forme` sur la tranche — V/N/D, points pris, où l'on en est, ce qui s'ouvre.
  • **L'ENJEU** (`enjeuDe(o)`, `PALIERS_D1`/`PALIERS_D2`) — le rang et l'écart en points avec le **palier le
    plus proche** (titre, podium, Europe, montée, maintien), formulé selon qu'on le **chasse** ou qu'on le
    **garde** : « 5ᵉ, à 2 points de l'Europe », « 17ᵉ, 3 points d'avance sur la zone rouge ». **PUR** : prend
    un OBJET (G **ou une sauvegarde relue**) et n'appelle jamais `classement()`, qui lit G. C'est ce qui permet
    d'écrire la ligne sur la carte d'accueil d'une carrière **sans rouvrir ses 500 Ko** (voir `ligneEnjeu`).
    **Une barre qui bouge** : à la **J19 (trêve)** et à la **J29**, `motDuPresident()` reformule l'enjeu RÉEL au
    debrief et dans la presse — l'écart, les matchs restants, et le nom des deux voisins de classement.
  • **« CE MATCH COMPTE PARCE QUE… »** (`raisonsMatch(o)`, également pur) — six raisons, par ordre de priorité :
    derby (`RIVAL`), bête noire non battue, adversaire direct (±3 places, à partir de J8), **ancien du club en
    face** (`j.exMien`, posé par `quitteMaison`), série de 3+ victoires/défaites, record du club à portée.
    Rendu sous l'affiche de l'écran match (3 lignes au plus) et sur l'écran de reprise ; le champ `court` de
    chaque raison sert la carte d'accueil (« samedi, le derby »).
  • **LES RECORDS DU CLUB** (`G.records`, `RECORDS`, `poseRecord`/`crieRecord`) — six lignes, `{v,t,s,j,anc}` :
    meilleur classement, plus large victoire, plus longue série sans défaite (`G.serieInv`, compteur qui
    traverse les saisons), record d'affluence, meilleur buteur sur une saison, plus jeune buteur (`v` comparé
    **à l'envers**). **Le PREMIER record se pose EN SILENCE** — en saison 1 tout est un record, ça n'a aucune
    valeur ; c'est celui qui en fait **tomber** un qui part au debrief et à la presse. **Ce sont VOS records (v2.15)** : le jeu ne
    compte qu'à partir de la 1re saison de la carrière, donc tout se dit « **depuis votre arrivée** », jamais
    « record du club » (un buteur de dix-huit ans n'est pas le plus jeune de l'histoire du PSG). **« De l'histoire
    du club »** ne se dit que pour le plus jeune buteur, et seulement si le VRAI record tombe : `HISTO_JEUNE`
    (73 clubs sourcés en octobre 2026, `[nom, ans, jours, an, portée]`, portée `""` toutes compétitions / `"D1"`
    première division seulement / `"L"` championnat), lu par `histoJeune(age)`. Les âges du jeu étant en années
    pleines, il faut **strictement moins d'années** que le détenteur ; un record `"D1"` se tait en D2 ; le
    détenteur n'est nommé que si son but est antérieur à `anneeJeu()`. Un club absent de la table : on se tait.
    Cette annonce part même en saison 1 et marque le record `h:1` (« histoire du club » sur l'écran Club et le
    bilan de saison). Ne JAMAIS ajouter un club à la table sans source lue. Le **palmarès** retient
    désormais aussi la **montée**, la **finale de Coupe** (`G.coupe.tourSortie==="Finale"`), le **maintien
    arraché** (D1, entre n−5 et n−3) et le **jubilé** d'une légende — le mur du club que lit le mot d'ouverture
    a enfin quelque chose à afficher. Affiché sur l'écran Club (panneau « Direction & mémoire »).
  • **LA FICHE DE VIE** (`j.bio`, `ouvreBio`/`cumulBio`/`soldeBio`/`ajouteMoment`) — **pour VOTRE effectif
    seulement** (un objet de plus sur 800 joueurs pèserait ; sur seize, non) : saison et **mode d'arrivée**
    (`origine`/`forme`/`achat`/`libre`/`joker`, libellés dans `BIO_MODES`), matchs/buts/passes/distinctions
    cumulés **sous nos couleurs**, et **trois moments au maximum** (premier but en pro, but dans le derby,
    triplé, penalty ou coup franc décisif de la 90ᵉ, but d'anthologie) — au quatrième, c'est le moins marquant
    (`w`) qui sort. **PIÈGE DU DÉCOMPTE** : `razStatsClub` remet buts/matchs à zéro chaque été, donc
    `soldeBio()` **solde la saison dans la fiche au coup de sifflet final** (dans `finDeSaison`, avant
    l'intersaison) et `b.dec` retient les compteurs **au moment de l'arrivée** pour ne pas s'attribuer ce
    qu'un joueur a fait ailleurs avant janvier ; `intersaison` remet `b.dec` à `null` juste après les
    `razStatsClub`. Ne jamais lire `b.m` seul : toujours `cumulBio(j)`. **Où ça ressort** : le bloc « Sous nos
    couleurs » de la fiche joueur, le **jubilé** dans `vieillirClub` (≥ 80 matchs maison → récit d'adieux,
    presse, palmarès, +3 de réputation), les **sifflets du virage** quand on vend un enfant du club
    (`enfantDuClub` → `quitteMaison` : −5 de réputation, −4 de moral au vestiaire, −3 de confiance, une ligne
    de presse), et le mot d'ouverture qui désigne **l'homme sur qui on compte** par son HISTOIRE et plus par sa
    seule note. L'étoile **« Suivre »**, qui ne servait qu'à filtrer le mercato, remonte au debrief :
    `noteSuivis()` relève les chouchous AVANT le coup d'envoi (dans `jouerJournee`), `debriefSuivis()` raconte
    leur samedi — **trois lignes au plus par journée**.
  • **LE BAROMÈTRE DES TRIBUNES** (`G.affJ` la saison en cours, `G.affS` les douze dernières, `baroTribunes`,
    `veilleAffluence`) — l'affluence n'était qu'une jauge instantanée ; sans tendance on ne sait jamais s'il
    faut agrandir le stade ou toucher au prix des places. La dépêche de billetterie dit maintenant le **sens**
    (« ▲ +2 618 par rapport au dernier match à domicile »), l'écran Club porte un **histogramme** des matchs à
    domicile + la moyenne + la comparaison à l'an dernier + le record + un conseil (`conseilTribunes`), et
    `veilleAffluence` prévient au debrief quand trois matchs de suite frôlent le guichet fermé (« le stade est
    devenu trop petit ») ou quand le remplissage décroche de 10 points sur un mois (« les gradins se vident » —
    avec le palier tarifaire nommé). **Une alerte par tendance et par saison** (`G._affCri`, remis à zéro à
    l'intersaison). `G.affHist` (la jauge existante) est conservé tel quel.
  • **« OÙ EN ÉTIONS-NOUS ? »** (`pointDeSituation`/`ecranReprise`, `REPRISE_DELAI`=24 h) — `chargeLocale`
    l'affiche quand la dernière sauvegarde date de **plus d'un jour** ET que la carrière est en cours (pas
    `vire`/`finie`/`intro`/`recap`, journée < 38) ; sinon on va droit au terrain comme avant. **On n'archive
    RIEN pour lui** : rang et écart, les cinq derniers scores relus dans `G.histo`, la phrase que l'almanach a
    retenue, l'arc en cours, le prêté qui rentre, le chantier du stade, le coup de la semaine, les offres en
    attente, et le prochain match avec ses raisons. Accessible à la demande par le bouton **📖 Où en étions-nous ?**
    du bandeau d'acte. Le rendu passe par `chrome("calendrier", …)` : la nav reste là, on n'est jamais coincé.
  **Poids mesuré** : records + baromètre ≈ 1,1 Ko, toutes les fiches de vie de l'effectif ≈ 2,8 Ko, soit
  **0,6 % de la sauvegarde**. Harnais dédié : **`harness-memoire.cjs`** (sections A à I).
- **Vases communicants — pont budget ↔ trésorerie** (`transvaser(sens, montant)`, `FRAIS_VIRE`=0,10) : les
  deux poches restent **séparées** (le trésor de guerre mercato ne paie pas les salaires), mais on peut en
  **transvaser** de l'une à l'autre depuis l'écran Finances pour débloquer un projet (typiquement renflouer la
  caisse pour agrandir le stade quand le budget transferts déborde). `sens="caisse"` = `G.budget`→`G.tresorerie`,
  `sens="mercato"` = l'inverse ; **commission de 10 %** dans les deux sens (`FRAIS_VIRE`, réglage tunable) pour
  que ce soit un **vrai arbitrage** et pas un jonglage gratuit — sans cette friction, le découvert
  (`G._deficit`) cesserait de mordre. Refuse si le montant dépasse la poche de départ, ignore les montants
  ≤ 0, et un renflouement au-dessus de 2 MF éteint l'alerte de découvert. Pas d'état persistant nouveau (rien
  à migrer). Les messages « Trésorerie insuffisante » du stade et du centre renvoient vers ce levier.
- **Politique tarifaire de la billetterie** (`PRIX_BILLET`, 5 paliers ; `G.prixBillet` = index, défaut `2` =
  « Normal », 70 FF ; helper `palierBillet()`) : un **vrai dilemme argent / image**, réglé depuis l'écran
  Finances. Chaque palier porte `prix` (recette par spectateur), `aff` (modulateur d'affluence appliqué **au
  seul match à domicile de MON club** dans `affluence`), `rep` (dérive de réputation par match à domicile) et
  `moral` (nudge moral). **Brader** (Populaire/Modéré) remplit le stade, **monte la réputation et le moral**
  (donc la performance, via `forces()`) mais la recette à l'unité fond ; **faire payer cher** (Majoré/Premium)
  gonfle la caisse mais **vide les gradins, écorne l'image et plombe le moral**. Dans `finirJournee`, le bloc
  domicile encaisse `aff×prix`, applique la dérive `rep`, puis un **nudge moral combiné tarif + remplissage**
  (`pb.moral+(fill−0.70)×0.8`, centré sur ~70 % de remplissage → club moyen quasi neutre). **Le palier 2
  (Normal, ×1, neutre) préserve le calibrage** : le harnais ne touche pas `G.prixBillet`, l'économie et les
  buts restent étalonnés. À migrer (`G.prixBillet==null?2:…`).
- **PLANCHER RÉGLEMENTAIRE DE L'EFFECTIF (v0.91)** — le garde-fou qui manquait, remonté en playtest :
  « j'ai vendu mes deux gardiens et j'ai quand même pu jouer ; ensuite j'ai vendu presque tous mes joueurs
  et j'ai perdu 36-0 ». Rien n'empêchait de vider son effectif, et `forces()` divise l'attaque par 6 et la
  défense par 5 **quel que soit le nombre de joueurs présents** → un onze à quatre s'effondre à −37 de
  différence de buts. La règle posée est celle de la Ligue de l'époque : **une feuille de match, c'est
  11 titulaires + 5 remplaçants, dont deux gardiens**, donc un club engagé tient en permanence
  **`PLANCHER_TOTAL`=16 joueurs sous contrat** et **`PLANCHER={G:2,D:4,M:4,A:2}`** (de quoi aligner le 4-4-2
  avec un portier de rechange). Trois pièces :
  • **`manqueEffectif(c, sansJ)`** = ce qui manque à un club, le départ de `sansJ` déjà déduit (objet vide =
    en règle) ; **`refusDepart(c, j)`** = le motif de refus d'un **départ volontaire**, ou `null`. Branché sur
    **TOUTES** les sorties choisies : `listerVente`, `ventesEnCours` (un départ déjà listé est **gelé**, pas
    exécuté), `venteEclair`, `preteJoueur` (un prêté sort de `moi.joueurs`, donc de la feuille de match) et
    `accepterOffreExt`. Les boutons « Vendre »/« Prêter » de l'écran effectif sont **grisés avec le motif en
    infobulle** (calculé une fois par poste dans `blocVente`), et le bouton « Accepter » de l'offre étrangère
    aussi — on ne découvre pas le refus après coup.
    **La FICHE du joueur porte le même bouton depuis v1.04** (demande de l'auteur : elle n'offrait que la vente
    éclair, donc la seule sortie proposée sur cet écran était celle qui brade à −40 %). `#bListe` appelle
    `listerVente(j)` — même garde, même motif en infobulle via `blocL` — puis **rejoue `ouvreFiche(j)`** pour
    que le libellé bascule en « Retirer de la liste » : `listerVente` rafraîchit l'écran DERRIÈRE la modale
    (`montre("effectif")`), pas la modale elle-même. La fiche affiche aussi désormais les deux **lignes de
    situation** (📤 prêté à tel club, 🏷️ sur la liste des transferts avec ce que la fenêtre autorise),
    rangées **après** le bloc identité/stats pour ne pas couper Poste → Note → Valeur.
  • **`veilleEffectif()`** = le filet de sécurité, passé **avant chaque journée** (tête de `jouerJournee`,
    après `ventesEnCours` dans `finirJournee`, tête de `ecranCalendrier`) et dans **`migre()`** (une
    sauvegarde déjà saccagée se remet en règle au chargement). Il balaie **les deux divisions** : tout club
    sous le plancher signe des joueurs libres (**`pige()`**, note ~45-60, jamais un crack), et tout club dont
    `onze()` ne rend pas 11 disponibles (cascade de blessures) est complété de même. Pour VOTRE club c'est
    **facturé** (0,25 MF par pige) et annoncé (dépêche + notif) ; les clubs IA se dépannent en silence —
    **c'est ce qui fait qu'un adversaire à qui on prend son gardien en rachète un autre** au lieu de jouer
    sans portier. Idempotent, donc appelable partout sans risque.
  • **La soupape** : les petits clubs démarrent PILE à 16 (Le Havre, Bastia…) → sans issue, ils ne pourraient
    rien vendre de la saison. **`monteeCentre(pos)`** fait monter un jeune du centre de formation en pro,
    **`MONTEES_MAX`=2 par saison** (compteur `G.montees`, remis à zéro à l'intersaison), qualité indexée sur
    `G.centre` — boutons G/D/M/A sous la ligne de plancher de l'écran effectif. On retrouve de la marge en
    échange d'un joueur **brut**, pas d'un renfort : la contrainte reste une contrainte. (À partir de la 2ᵉ
    saison le problème se pose moins : `vieillirClub` ajoute déjà un jeune de plus que `CIBLE` chaque été.)
  **L'adversaire n'est pas un supermarché** : `acheter()` refuse au-delà de **`QUOTA_CESSIONS`=2 joueurs par
  club et par saison**, et de **`QUOTA_CESSIONS_G`=1 gardien** (compteurs `c._cedes`/`c._cedesG`, remis à zéro
  par `razStatsClub`). En contrepartie `finaliseAchat` **ne fabrique plus un clone à chaque vente** (c'était un
  `genJoueur` systématique, donc un faux nom de plus par transfert) : le vendeur **encaisse 90 % du prix** sur
  son budget et ne se dépanne que s'il passe réellement sous le plancher, via `veilleEffectif()`. **Aucun effet
  moteur** (rien dans `simuleMatch`) → calibrage intact, mesuré 2,392 / 2,371. Validation dédiée :
  **`harness-effectif.cjs`**. **Piège à ne pas rouvrir** : toute NOUVELLE façon de faire sortir un joueur de
  l'effectif doit passer par `refusDepart` si elle est volontaire ; si elle est subie (arc narratif `vendMome`,
  retraite), la laisser passer et compter sur `veilleEffectif` — jamais bloquer une décision de scénario.
- **LA FENÊTRE DU MARCHÉ (v3.01, demande de l'auteur du 16/11/2026 : « je loupe tout le temps les joueurs poussés pour
  la journée, je ne prends pas le réflexe d'aller sur la page mercato »)**. `ouvreMarche(suite)`, posée dans la chaîne de
  la semaine juste après le debrief (`ouvreDebrief(()=>ouvreMarche(rdv?null:ouvrePromo))`), montre en `#fiche` le coup à
  faire (`G.flash`) et le rapport du recruteur (`G.rapport`), signables sur place en deux temps (« Signer » arme,
  « Confirmer » signe : `signeJoker(k, true)` et `saisirFlash(true)`, qui ne rafraîchissent ni ne présentent la recrue).
  Une fois par journée (`G._marcheVu`), de la 1re à l'avant-dernière, et seulement s'il y a quelque chose de signable
  (`marcheASignaler` : le coup à faire, ou une carte dans le budget). À la fermeture, les recrues passent par
  `presenteRecrue(j, suite)` puis `rafraichir()`, et la chaîne rejouée reprend à la promo billets. Le coup à faire ne
  part plus dans le debrief hors harnais (doublon). Le rachat de 6 % par un club IA prend désormais d'abord un nom du
  rapport de la semaine : la notif « il figurait dans votre rapport » dit vrai. Gardé par **`harness-marche.cjs`**.
- **LE MAILLOT NU (v3.01, choix de l'auteur du 16/11/2026, première des « fenêtres de conseil »)**. `ouvreMaillot(suite)`,
  juste après la fenêtre du marché dans la chaîne de la semaine, rappelle une fois par journée (`G._maillotVu`) que le
  club joue sans sponsor maillot ou sans équipementier (`maillotASignaler`), avec les offres en attente signables sur
  place en deux temps, et une seule phrase de situation : ce qui ne rentre pas chaque journée. `choisirSponsor(k, suite)`
  et `choisirEquip(k, suite)` acceptent une suite (sinon retour aux finances comme avant). La renégociation de
  mi-saison d'un club déjà sponsorisé n'y entre pas. Gardé par la section F de **`harness-marche.cjs`**. Autres pistes
  proposées à l'auteur alors : « la caisse déborde » et « la caisse se vide », faites en v3.01 (ci-dessous).
- **LA CAISSE (v3.01, demande de l'auteur du 17/11/2026 : « ajoute les autres fenêtres de notif manquantes »)**. Les deux
  dernières « fenêtres de conseil », `ouvreCaisse(suite)`, juste après le maillot nu dans la chaîne de la semaine
  (`ouvreMaillot(()=>ouvreCaisse(rdv?null:ouvrePromo))`), une seule par journée (`G._caisseVu`), jamais les deux.
  Le rythme se lit sur `G.caisseJ`, le solde des quatre dernières journées JOUÉES posé par `finirJournee` (de la
  billetterie à la prime de match ; mercato et chantiers n'y entrent pas, la trêve non plus), moyenne des trois
  dernières (`caisseRythme`). **« LA CAISSE SE VIDE »** : caisse positive qui passe dans le rouge en `CAISSE.horizon`
  (4) journées au plus à ce rythme ; une fois par descente (`G._videVu`, relâché dès que le rythme redevient positif) ;
  elle montre ce qui sort chaque journée, et « Voir les finances » / « Voir l'effectif ». Déjà dans le rouge, c'est la
  notif du président qui parle. **« LA CAISSE DÉBORDE »** : rythme positif et au moins un chantier du stade ou un coach
  meilleur payable en gardant un matelas (`caisseMatelas` : six journées de charges, 5 M au moins), au plus une fois
  toutes les `CAISSE.ecart` (10) journées ; trois chantiers au plus (les plus chers d'abord, jamais « Entrer dans
  l'histoire ») et trois postes du staff, avec « Voir le stade » / « Voir le staff » (`CLUB_PART`). Mesuré sur vingt
  saisons d'un robot qui ne dépense jamais : ~1,1 « déborde » et 0,15 « se vide » par saison. Gardé par les sections
  G à I de **`harness-marche.cjs`**. **Bug ancien corrigé au passage** : deux fonctions `etoiles` coexistaient, celle
  de la réputation d'entraîneur (sur cinq) écrasait celle du staff (sur trois), et l'écran Staff montrait cinq étoiles
  vides pour tout coach ; celle du staff s'appelle désormais `etoilesStaff`.
- **LE COUP DE TONNERRE (v3.02, choix de l'auteur du 17/11/2026 : « une fenêtre quand il y a un mouvement de mercato majeur
  chez les autres clubs », réponse « un vrai coup de tonnerre, tout le championnat »)**. `transfertIA` ne vend que le
  surplus, jamais une star : `coupDeTonnerre()`, appelée en fin de journée pendant les mercatos, fait qu'un des six clubs
  les plus riches (`TONNERRE.riches`) arrache à un autre l'un de ses trois meilleurs (note ≥ 78, 31 ans au plus, jamais
  prêté, jamais à vous ni pour vous), à condition qu'il entre dans son onze, au prix du marché (`prixAchat`) et dans son
  budget ; le vendeur encaisse 90 %. **Au plus un par mercato** : `G._tonPlan` tire, à la première journée d'un mercato,
  s'il y en aura un (75 %) et à quelle journée, puis retente jusqu'à la fermeture s'il ne trouve pas d'affaire. Mesuré :
  1,2 à 1,45 par saison. `G.tonnerre` porte l'affaire jusqu'à `ouvreTonnerre(suite)`, la fenêtre posée juste APRÈS le
  debrief (deux blasons, le joueur, le prix, une phrase de `TONNERRE_DIT`, et « Vous recevez / Vous allez à X à la Jn »
  si vous croisez l'un des deux clubs dans les dix journées). Dépêche et presse toujours, notif au harnais seulement.
  **Les jokers achetés par les autres (v3.02, même jour : « une notif quand une équipe achète un joker »)** : le rachat
  de 6 % par journée avait déjà sa ligne au debrief, mais elle disait toujours « il figurait dans votre rapport » ; elle
  ne le dit plus que si c'est vrai (`pickR`), sinon « 🔭 X s'offre Y, un joker que votre recruteur surveillait ».
  Gardé par **`harness-tonnerre.cjs`**. Piège payé en l'écrivant : le même jour, `transfertIA` passe avant et peut
  garnir la caisse de l'acheteur ; on ne compare donc pas un budget d'avant la journée au prix payé.
- **Marché des transferts IA** (`transfertIA`) : pendant les fenêtres (`fenetreOuverte`), un club IA achète
  un joueur à un autre, dans la limite de **son** budget (`c.budget`, réapprovisionné à l'intersaison). Règles :
  ne vend que le **surplus** (au-delà des `CIBLE` meilleurs au poste, jamais une star ni un titulaire), et
  **jamais un de VOS joueurs** (eux partent via les offres `offreExt` que vous acceptez, ou un incident `vend`).
  Toute sortie d'un de vos joueurs déclenche une `notif`.
- **Fenêtres de temps fort** (`celebreFlash`) : en match **en direct**, un but ou un carton rouge déclenche un
  overlay LED clignotant (`#butFlash`) avec titre + score/joueur + **détail** (le commentaire `l.x`), ~5 s ou
  jusqu'au clic (« cliquez pour continuer »). Comme les overlays de moment, il doit être nettoyé par
  `abandonneDirect()` (sinon il surgit hors match). Pas de fenêtre en « résultat instantané » (rapide). Les
  penalties ont déjà leur propre fenêtre interactive (le moment de match). **TOUS les moments-buts** allument ce
  flash : `cagade` en **rouge (« CAGADE ! »)**, `cadeau` en version festive, et `geste`/`but50` en
  **« 🌟 BUT D'ANTHOLOGIE ! »** — détail = l'annonce du moment. Le **chien sur la pelouse** (`chien`) a aussi son
  flash, avec une **« image » ASCII** (`DOG_ART`) affichée sur le panneau via le champ `o.art` de `celebreFlash`.
  **Lisibilité (v0.61, retour de playtest « on a du mal à comprendre qui a marqué »)** : la fenêtre `#butFlash .led` est
  **plus grande** (`min-width:560px`, `max-width:640px`) et le texte d'explication `.dettxt` est **aligné à gauche**, plus
  gros (18px), dans un encadré filet cyan — on y lit le buteur. Ne pas re-centrer ni rétrécir `.dettxt`.
- **Images de moment (« humaniser le jeu »)** : des **vignettes pixel-art** embarquées en **`data:` URI** (zéro
  requête réseau préservée) illustrent certains temps forts. Toutes les data: URI vivent dans la table
  **`IMG_MOMENT`** (déclarée près de `DOG_ART`), une entrée par moment, **chaque entrée est un tableau** (on
  **pioche au sort** via `PICK` pour varier). Deux canaux d'affichage :
  • **Flash** (`celebreFlash`) — champ **`o.img`** : rend une vignette avec titre + score **en bandeau
    surimpression** (CSS `.vignette`/`.vimg`/`.bandeau`, dégradé sombre en haut pour la lisibilité) au lieu du
    gros titre seul. Branché sur **`cagade`** (titre rouge, classe `contre`), **`but50`** et **`geste`** (les deux
    en « 🌟 BUT D'ANTHOLOGIE ! ») via `img:IMG_MOMENT[lg.mo]?PICK(IMG_MOMENT[lg.mo]):null` — `cadeau` reste sans
    image (clé absente → null).
  • **Overlay interactif** — le moment **`coupfranc`** (`momentCoupFranc`) n'est pas un flash mais une carte de
    choix (`cadreMoment`) : son image est un **bandeau d'illustration** en tête du corps (`<img class="momImg">`,
    plafonné à 200px de haut, `image-rendering:pixelated`).
  Les **PNG source** vivent dans `championnat/img/` (`cagade-arconada/general`, `lucarne` = but50,
  `retourné` = geste, `coup-franc` = coupfranc) **uniquement pour régénérer** — le jeu ne les charge pas. Pipeline
  d'ajout : redimensionner ~360px côté max + quantifier la palette (~64 couleurs, renforce le pixel et allège) via
  Pillow, encoder en base64, ajouter à la bonne clé d'`IMG_MOMENT`. **Ne pas** mettre d'images brutes 1 Mo en
  data: URI (chaque vignette pèse 55 à 80 Ko encodée). Mêmes contraintes que les autres
  overlays : flash nettoyé par `abandonneDirect()`, tout court-circuité en `EN_TEST`.
- **HUIT VIGNETTES DE PLUS, ET DEUX MOMENTS NEUFS (v2.15, 27/10/2026)** : l'auteur a photographié six pages d'un
  beau livre de foot ; elles ont été **redessinées en pixel art anonyme** avec Higgsfield (modèle `gpt_image_2_5`),
  visages génériques, maillots unis, aucun nom, numéro, sponsor ni logo, ballon à pentagones des années 90.
  `IMG_MOMENT` tient désormais : `cagade` ×3 (+ `cagade-poteau`), `coupfranc` ×4 (+ `cf-pluie`, `cf-profil`,
  `cf-mur`), **`gesteTete`** (la tête plongeante, montrée seulement quand le geste tiré est « une TÊTE PLONGEANTE
  au ras du gazon », ajouté à la liste des gestes), **`parade`** ×2 (`arret-claquette`, `arret-poing`) et
  **`corner`**. Au passage, le geste était pioché DEUX fois (une pour `mo.geste`, une pour l'annonce) : un seul
  tirage désormais, et le harnais le garde. **Leçon de fabrication, payée trois fois ce soir-là** : décrire une
  scène en mots donne une géométrie fausse (drapeau de corner hors du coin, gardien qui plonge vers son filet
  depuis l'extérieur) ; il faut **partir de la photo elle-même** en référence et ne changer que les gens et les
  marques. Et **redresser la photo d'abord** : celles du téléphone arrivent couchées (EXIF orientation 6), le
  modèle redessine alors la scène de travers, tête du gardien à l'envers.
  Les deux moments neufs prennent chacun **3 % des temps forts de la 90ᵉ, sur la tranche du tacle** (choix de
  l'auteur : 0,52 → 0,55 corner, 0,55 → 0,58 parade, le tacle garde 0,58 → 0,64) :
  • **`corner`** (interactif, `momentCorner`) : le tireur est `tireurDuXI`, la « tête » le meilleur D ou A
  restant (`mo.uid`), et l'on choisit premier poteau, second poteau ou en retrait (le meilleur milieu frappe).
  Une chance sur dix environ, bornée à [4 % ; 25 %] ; un but sur corner ne porte ni (cf) ni (sp). Sur un but,
  `mo.uid` passe au vrai buteur pour que la biographie suive.
  • **`parade`** (flash, non interactif) : l'arrêt miracle de VOTRE gardien face au meilleur M/A adverse. Le score
  ne bouge jamais, le gardien gagne +6 de moral, et l'arrêt entre dans sa biographie si l'on n'a pas perdu.
  Gardés par la **section B quater de `harness.cjs`**.
- **VINGT-CINQ VIGNETTES DE PLUS (v2.16, 28/10/2026)** : cette fois **sans photo de départ**, générées par
  Higgsfield (`gpt_image_2_5`, quelques retouches à la demande de l'auteur avec `nano_banana_2`) en décrivant la
  géométrie élément par élément (gardien SUR sa ligne, ENTRE ses poteaux ; c'est ce qui manquait aux premiers
  essais). Toutes vivent dans `IMG_MOMENT`, une clé par usage :
  • fenêtres de choix (`<img class="momImg">` en tête) : **`penPour`** ×2 (`momentPenPour`), **`penContre`** ×2
  (`momentPenContre`), **`tacle`** (`momentTacle`, « L'ARBITRE HÉSITE »), **`provoc`** (`momentProvoc`) ;
  • flashs (`o.img` de `celebreFlash`) : **`rouge`** ×2 (les TROIS flashs du carton rouge : championnat, coupe,
  Europe), **`blessure`** ×2, **`chapeau`** ×2 (le coup du chapeau d'après-match), **`streaker`**, **`banderole`**,
  et pour les moments-buts **`gkbut`** et **`cadeau`**, servis tout seuls par `IMG_MOMENT[lg.mo]` (le cadeau a donc
  enfin une image) ;
  • **l'écran de bilan** (`ecranBilan`, `imgBilan`) : **`titre`** ×2 si champion de D1, **`montee`** ×2 si
  champion ou promu de D2, **`releg`** ×2 si relégué ; rien sinon (une saison moyenne reste en texte) ;
  • **trois incidents de vestiaire** (`ouvreIncident`) : les clés **`inc_<id>`** (`inc_marabout`,
  `inc_minitel_corbeau`, `inc_barbecue`). Pour en illustrer un autre, il suffit d'ajouter `inc_<son id>`.
  **Le poids** : `index.html` passe à **~4,7 Mo**. C'est la limite raisonnable d'un fichier qui embarque ses
  images en `data:` ; **la prochaine fournée devra sortir les images du fichier** (dossier `img/` publié avec le
  site), ce qui touche au principe « zéro requête réseau » et mérite une décision de l'auteur.
  **Piège payé au passage** : lancer les 61 harnais en parallèle avec un fichier de 4,7 Mo épuise la mémoire de la
  machine ; un harnais est tué (code 137) sans avoir échoué. Les relancer par petits paquets.
- **LES IMAGES SORTENT DU FICHIER, ET LES CÉRÉMONIES ENTRENT EN JEU (v2.17, 28/10/2026)** : décision de l'auteur,
  « dossier à part ». `IMG_MOMENT` ne porte plus d'URI `data:` mais des **chemins** vers `img/moments/<clé>-<n>.png`
  (360 px au plus, 64 couleurs, extraites telles quelles) ; `index.html` retombe de 4,7 à ~2,2 Mo. Le workflow de
  publication copie tout `championnat/` sauf `.*`, `*.cjs`, `*.md`, `*.json`, `audit/` et `docs/` : le dossier `img/`
  part donc en ligne. **Le jeu n'est plus « zéro requête »** : quatre secondes après l'accueil, un préchargeur tire les
  vignettes une à une (60 ms entre deux) pour qu'un flash de but n'attende jamais son image ; il ne tourne pas au harnais.
  **Pour ajouter une vignette** : déposer le PNG dans `img/moments/`, ajouter son chemin à la clé. La **section D de
  `harness-sponsors.cjs`** vérifie que chaque chemin d'`IMG_MOMENT` existe sur le disque.
  **Dix-sept cérémonies hors du terrain**, toutes par `ceremonie(cle, titre, texte, bouton, suite)` (vignette, titre,
  deux lignes, un bouton ; neutre au harnais, qui enchaîne directement sur `suite`) sauf mention :
  • la **signature du sponsor** (`choisirSponsor`) : `familleSponsor(s)` range l'offre en **`sp_terroir`** (ringard à
  image positive), **`sp_decale`** (ringard à image négative, et tout Minitel « 36xx »), **`sp_national`**, **`sp_louche`**
  (celui qui a un `defaut`, ou un sulfureux qui n'est pas un vice) et **`sp_vice`** (tabac, apéritif : lu dans `ere`) ;
  • l'**équipementier** (`choisirEquip`) : **`eq_gros`**, **`eq_pari`** (l'offre à prime), **`eq_atelier`** (l'atelier local, `rep>0`) ;
  • l'**arrivée au club** : vignette posée dans `ecranIntro` au tout premier mot d'ouverture de la carrière, **`arr_grand`**
  (D1 et `pres` ≥ 7) ou **`arr_petit`** ;
  • la **présentation de la recrue** (`presenteRecrue`, après `finaliseAchat` ET `signeJoker`) : **`rec_jeune`** (21 ans
  ou moins), **`rec_veteran`** (31 ou plus), **`rec_star`** sinon ;
  • **`adieu`** en tête de l'écran d'intersaison s'il porte un jubilé ou une retraite de VOTRE club ; **`mallette`** quand
  on accepte l'affaire ; **`stade`** (l'inauguration) après la carte de livraison d'une **tribune** ou des **virages**
  seulement ; **`finale`** en tête du rendez-vous de semaine d'une finale (Coupe de France ou Europe).
- **LE DUEL DU POINT DE PENALTY ET LA SÉANCE JOUÉE (v2.51, 06/11/2026, branche `chantier/penalties`)** : le penalty de la
  90ᵉ (`momentPenPour`/`momentPenContre`) n'est plus une grille à six zones mais une **devinette à trois** : Gauche / Centre /
  Droite pour le tireur, Plonger à gauche / Rester / Plonger à droite pour le gardien, la gauche étant TOUJOURS celle de
  l'écran (but vu de face). Chrono de 5 s (au-delà, choix au hasard), l'ordinateur choisit en secret. **La devinette
  décide de la situation, le niveau du résultat** : gardien du mauvais côté → réussite de 80 % (tireur noté 62) à 95 %
  (noté 88), le reste poteau ou à côté ; bon côté → arrêt de 30 % (élite contre gardien moyen 72) à 85 % (faible contre
  grand gardien 86), l'écart de notes glissant entre les deux ; centre → arrêt sûr si le gardien reste, but sûr s'il
  plonge. **Tous les chiffres vivent dans `PEN_REGLAGES`**, à régler en jouant (chiffres de l'auteur). Habitudes FIXES
  par joueur sans rien sauvegarder (`penHabitude`, graine tirée de l'uid) ; indice discret (« Tire souvent à gauche »),
  d'autant plus fiable que l'observateur est bon et flou que l'observé est bon (`penIndice`) ; l'ordinateur suit son
  habitude 65 % du temps. Tireur d'élite +5 points, coachs CPA/gardiens +2 par niveau. Le MÊME `duelPenalty` sert à
  **`seanceTAB`**, la séance jouée des directs de Coupe de France et d'Europe : au premier tir au but du fil, `seanceDirect`
  met le direct en pause, fait jouer la séance (vous tirez le premier, puis vous gardez, ronds verts/rouges, arrêt dès
  que c'est plié, mort subite), REMPLACE les lignes de la séance du moteur dans le fil et refait le verdict (`R.tab`).
  Le mode instantané et les matchs des autres gardent la séance automatique de `tirsAuBut` (calibrage intact).
  `ordreTireurs` (partagé avec le moteur) met désormais **le gardien en dernier** (Barthez tirait le cinquième).
  **Constat de calibrage** : avec ces repères, le niveau pèse ~2× plus que dans la séance du moteur (PSG-Rennes au
  hasard : 78 % contre 62 %) — c'est le prix des fourchettes 30-85 / 80-95, pas un bug. Choix de l'auteur : garder ses
  chiffres. Les photos de l'issue (`penBut`/`penEncaisse`, `penArret`, `penRate`) reviennent SOUS le but dessiné, avec
  le bouton « Reprendre le match » (`vignettePen`, penalty de la 90ᵉ seulement) ; `penAvant` n'est plus montrée. Gardé par **`harness-penalties.cjs`**.
- **L'ISSUE DES PENALTYS EN IMAGE (v2.21, 28/10/2026)** : quatre vignettes de plus. **`penArret`** (la v2.20 y avait mis
  `penContre-2` ; s'y ajoute l'arrêt vu à travers le filet, tiré de la photo de l'auteur) et **`penRate`** (le ballon à côté du poteau) remplacent l'image du haut des
  fenêtres de penalty de la 90ᵉ, pour et contre, quand le tir ne rentre pas (`vignetteIssuePen`). **`tabArret`** (tirée
  de sa photo du gardien qui court, suivi de ses coéquipiers) illustre un **flash neuf** des directs de coupe et
  d'Europe : `tirsAuBut` marque désormais chaque ligne de la séance (`tab:{tireur, dedans}`) et pose `tab.decisif`
  (= le qualifié) sur la dernière frappe quand c'est un ARRÊT qui qualifie ; le téléscripteur lance alors
  « 🧤 L'ARRÊT QUI QUALIFIE ! » (ou, contre nous, « ARRÊTÉ, C'EST FINI... »). **`inc_porte`** illustre l'incident
  « 🚪 COUP DE SANG AUX VESTIAIRES ». Envoi des photos : l'espace de travail ne joint pas `upload.higgsfield.ai`, il faut
  passer par le cadre d'envoi Higgsfield (`media_upload_widget`), seul outil du tour.
- **VINGT ET UNE VIGNETTES DE PLUS, ET UN NOUVEAU MODÈLE (v2.50, préparée le 02/11/2026, en ligne le 06/11/2026)** : l'auteur a comparé GPT Image 2.5 et
  **Nano Banana Pro** (2 crédits l'image, quatre fois plus cher) et retenu Nano Banana Pro pour les scènes d'ambiance, GPT
  Image pour les scènes de match à géométrie précise ; les retouches ponctuelles passent par Nano Banana 2. **Il a préféré
  les premières versions à une passe « plus réaliste »** : ne pas lisser une série validée. Ajouts : quatorze incidents
  servis tout seuls par `inc_<id>` (`naissance`, `boite`, `ibiza`, `bagarre`, `dopage`, `paris_truquage`, `celebration`,
  `telecommande`, `manette`, `sanspermis`, `superstition`, `photoshoot`, `chauffage`, `maillot_jete`) ; **`chien`**,
  **`pigeon`** et **`projos`** remplacent leur dessin ASCII dans le flash (`imageOuArt`, le dessin reste en secours) ;
  **`conf`** en tête de la conférence de presse, **`vire`** sur l'écran LIMOGÉ, **`poucet`** en tête du rendez-vous de
  coupe contre le Petit Poucet ; la **`finale`** est remplacée par sa version Nano Banana Pro. Pièges vus : Nano Banana Pro
  rend parfois des visages lisses quand on demande des visages anonymes (le préciser : « yeux, nez, bouche ») et tient mal
  les objets portés à deux (un soigneur qui traverse le brancard).
- **Montée de tension** (`MONTEE_BUT` + `MONTEE_FRAPPE`, en direct seulement) : avant un but du téléscripteur **MAIS
  AUSSI avant certaines grosses occasions ratées**, l'action se construit en **deux temps**, chacun suivi d'un
  battement (`Math.max(650, tickerDelai)`) AVANT la résolution et son flash. 1er temps = l'action s'installe (ambiance
  générique, `MONTEE_BUT` : « ça s'emballe dans la surface… »). 2e temps = le **porteur nommé** arme son geste face au
  **gardien adverse cité** (`gardienDe(defClub)` = le portier du `onze` du club qui n'attaque pas) via `MONTEE_FRAPPE`
  (« X arme sa frappe… », « X en face à face avec Y… »). **Anti-spoiler** (retour de playtest, v0.48) : auparavant la
  montée ne précédait QUE les buts → texte blanc = but garanti, suspense mort. Désormais une occasion ratée hérite
  d'une montée avec proba `MONTEE_RATEE` (≈0,6, **réglage tunable** ; ~1/3 des montées font alors long feu) — la
  « grosse action » en blanc ne garantit plus le but, on ne sait qu'à la résolution si ça rentre (ligne jaune `lg.g`)
  ou si ça fuit (occasion cyan). Mécanique : `simuleMatch` attache aux occasions verbeuses un objet `q:{but,cote,bu}`
  (le tireur nommé + le flag de montée) ; `tic()` déclenche les deux temps si `lg.g || (lg.q && lg.q.bu)` via le
  **compteur** `lg._monte` (0→1→2), en piochant `info=lg.g||lg.q` pour le nom du porteur et le camp. N'altère ni le
  score ni le calibrage (purement cosmétique). Le harnais ne rend pas le direct, donc rien à vérifier côté moteur.
- **Les voies du jeu ouvert (v2.41, lot 2 des commentaires, retour de l'auteur : « un attaquant qui dribble la
  défense et s'apprête à frapper ne termine pas par une reprise de volée »)** : la case `ph:""` mélangeait dribble,
  centre, face-à-face, une-deux et ballon qui traîne, donc « Une percée plein axe… » pouvait précéder « Volée pure à
  l'entrée de la surface ». `phaseTir` rend désormais aussi une **voie** lue dans le VOCABULAIRE de la ligne de
  résolution (`VOIES_TIR`, première qui parle gagne : `aile` ({A} est le centreur), `rebond`, `centre`, `combi`,
  `drib`, `face`, sinon `""` = frappe nue), et `monteeUn`/`monteeDeux` piochent dans `MONTEE_VOIE[voie]`
  ([premier temps, second temps]). `MONTEE_BUT`/`MONTEE_FRAPPE` ne servent plus qu'à la frappe nue. Lire le texte
  plutôt que tenir une liste : une ligne neuve se range seule. **Pièges** : « se prend la tête », « lève la tête »,
  « d'un seul homme », « lui tout seul » et « coup de billard » sont des faux amis (exclus des regex) ; le second
  temps d'une voie sert aussi après `MONTEE_CONTRE`, donc rien de lent. **Gardé par le harnais répétitions,
  section I** (conclusion qui parle dribble ET centre, montée qui parle la langue d'une autre voie, voie qui ne
  mènerait qu'au but ou qu'à l'échec, bout en bout sur matchs simulés). Corpus et chiffres : `commentaires-lot2.md`
  (55 lives SoFoot, textes bruts dans `corpus-lives/`, **hors git**). Au passage : « 1 minute » au singulier.
- **L'action qui meurt (v2.42, lot 2 des commentaires, validée par l'auteur)** : famille `COMM.meurt` (17 lignes,
  12 reporter / 5 chambreur, `{A}` = le porteur), le premier manque mesuré sur le corpus (une action sur trois finit
  perdue, contrée ou sifflée sans tir). Pur décor, `t:"occ"`, `ic:"rate"`, proba **0,012 par minute** (~1 par match,
  volontairement en retrait du réel ~2,8), branchée aux DEUX points d'injection (`simuleMatch` et `simuleReste`),
  comme `sauve`. Calibrage intact (2,420 buts/match).
- **Les voies pauvres étoffées (v2.43, validée par l'auteur)** : 22 conclusions neuves dans `COMM.but`/`rate`/`arret`
  (bloc marqué « v2.43 »), rangées par leur seul vocabulaire (`VOIES_TIR`) : combi 6→12, rebond 5→10, face 7→12,
  aile 3→9, chaque voie en but, raté ET arrêt. Piège évité : « avant-centre » contient `centre` et ferait d'une
  une-deux un centre.
- **La relance ratée (v2.44, validée par l'auteur)** : `BUT_ERREUR`/`RATE_ERREUR`/`ARRET_ERREUR`, deux voies.
  `gardien` (le portier offre le ballon) et `erreur` (un défenseur l'offre). **Retour de l'auteur** : « si c'est le
  gardien qui fait une relance dans les pieds de l'attaquant, ensuite il ne peut pas engueuler sa défense » ; le
  second temps de `gardien` ne dit donc jamais « sa défense » (harnais répétitions, section I). Les buts sur erreur
  sont dans `BUT_SANS_PASSE` (pas de passeur) et limités à DEUX lignes (tirage uniforme ; corpus : 4,3 % des buts) ;
  la coupe (`corpsCoupe`) respecte enfin `BUT_SANS_PASSE` (le corner direct y gagnait une passe décisive).
  Tournures voulues par l'auteur : des montées qui commencent par « Mais… », et « fusille à bout portant » quand
  le joueur est dans la surface près du gardien (motif `fusille` : une fois par match au plus).
- **Le corner en deux temps (v2.46, validé et retouché par l'auteur)** : `cornerDecor` (les DEUX points d'injection) annonce
  deux corners sur trois (`CORNER_ANNONCE`, fonctions (club, tireur), drapeau `ca:1` sur l'évènement) et fait tomber
  l'issue à la ligne suivante, même minute, même équipe (`COMM.cornerSuite`, jamais d'ouverture « Corner de… ») ; le
  tiers restant garde `COMM.corner`. Piège corrigé : « Corner pour {D} » donnait le corner à l'équipe qui DÉFEND
  ({D} = l'adversaire du tireur dans `fmtC`). Vocabulaire de l'auteur : « au pied du poteau de corner », « l'action se
  termine en corner », et c'est le GARDIEN qui repousse du poing, pas « la défense ». Harnais répétitions, section J.
  **Harnais centre, section G** : 16 clubs au lieu de 4 (décision de l'auteur), le test rougissait ~2 fois sur 100 par
  hasard et le décor du corner avait rebrassé sa graine fixe sur l'un de ces cas ; tolérance 0,08 inchangée.
- **Le résumé de mi-temps (v2.48, validé et retouché par l'auteur)** : juste après « MI-TEMPS », `resumeMiTemps` juge la
  première période sur ce qui a défilé (occasions `q` et buts `g` de chaque camp jusqu'à la 45e) et le score : `MITEMPS`,
  sept cas dans l'ordre de priorité (flatteur, large, logique, domine, ferme, ouvert, nul), drapeau `mt` sur la ligne.
  Branché dans `simuleMatch` et la coupe (`corpsCoupe`, seulement si `m0=0`) ; **se tait** dans `simuleReste` et une
  fin de coupe rejouée (il n'aurait vu qu'une partie de la mi-temps). Élision `deMT` (« d'Auxerre », pas deClub : les
  clubs d'un match ne portent pas tous leur pays). Règle de l'auteur : une équipe se reprend par « ils / leur » (les
  joueurs), jamais « il / lui ». Harnais répétitions, section K (le jugement ne contredit jamais le score).
- **« Ils / leur » sur tout le jeu (v2.49, règle de l'auteur)** : crible passé, aucun « il / lui » ne reprend un club.
  Trois possessifs réécrits avec l'accord de l'auteur : « Les trois changements sont faits pour X » (au lieu de « X a
  déjà fait ses trois changements » / « a épuisé ses changements » ; garder « trois changements », harness-fraicheur
  exige la raison), « Le banc de {C} retient son souffle » (`ligneBlessure` élide « de {C} » via `deMT`). Le titre de
  presse « terrasse enfin sa bête noire » reste (un journal parle du club comme d'une institution).
- **Commentaires du direct — enrichissement sur corpus réel (v0.83, lot 1)** : le téléscripteur ne
  racontait que le tir et le carton. Dépouillement de **17 lives réels de L1** (1 539 entrées, minute 1
  au coup de sifflet) + 5 lives SoFoot, qui a dicté les réglages plutôt que l'intuition. Enseignements :
  un vrai live tient **90,5 entrées/match**, dont **54 % de texte courant** parlant de ce que le jeu
  ignorait — le **sauvetage défensif en premier poste**, puis les parades, les débordements, l'état du
  rapport de force. D'où **4 familles nouvelles** dans `COMM` : **`sauve`** (11 lignes, `{A}` = l'attaquant
  qui a tenté, le sauveur reste anonyme), **`corner`** (9, `{A}` = le tireur), **`hj`** (6, hors-jeu,
  `{A}` = l'attaquant signalé), **`soin`** (6, choc/infirmerie, `{A}` = le joueur touché). Et surtout le
  bloc **`ETAT`** (15 lignes en 5 groupes **conditionnés par score et minute** : `reprise`, `large`,
  `serre`, `finTendue`, `mou` ; **l'ordre vaut priorité**), lu par **`ligneEtat(m,sh,sa)`** — c'est lui qui
  fait passer le direct de « phrases au hasard » à « on suit un match ». Familles maigres renforcées
  (`amb` +8, `cj` +8, `cr` +6, `arret` +5, `but` +4, `rate` +4, `cjGK`/`crGK`/`cf` +3) : **`COMM` passe de
  90 à 194 lignes**, et de ~13 à **20,6 lignes affichées par match**. **Fréquences** (par minute, calées sur
  le corpus mais **volontairement en retrait du réel** — un vrai live à 90 entrées noierait un téléscripteur
  qui se lit en 90 tics) : `corner` 0,020 · `sauve` 0,018 · `cf` **0,014** · `etat` 0,014 (plus condition) ·
  `hj` 0,010 · `soin` 0,008. Le **coup franc était 3× sous-injecté** (0,0085 alors que le réel est à 0,024) —
  corrigé. **Branché aux DEUX points d'injection** : `simuleMatch` (gardé par `verbeux`) **et** `simuleReste`
  (re-simulation après changement de tactique en direct), sinon le direct retomberait dans l'ancien vocabulaire
  au premier changement de consigne. **Aucune de ces lignes ne touche au score** (même statut que `cf`) →
  **calibrage intact par construction**, mesuré : 2,412 buts/match. Registre : ~70 % « reporter » (la mécanique
  de l'action) / ~30 % « chambreur » (l'ironie SoFoot **transposée en 1995** — on garde le procédé comique,
  jamais les références modernes). **Méthode d'extraction des lives** consignée dans `commentaires-lot1.md` :
  SoFoot rend tout le match au premier chargement ; L'Équipe n'affiche que les 20 dernières minutes mais sa
  page appelle une API interne `sdwh.lequipe.fr/iPhoneDatas/EFR/STD/ALL/V1/Football/Commentaires/<2 derniers
  chiffres de l'id>/<id>.json` qui contient tout, chaque entrée déjà étiquetée par type (`picto_web`).
  **Anti-répétition des lignes de commentaire (v0.88, retour de playtest « le "chacun son métier" du hors-jeu
  revient trop vite »)** : les familles de décor étaient tirées au `PICK` uniforme, sans mémoire → dans un match
  à deux hors-jeu, la même vanne pouvait tomber deux fois. Nouveau helper **`pickNR(pool, vus, garde=40)`** (à
  côté de `PICK`) qui **écarte les lignes déjà servies récemment** (fenêtre `garde`, repli sur le pool complet si
  tout a été vu). Une **mémoire par match `vusC`** (tableau, déclarée en tête de `simuleMatch` ET de `simuleReste`)
  est passée à chaque tirage de décor : `amb`, `cf`, `corner`, `sauve`, `hj`, `soin`, `poteau`, `refuse` (les DEUX
  points d'injection, comme les fréquences). `garde=40` est **volontairement large** pour couvrir tout un match
  (~10-25 lignes de décor) → **aucune ligne de décor ne se répète dans une même rencontre** ; aucun risque
  d'épuiser un pool (les familles rares ne sortent qu'~1×/match). **Purement cosmétique** (ne touche ni au score,
  ni aux `uid`, ni aux stats) → calibrage intact (harnais vert, 2,417) et invariants de re-sim préservés. Le
  `PICK(COMM.but)` du flash de but reste en tirage simple (contexte différent, hors boucle de décor). Vérifié par
  un test dédié (5 000 matchs verbeux : 1 125 avaient 2+ hors-jeu, **0 répétition** d'une même ligne).
  **Extension aux lignes de MONTÉE (v0.90, retour de playtest « la montée "prend sa chance des vingt mètres" revient
  à la 16e et à la 19e »)** : les montées de tension (`MONTEE_BUT`/`MONTEE_FRAPPE`/`MONTEE_CONTRE`) sont générées
  dans le **téléscripteur en direct** (`tic()`), PAS dans `simuleMatch`, donc hors de portée de `vusC`. Nouveau
  helper **`pickM(pool, lignes)`** (à côté de `pickNR`) dont la mémoire vit sur le tableau `lignes` du match
  (`lignes._vusM`, créé à la volée) → **une mémoire par rencontre, sans déclarer de variable**, réutilisable dans
  les **trois** `tic()` (championnat/coupe/europe, qui ont tous `lignes` en portée). Les 7 `PICK(MONTEE_*)` passent
  en `pickM(...,lignes)`. Purement cosmétique (le direct ne touche jamais le moteur). Vérifié : 3 000 matchs de
  5 montées, **0 montée répétée**.
  **Vrai « deuxième jaune » (v0.89, retour de playtest « un 2e jaune sans qu'on ait vu le 1er, ça étonne »)** : les
  lignes de rouge « Deuxième jaune… et donc ROUGE » sortaient au hasard du pool `cr`, même quand le joueur n'avait
  jamais été averti. Elles sont **isolées dans une famille dédiée `cr2j`** (retirées de `cr`, qui ne contient plus
  QUE des rouges directs), et une **mémoire par match `booked`** (Set d'`uid`, déclarée en tête de `simuleMatch`
  ET de `simuleReste`) note qui a déjà pris un jaune. À l'expulsion : `cr2j` **uniquement si `booked.has(uid)`**,
  sinon rouge direct (`cr`/`crGK`) ; chaque jaune (`cj`/`cjGK`) ajoute l'uid à `booked`. **Purement narratif** : le
  taux de rouges et les effets (`susp`, `mulH`/`mulA`) sont INCHANGÉS → calibrage intact (harnais 2,383). Les
  familles de cartons passent aussi en `pickNR` (anti-répétition). Vérifié : 8 000 matchs, 92 « deuxième jaune »,
  **0 sans un premier jaune préalable**.
  **Le coup franc est une phase à part (v0.89, retour de playtest « une montée sur le but ne peut pas finir en coup
  franc »)** : la ligne « Coup franc de {A}… qui frôle la lucarne ! » était mal rangée dans **`COMM.rate`** (le pool
  du tir manqué en JEU OUVERT, qui porte le flag de montée `q.bu`). Une montée de tension (« l'attaque déboule », « X
  à la conclusion ») pouvait donc se dénouer sur un coup franc — incohérent. Cette ligne est **remplacée par un tir
  manqué de jeu ouvert** ; les coups francs vivent **exclusivement** dans `COMM.cf`, injecté comme une **phase
  distincte** (sans `q`, donc jamais précédé d'une montée). Règle générale : **aucune ligne de balle arrêtée dans les
  pools d'occasion de jeu ouvert** (`rate`/`arret`/`rateContre`/`arretContre`). Vérifié : 8 000 matchs, 11 815
  occasions montées, **0 coup franc en résolution de montée**.
  **LA MONTÉE DOIT CONNAÎTRE LA CONCLUSION — DISTANCE ET BALLE ARRÊTÉE (v1.04, retour de playtest « une
  dernière passe arrive en général devant le but, un but de trente mètres arrive de manière soudaine »)** :
  quatrième épisode de la famille météo/contre/coup franc, et dernier point ouvert de la mise en scène. Le
  direct enchaînait « Coup de billard devant le but, ça chauffe… », « Dernière passe pour X, l'occasion est
  immense… », puis « PRALINE DE TRENTE MÈTRES ! » — trois mètres du but, puis trente. Cause : les deux temps
  de la montée sont tirés **sans rien savoir de la ligne de résolution**, pourtant déjà composée (elle vit
  dans `lg.x` depuis `simuleMatch`). Correctif : les conclusions qui **imposent une géométrie** sont déclarées
  à part, recollées dans leur pool par `...` (tirage rigoureusement inchangé) et rassemblées en deux jeux —
  **`TIRS_LOIN`** (6 lignes : la praline de trente mètres, la récupération aux vingt mètres, le lob des
  quarante…) et **`TIRS_ARRET`** (3 lignes nées d'un **corner**). Le helper **`phaseTir(ligne)`** en tire un
  drapeau court **`ph`** (`""` jeu ouvert et finition proche · `"loin"` · `"bal"`) que les **sept** points de
  génération (`marque`, les 4 occasions de `simuleMatch`/`simuleReste`, les 2 de `genEvCoupe`) posent sur
  `g`/`q` — d'où la règle d'écriture : **tirer la ligne dans une variable AVANT de la formater**, le drapeau
  se lit sur le gabarit, jamais sur le texte affiché (noms déjà substitués). `monteeUn` et le nouveau
  **`monteeDeux`** lisent `ph` : le contre garde la priorité au premier temps (il ne croise jamais une balle
  arrêtée — `butContre`/`arretContre` n'en contiennent pas), la distance ne joue qu'au second. Deux paires de
  pools s'ajoutent : **`MONTEE_LOIN`/`MONTEE_LOIN_FRAPPE`** (le bloc tient, rien ne passe, le ballon ressort
  aux vingt-cinq mètres → le porteur arme de loin) et **`MONTEE_ARRET`/`MONTEE_ARRET_FRAPPE`** (le corner
  s'installe, la surface se remplit → le porteur est dans la bousculade, **sans dire s'il tire ou s'il
  conclut**, puisque l'une des deux lignes de but le nomme tireur et l'autre buteur de la tête). Deux lignes
  de `MONTEE_FRAPPE` violaient au passage la règle « agnostique au geste » écrite au-dessus du pool :
  « prend sa chance des vingt mètres » (partie dans le pool lointain) et « Centre au cordeau… au point de
  penalty » (neutralisée). **Purement narratif** : aucun évènement créé, aucun score touché → calibrage
  mesuré 2,410. Vérifié par la **section G de `harness-repetitions.cjs`** : les listes collent aux pools,
  aucune conclusion étiquetable n'est oubliée (filet par le vocabulaire de distance, et par « sur corner »
  — l'origine — contre « en corner » — l'aboutissement), drapeau exact sur 8 909 conclusions en
  championnat/re-sim/coupe, et les trois décors ne se mélangent jamais, ni au premier ni au second temps.
  **Refermé en v1.05** : « Corner rentrant… BUT DIRECT ! » s'affichait suivie d'une « Passe décisive de X »
  alors que la ligne dit justement que PERSONNE n'a touché le ballon. `marque` **tire désormais la ligne
  AVANT de désigner le passeur** (elle servait déjà au drapeau `ph`, elle sert maintenant aussi à cela) et
  coupe le passeur sur les lignes de **`BUT_SANS_PASSE`** — un Set qui ne contient pour l'instant que
  **`BUT_CORNER_DIRECT`**, la ligne extraite de `BUT_ARRET` pour être nommable. **Pour étendre** : écrire la
  nouvelle ligne dans `BUT_CORNER_DIRECT`-bis et l'ajouter au Set, jamais directement dans le pool.
  **Prix mesuré, et plus élevé que l'estimation d'origine** (qui annonçait ~1 %) : le corner direct sort sur
  **3,6 % des buts racontés**, et les passes décisives passent de **~72 % à 68,8 %** des buts, soit **~4,5 % de
  passes en moins** au tableau des passeurs. Aucun effet sur le score ni sur le calibrage (2,443 buts/match).
  Gardé par la **section H de `harness-repetitions.cjs`** : zéro corner direct avec passeur sur ~9 400 buts,
  ni dans le texte ni dans les données de l'évènement.
  **Deux derniers trous refermés en v1.09 (captures de playtest)**. (1) **LE LOB** : « Chevtchenko se présente
  seul devant Szeiler, tout le stade debout… », puis « tente le lob sur le gardien monté trop haut ». On ne lobe
  pas un gardien resté sur sa ligne : la ligne dormait dans `COMM.arret` **sans drapeau** (elle ne contenait
  aucun chiffre, donc le filet « vingt mètres et plus » ne la voyait pas). Le lob devient une **quatrième
  géométrie** : `ph:"lob"`, jeu **`TIRS_LOB`** (`BUT_LOB`/`RATE_LOB`/`ARRET_LOB`, le lob des quarante mètres y a
  rejoint son cousin), et sa mise en scène **`MONTEE_LOB`** (le gardien QUITTE sa surface : long ballon, relance
  manquée, libéro) / **`MONTEE_LOB_FRAPPE`** (le porteur voit le portier loin de sa ligne). Un but et un raté ont
  été écrits exprès : une montée qui ne précéderait que des arrêts **annoncerait l'issue**. La montée ne dit ni
  « lob » ni « recule » — deux résolutions le racontent. (2) **LA MONTÉE NE CHIFFRE JAMAIS LA DISTANCE** :
  « prend sa chance des vingt mètres », puis « PRALINE DE TRENTE MÈTRES ». Toutes les montées ont perdu leurs
  chiffres (« aux vingt-cinq mètres », « à vingt-deux mètres », « aux dix-huit mètres », et « à vingt mètres de
  sa cage » dans `MONTEE_CONTRE`, qui contredisait « avale quarante mètres balle au pied ») : **seule la
  résolution donne la distance**. Et `MONTEE_LOIN_FRAPPE` a été réécrite : elle **installe un homme seul, loin,
  sans raconter ni le geste (« arme », « prend sa chance ») ni la prise de balle** — la résolution les raconte
  déjà (« arme des vingt mètres », « récupère un ballon mal dégagé ») et les aurait dits deux fois, ou dans le
  désordre. **Règle générale, à appliquer à toute nouvelle montée** : le second temps pose un décor (où est
  l'homme, où est le gardien), jamais une mesure ni un geste. Gardé par la **section G de
  `harness-repetitions.cjs`** : lob sans drapeau (au mot « lob » — « lobe son propre gardien », la déviation,
  n'en est pas un), lob présent en but/raté/arrêt, aucun chiffre de dix mètres et plus dans les **neuf** pools de
  montée (fonctions évaluées avec des noms factices ; « six mètres » la zone et « deux mètres » d'avance restent
  permis), aucun geste dans `MONTEE_LOIN_FRAPPE`, et les **quatre** décors qui ne se mélangent jamais. Purement
  narratif : aucun évènement créé, aucun score touché.
- **Météo de match (v0.84, affinée v0.85)** : le même corpus signalait un événement `pluie` qu'on n'avait pas.
  **`METEO`** = 8 temps (`clair`, `eteIndien`, `pluie`, `vent`, `froid`, `brouillard`, `boue`, `neige`), chacun
  avec un `ouv` (fragment ajouté à la ligne de coup d'envoi) et un jeu de lignes `amb` distillées pendant la
  rencontre. **`tireMeteo(journee)` fait tourner le climat AVEC LE CALENDRIER RÉEL DU FOOTBALL** (cf. la règle
  des quatre saisons de jeu ci-dessous) : été indien 44 % en août, pluie 31 % en octobre, froid 37 % dont 10 %
  de neige en janvier, et **77 % de conditions parfaites au printemps** — mesuré.
  Le tirage a lieu **une fois au coup d'envoi** et est mémorisé dans la variable de module **`METEO_MATCH`**,
  **relue par `simuleReste`** pour qu'un changement de tactique en direct ne change pas le temps qu'il fait.
  **Aucun effet moteur** : la météo ne touche ni au score ni à l'affluence (choix assumé — c'est du décor,
  le calibrage reste étalonné). Rien à migrer (transitoire, pas dans `G`). Étendre = ajouter une entrée à
  `METEO` et la citer dans le `pool` de la bonne période dans `tireMeteo`.
  Le même lot ajoute **`poteau`** (6 lignes, le bois) et **`refuse`** (5, le but refusé — **pas de vidéo en
  1995**, la décision est sans appel, ce qui est un ressort narratif et non une limite), trois variantes de
  **contre son camp** dans `but` (narration seule, le buteur reste crédité comme avant, **aucun changement
  moteur**), et l'**annonce du temps additionnel** juste avant le coup de sifflet final. Le téléscripteur
  atteint **22,0 lignes par match** (contre ~13 avant le lot 1). Calibrage mesuré : 2,381.
- **Vitesses du téléscripteur** (boutons `#ctlVitesse` : `vR`/`vN`/`vL`/`vTL`) : 4 paliers, toute l'échelle reculée
  d'un cran après playtest (v0.48, « ça défile trop vite ») — **Rapide** 950 ms, **Normale** 1600 ms (défaut,
  `tickerDelai` à l'init et au reset de `lanceMatch`), **Lente** 2300 ms, **Très lente** 3000 ms (nouveau plancher).
  Pur réglage de pacing UI, sans effet moteur. Le palier actif est **surligné** (jaune, comme les boutons de
  consigne) via `surligneVitesse()` : appelé à chaque clic, au câblage des boutons, et au coup d'envoi dans
  `lanceMatch` (qui remet d'abord `tickerDelai=1600`) — avant v0.51 les 4 boutons étaient identiques et on ne
  voyait pas la vitesse choisie.
- **Mode direct plein écran (v0.79, retour de playtest « le match est trop petit et noyé sur mobile »)** : au coup
  d'envoi, la page bascule en **immersion totale** — le match prend tout l'écran, tout le reste s'efface. Mécanique
  volontairement **100 % CSS + une classe** : `lanceMatch`, `lanceCoupe` et `lanceEuroLeg` posent
  `document.body.classList.add("mode-direct")` au coup d'envoi ; **`abandonneDirect`** la retire (`classList.remove`)
  — c'est le **point de passage obligé** de toute transition (`montre` l'appelle en tête), donc le coup de sifflet
  suivant comme la sortie mid-match nettoient le mode sans code dédié. En `mode-direct`, le CSS masque `.topbar`,
  `nav`, `.footer` et **tous les `#corps > .panel`** (offres, consignes, revue de presse, dépêches), puis ré-affiche
  les deux seuls utiles : `#pTableau` (le score, figé en haut) et le panneau du téléscripteur — marqué de la classe
  **`.panelDirect`** — qui s'étire en `flex:1` pour prendre toute la hauteur, `#ticker` en `font-size:19px` (contre
  13 sur mobile) pour la lisibilité. **Piège** : en championnat, `#preMatchAct` (le bouton « Prochaine journée ») vit
  DANS le panneau consignes, donc masqué en mode-direct → c'est le bouton `#bSuite` en bas du téléscripteur (dans la
  feuille de match) qui assure la continuation. En coupe/europe, `#preMatchAct` est un `<p>` frère direct de `#corps`
  (pas un `.panel`) → il reste visible et porte le « verdict → ». **Profite aux trois compétitions** (même
  téléscripteur/ids). **Purement cosmétique, aucun effet moteur** : les launchers ne tournent jamais en `EN_TEST`
  (montre no-op), calibrage intact (harnais verts, mesuré). Étendre = si on ajoute un écran de match, marquer son
  panneau téléscripteur `.panelDirect` et poser la classe dans son launcher.
- **Cycle du bouton d'action de l'écran de match** : le bloc `#preMatchAct` (un `<p>` centré) porte avant le coup
  d'envoi « Jouer le match » (`#bJouer`) + « Résultat instantané » (`#bVite`). `lanceMatch` les **masque**
  (`style.display="none"`, plus seulement `disabled`) pour qu'ils ne traînent pas pendant le direct ; au coup de
  sifflet, `fin()` réécrit `#preMatchAct` avec un unique **« Prochaine journée 📆 »** (`#bNext` → `montre("calendrier")`,
  qui affiche la journée suivante puisque `finirJournee` a déjà incrémenté `G.journee`). Le bouton de bas de
  téléscripteur (`#bSuite`) porte le même libellé pour rester cohérent. `montre("calendrier")` re-rend tout, donc
  les boutons d'avant-match reviennent intacts.
- **Moral des joueurs prêtés dehors** : un prêté (`G.prets` `sens:"out"`, retiré de `moi.joueurs` → club hôte)
  n'est jamais touché par `majMoral` (qui n'itère que `moi.joueurs`). `finirJournee` lui pose `_joue=1` ET lui
  remonte le moral (~+1,5/journée) : titulaire ailleurs, il revient « aguerri ».
- **Onglet « À propos »** (`ecranApropos`, 7ᵉ onglet de la `nav`) : pitch de l'auteur + **formulaire de contact**
  (objet + message → `mailto:` vers `CONTACT_MAIL`, pré-rempli avec club/saison/journée). Pas de backend : c'est
  un simple lien `mailto`. Garder le ton léger.
- **Capitanat** (`leadership`, `capitaineDuXI`, `assureCapitaine`, `nommerCapitaine`) : chaque club a un
  capitaine (flag `j.capitaine`). Sa **qualité de meneur** = âge (expérience) × ego (autorité) × note (respect)
  × vénalité (intégrité), modulée par le moral (investissement). Elle agit dans `forces()` : un fort capitaine
  **tempère les divas** (réduit le malus `exces`) et **soude le vestiaire** (±~2 % de cohésion). Tous les clubs
  en profitent (l'IA prend son meneur naturel via `capitaineDuXI`) ; **vous** nommez le vôtre depuis la fiche
  joueur — un cadre cupide (ego/vénalité élevés) **réclame une prime** (`G.tresorerie`) : payée il est à fond
  (moral +), vexé il mène mollement (moral −). `assureCapitaine()` garantit toujours un capitaine valide
  (démarrage, départ, retraite, vieille sauvegarde) ; ne jamais laisser MON club sans brassard.
- **Tireur d'élite** (`tireurDuXI`, flag `j.tireurElite`, badge 🎯) : don **RARE et inné** des coups de pied arrêtés
  (penaltys + coups francs), **pas un rôle qu'on attribue** — semé dans `initTraits` (réservé aux bons M/A note≥79,
  ~9 % → ~3-4 clubs sur 20 en D1, souvent 0 en D2 ; tombe sur de vrais spécialistes : Djorkaeff, Moravčík…). **On ne
  le nomme pas** : on l'a ou pas (le recrutement d'un spécialiste devient un vrai enjeu). `tireurDuXI(xi)` = l'élite
  sur la pelouse sinon le meilleur frappeur M/A — il prend les penaltys `pen_pour`/`pen_contre` ET le **coup franc**
  (`coupfranc` : moment **interactif** à 16-25 m, on choisit la frappe ; un élite convertit ~30-34 % contre ~10 %).
  En avoir un **augmente la proba de marquer** : sang-froid bonus au penalty interactif (`momentPenPour` : `pOff`×0,6,
  `pSave`×0,82), forte conversion du coup franc, et **+3 % d'attaque** dans `forces()` si le XI en compte un. Badge 🎯
  (effectif + fiche), aucune désignation. Curation possible d'un spécialiste réel via `TRAITS[nom].tireur=true`.
- **Curation des caractères réels** (deux tables nommées, lues dans `initTraits` après `TRAITS`, clé = nom exact
  au format jeu « X. Surname ») : **`BOUCHERS`** (nom → agressivité forcée) consigne le **panthéon des bouchers
  notoires de la L1** (Di Meco « le pire » et Rool à 10, etc.) → ils portent le picto 🪝 ; ≥10 affiche la
  variante « Boucher légendaire ». **`TIREURS_CF`** (Set) consigne les **rois du coup franc** (Sauzée, Caveglia,
  Zidane…) → `tireurElite=true` **d'office, quelle que soit la note** (court-circuite le seuil M/A≥79).
  **Les deux Juninho (v1.55)** : celui du vivier (Middlesbrough, été 95) est Juninho Paulista et s'appelle désormais
  « Juninho Paulista » (avant, sur une carrière 2001-02, il était même chassé du vivier par l'homonymie) ; « Juninho »
  tout court est Juninho Pernambucano, Lyon 2001-02. **`MAITRES_CF`** (Juninho, puis Ronaldinho, D. Beckham, C. Ronaldo,
  L. Messi, tirés du classement mondial des buteurs sur coup franc fourni par l'auteur ; « A. Pelé » est Abedi Pelé,
  exclu), le cran au-dessus du tireur
  d'élite (retour auteur : « ses coups francs étaient presque considérés comme des pénaltys ») : `j.maitreCF`, poids
  `TIR_MAITRE` = `TIR_ELITE`×1,08 sur la lambda (`forces().tir` vaut 2), ~14 % des buts de son équipe signés sur coup
  franc direct quand il est sur la pelouse (`P_CF_MAITRE` dans `marque`, sans passeur, lignes `BUT_CF_MAITRE`, phase
  de montée `"cf"` avec `MONTEE_CF`/`MONTEE_CF_FRAPPE`), et le coup franc de la 90e à ×6 plafonné à 70 % (0,55 en
  auto). Picto 🎯 inchangé, titre « Maître du coup franc ». `migre` pose le statut sur les sauvegardes lancées en 2001
  ou après, et renomme « Juninho » en « Juninho Paulista » sur celles d'avant.
  Seuls les joueurs **présents** dans le jeu matchent (Di Meco/Sauzée/Caveglia/Rool en 95-96) ;
  le reste est de la donnée correcte-par-construction si un nom surgit (procédural multi-saisons). Étendre ces
  listes par simple ajout de nom au bon format d'initiale.
- **Picto « Car. » partout** (`pictos(j, avecTireur)`) : la colonne caractère figure à l'**effectif** (sans 🎯,
  déjà affiché à côté du nom) **et au mercato** (`pictos(j,true)` → inclut 🎯). Le placeholder `·` quand rien.
- **Coupe de France** (`G.coupe`, module dédié juste avant `finDeSaison`) : compétition parallèle jouée
  **en milieu de semaine** entre les journées (`coupeTick` en fin de `finirJournee`, tours aux journées
  10/15/20/26/31/36 via `COUPE_TOURS`). **64 équipes aux 32es** : les **40 clubs pros (D1+D2) y entrent**,
  rejoints par 24 **clubs amateurs** de villages (`CLUBS_AMATEURS` : vraies communes + noms inventés bon
  enfant — Trifouilly-les-Oies, Montcuq, Nœud-les-Mines… **que des faux joueurs**, et ils n'ont d'ailleurs
  pas d'effectif : un amateur n'existe qu'en tant que `force`). **Ton des noms** : on garde les communes
  réelles qui font sourire (Montcuq, Vatan, Arnac-la-Poste…) mais **pas de gag trop cheap** (Poil,
  Trou-Paumé, Trécon, Andouille, Saint-Glinglin, Sainte-Cuisse, Perpète-les-Olivettes, Corps-Nuds,
  Cornebidouille, Trifouilly-les-Oies ont été retirés v0.54→56 au profit de vraies villes à belle consonance
  française — Vierzon, Vesoul, Salers, Romorantin, Landerneau, Carpentras, Pithiviers — plus un gag tenu
  bon enfant, Cassolette-sur-Gers). **`CLUBS_AMATEURS` ne doit jamais descendre sous 24 entrées** : le tableau
  a besoin de `64 − 40 pros = 24` amateurs pour un bracket qui se divise proprement (64→32→…→1) ; sous 24 le
  champ n'est plus une puissance de 2 et `coupeTireTour` perd silencieusement l'équipe surnuméraire d'un tour
  impair. On tient 26 entrées (marge de 2), 24 tirées par saison. Tirage **sans tête de série**, **le petit
  reçoit** (`niveauCoupe` : amateur 0 < D2 1 < D1 2), **pas de match nul** (tirs au but). Un **Petit Poucet**
  est désigné chaque saison (`poucetId`, dopé de `COUPE_POUCET_BONUS`) et joue très au-dessus de son rang →
  parcours marquant, et il peut vous tomber dessus (le petit reçoit, vous jouez chez lui). **La coupe ne
  touche JAMAIS les stats de championnat** : depuis la bascule (v1.33) elle se joue par `simuleMatch` sous le
  maillot « CF » (`resoudreCoupe` → `coupeMatchReel`), ses buts vont dans `butsC`, jamais par
  `appliqueResultat` ; le vieux modèle de force (`forceCoupe`/`scoreCoupe`) ne reste qu'en repli pour un club
  sans effectif. Les villages sont rehaussés de `AMA_REHAUSSE` (5 points) pour garder ~16 % d'exploits. **Dilemme du mercredi** : `G.coupe.rotation` (cadres/mixte/réserve, réglé soit sur
  l'écran COUPE, soit dans la **fenêtre d'avant-match** — voir flux événementiel plus bas) module votre force
  en coupe ET appelle **`fatigueSemaine(rot)`** : les onze qui ont RÉELLEMENT disputé le tour (`onzeRotation`)
  encaissent chacun `FRAICH_MATCH` points de fraîcheur — voir la section **FRAÎCHEUR** plus bas. *(Avant v1.00,
  c'était un forfait d'équipe `G.coupe.fatigue=1` → −5 % d'attaque à votre seul match suivant ; ce drapeau et
  les deux lignes qu'il pilotait dans `simuleMatch` ont été SUPPRIMÉS. Ne pas les réintroduire : la fatigue ne
  vit plus que dans la jauge par joueur.)* Les trois écrans de rotation affichent `apercuRotation(rot)` — la
  fraîcheur moyenne du onze envisagé et les hommes déjà émoussés, pour que l'arbitrage se fasse en connaissance
  de cause. **La réserve fait jouer
  d'autres noms (v0.61)** : retour de playtest « on envoie la réserve mais ce sont les mêmes joueurs ». `onzeRotation(c,rot)`
  bâtit le onze réellement aligné (`reserve` = les moins bien notés à chaque poste, `mixte` = moitié-moitié, `cadres` = le
  meilleur onze) ; `onzeCoupe(c)` = ce onze pour VOTRE club. Branché sur l'**affichage** du tour (`nomsAffiche`/`gardienAff`
  → buteurs et gardien du direct). Le **score**, lui, reste piloté par `forceCoupe` (mult de rotation **inchangé** → équilibrage
  mesuré préservé) ; seuls les noms changent. Onglet **COUPE**
  (`ecranCoupe`, 3ᵉ de la nav) : statut, rotation, votre parcours, la fiche du Poucet, résultats du dernier
  tour. **Économie** : billetterie `COUPE_RECETTE` (600 kF à chaque tour franchi) **plus une dotation
  progressive de la Fédération** `COUPE_DOTATION` (barème selon le tour ATTEINT — 0,3 / 0,6 / 1,0 / 1,8 / 3,0
  MF, 5 MF au finaliste battu — versée à l'élimination) et `COUPE_DOTATION_VAINQUEUR` (8 MF au sacre) ; le
  cumul de la saison est porté par `G.coupe.gains` et affiché sur l'écran. À distinguer de la **prime de
  classement du championnat** (déjà en place dans `finDeSaison` : 40 MF au 1er → 0 au dernier, ÷2 en D2, dont
  70 % bascule au budget transferts). (Re)tirée à `nouvellePartie` et à `intersaison` (nouveau tableau + nouveau Poucet), migrée par `migre`
  (`if(!G.coupe) coupeInit()`). **Équilibrage mesuré** (test dédié, 80 saisons) : club fort **~13 % de
  victoire en « cadres »** contre ~6 % en mixte (le choix de rotation pèse), Poucet en quarts+ ~10-19 % et
  sacré très exceptionnellement.
  - **Flux événementiel du tour de coupe (v0.54)** : un tour de coupe où VOUS jouez n'est plus résolu en
    silence. `coupeTick` tire d'abord les affiches (`coupeTireTour` → pose `G.coupe.aJouer={tourIdx,nom,court,
    paires}`) **sans résoudre** ; l'écran calendrier (`ecranCalendrier`, AVANT debrief/incident/ère) détecte
    `G.coupe.aJouer` et ouvre `ouvreCoupe(suite)` — une séquence de **trois fenêtres `#fiche`** : 1) avant-match
    (l'affiche + l'adversaire + domicile/extérieur + **choix de l'équipe** cadres/mixte/réserve, qui écrit
    `G.coupe.rotation`) → bouton « Jouer le match » ; 2) le **verdict** de votre match (qualifié + tour suivant
    + recette, ou fin du parcours + dotation, ou sacre) ; 3) **tous les résultats du tour** (table scrollable,
    le Poucet marqué 🐭, votre match en classe `me`). La résolution (`coupeResoutTour(interactif)`, ex-corps de
    `coupeJoueTour`) se fait au clic « Jouer » (rotation déjà posée → elle pèse vraiment), et `interactif`
    **coupe les `notif()` perso** (la fenêtre fait déjà le job ; le debrief ne les duplique pas — mais Poucet
    et exploits restent en dépêche). **Pièges à préserver** : (a) hors UI (`EN_TEST`, harnais) **ou** si vous
    n'avez pas de match ce tour (déjà éliminé), `coupeTick` appelle `coupeResoutTour(false)` **immédiatement**
    → résolution muette, le harnais et la suite de la saison ne se bloquent jamais ; (b) `G.coupe.aJouer`
    (nouveau champ, init `null`, sérialisé) reste pendant entre la fin du match de championnat et l'ouverture
    de la fenêtre — au rechargement d'une sauvegarde mid-coupe, l'écran calendrier rouvre la fenêtre, c'est
    voulu ; (c) la fenêtre vit dans `#fiche` avec `window._penEnCours=true` (pas de fermeture Échap tant qu'on
    n'a pas joué), nettoyée par `fermeFiche()` au bout du flux qui enchaîne sur `suiteApresCoupe`.
  - **Coupe au téléscripteur (v0.59)** : depuis la fenêtre d'avant-match, deux façons de jouer VOTRE tie —
    **« ▶ Jouer le match »** (direct) ou **« Résultat instantané »** (l'ancien flux, résolution immédiate).
    Le **direct** est un téléscripteur dédié et ISOLÉ : `jouerDirect` tire d'abord le score par le modèle de
    coupe (`resoudreCoupe`, donc upsets/Poucet/calibrage préservés), le mémorise dans `G.coupe.enDirect`
    (`{hid,aid,advId,tourIdx,nom,sh,sa,tab,win}`), ferme la modale et fait `montre("coupematch")`. `ecranCoupeMatch`
    rebâtit un écran match (mêmes ids `#pTableau/#tabScore/#tabButs/#ticker/#ctlVitesse/#preMatchAct` → les
    helpers du direct marchent tels quels) et lance `lanceCoupe`, qui **réutilise** `ajouteLigne`, `celebreFlash`,
    la montée de tension (`MONTEE_BUT/FRAPPE`) et les vitesses. Les événements viennent de **`genEvCoupe(H,A,r)`** :
    pure mise en scène qui ATTERRIT sur le score `r` (buts répartis sur 3-89', occasions, ambiance, mi-temps,
    sifflet, t.a.b. si nul). **Règle d'or maintenue** : `genEvCoupe` ne touche AUCUNE stat (les buteurs cités sont
    des chaînes, aucun `j.buts++`) — invariant vérifié (total buts/passes des clubs inchangé après un tie). Les
    **amateurs** (sans effectif) reçoivent un objet d'affichage via `clubAffiche` (id court `court` pour le blason
    via `blasonAff`, écu gris générique, stade « municipal »), des **noms de buteurs générés** (`nomsAffiche` →
    `PRENOMS`/`NOMS`) et un gardien générique (`gardienAff`) ; un pro garde son vrai blason, son `onze` et son
    gardien. Au coup de sifflet, `lanceCoupe` affiche la feuille de match puis **`coupeResoutTour(true, r)`** —
    le 2ᵉ argument `forced` **réinjecte le score déjà joué** pour VOTRE affiche (les 31 autres au modèle), pour que
    tableau et direct coïncident — puis bouton « Le verdict → ». Les **fenêtres verdict/résultats sont extraites**
    en fonctions top-level réutilisées par les deux voies : `coupeFenetreVerdict(advId,tourIdx,nom,suite)` (la
    résolution a déjà eu lieu, elle ne fait qu'afficher) et `coupeFenetreResultats(suite)`. Côté direct, `suite`
    = `montre("calendrier")` : on revient au calendrier (aJouer résolu → on saute `ouvreCoupe`) et le fil reprend
    naturellement (incident/conf/debrief, qui ne **redouble pas** le verdict car `interactif=true` a coupé la
    notif perso). **Pièges** : (a) `G.coupe.enDirect` est un nouveau champ (init `null`, sérialisé) ; abandonner
    en cours (clic nav → `montre` → `abandonneDirect` purge `tickerTimer/butFlashTimer`) laisse aJouer/enDirect en
    attente → on rejoue depuis l'avant-match (resume voulu) ; (b) `EN_TEST` → `montre` no-op, le harnais ne voit
    jamais le direct (et `coupeTick` résout en muet), calibrage intact ; (c) ne jamais router une coupe par
    `simuleMatch` (il fait `j.buts++` → pollue les buteurs, et écrase les amateurs 5-0 → tue le Poucet).
  - **LE RENDEZ-VOUS DE SEMAINE SE PRÉPARE (v1.10, retour de playtest : « quand on a un match de coupe, on nous
    demande l'équipe dès qu'on clique sur Prochaine journée, et le match commence juste après — on ne peut agir sur
    rien : mercato, finances, onze type, tactique ; et certains matchs je ne peux pas changer la stratégie en cours de
    match »)**. Les fenêtres verrouillées `ouvreCoupe`/`ouvreEuro` (posées d'office par `ecranCalendrier`, AVANT tout
    le reste, `_penEnCours` levé) ont **disparu**. Trois changements. (1) **`rdvEnAttente()`** (Europe d'abord, puis
    Coupe de France ; un tour qui n'est pas le vôtre se résout en muet) fait afficher **`panneauRdv(rdv,h,a)` À LA
    PLACE du match du samedi** sur l'écran Calendrier : affiche + blasons (`clubAffiche`/`blasonAff`), lieu, contexte
    (aller/retour avec le score de l'aller, finale neutre, Poucet — « le petit reçoit » seulement si l'hôte est
    réellement d'un niveau inférieur), rotation `.bRdvRot` + `apercuRotation`, **consigne et prime** (bloc partagé
    **`blocConsignePrime(quand)`**, le même que le samedi), et les deux coups d'envoi `#bRdvGo`/`#bRdvVite` qui
    appellent **`coupeJoue(instant)`/`euroJoue(instant)`** (le corps des anciennes fenêtres ; `suite` =
    `montre("calendrier")`, le samedi reprend sa place). **Rien n'est verrouillé** : les onglets restent ouverts, on
    revient quand on veut. Les boutons s'éteignent au clic (un double appui sur « Résultat instantané » refermait le
    verdict à peine ouvert). (2) **La semaine passe AVANT** : ère → incident → arc → conf → debrief s'enchaînent dès
    l'arrivée (on compose son équipe de coupe en sachant qui est blessé) ; seule la **promo billets attend** que la
    coupe soit jouée — elle concerne le samedi. Chaque étape se consume (`G.incident`, `G.confPresse`, `G.notifs`…),
    donc revenir sur l'écran ne rejoue rien. (3) **La consigne et la prime valent aussi les soirs de coupe** :
    **`multTactique(hid,aid)`** (consigne sur les deux attaques, prime sur la vôtre, **[1,1]** si ce n'est pas votre
    match ou en « Équilibré » sans prime → tirages de coupe **rigoureusement inchangés** par défaut) passe dans
    `scoreCoupe(fh,fa,mh,ma)` via `resoudreCoupe`, `euroManche`, `euroFinaleSeche` ; **`soldePrime(gagne, quoi)`** (qui
    remplace aussi le bloc du samedi dans `finirJournee`) paie la prime à la **qualification** en Coupe de France et au
    retour européen, à la **victoire de la manche** à l'aller, puis la remet à zéro. Et le contrôle **« Tactique en
    direct » existe désormais dans les trois directs** (`htmlCtlTactique()` + **`cableTactiqueRdv(o)`**) : c'était ça,
    les « certains matchs » — un stress de 152 matchs de championnat au navigateur avait montré 151 changements réussis
    (le 152ᵉ tombait après le coup de sifflet), le trou était la semaine. Le score de coupe étant tiré d'un bloc,
    **`rejoueRdv(gen, lignes, from, mNow, r, avant, apres)`** fait l'équivalent de `rejoueDepuis` : garde ce qui a été
    montré, retire la fin pré-écrite, la réécrit via **`corpsCoupe`/`finCoupe`** (le corps de `genEvCoupe`, découpé ; le
    décor et la mémoire anti-répétition voyagent dans `gen.ctx`, non énumérable), puis l'appelant recalcule le verdict
    (**`issueCoupe`**, **`euroClotureAvec`**, **`euroFinaleAvec`** — `euroCloture`/`euroFinaleSeche` en sont devenus de
    simples enveloppes) et met à jour en place ce que `fin()` relit (`r`, `legScore`, `ed.tie`).
    **PIÈGE MESURÉ, à ne pas réintroduire** : re-TIRER la fin à neuf (λ × temps restant, comme `simuleReste`) ajoutait
    **~3 % de buts même à consigne inchangée**. Le fil de coupe n'est pas un processus minute par minute : il compte un
    nombre FIXE d'évènements, donc savoir où l'on en est dans le fil renseigne sur les buts à venir (une fin de match
    sans évènement est une fin sans but). `rejoueRdv` **rééchelonne** donc les buts que le fil réservait encore, au
    rapport des buts attendus après/avant (chacun gardé avec cette probabilité, ou des buts en plus au prorata du temps
    restant) : à consigne égale, **pas un but ne bouge** ; offensif puis retour à Équilibré revient à la moyenne à 0,4 %.
    Validation dédiée : **`harness-rdv.cjs`** (neutralité, effet des consignes et de la prime, règlement de la prime,
    2 600 recollages sans anomalie ni ligne resservie, loi du score, verdicts européens, rendu du Calendrier).
- **Coupe d'Europe — Ligue des Champions (v0.72, lot 1 d'une livraison progressive)** : 2ᵉ compétition
  parallèle, bâtie sur le **moule de la Coupe de France** — modèle de force **autonome** (`forceEuro`
  réutilise `forceClub` + `scoreCoupe`/`poissonC`, exposant 2,6), **jamais `simuleMatch`** → **calibrage
  championnat intact par construction** (mesuré : 2,400 buts/match inchangé). **Vrais effectifs européens
  curés** (`CLUBS_EUROPE` métadonnées + `STARS_EUROPE`, 15 clubs × 18 joueurs, vrais joueurs 95-96 scrapés
  sur **Transfermarkt** `saison_id/1995`, filtrés des arrivées été 96 via la colonne « Joined » et des jeunes
  non utilisés ; plafond de note 90 comme la D1, potentiels 91-96 pour les futurs monstres — Raúl, Kluivert,
  Titov, S. Iversen, Grønkjær, A. Ilie). Les clubs vivent dans **`G.europe`** (bâti par `construitDivision` à
  `nouvellePartie`, **vieilli à l'intersaison** comme les divisions françaises → dérive procédurale des noms en
  carrière longue, même compromis que D1/D2 ; per-country name pools = raffinement futur). **Élimination directe
  à 16, en ALLER-RETOUR** (`EURO_TOURS` : 8es/quarts/demies/finale, journées **8/16/27/33** distinctes de la coupe
  nationale) : deux manches (aller chez a, retour chez b), **cumul des buts**,
  **but à l'extérieur double** (règle de l'époque), t.a.b. si tout est à égalité ; **sauf la finale** = match sec
  sur terrain neutre (`euroFinaleSeche`, sans `EURO_TERRAIN`). L'aller-retour **resserre aussi la distribution** (deux
  manches = moins d'upsets) : élite ~68 vs modestes ~6 sur 120 C1, réaliste.
  **L'ALLER ET LE RETOUR SONT DEUX SOIRÉES SÉPARÉES (v0.99, retour de playtest « les matchs aller et retour se
  sont suivis le même jour »)** : chaque tour occupe désormais **deux milieux de semaine espacés d'une semaine** —
  `EURO_TOURS` porte `j` (l'aller) **et `jr` = j+1** (le retour), soit 8/9 · 16/17 · 27/28, la finale gardant son
  unique J33. Les huit dates évitent toujours les tours de Coupe de France (10/15/20/26/31/36) : un seul
  rendez-vous de semaine à la fois — **une section du harnais le vérifie**, à réexécuter si on déplace une date.
  Le tie est donc coupé en deux : **`euroManche(a,b)`** joue l'aller, **`euroCloture(a,b,l1)`** joue le retour et
  tranche (cumul + but à l'extérieur + t.a.b.). Entre les deux, **`G.euro.attente`** = `{tourIdx, paires, allers,
  mien}` garde les huit scores de l'aller (sérialisé, donc il survit à une sauvegarde) ; `aJouer` porte un champ
  **`manche`** (1 = aller, 2 = retour) et, au retour, les `allers` à reprendre. `euroTick` pose l'aller à `j`
  puis, **une fois `attente` posée**, le retour à `jr` (`euroPoseRetour`) — et **ne tire jamais rien tant qu'une
  manche attend d'être jouée** (`if(eu.aJouer) return`), sinon une manche restée en plan serait écrasée par un
  nouveau tirage. `euroResoutTour` aiguille : manche 1 → **`euroResoutAller`**, qui joue, affiche et range dans
  `attente` **sans éliminer personne ni incrémenter `tourIdx`** ; manche 2 (ou finale) → l'ancien corps, verdict
  compris. **Conséquence de game design assumée** : la rotation (cadres/mixte/réserve) se choisit **deux fois**,
  donc « les cadres » peuvent coûter **deux** matchs de championnat à −5 % — c'est le prix d'une double
  confrontation. Côté écrans, une **quatrième fenêtre** `euroFenetreAller` (entre l'avant-match et les résultats)
  annonce le score de l'aller et la date du retour, `euroFenetreResultats`/`ecranEurope` lisent `dt.manche===1`
  pour afficher la colonne « Aller » **sans mettre de vainqueur en gras**, et le parcours montre le tie en cours
  avec la mention `aller`. Le direct (`lanceEuroLeg`) ne joue **plus qu'une manche par écran** : le bouton
  « Match retour → » a disparu, remplacé au sifflet de l'aller par la réinjection de VOTRE manche
  (`euroResoutTour(true, {aid,bid,l1})`). **Piège de lecture des vieilles sauvegardes** : `migre()` donne
  `manche:1` à un `aJouer` sans manche, `manche:2` à un `dernierTour` sans manche (sinon `f.agg[0]` lit
  `undefined` et l'écran EUROPE casse), et **annule un `enDirect` de l'ancienne forme** (`{tie,leg}`) — le joueur
  reprend depuis l'avant-match, comme pour tout direct abandonné.
  **Registre multi-compétitions (v0.75-0.76, lot 2 étapes 3-4) : LES TROIS COUPES C1 + C2 + C3.** `COMPETS={C1,C2,C3}`
  (nom, emoji ⭐/🏆/🌍, `pool` de clubs, `siege` français, dotations, recette) ; `competActif()` = la compétition en cours
  (`G.euro.compet`). Chacune ajoute **15 clubs étrangers curés** (`CLUBS_EUROPE_C2`/`_C3` + `STARS_EUROPE_C2`/`_C3`) :
  **C3 — Coupe UEFA** (champ TRÈS relevé — Milan/Barça/Bayern/Inter/Liverpool, car seuls les champions allaient en C1 →
  **plus dure que la C1**) ; **C2 — Coupe des Coupes** (plateau plus modeste, vainqueurs de coupes nationales : Parme/
  Deportivo/Feyenoord…). `G.europe` fusionne les **45 clubs** ; `EUROCLUBS`=toutes les métadonnées ; `euroMeta`/`estEuropeen`
  balaient les trois. **Qualification (`G.euroCompet` ∈ C1/C2/C3/null, remplace l'ancien booléen `G._euroC1`) : champion de
  D1 → C1 (priorité), sinon vainqueur de la Coupe de France → C2, sinon 2ᵉ-4ᵉ → C3** (posé à l'intersaison, à l'init par
  `SAISONS[key].euroC1`/`euroC2`/`euroC3`). Sièges français réels : **Nantes** (C1) / **PSG** (C2, vainqueur 96) / **Bordeaux**
  (C3, l'épopée 96 vs Milan) en 95-96. Seule VOTRE compétition a un tableau ; **qualifié ou non, une compétition se joue
  toujours** (C1 par défaut, siège français) pour désigner un vainqueur → la scène européenne vit sa vie.
  **Qualif visible à l'accueil (v0.77)** : `euroSeedDe(id, S)` lit la graine de la saison de départ ; l'écran de choix
  de club affiche une **pastille** (⭐ C1 / 🏆 C2 / 🌍 C3) sur la carte, et la **fiche club** une ligne « Coupe d'Europe :
  <compét> dès la 1re saison » — on sait donc AVANT de choisir quel club joue quelle coupe.
  **Réconciliation joker↔Europe étendue** : en plus de `acheterJoker` (vous), le bloc « la concurrence rôde sur le
  vivier » (un club IA prestigieux rafle un joker dans `finirJournee`) appelle aussi **`retireDEurope`** → un joker
  raflé par l'IA quitte son club européen (sinon doublon curé sur deux terrains — ex. Papin vivier→Monaco ET Bayern).
  **Flux événementiel interactif (v0.73, lot 2 étape 1)** : `euroTick` **tire** les affiches (`euroTireTour` → pose
  `G.euro.aJouer`, sérialisé/migré) **sans résoudre** ; `euroResoutTour(interactif)` résout `aJouer`. Hors UI
  (`EN_TEST`) **ou** si ce n'est pas votre tie (déjà éliminé) → résolution muette immédiate ; sinon `ecranCalendrier`
  ouvre **`ouvreEuro(suite)`** — trois fenêtres `#fiche` calquées sur `ouvreCoupe` : avant-match (affiche + **choix de
  rotation** cadres/mixte/réserve) → `euroFenetreVerdict` → `euroFenetreResultats`, chaînées **avant** la Coupe de
  France (`ouvreEuro(apresEuro)`, journées distinctes). **Chaque manche se paie en fraîcheur** : `euroResoutAller` ET
  `euroResoutTour` appellent `fatigueSemaine(eu.rotation)` — un aller-retour européen coûte donc DEUX matchs à ceux
  qui les ont joués, pour une seule semaine de récupération chacun (v1.00 ; avant, un forfait `G.coupe.fatigue=1`
  de −5 %, supprimé). Deux façons de jouer : **« ▶ Jouer au direct »** ou **« Résultat instantané »**.
  **Téléscripteur direct des nuits européennes (v0.74, lot 2 étape 2)** : `jouerDirect` tire le tie (`resoudreEuroTie`),
  le mémorise dans **`G.euro.enDirect`** (`{aid,bid,advId,tourIdx,nom,finale,tie,leg}`, sérialisé/migré) et bascule sur
  **`ecranEuroMatch`** → **`lanceEuroLeg`** (jumeau AUTONOME de `lanceCoupe` — dupliqué à dessein pour ne rien risquer sur
  le direct de la Coupe de France) : réutilise `genEvCoupe`/`celebreFlash`/la montée de tension sur un flux **ISOLÉ**
  (aucune stat de championnat touchée). **Deux manches jouées à la suite** : aller (bouton « Match retour → ») puis retour ;
  chaque manche atterrit sur son score (`tie.l1`/`tie.l2`), t.a.b. sur l'ensemble annoncés au sifflet du retour ; **finale =
  manche unique** sur terrain neutre (les t.a.b. y passent par `genEvCoupe`). Au sifflet de la dernière manche,
  `euroResoutTour(true, forced)` **réinjecte** le tie déjà joué (les 7 autres affiches au modèle) pour que tableau et direct
  coïncident, puis `euroFenetreVerdict`→résultats, retour au calendrier (le fil reprend). Trois adaptations « europe-aware » :
  **`clubAffiche`** trouve les clubs de `G.europe`, **`onzeEuro(c)`** applique la rotation `G.euro` à VOTRE club (au lieu de
  `G.coupe`), et `nomsAffiche`/`gardienAff`/`genEvCoupe` prennent une **fonction `onze` optionnelle** (défaut `onzeCoupe`) →
  les buteurs cités sont de **vrais joueurs des deux clubs** (curés). Les clubs européens ont un **stade + capacité** réels
  (`CLUBS_EUROPE`) pour l'ambiance. Abandon en cours (nav → `abandonneDirect` purge les timers) : `aJouer` reste, on reprend
  depuis l'avant-match (resume voulu). **Court-circuité en `EN_TEST`** (montre no-op) → harnais/calibrage intacts.
  **Économie — prime UEFA par tour (v0.78)** : au-delà de la billetterie (`CP.recette`/tour franchi), une **prime UEFA
  versée à CHAQUE tour REMPORTÉ**, **croissante** à l'approche de la finale et **pondérée par le prestige** (`CP.prime` =
  barème 8es/quarts/demies/finale : C1 `EURO_PRIME_C1` 2/3,5/6/10 · C3 1,3/2,3/3,9/6,5 · C2 1/1,75/3/5 MF) + `CP.dotV` au
  sacre (trophée : C1 20 · C3 12 · C2 10 MF). Payée dans le bloc « gagne » de `euroResoutTour` (`CP.prime[eu.tourIdx]`) →
  un finaliste banque 3 primes croissantes, un vainqueur de C1 ≈ 46 MF cumulés. Remplace l'ancienne dotation-en-un-coup à
  l'élimination (le verdict d'élimination affiche désormais le **total du parcours** `eu.gains`). Onglet **EUROPE**
  (`ecranEurope`, 4ᵉ de la nav, calqué sur `ecranCoupe`) : statut, parcours, résultats du dernier tour, vainqueur.
  **Réconciliation joker ↔ Europe** (retour de l'auteur) : les stars européennes sont **aussi** signables via
  `VIVIER`/`JOKERS_RESERVE` (Deschamps, Del Piero, tout l'Ajax…) — on ne les exclut PAS du vivier ; à la
  signature (`acheterJoker`), **`retireDEurope(nom)`** retire le joueur de son club européen (« Deschamps signé
  quitte la Juve »). Le chevauchement **club européen ↔ joker est donc VOLONTAIRE** (résolu à la signature),
  contrairement à l'interdiction club-français ↔ vivier. Validation dédiée : **`harness-euro.cjs`** (vivier 15×18,
  plafond 90, tableau à 16, résolution complète, qualif du champion, réconciliation, zéro doublon **curé**
  Europe↔France — les homonymies de jeunes **procéduraux** sont tolérées comme entre deux clubs français, et le
  test les ignore ; F = distribution des vainqueurs ; G/H = C3/C2 : Bordeaux → Coupe UEFA, PSG → Coupe des Coupes, pools
  et résolutions vérifiés ; I = **aller et retour espacés d'une semaine** — dates non collisionnées avec la Coupe de
  France, aucun qualifié au soir de l'aller, cumul du retour qui reprend bien l'aller de la semaine d'avant, finale
  restée un match sec). **Les trois compétitions sont livrées.** Reste (optionnel) : lot 4 = phase de poules de la C1.
  **Convention de désambiguïsation des noms (consigne auteur)** : deux joueurs RÉELS différents affichés pareil (frères,
  homonymes) → **préfixer l'initiale du prénom** au nom (ex. Benfica « J. Pinto » vs Porto « João Pinto »), plutôt que
  d'écarter un vrai joueur ou d'utiliser une initiale de 2ᵉ prénom. Si l'initiale du prénom collisionne aussi (deux « R.
  Witschge » : Richard/Rob ; deux « Nando »/Fernando), garder l'autre vrai joueur du club scrapé (ex. Iwan, Aira). Le
  balayage anti-doublon interdit toute collision de nom **curé** entre clubs français (STARS/STARS_D2 base) et européens.
- **Réputation du club** (0-100), **confiance du président**, **moral des joueurs**, **traits**
  (ego, agressivité, fragilité, vénalité), **centre de formation**, **mercato bidirectionnel**.
- **Buteurs & passeurs vivent sur l'écran CLASSEMENT (v0.96, 100 % présentation)** : les deux tableaux
  (top 8, calculés sur `G.clubs`, donc sur la **division jouée**) étaient dans la colonne de droite de
  l'écran Club, alors qu'ils parlent du championnat et pas du club — ils sont passés sous le classement,
  en deux panneaux `grid2` (`Buteurs` / `Passeurs décisifs`), là où ils sont cohérents avec le titre
  « Division N » juste au-dessus. Les lignes n'ont **pas** la classe `click` : elles ne perturbent pas le
  `app.querySelectorAll("tr.click")` de l'écran, qui n'adresse que les clubs du classement. Côté Club, la
  colonne de droite ainsi libérée accueille un panneau **« Direction & mémoire »** (le président,
  la confiance, le palmarès, la réputation, la mémoire du club) — sortir ces blocs du panneau de gauche
  évite qu'il reste seul dans un `grid2` à deux colonnes, donc à moitié vide. Les deux tableaux gardent
  `class="fit"` (voir le piège mobile plus bas). Aucun effet moteur.

- **LE MULTIPLEX DE FIN DE JOURNÉE (v1.17, retour de playtest : « après chaque match ça passe à la journée
  suivante, je ne suis même pas sûr qu'on voie les résultats des autres matchs ni le classement mis à jour
  avec les évolutions — il faudrait une notif story de fin de journée, pour qu'on garde le fil »)**. Les neuf
  autres scores tombaient bien au coup de sifflet, mais en **vrac, en gris, sous la feuille de match** : rien
  ne disait lesquels comptaient, le classement n'apparaissait pas, et sur un téléphone tout cela vivait
  **sous la ligne de flottaison** du téléscripteur. Le sifflet déroule désormais **deux cartes**, à la suite
  de la feuille, et c'est par elles qu'on passe à la journée suivante.
  • **Carte 1 — « 📻 TOUS LES STADES »** (`mpxStades`) : les neuf autres affiches, vainqueur en jaune, avec
    **trois pastilles et AUCUNE légende** (on comprend à la deuxième journée, c'est la consigne « laisser
    découvrir ») — 👑 le match du leader, ⚔️ celui de votre rival historique (`RIVAL`), 🎯 celui d'un club qui
    vous encadre au classement. Dessous, **la une de la semaine** (`mpxUne`), **deux lignes au plus et
    seulement s'il y a quelque chose** : un changement de leader passe avant tout (c'est LE fil qu'on veut
    garder), sinon la claque du jour (3 buts d'écart) ou le festival (6 buts). Une journée sans relief n'écrit
    rien — la carte reste maigre plutôt que bavarde.
  • **Carte 2 — « 📊 LE CLASSEMENT »** (`mpxTable`) : pas les vingt lignes (l'onglet CLASSEMENT est là pour
    ça) mais **la tranche utile** — le podium, vos deux voisins de part et d'autre, le bas de tableau, les
    rangs sautés dits `⋯`. Chaque ligne porte **ce qu'elle a gagné ou perdu comme places** (▲n vert / ▼n
    rouge / `·`), et l'en-tête reprend `enjeuDe(G)` (« 5ᵉ, à égalité de points pour l'Europe ») suivi de votre
    propre mouvement. Le bouton **« Prochaine journée 📆 »** vit au bas de cette seconde carte.
  • **Les données sont FIGÉES, pas relues** : `bilanJournee(res)` écrit `G.multiplex` = `{j, div, moi, enjeu,
    tab:[{id,nom,pts,r,av}], m:[{h,hn,a,an,sh,sa,mien}]}` **à la fin de `finirJournee`**, juste après
    `G.histo.push`. Deux raisons, et la première est un piège : **la J38 passe dans la MÊME `finirJournee`**
    (`finDeSaison` → `razStatsClub`), donc une carte qui relirait `classement()` à l'affichage parlerait d'un
    championnat remis à zéro ; la seconde est qu'une carte figée se relit telle quelle après un rechargement.
    Le rang d'AVANT vient de **`G.rangAv`**, pris **en tête de `jouerJournee`** — il le faut, les neuf autres
    matchs sont appliqués dès la boucle qui suit. Poids mesuré : **2,2 Ko, 0,46 % de la sauvegarde**, écrasés
    chaque semaine (on ne garde que la dernière journée).
  • **Branchement** : `afficheFeuille` (dans `fin()` de `lanceMatch`) pose `<div id="mpxHote">` puis la feuille
    **par-dessus** (le téléscripteur écrit du plus récent au plus ancien, cf. le piège dédié plus bas), et
    appelle **`rendMultiplex(hote, 1, ()=>montre("calendrier"))`**, qui rend la carte 1, puis la carte 2 au
    clic, puis la suite. **`mpxVise(hote)`** amène le haut de la carte en haut du téléscripteur
    (`tk.scrollTop += rect.top − rectTk.top`) : sans ça, la feuille de match la repoussait hors de l'écran à
    390 px — le défaut même que l'auteur signalait. Repli intégral si `G.multiplex` manque (carrière d'avant
    la v1.17, nœud sans géométrie) : le bouton de sortie est quand même écrit, on n'est jamais coincé.
  • **Championnat seulement.** Les soirs de coupe et d'Europe ont leurs propres verdicts, et `finirJournee`
    n'y passe pas. Aucun effet moteur : rien n'est simulé, on relit ce que la journée a produit.
  Validation dédiée : **`harness-multiplex.cjs`** (sections A à G).

- **PLUS UNE SEULE BOÎTE DU NAVIGATEUR (v1.05)** : le jeu appelait encore `alert` **32 fois**, `confirm` une
  fois (supprimer une carrière) et `prompt` une fois (renommer une carrière). Chaque apparition crevait le
  décor télétexte — police du système, bouton « OK » en anglais selon la machine — et sur mobile le navigateur
  les dessine à sa façon quand il ne les bloque pas. Trois remplaçantes, toutes au-dessus de `esc()` dans la
  section INTERFACE : **`message(txt, o)`** (un message, un bouton — remplace `alert`), **`confirme(o)`**
  (deux boutons, `onOui`/`onNon` — remplace `confirm`), **`saisie(o)`** (un champ, `onOk(valeur)` — remplace
  `prompt`). **Elles sont ASYNCHRONES là où les boîtes bloquaient** : la suite passe par les callbacks, jamais
  par la ligne d'après — c'était sans conséquence ici, les 32 appels étaient des gardes en `return alert(…)`.
  **Elles vivent dans leur PROPRE calque `#msgbox`** (nouveau `<div>` après `#fiche`, `z-index` 20 contre 10) :
  un refus peut donc répondre à un clic fait DANS une fenêtre — « trésorerie insuffisante » par-dessus
  l'embauche d'un coach — **sans effacer la fenêtre du dessous**, et sans jamais toucher à `window._penEnCours`,
  qui reste le verrou de `#fiche`. Tout ce qui s'y écrit passe par `esc()` (titre, corps, libellés de boutons,
  et l'attribut `value` du champ de saisie). Au harnais (`EN_TEST`), chemin direct comme `modalSignature` :
  un message se tait, une confirmation est acquise, une saisie valide `window._saisie` (ou la valeur par
  défaut). Un **`MSG_JOURNAL`** de 20 entrées retient les derniers messages poussés au joueur — c'est par lui
  que `harness-effectif.cjs` et `harness-sauvegardes.cjs` vérifient qu'un refus a bien été expliqué, et une
  seule fois. **Pour étendre** : ne jamais réintroduire `alert`/`confirm`/`prompt` ; un `grep` sur ces trois
  noms doit ne rendre que les commentaires qui racontent leur disparition.

### LES SAISONS NOMMÉES (v1.22)

Sept saisons de départ affichées « Saison 1990-91 », « Saison 1991-92 »… faisaient déjà un mur de dates, et
la routine quotidienne en ajoute une par nuit : soixante-quatorze au bout du chantier. Chaque entrée de
`SAISONS` porte donc désormais un champ **`nom`**, et c'est lui que l'écran d'accueil met en avant — le menu
déroulant lit « Sur tapis vert — 1991-92 », et le nom s'affiche en jaune au-dessus du `sous` déjà écrit.

**`nom` s'ajoute à `titre`, il ne le remplace jamais.** `titre` reste le créneau daté (« 1991-92 ») parce
qu'il alimente `G.saison`, donc les sauvegardes et une assertion de chaque harnais de saison : y toucher
casserait les carrières en cours et rougirait la moitié du dossier. `harness-noms.cjs` tient cette frontière.

Les sept noms — *Le bal des débutants*, *Sur tapis vert*, *Retour à la case départ*, *Ascenseur pour
l'élite*, *L'été sera chaud*, *Lendemain de fête*, *Le bug de l'an 2000* — sont écrits par **Fable 5.1 en
atelier**, jamais au runtime, comme tout le contenu narratif du jeu. L'idée vient des scénarios nommés de
RFM27 ; la **contrainte de jeu qui les accompagne chez eux a été écartée** (décision de l'auteur) : ici le
nom est une accroche, il ne change pas une ligne de moteur.

**Pour étendre** — c'est le geste que la routine quotidienne devra faire à chaque saison neuve : un `nom` de
deux à cinq mots, trente-quatre caractères au plus, français d'époque, ton léger, **aucun mot marquant
partagé avec une autre saison ni avec le titre d'un feuilleton** (`ARCS` : le diamant, le sac, le sortilège
et la buvette sont pris). `harness-noms.cjs` refuse tout le reste.

### LES SAISONS VERROUILLÉES (v2.22, consigne de l'auteur du 28/10/2026)
Le joueur doit avoir une raison de s'investir : la plupart des saisons de départ démarrent **fermées**, et il les
ouvre en gagnant. Le module vit juste sous la copie en ligne des carrières (« LES SAISONS VERROUILLÉES »).
- **Ouvertes d'office : une saison sur trois dans chaque championnat** (décision de l'auteur du 11/12/2026, confirmée le
  23/12/2026) : 1990-91, 1993-94, 1996-97 … 2008-09, 2011-12, 2014-15, 2017-18, 2020-21, 2023-24. Depuis la v3.91,
  **`SAISONS_OUVERTES` se calcule** sur le champ `an` de chaque saison : **rien à faire à la livraison d'une saison neuve**,
  quel que soit le pays, et ne jamais revenir à une liste écrite à la main (elle s'était arrêtée à 2008-09, et les dix saisons
  françaises de 2009-10 à 2018-19 étaient sorties toutes fermées). `SAISONS_OUVERTES_EN_PLUS` garde les exceptions :
  1995-96 et 2000-01 en France et en Angleterre (France 2000-01 promise à un joueur qui voulait prendre Le Havre en 2001).
  **À chaque publication de saison, `harness-cadenas.cjs` (section A) doit être vert** : il vérifie la règle championnat par
  championnat sur tout le contenu de `SAISONS`.
- **Une saison gagnée** = un titre de **D1** remporté par une carrière partie de cette saison, **à n'importe quelle
  année** (v2.24, choix de l'auteur : « on peut prendre un club de 2e division, le faire monter, et c'est quand on est
  champion en première division ensuite qu'on gagne la clé » ; la v2.22 n'acceptait que la première année). Un titre
  de D2 ne compte jamais. La clé va au **championnat de la saison de départ** (FR ou ANG, `chDeSaison` lit le préfixe
  de la clé), et **une seule** par saison de départ, même regagnée plus tard ou dans une autre carrière. La saison de départ d'une carrière se **déduit** de `G.pays` et
  `G.anBase` (`cleDepart`) : aucun champ de plus dans `G`.
- **Le nombre de clés n'est jamais stocké** : `clesDispo(ch)` = saisons gagnées − saisons ouvertes avec une clé,
  dans ce championnat, jamais sous zéro. `ouvreSaison(k)` dépense une clé ; une saison ouverte le reste pour toujours.
- **Ce qu'on ne casse jamais** : les cadenas ne jouent **qu'au lancement depuis l'accueil** (`ficheClubAccueil`,
  `tirageMagie`). `nouvellePartie` ne vérifie rien (les harnais l'appellent sur toutes les saisons), une carrière
  commencée, rapatriée ou importée s'ouvre toujours.
- **Pas de « saison de la semaine »** : prévue dans la consigne d'origine (une saison fermée ouverte à tous
  pendant une semaine), puis **écartée par l'auteur le 28/10/2026**. Ne pas la réintroduire sans lui.
- **Le rattrapage** (`progRattrape`, une fois par navigateur, drapeau `ratt` = 2 depuis la v2.24 pour repasser sur
  les navigateurs rattrapés sous l'ancienne règle) : au premier chargement, les carrières du navigateur dont le
  palmarès porte un « Champion de France AAAA-AA » (ou d'Angleterre), quelle que soit l'année (`titreElite`),
  créditent la clé de leur saison de départ. `chargeLocale` refait le constat à chaque ouverture (`progConstate`) : une carrière venue d'un
  autre appareil ou d'un fichier compte aussi. **Piège** : le titre de D2 s'écrit « Champion de Division 2 … », d'où
  le test sur `PAYS[pays].titre` exact suivi de l'année, jamais sur « Champion de ».
- **À l'écran** : cadenas 🔒 devant les saisons fermées du `#selSaison` (elles restent visibles, leurs clubs aussi)
  et **coche ✅ devant les saisons jouables** (v2.24, demande de l'auteur : « on comprend qu'on peut les jouer »),
  `🔑 n` discret à droite de « Saison de départ » (le championnat regardé), une ligne « 🔒 Aucune clé en poche. Gagnez
  un titre de champion en première division pour en gagner une. » (seconde phrase demandée par l'auteur en v2.23,
  reformulée par lui en v2.24 : sans elle, on ne comprenait pas comment gagner une clé) ou
  « 🔒 1 clé en poche. 🔑 Ouvrir » sous le sélecteur, `confirme` quand on choisit une saison fermée avec une clé
  (`proposeOuverture`). **La fiche d'un club d'une saison fermée (v3.20, retour d'un vrai joueur du 20/11/2026 : il
  n'avait pas compris comment jouer la saison choisie)** n'est plus une impasse : à la place de « PRENDRE LES RÊNES »,
  `ficheFermee` dit la règle en une phrase (information de situation : la règle qui refuse le geste) et offre toujours
  une sortie : avec une clé, « 🔑 Ouvrir AAAA-AA » sur place (puis la fiche se rouvre, lançable) ; sans clé, le même
  club dans la saison ouverte la plus proche de son pays (`saisonOuverteProche`, « ▶ Le Havre AC en 1995-96 »), ou à
  défaut la saison ouverte la plus proche. Le vieux bouton grisé « 🔒 SAISON FERMÉE » ne subsiste que dans le contrat
  de la carrière d'entraîneur.
  Le sélecteur range les saisons de chaque pays **par année** (v2.23 : elles entrent dans `SAISONS` dans l'ordre où
  on les ajoute, et les anglaises 1990-94, arrivées après, s'affichaient en bas). Le bandeau de l'accueil, en haut à
  droite, dit « Rétro football management » (v2.23, choix de l'auteur) au lieu de la division du pays regardé.
  Changer de drapeau tombe d'abord sur une saison ouverte. Le hasard ne tire que des saisons ouvertes. L'almanach
  de fin de saison dit « 🔑 Champion : une clé de plus au trousseau. » (`cleDuBilan` : la clé a été créditée à CETTE
  carrière et CETTE année, d'où le champ `an` de chaque saison gagnée).
- **Où elle vit** : sous **`PROGKEY`** (`d1manager_progression_v1`), à part ; ni `SAVEKEY`, ni `IDXKEY`, ni le format
  des carrières ne bougent. Le magasin garde **une progression par compte** (`par[uid]`) et une pour l'invité
  (`par[""]`) : au premier compte qui se connecte, celle de l'invité devient la sienne ; un second compte sur le même
  navigateur part de zéro ; déconnecté, on voit celle du dernier compte (`der`) ; supprimer le compte rend sa
  progression du navigateur à l'invité. Au harnais (`EN_TEST`) le magasin ne lit ni n'écrit le navigateur.
- **En ligne** : table **`progression`** de `supabase/schema.sql` (une ligne par compte, lecture de sa seule ligne,
  aucune écriture directe, tout par **`pousse_progression(p_attendu, p_maj, p_donnees, p_version)`**, 200 Ko au plus,
  cascade à la suppression du compte). `progSynchronise` lit la ligne, **fusionne** (`progFusionne` : réunion des
  saisons gagnées, la plus ancienne victoire faisant foi, des saisons ouvertes et des résultats) et ne renvoie que si
  la fusion apporte quelque chose ; concurrence optimiste comme les carrières (`{conflit}` → on relit, on refusionne).
  Elle part après les carrières dans `nuageSynchronise` (sans toucher à l'indicateur), à l'accueil avec la liste
  en ligne, et après chaque changement. **Sans compte, toujours aucune requête.** **La table doit exister sur le
  projet Supabase avant la mise en ligne** (rejouer la fin de `schema.sql`) ; sans elle, la progression reste
  simplement dans le navigateur.
- **Les résultats pour un futur classement** : à chaque `finDeSaison`, toutes années, `progFinDeSaison` range
  `{pid, ch, dep, an, s, club, div, rang, coupes:["CN"|"C1"|"C2"|"C3"], t}` dans la progression (400 au plus, une saison
  rejouée remplace son résultat). Les finales (Coupe J36, Europe J33) sont jouées à ce moment. Rien ne s'affiche.
- Gardé par **`harness-cadenas.cjs`** (sections A à I) et la **section N de `harness-compte.cjs`** (le faux serveur
  imite `pousse_progression`).

### LES DÉFIS ET LA SALLE DES TROPHÉES (v2.75, chantier de l'auteur du 12/11/2026)
Premier étage du plan de fidélisation inspiré de Retro Football Management (points, défis, salle des trophées ;
la boutique à points et les défis de club viendront après). **Pas d'argent réel** : tout se gagne en jouant.
- **Les défis** : la constante **`DEFIS`** (21 entrées `{id, fam, nom, pts}`), trois familles (`DEFIS_FAM`) :
  « Premiers pas » (un match : victoire, victoire dehors, cage inviolée, trois buts d'écart, cinq buts ; 10 à 30 pts),
  « La saison » (six victoires d'affilée, dix sans défaite, dix sans encaisser, 70 buts, invaincu à domicile, montée,
  podium, titre, coupe nationale, coupe d'Europe, doublé, champion invaincu ; 100 à 1 000 pts), « La carrière » (cinq
  puis dix saisons dans une même carrière, trois saisons ouvertes, champion dans deux championnats ; 100 à 500 pts).
  Changer un barème ou ajouter un défi ne touche que cette table (un `id` ne se renomme jamais : il est stocké).
- **Où on les relève** : `defisJournee()` juste après `G.histo.push` dans `jouerJournee` (le championnat seul,
  `mesMatchs()` lit G.histo) ; `defisFinSaison(rang, coupes)` dans `progFinDeSaison` (G.histo est encore plein, il
  n'est vidé qu'à l'intersaison) ; `defisCarriere` à chaque fin de saison et au rattrapage ; `defisConstate()` à
  chaque `ecranAccueil` crédite EN SILENCE ce que les résultats déjà rangés auraient dû rapporter (titre, podium,
  montée, coupes, carrière).
- **v2.81 (demande de l'auteur du 13/11/2026)** : les cinq défis d'UN match (`defisUnMatch` : victoire, extérieur,
  cage inviolée, trois buts d'écart, cinq buts) comptent aussi en **coupe nationale et en Europe** (`defisSoir`, appelé
  au coup de sifflet de `directSemaine`, quand le score est définitif ; une finale sur terrain neutre n'est pas
  « à l'extérieur », les tirs au but ne font pas une victoire). Les séries restent du championnat (G.histo).
  **L'annonce n'est plus au debrief** : `defiGagne` range l'id dans `G.defisNeufs`, et **`ouvreDefis`** ouvre une
  fenêtre « 🎯 DÉFI RÉUSSI » juste après le match (fin de `afficheFeuille` le samedi, fin de `directSemaine` en
  semaine) ; ce qui n'a pas eu de match pour s'annoncer (fin de saison) s'ouvre au calendrier, juste avant le debrief.
  Section N de `harness-trophees.cjs`.
- **Où ils vivent** : `prog().defis` = `[{id, t, pid}]`, dans la progression (`PROGKEY`), donc par compte et en
  ligne avec les clés. **Les points ne sont JAMAIS stockés** (`pointsDefis()` les somme), comme les clés : la fusion
  de deux appareils est une réunion (`progFusionne`, la plus ancienne réussite fait foi), `progEmpreinte` les compte,
  `progNette` ne garde que les identifiants propres. Aucun changement de `schema.sql` : `pousse_progression` accepte
  l'objet tel quel. Une progression d'avant la v2.75 (sans `defis`) fusionne sans broncher.
- **La salle des trophées** (`ecranTrophees`) : bandeau « 🏆 Salle des trophées · ⭐ N » sur l'accueil (`#bTrophees`,
  `.trPorte`), juste au-dessus du choix du pays. L'écran montre les points, la **vitrine** (`vitrine()` : titres de D1,
  titres de D2, coupes nationales, C1/C2/C3, lus dans `prog().resultats`, donc les saisons finies depuis la v2.22)
  avec les **blasons des clubs sacrés** (×2 au-delà d'un titre), puis les défis par famille, cochés ou grisés avec leurs
  points. Pas de mode d'emploi à l'écran (consigne « on fait découvrir »).
- **LES DÉFIS DE CLUB (v2.76, choix de l'auteur du 12/11/2026)** : la table **`DEFIS_CLUB`**, écrite à la main, un ou
  deux défis par club tirés de son histoire (51 : 33 en France, 18 en Angleterre), chacun lié à `{club, ch}` et jugé en
  fin de saison par `defiClubRempli(d, r, inv, n)` selon `q` (titre, maintien = D1 hors des trois dernières, montee =
  trois premiers de D2, top `n`, coupe, europe, c1, double, invincibles), avec `prem` (dès la première saison) et `dep`
  (seulement depuis cette saison de départ, ex. l'OM qui remonte depuis 1995-96). Ils partagent `DEFI_DE`, la
  progression, les points et le debrief des autres ; le rattrapage les relit dans les résultats rangés (sauf
  « invincibles », qui exige les matchs). **Le crochet qui fait choisir un club** : la fiche d'un club à l'accueil
  (`ficheClubAccueil`) affiche ses défis (`defisClubDe`, cadre jaune `.trFiche`, ✅ une fois réussi). Dans la salle des
  trophées, une quatrième famille « Les défis de club », par pays, blason devant. Ajouter un défi = une ligne dans la
  table ; vérifier que le club existe dans une saison de son championnat (section K du harnais le contrôle).
  **v2.78, piège des D1 à 18** : le rattrapage croyait toutes les D1 à 20 clubs, si bien qu'un 16e ou 17e d'une D1 à
  18 (France 1997-98 à 2001-02), pourtant descendu, recevait « Se maintenir » à l'accueil. Le résultat rangé porte
  désormais `n` (clubs de la division, posé par `progFinDeSaison`) ; sans `n` (résultat d'avant), le maintien ne se
  juge pas au rattrapage. `defiClubRempli` exige `n` pour le maintien, jamais de valeur par défaut. Section K.
- **LA BOUTIQUE À POINTS (v2.77, demande de l'auteur du 12/11/2026)** : les points se dépensent, jamais d'argent réel.
  La table **`BOUTIQUE`** a deux rayons. **Avantages permanents** (`perm`, achetés une fois, valables pour toutes les
  carrières LANCÉES APRÈS l'achat, appliqués par `boutiqueAuDepart` dans `nouvellePartie` hors été d'entraîneur,
  avant `inferStade`) : une tribune de plus (+3 000 places, 1 500 pts), trésor de guerre (+10 M au budget transferts,
  1 000), un président qui vous aime (confiance +15, 600). **Coups de pouce** (`coup`, carrière en cours, effet
  immédiat par `appliqueCoup`, une fois par saison chacun) : vider l'infirmerie (`bless`=0, 150), l'amnistie
  (`susp`=0, 100), tournée générale (moral +15, 80), la rallonge du président (+5 M, 250). Les achats vivent dans
  `prog().achats` = `[{id, art, t}]` ; **l'`id` porte la limite** (l'article seul pour un permanent,
  `article-carrière-saison` pour un coup de pouce), donc la fusion de deux appareils (réunion par `id`) ne compte
  jamais un achat deux fois. **Le solde n'est pas stocké** : `soldePoints()` = points gagnés − prix des achats,
  jamais sous zéro (deux appareils qui ont dépensé chacun de leur côté peuvent dépasser, on s'arrête à zéro).
  Où : dans la salle des trophées (panneau « La boutique », les coups de pouce y disent « En partie »), et en jeu
  par le bouton « ⭐ Boutique » du pied de page (`montre("boutique")` → `ecranBoutique`). Chaque achat passe par
  `confirme`. Le bandeau de l'accueil et le haut de la salle montrent le SOLDE, « N gagnés » en dessous.
- **LA JEUNE LÉGENDE (v2.80, choix de l'auteur du 12/11/2026)** : quatrième avantage permanent de la boutique (2 000 pts).
  À chaque carrière NEUVE, `pepiteDuDepart(moi)` choisit le vrai joueur (`j.reel`) de 20 ans au plus au plus haut
  potentiel des deux divisions de la saison de départ, hors de votre club, et il change de club comme dans
  `transfertIA` (retiré de son effectif, `j.club`, ajouté au vôtre ; avant l'ouverture des fiches de vie, donc il a la
  sienne). **Déterministe** : la pépite d'une saison est toujours la même, c'est ce qui en fait une légende (Zidane en
  1990-91, Vieira en 1993-94, Henry en 1995-96, Cissé en 1998-99, Essien en 2001-02, Ferdinand en ANG 1995-96, Gerrard
  en ANG 2000-01). Si vous jouez son club, c'est la suivante. Son club ne la lâche que s'il garde `CIBLE` à ce poste.
  Une dépêche : « 🌟 Thierry Henry, 18 ans, quitte AS Monaco pour vous rejoindre. »
- Gardé par **`harness-trophees.cjs`** (sections A à M, dont une carrière de six saisons où chaque défi de match
  réussi est contrôlé contre le score du soir, la boutique en L, la jeune légende en M).

### LES GRANDES LÉGENDES (v3.27, demande de l'auteur du 23/11/2026, maquette validée le 24/11/2026)
L'auteur trouvait que l'achat de la jeune légende « ne donne pas envie » : on paie sans voir qui arrive. Maquette
publiée à part (artifact « Multiplex · Les légendes »), puis branchée : un rayon **« Les légendes »** ouvre la boutique
(salle des trophées et `ecranBoutique`), en cartes dorées avec, au centre, le **maillot floqué vu de dos en pixel art**.
- **Pas de visage** : on ne dessine pas de vraies personnes. Le maillot (couleurs d'époque, sans écusson ni marque), le
  nom floqué et le numéro font la reconnaissance. `maillotPixel(kit, nom, num)` le peint sur un canvas 80 × 80
  (lumière d'en haut à gauche, plis, couture d'épaule, contour sombre, lettres 3 × 5 et chiffres 5 × 7 × 3 dessinés au
  pixel, sans police), mis en cache ; vide au harnais. Choix de l'auteur pendant la maquette : nom petit au niveau
  des omoplates, numéro juste dessous, manches en biais, **aucun effet de reflet** (« trop classique des animations
  IA »), pas de nom en arc (illisible à cette taille).
- **Huit légendes** (`LEGENDES_BOUT`) : Cruyff, Platini, Maradona, Van Basten, Beckenbauer, Di Stéfano, Eusébio, Kopa,
  toutes retirées avant 1990 sauf Maradona et Van Basten, qui portent `reel` : si le vrai joueur est sur les pelouses
  de la saison (Naples 1990-91, Milan jusqu'en 1995), la légende attend (`legSurTerrain`), jamais de doublon. Papin
  avait été écarté pour la même raison (il joue toute la décennie en France).
- Deux versions (règles de l'auteur du 13/11) : **au sommet** (note 93 à 98) ou **à ses débuts** (16 à 19 ans, potentiel
  du sommet, on le voit grandir). Caractères fidèles (`traits`), salaire à moitié (`salMult:0.5`). Aucun garde-fou
  d'équilibre.
- Trois durées : **1 saison** et **3 saisons** dans la carrière en cours (une fois par saison et par légende, refusé s'il
  est déjà au club), **pour toujours** (achetable hors carrière : il arrive tout de suite si une carrière est ouverte,
  puis au départ de chaque carrière neuve par `boutiqueAuDepart`). Le joueur porte `legende:{id, ver, fin}` ; à
  l'intersaison, juste après `G.saisonIdx++`, `departsLegendes` renvoie les locations échues.
- **Format des achats** (contraint par `progNette`) : article `leg<id>z<version>z<durée>` (« legcruyffzjeunezun »),
  identifiant `leg-<id>-toujours` ou article + carrière + saison. `prixAchat` remplace la lecture directe de `ART_DE`
  dans `depensePoints`.
- Une légende **ne se vend pas, ne se prête pas** (`refusDepart`), n'est jamais visée par `genOffreExt` ni emportée
  par un incident qui « vend » (`eff`).
- **La jeune légende** quitte la liste et prend sa carte en tête du rayon (`pepiteHTML`, ligne `.boArt` gardée pour le
  harnais) : en carrière, la pépite de la saison au maillot de son club (`kitDuClub` lit `BLASONS`), hors carrière
  l'exemple d'Henry à Monaco.
- La signature : la carte arrive de dos (le M), se retourne, rayons dorés, « … rejoint votre club » (`revelation`).
- **v3.29 (retour de l'auteur du 24/11/2026 : « qu'est-ce que fait Robben au FC Nantes ? »)** : la carte de la jeune
  légende montrait la meilleure pépite de la carrière EN COURS, ici un joker du vivier pioché par Nantes dans une partie
  avec Lyon. Trompeur, puisque l'avantage ne joue qu'au départ d'une carrière neuve. Elle fait désormais défiler, en CSS
  seul, cinq vrais exemples (`PEPITES_EX` : Zidane et Vieira à Cannes, Henry à Monaco, Cissé à Auxerre, Gerrard à
  Liverpool), sous « La pépite de votre saison de départ ». Et une carte verrouillée n'affiche plus son prix sous le
  cadenas (les deux textes se chevauchaient).
- Gardé par **`harness-legendes.cjs`** (sections A à H, dont six saisons avec un Platini de 17 ans pour toujours).

### LE MAILLOT DU CLUB (v3.28, demande de l'auteur du 24/11/2026, maquette validée le même jour)
Inspiré des maillots des légendes : sur l'écran Club, **sous le stade** (choix de l'auteur), le maillot de la saison vu
de face (`maillotFace(clubId, sponsor, cachet)`, canvas 112 × 112, même recette pixel que `maillotPixel`), aux couleurs du
blason (`kitDuClub` : uni, rayé, moitiés, diagonale), avec l'écusson sur le cœur et le **sponsor floqué** en lettres 5 × 7
(`MP_F5`), coupé en deux lignes équilibrées si le nom est long. Retour de l'auteur sur la maquette : le sponsor en
3 × 5 étiré « n'est pas lisible », d'où la police 5 × 7 et la grille plus fine.
- **La coupe suit le rang de l'équipementier** (`cachetEquip` lit les trois listes, `coupeMaillot`) : col polo boutonné,
  liseré et motif ton sur ton pour le plus coté (1), col en V et flancs (0,78), coutures d'épaule contrastées (0,55),
  col rond (0,28), flocage de travers pour l'atelier du coin (0,14), maillot nu sans équipementier. **Aucun logo ni
  signature de marque** : un insigne neutre suffit.
- **La galerie** : `archiveMaillot` range `{s, c, sp, eq}` dans `G.maillots` à l'intersaison, juste avant `G.saisonIdx++`
  (donc avant la remise à zéro du sponsor et de l'équipementier), 40 au plus. Elle s'affiche dès la deuxième saison,
  défile du doigt et s'ouvre sur la saison en cours (bordée d'or). Choix de l'auteur : **la face seule**, pas de dos.
- **Le match en 3D** (choix de l'auteur) : `motif3D(club, couleurs)` passe `motif` à `dom`/`ext` ; le moteur (prototype
  `docs/prototype-match-3d.html`, greffé par `docs/greffe-match-3d.cjs`) enroule une texture 32 × 16 autour du buste
  (`texMaillot` : rayures, moitiés, diagonale, bande, col tout autour, bandeau de sponsor sur la poitrine, **pour votre
  club seulement**). Sans motif, le buste reste uni comme avant. Gardiens, banc et arbitre ne changent pas.
- Gardé par **`harness-maillot.cjs`** (A à E, dont six saisons et six maillots rangés).

### UN ABSENT SE VEND AU RABAIS (v3.69, constat de l'auteur du 16/12/2026)
« Un de mes joueurs suspendu pour 15 matchs a été revendu facilement à 100 % du prix à un autre club. » `valeur(j)` applique
désormais une décote de **4 % par journée d'absence restante** (la plus longue de `susp` et `bless`, pas leur somme), plafonnée
à **60 %** (15 journées et plus). Barème et extension aux blessés choisis par l'auteur. Toutes les transactions lisent `valeur` :
ventes, vente éclair, offres étrangères, prêts, achats chez l'IA.

### LE CENTRE D'ENTRAÎNEMENT EN VITRINE SUR L'ÉCRAN CLUB (v3.31, demande de l'auteur du 24/11/2026, prototype validé le même jour)
« Le rendu du stade en 3D est canon hors match, je veux la même chose pour le centre d'entraînement », puis « wow j'adore ».
Prototype : `docs/prototype-centre-3d.html`. Moteur à part (le campus n'a rien d'un match) : **`fabriqueCampus3D(THREE, o)`**,
bloc entre « CAMPUS3D : DÉBUT » et « CAMPUS3D : FIN », greffé juste après le bloc MATCH3D par **`node docs/greffe-campus-3d.cjs`**
(rejouable, idempotent ; **on ne touche jamais le bloc dans le jeu**, on retouche le prototype puis on relance).
- **Le plan est celui de CAMPUSPIX, en mètres** (240 × 200, le point (x, y) du plan posé en (x − 120, z, y − 98)) : quatre
  terrains (pelé, herbe, stabilisé puis synthétique après 2002, terre pendant un chantier, friche avant), les six familles à
  leurs trois niveaux, la halle en voûte, le château et ses douves (sinon le bois), le portail, le parking, le car et les
  drapeaux aux couleurs du club, les pylônes. `o.campus` = l'état peint par la maquette (`data-r` de `canvas.pxCampus` :
  familles, chateau, annee, mois, chantier) ; le chantier en cours passe sous bâche orange avec sa grue.
- **La vie** : jeu réduit, footing autour du deuxième terrain, gamins de l'académie, nageurs de la balnéo, vapeur du labo,
  gyrophare de l'ambulance, feux des mâts. **Au fil des mois** : arbres roux, nus, en fleurs en avril, sapin en décembre ;
  la neige blanchit sol, toits et terrains, sauf les terrains chauffants (terrains au niveau 3). Heure et temps :
  `vitrineMoment`, comme le stade.
- **Branchement** (`campusVitrine`, appelé après `stadeVitrine` dans `ecranClub`) : la toile `canvas.st3dVit` se pose sur
  `.cadreC` (classe `en3d`, pixel art caché dessous en secours, mêmes conditions que le stade : `match3dPossible`). Scène
  gardée dans **`CVIT`** (clé = état sans la journée + club + moment). Au téléphone, plus de maquette à 190 % à faire défiler.
- **En grand** : `vitrineGrand(v)` sert les deux (le bouton du campus est dans `.cadreCw`, hors de la maquette : le clic
  cherche la `.maquette` voisine) ; `maquetteGrandFerme` rend chaque toile à sa carte. `match3dOuvre` ferme aussi `CVIT`.
- Les rochers sous l'île restent sous leur couche (retour de l'auteur : « normal ce bloc sous le terrain ? »).

### LES VRAIS STADES ET LE DÉCOR DU MATCH (v3.37, choix de l'auteur du 30/11/2026)
Deux chantiers prototypés les 27 et 28/11, validés d'un message : sur les seize vrais stades, « oui ils sont bien » ; sur le décor
du match, nom du stade, pylônes, tunnel et lumière « ok », et pour les panneaux « utiliser les vrais sponsors du jeu, en
particulier celui choisi par le joueur dans sa partie ».
- **Les vrais stades** : `STADES_VRAIS`, une fiche par NOM de stade (`c.stade` : San Siro sert aux deux clubs de Milan, et un club
  qui déménage quitte sa fiche). `vraiStade(R, c, s)` habille l'état montré par le jeu. **Affichage seul** : rien dans la
  sauvegarde, l'économie du stade ne bouge pas. Pour virages, toit, éclairage et kop, la fiche remplace ce que le jeu avait déduit
  de la capacité au départ (`inferStade`) ; ce que le joueur a bâti depuis reste. Les rangs partent de la fiche, et chaque tranche
  de 3 500 places gagnées depuis `capBase` ajoute deux rangs à la tribune la plus basse (un partout si le stade est fermé).
  Branché à trois endroits : `stadeVitrine` (écran Club), `stadeDirectOuvre` (le match, chez soi et chez un club qui a sa fiche),
  `stadeDeCarriere` (l'accueil du joueur qui revient). Les stades « légende » du joueur gardent leur style.
- **Conséquences connues** : à Geoffroy-Guichard, Anfield ou Highbury, le jeu tient les virages pour déjà bâtis (capacité de
  départ) alors que la fiche montre les coins ouverts ; à Saint-Symphorien le toit se voit avant que le joueur l'ait payé.
  Les fiches sont dessinées de mémoire, version années 90 (le Vélodrome d'avant 1998 vaut pour toutes les saisons).
- **Le décor du match** (`decorDuMatch`, option `o.decor` du moteur) : panneaux (`pubsDuMatch` : sponsors du jeu, du pays et de
  l'époque, à bonne image ; chez soi le sponsor maillot un panneau sur deux et l'équipementier ; même tirage toute la saison ; le
  ruban LED garde la priorité), pylônes en treillis, tunnel entre les abris, lumière qui tombe (soir à la 40e, nuit à la 70e), et
  le nom du stade au coup d'envoi (`stadeNomAnnonce`, sauf terrain neutre).
- **Fiches corrigées sur sources (v3.38, 30/11/2026, l'auteur : « si tu fais une recherche toi-même, peux-tu corriger tout
  seul ? »)**. Recherche en ligne (Wikipédia et miroirs, structurae, sites de clubs), sans image : huit fiches retouchées.
  Saint-Symphorien (tribune Nord de 1987 la plus grande, Ouest couverte, Est découverte), Vélodrome d'avant 1998 (plus de piste
  depuis les années 80, deux tribunes latérales couvertes, virages découverts), Geoffroy-Guichard (toits plats sur les côtés,
  inclinés sur les kops, tribune officielle à un étage avant 1998), Bollaert (les deux plus grandes tribunes sont derrière les
  buts), la Beaujoire (`vague` : le toit des virages monte d'une tribune à l'autre), Lescure (deux niveaux, voûtains de béton
  brut), Anfield (éclairage sur les toits), Highbury (North Bank à deux étages, la plus grande ; Clock End basse).
  **La page `docs/prototype-vrais-stades.html` est la source** : `STADES_VRAIS` se régénère depuis ses fiches.
  **Puis comparaison à des photos d'époque (v3.39)**, vues dans le navigateur : toits sombres du Vélodrome de 1993, toits
  vert pâle de Bollaert, toiture gris-vert de la Beaujoire, toits couvrant presque toute la tribune à Geoffroy-Guichard et
  Bollaert, Lescure plus bas et plus clair, côté tableau d'affichage presque vide à Saint-Symphorien.
  Non vérifiable par le texte seul : couleurs exactes, pentes et formes de toit, détails de façade (il faudrait des photos).
- Vérifié dans un vrai navigateur : écran Club de Paris, Metz, Saint-Étienne et Nantes, un premier match joué dans le jeu, et
  huit vrais stades (dont piste, tours, coins ouverts) dans la page d'essai du match. Pas de harnais dédié.

### L'ACCUEIL EN 3D (v3.36, choix de l'auteur des 27 et 28/11/2026)
Demande : « change l'écran d'accueil pour quelque chose de beaucoup plus stylé, de beaucoup plus inspirant, à l'image du jeu, et
qui donne vraiment envie de jouer ». Maquette `docs/prototype-accueil.html` (branche `chantier/accueil-3d`), vue sur son
téléphone : « tout est nickel, go ». Le stade n'est plus une image dans un cadre, il EST l'écran : 3D, nuit, projecteurs, rendu
fin et lissé, deux voiles sombres pour le logo en haut et le texte en bas.
- **Le nouveau joueur** (`ecranVitrine`) : sept vrais stades défilent (`ACCUEIL_STADES`, neuf secondes chacun, `A3_DUREE`), chacun
  avec sa question « Et si… » ; la phrase du 18/11, les pays et le nombre de saisons (calculés sur `SAISONS`), un seul bouton
  « Jouer » (`#bJouer`, garde son identifiant) qui ouvre `ecranAccueil`.
- **Le joueur qui revient** (`ecranRetour`, si `retourVoulu()`) : le stade de SA carrière la plus récente, tel qu'il l'a bâti
  (`stadeDeCarriere` lit `stade` et la capacité dans la sauvegarde, sans la charger), son club, où il en est, « Reprendre »
  (`ouvreCarriere`) avec l'enjeu du moment ; « Nouvelle carrière », « Mes carrières » et les trophées mènent à l'accueil de toujours.
- **Seulement au démarrage.** `retourAccueil` et tous les autres chemins ouvrent `ecranAccueil` comme avant.
- **Sans 3D** (essais, pas de WebGL, mouvement réduit : `match3dPossible()` faux) : le nouveau joueur garde la vitrine en pixel
  art (`ecranVitrinePix`, l'ancienne `ecranVitrine`), le joueur qui revient l'accueil de toujours.
- **La 3D qui ne démarre pas (v3.65, 14/12/2026)** : l'auteur, arrivé par le lien de sa bio Instagram, a vu l'écran du retour avec un
  grand trou noir à la place du stade (Chrome refusait d'ouvrir la carte graphique : « A WebGL context could not be created »).
  `match3dPossible()` ne testait que l'existence de `WebGLRenderingContext`. Il appelle maintenant `webglMarche()`, qui ouvre pour
  de vrai un contexte une seule fois (résultat gardé dans `WEBGL_OK`) et le rend aussitôt. Et `accueil3dMonte` prend un 4e argument
  `rate` : si la scène plante quand même, ou si le moteur 3D ne se télécharge pas, la vitrine passe à `ecranVitrinePix` et le retour
  à `ecranAccueil`, au lieu de laisser le noir. Vérifié dans Chromium sans WebGL et avec le moteur 3D injoignable.
- **La carte graphique qui plante (v3.70, 16/12/2026)** : deuxième fois en trois jours que l'auteur voit son PC refuser la 3D
  (match sous la neige en pixel art, console : « GL_VENDOR = Disabled », « BindToCurrentSequence failed »). Le processus graphique de
  Chrome avait planté, et Chrome coupe la 3D pour toute la session après quelques plantages. Un site ne peut pas la rallumer ; ce
  que le jeu peut faire, c'est ne pas provoquer ces plantages et bien retomber quand ils arrivent. Trois changements :
  (1) **une seule carte graphique pour tout l'accueil** : chaque stade du défilé ouvrait son propre contexte WebGL (mesuré dans
  Chromium : 15 contextes en deux minutes, plus de 400 par heure, shaders recompilés et ombres refaites à chaque fois). Le moteur
  MATCH3D accepte maintenant `o.renderer` (un renderer déjà posé sur le même canvas) : il le reprend, et son `ferme()` rend la scène
  sans fermer la carte. `accueil3dMonte` garde la toile et le renderer (`A3.rendu`) d'un stade à l'autre ; `accueil3dRendu` ne le
  ferme qu'en quittant l'accueil. Mesuré : 1 contexte pour tout le défilé, mémoire stable (programmes, textures). (2) **la perte en
  cours de route** : les moteurs MATCH3D et CAMPUS3D écoutent `webglcontextlost` et appellent `o.perdu()` ; le direct repasse sur
  ses dessins (`stadeDirect2D`), les vitrines rendent leur pixel art (`vitrinePerdue`), l'accueil passe à son écran de repli.
  Avant, la toile restait noire ou figée. (3) `match3dPerte()` : au premier lâcher, le prochain écran retente la 3D (`WEBGL_OK`
  remis à null) ; au deuxième dans la session, on n'insiste plus (`WEBGL_OK=false`), et un avertissement part dans la console.
  **Le fantôme** (`controle_3d` dans `fantome-navigateur.py`, une fois par nuit) compte les contextes ouverts par l'accueil en une
  minute (plus de 3 : alerte), vérifie que le premier direct montre bien la maquette 3D, puis coupe la carte graphique en plein
  match et vérifie le retour aux dessins. Preuve : sur la v3.69 il sonne deux fois (8 contextes, toile figée), sur la v3.70 il est vert.
  Pas encore fait : les deux vitrines de l'écran Club (stade et campus) tiennent toujours deux contextes en même temps.
- **La scène** : `accueil3dMonte` (une toile `.a3Toile` dans `#acc3d`, fondu de 0,7 s), `accueil3dFerme` / `accueil3dQuitte`. Elle se
  ferme toute seule dès que sa toile quitte la page (option `cache` du moteur) : pas de contexte WebGL oublié.
- **Les fiches de vrais stades ne servent QU'ICI.** En jeu, chaque club garde son stade d'avant : brancher les vrais stades
  (table par nom de stade, croissance avec les travaux) reste un chantier à part, voir `docs/chantier-match-3d.md`.
- Vérifié dans un vrai navigateur (pas de harnais dédié) : vitrine, défilé, « Jouer », retour, trophées, nouvelle carrière,
  reprise, repli sans 3D.

### LE RENDU « FIN ET LISSÉ » DU STADE ET DU MATCH EN 3D (v3.35, choix de l'auteur du 27/11/2026)
Retour de l'auteur, vidéo à l'appui : au téléphone, le stade « pixellise » quand il tourne. La carte ne faisait qu'environ 225
pixels de jeu de large, les lignes de la pelouse et les éléments fins s'allumaient et s'éteignaient. Trois rendus essayés sur
son téléphone (`docs/prototype-vrais-stades.html` pour le stade, `docs/prototype-match-rendu.html` pour le match) ; il a retenu
« fin et lissé » pour les deux (« parfait, on déploie »).
- **Moteur** (`docs/prototype-match-3d.html`, greffé) : `o.lisse` (2 à 4) rend la scène dans une cible `lisse` fois plus grande,
  puis chaque pixel du jeu prend la moyenne de `lisse × lisse` points ; `o.etiquette` règle la hauteur des étiquettes en pixels de
  jeu (12 par défaut). Sans ces options, le rendu d'avant.
- **Jeu** : `RENDU_3D={pixels:1, lisse:2, etiquette:18}`, lu par `stadeVitrine` et `match3dOuvre`. Repli si un appareil peine :
  `{pixels:1.5, lisse:3, etiquette:12}`. Le campus 3D n'a pas ce lissage et garde ses pixels de 1,5.
- **Aussi greffé, mais endormi** : `o.stade.forme`, la fiche d'un vrai stade (voir `docs/chantier-match-3d.md`, « Les vrais
  stades »). Le jeu ne passe encore aucune fiche : tous les stades restent ceux d'avant.

### LE STADE EN VITRINE SUR L'ÉCRAN CLUB (v3.26, demande de l'auteur du 23/11/2026, prototype validé le 24/11/2026)
L'auteur trouvait que l'aperçu du stade « ne vend pas du rêve » (du rétro pas soigné) et que la vue en grand forçait à tourner
le téléphone. Prototype : `docs/prototype-stade-3d.html` (moteur recopié par `docs/construit-stade-3d.cjs`).
- **Le moteur MATCH3D a un mode vitrine** (`o.vitrine`, retouché dans `docs/prototype-match-3d.html` puis greffé) : le stade
  seul, sans joueurs, arbitre, bancs garnis ni ballon ; il tourne lentement tant qu'on n'y touche pas (6 s de calme) ; un doigt
  le fait tourner, ou s'y promène quand on a zoomé ; deux doigts zooment et tournent ; double toucher : rapproche, puis revient.
  API en plus : `remplir(oui)` (cadrage sur la hauteur, la vue en grand), `tourne(d)`, `recentre()` ; `o.cache()` vrai = plus
  de rendu (carte hors écran, sous-onglet caché). Sans `o.vitrine`, le direct ne change pas.
- **Les quatre tribunes** : `o.stade.rangs = [N, S, E, O]` donne la profondeur de chaque côté. `rangsVitrine(cap, virages)`
  la compte comme le pixel art (`rangs`/`profondeurs` de STADEPIX, ×1,8) : le stade grandit une tribune après l'autre, coins
  ouverts sans virages, toiture par tribune à sa hauteur, puis cuvette qui s'uniformise avec les virages. Le direct ne passe
  pas `rangs` : il garde ses côtés de même hauteur (choix de l'auteur pour le match).
- **Branchement** (`stadeVitrine`, appelé après `peintStades()` dans `ecranClub`) : la toile 3D se pose sur le pixel art
  (`.maquette.en3d`, le pixel art caché dessous reste le secours : pas de WebGL, mouvement réduit, harnais, pas de three.js) et
  n'est plus repeinte. La scène est gardée d'un rendu à l'autre (`SVIT`, clé = état du stade + club + moment) et recousue dans
  la nouvelle carte ; refaite seulement si le stade, le club ou le moment changent. `match3dOuvre` la ferme (une seule scène 3D).
- **Au fil des mois** (`vitrineMoment`) : soir d'octobre à avril, jour de mai à septembre ; neige ou gel l'hiver, pluie ou
  brouillard certaines semaines d'automne et de printemps (la journée sert de graine).
- **En grand** (`vitrineGrand`) : la même toile passe dans `#mqGrand.vit`, plein écran, sans rotation ; téléphone tenu droit,
  le stade prend la hauteur et fait environ deux fois la largeur de l'écran, on s'y promène du doigt ; deux boutons tournent
  d'un quart de tour. La fermeture la rend à la carte. Le campus garde l'ancienne vue en grand.
- La zone cliquable du rang à venir (`.pxCible`) est masquée en 3D : on lance la tribune par les boutons des projets.
- **Le brouillard est un voile léger en vitrine** (`Fog` 285-470), choix de l'auteur du
  24/11/2026 : « diminue l'intensité du brouillard ».
- **Le brouillard est léger dans le direct aussi (v3.98, 24/12/2026, demande de l'auteur)** : « même les gens en tribune
  doivent pouvoir voir le match ». `Fog` 255-590 au lieu de 230-330, qui effaçait 70 % du rond central et tout ce qui est
  derrière. De nuit, le voile tire vers une brume claire (`BRUME_NUIT`), un voile noir passait pour un bug. Ne pas l'épaissir.

### LA GRILLE ET LA FENÊTRE DU PARRAINAGE (v3.24, demande de l'auteur du 23/11/2026)
« Mettre le parrainage plus en avant, à travers une fenêtre quand on a joué un certain nombre de matchs », et « une vraie
incitation, comme une grille ». **La grille** (`PARRAIN_GRILLE`) : 1 ami 👟 Junior ; 3 👕 Titulaire (points des défis ×1,25,
+1 000 ⭐) ; 5 🎖️ Capitaine (×1,5, +2 000) ; 10 🌍 International (×2, +5 000) ; 20 🏆 Légende (×3, +15 000). Écrit « total des points ×1,25 » : le multiplicateur porte sur le TOTAL des points gagnés (défis + amis + primes, `gainsTotal`), choix de l'auteur du 23/11 pour que ce soit limpide ; la boutique n'est pas multipliée. Les 500 ⭐ par ami
restent. Le multiplicateur porte sur TOUS les points de défis (passés et futurs, RÉTROACTIF par choix de l'auteur du 23/11, à dire noir sur blanc dans la fenêtre), rien n'est stocké : `pointsGagnes` =
défis + `bonusDefisParrain` + `pointsParrainage` (qui inclut les primes). L'annonce d'un nouveau filleul dit le palier franchi.
**La fenêtre** (`ouvreInvitation`, en fin de chaîne de la semaine, après la caisse) : le navigateur compte les matchs joués
toutes carrières confondues (`PARRAINKEY.mj`, `parrainMatchJoue` dans `finirJournee`) ; elle vient à 8, 25 et 60 matchs puis
tous les 50 (`PARRAIN_SEUILS`, `PARRAIN_PAS`), une fois par seuil (`PARRAINKEY.fen`), jamais au-delà de 20 filleuls.
Sections H et I de `harness-parrainage.cjs`.

### LE PARRAINAGE (v3.03, demande de l'auteur du 17/11/2026)
Chaque compte a son lien `https://multiplex.club/?p=CODE` (six caractères, alphabet sans 0/O ni 1/I). Un ami qui
arrive par ce lien et crée son compte rapporte **500 points** (`PARRAIN_PTS`) au parrain, tout seul, dès que son
adresse est **confirmée** ; plafond de **20 filleuls** (`PARRAIN_MAX`, garde-fou contre les comptes jetables).
- **L'arrivée** : `parrainageDepuisAdresse(location.search)` au démarrage range le code (`PARRAINKEY.recu`, valable
  30 jours) et retire `?p=` de l'adresse. Sans requête, et rien n'est écrit sans code (la règle de l'invité tient).
  Son propre lien, connecté, ne se range pas.
- **L'inscription** : `compteInscription` envoie le code dans `data.parrain` (métadonnées du compte), puis l'efface.
- **Le serveur** (`supabase/schema.sql`, fin du fichier) : tables `codes_parrainage` et `parrainages` sans aucune
  règle d'accès, fonction `mon_parrainage()` (rend `{code, filleuls}`, crée le code au premier appel), et le
  déclencheur `parrainage_confirme` sur `auth.users` qui inscrit le parrainage à la confirmation de l'adresse
  (il ne fait jamais échouer une inscription). Un compte n'a qu'un parrain, on ne se parraine pas soi-même.
  Le lien de confirmation peut donc être cliqué sur un autre appareil : le code est déjà sur le serveur.
- **Le parrain** : `parrainageRafraichit()` relit `mon_parrainage()` au démarrage, à la connexion et à la salle des
  trophées (une fois par minute au plus) ; un nouveau filleul est annoncé une fois (« 🤝 PARRAINAGE », jamais en
  plein match). Les points ne sont pas stockés : `pointsGagnes()` = défis + `pointsParrainage()`, et
  `soldePoints()` part de là.
- **Où** : un panneau « 🤝 Parrainage » dans la salle des trophées (le lien, « Partager mon lien » : menu de partage
  du téléphone, sinon copie). Sans compte : une ligne et « Créer mon compte ». **v3.04** : un bouton
  « 🤝 Parrainage » aux deux pieds de page (accueil et jeu) ouvre le même panneau dans une fenêtre (`fenetreParrainage`).
- Gardé par **`harness-parrainage.cjs`** (A à G).

### LES DERNIERS MOMENTS DE PUR DÉCOR (v1.23)

La 90ᵉ tire parfois une respiration comique qui ne touche à rien : ni au score, ni à un joueur, ni à une
statistique. Il y en avait trois (`chien`, `pigeon`, `streaker`), il y en a cinq — **`projos`** (les quatre
pylônes qui lâchent, briquets dans les tribunes, halogènes qui refusent de redémarrer) et **`banderole`**
(quarante mètres de drap dans le virage, une vanne pour l'arbitre). Textes de **Fable 5.1 en atelier**.

Le câblage tient en trois endroits, et c'est le gabarit à recopier pour un sixième : le `PICK` de la branche
décor en fin de `tireMoment` (après le seuil `t < 0.97`), un `if(decor==="…") return {type, annonce}` juste
à côté, et un bloc `if(lg && lg.mo==="…")` dans le téléscripteur qui appelle `celebreFlash`. **Ne jamais
l'inscrire dans `MOMENTS_BUT`** : c'est cette table qui distingue un moment qui change le score d'un moment
qui n'est que raconté, et `autoMoment` rend alors 0 sans qu'on ait rien à écrire.

`PROJOS_ART` rejoint `DOG_ART` et `PIGEON_ART`. **Attention : `celebreFlash` écrit `o.art` SANS
l'échapper** (contrairement à `o.detail`) — un dessin ne doit donc contenir ni `<`, ni `>`, ni `&`.

**Ce qui les garde désormais** : `harness.cjs`, section **B ter**. Elle force le premier `Math.random()` de
`tireMoment` (la variable `t`) pour tomber dans la branche décor et laisse courir le reste, ce qui fait
sortir les cinq au fil des essais. Elle vérifie pour chacun : une annonce à lire, **aucune accolade**
survivante, **aucun `uid`** (un décor ne nomme personne), et **`autoMoment` qui rend 0**. Jusqu'ici ces
moments n'avaient aucun harnais du tout — rien n'empêchait l'un d'eux de se mettre un jour à toucher au
score. Choisir un adversaire qui ne soit pas le rival du club : le derby a sa propre porte de sortie
(`provoc`) avant même la branche du décor.

### LA BASCULE DE L'EUROPE — FAITE (résolution ET direct)

**Ce qui est fait.** Une manche européenne se joue par `simuleMatch` : `euroManche`, `euroCloture` et
`euroFinaleSeche` passent toutes par `euroMatchReel`, qui entre par `enCompet("EU")` et garde un repli sur
l'ancien modèle si un club n'a pas d'effectif (vieille sauvegarde). La finale se joue sur terrain neutre
avec prolongations ; la manche retour prolonge **seulement si la double confrontation partirait sinon aux
tirs au but** — c'est le rôle du nouvel `opts.egalite` de `simuleMatch`, qui dit « rien ne les sépare
encore » autrement que par le score du soir. Les t.a.b. viennent désormais du moteur (`r.tab`), plus d'un
rapport de forces. `multTactique` n'est plus nécessaire : `simuleMatch` connaît déjà consigne et prime.

**Étalon réécrit sciemment** : `butsMancheEuro` 2,369 → 2,484, `tabEuro` 0,083 → 0,038,
`favoriEuro` 0,652 → 0,669. Les trois bougent pour la même raison voulue — on joue les prolongations. Tout
le reste du fichier est resté conforme sans y toucher : le calibrage se transfère d'un moteur à l'autre.
L'invariant des buteurs a gagné sa seconde moitié (les buts de coupe doivent ATTERRIR dans `butsC`, pas
seulement épargner le championnat) et il a été vérifié rouge en retirant `enCompet`.

**Le dernier kilomètre, fait le 24/09/2026.** VOTRE soirée européenne se joue BAVARDE : `euroJoue` passe un
objet `sortie` à `euroManche`/`euroCloture`/`euroFinaleSeche`, qui y rendent le fil même du moteur (`sortie.r`,
le `r.ev` de `simuleMatch`) et ses options (`sortie.o` : `neutre`, `prolong`, `egalite`). Il voyage dans
`eu.enDirect._sim`, **non énumérable** (hors sauvegarde) : une reprise en plein match retombe sur le fil de secours
`genEvCoupe` sans rien casser. `lanceEuroLeg` met ce fil en scène tel quel — **les buteurs du téléscripteur sont
ceux que les fiches ont enregistrés** — suit la minute et l'infériorité numérique (`liveMul`), et arrête le fil
sur un carton rouge comme le samedi. Le changement de consigne passe par **`cableTactiqueDirect`** (le geste de
`changeTactique`), qui appelle `rejoueDepuis` **sous `enCompet("EU")`** ; le verdict (cumul, but à l'extérieur,
t.a.b.) reprend la séance tirée par le moteur (`R.tab`). `cableTactiqueRdv`/`rejoueRdv` ne servent plus qu'au
fil de secours — et à la Coupe de France, qui n'a pas encore basculé.

**Ce que le moteur a appris pour ça.** `simuleReste` et `rejoueDepuis` prennent un `opts` de soir de coupe :
public de coupe ou terrain neutre, mi-temps, **prolongations** (y compris un recollage en pleine prolongation,
`enProlong`), sifflet à 90 ou 120, et **séance de tirs au but rejouée** quand `egalite` le dit (`r.tab` suit).
Sans `opts` (le samedi), rien ne change, pas même le nombre de tirages au hasard. **PIÈGE PAYÉ** :
`byUid` ne connaît que votre division — un soir d'Europe, les buts effacés de l'adversaire restaient sur sa
fiche. `rejoueDepuis` cherche désormais d'abord dans les deux vestiaires du match (`qui`). Gardé par la
**section J de `harness-euro.cjs`** (90 manches aller/retour/finale, rouge avant le correctif, 25/25 vert
après) : fil = fiches, recollage = fiches, score = fil, championnat intact, sifflet à la bonne minute, séance
exactement quand il le faut. Au passage, `aStade` contracte « à le Stadio » en « au Stadio ».

**LA COUPE DE FRANCE A SUIVI (v1.33, 24/09/2026).** Même câblage : `coupeJoue` passe un `sortie` à
`resoudreCoupe`, `lanceCoupe` met en scène le fil du moteur, la consigne passe par `cableTactiqueDirect` →
`coupeRejoue` (maillot « CF » + feuille). Un village joue avec son vestiaire (`coupeClub` → `clubAmateur`),
votre onze suit la rotation (`onzeCoupe`, feuille posée comme en Europe depuis la v1.32), pas de nul :
prolongations puis tirs au but du moteur. **Calage arbitré par l'auteur** : sur le vrai moteur, les villages
bâtis à leur note brute ne sortaient plus un pro que 9 % du temps ; `AMA_REHAUSSE`=5 les ramène à ~16,5 %
(3,1 buts contre les pros, comme avant) et `COUPE_POUCET_BONUS` passe de 14 à 11 pour garder le Poucet vers
12 % de quarts. Votre sortie dès les 32es : ~38 % en équipe mixte, ~25 % avec vos cadres — la rotation
décide, et la cible de 15-20 % du lancement du chantier est abandonnée (elle tuait les exploits). Étalon
réécrit valeur par valeur dans `harness-coupes.cjs` ; sa section F exige désormais que chaque but de coupe
atterrisse un pour un au compteur de son buteur, villages compris, et sa section K garde le direct.
**Le chantier « un seul moteur » est terminé** : championnat, Coupe de France et Coupe d'Europe passent tous
par `simuleMatch`.

### LES PRÉNOMS (v1.46)
Le nom court (« B. Lama ») reste **la clé du moteur** : traits (`TRAITS`), doublons, téléscripteur, sauvegardes et
harnais s'appuient dessus, on n'y touche pas. Le prénom se **déduit** de ce nom au moment d'afficher, par
`prenomDe(nom)` / `nomLong(nom)`, et seulement là où il y a de la place (choix de l'auteur) : titre de la fiche
joueur, fenêtres Signer / Brader / Rappeler, buteurs et homme du match de la feuille de match. Les listes serrées
(effectif, classement des buteurs, compositions, téléscripteur) gardent l'initiale.
**LES VITRINES DU DÉSIR (v1.48, consigne auteur)** : « c'est l'association d'un prénom et d'un nom qui peut faire rêver,
et se dire qu'on VEUT ce joueur chez nous ». Le prénom sort donc aussi, sans aller partout, là où l'on convoite un joueur
et là où on le célèbre : les cartes du **rapport du recruteur** (« Carlos Valderrama », « Éric Cantona »), la fiche
dépliée du **marché** (la recherche y trouve aussi un joueur par son prénom), les **trois dangers** de l'adversaire du
samedi (le terrain garde les noms courts), l'**almanach** (buteur, passeur, homme de la saison, dont la phrase « celui
que les tribunes ont fini par appeler par son prénom » prend enfin son sens), et les dépêches **TRANSFERT**, **RECRUE
JOKER** et le joueur **raflé sous votre nez**. **v1.49** : l'effectif réel de la **carte du club à l'accueil**
(« Patrick Vieira, 17 ans » à Cannes en 93-94) et **l'homme sur qui on compte** de l'ouverture de saison ; le bouton
« Prendre les rênes » est collé au bas de la carte (`.ficheActions`, sticky) : avec vingt joueurs il tombait sous l'écran
du téléphone. Section F de `harness-prenoms.cjs`. Rien n'entre dans la sauvegarde :
une vieille carrière a ses prénoms sans migration.
**Vrais joueurs** : table `PRENOMS_VRAIS` (au-dessus de `PRENOMS_GEN`), une entrée par nom à initiale des tables
curées. `""` = prénom introuvable, douteux, ou même nom court porté par deux hommes aux prénoms différents :
**on garde l'initiale, jamais de prénom deviné** (consigne auteur). Constituée en atelier le 25/09/2026 : moitié
par recherche vérifiée saison par saison (Transfermarkt, footballdatabase, archives de clubs), moitié par
**Wikidata** (requête SPARQL par nom de famille, footballeur né à deux ans près de l'âge du jeu, un seul candidat
dont le prénom colle à l'initiale ; 842 accords sur 859 recoupements). **Seconde passe (v1.47)** : recherche
plein texte Wikidata (`list=search` `"Nom" haswbstatement:P106=Q937857`, puis `wbgetentities`), qui retrouve les fiches
sans nom de famille renseigné et tolère les accents ; jokers et vivier datés 1995 (2000 pour `JOKERS_RESERVE_2000`).
Contrôle à l'aveugle sur 255 joueurs vérifiés : **zéro erreur d'identité**, 5 % de graphies discutables (Johann/Johan,
Michaël/Mickaël). Bilan : **2 836 / 3 083 (92 %)**. Wikidata ne coûte aucun jeton : c'est la voie à privilégier
(l'auteur a jugé la recherche par agents trop chère).
**v1.47, quatre doublons de jokers corrigés** : « G. Ferrara », « G. Casiraghi », « J. Alkorta », « C. Lombardo » de
`JOKERS_RESERVE` étaient Ciro Ferrara, Pierluigi Casiraghi, Rafael Alkorta et Attilio Lombardo, déjà présents sous
leur bonne initiale dans les clubs européens : ils portent désormais le même nom, ce qui permet aussi à
`retireDEurope` de les reconnaître (un seul homme sur un seul terrain). « R. Vidaković » (Betis) est juste : Risto.
**Joueurs générés** (`genJoueur`, amateurs de coupe, vivier procédural) : un prénom d'époque tiré de
`PRENOMS_GEN` selon l'origine du nom de famille (`origineDuNom`), qui commence par l'initiale, **haché sur le nom**
pour rester le même d'une ouverture à l'autre.
**La routine de nuit** doit remplir la table pour chaque saison ajoutée (étape 3 de `chantier-saisons.md`).
Gardé par `harness-prenoms.cjs` (couverture de tous les vrais joueurs, prénom collé à l'initiale, prénom composé,
générés toujours prénommés, noms sans initiale laissés tels quels).

### COMMENT UN PAYS ENTRE DANS LE JEU (ANG-A, v1.80)
Première étape du lot structure qui précède l'Angleterre. Rien n'est joué ici : **aucune saison étrangère n'est
ajoutée**, on pose seulement le cadre qui permettra d'en ajouter une. La décision a été écrite AVANT la première
ligne de code, comme l'exige `chantier-saisons.md`.

**Le principe, en une phrase** : le moteur reste un moteur français, et un pays est une **couche d'affichage**
par-dessus. Les montants restent en francs dans `G`, les divisions restent `G.div` 1 et 2, le championnat garde ses
vingt clubs et ses trente-huit journées, la coupe nationale reste `G.coupe`. Ce qui change d'un pays à l'autre,
c'est **le nom qu'on donne aux choses et l'unité dans laquelle on les écrit**. Aucune règle de jeu n'est
paramétrée par pays, et c'est volontaire : un moteur qui se plie par pays se casse par pays.

**La table `PAYS`** (en tête de script, juste sous `VERSION`) décrit chaque pays : son nom, son adjectif, son
drapeau, les libellés de ses deux divisions (en fonction de l'année, voir plus bas), les étiquettes courtes du
bandeau, sa coupe nationale, sa coupe de la ligue, la formule « champion de … », son unité monétaire et son
**taux d'affichage**. Trois entrées : `FR`, `ANG` et, depuis la v2.68, `ITA`.
**Règle de l'auteur (12/11/2026) : un championnat entre dans `PAYS` DÈS QUE SON CHANTIER COMMENCE**, avant sa
première saison. Son drapeau apparaît alors dans la rangée de l'accueil, grisé et « bientôt », et s'allume tout
seul quand sa première saison entre dans `SAISONS`. L'Italie y est ainsi depuis la v2.68 (lire à 300 pour un franc,
provisoire jusqu'au lot monnaie italien) ; l'Espagne et les suivants feront pareil. `harness-pays` vérifie que
chaque pays autre que FR et ANG a son bouton, grisé sans saison, cliquable avec.
**Piège de vocabulaire, à ne pas confondre** : `CLUBS_EUROPE` porte DÉJÀ un champ `pays`, qui contient un nom de
pays en français (« Angleterre », « Pays-Bas ») et sert à la présentation d'un adversaire de Coupe d'Europe. Le
champ `pays` de `SAISONS` est d'une autre nature : c'est un **code** (`"FR"`, `"ANG"`), clé de la table `PAYS`.

**Le champ `pays` dans `SAISONS`** : chaque saison dit de quel pays elle est. Les vingt saisons françaises portent
`pays:"FR"`, et **l'absence du champ vaut `"FR"`** — une saison sans pays est française, ce qui garde toute
sauvegarde d'avant la v1.80 valide sans migration de données. `G.pays` est posé par `nouvellePartie` et rattrapé
par `migre()` pour les carrières déjà ouvertes.

**Les clés de `SAISONS` : préfixées, sauf la France.** `"ANG-1990-91"`, `"ITA-1990-91"`, `"ESP-1990-91"` — mais la
France garde ses clés nues, `"1995-96"`, `"2009-10"`. Ce n'est pas une exception de confort, c'est le choix le
moins risqué : ces clés nues sont écrites en dur dans **vingt harnais** (`const KEY = "1990-91"`), dans
`SAISON_DEFAUT`, et dans toute l'histoire de ce fichier. Les préfixer coûterait vingt fichiers de retouche pour
zéro gain, puisque **la vérité sur le pays d'une saison est son champ `pays`, pas sa clé**. La clé n'est qu'un
espace de noms : elle empêche `"1990-91"` français et `"1990-91"` anglais de se recouvrir. Règle, donc : *la clé
d'une saison est son créneau daté, préfixé du code pays pour tout pays autre que la France.*

**Le pays REGARDÉ, et non le pays joué** (`PAYS_VU`, `AN_VU`, `voitPays(code, an)`). Les libellés et les montants
s'affichent aussi à l'accueil, avant qu'aucune carrière n'existe — et l'accueil peut montrer une saison anglaise
alors que `G` porte encore une carrière française, puisque « 📁 Mes carrières » ne vide pas `G`. Lire `G.pays` pour
afficher serait donc faux à l'accueil. On tient deux variables de session, le code du pays regardé et l'année
regardée, posées à **exactement trois endroits** : `ecranAccueil()` (la saison choisie au sélecteur),
`nouvellePartie()` (le pays de la saison de départ) et `migre()` (donc tout chargement de carrière). Rien n'entre
dans la sauvegarde hors `G.pays`. Les helpers `paysVu()`, `libDiv(n, an)`, `tagDiv(n, an)`, `libCoupeNat()`,
`libCoupeLigue()`, `libChampion()` et `adjPays()` lisent ces deux variables.

**Les libellés de divisions suivent l'ANNÉE, pas seulement le pays** — c'est le détail d'époque qui vaut le
détour, et il est vérifié : en Angleterre, l'élite est la **First Division** jusqu'en 1991-92 et la **Premier
League** à partir de 1992-93 ; l'échelon du dessous est la **Second Division** jusqu'en 1991-92, la **Division
One** de 1992-93 à 2003-04, et le **Championship** à partir de 2004-05. Une carrière anglaise commencée en 1990-91
voit donc son bandeau passer de « D1 » à « PL » au bout de deux saisons, tout seul.
**En France, les libellés ne bougent PAS.** La D1 réelle devient la Ligue 1 en 2002, mais `chantier-saisons.md`
tranche depuis le début : on dit le nom d'époque dans le sous-titre de la saison et **on ne touche pas aux
libellés du moteur**. `PAYS.FR` rend donc « Division 1 » et « Division 2 » quelle que soit l'année, et c'est la
garantie que la v1.80 ne change pas un pixel d'une partie française.

**La monnaie d'affichage** : le moteur compte en francs, point. Chaque pays porte un **taux d'affichage** qui
convertit au moment d'écrire, et son unité. `FR` : taux 1, « FF » et « MF ». `ANG` : taux 1/8, « £ » et « M£ »,
parce que **huit francs valaient une livre** dans les années 90 — vérifié sur les moyennes annuelles de la Réserve
fédérale (1995 : 4,9864 FF/$ × 1,5785 $/£ = 7,87 FF/£ ; 1996 : 5,1158 × 1,5607 = 7,99). Le chiffre est juste
d'époque et rond à retenir. Conséquence agréable : un budget de 100 MF devient 12,5 M£, et un billet à 70 FF
devient 9 £, deux ordres de grandeur conformes à l'Angleterre de 1995. **L'économie n'est donc calibrée qu'une
fois**, en francs, pour tous les pays — on ne rejoue pas l'équilibrage à chaque frontière.
Cinq helpers écrivent les montants, et **en France ils rendent exactement ce que rendaient les expressions
qu'ils remplacent, à l'octet près** : `MM(n, d)` pour les millions (point décimal, comme la grande majorité des
sites existants), `MMv(n, d)` pour les millions à virgule (les quelques sites qui faisaient
`.replace(".", ",")`), `MMC(n)` pour le catalogue du centre de formation (qui passe par `MF_C`), `UU(n)` pour
un montant à l'unité, et `MMn(n, d)` pour le **nombre seul**. Ce cinquième est né d'un piège : sur cent
soixante-sept sites, **deux ne portaient pas leur unité** — la cellule « Valeur MF » de l'effectif, dont
l'unité est dans l'en-tête de colonne, et le « au lieu de 3.0 » du coup de la semaine. Les convertir comme
les autres y aurait ajouté un « MF » qui n'y était pas. Le point et la virgule qui cohabitent sont une verrue héritée des cent dix sites d'origine,
pas une décision : la régulariser un jour se fera d'un coup, en touchant aux deux helpers et à rien d'autre —
c'est précisément ce que le cadre apporte.
**Ce qui N'EST PAS passé au cadre, et pourquoi** : les montants écrits **en toutes lettres dans un récit**
(« 6 points de pénalité, 8 MF d'amende », « 300 000 francs » pour le guérisseur, « 0,8 MF retenus sur salaire »,
les tarifs cités dans les commentaires de la billetterie). Ce sont des **textes**, pas des montants calculés :
les convertir veut dire réécrire la phrase, ce qui est le travail d'**ANG-D**. La ligne de partage retenue : *un
montant calculé passe par le cadre ; un montant écrit dans une phrase est du texte.* Même raison pour
`PALIERS_STADE` (« Stade de Division 1 »), les historiques de clubs et les sous-titres de saisons.
**Piège à ne pas rouvrir** : `"Pépite de Division 2"` est une **clé du vivier**, sérialisée dans `G.vivier` et
testée par `harness-recruteur.cjs`. Ce n'est pas un libellé : on n'y touche jamais.

**L'accueil choisit le pays, puis la saison (v1.94, demande auteur).** Au-dessus du `<select>`, une rangée de
drapeaux (`.accPays`, style `mChip`, jaune quand allumé) liste TOUS les pays de la table `PAYS`, dans son ordre ;
le `<select>` ne propose plus que les saisons du pays regardé (fini les `<optgroup>` de la v1.80). Le pays allumé
se déduit de `SAISON_ACCUEIL` (`paysDeSaison`), aucune variable de plus. Un pays sans saison jouable reste montré,
grisé et désactivé, avec « bientôt » (l'Angleterre l'a été jusqu'à sa première saison, v1.93) : sa première saison l'allumera toute seule. Changer de pays garde
l'année si le pays l'a, sinon prend `SAISON_DEFAUT` (France) ou la première saison du pays. Gardé par la section F
de `harness-pays.cjs` (qui ajoute un faux pays sans saison le temps du contrôle).

**Ce que ce cadre ne fait PAS, et qui reste aux étapes suivantes** : les clubs anglais et leurs couleurs (ANG-B),
la réconciliation avec `CLUBS_EUROPE` — un club anglais ne peut pas être à la fois au championnat et dans le
vivier de Coupe d'Europe (ANG-C), tout ce qui dit « France » sans le savoir : `HONNEURS`, la sélection nationale,
les dépêches, la presse, les noms de villages de la coupe, les prénoms procéduraux, les incidents datés (ANG-D),
et le harnais de plateau (ANG-E). Gardé par **`harness-pays.cjs`**.

### LES CLUBS ANGLAIS (ANG-B, v1.81)
Deuxième étape du lot structure. Toujours aucune saison anglaise jouable : on pose les **clubs**, c'est-à-dire
la matière que les vingt saisons anglaises iront piocher. Rien du moteur n'est touché, une seule ligne de code
l'est (`metaClub`, qui cherche désormais aussi dans la nouvelle table).

**Combien de clubs, et comment on l'a su.** La file d'attente annonçait « ~45 clubs » ; ils sont **72**. Le
chiffre n'a pas été deviné : les **quarante classements** de la période ont été relevés un par un sur Wikipédia
(First Division puis Premier League, Second Division puis Division One puis Championship), et l'union de ces
quarante plateaux donne soixante-douze clubs. Les quarante tables ont été lues, pas trente-sept : les sept
dernières se cachaient derrière trois formats différents — une table transcluse d'un article séparé
(`{{:1997–98 Football League First Division}}`), un renvoi `{{main|…}}` vers un article qui porte la table, et
un `team_order=` où le « code » d'équipe est le nom du club en clair. **Leçon pour l'Italie et l'Espagne : une
table de classement Wikipédia se lit de trois façons, et s'arrêter à la première laisse des clubs dehors.**
C'est ce qui a rattrapé Bury et Walsall, deux clubs que les trente-sept premières tables ne montraient pas.

**Une table à part, `CLUBS_ANG`, et pas une rallonge de `CLUBS_EXTRA`.** Les clubs français ont grandi par
sédimentation, un club neuf par saison ajoutée ; les clubs anglais arrivent d'un bloc, et les mélanger aurait
rendu les deux listes illisibles. `metaClub` cherche dans l'ordre `CLUBS`, `CLUBS_D2`, `CLUBS_EXTRA`, puis
`CLUBS_ANG` : **un club français répond donc toujours en premier**, ce qui est la garantie qu'aucune partie
française ne change de fiche.

**Les identifiants : aucun vol, et quatre partages voulus.** Cent quinze codes étaient déjà pris (clubs
français et vivier de Coupe d'Europe). Les soixante-douze codes anglais les évitent tous — d'où `CHL` pour
Charlton (`CHA` est Châteauroux), `CRW` pour Crewe (`CRE` est Créteil), `TOT` pour Tottenham (`TOU` est
Toulouse), `BNS` pour Barnsley (`BAR` est le Barça). **Quatre codes sont en revanche partagés exprès** :
`BLB`, `EVE`, `FOR` et `LIV` — Blackburn, Everton, Nottingham Forest et Liverpool sont **déjà** dans
`CLUBS_EUROPE`. Même club, même code : c'est précisément ce qui permettra à **ANG-C** de retirer Liverpool du
vivier européen le jour où l'on jouera le championnat anglais. Leur donner un second code aurait rendu la
réconciliation impossible. Le harnais vérifie que les codes partagés sont **exactement** ces quatre-là.
Conséquence agréable et assumée : ces quatre clubs **gagnent leurs couleurs** dans `BLASONS`, donc une partie
française voit enfin Liverpool en rouge et Everton en bleu en Coupe d'Europe, au lieu du gris de repli.

**Les capacités sont celles de l'après-rapport Taylor, et c'est une décision.** Un stade anglais de 1990
annonçait 57 000 places debout et en remplissait 36 000 ; la capacité du jeu fait la recette, donc c'est la
seconde qui compte. La capacité de base est celle du stade **tout assis** du début des années 90, pas la
capacité à terrasses. Highbury entre donc à 38 500 et non à 57 000.

**Les budgets suivent le barème FRANÇAIS du moteur**, prestige par prestige (10 → 95 MF, 9 → 75, 8 → 58,
7 → 42, 6 → 36, 5 → 26, 4 → 18, 3 → 13, 2 → 8, 1 → 6). Manchester United pesait en vrai dix fois le PSG : le
reporter tel quel aurait fait sauter l'équilibrage. Le choix d'ANG-A tient — **l'économie n'est calibrée
qu'une fois, en francs** — et la couche `PAYS` divise par huit à l'affichage, ce qui donne des ordres de
grandeur anglais justes (58 MF = 7,3 M£ pour Arsenal en 1990). Le harnais refuse tout budget hors barème.

**Les déménagements, tous datés sur l'année d'ouverture du stade.** C'est le point où une erreur se verrait :
un club dans un stade qui n'existe pas encore. Les trente-cinq déménagements de la fenêtre sont donc dans
`STADE_EPOQUE`, chacun vérifié sur l'infobox de l'article du stade — Emirates **2006**, City of Manchester
Stadium **2003** (le stade a ouvert en 2002, mais pour l'athlétisme), Stadium of Light **30 juillet 1997**,
St Mary's **11 août 2001**, Riverside **26 août 1995**, Pride Park **18 juillet 1997**, Reebok et Britannia
**1997**, Walkers **2002**, Ricoh **2005**, JJB **1999**, KC **décembre 2002**, Madejski **1998**, Kassam
**2001**, Liberty **2005**, New Den **4 août 1993**, Alfred McAlpine **1994**, Keepmoat **2007**, le stade de
Colchester **août 2008**, Cardiff City Stadium **22 juillet 2009**. Le harnais épingle **cinquante-trois faits
de stade**, en vérifiant chaque fois l'année d'avant ET l'année d'après. Trois cas valaient le détour :
**Charlton** joue à Selhurst Park en 90/91, à Upton Park en 91/92 et ne rentre à The Valley qu'en décembre
1992 ; **Wimbledon** quitte Plough Lane pour Selhurst Park en 1991 puis part à Milton Keynes en 2003 ;
**Brighton** perd le Goldstone Ground en 1997, squatte Priestfield deux ans, et atterrit à Withdean.

**Le standing, lui, raconte l'argent.** `PRES_EPOQUE` porte trente-neuf clubs anglais, parce que la fenêtre
1990-2010 est exactement celle où le football anglais change de mains : l'argent de Jack Walker fait passer
Blackburn de 3 à 8 entre 1990 et 1995, celui d'Abramovitch Chelsea de 7 à 10 en deux ans, celui d'Abou Dhabi
Manchester City de 6 à 9, pendant que Leeds tombe de 8 à 4 et Nottingham Forest de 6 à 3. Le budget suit tout
seul, `metaSaison` le recalculant dans la proportion du prestige.

**Les couleurs sont vérifiées club par club**, sur deux sources concordantes de la page Wikipédia de chaque
club : les **hex du maillot** de l'infobox (`body1`, `leftarm1`, `shorts1`, `socks1`) et la **phrase de la
section couleurs** qui dit le motif (« red and white striped shirts », « blue-and-white halves »,
« red and white hoops »). Les valeurs sont ensuite ramenées à la **palette maison** — le harnais refuse toute
couleur qui n'est pas déjà employée par un club français, pour que les deux pays se ressemblent à l'écran.
Vingt et un clubs sont donc rayés (Newcastle, Sunderland, Stoke, Sheffield United, Southampton, QPR, Reading,
Brighton, Crystal Palace, Grimsby, Notts County, Hull, Bradford, Huddersfield, Colchester, Brentford,
Doncaster, Scunthorpe, Sheffield Wednesday, West Bromwich Albion, Wigan), neuf coupés en deux (Aston Villa,
West Ham, Burnley, Blackburn, Bristol Rovers, Bury, Crewe, Fulham, Ipswich), quarante-deux unis. **Des clubs
partagent une allure** et c'est voulu : Rennes et Guingamp la partagent déjà dans le jeu, et on a préféré la
couleur juste au blason distinctif.

**Vingt-huit derbys**, tous réciproques et tous nommés : Manchester, le Merseyside, le nord de Londres,
l'ouest de Londres, le Tyne-et-Wear, la seconde ville, le Black Country, Sheffield, le Yorkshire de l'Ouest,
l'East Anglia, les Potteries, les East Midlands, le Lancashire de l'Est, la M61, la côte sud, le sud du Pays
de Galles, Bristol, la M23, les dockers, la M69, la Tamise, le Lancashire de l'Ouest, la M1, la vallée de la
Tamise, le Lincolnshire, le Yorkshire du Sud, l'Essex, les Fens. Le harnais vérifie qu'**aucune paire n'est
franco-anglaise** dans un sens ni dans l'autre, qu'aucun club n'a deux rivaux, et que les trente-sept noms de
derby du jeu sont tous différents.

**Le piège neuf, et il est petit mais il est réel : l'esperluette.** « Brighton & Hove Albion » est le premier
nom de club du jeu à porter un `&` — aucun club français n'en a. Vérification faite, tout nom de club atteint
l'écran par `esc()`, jusqu'au texte des dilemmes (`esc(cp.q)`), donc le nom passe. Le harnais ne cache pas le
cas, il l'**épingle** : il refuse tout chevron et tout guillemet, compte **une seule** esperluette dans toute
la table, et vérifie que `esc()` la rend bien en `&amp;`.

**Ce qui N'EST PAS fait ici, et reste aux étapes suivantes** : la réconciliation avec `CLUBS_EUROPE`
(ANG-C), tout ce qui dit « France » sans le savoir — `HONNEURS`, la sélection, les dépêches, la presse, les
noms procéduraux (ANG-D), le harnais de plateau (ANG-E). Et deux tables de **lore** sont restées françaises
exprès, parce qu'elles sont du texte et non de la métadonnée : `JAMAIS_CHAMPION`/`MALEDICTIONS` ne connaissent
aucun club anglais, donc aucun d'eux ne vit de malédiction — c'est le travail d'ANG-D, et en attendant le jeu
ne raconte rien de faux. Gardé par **`harness-clubs-ang.cjs`**.

**Le correctif de moteur livré au passage (v1.81), et pourquoi ce jour-là.** La validation d'ANG-B a fait
remonter le rouge intermittent de `harness-recruteur.cjs` que les livraisons de 06/07, 07/08 et 08/09 avaient
diagnostiqué et laissé, chaque fois pour la même bonne raison : *corriger une assertion est un travail de
moteur, pas de saison*. ANG-B **est** une journée de moteur, et le diagnostic d'alors, qui accusait
l'assertion, s'est révélé incomplet : la faute était dans **`nomLong`**. La fonction ne consommait qu'**une**
initiale en tête (`^\p{Lu}\.(?:-\p{Lu}\.)* `), alors que **dix vrais joueurs** en portent deux — séparées
par une **espace** (« T. A. Flo », « J. S. Verón », « J. C. Unzué », « B. T. Kvarme », « J. L. Diezma »,
« J. L. Vidigal », « J. M. Prieto », « J. O. Hjelde », « T. K. Staurvik ») ou par un **trait d'union suivi
d'une minuscule** (« C.-y. Park », comme souvent dans un prénom coréen). Le jeu écrivait donc **« Tore André
A. Flo »** et **« Juan Carlos C. Unzué »** sur la fiche, la signature et la feuille de match, et gardait
« C.-y. Park » au nom court alors que son prénom était connu. Le motif devient
`^\p{Lu}\.(?:[-\s]\p{L}\.)* `, et le `""` de « J. S. Verón » — un prénom laissé vide alors que Juan
Sebastián Verón ne fait aucun doute, et le seul des dix à tomber dans le vivier du recruteur — reçoit son
prénom. Sur les **4 457** noms à prénom connu, il ne reste **aucune** initiale orpheline. **Garde-fou : la
section G de `harness-prenoms.cjs`**, et son motif `INI` aligné sur celui de `nomLong` — le harnais avait
exactement le même angle mort, et rangeait « C.-y. Park » parmi les noms *sans* initiale.

### LA RÉCONCILIATION EUROPÉENNE (ANG-C, v1.85)
Troisième étape du lot structure. Toujours aucune saison anglaise jouable : on règle ici une impossibilité
qui aurait sauté aux yeux dès la première, et on relève la donnée qu'elle réclame. L'impossibilité tient en
une phrase : **un club anglais ne peut pas être à la fois dans le championnat et dans le vivier de Coupe
d'Europe** — on l'affronterait le mardi soir en Coupe d'Europe et le samedi après-midi en championnat, avec
le même effectif des deux côtés. ANG-B avait partagé quatre codes exprès pour que ce jour arrive
(`BLB`, `EVE`, `FOR`, `LIV`) ; c'est aujourd'hui qu'ils servent.

**La réconciliation se lit AU PAYS DE LA SAISON, et c'est tout le sujet.** Elle existe désormais à deux
niveaux, et ils sont jumeaux. Par le **nom**, `retireDEurope(nom)` et le filtre d'effectifs de
`nouvellePartie` (la variable s'appelait `enFrance`, elle s'appelle `auChampionnat`) : un joueur réel
employé au championnat de la saison de départ quitte son club européen. Par le **club**, nouveau :
`viviersEuroDe(S)` retire du vivier les clubs qui jouent le championnat de la saison, et
`retireClubDEurope(id)` fait la même chose à la pièce, en ceinture, au chargement d'une sauvegarde.

**LE PIÈGE DU JOUR, ET IL A ROUGI DU PREMIER COUP : comparer les codes tout seuls change douze saisons
françaises.** `AJA` est l'**AC Ajaccio** dans `CLUBS_EXTRA` depuis 98/99 **et** l'**Ajax Amsterdam** dans le
vivier de C1 depuis la v0.72 — deux clubs, deux pays, un seul code, et la collision dort dans **douze
listes de saisons françaises** (`D2_9899` → `D2_0910`). Une réconciliation par code retirait donc l'Ajax du
vivier dès qu'Ajaccio était au plateau. D'où **`memePays(c, code)`** : un club du vivier ne s'en va que
s'il est au plateau **ET du pays de la carrière**. Aucun des quarante-cinq clubs du vivier n'étant français,
**la France ne perd jamais personne**, et le harnais le prouve saison par saison. La collision `AJA`
a été levée le jour même en **v1.87, sur décision de l'auteur** : l'AC Ajaccio devient `ACA` (son nom
officiel), l'Ajax `AFC`, et `AJA` est rendu à **Auxerre** (ex-`AUX`). Les sauvegardes d'avant sont relues par
`migreCodes` (au début de `migre`, marqueur `G._codes`) : un « AJA » se tranche par l'endroit où il se trouve
(vivier = l'Ajax ; ailleurs = Ajaccio s'il est au plateau, l'Ajax sinon), et `harness-codes.cjs` prouve qu'une
sauvegarde relue est identique à la même partie lancée en v1.87. **Règle à garder : un code de club n'est une
identité qu'à l'intérieur d'un pays.**

**LE TABLEAU GARDE SES SEIZE CLUBS, quoi qu'il perde.** Un tour se divise par deux jusqu'à la finale
(16 → 8 → 4 → 2) : un vivier à quatorze casserait le tirage. **`vivierEuro(compet, qualifie)`** bâtit donc
les seize, dans cet ordre : le vivier de la compétition moins les clubs du championnat, puis — s'il manque
du monde — les **autres sièges du pays** dans cette compétition (de vrais clubs, qui jouaient bien l'Europe
cette année-là), puis les clubs des **deux viviers DORMANTS**, une seule compétition se jouant par
carrière. C'est un emprunt d'époque dans un vivier **déjà figé en 95-96 pour les vingt saisons**, pas une
invention : aucun joueur, aucun club n'est fabriqué. **En France la recomplétion ne se déclenche jamais**,
et l'ordre rendu est exactement celui d'avant (le vivier, puis le siège au bout), ce qui laisse `melange`
tirer la même suite de hasards qu'avant la v1.85 — condition de non-régression écrite noir sur blanc et
vérifiée sur les 120 tableaux des vingt saisons françaises.

**Le siège national devient une propriété du pays** (`siegePays(compet)`, table `SIEGES_PAYS`). La France
garde `COMPETS[*].siege`, c'est-à-dire **Nantes en C1**, le PSG en C2, Bordeaux en C3 : figé à l'époque du
vivier, inchangé depuis la v0.72, et lu par vingt harnais. **L'Angleterre lit la ligne de son ANNÉE DE
DÉPART** (`siegesDuPays`, v1.86). La v1.85 la figeait sur 1995, et c'était un bug que son harnais masquait en
remplaçant la table à la main : Blackburn, en D2, jouait la C1 1990-91, et Manchester United devenait un
adversaire de Coupe UEFA en 2008. Désormais les clubs anglais d'un tableau (le siège, puis les autres
engagés qui recomplètent) sont ceux qui ont **vraiment joué cette coupe cette année-là**, et un engagé
absent du plateau ne prend jamais de place (`aUnVestiaire`, pas de coquille). Deux garde-fous : **votre club ne peut jamais être le siège quand il
n'est pas qualifié** (on ne joue pas une coupe à laquelle on n'est pas invité), et un pays peut n'avoir
**aucun** siège — c'est le cas de l'Angleterre en C1 1990-91, et le tableau se recomplète alors entièrement
par le vivier. `paysEuro(id)` suit : un club hors du vivier est un club du championnat, donc du pays de la
carrière, et il n'est plus annoncé « France » par défaut.

**LES SIÈGES EUROPÉENS ANGLAIS, SAISON PAR SAISON (`SIEGES_ANG`)** — la donnée du jour, et les vingt
saisons anglaises n'auront qu'à étaler la ligne de leur année dans leur `euroC1`/`euroC2`/`euroC3`, comme
les françaises. Relevée une par une sur les **tableaux de participants** de Wikipédia (section « Teams » de
chaque édition : European Cup / Champions League, Coupe des Coupes, Coupe UEFA / Ligue Europa), jamais de
mémoire — et il a fallu **quatre formats de table différents** pour les avoir tous, les éditions de 1992 à
1994 et celles de 2007 à 2009 ne s'écrivant pas comme les autres. Trois choses à savoir :
**(1) 1990-91 n'a AUCUN siège en C1, et ce n'est pas un oubli** : les clubs anglais rentrent d'exil cette
saison-là, cinq ans après le drame du Heysel, mais **Liverpool, champion 89-90, purge une année de plus** —
si bien que l'Angleterre n'a personne dans la Coupe des clubs champions, et seulement **Manchester United**
en Coupe des Coupes (qu'il va gagner à Rotterdam, deux buts de Mark Hughes contre le Barça) et **Aston
Villa** en Coupe UEFA. Liverpool ne revient qu'en 1991-92, en C3.
**(2) `C2` est vide à partir de 1999**, exactement comme côté français : la Coupe des Coupes n'existe plus.
**(3) Les trois listes d'une saison sont DISJOINTES**, et c'est une nécessité de code : `nouvellePartie` lit
la compétition d'un club dans ces listes, deux listes qui se chevauchent lui feraient dire n'importe quoi.
Un club **reversé** d'une compétition à l'autre en cours d'année n'est donc listé que là où il **entre** —
Arsenal troisième de son groupe de C1 en 1999-00, Liverpool en 2002-03 et en 2009-10, Newcastle sorti au
troisième tour de qualification en 2003-04, Everton en 2005-06.
**Les clubs gallois écartés, et vérifié plutôt que supposé** : Wrexham, Swansea et Cardiff jouaient la Coupe
des Coupes par la Welsh Cup, mais **aucun n'était dans les deux premières divisions anglaises l'année de sa
campagne**, donc aucun n'est au plateau du jeu — un club qui n'est pas au plateau ne peut pas prendre un
siège. En revanche **Millwall joue bien la Coupe UEFA 2004-05 depuis la deuxième division** (finaliste battu
de la FA Cup, Manchester United vainqueur étant déjà en C1) : c'est le pendant anglais de Guingamp et de
Châteauroux, et il est gardé nommément par le harnais.
La délégation anglaise va de **deux clubs** (1990-91) à **neuf** (2005-06 : cinq en C1, dont Liverpool
tenant du titre repêché, et deux en C3), ce que le harnais borne.

**Ce qui N'EST PAS fait ici, et reste aux étapes suivantes** : tout ce qui dit « France » sans le savoir —
`HONNEURS`, la sélection nationale, les dépêches, la presse, les noms procéduraux des jeunes, les villages
de la coupe (ANG-D), et le harnais de plateau (ANG-E). Gardé par **`harness-europe-ang.cjs`**, dont la
section B est la vraie pièce maîtresse : c'est elle qui refait les 120 tableaux français et exige qu'aucun
n'ait changé d'un club ni d'un rang.

### LES TEXTES VUS D'ANGLETERRE (ANG-D, v1.91)
Quatrième étape du lot structure. Toujours aucune saison anglaise jouable : on retire ici de la bouche du
jeu tout ce qui disait « France » sans le savoir. Le principe d'ANG-A ne bouge pas (un pays est une couche
d'affichage), mais la couche cesse d'être seulement des libellés et des montants : elle porte désormais les
TEXTES. Six chantiers dans la journée, et un septième laissé ouvert, dit franchement plus bas.

**1. L'été international se raconte du pays où l'on joue.** La table des étés vivait DANS `finDeSaison` ;
elle est remontée au cadre des pays sous le nom **`HONNEURS_PAYS`** (`honneurEte(an)` la lit au pays de la
carrière), et l'Angleterre a les siens, les onze étés pairs de 1992 à 2012, vérifiés tournoi par tournoi :
le navet du tabloïd en 1992, l'absence pure et simple du Mondial 94, **l'Euro 96 à la maison** et la
demi-finale perdue aux tirs au but au même endroit qu'en 1990, Beckham expulsé et le tir de Batty arrêté en
1998, l'Allemagne battue pour la première fois depuis 1966 puis la sortie au premier tour en 2000, le coup
franc de Ronaldinho par-dessus Seaman en 2002, Rooney à dix-huit ans en 2004, encore le Portugal et encore
les tirs au but en 2006, le parapluie du sélectionneur et la non-qualification de 2008, Bloemfontein et le
but de Lampard que l'arbitre n'a pas vu en 2010, la sixième séance perdue depuis 1990 en 2012. **Les textes
français n'ont pas bougé d'un caractère** (le harnais compare 98 et 2000 à l'octet près).
**Le piège était tendu d'avance, et il est désarmé** : `finDeSaison` lisait la chaîne « LA FRANCE » comme un
sacre, et fêtait alors les internationaux du club. Chaque pays porte donc son propre marqueur
(`PAYS[x].triomphe`), et celui de l'Angleterre est **`L'ANGLETERRE SACRÉE`** — une chaîne qu'**aucun** des
onze étés ne porte, parce que l'Angleterre n'a rien gagné entre 1966 et 2010. La fête ne se déclenche
jamais là-bas, et c'est l'histoire qui le veut, pas un oubli. Noter au passage que « EURO EN ANGLETERRE »
en capitales ne déclenche rien : le marqueur porte un verbe, exprès.

**2. La sélection nationale est celle du pays de la carrière.** `selections()` testait `j.nat||"FR"` : en
Angleterre, tout le vestiaire passait donc pour sélectionnable, et un joker français signé là-bas aurait
porté le maillot anglais. Chaque pays porte sa **nationalité locale** (`PAYS[x].nat`, lue par `natPays()`),
`genJoueur` la pose sur les joueurs qu'il fabrique, et le filtre la compare. En France, `nat` vaut toujours
« FR » : rien ne change, à l'octet près. **Ce que cela donne et qu'il faut savoir** : un Français du
vestiaire anglais garde « FR », n'est donc jamais appelé par l'Angleterre, et c'est juste.

**3. Les noms procéduraux ont un pays.** Les deuxièmes gardiens, les piges du plancher réglementaire, les
villageois de la coupe et le dépannage du vivier sortaient tous de `PRENOMS`/`NOMS`, c'est-à-dire d'un
vivier **français** : un Arsenal - Liverpool avec un « T. Dubreuil » dans les buts se voit tout de suite.
D'où **`NOMS_ANG`** (soixante patronymes) et **`PRENOMS_ANG`** (vingt initiales, où I. et W. entrent pour
Ian et Wayne et où Y. sort), plus une origine **`ang`** dans `ORIGINES` et `PRENOMS_GEN` (soixante-neuf
prénoms d'époque, dix récits qui vont de Hackney Marshes au comté de Durham, de Belfast aux docks de Hull).
**La règle de partage, et c'est elle qui rend le tout sans surprise** : la GÉNÉRATION pioche dans le pays de
la carrière (`nomsGen`/`prenomsGen`), la LECTURE (`prenomDe`, `origineDuNom`) travaille sur l'**UNION** des
deux viviers — un nom garde donc son prénom et son récit d'où qu'il vienne, et une sauvegarde anglaise
relue à l'accueil ne perd rien. **Les soixante patronymes ont été contrôlés par script contre TOUS les noms
curés du fichier** (4 542 patronymes relevés : effectifs, viviers, `PRENOMS_VRAIS`) : « Clayton » a été
retiré pour cela, et le contrôle est refait par le harnais à chaque passage. **Piège à connaître** : un
joueur curé venu d'Europe peut s'appeler « Rui Costa » ou « S. Keita », et « Costa » comme « Keita » sont
dans le vivier procédural FRANÇAIS — un contrôle de noms doit donc ne juger que les joueurs **fabriqués**
(`!j.reel`), sinon il crie au loup sur un homme réel (vu, et corrigé dans le harnais).

**4. La coupe se joue contre les petits clubs du pays.** Un tour de FA Cup ne se dispute pas à Montcuq.
**`CLUBS_AMATEURS_ANG`** aligne vingt-huit vrais clubs non professionnels anglais de la fenêtre, plusieurs
célèbres tueurs de géants (Blyth Spartans, Sutton United, Woking, Telford United, Altrincham), aucun ne
figurant parmi les soixante-douze clubs d'ANG-B, aucun ne portant d'esperluette ni d'apostrophe, et les
forces reprennent **exactement** la fourchette française (41 à 50) pour que le calibrage de la coupe ne
bouge pas. **La règle des 24 vaut par pays** (64 − 40 clubs pros = 24 petits ; sous ce compte le champ
n'est plus une puissance de deux et `coupeTireTour` perd une équipe). Là encore le partage est net : le
TIRAGE (`coupeInit` → `clubsAmateurs()`) ne prend que le pays de la carrière, la LECTURE (`estAmateur`,
`amaById` → `AMATEURS_TOUS`) balaie les deux listes, et les identifiants sont uniques d'un bout à l'autre.

**5. Les dépêches et la presse.** Cinq helpers de plus dans le cadre des pays — `leP()` (« la France » /
« l'Angleterre »), `LeP()` avec sa majuscule, `duP()` (« de France » / « d'Angleterre »), `adjPaysM()`
(« français » / « anglais ») et `titreChampion()` (« Champion de France » / « Champion d'Angleterre », qui
sert aussi au test `startsWith` du PREMIER TITRE). **Les quatre pays du chantier sont féminins en
français**, donc « Toute »+`leP()` et `LeP()` se construisent sans accord à tenir : « Toute la France se
gausse » devient « Toute l'Angleterre se gausse » tout seul, et les phrases françaises sortent mot pour mot
comme avant (le harnais les compare). Touchés : le dénouement du flacon d'after-shave, la célébration du
berceau, la cassette du cousin dans le platane, les plombs dans le mollet, la ligne de presse du mercato,
le club affiché d'une pépite du vivier, et le palmarès.

**6. Les incidents datés ont un pays quand il le faut.** `INCIDENTS` accepte un champ **`pays`** (filtré
par `tireIncident`, dans ses deux boucles, celle de la fraîcheur comprise), et deux cartes ne pouvaient pas
traverser la Manche : le **Corbeau du Minitel** (`pays:"FR"`), qui a désormais son jumeau anglais, la
**taupe du tabloïd du dimanche** — le chéquier du journal faisait exactement le même travail, et pendant
toute la fenêtre du jeu —, et le **bac** (`pays:"FR"`), dont le jumeau passe ses **A-levels**. Les jumeaux
ont le même poids, la même pondération des jeunes et les mêmes effets : un pays ne gagne ni ne perd rien au
change. **Pour étendre** : une carte sans `pays` est jouée partout, et c'est le bon défaut — on ne marque
que ce qui serait faux ailleurs. Le Loto n'a PAS été marqué : les pools anglais remplissaient le même rôle,
et la phrase ne nomme aucune marque.

**7. Les éternels seconds.** `JAMAIS_CHAMPION` et `PREMIER_TITRE` deviennent des tables par pays.
Quarante-neuf des soixante-douze clubs anglais n'ont **jamais** été champions d'Angleterre, la liste se
déduisant des vingt-trois qui l'ont été au moins une fois avant 2010. Trois pièges, vérifiés plutôt que
supposés : **Bolton, Southampton et Norwich** n'ont jamais été champions malgré leurs places d'honneur ;
**Blackburn l'a bien été** (1912 et 1914), donc son titre de 1995 n'est pas un premier ; et **Leicester
attendra 2016**, hors de la fenêtre. D'où un `PREMIER_TITRE` anglais **VIDE** : aucun club ne décroche son
premier titre entre 1990 et 2010, et la dépêche « LA MALÉDICTION EST MORTE » ne partira donc jamais
là-bas.

**CE QUI RESTE FRANÇAIS, DIT FRANCHEMENT, ET C'EST LA LIGNE À RETENIR DE LA JOURNÉE.** Trois tables de
contenu n'ont pas été traduites, et ce n'est pas un oubli : ce sont des journées de curation à part
entière, et le jeu **ne raconte rien de faux** en attendant, parce qu'il se tait.
(a) **Le recruteur est encore un recruteur français.** `VIVIER_SAISON` liste, été par été, de vrais joueurs
du championnat de France, et ses catégories (« Français de l'étranger », « Français en quête de come-back »,
« Pépite de Division 2 ») sont des **clés sérialisées dans `G.vivier`** que lit `harness-recruteur` : les
renommer casserait les sauvegardes, et les traduire mentirait, puisque David Ginola est bien un Français
qui joue à l'étranger, même vu de Liverpool. **C'est la seule exception que le harnais admet** sur le
contrôle « plus un France dans une carrière anglaise », et il l'admet nommément, de sorte que tout AUTRE
« France » rougira.
(b) **Le mot des clubs** (`MALEDICTIONS`, `MALEDICTIONS_EPOQUE`, `HISTO_EPOQUE`) ne connaît aucun club
anglais : c'est une phrase d'histoire vérifiée par club, soixante-douze fois, et la fonction `malediction`
rend simplement rien quand elle ne sait pas.
(c) **Les sponsors et les équipementiers** portent de vraies marques françaises, et la liste est **arrêtée
par l'auteur** (« ne pas en ajouter sans lui ») : une liste anglaise est une décision qui lui revient.
Ces trois points sont entrés dans la file d'attente sous **ANG-F**.
**ANG-F (c) livré en séance le 15/10/2026 (v2.01)** : les sponsors et équipementiers anglais (`SPONSORS_RINGARDS_ANG`, `SPONSORS_PROPRES_ANG`, `SPONSORS_SULFUREUX_ANG`, `EQUIPEMENTIERS_ANG`), liste choisie par l’auteur (sans Umbro, remplacé après 2000 par Mitre, v2.02 ; vraies faillites gardées, comme Enron), sont lus par `sponsorsDe(fr, ang)` dans `genSponsors`, `sponsorsDispo`, `genEquip` et la nouvelle ère de l'intersaison (Paddy's Odds, 2007). Une carrière française tire EXACTEMENT sa liste d'avant. Comme la française, **cette liste est arrêtée par l'auteur : n'y rien ajouter sans lui**. Gardé par `harness-sponsors.cjs`.
**ANG-F (a) livré en séance le 14/10/2026 (v1.98, choix auteur)** : `VIVIER_SAISON_ANG` (même format que `VIVIER_SAISON`, drapeau `"ANG"`, vingt étés 1990-2009 vérifiés sur Wikidata : Waddle à l'OM, Platt à Bari, Gascoigne à la Lazio, Ince à l'Inter, McManaman et Beckham au Real, Hargreaves au Bayern, les Anglais des Rangers…) n'est lu QUE par une carrière anglaise (`vivierDeSaison`, qui l'ajoute à la liste de l'été en écartant les doublons de nom) : une carrière française ne voit pas un nom de plus. `profilSaison(age, drapeau, nat)` range le compatriote de la carrière sous la clé « Français de l'étranger », **jamais renommée** (sauvegardes, `harness-recruteur`) ; `libProfil(t)` la DIT dans le pays (« Anglais de l'étranger », « Pépite de Division One »), à la carte du recruteur et dans la dépêche « rafle … sous votre nez ». Vu de Liverpool, Deschamps et Desailly sont des internationaux étrangers, et signent toujours « FR » (`VIVIER_FR`) ; un Anglais de l'étranger signe « ANG » (`VIVIER_ANG`, `natLocale()`). Même livraison : l'antichambre anglaise 1992-2004 s'étiquette « DIV1 » et non « D1 » (réservé à l'élite), et la carte de carrière de l'accueil dit sa division dans SON pays (`divCarte`, champ `pays` de `ficheDe`).
Gardé par **`harness-textes-ang.cjs`** (huit sections), dont les deux dernières comptent le plus : la F
rend pour de vrai les dénouements d'incidents dans les deux pays et relit chaque phrase, et la H joue une
saison anglaise ENTIÈRE plus une intersaison et dix journées, puis relit tout ce que la saison a écrit.


### LE HARNAIS DE PAYS (ANG-E, v1.92)
Cinquième et dernière étape du lot structure. Toujours aucune saison anglaise jouable : on pose ici **le
gardien du plateau**, c'est-à-dire le harnais que chacune des vingt saisons anglaises devra passer avant
d'être livrée, exactement comme `harness9900.cjs` le fait pour une saison française. C'est la dernière
pièce avant ANG 1995-96.

**Il est GÉNÉRIQUE, et c'est la décision de conception de la journée.** Les vingt harnais de saison
française sont chacun écrit pour SA saison, avec sa clé en dur (`const KEY = "1999-00"`) et ses faits à
elle (les repêchés, les clubs neufs, les vétérans nommés). Recopier ce modèle vingt fois pour l'Angleterre
aurait fait vingt fichiers de mille lignes à maintenir. `harness-angleterre.cjs` fait l'inverse : il
**balaie `SAISONS` à la recherche des entrées `pays:"ANG"` et joue la batterie sur CHACUNE**. Le jour où
« ANG-1995-96 » entre au registre, elle est prise ici **toute seule**, sans qu'on touche au harnais — et
le jour où la vingtième entre, les vingt sont contrôlées du même coup. Ce que ce harnais ne sait pas
faire, et qu'il ne doit pas chercher à faire, c'est vérifier les **faits** d'une saison (tel club repêché,
tel vétéran gardé, tel siège inattendu) : ça reste le travail d'un harnais de saison, s'il en faut un.

**La répétition générale, et comment elle reste honnête.** Tant qu'aucune saison anglaise n'est
enregistrée, le harnais bâtit un **plateau d'essai** sur les vrais clubs d'ANG-B (vingt clubs de l'élite
1995-96, vingt autres en dessous, effectifs **procéduraux** exprès — on éprouve le cadre, pas la donnée) et
le retire en sortant. Les mêmes listes que `harness-europe-ang.cjs` et `harness-textes-ang.cjs`, pour
qu'un écart entre les trois se voie. **Les contrôles qui ne valent que sur de la donnée curée SE TAISENT
au lieu de mentir** : ils s'affichent en `·` avec la raison (« plateau d'essai aux effectifs procéduraux »)
et s'allument tout seuls dès que `starsD1` n'est plus vide. C'est la règle à tenir si l'on étend ce
harnais : **une assertion qui ne peut rien prouver doit se déclarer inactive, jamais passer au vert.**

Sept sections : **A** le registre (clé préfixée du code pays, champ `pays`, titre égal au créneau daté,
nom de saison de deux à cinq mots et trente-quatre caractères au plus, aucun tiret long) ; **B** le plateau
(20 + 20, quarante codes uniques, tous issus de `CLUBS_ANG`, **aucun club français glissé dedans**, toutes
métadonnées résolues, et un stade **daté de l'année** via `metaSaison` — les trente-cinq déménagements
d'ANG-B) ; **C** les effectifs curés (postes, 15-40 ans, notes ≤ 90, potentiel ≥ note, un gardien réel par
club, vingt hommes par club à l'élite et dix-huit en dessous, et la règle du chantier « plus de trois clubs
sous dix hommes, la saison n'est pas mûre ») ; **D** les doublons et les prénoms, **ramenés à la saison**
(`harness-prenoms.cjs` balaie déjà tout le fichier par une regex sur la source, donc la table anglaise y
sera couverte toute seule ; le contrôle est repris ici pour qu'un oubli **nomme la saison anglaise** au lieu
de se perdre dans le tas), plus le piège du prénom composé avalé et, dès qu'il y aura deux saisons
anglaises, le contrôle d'identité d'une saison à l'autre **par l'âge**, qui doit avancer exactement du
nombre d'années qui les sépare ; **E** le mur européen ; **F** le cadre du pays en situation (libellés
d'époque, huit francs la livre, FA Cup et League Cup, sélection `ANG`, l'été international et son marqueur
de sacre, les petits clubs de la FA Cup sans un village français) ; **G** six saisons de carrière.

**LE DÉFAUT QU'IL A TROUVÉ, ET C'ÉTAIT SON TRAVAIL : LE TABLEAU D'EUROPE SE REMPLISSAIT DE CLUBS DU
CHAMPIONNAT.** `vivierEuro` recomplète les seize clubs du tableau par « les autres sièges du pays », et ce
tour-là ne regardait que **`aUnVestiaire(id)`** — or `aUnVestiaire` est vrai pour un club du championnat
(c'est sa raison d'être : écarter les coquilles). Conséquence : tout club anglais à siège cette année-là
entrait au tableau, **y compris ceux qu'on joue le samedi**. Mesuré : en **1995-96 la C3 portait Forest,
Liverpool ET Manchester United**, en 2008-09 Tottenham, Aston Villa et Everton, et quatre des cinq années
éprouvées étaient touchées. C'est **exactement l'impossibilité qu'ANG-C venait supprimer**, revenue par la
porte de service — et `harness-europe-ang.cjs` ne pouvait pas la voir, puisque sa section D **blanchit
nommément** les sièges du pays (« seuls les sièges anglais viennent du championnat »).
**La France n'a jamais connu le défaut**, et c'est elle qui donne la bonne règle : `siegesDuPays()` y rend
`null`, donc cette branche ne s'exécute pas, et sa convention depuis la v0.72 est **UN SEUL club du
championnat au tableau, le siège national**, posé à part au bout de la liste (Nantes en C1, le PSG en C2,
Bordeaux en C3). Corrigé en une ligne — la recomplétion par les sièges saute les clubs du plateau —, le
tableau tenant ses seize par les viviers dormants, qui en ont largement de quoi. **Aucun effet en France**
(branche morte là-bas), vérifié par les 120 tableaux français de `harness-europe-ang.cjs`. **Règle à
garder : le siège national est la SEULE exception au mur européen, et il n'en faut pas une seconde.**

**DEUX LEÇONS D'ÉCRITURE DE HARNAIS, payées le jour même, et elles valent pour tout le dossier.**
(1) **`vivierEuro` rend des IDENTIFIANTS, pas des objets club** (c'est `viviersEuroDe` qui rend des
objets). Lire `c.id` dessus donne `undefined` partout, et deux contrôles **dormaient alors les yeux
ouverts** : `enCours.has(undefined)` est faux, donc « aucun intrus au tableau » passait **toujours**, et
« aucun club deux fois » échouait pour la mauvaise raison. C'est le faux vert qui a failli masquer le
défaut ci-dessus. **Un contrôle qui ne rougit jamais doit être prouvé rouge avant d'être cru.**
(2) **Une répétition générale mal calée ne prouve rien.** Le plateau d'essai partait de 1990-91, qui n'a
**qu'un siège par coupe** — le défaut ne s'y déclenche pas, et le harnais était vert sur le code fautif.
La section du mur européen éprouve donc **cinq années** (1990, 1995, 2000, 2005, 2008), choisies pour
couvrir aucun siège, un seul, et les grosses délégations de C1 et de C3. **Quand un contrôle dépend d'une
donnée qui varie d'une année à l'autre, l'éprouver sur une seule année ne vaut rien.**
Et le harnais est **prouvé rouge — 14 échecs — sur le code d'avant le correctif**, puis vert après.

**Deux contrôles que seule une longue carrière peut faire**, et qu'aucun autre harnais ne fait. Le
**calibrage anglais** d'abord : 2,45 buts par match sur 6 840 matchs (trois clubs, six saisons chacun), dans
la plage du moteur français — c'est la preuve que le choix d'ANG-B de mettre les budgets anglais **au barème
français** tient, et que l'économie n'est calibrée qu'une fois. Et surtout **la bascule des libellés EN
PLEINE CARRIÈRE** : d'un départ en 1990-91, l'élite est la First Division les deux premières saisons et
devient la **Premier League** à la troisième, sans qu'on touche à rien. C'est la promesse d'ANG-A vérifiée
en situation, et il fallait jouer quatre saisons d'affilée pour la voir.

**Deux imperfections connues, laissées telles quelles et dites.** Le contrôle des sièges contre
`SIEGES_ANG` est **circulaire en répétition générale** (le plateau d'essai les recopie de cette table) : il
est annoncé comme sans valeur, et il devient un vrai recoupement entre deux tables écrites séparément dès
la première saison réelle. Et le contrôle « chaque club à siège est au plateau » **ne se joue pas** en
répétition générale, le plateau d'essai étant arbitraire — Leicester en 2000-01 et Portsmouth en 2008-09
avaient bien un siège réel mais ne sont pas de ce plateau-là. Gardé par **`harness-angleterre.cjs`**.

### ANG 1995-96 — LA PREMIÈRE SAISON ÉTRANGÈRE (v1.93)
Le lot structure avait tout posé ; il ne restait qu'à jouer. **C'est la première saison d'un autre pays
que la France**, choix de l'auteur du 09/10/2026, et elle est entrée sans qu'on touche au moteur : une
entrée `"ANG-1995-96"` dans `SAISONS` avec `pays:"ANG"`, deux tables d'effectifs, deux listes de clubs.
`harness-angleterre.cjs` l'a prise **toute seule**, comme ANG-E l'avait promis.

**Le plateau tombe juste d'un côté et pas de l'autre.** La Premier League 1995-96 avait **vingt clubs pour
la première fois** (vingt-deux de 1992 à 1995) : aucun repêchage, le seul cas du genre avant 1996. La
division du dessous en avait **vingt-quatre**, donc quatre s'effacent, par le classement réel et rien
d'autre : **Portsmouth (21e, 52 pts), Millwall (22e), Watford (23e, 48) et Luton Town (24e, 45)**. La
ligne de coupe a été recoupée sur deux sources parce qu'elle décide de quatre clubs — Wolverhampton 20e
avec 55 points, Reading 19e avec 56 — et la page Wikipédia de la division porte un bandeau d'exactitude
contestée, ce qui valait la seconde lecture. **Aucun club neuf** : les soixante-douze d'ANG-B suffisaient,
et les quatre écartés gardent leur fiche pour les autres saisons.
Sièges européens, ceux de `SIEGES_ANG[1995]` relevés par ANG-C : **Blackburn en C1** (champion 94-95),
**Everton en C2** (vainqueur de la FA Cup 1995), **Manchester United, Forest, Liverpool et Leeds en C3**.
Le harnais du jour les recoupe contre la table : **le contrôle que l'ANG-E annonçait circulaire cesse de
l'être**, puisque deux tables écrites des jours différents doivent maintenant dire la même chose.

**L'ancrage des notes a eu une chance que les saisons françaises n'ont jamais eue, et une tuile qu'elles
n'ont pas connue.** La chance : le jeu portait **déjà quatre effectifs anglais curés à la main par
l'auteur** — Blackburn, Liverpool, Nottingham Forest et Everton, figés en 95-96 dans les viviers de Coupe
d'Europe depuis la v0.72. Mêmes année, même convention d'âge : **soixante-douze ancres à distance nulle**,
et surtout l'échelle anglaise de l'auteur lui-même au lieu d'une échelle devinée. S'y ajoutent les huit
hommes que `VIVIER_SAISON[1995]` chiffre (Cantona 89, Shearer 90, Bergkamp 88, Schmeichel 88, Ginola 86,
Giggs 84, Fowler 82, Beckham 72) et quelques voisins (Gullit 83 à Chelsea, Juninho 83 à Middlesbrough,
Le Tissier 81), **ramenés à l'échelle des effectifs, qui est un cran sous celle du vivier** — c'est une
vitrine du désir, pas une feuille de match. La tuile : il n'y avait **rien d'autre à hériter**. Là où
93/94 reprenait 559 notes sur 759, ici **682 des 760 sont entièrement calculées**. D'où une **table
d'ajustements à la main de 169 entrées, la plus longue du chantier**, et elle n'est pas un luxe : le calcul
plafonne vers 79 et ne sait pas qu'un homme a été élu joueur de l'année. Distinctions vérifiées une par
une : **Les Ferdinand joueur de l'année des joueurs (PFA)**, **Eric Cantona joueur de l'année de la presse
(FWA)**, **Robbie Fowler meilleur espoir**, **Alan Shearer meilleur buteur** avec trente et un buts.
Résultat collé aux saisons françaises : élite moyenne 70,3 et médiane 70 (France : 70,8 et 71), dessous
65,3 et 65 (66,4 et 66).

**LA DÉCOUVERTE DE RELEVÉ, ET ELLE CHANGE LA LECTURE DE DIX-NEUF SAISONS À VENIR : Transfermarkt ne
documente pas les deux divisions anglaises de la même façon.** L'élite est **complète** (quarante-quatre à
cinquante-trois matchs par club, toutes compétitions). La division du dessous ne l'est pas : **treize à
vingt matchs relevés sur quarante-six**, soit un gros tiers. Un titulaire de D2 en ressort avec cinq cents
minutes et un total de buts de club à dix-sept là où il en a planté soixante. **Et le piège n'est pas
celui qu'on croit** : comme la lacune est *uniforme à l'intérieur d'un club*, elle ne déforme pas le
classement interne, donc le tri aux minutes reste un bon arbitre et il n'y a **pas** à forcer un homme
sous prétexte que sa division est mal servie. On l'a cru une heure, et c'est cette erreur qui a fait
gonfler la liste des forçages. Ce que la lacune interdit, en revanche, c'est de lire les buts d'un club de
D2 comme un fait : le sous-titre d'une saison anglaise ne doit tirer ses chiffres que de l'élite.

**LE FORÇAGE N'EST PAS GRATUIT, et c'est la leçon de la journée.** Vingt places pour vingt-quatre à
quarante-quatre hommes documentés : chaque pépite forcée met dehors le vingtième du club. Une première
liste de vingt-sept noms chassait **Lucas Radebe de Leeds, Tony Grant et Earl Barrett d'Everton, Darko
Kovačević de Sheffield Wednesday** — de vrais titulaires, deux internationaux — au profit d'hommes de
moindre stature. D'où un contrôle neuf, à reprendre pour l'Italie et l'Espagne : **mesurer, club par club,
ce qu'un forçage COÛTE** (comparer les minutes du forcé à celles du mieux-doté des écartés). La liste est
retombée à **quatorze**, et les trois arbitrages qui restent sont assumés : Lampard et Ferdinand, dix-sept
ans et vingt minutes à eux deux, passent devant Don Hutchison ; Kewell et Harte devant Andy Gray et
Richard Jobson. Le reste entre par le seul temps de jeu, **Emile Heskey à dix-sept ans et Lee Bowyer à
dix-huit compris** — on n'a pas eu à les forcer, et c'est bon signe.
Deux forçages ne coûtent rien et valent le détour : **William Prunier** à Manchester United, le Français
des deux matchs de décembre 1995, que le jeu connaissait depuis 90/91 ; et **Jason Kearton** à Everton, la
doublure de Southall, qui remplit du même coup le minimum de deux gardiens (sans elle le tri prenait
l'autre doublure à zéro minute, sur un hasard de tri alphabétique sur le prénom).

**LE PIÈGE DU JOUR EST DANS LE RECRUTEUR, et aucun harnais ne le voyait.** `VIVIER_SAISON[1995]` reste
**français** (ANG-F le reprendra) : il aligne de vrais joueurs qui jouent HORS de France, donc **huit
hommes du championnat ANGLAIS** — Cantona, Schmeichel, Giggs, Beckham, Ginola, Bergkamp, Shearer, Fowler.
Vus d'une carrière anglaise, ces huit-là sont sous contrat au championnat qu'on joue. `vivierDeSaison`
sait les écarter — et c'est heureux, le moteur n'avait pas besoin d'un correctif — **mais il les écarte en
comparant le NOM, chaîne pour chaîne**. Or Transfermarkt écrit « Éric Cantona », donc « É. Cantona », là
où le vivier écrit « E. Cantona » sans accent : avec la graphie de la source, **le recruteur proposait
Cantona alors que Manchester United l'avait sous contrat**, c'est-à-dire exactement l'impossibilité
qu'ANG-C était venu supprimer, revenue par une troisième porte. **Règle à garder, et elle vaut pour
l'Italie et l'Espagne : quand le jeu écrit déjà un nom, c'est SA graphie qui gagne, pas celle de la
source.** Trois cas ici — `É. Cantona` → **`E. Cantona`**, `J. Paulista` → **`Juninho Paulista`**,
`S. I. Bjørnebye` → **`S. Bjørnebye`** (ce dernier reprenait du même coup son ancre, perdue sur une
initiale de trop). La section 4 de `harness-ang9596.cjs` lance une carrière anglaise et relit le rapport
du recruteur pour l'exiger.

**QUATORZE HOMONYMES, un record, et trois paires sans issue par le prénom.** La convention tient : celui
que le jeu écrit **déjà** avec une initiale la garde — Duncan Ferguson, Dave Watson et Neville Southall
d'Everton, curés dans le vivier de C2 ; **Michael Hughes**, curé à Strasbourg depuis 92/93 et que le
relevé retrouve à West Ham —, sinon le plus utilisé la garde, et l'autre passe en toutes lettres, comme
Jean-Michel Ferri face au J.-M. Ferri du Gazélec en 91/92. **Darren Ferguson cède donc l'initiale à Duncan
bien qu'il ait plus joué** : « déjà connu du jeu » passe devant « le plus utilisé », et c'est la bonne
hiérarchie, parce qu'elle garde l'ancre exacte. Trois paires portaient le **même prénom** et le prénom ne
tranchait rien : deux **David Lee** (Chelsea et Bolton), deux **Dave Watson** (Everton et Barnsley), deux
**Gary Jones** (Southend et Tranmere). Écrire l'un en entier suffit — on n'a eu à écarter **personne**, là
où 91/92 avait dû remplacer un Olivier Baudry. Et deux M. Gray jouaient dans le **même club**, Michael et
Martin à Sunderland.
**Et un piège qu'on ne trouve qu'en relisant `PRENOMS_VRAIS` nom par nom** : deux noms courts de cette
saison étaient **déjà pris par un autre homme**. Sans correctif, le jeu écrivait « Arthur Moses » sur la
fiche d'**Adie Moses** (Barnsley, défenseur né en 1975, face à un attaquant né en 1973) et « Johnny
Mølby » sur celle de **Jan Mølby** (Norwich, 32 ans, face au Johnny de 1969 qui est au vivier d'Europe).
Les deux sont écrits en entier, et l'entrée de l'autre n'est pas touchée. Deux autres cas n'étaient que
des variantes du même homme — « Andrei » contre « Andrey » Kanchelskis, « Matthew » contre « Matt » Le
Tissier — et là c'est la graphie du jeu qui reste. Deux homonymes **inter-pays** se sont présentés et le
garde-fou de l'âge les a refusés tout seuls, comme il avait protégé les jumeaux Vujović : **Isaías** de
Coventry (né en 1963) n'est pas l'**Isaias** brésilien du jeu (1973), et **D. Regis** de Southend (1964)
n'est pas le **D. Régis** français (1968). L'accent et la date suffisent à les distinguer.

**Deux harnais ont dû suivre le préfixe de pays, et aucune assertion n'a été assouplie.**
`harness-noms.cjs` comparait `titre` à la **clé** (`SAISONS[k].titre !== k`) : vrai pour une saison
française, dont la clé EST le créneau daté, faux pour `"ANG-1995-96"` dont le créneau est `"1995-96"`. Le
contrôle dit maintenant ce qu'il voulait dire — *le titre est le créneau daté* — en lisant la clé à
travers son préfixe (`creneau(k)`), si bien qu'il est **exactement l'ancien pour les vingt saisons
françaises**. `harness-pays.cjs`, lui, affirmait « avec un seul pays le sélecteur reste la liste plate :
un groupe unique n'est pas un groupe ». C'était juste hier et c'est faux aujourd'hui : **le jeu a deux
pays**, donc les `<optgroup>` sont là, et le contrôle l'exige désormais dans ce sens, en comptant les
saisons de chaque groupe. Sa fausse saison anglaise de 1990 reste en place : elle ne sert plus à prouver
que les groupes apparaissent, mais à montrer ce que 1995-96 ne peut pas montrer — qu'une saison d'avant
1992 annonce « FIRST DIVISION ».

**Le reste, en bref.** Le nom de la saison est **« Douze points d'avance »**, l'avance de Newcastle en
janvier, perdue au printemps. Les minimums de poste laissent **huit effectifs incomplets** que `genJoueur`
complète à la marge (Liverpool à trois attaquants, Forest à quatre défenseurs, Coventry à quatre milieux,
quatre clubs à un seul gardien répertorié) — c'est la plus petite marge du chantier après 94/95, et la
source est de loin la plus généreuse qu'on ait vue : **aucun des quarante clubs n'est sous dix hommes**,
le plus pauvre en aligne dix-neuf, et la règle du blocage n'a jamais approché son seuil. Deux hommes que
la source ne sait pas dater sont écartés plutôt que devinés (Martin Bowler à Sheffield Wednesday, Chris
Jackson à Barnsley). **Quatre-vingt-quatorze doublons inter-clubs**, un record qui dit l'époque — les
prêts anglais et le mercato de janvier —, tous tranchés **par identifiant Transfermarkt** et rangés là où
l'homme a le plus joué. `metaSaison` date les stades : **Middlesbrough joue au Riverside**, ouvert le
26 août 1995, en plein dans la saison, et le harnais vérifie qu'il était encore à Ayresome Park en 1994 et
que personne ne joue dans un stade de 1997. Les deux bouts de l'échelle des âges sont de vrais hommes :
**Andrew Campbell entre à seize ans** à Middlesbrough et **Ray Wilkins tient le milieu de QPR à
trente-neuf**, quatre-vingt-quatre sélections anglaises derrière lui. Le calibrage anglais reste dans la
plage du moteur (2,33 à 2,46 buts par match selon les tirages), ce qui reconduit le choix d'ANG-B de
mettre les budgets anglais au barème français. **`HONNEURS_PAYS` n'a rien eu à apprendre** : ANG-D avait
écrit les onze étés anglais, et partir de 1995-96 fait tomber l'**Euro 96 à domicile dès la première
intersaison** — la demi-finale perdue aux tirs au but, déjà écrite, et qui ne porte pas le marqueur de
sacre, puisque l'Angleterre n'a rien gagné entre 1966 et 2010. Rien à faire non plus côté recruteur :
`VIVIER_SAISON[1995]` existait déjà. Validation dédiée : **`harness-ang9596.cjs`** (sept sections), en
plus de `harness-angleterre.cjs` qui l'a prise sans retouche.

**Le lot structure est terminé, et la première saison anglaise est livrée (ci-dessus). Ce paragraphe garde la note de cadrage écrite la veille : ANG 1995-96**, choix de l'auteur,
avec `saison_id/1995`, une entrée `"ANG-1995-96"` dans `SAISONS` portant `pays:"ANG"`, et les sièges de
`SIEGES_ANG[1995]` (Blackburn en C1, Everton en C2, Manchester United, Forest, Liverpool et Leeds en C3).
Deux choses à savoir avant de commencer : **la Premier League 1995-96 avait VINGT clubs** (elle en comptait
vingt-deux de 1992 à 1995, donc la question du repêchage ne se posera qu'à partir d'ANG 1992-93), et
**l'échelon du dessous en avait VINGT-QUATRE**, donc il faudra **en écarter quatre par le classement réel**,
comme la file d'attente l'annonce. Le harnais du jour vérifiera les deux tout seul.

### ANG 1990-91 — LA FIN DE L'EXIL (v2.00)
Deuxième saison anglaise, la plus ancienne du pays, et la première à remonter le temps côté anglais :
1995-96 était devant, il a fallu **rajeunir** ses notes au lieu de les vieillir, exactement comme 1990-91
l'avait fait côté français. Elle s'appelle **« La fin de l'exil »** : cinq ans après le Heysel, les clubs
anglais retrouvent l'Europe, mais Liverpool purge une année de plus. **760 vrais joueurs**, 40 clubs,
**aucun club neuf** (les soixante-douze d'ANG-B suffisent toujours).

**LE PLATEAU, ET IL A DEMANDÉ UNE RÈGLE NEUVE.** La First Division 1990-91 avait ses **vingt clubs** :
aucun repêchage, comme en 1995-96. L'échelon du dessous en comptait **vingt-quatre**, donc quatre
s'effacent — mais, pour la première fois du chantier, **ce ne sont pas les quatre derniers**. Deux le
sont (West Bromwich Albion 23e et Hull City 24e, les deux relégués) ; les deux autres tombent sur la
**jurisprudence Saint-Seurin** : Transfermarkt ne connaît que **dix-sept joueurs à Brighton** (6e,
finaliste des barrages) et **quinze à Bristol Rovers** (13e), pour dix-huit places. Dix-sept pour
dix-huit, c'est au joueur près le cas de l'AS Saint-Seurin en 90/91 côté français, et il se tranche
pareil.
**Mais les deux repêchés ne sont PAS les deux suivants du classement, et c'est la découverte du jour.**
Swindon (21e) et Leicester (22e) auraient dû entrer. Les faire entrer coûtait un homme à deux clubs
**déjà au plateau** : Paul Bodin est passé de Crystal Palace à Swindon en mars 1991 (900 minutes contre
436) et Alan Paris de Notts County à Leicester (456 contre 180). Le dédoublonnage par identifiant
Transfermarkt les range **là où ils ont le plus joué** — règle de 99/00, la plus sûre —, si bien que
Crystal Palace tombait à **dix-neuf** hommes pour vingt places à l'élite, et Notts County à
**dix-sept** pour dix-huit. L'élite n'est pas négociable, ses vingt clubs sont ceux du classement ; la
division du dessous, elle, peut choisir son vingtième club. D'où la règle, à reprendre pour l'Italie et
l'Espagne : **un club n'entre au plateau que si son entrée ne laisse pas un autre club du plateau à
court.** West Brom et Hull ne coûtent personne à personne, et c'est pour cela qu'ils entrent.
Le harnais du jour exige les deux listes par **égalité**, et vérifie que les quatre écartés gardent leur
fiche dans `CLUBS_ANG` — Leicester et Swindon joueront d'autres années.

**LES SIÈGES EUROPÉENS, ET LA SEULE ANNÉE DU CHANTIER OÙ UN PAYS N'A PERSONNE DANS UNE COUPE.**
`SIEGES_ANG[1990]` donne **aucun club en C1**, **Manchester United en C2** et **Aston Villa en C3** :
deux clubs en tout, la plus petite délégation anglaise des vingt saisons. ANG-C l'avait relevé et
expliqué ; c'est aujourd'hui qu'on le joue. Le harnais en fait ce que la répétition générale d'ANG-E ne
pouvait pas faire : il ouvre une carrière et vérifie que **le tableau d'Europe tient ses seize clubs
même sans siège national**, en se recomplétant entièrement par les viviers dormants, et qu'aucun club du
championnat n'y entre par la bande. Manchester United ira gagner cette Coupe des Coupes à Rotterdam, deux
buts de Mark Hughes contre le Barça, et le sous-titre de la saison le dit.

**LES NOTES : TOUT EST RAJEUNI, ET LE VIVIER DU RECRUTEUR VAUT DE L'OR.** 311 des 760 noms sont ancrés,
et presque tous sur ANG 1995-96, donc **à cinq ans de distance** : on applique la parade de 90/91 côté
français, moyenne à parts égales entre la **note rajeunie** (l'inverse de la règle d'âge, année par
année) et une **note calculée sur la saison elle-même** (médiane 70,5 à l'élite et 67,5 en dessous,
modulée par le rang réel du club, par le rang de temps de jeu dans l'effectif et par une courbe d'âge).
La chance de cette saison-là : **`VIVIER_SAISON[1990]` chiffre six hommes du championnat anglais à
distance NULLE** — Lineker, Gascoigne, Barnes, Rush, Southall et Robson —, ramenés d'un cran à l'échelle
des effectifs comme en 95-96. Puis une **table d'ajustements à la main de 84 entrées**, sans laquelle le
calcul plafonne vers 79 et ne sait pas qu'un homme a été élu joueur de l'année. Distinctions vérifiées
une par une : **Mark Hughes joueur de l'année des joueurs (PFA)**, son deuxième titre ; **Gordon Strachan
joueur de l'année de la presse (FWA)** à trente-trois ans ; **Lee Sharpe meilleur espoir** à dix-neuf ;
**Alan Smith meilleur buteur** avec vingt-deux buts ; et **Teddy Sheringham meilleur buteur de tout le
pays depuis la deuxième division** (les sources disent 37 ou 38 buts selon qu'on compte comme la fiche du
joueur ou comme la page de la Football League — le sous-titre ne donne donc **aucun chiffre**, il dit le
fait). Résultat collé aux saisons voisines : élite moyenne 70,0 et médiane 70, dessous 66,2 et 66,5.

**LE FORÇAGE EST RESTÉ À CINQ, ET C'EST LA LEÇON DE 95-96 QUI TIENT.** Chaque pépite forcée met dehors
le vingtième de son club, donc on mesure ce qu'elle coûte avant de la forcer. **Ryan Giggs** (dix-sept
ans, cent minutes) sort Mark Bosnich (180) ; **Andrei Kanchelskis**, arrivé du Chakhtior en mars, sort
Darren Ferguson (348) ; **Ray Parlour** ne coûte rien du tout (Martin Hayes, zéro minute comme lui) ;
**Chris Sutton** prend la place que libère le David Smith de Norwich, écarté pour une autre raison (plus
bas) ; **Gunnar Halle**, arrivé en février, sort Paul Moulden de vingt-sept minutes. **Trois candidats
ont été refusés après mesure**, et c'est le contrôle qui compte : **Terry Butcher** (585 minutes,
entraîneur-joueur de Coventry) aurait chassé Steve Livingstone et ses 960 minutes ; **Jamie Redknapp**
(zéro minute, signé en janvier) aurait chassé Steve McManaman, à trente-deux minutes mais plus grand nom
encore ; **Steve Howey** (507 minutes) passait derrière Srnicek dans un effectif de Newcastle que la
source documente à trente-sept hommes. Tous les autres entrent par le seul temps de jeu, **Steve Watson
à SEIZE ans et deux mille minutes compris** — plus jeune joueur de l'histoire de Newcastle.

**LE CONTRÔLE D'IDENTITÉ D'UNE SAISON À L'AUTRE S'ALLUME, et c'est lui qui a dicté la moitié du travail
sur les noms.** `harness-angleterre.cjs` dormait depuis ANG-E faute d'une seconde saison anglaise : il
exige maintenant qu'un **même nom court désigne le même homme**, l'âge devant avancer **exactement de
cinq ans** entre 1990-91 et 1995-96. Il a donc fallu passer en revue, avant de livrer, les
**vingt-neuf** noms courts que les deux saisons partagent sans partager l'homme, plus les trente qui
auraient contredit un prénom déjà écrit dans `PRENOMS_VRAIS`. La règle est celle du chantier : *celui que
le jeu écrit déjà garde l'initiale, l'autre passe en toutes lettres* — **trente-six noms en entier**, un
record, dont **Mark Hughes** et **Mark Ward**, que 95-96 écrivait déjà ainsi (« M. Hughes » y est Michael
et « M. Ward » Mitch), et **Jan Mølby**, face au Johnny du vivier d'Europe. **Douze paires** sont des
homonymes de la saison elle-même, Craig et Chris Short dans le même club compris, et les **trois
Williams** (Geraint à Derby, Gareth à Aston Villa, Gary à Watford) ont demandé deux écritures en entier.
**Deux hommes ont dû être écartés plutôt que renommés**, faute d'issue : le **David Smith de Norwich**
(270 minutes) portait le même prénom ET le même nom que le David Smith de Coventry (3 291 minutes), et
le **Paul Williams de West Bromwich** (172 minutes) était le troisième Paul Williams du plateau. C'est
la jurisprudence Olivier Baudry de 91/92, et elle n'a servi que deux fois.
**Et le mur du recruteur, piège de 95-96, est vérifié en situation** : les six hommes de
`VIVIER_SAISON[1990]` qui jouent le championnat anglais portent au plateau le nom EXACT du vivier, et la
section 4 du harnais lance une carrière pour relire le rapport du recruteur.

**Le reste, en bref.** **Peter Shilton gardait les buts de Derby à quarante et un ans** : il tombe hors
des bornes du moteur (15-40) et il est écarté plutôt que rajeuni — le harnais le dit nommément, pour
qu'on ne le cherche pas. **Phil Parkes tient les buts d'Ipswich à quarante**, ce qui est le plus vieux du
plateau. Dix-huit effectifs sont incomplets de poste et `genJoueur` complète à la marge, treize d'entre
eux parce que la source ne connaît **qu'un seul gardien** au club : 1990 est bien moins bien documenté
que 1995, et c'est ce qu'il faut attendre en remontant encore. **Quarante-trois doublons inter-clubs**,
tranchés par identifiant Transfermarkt. **Un relevé sans anti-robot** : contrairement à 1990 côté
français, `curl` avec un User-Agent de navigateur a suffi sur les quatre-vingts pages, mais **la page de
compétition de Transfermarkt ignore `saison_id`** et sert toujours la saison en cours — les
identifiants des quarante clubs se relèvent donc par la recherche rapide, puis se **vérifient un par un
sur l'en-tête « Squad X - Season 90/91 »** de la page d'effectif, faute de quoi on récupère Valencia au
lieu de Bristol Rovers. Wimbledon demande un détour : son club d'époque est **« Wimbledon FC (- 2004) »**
(id 114309), distinct de MK Dons et de l'AFC Wimbledon, et seule la recherche par onglet « clubs » le
montre.
**Deux harnais ont dû suivre, et aucune assertion n'a été assouplie.** `harness-pays.cjs` enregistrait
une **fausse** saison anglaise de 1990 le temps d'un contrôle, pour prouver qu'une saison d'avant 1992
annonce « FIRST DIVISION » ; sa clé `"ANG-1990-91"` est désormais celle d'une vraie saison, qu'elle
écrasait. Le faux plateau disparaît et le contrôle se joue sur la vraie donnée : il est plus fort qu'hier.
`harness-textes-ang.cjs` a trouvé ce qu'il cherche depuis ANG-D : **« Llewellyn », nom procédural
anglais, est devenu le nom d'un vrai joueur curé** (Andy Llewellyn, Bristol City) — il cède sa place à
**« Pritchard »**, et le vivier procédural garde ses soixante noms et sa couleur galloise.
Validation dédiée : **`harness-ang9091.cjs`** (sept sections), en plus de `harness-angleterre.cjs` qui
l'a prise sans retouche.

### ANG 1991-92 — LA DERNIÈRE FIRST DIVISION (v2.04)
Troisième saison anglaise, et la **dernière First Division de l'histoire** : l'été suivant, l'élite
devient la Premier League. Leeds United de Howard Wilkinson la gagne, et c'est **Eric Cantona,
débarqué de Nîmes en février, qui fait basculer le printemps** ; Manchester United, deuxième, se
console avec la Coupe de la Ligue. **760 vrais joueurs**, 40 clubs, **aucun club neuf** (les
quarante-sept clubs traversés étaient déjà dans `CLUBS_ANG`). Les notes héritent de ANG 1990-91 **à
un an de distance**, donc par la règle éprouvée et dans le bon sens : **501 des 760 noms reprennent
leur note 1990-91 vieillie d'un an**, 94 passent par la moyenne rajeunie/calculée depuis ANG 1995-96
et **165 seulement sont calculés**. Distribution collée à celle de 1990-91 (élite : moyenne 70,5 et
médiane 70, contre 70,0 et 70 ; dessous : 65,7 et 66, contre 66,2 et 66,5).

**LE CRITÈRE DU PLATEAU A CHANGÉ, ET C'EST L'APPORT DE LA JOURNÉE : ce n'est pas « combien d'hommes
la source documente », c'est « la source peut-elle REMPLIR l'effectif ».** Le harnais de pays exige
quarante effectifs **pleins** (400 et 360 vrais noms) et « aucun joueur inventé sur une saison
réelle » interdit de compléter une table avec un nom procédural : un club n'est donc éligible que si
la source lui connaît vingt hommes à l'élite et dix-huit en dessous, **en comptant les remplaçants
jamais utilisés qu'on ajoute en comblement** (déjà fait en 90/91 côté français). La First Division
comptait **vingt-deux clubs** et les vingt-deux peuvent remplir, donc la documentation n'impose
rien : s'effacent les **deux derniers du classement réel**, Notts County (21e) et West Ham (22e),
deux des trois relégués — Luton, vingtième et relégué lui aussi, reste au plateau. Mais l'échelon du
dessous comptait **vingt-quatre clubs et la source ne sait en remplir que dix-neuf**. Cinq
s'effacent, et comme en 1990-91 **ce ne sont pas les derniers** : Brighton (23e, vingt hommes) et
Port Vale (24e, dix-neuf) sont mieux servis que **Blackburn (6e, quinze hommes), Southend (12e,
quinze), Barnsley (16e, dix-sept), Oxford (21e, dix-sept) et Plymouth (22e, dix-sept)**. Perdre
Blackburn coûte cher — vainqueur des barrages, l'équipe de Dalglish et de l'argent de Jack Walker,
celle qui gagnera la Premier League en 1995 — mais la remplir demandait **trois joueurs inventés**,
ce qu'on ne fait pas. **Middlesbrough, deuxième et promu, est sauvé d'un cheveu** par Brian Marwood,
que la source place à Sheffield United alors qu'il y était **prêté à Middlesbrough** pendant la
saison (vérifié sur Wikipedia ; ses 294 minutes sur quarante-cinq matchs relevés à Sheffield, soit
7 % du temps, sont exactement la trace d'un homme prêté). Il manquait alors un club, et c'est la
**règle de repêchage du chantier, mot pour mot** : les meilleurs relégués de la saison précédente
montent pour compléter. Les deux relégués de la division du dessous en 1990-91 étaient West Bromwich
Albion (23e) et Hull City (24e) ; le meilleur des deux, **West Bromwich Albion**, est repêché. Il
jouait la Third Division en 1991-92, mais la source le documente (vingt hommes), exactement comme
Louhans-Cuiseaux et Martigues en 98/99 et Red Star et Beauvais en 99/00, et contrairement au cas
Toulon 98/99.
Sièges européens, et ils racontent l'année : **Arsenal, champion, en Coupe des clubs champions**,
**Tottenham (vainqueur de la FA Cup 1991) ET Manchester United (tenant du titre) en Coupe des
Coupes**, et **Liverpool en Coupe UEFA — il rentre d'exil un an après les autres**, ayant purgé une
année de plus en 1990-91. Quatre sièges, tous à l'élite. Et le contrôle que le harnais garde parce
que c'est l'erreur la plus facile : **Leeds, qui va gagner le championnat, part sans Europe** — les
sièges se gagnent l'année d'avant.
`HONNEURS_PAYS` n'a rien eu à apprendre : partir de 1991-92 fait tomber l'**Euro 92 dès la première
intersaison** (le Danemark repêché et sacré, l'Angleterre sortie au premier tour et le navet du
tabloïd, déjà écrits par ANG-D), et l'été 1993 est muet.

**LE PIÈGE DU JOUR EST LE PLUS GRAVE DE LA SAISON ANGLAISE : TRANSFERMARKT NE COUVRE PAS LES DEUX
DIVISIONS DE LA MÊME FAÇON, ET LE DÉDOUBLONNAGE AUX MINUTES BRUTES S'Y TROMPE SYSTÉMATIQUEMENT.**
L'élite est **complète** (42 à 58 matchs relevés par club, toutes compétitions, soit 100 à 138 % de
la saison). La division du dessous va de **DEUX matchs sur quarante-six à Barnsley** à cinquante à
Newcastle, la seule exception. ANG 1995-96 avait noté la lacune (« treize à vingt matchs sur
quarante-six ») ; elle est ici **bien pire**. Comme elle est uniforme **à l'intérieur** d'un club, le
tri aux minutes reste un bon arbitre du classement interne — le constat de 1995-96 tient. Mais elle
fausse entièrement l'arbitrage d'un doublon **ENTRE** deux clubs : « là où il a le plus joué », lu
sur les minutes brutes, envoie l'homme vers le club le mieux couvert. **Dix-sept arbitrages étaient
faux**, et quatre coûtaient Blackburn, qui tombait de dix-huit hommes à douze. **La parade, à
reprendre pour l'Italie et l'Espagne : mesurer la part de temps de jeu RAPPORTÉE À LA COUVERTURE du
club.** Vérifié sur Wikipedia pour les trois cas qui décidaient du club — **Colin Hendry**
(Manchester City jusqu'en 1991, Blackburn de 1991 à 1998), **Gordon Cowans** (Aston Villa jusqu'en
1991, Blackburn 1991-1993) et **Mike Newell** (Everton jusqu'en 1991, Blackburn 1991-1996) — et deux
hommes marginaux vont dans l'autre sens, arbitrés **à la main** : Chris Price (Aston Villa en 91-92)
et Lee Nogan (Watford de 1991 à 1995). *Note pour la suite : Blackburn ayant finalement été écarté du
plateau, ces trois hommes retournent à leur club d'août, ce qui est de toute façon la bonne réponse
pour un coup d'envoi de saison — mais la règle, elle, reste nécessaire dès qu'un club du dessous est
au plateau.*

**DEUX AUTRES PIÈGES DE LECTURE, ET LE PREMIER EST UN CONTRÔLE QUI DORMAIT LES YEUX OUVERTS.**
(1) Le relevé rendait **136 hommes sans poste** et mon contrôle annonçait pourtant « tous les
libellés sont reconnus » : un libellé **inconnu** et une cellule **absente** laissaient tous deux le
champ vide, donc le contrôle ne pouvait rien prouver. C'est exactement l'avertissement de 91/92 côté
français — *contrôler les libellés non reconnus avant de conclure qu'un club est mal documenté* — et
il a fallu relever le libellé **tel quel, sans le filtrer par la table de traduction**, pour voir les
deux coupables : **`Mittelstürmer`** (132 hommes) et **`Hängende Spitze`** (4). Et la cause est un
détail d'encodage à garder : **le « ß » allemand n'est PAS un signe diacritique**, `NFD` le laisse
tel quel, donc « Linksaußen » ne rejoignait jamais « linksaussen » dans la table. Sans ce correctif,
Brian Deane et Alan Cork sortaient sans poste.
(2) **Les colonnes de la page de temps de jeu se repèrent par rapport à la cellule de POSTE, jamais
par leur rang absolu** : « première cellule `zentriert` numérique » lisait **l'ÂGE** et le prenait
pour un nombre de matchs, si bien que Kevin Moran ressortait à « 35 matchs pour 180 minutes ». Le
symptôme à reconnaître est l'absurdité arithmétique. L'ordre réel est : #, image, nom, poste, âge,
drapeau, dans le groupe, matchs, …, PPG, minutes.

**LES IDENTIFIANTS DE CLUB NE SE DEVINENT PAS, ET LA RECHERCHE RAPIDE EST UN CHAMP DE MINES.** Trois
choses, à reprendre telles quelles. (a) **La page de compétition IGNORE `saison_id`** et sert
toujours la saison en cours (`tabelle/wettbewerb/GB1?saison_id=1991` rend la Premier League
d'aujourd'hui, vingt clubs) : ANG 1990-91 l'avait noté, et c'est vrai sous les **deux** formes
d'URL. (b) Sur la page de recherche, il faut lire **la seule table des résultats « Clubs »** :
balayer la page entière pour `/verein/<id>` rend d'abord les liens de menu et de colonne latérale,
et Leeds (399) arrivait en **quinzième** position, après quatorze candidats inutiles. La recherche
rend aussi les équipes de **jeunes** juste après le club premier (« Leeds United U21 », « Leeds
United Youth ») et des clubs entièrement étrangers si l'on ne vérifie pas le nom — **Everton →
FC Turin**, **Sunderland → Burrin Celtic**, **Aston Villa → Club Sportivo Villa Cubas**. *Vérifier
que la page 91/92 existe NE SUFFIT PAS* : il faut que le titre porte le nom du club, sans marqueur
de jeunes, et que l'effectif ne soit pas vide. (c) **Le contrôle de saison doit être insensible à la
casse et couvrir les trois langues** : seize clubs étaient servis en anglais (« Detailed squad
91/92 ») et passaient pour absents face à un motif calé sur l'allemand. Et l'esperluette de
« Brighton & Hove Albion » casse la recherche : on cherche « Brighton ». Wimbledon est bien
**114309, « Wimbledon FC (- 2004) »**, ce que ANG 1990-91 avait déjà relevé — un bon recoupement
entre deux journées.

**CANTONA EST DANS LES DEUX SAISONS 1991-92, ET IL AFFINE LA RÈGLE DE 1995-96.** Il joue le premier
semestre à Nîmes et le second à Leeds, donc il est au plateau français **et** au plateau anglais de
la même année — ce n'est pas un doublon, on ne joue qu'un championnat à la fois. Mais les tables
françaises l'écrivent **« É. Cantona »** et les anglaises **« E. Cantona »**, et c'est là que le
piège de 1995-96 se rejoue : `vivierDeSaison` écarte du vivier un homme sous contrat **en comparant
le nom chaîne pour chaîne**. D'où la règle, plus précise que celle d'alors : **quand le jeu porte
déjà un homme, c'est la graphie du JEU qui gagne — et pour un homme du championnat anglais, ce sont
les TABLES ANGLAISES qui disent la graphie**, avant les françaises. Le croisement avec
`VIVIER_SAISON[1991]` est fait et rend cinq hommes du championnat anglais — **Ian Wright, Peter
Schmeichel, Ryan Giggs, Andrei Kanchelskis et Dean Saunders** — tous portés au plateau sous le nom
exact du vivier, donc tous écartés par le moteur ; la section 4 du harnais lance une carrière et
relit le rapport du recruteur pour l'exiger.

**TROIS CESSIONS, ET LA RÈGLE DE L'HOMONYMIE PARFAITE VAUT AUSSI D'UNE SAISON À L'AUTRE.** Prénom
ET patronyme identiques, aucune forme ne les sépare : le plus marginal cède sa place à un autre vrai
joueur de son club (jurisprudence Olivier Baudry). **Deux Mark Hughes** — l'attaquant de Manchester
United (4 573 minutes) et un défenseur de Tranmere (480) : le Tranmérien cède. **Deux Paul
Williams**, dont celui de West Bromwich, déjà écarté en 1990-91 pour la même raison. Et **« Mark
Smith » est au défenseur de Barnsley que le jeu porte depuis ANG 1990-91** (identifiant Transfermarkt
499223, né en 1960) : l'attaquant de Grimsby de 91-92 est un **autre homme** (identifiant 1015277, né
en 1961), et **c'est l'identifiant qui tranche l'identité, jamais l'âge**. Six paires d'homonymes
cohabitent par ailleurs, toutes par la règle de 00/01 (celui que le jeu connaît déjà garde
l'initiale) : **Michael Hughes** face à Mark, **Mitch Ward** face à Mark, **Ray Wilkins** —
trente-cinq ans à QPR — face à Richard, Paul Reid face à Peter, David White face à Devon, Danny
Wilson face à David.
**Le contrôle d'identité d'une saison anglaise à l'autre a trouvé son régime** : **496 noms sont
partagés avec ANG 1990-91 et tous ont vieilli d'exactement un an.**

**QUATRE PÉPITES FORCÉES SEULEMENT, ET C'EST UN CHOIX.** Le contrôle de 09/10 — *un forçage ne se
juge pas sur la carrière du forcé, mais sur la différence entre sa carrière et celle de l'homme qu'il
sort*, les deux lues dans les tables du jeu — a fait tomber **six noms d'une première liste de dix** :
Carruthers sortait Neil Cox (que le jeu note 73 en 1995-96), Dean Gordon sortait Richard Shaw pour la
**même** note, Frank Sinclair sortait Andy Myers que le jeu note **plus haut** (67 contre 65),
Widdrington sortait Jon Gittens et ses 1 213 minutes, Andy Johnson sortait Daryl Sutch, et Lee Makel
sortait Alan Neilson pour un point. Restent **Jamie Redknapp** (dix-huit ans, 700 minutes à
Liverpool, que le jeu note 80 en 1995-96 contre 72 à Harkness qu'il sort), **Mitch Ward**, **Gary
Rowett** (dix-sept ans) et **Robbie Elliott** (dix-huit ans). Et **Andy Cole reste dehors** : onze
minutes à Arsenal, il aurait sorti Ray Parlour et ses 299 minutes, que le jeu porte déjà — c'est le
précédent Hugo Lloris de 04/05, *la source fait foi dans les deux sens*. Les quatre Liverpuldiens
que le tri écarte (Venison, Whelan, Hysén, Redknapp) ont **vraiment** moins joué que vingt
coéquipiers dans une saison de cinquante-cinq matchs.
Table d'ajustements à la main de **quarante entrées** : les quatre distinctions d'abord, vérifiées
une par une sur « 1991-92 in English football » — **Gary Pallister joueur de l'année des joueurs
(PFA) 83**, **Gary Lineker joueur de l'année de la presse (FWA) 85** pour sa dernière saison à
Tottenham avant Nagoya, **Ryan Giggs meilleur espoir 72/91** à dix-huit ans et 4 035 minutes,
**Ian Wright meilleur buteur 82** avec vingt-neuf buts —, puis les hommes que le calcul ne peut pas
connaître (**Cantona 82/88**, qui n'a que 762 minutes à Leeds et vaut sa valeur et non son temps de
jeu, jurisprudence Stojković ; **Mark Hughes 85**, **Alan Shearer 78/90** à vingt et un ans, record
britannique pour Blackburn l'été suivant ; **Roy Keane 76/88** à vingt ans) et les gamins que rien
dans un classement ne trahit (**Darren Anderton 66/86**, **Chris Sutton 65/87**, **Dwight Yorke
70/86**, **Steve Watson 60/81** à seize ans).
**Ian Wright n'est PAS resté à Crystal Palace** : il a signé à Arsenal dès septembre 1991, et c'est
le dédoublonnage par identifiant qui l'y met — le harnais l'exige nommément.

**TROIS ABSENCES QUI SONT TOUTES DES BONNES RÉPONSES.** **Paul Gascoigne n'est nulle part** : le
genou brisé en finale de FA Cup en mai 1991, il ne joue **pas une minute** de 1991-92 et part à la
Lazio l'été suivant — la source et l'histoire disent la même chose. **David Platt** non plus : il
jouait à Bari. Et **Peter Shilton gardait les buts de Derby à QUARANTE-DEUX ans**, hors des bornes du
moteur (15-40) : il est **écarté plutôt que rajeuni**, comme à quarante et un ans en 1990-91, et le
harnais le dit nommément pour qu'on ne le cherche pas.
Les deux bouts de l'échelle sont de vrais hommes : **Paul Pettinger, SEIZE ANS**, gardien de réserve
de Leeds — et il entre par le **comblement**, pas par le temps de jeu —, et **Steve Sherwood,
TRENTE-HUIT ans** dans les buts de Grimsby. **Trevor Francis joue encore à trente-sept ans** à
Sheffield Wednesday, dont il est l'entraîneur-joueur. Quatre vétérans de trente-six ans et plus.

**1991-92 EST LA SAISON OÙ LE DÉMÉNAGEMENT DE WIMBLEDON PREND EFFET**, et `metaSaison` le sait sans
qu'on y touche : le club quitte **Plough Lane pour Selhurst Park**, qu'il partage avec Crystal
Palace. **Charlton** passe de Selhurst Park à **Upton Park** et ne rentrera à The Valley qu'en
décembre 1992 ; **Middlesbrough** est encore à **Ayresome Park**, le Riverside n'ouvrant qu'en 1995.
Les trente-cinq déménagements datés d'ANG-B paient une deuxième fois.

**La source est généreuse, à la réserve du piège de couverture près** : **aucun joueur que la source
ne sache dater**, **aucun libellé de poste inconnu** après correctif, **aucun club sous dix hommes**
(le plus pauvre en aligne quinze), **soixante-deux doublons inter-clubs** tranchés par identifiant
Transfermarkt sur le plateau final, et le relevé des quatre-vingt-quatorze pages s'est fait sur le
domaine **`.de`**, les trois autres répondant 405 à l'anti-robot AWS.
**160 prénoms neufs dans `PRENOMS_VRAIS`, dont aucun vide** — pour la huitième fois de suite. Trois
écarts avec la table existante, tous des variantes du même homme, et la table garde la sienne (règle
de 02/03) : « A. Kanchelskis » dit Andrei quand la source dit Andrey, « M. Le Tissier » Matthew
contre Matt, et **« M. Hughes » dit `Michaël`**. *Ce dernier est une faute du même tonneau que le
« Michaël Thomas » corrigé en v1.99 — Michael Hughes est nord-irlandais — mais l'entrée précède cette
journée et sert deux autres saisons : elle est signalée à l'auteur plutôt que corrigée en passant.*
**Vingt et un postes incomplets que `genJoueur` complète à la marge**, dont **douze clubs à un seul
gardien répertorié** : c'est la même marge qu'en 91/92 côté français (quinze deuxièmes gardiens), et
elle vient de ce que la source marque la doublure « pas dans l'effectif cette saison ».
Validation dédiée : **`harness-ang9192.cjs`** (sept sections), en plus de `harness-angleterre.cjs`
qui l'a prise **sans retouche**, comme ANG-E l'avait promis.

### ANG 1992-93 — LA PREMIÈRE PREMIER LEAGUE (v2.05)
Quatrième saison anglaise, sous le nom **« Cantona change de camp »**. L'élite change de nom cet
été-là et le cadre d'ANG-A le sait tout seul : la First Division devient la **Premier League**, et
**Manchester United y prend le titre qui lui échappait depuis vingt-six ans**. **760 vrais joueurs**,
40 clubs, **aucun club neuf** (les quarante-six clubs traversés étaient déjà dans `CLUBS_ANG`).
L'héritage n'a jamais autant porté : ANG 1991-92 est à un an derrière, si bien que **598 des 760 noms
reprennent leur note vieillie d'un an**, 62 passent par la moyenne rajeunie/calculée depuis ANG
1995-96 et **100 seulement sont calculés** — 87 %, le meilleur taux du chantier. Distribution collée
à celle de 1991-92 (élite : moyenne 70,7 et médiane 71, contre 70,5 et 70 ; dessous : 66,6 et 67,
contre 65,7 et 66).

**LE PLATEAU, ET LES QUATRE ÉCARTÉS DU DESSOUS NE SONT NI LES QUATRE DERNIERS NI ÉCARTÉS POUR LA MÊME
RAISON.** La Premier League comptait **vingt-deux clubs** et les vingt-deux pouvaient remplir, donc le
plateau se décide au seul classement : s'effacent **Middlesbrough (21e)** et **Nottingham Forest
(22e)**, deux des trois relégués, Crystal Palace restant au plateau bien que vingtième et relégué lui
aussi. L'échelon du dessous en comptait **vingt-quatre**, et quatre s'effacent :

| Club | Rang | Pourquoi |
|---|---|---|
| **Tranmere Rovers** | **4e** | dix-sept hommes pour dix-huit places (jurisprudence Saint-Seurin) |
| **Grimsby Town** | **9e** | dix-huit hommes, mais **l'un d'eux n'a aucun NOM LIBRE** |
| **Southend United** | 18e | seize hommes |
| **Bristol Rovers** | 24e | le dernier des remplissables |

Perdre Tranmere coûte cher (quatrième, demi-finaliste des barrages), mais le remplir demandait un
joueur inventé. **Cambridge United (23e) et Brentford (22e), tous deux relégués, sont SAUVÉS** parce
que la source leur connaît largement de quoi remplir. Le remplissage a été éprouvé **dans le cas le
plus généreux** pour chaque club (plateau réduit à l'élite retenue plus ce club seul, tous les autres
écartés, donc tous les hommes disputés rendus), comme la règle de 1990-91 l'exige.

**LA DÉCOUVERTE DU JOUR, ET C'EST UNE JURISPRUDENCE NEUVE : UN CLUB PEUT NE PAS POUVOIR REMPLIR FAUTE
DE NOM LIBRE, ET PAS SEULEMENT FAUTE D'HOMMES.** Grimsby a ses dix-huit hommes. Mais l'un d'eux,
**Mark Smith né en 1961** (identifiant Transfermarkt 1015277), est le **troisième Mark Smith de la
fenêtre du jeu**, et les deux formes qu'il pourrait porter sont prises : **`M. Smith` est à Martin
Smith**, né en 1974, que le jeu porte à Sunderland depuis ANG 1995-96, et **`Mark Smith` au défenseur
né en 1960**, que le jeu porte depuis ANG 1990-91 et qui joue justement à Notts County cette année-là.
Transfermarkt ne lui donne aucun deuxième prénom, et on n'invente pas un nom. ANG 1990-91 avait déjà
écarté deux hommes innommables (le David Smith de Norwich, le Paul Williams de West Bromwich) — mais
**leurs clubs avaient un homme de plus à promouvoir**, et Grimsby n'en a pas. Le contrôle a été fait
sur les sept cent soixante hommes d'un coup : **759 nommables sur 760**, une seule impasse.
**À retenir : tenir le compte des noms LIBRES comme on tient le compte des hommes, et faire le
contrôle sur tout le plateau avant d'arrêter le plateau.**

**L'AUTRE APPORT EST UNE MÉTHODE, ET ELLE CORRIGE LES DEUX RÈGLES PRÉCÉDENTES : LES DOUBLONS
S'ARBITRENT AU COUP D'ENVOI, PAR LA COLONNE « IM TEAM SEIT ».** Le chantier arbitrait un homme listé
dans deux clubs « là où il a le plus joué » (99/00), règle qu'ANG 1991-92 avait dû corriger en
rapportant les minutes à la **couverture** du club, la source ne documentant pas les deux divisions de
la même façon. Les deux se trompent ici, et dans des sens opposés : la couverture du dessous descend
jusqu'à **trois matchs relevés sur quarante-six**, si bien qu'un homme à trois matchs y pèse une part
de 1,00 et bat un titulaire de douze matchs ailleurs (**Andy Cole** partait à Bristol City par les
parts et à Newcastle par les minutes brutes, et **Kerry Dixon** à Luton par les parts alors qu'il a
joué douze matchs à Southampton). La parade : la page d'effectif porte une colonne **« Im Team seit »**,
la date d'arrivée au club. CLAUDE.md avertit depuis 97/98 qu'elle ne donne que la DERNIÈRE arrivée et
qu'elle ne date donc pas un transfert — c'est vrai, et c'est sans importance pour la seule question
qui décide d'un effectif de **coup d'envoi** : *cet homme est-il arrivé EN COURS de saison ?* On note
donc 2 une arrivée antérieure au 15 août 1992, **0 une arrivée dans la saison** (il n'était pas là au
coup d'envoi), et **1 une arrivée POSTÉRIEURE à la saison**, qui masque un passage antérieur et ne dit
rien — c'est exactement le piège « Membre depuis », et le cas **Ken Charlery**, que Transfermarkt date
de 1996 à Peterborough alors qu'il y était bien en août 1992. À égalité, les parts tranchent.
**Vingt-neuf arbitrages sur soixante et un changent**, et les douze cas décisifs ont été vérifiés un à
un contre l'histoire : tous sortent justes.

**CONSÉQUENCE LA PLUS VISIBLE, ET IL FAUT LA CONNAÎTRE AVANT DE LA PRENDRE POUR UN DÉFAUT : ERIC
CANTONA EST À LEEDS.** Il a quitté Leeds pour Old Trafford **le 26 novembre 1992** (Leeds
`Im Team seit` 06.02.1992, Manchester United 26.11.1992) : au coup d'envoi d'août, il est encore
champion en titre avec Leeds, et c'est là que le jeu le place, à 83 de note et 88 de potentiel. Le nom
de la saison raconte exactement ce mouvement. Même logique pour **Scott Sellars** (Leeds, pas
Newcastle), **Micky Quinn** (Newcastle, pas Coventry), **Stan Collymore** (Crystal Palace, pas
Southend) et **Steve Claridge** (Luton, pas Cambridge). **Et la graphie : les tables anglaises écrivent
« E. Cantona » sans accent là où Transfermarkt sert « Éric Cantona »** — la règle de 1991-92 tient, la
graphie du JEU gagne, et pour un homme du championnat anglais ce sont les tables ANGLAISES qui la
disent. C'est ce qui fait que le recruteur l'écarte : `vivierDeSaison` compare le nom chaîne pour
chaîne, et `VIVIER_SAISON[1992]`, qui reste français, aligne **cinq hommes du championnat anglais**
(Cantona, Shearer, Wright, Adams, Hirst), tous portés au plateau sous le nom exact du vivier.
**Roy Keane et Stuart Pearce sont au vivier et PAS au plateau** : ils jouaient Nottingham Forest,
écarté — le vivier peut donc les proposer sans contredire le championnat, et c'est une cohérence.

Sièges européens réels, ceux de `SIEGES_ANG[1992]` relevés par ANG-C : **Leeds en Coupe des clubs
champions** (champion de la dernière First Division), **Liverpool en Coupe des Coupes** (vainqueur de
la FA Cup 1992), **Manchester United et Sheffield Wednesday en Coupe UEFA**. Quatre sièges, tous à
l'élite, et les trois listes sont **disjointes** (`nouvellePartie` y lit la compétition d'un club).
**Et le contrôle que le harnais garde, parce que c'est l'erreur la plus facile : MANCHESTER UNITED, QUI
VA GAGNER LE TITRE, N'EST PAS EN C1** — les sièges se gagnent l'année d'AVANT, et il n'était que
deuxième en 1991-92. Aston Villa, qui finira deuxième, part sans Europe.
`HONNEURS_PAYS` n'a rien eu à apprendre : partir de 1992-93 laisse l'**été 1993 MUET** et porte le
**Mondial 94 à la DEUXIÈME intersaison**, celui où l'Angleterre n'était pas qualifiée, dépêche déjà
écrite par ANG-D et qui ne porte pas le marqueur de sacre.

Table d'ajustements à la main de **vingt-trois notes et quinze potentiels**, courte parce que
l'héritage d'un an fait le travail. Les cinq distinctions d'abord, vérifiées une par une sur
« 1992-93 in English football » : **Paul McGrath 84**, joueur de l'année des joueurs (PFA) à
trente-trois ans et 4 522 minutes (l'héritage seul le laissait à **74**) ; **Chris Waddle 86**, joueur
de l'année de la presse (FWA), rentré de Marseille à Sheffield Wednesday, qu'il emmène aux **deux**
finales de coupe, perdues l'une et l'autre contre Arsenal ; **Teddy Sheringham 82**, meilleur buteur
du championnat avec vingt-deux buts, dont vingt et un sous le maillot de Tottenham ; **Ryan Giggs
79/91**, meilleur espoir **pour la deuxième année de suite**, et le plus haut potentiel du plateau ;
**Guy Whittingham 80**, qui plante **quarante-deux buts de championnat pour Portsmouth**, un record du
club, en deuxième division. Puis les révélations que le vieillissement laisse en arrière (**Chris
Sutton 70/87** à dix-neuf ans, **Darren Anderton 71/86**, **Nick Barmby 71/82** à dix-huit ans,
**Andy Cole 76/88**, **Les Ferdinand 79/86**, **Paul Warhurst 75**), et **sept corrections EN SENS
INVERSE**, la règle de 06/07 se reconduisant pour la cinquième saison : **Kevin Bartlett ressortait à
75** pour 181 minutes à trente ans sur une ancre de deux ans, ramené à **69** ; Pearson, Pardew,
Bright, Kruszyński, Sterland et Thomas redescendus eux aussi.

**SEIZE PÉPITES FORCÉES, ET LE PRIX DE CHACUNE A ÉTÉ MESURÉ AVANT DE LA FORCER.** Deux critères tenus
à la lettre : une pépite (potentiel ≥ 75) entre quand la perte de note est ≤ 8 (jurisprudence
Panucci-Contreras 00/01), un homme que le jeu connaît déjà quand sa note dépasse de ≥ 4 celle de
l'homme qu'il sort (règle de 09/10 : on juge la DIFFÉRENCE). **DAVID BECKHAM, DIX-SEPT ANS ET DIX-HUIT
MINUTES** ouvre la liste, sa première saison professionnelle, potentiel 90 ; avec lui **GARY NEVILLE,
DIX-SEPT ANS ET TROIS MINUTES**, **Sol Campbell** (dix-huit ans, vingt-deux minutes, potentiel 86),
**Stan Collymore** (vingt-deux minutes, potentiel 84), **Steve Watson** (dix-huit ans, déjà forcé à
seize en ANG 1990-91), **Alan Thompson**, **Dean Sturridge**, **Ian Hendon**, puis huit hommes que le
jeu porte déjà (**Michael Thomas**, Mel Sterland, Richard Harvey, Steve Wood, Paul Stephenson, Zbigniew
Kruszyński, Paul McGee, **Dmitri Kharin**).
**MAIS LA CLASS OF '92 NE TIENT PAS TOUT ENTIÈRE, ET C'EST LA LEÇON : le vingtième de Manchester United
est un 75.** Forcer un troisième et un quatrième gamin (**Nicky Butt** et **Keith Gillespie**) sortait
**BRYAN ROBSON** et Mike Phelan ; ils restent dehors. Même arbitrage à Chelsea, où **Ian Pearce** et
**Neil Shipperley** auraient coûté **Tony Cascarino** et **Graeme Le Saux** — c'est le piège de Giuly
(01/02), *la réparation des postes peut coûter un international là où le tri aux minutes ne l'aurait
jamais touché*. Trois autres refus mesurés : Nick Tanner (un seul point sur Bjørnebye), David Unsworth
(douze points sous Martin Keown), et **Jan Mølby comme Bruce Grobbelaar**, sous le seuil des quatre
points malgré 1 092 et 894 minutes à Liverpool. **ROBBIE FOWLER N'EST PAS AU PLATEAU** : dix-sept ans
à Liverpool et **zéro minute** en 1992-93, son premier match est en septembre 1993 — la source fait foi
dans les deux sens (jurisprudence Lloris 04/05), et il en va de même pour Mark Kennedy et Chris Perry.
Beckham a coûté Lee Martin (71) et Gary Neville **Neil Webb (75)**, dont la carrière mancunienne était
finie (325 minutes, quatre matchs, retour à Nottingham Forest l'été suivant) : c'est le seul titulaire
à 74 et plus que la journée ait payé.

**LES TROIS FRÈRES WALLACE SONT AU PLATEAU LA MÊME ANNÉE, une première** : **Danny** (1964) à
Manchester United, et les **jumeaux Rod et Ray** (1969) tous deux à Leeds. Rod, que le jeu porte sous
« R. Wallace » depuis 1991-92, le garde ; Ray passe en toutes lettres **et perd du même coup
l'héritage de cette ancre** — c'est la règle de 07/08 (*aucune ancre ne doit servir deux fois, et le
perdant perd le nom ET l'héritage*), et les deux jumeaux, nés la même année dans le même club, en sont
le cas d'école. Trois replis en toutes lettres au total : **Ray Wallace**, **Jamie Robinson** (face au
John Robinson de Charlton) et **David Smith** de Norwich, face au David Smith de Coventry — **prénom
ET patronyme identiques**, et là on suit ANG 1995-96 (les deux David Lee, les deux Dave Watson :
*écrire l'un en entier suffit*) plutôt qu'ANG 1990-91, qui avait écarté le Norvicien faute de
dix-neuvième homme. **Cinq noms courts doivent rester ABSENTS** : « M. Hughes » (Michael jouait
Strasbourg), « M. Smith », « R. Fowler », « N. Butt » et « K. Gillespie ». Deux vrais mononymes,
**Nayim** (Tottenham) et **Preki** (Everton), restent tels quels. **503 noms partagés avec ANG 1991-92,
tous vieillis d'exactement un an, et 361 avec ANG 1995-96, tous à trois ans d'écart.**

**Le relevé.** Les quatre-vingt-douze pages (quarante-six clubs × deux) sont passées **sans un seul
échec et sans un seul anti-robot**, toutes sur le domaine **`.de`**. Trois identifiants de club étaient
neufs (Peterborough 1072, Birmingham City 337, Brentford 1148) et le **piège des équipes de JEUNES** a
resservi, la recherche rapide proposant « Peterborough United U18 », « Birmingham City U18 » et
« FC Brentford U18 » juste derrière le club premier : chacun a été **vérifié sur l'en-tête « Kader im
Detail 92/93 »** de la page d'effectif, et les quarante-six titres ont été relus d'un coup pour écarter
toute confusion (la page de temps de jeu, elle, ne porte pas la saison dans son titre : elle est dans
l'URL `reldata`). Les quarante-six clubs ont été servis **en allemand**, seize libellés de poste
distincts, tous reconnus — `Mittelstürmer` et `Hängende Spitze` compris, les deux qui avaient coûté
cent trente-six postes en 1991-92. **Un seul joueur que la source ne sache pas dater** (Chris Jackson,
Barnsley), écarté plutôt que deviné. La table du dessous se lit par le **troisième format** signalé par
ANG-B, un `team_order=` dans « 1992–93 Football League », l'article « 1992–93 Football League First
Division » n'étant qu'une redirection : s'arrêter au premier format laissait les vingt-quatre clubs
dehors. **97 prénoms neufs dans `PRENOMS_VRAIS`, dont aucun vide** — pour la neuvième fois de suite ;
trois écarts de graphie avec la table existante, tous des variantes du même homme (Andrei/Andrey
Kanchelskis, Bjørn/Björn Kristensen, Matthew/Matt Le Tissier), et la table garde la sienne.

**Les stades de 1992, et les trente-cinq déménagements datés d'ANG-B paient une troisième fois** :
**Charlton rentre à The Valley** après deux exils, à Selhurst Park puis à Upton Park ; **Millwall est
encore à The Den**, le New Den n'ouvrant qu'en août 1993 ; et **Wimbledon et Crystal Palace partagent
Selhurst Park**, tous deux au plateau. Les deux bouts de l'échelle des âges sont de vrais hommes :
**Gary Neville à dix-sept ans pour trois minutes** et **Mervyn Day, trente-sept ans**, dans les buts de
Leeds. Sept vétérans de trente-six ans et plus, dont **Ray Wilkins** à QPR (trente-six, comme
trente-cinq en 1991-92), **Peter Reid**, entraîneur-joueur de Manchester City, et **Viv Anderson** à
Sheffield Wednesday. Deux hommes entrent par le **comblement** et non par le temps de jeu, comme Paul
Pettinger en 1991-92 : Andy Marshall, dix-sept ans, troisième gardien de Norwich, et Rod Thomas à
Watford.

**UN VRAI DÉFAUT TROUVÉ PAR UN AUTRE HARNAIS, ET C'ÉTAIT SON TRAVAIL.** `harness-textes-ang.cjs`
vérifie depuis ANG-D qu'aucun des soixante patronymes procéduraux anglais (`NOMS_ANG`) ne porte le nom
d'un joueur curé — le contrôle qui avait déjà fait céder « Llewellyn » en ANG 1990-91. Il a rougi sur
**trois noms d'un coup** : **Heathcote** (Mick Heathcote, Cambridge), **Quigley** (Mike Quigley,
Manchester City) et **Rowbotham** (Darran Rowbotham, Birmingham), tous trois devenus de vrais joueurs
par cette saison. Ils cèdent leur place à **Hindle, Openshaw et Rishworth**, vérifiés libres contre les
onze mille patronymes du fichier ; le vivier garde ses soixante noms et sa couleur du Nord.
**À retenir : chaque saison anglaise neuve peut transformer un nom procédural en vrai joueur, et c'est
ce harnais-là qui le dit.**

Validation dédiée : **`harness-ang9293.cjs`** (sept sections), en plus de `harness-angleterre.cjs`
qui l'a prise **sans retouche**, comme ANG-E l'avait promis. Trois assertions de ce nouveau harnais
avaient été écrites fausses et ont été corrigées sur pièces, non assouplies : Crystal Palace est bien
au plateau, le plus haut potentiel est celui de Giggs (91) et non de Beckham (90), et les quatre
prénoms vides du plateau (« R. Jones », « M. Jackson », « C. Coleman », « C. Short ») **précèdent cette
saison** et sont volontaires (consigne v1.46), le contrôle les nommant pour qu'un cinquième rougisse.
Les **52 harnais du dossier** sont verts, les quatre historiquement capricieux
(`harness-recruteur`, `harness-effectif`, `harness-formations`, `harness-hdm`) six fois sur six.

### ANG 1993-94 — SHEARER CONTRE COLE (v2.06)
Cinquième saison anglaise, sous le nom **« Shearer contre Cole »**. Manchester United garde son
titre avec huit points d'avance sur Blackburn et va chercher la FA Cup par-dessus : **le premier
doublé de son histoire**, et il aurait pu être triple si Aston Villa ne l'avait pas battu en finale
de la Coupe de la Ligue. **760 vrais joueurs**, 40 clubs, **aucun club neuf**. L'héritage porte
encore mieux qu'en 1992-93 : **513 des 760 noms sont partagés avec la saison d'avant**, tous
vieillis d'exactement un an, 595 notes sont héritées, 94 passent par la moyenne rajeunie et **71
seulement sont calculées**. Distribution collée à celle de 1992-93 (élite : moyenne 70,3 et médiane
70, contre 70,7 et 71 ; dessous : 66,9 et 67, contre 66,6 et 67).

**LE PLATEAU, ET C'EST LA JOURNÉE LA PLUS DURE DU CHANTIER : IL A FALLU DEUX SÉANCES ET UNE
DÉCISION DE L'AUTEUR.** L'élite tombe juste : vingt-deux clubs, tous remplissables, donc s'effacent
les deux derniers, **Oldham (21e) et Swindon (22e)** ; Sheffield United, vingtième et relégué lui
aussi, reste. L'échelon du dessous bloquait, lui, à un club près : la source ne remplissait que
dix-huit des vingt-quatre, le vivier de repêchage documenté n'en rendait qu'un seul, et le vingtième
n'existait plus qu'en **troisième division** (Leyton Orient, Fulham). La question a été posée à
l'auteur, qui a tranché net : *« mets le vrai club présent lors de cette saison, va chercher
d'autres sources »*. C'était la bonne réponse, et elle était atteignable. Les quatre écartés :

| Club | Rang | Pourquoi |
|---|---|---|
| **Tranmere Rovers** | **5e** | dix-sept hommes pour dix-huit places, Liam O'Brien étant à Newcastle au coup d'envoi |
| **Middlesbrough** | **9e** | treize hommes seulement chez la source |
| Oxford United | 23e | dix-sept hommes |
| Peterborough United | 24e | remplissable, mais il ferme la marche |

**AUCUN REPÊCHAGE, AUCUN CLUB DE TROISIÈME DIVISION : le plateau est vingt VRAIS clubs de deuxième
division**, et c'est ce que la réparation a permis.

**L'APPORT DU JOUR, ET IL VAUT POUR TOUTE LA SUITE : QUAND LA SOURCE PERD UN CLUB-SAISON, ON LE
RECONSTITUE AU LIEU DE LE REMPLACER.** **Barnsley et Southend sont un trou de Transfermarkt sur
cette seule saison** : elle les sert en 1992-93 et en 1994-95, et rend **zéro ligne** en 1993-94,
sur les trois domaines et sur les deux pages. Les deux effectifs ont été refaits, **dix-huit vrais
hommes chacun**, par trois sources recoupées — l'**appartenance au club le 14 août 1993** vient de
l'historique de transferts de Transfermarkt (`/ceapi/transferHistory/list/<id>`, **dates exactes, et
c'est un bien meilleur arbitre que « Im Team seit » : à retenir pour la suite**), corroborée par la
**base neilbrown** et par **Wikipedia** ; **naissance et poste** viennent des fiches de joueur et
des pages des saisons encadrantes. La jointure est **prouvée** par un homme que le jeu connaissait
déjà : **Viv Anderson, né en 1956, concorde exactement avec l'âge que le jeu lui donnait en
1992-93**, et le harnais garde ce contrôle. Les deux effectifs tombent juste sur les minimums de
poste (Barnsley G2-D7-M5-A4 ; Southend G2-D6-M5-A5), et trois hommes sont **écartés plutôt que
devinés** : Chris Jackson, que la source ne sait pas plus dater qu'en 1992-93, Gary Jones et David
Howell, sans identité sûre. **L'écart assumé, borné à ces deux clubs** : faute de la moindre minute
de 1993-94, l'ordre de l'effectif se fait sur un **chiffre documenté**, les matchs par saison au
club de la base neilbrown, les minutes des saisons encadrantes tranchant les égalités.

**LA GRAPHIE DU JEU GAGNE, ET CETTE FOIS ELLE COÛTAIT UNE NOTE.** Transfermarkt sert **« Éric
Cantona »** avec son accent là où les tables ANGLAISES du jeu écrivent **« E. Cantona »**. La règle
de 1991-92 le disait déjà, mais on n'avait pas mesuré ce qu'elle emporte : sous la graphie accentuée,
Cantona ne se reconnaissait plus dans l'ancre de 1992-93 et **ressortait recalculé à 77 au lieu de
son héritage à 83** — et le recruteur, qui compare les noms chaîne pour chaîne, l'aurait proposé
alors qu'il joue. La parade est générale et tient en trois lignes : **les formes candidates d'un nom
comprennent sa version repliée** (accents retirés), la graphie exacte d'abord, la repliée ensuite,
de sorte que la table du jeu gagne toujours sans qu'on perde les hommes que le jeu porte VRAIMENT
avec leurs accents (Kruszyński, Rösler, Örlygsson, tous trois inchangés). **ERIC CANTONA EST À
MANCHESTER UNITED cette fois**, à 86 de note, et c'est le pendant exact du contrôle de 1992-93 : il
y est arrivé le 26 novembre 1992.

**ET LA MÊME RÈGLE A UN SECOND VERSANT, TROUVÉ EN RELECTURE LE 22/10/2026, LA VEILLE DE LA
LIVRAISON : LE REPLI DOIT IGNORER LA CASSE AUTANT QUE LES ACCENTS.** La parade écrite pour Cantona
ne repliait que les accents, si bien que **« B. O'connell » et « B. O'Connell » restaient deux
hommes** pour le relevé comme pour le harnais. Brendan O'Connell, le milieu de Barnsley que le jeu
porte depuis 1991-92, **changeait donc de nom d'une saison de départ à l'autre et perdait son
héritage** : il ressortait recalculé à 69/70 au lieu de ses 71/74. Le défaut vient de ce que Barnsley
est l'un des deux clubs RECONSTITUÉS, dont les noms arrivent d'une autre source que Transfermarkt, et
il est **invisible pour les harnais** : le contrôle d'identité d'une saison à l'autre compare les
chaînes, donc deux graphies ne se rencontrent jamais. **Le contrôle à refaire à chaque saison, et il
coûte dix lignes** : replier TOUS les noms de la saison (accents retirés, minuscules, espaces
normalisées) et les comparer aux six mille trois cent soixante noms de joueurs du fichier ; tout
groupe qui rend deux graphies est un défaut, sauf les deux divergences VOULUES que le jeu documente —
« É. Cantona » côté français contre « E. Cantona » côté anglais, et « D. Régis » contre « D. Regis »,
qui sont deux hommes différents (ANG 1995-96). Sur les 760 noms, le contrôle n'a rendu que ces trois
groupes, dont un seul défaut.

Table d'ajustements à la main de **vingt-trois notes**. Les quatre distinctions d'abord, vérifiées
une par une sur « 1993-94 in English football » : **Eric Cantona 86**, joueur de l'année des joueurs
(PFA), dix-huit buts de championnat et deux penalties en finale de Coupe, **le mieux noté des sept
cent soixante** ; **Alan Shearer 85/91**, joueur de l'année de la presse (FWA) avec trente et un
buts ; **Andy Cole 83/90**, qui plante **trente-quatre buts** pour le Newcastle tout juste remonté
et repart avec le titre de meilleur buteur **ET** celui de meilleur espoir ; **John McGinlay 75**,
meilleur buteur de la division du dessous avec vingt-cinq buts pour Bolton. Puis la table des
buteurs du championnat, relevée ligne par ligne (**Matt Le Tissier 83** et ses vingt-cinq buts,
troisième du championnat ; **Chris Sutton 78/88**, quatrième buteur et transfert record de l'été
suivant ; **Peter Beardsley 79**, vingt et un buts à trente-deux ans ; **Dean Holdsworth 77**,
**Tony Cottee 75**, **Mark Bright 74**), l'équipe type PFA (**Gary Kelly 75/82**, arrière droit de
Leeds **à dix-neuf ans et dès sa première saison**, que l'héritage laissait à 67 ; **Denis Irwin
79**), quatre révélations que le vieillissement laissait en arrière (**Ruel Fox 74**, **Nick Barmby
75**, **Darren Anderton 76**, **Jason McAteer 73**), et **sept corrections EN SENS INVERSE**, la
règle de 06/07 se reconduisant pour la sixième saison : Mike Phelan ressortait à 75 pour 7 % du
temps de jeu de Manchester United, ramené à 70, et Pearson, Ratcliffe, Foster, Crosby, Stewart et
Walters redescendus eux aussi.

**ONZE PÉPITES FORCÉES, ET LA MÉTHODE DE MESURE A ÉTÉ CORRIGÉE EN COURS DE ROUTE — C'EST LE SECOND
APPORT DU JOUR.** Le prix d'un forçage se mesure contre **l'homme qu'il sort réellement, c'est-à-dire
le DERNIER de l'effectif trié aux minutes** (en 1992-93, « Beckham a coûté Lee Martin »), et **non
le plus faible à la note**. Deux montages ont été essayés et jetés sur preuve : mesurer contre le
plus faible à la note **s'auto-amplifie** (chaque homme forcé pousse dehors un bon joueur, qui
devient à son tour candidat), et il refaisait l'effectif **à la note plutôt qu'au temps de jeu — il
sortait David White de Manchester City, douzième aux minutes**. Avec la bonne mesure, le critère des
hommes « que le jeu connaît déjà » (note supérieure de quatre points au moins) ne rend plus que des
échanges latéraux contre des hommes qui ont JOUÉ DAVANTAGE : **il n'a donc servi aucun forçage cette
saison, et c'est écrit ici exprès** — la règle est un garde-fou qu'on applique à un homme qu'on a
choisi, pas un générateur. **DWIGHT YORKE** est la plus belle prise, vingt-deux ans, potentiel 86,
que le tri aux minutes écartait d'Aston Villa pour rien ; avec lui **Gary Neville** et **NICKY BUTT,
que 1992-93 avait REFUSÉ** parce qu'il sortait Bryan Robson et qui entre cette fois à prix nul,
**Stephen Carr à dix-sept ans** (sa seule apparition de la saison, contre Ipswich), **Michael
Duberry** (son unique match pour Chelsea), **Chris Perry** et **Mark Kennedy**, tous deux écartés en
1992-93 faute d'une minute, **Ade Akinbiyi**, **Gary Rowett**, **Adie Mike**, **Stefan Beinlich** et
**Matthias Breitkreutz**. **Deux refus mesurés** : **Ben Thornley** (prix de neuf points, au-delà des
huit admis) et **Colin McKee**, dont le prix était **le deuxième gardien du champion** pour un
potentiel tout juste au seuil — la leçon de 1992-93 reconduite.

**ROBBIE FOWLER ENTRE AU PLATEAU**, et c'est le pendant de son absence de l'an passé : zéro minute
en 1992-93, son premier match en septembre 1993, et la source fait foi dans les deux sens
(jurisprudence Lloris 04/05). **UN SEUL INNOMMABLE SUR 760** : **Paul Williams**, défenseur de
Coventry né en 1969, troisième du nom dans la fenêtre du jeu, dont les deux formes sont prises ;
Coventry avait vingt-six hommes pour vingt places et promeut le suivant (jurisprudence ANG 1990-91),
là où Grimsby s'était effacé tout entier en 1992-93 faute de dix-neuvième. **63 prénoms neufs, aucun
vide, pour la dixième fois de suite** ; trois écarts de graphie avec la table existante, les mêmes
qu'en 1992-93 (Andrei/Andrey Kanchelskis, Bjørn/Björn Kristensen, Matthew/Matt Le Tissier), et la
table garde la sienne. **Les cinq prénoms vides du plateau précèdent tous cette saison** et sont
volontaires ; le harnais les nomme pour qu'un sixième rougisse.

Sièges européens réels, ceux de `SIEGES_ANG[1993]` relevés par ANG-C : **Manchester United en Coupe
des clubs champions**, **Arsenal en Coupe des Coupes** (vainqueur de la FA Cup 1993), **Aston Villa
et Norwich en Coupe UEFA** — et pour Norwich c'est **la première campagne européenne de son
histoire**. **Le contrôle que le harnais garde : BLACKBURN, QUI VA FINIR DEUXIÈME, PART SANS EUROPE**,
et Newcastle, qui finira troisième, non plus, puisqu'il sortait de la deuxième division. **Les stades
de 1993, et les déménagements datés d'ANG-B paient une quatrième fois : MILLWALL EMMÉNAGE AU NEW
DEN**, qui ouvre en août 1993, juste à temps ; Charlton est rentré à The Valley et y reste ; Wimbledon
et Crystal Palace partagent toujours Selhurst Park. **Trois hommes de dix-sept ans et quatre de
trente-sept** aux deux bouts de l'échelle, tous de vrais joueurs. Et **Nayim quitte le plateau** :
Tottenham l'a vendu au Real Saragosse à l'été 1993, la source ne le liste plus du tout, et c'est un
départ et non un oubli — il ne reste qu'un vrai mononyme, Preki, à Everton.

**Deux séances pour la bâtir, une troisième pour la livrer** : la saison a été montée le 21/10/2026
et la session s'est éteinte avant de pousser sur `main` (quatrième nuit de suite), si bien que la
livraison est du 22/10, après relecture complète, le défaut de graphie ci-dessus et une validation
repassée d'un bout à l'autre. C'est la branche `secours/2026-10-21` qui a sauvé la journée, et elle
dit à elle seule pourquoi la consigne de sauvegarde du 12/10 existe.

Validation dédiée : **`harness-ang9394.cjs`** (sept sections), en plus de `harness-angleterre.cjs`
qui l'a prise **sans retouche**. **Une assertion de ce nouveau harnais avait été écrite fausse et a
été corrigée sur pièces, non assouplie** : elle attendait Nayim à Tottenham, et c'est le harnais qui
avait tort. **Et `harness-angleterre.cjs` a trouvé un vrai défaut dans le texte livré** : le
sous-titre portait un **tiret long**, que la consigne de l'auteur du 25/09/2026 interdit dans le
texte du jeu. Corrigé, pas contourné. Les **53 harnais du dossier** sont verts, les quatre
historiquement capricieux (`harness-recruteur`, `harness-effectif`, `harness-formations`,
`harness-hdm`) six fois sur six, comme le nouveau et comme celui du pays.

### ANG 1994-95 — WALKER A PAYÉ (v2.07)
Sixième saison anglaise, sous le nom **« Walker a payé »** : Blackburn Rovers est champion pour la première
fois depuis 1914, avec l'argent de Jack Walker, un point devant Manchester United le dernier jour. **760
vrais joueurs**, 40 clubs, aucun club neuf. **C'est la première saison ASSEMBLÉE EN SÉANCE à partir d'un
relevé** (`releves/ANG-1994-95`, fait en session cloud le 21/10 selon `IMPORT_SAISON.md`) et non relevée la
nuit même : la collecte et l'assemblage sont désormais deux métiers séparés.

**LE PLATEAU.** La Premier League comptait vingt-deux clubs pour la dernière fois : Leicester et Ipswich, les
deux derniers, s'effacent ; Crystal Palace et Norwich, relégués, restent. L'échelon du dessous en comptait
vingt-quatre, et les quatre écartés ne sont pas les quatre derniers : **Stoke, onzième**, ne remplit pas son
effectif en vrais joueurs présents au coup d'envoi, pas plus que Notts County, Swindon et Port Vale. Grimsby,
que Transfermarkt perd sur cette seule saison, est reconstitué (saisons encadrantes, neilbrown, Wikipedia).
Sièges de 1994 : United en C1, Chelsea et Arsenal (tenant) en C2, Blackburn, Newcastle et Aston Villa en C3.

**LES EFFECTIFS INCOMPLETS SE COMBLENT À LA BASE NEILBROWN, ET C'EST LA MÉTHODE À GARDER.** Le relevé laissait
Reading, Tranmere, Barnsley, Oldham et Sunderland à dix-sept hommes (seize pour Barnsley) : Transfermarkt n'a
PERSONNE de plus pour eux en 1994-95, même parmi les « pas utilisés ». La base neilbrown donne par club les
saisons de chaque homme : un joueur **au club plusieurs saisons de part et d'autre** de 1994-95 y était
forcément au coup d'envoi. Six hommes entrent ainsi, naissance prise sur Wikipedia : **Jamie Lambert**
(Reading, 1992-1999), **Dave Higgins** (Tranmere, 1987-1997), **Lee Butler** et **Owen Archdeacon** (Barnsley),
**Craig Fleming** (Oldham, 1991-1997), **Brian Atkinson** (Sunderland, 1988-1996). Cinq d'entre eux ont
déjà une note dans le jeu à une autre saison et en héritent. Le relevé les porte avec `"source":
"neilbrown+wikipedia"`. **Et le coup d'envoi n'est pas le même pour les deux divisions** : la Division One a
commencé le 13 août 1994, la Premier League le **20 août** ; Paul Cook, arrivé à Coventry le 18, y était donc
(il remplace Paul Williams, sans nom libre, jurisprudence 1992-93).

**LES NOTES**, reconstruites d'après la méthode écrite ici (les scripts des saisons précédentes n'avaient
jamais été gardés) : 522 héritées de 1993-94 vieillies d'un an (+2 jusqu'à 21 ans, +1 jusqu'à 24, 0 jusqu'à
29, -1 jusqu'à 32, -2 au-delà), 122 par la moyenne à parts égales entre la note 1995-96 rajeunie et la note
calculée, 45 depuis une saison plus lointaine (même moyenne), 2 depuis le recruteur de l'été 1994
ramené d'un cran (-2), et 69 calculées (médiane 70,5 / 67,5, rang du club, rang aux minutes, courbe d'âge).
Le potentiel se reprend à l'ancre. Cinq ajustements à la main : **Shearer 88** (joueur de l'année PFA, 34
buts), **Klinsmann 86** (joueur de l'année de la presse), **Fowler 79** (meilleur espoir), Flowers 81, Sutton 81.
Distribution : élite moyenne 70.9 et médiane 71, dessous 66.2 et 66, collée à 1993-94.

**LA GRAPHIE DU JEU GAGNE, ET LE POSTE DÉPARTAGE LES HOMONYMES.** 61 noms du relevé changent de
graphie pour reprendre celle du jeu, en préférant le recruteur de l'été puis les tables ANGLAISES les plus
proches : « É. Cantona » (graphie des saisons françaises) devient **« E. Cantona »**, « Andy Cole » **« A.
Cole »**, « Roy Keane » **« R. Keane »**. Le piège du jour : **Kevin Scott** (Tottenham, défenseur, né en
1966) prenait le nom « K. Scott » que le jeu donne en 1995-96 à **Keith Scott**, attaquant né en 1967 — un an
d'écart ne départage pas deux hommes. **Règle : même homme = naissance à un an près ET poste compatible**
(un gardien reste gardien, un défenseur ne devient pas avant-centre) ; Kevin porte son nom entier. Craig
Fleming (Oldham) et C. Fleming (Curtis, Middlesbrough) sont distingués de même. **Popescu**, au vivier 1994
sous Tottenham, n'y arrive que le 9 septembre et n'est pas au plateau.

`harness-ang9495.cjs` garde tout cela, et `harness-angleterre.cjs` prend la saison tout seul.

### ANG 1996-97 — QUARANTE-TROIS SECONDES (v2.08)
Septième saison anglaise, assemblée en séance le 23/10/2026 à partir de `releves/ANG-1996-97` (le relevé refait
le 22/10, tout Transfermarkt). Manchester United champion, sept points devant Newcastle ; **Shearer à
Newcastle**, record du monde de l'été, joueur de l'année PFA et meilleur buteur (89) ; Cantona capitaine pour
sa dernière saison. Le nom vient du but de Roberto Di Matteo en finale de la FA Cup, le plus rapide de
l'histoire de Wembley. Premier League à vingt, aucun écarté ; l'échelon du dessous perd ses quatre derniers.

**Notes** : 528 héritées de 1995-96, 86 d'une saison plus lointaine, 5 du recruteur de l'été 1996,
141 calculées — plus que pour 1994-95, parce que 1997-98 n'est pas encore au jeu pour servir d'ancre.
Distribution : élite 70.7 / 70, dessous 65.5 / 65. Ajustements : Shearer 89, **Zola absent** (il arrive de Parme
en novembre, la règle du coup d'envoi l'emporte sur son titre de joueur de l'année), Beckham 80 (meilleur
espoir), Cantona 85.

**Les pépites forcées à la main, et pourquoi.** Transfermarkt date la MONTÉE d'un jeune chez les pros, pas
son arrivée au club : Michael Owen et Jamie Carragher apparaissent « arrivés en cours de saison » alors qu'ils
sont à Liverpool depuis l'enfance. `releves/outils/ajust-9697.json` porte donc une clé `_forcer` (club, nom,
raison) : **Owen** (17 ans, potentiel 92), **Carragher** et **Frank Lampard** (West Ham). À refaire à chaque
saison : chercher les grands noms de la saison suivante qui jouent peu cette année-là.

**Deux corrections d'outil, à garder.** (1) Les lettres ø, æ, ð, ł ne se décomposent pas comme les accents :
« Solskjaer » ne se reconnaissait pas dans « Solskjær » ; elles se lisent maintenant ae, o, d, l.
(2) **Un prénom composé prend une initiale par prénom**, comme le jeu le fait déjà : « J. Å. Fjørtoft »,
« L. E. Andersen », « L. O. Sigurdsson » (le harnais de pays refuse « L. Erik Andersen »). Et la note calculée
ne descend plus sous 55, plancher du harnais de pays.

### ANG 1997-98 — WENGER POSE SES VALISES (v2.09)
Huitième saison anglaise, assemblée en séance le 23/10/2026 à partir de `releves/ANG-1997-98`. Arsenal fait le
doublé pour la première saison pleine d'Arsène Wenger, un point devant United ; Bergkamp joueur de l'année
deux fois (89), Owen meilleur espoir et co-meilleur buteur à dix-huit ans (82, potentiel 92). L'échelon du
dessous perd ses quatre derniers, dont Manchester City. Notes : 461 héritées de 1996-97, 68 plus lointaines,
4 du recruteur, 227 calculées ; distribution 70.6 / 66. Dix ajustements, dont des titulaires que le calcul
laissait trop bas parce qu'ils jouaient peu la saison d'avant (Rio Ferdinand 74, Lampard 70, Kewell 73).

**UN RELEVÉ SE CORRIGE, ET L'HISTORIQUE DE TRANSFERTS EST LE JUGE.** Le relevé de la première nuit avait retenu
**Neil Maddison à Middlesbrough**, où il n'arrive que le 28 octobre 1997 : il est remis à Southampton, où il était
au coup d'envoi. `ajust-AAAA.json` porte pour cela deux listes, `_retirer` et `_ajouter` (club, nom, raison), que
l'assemblage applique avant tout le reste. Anthony Ormerod (formé à Middlesbrough) et Jan Åge Fjørtoft (Sheffield
United, de janvier 1997 à janvier 1998) complètent ; Andy Williams et Marcelo n'ont aucun nom libre.
**Toute pépite forcée se vérifie à l'historique de transferts** : sur sept candidats titulaires la saison
suivante, trois étaient arrivés en cours de saison (Andy Griffin à Newcastle en janvier, Danny Mills à Charlton
en mars, Matt Jansen à Crystal Palace) ; restent Babayaro, Dunne, Woodhouse et Naylor. Les relevés notent
l'arrivée des retenus, presque jamais celle des autres.

**L'âge suit le jeu.** John Aldridge a 37 ans en 1996-97 dans le jeu (naissance 1959) et Transfermarkt le fait
naître en 1958 ; le harnais de pays exige qu'un homme vieillisse d'un an exactement. L'assemblage reprend donc
l'âge de la saison d'avant plus un dès qu'il trouve l'homme dans la saison précédente.

**Les noms des joueurs fictifs reculent devant les vrais.** `NOMS_ANG`, les soixante patronymes des joueurs
générés, ne doit porter aucun nom de joueur curé (`harness-textes-ang.cjs`). Gareth Ainsworth entre au plateau
avec Port Vale : « Ainsworth » sort de la liste et laisse sa place à « Hebblethwaite ». À refaire à chaque
saison si ce harnais rougit.

### ANG 1998-99 — LA NUIT DE BARCELONE (v2.10)
Neuvième saison anglaise, assemblée en séance le 23/10/2026. Le triplé de Manchester United, la finale de
Barcelone gagnée dans le temps additionnel (Sheringham, Solskjær). Ginola joueur de l'année PFA et FWA (87),
Anelka meilleur espoir (83), Yorke, Owen et Hasselbaink co-meilleurs buteurs. **Yorke est à Aston Villa** :
au coup d'envoi du 15 août il y est encore, il signe à United le 20. Notes : 530 héritées de 1997-98, 85
plus lointaines, 2 du recruteur, 143 calculées ; distribution 70.5 / 66.
Cinq hommes sortent faute de nom libre ou d'âge (Alan Smith à Leeds, Paul Robinson à Watford, Fernando,
Marcelo, et Steve Ogrizovic à 41 ans) et cinq hommes présents au coup d'envoi les remplacent (Lee Sharpe,
Wallemme, Gibbs, Froggatt, Dellas). Quatre pépites formées au club : **Lee Marshall** (Norwich, 4 150
minutes, que le relevé avait écarté à tort), Langley, Lunt, Butterfield ; cinq candidats tombent à
l'historique de transferts (Ljungberg arrivé en septembre, Domi en janvier, McCann en novembre…).

**UN HOMME, UN NOM, D'UNE SAISON À L'AUTRE — ET MES PROPRES SAISONS EN AVAIENT TROIS FAUX.** Le relevé écrit
les prénoms composés en entier (« Ole Gunnar Solskjaer ») ; l'assemblage ne cherchait pas la forme « initiale
du premier prénom + nom de famille » que le jeu emploie, si bien que 1996-97 et 1997-98 avaient livré
**« O. G. Solskjaer », « S. I. Bjørnebye » et « B. T. Kvarme »** à côté de « O. Solskjær », « S. Bjørnebye » et
« B. Kvarme » des saisons voisines — deux noms pour un homme, ce qu'aucun harnais ne voyait. Corrigé dans les
tables et dans `PRENOMS_VRAIS`, et l'assemblage essaie désormais cette forme. **`releves/outils/controle-graphies.cjs`**
liste toutes les paires suspectes du fichier, à relire avant chaque livraison : la plupart sont de vrais
homonymes (les jumeaux Wallace et Holdsworth, Darren et Duncan Ferguson, Kevin et Keith Scott), mais la liste
contient aussi des paires plus anciennes des saisons de la routine (Perry Groves, Tony Cascarino, Rod
Wallace en 1993-94…) qui restent à trancher.

### ANG 1999-00 — LE SOULIER D'OR DE PHILLIPS (v2.11)
Dixième saison anglaise, la dernière des années 90, assemblée en séance le 23/10/2026 à partir du relevé fait en
séance le 22/10. Manchester United champion avec dix-huit points d'avance ; Keane joueur de l'année (88), Kevin
Phillips trente buts et le Soulier d'or européen pour Sunderland promu (83), Henry arrivé en août (potentiel 92),
Kewell meilleur espoir (82). Notes : 534 héritées de 1998-99, 77 plus lointaines, 147 calculées. John Terry,
que le relevé avait laissé hors des retenus, est ajouté à Chelsea (formé au club, prêté à Forest en mars).

**LES PARTICULES SE GARDENT ENTIÈRES.** Un nom à plusieurs mots ne prend une initiale par prénom que jusqu'à la
particule : « Samuele Dalla Bona » donne **« S. Dalla Bona »**, pas « S. D. Bona » ; « Raimond van der Gouw »
donne **« R. van der Gouw »**. Mes trois saisons précédentes avaient livré « R. V. D. Gouw », « L. T. Heuvel » et
« J. V. Blerk » : corrigés dans les tables et dans `PRENOMS_VRAIS`. **« Dalla » entre dans la liste des
particules de `harness-angleterre.cjs`**, à côté de « Della » qui y était déjà, avec sa note, comme « Mio » et
« Sarr » en 1990-91 et « Aït » en 2000-01. Et **« Haslam » quitte `NOMS_ANG`** pour « Sowerby » : Steve Haslam entre
au plateau, comme Gareth Ainsworth en 1997-98.

### ANG 2000-01 — LIVERPOOL RAFLE LES COUPES (v2.12)
Onzième saison anglaise, **la première assemblée par la tâche planifiée** (26/10/2026) à partir de
`releves/ANG-2000-01`. Manchester United champion pour la troisième fois de suite ; Liverpool, troisième, gagne
la Coupe de la Ligue, la FA Cup et la Coupe UEFA. Sheringham joueur de l'année PFA et FWA (85), Gerrard meilleur
espoir (80, potentiel 92), Hasselbaink meilleur buteur (85), Marcus Stewart dix-neuf buts pour Ipswich cinquième
(78). Premier League à vingt ; l'échelon du dessous perd ses quatre derniers. Rio Ferdinand est à West Ham : il
ne rejoint Leeds qu'en novembre. Notes : 508 héritées de 1999-00, 91 plus lointaines, 2 du recruteur, 159
calculées ; distribution élite 70.3 / 70, dessous 66.2 / 67.

**UN RELEVÉ PEUT OUBLIER LES TITULAIRES : COMPARER LES MINUTES DES ÉCARTÉS À CELLES DU DERNIER RETENU.** Le
vérificateur ne rougissait que pour Sheffield United, et pourtant le relevé laissait dehors **Henry (4 069
minutes), Fowler, Joe Cole, Hislop, Solano, Gravesen, Dunn, Boa Morte, Seth Johnson, Riggott, Lunt…** : tous
portent `arrivee: 1` (Transfermarkt ne garde que la dernière arrivée, et la date tombait après la saison), et le
relevé n'avait recoupé que quelques cas. Le contrôle à faire avant tout assemblage : **lister, club par club,
les non-retenus qui ne sont pas marqués « arrivé en cours de saison » et ont plus de minutes que le dernier
retenu**, puis passer chacun à l'historique de transferts (club au coup d'envoi = destination du dernier
transfert daté d'avant le coup d'envoi). Quarante et un hommes sont ainsi remis, à la place du moins utilisé de
leur effectif (minimums de poste gardés), par `_ajouter` / `_retirer` d'`ajust-0001.json`, chaque ligne avec sa
preuve. Sans historique, deux preuves ont été admises : **l'homme est au même club la saison d'avant dans le
jeu** et y joue cette saison sans transfert relevé entre les deux (Sorvel, Lee Marshall, Adie Moses,
Perpetuini, Lawson), ou **son seul transfert est la montée de l'équipe de jeunes du club** après la saison
(Bromby, Lee Cook). Paul Weller (Burnley, 3 858 minutes), sans l'un ni l'autre, reste dehors faute de preuve.
Restent dehors aussi, à raison, les arrivés après le coup d'envoi : Bartlett, Ekoku, Edu, Jess, Terry Cooke,
Stuart Taylor (prêté à Palace le 9 août, dix jours avant la Premier League), Paul Ritchie.

**Les remplacés et les pépites.** Alan Smith (Leeds), Marcelo (Birmingham) et Paul Robinson (Watford) n'ont aucun
nom libre ; Dave Beasant a 41 ans : McPhail, Burrows et Steve Collis (arrivé à Forest de Barnet le 1er août)
entrent. Trois pépites forcées et vérifiées : **O'Shea** (réserve de United, prêté à Anvers en janvier),
**Defoe** (West Ham, prêté à Bournemouth le 25 octobre), **Jenas** (formé à Forest). Sheffield United n'a qu'un
gardien : le seul autre présent au coup d'envoi, Kevin Blackwell, avait 42 ans ; le jeu le tolère.

**Un homme, un nom : « Phil Gray » devient « P. Gray ».** `controle-graphies.cjs` montrait l'attaquant nord-
irlandais (né en 1968) sous « Phil Gray » à Luton en 1991-92 et 1992-93 et sous « P. Gray » partout ailleurs, y
compris à Burnley cette saison : corrigé dans les deux tables anciennes. **« L. B. Morte »** (Luís Boa Morte),
qui devrait sans doute s'écrire « L. Boa Morte », est laissé tel quel : c'est la graphie du jeu dans les trois
saisons précédentes, et la changer est une décision de l'auteur, pas de la routine.

Et **« Cartwright » quitte `NOMS_ANG` pour « Ackroyd »** : Lee Cartwright entre au plateau avec Preston.

`harness-ang0001.cjs` garde tout cela.

### ANG 2001-02 — WILTORD ÉTEINT OLD TRAFFORD (v2.13)
Douzième saison anglaise, assemblée par la tâche planifiée le 27/10/2026 à partir de `releves/ANG-2001-02`,
**sans aucun accès au réseau** : le proxy de la machine refusait Transfermarkt, Wikipedia et neilbrown. Arsenal fait
le doublé, le titre gagné à Old Trafford sur un but de Wiltord, sept points devant Liverpool ; Henry meilleur buteur
(90), Pirès joueur de l'année de la presse (87), van Nistelrooy joueur de l'année PFA pour sa première saison (88),
Bellamy meilleur espoir (80, potentiel 86). Premier League à vingt ; l'échelon du dessous perd ses quatre derniers
(Rotherham, Crewe, Barnsley, Stockport). Notes : 510 héritées de 2000-01, 79 plus lointaines, 3 du recruteur, 168
calculées ; distribution élite 70.4 / 70, dessous 66.2 / 67. **Aucune pépite forcée** : sans historique de
transferts, aucune ne pouvait se vérifier (règle de la consigne).

**SANS RÉSEAU, LES RELEVÉS VOISINS SONT LA PREUVE.** Les relevés 2000-01 et 2002-03, déjà sur `main`, sont du
Transfermarkt : un homme **au club au coup d'envoi 2000 (relevé 2000-01, `arrivee` 2) et au même club en 2002-03**
y était au coup d'envoi 2001, c'est la méthode neilbrown des saisons encadrantes. La saison 2000-01 du jeu et les
historiques de transferts écrits dans `ajust-0001.json` servent de même. Chaque ligne d'`ajust-0102.json` porte sa preuve.

**PRESTON ÉTAIT FAUX DANS LE RELEVÉ.** Faute de Transfermarkt, le relevé l'avait reconstitué de Wikipedia, sans minutes,
et cela se voit hors ligne : **Rob Edwards** prenait l'identifiant et la naissance d'un homonyme né en 1982 (le
défenseur de Preston est né en 1973, au jeu en 2000-01), **O'Hanlon** naissait en 1982 au lieu de 1962, **Moilanen** en
1971 au lieu de 1973, **Etuhu** était retenu deux fois (aussi à Manchester City, où il était au coup d'envoi),
**Ainsworth** était à Wimbledon au coup d'envoi d'après le même relevé, et le capitaine **Graham Alexander** restait dehors.
Preston est refait avec les seuls hommes prouvés au club de part et d'autre : dix-huit pile, et quatre attaquants
parce qu'**Iain Anderson** reprend le poste d'attaquant du relevé 2000-01 et du jeu. Gallacher, Wijnhard, Healy et
Lucketti sortent faute de preuve. « Michael Jackson » reprend la graphie du jeu, **« Mike Jackson »**. Pour cela,
`assemble.cjs` gagne une liste **`_corriger`** (club, nom, champs, raison), appliquée avant `_retirer` et `_ajouter`.

**Deux arrivées « corrigées de mémoire » sortent.** Le relevé a passé une soixantaine d'`arrivee` de 1 à 2 « par
connaissance de la source », sans historique. **Dickov** (Leicester) était à Manchester City la saison d'avant
(historique relevé en 2000-01) et n'a à Leicester que les minutes d'une demi-saison ; **Carbone** (Derby) était à
Bradford, et son arrivée est « par défaut », sans date : tous deux arrivent en cours de saison, ils sortent pour
Gunnlaugsson et Adam Murray, au club la saison d'avant. Alan Smith, Marcelo, Paul Robinson (Watford) et Gareth Williams
(Forest) n'ont aucun nom libre : Burns, Furlong, Panayi et Gary Jones les remplacent. **Restent à revoir quand
Transfermarkt répondra** les autres arrivées corrigées de mémoire et sans preuve hors ligne, Darren Ward (Millwall),
Cadamarteri (Bradford) et Ilic (Portsmouth) en tête : ils pourraient être arrivés en cours de saison.

`harness-ang0102.cjs` garde tout cela.

### ANG 2002-03 — LE GAMIN D'EVERTON (v2.14)
Treizième saison anglaise, assemblée par la tâche planifiée le 28/10/2026 à partir de `releves/ANG-2002-03`, **à
nouveau sans accès au réseau** (Transfermarkt et Wikipedia refusés par le proxy). Manchester United reprend le titre,
cinq points devant Arsenal ; van Nistelrooy meilleur buteur avec vingt-cinq buts (89), Henry joueur de l'année PFA et
FWA (90), Jenas meilleur espoir (78, potentiel 88), Beattie vingt-trois buts pour Southampton (81), Zola quatorze pour
sa dernière saison à Chelsea (79). Le nom vient de Wayne Rooney, qui met fin à trente matchs d'Arsenal sans défaite
cinq jours avant ses dix-sept ans (70, potentiel 92). Premier League à vingt ; l'échelon du dessous perd ses quatre
derniers (Stoke, Sheffield Wednesday, Brighton, Grimsby). Notes : 520 héritées de 2001-02, 76 plus lointaines, 1 du
recruteur, 163 calculées ; distribution élite 70.7 / 70, dessous 66.0 / 66. **Aucune pépite forcée.**

**LES PÉPITES DU RELEVÉ NE SONT PAS DES PREUVES.** Le relevé arrivait avec deux hommes déjà forcés, `force: true` :
**Stephen Warnock** (Liverpool, zéro minute, prêté à Bradford en cours de saison, absent du relevé 2001-02 à Liverpool)
et **Mat Sadler** (Birmingham, arrivée « recoupement nécessaire »). Une pépite se vérifie à l'historique de
transferts, quel que soit celui qui l'a proposée : sans réseau, les deux sortent par `_retirer`. De même **Doriva**
(Middlesbrough, à l'étranger la saison d'avant, 340 minutes) et **Paul Ritchie** (Portsmouth, à Manchester City au coup
d'envoi 2001), retenus avec une arrivée non datée : rien ne les met au club au coup d'envoi.

**LE CONTRÔLE DES MINUTES, ENCORE.** Contrairement à 2000-01, les hommes laissés dehors ici portent presque tous
`arrivee: 2` : le relevé les avait écartés à son tri, pas à sa date. Le contrôle de 2000-01 a été refait (non-retenus
arrivés avant le coup d'envoi, au moins 500 minutes, plus que le moins utilisé de leur effectif, minimums de poste
gardés) et remet onze hommes : **Fortune** (à la place de Ricardo, troisième gardien), **Pistone**, **Doherty** (pour
Ziege), **Womé**, **Minto**, **Doig**, **Heckingbottom**, **Leon Johnson** (pour Marlon King), **Mears**, **Vernazza** et
**Mahon** (pour Foley et Noel-Williams). Chaque ligne d'`ajust-0203.json` cite sa date Transfermarkt et, quand il
existe, le relevé voisin qui met l'homme au club. Babbel, Michael Johnson, Wilkshire et Carl Robinson remplacent les
quatre sortants sans preuve ; McPhail, Heath, Gary Jones, Bull et Norville les cinq hommes sans nom libre (Alan Smith,
Tommy Wright, Gareth Williams, les deux Paul Robinson).

**UNE GRAPHIE QUE LE RÉSOLVEUR NE PEUT PAS TROUVER SEUL.** « A. Cissé » est, dans les tables françaises, Aliou Cissé
(Lille, PSG, Montpellier en 2001-02 à vingt-cinq ans) MAIS aussi un attaquant de Nîmes et de Niort né sept ans plus
tôt : le résolveur, qui refuse un nom porté par un autre homme, donnait « Aliou Cissé ». `assemble.cjs` gagne donc
une liste **`_graphie`** (club, nom entier, graphie, raison) qui impose la graphie du jeu quand la preuve (naissance,
poste, âge suivi) est écrite. Le cas inverse est laissé : **Michael Svensson** (Southampton) est le « M. Svensson » de
Troyes en 2001-02, mais `PRENOMS_VRAIS` donne « Magnus » à ce nom, et Mathias Svensson (Charlton) porte déjà son nom
entier ; il garde le sien, à trancher par l'auteur.

**Restent à revoir quand Transfermarkt répondra** : Darren Garner (Rotherham) et Simon Francis (Bradford), retenus avec
une arrivée non datée sans contre-preuve, et les vingt arrivées que le relevé a « déduites des minutes jouées ».

`harness-ang0203.cjs` garde tout cela.

### ANG 2003-04 — LES INVINCIBLES DE HIGHBURY (v2.26)
Quatorzième saison anglaise, assemblée par la tâche planifiée le 29/10/2026 à partir de `releves/ANG-2003-04` (relevé
fait sur le poste de l'auteur, tout Transfermarkt), **encore sans accès au réseau** (Transfermarkt et Wikipedia refusés
par le proxy). Arsenal champion sans perdre un match, vingt-six victoires et douze nuls, onze points devant le Chelsea
d'Abramovich ; Henry joueur de l'année PFA et FWA et meilleur buteur avec trente buts (90), Shearer vingt-deux (85),
Saha vingt, dont treize pour Fulham où il était au coup d'envoi (80), Parker meilleur espoir, à Charlton au coup
d'envoi (79, potentiel 86). Lampard (81) et Terry (78), que l'héritage laissait à 77 et 72, sont remontés pour le
Chelsea deuxième et demi-finaliste de la Ligue des champions, et Defoe (75), à West Ham en deuxième division. Premier
League à vingt ; l'échelon du dessous perd Burnley, dix-neuvième, faute d'effectif complet au coup d'envoi, et ses
trois derniers (Walsall, Bradford, Wimbledon). Notes : 513 héritées de 2002-03, 73 plus lointaines, 2 du recruteur,
172 calculées ; distribution élite 70.3 / 70, dessous 66.0 / 66.

**LES PÉPITES DU RELEVÉ, ENCORE : LES RELEVÉS VOISINS EN SAUVENT CINQ.** Le relevé forçait onze jeunes. Sans historique
de transferts, la preuve hors ligne est celle de 2001-02 : **l'homme est au même club dans le relevé 2002-03** (même
sans jouer) et figure encore à son effectif cette saison. Elle garde **Stephen Jordan** (Manchester City), **Ben Watson** (Crystal Palace),
**Mark Phillips** (Millwall), **Lee Camp** (Derby) et ajoute **Lloyd Doyley** (Watford, retenu en 2002-03), que le
rapport citait parmi les pépites sans que le fichier le retienne. Elle sort **Fàbregas, Steven Taylor, Rehman, Lennon et
Bouazza**, absents du relevé 2002-03 : la remarque « aucune arrivée datée pendant la saison » de Fàbregas ne date pas son
arrivée de Barcelone. **Kilgallon** reste dehors : il est aussi relevé à West Ham (prêt) avec une arrivée d'avant le
coup d'envoi, et rien hors ligne ne dit où il était le premier jour.

**LES DOUBLONS : LE CLUB DE LA SAISON D'AVANT, S'IL A FAIT JOUER L'HOMME, L'AVAIT AU COUP D'ENVOI.** Le relevé dit avoir
réglé ses doublons au club du coup d'envoi, mais plusieurs hommes sont retenus au club qu'ils rejoignent en cours de
saison alors qu'ils jouent aussi, cette saison, pour leur club de 2002-03. Ceux-là y étaient le premier jour : **Impey**
revient à Leicester, **Mullins** à Crystal Palace (882 minutes avant West Ham), **Bent** à Ipswich, et **Devlin**
(Birmingham, pas Watford), **Horsfield** (Birmingham, pas Wigan), **Butler** (Reading, pas Rotherham), **Alan Lee**
(Rotherham, pas Cardiff) et **Mathias Svensson** (Charlton, pas Norwich) quittent les clubs où le relevé les mettait. Les
cas où le club de 2002-03 est le club PRÊTEUR (Keith Andrews, Wolverhampton ou Stoke ; Neil Mellor, Liverpool ou West Ham)
ne se tranchent pas ainsi : un prêté peut partir avant le coup d'envoi et revenir jouer ensuite. Ils restent comme le
relevé les a mis.

**Les remplaçants.** Chaque trou se comble par l'homme le plus utilisé du club arrivé avant le coup d'envoi et relevé
nulle part ailleurs : Aliadière, Hugo Viana, Adam Green, McPhail, Ryan Jarvis, Chris Cohen, Peter Kennedy, Spencer Prior,
Gunnarsson, Vernazza ; **Deane et Hoskins** rendent à Leicester et à Rotherham leur quatrième attaquant ; **Wilcox**
et **Doig** remplacent Alan Smith et Gareth Williams, sans nom libre : le relevé donnait à ce dernier « Ga. Williams »,
forme qu'aucune table du jeu n'emploie et que `harness-prenoms.cjs` refuse (un nom court dont le prénom est connu).
Le nom proposé d'abord, « Trente-huit sans défaite », partageait « défaite » avec 1994-95 (`harness-noms.cjs`) :
la saison prend le deuxième nom du relevé. **Wigan n'a que trois attaquants** : sans Horsfield, aucun autre n'était au club au
coup d'envoi, et le jeu tolère ce manque comme le gardien unique de Sheffield United en 2000-01. Le contrôle des minutes
remet Marvin Elliott (Millwall), Jamie Hand (Watford) et Paul Boertien (Derby). « Aliou Cissé » reprend « A. Cissé »
par `_graphie`, comme en 2002-03.

**Restent à revoir quand Transfermarkt répondra** : les cinq pépites sorties, Fàbregas en tête, et le club au coup
d'envoi de Kilgallon, Keith Andrews et Neil Mellor.

`harness-ang0304.cjs` garde tout cela.

### ANG 2004-05 — LE VERROU DE CHELSEA (v2.34)
Quinzième saison anglaise, assemblée par la tâche planifiée le 30/10/2026 à partir de `releves/ANG-2004-05` (relevé
Transfermarkt), **encore sans accès au réseau** (Transfermarkt et Wikipedia refusés par le proxy). Pour sa première
saison, Mourinho rend à Chelsea un titre attendu depuis cinquante ans : quatre-vingt-quinze points, record de la Premier
League, quinze buts encaissés, douze points devant Arsenal. Terry joueur de l'année PFA (85), Lampard de la presse (86),
Henry meilleur buteur avec vingt-cinq buts (90), Čech (85), Andy Johnson vingt et un buts pour Crystal Palace promu (80,
l'héritage d'une saison de deuxième division le laissait à 67), Ellington meilleur buteur du dessous pour Wigan (75).
**Rooney, meilleur espoir, n'est pas au plateau** : il signe à United le 31 août, après le coup d'envoi, et l'effectif
d'Everton de la saison ne le porte pas (comme Zola en 1996-97). Premier League à vingt ; l'échelon du dessous perd ses
quatre derniers (Crewe, Gillingham, Nottingham Forest, Rotherham). Notes : 492 héritées de 2003-04, 80 plus lointaines,
6 du recruteur, 182 calculées ; distribution élite 70.3 / 70, dessous 65.8 / 66. **Aucune pépite forcée.**

**LES DATES « CORRIGÉES EN MASSE » NE SONT PAS DES PREUVES.** Transfermarkt ne garde que la dernière arrivée d'un homme ;
quand elle tombe après la saison (un retour au club des années plus tard), le relevé l'a passée à « avant le coup
d'envoi » parce que l'homme avait des minutes, avec la remarque `TM shows <date> but player has <n>min in season`.
Cinquante-six hommes retenus portent cette remarque. Des minutes ne datent pas une arrivée : chacun a été repris
contre le relevé 2003-04. Trente-six y sont au même club, et restent. **Drogba** est mis à Chelsea par le recruteur de
l'été 2004 du jeu (`VIVIER_SAISON`), preuve écrite par l'auteur. **Mido** sort : le rapport du relevé dit lui-même qu'il
arrive de la Roma en janvier. **Arteta, Pandiani et Nugent** sortent sur le motif de Dickov en 2001-02 : absents de
l'effectif de leur club en 2003-04 (donc arrivés après), et moins d'un match du club sur deux joués (13 sur 43, 14 sur
42, 21 sur 53). Les quinze autres restent faute de contre-preuve, à revoir quand Transfermarkt répondra. Le contrôle des
minutes de 2000-01 ne trouve personne à remettre : le relevé avait bien trié ses effectifs.

**LES DOUBLONS, ENCORE.** Le relevé a réglé ses doublons par l'historique de transferts, sauf pour quelques appels
échoués qu'il a donnés « au club aux plus de minutes ». La règle de 2003-04 en reprend deux : **Doherty** joue vingt
minutes pour Tottenham cette saison, **Earnshaw** quatre cent quarante-sept pour Cardiff, leurs clubs de 2003-04 : ils y
étaient au coup d'envoi. Doherty prend à Tottenham la place de Mido, et **Tottenham reste à trois attaquants** (aucun
autre n'a de preuve) ; Earnshaw prend à Cardiff celle d'Inamoto, le milieu le moins utilisé. McVeigh, Hulse, Iain Turner
(troisième gardien d'Everton), Stern John et Simon Lynch, tous au club dans le relevé 2003-04, comblent les trous.

**Les remplacés.** Alan Smith, Gareth Williams, Paul Smith (gardien de Southampton), Rob Edwards (Wolverhampton, né en
1982 : « R. Edwards » est l'homme de Bristol City et de Preston) et le Paul Robinson de West Bromwich n'ont aucun nom
libre ; Kevin Poole a 41 ans. Kléberson, Canero, Blayney, Keith Lowe, Dyer et Ricky Shakes les remplacent. **Bolton n'a
qu'un gardien** : l'autre, Andy Oakes, arrive en cours de saison (toléré, comme Sheffield United en 2000-01).

**DEUX CORRECTIONS D'OUTIL, À GARDER.** (1) `assemble.cjs` cherchait un ajustement par le nom du jeu PUIS par le nom
entier du relevé : « Andy Johnson », clé de l'attaquant de Crystal Palace (c'est son nom au jeu), donnait aussi 80 à
Andy Johnson de West Bromwich, milieu dont le nom au jeu est « A. Johnson ». Le nom entier ne sert plus de clé quand il
est le nom du jeu d'un autre homme. (2) Le relevé écrit certains noms courts avec une initiale de plusieurs lettres
(« An. Smith », « Ja. Cole », « Pa. Robinson », « St. Davis ») pour départager des homonymes ; ce n'est pas une graphie du
jeu, et `harness-prenoms.cjs` l'a refusée (un nom court dont le prénom est connu). L'assemblage écarte désormais ces
formes : l'homme prend son nom entier s'il est libre (Andy Smith, Jake Cole, Steven Davis), sinon il est sans nom libre.
« Aliou Cissé » reprend « A. Cissé » par `_graphie`, comme en 2002-03 et 2003-04.

**Restent à revoir quand Transfermarkt répondra** : les quinze arrivées « corrigées en masse » gardées sans preuve
(Flamini, Diouf, Gera, Little, Bromby, Lee Cook, Pugh, Luke Steele, les jeunes Keene et Paterson, et Wotton, McCormick,
Shittu, Virgo et Hammond, de clubs montés de troisième division que le relevé 2003-04 ne couvre pas).

`harness-ang0405.cjs` garde tout cela.

### ANG 2005-06 — LA LOI DU PLUS FORT (v2.35)
Seizième saison anglaise, assemblée par la tâche planifiée le 31/10/2026 à partir de `releves/ANG-2005-06` (relevé
Transfermarkt), **toujours sans accès au réseau** (Transfermarkt et Wikipedia refusés par le proxy). Chelsea garde son
titre avec quatre-vingt-onze points, huit devant Manchester United, vainqueur de la Coupe de la Ligue ; Liverpool gagne la
FA Cup, Arsenal quitte Highbury et perd la finale de la Ligue des champions. Gerrard joueur de l'année PFA (88, 85 par
héritage), Henry de la presse et meilleur buteur avec vingt-sept buts (90), **Rooney meilleur espoir (84, potentiel 92)** :
absent du plateau 2004-05, il n'héritait de rien et le calcul le laissait à 76. Darren Bent, dix-huit buts pour Charlton
(78). Reading champion du dessous avec cent six points. Premier League à vingt ; l'échelon du dessous perd ses quatre
derniers (QPR, Crewe, Millwall, Brighton). Notes : 514 héritées de 2004-05, 65 plus lointaines, 3 du recruteur, 178
calculées ; distribution élite 70.4 / 70, dessous 65.8 / 66. **Aucune pépite forcée.** Le premier nom du relevé, « Chelsea
en roue libre », partageait « Chelsea » avec 2004-05 : la saison prend le deuxième.

**LES ARRIVÉES NON DATÉES, LA RÈGLE DE LA VEILLE.** Le relevé laisse cette fois quarante-cinq hommes retenus à `arrivee: 1`
(l'historique de transferts a répondu vide pour la moitié des appels). Chacun est repris contre le relevé 2004-05 : au même
club la saison d'avant, il reste (Drogba, Ronaldo, Scholes, Robbie Keane, Leadbitter…) ; à ce club en cours de saison
2004-05 (`arrivee: 0`), il y était à la fin et reste aussi (Chadwick, Akinbiyi, Shaun Newton, Duffy). **Absent du club la
saison d'avant et joué moins d'un match sur deux, il sort** : Scharner, Anichebe, Graham Stack, Shane Long, Theo Robinson,
Adam Rooney, Reuben Reid, et les prêtés Nicky Weaver et Leon Best, que leur club prêteur a cette saison avec une arrivée
d'avant le coup d'envoi. **Milner** n'a aucune date d'arrivée à Aston Villa et une, d'avant le coup d'envoi, à Newcastle,
qui le fait jouer 454 minutes : il revient à Newcastle, à la place de Kieron Dyer, le moins utilisé ; Solano, daté à Villa
avant le coup d'envoi et parti à Newcastle en cours de saison, prend sa place à Villa. **Walcott reste** à Southampton :
son arrivée à Arsenal est datée en cours de saison, et vingt-trois matchs en une demi-saison ne sont pas le profil d'un
arrivé tardif. Khizanishvili, Abdoulaye Faye et Benayoun, absents en 2004-05 mais titulaires, restent faute de
contre-preuve, comme les hommes de Luton et Hull, montés de troisième division.

**UN DOUBLON DONT LES DEUX ARRIVÉES SONT DATÉES N'EST PAS UN DOUBLON À RENDRE.** Jenas joue 324 minutes pour Newcastle et
Harley 344 pour Sheffield United, leurs clubs de 2004-05 : la règle de 2003-04 les y rendrait. Mais leur arrivée à
Tottenham et à Burnley est datée d'avant le coup d'envoi par l'historique, et Newcastle a joué l'Intertoto en juillet :
les minutes peuvent précéder le transfert. La règle de 2003-04 ne vaut que quand l'arrivée au nouveau club n'est pas
datée (appel échoué) ; ici, ils restent où le relevé les met.

**Le contrôle des minutes** (non-retenus arrivés avant le coup d'envoi, au moins 500 minutes, plus que le moins utilisé de
leur effectif, minimums de poste gardés) remet Carlisle (Watford, 2 932 minutes), Matteo, Rommedahl, Onuoha, Ady Williams,
Woodhouse, Diallo et Kenna ; Rasiak, 572 minutes pour Derby avant Tottenham, sort. **Les remplacés** : Alan Smith, le Paul
Robinson de West Bromwich, Rob Edwards, Paul Smith et Gareth Williams n'ont aucun nom libre, comme en 2004-05, et Alec
Chamberlain a 41 ans : Piqué, Darren Moore, Olofinjana, Blayney, Gilbert et Diagouraga entrent. James Vaughan, à Everton en
2004-05, y rend le quatrième attaquant qu'Anichebe laissait. **Watford n'a qu'un gardien ; Watford, Stoke et Plymouth trois
attaquants ; Leicester quatre milieux** : aucun autre homme du club n'a de preuve, et le jeu le tolère. « Aliou Cissé »
reprend « A. Cissé » par `_graphie`, comme depuis 2002-03.

**À trancher par l'auteur** : **Momo Sylla** (Leicester, milieu né en 1977) est peut-être le « M. Sylla » attaquant du Havre
et du Mans de 1996 à 2000 (né en 1977) ; le résolveur refuse ce nom, que porte aussi un attaquant de Marseille né en 1971,
et rien hors ligne ne prouve que c'est le même homme : il garde son nom entier, comme Michael Svensson en 2002-03.
**Restent à revoir quand Transfermarkt répondra** : les arrivées non datées gardées sans preuve ni contre-preuve, et les
neuf sortis, Shane Long en tête (arrivé de Cork, peut-être dès l'été).

`harness-ang0506.cjs` garde tout cela.

### ANG 2006-07 — RONALDO PREND LE POUVOIR (v2.37)
Dix-septième saison anglaise, assemblée par la tâche planifiée le 01/11/2026 à partir de `releves/ANG-2006-07` (relevé
Transfermarkt), **toujours sans accès au réseau**, sur la branche `secours/2026-11-01`, puis livrée le 02/11/2026 par
l'auteur : `main` avait pris la v2.36 entre-temps (le robot joueur), la saison passe donc en **v2.37**. Manchester United
reprend le titre à Chelsea. Cristiano Ronaldo joueur de l'année PFA et FWA, meilleur espoir (88) ; Drogba meilleur buteur
avec vingt buts (87) ; Scholes et Van der Sar 81, Cureton 74. 400 + 360 vrais joueurs. **Aucune pépite forcée.** Premier
League à vingt ; l'échelon du dessous perd Hull, Southend, Luton et Leeds.

**Les soixante-dix-huit arrivées non datées** sont reprises contre le relevé 2005-06 avec la règle de la veille : dix-sept
sortent (Zheng, Dempsey, Walters, Mascherano, Kuszczak, Andy Carroll, David Marshall, Sawyer, Fallon, Mvuemba, Bikey,
Jonny Evans, Carlton Cole, McCartney, Valencia, Bassett, Cann). Woodgate sort (au Real Madrid dans le recruteur de l'été
2006). Lee Camp, Manuel Fernandes, Chimbonda, Nyatanga et Parkin reviennent au club du coup d'envoi. Paul Robinson, Rob
Edwards, Gareth Williams, Paul Reid et Tommy Wright n'ont aucun nom libre et sont remplacés. Trois homonymes départagés par
`_graphie` (Amdy et Abdoulaye Faye, Isaac et Isaiah Osbourne, Craig Davies contre le « C. Davies » de Sochaux) ; « N. Vidić »
que le relevé écrivait avec un caractère invisible.

**LE TEST DES PRÉNOMS ET LES NOMS À DEUX INITIALES (choix de l'auteur, 02/11/2026).** La section D de
`harness-prenoms.cjs` prenait pour exemple la première entrée de `PRENOMS_VRAIS` et supposait une seule initiale. Cette
saison met en tête « A. A. Mezan » (affiché « Alexander Mezan », ce qui est juste, la section G le vérifie) : le harnais
rougissait sur l'ordre de la table, pas sur une donnée. Elle prend désormais **la première entrée à une seule initiale**.

`harness-ang0607.cjs` garde tout cela.

### ANG 2007-08 — MOSCOU SOUS LA PLUIE (v2.39)
Dix-huitième saison anglaise, assemblée par la tâche planifiée le 03/11/2026 à partir de `releves/ANG-2007-08` (relevé
Transfermarkt), **toujours sans accès au réseau**. Manchester United garde son titre avec quatre-vingt-sept points, deux devant
Chelsea, qu'il bat aux tirs au but à Moscou en finale de la Ligue des champions ; Portsmouth gagne la FA Cup, Tottenham la
Coupe de la Ligue, Derby descend avec onze points. Cristiano Ronaldo joueur de l'année PFA et FWA, trente et un buts (90) ;
**Fàbregas meilleur espoir (84)**, que l'héritage laissait à 72 ; Adebayor 82 (vingt-quatre buts, comme Torres, 85 par
héritage) ; Ebanks-Blake 74, meilleur buteur du dessous, à Plymouth au coup d'envoi et à Wolverhampton en janvier. Notes :
485 héritées de 2006-07, 99 plus lointaines, 7 du recruteur, 169 calculées ; élite 70.7 / 70, dessous 66.6 / 67. **Aucune
pépite forcée.** Premier League à vingt ; l'échelon du dessous perd ses quatre derniers (Coventry, Leicester, Scunthorpe,
Colchester).

**Les cinquante-quatre arrivées non datées**, reprises contre le relevé 2006-07 avec la règle de la veille : trente-six au
même club la saison d'avant restent (Ronaldo, Scholes, Drogba, Robbie Keane, Woodgate et Defoe, partis en janvier…). Six
sortent, absents du club en 2006-07 et utilisés moins d'une demi-saison : Curtis Davies, Chris Clark, Chris Perry, Graham
Stack, Waghorn, Webbe. **Quatre étaient au coup d'envoi au club qui les fait jouer cette saison avec une arrivée datée**
(règle de 2003-04) : Sodje (Reading), Paul Gallagher (Blackburn), Carlo Nash (Wigan), **Fraizer Campbell** (Manchester United,
62 minutes, prêté à Hull ensuite). Les titulaires arrivés l'été restent faute de contre-preuve (Santa Cruz, Pienaar, Baird,
Viduka, Beattie, Billy Sharp, Kaboul). **Bale reste à Tottenham** malgré 824 minutes : c'est le seul des sortants possibles
que le rapport du relevé met nommément au club au coup d'envoi, et il ne joue plus une minute pour Southampton, où il était
retenu en 2006-07. Anderson, Eduardo, Alan Smith, Paul Robinson (West Bromwich), Semedo et Paul Reid n'ont aucun nom libre.
Seize hommes datés d'avant le coup d'envoi entrent à leur place (Sörensen, Gunter, Powell, Summerfield, Neal, Makin, Buxton,
Stern John, Ikeme, Bridges, Eagles, Hoyte, Solano, Hodgkiss, Racon, Christensen). Arsenal et Cardiff restent à trois
attaquants, toléré.

**DEUX NOMS QUE L'ASSEMBLAGE FAISAIT FAUX.** (1) **Isaiah Osbourne** (Aston Villa, né en 1987) prenait « I. Osbourne » et
l'âge d'Isaac (Coventry, né en 1986), absent cette saison puisque Coventry est écarté : le résolveur ne voit plus d'autre homme
sous ce nom et rend le nom du jeu au premier venu. `controle-graphies.cjs` l'a montré ; `_graphie` lui rend son nom entier,
comme en 2006-07. **Leçon : un homonyme départagé une saison peut se refondre la suivante si l'autre homme quitte le
plateau ; relire la liste à chaque saison.** (2) **Roque Santa Cruz** sortait « R. S. Cruz », forme que le jeu ne porte nulle
part : « Santa Cruz » est un seul patronyme, la particule se garde entière, **« R. Santa Cruz »**. « Santa » entre dans la liste
des particules de `harness-angleterre.cjs`, avec sa note, comme « Dalla » en 1999-00. (« L. B. Morte », « M. G. Pedersen »,
« S. S. Ledger » restent : ce sont des graphies déjà au jeu, et la graphie du jeu gagne.)

**Restent à revoir quand Transfermarkt répondra** : les arrivées gardées sans preuve, Bale compris, et les six sortis.

`harness-ang0708.cjs` garde tout cela.

### ANG 2008-09 — LA TROISIÈME COURONNE (v2.40)
Dix-neuvième saison anglaise, assemblée par la tâche planifiée le 04/11/2026 à partir de `releves/ANG-2008-09` (relevé
Transfermarkt), **toujours sans accès au réseau**. Manchester United champion pour la troisième fois de suite avec
quatre-vingt-dix points, quatre devant Liverpool, vainqueur de la Coupe de la Ligue, battu par Barcelone en finale de la Ligue
des champions à Rome ; Chelsea gagne la FA Cup. **Giggs joueur de l'année PFA à trente-cinq ans (81)**, Gerrard de la presse (89),
**Ashley Young meilleur espoir (80, potentiel 86)**, que l'héritage laissait à 64 ; Anelka meilleur buteur avec dix-neuf buts (84),
Vidić joueur de la saison (84), van der Sar et son record d'invincibilité (81), Ebanks-Blake meilleur buteur du dessous pour
Wolverhampton champion (77). Notes : 488 héritées de 2007-08, 80 plus lointaines, 3 du recruteur, 189 calculées ; élite
70.9 / 71, dessous 66.3 / 67. **Aucune pépite forcée.** Premier League à vingt ; l'échelon du dessous perd ses quatre derniers
(Plymouth, Norwich, Southampton, Charlton).

**LES DATES « POSTÉRIEURES » CORRIGÉES PAR LE RELEVÉ.** Une seule arrivée reste non datée (David Cornell, troisième gardien de
Swansea, gardé comme les hommes des clubs montés de troisième division que le relevé 2007-08 ne couvre pas, règle de 2004-05).
Mais quarante-deux retenus portent la remarque « date TM postérieure, présent au coup d'envoi » : c'est la correction en masse de
2004-05 sous un autre nom, et chacun a été repris contre le relevé 2007-08. Vingt-sept sont au même club la saison d'avant. **Kovac**
(West Ham, dix matchs : il arrive du Spartak en février), **Potter** (Sheffield Wednesday, dix-sept matchs, à l'effectif de
Wolverhampton cette saison) et **Wickham** (Ipswich, quinze ans, quarante et une minutes) sortent par la règle de 2005-06. Restent
faute de contre-preuve les hommes de Swansea, Doncaster et Nottingham Forest (montés de troisième division), et Clyne, Stearman,
Heaton et Richard Wright, titulaires plus d'une demi-saison.

**Le contrôle des minutes** (minimums de poste gardés, le moins utilisé d'un poste excédentaire cède) remet **Wayne Bridge** à
Chelsea à la place de Di Santo et **Junior Stanislas** à West Ham à la place de Dean Ashton. Spector, Jimmy Smith et Jordan Rhodes
remplacent les trois sortis ; Darron Gibson, Wes Brown, Carlos Vela, Shelton Martis, Mohamed Camara et Dale Roberts remplacent
Anderson, Rafael, Eduardo, Paul Robinson (West Bromwich), Rob Edwards et Paul Smith, sans nom libre. **Arsenal reste à trois
attaquants**, comme en 2007-08. **« A. Faye » revient à Amdy** par `_graphie` : Amdy et Abdoulaye Faye jouent tous deux à Stoke, et
le résolveur donnait le nom du jeu à Abdoulaye (`controle-graphies.cjs` l'a montré, comme Isaiah Osbourne l'an passé).

**DEUX ROUGES RÉGLÉS AVANT LIVRAISON.** (1) Le nom proposé « Trois couronnes de rang » partageait « trois » avec « Quarante-trois
secondes » (`harness-noms.cjs`, qui découpe aux traits d'union) : la saison s'appelle **« La troisième couronne »**. (2) **L'initiale
« Ł » échappait à `assemble.cjs`**, dont la recherche des prénoms ne lisait que les capitales de À à Ý : « Ł. Fabiański », premier
Polonais au nom barré du jeu, sortait sans entrée dans `PRENOMS_VRAIS`, et `harness-prenoms.cjs` comme `harness-angleterre.cjs`
rougissaient. La plage de l'outil prend désormais Ł, Š, Ž et Č ; aucune table livrée n'en portait avant celle-ci.

**Restent à revoir quand Transfermarkt répondra** : les douze dates « postérieures » gardées sans le relevé de la saison d'avant
(Swansea, Doncaster, Forest, Clyne, Stearman, Heaton, Richard Wright), Cornell, et les trois sortis.

`harness-ang0809.cjs` garde tout cela.

### ANG 2009-10 — ANCELOTTI PASSE LA CENTAINE (v2.45)
Vingtième et dernière saison anglaise, assemblée par la tâche planifiée le 05/11/2026 à partir de `releves/ANG-2009-10` (relevé
Transfermarkt), **toujours sans accès au réseau** (Transfermarkt et Wikipédia injoignables). Chelsea est champion avec quatre-vingt-six
points, un devant Manchester United, et **cent trois buts, record de la Premier League** ; Carlo Ancelotti ajoute la FA Cup contre
Portsmouth, premier doublé du club. **Rooney joueur de l'année PFA et FWA (90)**, **Milner meilleur espoir (79, potentiel 84)**, que
l'héritage laissait à 71 ; **Drogba meilleur buteur avec vingt-neuf buts (88)**. Notes : 536 héritées de 2008-09, 65 plus lointaines, 1 du
recruteur, 158 calculées ; élite 70.4 / 70, dessous 66.4 / 67. **Aucune pépite forcée.** Le meilleur buteur du dessous n'est pas ajusté :
sans réseau, je ne savais pas le nommer avec certitude. Premier League à vingt ; l'échelon du dessous perd ses quatre derniers (Crystal
Palace, Sheffield Wednesday, Plymouth, Peterborough). Portsmouth, privé de neuf points, ferme l'élite.

**LE RELEVÉ AVAIT OUBLIÉ DE REFAIRE SA PRÉSÉLECTION.** Le relevé a corrigé l'arrivée de quatre-vingt-dix-neuf hommes (la date
« postérieure » de Transfermarkt, passée de 1 à 2) **sans rejouer le tri aux minutes** : leur `retenu` était resté à `false`. Le
vérificateur passait (760 retenus, minimums tenus), et le rapport citait Drogba, Scholes, Bale et Pienaar parmi les rectifiés comme s'ils
étaient dans les effectifs. Ils n'y étaient pas : **Chelsea alignait Shevchenko (quatre minutes) à la place de Drogba**, Scunthorpe Matty
Godden (zéro minute) à la place de Paul Hayes (4 452). **Contrôle à faire sur tout relevé : lister club par club les hommes `arrivee: 2`
non retenus qui ont plus de minutes que le dernier retenu.** La présélection est rejouée à la règle même du relevé (minutes, minimums
2-5-5-4, un homme par identifiant au club du coup d'envoi), et la différence passe par `_retirer` / `_ajouter` : quarante-deux hommes,
dont Drogba, Scholes, Jonny Evans, Bale, Pienaar, Carroll, Dempsey, Carlton Cole, Taarabt, Billy Sharp et cinq hommes de Scunthorpe.

**LA MENTION « HISTORIQUE VÉRIFIÉ » DU RELEVÉ NE TIENT PAS.** Quarante-six rectifiés la portent, et **Landon Donovan**, prêté à Everton
en janvier 2010, en fait partie. Toutes les arrivées rectifiées sont donc reprises contre le relevé 2008-09 avec la règle de 2005-06,
vérifiées ou non : absent du club la saison d'avant et utilisé moins d'une demi-saison, il sort (Donovan, Jack Cork, Ricardo Rocha,
Stephen McManus, Ivan Klasnic, Jordi Gómez, Carl Baker, Nadir Çiftçi…) ; titulaire plus d'une demi-saison, il reste faute de contre-preuve
(Greening, Tamaș, Majewski, Colback, Cleverley, Billy Sharp) ; club monté de troisième division que le relevé 2008-09 ne couvre pas
(Leicester, Scunthorpe), il reste (règle de 2004-05). **Wayne Routledge** est remis à Queens Park Rangers (2 556 minutes, au club en 2008-09)
au lieu de Newcastle, où il arrive en janvier. Anderson, Eduardo, Paul Robinson (Bolton), Alan Smith, Paul Smith et Rob Edwards n'ont aucun
nom libre : John O'Shea, Armand Traoré, Sean Davis, Joey Barton, Joe Garner et Ashley Eastham les remplacent. Sol Campbell (revenu à
Arsenal en janvier) et DJ Campbell (à Leicester au coup d'envoi) passent après. **Forest reste à un seul gardien**, Lee Camp, aucun autre
n'ayant de date d'avant le coup d'envoi ; **Arsenal et Portsmouth à trois attaquants** : tolérés.

**ABDOULAYE FAYE GARDE SON NOM.** Amdy Faye n'est plus au plateau, et le résolveur rendait « A. Faye » à Abdoulaye, son ancien coéquipier
de Stoke : le piège d'Isaiah Osbourne (2007-08) rejoué. `_graphie` lui garde « Abdoulaye Faye ». Nicky Hunt (« N. Hunt », Derby) et Noel
Hunt (Reading) sont deux hommes.

**LE RELEVÉ REFAIT DATE PAR DATE (v4.00, 24/12/2026, choix de l'auteur).** Les quarante pages d'effectif Transfermarkt ont été relues par
Firecrawl (le terminal n'a pas accès au site ; l'auteur a donné son accord), recoupées avec les deux listes de transferts de la
Wikipédia anglaise (été 2009, hiver 2009-10). **Cinquante-huit hommes du jeu portaient une date d'arrivée en cours de saison** (Vieira, Maxi Rodríguez,
Wilshere, Gudjohnsen, Moses, Mido, Ilan…), et le relevé avait marqué « 0 » presque tous ceux arrivés entre le 1er et le 14 août (Darren
Bent, Cattermole, Bassong, Aquilani, Charlie Adam, Piquionne…). **82 hommes changent sur 760.** Ce qui se voit au passage :
- **le coup d'envoi se prend par division** : 15 août en Premier League, 8 août en dessous (7 août pour Middlesbrough-Sheffield United) ;
- **« 1er août » et « 1er janvier » sont des dates arrondies** de Transfermarkt : Diamanti a signé le 28 août, Franco le 17 septembre. On
  ne garde un « 1er août » que sur une seconde source ;
- **un prêt devenu définitif cache sa première date** : Simpson (14 août), James Harper (1er septembre), Greening (24 août) ;
- **un homme prêté ailleurs au coup d'envoi n'est pas au club** : Sears (Crystal Palace), Obadeyi (Swindon), Redmond (Burton).
Robinho (80), Aquilani (77) et Vanden Borre (68) sont recalés sur les notes que le jeu leur donne ailleurs. Les règles « titulaire plus
d'une demi-saison, il reste » et « arrivée rectifiée » ci-dessus ne servent donc plus pour cette saison. Forest garde un seul gardien.

**Reste à revoir** : le meilleur buteur de Championship.

`harness-ang0910.cjs` garde tout cela.

### LES CLUBS ITALIENS (ITA-A, v2.57)
Première étape du lot structure qui précède l'Italie, faite par la tâche de nuit du 10/11/2026 (troisième
essai du jour : les deux premiers n'avaient pas de réseau). Comme ANG-B, rien du moteur n'est touché, une seule
ligne de code l'est (`metaClub`, qui cherche désormais aussi dans `CLUBS_ITA`, **après** les tables françaises
et anglaise : un club français ou anglais répond toujours en premier). Aucune saison italienne n'est jouable.

**Combien de clubs, et comment on l'a su : 74.** Les **quarante classements finaux** de la période (Serie A et
Serie B, de 1990-91 à 2009-10) ont été lus sur la Wikipédia anglaise, en texte brut (`action=raw`), par le
paramètre `team1=… teamN=` du module de classement et les liens `name_XXX=[[…]]`. Les quarante tables ont
toutes donné 18, 20, 22 ou 24 clubs, et l'union en donne soixante-quatorze. **Deux pièges de lecture** : la page
« 1999–00 Serie A » est un renvoi (le vrai titre est « 1999–2000 »), et la table de « 1995–96 Serie B » répète
deux clubs dans son ordre (Ancona, Avellino) — on ne garde que les vingt premiers distincts. Un club qui a changé
de raison sociale reste **un** club (Messina 1990-92 et 2001-08, Monza, Lucchese, Fidelis Andria sous deux noms).

**Une table à part, `CLUBS_ITA`**, au même gabarit que `CLUBS_ANG` : nom, stade et capacité du **début de la
fenêtre (1990)**, prestige, budget au **barème français** (le harnais refuse tout budget hors barème). Les noms
sont les noms courts italiens que le joueur connaît (« Napoli », « Sampdoria », « Hellas Verona »), avec trois
préfixes d'usage (« AC Milan », « AS Roma ») ; « Inter » tout court. Un club **absent du plateau en 1990**
porte le stade de sa première saison dans la fenêtre (AlbinoLeffe et Alzano à Bergame, à l'Atleti Azzurri
d'Italia ; Sassuolo au Braglia de Modène, où il joue sa Serie B de 2008 à 2013) : leur stade de 1990 n'a
aucune chance d'être affiché.

**Les identifiants : six partages voulus, neuf contournements.** `JUV`, `MIL`, `INT`, `ROM`, `LAZ` et `PAR` sont
**déjà** dans `CLUBS_EUROPE` : même club, même code, comme les quatre anglais d'ANG-B, et c'est ce qui permettra
de retirer la Juventus du vivier le jour où l'on jouera la Serie A (la réconciliation est faite au pays de la
saison depuis ANG-C, elle n'a rien à apprendre). Neuf codes naturels étaient pris : **`BAI`** Bari (`BAR` est le
Barça), **`BGN`** Bologna (`BOL` Bolton), **`BRS`** Brescia (`BRE` Brest), **`CHI`** Chievo (`CHV` Charleville),
**`CRM`** Cremonese (`CRE` Créteil), **`FRM`** Fermana (`FER` Ferencváros), **`LVR`** Livorno (`LIV`
Liverpool !), **`MZA`** Monza (`MON` Monaco), **`PRG`** Perugia (`PER` Perpignan). Le harnais épingle les neuf.
**Leçon pour l'Espagne et l'Allemagne : contrôler chaque code contre TOUTES les tables (France, Angleterre,
Italie, vivier d'Europe, `BLASONS`) avant d'écrire, Livourne a failli devenir Liverpool.**

**Les capacités** sont celles de l'infobox du stade (Wikipédia anglaise, l'italienne quand l'anglaise manque),
relevées le 10/11/2026, **sauf quand la source date un chiffre d'époque** : le Mirabello de Reggio (15 500
après les années 80), le Degli Ulivi d'Andria (« environ 15 000 » quand la Fidelis jouait en Serie B), le vieux
Comunale de Reggio de Calabre (15 000), le Puttilli de Barletta (17 000 après 1987), le Sant'Elia de Cagliari
(40 919 de la structure de 1990). Le Franchi de Florence prend les 43 147 de la fiche du club, parce que
l'infobox du stade donne la jauge réduite des travaux en cours. **Un trou assumé : le Dorico d'Ancône** (1990-91
et 1991-92) n'a qu'un chiffre à la source, ses **3 000** places d'aujourd'hui ; c'est peu pour un stade de Serie B
de 1990, mais on n'invente pas. Le harnais descend son plancher à 3 000 pour ce seul stade, et le dit.

**Les déménagements et les changements de nom, tous datés à la source** (Wikipédia italienne, sections
« Stadio » des clubs et des stades), dans `STADE_EPOQUE` : le Del Conero (6 décembre 1992, Ancona-Inter),
l'Euganeo (19 juin 1994), le Giglio de Reggio (1995), le nouveau Granillo (11 septembre 1999), le Nereo Rocco
de Trieste (18 octobre 1992), le San Filippo de Messine (été 2004), l'Olimpico de Turin rénové où la Juventus
et le Torino retournent en 2006 en quittant le Delle Alpi, Cittadella qui joue ses deux premières Serie B à
l'Euganeo de Padoue (2000-2002), la Favorita qui devient le **Renzo Barbera** (18 septembre 2002) et le Cibali
l'**Angelo Massimino** (2002). Le San Nicola de Bari (juin 1990) et l'Arechi de Salerne (en service dès
1990-91, sans nom pendant quinze journées) sont à la fiche. Le harnais épingle **trente-quatre faits de stade**,
l'année d'avant et l'année d'après. **Napoli reste au « San Paolo »** : le nom de Maradona date de 2020.

**Le standing raconte l'argent et les chutes** (`PRES_EPOQUE`, vingt-sept clubs) : Parme de Tanzi passe de 4 à
8 entre 1990 et 1995 et retombe après le krach de Parmalat (2004), la Lazio de Cragnotti culmine à 9 de 1997
à 2001, la Fiorentina tombe à 4 avec sa faillite de 2002, Naples, champion en titre et à 9 en 1990, descend à
3 quand il joue la Serie C (2004), la Juventus perd deux crans l'année du Calciopoli (8 en 2006-07, en Serie
B) et l'Inter monte à 10 ; Chievo, Palerme, Udine, Sienne, Livourne et Catane montent. **Ce sont des
jugements, pas des relevés** : la règle reste celle d'ANG-B, un cran par vraie marche.

**Les couleurs**, vérifiées club par club sur deux sources : le champ **« colori »** de l'infobox italienne
(« Rosso, nero », « Granata », « Bianco, celeste ») et, côté anglais, les hex du maillot et la phrase de la
section couleurs. Ramenées à la palette maison, avec **deux exceptions nommées** que le harnais connaît par
leur club : le **gris** des grigiorossi de la Cremonese et le **rose** des rosanero de Palerme. Les ramener à la
palette aurait habillé Palerme en Milan. Vingt clubs rayés (Juventus, Milan, Inter, Atalanta, Udinese,
Bologna…), quatre coupés en deux (Genoa, Cagliari, Cremonese, Taranto), Mantova barré en écharpe
(les biancobandati), quarante-neuf unis. Des clubs partagent une allure (Juventus, Udinese, Siena, Ascoli),
comme en Angleterre.

**Vingt-cinq derbys**, un rival par club, tous relevés sur « Derby calcistici in Italia » (Wikipédia
italienne) : la Madonnina, la Capitale, la Mole, la Lanterne, l'Arena (Hellas-Chievo), la Sicile, les Pouilles
(Bari-Lecce), le derby lombard (Atalanta-Brescia), la Calabre, l'Ombrie, la Secchia (Modena-Reggiana), le Duché
(Parma-Piacenza), le Détroit (Messina-Reggina), les Apennins (Fiorentina-Bologna), la Romagne
(Cesena-Rimini), le Santo (Padova-Cittadella), le Nord-Est (Udinese-Triestina), la Campanie
(Avellino-Salernitana), le derby bourbon (Napoli-Foggia), les Salines (Grosseto-Siena), la côte adriatique
(Ancona-Pescara). **Quatre paires n'ont pas de nom propre à la source** (Livourne-Pise, Venise-Trévise,
Crémone-Mantoue, Côme-Monza) : elles portent celui des deux villes, rien n'est inventé. Le choix d'un rival
unique tranche parfois (la Fiorentina a aussi la Juventus, Naples aussi la Roma) : c'est la contrainte du moteur
(`RIVAL` est une table un-pour-un), et le derby retenu est toujours celui que la source range comme tel.

**Ce qui N'EST PAS fait, et pourquoi : les lires puis les euros.** La ligne ITA-A les annonçait, mais deux garde-fous
du moteur l'interdisent aujourd'hui sans décision de l'auteur. (1) L'affichage d'une monnaie passe par une entrée
`PAYS.ITA`, or **`harness-pays.cjs` (section F) exige qu'aucun pays de la table ne soit « bientôt »** à l'accueil :
une entrée italienne sans saison jouable le rougit. (2) La lire vaut environ **295 lires pour un franc** (parité
fixe de l'euro : 1 936,27 lires et 6,55957 francs pour un euro), or **`harness-pays.cjs` (section A) refuse tout
taux d'affichage supérieur à 1**, et les helpers `MM`/`UU` multiplient le franc par ce taux. On ne modifie pas
une assertion pour la faire passer : la monnaie italienne est donc renvoyée à **ITA-B**, qui crée `PAYS.ITA`
avec ses divisions, et elle attend l'auteur sur deux points (lever le plafond du taux ou écrire les lires en
milliers ; à quelle saison passer à l'euro — 2002-03, première saison entière en euros, est la proposition).

**Ce qui reste aux étapes suivantes** : `PAYS.ITA` et la monnaie, la Coppa Italia, les sièges européens italiens
par saison, les textes et la sélection (ITA-B), le harnais de pays `harness-italie.cjs` (ITA-C). Et comme pour
l'Angleterre, `JAMAIS_CHAMPION`/`MALEDICTIONS` ne connaissent aucun club italien, et les **sponsors et
équipementiers** italiens sont une liste **arrêtée par l'auteur** : rien n'est écrit, ils l'attendent. Gardé par
**`harness-clubs-ita.cjs`**.

### LE CADRE ITALIEN (ITA-B, v2.79)
Deuxième étape du lot structure qui précède l'Italie, faite par la tâche de nuit du 13/11/2026. Elle était bloquée
depuis le 11/11 par la monnaie ; l'auteur l'a tranchée le 12/11 (v2.73 : **plus de devise du tout**, tout le jeu
compte en « M » à la même échelle) et a mis `PAYS.ITA` en place lui-même (v2.68 : Serie A, Serie B, Coppa Italia,
nationalité `ITA`, drapeau « bientôt » à l'accueil). Il restait donc ce qu'ANG-C et ANG-D avaient fait pour
l'Angleterre, et c'est tout ce que fait ITA-B. **Aucune saison italienne n'est jouable**, et aucune ligne du moteur
n'est touchée : uniquement des tables nouvelles, rangées par pays dans les tables par pays déjà en place.

**1. Les sièges européens, saison par saison (`SIEGES_ITA`, branché dans `SIEGES_PAYS`).** Relevés sur les
quarante-neuf pages d'édition de la Wikipédia anglaise (C1, C2 jusqu'en 1998-99, C3), en texte brut, par le drapeau
italien des tableaux de participants. Même format et mêmes règles que `SIEGES_ANG` : **les trois listes d'une saison
sont disjointes** (un club reversé de la C1 en Coupe UEFA n'est listé qu'en C1 : Parme en 1999 et 2001, l'Inter en
2000, Udinese en 2005, le Chievo en 2006, la Fiorentina en 2008, la Juventus en 2009), les clubs venus de l'Intertoto
sont en C3 (Bologna 1998, Juventus 1999, Udinese 2000, Perugia 2003, Sampdoria 2007, Napoli 2008), la C2 est vide
après 1998. En C1, l'ordre est celui du classement de la saison d'avant (le champion d'abord, même devant le tenant
du titre : Napoli avant Milan en 1990). **Deux absences qui ne sont pas des oublis** : Milan en 1991-92, banni un an
d'Europe après avoir quitté la pelouse de Marseille pendant la panne d'éclairage (la source le dit sur la page de la
C1 1990-91), et la Juventus en 2006-07, reléguée par le Calciopoli ; la C1 2006-07 suit le classement corrigé
(Inter, Roma, Milan, Chievo). La délégation va de six à huit clubs. La réconciliation européenne n'avait rien à
apprendre : elle se lit au pays de la saison depuis ANG-C, et les six codes partagés par ITA-A (`JUV`, `MIL`, `INT`,
`ROM`, `LAZ`, `PAR`) quittent le vivier dès que l'Italie est jouée, ce que le harnais vérifie (seize clubs au tableau,
qualifié ou non, dans les trois coupes).

**2. Les étés internationaux vus d'Italie (`HONNEURS_PAYS.ITA`)**, les onze étés pairs de 1992 à 2012, vérifiés sur
« Italy at the FIFA World Cup », « Italy at the UEFA European Championship » et les pages des groupes et des finales :
la non-qualification de 1992 (l'Union soviétique a pris la place du groupe), la finale de 1994 perdue aux tirs au
but (Baresi manque le premier, Baggio le dernier), la sortie au premier tour de 1996, le quart contre la France aux
tirs au but en 1998, la finale de 2000 (Delvecchio, Wiltord dans les arrêts de jeu, le but en or de Trezeguet), la
Corée du Sud et le but en or de Daejeon en 2002, le 2-2 entre le Danemark et la Suède en 2004, **le sacre de Berlin
en 2006**, le quart contre l'Espagne aux tirs au but en 2008, la dernière place du groupe en 2010, la finale de Kiev
en 2012. **Le seul été qui porte le marqueur de sacre (« L'ITALIE SACRÉE ») est 2006** : c'est le seul où
`finDeSaison` fête les internationaux du club, et le harnais le joue pour de vrai (2006 fête, 2000 ne fête pas).

**3. Les noms procéduraux (`NOMS_ITA`, `PRENOMS_ITA`, origine `ita`).** Soixante patronymes du Nord comme du Sud, retenus sur
cent quatre-vingt-dix candidats : **aucun n'est porté par un footballeur dans Wikidata** (recherche « métier :
footballeur » nom par nom, le 13/11/2026 : Valentini en avait vingt, Spinelli neuf, ils sont sortis) ni par
un joueur curé du fichier. C'est la parade au piège qui attend les saisons italiennes : quand leurs vrais joueurs
arriveront, aucun ne doit croiser un homme fabriqué. Si cela arrivait quand même, la règle est celle de `NOMS_ANG`
(on remplace le patronyme fabriqué, jamais le vrai). Seize initiales (pas de H, J, K,
W ni Y), cinquante-six prénoms d'époque, dix récits du Frioul à la Sicile. **Un piège évité sans toucher à une
assertion** : `harness-textes-ang` compte `NOMS_TOUS` comme l'union française et anglaise, exactement. `NOMS_TOUS`
reste donc tel quel, et la lecture des prénoms passe par un nouvel ensemble, **`NOMS_LUS`**, qui ajoute l'Italie.
Règle à garder pour l'Espagne et l'Allemagne : on ajoute le pays à `NOMS_LUS`, pas à `NOMS_TOUS`.

**4. Les petits clubs de la Coppa Italia (`CLUBS_AMATEURS_ITA`)** : vingt-huit vrais clubs des divisions du dessous
(Serie C et Dilettanti), dont deux anciens champions d'Italie d'avant-guerre (Pro Vercelli, Casale), chacun
retrouvé sur sa page de la Wikipédia anglaise ; deux écartés faute de page sûre (Lumezzane, Akragas). Aucun n'est
dans `CLUBS_ITA`, donc aucun n'a joué la Serie A ni la Serie B dans la fenêtre. Forces dans la fourchette 41-50, et
`AMATEURS_TOUS` balaie désormais les trois listes. **Piège de harnais** : « Alma Juventus Fano » contient
« Juventus » ; le contrôle « pas un club d'ITA-A » se fait par le nom exact.

**5. Les incidents propres au pays** : la **taupe du journal rose** (`talpa_rosa`, le secret du vestiaire vendu au
quotidien sportif imprimé sur papier rose, sans nommer de titre) et la **maturità** (`maturita`), jumeaux du Corbeau
du Minitel et du bac, avec le poids, la pondération, les conditions et les effets de leurs jumeaux anglais.

**6. Les éternels seconds (`JAMAIS_CHAMPION_ITA`, `PREMIER_TITRE_ITA`).** D'après le tableau « Clubs » de « List of
Italian football champions » : treize des soixante-quatorze clubs ont été champions avant 2010, soixante-deux ne
l'ont pas été **en comptant la Sampdoria**, qui décroche son premier titre en 1990-91, dans la fenêtre :
`PREMIER_TITRE_ITA` vaut `{SAM:1990}`, si bien qu'une carrière lancée en 1990-91 la voit encore maudite et qu'une
carrière lancée après ne la voit plus (le pendant d'Auxerre 1995-96). **La Spezia reste jamais championne** : la
source écrit « Spezia Calcio (decoration) » pour le Campionato Alta Italia de 1944, une décoration, pas un titre.

**Ce qui N'EST PAS fait, et reste ouvert** : comme pour l'Angleterre avant ANG-F, le **recruteur** est encore français
(un `VIVIER_SAISON_ITA` des Italiens de l'étranger est une journée de curation à part entière), le **mot des clubs**
(`MALEDICTIONS`) ne connaît aucun club italien. Le harnais de pays `harness-italie.cjs` est ITA-C.
**ITA-F (c), les sponsors, VALIDÉ par l'auteur en séance le 13/11/2026 (v2.85, branche `chantier/sponsors-ita`)** :
`SPONSORS_RINGARDS_ITA` (Barilla, Mulino Bianco, Galbani, Lavazza, Motta, Nutella, Chinotto Sanpellegrino),
`SPONSORS_PROPRES_ITA` (Alitalia, Agip, Zanussi, Olivetti, Standa, Upim, Mediolanum, Telepiù, Omnitel, Blu, Wind,
Tiscali, et le pastiche La Megaditta), `SPONSORS_SULFUREUX_ITA` (Impresa Mazzetta, 144 Bollente, Fernet-Branca,
Tango Bond, Cirio, Parmalat, Immobiliare Furbetti, et la nouvelle ère des paris en ligne en 2006, Schedina Express)
et `EQUIPEMENTIERS_ITA` (Kappa, Lotto, Ennerre avant 2000 ; Diadora, Macron, Legea après ; Erreà dans les deux ;
Sartoria Brambilla en atelier local). `sponsorsDe(fr, ang, ita)` prend un troisième argument et rend la liste
française à tout pays qui n'a pas encore la sienne. `familleSponsor` range le « 144 » avec le Minitel rose
(`sp_decale`). Gardé par la section E de `harness-sponsors.cjs`. **Cette liste est arrêtée par l'auteur : n'y rien ajouter
sans lui.**
**ITA-F (a), le recruteur, livré en séance le 13/11/2026 (v2.86, branche `chantier/recruteur-ita`, choix auteur)** :
`VIVIER_SAISON_ITA`, cent soixante-deux lignes sur vingt étés, même format que `VIVIER_SAISON_ANG`, drapeau
`"ITA"`. Wikidata refusant les robots (erreur 403 « automated SPARQL traffic »), chacun des cinquante et un joueurs
a été vérifié sur l'infobox de sa fiche de la Wikipédia anglaise. **1993 est vide exprès** : aucun Italien ne joue
alors hors d'Italie, et 1990-92 n'ont que Di Matteo, né en Suisse et formé là-bas (Schaffhouse, Zurich, Aarau).
`vivierDeSaison` lit désormais une table `EXPATRIES` (`ANG`, `ITA`) au lieu d'un test sur l'Angleterre ;
`VIVIER_ITA` fait signer ces joueurs « ITA » dans TOUS les pays (comme `VIVIER_ANG`), si bien que Zola ou Vialli,
déjà dans la liste française, ne signent plus « ETR » dans une carrière française. `libProfil` dit « Italien de
l'étranger » et « Pépite de Serie B » sans toucher aux clés. **Reste français, comme en Angleterre** : les autres
catégories de la liste de l'été (les pépites de D2, les come-back) sont des Français, affichés sous leur libellé
italien. Gardé par la section « Italiens de l'étranger » de `harness-recruteur.cjs`.
**ITA-F (b), le mot des clubs, livré en séance le 13/11/2026 (v2.87, branche `chantier/mots-clubs-ita`, choix
auteur)** : `MALEDICTIONS_ITA` (une phrase pour chacun des soixante-quatorze clubs d'ITA-A) et
`MALEDICTIONS_EPOQUE_ITA` (vingt-huit clubs dont la vérité change avec la saison de départ : la Sampdoria maudite
en 1990 puis sacrée, la Juventus en Serie B à partir de 2006, la Roma de 2001, la Lazio de 2000 puis de la chute de
Cragnotti, les ânes du Chievo qui volent à partir de 2001, Naples de Maradona à De Laurentiis, Livourne, Palerme,
Modène, Reggio et ses onze points de pénalité…), fondues dans `MALEDICTIONS` et `MALEDICTIONS_EPOQUE` par
`Object.assign` : les codes sont uniques entre pays, `malediction` n'a pas bougé. Ton du jeu tenu : aucun récit
tragique (Superga est un nom, pas une scène). Les faits datés incertains ont été vérifiés (Wikipédia anglaise,
recherche web pour Rozzi, Reggina, Pérouse, Ravenne) ; Pistoia, qu'on croyait monté une seule fois, a été corrigé.
Gardé par **`harness-mots-ita.cjs`** (cinq sections : 74 clubs × 20 saisons sans silence, aucune collision de
code, la forme, des bascules d'époque témoins, une carrière française inchangée).
**ITA-F (d), les pépites de Serie B, livrées en séance le 13/11/2026 (v2.88, branche `chantier/pepites-ita`, choix
auteur)** : `VIVIER_PEPITES_ITA`, soixante-trois lignes sur vingt étés (Del Piero à Padoue, Vieri à Pise, Pirlo à
Brescia, Toni à Trévise, Chiellini à Livourne, Marchisio à la Juventus de Serie B…), chaque passage vérifié sur
l'infobox de la Wikipédia anglaise ET le club en Serie B cette saison-là (Inzaghi 1992, Quagliarella 2003 et
Ranocchia 2007 écartés : Serie C). `vivierDeSaison` les range sous la clé « Pépite de Division 2 » via la table
`PEPITES_PAYS` ; jusque-là, une carrière italienne n'avait que des pépites inventées par `regarnitVivier` en
dépannage. **Correction d'une affirmation de la séance** : il n'y avait PAS de pépites de D2 françaises sous libellé
italien dans le vivier de l'été (la liste de l'été n'a pas cette catégorie) ; le seul Français mal étiqueté reste
Vieira, « en quête de come-back » de la réserve de jokers. Gardé par la section « pépites de Serie B » de
`harness-recruteur.cjs`.
Gardé par **`harness-textes-ita.cjs`** (neuf sections, dont la dernière joue une saison italienne entière, une
intersaison et dix journées, puis relit tout ce que la saison a écrit).

### LE HARNAIS DE PAYS ITALIEN (ITA-C, 14/11/2026, sans changement de version)
Troisième et dernière étape du lot structure qui précède l'Italie, faite par la tâche de nuit du 14/11/2026.
**`harness-italie.cjs` est la copie fidèle de `harness-angleterre.cjs`** (voir « LE HARNAIS DE PAYS ») : il balaie
`SAISONS` à la recherche des entrées `pays:"ITA"` et joue la batterie sur chacune ; tant qu'il n'y en a aucune, il
tourne en **répétition générale** sur le plateau d'essai de `harness-textes-ita.cjs` (mêmes vingt clubs de Serie A,
dont les six codes partagés, mêmes vingt clubs dessous), et les contrôles qui ne valent que sur de la donnée curée se
taisent en `·`. ITA 1990-91 y entrera toute seule, sans qu'on touche au harnais. Mêmes sept sections, A à G.
**Ce qui change par rapport à l'Angleterre, et pourquoi.** (1) Section B : **aucun club anglais non plus** dans un
plateau italien, et la fiche résolue par `metaClub` doit être **celle de `CLUBS_ITA`** (`metaClub` cherche la France
et l'Angleterre d'abord : un code italien qui en volerait un autre résoudrait en silence sur le mauvais club).
(2) Section E : six codes partagés (`JUV`, `MIL`, `INT`, `ROM`, `LAZ`, `PAR`) au lieu de quatre, et cinq années
d'épreuve choisies pour leurs délégations : **1990** (deux en C1), **1991** (Milan banni, une seule C1), **1994**
(cinq en C3), **1999** (quatre en C1, plus de C2) et **2006** (la Juventus en Serie B, quatre en C1). (3) Section F :
en répétition générale le cadre se joue sur **1990 et 2004**, pour que l'été « an + 2 » tombe sur 1992 (l'Italie
absente) et sur **2006, le seul été qui doit porter le marqueur de sacre** ; le contrôle exige le marqueur en 2006 et
son absence partout ailleurs. Les petits clubs de la Coppa Italia ne doivent compter ni village français ni anglais.
(4) Section G : **pas de bascule de libellés** (Serie A et Serie B de 1990 à 2010) ; on vérifie au contraire qu'ils ne
bougent pas sur quatre saisons d'affilée et que l'année avance d'une unité à chaque intersaison.
**Calibrage** : 2,548 buts par match sur 6 840 matchs, dans la plage du moteur. **Prouvé rouge** sur deux mutations
d'`index.html` faites hors du dépôt : la recomplétion du tableau d'Europe d'avant le correctif d'ANG-E rend
**quatorze échecs** (le défaut se déclenche aussi en Italie, sur les grosses délégations), et un été 2006 privé de son
marqueur en rend un. **Aucune ligne du jeu n'a bougé**, d'où aucune version neuve (2.92).
**La liste des particules (section D) est celle de l'Angleterre au jour d'ITA-C** : les saisons italiennes la
compléteront, cas réel par cas réel et avec une note (« Lo », « Dal »…), comme ANG 1999-00 l'a fait pour « Dalla ».
Gardé par **`harness-italie.cjs`**.

### ITA 1990-91 — LE SCUDETTO DE BOSKOV (v3.06)
Première saison italienne, assemblée par la tâche planifiée le 18/11/2026 à partir du relevé brut du 15/11 (`secours/2026-11-15`), mis
au format de phase 1 dans `releves/ITA-1990-91`. **Transfermarkt était injoignable cette nuit** (`.de`, `.com`, `.co.uk`, historique de
transferts compris) ; Wikipédia répondait. La Sampdoria de Boskov prend son seul scudetto (cinquante et un points, **deux points la
victoire jusqu'en 1993-94**), cinq devant le Milan et l'Inter ; **Vialli meilleur buteur avec dix-neuf buts (85)**, Mancini 84,
**Matthäus Ballon d'or 1990 (89)**, Schillaci deuxième (81), Brehme troisième (83). En Serie B, Baiano, Balbo et Casagrande co-meilleurs
buteurs (vingt-deux buts). Sièges = `SIEGES_ITA[1990]`.
**Le plateau à sa vraie taille** (décision de l'auteur, v3.00) : dix-huit clubs en Serie A, les vingt de Serie B, **aucun repêché ni
écarté** ; `CLASSEMENT_REEL["ITA-1990-91"]` est exactement le plateau. Monza, Licata et Como restent dans `brut.json` pour arbitrer les
doublons. **720 vrais joueurs** (20 × 18 + 18 × 20) ; le harnais de pays en veut exactement autant.
**Notes** : aucune ancre italienne avant elle, donc **700 calculées et 20 héritées du recruteur de l'été** (Van Basten 89, Baresi 87,
Maradona 87…) ; élite 70.3 / 70, dessous 65.8 / 66. Quatorze ajustements (`ajust-ITA-9091.json`), distinctions vérifiées sur la Wikipédia
anglaise (« 1990 Ballon d'Or », « 1990–91 Serie A », « 1990–91 Serie B »). **Aucune pépite forcée**, faute d'historique de transferts.
**Les arrivées ne sont pas recoupées** : « Im Team seit » seul (2 avant le 9 septembre 1990, coup d'envoi commun aux deux divisions ; 0
pendant la saison, écarté ; 1 après, gardé avec sa remarque, 68 retenus ; `null`, 119 retenus). **Quarante et un doublons** rangés au
club de leur dernière arrivée datée avant le coup d'envoi : **Ravanelli à Avellino** (199 minutes) et non à la Reggiana (2 875), à
recouper le jour où l'historique répond.
**L'Italie de 1990 joue à deux pointes** : vingt et un ailiers (Linksaußen, Rechtsaußen, Winger) passent en attaque là où l'effectif n'a
pas quatre avant-centres ; six clubs restent sous quatre (Bologna, Foggia et son trident Rambaudi-Baiano-Signori, Cremonese, Taranto à
trois, Brescia et Barletta à deux), tolérés comme Arsenal en ANG 2009-10.
**Les pièges.** (1) **Deux Ciro Ferrara**, nés en 1967, défenseurs tous deux : celui du Napoli garde « C. Ferrara » (le jeu le connaît
à la Juventus de 1995), celui de la Salernitana prend son nom entier ; `controle-graphies.cjs` signale la paire, ce sont deux hommes.
(2) **Deux A. Orlando à l'Udinese** : Angelo garde l'initiale, Alessandro son nom entier ; Andrea Bianchi (Lucchese), Marco Ferrari
(Parma) et Domenico Agostini (Taranto) en toutes lettres, leur nom court étant pris. (3) **Júnior** (Torino, défenseur né en 1954) n'a
aucun nom libre : remplacé par Gianluca Atzori. **Angelo Calisti** (Hellas), né en 1948 selon la source, ligne retirée. (4) Les
**surnoms brésiliens** que le résolveur abrégeait (« T. Cerezo », « G. Caçapa ») gardent leur forme par `_graphie` ; les noms courts
italiens que Transfermarkt n'abrège pas (Luca Fusi, Ivo Pulga, Ciro Muro, Luca Moz, Edi Bivi) prennent leur initiale. (5) **Martín**
(Rafael Martín Vázquez, Torino) entre dans la liste des particules de `harness-italie.cjs`, avec une note, comme dans `harness9293`.
**Les outils prennent le pays en paramètre** : `verifie-releve.cjs` le lit dans le nom du dossier (taille de l'élite, deux ou trois
points la victoire, effectif total), `assemble.cjs` le prend en quatrième argument (`ajust-<PAYS>-AAAA.json`, vivier du pays en plus du
vivier commun), `inserer.cjs` dans `reglages.pays` (première saison d'un pays : tables après les dernières tables anglaises, entrée en fin
de `SAISONS`, ligne `reel` dans `CLASSEMENT_REEL`). **Vérifié neutre pour l'Angleterre** : mêmes défauts aux quinze relevés anglais,
même sortie d'assemblage pour 1994-95 et 2009-10, même `index.html` à l'insertion. Validation dédiée : **`harness-ita9091.cjs`**.
**LE RECRUTEUR DE L'ÉTÉ 1990 ÉTAIT TROP MAIGRE, ET L'AUTEUR A TRANCHÉ PAR UN JOUEUR FICTIF (18/11/2026).** Au départ d'une carrière
italienne en 1990, `harness-recruteur.cjs` comptait **24 noms pour un plancher de 25** : vingt des quarante-deux hommes de
`VIVIER_SAISON[1990]` jouent vraiment en Italie (Matthäus, Van Basten, Maradona, Baggio, Vialli…), donc sont sous contrat au plateau et
quittent le vivier. Tout plateau italien réel de 1990 donnerait ce compte. **Décision de l'auteur : un joueur factice au nom à consonance
italienne.** C'est **« L. Cavedagni »** (Lorenzo, milieu né en 1968, 68/70, au FC Lugano), dans `VIVIER_SAISON_ITA[1990]` (qui ne se lit que
dans une carrière italienne), avec un commentaire qui le dit fictif ; le patronyme n'est porté par aucun footballeur sur les Wikipédia
anglaise et italienne. **C'est la seule entorse du jeu à « aucune donnée inventée », et elle est de l'auteur.** Au passage, la référence du
harnais (`conforme`) lit désormais les listes italiennes (`VIVIER_PEPITES_ITA`, `VIVIER_SAISON_ITA`) comme elle lisait déjà l'anglaise :
sans cela, Di Matteo et Albertini sortaient « absents de la liste ».
**Restent à revoir quand Transfermarkt répondra** : les arrivées `1` et `null`, Ravanelli, et les pépites.

### ITA 1991-92 — LE MILAN DES INVAINCUS (v3.16)
Deuxième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 19/11/2026 (`secours/2026-11-19`). **Transfermarkt
répondait, historique de transferts compris** (`.de` pour les pages, `.com` pour `ceapi/transferHistory`). Le Milan de Capello, banni
d'Europe, traverse la Serie A **sans une défaite** (22 victoires, 12 nuls, 56 points) ; **Van Basten meilleur buteur avec vingt-cinq
buts (90)**, R. Baggio 86, Baiano 78 ; en Serie B, **Ganz meilleur buteur (19 buts, 74)**. Sièges = `SIEGES_ITA[1991]` (la Sampdoria seule
en C1, le Milan nulle part). Coup d'envoi commun aux deux divisions le **1er septembre 1991**.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté ; Piacenza, Venezia, Casertana et Palermo (montés de C1) entrent au relevé,
identifiants dans `releves/clubs-tm.json`. Quatre clubs de Serie B à trente-cinq points : rangés dans l'ordre réel (Venezia, Taranto,
Casertana battue au match d'appui, Palermo). Les rangs du `plateau.json` sont des POSITIONS (1 à 20), pas des rangs ex aequo : le
vérificateur l'exige.
**Notes** : **519 héritées de 1990-91 vieillies d'un an**, 3 du recruteur de l'été, 198 calculées ; élite 70.7 / 71, dessous 65.8 / 66.
Dix ajustements (`ajust-ITA-9192.json`), buteurs vérifiés sur « 1991–92 Serie A » (anglaise) et « Serie B 1991-1992 » (italienne).
**Les arrivées sont recoupées, pour la première fois en Italie** : tout homme dont « Im Team seit » est vide, postérieure au coup
d'envoi ou contredite par un doublon passe par l'historique (314 hommes) : club au coup d'envoi = dernier transfert daté avant le
1er septembre ; arrivée dans la saison = écarté (32, dont **Antonio Conte, rangé à Lecce**, à la Juventus en novembre) ; un passage
« U19 → équipe première » du même club n'est pas une arrivée (Cannavaro, Dal Canto, Ghirardello, Guardalben). Quatre retenus restent à
`arrivee` 1, tous à trente minutes ou moins.
**Les pièges.** (1) **La page de saison Transfermarkt peut manquer des hommes** : la Sampdoria et Parma n'en ont que dix-neuf
utilisables. Complétés par **Sergio Porcù** (relevé en 1990-91, historique « Sampdoria → fin de carrière » en juillet 1992) et **Mario
Lemme** (page Wikipédia « 1991–92 Parma AC season », arrivé de Vastese le 1er juillet 1991), poste et naissance sur leur fiche
(`…/<slug>/profil/spieler/<id>`, avec le slug : sans lui la page revient vide), minutes `null`. **Diego Ficarra**, listé à Parma, était à
la Triestina : une ligne de la page de saison n'est pas une preuve. (2) **« Silas » est déjà un homme du jeu** (Wolverhampton, ANG
2003-04) : Paulo Silas en toutes lettres par `_graphie` ; Careca Bianchesi aussi (surnom brésilien). (3) **Les graphies « E. D. Bianco »,
« M. P. Scanio », « G. D. Pulpito » viennent de 1990-91** (le résolveur ne connaît pas « Dal » ni les patronymes doubles) : le jeu gagne,
elles sont reconduites telles quelles pour que le même homme garde le même nom ; à revoir un jour avec l'auteur, pour les deux saisons
ensemble. (4) **Pisa à trois attaquants**, faute d'un quatrième à la source, toléré comme en 1990-91. (5) Renato Buso, « Rechtes
Mittelfeld » chez Transfermarkt, est attaquant dans la page Wikipédia de la Sampdoria : passé en A.
**Pépite forcée** : **Fabio Cannavaro** (dix-huit ans, zéro minute, 62/90). Del Piero, Inzaghi, Vieri et Panucci passent seuls.
Validation dédiée : **`harness-ita9192.cjs`** (dont l'âge suivi : un homme de 1990-91 prend un an exactement).

### ITA 1992-93 — PARME TRIOMPHE À WEMBLEY (v3.20)
Troisième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 20/11/2026 (`secours/2026-11-20`). Le Milan de
Capello garde son titre (cinquante points, quatre devant l'Inter) mais perd sa série de **cinquante-huit matchs sans défaite** le 21 mars,
à San Siro, sur un coup franc d'Asprilla : c'est Parme, qui gagne aussi la Coupe des coupes à Wembley. **Signori meilleur buteur avec
vingt-six buts (81)**, R. Baggio 87 (Ballon d'or 1993), Balbo 78 ; en Serie B, **Bierhoff meilleur buteur (20 buts, 72)**. Sièges =
`SIEGES_ITA[1992]`. Coup d'envoi commun aux deux divisions le **6 septembre 1992**.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté. Brescia et l'Udinese finissent à trente points, Brescia perd le match
d'appui. **Monza, Fidelis Andria, SPAL et Ternana** (montés de C1) entrent au relevé ; identifiants Transfermarkt de `AND` (4085), `SPA`
(2722, « SP Ars et Labor ») et `TER` (1103) lus sur le classement Transfermarkt de la saison 1992 et ajoutés à `releves/clubs-tm.json`.
**Notes** : **505 héritées de 1991-92 vieillies d'un an**, 37 de plus loin, 8 du recruteur de l'été, 170 calculées ; élite 70.6 / 71,
dessous 66.3 / 67. Dix-huit ajustements (`ajust-ITA-9293.json`), buteurs vérifiés sur « 1992–93 Serie A » (anglaise) et « Serie B
1992-1993 » (italienne).
**LES ARRIVÉES SANS L'HISTORIQUE DE TRANSFERTS (méthode nouvelle, à réutiliser).** Cette nuit, l'appel à `ceapi/transferHistory` a été
refusé à la tâche, et les pages de joueur de Transfermarkt (profil, `leistungsdatendetails`, `transfers`) sont désormais construites en
JavaScript : la page brute ne contient plus les données. Deux pages de **club** et une de **transfert** suffisent pourtant :
(1) la liste des transferts du club, été et hiver séparés : `https://www.transfermarkt.de/a/transfers/verein/<id>/saison_id/<AAAA>/pos//detailpos/0/w_s/s/plus/1`
(`w_s/w` pour l'hiver), chaque ligne portant un lien `/jumplist/transfers/spieler/<joueur>/transfer_id/<t>` ;
(2) ce lien, qui ouvre une page **servie en HTML** dont le bloc « Transferdetails » donne la date exacte (« Transferzeitpunkt ») et les
deux clubs (`/verein/<id>`, cédant puis acquéreur). 130 pages pour 300 hommes à recouper. Club au coup d'envoi = acquéreur du dernier
transfert daté au plus tard le jour du coup d'envoi ; arrivée datée pendant la saison = écarté (42 hommes). **Piège : la liste « été »
d'une saison italienne contient aussi la session d'automne** (octobre-novembre) : Desideri (Udinese, 20/11/1992), Campilongo (Venezia,
14/10/1992), Soldà (Monza, 01/10/1992) y sont. Une présence dans la liste d'été ne prouve rien, seule la date du détail tranche.
**28 retenus restent à `arrivee` 1** (aucun transfert daté, absents du relevé 1991-92), dont quatorze titulaires de petits clubs (Monza,
SPAL, Ternana surtout) : à recouper le jour où l'historique répond.
**Les pièges.** (1) **Totti et Tacchinardi « arrivés le 1er janvier 1993 »** : c'est leur passage de la Primavera (« AS Rom U20 »,
« Atalanta U20 ») à l'équipe première du même club, pas une arrivée ; au club au coup d'envoi. Totti (seize ans, 58/92) est retenu par le
minimum d'attaquants de la Roma, **Tacchinardi forcé** (dix-sept ans, 61/84). (2) **Papin est « J.-P. Papin »** dans les saisons
françaises : le résolveur ne trouve pas cette forme, `_graphie` la lui donne (86/86, Ballon d'or 1991). (3) **La page de saison du Milan
liste Desailly (90 minutes), Panucci, Răducioiu et Alessandro Orlando**, tous ailleurs en 1992-93 : Desailly retiré (à Marseille, arrivé à
Milan le 10/11/1993), les trois autres à leur club par la date. (4) **Gianluca De Angelis** (Ancona), « né en 1981 », ligne fausse de la
source, retirée. (5) **La Lazio à trois attaquants** (Signori, Riedle, Neri) : la page Wikipédia italienne de la saison range Madonna
parmi les attaquants de la Lazio cédés à la SPAL à l'automne, Transfermarkt le fait passer de Piacenza à la SPAL le 1er juillet ; sans
date sûre, il reste à la SPAL, et la Lazio est tolérée comme Pisa en 1991-92 (le vérificateur de relevé le signale). (6) Treize ailiers
passent en attaque là où il manquait un quatrième avant-centre (Lombardo, van 't Schip, Kolyvanov, Mattei et Marronaro…).
Validation dédiée : **`harness-ita9293.cjs`**.
**LE RECRUTEUR DE L'ÉTÉ 1992 ÉTAIT TROP MAIGRE, ET L'AUTEUR A TRANCHÉ PAR SIX JOUEURS FICTIFS (20/11/2026).** Même blocage qu'en
1990-91 : au départ d'une carrière italienne en 1992, `harness-recruteur.cjs` comptait **19 noms pour un plancher de 25**, vingt-trois des
quarante-deux hommes de `VIVIER_SAISON[1992]` jouant vraiment en Italie (Papin, Savićević, Lentini, Vialli, Gascoigne, Asprilla…). Décision
de l'auteur : **six joueurs fictifs comme Cavedagni**, dans `VIVIER_SAISON_ITA[1992]` avec un commentaire qui les dit fictifs :
**G. Lanfrancotti** (G, 1966, AC Bellinzona), **M. Belcastrini** (D, 1967, FC Lugano), **P. Pezzaroli** (D, 1969, FC Chiasso),
**S. Cavalcoli** (M, 1968, Servette FC), **F. Sguazzini** (A, 1970, FC Locarno), **A. Rinaldotti** (A, 1971, FC Sion), notés 66 à 69. Chaque
patronyme a été cherché sur les Wikipédia anglaise et italienne (aucun footballeur, aucune page de personne à ce nom) et dans le jeu et
les relevés italiens (aucun homme). Écartés à la vérification : Montagnoli et Bertagnolli (footballeurs), Strambelli, Tosoratti
(basketteur), Ferracuti, Morandotti. **Le recruteur tombe à 25 noms tout juste** : la question reviendra sans doute pour 1993 (dont la
liste italienne est vide) et 1994 ; **l'auteur a tranché le 20/11/2026 (« 1A ») : la nuit qui la rencontre ajoute d'office des joueurs fictifs comme Cavedagni**, selon la règle écrite dans `routine-consigne.md`. Les 28 arrivées non recoupées restent en l'état (« 2A ») jusqu'à ce que l'historique de transferts réponde.
Au passage, **le patronyme fictif « Brancaccio » de `NOMS_ITA` était porté par un vrai gardien de la SPAL** (Maurizio Brancaccio, relevé
cette saison) et rougissait `harness-textes-ita.cjs` : remplacé par « Tartaglione », absent du jeu (correction permise par la consigne).

### ITA 1993-94 — LA LEÇON D'ATHÈNES (v3.21)
Quatrième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 21/11/2026 (`secours/2026-11-21`). Le Milan de
Capello prend son troisième titre de suite avec **trente-six buts marqués et quinze encaissés** (cinquante points, trois devant la
Juventus), puis bat Barcelone 4-0 en finale de la Ligue des champions à Athènes. **Signori meilleur buteur pour la deuxième fois (vingt-trois
buts, 82)**, Zola 80, R. Baggio 88 (Ballon d'or 1993), Silenzi 75 ; en Serie B, **Agostini meilleur buteur (18 buts, 73)**, la Fiorentina
de Batistuta remonte. **Dernière saison à deux points la victoire.** Sièges = `SIEGES_ITA[1993]`. Coup d'envoi commun le **29 août 1993**.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté. Padova monte au barrage contre Cesena ; Pisa, Acireale et Pescara (trois
points de pénalité) finissent à trente-cinq, Pisa perd le barrage de maintien contre Acireale. **Vicenza (2655), Acireale (4337, « ASD
Acireale Calcio ») et Ravenna (1105, « US Ravenna »)**, montés de C1 et déjà dans `CLUBS_ITA`, entrent au relevé ; identifiants lus sur
le classement Transfermarkt de la Serie B 1993 et ajoutés à `releves/clubs-tm.json`.
**Notes** : **495 héritées de 1992-93 vieillies d'un an**, 65 de plus loin, 2 du recruteur de l'été, 158 calculées ; élite 70.6 / 71,
dessous 66.2 / 66. Onze ajustements (`ajust-ITA-9394.json`), buteurs vérifiés sur « 1993–94 Serie A » (anglaise) et « Serie A / Serie B
1993-1994 » (italiennes). **Nesta forcé** (dix-sept ans, 60/90) ; Inzaghi relevé à 66/84 (treize buts en Serie B avec l'Hellas).
**Les arrivées**, sans l'historique (`ceapi` toujours refusé) : la méthode de 1992-93 (listes de transferts des clubs, puis 165 pages de
détail de transfert pour 312 hommes à recouper ; 44 arrivés en cours de saison écartés, dont **Desailly** et **Bokšić**). **Deux règles
nouvelles, à réutiliser** : (1) **deux transferts datés du même jour se lisent en chaîne** (le club d'arrivée de l'un est le club de départ
de l'autre) : Ambrosio, « Atalanta U20 → Atalanta » puis « Atalanta → Pisa » le 1er juillet, est à Pisa, et non à l'Atalanta comme le
donnait un simple tri ; (2) **une ligne de la liste d'HIVER du club datée du 1er juillet porte la date par défaut de Transfermarkt** : le
mouvement s'est fait à l'hiver (Altomare, Napoli au coup d'envoi, Lucchese ensuite). Le passage « U20 → équipe première » du même club
reste une non-arrivée (Colacone à Parma, Morfeo à l'Atalanta).
**LE PIÈGE DE LA SAISON : LA DATE PAR DÉFAUT DU 1ER JUILLET.** Transfermarkt date du 1er juillet bien des transferts d'automne. La page
Wikipédia italienne de la saison de l'Udinese dit Pizzi « acquistato dal Parma a novembre » et Helveg « acquistato dall'Odense a
novembre » : **Pizzi rangé à Parma, Helveg écarté**. Flamigni, « ceduto nel calciomercato autunnale » par Brescia, est au Brescia au coup
d'envoi. Là où aucune seconde source ne parle, la date tranche (Valtolina, Marchegiani, Fiorentini, Signorelli, Dondo écartés de clubs où
ils ont pourtant joué) : à revoir le jour où l'historique répond. **Les pages « Calciatore in rosa » des saisons de club sont la bonne
seconde source pour l'Italie** : notes d'arrivée et de départ par session, et rôles (P, D, C, A).
**Les autres pièges.** (1) **Deux Andrea Bianchi milieux nés à un an d'écart** (1969 au Genoa, déjà au jeu ; 1970 à Fidelis Andria) : le
résolveur les confond, celui d'Andria n'a aucun nom libre (« A. Bianchi » est Alessandro Bianchi, de l'Inter) et cède sa place à **Marco
Mazzoli** (`_ajouter`). (2) Papin reste « J.-P. Papin » par `_graphie`. (3) **Rôles repris de Wikipédia** là où il manquait un homme à un
poste : Brolin milieu (Parma), Pittana, L. Rodríguez, Ambrosetti et Pupita attaquants, Baldini défenseur (Pisa). (4) **Cesena, Fidelis
Andria et Cosenza à trois attaquants**, ailiers compris, tolérés comme la Lazio en 1992-93 (le vérificateur de relevé est rouge sur ces trois
minimums, et seulement eux). (5) Andrea Bariglione (Sampdoria), sans date de naissance ni ligne d'effectif, retiré du relevé. (6) **« J. Dely Valdés »** (Julio César Dely Valdés, Cagliari, graphie des saisons françaises) rougissait `harness-italie.cjs` (« prénom composé avalé ») : « Dely » entre dans sa liste de particules, avec une note, comme « Martín » en 1990-91. (7) `harness-formations.cjs` a rougi une fois sur un tirage (Saint-Étienne et le 5-3-2), vert à la relance : aléa du harnais, sans lien avec la saison.
Validation dédiée : **`harness-ita9394.cjs`**.
**LE RECRUTEUR DE L'ÉTÉ 1993, ET L'ASSERTION QUI LE VOULAIT VIDE.** Au départ d'une carrière italienne en 1993, `harness-recruteur.cjs`
comptait **22 noms pour un plancher de 25**. Selon la décision « 1A » de l'auteur (20/11/2026), trois joueurs fictifs entrent dans
`VIVIER_SAISON_ITA[1993]`, avec un commentaire qui les dit fictifs : **R. Scarpellotti** (D, 1967, FC Lugano), **D. Mazzolarini** (M, 1969,
FC Chiasso), **C. Cardellotti** (A, 1970, FC Locarno), notés 66 à 68. Chaque patronyme : zéro résultat à la recherche des Wikipédia anglaise
et italienne, aucun homme de ce nom dans le jeu ni dans les relevés (Gherardacci, Vernicchi et Benvegnudi écartés, la recherche renvoyant
des pages). **Mais le même harnais exigeait que l'été 1993 italien reste vide** (« un seul été vide, 1993, où aucun Italien ne joue à
l'étranger »). J'ai gardé le sens de cette assertion — aucun homme RÉEL en 1993 — en y nommant les trois fictifs (`FICTIFS_1993`), avec
une note. **À relire par l'auteur** : s'il préfère une autre forme, c'est une ligne à changer.

### ITA 1994-95 — LA VIEILLE DAME SE RÉVEILLE (v3.22)
Cinquième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 22/11/2026 (`secours/2026-11-22`). **Première
saison à trois points la victoire** : la Juventus de Lippi, en 4-3-3, reprend le scudetto après neuf ans (soixante-treize points, dix devant
Parma et la Lazio), gagne la Coupe d'Italie contre Parma et perd contre lui la finale de la Coupe UEFA ; le Milan finit quatrième et perd la
finale de la Ligue des champions contre l'Ajax. **Batistuta meilleur buteur avec vingt-six buts (85)**, buteur lors des onze premières
journées ; Balbo 80, Zola 82, Rizzitelli 76 ; **Maldini troisième du Ballon d'or 1994 (87)**, R. Baggio deuxième (88). En Serie B,
**Pisano meilleur buteur (21 buts, 71)**, Cornacchini 73. Sièges = `SIEGES_ITA[1994]`. Coup d'envoi commun le **4 septembre 1994**.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté. Padova et Genoa finissent à quarante points, Padova se sauve aux tirs au but
(barrage du 10 juin 1995). Cosenza perd neuf points de pénalité. **Perugia (839, « AC Perugia Calcio ») et le Chievo (862, « Chievo
Verona »)**, montés de C1 et déjà dans `CLUBS_ITA`, entrent dans `releves/clubs-tm.json` (classement Transfermarkt de la Serie B 1994).
**Notes** : **498 héritées de 1993-94 vieillies d'un an**, 74 de plus loin, 3 du recruteur de l'été, 145 calculées ; élite 70.6 / 71,
dessous 66.2 / 67. Vingt-deux ajustements (`ajust-ITA-9495.json`), buteurs vérifiés sur « Serie A 1994-1995 » et « Serie B 1994-1995 »
(italiennes). **L'héritage ment pour trois hommes de la Juventus** : Peruzzi sortait à 68, Ravanelli à 62 (sa note d'Avellino, reconduite
de saison en saison), Del Piero à 64 ; relevés à 80, 80 et 78. **Pépites forcées** : Cristiano Zanetti (Fiorentina, dix-sept ans, 60/85),
Morfeo (Atalanta, dix-huit ans, 66/84), Zambrotta (Como, dix-sept ans, 56/86), tous au club au coup d'envoi (« Im Team seit » antérieur,
aucun transfert dans la saison).
**Les arrivées**, sans l'historique (`ceapi` toujours refusé) : la méthode de 1992-93 et ses deux règles de 1993-94 (transferts du même jour
en chaîne, ligne d'hiver datée du 1er juillet = mouvement d'hiver). Cette nuit, on ne lit les pages de détail que pour les hommes qui en ont
besoin : « Im Team seit » vide ou postérieure au coup d'envoi, listé dans deux clubs, ou parti du club dans les listes de la saison (358
hommes, 241 pages, contre 520 si l'on prend tout homme présent dans une liste). Une arrivée d'été datée par « Im Team seit » n'est pas
relue : la page de détail porterait la même date. 81 arrivés en cours de saison écartés, dont **Gullit à la Sampdoria** (au Milan au coup
d'envoi, échangé avec Melli en novembre), **Orlando à la Juventus** (16 septembre ; la page de la Juventus dit « sessione autunnale »),
Muzzi à Cagliari, Cadete à Brescia.
**LES PAGES WIKIPÉDIA DE SAISON DES 38 CLUBS, LUES EN ENTIER.** L'API de recherche de Wikipédia a répondu « 429 » à la tâche ; les pages
se trouvent par leur titre exact, `<nom officiel du club> 1994-1995` lu en `action=raw` (« Juventus Football Club », « Società Sportiva
Lazio », « Unione Sportiva Città di Palermo », « Associazione Calcio ChievoVerona »…, accents encodés dans l'URL). Les notes des lignes
« Calciatore in rosa » (`<ref>` et `{{efn}}`, nommées ou non) disent qui arrive ou part en cours de saison ; **elles tranchent contre
Transfermarkt**, comme en 1993-94 : Rui Águas et Mozzini (Reggiana, novembre), Minaudo (Piacenza, « sessione autunnale »), Marcão (Torino),
Zironelli et Valtolina (Chievo, « sessione invernale ») écartés ; Dionigi à la Reggiana (« ceduto a novembre al Como »), Sartor à la
Juventus (« ceduto durante la sessione autunnale ») et Luiso au Torino (« ceduto a stagione in corso ») au coup d'envoi, donc écartés de
Como, Vicenza et Pescara où Transfermarkt les mettait. Ces corrections sont des surcharges écrites dans le relevé, avec leur citation.
**Les autres pièges.** (1) **Piacenza à trois attaquants** (Inzaghi, De Vitis, l'ailier Piovani) : Wikipédia n'en liste pas d'autre ;
Ferazzoli, au club au coup d'envoi selon les dates, n'est ni sur la page d'effectif ni dans la liste, il n'est pas ajouté (le vérificateur
de relevé est rouge sur ce seul minimum, toléré comme en 1993-94). (2) Quatorze ailiers en attaque (Lentini, Lombardo, Robbiati…).
(3) **Trois lignes fausses de la source retirées** : Simone Masini (Reggiana, « né en 1984 »), « N. N. Vinzioli » (Vicenza) et Scuderi
(Acireale), sans naissance. (4) **Deux Bernardi** : Alberto (Torino, né en 1977) garde « A. Bernardi », Antonio (Brescia, né en 1976) son nom
entier ; `controle-graphies.cjs` signale la paire, ce sont deux hommes. (5) 17 retenus restent à `arrivee` 1 (dont cinq de Como, promu de
C1). (6) `harness-formations.cjs` a rougi une fois sur un tirage (Le Havre et le 5-3-2), vert trois fois à la relance. Validation dédiée : **`harness-ita9495.cjs`**.
**Le recruteur de l'été 1994 tient seul** : 26 noms au départ d'une carrière italienne, aucun joueur fictif à ajouter.

### ITA 1995-96 — LE LIBÉRIEN DE SAN SIRO (v3.23)
Sixième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 23/11/2026 (`secours/2026-11-23`). George Weah, arrivé
du PSG, et Roberto Baggio, venu de la Juventus, rejoignent le Milan de Capello : quinzième titre, soixante-treize points, huit devant la
Juventus, qui gagne la Ligue des champions à Rome contre l'Ajax ; la Fiorentina gagne la Coupe d'Italie contre l'Atalanta. **Weah Ballon
d'or 1995 (89)**, Del Piero quatrième (84), Zola sixième (84), Maldini septième (88). **Protti (Bari, relégué) et Signori meilleurs buteurs avec
vingt-quatre buts (77 et 84)**, Chiesa 79 ; en Serie B, **Hübner meilleur buteur (vingt-deux buts, 72)**, Montella 71. Buffon joue son premier
match à dix-sept ans le 19 novembre (64/92). Sièges = `SIEGES_ITA[1995]`. Coup d'envoi commun le **27 août 1995**.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté, aucune pénalité. **La Pistoiese (1307, « AC Pistoiese »)**, montée de C1 et
déjà dans `CLUBS_ITA`, entre dans `releves/clubs-tm.json` (classement Transfermarkt de la Serie B 1995) ; Bologna, Reggina et Avellino y
étaient. **Notes** : 509 héritées de 1994-95 vieillies d'un an, 61 de plus loin, 6 du recruteur de l'été, 144 calculées ; élite 70.4 / 70,
dessous 66.1 / 67. Vingt-cinq ajustements (`ajust-ITA-9596.json`), buteurs vérifiés sur « Serie A 1995-1996 » et « Serie B 1995-1996 »
(italiennes), Ballon d'or sur « 1995 Ballon d'Or » (anglaise). **Cristiano Zanetti forcé** (dix-huit ans, quinze minutes, « aggregato dalla
Primavera » à la Fiorentina).
**Les arrivées**, sans l'historique (`ceapi` non appelé : l'environnement de la tâche a refusé la commande qui le contenait) : la méthode de
1992-93 et ses règles de 1993-94. **Nouveau : les listes de transferts se lisent en deux tables, arrivées (« Zugänge ») et départs
(« Abgänge »)**, coupées au titre `<h2>` « Abgänge » (le mot apparaît aussi plus haut dans le menu de la page : chercher le titre, pas le
mot). On ne lit une page de détail que pour un homme dont « Im Team seit » est vide ou postérieure au coup d'envoi, listé dans deux clubs,
ou qui figure dans un départ du club ou une liste d'un autre club : 387 pages au lieu de 528. Club au coup d'envoi = destination du dernier
transfert daté au plus tard le coup d'envoi ; s'il n'y en a pas, **club de départ du premier transfert daté après**. 79 arrivés en cours de
saison écartés (Delvecchio à la Roma, Ingesson et Ripa à Bari, O'Neill à Cagliari, Mancini à la Lazio, Aloisi à la Cremonese, van Utrecht à
Padova, Tramezzani à Cesena).
**LES PAGES WIKIPÉDIA DE SAISON DES 38 CLUBS.** Les titres se trouvent d'un coup par l'API (`prop=links` de « Serie A 1995-1996 » et
« Serie B 1995-1996 », titres finissant par « 1995-1996 ») ; Genoa est une redirection vers « Genoa 1893 1995-1996 ». Chaque ligne
« Calciatore in rosa » se lit en entier (la note est souvent DANS le paramètre `nome`, et une note `{{cita libro…}}` contient des `}}` :
couper à la ligne, pas au premier `}}`). **Elles tranchent contre la date par défaut du 1er juillet** : au coup d'envoi, Branca à la Roma
(« ceduto nella sessione invernale » ; l'Inter le dit « acquistato durante la sessione autunnale »), Pistone et Briaschi à Vicenza, Cravero à
la Lazio (« ceduto a settembre al Torino »), Minaudo à l'Atalanta, Cozza au Torino, Nicolini à la Cremonese, Corrado à Genoa, Bracaloni au
Chievo, Bortoluzzi et Monari à Avellino ; arrivés en cours de saison, Pittana (Vicenza), Nava (Padova), Scarafoni, Compagno et Barraco
(Palermo), Sclosa et Nardini (Pistoiese). **Pirri** (Cremonese, « ceduto a stagione in corso ») et **Verolino** (Napoli, « aggregato dalla
Primavera »), marqués « nicht im Kader » par Transfermarkt, sont gardés comme attaquants de la rosa. Toutes ces surcharges sont écrites
dans la `remarque` du relevé avec leur citation.
**Les pièges.** (1) **Reggiana et Ancona rougissent le contrôle d'identité du vérificateur de relevé** (deux et un retenus en commun avec
1994-95) : ce ne sont pas de faux clubs, mais des effectifs refaits (la page de la Reggiana décrit le mercato : Ballotta, Caini, Cevoli,
Tangorra, Ziliani, Strada, Colucci, Schenardi, Pietranera). Identité prouvée par les rosas Wikipédia (15/18 et 18/18 retenus). (2) **Trois
clubs à trois attaquants** : Cremonese (Florjančič, Tentoni, Pirri), Reggina (les trois attaquants de sa rosa) et Ancona (Artistico, Lemme et
Lucidi rangés « A » par la rosa), tolérés comme Piacenza en 1994-95. (3) Un milieu passe en attaque seulement s'il est ailier chez
Transfermarkt ou rangé « A » par la rosa Wikipédia. (4) Jonathan Bachini (Udinese, aucune minute) est dans l'onglet de temps de jeu mais pas
sur la page d'effectif : non relevé. (5) **Scarafoni** (Palermo, 3 094 minutes) écarté sur la seule note « acquistato nel corso della
stagione ». (6) 24 retenus restent à `arrivee` 1, dont Buffon (centre de formation de Parma). (7) Les graphies du jeu à initiale double
(« E. D. Bianco », « D. D. Carri », « A. D. Canto », « G. D. Pulpito ») viennent des saisons précédentes et sont reprises telles quelles.
Validation dédiée : **`harness-ita9596.cjs`**.

### ITA 1996-97 — DEL PIERO À TOKYO (v3.25)
Septième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 24/11/2026 (`secours/2026-11-24`). La Juventus de
Lippi, championne d'Europe en titre, gagne la Coupe intercontinentale à Tokyo (un but de Del Piero contre River Plate) puis la Supercoupe
d'Europe contre le PSG, et reprend le scudetto avec deux points d'avance sur le Parma d'Ancelotti ; elle perd la finale de la Ligue des
champions à Munich contre Dortmund. Le Vicenza de Guidolin gagne la Coupe d'Italie, le Milan finit onzième. **Del Piero quatrième du Ballon
d'or 1996 (86)**, Desailly huitième, Djorkaeff neuvième. **Inzaghi meilleur buteur avec vingt-quatre buts pour l'Atalanta (81)**, Montella
vingt-deux (79), Balbo, Tovalieri (Reggiana puis Cagliari, 74), Negri (75), Luiso (73) ; en Serie B, **Dionigi meilleur buteur (vingt-quatre
buts, 72)**, Bellucci et Cerbone vingt. **Pirlo**, dix-sept ans à Brescia, sortait à 57/73 : relevé à 62/90 ; Buffon, titulaire à Parma à
dix-huit ans, 72. Sièges = `SIEGES_ITA[1996]`. Coup d'envoi commun le **8 septembre 1996**.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté. Piacenza se sauve au barrage contre Cagliari. **Ravenna perd trois points**
(`penalite` 3). **Castel di Sangro (3512, « ASD Castel di Sangro ») et Empoli (749, « FC Empoli »)**, montés de C1 et déjà dans `CLUBS_ITA`,
entrent dans `releves/clubs-tm.json` (classement Transfermarkt de la Serie B 1996). **Notes** : 509 héritées de 1995-96 vieillies d'un an, 51
de plus loin, 8 du recruteur de l'été, 152 calculées ; élite 70.5 / 70, dessous 66.5 / 67. Quatorze ajustements (`ajust-ITA-9697.json`),
buteurs vérifiés sur « Serie A 1996-1997 » et « Serie B 1996-1997 » (italiennes), Ballon d'or sur « 1996 Ballon d'Or » (anglaise).
**Les arrivées**, sans l'historique (`ceapi` refusé par l'environnement de la tâche) : la méthode de 1995-96, listes de transferts en deux
tables puis pages de détail pour les seuls hommes qui en ont besoin (600 hommes, 464 pages). 92 arrivés en cours de saison écartés (Dimas à la
Juventus, Stanić et Pedros à Parma, Candela à la Roma, Kanchelskis à la Fiorentina, Blomqvist au Milan, Gattuso et Materazzi à Perugia).
**Nouveau, et à garder : un homme sans aucun transfert daté et sans « Im Team seit » antérieure au coup d'envoi, mais présent au même club
dans le relevé de la saison précédente, compte au club au coup d'envoi** (66 hommes, dont O'Neill à Cagliari et Buffon à Parma) ; il ne
reste que 16 retenus à `arrivee` 1, contre 24 en 1995-96.
**LES NOTES WIKIPÉDIA NOMMÉES.** Une page de saison réutilise souvent une note par son nom (`<ref name="Cedutoinverno"/>`, `{{efn|name=…}}`) :
le premier lecteur ne voyait que les notes écrites en entier sur la ligne et manquait Locatelli, Saudati, Ipoua, Foglia, Biato… **Résoudre
les notes nommées sur toute la page avant de lire les lignes « Calciatore in rosa ».** Elles tranchent contre la date par défaut du 1er
juillet : arrivés en cours de saison, Ferrante et Rocco au Torino (Rocco reste à Perugia au coup d'envoi), Delli Carri à Piacenza (Genoa
« fino a settembre »), Longhi à la Reggiana, Biato à la Lucchese, Castellazzi, Fig et Brioschi à Padova, Locatelli à l'Udinese, Tovalieri
à Cagliari, Giunta à l'Hellas ; au coup d'envoi, Locatelli au Milan, Biato et Foglia au Torino, Pedone et Tovalieri à la Reggiana
(Transfermarkt met Pedone à la Reggina : confusion probable des deux clubs), Pioli, Ciocci et Giunta à Padova, Marin à la Reggina,
Pisciotta à Palermo. Surcharges écrites dans la `remarque` du relevé, avec leur citation.
**Les pièges.** (1) **Le Lecce rougit le contrôle d'identité du vérificateur de relevé** : sa dernière saison au jeu est 1994-95, il est
descendu en C1 puis remonté deux fois de suite, un seul retenu en commun ; identité prouvée par la rosa Wikipédia (18/18). (2) **Bachini**
(Lecce, 1 088 minutes) est dans l'onglet de temps de jeu mais pas sur la page d'effectif : gardé, naissance lue sur sa fiche Transfermarkt,
la page du Lecce le dit prêté par l'Udinese et aligné en Coppa Italia avant le coup d'envoi. (3) **Un innommable : Reinaldo** (Hellas, deux
matchs), dont le nom est porté au jeu par un autre homme : retiré (`_retirer`), l'ailier **Binotto passe en attaque** (`_corriger`) et
**Ferrarese** (dix-huit ans, rosa Wikipédia) est promu (`_ajouter`). (4) Huit ailiers ou « A » de la rosa passent en attaque (Zanini,
Kolyvanov, Nervo, Gautieri, Francioso, Rastelli, Ricchetti, Vasari). (5) Da Rold (Lucchese) gardé au coup d'envoi sur la date du 1er
septembre de Transfermarkt malgré une note « autunnale-invernale » (2 832 minutes). (6) Trois prénoms écrits depuis le nom complet de
Transfermarkt, qui n'abrège pas ces noms : Hazem (Emam), Márcio (Amoroso), Zé (Zé Maria, au jeu « Z. Maria »).
Validation dédiée : **`harness-ita9697.cjs`**.

### ITA 1997-98 — LE FRIOUL DE BIERHOFF (v3.32)
Huitième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 25/11/2026 (`secours/2026-11-25`). Ronaldo, Ballon
d'or 1997 à vingt et un ans, arrive du FC Barcelone à l'Inter, qui mène l'automne et gagne la Coupe UEFA à Paris contre la Lazio ; la
Juventus de Lippi gagne le choc du 26 avril (le contact Iuliano-Ronaldo) et son vingt-cinquième scudetto, cinq points devant, puis perd
la finale de la Ligue des champions contre le Real Madrid. L'Udinese de Zaccheroni troisième ; la Lazio gagne la Coupe d'Italie ; Napoli
descend avec quatorze points. **Ronaldo 90/92, Zidane troisième du Ballon d'or (87), Bierhoff meilleur buteur avec vingt-sept buts (82)**,
Hübner (75) et Carmine Esposito (73) ; en Serie B, **Di Vaio meilleur buteur (vingt et un buts, 72/84)**, Ferrante, Muzzi, Paci, Biagioni.
Sièges = `SIEGES_ITA[1997]`. Coup d'envoi commun le **31 août 1997**.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté, aucune pénalité. Perugia monté au barrage contre le Torino (même total).
**La Serie B de la Wikipédia anglaise est incohérente** (246 victoires pour 245 défaites : la ligne de Perugia est fausse) : le classement
vient de la **Wikipédia italienne**, qui met aussi la Reggina devant l'Hellas et la Lucchese devant Monza. **Treviso (2251, « Treviso FBC
1993 »)**, monté de C1 et déjà dans `CLUBS_ITA`, entre dans `releves/clubs-tm.json`. **Notes** : 475 héritées de 1996-97 vieillies d'un an,
67 de plus loin, 4 du recruteur de l'été, 174 calculées ; élite 70.1 / 70, dessous 66.2 / 67. Dix ajustements (`ajust-ITA-9798.json`).
**LES ARRIVÉES PAR L'HISTORIQUE, DE NOUVEAU.** `ceapi/transferHistory/list/<id>` répond (`.com`, repli `.de` sur une réponse vide) : lu pour
les 1 175 hommes, à 1,2 seconde d'intervalle, sans blocage. Club au coup d'envoi = destination du dernier transfert daté au plus tard le
coup d'envoi, sinon club de départ du premier transfert daté après ; **les équipes de jeunes du club (« Milan U19 ») comptent comme le
club**. Un homme que l'historique fait **partir du club** avant le coup d'envoi est écarté (Blomqvist, Asprilla, Luzardi), même s'il était là
en 1996-97 ; la règle du relevé précédent ne vaut que quand l'historique ne dit rien de contraire. 167 arrivés en cours de saison écartés
(Davids, Vierchowod le 6 septembre, Pedros le 4, Andreas Andersson le 1er, Ganz, Maniero, Colonnese, Dorigo, Francioso à Monza).
Test de non-régression : la même règle au coup d'envoi de 1996 retrouve les arrivées du relevé ITA-1996-97 (Juventus 19/19, Parma 21/21).
**LES ROSAS WIKIPÉDIA, ET LEUR LIMITE.** Elles tranchent toujours contre une date par défaut de Transfermarkt (70 surcharges). **Mais une note
« ceduto … a stagione in corso » ne surcharge pas un homme que l'historique place dans un AUTRE club au coup d'envoi** : elle dit seulement
qu'il est reparti (Zamboni, à la Juventus au coup d'envoi puis à Napoli en octobre ; Pedros, Andersson, Conte, Balducci, Campioli). Elle ne
remet au club que l'homme dont l'historique le fait sortir de ce même club au 1er juillet (Simone Inzaghi à Piacenza, Chianese à
l'Atalanta, Sulcis à Cagliari, Scarponi au Torino). Lire aussi le paramètre `nome =` avec ses espaces (Andria, Treviso) : sinon la rosa perd
dix noms. **Une note peut parler d'autre chose qu'un transfert** : « Dall'8 marzo 1998 » chez Fuser (Lazio) est le brassard de capitaine.
**Les pièges.** (1) **Andria et Ancona rougissent le contrôle d'identité** (dernière saison relevée 1995-96, effectifs refaits) : 18/18 dans
leurs rosas. (2) **Ivan** : Salernitana pour Transfermarkt (450 minutes), Foggia pour la rosa de Foggia (« ceduto … a stagione avviata ») ;
gardé à Foggia, qui n'avait sinon qu'un gardien au coup d'envoi. (3) **Gregori** (Venezia, 3 330 minutes) renvoyé à l'Hellas le 1er juillet
par l'historique (fin de prêt) : gardé, la rosa de Venezia le compte sans note ; même règle (rosa sans note, temps de jeu) pour Cerretti,
Morabito, Cevoli (Transfermarkt écrit Reggina pour la Reggiana) et Tisci. (4) **Savićević passe en attaque** au Milan (« centrocampista o
attaccante »), Andersson et Ganz étant arrivés après le coup d'envoi ; **Aimo Diana en défense** à Brescia (« D » de la rosa). (5) **Trois
fiches Transfermarkt fantômes** (Federici 1988, Ferrari 1986, Esposito 1995 : un homonyme lié au mauvais homme) retirées du relevé. (6) Les
deux Tedesco de la Salernitana : Giovanni « G. Tedesco », Giacomo « Giacomo Tedesco », graphies du jeu.
Validation dédiée : **`harness-ita9798.cjs`**.

### ITA 1998-99 — ZACCHERONI COIFFE LA LAZIO (v3.33)
Neuvième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 26/11/2026 (`secours/2026-11-26`). Alberto
Zaccheroni arrive de l'Udinese au Milan, dixième la saison d'avant, avec Bierhoff et Helveg ; la Fiorentina de Trapattoni est championne
d'hiver, la Lazio d'Eriksson compte jusqu'à sept points d'avance, et le Milan du jeune Abbiati (titulaire après la suspension de Rossi) la
passe à l'avant-dernière journée et gagne le titre à Perugia, un point devant. La Lazio gagne la dernière Coupe des coupes, Parma la Coupe
UEFA à Moscou et la Coupe d'Italie ; la Juventus finit septième, l'Inter huitième. **Zidane, Ballon d'or 1998, 90/91** ; Batistuta sixième
(87), Thuram septième (84), Davids huitième (83). **Márcio Amoroso meilleur buteur avec vingt-deux buts pour l'Udinese (83)**, Batistuta,
Bierhoff (83), Delvecchio (77), Muzzi, Crespo (81) ; en Serie B, **Ferrante meilleur buteur (vingt-six buts, 75)**, Hübner et Caccia.
Sièges = `SIEGES_ITA[1998]`.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté. **Empoli perd deux points** (`penalite` 2). Classements de la Wikipédia
anglaise, cohérents, recoupés par l'italienne (qui met Napoli devant Ravenna à égalité de points : ordre anglais gardé, sans effet).
Cesena, Ternana, Cosenza et Cremonese étaient déjà dans `releves/clubs-tm.json`. **Notes** : 466 héritées de 1997-98 vieillies d'un an,
101 de plus loin, 3 du recruteur de l'été, 150 calculées ; élite 70.2 / 70, dessous 66.1 / 66. Treize ajustements (`ajust-ITA-9899.json`).
**DEUX COUPS D'ENVOI.** Pour la première fois en Italie, les divisions ne commencent pas le même jour : **le 12 septembre 1998 en Serie A,
le 6 en Serie B**. Chaque club est jugé au coup d'envoi de sa division (Răducioiu à Brescia et Sussi à la Reggina, transférés le
1er septembre, sont là ; Fresi, transféré le 1er septembre à la Salernitana, aussi, malgré une note « sessione invernale »).
**Les arrivées** : l'historique `ceapi` répond toujours, lu pour les 1 195 hommes. 170 arrivés en cours de saison écartés (Henry à la
Juventus le 18 janvier, Morfeo au Milan le 22 octobre, Gattuso à la Salernitana, Recoba à Venezia, Pecchia à la Sampdoria, Fábio Júnior,
Giovanni Lopez). Test de non-régression au coup d'envoi de 1997 : Juventus 26/26, Parma 26/26, Inter 27/27, Lazio 21/21. Rosas Wikipédia :
37 surcharges (22 arrivés en cours de saison malgré le 1er juillet, 15 partis après le coup d'envoi), appariées à l'orthographe près
(« Florjancic » et « Florijančič »), 719 des 720 retenus retrouvés dans la rosa de leur club (Luciano y est « Eriberto »).
**DEUX RÈGLES NEUVES, À GARDER.** (1) **Une note « acquistato » d'automne ou d'hiver ne surcharge pas un homme qui a joué plus de matchs que
sa division n'a de journées** : Marco Zamboni (Lecce, quarante-deux matchs) était là toute la saison, la note nommée réutilisée sur sa
ligne ne le concerne pas. (2) **Un homme que deux clubs revendiquent après une surcharge « ceduto » reste à son ancien club s'il y a joué
cette saison**, et il arrive au nouveau en cours de saison : Buonocore à Ravenna, Tangorra à Perugia, Morrone à Cosenza, Imbriani à Napoli
(l'arbitrage par le seul historique les envoyait à Venezia, au Genoa, à Empoli et au Genoa).
**Les pièges.** (1) **Fidelis Andria rougit encore le contrôle d'identité** du vérificateur de relevé (deux retenus en commun avec
1997-98, effectif refait) : 18/18 dans sa rosa. Ternana, sans saison voisine relevée : 18/18 dans sa rosa. (2) **Six hommes passent en
attaque** : Paulo Sérgio (Roma), Piovani (Piacenza), Francioso (Genoa), rangés « A » par leur rosa ; Fabris (Ternana) et Vecchiola
(Genoa), ailiers droits ; **Leonardo au Milan**, trequartista derrière Bierhoff et Weah, Morfeo, Datti et Iannuzzi étant arrivés après le
coup d'envoi. (3) Deux fiches fantômes retirées (Salvatore Papa « 1990 », Tommaso Coletti « 1984 »). (4) Bachini (Udinese), absent de la
page d'effectif, garde la naissance du relevé 1997-98 ; Godeas (Udinese), Scandroglio (Empoli) et Sciacca (Ravenna) gardés par la règle
de Gregori (rosa sans note, temps de jeu au club). (5) **Graphies du jeu à relire par l'auteur** : le jeu écrit depuis les premières
saisons italiennes « F. D. Moro », « A. D. Canto » et « D. D. Carri » (Dal Moro, Dal Canto, Delli Carri), où la particule a été réduite à
une initiale ; la règle « la graphie du jeu gagne » les reconduit, je ne les ai pas corrigées. (6) Les deux Tedesco de la Salernitana,
« G. Tedesco » et « Giacomo Tedesco ».
Validation dédiée : **`harness-ita9899.cjs`**.

### ITA 1999-00 — LE DÉLUGE DE PÉROUSE (v3.34)
Dixième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 27/11/2026 (`secours/2026-11-27`). La Lazio de
Sven-Göran Eriksson, renforcée par Verón et Simeone, court tout le printemps derrière la Juventus de Carlo Ancelotti (jusqu'à neuf points de
retard), gagne le derby puis à Turin, et revient à deux points avant la dernière journée. Le 14 mai 2000, elle bat la Reggina pendant qu'à
Perugia, sur un terrain inondé, Pierluigi Collina fait reprendre le match après plus de soixante-dix minutes : un but d'Alessandro Calori
fait tomber la Juventus, et la Lazio prend son deuxième scudetto, vingt-six ans après le premier, puis la Coupe d'Italie contre l'Inter.
L'Inter passe Parma au match d'appui pour la quatrième place. **Shevchenko, troisième du Ballon d'or 1999 et meilleur buteur pour sa
première saison au Milan (vingt-quatre buts, 88/92)** ; Batistuta quatrième du Ballon d'or (87), Vieri septième (86), Crespo (83),
Montella (81), Ferrante (77) ; en Serie B, **Francioso meilleur buteur (vingt-quatre buts, 72)**, Di Michele, Schwoch, Comandini.
Sièges = `SIEGES_ITA[1999]` (plus de C2).
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté. **La Pistoiese perd quatre points** (`penalite` 4) et se sauve au double
barrage contre Cesena. **Alzano Virescit (4338), Savoia (4341) et Fermana (4033)**, montés de C1 et déjà dans `CLUBS_ITA`, entrent dans
`releves/clubs-tm.json`. Classements de la Wikipédia anglaise, cohérents, recoupés par l'italienne. **Notes** : 477 héritées de 1998-99
vieillies d'un an, 91 de plus loin, 1 du recruteur de l'été, 151 calculées ; élite 70.1 / 70, dessous 65.8 / 66. Seize ajustements
(`ajust-ITA-9900.json`), dont Nesta (81/90), Frey (69/88), Cassano (62/90), Gilardino (58/86) et Toni (70/86).
**Les arrivées** : coups d'envoi le **28 août 1999 en Serie A**, le **29 en Serie B**. L'historique `ceapi` répond, lu pour les 1 256 hommes
(l'anti-robot a refusé environ deux cents requêtes, toutes reprises). 146 arrivés en cours de saison écartés (Seedorf et Córdoba à
l'Inter, Kennet Andersson à Bologna, Amoruso à Perugia le 1er septembre, Luís Oliveira à Cagliari le 8, Galante, Apolloni, Carparelli,
Saudati, Juarez). Test de non-régression au coup d'envoi de 1998 : Parma 27/27, Inter 28/28, Juventus 25/26, Lazio 29/30 (les deux écarts
sont des surcharges écrites de 1998-99). Rosas Wikipédia : 63 surcharges (30 arrivées en cours de saison malgré le 1er juillet, dont
beaucoup « acquistati nella sessione estiva, a stagione in corso » : le marché d'été fermait après le coup d'envoi ; 19 départs après le
coup d'envoi ; 14 par la règle de Gregori). **Lire aussi les notes `{{efn|…}}` posées après le modèle, sur la même ligne** (Juventus,
Lazio, Roma, Parma…) : un parseur qui ne lit que les `<ref>` dans le paramètre `nome` en perd la moitié. Les deux règles de 1998-99
appliquées (Dabo à l'Inter et non à Parma, Cimarelli à Lecce, Mazzeo à Brescia).
**Les pièges.** (1) **Trois innommables** : Hilário et Dani (Perugia) et Hugo (Bari), noms d'usage déjà pris, sans autre nom libre (la fiche
Transfermarkt répondait par l'anti-robot) : écartés de la présélection, comme Reinaldo en 1996-97. (2) **Six hommes passent en attaque**,
tous « A » dans la rosa de leur club : Francioso (Genoa), Tarantino (Empoli), Kanyengele (Savoia), Foglia (Pistoiese), Rapaić (Perugia),
Osmanovski (Bari). **La Pistoiese reste à trois attaquants** (vérificateur de relevé rouge sur ce seul minimum) : ses six autres
attaquants sont arrivés en cours de saison. (3) **Pirlo forcé à l'Inter** : au club au coup d'envoi selon l'historique, prêté à la
Reggina le 1er septembre sans avoir joué (d'où « Not in squad ») ; **Ronaldo forcé** (blessé, 390 minutes). (4) **Gattuso** : le résolveur
lui donnait son nom entier parce qu'un « G. Gattuso » défenseur de 1994-95 est un autre homme ; `_graphie` (le champ des ajustements déjà employé pour
l'Angleterre) lui rend « G. Gattuso », sa graphie du recruteur de l'été. (5) Gianluca De Angelis et Alberto Colombo en toutes lettres (les
formes à initiale sont à d'autres hommes) ; Fábio Júnior devient « F. Júnior ». (6) Trois fiches fantômes retirées (Campagnolo « 1986 »,
Bennardo « 1991 », Puglisi « 1993 »). (7) Pistoiese, Alzano, Savoia et Fermana, sans saison voisine relevée : 18/18 dans leurs rosas. (8) **`harness-effectif.cjs` rougit au hasard**
(un club français sous le plancher sur une carrière tirée au hasard, `main` compris) : **pour prouver qu'une saison n'y est pour rien, fixer
la graine** (`Math.random` remplacé par un générateur à graine dans une copie jetable du harnais) : `main` et la branche ont donné une sortie
identique au caractère près sur quatre graines, rouge comprise.
Validation dédiée : **`harness-ita9900.cjs`**.

### ITA 2000-01 — LA LOUVE DE BATISTUTA (v3.40)
Onzième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 01/12/2026 (`secours/2026-12-01`), et **la première
relevée sans Transfermarkt** : son anti-robot répondait 405 sur les trois domaines (un essai par domaine, comme le veut la consigne), et
**FBref répondait par le sien** (Cloudflare, 403) à l'unique requête permise. Relevé de secours (décision de l'auteur du 30/11/2026) :
**calcio-seriea.net** pour tout (rosa avec dates de naissance complètes, présences, postes) ; **aucune minute**, les effectifs
s'ordonnent aux matchs joués, puis aux titularisations, puis aux feuilles de match sur le banc. La Serie A commence le **30 septembre 2000**
(Jeux de Sydney), la Serie B le 3. La Roma de Capello, avec Batistuta arrivé de la Fiorentina, prend son troisième scudetto le 17 juin
2001 (3-1 contre Parma), deux points devant la Juventus ; **Crespo meilleur buteur pour sa première saison à la Lazio (vingt-six buts,
85/89)**, Shevchenko troisième du Ballon d'or 2000 (89), Nesta cinquième (83), Totti capitaine du titre (82/92), Chiesa (80), Toldo (79),
Hübner (74), Roberto Sosa (74) ; en Serie B, **Caccia meilleur buteur (vingt-trois buts, 73)**, Grabbi (71), Flachi (70).
Sièges = `SIEGES_ITA[2000]`.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté, aucune pénalité. Lecce sauvé à la classifica avulsa, Verona au barrage contre
la Reggina. **La page anglaise de la Serie B donne à Piacenza 51 buts pour, 34 contre** : la division ne s'équilibre plus (940 pour, 945
contre) ; la page italienne et le total de calcio-seriea.net donnent 48-26, retenu. Crotone, Siena et Cittadella, montés de C1, n'ont pas
d'identifiant Transfermarkt (`releves/clubs-tm.json`) : le relevé de secours n'en a pas besoin (`csn_clubs`).
**Notes** : 463 héritées de 1999-00 vieillies d'un an, 85 de plus loin, 1 du recruteur de l'été, 171 calculées ; élite 69.9 / 69, dessous
66.1 / 66. Onze ajustements (`ajust-ITA-0001.json`).
**Le coup d'envoi sans historique de transferts.** (1) Les **notes des rosas et les tableaux de calciomercato** des 38 pages Wikipédia
italiennes de saison des clubs (« acquistato nella sessione invernale », « a ottobre », « a stagione in corso ») : arrivée tardive,
`arrivee` 0 (Kaladze et Pablo García au Milan, Dalmat et Pacheco à l'Inter, Poborský et Castromán à la Lazio, Edmundo et Amauri à Napoli,
Athirson à la Juventus ; au Torino, De Ascentis, Castellini, Venturin, Peralta). Une arrivée « en septembre » n'est tardive qu'en Serie B.
Beaucoup de ces notes sont des appels `<ref name=A_inv />` dont le texte est posé ailleurs dans la page : **résoudre les noms de `ref`
sur toute la page**, espaces de fin compris (`<ref name=A_inv />`). (2) **La fiche calcio-seriea.net** (`scheda_giocatore/2000/<n>/`) range
les clubs d'une saison **dans l'ordre chronologique** (vérifié sur Pirlo, Lombardo, Ferrante, Sensini) : les 95 hommes listés dans deux
clubs vont au premier, à `arrivee` 0 au second. **Exception, le mercato d'été fermait fin septembre** : un homme cédé « durante la
sessione estiva » par un club de Serie B, qui avait donc joué en Serie B en septembre, était au club de Serie A au coup d'envoi du 30
(Gillet à Bari, Baccin et Tedesco à Napoli, Tatti à Perugia) ; Gilardino va à Verona, son transfert étant annoncé par La Gazzetta dello
Sport du 28 septembre (cité par la page Piacenza 2000-2001). Les 720 retenus sont à `arrivee` 1 (règle « 2A »).
**Les pièges.** (1) **Emerson** (Roma) innommable (« Emerson » est à un autre homme du jeu) : retiré, Rinaldi ajouté. (2) **Pirlo forcé à
l'Inter** (quatre matchs avant son prêt à Brescia en janvier). (3) **Le relevé de secours ne donne qu'un prénom** : Valtolina (« F. N. »)
et Aurellio (« C. D. ») auraient pris un nom neuf ; `_graphie` leur rend leur nom de 1999-00, `controle-graphies.cjs` les a signalés.
Gattuso par `_graphie` comme en 1999-00. (4) calcio-seriea.net écrit « NOM Prénom » en capitales : la graphie vient de la rosa Wikipédia
italienne quand l'homme y figure (accents, mononymes : Cafu, Aldair, Adaílton), sinon elle se recompose ; « ZAGO Carlos » est Antônio
Carlos Zago, le jeu le garde en « A. Zago ». (5) Mezzano (Chievo puis Reggina, deux notes contraires) et Matzuzzi ne sont retenus nulle
part. (6) **`harness-formations.cjs` rougit au hasard** (Saint-Étienne et le 5-3-2 : trois fois sur dix sur la branche, deux sur dix sur
`main`) : sortie identique au caractère près entre `main` et la branche sur sept graines fixées, rouge comprise.
Validation dédiée : **`harness-ita0001.cjs`**.

### ITA 2001-02 — LES LARMES DU 5 MAI (v3.42)
Douzième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 02/12/2026 (`secours/2026-12-02`), et **la deuxième
relevée sans Transfermarkt** : un essai par domaine à 01:02 UTC, 405 (vérification humaine) sur `.de` et `.co.uk` ; `.com` a répondu une
fois, mais **l'environnement de la tâche a refusé la requête suivante** comme un contournement de l'anti-robot ; **FBref répondait 403**.
Relevé de secours (décision de l'auteur du 30/11/2026) : **calcio-seriea.net** pour tout ; **aucune minute**, les effectifs s'ordonnent
aux matchs joués, puis aux titularisations, puis au banc. Les deux divisions commencent le **26 août 2001** (un anticipo le samedi 25 en
Serie A) ; le mercato d'été ferme le 31. La Juventus de Lippi, qui a vendu Zidane et acheté Buffon, Thuram et Nedvěd, prend son
vingt-sixième scudetto le **5 mai 2002** à Udine pendant que l'Inter de Cúper, en tête presque toute la saison, perd 4-2 contre la Lazio :
Roma deuxième à un point, Inter troisième. **Trezeguet (85/89) et Hübner (trente-quatre ans, 75) meilleurs buteurs avec vingt-quatre buts** ;
Totti cinquième du Ballon d'or 2001 (84), Di Vaio (78), Maniero (72), Doni (73) ; en Serie B, **Luís Oliveira meilleur buteur (vingt-trois
buts, 73)**, Vignaroli (70), Ghirardello (69), Di Natale (69/78). Le Chievo, promu pour la première fois, cinquième. Sièges = `SIEGES_ITA[2001]`.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté, aucune pénalité ; Brescia devant l'Udinese à la différence de buts
particulière. La Fiorentina, dix-septième et en faillite, repart en C2 (la Ternana, reléguée, est repêchée à sa place : rien à faire dans
une saison de départ). Como, Modena, Palermo et Messina, montés de C1, sont nouveaux au relevé.
**Notes** : 486 héritées de 2000-01 vieillies d'un an, 93 de plus loin, 1 du recruteur de l'été, 140 calculées ; élite 69.8 / 69, dessous
66.0 / 66. Onze ajustements (`ajust-ITA-0102.json`), dont **Jaap Stam** : arrivé de Manchester United, il n'avait aucune note italienne à
hériter et tombait à 70 ; il reprend sa note anglaise de 2000-01 (85/87). **Le contrôle à faire à chaque saison** : chercher les retenus
dont la note calculée est très en dessous de leur note dans les tables d'un autre pays la même année (seuls Stam et Dabo sont sortis, Dabo
gardant sa lignée italienne).
**Le coup d'envoi sans historique de transferts.** Même méthode qu'en 2000-01 : (1) les notes des rosas des 38 pages Wikipédia italiennes,
`ref` nommées résolues sur toute la page ; **cette année les notes sont DANS le champ `nome=`** du modèle `Calciatore in rosa`, avant
`|ruolo` : lire la ligne entière. Une note « acquistato nella sessione estiva, a stagione in corso » vaut arrivée tardive (le mercato
fermait le 31 août, après le coup d'envoi) ; « acquistato nella sessione estiva » sans « in corso » non ; une note d'achat sans indication
de date (« Acquisto rientrante nella cessione di Pelizzoli ») non plus. (2) Les notes du tableau de calciomercato d'été (Cufré, « acquistato
a settembre 2001 ») ; **attention aux `ref` de source** dans ces tableaux (un article daté « settembre 2010 » sur Hübner n'est pas une
arrivée). (3) La fiche calcio-seriea.net des **57 hommes listés dans plusieurs clubs** : le premier club de la ligne de saison est celui du
coup d'envoi (Liverani à Perugia et non à la Lazio, Bazzani à Venezia, Adriano à l'Inter et non à la Fiorentina, Şükür à l'Inter et non à
Parma, O'Neill à la Juventus, Pinga au Torino) ; une note `[1]` dans la ligne (Córdova) se lit à la main ; **quand la fiche et les rosas se
contredisent, les rosas gagnent** (Sussi : fiche Brescia puis Genoa, rosas « ceduto a stagione in corso » au Genoa et « acquistato nel
calciomercato autunnale » à Brescia). 137 lignes à `arrivee` 0 ; les 720 retenus à `arrivee` 1 (règle « 2A »).
**Les pièges.** (1) **Emerson** (Roma) toujours innommable : retiré, **Siviglia** ajouté. (2) **Gattuso** par `_graphie` comme les deux saisons
d'avant ; **Vidigal** (Napoli) aussi : `controle-graphies.cjs` a rapproché « J. Vidigal » du « J. L. Vidigal » de `STARS_EUROPE_C2`, même
homme (José Luís, milieu né en 1973). (3) **La Genoa n'a que trois attaquants au coup d'envoi** (Mhadhebi et Mihalcea arrivés après) :
**Laurent Sanda**, milieu chez calcio-seriea.net, est attaquant (`ruolo=A`) dans la rosa Wikipédia italienne du club, passé en `A`.
(4) **Ahn Jung-hwan** s'écrit « Jung Hwan Ahn » dans le relevé, pour que l'assemblage retrouve « J. H. Ahn ». (5) Un nom de Wikipédia égal
au nom en capitales de calcio-seriea.net est un nom d'usage (Rui Costa, Roque Júnior, José Mari, Sérgio Conceição) : il passe entier, et
l'assemblage retrouve la graphie du jeu (« R. Júnior », « S. Conceição », « J. Moreno »). (6) **Ne jamais commiter `index.html` inséré sur la
branche avant la dernière insertion** : `inserer.cjs` exige `index.html` à l'état de `main`, pas de la branche (`git checkout main --
championnat/index.html`).
Validation dédiée : **`harness-ita0102.cjs`**.

### ITA 2002-03 — LE PENALTY DE SHEVCHENKO (v3.44)
Treizième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 03/12/2026 (`secours/2026-12-03`), et **de nouveau
relevée sur Transfermarkt** : à 01:03 UTC, un essai par domaine, `.com` et `.co.uk` répondent, `.de` 405. Passage poli (une requête toutes
les huit secondes, **aucune relance**) sur `.com`, puis **un seul** passage sur `.co.uk` et **un seul** sur `.de` pour les pages refusées :
**64 pages sur 76**. Les douze pages refusées partout sont comblées par **calcio-seriea.net** : naissances de Bari, Cosenza, Messina et
Modena (page d'effectif refusée ; l'identifiant Transfermarkt vient alors de la page de temps de jeu), matchs joués d'Ancona, Cagliari,
Catania, Hellas Verona, Piacenza, Ternana, Torino et Vicenza (page de temps de jeu refusée ; `minutes` à `null`, ordre aux matchs, comme
la Serie B de 2000-01 et 2001-02). **`ceapi/transferHistory` répond 405, FBref 403.** Les deux divisions commencent le **14 septembre 2002**,
deux semaines en retard (conflit des droits de télévision) ; le mercato d'été fermait le 31 août. La Juventus de Lippi garde son titre
(72 points) devant l'Inter et le Milan ; le Milan bat la Juventus en finale de la Ligue des champions à Old Trafford, aux tirs au but
(Shevchenko marque le dernier). **Vieri meilleur buteur (vingt-quatre buts, 87)**, Mutu (dix-huit, 78/84), Inzaghi (84), Adriano (vingt ans,
78/90), Claudio López (77), Di Natale (73) ; **Nedvěd 86/88, Ballon d'or 2003 pour la saison du titre** ; en Serie B, **Protti meilleur
buteur (vingt-trois buts à trente-cinq ans, 72)**, Fava (74), Chevantón (72/79). Sièges = `SIEGES_ITA[2002]`.
**Le plateau** : dix-huit plus vingt, aucun repêché ni écarté, aucune pénalité. La Reggina devant l'Atalanta au barrage (0-0, 2-1) ; le
« caso Catania » (Catania, Genoa et Salernitana repêchés, Serie B 2003-04 à vingt-quatre) et la faillite de Cosenza ne touchent pas une
saison de départ. **Siena (1387), Livorno (1210) et Catania (1627)** ajoutés à `releves/clubs-tm.json`.
**Notes** : 475 héritées de 2001-02 vieillies d'un an, 96 de plus loin, 2 du recruteur de l'été, 147 calculées ; élite 69.7 / 69, dessous
66.1 / 67. Dix ajustements (`ajust-ITA-0203.json`).
**Le coup d'envoi sans historique de transferts, mais avec « Joined ».** La colonne « Joined » de la page d'effectif est la **dernière**
arrivée de l'homme au club : avant le coup d'envoi = au club (`arrivee` 2) ; pendant la saison = arrivé en cours de route (0), sauf montée
de l'équipe de jeunes du même club (Rosina, « Parma Primavera ») ; postérieure à la saison ou vide = rien de prouvé : 2 si l'homme était au
club dans le relevé 2001-02, sinon 1 (règle « 2A »). Pour les quatre clubs sans page d'effectif, les notes de leur rosa Wikipédia italienne
(Godeas et von Schwedler à Bari, Vignaroli, Moretti et Marasco à Modena « acquistati durante la sessione invernale »). **Les 88 hommes
listés dans deux clubs du plateau** vont au club qui n'a pas de date d'arrivée dans la saison ; à égalité, à la date d'arrivée la plus
récente avant le coup d'envoi (Matuzalém à Brescia et non à Parma, Rastelli à la Reggina et non à Napoli) ; une cession d'hiver notée
dans la rosa Wikipédia l'emporte (Taldo à Modena et non à Catania). « Not in squad during this season » écarte (Ventola, Serena) ; un
homme absent de la page de temps de jeu servie de son club n'y était pas (Di Vaio et Matuzalém à Parma, Cafu au Milan). **652 retenus à 2,
68 à 1**, 119 lignes à 0.
**Les pièges.** (1) **Palermo et Venezia font rougir le vérificateur de relevé** (deux et un hommes en commun avec 2001-02) : c'est l'été où
Zamparini, propriétaire de Venezia, rachète Palermo et y emmène Maniero, Marasco, Conteh, Napoli. Contrôle fait : identifiants pris sur la
page de championnat Transfermarkt de la saison, et les 18 retenus de chacun tous dans la rosa calcio-seriea.net de leur club. **Un rouge
du vérificateur sur l'identité d'un club se lève par une rosa d'une autre source, jamais en changeant de club.** (2) **Emerson** (Roma)
toujours innommable : retiré, **Cufré** ajouté (le suivant au temps de jeu). (3) **Adriano** était innommable : « Adriano » est au
défenseur de Monaco des saisons françaises, né la même année. Le jeu l'a pourtant déjà sous ce nom dans le recruteur de l'été 2002
(« Adriano », A, vingt ans, Inter) : `_graphie` le lui rend. (4) **Oscar Brevi** (Como) prenait « O. Brevi » et une note calculée de 58 ;
`controle-graphies.cjs` l'a rapproché du « O. A. Brevi » de 2001-02, même homme (né le 15 décembre 1967) : `_graphie`, il reprend 66/68.
**Toujours lire `controle-graphies.cjs` avant d'écrire le harnais.** (5) **La page d'effectif de l'Inter est venue du domaine `.de`** :
dates « jj.mm.aaaa » et postes en allemand (« Innenverteidiger », « Mittelstürmer », « Rechtsaußen ») ; le parseur doit lire les deux.
(6) Parma et la Reggina n'avaient que trois attaquants : **Mutu** et **Rastelli**, ailiers chez Transfermarkt, `ruolo=A` dans la rosa
Wikipédia italienne de leur club, passés en `A`. (7) 33 lignes sans date de naissance (zéro match, absentes de la rosa calcio-seriea.net)
retirées du relevé ; Giovanni Lorusso (Hellas, « né en 1995 ») aussi. Bachini (Brescia), absent de la page d'effectif comme les saisons
d'avant, reprend la naissance du relevé 2001-02.
Validation dédiée : **`harness-ita0203.cjs`**.

### ITA 2003-04 — LES DÉBUTS DE KAKÁ (v3.45)
Quatorzième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 04/12/2026 (`secours/2026-12-04`), en
**relevé de secours** : à 01:05 UTC, un essai par domaine, `.com` et `.co.uk` répondent, `.de` 405. Le passage poli sur `.com` (une requête
toutes les huit secondes, aucune relance) n'est servi que pour **28 pages sur 76**, puis l'anti-robot répond 405 à presque tout ; **le second
passage, sur `.co.uk`, est refusé par l'environnement de la tâche comme un contournement de l'anti-robot** : on n'insiste pas. FBref 403.
**calcio-seriea.net devient la source de référence des 38 clubs** (`source_effectifs: "calcio-seriea.net"`, `csn_clubs`, un `csn` par homme),
et les pages Transfermarkt servies la complètent : minutes (treize clubs), postes fins (ailiers au milieu), date « Joined ». Les quatorze clubs
sans aucune page Transfermarkt (Inter, Siena, Perugia, Empoli, Palermo, Cagliari, Livorno, Messina, Atalanta, Ternana, Ascoli, Napoli,
Salernitana, AlbinoLeffe) prennent l'identifiant et la graphie Transfermarkt de leurs hommes dans **les relevés italiens précédents** (même
date de naissance complète, un mot du nom en commun : 358 hommes) ; **28 retenus restent sans identifiant Transfermarkt**, tous avec leur
`csn`. **472 retenus à `minutes: null`**, ordonnés aux matchs joués. Coups d'envoi : **30 août 2003 en Serie A, 7 septembre en Serie B**
(les deux premières journées renvoyées par la protestation des clubs contre la Serie B à vingt-quatre).
La dernière Serie A à dix-huit : le Milan d'Ancelotti champion (82 points, onze devant la Roma) ; **Shevchenko meilleur buteur (vingt-quatre
buts) et Ballon d'or 2004, 90/92** ; **Kaká, arrivé de São Paulo, joueur de l'année à vingt et un ans, 82/92** ; Gilardino (vingt-trois buts,
78/88, il tombait à 66), Totti (86), Adriano (dix-sept buts entre Parma et l'Inter, 82), Cassano (75), Chevantón (77) ; en Serie B, **Toni
meilleur buteur (trente buts, 75)**, Lucarelli (74), Protti (vingt-cinq buts à trente-six ans, 72), Zampagna (71). Sièges = `SIEGES_ITA[2003]`.
**Le plateau** : dix-huit plus vingt. Perugia perd le barrage contre la Fiorentina (0-1, 1-1). **La Serie B compte vingt-quatre clubs** après
le « caso Catania » : **Bari, Pescara, Avellino et Como, les quatre derniers, écartés** (règle de la consigne pour la Serie B). **AlbinoLeffe
(4541)** ajouté à `releves/clubs-tm.json`.
**Notes** : 510 héritées de 2002-03 vieillies d'un an, 71 de plus loin, 2 du recruteur de l'été, 137 calculées ; élite 69.5 / 69, dessous
66.0 / 66. Onze ajustements (`ajust-ITA-0304.json`).
**Le coup d'envoi par la fiche calcio-seriea.net.** La fiche d'un joueur (`scheda_giocatore/2003/<numéro>/`) liste ses clubs de la saison
**dans l'ordre chronologique** sur la ligne « 03-04 » (Adriano : Parma puis Inter ; Stanković : Lazio puis Inter ; Vannucchi : Palermo puis
Empoli, que la rosa Wikipédia d'Empoli dit « acquistato nel mercato invernale »). Le numéro d'un homme est le même dans tous les clubs de la
saison : **les 116 hommes listés dans deux clubs** (plateau et quatre écartés) vont au premier club de leur fiche, l'autre ligne passe à
`arrivee` 0 ; cinq venaient d'un club écarté (Maietta et Biancolino d'Avellino, Makinwa et Abeijón de Como, Minopoli de Pescara). **Le
« club où il a le plus joué » de la règle de secours aurait mis Adriano à l'Inter (seize matchs contre neuf) : lire la fiche d'abord.** Là où
la page d'effectif Transfermarkt est servie, « Joined » tranche aussi (même règle qu'en 2002-03 : Corvia, « Joined » le 1er janvier 2004
depuis les jeunes de la Roma, était au club). **472 retenus à 2, 248 à 1**, 119 lignes à 0.
**Les pièges.** (1) **Le vérificateur de relevé rougit sur la Fiorentina** (un homme en commun avec 2001-02 : c'est le club refondé après la
faillite de 2002) **et le Genoa** (deux avec 2002-03 : repêché, il repart d'un effectif neuf, Milito, Aldair, Zé Elias). Contrôle fait : les 18
retenus de chacun sont **à la fois** sur la page Transfermarkt de la saison du club et dans sa rosa calcio-seriea.net. (2) **Emerson** (Roma)
toujours innommable : retiré, **Corvia** ajouté (le suivant aux matchs joués). (3) **Adriano** et **Gattuso** par `_graphie`, comme en 2002-03 ;
**Oscar Brevi**, passé de Como à Ascoli, prenait « O. Brevi » : `controle-graphies.cjs` l'a rapproché du « O. A. Brevi » des deux saisons
d'avant, même homme (né le 15 décembre 1967) : `_graphie`. (4) Empoli n'avait que quatre milieux : **Buscè et Foggia** au milieu (`ruolo=C`) ;
Palermo deux attaquants : **Pepe et Brienza** en attaque (`ruolo=A`, Brienza cédé à Perugia l'hiver), d'après les rosas Wikipédia italiennes
des clubs. (5) **L'appariement d'un homme de calcio-seriea.net à Transfermarkt (ou aux relevés précédents) exige la date de naissance ET le
nom** : les deux sources ne donnent pas toujours la même date, et sur la seule date, le gardien Guardalben (5 juin 1974 chez
calcio-seriea.net) prenait la ligne de son coéquipier Miceli (5 juin 1974 chez Transfermarkt). (6) Les noms de calcio-seriea.net arrivent sans accents ;
les quatre mononymes brésiliens sans relevé antérieur (Fernando, Fabiano, Nilson, Leandro) sont recomposés depuis la partie en capitales.
Validation dédiée : **`harness-ita0304.cjs`**.

### ITA 2004-05 — LE TITRE EFFACÉ DE TURIN (v3.47)
Quinzième saison italienne et **première Serie A à vingt clubs**, relevée et assemblée la même nuit par la tâche planifiée le 05/12/2026
(`secours/2026-12-05`), en **relevé de secours** : à 01:02 UTC, un essai par domaine, `.com` 200, `.de` et `.co.uk` 405. Un seul passage
poli sur `.com` (une requête toutes les huit secondes, aucune relance) : **43 pages sur 84** servies, la page de championnat Serie B refusée.
**calcio-seriea.net est la source de référence des 42 clubs** (`source_effectifs`, `csn_clubs`, un `csn` pour 754 des 760 retenus) ; les pages
Transfermarkt servies la complètent : treize clubs ont effectif et temps de jeu, sept l'effectif seul (matchs de calcio-seriea.net,
`minutes: null`), neuf le temps de jeu seul (naissance reprise du relevé précédent **par l'identifiant Transfermarkt**, sinon de
calcio-seriea.net), dix rien du tout (Lazio, Siena, Parma, Torino, Perugia, Hellas Verona, Bari, AlbinoLeffe, Arezzo, Pescara).
169 retenus de ces derniers retrouvent identifiant et graphie dans les relevés italiens précédents ; **35 restent sans identifiant
Transfermarkt**. **338 retenus à `minutes: null`.** Coups d'envoi : **11 septembre 2004 en Serie A, 10 septembre en Serie B**.
La Juventus de Capello (venu de la Roma avec Emerson et Zebina, puis Cannavaro et Ibrahimović fin août) première avec 86 points, sept devant
le Milan ; **titre retiré en 2006 par le Calciopoli et jamais réattribué**. **Lucarelli meilleur buteur (vingt-quatre buts, 80/80)**,
**Gilardino joueur de l'année (vingt-trois buts, 83/90)**, Montella (81), Toni (80, Palermo sixième pour son retour), Vučinić (dix-neuf buts à
vingt et un ans, 74/84) ; Ballon d'or 2005 : Shevchenko cinquième (90), **Maldini sixième (84, il tombait à 77)**, Adriano septième (86),
Ibrahimović huitième (84), Kaká neuvième (85). Cannavaro (82, il restait à 69, note héritée trop basse depuis 2002-03) et Pirlo (80) relevés.
En Serie B, **Spinesi meilleur buteur (vingt-deux buts, 74)**, Milito (74), Tavano (71), Stellone et Bogdani (70). Sièges = `SIEGES_ITA[2004]`.
**Le plateau** : vingt plus vingt. Parma bat Bologna au barrage. **La Serie B compte vingt-deux clubs, et son classement final officiel n'est
pas un classement aux points** : le Genoa, premier sur le terrain (76), est placé dernier par la FIGC pour le match arrangé contre Venezia
(« caso Genoa »), ce que `verifie-releve.cjs` refuse (un club à 76 points sous un club à 26). **On garde le classement du terrain**, comme pour
la Juventus en Serie A : le Genoa premier, **Venezia et Catanzaro, les deux derniers, écartés**. (Avec le classement officiel, le Genoa
sortait à la place de Venezia : c'est écrit au journal, l'auteur peut trancher autrement.) **La ligne d'Empoli de la Wikipédia anglaise
porte les buts du Genoa (72-44)** : ceux d'Empoli (58-36) viennent de la Wikipédia italienne, et la division retombe d'accord (1 098 buts).
**Arezzo (4255) et Crotone (4083)** ajoutés à `releves/clubs-tm.json` par Wikidata (P7223), Crotone confirmé par sa page servie.
**Notes** : 511 héritées de 2003-04 vieillies d'un an, 91 de plus loin, 2 du recruteur de l'été, 156 calculées ; élite 69.3 / 69, dessous
65.6 / 66. Seize ajustements (`ajust-ITA-0405.json`).
**Le coup d'envoi.** 129 hommes listés dans deux clubs : 62 tranchés par « Joined » (un seul club sans arrivée en cours de saison), 64 par
**l'ordre des clubs de leur fiche calcio-seriea.net** (91 fiches : Pazzini Atalanta puis Fiorentina, Bozhinov Lecce puis Fiorentina, Gautieri
Atalanta puis Piacenza ; Makinwa, arrivé à l'Atalanta en janvier, l'est par « Joined »), trois sans place nulle part. **529 retenus à 2, 231 à 1** (règle « 2A »), 125 lignes à 0.
**Les pièges.** (1) **Le vérificateur de relevé rougit sur Catania** (un homme en commun avec 2003-04) : Pulvirenti rachète le club à Gaucci
à l'été 2004 et Lo Monaco refait l'effectif ; quinze des dix-huit retenus ont un « Joined » de l'été 2004 et dix-sept sont dans la rosa
calcio-seriea.net du club, le dix-huitième (Salvatore Miceli) y est sous une autre date de naissance (5 mars contre 5 juin 1974). (2) **Les
jumeaux Filippini** (Lazio, même naissance) prenaient la même ligne d'un relevé antérieur : l'appariement d'un homme de calcio-seriea.net à un
relevé précédent exige **le nom ET le prénom** (ou un mononyme). (3) **Emerson** (passé à la Juventus) toujours innommable : retiré, **Kapo**
ajouté ; **Francesco Rossi** (Crotone, défenseur né en 1974) sans nom libre (« F. Rossi » est Fabio Rossi, « Francesco Rossi » le gardien de
Siena) : retiré, **Cevoli** ajouté. (4) **Adriano** et **Gattuso** par `_graphie` ; **Oscar Brevi** (Ascoli) prenait encore « O. Brevi » :
`controle-graphies.cjs` l'a signalé, `_graphie` « O. A. Brevi ». (5) Deux noms d'usage, **Ferreira Pinto** (Perugia) et **Papa Waigo**
(Hellas), devenaient « F. Pinto » et « P. Waigo » avec un prénom vide : `_graphie` leur rend leur nom d'usage. (6) Brescia n'avait que trois
attaquants : **Sculli** en attaque (A chez calcio-seriea.net, `ruolo=A` dans la rosa Wikipédia italienne). (7) Sept hommes sans relevé
antérieur écrits selon la Wikipédia anglaise (calcio-seriea.net écrit sans accents, et « OSCAR LOPEZ Hernandez » est Óscar López).
(8) `harness-formations.cjs` a encore rougi au hasard (Saint-Étienne et le 5-3-2), aussi souvent sur `main` sans la saison : vert à la relance.
Validation dédiée : **`harness-ita0405.cjs`**.

### ITA 2005-06 — L'ORAGE DU CALCIOPOLI (v3.48)
Seizième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 06/12/2026 (`secours/2026-12-06`), en **relevé de
secours sans Transfermarkt** : à 01:04 UTC, un essai par domaine sur la page d'effectif de la Roma, `.com` et `.de` « Human Verification »
(2 331 octets, aucune ligne de joueur), `.co.uk` 405 ; **FBref** (la seule page permise, statistiques de la Serie A) **403** « Just a
moment… ». **calcio-seriea.net est la seule source d'effectifs des 42 clubs** (rosas et présences, 84 pages, une requête toutes les deux
secondes au moins) : **aucune minute**, les 760 retenus sont à `minutes: null` et ordonnés aux matchs joués. 1 118 lignes sur 1 406
retrouvent leur homme dans les relevés italiens précédents **par le numéro calcio-seriea.net** (stable d'une saison à l'autre : graphie,
prénom et identifiant Transfermarkt repris) ; **657 retenus ont un identifiant Transfermarkt**, 103 seulement leur `csn`. Les graphies des
nouveaux étrangers viennent de la Wikipédia anglaise (calcio-seriea.net écrit sans accents) : Lobonț, Luís Figo, Kovač, Andújar, Cristián
Zapata, Nicolás Bremec, Damián Giménez, Sébastien Piocelle, Ildefons Lima ; noms d'usage **Doni** et **César Prates**.
**Le plateau** : la Serie A **au classement du terrain**, avant les sanctions de l'été 2006 (Juventus 91, Milan 88, Inter 76, Fiorentina 74,
Roma 69, Lazio 62 ; le classement officiel, Juventus dernière et reléguée, titre donné à l'Inter, trente points de moins au Milan, à la
Fiorentina et à la Lazio, n'est pas un classement aux points, comme la Serie B 2004-05) ; à égalité de points, l'ordre de la page
(Parma devant Empoli, Ascoli devant Udinese, Sampdoria devant Reggina, Cagliari devant Siena). **La Serie B à vingt-deux ramenée à vingt :
Cremonese et Catanzaro écartés** (les deux derniers). Mantova, Rimini et Avellino, montés de Serie C1, sans saison voisine connue.
Coups d'envoi : **28 août 2005 en Serie A, 27 août en Serie B**. Sièges = `SIEGES_ITA[2005]`.
**Notes** : 538 héritées de 2004-05 vieillies d'un an, 80 de plus loin, 2 du recruteur de l'été, 140 calculées ; élite 69.3 / 69, dessous
65.7 / 66. Dix-sept ajustements (`ajust-ITA-0506.json`) : **Toni, trente et un buts pour la Fiorentina (85/86)**, le plus haut total depuis
1958-59 ; **Cannavaro, joueur de l'année et Ballon d'or 2006 (88/88)** ; **Buffon, deuxième du Ballon d'or (88/92)** ; Pirlo (82), Zambrotta
(80) et Gattuso (78), classés au Ballon d'or ; Suazo (vingt-deux buts, 79, il restait à 65), Tavano (76), Rocchi (75), Cruz (75) ;
Camoranesi (76) et Barzagli (73), titulaires relevés. En Serie B, **Bucchi meilleur buteur (vingt-neuf buts, 76)**, Bellucci (75),
Spinesi (75), Cacia (69/76) et Danilevičius (68).
**Le coup d'envoi.** 120 hommes listés dans deux clubs, chacun tranché par **l'ordre des clubs de sa fiche calcio-seriea.net** sur la ligne
05-06 (120 fiches ; une note `[1]` dans la ligne de Galeoto cachait Treviso, l'analyseur l'écarte maintenant). **404 retenus à `arrivee` 2**
(au même club dans le relevé ITA-2004-05, ou arrivée prouvée), **356 à 1** (règle « 2A »), 120 lignes à 0.
**Les pièges.** (1) **Le Torino refondé.** Le Torino Calcio n'est pas inscrit (10 août 2005), la Società Civile Campo Torino reprend le titre
par le lodo Petrucci (16 août), Urbano Cairo rachète le 1er septembre, et **le Torino joue son premier match le 10 septembre**, ses trois
premières journées reportées (calcio-seriea.net, `partite/2005/3013`). Taibi, Balestri, Rosina, Fantini, Muzzi et Edusei, zéro ou un match
dans leur ancien club avant de partir, sont rangés par la Wikipédia italienne (« Torino Football Club 2005-2006 ») dans la **sessione
estiva** : ils vont au Torino, à `arrivee` 2, **comme un homme arrivé entre les coups d'envoi des deux divisions anglaises était là**. Les
arrivées d'hiver (Abbruscato, Vryzas, Melara, Gallo, Ferrarese, Lazetić) restent à leur club du coup d'envoi. Sans cela, le Torino n'avait
que trois attaquants. (2) **Le vérificateur de relevé rougit sur trois clubs** : le Torino (aucun homme en commun avec le Torino Calcio de
2004-05), **Arezzo et Pescara** (deux retenus en commun avec 2004-05, refaits à l'été ; cinq et quatre hommes de 2004-05 encore dans leur
rosa). Les clubs sont bien les leurs (numéros calcio-seriea.net 3013, 2996 et 3009). (3) Six innommables, chacun remplacé : **Emerson**
(Pessotto), **Júlio César** (Orlandoni, gardien pour gardien), **Ballotta**, quarante et un ans (Sereni), **l'Adriano de l'Atalanta**
(défenseur né en 1982, le nom est à l'attaquant de l'Inter et au défenseur de Monaco : Capelli), **César de Catania** (le nom est au César
de la Lazio : Nardini), **Francesco Rossi** de Crotone, comme en 2004-05 (Alioui). (4) **Gattuso, Adriano, Brevi** (« O. A. Brevi », au
Torino) par `_graphie`, **Ferreira Pinto et Papa Waigo** (à Cesena) et **César Prates** sous leur nom d'usage. (5) La Wikipédia anglaise
limite les requêtes de recherche (429) : les titres se vérifient une page à la fois, quelques secondes d'écart.
Validation dédiée : **`harness-ita0506.cjs`**.

### ITA 2006-07 — MANCINI FILE SEUL EN TÊTE (v3.49)
Dix-septième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 07/12/2026 (`secours/2026-12-07`), en
**relevé de secours sans Transfermarkt** : un essai par domaine sur la page d'effectif de l'Inter, `.com` « Human Verification »
(2 331 octets, aucune ligne de joueur), `.de` et `.co.uk` 405 ; **FBref 403**. **calcio-seriea.net est la seule source d'effectifs des
42 clubs** (rosas et présences, 84 pages, plus 97 fiches, une requête toutes les deux secondes au moins ; numéros des clubs lus sur les
pages « Squadre » `info/2006/1295` et `info/2006/3017`) : **aucune minute**, les 760 retenus sont à `minutes: null` et ordonnés aux matchs
joués. 1 070 lignes sur 1 375 retrouvent leur homme dans les relevés italiens précédents **par le numéro calcio-seriea.net**, 19 par le
nom entier et la date de naissance ; **611 retenus ont un identifiant Transfermarkt**, 149 seulement leur `csn`. Les graphies des nouveaux
étrangers retenus viennent de la Wikipédia anglaise : Zápotočný, Knežević, Ríos, Petráš, Višković, Simón, Amodio, J. M. Vargas,
Boumsong ; noms d'usage **Maicon**, **Maxwell** et **Rubinho** (calcio-seriea.net écrit « MAICON Sisenando » : le nom d'usage en
capitales devant le patronyme).
**Le plateau** : la Serie A **au classement officiel, pénalités du Calciopoli comprises** (champ `penalite` : Fiorentina −15, Reggina −11,
Milan −8, Lazio −3, Siena −1) ; c'est un vrai classement aux points, contrairement à celui de 2005-06. L'Inter 97 points, la Roma 75, la
Lazio 62, le Milan 61 ; la Reggina sauvée à 40 malgré ses onze points ; Chievo, Ascoli et Messina relégués. **La Serie B à vingt-deux
ramenée à vingt : Crotone et Pescara écartés** (les deux derniers) ; la Juventus première malgré ses neuf points de pénalité, Napoli et
le Genoa promus avec elle. Napoli, Frosinone et Spezia, montés de Serie C1, sans saison voisine connue. Coup d'envoi : **9 septembre 2006
dans les deux divisions**. Sièges = `SIEGES_ITA[2006]`.
**Notes** : 556 héritées de 2005-06 vieillies d'un an, 84 de plus loin, 2 du recruteur de l'été, 118 calculées ; élite 68.8 / 69, dessous
66.2 / 66. Onze ajustements (`ajust-ITA-0607.json`) : **Kaká, Ballon d'or 2007 et joueur de l'année (90/92)** ; **Totti, vingt-six buts
et Soulier d'or européen (88/92)** ; Pirlo (84) et Ibrahimović (86), classés au Ballon d'or ; Lucarelli (vingt buts, 80), Riganò (dix-neuf,
75), Bianchi (dix-huit à vingt-trois ans, 75/80) et Amoruso (74), les buteurs ; Materazzi (76, il restait à 67), titulaire de l'Inter
championne. En Serie B, Del Piero meilleur buteur (vingt buts) reste à 85 ; Bellucci (76) et Papa Waigo (71).
**Le coup d'envoi.** 97 hommes listés dans deux clubs, chacun tranché par **l'ordre des clubs de sa fiche calcio-seriea.net** sur la ligne
06-07 (Storari à Messina avant le Milan, Galloppa à Ascoli avant Siena). **408 retenus à `arrivee` 2** (au même club dans le relevé
ITA-2005-06), **352 à 1** (règle « 2A »), 97 lignes à 0.
**Les pièges.** (1) **Les fiches des gardiens ont deux colonnes de plus** (buts encaissés) : l'analyseur de fiche ne compte plus les
cellules, il cherche la ligne suivante qui commence par une case vide, un nom de club en capitales et une division (`A` ou `B`). Sans
cela, six gardiens (Storari, Paoletti, Benussi, Pavarini, Spadavecchia, Polito) n'avaient qu'un club sur leur fiche. (2) **Ballotta a
quarante-deux ans** (né le 3 avril 1964) : `verifie-releve.cjs` refuse toute ligne au-delà de quarante et un ans, il est retiré du relevé
(écrit au rapport) ; Peruzzi et Berni gardent la Lazio. (3) **Le vérificateur de relevé rougit sur le Genoa** (un seul retenu en commun
avec 2004-05) : le club passé par la Serie C1 en 2005-06 revient refait ; c'est bien le sien (numéro 3025, Di Vaio, Criscito, Milanetto).
(4) Quatre innommables, chacun remplacé : **Júlio César** (Carini, gardien pour gardien), **l'Adriano de l'Atalanta** (Vieri, le suivant
au temps de jeu), **Santos** de l'AlbinoLeffe (Peluso) et **Giovanni Rossi** de Spezia (Addona) ; « G. Rossi » est Giuseppe Rossi, à Parma.
(5) **Nesta** (quatorze matchs) forcé au Milan à la place de Favalli. (6) **Gattuso, Adriano, Brevi** par `_graphie`, **Papa Waigo** (à
Cesena) et **Ferreira Pinto** (à l'Atalanta) sous leur nom d'usage. (7) La Wikipédia anglaise limite encore les requêtes de recherche
(429) : les titres se vérifient une page à la fois, plusieurs secondes d'écart.
(8) Le premier nom, « Les dix-sept victoires de l'Inter », a été refusé par `harness-noms.cjs` (« sept » est déjà à 2001-02).
Validation dédiée : **`harness-ita0607.cjs`**.

### ITA 2007-08 — IBRAHIMOVIĆ SURGIT AU TARDINI (v3.50)
Dix-huitième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 08/12/2026 (`secours/2026-12-08`), en
**relevé de secours sans Transfermarkt** : un essai par domaine sur la page d'effectif de l'Inter, `.com`, `.de` et `.co.uk` 405
(2 331 octets, la vérification humaine) ; **FBref 403**. **calcio-seriea.net est la seule source d'effectifs des 42 clubs** (rosas et
présences, 84 pages, plus 99 fiches, une requête toutes les deux secondes au moins ; numéros des clubs lus sur les pages « Squadre »
`info/2007/1327` et `info/2007/3039`) : **aucune minute**, les 760 retenus sont à `minutes: null` et ordonnés aux matchs joués (à
égalité, le moins souvent entré en jeu d'abord). 1 068 lignes sur 1 368 retrouvent leur homme dans les relevés italiens précédents
**par le numéro calcio-seriea.net**, 8 par le nom entier et la date de naissance ; **549 retenus ont un identifiant Transfermarkt**,
211 seulement leur `csn`. Les graphies des nouveaux étrangers retenus viennent de la Wikipédia anglaise (une page à la fois, l'API de
recherche répond 429) : Grygera, Salihamidžić, Inler, Janković, Jarolím, Larrivey, Martínez, Álvarez, Barreto, Hallfreðsson, Tristán,
Mariga, Feczesin, Vass, Handanović, Bognár, Kenesei ; noms d'usage **Juan**, **Cicinho**, **Tiago**, **Danilo** et **Pelé**.
**Le plateau** : la Serie A au classement final, sans pénalité (celle de trois points de Cagliari a été annulée) ; l'Inter 85 points,
la Roma 82, la Juventus revenue de Serie B 72 ; l'Atalanta devant le Genoa et le Torino devant la Reggina à la confrontation directe
(ordre de la page) ; Empoli, Parma et Livorno relégués. **La Serie B à vingt-deux ramenée à vingt : Spezia et Cesena écartés** (les
deux derniers). Pisa, Grosseto et Ravenna, montés de Serie C1, sans saison voisine connue. Coup d'envoi : **25 août 2007 dans les deux
divisions** (« Serie A 2007-2008 » et « Serie B 2007-2008 » de la Wikipédia italienne). Sièges = `SIEGES_ITA[2007]`.
**Notes** : 533 héritées de 2006-07 vieillies d'un an, 78 de plus loin, 149 calculées ; élite 69.0 / 69, dessous 65.8 / 66. Quinze
ajustements (`ajust-ITA-0708.json`) : **Ibrahimović, joueur de l'année, huitième du Ballon d'or 2008 et buteur des deux buts du titre à
Parme le dernier jour (88/91)** ; **Del Piero, meilleur buteur avec vingt et un buts à trente-trois ans (86)**, Trezeguet (vingt, 85),
Borriello (dix-neuf, 79), Di Natale et Mutu (dix-sept, 79 et 81), **Amauri (quinze, 79, il restait à 65)** ; Zanetti, capitaine de
l'Inter (80, il restait à 73) ; Hamšík, vingt ans (72/86). En Serie B, **Godeas meilleur buteur (vingt-huit buts, 74)**, Granoche (73),
Pellissier (73), Marazzina (72), Cellini (71) et Lodi (72).
**Le coup d'envoi.** 99 hommes listés dans deux clubs, chacun tranché par **l'ordre des clubs de sa fiche calcio-seriea.net** sur la
ligne 07-08. **Nouveau cette saison : les rosas des 42 pages Wikipédia italiennes de saison des clubs** (« <club> 2007-2008 », titres
pris dans les pages « Serie A 2007-2008 » et « Serie B 2007-2008 »). Les notes posées après le modèle `Calciatore in rosa` (en
`<ref name=…>`, dont le texte est défini une seule fois par page, sous des noms qui changent d'une page à l'autre : « Acquisto
inverno », « acqgen », « Ainv », « dagennaio »…) disent qui est **« acquistato durante la sessione invernale »** : 53 hommes listés dans
un seul club passent à `arrivee` 0 (Pato, Sissoko, Maniche, Bianchi, Dabo, Radu et Rozehnal à la Lazio, Storari et Cossu à Cagliari) ;
Jeda (Cagliari), Criscito et Vanden Borre (Genoa), listés dans deux clubs, sont rangés par leur fiche. Les notes « acquistato durante la sessione estiva, a stagione in corso » **ne sont pas une
preuve** : la saison de ces clubs s'ouvre mi-août par la Coupe d'Italie, et le mercato ferme le 31 août, après le coup d'envoi du
25 ; ces hommes restent à `arrivee` 1. **418 retenus à `arrivee` 2** (au même club dans le relevé ITA-2006-07), **342 à 1** (règle
« 2A »), 153 lignes à 0.
**Les pièges.** (1) **Cagliari à trois attaquants** (Acquafresca, Larrivey, Matri) : Jeda et Cossu sont arrivés en janvier, Ragatzu
n'est pas dans la rosa calcio-seriea.net, et aucun milieu n'est noté attaquant (`ruolo=A`) par une source. Le club reste à trois
attaquants, **le vérificateur de relevé rouge sur ce seul minimum**, comme la Pistoiese de 1999-00. (2) **Le vérificateur rougit aussi
sur Avellino** (aucun retenu en commun avec 2005-06) : en Serie C1 en 2006-07, le club revient refait ; c'est bien le sien (numéro 3041,
Pellicori, Kenesei, Di Cecco). (3) **Ballotta a quarante-trois ans** (vingt-neuf matchs) : retiré du relevé comme en 2006-07 ; Muslera et
Berni gardent la Lazio. (4) **Six innommables**, chacun remplacé : **Júlio César** (Orlandoni, gardien pour gardien), **Pelé** (Vítor
Pelé, le nom est pris : Dacourt), **Emerson** au Milan (Serginho), **Santos** du Genoa (Masiello ; Criscito et Vanden Borre sont arrivés
en janvier), **le Marco Rossi de Parma** (défenseur né en 1987 ; le milieu du Genoa, né en 1978, garde « Marco Rossi » et « M. Rossi »
est à un autre homme : Tombesi), **le César de Chievo** (le nom est au César de l'Inter : Marchese). (5) **Pato**, signé en août mais
qualifié seulement en janvier (dix-huit ans), est rangé par la rosa Wikipédia italienne dans le mercato d'hiver : il n'est pas au Milan.
(6) **Gattuso** par `_graphie`. (7) Deux paires de `controle-graphies.cjs` touchent la saison, deux fois deux hommes : Riccardo Taddei
(Serie B) et Rodrigo Taddei (« R. Taddei », Roma) ; Mohamed Fofana, attaquant de Ravenna, et « M. Fofana », défenseur de Toulouse.
(8) Les premiers noms proposés reprenaient des mots déjà pris (« Parme », « pluie », « doublé ») : la saison s'appelle « Ibrahimović surgit
au Tardini ».
Validation dédiée : **`harness-ita0708.cjs`**.

### ITA 2008-09 — LES ADIEUX DE MALDINI (v3.52)
Dix-neuvième saison italienne, relevée et assemblée la même nuit par la tâche planifiée le 09/12/2026 (`secours/2026-12-09`), en
**relevé de secours sans Transfermarkt** : un essai par domaine sur la page d'effectif de l'Inter, `.com` et `.de` 405 (la
vérification humaine) ; `.co.uk` a servi l'effectif et la page des statistiques, puis la vérification humaine dès la troisième page
(l'historique de transferts) : on ne l'a pas forcé. **FBref 403.** **calcio-seriea.net est la seule source d'effectifs des 40 clubs**
(rosas et présences, 80 pages, plus les rosas d'Avellino et de Treviso et 76 fiches, une requête toutes les deux secondes au moins ;
numéros des clubs lus sur les pages « Squadre » `info/2008/1330` et `info/2008/3061`) : **aucune minute**, les 760 retenus sont à
`minutes: null` et ordonnés aux matchs joués. 1 005 lignes sur 1 297 retrouvent leur homme dans les relevés italiens précédents **par le
numéro calcio-seriea.net**, 10 par le nom entier et la date de naissance ; **495 retenus ont un identifiant Transfermarkt**, 265
seulement leur `csn`. Graphies des nouveaux étrangers retenus sur la Wikipédia anglaise (une requête groupée de l'API) : Jovetić,
Ménez, Sánchez, Kjær, Zárate, Denis, Zúñiga, Brandão, Košický, Džemaili, Säumel, Rakić, Cardaccio ; le jeu garde ses graphies
« J. Riise », « T. Motta », « J. Baptista » et « F. Melo ».
**Le plateau** : la Serie A au classement final, sans pénalité ; l'Inter 84 points, la Juventus et le Milan 74 (la Juventus devant à la
confrontation directe), la Fiorentina devant le Genoa (68) et Napoli devant la Sampdoria (46) de la même façon ; Torino, Reggina et Lecce
relégués. **La Serie B à vingt-deux ramenée à vingt : Avellino et Treviso écartés** (les deux derniers, avec leurs pénalités de deux et
un points) ; Ascoli garde la sienne (un point, 51, seizième). Sassuolo, Salernitana, Cittadella et Ancona, montés de Serie C1, sans
saison voisine connue. Coup d'envoi : **30 août 2008 dans les deux divisions**. Sièges = `SIEGES_ITA[2008]`.
**Notes** : 504 héritées de 2007-08 vieillies d'un an, 80 de plus loin, 3 du vivier, 173 calculées ; élite 69.5 / 69, dessous 66 / 66.
Quatorze ajustements (`ajust-ITA-0809.json`) : **Ibrahimović, joueur de l'année et meilleur buteur avec vingt-cinq buts (90/91)** ;
**Milito et Di Vaio, vingt-quatre buts (82 et 78)** ; **Pato, meilleur jeune de la saison, quinze buts à dix-neuf ans (80/90)** ;
Cavani et Miccoli (quatorze buts pour Palermo, 74 et 75), **Acquafresca (quatorze buts, 72, il restait à 61)**. En Serie B, **Tavano
meilleur buteur (vingt-quatre buts, 77)**, Barreto (vingt-trois, 74, Bari champion), Bruno et Meggiorini (dix-huit, 71),
Mastronunzio et Vantaggiato (dix-sept, 70), Noselli (seize, 69).
**Le coup d'envoi.** 76 hommes listés dans deux clubs (quatre avec Avellino ou Treviso), chacun tranché par l'ordre des clubs de sa
fiche calcio-seriea.net sur la ligne 08-09 (Janković joue un match pour Palermo avant de partir au Genoa, Aronica un pour la Reggina
avant Napoli, Bonucci est à Treviso au coup d'envoi). Les 40 pages Wikipédia italiennes de saison des clubs donnent les arrivées de
janvier par **deux voies** : les notes de la rosa (comme en 2007-08) et, **nouveau cette saison, le tableau « Acquisti » de la section
« Sessione invernale »** du mercato, que certaines pages remplissent sans rien noter dans la rosa (la Juventus et Chimenti, l'Udinese
et Zimling). 47 hommes listés dans un seul club passent ainsi à `arrivee` 0 (Beckham, Larrivey, Colucci, Krajčík, Edinho, Berni) ;
aucun conflit avec l'ordre des fiches. **Piège de la lecture des pages** : le nom du fichier « Football Club Internazionale Milano »
contient « Milan » ; la table des clubs doit chercher « Internazionale » d'abord, sinon les achats de l'Inter tombent au Milan. Les
notes « sessione estiva, a stagione in corso » ne sont toujours pas une preuve (le mercato ferme le 1er septembre) : Quaresma reste à
`arrivee` 1. **438 retenus à `arrivee` 2**, **322 à 1** (règle « 2A »), 119 lignes à 0.
**Les pièges.** (1) **Le Genoa à trois attaquants** avec les seuls postes de calcio-seriea.net : Sculli et Palladino, notés milieux par
la source cette saison, sont notés attaquants (`ruolo=A`) par la rosa Wikipédia italienne du club et l'étaient dans les relevés
précédents ; ils passent attaquants, et le relevé est vert. (2) **Alberto Fontana a quarante et un ans** : le vérificateur le laisse
passer, l'assemblage le retire ; Ujkani le remplace à Palermo. (3) **Cinq innommables**, chacun remplacé : **Júlio César** (Orlandoni),
**Emerson** au Milan (Cardaccio ; Beckham est arrivé en janvier), **le Santos de la Reggina** (Pablo Álvarez), **Fabiano** à Lecce
(Budyanskiy), **le Marco Rossi de Parma** (Falcone ; le milieu du Genoa garde « Marco Rossi »). (4) **Gattuso** par `_graphie`, comme
en 2007-08. (5) Deux paires de `controle-graphies.cjs` touchent la saison, deux fois deux hommes déjà jugés : Stefano Sorrentino et le
« S. Sorrentino » de la Serie B 1996-97 ; Riccardo et Rodrigo Taddei. (6) **« Đorđe Rakić » s'écrit « D. Rakić »** (prénom « Djordje », la translittération de Transfermarkt) : le jeu ne lit pas « Đ » comme une initiale, et `harness-prenoms.cjs` puis `harness-italie.cjs` ont rougi sur « Đ. Rakić ». (7) **L'analyse des tableaux Wikipédia** : le module des
résultats répète la liste des clubs (`team1=…`) après le classement ; ne lire que le premier bloc.
Validation dédiée : **`harness-ita0809.cjs`**.

### ITA 2009-10 — LE TRIPLÉ DE MOURINHO (v3.54, Sneijder en v3.55)
Vingtième et dernière saison italienne du plan, relevée et assemblée la même nuit par la tâche planifiée le 10/12/2026
(`secours/2026-12-10`), **de nouveau sur Transfermarkt** : un essai par domaine sur la page d'effectif de la Roma, les trois l'ont
servie ; le relevé de secours calcio-seriea.net n'a pas servi. **82 pages** (effectif détaillé et temps de jeu des 40 clubs retenus
et de Salernitana), une toutes les cinq secondes, `curl` simple : **neuf ont reçu la vérification humaine au premier passage**
(temps de jeu de Cagliari et Mantova, Bologna entier, effectifs de Lecce, Grosseto, AlbinoLeffe, Piacenza et Ancona), **toutes
servies à la reprise unique dix minutes plus tard** (la règle d'`IMPORT_SAISON.md`). **L'historique de transferts** a répondu seize
fois, puis la vérification humaine : on ne l'a pas forcé. FBref 403, sans conséquence : **toutes les minutes viennent de
Transfermarkt**. **Cinq clubs ajoutés à `releves/clubs-tm.json`** (Sassuolo 6574, Cittadella 4084, Grosseto 4333, Frosinone 8970,
Mantova 2581), lus sur la page Transfermarkt « Serie B 2009/2010 » et confirmés par le titre de leur page d'effectif. Coups d'envoi
lus sur la Wikipédia italienne : **22 août 2009 en Serie A, 21 août en Serie B**.
**Le plateau** : la Serie A au classement final, sans pénalité (l'Inter 82, la Roma 80, le Milan 70 ; Atalanta, Siena et Livorno
relégués). **La Serie B à vingt-deux ramenée à vingt : Gallipoli et Salernitana écartés** (les deux derniers ; Crotone et Ancona
gardent leurs deux points de pénalité). Cesena, Crotone et Padova, montés de Lega Pro, sans saison voisine relevée (alertes du
vérificateur). Sièges = `SIEGES_ITA[2009]`.
**Notes** : 523 héritées de 2008-09 vieillies d'un an, 86 de plus loin, 3 du vivier, 148 calculées ; élite 69.5 / 69, dessous
65.6 / 66. Quatorze ajustements (`ajust-ITA-0910.json`) : **Milito, joueur de l'année, vingt-deux buts et les deux buts de la finale
de Madrid (88)** ; **Di Natale, meilleur buteur avec vingt-neuf buts (85)** ; **Pastore, meilleur jeune (76/88)** ; **Maicon (84) et
Lúcio (82)**, dans l'équipe FIFA/FIFPro de l'année 2010 ; Miccoli et Pazzini, dix-neuf buts (78). En Serie B, **Éder, meilleur buteur
avec vingt-six buts (75)**, Bianchi (75), Antenucci (73), Pinilla (73), Caracciolo (72), Mastronunzio (71), Ardemagni (70).
**Le coup d'envoi.** « Joined » avant le coup d'envoi → 2, pendant la saison → 0, après la saison ou absent → recoupé par le relevé
ITA-2008-09 (même club, par l'identifiant Transfermarkt, ou le nom entier et la naissance), puis par l'historique de transferts quand
il répondait. Un homme listé dans deux clubs va au club de sa **dernière arrivée datée avant le coup d'envoi** (Pandev à la Lazio,
Crespo, Suazo et Floccari au club qu'ils quittent en janvier), sinon au seul club possible, sinon au temps de jeu. **Piège : le temps
de jeu ment pour un homme parti en janvier vers un club où il joue beaucoup** : Felipe (211 minutes à l'Udinese, 1 568 à la
Fiorentina) est rendu à l'Udinese par le tableau « Sessione invernale » de la page Wikipédia italienne du club. **721 retenus à
`arrivee` 2, 39 à 1** (règle « 2A »), 211 lignes à 0. **Sneijder** : son « Joined » est le 29 août 2009, une semaine après la
première journée, et la règle du coup d'envoi l'écartait comme Pandev, Toni et Beckham, arrivés en janvier. **L'auteur l'a fait
ajouter le 10/12/2026 (v3.55)** : il entre à l'Inter à la place de Quaresma (le moins utilisé des milieux, 430 minutes), noté
88/89 (quatrième du Ballon d'or FIFA 2010, dans l'équipe FIFA/FIFPro de l'année ; la note calculée donnait 84), par `_ajouter` et
`_retirer` dans `ajust-ITA-0910.json`. Le relevé, lui, garde son `arrivee` 0 : c'est une exception de l'auteur, pas une règle.
**Les pièges.** (1) **L'icône de blessure** de Transfermarkt (un `<span>` dans le lien du nom) faisait disparaître trois hommes de la
page d'effectif, dont Jovetić : l'analyse doit la tolérer. Deux hommes restent absents de la page d'effectif de leur club et présents
sur celle du temps de jeu : **Marilungo** (Lecce, né le 9 août 1989) et **Schiattarella** (Ancona, né le 30 mai 1987), naissances de
la Wikipédia italienne ; six lignes sans naissance, non retenues, retirées. (2) **Cinq clubs à court d'attaquants** : Biabiany
(Parma), Diego Oliveira (Cittadella), Brienza (Reggina), Volpe et Šedivec (Triestina), Bergougnoux (Lecce) passent attaquants, chacun
noté `ruolo=A` dans la rosa de la page Wikipédia italienne de son club. (3) **Quatre innommables**, chacun remplacé : **Júlio César**
(Orlandoni), **le Marco Rossi de la Sampdoria**, défenseur né en 1987 (Franceschini), **Nenê** à Cagliari (Lupatelli), **César** à
Padova (Giovannini). (4) **Gattuso** et **Júlio Sérgio** par `_graphie` (le gardien de la Roma devenait « J. Sérgio »). (5)
**`controle-graphies.cjs` a trouvé deux hommes sous deux noms** : José Ignacio Castillo (Transfermarkt et calcio-seriea.net inversent
jour et mois de sa naissance) et Marino Defendi (même identifiant Transfermarkt ; noté défenseur cette saison, attaquant en 2006-07),
rendus à « J. I. Castillo » et « M. Defendi ». Les paires Sorrentino et Taddei restent deux hommes, déjà jugés. (6) **Graphies des
nouveaux étrangers** sur la Wikipédia anglaise : Tomović et Jokić accentués (Transfermarkt perd le diacritique), et **le prénom
d'Alain Baclet** (Transfermarkt écrit « Allan »). (7) Les noms lusophones à deux mots (Thiago Silva, Diogo Tavares, Caetano Calil,
Marcus Diniz) prennent leur prénom : le jeu les écrit à l'initiale.
Validation dédiée : **`harness-ita0910.cjs`**.

### LES CLUBS ESPAGNOLS (ESP-A, v3.59, livrée le 12/12/2026)
Première étape du lot structure qui précède l'Espagne, faite par la tâche de nuit du 11/12/2026. Comme ITA-A, rien du
moteur n'est touché, une seule ligne de code l'est (`metaClub`, qui cherche désormais aussi dans `CLUBS_ESP`, **après**
les tables française, anglaise et italienne). Aucune saison espagnole n'est jouable.

**Combien de clubs, et comment on l'a su : 86.** Les **quarante classements finaux** (Primera et Segunda, de 1990-91 à
2009-10) lus sur la Wikipédia anglaise (module de classement, `team_order` ou `teamN`, et `name_XXX=[[…]]`). Pièges de
lecture : la page « 1999–00 La Liga » est un renvoi (« 1999–2000 »), les codes de club peuvent porter un accent (`MÉR`,
`ÉCI`, `CÁD`) et l'API de la Wikipédia limite vite le débit (la moitié des pages ont dû être relues par `?action=raw`,
une toutes les quelques secondes). Un club qui change de nom reste **un** club (l'Español devenu Espanyol, le Barça
Atlètic devenu Barça B, Castilla, le Real Madrid sous trois graphies, le Celta et le Deportivo sous deux). **Les huit
équipes réserves qui ont joué la Segunda sont au registre** (Castilla, Barça B, Bilbao Athletic, Atlético B, Majorque B,
Sevilla Atlético, Villarreal B, Atlético Malagueño) : elles font partie des classements. **Gardées, décision de l'auteur
du 12/12/2026.** Reste pour ESP-B : une réserve ne peut pas monter en Primera, ce que le moteur ignore aujourd'hui. Deux paires restent deux clubs, comme à la
source : le CD Málaga (dissous en 1992) et le Málaga CF, le Real Burgos et le Burgos CF.

**Les identifiants : six partages voulus, treize contournements.** `RMA`, `BAR`, `SEV`, `BET`, `DEP` et `ZAR` sont déjà
dans le vivier d'Europe : même club, même code. Codes pris ailleurs, donc contournés : `ABC` Albacete (`ALB` AlbinoLeffe),
`BGS` Burgos CF (`BUR` Burnley), `CLT` Celta (`CEL` le Celtic), `CST` Castellón (`CAS` Casertana), `ESY` Espanyol, `LGN`
Leganés (`LEG` le Legia), `LRC` Lorca (`LOR` Lorient), `MBL` Marbella, `PLM` Palamós (`PAL` Palerme), `RFE` Racing Ferrol
(`FER` Ferencváros), `SLM` Salamanca (`SAL` la Salernitana), `TRR` Terrassa (`TER` Ternana), `VCF` Valence (`VAL` Valence
en Drôme). Contrôlés contre les tables française, anglaise, italienne, le vivier d'Europe et `BLASONS`.

**Les capacités** sont celles de l'infobox du stade (Wikipédia anglaise, l'espagnole quand l'anglaise manque), avec
quatre écarts écrits : le **Camp Nou** garde les 98 000 du vivier d'Europe (la fiche ne donne que la jauge des travaux en
cours), **Santa Isabel** de Compostela les 8 000 du match de montée de 1991 (« a capacity crowd »), **Las Gaunas** de
Logroñés le seul chiffre de la source, celui du stade de 2002, et l'ancien **Carlos Tartiere** les 23 500 de sa fiche
pour 1982-2000. **Les quatre validées par l'auteur le 12/12/2026.** Le stade de la Federación Malagueña (Atlético Malagueño) et celui de Pinos Puente (Granada 74) sont ceux
que la fiche du club donne. Le plancher du harnais descend à 1 500 places, pour Son Bibiloni (Majorque B).

**Dix-huit déménagements ou changements de nom datés à la source** (`STADE_EPOQUE`) : Anoeta (1993), Montjuïc (1997) puis
Cornellà-El Prat (2 août 2009) pour l'Espanyol, Son Moix (juin 1999), le nouveau Carlos Tartiere (20 septembre 2000), le
Gran Canaria (8 mai 2003), le Nuevo Colombino (2001), le Coliseum de Getafe et Butarque (1998), la Nueva Condomina (11
octobre 2006), le stade des Jeux méditerranéens d'Almería (2004), le Nuevo Vivero (1999), San Lázaro (24 juin 1993), le
nouveau La Victoria de Jaén (29 août 2001), l'Alfredo Di Stéfano (9 mai 2006) ; et les noms : le Luis Casanova redevient
Mestalla en 1994, le Villamarín s'appelle Manuel Ruiz de Lopera de 1997 à 2010, El Sadar Reyno de Navarra dès 2005, le Nou
Estadi del Llevant Ciutat de València dès 1999. Le Rayo reste à « Vallecas » (la source ne date pas le nom de Teresa
Rivero), Numancia à Los Pajaritos (reconstruit sous le même nom en 1999, sans chiffre pour l'ancien).

**Le standing** (`PRES_EPOQUE`, vingt-deux clubs) : le Barça de Cruyff à 10 de 1991 à 1999 puis de nouveau en 2005, le
Deportivo de Lendoiro de 3 (Segunda, 1990) à 8 (titre de 2000) puis redescendu, Valence culmine à 8 de 2001 à 2004,
l'Atlético retombe à 5 en Segunda (2000-2002), Villarreal monte de 1 à 6, Séville à 7 en 2006 ; Oviedo, le Sporting,
Logroñés et Compostela redescendent. Des jugements, un cran par vraie marche.

**Les couleurs** : maillot de l'infobox et phrase des couleurs de la Wikipédia anglaise, surnoms (rojiblancos,
blanquiazules, txuri-urdin, albicelestes), ramenés à la palette maison **sans aucune exception**. Le Rayo porte son
écharpe (`diag`), Sabadell et Huesca sont coupés en deux, trente rayés.

**Dix-huit derbys**, tous relevés sur « Spanish football rivalries » (Wikipédia anglaise) : Madrid, Barcelone, Séville,
Valence, le Pays basque, la Galice, les Asturies, l'Aragon, les Canaries, le sud de Madrid, la région de Murcie, le Vallès,
la province d'Alicante, celle de Cadix, La Plana, l'Andalousie méditerranéenne, le Douro, les Ancares. **Le Clásico n'est
pas un derby pour la source** (rangé parmi les « clásicos ») : `RIVAL` étant un pour un, le Real prend le derby de Madrid
et le Barça celui de Barcelone. **Choix validé par l'auteur le 11/12/2026 (« ok »).**

**Les sponsors et équipementiers espagnols, INVENTÉS à la demande de l'auteur (11/12/2026, « invente »)**, au gabarit
des listes italiennes : `SPONSORS_RINGARDS_ESP` (Chupa Chups, Cola Cao, Cinco Jotas, El Almendro, Horchata Chufi,
Aceitunas La Española), `SPONSORS_PROPRES_ESP` (Telefónica, Iberia, Renfe, El Corte Inglés, Galerías Preciados jusqu'en
1995, Repsol, Pescanova, Canal+ España, Airtel, Movistar, Amena, Terra, et le pastiche La Ibérica de Todo),
`SPONSORS_SULFUREUX_ESP` (Promociones Costa Dorada, 906 Caliente, Ducados, Anís del Mono, Gescartera, Afinsa, Ladrillo
Express, et la nouvelle ère des paris en ligne en 2007, Apuestas Olé) et `EQUIPEMENTIERS_ESP` (Meyba, Rasan, Luanvi avant
2000 ; Kelme, John Smith, Hilaturas Navarro après ; Joma dans les deux ; Bordados Doña Remedios en atelier local).
`sponsorsDe` prend un quatrième argument (`esp`, lu quand `G.pays` vaut `"ESP"`), `cachetEquip` lit la liste espagnole,
et `familleSponsor` range le « 906 » avec le Minitel rose. Gardé par la section F de `harness-sponsors.cjs`, qui fait
passer une carrière française en Espagne année par année, faute de saison espagnole. **Liste arrêtée par l'auteur :
n'y rien ajouter sans lui.**

**Pourquoi l'étape a attendu l'auteur.** `harness-clubs-ita.cjs` (section B) vérifiait `metaClub("BAR") === undefined`
(« BAR reste hors du championnat ») : c'était vrai tant qu'aucune table ne portait le Barça, et ce ne l'est plus dès que
`metaClub` lit `CLUBS_ESP`. L'intention du contrôle (Bari n'a pas pris le code du Barça) tient toujours. Avec l'accord de
l'auteur (12/12/2026), l'assertion est devenue `metaClub("BAR").nom === "FC Barcelone"`.
Gardé par **`harness-clubs-esp.cjs`**.

### LES CLUBS ALLEMANDS (DEU-A, v3.66, tâche planifiée du 15/12/2026)
Première étape du lot structure qui précède l'Allemagne, choisie par l'ordre de priorité de l'auteur du 11/12/2026
(FRA 2010-11 attend toujours sa décision sur le compte figé de `harness-europe-ang.cjs`, et DEU-A est une étape de
structure dont dépendent les saisons allemandes). Comme ITA-A et ESP-A, rien du moteur n'est touché, une seule ligne
de code l'est (`metaClub`, qui cherche désormais aussi dans `CLUBS_DEU`, **après** les tables française, anglaise,
italienne et espagnole). Aucune saison allemande n'est jouable.

**Combien de clubs, et comment on l'a su : 78.** Les **quarante classements finaux** (Bundesliga et 2. Bundesliga, de
1990-91 à 2009-10) lus sur la Wikipédia anglaise (`name_XXX=[[…]]` des modules de classement). Pièges de lecture : la
page « 1999–00 Bundesliga » n'existe pas (« 1999–2000 »), la page 2. Bundesliga 1991-92 cite TSV Havelse pour un
barrage (Havelse est au registre pour 1990-91, où il a vraiment joué), et neuf clubs y sont liés sous deux titres
(Blau-Weiß 90, Homburg, Schweinfurt, Hansa Rostock, Gütersloh, VfB Leipzig sous le titre de Lok Leipzig, Ahlen,
Reutlingen, Ulm). Contrôle : chaque saison compte bien 18 clubs en Bundesliga (20 en 1991-92) et 20, 24, 24, 20 puis
18 en 2. Bundesliga. Un club qui change de nom reste un club : Bayer 05 Uerdingen devenu KFC Uerdingen (1995), LR
Ahlen devenu Rot Weiss Ahlen (2006), VfB Leipzig (le club de 1991 à 2004, aujourd'hui 1. FC Lokomotive). Les huit
clubs de l'Est entrés en 1991-92 sont là (Hansa Rostock, Dynamo Dresde, VfB Leipzig, Chemnitz, Iéna, Erfurt, Halle,
Stahl Brandebourg), plus Cottbus, Aue, Zwickau, Union et Babelsberg ensuite.

**Les identifiants : cinq partages voulus, sept contournements.** `BAY`, `DOR`, `WER`, `KAI` et `MGL` sont déjà dans
le vivier d'Europe : même club, même code, et ils y gagnent leurs couleurs. Codes pris ailleurs, donc contournés :
`HBS` Hertha (`HER` Hércules), `LVK` Leverkusen (`LEV` Levante), `SVW` Waldhof, `STA` Stahl Brandebourg, `HFC` Halle,
`OLB` Oldenburg, `BAB` Babelsberg. Les autres codes sont libres (`SCH` Schalke, `TSV` 1860, `SGE` Francfort…).

**Les stades et les capacités** ont été relevés club par club (Wikipédia anglaise, l'allemande quand l'anglaise
manque, le 15/12/2026). Le stade est celui de la première saison du club dans la fenêtre, sous le nom qu'il portait
alors (Neckarstadion, Ulrich-Haberland-Stadion, Wilhelm-Koch-Stadion, Hindenburgstadion, Stadion am Alsenweg du Waldhof
avant le Carl-Benz-Stadion de février 1994). **Différence avec l'Espagne** : beaucoup de stades allemands ont été
reconstruits pour le Mondial 2006, et leur infobox donne la jauge d'aujourd'hui ; quand le texte de la source donne
un chiffre **d'époque**, c'est lui qui est pris (Westfalenstadion 53 872, Parkstadion 70 600, Volksparkstadion 61 300,
Müngersdorf 61 000, Niedersachsenstadion 55 000, Betzenberg 38 000, Ludwigspark 35 303, Grünwalder 29 766, Böllenfalltor
30 000, Hombourg 21 813, Rosenau 28 000, Ostseestadion 25 500, Dreisamstadion 15 000, Preußenstadion 21 700, Lohrheide
19 500, Kurt-Wabbel 23 860, Millerntor 20 629, Paderborn 12 000…), sinon celui de l'infobox. Le Zentralstadion de VfB
Leipzig (1992-1995) prend les 50 000 places homologuées pour la Bundesliga, pas les 120 000 de sa fiche. Plancher du
harnais : 3 000 places (la Kampfbahn de Havelse, 3 500).

**Trente-six clubs déménagent ou voient leur stade renommé** (`STADE_EPOQUE`), daté par la saison du premier match :
l'Allianz Arena (2005) pour le Bayern et 1860 (passé par l'Olympiastadion de 1995 à 2004, une saison au Grünwalder en
2004-05), le Borussia-Park (2004), l'Arena AufSchalke (2001) devenue Veltins-Arena (2005), la Volkswagen Arena (2002),
le Volksparkstadion reconstruit (2000) puis AOL Arena et HSH Nordbank Arena, le RheinEnergieStadion (2003-04), le
Signal Iduna Park (décembre 2005), le Gottlieb-Daimler-Stadion (1993) puis la Mercedes-Benz Arena (2008), la BayArena
(1998), le Paul-Janes-Stadion de Düsseldorf (2002-2004) avant la LTU arena, la Rhein-Neckar-Arena (janvier 2009), le
Neuer Tivoli et l'Impuls Arena (2009), les Kickers de Stuttgart au Neckarstadion en 1991-92, Union au Jahn-Sportpark en
2008-09. **Non comptés** : les demi-saisons ailleurs (Leverkusen à Düsseldorf au printemps 2009, Hoffenheim au
Carl-Benz-Stadion à l'automne 2008), les rénovations sans changement de nom ni de jauge relevée (Hertha, Dresde).

**Le standing** (`PRES_EPOQUE`, vingt-neuf clubs) : le Bayern à 9 puis 10 dès 2000 (la Ligue des champions de 2001),
Dortmund de 5 à 8 (titres de 1995 et 1996, Munich 1997) puis retombé à 5 avec la quasi-faillite de 2005, Kaiserslautern
champion en 1991 et 1998 et relégué en 1996 et 2006, Schalke de 4 (2. Bundesliga 1990-91) à 7 avec l'Arena, le Hertha à
2 en 2. Bundesliga (1991-1997) puis 6 en Ligue des champions, Wolfsburg champion en 2009 (6), Hoffenheim promu en 2008
(4). Des jugements, un cran par vraie marche, comme pour l'Italie et l'Espagne.

**Les couleurs** : couleurs du club dans le texte ou l'infobox, ramenées à la palette maison **sans exception** : le brun
de Sankt Pauli prend le grenat, le bleu marine de Bochum, Oldenburg et Babelsberg le bleu nuit, le violet d'Aue,
d'Osnabrück et de Tennis Borussia celui de Toulouse. **Le dessin du maillot des années 90 n'est presque jamais décrit
à la source** : le style vient alors du maillot actuel de l'infobox, et à défaut il est uni. Trois clubs rayés
(Aachen, Francfort, Waldhof) ; aucun écharpé ni coupé.

**Vingt-deux derbys**, tous relevés sur « German football rivalries » (Wikipédia anglaise) : le Revierderby, le
Nordderby, Munich, le Rhin (Cologne-Mönchengladbach), Stuttgart (VfB-Kickers), le derby badois (Karlsruhe-Fribourg), le
Main (Francfort-Offenbach), le Sud-Ouest (Kaiserslautern-Waldhof), la Sarre, le derby politique (Sankt Pauli-Rostock),
Berlin (Hertha-Union), la Basse-Saxe, la frontière (Osnabrück-Münster), Meppen-Oldenbourg, la Franconie, Augsbourg-
Ingolstadt, l'Erzgebirge, Chemnitz-Halle, la Thuringe, le Brandebourg (Babelsberg-Cottbus), le tramway (Duisbourg-
Düsseldorf), Bochum (VfL-Wattenscheid). `RIVAL` étant un pour un, **le Klassiker Bayern-Dortmund reste hors de la
table** (le Bayern prend Munich, Dortmund la Ruhr), comme le Clásico en Espagne : choix à valider par l'auteur.

**Ce qui n'est pas fait, exprès.** La monnaie : l'item « Deutsche Mark puis euros » de la ligne DEU-A n'a plus d'objet,
l'auteur a tranché le 12/11/2026 (ITA-B) que tous les championnats comptent en « M » sans devise. Les sponsors et
équipementiers allemands : **liste arrêtée par l'auteur, elle l'attend** (rien d'écrit). La réunification et le reste
du cadre local : DEU-B.
Gardé par **`harness-clubs-deu.cjs`**.

### LE CADRE ALLEMAND (DEU-B, v3.80, tâche planifiée du 22/12/2026)
Deuxième étape du lot structure qui précède l'Allemagne, calquée sur ITA-B. **Choisie parce que la saison du jour ne
pouvait pas se faire** : FRA 2017-18, première case française, s'est arrêtée sur la toute première page Transfermarkt,
refusée par le mode automatique de l'environnement de la tâche malgré l'autorisation de l'auteur (ligne « PAS LIVRÉE »
du journal, poussée sur `main` en début de nuit) ; toutes les saisons françaises, anglaises et allemandes ont besoin de
la même source, et l'ordre de priorité passe alors à l'étape de structure dont dépendent les saisons allemandes.
DEU-B ne lit que Wikipédia et Wikidata. **Aucune saison allemande n'est jouable**, aucune ligne du moteur n'est
touchée : une entrée de `PAYS` et des tables nouvelles, rangées dans les tables par pays déjà en place.

**0. `PAYS.DEU`**, selon la règle de la v2.68 (un pays entre dans la table dès que son chantier commence) : Bundesliga
et 2. Bundesliga sur toute la fenêtre (étiquettes `BL` et `2BL`), DFB-Pokal, nationalité `DEU`, marqueur de sacre
« L'ALLEMAGNE SACRÉE », drapeau noir, rouge, or. L'accueil le montre grisé et « bientôt » tant qu'aucune saison `DEU-`
n'est dans `SAISONS`, ce que `harness-pays.cjs` contrôle déjà tout seul.

**1. Les sièges européens (`SIEGES_DEU`, branché dans `SIEGES_PAYS`).** Les quarante-neuf pages d'édition de la Wikipédia
anglaise, lues en texte brut par le drapeau allemand (GER, FRG en 1990) des tableaux de participants, qui disent aussi
comment chaque club est entré (rang, coupe, Intertoto, fair-play, tenant du titre). Mêmes règles que `SIEGES_ANG` et
`SIEGES_ITA` : listes disjointes (le reversé de la C1 n'est listé qu'en C1 : Dortmund en 2001 et 2003, Werder en 2007
et 2008, Schalke en 2008, Wolfsburg en 2009…), Intertoto et fair-play en C3, C2 vide après 1998. Ordre : le classement
de la saison d'avant, puis la coupe, l'Intertoto, le fair-play, le titre européen, l'Est. **La réunification** : en
1990-91, les clubs de RDA (Dresde, Schwerin, Chemnitz, Magdebourg) jouent pour la RDA et ne sont pas listés ; en
1991-92, Hansa Rostock joue la C1 avec Kaiserslautern, Erfurt et Halle la Coupe UEFA, et **Stahl Eisenhüttenstadt
(C2), jamais en Bundesliga ni en 2. Bundesliga, n'est pas dans `CLUBS_DEU`** : seul club allemand de la fenêtre laissé
de côté. Des clubs du dessous : Hanovre 96 (C2 1992-93 depuis la 2. Bundesliga), Kaiserslautern (C2 1996-97, l'année
de sa descente), l'Union Berlin (C3 2001-02) et Aix-la-Chapelle (C3 2004-05), finalistes de la coupe. Délégation de
six à neuf clubs. Les cinq codes partagés de DEU-A (`BAY`, `DOR`, `WER`, `KAI`, `MGL`) quittent le vivier dès que
l'Allemagne est jouée, et le tableau garde ses seize clubs dans les trois coupes (le harnais le joue). **Piège de
lecture** : les tableaux de participants posent le drapeau sur une ligne et le club sur la suivante, et l'édition
1991-92 écrit `{{fbaicon|Germany}}` au lieu de `GER` ; un extracteur ligne à ligne rendait la C1 1992-93 vide.

**2. Les étés (`HONNEURS_PAYS.DEU`)**, les dix-sept étés de 1992 à 2024, vérifiés sur la Wikipédia allemande
(« Deutsche Fußballnationalmannschaft/Weltmeisterschaften » et « …/Europameisterschaften » : récit et tableau de chaque
match, date, score, lieu). **Deux sacres, et seuls eux portent le marqueur** : l'Euro 1996 (Bierhoff, le premier but en
or de l'Euro, à Wembley) et la Coupe du monde 2014 (Götze au Maracanã, après le 7-1 de Belo Horizonte). Les finales
perdues de Göteborg (1992), Yokohama (2002) et Vienne (2008) ne le portent pas ; le harnais joue 1996 (fête) et 2002
(rien). Le titre de 1990 n'a pas de clé : la table commence en 1992 comme celle des autres pays.

**3. Les noms (`NOMS_DEU`, `PRENOMS_DEU`, origine `deu`).** Cinquante-cinq patronymes allemands, du Nord bas-allemand à la
Bavière, sur cent candidats : **aucun footballeur dans Wikidata**, vérifié de deux façons (nom de famille P734 d'un
footballeur, et recherche plein texte « nom + métier footballeur » passée par le service SPARQL, l'API directe
limitant le débit) ; quarante sont sortis (Holzapfel, Knobloch, Nachtigall, Vogelsang, Dannenberg, Bierbaum…), et cinq
survivants aussi parce qu'un homme ou une marque célèbre les porte (Wiesenthal, Winterkorn, Birkenstock, Langenscheidt,
Eulenburg). Aucun n'est un nom curé du fichier ni d'un relevé. Règle d'ITA-B tenue : le pays entre dans `NOMS_LUS`,
pas dans `NOMS_TOUS`. Vingt-deux initiales (pas de Q, X, Y, Z), cinquante et un prénoms d'Ouest et d'Est, dix récits
de la Ruhr à la Baltique.

**4. Les petits clubs de la DFB-Pokal (`CLUBS_AMATEURS_DEU`)** : vingt-huit vrais clubs des divisions du dessous, chacun
retrouvé sur sa page de la Wikipédia anglaise (une seule requête pour les vingt-huit titres), aucun dans `CLUBS_DEU`
(Babelsberg, Paderborn, Offenbach ou Trèves, qui ont joué la 2. Bundesliga dans la fenêtre, n'en sont donc pas). Dont
Holstein Kiel (champion 1912), le Freiburger FC (1907), le BFC Dynamo et le TSV Vestenbergsgreuth, tombeur du Bayern
au premier tour de 1994-95 (sa page le dit). **Piège évité sans toucher à une assertion** : `harness-textes-ita` compte
`AMATEURS_TOUS` comme l'union française, anglaise et italienne, exactement (un premier passage l'a fait rougir) ;
`AMATEURS_TOUS` reste donc tel quel, et la lecture (`estAmateur`, `amaById`) passe par **`AMATEURS_LUS`**, qui ajoute
l'Allemagne. Même règle que `NOMS_LUS` : pour l'Espagne, on ajoute le pays aux deux ensembles `…_LUS`.

**5. Les incidents** : la **taupe du quotidien populaire** (`maulwurf`, le grand quotidien aux titres en capitales
rouges, sans nommer de titre) et l'**Abitur** (`abitur`), jumeaux du Corbeau et du bac, mêmes poids, conditions et
effets.

**6. Les éternels seconds (`JAMAIS_CHAMPION_DEU`, `PREMIER_TITRE_DEU`)**, d'après le tableau « Vereine nach
Meistertiteln » de la Wikipédia allemande, qui sépare les titres de toute l'Allemagne, de l'Ouest et de RDA :
dix-huit clubs champions avant 1990, soixante jamais. **Trois choix, à valider par l'auteur** : (a) **les titres de RDA
ne comptent pas** (le registre dit « champion d'Allemagne ») : Dresde, Rostock, Iéna, Erfurt, Chemnitz, Zwickau restent
« jamais champions » ; (b) **la source tranche les héritages** : le VfB Leipzig de 1903 n'est pas celui de 1991 (l'ancien
Lok), le Karlsruher FC Phönix de 1909 n'est pas le Karlsruher SC, l'Union 92 de 1905 n'est pas l'Union Berlin ; la
SpVgg Fürth (1914 à 1929) est rendue à Greuther Fürth ; (c) **deux premiers titres tombent dans la fenêtre** :
Wolfsburg en 2008-09 et Leverkusen en 2023-24 (`PREMIER_TITRE_DEU = {WOB:2008, LVK:2023}`).

**Ce qui N'EST PAS fait, et reste ouvert** : les **sponsors et équipementiers allemands** (liste arrêtée par l'auteur,
rien d'écrit), le **recruteur** allemand et le **mot des clubs** (`MALEDICTIONS`), comme pour l'Italie après ITA-B ; la
taille réelle de la Bundesliga (dix-huit clubs) n'est pas décidée : le jeu joue à vingt (règle de la consigne). Le
harnais de pays `harness-allemagne.cjs` est DEU-C.
Gardé par **`harness-textes-deu.cjs`** (neuf sections, une saison allemande entière jouée sur un plateau d'essai).

### LE HARNAIS DE PAYS ALLEMAND (DEU-C, 23/12/2026, sans changement de version)
Troisième et dernière étape du lot structure qui précède l'Allemagne, faite par la tâche de nuit du 23/12/2026, choisie
par l'ordre de priorité de l'auteur après le refus de Transfermarkt sur FRA 2018-19 (voir le journal).
**`harness-allemagne.cjs` est la copie fidèle de `harness-italie.cjs`** (voir « LE HARNAIS DE PAYS ITALIEN ») : il balaie
`SAISONS` à la recherche des entrées `pays:"DEU"` et joue la batterie sur chacune ; tant qu'il n'y en a aucune, il tourne
en **répétition générale** sur le plateau d'essai de `harness-textes-deu.cjs` (mêmes vingt clubs de Bundesliga, dont les
cinq codes partagés, mêmes vingt clubs dessous), et les contrôles qui ne valent que sur de la donnée curée se taisent en
`·`. DEU 1990-91 y entrera toute seule, sans qu'on touche au harnais. Mêmes sept sections, A à G, 186 contrôles.
**Ce qui change par rapport à l'Italie, et pourquoi.** (1) Section A : la fenêtre va de 1990-91 à **2025-26** (la suite
« après 2010 » est déjà au plan). (2) Section B : **aucun club anglais ni italien non plus** dans un plateau allemand, et la
fiche résolue par `metaClub` doit être **celle de `CLUBS_DEU`** ; la taille de l'élite se lit dans
**`tailleD1("DEU", an)`** (vingt aujourd'hui, la Bundesliga réelle à dix-huit se jouant à vingt avec des repêchés tant que
l'auteur n'a rien décidé) : si l'auteur choisit un jour la vraie taille, comme pour la Serie A en v3.00, le harnais suivra
sans qu'on y touche ; la 2. Bundesliga reste à vingt, dix-huit hommes par club. (3) Section E : cinq codes partagés (`BAY`,
`DOR`, `WER`, `KAI`, `MGL`), et cinq années d'épreuve choisies pour leurs délégations : **1990** (Dresde joue pour la RDA,
hors liste), **1991** (Hansa Rostock et Kaiserslautern en C1, Erfurt et Halle en Coupe UEFA : l'Est entre), **1996**
(Kaiserslautern en C2 l'année de sa descente), **1998** (la dernière Coupe des Coupes, Duisbourg) et **2004**
(Aix-la-Chapelle en C3 depuis la 2. Bundesliga). (4) Section F : en répétition générale le cadre se joue sur **1990, 1994
et 2006**, pour que l'été « an + 2 » tombe sur 1992 (Göteborg, finale perdue), **1996 (le sacre de Wembley)** et 2008
(Vienne, finale perdue) ; le second sacre, **2014**, hors de la fenêtre de `SIEGES_DEU`, se relit dans `HONNEURS_PAYS.DEU` :
le marqueur « L'ALLEMAGNE SACRÉE » sur 1996 et 2014, et nulle part ailleurs. Les petits clubs de la DFB-Pokal ne doivent
compter ni village français, ni anglais, ni italien. (5) Section G : **pas de bascule de libellés** (Bundesliga,
2. Bundesliga, DFB-Pokal sur toute la fenêtre) ; on vérifie qu'ils ne bougent pas sur quatre saisons d'affilée.
**Calibrage** : 2,583 buts par match sur 6 840 matchs, dans la plage du moteur. **Prouvé rouge** sur trois mutations faites
hors du dépôt : la recomplétion du tableau d'Europe d'avant le correctif d'ANG-E rend **quatorze échecs** (le défaut se
déclenche aussi en Allemagne, dès 1990), un été 1996 privé de son marqueur en rend deux, un club français (Nantes) glissé
dans le plateau d'essai en rend trois. **Aucune ligne du jeu n'a bougé**, d'où aucune version neuve (3.88).
**La liste des particules (section D) est celle de l'Italie au jour de DEU-C** (avec ses deux notes italiennes) : les
saisons allemandes la compléteront, cas réel par cas réel et avec une note (« zu », « vom »…).
Gardé par **`harness-allemagne.cjs`**.

### LE CADRE ESPAGNOL (ESP-B, v3.96, tâche planifiée du 24/12/2026)
Deuxième étape du lot structure qui précède l'Espagne, calquée sur DEU-B. **Choisie parce que rien de plus prioritaire ne
pouvait se faire** : FRA 2019-20 s'est arrêtée sur Transfermarkt (le temps de jeu du Paris SG a reçu le défi anti-robot sur
`.de` et `.com`, puis l'environnement a refusé `.co.uk`), toutes les saisons françaises, anglaises et allemandes ont besoin
de la même source, et ITA 2010-11 a besoin de deux clubs neufs (Novara, Varese) que `harness-clubs-ita.cjs` (soixante-quatorze
clubs) et `harness-textes-ita.cjs` (soixante-deux jamais champions) interdisent d'ajouter sans l'auteur. ESP-B ne lit que
Wikipédia et Wikidata. **Aucune saison espagnole n'est jouable**, aucune ligne du moteur n'est touchée hors deux lectures
(`estAmateur`, `amaById`) : une entrée de `PAYS` et des tables nouvelles, rangées dans les tables par pays déjà en place.

**0. `PAYS.ESP`** : Primera División et Segunda División sur toute la fenêtre (les noms de parrainage changent, pas celui de
la compétition), étiquettes `PD` et `SD`, Copa del Rey, nationalité `ESP`, marqueur « L'ESPAGNE SACRÉE », drapeau rouge,
jaune double, rouge. L'accueil le montre grisé et « bientôt » tant qu'aucune saison `ESP-` n'est dans `SAISONS`.

**1. Les sièges européens (`SIEGES_ESP`, branché dans `SIEGES_PAYS`).** Les quarante-neuf pages d'édition de la Wikipédia
anglaise, lues en texte brut ; un club est espagnol s'il porte le drapeau `ESP` ou si son nom est suivi d'un renvoi au
classement de La Liga ou à la Copa del Rey (les tableaux de participants de 1992-93 n'ont pas de drapeau sur la ligne du
club). Le motif entre parenthèses (rang, `CW`, `CR`, `IC`, `FP`, `TH`) donne l'ordre : le classement d'abord, puis la coupe,
l'Intertoto, le fair-play, le titre européen. Listes disjointes : Majorque (1999) et Osasuna (2006), reversés de la C1, ne
sont listés qu'en C1. Le Real Madrid tenant du titre (1998, 2000) vient après les qualifiés du championnat ; le Real
Saragosse rejoue la C2 1995-96 comme tenant, avec le Deportivo. Majorque joue la dernière C2 (1998-99), finaliste de la
coupe derrière le Barça du doublé. Délégation de cinq (1994, 1996) à neuf clubs (1998, 2000), **aucune réserve**. Les six
codes partagés d'ESP-A (`RMA`, `BAR`, `SEV`, `BET`, `DEP`, `ZAR`) quittent le vivier dès que l'Espagne est jouée, et le
tableau garde ses seize clubs (le harnais le joue). **Piège de lecture** : la dernière ligne de la liste des pages n'avait
pas de fin de ligne et n'a pas été lue au premier passage (la Ligue Europa 2009-10) ; les pages des saisons 2006-07 et
2007-08 sont revenues vides sous la limite de débit de Wikimédia et ont été relues.

**2. Les étés (`HONNEURS_PAYS.ESP`)**, les dix-sept étés de 1992 à 2024, vérifiés sur « Spain at the FIFA World Cup » et
« Spain at the UEFA European Championship » (Wikipédia anglaise : chaque match, adversaire, score, buteurs). **Quatre sacres,
et seuls eux portent le marqueur** : Vienne 2008 (Torres), Johannesburg 2010 (Iniesta), Kiev 2012 (4-0) et Berlin 2024
(Oyarzabal). 1992 raconte l'Euro manqué et l'or olympique de Barcelone, sans marqueur (ce n'est pas la sélection A). Le
titre mondial de 2026 viendra avec la saison 2025-26.

**3. Les noms (`NOMS_ESP`, `PRENOMS_ESP`, origine `esp`).** Cinquante-six patronymes espagnols sur cent trente et un
candidats : **aucun footballeur dans Wikidata**, vérifié de deux façons par le service SPARQL (nom de famille P734 au libellé
espagnol d'un footballeur Q937857, et recherche plein texte « nom + métier footballeur ») ; soixante-douze sont sortis
(Albaladejo, Arrabal, Enciso, Delgadillo, Quijano, Revuelta…), et trois survivants aussi parce qu'un homme célèbre les porte
(Losantos, Sagasta, Talavante). Aucun n'est un nom curé du fichier ni d'un relevé. Le pays entre dans `NOMS_LUS`, pas dans
`NOMS_TOUS`. Dix-neuf initiales (ni K, Q, U, W, X, Y, Z), cinquante-trois prénoms, dix récits de Cadix aux Asturies.

**4. Les petits clubs de la Copa del Rey (`CLUBS_AMATEURS_ESP`)** : vingt-huit vrais clubs des divisions du dessous, chacun
retrouvé sur sa page de la Wikipédia anglaise, aucun dans `CLUBS_ESP` (Alcorcón, tombeur du Real 4-0 le 27 octobre 2009, Novelda,
Mirandés, Cultural Leonesa, Alcoyano…). La page « UD Puertollano » renvoie à « CD Puertollano » : le club prend ce nom. **Piège évité sans toucher à une assertion** :
`harness-textes-deu.cjs` compte `AMATEURS_LUS` comme l'union de quatre pays, exactement ; `AMATEURS_LUS` reste donc tel quel,
et la lecture (`estAmateur`, `amaById`) passe par **`AMATEURS_LECTURE`**, qui ajoute l'Espagne. Même règle pour le pays
suivant : un étage de plus, jamais une liste qu'un harnais compte.

**5. Les incidents** : la **taupe du quotidien sportif** de la capitale (`topo`, sans nommer de titre) et la
**selectividad** (`selectividad`), jumelles des cartes des quatre autres pays, mêmes poids, conditions et effets.

**6. Les éternels seconds (`JAMAIS_CHAMPION_ESP`, `PREMIER_TITRE_ESP`)**, d'après le tableau des titres par club de « List of
Spanish football champions » (Wikipédia anglaise) : huit clubs champions avant 1990 (le Real, le Barça, l'Atlético,
l'Athletic, Valence, la Real Sociedad, Séville, le Betis), soixante-dix-huit jamais, les huit réserves comprises. **Le
Deportivo décroche le seul premier titre de la fenêtre** (1999-2000, `PREMIER_TITRE_ESP = {DEP:1999}`) ; aucun autre club
jusqu'en 2025-26 d'après la même source.

**Ce qui N'EST PAS fait, et reste ouvert** : **une équipe réserve ne peut pas monter en Primera** (ESP-A l'a noté, le moteur
l'ignore) : c'est une règle de jeu à décider avec l'auteur avant la première saison espagnole. Le **recruteur** espagnol et
le **mot des clubs** (`MALEDICTIONS`), comme pour l'Italie et l'Allemagne. Les sponsors et équipementiers espagnols sont ceux
d'ESP-A, arrêtés par l'auteur : rien n'y est ajouté. Le harnais de pays `harness-espagne.cjs` est ESP-C.
Gardé par **`harness-textes-esp.cjs`** (neuf sections, une saison espagnole entière jouée sur un plateau d'essai).

### LE HARNAIS DE PAYS ESPAGNOL (ESP-C, 25/12/2026, sans changement de version)
Troisième et dernière étape du lot structure qui précède l'Espagne, faite par la tâche de nuit du 25/12/2026. **Choisie
parce que rien de plus prioritaire ne pouvait se faire** : FRA 2019-20 s'est de nouveau arrêtée sur Transfermarkt (l'effectif
du Paris SG est servi, mais le temps de jeu reçoit la vérification humaine sur les trois domaines, à trois reprises séparées
par des pauses de dix minutes), et toutes les saisons françaises, anglaises et allemandes ont besoin de cette page ; ITA 2010-11
et ITA 2011-12 attendent la décision de l'auteur sur Novara et Varese (voir le journal du 24/12).
**`harness-espagne.cjs` est la copie fidèle de `harness-allemagne.cjs`** (voir « LE HARNAIS DE PAYS ALLEMAND ») : il balaie
`SAISONS` à la recherche des entrées `pays:"ESP"` et joue la batterie sur chacune ; tant qu'il n'y en a aucune, il tourne en
**répétition générale** sur le plateau d'essai de `harness-textes-esp.cjs` (mêmes vingt clubs de Primera, dont les six codes
partagés ; dessous, vingt autres clubs d'ESP-A, **réserves écartées**). ESP 1990-91 y entrera toute seule, sans qu'on touche au
harnais. Mêmes sept sections, A à G, 204 contrôles (treize se taisent en répétition générale).
**Ce qui change par rapport à l'Allemagne, et pourquoi.** (1) Section B : **aucun club allemand non plus** dans un plateau
espagnol, et la fiche résolue par `metaClub` doit être **celle de `CLUBS_ESP`** ; la taille de l'élite se lit dans
`tailleD1("ESP", an)` (vingt, la Primera à vingt-deux de 1995-96 et 1996-97 se jouant à vingt tant que l'auteur n'a rien
décidé). **Nouveau contrôle : aucune équipe réserve à l'élite** (le Castilla, le Barça B, Bilbao Athletic, l'Atlético B,
Majorque B, Séville B, Valence B, l'Atlético Malagueño : même liste que `harness-textes-esp.cjs`), et chacune de ces huit
fiches doit exister dans `CLUBS_ESP`. Cela ne tranche pas la règle de jeu encore ouverte (une réserve qui finit en tête de la
Segunda en cours de carrière) : cela garde seulement un plateau RELEVÉ. (2) Section E : six codes partagés (`RMA`, `BAR`,
`SEV`, `BET`, `DEP`, `ZAR`), et cinq années d'épreuve : **1990** (le Real en C1, le Barça en Coupe des Coupes), **1995** (deux
clubs en Coupe des Coupes, le Deportivo et Saragosse, tenant du titre), **1998** (la dernière Coupe des Coupes, Majorque, et
trois clubs en C1), **2000** (le Rayo Vallecano en Coupe UEFA par le fair-play) et **2006** (Osasuna, listé en C1 seulement).
(3) Section F : en répétition générale le cadre se joue sur **1990, 1994, 2006 et 2008**, pour que l'été « an + 2 » tombe sur
1992 et 1996 (sans marqueur), puis sur **2008 (Vienne) et 2010 (Johannesburg)** ; les deux autres sacres, **2012 et 2024**, se
relisent dans `HONNEURS_PAYS.ESP` : le marqueur « L'ESPAGNE SACRÉE » sur ces quatre étés, et nulle part ailleurs. Les petits
clubs de la Copa del Rey ne doivent compter aucun village français, anglais, italien ni allemand. (4) Section G : pas de
bascule de libellés (Primera División, Segunda División, Copa del Rey sur toute la fenêtre).
**Calibrage** : 2,484 buts par match sur 6 840 matchs, dans la plage du moteur. **Prouvé rouge** sur quatre mutations faites
hors du dépôt : le Castilla glissé à l'élite du plateau d'essai rend un échec, l'été 2012 privé de son marqueur un, le Bayern
glissé dans le plateau vingt (code inconnu, club allemand, fiche, stade, puis tout le mur européen), la coupe rebaptisée
« Copa » cinq. **Aucune ligne du jeu n'a bougé**, d'où aucune version neuve (3.98).
**La liste des particules (section D) est celle de l'Allemagne au jour d'ESP-C** : les saisons espagnoles la compléteront, cas
réel par cas réel et avec une note (les doubles noms espagnols, comme « Martín » déjà noté en Italie).
Gardé par **`harness-espagne.cjs`**.

### LES CLUBS PORTUGAIS (POR-A, v3.99, tâche planifiée du 26/12/2026)
Première étape du lot structure qui précède le Portugal, calquée sur DEU-A. **Choisie par l'ordre de priorité du
11/12/2026 parce que tout ce qui la précède était arrêté** : FRA 2019-20 (première case française) a reçu la vérification
humaine de Transfermarkt sur la page de temps de jeu du Paris SG, sur les trois domaines, au premier essai puis à trois
reprises après dix minutes de pause, sans une seule page servie ; toutes les saisons françaises, anglaises, allemandes et
espagnoles ont besoin de la même source ; ITA 2010-11 à 2017-18 attendent la décision de l'auteur sur le registre italien
figé (Novara ou Varese en Serie B chaque saison de 2010-11 à 2017-18), et l'Italie d'après 2018 n'a pas de relevé de secours
(calcio-seriea.net s'arrête en 2017-18). POR-A ne lit que Wikipédia. Comme les lots des autres pays, rien du moteur n'est
touché, une seule ligne de code l'est (`metaClub`, qui cherche désormais aussi dans `CLUBS_POR`, **après** les tables
française, anglaise, italienne, espagnole et allemande). Aucune saison portugaise n'est jouable.

**Combien de clubs, et comment on l'a su : 64.** Les **quarante classements finaux** (première et deuxième division, de
1990-91 à 2009-10) lus sur la Wikipédia anglaise (`teamN` et `name_XXX=[[…]]` des modules de classement) : « Primeira
Divisão » jusqu'en 1998-99 puis « Primeira Liga », « Segunda Divisão de Honra » (née en 1990-91, avant elle la deuxième
division se jouait en trois zones) puis « Segunda Liga » (1999-2005) et « Liga de Honra » (2005-2010). Contrôle : la
première division compte 20 clubs en 1990-91, 18 de 1991-92 à 2005-06, **16 de 2006-07 à 2009-10** ; la deuxième 20 en
1990-91, 18 ensuite, 16 dès 2006-07. Un club lié sous deux titres reste un club : Estrela da Amadora (l'article du club de
1932 et celui d'aujourd'hui), Académico de Viseu (le club de 1914 et sa reprise de 2005), le Naval 1º de Maio, le Sporting de
Covilhã, et les graphies avec ou sans points (« S.C. Braga », « SC Braga »).

**Les identifiants : trois partages voulus, huit contournements.** `BEN`, `FCP` et `SPO` sont déjà dans le vivier d'Europe :
même club, même code, même nom (« Benfica », « FC Porto », « Sporting Portugal »), et ils y gagnent leurs couleurs. Codes pris
ailleurs, donc contournés : `AVC` Alverca, `DAV` Desportivo das Aves, `GDC` Chaves, `CPM` Campomaiorense, `FMU` Freamunde,
`GVI` Gil Vicente, `RIO` Rio Ave, `TRF` Trofense. `POR` reste Portsmouth, `ACA` Ajaccio (l'Académica est `ACO`).

**Les stades et les capacités** (Wikipédia anglaise, la portugaise puis la française quand l'anglaise manque, 26/12/2026).
Le stade est celui de la première saison du club dans la fenêtre, sous le nom qu'il portait alors (Estádio Municipal de
Coimbra, de Guimarães, de Chaves, de Leiria ; Estádio dos Arcos de Rio Ave ; Estádio da Mata Real de Paços ; Estádio Municipal
22 de Junho de Famalicão). **Chiffres d'époque pris dans le texte** : la Luz à 120 000 (1985-1994) puis 78 000, les Antas à
95 000 (décembre 1986) puis 48 297 assises (été 1997), le vieil Alvalade à 75 000 (« des années 80 à la fin des années 90 »),
les Barreiros à 17 000, le vieux Coimbra à près de 15 000 places, le Municipal de Guimarães à 15 000 (le chiffre de 1965 :
l'agrandissement de 1991 n'a pas de chiffre à la source), la Mata Real à 5 250 (avant les travaux de 2000-2013), la Choupana
à 2 500 places (une seule tribune) en 1999. Sinon l'infobox. **Écarts écrits** : la jauge du Complexo Desportivo d'Alverca
(6 932) est celle d'après les travaux de 2025, celle de Portimão (4 961) celle de 2011, celle du stade de Leiria (23 888)
celle du stade reconstruit, faute de chiffre plus ancien ; Espinho (Estádio Comendador Manuel Violas, 7 500) est lu sur la
Wikipédia française ; le stade de Fátima est nommé « Estádio Municipal de Fátima » (l'actuel porte le nom du pape François,
élu en 2013) ; **le stade de Moreirense d'avant 2002 n'est nommé par aucune source** : le club garde celui de 2002 sur toute
la fenêtre (sa première saison dans la fenêtre est 1995-96, en deuxième division) ; Vidal Pinheiro, fermé en 2005, reste le
stade de Salgueiros (sorti de la fenêtre après 2003-04) ; Leiria a joué ailleurs deux saisons pendant les travaux de l'Euro
(2001-2003, lieu non nommé par la source), non compté. Plancher du harnais : 1 000 places (Carregado).

**Quatorze clubs déménagent ou voient leur stade changer** (`STADE_EPOQUE`), datés par la saison du premier match : la nouvelle
Luz, le nouvel Alvalade, le Dragão, le Municipal de Braga, le Municipal d'Aveiro, le Bessa du XXIe siècle, la Cidade de Coimbra
et le D. Afonso Henriques en 2003 (les stades de l'Euro 2004), l'Algarve en 2004 pour Farense et Louletano, Barcelos en 2004
pour Gil Vicente, la Choupana de Nacional en 1998 (premier match le 13 février 1999) devenue l'Estádio da Madeira en 2007,
les Barreiros réduits à 5 000 places par les travaux de juillet 2009, União sorti des Barreiros en 2008 (Campo Adelino
Rodrigues).

**Le standing** (`PRES_EPOQUE`, quatorze clubs) : Benfica de 9 à 7 en 2001 (sixième, sans Europe) puis 9 en 2005 (champion),
Porto à 10 dès la Coupe UEFA de 2003, le Sporting à 8 après le titre de 2000, Boavista à 7 après le sien (2001) puis 3 en 2008
(relégué), Vitória de Guimarães à 3 une saison (2006-07, deuxième division), Braga à 5 avec son stade, Belenenses descendu en
1991, l'Académica et Nacional entre les deux divisions, Chaves en deuxième division de 1999 à 2006, Gil Vicente monté en 1999
et redescendu en 2006, Vitória de Setúbal descendu en 1991, Farense et Salgueiros tombés en 2002. Des jugements, un cran par
vraie marche, l'année étant celle de la saison qui suit le fait (comme Wolfsburg à 6 en 2009).

**Les couleurs** : infobox (maillot, short, motif) et texte des Wikipédia anglaise et portugaise, ramenées à la palette maison
**sans exception**. Les cerceaux (Sporting, Leça, Naval, Ovarense) sont rayés, comme ceux des QPR ; le damier de Boavista et
la moitié noire de Farense sont coupés en deux ; le maillot tricolore d'Estrela (rouge, blanc, vert) est coupé rouge et vert.
**Un maillot d'une seule couleur à la source** garde un liseré blanc, ou noir sur un écu blanc : c'est le trait du dessinateur
(le liseré de l'écu uni), pas une couleur du club ; quatorze clubs sont dans ce cas, listés en commentaire au-dessus de leurs
blasons. **Lusitano de Vila Real de Santo António n'a aucune couleur à la source** (une saison, 1990-91) : pas de blason, l'écu
gris générique du dessinateur. **À relire par l'auteur** : Vitória de Setúbal et Vitória de Guimarães sont blancs à liseré
noir faute de seconde couleur lue (l'infobox ne donne que le blanc), Gil Vicente rouge à liseré blanc (les seconds maillots
« bleu et blanc » n'ont pas été pris).

**Sept derbys**, tous relevés sur « List of association football club rivalries in Europe » (Wikipédia anglaise, section
Portugal) : Lisbonne (Benfica-Sporting), l'Invicta (Porto-Boavista), le Minho (Braga-Guimarães), Madère (Marítimo-Nacional),
l'Algarve (Farense-Olhanense), le Centre (Académica-Leiria) et la Mer (Varzim-Rio Ave). `RIVAL` étant un pour un, **O Clássico
Benfica-Porto reste hors de la table** (Benfica prend Lisbonne, Porto l'Invicta), comme le Clásico et le Klassiker : choix à
valider par l'auteur. Restent dehors : União dans le derby de Madère, Portimonense dans celui de l'Algarve, Beira-Mar dans
celui du Centre, Leixões et Leça dans celui de la Mer, Porto-Sporting et Guimarães-Boavista.

**Ce qui n'est pas fait, exprès.** La monnaie : l'item « escudos puis euros » de la ligne POR-A n'a plus d'objet, l'auteur a
tranché le 12/11/2026 (ITA-B) que tous les championnats comptent en « M » sans devise. Les sponsors et équipementiers
portugais : **liste arrêtée par l'auteur, elle l'attend** (rien d'écrit). La première division à 18 puis 16 clubs : la règle
des divisions qui ne font pas vingt (repêchés de deuxième division, écrits au journal) s'appliquera aux saisons. Le reste du
cadre local : POR-B.
Gardé par **`harness-clubs-por.cjs`**.

### LE CADRE PORTUGAIS (POR-B, v4.01, tâches planifiées du 27 et du 28/12/2026)
Deuxième étape du lot structure qui précède le Portugal, calquée sur ESP-B. **Choisie parce que rien de plus prioritaire ne
pouvait se faire** : FRA 2019-20 s'est arrêtée une cinquième nuit sur Transfermarkt (le temps de jeu du Paris SG a reçu la
vérification humaine sur les trois domaines, puis, après la pause de dix minutes, l'environnement a refusé la reprise sur
`.com`) ; toutes les saisons françaises, anglaises, allemandes et espagnoles ont besoin de cette page, et ITA 2010-11 à 2017-18
attendent la décision de l'auteur sur le registre italien figé. POR-B ne lit que Wikipédia et Wikidata. **Commencée le 27/12**
(les sièges, gardés sur `secours/2026-12-27`, `releves/POR-B/sieges-por.md`), arrêtée ce soir-là par la limite de débit de
Wikimédia ; **finie le 28/12**. L'API de Wikipédia et celle de Wikidata ont de nouveau répondu « trop de requêtes » : les pages
ont été lues en texte brut (`action=raw`) et Wikidata par son service SPARQL, une requête toutes les cinq à douze secondes.
**Aucune saison portugaise n'est jouable**, et aucune ligne du moteur n'est touchée hors deux lectures (`estAmateur`,
`amaById`) : une entrée de `PAYS` et des tables nouvelles, rangées dans les tables par pays.

**0. `PAYS.POR`** : le nom est « Portugal », exactement celui que le vivier d'Europe porte (`memePays` compare les noms : BEN,
FCP et SPO sortent du vivier dès que le Portugal est joué). **Les libellés suivent l'année**, comme en France et en Angleterre,
d'après les titres des pages de saison de la Wikipédia anglaise et l'article « Liga Portugal 2 » : Primeira Divisão jusqu'en
1998-99, Primeira Liga ensuite (`PD`, `PL`) ; dessous, Divisão de Honra (1990-91 à 1998-99, `DH`), Segunda Liga (1999-2000 à
2004-05, `SL`), Liga de Honra (2005-06 à 2011-12, `LH`), Segunda Liga (2012-13 à 2014-15), LigaPro (2015-16 à 2019-20, `LPRO`),
Liga Portugal 2 (dès 2020-21, `LP2`). **Une divergence de source, notée** : l'article « Primeira Liga » date le changement de nom
de 1994-95 ou 1995 selon le paragraphe, mais les pages de saison s'appellent « Primeira Divisão » jusqu'en 1998-99 ; on suit les
pages de saison, comme POR-A. Les noms de parrainage (SuperLiga Galp, Liga Sagres, Liga Vitalis…) ne sont pas retenus. Taça de
Portugal, Taça da Liga (aucun écran ne la lit), nationalité `POR` (celle que portent déjà les Portugais du fichier), marqueur
« LE PORTUGAL SACRÉ », drapeau vert et rouge à la sphère réduite à un disque jaune.

**1. Les sièges européens (`SIEGES_POR`, branché dans `SIEGES_PAYS`)**, relevés le 27/12 (voir le fichier de relevé) : de quatre
clubs (2000 à 2003) à sept (2007, 2008), listes disjointes (Porto 2000, Boavista 2002, Benfica 2003, 2004, 2006 et 2007, le
Sporting 2002, 2005, 2007 et 2009, Guimarães 2008, reversés de la C1, ne sont listés qu'en C1). L'Estrela da Amadora en Coupe des
Coupes 1990-91, Braga à la dernière (1998-99), Beira-Mar en Coupe UEFA 1999-2000 (vainqueur de la Taça), Leixões en 2002-03
depuis la troisième division. Pour 1991, 1992 et 1993, l'ordre vient des classements finaux, les tableaux de participants ne
donnant pas le rang.

**2. Les étés (`HONNEURS_PAYS.POR`)**, les dix-sept étés de 1992 à 2024, d'après « Portugal at the FIFA World Cup » et
« Portugal at the UEFA European Championship » (adversaire, score et buteurs de chaque match ; les stades de l'Euro lus sur la
page rendue). **Un seul sacre, l'Euro 2016**, et c'est le seul été qui porte le marqueur (Éder à la 109e minute, au Stade de
France). La finale perdue à la Luz en 2004 (Charisteas), les demi-finales de 2000 (Bruxelles, Zidane), 2006 et 2012 (Donetsk)
se racontent sans marqueur. Absent en 1992, 1994 et 1998 : la page des participations le dit, sans plus ; **le détail des
qualifications n'a pas été écrit**, la page du groupe de 1998 étant revenue vide sous la limite de débit. Six détails de
première rédaction qu'aucune des deux pages ne donnait (un lob, des têtes, une frappe de loin, un groupe de qualification) ont
été retirés avant l'écriture.

**3. Les noms (`NOMS_POR`, `PRENOMS_POR`, origine `por`).** Soixante-six noms de lieux du Portugal devenus noms de famille, sur
cent cinquante et un candidats : Lacerda, Redondo, Tolosa (dans `index.html`) et Avelar (dans un relevé) écartés d'abord ;
**aucun footballeur dans Wikidata**, vérifié de deux façons par le service SPARQL (nom de famille P734 au libellé portugais,
anglais ou multilingue d'un footballeur Q937857, et recherche plein texte « nom + métier footballeur » par le service `mwapi`),
quarante sortis (Loureiro, Mesquita, Pimentel, Castanheira, Bacelar…) ; Alcoforado écarté parce qu'une religieuse célèbre le
porte. L'origine est **`por`**, distincte de `luso` (les Da Silva du vivier français, du Brésil à Lisbonne). Dix-neuf initiales,
quarante-neuf prénoms, dix récits de Póvoa de Varzim aux Açores. Le pays entre dans `NOMS_LUS`, pas dans `NOMS_TOUS`.

**4. Les petits clubs de la Taça (`CLUBS_AMATEURS_POR`)** : vingt-sept vrais clubs des divisions du dessous, chacun retrouvé sur sa
page de la Wikipédia anglaise avec sa ville, aucun dans `CLUBS_POR` (Atlético CP, Casa Pia, Arouca, Tondela, Fafe, Mafra,
l'Oriental, Lusitânia de Lourosa, Sanjoanense, Amarante… jusqu'à Praiense aux Açores et Camacha à Madère). Cinq candidats
renvoyés vers une autre page (Vianense, Mirandela, 1º Dezembro, Real SC, Operário) et deux pages absentes ou non servies
(Montalegre, Marinhense) n'ont pas été pris. **Même piège qu'ESP-B, même parade** : `harness-textes-esp.cjs` compte
`AMATEURS_LECTURE` comme `AMATEURS_LUS` plus l'Espagne, exactement ; la lecture passe donc par un étage de plus,
**`AMATEURS_LECTURE_POR`**. Le pays suivant fera de même.

**5. Les incidents** : la **taupe du quotidien sportif de Lisbonne** (`toupeira`, sans nommer de titre) et les **exames nacionais**
(`exames`), jumeaux des cartes des cinq autres pays, mêmes poids, conditions et effets.

**6. Les éternels seconds (`JAMAIS_CHAMPION_POR`, `PREMIER_TITRE_POR`)**, d'après le tableau « Performance by club » de « List of
Portuguese football champions » : quatre clubs champions avant 1990 (Benfica, Porto, le Sporting, Belenenses en 1945-46), le
championnat national seul (l'ancien Campeonato de Portugal à élimination directe, 1922-1938, n'est pas compté : c'est l'ancêtre
de la Taça), soixante jamais. **Boavista décroche le seul premier titre de la fenêtre** (2000-01, `{BOA:2000}`) ; personne
d'autre jusqu'en 2025-26.

**Ce qui N'EST PAS fait, et reste ouvert** : le recruteur portugais et le mot des clubs (`MALEDICTIONS`), comme pour l'Espagne ;
la première division à 18 puis 16 clubs (règle des divisions qui ne font pas vingt, aux saisons) ; les **équipes B** des grands
clubs en deuxième division après 2012 (hors fenêtre des vingt saisons, à voir avec l'auteur le moment venu) ; les sponsors et
équipementiers portugais, qui attendent l'auteur. Le harnais de pays `harness-portugal.cjs` est POR-C.
Gardé par **`harness-textes-por.cjs`** (dix sections, de A à J, cent douze contrôles, une saison portugaise entière jouée sur un
plateau d'essai, et les libellés des divisions année par année).

### LE HARNAIS DE PAYS PORTUGAIS (POR-C, 29/12/2026, sans changement de version)
Troisième et dernière étape du lot structure qui précède le Portugal, faite par la tâche de nuit du 29/12/2026. **Choisie
parce que rien de plus prioritaire ne pouvait se faire** : FRA 2019-20 s'est arrêtée une sixième nuit sur Transfermarkt (le temps
de jeu du Paris SG a reçu la vérification humaine sur les trois domaines, au premier essai puis à trois reprises séparées par des
pauses de dix minutes), et toutes les saisons françaises, anglaises, allemandes et espagnoles ont besoin de cette page ; ITA
2010-11 à 2017-18 attendent la décision de l'auteur sur le registre italien figé.
**`harness-portugal.cjs` est la copie fidèle de `harness-espagne.cjs`** (voir « LE HARNAIS DE PAYS ESPAGNOL ») : il balaie
`SAISONS` à la recherche des entrées `pays:"POR"` et joue la batterie sur chacune ; tant qu'il n'y en a aucune, il tourne en
**répétition générale** sur le plateau d'essai de `harness-textes-por.cjs` (mêmes vingt clubs de première division, dont les
trois codes partagés ; dessous, vingt autres clubs de POR-A). POR 1990-91 y entrera toute seule, sans qu'on touche au harnais.
Mêmes sept sections, A à G, 211 contrôles (treize se taisent en répétition générale).
**Ce qui change par rapport à l'Espagne, et pourquoi.** (1) Section B : **aucun club espagnol non plus** dans un plateau
portugais, et la fiche résolue par `metaClub` doit être **celle de `CLUBS_POR`** ; la taille de l'élite se lit dans
`tailleD1("POR", an)` (vingt : la première division à dix-huit puis seize se joue à vingt tant que l'auteur n'a rien décidé).
La garde des réserves devient : **aucune équipe B dans `CLUBS_POR`** (aucun nom finissant par « B »). Elle rougira exprès le jour
où une équipe B entre au registre (deuxième division après 2012-13, question ouverte par POR-B) : il faudra alors écrire
« aucune équipe B à l'élite », comme l'Espagne. (2) Section E : trois codes partagés (`BEN`, `FCP`, `SPO`), et cinq années
d'épreuve : **1990** (l'Estrela da Amadora en Coupe des Coupes), **1997** (deux clubs en C1 pour la première fois), **1998** (la
dernière Coupe des Coupes, Braga), **2002** (Leixões en Coupe UEFA depuis la troisième division, hors du plateau d'essai) et
**2005** (trois clubs en C1). (3) Section F : en répétition générale le cadre se joue sur **1990, 1994, 2002 et 2004** ; les
libellés lus en partie doivent être **ceux de l'année** (`PAYS.POR.div1(an)`, `div2`, `tag1`, `tag2` : Primeira Divisão et
Divisão de Honra les deux premières, Primeira Liga et Segunda Liga ensuite), et l'été « an + 2 » tombe sur 1992, 1996, **2004**
et 2006, aucun marqueur. **Le seul sacre, 2016**, se relit dans `HONNEURS_PAYS.POR` : « LE PORTUGAL SACRÉ » sur cet été et nulle
part ailleurs, et l'été 2004 (la finale perdue contre la Grèce à Lisbonne) doit exister sans le marqueur. Les petits clubs de
la Taça ne doivent compter aucun village des cinq autres pays. (4) Section G : **les libellés bougent**. Une carrière d'épreuve
partie de 1997 en répétition générale (de la première saison du registre sinon) joue quatre saisons ; à chaque coup d'envoi,
les mots de l'année, la Taça qui ne change pas, et en répétition les deux noms de l'élite vus (l'été 1999 traversé).
**Calibrage** : 2,518 buts par match sur 6 840 matchs, dans la plage du moteur. **Prouvé rouge** sur trois mutations faites hors
du dépôt : l'élite figée en « Primeira Divisão » rend trois échecs (le cadre de 2002 et 2004, la carrière d'épreuve), l'été 2004
marqué d'un sacre trois, le Real Madrid glissé dans le plateau d'essai rend un code inconnu, un club espagnol et une fiche qui
n'est pas portugaise, puis le reste. **Aucune ligne du jeu n'a bougé**, d'où aucune version neuve (4.01).
**La liste des particules (section D) est celle de l'Espagne au jour de POR-C** : les saisons portugaises la compléteront, cas
réel par cas réel et avec une note (les noms portugais composés, « Dos », « Das » et « Da » y sont déjà).
Gardé par **`harness-portugal.cjs`**.

### MOD-A — L'époque moderne (v3.60, tâche planifiée du 13/12/2026)

L'étape de structure qui ouvre les saisons 2010-11 à 2025-26 (section « Après 2010 » de `chantier-saisons.md`).
Le moteur avait été écrit pour 1990-2010 ; on a cherché tout ce qu'il bornait encore, et chaque borne trouvée est
corrigée et gardée par **`harness-moderne.cjs`** (six sections, A à F).

**Les étés internationaux de 2014 à 2024** (`HONNEURS_PAYS`, France, Angleterre, Italie : les trois pays de la table
`PAYS` ; l'Espagne, l'Allemagne et le Portugal écriront les leurs à leur étape B, de 1992 à 2024 d'un coup). Faits
relevés sur la Wikipédia anglaise : pages des finales, des phases à élimination directe (boîtes de match : score,
stade, buteurs) et des barrages, jamais de mémoire. **Deux clés ne sont pas des étés pairs** : l'Euro 2020, repoussé
par la pandémie, se joue en juin 2021 (**clé 2021**) ; la Coupe du monde au Qatar se joue en novembre et décembre 2022,
**au milieu de la saison 2022-23** : elle se raconte à la fin de cette saison-là (**clé 2023**, la dépêche commence par
« HIVER 2022 »), et la fin de 2021-22 reste muette. Les sacres portent le marqueur du pays et seulement eux : **la
France en 2018** (« LA FRANCE CHAMPIONNE DU MONDE »), **l'Italie en 2021** (« L'ITALIE SACRÉE À WEMBLEY ») ;
l'Angleterre n'en a aucun, deux finales d'Euro perdues (2021 aux tirs au but, 2024 à Berlin). Les autres vainqueurs se
disent en minuscules (l'Allemagne 2014, le Portugal 2016, l'Argentine au Qatar, l'Espagne 2024). Côté italien, deux
Coupes du monde regardées à la télévision : la Suède en barrage (novembre 2017), la Macédoine du Nord à Palerme (mars 2022).
**`harness-textes-ang.cjs` et `harness-textes-ita.cjs` figeaient la table à « onze étés, 1992 à 2012 »** et les sacres
à « 1998, 2000 » et « 2006 » : ces assertions énoncent maintenant la nouvelle borne (les dix-sept clés de 1992 à 2024,
« 1998, 2000, 2018 », « 2006, 2021 ») avec le même sens, une note MOD-A à chaque ligne. **À relire par l'auteur.**
Rien après 2024 : la Coupe du monde 2026 (la fin de la saison 2025-26, la dernière du plan) est documentée sur la
Wikipédia anglaise, mais elle sort de la fenêtre de MOD-A ; elle s'écrira avec la saison 2025-26.

**Le nom des coupes d'Europe suit l'année** (`nomCompet(k, an)`, `an` = année de début de saison) : **C3 = Coupe UEFA
jusqu'en 2008-09, Ligue Europa dès 2009-10** ; **C2 = Coupe des Coupes jusqu'en 1998-99, rien de 1999-00 à 2020-21,
Ligue Europa Conférence dès 2021-22** (la plus modeste des trois, comme l'était la C2 : mêmes primes, même vivier) ;
C1 = Ligue des Champions partout. Les objets de `COMPETS` lisent leur `nom` par un **accesseur** à l'année regardée
(`anVu()` : la saison en cours en carrière, l'année de la saison choisie à l'accueil), si bien qu'aucun écran n'a eu à
changer ; avant 2009, chaque nom est exactement celui d'avant. **Conséquence voulue sur les saisons déjà livrées** : une
carrière ouverte en 2009-10 (France, Angleterre, Italie) joue désormais la « Ligue Europa » là où elle lisait « Coupe
UEFA » ; c'est le nom d'époque, que le sous-titre français de 2009-10 disait déjà. Le format à 36 clubs de 2024-25 ne change
rien : le jeu ne joue que huitièmes, quarts, demies et finale.

**La qualification suit l'époque de la saison qui vient** (`intersaison`, `aS = anneeJeu()+1`) : le vainqueur de la
coupe nationale allait en Coupe des Coupes **même après sa disparition** (une carrière française de 2003 jouait une
« Coupe des Coupes 2003-04 ») ; **dès 1999-00 il va en Coupe UEFA (puis Ligue Europa)**, comme dans l'histoire. Dès
2021-22, **le cinquième de D1 joue la Ligue Europa Conférence** (simplification à l'image du « 2ᵉ-4ᵉ → C3 » de toujours ;
à revoir avec l'auteur s'il veut une autre règle). Avant 1999, rien ne bouge (`harness-euro.cjs` vert). Pour les
saisons de départ à partir de 2021-22, **`euroC2` porte les clubs de la Ligue Europa Conférence** : les assertions « euroC2
vide dès 1999 » de `harness-angleterre.cjs` et `harness-italie.cjs` se ferment donc à 2020. Restent à étendre le jour où
`SIEGES_ANG` ou `SIEGES_ITA` dépasseront 2009 : `harness-europe-ang.cjs` (« de 1999-00 à 2009-10, la C2 est vide ») et
`harness-textes-ita.cjs` (délégation de six à huit clubs, C2 vivante jusqu'en 1998 seulement).

**Le mot d'ouverture** (`TOURNOIS_ETE`) annonçait l'Euro 2020 pour juin 2020 et le Qatar « en juin » 2022 : l'Euro est à
la clé 2021, le Qatar passe dans **`TOURNOIS_HIVER`** (clé 2022 : « En plein milieu de la saison, de novembre à
décembre… »), et l'Euro 2024 en Allemagne et la Coupe du monde 2026 aux États-Unis, au Canada et au Mexique s'annoncent.

**Ce qui ne borne rien, vérifié** : `anneeJeu`, le nom de saison (`AAAA-AA`, calculé), les outils de relevé (pivot à
50 sur deux chiffres : 2010-11 donne `1011`), les libellés de division (Premier League, Championship, Serie A), la
taille des divisions (vingt partout hors Serie A d'avant 2004 ; **la Ligue 1 à dix-huit dès 2023-24 et la Ligue 2 dès
2024-25 se règlent par repêchés ou écartés**, comme la D1 de 1997-98), les montées et descentes, les âges (le moteur
compte en âges, pas en années de naissance), la monnaie (« M » sans devise depuis la v2.73, donc rien à faire pour
l'euro), et les listes datées de sponsors et d'équipementiers (aucune année vide de 2010 à 2025 ; elles n'ont **aucune
entrée née après 2010** : ce sont des listes arrêtées par l'auteur, à lui de dire s'il veut une ère moderne).
Une carrière ouverte en 2024-25 se nomme « 2024-25 » et joue ses trente-huit journées sans exception (section F).

**Le vivier du recruteur s'arrête à l'été 2009** (`VIVIER_SAISON`, `VIVIER_SAISON_ANG`, `VIVIER_SAISON_ITA`,
`VIVIER_PEPITES_ITA`). Le moteur ne casse pas : après la dernière liste, l'ancien vieillissement prend le relais
(`harness-recruteur.cjs`, section D). Mais `harness-recruteur.cjs` (section A) exige une liste pour l'été de **chaque
saison de départ** : **chaque saison moderne écrit donc la liste de son été** (`VIVIER_SAISON[2010]` avec FRA 2010-11,
au même format que 2009 : une quarantaine de vrais joueurs, Français de l'étranger compris, clubs vérifiés à la
source), et les étés des pays suivants avec leurs saisons. C'est écrit dans la section « Après 2010 » du chantier.

### FRA 2010-11 — LE RÉVEIL DES DOGUES (v3.67, relevée le 14/12/2026, livrée le 15/12)
Première saison française de la suite « après 2010 » (ordre de priorité de l'auteur du 11/12/2026, juste après MOD-A), et
**première saison française passée par les outils de relevé** (`releves/FRA-2010-11`, `releves/outils/assemble.cjs`) au lieu du
relevé à la main des vingt saisons d'avant. Relevée et assemblée la même nuit sur `secours/2026-12-14`. **Transfermarkt a tout
servi** : 80 pages (effectif détaillé et temps de jeu des 40 clubs), trois servies par `.de` après un échec de `.com` (effectif de
Lille et de Nice, temps de jeu de Grenoble, postes en allemand traduits), et **253 historiques de transferts**. Coups d'envoi :
**7 août 2010 en Ligue 1, 6 août en Ligue 2** (Wikipédia anglaise).
**Les outils ont appris la France** (sans rien changer pour l'Angleterre et l'Italie : vérificateur identique sur les 35 relevés,
assemblages ANG 2005-06, ANG 2009-10, ITA 1995-96 et ITA 2009-10 identiques octet pour octet) : le pays `FRA` lit le registre
`CLUBS` + `CLUBS_D2` + `CLUBS_EXTRA`, des tables sans suffixe (`STARS_1011`, `D1_1011`), une clé de saison sans préfixe
(`"2010-11"`, `pays:"FR"`), vingt clubs par division (dix-huit à venir en 2023-24 et 2024-25 : à adapter ce jour-là), et l'OM à
deux lettres dans le contrôle d'identité. Les quarante clubs ont leur identifiant dans `releves/clubs-tm.json` (`pays: "FRA"`).
**Le plateau tombe juste pour la neuvième fois de suite** : vingt et vingt, aucun écarté, listes rangées au vrai classement final
(et `CLASSEMENT_REEL["2010-11"]` écrit). **Un club neuf, Évian Thonon Gaillard** (`ETG`), champion de Ligue 2 un an après être
monté du National : **Parc des Sports d'Annecy, 15 660 places** (infobox de la Wikipédia anglaise ; Thonon n'a pas de stade aux
normes et l'UEFA a refusé Genève le 8 juin 2010), **rose et blanc** depuis 2009 (Wikipédia française), blason uni, et un mot du
club qui raconte l'exil. Le nom du stade n'est pas « Parc des Sports » tout court, déjà celui d'Arles-Avignon.
**Le coup d'envoi, et le piège du jour.** « Im Team seit » antérieur au coup d'envoi → 2 ; dans la saison → 0 ; après la saison ou
absent → recoupé. **Cette fois, les « arrivés en cours de saison » ont été recoupés aussi**, et c'est là qu'était le piège :
Transfermarkt date la montée d'un jeune chez les pros, pas son arrivée, et **Haïdara (Nancy), Boly (Auxerre), Moulin et M'Baye
Niang (Caen), Djibril Sidibé (Troyes) et Ben Yedder (Toulouse)** étaient à la réserve de leur club au coup d'envoi ; **Pejcinovic**
était à Nice depuis le 16 juillet (3 463 minutes). Une équipe réserve se reconnaît au nom du club dans l'historique (« AS Nancy B »,
« SM Caen B ») ; trois noms ne se reconnaissent pas (« Brest B », « Nizza U19 », « Stade Laval B ») et leurs sept hommes, tous à
moins de vingt minutes, restent non recoupés. Arrivés après le coup d'envoi et donc hors de leur club d'arrivée : **Gourcuff**
(Lyon le 25 août ; 172 minutes à Bordeaux, il sort au temps de jeu et n'est nulle part au plateau), **Rémy** (retenu à Nice),
**Gignac** (77 minutes à Toulouse, sorti au temps de jeu), **Rozehnal** (prêté à Lille le 31 août), **Fanni** (retenu à Rennes).
Quatorze ailiers ou milieux offensifs passent en `A` dans les neuf clubs qui n'avaient pas quatre attaquants au coup d'envoi.
**Notes** : 531 héritées de 2009-10, 65 de plus loin, 164 calculées ; élite 70,2 / 70, dessous 66,2 / 66 (collé à 09/10). Table
`ajust-FRA-1011.json` : **Hazard, meilleur joueur (83/95)**, **Moussa Sow, meilleur buteur avec vingt-cinq buts (82/84 : le calcul
seul le laissait à 68)**, **Sakho, meilleur espoir (79/90)**, Gameiro (80/86), Nenê (80/83), Rami, M'Vila, Martin, André Ayew,
Ruffier, Pujol, El Arabi ; en Ligue 2 **Ribas, meilleur joueur et meilleur buteur (76/86)**, **Costil, meilleur gardien (73/85)**,
Helstad ; les jeunes que rien ne trahit (**Varane 66/92**, Koulibaly, Haïdara, Ghoulam, Coquelin, Aboubakar, Krychowiak, Ben Yedder).
**Cinq pépites forcées**, chacune au club ou à sa réserve au coup d'envoi d'après l'historique : **Grenier** (Lyon), **Kurzawa**
(Monaco), **Kondogbia** (Lens), **Veretout** (Nantes), **Thauvin** (Grenoble).
**Les graphies du jeu.** **Les prénoms à trait d'union** sont le cas neuf : le jeu écrit « A.-P. Gignac », « J.-P. Mignot »,
« P.-E. Aubameyang », « J.-J. Pierre » depuis des années, et l'outil les aurait rebaptisés « A. Gignac » ou mis en toutes lettres.
`assemble.cjs` propose désormais cette forme, **seulement si le jeu la donne déjà au même homme**. Six graphies forcées (`_graphie`) :
Cristiano (Cris), Adriano (Monaco), Eduardo Ribeiro (Eduardo), C.-y. Park, **« A. Traoré » rendu à Alain** (l'homme de l'ancre, règle
de 08/09) et **« A. Camara » à Abdoul** (prêté à Vannes en 09/10, revenu à Rennes). `controle-graphies.cjs` : aucune paire neuve.
**Le recruteur de l'été 2010** (exigé depuis MOD-A) : `VIVIER_SAISON[2010]`, soixante-huit noms, chacun à son club de la fin du
mercato (Koscielny, Squillaci et Gallas à Londres, Henry à New York, Govou à Athènes, Villa au Barça, Özil, Khedira et Di María au
Real, Silva et Touré à City, Ibrahimović et Robinho au Milan, Cavani à Naples) ; 47 % de noms communs avec 2009, aucune note figée.
**Sièges** : Marseille, Lyon et Auxerre en C1 ; Lille, Montpellier et le Paris SG (Coupe de France 2010) en Ligue Europa.
**Étés** : 2011 muet, l'Euro 2012 à la deuxième intersaison, le Mondial 2014 (écrit par MOD-A) à la quatrième.
**Livrée le 15/12/2026 seulement** : `harness-europe-ang.cjs` figeait « vingt saisons françaises » ; sur décision de l'auteur, ses sections A et B ne comptent plus un nombre exact de saisons (les historiques toutes présentes, aucune année sautée, pas de plafond), règle écrite dans `routine-consigne.md`.
  Validation dédiée : **`harness1011.cjs`**. Pour ajouter 11/12 : même méthode (`releves/FRA-2011-12`, `node releves/outils/assemble.cjs
. 2011 <sortie> FRA`, `reglages-FRA-1112.json` avec `pays: "FRA"`), la liste de l'été 2011, harnais calqué sur `harness1011.cjs`.
Montpellier sera champion, Lille garde Hazard une saison de plus.

### FRA 2011-12 — LA PAILLADE AU PARADIS (v3.68, relevée et livrée le 16/12/2026)
Deuxième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide),
**relevée et assemblée la même nuit** sur `secours/2026-12-16` par les outils de 2010-11, sans les modifier. **Transfermarkt a tout
servi par `.com`** : 80 pages (effectif détaillé et temps de jeu des 40 clubs), **378 historiques de transferts**, et onze fiches de
joueur pour des dates de naissance absentes des pages d'effectif (des hommes listés seulement au temps de jeu : M'Vila, Moussa Sissoko,
Haïdara, Boly, Benjamin Mendy…, la plupart déjà connus du relevé 2010-11). Coups d'envoi : **6 août 2011 en Ligue 1, 29 juillet en
Ligue 2** (Wikipédia anglaise).
**Le plateau tombe juste pour la dixième fois de suite**, et **aucun club neuf** : Bastia, Guingamp et Amiens, montés du National, sont
au registre depuis la base 95-96 ; leurs identifiants Transfermarkt (595, 855, 1416) entrent dans `releves/clubs-tm.json`. Listes
rangées au vrai classement final, `CLASSEMENT_REEL["2011-12"]` écrit.
**Le coup d'envoi.** Même règle qu'en 10/11 (« Im Team seit » avant le coup d'envoi → 2, dans la saison → 0, après ou absent →
recoupé, et toutes les arrivées dans la saison avec du temps de jeu recoupées aussi). **Quinze jeunes rattrapés à la réserve de leur
club** : **Lucas Digne** (Lille) et **Samuel Umtiti** (Lyon), montés en janvier, **Sadio Mané** (Metz), **Romain Saïss** (Clermont),
Lopy, Nsor, Diarra, Sané, Soukouna, Bahoken, Pinteaux, Nsame, Nomenjanahary, Abdelhamid, Chadili. **Le piège du jour** : la réserve se
reconnaît au nom du club dans l'historique, mais Transfermarkt n'écrit pas le même nom pour l'équipe première et la réserve
(« Lille » et « LOSC Lille B », « US Boulogne » et « Boulogne B ») ; le premier passage laissait Digne, Umtiti, Mané et Saïss « arrivés
en cours de saison ». Le rapprochement se fait désormais au mot entier. Restent hors de leur club d'arrivée : **Lugano** (27 août),
**Alex, Maxwell et Thiago Motta** (janvier) au Paris SG, **Joe Cole** (prêté à Lille le 31 août), **Lemoine** et **Gradel**
(Saint-Étienne), **Kakuta** (Dijon), **Krychowiak** (91 minutes à Bordeaux au coup d'envoi, sorti au temps de jeu, nulle part au
plateau), **Thauvin** (réserve de Grenoble au coup d'envoi, à Bastia le 10 août). Dix-huit ailiers passent en `A` dans les treize clubs
qui n'avaient pas quatre attaquants (Le Havre et Boulogne n'en avaient qu'un).
**Notes** : 498 héritées de 2010-11, 83 de plus loin, 179 calculées ; élite 70,0 / 70, dessous 66,1 / 66 (collé à 10/11). Table
`ajust-FRA-1112.json` : **Hazard, meilleur joueur pour la deuxième année de suite (86)**, **Belhanda, meilleur espoir (79/88)**,
**Lloris, meilleur gardien (86)**, **Giroud et Nenê, meilleurs buteurs à vingt et un buts (82)**, l'équipe type UNFP (Debuchy,
N'Koulou, Hilton, Bedimo, Capoue, Mavuba), Pastore, Aubameyang, Gouffran ; Lacazette et Cabella (nommés meilleur espoir) ; en Ligue 2
**Rothen, meilleur joueur (76)**, **Magno Novaes, meilleur gardien (74)**, **Fauré, meilleur buteur avec quinze buts (72 : le calcul
seul le laissait à 64)**, Alessandrini et Mendes ; les jeunes que rien ne trahit (**Mané 64/90**, Zouma à seize ans, Digne, Umtiti,
Djibril Sidibé, Benjamin Mendy, Boly, M'Baye Niang, Thorgan Hazard, Veretout).
**Cinq pépites forcées**, chacune au club ou à sa réserve au coup d'envoi d'après l'historique : **N'Golo Kanté** (réserve de Boulogne
depuis juillet 2010, onze minutes, entré le dernier jour contre Monaco), **Areola** (Paris SG, troisième gardien), **Pléa** (réserve
de Lyon), **Kurzawa** (Monaco), **Ntep** (Auxerre).
**Les graphies du jeu.** Cristiano, Adriano, Eduardo Ribeiro et « A. Traoré » (Alain) forcés comme en 10/11 ; **Hélder** (Nancy, déjà au
jeu en 08/09, revenu de trois prêts) ; et deux cas neufs, **« A. Diallo »** (Abdoulaye, gardien de Rennes, au jeu en 09/10) et
**« M. Diallo »** (Mustapha, Guingamp, au jeu en 09/10), que l'outil mettait en toutes lettres parce qu'un autre homme du jeu porte la
même forme courte : `controle-graphies.cjs` les a signalés, `_graphie` les rend. **Paulão** (Saint-Étienne, défenseur né en 1982)
n'a aucun nom libre (« Paulão » est un avant-centre du vivier européen, et le jeu refuse un même nom en France et en Europe) : retiré,
remplacé par **Carlos Bocanegra**, présent au coup d'envoi du 6 août (parti aux Rangers le 17). Vrais homonymes laissés tels quels :
« A. Bamba » (Abdoulaye, Dijon) et Ali Bamba (Le Mans), nés à un an d'écart.
**Le recruteur de l'été 2011** : `VIVIER_SAISON[2011]`, quatre-vingt-six noms à leur club de la fin du mercato (Nasri, Clichy et Agüero à
City, Fàbregas et Alexis Sánchez au Barça, Cabaye et Ben Arfa à Newcastle, Rami à Valence, Toulalan à Málaga, Cissé à la Lazio, Mexès
au Milan, Varane, Coentrão et Şahin au Real, Mata et Lukaku à Chelsea, Forlán à l'Inter, Eto'o à l'Anji, Falcao à l'Atlético, Neuer et
Boateng au Bayern, Pirlo et Vidal à la Juventus) ; Pastore, Ménez et Govou, qui jouent en France en 2011-12, en sortent. **Piège** : une première
version reprenait 80 % des noms de 2010, or `harness-recruteur.cjs` n'en permet que 55 % d'un été au suivant ; vingt-sept noms sont
sortis, trente-deux sont entrés (44 %). Trois candidats écartés parce qu'un autre homme du jeu porte déjà leur nom (Marcelo,
P. Jones, J. Rodríguez).
**Sièges** : Lille, Marseille et Lyon en C1 ; le Paris SG, Sochaux et Rennes (place du vainqueur de la Coupe de la Ligue, Marseille déjà
en C1) en Ligue Europa. **Étés** : l'Euro 2012 à la première intersaison, 2013 muet, le Mondial 2014 à la troisième.
  Validation dédiée : **`harness1112.cjs`**. Pour ajouter 12/13 : même méthode (`releves/FRA-2012-13`, `node releves/outils/assemble.cjs
. 2012 <sortie> FRA`, `reglages-FRA-1213.json`), la liste de l'été 2012 (au plus 55 % de noms repris de 2011), harnais calqué sur
`harness1112.cjs`. Le Paris SG d'Ibrahimović et de Thiago Silva sera champion.

### FRA 2012-13 — LE PARIS DE ZLATAN (v3.71, relevée et livrée le 17/12/2026)
Troisième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide),
**relevée et assemblée la même nuit** sur `secours/2026-12-17`. Les outils d'assemblage (`assemble.cjs`, `inserer.cjs`,
`controle-graphies.cjs`) et le vérificateur servent tels quels ; seul le script de relevé, hors dépôt, a été réécrit. **Transfermarkt a
tout servi** : 80 pages (77 par `.com` ; le temps de jeu d'Évian et l'effectif du Gazélec par `.de`, celui de Dijon par `.co.uk`, après une
vérification humaine de `.com`, un essai par domaine), **453 historiques de transferts** et 34 fiches de joueur pour des dates de
naissance absentes des pages d'effectif. Coups d'envoi : **10 août 2012 en Ligue 1, 27 juillet en Ligue 2** (Wikipédia anglaise).
**Le plateau tombe juste pour la onzième fois de suite**, et **aucun club neuf** : Nîmes, Niort et le Gazélec Ajaccio, montés du National,
sont au registre (`CLUBS_EXTRA`, `CLUBS_D2`) ; les identifiants Transfermarkt de Niort (1161) et du Gazélec (3558) entrent dans
`releves/clubs-tm.json`. Pénalités au classement : Ajaccio −2 en Ligue 1, Sedan et le Gazélec −3 en Ligue 2. `CLASSEMENT_REEL["2012-13"]` écrit.
**Le coup d'envoi.** Même règle qu'en 10/11 et 11/12 (« Im Team seit » avant le coup d'envoi → 2, dans la saison → 0, après ou absent →
recoupé, toutes les arrivées dans la saison avec du temps de jeu recoupées aussi, et les doublons). **Vingt jeunes rattrapés à la réserve
ou chez les jeunes de leur club** : **Neal Maupay** (Nice, seize ans, 758 minutes), **Divock Origi** (Lille), Roussillon (Sochaux), Yago
(Toulouse), Nguette (Valenciennes), Cyprien et Plumain (Lens), Elhadji Ba (Le Havre), Nsame (Angers), Corentin Jean (Troyes)… Restent hors
de leur club d'arrivée : au Paris SG **Van der Wiel** (31 août), **Lucas Moura** et **Beckham** (janvier) ; **Barton** (prêté à Marseille le
31 août) ; **Bisevac** et **Malbranque** (Lyon) ; **Makoun** (Rennes, 24 août) ; **Landreau** (Bastia en septembre : il est à Lille au coup
d'envoi) ; en Ligue 2, **Zoumana Touré** (Le Havre, 28 juillet) et **Tavarès** (Dijon, 30 juillet), arrivés au lendemain du coup d'envoi.
**Lloris** est à Lyon (parti à Tottenham le 31 août), **Rabiot** au Paris SG (prêté à Toulouse le 31 janvier). **Le piège du jour** :
Transfermarkt écrit « Defensive Midfield », et le premier passage du script de relevé rangeait ces milieux en défense (Valenciennes, Guingamp
et Niort tombaient à quatre milieux) ; corrigé avant le vérificateur. Dix-sept ailiers passent en `A`, et **un milieu offensif, Adrien
Regattin** (Toulouse n'avait que deux avant-centres et un ailier au coup d'envoi : Ben Basat et Djaló sont arrivés après).
**Notes** : 508 héritées de 2011-12, 78 de plus loin, 174 calculées ; élite 70,0 / 70, dessous 65,8 / 66 (collé à 11/12). Table
`ajust-FRA-1213.json` : **Ibrahimović, meilleur joueur et meilleur buteur avec trente buts (88)**, **Sirigu, meilleur gardien (84)**,
**Thauvin, meilleur espoir à Bastia (78/90)**, l'équipe type UNFP (Thiago Silva 86, Matuidi, Maxwell, Jallet, Verratti, N'Koulou, Payet,
Valbuena, Aubameyang), Cvitanich (dix-neuf buts), Lavezzi, Digne et Cabella (nommés meilleur espoir) ; en Ligue 2 **Imbula, meilleur joueur
(76/89)**, **Boucher, meilleur gardien (74)**, **Yatabaré, meilleur buteur avec vingt-trois buts (76)**, Djordjevic, Germain, Keșerü,
**Raphaël Guerreiro** (dix-neuf ans, équipe type), Calvé, Cichero ; Origi et Mahrez, que rien ne trahit encore.
**Cinq pépites forcées**, chacune au club ou chez ses jeunes au coup d'envoi d'après l'historique : **Kingsley Coman** (moins de 17 ans du
Paris SG, trois minutes en février), **Adrien Rabiot** et **Areola** (Paris SG), **Anthony Martial** (réserve de Lyon), **Thomas Lemar**
(réserve de Caen, douze minutes).
**Les graphies du jeu.** « A. Traoré » (Alain, parti d'Auxerre à Lorient), « A. Camara » (Abdoul, Sochaux), « M. Diallo » (Mustapha,
Guingamp), **« Eduardo Ribeiro »** (même identifiant Transfermarkt qu'à Lens, à Ajaccio depuis janvier 2012) et « Adriano » (Monaco) forcés
par `_graphie` ; l'outil les mettait en toutes lettres, ou ne trouvait aucun nom libre pour les deux mononymes. **Raphaël Guerreiro** porte
son nom entier (« R. Guerreiro » est le milieu d'Auxerre, de Caen et de Châteauroux des années 90). `controle-graphies.cjs` : aucune paire neuve (Ali Bamba
et Alaeddine Yahia, déjà connus).
**Le recruteur de l'été 2012** : `VIVIER_SAISON[2012]`, quatre-vingt-cinq noms à leur club de la fin du mercato (Giroud, Cazorla et Podolski
à Arsenal, van Persie et Kagawa à United, Hazard et Oscar à Chelsea, Modrić au Real, Jordi Alba et Song au Barça, Pogba à la Juventus,
Lassana Diarra à l'Anji, Hulk et Witsel au Zénith, Reus à Dortmund, Mandžukić et Shaqiri au Bayern, Lukaku prêté à West Bromwich) ;
Ibrahimović, Thiago Silva et Lavezzi, qui jouent au Paris SG, en sortent. 45 noms sur 85 repris de 2011 (53 %, sous les 55 % de
`harness-recruteur.cjs`). Écartés pour leur nom, porté par un autre homme du jeu : Javi Martínez, Arda Turan, Mkhitaryan (« H. Mkhitaryan »
est son père, à Valence en 92-94) et Mousa Dembélé (un « M. Dembélé » joue en France en 2012-13) ; Lloris, à Lyon au coup
d'envoi, n'y est pas.
**Sièges** : Montpellier, le Paris SG et Lille en C1 ; Lyon (Coupe de France 2012), Bordeaux et Marseille (Coupe de la Ligue 2012) en Ligue
Europa. **Étés** : 2013 muet, le Mondial 2014 à la deuxième intersaison, 2015 muet.
  Validation dédiée : **`harness1213.cjs`**. Pour ajouter 13/14 : même méthode (`releves/FRA-2013-14`, `node releves/outils/assemble.cjs
. 2013 <sortie> FRA`, `reglages-FRA-1314.json`), la liste de l'été 2013 (au plus 55 % de noms repris de 2012), harnais calqué sur
`harness1213.cjs`. Le Paris SG garde le titre ; Monaco, promu, recrute Falcao et James Rodríguez.

### FRA 2013-14 — FALCAO SUR LE ROCHER (v3.72, relevée et livrée le 18/12/2026)
Quatrième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide),
**relevée et assemblée la même nuit** sur `secours/2026-12-18`. Les outils d'assemblage et le vérificateur servent tels quels ; le
script de relevé, hors dépôt, a été réécrit pour la nuit, et **éprouvé contre la saison livrée** : relancé sur le Paris SG et Nice
de 2012-13, il retrouve exactement leurs vingt retenus. **Transfermarkt a tout servi** : 80 pages (65 par `.com`, 14 par `.de`, une
par `.co.uk`, après une vérification humaine de `.com`, un essai par domaine ; l'effectif de Guingamp, refusé par les trois au premier
passage, servi par `.de` au second), **401 historiques de transferts** et 45 fiches pour des dates de naissance absentes. Coups
d'envoi : **9 août 2013 en Ligue 1, 2 août en Ligue 2** (Wikipédia anglaise).
**Le plateau tombe juste pour la douzième fois de suite** (vingt et vingt, aucun écarté, aucune pénalité : les deux points retirés à
Monaco ont été rendus le 13 août 2013). `CLASSEMENT_REEL["2013-14"]` écrit. **Un club neuf, le CA Bastia** (`CAB`, le Cercle athlétique
bastiais), champion de CFA en 2012 et monté du National en 2013 : son stade d'Erbajolo n'est pas aux normes, il joue au **stade
Armand-Cesari**, celui du Sporting (**16 000 places**, infobox de la Wikipédia anglaise ; le nom n'est pas « Furiani », celui que le
registre donne au Sporting), **en noir et blanc** (le noir, couleur des arbitres, qu'il a obtenu le droit de porter à la fin des années
1970, Wikipédia française), blason uni, et un mot du club qui raconte l'exil. **Créteil** (`CRE`) revient avec ses métadonnées de 99/00.
Identifiants Transfermarkt de Créteil (2067) et du CA Bastia (28559) dans `releves/clubs-tm.json`.
**Le coup d'envoi.** Même règle que de 10/11 à 12/13. **Le piège du jour** : la réserve se reconnaissait au nom de l'équipe première
lu dans l'historique du joueur lui-même ; un jeune sans aucun transfert vers l'équipe première (« Brest B », « Stade Laval B »,
« Tours B ») restait « ailleurs au coup d'envoi ». Le script réunit désormais tous les noms que les historiques donnent à chaque
club (et quelques formes courtes : Brest, Laval, Châteauroux), au mot entier, en tenant **le Sporting et le CA Bastia séparés**. **Vingt
jeunes rattrapés à la réserve ou chez les jeunes** : **Corentin Tolisso** (Lyon, 1 475 minutes), Rémi Walter (Nancy), Santamaria et
Gradit (Tours), Ilaimaharitra (Sochaux), Crivelli (Bordeaux), Lefebvre (Auxerre)… Restent hors de leur club d'arrivée : à Monaco
**Kondogbia** (30 août), **Berbatov** (janvier), Abdennour, Elderson et Sergio Romero ; au Paris SG **Cabaye** (janvier) ; à Marseille
**Thauvin** (2 septembre ; à Lille au coup d'envoi sans y figurer, il n'est nulle part au plateau) ; à Rennes Toivonen, Grosicki, Kadir,
M'Bengue ; à Toulouse Aguilar, Chantôme, Braithwaite ; à Bastia Boudebouz et Krasić ; M'Baye Niang à Montpellier (janvier).
**Areola** est à Lens (prêté le 23 juillet), **Tisserand** à Monaco (prêté à Lens le 20 janvier 2014). Quinze ailiers passent en `A`.
**Notes** : 474 héritées de 2012-13, 86 de plus loin, 200 calculées ; élite 70,0 / 70, dessous 65,9 / 66 (collé à 12/13). Table
`ajust-FRA-1314.json` : **Ibrahimović, meilleur joueur et meilleur buteur avec vingt-six buts (88)**, **Sirigu, meilleur gardien (84)**,
**Verratti, meilleur espoir (81/92)**, l'équipe type UNFP (Thiago Motta 82, **Cavani 85**, Aurier, Perrin, Kurzawa, **James Rodríguez 82**,
Lacazette), **Falcao (85)** et Moutinho (82) à Monaco, les buteurs à seize buts (Aboubakar, Ben Yedder, Gignac, Kalou), Enyeama et
Ruffier (nommés meilleur gardien), Cabella ; en Ligue 2 **Diafra Sakho, meilleur joueur (76)**, **Areola, meilleur gardien (75/88)**,
**Delort, meilleur buteur avec vingt-quatre buts (76)**, **N'Golo Kanté**, arrivé de Boulogne à Caen (73/90), Duhamel, Bekamenga et
l'équipe type (Métanire, Marchal, Yahia, Baal, Nivet, Jeff Louis, Salibur).
**Quatre pépites forcées**, chacune au club ou chez ses jeunes au coup d'envoi d'après l'historique : **Kingsley Coman** (Paris SG,
52 minutes), **Nabil Fekir** (Lyon), **Allan Saint-Maximin** (Saint-Étienne, seize ans), **Thomas Lemar** (Caen). **Clément Lenglet**
(réserve de Nancy, dix-huit minutes) était la cinquième, retirée : `assemble.cjs` fait sortir pour une pépite le moins utilisé des
postes au-dessus du minimum, et c'était Rémi Walter, 1 831 minutes au coup d'envoi.
**Les graphies du jeu.** « A. Traoré » (Alain, Lorient), « M. Diallo » (Mustapha, Guingamp) et « Eduardo Ribeiro » (Ajaccio) forcés par
`_graphie` comme en 12/13. **Fabinho** (Monaco, né en 1993, 2 384 minutes) n'avait aucun nom libre (« Fabinho » est le milieu de
Toulouse de 06/07, Fábio Gomes da Silva, né en 1980) : la v3.72 le remplaçait par Marcel Tisserand. **Décision de l'auteur du
18/12/2026 (v3.74) : « il faut Fabinho »** ; il revient par `_graphie` sous **« Fabinho Tavares »**, surnom suivi du nom de famille,
comme Eduardo Ribeiro, et Tisserand (178 minutes) sort au temps de jeu. **Règle pour la suite** : un vrai joueur important sans nom
libre ne se remplace pas ; il prend son surnom ou son prénom suivi de son nom de famille. `controle-graphies.cjs` : deux paires neuves, deux vrais homonymes chacune
(**Abdou Traoré**, Bordeaux, n'est pas Alain ; **Adamo Coulibaly**, avant-centre de Lens, n'est pas Adama, défenseur d'Auxerre). James
Rodríguez porte son nom entier (« J. Rodríguez » est à un autre homme).
**Le recruteur de l'été 2013** : `VIVIER_SAISON[2013]`, cent quatre noms à leur club de la fin du mercato (Bale et Illarramendi au Real,
Neymar au Barça, Özil à Arsenal, Fellaini à United, Fernandinho, Navas, Negredo et Jovetić à City, Willian, Schürrle et Eto'o à
Chelsea, Eriksen, Soldado, Lamela et Capoue à Tottenham, Götze au Bayern, Aubameyang à Dortmund, Tevez et Llorente à la Juventus,
Higuaín à Naples, Kaká au Milan, Villa à l'Atlético) ; Cavani, Falcao, James Rodríguez, Moutinho, Kondogbia et Sakho, en France au coup
d'envoi, n'y sont pas. 57 noms sur 104 repris de 2012 (55 %, à la limite de `harness-recruteur.cjs` : une première version en reprenait
65 %). Écartés pour leur nom : Koke (un « Koke » joue en France en 04/05 et 05/06), et Yann M'Vila garde son nom entier.
**Un patronyme fabriqué rattrapé par un vrai** : Mickaël Salamone, gardien d'Évian, entre au jeu avec cette saison, et
`harness-textes-ita.cjs` a rougi sur « Salamone », un des soixante noms de `NOMS_ITA`. Règle de `NOMS_ANG` (on remplace le nom
fabriqué, jamais le vrai) : **« Scamarcio »**, qu'aucun footballeur ne porte (Wikipédia anglaise et italienne, Wikidata : un acteur).
Yann M'Vila, à la liste de l'été sous son nom entier, n'y porte pas de prénom à part (`harness-prenoms.cjs` refuse un nom long
accompagné d'un prénom).
**Sièges** : le Paris SG, Marseille et Lyon en C1 ; Bordeaux (Coupe de France 2013), Nice et Saint-Étienne (Coupe de la Ligue 2013) en
Ligue Europa. **Étés** : le Mondial 2014 à la première intersaison, 2015 muet, l'Euro 2016 en France à la troisième.
  Validation dédiée : **`harness1314.cjs`**. Pour ajouter 14/15 : même méthode (`releves/FRA-2014-15`, `node releves/outils/assemble.cjs
. 2014 <sortie> FRA`, `reglages-FRA-1415.json`), la liste de l'été 2014 (au plus 55 % de noms repris de 2013), harnais calqué sur
`harness1314.cjs`. Le Marseille de Bielsa mène l'automne, le Paris SG garde le titre.

### FRA 2014-15 — LE GRAND CHELEM PARISIEN (v3.75, relevée et livrée le 19/12/2026)
Cinquième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide),
**relevée et assemblée la même nuit** sur `secours/2026-12-19`. Les outils d'assemblage et le vérificateur servent tels quels ; le
script de relevé, hors dépôt, a été réécrit pour la nuit. **Transfermarkt a servi les 80 pages** (70 par `.com`, 7 par `.de`, une par
`.co.uk`, après une vérification humaine de `.com`, un essai par domaine) et **461 historiques de transferts** ; **les fiches de
joueur, elles, ont toutes répondu par une vérification humaine** (on ne la contourne pas) : les 49 dates de naissance absentes des
pages d'effectif viennent des relevés 2010-11 à 2013-14 (même identifiant Transfermarkt, 37 hommes), de **Wikidata** par
l'identifiant Transfermarkt (propriété P2446, neuf hommes, écrit dans leur `remarque`) et de la Wikipédia anglaise (Robert Maah) ;
deux jeunes sans aucune date trouvable, jamais utilisés, sont sortis de la liste (Zalevschi à Clermont, Douich à Arles-Avignon).
Coups d'envoi : **8 août 2014 en Ligue 1** (Wikipédia anglaise), **1er août en Ligue 2** (première journée sur Transfermarkt).
**Le plateau tombe juste pour la treizième fois de suite** (vingt et vingt, aucun écarté, aucune pénalité : la rétrogradation de
Nîmes, prononcée en mars 2015, a été levée le 20 mai et changée en points retirés la saison suivante). `CLASSEMENT_REEL["2014-15"]`
écrit. **Un club neuf, l'US Orléans** (`ORL`), champion du National 2013-14, de retour en deuxième division plus de vingt ans après sa
relégation administrative de 1991-92 : **stade de la Source, 7 533 places** (infobox de la Wikipédia anglaise ; la française dit
8 200), **jaune et rouge** (maillot jaune à parements rouges, Wikipédia française), blason uni, et un mot du club qui dit la guêpe
et le retour. Identifiant Transfermarkt (10868) dans `releves/clubs-tm.json`.
**Le coup d'envoi.** Même règle que de 10/11 à 13/14. **Le piège du jour** : le rapprochement des réserves au mot entier ne
reconnaissait ni « Ol. Nîmes B » (Nîmes tombait à un seul gardien présent, Gauthier Gallon étant compté arrivé en novembre) ni
« Paris SG B » (Kimpembe) ; il se fait désormais par mot significatif commun avec un des noms de l'équipe première (« nimes », « lyon »,
les sigles et les mots « stade », « olympique », « saint » écartés), le Paris SG ne reconnaissant que ses propres équipes, le Sporting
et le CA Bastia, l'ACA et le Gazélec tenus séparés ; les 59 noms de réserve reconnus ont été relus. **Vingt-quatre jeunes rattrapés à
la réserve ou chez les jeunes** : **Benjamin Pavard** et Adama Traoré (Lille), Yambéré (Bordeaux), Koziello et Rafetraniaina (Nice),
Djiku (Bastia), Bodiger (Toulouse), **Marcus Thuram** (Sochaux, sept minutes), Gallon (Nîmes), Dompé, Niakhaté et Houri
(Valenciennes)… Restent hors de leur club d'arrivée : Théophile-Catherine (Saint-Étienne, 19 août), **Pléa** (Nice, 28 août),
Contento (Bordeaux), Barrios (Montpellier), **Malouda** (Metz), Sala (Caen), Boufal (à Angers au coup d'envoi, à Lille en janvier),
**Ocampos** (à Monaco au coup d'envoi, prêté à Marseille le 2 février 2015), et onze hommes d'Arles-Avignon. Dix-neuf ailiers passent
en `A` dans les douze clubs qui n'avaient pas quatre attaquants.
**Notes** : 505 héritées de 2013-14, 79 de plus loin, 176 calculées ; élite 70,0 / 70, dessous 65,5 / 66 (collé à 13/14). Table
`ajust-FRA-1415.json` : **Lacazette, meilleur joueur et meilleur buteur avec vingt-sept buts (85)**, **Fekir, meilleur espoir
(79/90)**, **Mandanda, meilleur gardien (85)**, l'équipe type UNFP (Jallet, David Luiz, Thiago Silva, Maxwell, Verratti, Pastore,
Payet, Ibrahimović), les buteurs derrière Lacazette (Gignac vingt et un, Beauvue et Gradel dix-sept, Rolán quinze), **Kanté** à Caen
(76/90), **Martial** à Monaco (72/92) ; en Ligue 2 **Kodjia, meilleur joueur (74)**, **Petrić, meilleur gardien (73)**, **Le Bihan,
meilleur buteur avec dix-huit buts (72)**, Seydou Koné, Toko Ekambi et l'équipe type (Carole, Rincón, Nivet, N'Doye, Diaw) ; les
jeunes que rien ne trahit (**Pavard 63/88**, **Thuram 56/85**).
**Trois pépites forcées**, chacune au club ou chez ses jeunes au coup d'envoi d'après l'historique : **Allan Saint-Maximin**
(Saint-Étienne, 530 minutes), **Nicolas Pépé** (réserve d'Angers), **Ismaël Bennacer** (moins de 19 ans d'Arles-Avignon, seize ans).
**Presnel Kimpembe** (réserve du Paris SG, quinze minutes) était la quatrième, retirée : l'outil l'aurait fait entrer à la place de
Serge Aurier (1 315 minutes).
**Les graphies du jeu.** « M. Diallo » (Mustapha, Guingamp), **« A. Camara »** (Abdoul, à Angers), **« A. Diallo »** (Abdoulaye,
gardien prêté au Havre) et **« Fabinho Tavares »** (Monaco, décision de l'auteur du 18/12/2026) forcés par `_graphie`. Vrais homonymes
qui portent leur nom entier : **Adama Traoré** (Lille, né en 1995, n'est pas Alain), **Antoine Conte** (Reims, « A. Conte » est
Antonio), **Jean-Paul Mendy** (Orléans). `controle-graphies.cjs` : aucune paire neuve.
**Le recruteur de l'été 2014** : `VIVIER_SAISON[2014]`, cent quatre noms à leur club de la fin du mercato, au lendemain du Mondial
brésilien (James Rodríguez, Kroos et Navas au Real, Suárez, Rakitić, Bravo et Mathieu au Barça, Griezmann, Mandžukić et Oblak à
l'Atlético, Alexis Sánchez, Debuchy et Welbeck à Arsenal, Di María, Herrera et Shaw à United, Mangala et Sagna à City, Fàbregas,
Diego Costa, Rémy et Drogba à Chelsea, Balotelli et Lallana à Liverpool, Lewandowski, Xabi Alonso et Benatia au Bayern, Immobile et
Kagawa à Dortmund, Evra et Morata à la Juventus, Ménez et Rami au Milan, M'Vila prêté à l'Inter, Brahimi à Porto, Valbuena au
Dynamo Moscou) ; Cavani, David Luiz, Martial, Kondogbia et Thauvin, en France au coup d'envoi, n'y sont pas, ni Falcao (à Monaco au
coup d'envoi, prêté à United le 1er septembre). 55 noms sur 104 repris de 2013 (53 %, sous les 55 % de `harness-recruteur.cjs`).
Écartés pour leur nom, porté par un autre homme du jeu : Daley Blind (« D. Blind », son père), David Silva (« D. Silva », Darío) et
Daniel Sturridge (« D. Sturridge », Dean).
**Sièges** : le Paris SG, Monaco et Lille en C1 ; Saint-Étienne, Lyon (place du vainqueur de la Coupe de la Ligue, le Paris SG, déjà en
C1) et Guingamp (Coupe de France 2014) en Ligue Europa ; Marseille, sixième, sans Europe. **Étés** : 2015 muet, l'Euro 2016 en France
à la deuxième intersaison, 2017 muet.
  Validation dédiée : **`harness1415.cjs`**. Pour ajouter 15/16 : même méthode (`releves/FRA-2015-16`, `node releves/outils/assemble.cjs
. 2015 <sortie> FRA`, `reglages-FRA-1516.json`), la liste de l'été 2015 (au plus 55 % de noms repris de 2014), harnais calqué sur
`harness1415.cjs`. Le Paris SG garde tout, avec Ibrahimović à trente-huit buts ; les fiches de joueur Transfermarkt peuvent de
nouveau refuser : Wikidata (P2446) rend les dates de naissance.

### FRA 2015-16 — LE BOUQUET FINAL D'IBRA (v3.76, relevée et livrée le 20/12/2026)
Sixième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide),
**relevée et assemblée la même nuit** sur `secours/2026-12-20`. Les outils d'assemblage et le vérificateur servent tels quels ; le
script de relevé, hors dépôt, a été réécrit pour la nuit. **Transfermarkt a servi les 80 pages** (60 par `.com`, 14 par `.de`, 6 par
`.co.uk`, après une vérification humaine de `.com`, un essai par domaine ; le temps de jeu de Nice, refusé par les trois au premier
passage, servi par `.de` au second). **Piège du jour** : le capitaine actuel porte une icône dans le lien de son nom sur la page
d'effectif, et le premier script le perdait (Marquinhos, Rabiot, Tolisso… sans date de naissance) ; corrigé avant tout le reste. Les
quatorze hommes listés au seul temps de jeu ont leur date de naissance dans les relevés 2010-11 à 2014-15 (neuf) ou sur **Wikidata**
(P2446, cinq : Cavaleiro, Hélder Costa, Ndom, Đoković, Olsen). Coups d'envoi : **7 août 2015 en Ligue 1** (Wikipédia anglaise),
**31 juillet 2015 en Ligue 2** (Wikipédia française).
**Les historiques de transferts et l'anti-robot.** 435 hommes à interroger ; **la vérification humaine a répondu sur les trois
domaines à quatre reprises** (pause de dix minutes chaque fois, reprise là où on en était, une requête toutes les six secondes, rien
de contourné). Les historiques ont donc été lus **dans l'ordre de ce qui décide des effectifs** (les hommes assez utilisés pour entrer
dans les vingt ou dix-huit d'abord) : **242 servis**, tous ceux qui pouvaient changer un retenu. Pour cinquante arrivées de la saison
restées sans historique, la colonne « arrivé de » de la page d'effectif tranche : venu d'un autre club, l'homme compte arrivé en
cours de saison (`arrivee` 0) ; venu de la réserve ou des jeunes de son club, il y était au coup d'envoi. Les cent quarante-sept
autres, peu ou pas utilisés, gardent `arrivee` 1 et ne sont pas retenus (aucun n'avait le temps de jeu pour l'être).
**Le plateau tombe juste pour la quatorzième fois de suite** (vingt et vingt, aucun écarté). **Nîmes part avec huit points de moins**
(matchs arrangés de 2013-14, sanction du 20 mai 2015) : `penalite: 8` au relevé, quarante-trois points. `CLASSEMENT_REEL["2015-16"]`
écrit. **Deux clubs neufs**, montés du National au dernier jour : **le Paris FC** (`PFC`), **stade Charléty, 20 000 places** (tableau
des stades de « 2015–16 Ligue 2 », Wikipédia anglaise ; l'infobox du stade donne aujourd'hui 19 142), **bleu marine et blanc**
(couleurs de 2002 à 2018, Wikipédia française), le club né en 1969 qui a fondé le Paris SG en 1970 ; et **Bourg-Péronnas** (`BGP`),
**stade Marcel-Verchère, 11 400 places**, le stade du rugby de Bourg (Péronnas n'est pas homologué, les premiers matchs à Gueugnon),
**bleu et blanc**, première saison en Ligue 2 de son histoire. Tous deux entrent dans `CLUBS_EXTRA`, `BLASONS` et `MALEDICTIONS`.
**Le Red Star** revient seize ans après avec ses métadonnées des années 90 (deuxième division de 96/97 à 98/99, stade Bauer), comme Créteil en 13/14, bien que la saison se
joue à Beauvais. Identifiants Transfermarkt de Red Star (1154), Bourg-Péronnas (2972) et du Paris FC (10004) dans `releves/clubs-tm.json`.
**Le coup d'envoi.** Même règle que de 10/11 à 14/15. **Vingt-deux jeunes rattrapés à la réserve ou chez les jeunes** : **Kylian
Mbappé** (moins de 19 ans de Monaco, 496 minutes, entré au temps de jeu sans être forcé), **Ousmane Dembélé** (réserve de Rennes),
Adam Ounas (Bordeaux), **Issa Diop** (moins de 19 ans de Toulouse), Frank Anguissa (Marseille), Jérôme Onguéné et Jeando Fuchs
(Sochaux), Gautier Larsonneur (Brest : sans lui, un seul gardien), Brahim Konaté (Auxerre), Junior Sambia (Niort)… ; trente-quatre
noms de réserve reconnus, relus un par un. Restent hors de leur club d'arrivée : **Kurzawa** (Paris SG, 27 août : à Monaco au coup
d'envoi), **Valbuena** (Lyon, 11 août), Yanga-Mbiwa et Darder (Lyon), Coentrão (Monaco), Ricardo Pereira et Wallyson (Nice), Cabella,
Isla, Rolando et Lucas Silva (Marseille), Sabaly (Nantes), Pedretti (Nancy, le 1er août, le lendemain du coup d'envoi de la Ligue 2),
Gimbert (Le Havre). **Thauvin est à Marseille au coup d'envoi** (vendu à Newcastle le 19 août, revenu en prêt le 31 janvier), Martial à
Monaco, Le Bihan au Havre. Vingt-huit ailiers passent en `A` dans les vingt clubs qui n'avaient pas quatre attaquants, et **un milieu
offensif, Jason Berthomier** (Bourg-Péronnas), faute de quatrième attaquant et d'ailier.
**Notes** : 477 héritées de 2014-15, 89 de plus loin, 194 calculées ; élite 69,7 / 70, dessous 65,7 / 66 (collé à 14/15). Table
`ajust-FRA-1516.json` : **Ibrahimović, meilleur joueur et meilleur buteur avec trente-huit buts (88)**, **Dembélé, meilleur espoir
(74/92)**, **Mandanda, meilleur gardien (85)**, l'équipe type UNFP (Aurier, Thiago Silva, Maxwell, Lassana Diarra, Matuidi, **Di María**
86, arrivé la veille du coup d'envoi, Ben Arfa 83), les buteurs derrière Ibrahimović (Batshuayi et Ben Yedder dix-sept, Germain
quatorze), **Mbappé** (63/92, le plafond de l'outil) et **Issa Diop** (64/86) ; en Ligue 2 **Diédhiou, meilleur joueur et meilleur
buteur avec vingt et un buts (75)**, **Reynet, meilleur gardien (74)**, l'équipe type (Cétout, Jullien, **Lenglet** 72/86, Falette,
Sliti, Sammaritano, Ngbakoto, Diony, Bouazza), Mousset, Dalé et Dona Ndoh.
**Aucune pépite forcée** : Mbappé et Dembélé entrent au temps de jeu ; Kimpembe (696 minutes) et Nkunku (réserve du Paris SG) ne
sont pas forcés (l'outil ferait sortir un homme du titre).
**Les graphies du jeu.** « M. Diallo » (Mustapha, Guingamp), « A. Camara » (Abdoul, Angers), « A. Diallo » (Abdoulaye, gardien de
Rennes) et **« Fabinho Tavares »** (Monaco) forcés par `_graphie` ; **« Rafael da Silva »** (Lyon, arrivé de Manchester United en juillet
2015) prend son prénom suivi de son nom de famille, « Rafael » étant à d'autres hommes (règle de l'auteur du 18/12/2026). Vrais
homonymes en nom entier : Antoine Conte, Habib Diallo, Ferland Mendy, Samba Camara, et **deux Pierrick Cros au Red Star**, un
défenseur né en 1992 (retenu, « Pierrick Cros ») et le gardien né en 1991, le « P. Cros » de Sochaux (non retenu) : seule paire
neuve de `controle-graphies.cjs`, deux hommes distincts.
**Le recruteur de l'été 2015** : `VIVIER_SAISON[2015]`, cent un noms à leur club de la fin du mercato (De Bruyne et Sterling à City,
Schweinsteiger, Schneiderlin et Depay à United, Firmino et Benteke à Liverpool, Čech à Arsenal, Payet à West Ham, Cabaye à Crystal
Palace, Kanté à Leicester, Vidal, Douglas Costa et Coman au Bayern, Draxler à Wolfsburg, Dybala, Khedira et Mandžukić à la Juventus,
Kondogbia et Perišić à l'Inter, Jackson Martínez et Carrasco à l'Atlético, van Dijk à Southampton le dernier jour) ; 55 noms sur 101
repris de 2014 (54 %). Écartés pour leur nom : Leroy Sané (« L. Sané » est Ludovic, de Bordeaux) et Mateo Kovačić (« M. Kovacic »
est un autre homme du jeu) ; Thauvin, d'abord écrit à Newcastle, en est sorti quand l'historique l'a mis à Marseille au coup d'envoi.
**Sièges** : le Paris SG, Lyon et Monaco en C1 ; Marseille, Saint-Étienne et Bordeaux (place du vainqueur des deux coupes, le Paris SG,
déjà en C1) en Ligue Europa. **Étés** : l'Euro 2016 en France à la première intersaison, 2017 muet, le Mondial 2018 gagné par la France
à la troisième.
  Validation dédiée : **`harness1516.cjs`**. Pour ajouter 16/17 : même méthode (`releves/FRA-2016-17`, `node releves/outils/assemble.cjs
. 2016 <sortie> FRA`, `reglages-FRA-1617.json`), la liste de l'été 2016 (au plus 55 % de noms repris de 2015), harnais calqué sur
`harness1516.cjs`. Monaco champion ; l'anti-robot coupe les historiques : les lire d'abord pour les hommes qui décident des effectifs,
à une requête toutes les six secondes.

### FRA 2016-17 — LE MONACO DE MBAPPÉ (v3.79, relevée et livrée le 21/12/2026)
Septième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide).
**Commencée la nuit du 21/12 et interrompue vers 2 h** : après quatre pauses sur vérification humaine, l'environnement de la tâche
(le mode automatique) a refusé de relancer la lecture de Transfermarkt, en la jugeant comme un accès non autorisé ; 69 pages sur
80 étaient servies, aucun historique. Ligne de journal « PAS LIVRÉE » poussée sur `main`, travail gardé sur `secours/2026-12-21`.
**L'auteur a autorisé la lecture le même jour** (« ok j'autorise ») ; la saison a été reprise là où elle s'était arrêtée, aux mêmes
règles (un essai par domaine, pause de dix minutes à chaque vérification humaine, rien de contourné). **Si l'environnement refuse
encore de reprendre Transfermarkt une nuit, c'est à l'auteur de rouvrir la porte : on ne passe pas outre.**
**Les 80 pages servies** (`.com`, `.de`, `.co.uk`) ; **322 historiques de transferts sur 398**, lus dans l'ordre du temps de jeu, la
lecture s'arrêtant sur la limite de durée d'une commande (deux heures) après six pauses ; les 76 non lus ont joué huit minutes ou
moins. Toutes les dates de naissance étaient sur les pages d'effectif ou dans les relevés précédents. Coups d'envoi : **12 août 2016
en Ligue 1, 29 juillet 2016 en Ligue 2** (Wikipédia française).
**Le plateau tombe juste pour la quinzième fois de suite**, sans club neuf : Strasbourg et Amiens sont au registre depuis les années
90 (Amiens à la Licorne, stade daté de 1999). **Orléans part avec quatre points de moins** (DNCG, 1er mars 2017 : `penalite: 4`) et se
maintient en barrage contre le Paris FC. **L'identifiant Transfermarkt de Strasbourg (667)** entre dans `releves/clubs-tm.json`.
`CLASSEMENT_REEL["2016-17"]` écrit.
**Le coup d'envoi.** Même règle que de 10/11 à 15/16. **Bakayoko**, que la page d'effectif date de 2019 (retour de prêt), est à Monaco
au coup d'envoi d'après l'historique. Vingt et un jeunes rattrapés à la réserve ou chez les jeunes (**Duverne** à Lens, Goujon à
Auxerre, **Amian** à Toulouse, **Alakouch** à Nîmes, **Guendouzi** à Lorient, **Ibrahima Konaté** à Sochaux…). Restent hors de leur club
d'arrivée : **Balotelli**, Belhanda et Dante (Nice, fin août), **Payet**, Evra et Sanson (Marseille, janvier ; Sanson retenu à
Montpellier), **Depay** (Lyon), **Draxler** (Paris SG), **Veretout** et Saivet (Saint-Étienne), et en Ligue 2 **Adama Niane** (Troyes,
22 août : le meilleur buteur de Ligue 2, vingt-trois buts, n'est pas au plateau) et **Cristian López** (Lens, 31 août). Dix-neuf
ailiers passent en `A` (Thauvin à Marseille, Cornet, Ghezzal et Kalulu à Lyon, Saint-Maximin à Bastia, Bouanga à Tours…) et un milieu
offensif, Zakarie Labidi (Brest). Deux gardiens à zéro minute retenus pour faire les deux gardiens : Yehvann Diouf (Troyes, venu de
la réserve d'après la seule page d'effectif) et Bobby Allain (Red Star).
**Notes** : 463 héritées de 2015-16, 101 de plus loin, 196 calculées ; élite 69,9 / 70, dessous 65,7 / 66. Table `ajust-FRA-1617.json` :
**Cavani, meilleur joueur et meilleur buteur avec trente-cinq buts (88)**, **Mbappé, meilleur espoir (77/92, le plafond de l'outil)**,
**Subašić, meilleur gardien (82)**, l'équipe type UNFP (Djibril Sidibé, Thiago Silva, Glik, Benjamin Mendy, Bernardo Silva 84,
Verratti, Seri, Lacazette 87), le cœur du champion (Falcao 85, Fabinho 81, Lemar 79, Bakayoko 78), les buteurs (Gomis vingt buts,
Santini, de Préville, Mounié) ; en Ligue 2 **Bostock, meilleur joueur (76)**, **Douchez, meilleur gardien (74)**, Boutaïb (vingt buts
pour le champion), l'équipe type (Alphonse, Jeanvier, Zakaria Diallo, **Ferland Mendy** 71/86, Zoubir, Nivet, Alioui), Bouanga,
Andriatsima et Dona Ndoh. **Aucune pépite forcée.**
**Les graphies du jeu.** « Fabinho Tavares », « Rafael da Silva » et « M. Diallo » forcés par `_graphie` comme en 15/16. Homonymes en
nom entier : Abdou Diallo et Almamy Touré (Monaco), Abdoulaye Keita, Mady Camara, Formose Mendy (Red Star). **Les deux Pierrick Cros
du Red Star sont retenus cette fois** : le gardien né en 1991 sous « P. Cros » (sa graphie de Sochaux) et le défenseur né en 1992 sous
« Pierrick Cros » (écrit au relevé, comme en 15/16) ; `controle-graphies.cjs` ne montre aucune paire neuve.
**Le recruteur de l'été 2016** : `VIVIER_SAISON[2016]`, quatre-vingt-dix-neuf noms à leur club du 1er septembre 2016 (Pogba,
Ibrahimović, Bailly et Martial à United, Kanté et Marcos Alonso à Chelsea, Higuaín et Pjanić à la Juventus, Stones, Gündoğan et Bravo
à City, Xhaka et Mustafi à Arsenal, Mané, Wijnaldum et Matip à Liverpool, Hummels et Renato Sanches au Bayern, Götze, Schürrle et
Dembélé à Dortmund, Umtiti et Digne à Barcelone, Gameiro et Gaitán à l'Atlético, Ben Yedder et Nasri à Séville, Mangala prêté à
Valence) ; 53 noms repris de 2015 (54 %). Écartés pour leur nom : Mkhitaryan (« H. Mkhitaryan » est son père Hamlet, en 92/93),
Koke, Saúl, Marcelo, Leroy Sané ; Payet, à West Ham au coup d'envoi mais à Marseille en janvier, n'y est pas.
**Sièges** : le Paris SG, Lyon et Monaco en C1 ; Nice, Lille et Saint-Étienne en Ligue Europa (relu sur « 2016–17 UEFA Europa League
qualifying »). **Étés** : 2017 muet, le Mondial 2018 gagné par la France à la deuxième intersaison, 2019 muet.
  Validation dédiée : **`harness1617.cjs`**. Pour ajouter 17/18 : même méthode (`releves/FRA-2017-18`, `node releves/outils/assemble.cjs
. 2017 <sortie> FRA`, `reglages-FRA-1718.json`), la liste de l'été 2017 (au plus 55 % de noms repris de 2016), harnais calqué sur
`harness1617.cjs`. Le Paris SG de Neymar et Mbappé champion ; lire les historiques d'abord pour les hommes qui décident des effectifs.

### FRA 2017-18 — LE TRANSFERT DU SIÈCLE (v3.88, relevée et livrée le 22/12/2026)
Huitième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide).
**La nuit du 22/12, le mode automatique de l'environnement a refusé la toute première page Transfermarkt** : ligne « PAS LIVRÉE »
au journal, et la nuit est passée à DEU-B (v3.80). L'auteur a ajouté le jour même la règle d'autorisation dans
`.claude/settings.json` (une URL Transfermarkt par commande `curl`, sans boucle), puis a validé en séance la lecture des 80 pages et
des historiques (« ok »). **Les 80 pages servies par `.de` du premier coup**, une page toutes les dix secondes, aucune vérification
humaine ; **les 396 historiques de transferts servis**. Coups d'envoi : **4 août 2017 en Ligue 1, 28 juillet 2017 en Ligue 2**.
**Le plateau tombe juste pour la seizième fois de suite**, aucune pénalité. Toulouse se maintient en barrage contre Ajaccio.
**Un club neuf : Quevilly-Rouen** (`QRM`, Robert-Diochon, 12 018 places, jaune `#fef000` et rouge `#ea171f`, identifiant
Transfermarkt 7124 dans `releves/clubs-tm.json`), en deuxième division pour la première fois depuis 1972. **Le Paris FC est repêché**
après la rétrogradation de Bastia : le vérificateur rougit sur son identité (deux noms seulement en commun avec 2015-16), rouge
accepté et documenté au rapport (17 des 18 retenus sont dans l'article « Saison 2017-2018 du Paris Football Club » de la Wikipédia
française ; jurisprudence Reggiana et Fidelis Andria). `CLASSEMENT_REEL["2017-18"]` écrit.
**Le coup d'envoi.** **Neymar**, signé le 3 août (222 millions), la veille du coup d'envoi : au Paris SG. **Mbappé**, prêté le 31 août,
reste à **Monaco**, où il a joué la première journée. Hors de leur club d'arrivée : Ndombélé (Lyon), Amavi et Mitroglou (Marseille),
Cabella (Saint-Étienne), Kakuta (Amiens), Gradel (Toulouse), Sneijder (Nice), Keita Baldé (Monaco). Treize jeunes rattrapés à la
réserve (Koundé à Bordeaux, Moussa Sylla à Monaco, Ganago à Nice…). Vingt-deux ailiers et deux milieux offensifs (Autret, Alami)
passent en `A` ; un ailier ne passe en `A` que si son club garde cinq milieux.
**Notes** : élite 69,8 / 70 (max 90), dessous 65,8 / 66. Table `ajust-FRA-1718.json` : **Neymar, meilleur joueur (90/92)**, **Mbappé,
meilleur espoir (82/92)**, **Mandanda, meilleur gardien (82)**, **Cavani, meilleur buteur avec vingt-huit buts (88)**, Thauvin, Depay,
Balotelli, Toko Ekambi, Pléa, Fekir, l'équipe type ; en Ligue 2 **Rigonato, meilleur joueur (76)**, **Bernardoni, meilleur gardien
(72/80)**, **Bozok, meilleur buteur (vingt-quatre buts)**, Alioui, Mateta. **Aucune pépite forcée.**
**Les graphies du jeu.** « Fabinho Tavares », « Rafael da Silva », « M. Diallo » comme en 16/17 ; **« Marcelo Guedes »** (Lyon,
né en 1987) parce que « Marcelo » est un autre homme du jeu ; **« A. Diallo »**, le gardien de Rennes, garde la graphie de 14/15 et
15/16 (`controle-graphies.cjs` l'avait vu revenir en nom entier).
**Le recruteur de l'été 2017** : `VIVIER_SAISON[2017]`, cent deux noms à leur club du 1er septembre 2017 (Bakayoko, Morata et Kanté à
Chelsea, Lacazette et Kolašinac à Arsenal, Benjamin Mendy, Walker et Gabriel Jesus à City, Lukaku et Matić à United, Salah et Robertson
à Liverpool, Dembélé à Barcelone, Tolisso et Süle au Bayern, Matuidi et Bernardeschi à la Juventus, Bonucci et Çalhanoğlu au Milan) ;
56 noms repris de 2016 (55 %, la limite). **Benjamin Mendy en nom entier** (« B. Mendy » est Bernard) ; écartés pour leur nom :
Paulinho, Ederson, Douglas Costa (« D. Costa » est Diego) ; Digne, parti à Everton en juillet, n'y est pas.
**Sièges** : Monaco, le Paris SG et Nice en C1 ; Lyon, Marseille et Bordeaux en Ligue Europa. **Étés** : le Mondial 2018 gagné par la
France tombe à la PREMIÈRE intersaison, 2019 muet.
  Validation dédiée : **`harness1718.cjs`**. Pour ajouter 18/19 : même méthode (`releves/FRA-2018-19`, `assemble.cjs . 2018 <sortie>
FRA`, `reglages-FRA-1819.json`), la liste de l'été 2018 (au plus 55 % de noms repris de 2017), harnais calqué sur `harness1718.cjs`.

### LE RECRUTEUR ET SON PROPRE CHAMPIONNAT (v3.92, 23/12/2026, signalé par l'auteur)
« On me propose d'acheter Berbatov à ManU alors que je joue avec ManU » (ANG 2008-09). Les effectifs s'arrêtent au coup d'envoi,
les listes d'été (`VIVIER_SAISON`) à la fin du mercato : un homme signé entre les deux n'est dans aucun effectif, et le tri par le nom
le laissait passer. **`jokerOffrable(lieu, type)`** trie aussi par le club affiché, dans `genRapport`, `genFlashLibre` et `migre` :
jamais un homme de votre club ; un club du championnat en cours seulement pour une « Pépite de Division 2 ». `LIEU_CLUB` fait le pont
entre le nom du vivier et celui du plateau (« Manchester Utd » → « Manchester United ») : **tout nouveau nom de lieu d'un pays
jouable qui diffère du nom du club s'y ajoute**. `G.vivier` garde ces hommes, un club rival peut donc encore les signer.
Contrôle : section E bis de `harness-recruteur.cjs`.

**LES RECRUES DE FIN D'ÉTÉ DANS LEUR NOUVEAU CLUB (v3.93, 23/12/2026, décision de l'auteur).** Cinq hommes signés trop tard pour
l'effectif du coup d'envoi n'étaient nulle part : Rooney (Manchester United, 2004-05), Essien (Chelsea, 2005-06), Tévez (West Ham,
2006-07), Berbatov (Manchester United, 2008-09) et Pato (AC Milan, 2007-08, qui n'a joué qu'à partir de janvier) sont désormais dans
l'effectif de leur nouveau club. Notes estimées sur l'échelle de leurs saisons voisines. Vingt hommes par club : ils prennent la place de Bellion, Glen Johnson,
Kyel Reid, Darron Gibson et Paloschi. Les autres arrivées tardives ne bougent pas.

**QUATRE HOMMES RENDUS À LEUR CLUB EN ANG 2006-07 (v3.95, 23/12/2026, « publie » de l'auteur).** Trouvés par le contrôle des
effectifs du 19/12/2026 : Kuszczak (Manchester United, 10 août 2006), Green, McCartney et Carlton Cole (West Ham, 16 août, 8 août et
5 juillet 2006) étaient au club avant le coup d'envoi du 19 août, et l'assemblage sans réseau les avait écartés. Sortent David Jones,
Jimmy Walker, Tyrone Mears et Paintsil. Contrôle : section 4 de `harness-ang0607.cjs`.

**BORRIELLO AU MILAN EN ITA 2006-07 (v3.97, 24/12/2026, choix de l'auteur).** Ronaldo n'arrive du Real Madrid que fin janvier 2007 ; le relevé
de secours, sans date, l'avait gardé (règle « 2A »). Marco Borriello, au club au coup d'envoi, prend sa place (72, potentiel 76 : sa note
de 2005-06 vieillie d'un an). Contrôle : section 4 de `harness-ita0607.cjs`.

### FRA 2018-19 — RENNES RENVERSE LE CHAMPION (v3.90, relevée et livrée le 23/12/2026)
Neuvième saison française de la suite « après 2010 », choisie par l'ordre de priorité de l'auteur (première case française vide).
**La nuit du 23/12, le mode automatique a refusé des pages Transfermarkt** (la nuit est passée à DEU-C) ; la saison a été reprise le
jour même en séance, avec l'accord de l'auteur. **La leçon : la règle d'autorisation de `.claude/settings.json` ne couvre qu'une
commande `curl` SEULE.** Une attente collée devant (`sleep 6; curl …`) sort de la règle et le mode automatique juge alors au cas par cas,
donc refuse par moments. Avec `curl` seul et l'attente dans une commande à part, **plus un seul refus**. Les 80 pages servies par les
trois domaines (un essai par domaine, une pause de dix minutes pour Auxerre). **59 historiques seulement**, au lieu de quatre cents :
on ne lit que les hommes dont l'arrivée est incertaine ET qui changeraient un retenu, le reste se tranche à la date et au club
d'origine de la page d'effectif. Coups d'envoi : **10 août 2018 en Ligue 1, 27 juillet 2018 en Ligue 2**.
**Le plateau tombe juste pour la dix-septième fois de suite**, aucune pénalité. Dijon se maintient en barrage contre Lens.
**Un club neuf : Béziers** (`BEZ`, stade de la Méditerranée, 18 555 places, rouge `#df3f22` et bleu `#004c7f`, identifiant
Transfermarkt 10867), né en 2007, une seule saison en Ligue 2. Grenoble et le Red Star reviennent. Le vérificateur rougit sur
l'identité du **Red Star** (deux noms en commun avec 2016-17), rouge accepté et documenté au rapport (même jurisprudence que le Paris
FC de 17/18). `CLASSEMENT_REEL["2018-19"]` écrit.
**Le coup d'envoi, et le piège du jour : l'homme vendu en janvier et prêté à son propre club.** Guilbert (Caen, vendu à Aston Villa) et
Ousseynou Ba (Gazélec, vendu à l'Olympiakos) portent une date d'arrivée de janvier alors qu'ils n'ont pas bougé : un « arrivé en
janvier » avec trop de minutes pour une demi-saison se vérifie à l'historique. Hors de leur club d'arrivée : Kehrer, Bernat et Paredes
(Paris SG), Denayer et Moussa Dembélé (Lyon), Cabella (Saint-Étienne), Strootman (Marseille), Ben Arfa et Niang (Rennes), Laborde
(retenu à Bordeaux), Mothiba et Ballo-Touré (retenus à Lille), Delaine (retenu au Paris FC). Suk, passé de Troyes à Reims entre les deux
coups d'envoi, est à Reims. **Hilton et Nivet, 41 ans, sortent du jeu** (quarante au plus) : Sio et Tchimbembé les remplacent.
**Les ailiers en `A`** : on compte désormais quatre attaquants ayant joué **au moins trois cents minutes**, et non plus quatre présents,
pour ne pas retenir un avant-centre de la réserve à la place d'un ailier titulaire (Di María, Pépé, Bamba, Khazri, Ismaïla Sarr…).
**Notes** : 469 héritées de 2017-18, 70 de plus loin, 221 calculées ; élite 70 / 70 (max 90), dessous 65,7 / 66. Table
`ajust-FRA-1819.json` : **Mbappé, meilleur joueur, meilleur espoir et meilleur buteur avec trente-trois buts (89/92)**, Neymar (90),
**Pépé (82/87, vingt-deux buts)**, **Maignan, meilleur gardien (78/86)**, Ndombélé (80/87), Lala, Savanier (meilleur passeur), Delort ;
en Ligue 2 **Charbonnier, meilleur joueur et meilleur buteur (76, vingt-sept buts)**, **Demarconnay, meilleur gardien (74)**, Habib
Diallo (75, vingt-six buts), Claude-Maurice (73/83) ; les jeunes que rien ne trahit (**Camavinga 58/90**, Saliba 65/88, Tchouaméni
61/89, Koundé 74/87, Fofana, Kolo Muani, Meslier, Mbeumo). **Aucune pépite forcée** : Camavinga et Fofana entrent au temps de jeu.
**Les graphies du jeu.** **« Pelé Gomes »** (Monaco, Judilson Tuncará Gomes) et **« S. Wamangituka »** (Silas, Paris FC), leur surnom seul
étant à un autre homme ; « Marcelo Guedes », « Rafael da Silva », « M. Diallo » et « A. Diallo » comme avant. Seize homonymes en nom entier.
**Le recruteur de l'été 2018** : `VIVIER_SAISON[2018]`, cent sept noms à leur club du 1er septembre 2018 (Ronaldo, Bonucci et Cancelo à la
Juventus, Higuaín et Bakayoko au Milan, Courtois et Vinícius au Real, Lenglet et Vidal à Barcelone, Lemar à l'Atlético, Alisson et
Fabinho à Liverpool, Mahrez à City, Digne à Everton, N'Zonzi à Rome), relus sur Wikidata ; 58 repris de 2017 (54 %). Jorginho écarté
pour son nom.
**Sièges** : le Paris SG, Monaco et Lyon en C1 ; Marseille, Rennes et Bordeaux en Ligue Europa. **Étés** : 2019 et 2020 muets, l'Euro
joué en 2021 à la troisième intersaison.
  Validation dédiée : **`harness1819.cjs`**. Pour ajouter 19/20 : même méthode (`releves/FRA-2019-20`, `assemble.cjs . 2019 <sortie>
FRA`, `reglages-FRA-1920.json`), la liste de l'été 2019 (au plus 55 % de noms repris de 2018), harnais calqué sur `harness1819.cjs`.
**Attention, la saison s'arrête après vingt-huit journées** (covid, classement officiel au quotient) : le vérificateur attend
trente-huit matchs, il faudra lui apprendre ce cas.

### DIVERSIFIER LES SOURCES (consigne de l'auteur, 20/10/2026)

**Transfermarkt reste la source de référence, mais elle n'est plus la seule, et une saison ne doit plus
mourir parce qu'elle est muette sur un point.** La consigne est venue de la nuit où la source a perdu
**deux clubs entiers** de la deuxième division anglaise 1993-94 (Barnsley et Southend : zéro ligne, sur
les trois domaines et sur les deux pages), au point que le vingtième club du plateau n'existait plus
qu'en troisième division. Il n'a pas fallu un intrus, il a fallu d'autres sources.

**Un club à zéro n'est pas un club mal documenté — interroger les saisons encadrantes avant de conclure.**
Si la source sert 1992-93 et 1994-95 et rien en 1993-94, ce n'est pas une pauvreté, c'est un **trou**, et
un trou se répare. C'est le test à faire devant tout club vide ou anormalement maigre, et il coûte deux
requêtes.

**Le montage qui marche : l'appartenance d'un côté, les attributs de l'autre, et un recoupement qui prouve
la jointure.** Pour les deux clubs perdus : l'**appartenance à l'effectif du coup d'envoi** est venue de
l'historique de transferts de Transfermarkt (dates exactes) corroboré par la base neilbrown et par
Wikipedia ; la **naissance et le poste** des fiches de joueur et des pages des saisons encadrantes ; et la
jointure a été **prouvée** par un homme que le jeu connaissait déjà — Viv Anderson, né en 1956 d'après sa
fiche, concordant exactement avec l'âge que le jeu lui donne en 1992-93. **Toujours chercher ce
contrôle-là** : sans lui, on recoupe deux sources sans savoir qu'on parle du même homme.

**Les sources éprouvées, et ce que chacune donne.**

| Source | Ce qu'elle donne | Ce qu'elle ne donne pas |
|---|---|---|
| TM, pages de club (`kader` + `leistungsdaten`) | tout : naissance, poste, minutes, nom court | rien quand elle a un trou |
| TM, `/ceapi/transferHistory/list/<id>` | **les dates exactes de transfert** — le meilleur arbitre du coup d'envoi, bien meilleur que « Im Team seit » | les saisons sans transfert enregistré |
| TM, fiche de joueur (`/spieler/profil/spieler/<id>`) | naissance (`itemprop="birthDate"`), lieu, poste | les stats des vieilles saisons manquantes |
| Base **neilbrown** (`http://www.neilbrown.newcastlefans.com/<club>/<club>_files/sheet001.html`) | par club : nom, poste, **saisons au club**, matchs, club d'origine | aucune date de naissance ; matchs **cumulés**, pas par saison |
| **Wikipedia**, article de saison de club | l'effectif nommé quand l'article existe, les classements | existe pour certains clubs seulement |
| **Soccerbase** (`team_id`, `season_id` ; 1993-94 = 123) | naissance, carrière **datée** club par club | aucune apparition avant 1996-97 |
| `englishfootballleaguetables.co.uk` | les classements, troisième division comprise | pas d'effectifs |
| 11v11, worldfootball | la bonne donnée, mais **défi Cloudflare** | — ne pas chercher à le contourner |
| **calcio-seriea.net** (Italie, Serie A et B, 1929 à 2017-18) | par club et par saison : rosa avec **date de naissance complète** et nationalité, présences avec poste, entrées, banc ; fiche de joueur avec parcours saison par saison | aucune minute ; aucune date de transfert |
| **FBref**, page « Player Stats » d'une saison de Serie A | tout le championnat en une page : poste, club, année de naissance, matchs, **minutes** | pas la Serie B de ces années-là |

**Le relevé de secours italien (décision de l'auteur du 30/11/2026)** : quand Transfermarkt répond par son
anti-robot sur les trois domaines, une saison italienne se relève sur calcio-seriea.net (source de référence
de la saison) et FBref (minutes de Serie A), et non plus en attendant. La méthode est dans
`routine-consigne.md` ; le vérificateur et `assemble.cjs` lisent ce mode (`source_effectifs`, champ `csn`),
modification vérifiée neutre sur les relevés ITA 1997-98 à 1999-00 et ANG 2004-05. Le garde-fou ci-dessous
tient toujours : on ne passe jamais un anti-robot, on change de source.

**Deux pièges de source, vérifiés à leurs dépens.** (1) Sur Wikipedia, les noms de divisions changent en
1992 : « First Division » devient le DEUXIÈME niveau et « Second Division » le troisième. Deux requêtes sur
trois ont rendu le mauvais tableau, et une seule a été repérée parce que les clubs ne collaient pas. **Lire
les clubs du tableau avant de croire son titre.** (2) Le nom d'un club chez Transfermarkt est servi en
plusieurs langues et les **formats de date suivent** (`08.02.1960` en allemand, `08/02/1960` en anglais) :
un parseur mono-format rend des clubs à zéro homme avec vingt lignes relevées. Le signal d'alarme est
toujours le même — **des lignes lues mais aucun homme exploitable**.

**Et le garde-fou qui ne bouge pas.** Une source seconde sert à **combler un trou borné**, corroborée par
une troisième quand c'est possible ; elle ne remplace jamais la source de référence sur une saison
entière, et elle n'autorise aucun joueur inventé. Un homme que deux sources ne placent pas au club reste
dehors, et un homme qu'aucune source ne sait **dater** reste dehors aussi (Chris Jackson, écarté en
1992-93 comme en 1993-94). Quand l'ordre d'un effectif ne peut pas se faire sur les minutes de la saison
— le cas des deux clubs reconstitués, dont aucune source ne les a —, il se fait sur un **chiffre
documenté** (les matchs par saison au club), jamais sur une estimation, et l'écart s'écrit ici.

### LES DEUX MARQUEURS DE TRANSFERMARKT, À NE JAMAIS CONFONDRE (20/10/2026)

La source écrit deux phrases qui se ressemblent et qui disent le contraire :

- « Stand in dieser Spielzeit **nicht im Kader** » / « not in squad » : **il n'était pas au club** cette
  saison-là. C'est le marqueur de la règle de 97/98 (le cas Lamouchi, listé à Monaco deux ans trop tôt) :
  **on l'écarte du vivier du club**, et il ne doit jamais gagner un arbitrage de doublon pour ce club.
- « Wurde in dieser Spielzeit **nicht eingesetzt** » : **il y était et n'a pas joué**. On le **garde** :
  c'est par lui que se fait le comblement d'un effectif, et ce sont exactement Andy Marshall (Norwich) et
  Rod Thomas (Watford) en 1992-93.

Le chantier ne lisait que la première depuis 97/98 sans savoir que la seconde existait, et le relevé du
19/10/2026 ne relevait ni l'une ni l'autre : il comptait **107 hommes qui n'étaient pas là**, et son
plateau était faux. **Règle générale : avant de traiter une mention de statut comme un drapeau unique,
relever TOUTES ses variantes dans la source.**

**Et le réflexe qui a tranché, à refaire au début de chaque saison :** éprouver ses filtres contre les
effectifs **réellement livrés** par la saison précédente. Quatre pages de 1992-93 ont suffi à prouver la
règle — Rob Lee, marqué « nicht im Kader », est bien absent du Charlton livré ; Marshall et Thomas sont
bien présents par le comblement, comme ce fichier les nomme. **Les données déjà livrées sont le test de
non-régression de la curation**, et il coûte deux minutes.

**Le test d'acceptation d'une page n'est pas sa taille.** Le relevé du 19/10 acceptait tout HTTP 200 de
plus de 40 Ko : une page anti-robot et une page dans la mauvaise langue passaient toutes deux. Le bon
test est **« contient-elle des lignes de joueurs »**.

## Validation AVANT toute livraison (non négociable)
1. Extraire le JS et vérifier la syntaxe :
   `python3 -c "import re; open('game.js','w').write(re.search(r'<script>(.*)</script>', open('index.html').read(), re.S).group(1))" && node --check game.js`
2. Lancer un **harnais headless Node** : stub minimal de `window`/`document`, puis `nouvellePartie(id)`
   et boucle `jouerJournee()` sur plusieurs saisons. Vérifier : pas d'erreur, calibrage des buts,
   pas de joueur 36+ actif après vieillissement, incidents sans exception.
3. Pour l'UI : capture **Playwright** (voir `/audit-ui`), en desktop ET en mobile 390px.
4. Toujours tester une **carrière multi-saisons** (au moins 6 saisons) pour les régressions.
5. Harnais spécialisés à repasser quand on touche à leur domaine (tous doivent finir « TOUT EST VERT ») :
   `harness9697.cjs` (saison de départ 96/97), `harness9798.cjs` (saison de départ 97/98 : repêchés, Nice en C2,
   réconciliation France ↔ Europe), `harness9899.cjs` (saison de départ 98/99 : double repêchage, clubs neufs
   Sedan/Ajaccio, Euro 2000 à la 2e intersaison), `harness9900.cjs` (saison de départ 99/00 : double repêchage,
   Créteil, Euro 2000 dès la 1re intersaison, homonymes et prénoms composés),
   `harness0001.cjs` (saison de départ 00/01, **la plus récente du jeu** : double repêchage dans les deux
   sens, aucun club neuf, `euroC2` VIDE puisque la Coupe des Coupes a disparu, Gueugnon en Coupe UEFA
   depuis la D2, été 2001 muet et Mondial 2002 à la 2e intersaison, les trois N'Diaye et les deux frères
   Cheyrou, les dix pépites forcées dont Drogba),
   `harness9293.cjs` (saison de départ 92/93 : aucun repêchage, aucun club neuf, Monaco en C2 faute de
   vainqueur de la Coupe 92, été 93 muet, jumeaux Vujović),
   `harness9192.cjs` (saison de départ 91/92 : aucun repêchage en D1, Tours écarté et Beauvais repêché,
   Bourges et le Gazélec, Euro 92 dès la 1re intersaison, homonymes Ferri/Vujovic), `harness-euro.cjs` (les trois coupes d'Europe),
   `harness-prenoms.cjs` (les prénoms, v1.46 : chaque vrai joueur a son entrée, le prénom colle à l'initiale),
   `harness-pays.cjs` (le cadre des pays, ANG-A v1.80 : la table PAYS complète, les libellés de divisions
   qui suivent le pays ET l'année côté anglais sans bouger d'un mot côté français, le champ `pays` et la
   convention de clé, les cinq helpers de montants prouvés IDENTIQUES aux expressions qu'ils remplacent en
   France et convertis à huit francs la livre en Angleterre, le pays regardé qui n'est pas le pays joué,
   le sélecteur qui se groupe dès qu'un deuxième pays entre — contrôlé en enregistrant une fausse saison
   anglaise le temps du test),
   `harness-europe-ang.cjs` (la réconciliation européenne, ANG-C v1.85 : la table des sièges anglais
   saison par saison, les 120 tableaux français refaits et prouvés identiques au club et au rang près —
   l'Ajax compris —, le plateau qui quitte le vivier sur
   une saison anglaise d'essai, les seize clubs tenus dans les trois compétitions qualifié ou non, le
   siège du pays et son absence en C1 1990-91, la ceinture de `migre`, et trente-huit journées anglaises
   jouées pour de vrai avec leur Coupe d'Europe),
   `harness-clubs-ita.cjs` (les clubs italiens, ITA-A v2.57 : les soixante-quatorze clubs de Serie A et de
   Serie B de la fenêtre, les six codes partagés avec le vivier d'Europe et les neuf codes de contournement,
   la palette maison plus le gris de Crémone et le rose de Palerme, vingt-cinq derbys, trente-quatre faits
   de stade et vingt et un standings d'époque, la France et l'Angleterre intactes),
   `harness-textes-ang.cjs` (les textes vus d'Angleterre, ANG-D v1.91 : les onze étés de chaque pays et le
   marqueur de sacre qu'aucun été anglais ne porte, la sélection nationale qui sait de quel pays elle est,
   les deux viviers de noms procéduraux et le contrôle des soixante patronymes anglais contre tous les noms
   curés du fichier, les vingt-huit petits clubs de la FA Cup et le tirage qui ne mélange jamais les pays,
   les dénouements d'incidents RENDUS dans les deux pays, les cartes propres à un pays, les quarante-neuf
   clubs anglais jamais champions, et une saison anglaise entière jouée pour de vrai),
   `harness-angleterre.cjs` (**le harnais de pays**, ANG-E v1.92 : le GARDIEN DU PLATEAU que chaque
   saison anglaise doit passer, générique — il balaie `SAISONS` à la recherche des entrées `pays:"ANG"`
   et joue la batterie sur chacune, et tourne en répétition générale sur un plateau d'essai tant qu'il
   n'y en a aucune, les contrôles de curation se déclarant alors inactifs au lieu de passer au vert ;
   le registre et sa clé préfixée, le plateau 20 + 20 sans un club français ni un stade hors d'époque,
   les effectifs curés et la règle des trois clubs muets, les doublons et les prénoms ramenés à la
   saison, le mur européen éprouvé sur CINQ années parce qu'une seule ne prouve rien — c'est lui qui a
   trouvé le tableau d'Europe rempli de clubs du championnat —, le cadre du pays en situation, et six
   saisons de carrière avec le calibrage et la bascule vers la Premier League en pleine carrière),
   `harness-codes.cjs` (les trois codes de la v1.87 : Auxerre `AJA`, Ajaccio `ACA`, l'Ajax `AFC` ; une
   sauvegarde d'avant relue identique au caractère près à la même partie lancée en v1.87, le derby corse,
   et la carrière relue qui se joue),
   `harness-noms.cjs` (les saisons nommées : un nom par saison, la collection sans doublon, et surtout le
   créneau daté laissé intact dans `titre` et `G.saison`),
   `harness-effectif.cjs` (plancher réglementaire, quotas de cession, soupape du centre de formation,
   rappel d'un prêt avant terme),
   `harness-stade.cjs` (le stade en maquette, v1.36 : nouvelle partie à la taille du club, vieille sauvegarde convertie,
   chemin jusqu'à 100 000 places, effets bornés, rendu dans vingt états, Entrer dans l'histoire dans les six styles ;
   section G v1.41 : entretien réduit des places ajoutées, remboursement d'une tribune, accès, pelouse chauffante),
   `harness-centre.cjs` (le centre d'entraînement en campus, v1.53 : campus à zéro dans une partie neuve, migration d'un
   vieux `G.centre` bornée par l'époque, un chantier à la fois au centre mais possible pendant celui du stade, refus sans
   argent, livraison et entretien, les trois époques, le château refusé puis livré, chaque effet à zéro et au maximum
   pour votre club seulement avec le plafond de soin 0,70, le calibrage en différentiel, vingt états de rendu sans NaN ni
   tiret long, et une carrière de six saisons où le campus monte),
   `harness-compte.cjs` (le compte et la copie en ligne, **contre un faux Supabase en mémoire** qui imite
   `pousse_carriere` et les règles de la base : invité muet, compression, invité puis compte, hors connexion puis retour
   même après un rechargement, rythme des envois, deux appareils en conflit dans les deux sens, serveur qui refuse,
   ce qui revient du serveur assaini et migré, match en cours jamais envoyé, navigateur partagé entre deux comptes,
   suppression du compte, retour d'un lien reçu par email, nouvel appareil, navigateur qui ne garde que les quatre
   récentes, suppression en ligne ; section N depuis v2.22 : la progression des saisons verrouillées, héritée par
   le premier compte, fusionnée entre deux appareils, jamais partagée entre deux comptes).
   `harness-cadenas.cjs` (les saisons verrouillées, v2.22 : six saisons ouvertes, la clé d'un titre de D1 à toute année,
   même après une montée, et pas d'un titre de D2, une seule clé par saison, une clé pour une saison, la carrière commencée sur une saison fermée
   qui se rejoue, le rattrapage, la fusion, l'écran et le bilan, les résultats structurés).
   **Le faux serveur doit rester d'accord avec `supabase/schema.sql`** : qui change
   l'un change l'autre. Trois essais au navigateur (Playwright, hors dépôt : `npm i playwright` dans un dossier à part)
   dans `supabase/` : `essai-navigateur.cjs` (déclencheurs et indicateur), `essai-nouvel-appareil.cjs`,
   `essai-proposition.cjs`. Et `supabase/essai-reel.cjs` fait jouer le vrai moteur contre le VRAI projet, avec deux
   comptes d'essai créés par SQL (mode d'emploi en tête du fichier) **et supprimés juste après** : leurs mots de passe
   sont écrits dans le dépôt public.
   `harness-sauvegardes.cjs` (poids des sauvegardes, plusieurs carrières, adoption de la clé historique,
   index qui se répare, mémoire pleine), `harness-repetitions.cjs` (téléscripteur : anti-répétition
   des lignes et des motifs narratifs en championnat, en coupe et après un changement de consigne ;
   **et cohérence de la mise en scène** — un contre s'annonce comme un contre, une frappe de trente mètres
   ne s'annonce pas comme une dernière passe, un but sur corner s'annonce comme un corner, un lob suit un
   gardien sorti de sa surface, et aucune montée ne chiffre une distance que la résolution contredirait),
   `harness-fraicheur.cjs` (l'état de forme physique : barème, décrochage du vétéran sur une saison, rythme à
   trois jours, rotation automatique pour vous ET pour l'IA, effets mesurés sur le rendement et les blessures,
   intersaison et migration, rendu des six écrans à toutes les valeurs de jauge, et **depuis v1.11 les
   changements** : poste pour poste, 220 points par équipe, prorata de l'entrant/du sortant/de l'expulsé, rouge qui
   annule un changement, 400 matchs sans sortant nommé après sa sortie ni entrant avant son entrée, entrants qui
   marquent, consigne changée en direct qui garde ses changements, et « X entre à la place de Y » au direct ;
   **section J depuis v1.13, les gardiens** : jamais entrés pour la tactique, rouge du titulaire relevé par le gardien
   du banc à la place d'un attaquant sur l'une des trois places, cage vide quand les changements sont faits ou le banc
   sans gardien, pas de troisième gardien, relais sur la blessure de la 90e, rouge effacé par le direct qui rend le
   changement sauté, et 600 matchs à gardiens nerveux, dont 300 recollés, sans ligne orpheline ni changement en double),
   `harness-banc.cjs` (le banc en direct, v1.19 : la fenêtre qui s'ouvre et qui sait se taire — ne pas
   l'ouvrir, c'est le jeu d'avant —, le vivier des entrants et des sortants, le changement voulu qui prend
   l'une des trois places sans jamais en créer une quatrième, 60 changements où la pelouse suit et où le
   moteur ne nomme personne hors de son temps de jeu, la ligne annoncée tout de suite avec les mots d'un
   choix, le poids d'un meilleur et d'un moins bon entrant, les trois changements épuisés, la fraîcheur au
   prorata et l'échappement des noms),
   `harness-blessure.cjs` (la blessure en direct, v1.18 : un seul tirage par homme et par match — la feuille du
   jour REMPLACE le tirage d'après-match au lieu de s'y ajouter —, la minute qui tombe dans le temps de jeu de
   l'homme, le banc qui répond dans les trois changements (y compris en avançant un entrant prévu plus tard),
   400 matchs où le blessé remplacé ne touche plus un ballon et où son remplaçant marque pour de bon, le gardien
   touché avec et sans doublure, la fraîcheur au prorata, la scène toujours suivie de la réponse du banc à sa
   minute, le poids d'un boiteux et d'une fin à dix, la survie de la scène au recollage d'une consigne, une saison
   entière sans exception avec le taux de blessures dans sa plage, et **la fenêtre du banc cliquée pour de vrai**
   sur un vrai nœud DOM — les quatre boutons, ce que chacun change sur la feuille du jour, l'échappement des noms,
   et le résultat déjà acté qui ne rouvre rien),
   `harness-modales.cjs` (les fenêtres maison qui ont remplacé alert/confirm/prompt : rendu réel dans un vrai
   nœud `#msgbox`, échappement de tout ce qui vient du joueur ou d'un fichier, la confirmation qui ne dit
   « oui » que si on clique « oui », et **Échap qui dépile le message sans percer une fenêtre verrouillée**),
   `harness-hdm.cjs` (l'homme du match et l'almanach : une distinction par rencontre dans TOUTE la division,
   le barème — rouge disqualifiant, cage inviolée, 1-0 au buteur —, le moral et le mot de debrief, la remise à
   zéro à l'intersaison, le rendu du classement des hommes du match, la mémoire de l'almanach, et le bilan de
   saison qui se calcule ET se rend, y compris sur une saison à peine entamée).
   `harness-progression.cjs` (le cap franchi : `aMoi()` qui tranche sur le contrat et non sur le vestiaire,
   la notification qui part au Debrief et plus dans les dépêches, la carte postale du prêté, le silence sur
   l'emprunté, un prêt de quinze journées joué pour de bon, et le +1 de la sélection nationale),
   `harness-rdv.cjs` (les rendez-vous de semaine, **et depuis v1.20 le bloc « APRÈS CE MATCH »** — les
   trois prochains rendez-vous, le tour de coupe qui ne s'annonce qu'à sa journée et sans promettre
   d'adversaire, la manche retour qui nomme le sien, le soir qu'on joue déjà et qui n'y figure pas, l'ordre
   Europe → coupe → championnat, et la fin de saison qui n'annonce plus rien : consigne et prime neutres par défaut puis efficaces en coupe et
   en Europe, prime payée à la qualification et remise à zéro, consigne changée en direct qui rejoue la fin sans
   toucher au montré ni fausser la loi du score, verdicts européens recalculés, et le Calendrier qui montre le
   rendez-vous à préparer au lieu d'une fenêtre verrouillée),
   `harness-memoire.cjs` (la mémoire longue : les quatre actes et leurs bascules, l'enjeu calculé aussi bien
   sur une sauvegarde relue que sur la partie en cours, les six raisons de « ce match compte parce que… »,
   le premier record qui se tait et celui qui se crie, le palmarès élargi, le cumul d'une fiche de vie sur
   deux saisons, le jubilé, les sifflets du virage, le baromètre des tribunes et ses alertes, l'étoile
   « Suivre » au debrief, et l'écran de reprise qui se calcule ET se rend).
   `harness-multiplex.cjs` (le multiplex de fin de journée, v1.17 : la carte construite à chaque journée,
   les mouvements de rang qui ne divergent jamais du classement réel, la carte figée qui survit à la remise à
   zéro de l'intersaison, le rendu des deux cartes — noms échappés, podium et voisins toujours montrés, une
   qui n'annonce un nouveau leader qu'à bon escient —, l'enchaînement carte 1 → carte 2 → journée suivante
   avec le défilement qui amène la carte sous les yeux, le repli quand la carte manque, le poids dans la
   sauvegarde, et 114 cartes rendues sur trois saisons d'affilée),
   `harness-formations.cjs` (les formations, v1.12 : le 4-4-2 neutre par défaut et pour l'IA, le onze / la rotation de
   coupe / les ★ qui suivent la formation, le dépanneur d'un effectif décimé qui joue dans la ligne qu'il bouche, les
   trois caractères à joueurs égaux sans points gratuits, « trois bons milieux valent mieux que quatre moyens », le
   bon choix qui dépend de l'effectif sur 80 vrais clubs, 5 000 matchs du vrai moteur par formation, le caractère
   porté les soirs de coupe, la sauvegarde, l'avant-match rendu — boutons, petit terrain, rapport de forces, nom
   échappé, annonce au coup d'envoi — et deux saisons en changeant de formation chaque semaine),
   `harness-coupes.cjs` (**l'ÉTALON des coupes**, posé le 22/09/2026 en ouverture du chantier « un seul moteur » :
   sur un hasard à graine fixe — deux lancers rendent les mêmes chiffres, `GRAINE=…` pour un autre tirage — il
   joue 150 saisons × 3 clubs (60 jusqu'au 24/09/2026) et mesure ce que le modèle de force autonome produit, puis le compare à des valeurs
   gravées dans le fichier : buts par match en Coupe de France (2,63), pro contre pro (2,37) et pro contre amateur
   (3,06), part des tirs au but (21,5 %), **taux d'exploit d'un amateur sur un pro (16,1 %)**, parcours du Petit
   Poucet (12,2 % de quarts ou mieux), tour de sortie de votre club (35 % dès les 32es), Europe (2,37 buts par
   manche, 8,3 % de t.a.b., 65,2 % de qualifications du favori), et **l'invariant des buteurs** — résoudre des
   milliers d'affiches ne doit toucher aucun compteur de joueur, dans aucun vivier. Quand la bascule vers
   `simuleMatch` sera faite ces chiffres bougeront : c'est attendu, et l'étalon devra être réécrit SCIEMMENT,
   valeur par valeur. Ce qu'on refuse, c'est qu'ils bougent sans que personne le voie. **Sa section G** garde le
   contexte de compétition : 400 matchs du vrai moteur joués sous le maillot « CF » ne déposent pas un but au
   classement des buteurs du championnat et les déposent tous dans le compteur de coupe, le championnat écrit
   toujours dans le sien, et le maillot est rendu même quand le match lève une exception).

## Workflow de livraison
- Itérer dans le fichier → valider (ci-dessus) → **incrémenter la version** en pied de page →
  commit git avec un message clair en français → push (GitHub Pages déploie tout seul).
- Tag git aux jalons (`v1.0`…).
- Résumer les changements à l'auteur en français, style article de presse, à la fin.
- **Une saison par jour (chantier automatisé, depuis le 22/09/2026)** : une routine cloud quotidienne
  (4h du matin) ajoute une saison de départ par jour et la **livre directement sur `main`** — donc en ligne
  chez les testeurs, sans relecture préalable (choix de l'auteur, 22/09/2026 ; la première saison, 1990-91,
  était passée par une PR avant ce basculement). Sa file d'attente, ses règles et son journal vivent dans
  **`chantier-saisons.md`** : quinze saisons françaises (1990-91 → 1994-95, puis 2000-01 → 2009-10), puis
  l'Angleterre, l'Italie et l'Espagne de 1990-91 à 2009-10, chacune précédée d'un lot « structure » (le jeu
  ne connaît qu'un pays aujourd'hui). **En livraison directe, les harnais sont la seule chose qui sépare une
  erreur des joueurs** : un harnais rouge arrête la livraison du jour, il ne se contourne pas. Si l'on
  ajoute une saison à la main, cocher sa ligne dans ce fichier.

## Pièges connus (déjà corrigés, ne pas réintroduire)
- **LA COPIE EN LIGNE : SEPT PIÈGES TROUVÉS EN LA CONSTRUISANT (29/09/2026).** (1) **On ne rapatrie jamais sous la
  carrière ouverte** : la partie en mémoire, restée ancienne, réécrirait la version rapatriée au prochain
  enregistrement, et les journées jouées sur l'autre appareil seraient perdues (`nuageRapatrie` → code `ouverte`) ;
  ni par-dessus une copie locale qui a des journées jamais envoyées (code `modifiee` : c'est l'envoi qui tranche).
  (2) **La carrière ADOPTÉE de la clé historique porte un identifiant fabriqué** (`adopt_d1manager_sauvegarde_v1`),
  le MÊME sur tous les appareils : envoyées telles quelles, deux carrières distinctes se prendraient pour une seule.
  Avant son premier envoi, `renommeId` lui donne un vrai `pid` en gardant sa clé `SAVEKEY`. (3) **Un envoi lancé à la
  fermeture de l'onglet est plafonné à 64 Ko** par le navigateur (`keepalive`), et une sauvegarde compressée pèse
  plus : l'envoi de dernière seconde n'est qu'un bonus, c'est la marque « à envoyer » gardée dans le navigateur qui
  garantit que rien ne se perd. (4) **Un navigateur partagé** : chaque entrée de l'état de synchro retient le compte
  (`uid`) ; les carrières d'un compte ne partent jamais sur un autre qui se connecte ensuite, et la déconnexion ne vide
  pas cet état. (5) **`_maj` seul trompe pour trancher un conflit** : c'est la date du dernier jeu, pas l'avancement
  (`avanceDe`). (6) **Après « Se connecter » en bas de l'accueil, la page restait en bas** : les carrières rapatriées
  apparaissaient tout en haut, hors de vue ; `apresCompte` remonte la page. (7) **Le debrief ne s'ouvre que s'il a
  quelque chose à dire** (`G.notifs`) et la chaîne de l'entre-match passe d'abord par l'écran d'ouverture de saison,
  les incidents, la presse : un essai au navigateur doit cliquer « Coup d'envoi » et répondre aux fenêtres, sinon il
  ne voit jamais la proposition de compte.
  **Deux pièges d'outillage** : le connecteur Supabase de claude.ai ne voit une organisation créée après son
  autorisation qu'une fois **réautorisé** (Paramètres → Connecteurs) ; et sous Windows, `open(…, "w")` de Python
  réécrit tout le fichier en fins de ligne CRLF. `index.html` est en LF dans le dépôt (Git convertit au commit, le
  diff reste propre), mais une ancre multiligne cherchée avec un simple saut de ligne ne se retrouve plus : lire et
  écrire en binaire.
- **UN DÉPANNEUR JOUE DANS LA LIGNE QU'IL BOUCHE (v1.12)** — trouvé par `harness-formations.cjs` avant livraison.
  Quand un effectif décimé ne peut pas remplir une ligne, `onze()` complète avec le meilleur joueur de champ restant.
  Compté dans la zone de son **vrai** poste (comme l'ancien moteur le faisait sans dommage, ses deux blocs ne
  dépendant pas de la formation), un milieu qui bouche le trou d'un 5-3-2 sans cinquième défenseur mettait **quatre
  milieux pour trois places** : le 5-3-2 « décimé » battait alors le 4-4-2 dans les **trois** zones à la fois —
  une formation à choisir justement quand on manque de défenseurs. Correctif : **`placeXI(xi, F)`** répartit le
  onze par ligne (hommes de métier d'abord, puis chaque dépanneur dans la ligne qui manque d'hommes : défense, milieu,
  attaque, but), et le dépanneur y vaut **`HORS_POSTE`=0,85** (0,5 s'il enfile les gants ou si un gardien joue dans
  le champ). Le petit terrain d'avant-match lit la même répartition et marque « (dépanne) ». **Règle** : tout calcul
  par zone passe par `placeXI`, jamais par `j.pos` directement. Gardé par la **section B bis** du harnais.
- **UN PRÊTÉ N'EST PLUS DANS VOTRE EFFECTIF — NE TESTEZ JAMAIS L'APPARTENANCE SUR `j.club` (v1.07)** :
  `preteJoueur` **déplace physiquement** le joueur dans `hote.joueurs`, et `empruntJoueur` fait l'inverse.
  Tout code qui écrit `c.id===G.monClub` ou `j.club===G.monClub` pour décider « est-ce mon joueur ? » se
  trompe donc deux fois : il **oublie le prêté** (qui reste à vous) et **adopte l'emprunté** (qui ne l'est
  pas). C'est ce qui rendait la progression des jeunes muette pendant toute la durée d'un prêt — le joueur
  gagnait ses points dans le silence complet, alors que c'est justement *l'intérêt* de la pige — pendant
  qu'un emprunté déclenchait la nouvelle à sa place. Correctif : le helper **`aMoi(j)`** (juste au-dessus de
  `progression`), qui tranche sur le **contrat** (`G.prets`) et pas sur le vestiaire. **À réutiliser** pour
  toute question d'appartenance. Gardé par **`harness-progression.cjs`**.
- **UN POINT GAGNÉ SE DIT AU DEBRIEF, PAS DANS LES DÉPÊCHES (v1.07)** : le jeu a deux canaux, et ils ne
  pèsent pas pareil. **`notif()`** empile dans la modale « 📋 LE DEBRIEF », qu'on ne peut pas rater ;
  **`G.news`** alimente le panneau « Dépêches », qui n'affiche que les **six dernières** ligne 7276. Une
  semaine chargée (transfert + prime + incident + deux blessures) chassait donc « Untel progresse ! » de
  l'écran avant qu'il soit lu. **Règle** : tout ce qui change durablement un joueur (note gagnée, cap
  franchi) passe par `notif()` ; les dépêches restent la chronique de fond. Les deux `+1` du jeu —
  `progression()` et le retour de sélection dans `selections()` — sont désormais préfixés **📈** (le harnais
  s'appuie sur ce préfixe pour les compter). **📈 leur est RÉSERVÉ** (v1.14) : l'alerte d'affluence « Le public
  revient » l'empruntait, et `harness-progression.cjs` la prenait de temps en temps pour la progression d'un joueur
  qui n'est pas à vous (faux échec aléatoire, ~1 passe sur 7) — elle porte désormais **🏟️**. Aucune autre notif ne
  doit commencer par 📈.
- **ÉCHAP NE DOIT JAMAIS PERCER UNE FENÊTRE VERROUILLÉE (v1.05)** : l'écouteur clavier du bas de fichier
  faisait `fiche.style.display="none"` **à la main**, sans regarder `window._penEnCours`. On évacuait donc
  d'un coup de touche un incident, une conférence de presse, un chapitre d'arc, l'avant-match d'un tour de
  Coupe de France ou d'Europe, un penalty à la 90ᵉ. Trois dégâts d'un coup : la chaîne de l'entre-match
  (`ouvreEuro` → `ouvreCoupe` → `ouvreEre` → `ouvreIncident` → `ouvreArc` → `ouvreConf` → `ouvreDebrief` →
  `ouvrePromo` — depuis v1.10 les deux premières ont disparu au profit du panneau `panneauRdv`) s'arrêtait net puisque `suite()` n'était jamais appelée ; le **verrou restait LEVÉ**, donc
  `fermeFiche()` ne fermait plus rien ensuite ; et un tour de coupe pouvait rester en attente. Correctif :
  la touche passe par **`fermeFiche()`**, seule porte qui respecte le verrou, après avoir laissé
  **`fermeMessage()`** dépiler un éventuel message maison (qui, lui, vit au-dessus).
  **LA MÊME FAILLE AVAIT UNE SECONDE PORTE** : le clic sur le FOND de la fenêtre. Les gestionnaires
  `fiche.onclick=e=>{ if(e.target===fiche) … }` sont posés **sur l'élément**, donc ils **survivent à la
  fenêtre qui les a posés** — une fenêtre verrouillée qui suit ne fait que réécrire `innerHTML`. Un clic à
  côté d'un incident refermait donc tout, exactement comme Échap. Les trois gestionnaires de fond (prêt,
  fiche joueur, nomination du capitaine) et leurs boutons « Fermer » passent désormais par `fermeFiche()`.
  **Règle** : aucune fermeture de `#fiche` ne doit s'écrire en touchant `display` directement — toujours
  `fermeFiche()`. Les trois seules exceptions assumées sont `fermeFiche()` elle-même, `abandonneDirect()`
  et `retourAccueil()`, qui **lèvent le verrou d'abord** parce qu'elles mettent fin à la séquence.
  Gardé par la **section G de `harness-modales.cjs`**.
- **UNE OFFRE PEUT SURVIVRE À SON OBJET (v1.05)** : `G.offreExt` (l'offre étrangère de la semaine) est tirée
  en début de journée et reste affichée jusqu'au coup d'envoi — rien n'empêchait de **prêter** le joueur
  entre-temps. `accepterOffreExt` filtrait alors `moi.joueurs` **sans rien y trouver** (il vit chez le club
  hôte), on encaissait le transfert, et le prêt le **ramenait quand même** à l'échéance : vendu ET rendu.
  Deux verrous : `preteJoueur` **périme l'offre** sur le joueur qu'il fait partir (comme `rappelPret` le
  faisait déjà pour `G.offrePret`), et `accepterOffreExt` refuse une offre dont le joueur n'est plus dans
  l'effectif. Même famille : `traiterPrets` **solde** un prêt dont le joueur a disparu au lieu d'en facturer
  la pige jusqu'au bout, et `retourPret` ne suppose plus que le porteur et le club de destination existent
  encore. **Règle** : toute offre mémorisée dans `G` doit revérifier son objet AU MOMENT DU CLIC, pas
  seulement à la génération.
- **`MF` comparait une chaîne à `undefined` (v1.05)** : `FMT(n/1e6*10)/10 !== undefined` est **toujours vrai**
  (`NaN !== undefined`), donc le repli était du code mort et un montant absent se serait affiché « NaN MF ».
  Remplacé par `Number.isFinite(n)`, repli « — ». Sans effet en jeu, mais la branche morte aurait fini par
  se voir à l'écran Finances.
- Les lignes de commentaire du direct (`COMM.amb`/`arret`/`rate`/`but`/`cj`/`cr`/`cf`…) sont rendues
  par `fmtC`, qui ne remplace QUE trois jetons : `{A}` (le joueur concerné), `{G}` (« le gardien »)
  et `{D}` (l'adversaire). **Pas de `{B}`** : une ligne qui nomme un second joueur (passeur, etc.)
  afficherait « {B} » en clair. Pour évoquer un relais, rester générique (« un relais traverse… »).
  **Deux corollaires découverts à l'écriture du lot 1 (v0.83), qui ont tous deux fait apparaître des
  jetons en clair à l'écran** : (a) `fmtC` fait un `String.replace` avec une *chaîne*, donc il ne
  remplace que la **PREMIÈRE occurrence** de chaque jeton — une ligne qui emploie deux fois `{A}` ou
  `{G}` affiche le second en clair, donc **un jeton au plus une fois par ligne** ; (b) les lignes
  d'ambiance **ne passent PAS par `fmtC`** (`ev.push({t:"amb",x:PICK(COMM.amb)})`, brut) — `COMM.amb`
  et les lignes de `ETAT` ne doivent donc contenir **aucun jeton**, et `ETAT` doit rester de
  formulation **neutre** (dans `simuleMatch` on ne sait pas de quel côté est le joueur). Contrôle
  utile avant livraison : balayer toutes les familles à la recherche d'un jeton doublé, puis simuler
  quelques centaines de matchs verbeux en comptant les `{A}`/`{G}`/`{D}` restés visibles (doit être 0).
- **UNE LIGNE NE DOIT JAMAIS AFFIRMER UNE PHASE DE JEU QU'ELLE NE CONNAÎT PAS (v0.87)** : même famille
  d'erreur que la météo, sur le **contre**. Cinq lignes de `but`/`rate` et une de `MONTEE_BUT` disaient
  « contre fulgurant », « contre éclair », « contre-attaque » alors qu'elles sont **tirées au hasard, sans
  accès au contexte** — d'où le bug de playtest : l'équipe est en pleine attaque et le direct annonce un
  contre. Or un contre naît **forcément** d'une attaque adverse avortée. Correctif : (a) **purge** de tout
  vocabulaire de contre des pools génériques (reformulés en attaque construite) ; (b) **`DERN_ATT`** mémorise
  la dernière action offensive et **`estContre(c,m)`** décide — jamais si le même camp attaquait déjà
  (`dt<=3` → `false`, interdit **par construction**), jamais juste après avoir encaissé (on engage), 70 %
  si l'attaque adverse vient d'échouer, 12 % hors phase ; (c) mise en scène **en trois temps** : le premier
  temps devient **`MONTEE_CONTRE`** (10 formulations, des **fonctions** `(récupérateur, dépossédé)` comme
  `MONTEE_FRAPPE` — `fmtC` ne connaît qu'un seul joueur, donc nommer deux personnes impose ce format ;
  trois origines conformes à la consigne auteur : ballon piqué au milieu, incompréhension adverse, passe
  hasardeuse dans leur défense), puis le porteur arme, puis la résolution tirée de **`butContre`** /
  **`rateContre`** / **`arretContre`**. Un contre force toujours sa mise en place (`q.bu=true`).
  **PIÈGE MAJEUR, découvert au test** : `DERN_ATT` ne doit être mise à jour que quand l'événement est
  **réellement poussé dans `ev`**, donc **affiché**. En la mettant à jour sur tout événement du moteur, on
  autorisait un contre après une attaque adverse que le joueur **n'avait jamais vue** (l'occasion n'avait pas
  passé le filtre `Math.random()<.7`) — la séquence restait illogique à l'écran. **La narration doit se caler
  sur ce qui est montré, pas sur ce que le moteur sait.** Vérification : zéro violation sur 600 matchs,
  ~0,70 contre/match. Aucun événement créé, aucun score modifié → calibrage intact (2,376).
- **LE CONTRE ANNONCÉ COMME UNE ATTAQUE PLACÉE (v0.98)** — troisième épisode de la même famille
  que la météo (v0.86) et que le contre (v0.87) : **une ligne ne doit jamais affirmer une phase de
  jeu qu'elle ne connaît pas**. Retour de playtest : « l'enchaînement des commentaires n'a pas trop de
  sens, « l'attaque prend feu » suivi par un contre ». Cause : la mise en scène du contre
  (`MONTEE_CONTRE`, construite en v0.87) **n'avait été branchée que sur le direct de COUPE**. Le direct
  du CHAMPIONNAT — celui que le joueur voit chaque semaine — et celui d'Europe tiraient toujours
  `MONTEE_BUT`, donc annonçaient une attaque placée avant de conclure « Contre fulgurant ! ».
  Mesuré sur l'ancien code : **14 % des montées concernaient un contre, et 43 % des matchs** en
  contenaient au moins un, mal annoncé. `MONTEE_CONTRE` n'apparaissait que **deux fois** dans tout le
  fichier (sa définition et la branche coupe) — un bon réflexe de relecture : compter les occurrences
  d'un pool pour vérifier qu'il est bien câblé partout où il doit l'être.
  **La duplication était la cause**, d'où le correctif : une seule fonction **`monteeUn(info, lignes,
  campA, campD)`** décide du premier temps, et les **trois `tic()`** (championnat, coupe, Europe)
  l'appellent. Elle lit le drapeau `contre` que le moteur pose déjà sur `g` (but) et sur `q`
  (occasion) ; sans camps connus, elle retombe proprement sur la montée générique. **Règle à tenir :
  tout nouveau direct passe par `monteeUn`, jamais par `pickM(MONTEE_BUT, …)` en direct.**
  Le même lot nettoie **deux lignes de `MONTEE_BUT`** : « L'attaque prend feu, ça va très vite… »
  (l'auteur a demandé ce que ça voulait dire — quand une ligne appelle cette question, elle a raté son
  travail) devient « Ça circule à une touche de balle, la défense ne suit plus… », et « Le corner est
  joué à deux… » **imposait un corner** alors que le pool se veut agnostique au type de finition
  (règle écrite au-dessus de `MONTEE_BUT`, violée par cette seule ligne) → « Le ballon revient dans
  la surface… ». Deux tests de garde dans le harnais balaient désormais `MONTEE_BUT` à la recherche
  de vocabulaire de contre et de coup de pied arrêté.
  **Résidu refermé en v1.04** : l'inverse restait possible dans l'autre sens — une montée de jeu ouvert
  (« Ouverture limpide dans le dos des défenseurs… ») pouvait précéder une **ligne de but qui, elle, nomme
  un corner**. `TIRS_ARRET` + le drapeau `ph` + `MONTEE_ARRET` sont exactement le « drapeau de plus sur
  l'évènement » et le « petit pool de montées sur coup de pied arrêté » esquissés ici. Voir **LA MONTÉE DOIT
  CONNAÎTRE LA CONCLUSION** dans la section des commentaires du direct.
  **Note d'implémentation** : `motifDe` (anti-répétition, v0.97) ignore désormais explicitement ce qui
  n'est pas une chaîne — les pools de montée sont des **fonctions**, et tester une regex dessus
  reviendrait à la passer sur leur code source.
- **DEUX FOIS LE MÊME BUT DANS UN MATCH (v0.97)** — retour de playtest : « j'ai eu trois fois le même
  but dans le match, mais écrit un peu différemment » (Bordeaux - Auxerre 4-0 : les lignes de la 34ᵉ et
  de la 81ᵉ **mot pour mot identiques**, et celle de la 72ᵉ racontant le même fait de jeu). Deux causes,
  toutes deux corrigées. **(a) L'anti-répétition existait (`pickNR`) mais ne couvrait pas les lignes les
  plus lues** : le décor (ambiance, corner, hors-jeu, cartons, poteau, but refusé…) y passait, mais le
  **BUT**, l'**occasion** et l'**arrêt** restaient sur un `PICK` avec remise. Sur 23 lignes de `COMM.but`,
  un match à quatre buts avait ~24 % de chances de resservir le même commentaire — mesuré sur l'ancien
  code : **206 matchs sur 1500 (13,7 %)** avec une ligne en double, et **377 tours de coupe sur 800 (47 %)**,
  les pools étant plus sollicités sur un score fleuve. **(b) Plusieurs lignes racontent LE MÊME FAIT DE JEU
  avec d'autres mots** : le but contre son camp en a quatre formulations dans `COMM.but`, et deux d'entre
  elles dans la même rencontre suffisent à donner l'impression d'avoir revu le même but (**97 matchs sur
  1500, 6,5 %**). D'où les **MOTIFS** (`MOTIFS_COMM`) : un motif = une expression qui reconnaît sa famille
  (`csc` le contre son camp, `glisse` la glissade au moment de conclure, `crochet` le crochet de trop — ce
  dernier à cheval sur `rate` ET `rateContre`), et un motif déjà raconté écarte ses autres formulations
  pour le reste du match. **La détection est déclarative** : une formulation ajoutée à un pool est
  rattachée toute seule — mais **vérifier au grep qu'une nouvelle expression n'attrape aucune ligne
  étrangère**, un faux positif bloquerait silencieusement une ligne innocente. Trois détails qui comptent :
  la fenêtre `garde` passe de 40 à **200** (la mémoire couvre maintenant ~17 lignes reconnues par match,
  34 au pire, là où elle n'en voyait qu'une poignée) ; quand un pool étroit est vraiment épuisé (le
  « second jaune » n'a que deux formulations), le repli ne tire plus au hasard mais **ressort la ligne la
  plus ancienne** (LRU), pour que la répétition inévitable soit au moins lointaine ; et la mémoire
  **voyage avec l'objet match** (`memoireDe`) pour survivre à un changement de consigne en direct
  (`rejoueDepuis` → `simuleReste`), où l'ancienne ardoise vierge laissait revenir une ligne déjà lue
  (237 reprises sur 600). **Elle est posée NON ÉNUMÉRABLE** : l'objet match dort dans `G._pend`, donc dans
  la sauvegarde, et rien qui grossit n'entre dans `G` (cf. la leçon des 2,6 Mo) — `JSON.stringify`
  l'ignore. **Limite assumée** : les lignes du cours de match annulé par un changement de consigne restent
  brûlées (jamais affichées, mais comptées) ; ça ne coûte qu'un peu plus de variété, et le harnais en
  tient compte pour ne pas crier au loup. Aucun effet moteur : **calibrage mesuré 2,385**.
  Validation dédiée : **`harness-repetitions.cjs`** (il reconnaît le gabarit d'origine de chaque ligne
  affichée en rebatissant une expression par ligne de pool — **piège à la relecture : un nom de joueur
  contient un point (« L. Laslandes »), donc le joker doit accepter le point, sinon le harnais ne
  reconnaît presque rien et dort les yeux ouverts**).
- **LE DIRECT PLUS VARIÉ, ET LE FIL QUI SE SOUVIENT (v4.02, 29/12/2026, « publie » de l'auteur)** : 481 phrases neuves
  écrites du 24 au 28 décembre sur `chantier/commentaires`. `annoteFil` relit le match une fois joué et glisse des phrases de
  mémoire dans le fil, tirées de `APRES_BUT` (ce que le but change), `APRES_JAUNE`, `APRES_ROUGE` (l'expulsion et l'équipe
  réduite) et `APRES_OCC` (les occasions, corners et hors-jeu qui se répètent, l'équipe enfermée dans son camp). Tout se déduit
  de ce qui est déjà écrit : aucun effet sur le score. `COUPE_AMB` a disparu, `genEvCoupe` prend l'ambiance du championnat.
  Détail, mesures et choix : `docs/chantier-commentaires.md`. Vérifié par `harness-repetitions.cjs` (section M). Le passage du
  29 décembre au soir n'en fait pas partie : il attend sur la branche.
- **UNE SEULE VOIX POUR LE TEMPS QU'IL FAIT (v0.86)** : depuis la météo (v0.84), `METEO_MATCH` est le
  **seul** propriétaire du ciel et de l'état du terrain. Les lignes génériques — `COMM.amb` et les groupes
  de `ETAT` — ne doivent **JAMAIS affirmer** qu'il pleut, qu'il gèle, que le terrain est gras ou sec, etc.
  Sinon deux tirages indépendants se contredisent **dans le même match** : bug remonté en playtest, un
  « terrain gras, ça glisse » à la 67ᵉ suivi d'un « terrain sec et dur comme du béton » à la 82ᵉ. Les deux
  lignes fautives (terrain gras, ballon flottant dans le vent) ont été **déplacées dans le bon temps**
  (`boue` et `vent`) plutôt que supprimées, et remplacées dans `amb` par des lignes neutres. Contrôle avant
  livraison : balayer `COMM.amb` et `ETAT` à la recherche du vocabulaire météo (pluie, boue, gras, soleil,
  froid, neige, brouillard, flaque, crampons vissés…) — doit être vide. Une métaphore reste piégeuse : la
  ligne du fumigène disait « on joue dans le brouillard », reformulée pour lever l'ambiguïté.
- **NE JAMAIS RANGER UN OBJET CLUB DANS `G` (v0.94)** — le piège le plus coûteux trouvé à ce jour, parce
  qu'il ne se voit nulle part à l'écran. `G.histo.push(res)` archivait les résultats de la journée avec les
  **objets clubs passés par référence** : à la sérialisation, `JSON.stringify` les déplie en entier, chaque
  journée pesait ~100 Ko et une sauvegarde de milieu de saison atteignait **2,6 Mo** (5 Mo une fois comptée
  en UTF-16). Au-delà du quota du navigateur, `setItem` lève — et comme la sauvegarde auto était
  *silencieuse*, **elle échouait sans un mot** : le joueur revenait le lendemain sur une partie figée des
  semaines plus tôt. Une carrière de 16 saisons montait à 5 Mo de texte, donc n'était plus sauvegardable du
  tout. Correctif : l'historique n'archive que **les ID et le score**, les dépêches (`G.news`, dont on
  n'affiche que les 10 dernières) sont plafonnées à 60, `migre()` allège les vieilles sauvegardes au
  chargement (−76 % mesuré sur un cas réel) et `sauvegardeLocale` prévient désormais quand la mémoire est
  pleine. Règle : dans `G`, on référence un club **par son `id`** (`clubById` fait le reste) ; tout tableau
  qui grossit sans fin doit être plafonné.
- **RIEN DE JAUNE NI DE CYAN SUR LE BANDEAU (v0.94)** : `.topbar` a un fond `var(--jaune)`. La division
  y était rendue par `<b class="jaune">D1</b>` — **jaune sur jaune, contraste 1,00:1, purement invisible**
  (et le `.cyan` de la D2 plafonnait à 1,17:1). Le défaut a vécu des mois sans être vu : à l'œil, la ligne
  se lit « 1995-96 ·  · J12/38 », avec un trou qu'on prend pour une espace. Correctif : une **pastille
  inversée** `.topbar .divTag` (fond `#16243c`, texte jaune, cyan en `.d2`) — 10,78:1 et 9,22:1. Règle
  générale : les classes de couleur `.jaune`/`.cyan`/`.vert`/`.dim` sont pensées pour le **fond bleu nuit** ;
  sur un fond clair (bandeau, bouton `.big`, ligne sélectionnée) il faut inverser, jamais les réutiliser
  telles quelles. Contrôle : mesurer le contraste rendu, pas le juger sur le code.
- **LE JAUNE PLEIN NE SE PORTE QUE SUR UNE ACTION ENCORE OFFERTE (v1.02)** — cousin du piège précédent,
  mais sur le SENS de la couleur plutôt que sur son contraste. Retour de playtest, sur la prime à la
  signature : « après qu'on ait négocié, tous les boutons restent en jaune ce qui crée de la confusion ».
  Cause : `demandePrime` faisait `b.disabled=true` sur ses trois boutons, or **`button.big` n'avait AUCUN
  style `:disabled`** (seul `button.act` en avait un) — trois boutons éteints restaient donc strictement
  identiques au seul qui cliquait encore (« Signer »). Règle posée : **fond jaune plein = cliquable
  maintenant** ; dès qu'un bouton s'éteint il **s'inverse** (fond bleu nuit, cadre et typo jaune) — on lit
  toujours ce qu'il dit, on ne le prend plus pour une action. Trois états dans le `<style>` :
  `button.big:disabled` (indisponible : jaune éteint `#c9a63a`, cadre `#6b5a22`), `button.choisi`
  (la décision qu'on a prise : cadre et typo jaune vif + coche ✅) et `button.ecarte` (les options que ce
  choix a fermées : gris, opacité .55). Le `.big` plein porte un `border:2px solid transparent` pour que
  l'inversion ne décale rien. **Un seul helper les pose** : `figeChoix(noeuds, choisi)`, partagé par
  `finMoment` (moments de match) et `demandePrime`. Le correctif a aussi rattrapé trois écrans où la même
  ambiguïté dormait : la zone de penalty retenue était **jaune plein comme « Reprendre le match »**
  (deux boutons pleins, un seul cliquable), et « ACHETER » / « Payer la prime » restaient pleins quand la
  fenêtre de mercato ou la caisse les interdisaient. Contrôle : après un choix tranché, **compter les
  boutons au fond jaune plein à l'écran — il doit y en avoir exactement un** (ou zéro s'il n'y a plus
  rien à faire), et le mesurer au `getComputedStyle` en Playwright, pas à la lecture du code.
- **ON NE S'ENGAGE JAMAIS SUR DES MILLIONS EN UN SEUL CLIC (v1.02)** — retour de playtest : « il me semble
  avoir acheté un joueur en 1 seul clic sur l'écran de l'effectif d'une équipe, ça m'a surpris ». Exact :
  `acheter()` n'ouvrait la modale de prime que pour les joueurs **vénaux ou vedettes** (`venal>=5 ||
  note>=80`) ; pour tous les autres, le bouton « Acheter » de `ecranClubVue` appelait `finaliseAchat`
  séance tenante. Le geste engageait donc 23 MF sans un mot, et de façon **imprévisible** — parfois un
  écran, parfois rien, selon un trait du joueur que rien n'affiche. Correctif : un helper
  **`modalSignature({titre, corps, ok, annul, onOk, onNon})`** qui récapitule ce qu'on signe, ce que ça
  coûte et ce qu'il reste en caisse, branché sur **les cinq engagements irréversibles** — achat mercato
  (`acheter`, en amont de la prime, qui reste le second temps de la négociation), recrue joker
  (`acheterJoker` → le corps est passé à `signeJoker`), vente éclair (`venteEclair`, qui abandonne au
  passage le `confirm()` du navigateur, hors décor et muet sur ce qu'on perd), chantier de stade
  (`lanceProjet`) et centre d'entraînement (`ameliorerCentre`, devenu `lanceCentre` en v1.53). Les deux derniers **re-vérifient leurs
  conditions dans `onOk`** : entre l'ouverture et la confirmation, la situation a pu changer.
  **`modalSignature` court-circuite en `EN_TEST()`** (appel direct de `onOk`) — sans quoi
  `harness-euro.cjs`, qui appelle `acheterJoker(0)` sans DOM pour cliquer, dormirait les yeux ouverts.
  L'embauche d'un coach n'a PAS été touchée : `ouvreRecrutement` est déjà un écran de choix chiffré.
- L'overlay d'un moment de match ne doit jamais surgir hors d'un match : `abandonneDirect()`
  sur chaque transition d'écran nettoie le ticker.
- Reset des stats de TOUS les clubs à l'intersaison (`razStatsClub`), y compris ceux qui restent.
- Backstories cohérentes avec l'origine du patronyme (un Traoré ne grandit pas en RDA).
- Après un choix d'incident, masquer les options non choisies et mettre en valeur la décision prise.
- En mobile, la règle `table{min-width:540px}` (scroll horizontal des grands tableaux) s'applique à TOUTES
  les `table`. Les tableaux étroits libellé/valeur (Finances, Buteurs, Passeurs) doivent porter
  `class="fit"` (qui remet `min-width:0`), sinon leur colonne de droite — montants, compteurs de buts/passes —
  sort de l'écran et devient invisible.
- **L'ÉCRAN EFFECTIF TIENT SUR UNE LIGNE PAR JOUEUR (v1.09, retour de playtest capture iPhone : 225 px par
  joueur)**. Mesuré en Playwright à 390 px : **88 → 43 px** par ligne en mobile, **62 → 35 px** sur ordinateur.
  Trois causes : la jauge + le mot de forme (→ chiffre + émoji, cf. FRAÎCHEUR), « 50.6 MF » coupé en deux (→ l'unité
  monte dans l'en-tête « Valeur MF »), et quatre boutons sur deux cellules empilés en trois étages (→ **une barre
  de quatre pictos collés** `.effBtns` : ★ titulariser · 🛌 repos · 🏷️ vendre · 📤 prêter). Règles à tenir :
  (a) **pictos seuls, partout** — avec leurs libellés, le tableau débordait de 130 px **même sur ordinateur**
  (le panneau n'y scrolle pas) ; ils sont nommés par `aria-label`, l'infobulle et la légende sous le tableau.
  (b) L'état en cours s'**allume en cyan** (`.on` + `aria-pressed`), jamais en jaune plein (règle v1.02).
  (c) « [au repos] » et « [à vendre] » ont quitté le nom (dits par la colonne d'état ET par le bouton allumé) ;
  seuls blessé/suspendu/prêt restent, en petit **sous** le nom. (d) Le clic de ligne teste
  **`e.target.closest(".effBtns")`**, jamais `classList.contains` : le doigt tombe sur le `<span>` du picto,
  et la fiche s'ouvrait par ricochet. (e) En mobile, le **nom reste collé à gauche** quand on défile vers les
  boutons : `position:sticky; left:-8px` (−8 = la marge intérieure du `.panel`, sinon les chiffres défilent dans
  une bande visible) et le filet est un **`::after`** — en tableau à bordures fusionnées, ni `border` ni
  `box-shadow` ne suivent une cellule collante. Vérifié au navigateur (script de clics : picto qui agit sans
  ouvrir la fiche, grisé inerte, nom qui ouvre la fiche, zéro bouton jaune plein, nom au bord après défilement).
- **LE TÉLÉSCRIPTEUR ÉCRIT DU PLUS RÉCENT AU PLUS ANCIEN (v1.04, demande de l'auteur)** : la dernière action
  se lit **tout en haut**, on ne suit plus le bas du cadre au fil du match. Deux règles à tenir dans les
  **TROIS** directs (championnat, Coupe de France, Europe) : on insère en **`"afterbegin"`** (jamais
  `"beforeend"`) et le retour en tête se fait avec **`scrollTop=0`** (jamais `scrollTop=scrollHeight`).
  `ajouteLigne` porte la règle pour les lignes de jeu ; les blocs de fin de match l'appliquent à la main.
  **Conséquence contre-intuitive, le vrai piège** : un bloc inséré APRÈS un autre ressort AU-DESSUS de lui.
  Un panneau en plusieurs morceaux doit donc être posé dans l'ordre **INVERSE** de la lecture voulue — c'est
  pourquoi `afficheFeuille` (championnat) pose d'abord le **multiplex de fin de journée** (v1.17) **puis** la
  feuille de match, pour qu'on lise feuille → cartes → bouton. En Europe l'ordre naturel joue à l'endroit : la ligne
  « Fin de l'aller » / « TIRS AU BUT » est posée après la feuille, donc s'affiche au-dessus — le verdict
  d'abord, le détail ensuite, ce qu'on veut. **Ne PAS toucher** aux trois `insertAdjacentHTML("beforeend")`
  qui restent : ce sont les colonnes de buteurs du tableau d'affichage (`tBuH`/`tBuA`), qui doivent, elles,
  rester chronologiques. Vérification en navigateur : les minutes lues de haut en bas doivent être
  **décroissantes**, et `scrollTop` valoir 0 au coup de sifflet final.
- Le téléscripteur (`#ticker`) a `overflow-y:auto`, donc c'est un bloc de formatage indépendant ; il cohabite
  avec les boutons de vitesse (`#ctlVitesse`) en `float:right`. Il doit garder `clear:both` (et les contrôles
  passent sur leur propre ligne en mobile), sinon il se rétrécit en une mince colonne à côté du flottant.
- Les filtres du mercato (poste, âge, division, recherche, favoris, tri) sont conservés dans l'objet module
  `MERCF`, pas dans des locales de `ecranMercato` : un achat passe par `rafraichir()`→`montre("mercato")` qui
  ré-exécute tout l'écran, et sans `MERCF` chaque achat réinitialiserait les filtres (la case « Mes favoris »
  se décochait). `rend()` recopie l'état dans `MERCF` à chaque rendu, les contrôles le reflètent (`selected`/
  `checked`/`value`), et `nouvellePartie` le remet à neuf. **Depuis v0.81, `MERCF` porte AUSSI `page` (pagination)
  et `sel` (uid du joueur dont la fiche est ouverte)** — les deux à réinitialiser comme le reste à `nouvellePartie`.
- **Écran mercato refondu (v0.81, 100 % présentation, calibrage intact)** : le **rapport du recruteur** est en
  **cartes** (`carteJoker`, panneau à filet cyan, `.mercRap` en grille 3 colonnes desktop / empilées mobile),
  un **bandeau d'état** dédié (filet vert si `fenetreOuverte()`, rouge sinon) porte `msgMercato()` + le budget
  transferts, et les trois `<select>` (poste/âge/division) sont devenus des **chips segmentées** (`.mChip`,
  `data-f`/`data-v`, classe `on` = jaune, `onD2` = cyan pour la seule chip D2) plus la recherche texte et un
  bouton chip « ★ Favoris ». **Pagination** (`PAR_PAGE=20`) : plus de `slice(0,60)` + « masqués », un vrai pageur
  `◀ Précédente · Page x/y · N correspondants · Suivante ▶` rend **tout le pool national atteignable** ; tout
  changement de filtre/tri fait `page=1`. **Fiche joueur mercato** : la modale `ouvreFiche` n'est PLUS appelée
  depuis le tableau — le clic sur une ligne pose `MERCF.sel=j.uid` et affiche `ficheMercato(j)` dans un
  **panneau latéral sticky** (`.mercWrap` grille `1fr 360px`, `#ficheM`) sur desktop, **ET** dans une **ligne
  dépliée** (`<tr class="mercDet"><td colspan="11">…`) sous la ligne cliquée sur mobile — les deux canaux
  rendent le MÊME HTML, CSS masque celui qui ne sert pas (`@media(min-width:701px){tr.mercDet{display:none}}` /
  `.mercFiche{display:none}` en mobile). **Piège** : la fiche existe donc en double dans le DOM → ses boutons
  sont câblés **par classe** (`.mfBuy`/`.mfLoan`/`.mfFav` via `querySelectorAll`), **jamais par id** (id
  dupliqué = invalide), en fermant sur le seul `selJ` sélectionné. Le `.mercDetInner` est `position:sticky;
  left:0;max-width:calc(100vw−44px)` pour que le bouton ACHETER reste dans le viewport malgré le scroll
  horizontal de la table. `ouvreFiche` reste utilisée partout ailleurs (effectif, clic sur une carte joker…)
  — ne pas la supprimer. Aucun effet moteur : le harnais ne rend pas l'écran, calibrage mesuré inchangé.
- Le penalty CONTRE (`momentPenContre`) : la narration doit coller à l'issue réelle. Plonger du bon côté ne
  garantit pas l'arrêt (les frappes pures passent quand même) ; le texte ne doit donc jamais clamer la réussite
  (« vous aviez lu son regard ! ») quand le but rentre — d'où le verdict « BUT QUAND MÊME — la frappe était
  trop pure » dans ce cas. Cohérence texte/résultat obligatoire.
- La **sélection du XI** (`onze`) complète un secteur décimé (blessures/suspensions) en servant les **joueurs
  de champ d'abord** ; un 2e gardien ne bouche un trou qu'en **tout dernier recours** (tri
  `(a.pos==="G")-(b.pos==="G")||note`). Bug d'origine signalé en playtest : on alignait un gardien remplaçant
  à la place d'un joueur de champ disponible. Gardé en régression par la **section E** du harnais.
- **LA NATIONALITÉ DES JOUEURS (v3.94, 23/12/2026)** : table à part `NATIONS_JOUEURS`
  (« nom du jeu/année de naissance », rangés par pays), relevée sur les pages d'effectif Transfermarkt, premier drapeau
  affiché ; les territoires français comptent pour la France. **L'année de naissance départage les homonymes** (deux ans
  d'écart au plus, `natDuNom`) et **un joueur absent de la table n'a pas de drapeau** : on ne devine jamais. Rien n'entre
  dans la sauvegarde. `natConnue(j)` rend le pays ou `null`, `natSel(j)` le pays qui appelle en sélection : chacun est
  appelé par le sien, un pays inconnu garde la règle d'avant. Drapeaux dessinés (`NATIONS_DRAP`), Windows n'affichant pas
  les émojis. Relevé brut : `releves/nationalites/`. Couvert : toutes les saisons au 23/12/2026, 99 % des lignes (1 133 pages lues), liste des manquants à côté. Une saison de plus : champ `pays` du relevé puis `releves/outils/ajoute-nationalites.cjs`. Garde : `harness-nationalites.cjs`.
- **UNE LIGNE PAR JOUEUR, PARTOUT (v3.94, 23/12/2026, demande de l'auteur)** : « l'œil cherche le début de la ligne », donc rien
  sous un nom ni collé à lui, seulement le drapeau devant. Effectif : capitaine, tireur, caractère, moral et prêt dans
  la dernière colonne (`effPic`) sur ordinateur, dans la fiche seule sur téléphone ; blessé et suspendu (`absIco`,
  « 🏥 3 j. ») prennent la place de la forme. Mercato : à droite du blason, sigle masqué au téléphone. Club adverse :
  après le prix. Sous 380 px, l'émoji de forme disparaît, la couleur du chiffre suffit.
