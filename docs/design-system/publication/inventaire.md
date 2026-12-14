# Inventaire de la Publication

La liste des Composants et des Modèles de la Gamme Publication, et leur priorité, écrite à la main : c'est sa source. Elle reprend la forme de l'ADR 0011 et les règles de l'[ADR 0012](https://github.com/WebisportOrg/webisport-design/blob/main/docs/adr/0012-inventaire-de-depart-des-gammes.md), décidées à la Question [Inventaire de départ des Gammes Outils et Publication](https://github.com/WebisportOrg/webisport-design/issues/13).

## Comment le lire

- **Supports** : les Sites publics du club, chaque forme de contenu de `webisport-studio` (tutoriel, film, visuel, présentation, document), et webisport.com. webisport.com ne migre qu'après la v1 : il ne fait entrer aucune entrée en P1.
- **P1** : la Fiche passe Spécifiée avant le code du Pilote qui en a besoin, et Prête à `v1.0.0`. Une entrée est P1 si elle existe déjà dans deux Supports de la Publication, ou si un second Support de la Publication l'emploiera avant la v1. Le **rang** donne l'ordre des Fiches.
- **P2** : listée, sans Fiche. **P3** : candidate.
- **Identifiant** : décliné en `.ws-<identifiant>` dans le CSS du plugin et du Studio, `<Identifiant>` dans Remotion.
- **Plateformes** : où l'entrée doit exister. `php` pour le Site public, `remotion` pour les films et les tutoriels, `html` pour les visuels, les documents et les présentations rendus en image ou en PDF. Le code partagé du Studio vit dans `webisport-studio`, jamais dans le paquet. Un Modèle n'est jamais livré en code.
- **Thème** : le rôle du Thème de Club employé, sur un Support ou un contenu consacré à un Club ; sinon les valeurs de Webisport (ADR 0010). `chrome`, `accent`, `dérivé` ou `—`, comme dans l'inventaire des Outils.

## P1

| Rang | Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |
|---|---|---|---|---|---|---|---|
| 1 | Composant | Bandes | `Bands` | php, remotion, html | P1 | chrome, accent | `StripeWipe`, `StripeBar`, `Bands`, `BandsLogo`, `.stripe`, `.cover .stripes`, les rayures de `mascotte.html` : le motif redessiné cinq fois. |
| 1 | Composant | Boîte de chiffres | `NumberBox` | php, remotion, html | P1 | chrome | `.webisport-match__score`, `matchCenter`, les chiffres animés des films. |
| 1 | Composant | Titre de section | `SectionTitle` | php, html | P1 | accent | `.webisport-section-head`, `.webisport-section-title`, `.webisport-heading` ; trait oblique à l'accent. |
| 1 | Composant | Surtitre | `Kicker` | php, remotion, html | P1 | — | `.kicker`, recodé dans trois productions ; les surtitres des cartons. |
| 1 | Composant | Mention « Propulsé par Webisport » | `PoweredBy` | php, remotion, html | P1 | — | « Envoyé via Webisport », les pieds faits main. |
| 2 | Composant | Carte de match | `MatchCard` | php, html | P1 | chrome | `.webisport-site .webisport-match*` (`matchCard`, `matchRow`, `matchParts`), `.webisport-public-match*`, le visuel de match fait main. P1 à condition que le Pilote Studio livre un visuel de match de FC Carros avant la v1 ; sinon P3. |
| 2 | Composant | Tableau | `Table` | php, html | P1 | — | Les tableaux à filets du Journal, les tableaux des documents. Chiffres en Fjalla One `tnum`. |
| 3 | Composant | Carton de titre | `TitleCard` | remotion | P1 | chrome, accent | `.carton`, `Card` (Kinetic), `Title`, `Word`, `Stack`, `Stamp`, `SloganLine`. |
| 3 | Composant | Carton de fin | `EndCard` | remotion | P1 | chrome | Les quatre `EndCard` et `Finale`. Néo et logo pour Webisport ; Écusson et « Propulsé par Webisport » pour un Club. |
| 3 | Composant | Cadre d'appareil | `DeviceFrame` | remotion, html | P1 | — | `Phone`, `Phone3D`, `PhoneMesh`, `PhoneScreen`, `Browser`, `Window3D`, `LaptopMesh`, `.notch` : les cinq cadres de téléphone. |
| 3 | Composant | Sous-titres | `Subtitles` | remotion | P1 | — | `Subtitles`, `srt.py`, `srt3.py` ; incrustés et en fichier SRT. |
| 3 | Composant | Mention de démonstration | `DemoLabel` | remotion, html | P1 | — | `MockupLabel` et ses copies, `DemoTag`. Floor « rien d'inventé » : tout contenu qui montre une donnée fictive, une voix ou une image de synthèse la porte. |
| 4 | Modèle | Enveloppe du Club | — | — | P1 | chrome | L'en-tête et le pied du Site public : chrome, Écusson à cheval, contenu au coin de 24, pied « Propulsé par Webisport ». |
| 4 | Modèle | Affiche | — | — | P1 | chrome, accent | Le bloc « prochain match » de l'accueil, la variante `band` des Matchs, les ouvertures des films, le visuel carré « Jour de match ». Un seul par page d'accueil (ADR 0010). |
| 4 | Modèle | Page Journal | — | — | P1 | — | Les pages d'article du Site public, les documents du Studio : une colonne de lecture, des tableaux à filets. |

## P2

| Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |
|---|---|---|---|---|---|---|
| Composant | Bouton | `Button` | php | P2 | chrome | `.webisport-button` ; porté par le kit Elementor verrouillé sur le Site public, jusqu'à webisport.com. |
| Composant | Tiers inférieur | `LowerThird` | remotion | P2 | chrome, accent | Aucun encore ; les tutoriels en auront besoin. |
| Composant | Puces | `Chips` | remotion | P2 | — | `Chips`, `Chip`, `ChipList` des films. |
| Composant | Figure | `Figure` | php, html | P2 | — | Les captures légendées. |
| Modèle | Vidéo | — | — | P2 | — | Carton de titre, scènes, carton de fin. |
| Modèle | Diapositive | — | — | P2 | — | Les présentations. |

## P3

| Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |
|---|---|---|---|---|---|---|
| Composant | Carte d'événement | `EventCard` | php | P3 | — | `.webisport-event*` ; seul le Site public l'emploie, en attendant webisport.com. |
| Composant | Carte de partenaire | `PartnerCard` | php | P3 | — | `.webisport-partner*`. |
| Composant | Classement | `Ranking` | php | P3 | — | Aucun encore sur le Site public. |
| Composant | Galerie | `Gallery` | php | P3 | — | `.webisport-gallery`. |

## Hors inventaire

- **Le Site public** : les widgets Elementor (Bannières, Matchs, Événements, Partenaires, Entraînements) restent son code et se bâtissent sur les Composants.
- **Le Studio** : le ballon 3D, `Words`, `Burst`, `Rings`.
- **Les E-mails du club** : leur bouton, leur bloc de code et leur filet sont décrits dans leur Fiche du Socle.

## Retirés

| Élément | Remplaçant |
|---|---|
| Le rendu `.webisport-public-*` des shortcodes | Le rendu des widgets |
| Les polices copiées dans chaque production | Les polices du paquet |
| `lib/brand.ts` recopié | Les jetons du paquet |
