# webisport-design

Le design system de Webisport : ce qui fait qu'un écran, une page, un e-mail ou un contenu se reconnaît comme Webisport, ou comme le Club qui le porte, et comment cela s'applique à chaque Support. Le vocabulaire métier (Club, Membre, Match, Convocation…) est celui de `../webisport-context/GLOSSARY.md`.

## Structure

**Design system Webisport** :
L'unique design system de Webisport, pour tous ses Supports, ceux à l'identité Webisport comme ceux à l'identité d'un Club. On dit « le design system ».
_Avoid_: charte, kit de marque (l'actuel `webisport-studio/brand/`, qu'il doit remplacer ou absorber), les design systems (au pluriel)

**Support** :
Ce qui applique le design system à un public : une app Flutter, le tableau de bord, Webigestion, un Site public du club, les E-mails du club, le site webisport.com, une forme de contenu de `webisport-studio` (tutoriel, film, visuel, présentation, document). Les apps Flutter, qui partagent un code, forment un seul Support. L'Assistant sur WhatsApp n'est un Support que pour la Rédaction ; wp-admin n'en est pas un.
_Avoid_: produit, canal, surface

**Socle** :
Ce qui vaut pour tout Support, quelle que soit sa Gamme : identité, jetons primitifs, Signatures, accessibilité, règles, et les E-mails du club. Il n'a aucun Composant.
_Avoid_: base, noyau, core

