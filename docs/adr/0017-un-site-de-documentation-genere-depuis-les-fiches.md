# Un site de documentation généré depuis les Fiches, qui ajoute la mise en scène et jamais un second texte

Les 64 Fiches se lisent bien par un agent, mal par une personne : rien ne s'y voit, le Thème de Club reste abstrait, les renvois (« arbitrage de Victor, #24 ») coupent la lecture, et le dépôt n'a pas de porte d'entrée. Les Pilotes sont en cours : c'est maintenant que l'équipe lit le plus la doc.

**Un site de documentation, sur `design.webisport.com`, est généré depuis les Fiches du même commit. Le même texte sert à la personne et à l'agent ; le site ajoute la mise en scène, jamais un second texte.** Il reprend les principes et le code de celui de Katalyx ([ADR 0018 de Katalyx](https://github.com/KatalyxOrg/katalyx-design/blob/main/docs/adr/0018-un-site-de-documentation-genere-depuis-les-fiches.md)), copiés et adaptés, sans outil commun aux deux dépôts.

Décidé à la spec [Un site de documentation humain du design system](https://github.com/WebisportOrg/webisport-design/issues/78).

## Le cadre

- **`site/` est un paquet privé du workspace** (ADR 0007), jamais publié sur npm : un export statique de Next.js (App Router, TypeScript), servi par GitHub Pages.
- **Une seule version est en ligne, la dernière publiée.** Le workflow `publier` déploie le site au tag, après la Release. Les `0.x` déploient, bien que leur Release soit marquée préversion ; un tag à suffixe (`-rc.N`) ne déploie pas. Un Support resté sur une ancienne version lit la doc de sa version dans son skill.
- **Une `0.x` porte `noindex`**, retiré de lui-même à la `v1.0.0` : ni un Club ni un prospect ne doit tomber sur une préversion.
- **En français, sans cookie, sans mesure d'audience, sans ressource chargée d'un tiers** : polices du paquet, icônes Material Symbols Rounded en SVG dans la page, recherche Pagefind indexée au build et lue dans le navigateur.

## Le site comme Support

- **Gamme Outils, identité Webisport, direction « Club-house »** : on le consulte en travaillant, et seule la Gamme Outils porte aujourd'hui « Club-house ». Il importe le pont Tailwind des Outils et passe `design:check` avec cette Gamme.
- **Il ne compte pas comme deuxième Support.** Il ne fait entrer aucune entrée d'inventaire en P1, et ne rouvre pas la question d'un paquet React (ADR 0011 et 0013) : il montre les Composants, il n'en est pas un consommateur.
- **Néo n'y apparaîtra qu'à un endroit**, dans « Bien démarrer », jamais en tête de page (`neo-placement`). L'Emblème est dans la barre de tête, le logo complet dans le pied de page.

## Ce que le site montre d'une Fiche

Un module (`site/lib/sheet.ts`) prend une Fiche et rend un modèle de page typé ; les pages ne lisent jamais le Markdown. Il découpe les rubriques en blocs, extrait les règles en données, lit les tableaux de jetons, isole « Migration » et réécrit les liens : une Fiche ou des règles vers leur page, le reste vers GitHub, au tag de la version. Il pose aussi les insécables et l'apostrophe typographique, que les Fiches écrivent en caractères simples.

**Il masque l'histoire des arbitrages, que la Fiche garde** :

- une parenthèse qui ne contient que des renvois (ADR, issue, arbitrage). Dès qu'elle porte aussi une information, elle reste entière ;
- les colonnes « Provenance » et « Source », les sous-titres « Tranché » et « Pistes écartées » ;
- ce qu'une Fiche met entre `<!-- provenance:debut -->` et `<!-- provenance:fin -->`, pour une phrase qui raconte d'où vient une valeur. La balise se place à la main : une règle automatique sur la prose perdrait un jour une information.

**Une Fiche peut finir par une rubrique « Migration »**, facultative, sur ce qu'elle remplace. Le site la montre repliée, hors des rubriques numérotées ; l'agent la lit dans le skill comme avant.

Les règles entières de chaque partie ont leur page, `/<partie>/toutes-les-regles/`, où chaque règle a pour ancre l'identifiant que cite `design:check`. `/socle/regles/` est la page de la Fiche « Règles ».

## Ce qui le tient juste

`pnpm verifier` construit le site et le vérifie (`pnpm site:verifier`) : `design:check`, puis les liens et les ancres, puis Playwright et axe sur chaque Fiche et chaque sorte de page. Une Fiche que le module ne sait pas lire fait échouer les tests. Le rendu ne se compare jamais par capture.

## L'habillage

**À consigner** : le choix de Victor entre deux variantes jetables ([#80](https://github.com/WebisportOrg/webisport-design/issues/80)). « Tableau de bord » met la couleur dans la navigation, et chaque rubrique dans une Carte ; « Grand chrome » met la couleur dans le titre, et tout le contenu sur une seule feuille. La structure des pages est la même. D'ici là, le site a un habillage neutre.

## Pistes écartées

- **Astro, Starlight ou Docusaurus** : un thème clé en main contredirait le design system qu'il documente, et le code de Katalyx est en Next.js.
- **Un second texte écrit pour le site** : deux textes divergent, et l'agent et la personne ne liraient plus la même règle.
- **Une doc par version avec un sélecteur, un aperçu du site par PR, une version anglaise, un thème sombre** : hors du besoin de l'équipe aujourd'hui.
- **Une recherche hébergée** : un service extérieur, et un traceur, pour un site statique.
- **Reconnaître seul les phrases d'arbitrage dans la prose** : la règle automatique s'arrête aux parenthèses, où elle se vérifie.

## Conséquences

- Une Fiche et son rendu changent dans la même PR.
- Le site demande un navigateur Playwright en CI et quelques dizaines de secondes de plus à `pnpm verifier`. `pnpm verifier:rapide` sert pendant un ticket, `pnpm site:verifier <fiche>` sur les pages touchées.
- L'enregistrement DNS et GitHub Pages sont à activer par Victor avant la première release qui porte le site (#80).
