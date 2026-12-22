# Sources des tracés de l'identité

Les tracés de ce dossier et de `assets/icones/` sont des SVG écrits à la main par un agent, jamais produits par un modèle d'image ni par un outil de vectorisation automatique (amendement de l'ADR 0010). Ils sont posés sur les Planches à côté de leur source (`pnpm planches`, Planches « Identité » et « Icônes ») pour la validation de Victor (#21).

**Statut : validés** par Victor le 22 décembre 2026 (#71), cône et joueur compris. Un tracé nouveau ou changé n'est validé qu'une fois accepté par Victor.

Le nom Webisport, le logo, l'Emblème et Néo sont réservés (`TRADEMARKS.md`) : la licence MIT ne porte pas sur ces fichiers.

## Tracés

| Fichier | Source relevée | Méthode |
|---|---|---|
| `embleme.svg` | `webisport-studio/brand/logos/emblem.png` (800 × 800, détouré du logo) | Bords de chaque bande et centre, axes et angle de chaque point relevés sur la source, puis courbes de Bézier et ellipses écrites à la main ; écart jugé par superposition. |
| `logo.svg` | `webisport-studio/brand/logos/logo.png` (684 × 684) | Rayons du liseré, du disque et de l'anneau, contours du bouclier, place de l'Emblème et angle de chaque lettre relevés sur la source. Les lettres sont les contours de Montserrat (voir plus bas), posées une à une sur leur arc. |
| `neo.svg` | `webisport-studio/productions/2026-10-mascotte-presentation/build/mascotte.html` | Le SVG du Studio, déjà écrit à la main, repris trait pour trait. L'image `emblem.png` y est remplacée par le tracé de `embleme.svg` ; l'ombre portée (une ellipse noire translucide) est retirée ; l'encre du visage `#242424` devient `color.ink.dark`. |
| `neo-membres-bleu-nuit.svg` | `neo.svg` | Les bras, les jambes et les mains passent de `color.webisport.light` à `color.webisport.night`, pour les fonds clairs (ADR 0010). Rien d'autre ne change. |

## Le lettrage du logo

« WEBISPORT » et « SOLUTIONS DIGITALES » sont composés en Montserrat, graisse 900 (Black). Leurs contours sont tirés de la police, pas d'une image :

- police : Montserrat, version 8.000, fichier variable `Montserrat-VariableFont_wght.ttf` (celui des polices du système du poste de l'agent, distribution de Google Fonts), SHA-256 `e5b1a3fbac6e5bf9f20860f9a254abe39240439f445568d8cd37482789e5dcac` ; la police n'est pas versionnée ici, seuls ses contours le sont, dans `logo.svg` ;
- licence : SIL Open Font License 1.1, qui permet de tirer un logo des contours d'une police ;
- extraction : fontTools 4.66.1, instance `wght = 900`, contours en unités de la police (1 000 par cadratin, capitale de 700), axe vertical retourné ;
- pose : le pied de « WEBISPORT » sur le cercle de rayon 237,5 centré sur le logo ; la tête de « SOLUTIONS DIGITALES » vers le centre, son pied sur un arc de rayon 276 centré 16 unités plus bas, ses lettres resserrées à 90 % comme dans la source.

## Les glyphes métier

Six glyphes de `assets/icones/` (score, classement, convocation, maillot, terrain, résultats) redessinent ceux de `WebisportIcons`, l'ancienne police de l'app ; chaque fichier nomme le sien. Deux n'ont pas d'ancien glyphe : Material Symbols Rounded n'a ni cône ni joueur au ballon, et « Club-house » les demande pour le menu (#63).

| Fichier | Emploi | Source | Méthode |
|---|---|---|---|
| `cone.svg`, `cone-plein.svg` | les Entraînements | aucune : un cône d'entraînement, sa bande et sa plaque, composés de mémoire | Droites et rectangle posés sur la grille de 24, trait de 2 ; en plein, le cône et la plaque en aplat, la bande évidée. Jugé à 24 et 48 px, à côté de la famille. |
| `joueur.svg`, `joueur-plein.svg` | les Stages | aucune : un joueur en course, le ballon au pied, composé de mémoire ; la tête pleine suit `directions_run` de Material Symbols Rounded, dont aucun tracé n'est repris | Lignes brisées et cercles posés sur la grille de 24, trait de 2 ; en plein, le buste et le ballon en aplat. Jugé à 24 et 48 px, à côté de la famille. |

Leur validation se fait à la relecture de la 0.12.0 (#71).

## Ce que l'usine en tire

`pnpm design:tokens` (`chaine/identite.ts`) copie ces tracés dans `packages/design/identite/`, identifiants préfixés, et décline le logo :

| Sortie | D'où |
|---|---|
| `logo.svg` | le logo sur fond clair : `logo.svg` sans son liseré, recadré sur le disque |
| `logo-fond-sombre.svg` | `logo.svg` tel quel : son liseré blanc détache le disque bleu d'un fond foncé |
| `logo-mono.svg` | une seule encre (`color.ink.dark`), les blancs évidés |
| `logotype.svg` | « WEBISPORT » en ligne, avec les lettres du logo, en `color.webisport.blue` |
| `logo-email.png` | le logo sur fond clair, rendu par resvg à 320 px de large sur le papier des E-mails, sans transparence |
| `embleme.svg`, `neo.svg`, `neo-membres-bleu-nuit.svg` | copiés |

Un tracé ne porte que les couleurs de l'identité Webisport et les deux encres du Socle ; l'usine refuse d'écrire sinon.