**Gamme** :
L'application du Socle à une famille de Supports qui partagent un usage. Une Gamme ne crée aucune valeur : elle choisit parmi celles du Socle et leur donne un rôle. Il y en a deux, Outils et Publication. Leurs noms prennent une majuscule et restent invariables (« la Gamme Outils »).
_Avoid_: Déclinaison (mot exclu), famille (la famille d'un Membre), thème, variante

**Outils** :
La Gamme des Supports dont on se sert : les apps Flutter (apps sportives, Applications de Club, Musée compris), le tableau de bord et Webigestion.
_Avoid_: Produit (le produit de la boutique), app, interne

**Webigestion** :
L'outil web de l'équipe Webisport pour gérer son activité (suivi des Clubs, tâches), appelé à remplacer ClickUp. C'est un Support de la Gamme Outils, à l'identité Webisport, jamais au Thème d'un Club.
_Avoid_: SaaS de gestion (le nom des ADR 0003 à 0012), CRM (une seule de ses fonctions), back-office, admin (le tableau de bord d'un Club)

**Publication** :
La Gamme des Supports qu'on lit ou qu'on regarde : les Sites publics du club, webisport.com et les contenus de `webisport-studio`.
_Avoid_: vitrine, marketing, éditorial

**Assistant** :
L'assistant conversationnel de Webisport, sur WhatsApp comme dans le tableau de bord. Il tutoie la personne qu'il aide, seule exception au vouvoiement, et suit toutes les autres règles. Dans le tableau de bord, son panneau est un Composant des Outils ; sur WhatsApp, il n'est un Support que pour la Rédaction.
_Avoid_: bot, chatbot, IA, assistant WhatsApp, assistant Webiclub (deux noms pour le même)

**Thème de Club** :
Les valeurs d'identité propres à un Club, deux couleurs et son écusson, que le design system substitue à celles de Webisport sur les Supports du Club, dans toutes les Gammes. Ce n'est pas une couche : il ne change ni la structure, ni les Composants, ni la typographie, ni les couleurs d'état, ni l'accessibilité. Un Support porte une seule identité, celle d'un Club ou celle de Webisport, fixée à sa création.
_Avoid_: marque blanche (le principe, pas l'objet), skin, couleurs du club, `ws_theme`, police du club, thème (seul : se confond avec le thème WordPress)

**Thème résolu** :
Les rôles de couleur calculés depuis les deux couleurs d'un Club par la règle de dérivation du design system, enregistrés avec elles. Les Supports du Club n'emploient que lui, jamais les couleurs brutes. Le **Thème de mise en service** est le Thème résolu figé dans l'Application de Club à sa construction, qu'elle emploie tant qu'elle n'a pas lu plus récent.
_Avoid_: palette du club, couleurs calculées, thème généré

**Thème de référence** :
Un Thème de Club fictif, choisi pour reproduire un cas difficile de la règle de dérivation (jaune et bleu nuit, jaune et ciel, vert et blanc, rouge proche de l'erreur, deux couleurs claires, deux couleurs trop proches, rouge foncé et blanc, noir et orange). Le design system se vérifie et se montre sur eux, jamais sur les couleurs d'un Club réel. Les Thèmes des Applications de démonstration en font partie.
_Avoid_: club de test, thème de démo, palette d'exemple

**Teinte du Thème** :
La couleur du Club en version pâle, calculée avec le Thème résolu, qui colore les fonds de l'interface : Boutons secondaires, élément actif ou coché, Portrait. Elle dit « le Club », « actif » ou « cliquable », jamais un état ni un classement.
_Avoid_: lavis (réservé aux Couleurs de sujet), couleur secondaire, primaire claire

**Couleur de sujet** :
Une couleur fixe qui désigne le même sujet sur tous les écrans des Outils : vert pour l'argent reçu et la présence, orange pour ce qui est à traiter, rose pour ce qui est en retard ou refusé et pour l'absence, cyan pour ce qui est à venir, violet pour l'app et le paiement en ligne. Le vert, l'orange et le rose sont les couleurs d'état. Elle ne vient jamais du Club, et elle est toujours accompagnée d'un mot.
_Avoid_: couleur de catégorie, couleur de carte, palette, arc-en-ciel

**Lavis** :
Le fond clair d'une Couleur de sujet, sous le texte d'un Statut, l'icône d'une pastille ou une tuile du Décompte des présences, jamais sous un Avis. Il est plus vif que la Teinte du Thème, pour que les deux ne se confondent pas.
_Avoid_: teinte (réservé au Thème et aux Étiquettes), fond pastel

**Relief doux** :
L'ombre légère et neutre, la même partout, qui détache du fond une Carte, sans filet, ou ce qui flotte sur la page (un Menu, une Annonce), avec un filet si le fond est clair. Elle n'est jamais colorée, et ne va jamais sous un Bouton, sauf les Boutons ronds de l'app, qui flottent.
_Avoid_: ombre portée, ombre dure (décalée et sans flou), halo, élévation (la Fondation)

**Club-house** :
La direction visuelle des Outils : claire, colorée et aérée, à la couleur du Club, comme l'endroit où l'on fait tourner le club. Elle vaut pour le tableau de bord, Webigestion et toutes les apps, et remplacera « Programme » dans la Publication.
_Avoid_: nouvelle direction, style Vuexy, thème (le Thème de Club)

**Programme** :
La direction visuelle de la Publication, tirée des écrans de match, en vigueur jusqu'à son passage à « Club-house ». Elle ne vaut plus pour les Outils.
_Avoid_: direction du design system (il y en a deux)

## Identité

**Signature** :
Un trait de structure qui fait reconnaître Webisport sous le Thème d'un Club, donc sans son bleu ni son emblème. Les **Signatures constantes** (capitales Fjalla One, chrome foncé et contenu clair, trait oblique) sont sur tout Support, sauf les E-mails du club ; les **Signatures de lieu** (ombre dure, coin arrondi, bandes) ne vivent qu'aux places prévues. En changer une se décide par un ADR.
_Avoid_: ADN, marque de fabrique, élément signature, tic interdit (une règle, pas une Signature)

**Emblème** :
Le motif à bandes bleues et rouges du logo de Webisport, employé seul. Il n'apparaît que sur les Supports à l'identité Webisport ; sur ceux d'un Club, l'écusson du Club tient sa place.
_Avoid_: logo (le logo complet porte aussi le nom), icône

**Néo** :
Le personnage de Webisport, dessiné sur l'Emblème. Comme lui, il n'apparaît que sur les Supports à l'identité Webisport. C'est un Guide : il montre et explique dans les tutoriels, l'aide et le carton de fin des vidéos, jamais en tête d'une page ni dans un état vide (ADR 0010).
_Avoid_: mascotte, avatar

**Écusson** :
Le logo d'un Club, sa propriété. Sur les Supports du Club, il tient la place de l'Emblème, et le design system dit seulement comment l'employer : jamais recoloré, recadré, ombré ni placé dans les bandes.
_Avoid_: logo du club, blason, emblème (réservé à Webisport)

**Boîte de chiffres** :
Le cadre qui porte un chiffre d'un match (score, date, heure) ou le seul chiffre qu'un écran met en avant, en Fjalla One à chiffres tabulaires. Elle ne filtre rien et ne mène nulle part. Elle peut porter l'ombre dure décalée (dans l'app, le score et les dates ; les jours et les deux Boutons de réponse l'ont aussi), et passe en aplat de chrome pour la valeur mise en avant, comme le score gagnant. C'est un Composant de chaque Gamme, avec sa Fiche dans chacune.
_Avoid_: carte de statistique, KPI, badge, Carte de chiffres (un chiffre parmi les chiffres clés)

**Carte de chiffres** :
Une des Cartes égales qui montrent les chiffres clés d'un écran d'ensemble, avec sa pastille, son libellé et le filet de la couleur de son sujet. Elle porte toujours une vraie information. C'est un Composant à part de la Boîte de chiffres.
_Avoid_: carte de statistique, KPI, Boîte de chiffres (un chiffre de match ou mis en avant)

**Bande de chiffres** :
La seule rangée de Cartes de chiffres d'un écran. On la lit, elle filtre la liste qu'elle compte, ou chaque Carte ouvre sa page. Pour filtrer, ses Cartes sont compactes, sans pastille, et la choisie passe à la Teinte du Thème.
_Avoid_: rangée de Boîtes de chiffres, bandeau de statistiques, Bandes (les bandes diagonales)

**Décor** :
Un jeu de jetons propre à un lieu d'un Support, hors des rôles de sa Gamme, comme les matières de la visite spatiale du Musée (chêne, plâtre, papier, encre, dorure). Il ne sort jamais de ce lieu.
_Avoid_: ambiance, skin, thème

## La doc du design system

Termes repris de `katalyx-design`, avec le même sens.

**Fondation** :
Une famille de valeurs (couleur, typographie, espacement, écusson…), décrite par une Fiche et portée par des jetons. Les Fondations primitives sont du Socle, les jetons de rôle sont de chaque Gamme.
_Avoid_: base, variables, style

**Composant** :
Un élément d'interface ou de contenu, avec sa Fiche, qui sert dans au moins deux Supports d'une même Gamme. Le Socle n'en a aucun. Sa Fiche naît au deuxième Support de sa Gamme, quelle que soit la plateforme ; son code partagé naît au deuxième Support de sa plateforme. Les apps Flutter comptent pour un seul Support, chaque forme de contenu du Studio pour un Support. Un élément qui ne sert qu'à un Support reste dans ce Support, même si ce Support est un Pilote ; deux exceptions (amendements de l'ADR 0012) : un Composant dont seul Webigestion a besoin a sa Fiche dès le premier écran qui l'emploie, sans code partagé, parce que Webigestion ne code aucun écran sans Fiche Spécifiée ; un Composant qui porte une exception à une règle a la sienne pour qu'elle y soit écrite, même s'il ne sert qu'à un Support (l'Assistant, le Sélecteur de jours, le Décompte des présences). Un Composant présent dans les deux Gammes y porte le même nom, avec une Fiche dans chacune.
_Avoid_: widget, bloc, élément partagé

**Modèle** :
Une composition récurrente de Composants dans une Gamme, décrite par une Fiche et un exemple, jamais livrée comme du code.
_Avoid_: template, gabarit, pattern

**Fiche** :
La page de doc d'une Fondation, d'un Composant ou d'un Modèle, au statut Brouillon, Spécifiée, Prête ou Dépréciée.
_Avoid_: page, spec, documentation du composant

**Site de documentation** :
Le site qui montre le design system à une personne, Fiche par Fiche, sur `design.webisport.com`. Il est généré depuis la doc du même commit : il ajoute la mise en scène (exemples, visuels, navigation), jamais un second texte. C'est un Support de la Gamme Outils, à l'identité Webisport, qui ne compte pas comme deuxième Support d'un Composant (ADR 0017).
_Avoid_: portail, storybook, doc en ligne, Site public (celui d'un Club)

**Balise d'exemple** :
Le commentaire `<!-- exemple <composant>:<exemple> -->` qu'une Fiche pose dans la rubrique qu'il illustre : le Site de documentation y monte l'exemple, avec son code. Ni GitHub ni l'agent n'en voient d'effet. La première de la Fiche donne l'aperçu en tête de sa page.
_Avoid_: shortcode, story, démo

**Hiérarchie** :
La Fondation du Socle qui ordonne un écran : une seule Information principale, marquée, là où l'on traite une chose ; des Blocs titrés, dans l'ordre agir, contexte, relations, historique ; le contenu rare replié. Elle donne le critère, et chaque Support choisit ce qui est principal sur ses écrans (ADR 0014).
_Avoid_: mise en page, layout

**Information principale** :
Ce que la personne vient traiter sur un écran : la description d'une Tâche, la prochaine action d'un Club. Il y en a une par écran où l'on traite une chose, en tête du contenu et marquée (dans les Outils, par la Carte Mise en avant). Le Support la choisit. Un **écran d'ensemble** (accueil, liste, statistiques, fiche à Onglets) n'en a pas : il s'ouvre sur ses chiffres clés ou sur sa liste.
_Avoid_: contenu principal, information clé

**Repères de clic** :
Ce qui fait voir, sans le deviner, qu'un élément d'un Outil web se clique : le soulignement d'un Lien du contenu, l'indication d'une Carte de chiffres pressable (« Filtrer », « Filtre actif », « Voir »), le Bouton « Actions » d'une ligne de Table. Les entrées de la Barre latérale, les Onglets et les Boutons ont déjà la leur, par leur forme. Règle `click-cue` (#45).
_Avoid_: affordance, call-to-action, indices de clic

**Bloc** :
Une partie titrée d'un écran, qui regroupe ce qui va ensemble (la description, ce qui bloque, le journal). Dans les Outils, une Carte ou une Section repliable porte un Bloc. Un Bloc n'est ni un Composant ni un synonyme de Carte.
_Avoid_: encart

**Pilote** :
Un Support qui éprouve une Gamme sur les préversions du design system, avant la v1. Ses manques deviennent des corrections du design system, et non des contournements dans le Support.
_Avoid_: bêta-testeur, early adopter, Support test

**Rédaction** :
La Fondation des mots : textes d'interface, E-mails, notifications push, messages de l'Assistant. Elle règle le Registre, qui parle, la typographie française et le vocabulaire.
_Avoid_: wording, microcopie, copywriting, ton (une seule de ses parts)

**Registre** :
Le choix entre vouvoyer et tutoyer. Les Supports vouvoient ; seul l'Assistant tutoie la personne qu'il aide.
_Avoid_: ton, tutoiement (pris seul)

**Floor** :
Le niveau des règles qui bloquent toujours, sans Levée possible : accessibilité, honnêteté, identité, Rédaction, emploi d'une Couleur de sujet, dérives sans exception légitime, emploi d'un élément Déprécié.
_Avoid_: règle critique, obligatoire

**Reflex** :
Le niveau des règles qui sont un bon défaut avec de vraies exceptions : elles bloquent, sauf Levée.
_Avoid_: recommandation, convention

**Finish** :
Le niveau des règles de soin, jamais bloquantes.
_Avoid_: bonus, nice-to-have

**Levée** :
L'exception écrite et justifiée à une règle Reflex, à côté de ce qu'elle excepte.
_Avoid_: dérogation, ignore

**Cliquet** :
Le compte, par Support, des infractions aux règles qui existaient avant qu'une règle ou une version du design system n'y entre. Il ne peut que baisser. C'est une dette, pas une Levée.
_Avoid_: baseline, liste d'exceptions

## Composants communs

**Carte** :
Un conteneur seul : fond, filet et rayon. Une carte métier (match, événement, partenaire) n'en est pas une variante : elle porte son propre nom, et se construit sur la Carte.
_Avoid_: tuile, bloc, panneau

**Panneau** :
Le Composant qui montre une fiche le long du bord droit de l'écran : non modal, à côté d'une liste qu'il pousse ; modal, sur le voile, pour une tâche longue. Ce n'est pas une Carte, ni le tiroir de la Barre latérale, ni une Feuille du bas.
_Avoid_: tiroir, drawer, volet, sheet

**Statut** :
Le Composant qui dit l'état d'une chose (payé, en attente, forfait, présent), avec une Couleur de sujet ou neutre, et toujours une icône et un libellé.
_Avoid_: badge, pastille, puce

**Étiquette** :
Le Composant qui classe une chose (secteur d'un partenaire, catégorie du wiki, rôle d'un licencié), sans état ni icône. Il est neutre, ou prend une teinte de classement sans signification, jamais la Teinte du Thème ni une Couleur de sujet. Dans l'app, une valeur dont le Club choisit la couleur la garde en fond.
_Avoid_: badge, tag, catégorie

**Sélecteur de jours** :
Le Composant de l'app qui mène une liste de matchs ou d'événements à une date : un mois, puis un jour. Il reste plus discret que la liste.
_Avoid_: calendrier (le Calendrier mensuel, ou l'écran), Puces de filtre, frise

**Décompte des présences** :
Les trois tuiles d'une carte de match de l'app, présents, en attente, absents. C'est le seul endroit où l'on dit « tuile ».
_Avoid_: Carte de chiffres, Statut, statistiques

**Menu de l'app** :
Le tiroir de droite qu'ouvre la dernière destination de la navigation basse, avec les autres pages de l'app, à plat. Il fait partie du Modèle Enveloppe, et n'est pas le Composant Menu, une liste d'actions qui flotte.
_Avoid_: tiroir seul (celui de la Barre latérale), profil, menu hamburger

**Compteur** :
Le nombre posé sur une icône (panier, entrée de navigation).
_Avoid_: badge, pastille de notification

**Avis** :
Un message qui reste dans la page, au-dessus du contenu qu'il concerne : une Carte blanche au filet et à l'icône de la Couleur de son sujet. Dans une Carte ou une Fenêtre, il perd son relief.
_Avoid_: alerte, bandeau, Annonce (le message bref qui s'efface)

**Étapes** :
Le Composant qui montre où l'on en est dans un formulaire ou un assistant. Dans un formulaire en sections, toutes les étapes se cliquent ; dans un assistant, on avance dans l'ordre.
_Avoid_: stepper, fil d'Ariane, Étape (celle d'un Club dans Webigestion)

**Anneau** :
La forme ronde de la Barre de progression, pour la même information (« 1 sur 3 », « 91 % »). Ce n'est pas un Composant.
_Avoid_: donut, camembert, jauge

## Mots exclus

**Badge** : recouvrait trois choses, le Statut, l'Étiquette et le Compteur. Le design system ne l'emploie plus, ni dans la doc ni dans les noms.

**Déclinaison** : déjà pris par le domaine Webisport, où il désigne une variante d'un produit de la boutique (Product Variant, `webisport-context/GLOSSARY.md`). Le design system ne l'emploie pas, même pour nommer ses couches : il dit Gamme.

**Produit** : désigne dans le domaine un produit de la boutique. Le design system ne l'emploie pas pour nommer une Gamme : il dit Outils.
