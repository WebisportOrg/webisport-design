# Le tableau de bord actuel, écran par écran

Rapport de la Question [Capturer le tableau de bord actuel sur une planche](https://github.com/WebisportOrg/webisport-design/issues/58), sur la Carte [remanier la direction visuelle sur le modèle du tableau de bord](https://github.com/WebisportOrg/webisport-design/issues/57). Branche jetable `research/tableau-de-bord-actuel`, jamais fusionnée.

- **La planche** : [`tableau-de-bord-actuel/planche.html`](tableau-de-bord-actuel/planche.html). Elle couvre les 28 sections, chacune sous trois Thèmes à 1 440 px et à 390 px. Chaque écran porte ses procédés, la règle que chacun enfreint et ses mesures.
- **Les captures** : `tableau-de-bord-actuel/captures/<Thème>/<section>-<largeur>.webp`, 168 images, et `audit.json`, les mesures relevées dans la page.
- **Les outils** : `tableau-de-bord-actuel/outils/`. On y trouve la capture (`capture.mjs`), la pose du Thème (`set-theme.sh`), l'historique du CSS (`historique-css.py`) et la planche (`planche.py`).

La planche relève et ne trie pas : le tri « wow à garder / dérive à retirer / à rejuger » revient à la Question [Trier les procédés du tableau de bord : wow, dérive, à rejuger](https://github.com/WebisportOrg/webisport-design/issues/59).

## Ce qui a été capturé

- **Plugin** : 1.2.50, au commit `ed8bcadc` épinglé dans `webisport-hosting/base/Dockerfile`. C'est la version de la Démo foot en ligne (vérifié par `wsdemo.py`). La pile locale tournait jusque-là le plugin de la PR #168 (Coquille, Accueil et Inscriptions déjà migrés). Elle a été reconstruite sur la release.
- **Données** : la pile de test de `webisport-hosting` (`make demo CLUB=webifoot`), restaurée depuis le snapshot de la Démo foot du 13/12/2026.
- **Compte** : Camille Dirigeant, compte fictif, qui a reçu localement le rôle administrateur pour voir « Couleurs et Écusson » et « E-mails ». La barre d'outils de WordPress est masquée sur les captures.
- **Thèmes** : chaque Thème résolu est posé par `wp webisport club-theme set`, c'est-à-dire par le chemin qu'a suivi la démo en ligne. Les vecteurs viennent de la règle v2, celle que connaît le plugin 1.2.50.
  - **Démo foot** : le Thème de la démo en ligne, comme repère.
  - **Jaune et bleu nuit** : le Club jaune.
  - **Vert et blanc** : le Club vert et blanc.
  - À la fin, la pile est remise sous le Thème Démo foot.
- **Masques** (ADR 0004) : les noms, e-mails et identifiants des quatre comptes réels et les noms d'équipes réelles (données FFF publiques des Matchs) sont remplacés par █████ dans la page avant chaque capture. Seuls l'Accueil (bloc « Points à vérifier ») et Convocations en portaient.
- **Limites** :
  - Compétitions FFF montre son état d'erreur, faute de clé de l'API des matchs en local.
  - La Barre latérale est fixe : sur les captures pleine page, elle ne couvre que le premier écran.
  - Les captures pleine page sont coupées à 3 200 px de haut (1 440) et à 5 200 px (390).

## Ce que montrent les trois Thèmes

- **Seul le chrome sert.** Il fait la Barre latérale, le Bouton principal, les liens, l'Onglet actif et les teintes. L'accent n'apparaît dans aucune section Vuexy : aucune variable d'accent dans `assets/dist/css/dashboard/`.
- **Jaune et bleu nuit** : tout passe au bleu nuit. Le jaune, Couleur principale du Club, n'apparaît sur aucun écran.
- **Vert et blanc** : le vert du Club se confond avec le vert de succès (Statut « Payé », barre de recouvrement, filet de la Carte « Encaissé », Bouton « Marquer récupéré »).

## Les procédés

| Procédé | Où | Règles enfreintes | Indice Git |
|---|---|---|---|
| Couleur du Club en aplat et en texte | Barre latérale, Bouton principal, liens, Onglets, Étiquettes | conforme pour la Barre latérale et le Bouton principal ; `manual-role-override` pour les nuances calculées hors du Thème résolu | juin 2026 (`92d200bb`) |
| Teintes à 16 % | Statuts, Étiquettes, Onglets, pastilles, Puces | `hardcoded-color`, `manual-role-override` | 0 avant juin, 43 le 7 juin, 59 aujourd'hui |
| Ombres floues (relief doux) | toutes les Cartes, Boutons pleins, Bouton « Assistant » | `gradient-or-glow`, `hard-shadow-misused` | 1 en mars (Vuexy), 19 en juin, 40 aujourd'hui |
| Cartes de statistiques égales | Accueil (6), Musée (5), Partenaires (4) | `card-kit`, `one-main-information`, ADR 0005 (Bande de chiffres) | dès janvier (`webisport-stat-card`) |
| Icônes sur pastille teintée | Cartes de statistiques, états « en cours de développement », étapes | `icon-on-tinted-disc`, `foreign-icon-family` | dès janvier, teinte du Club en juin |
| Aération | écarts et retraits de 24 px, lignes de Table hautes | ADR 0005 (« dense »), `hardcoded-spacing` | progressif |
| Rayons variés et pilules | 2, 6, 9, 12 px et pilules | `hardcoded-radius` | pilules : 8 en mars, 66 aujourd'hui |
| Typographie Vuexy | Public Sans partout, capitales espacées, montants en Public Sans | `foreign-font`, `spaced-capitals`, `aligned-figures`, ADR 0005 (corps ≥ 13 px) | textes < 13 px : 25 en mars, 115 aujourd'hui |
| Deux familles d'icônes | Tabler, Dashicons | `foreign-icon-family` | dès janvier |
| Couleurs d'état Vuexy en décor | barres du Parcours, filets, Étiquettes de type, Bouton vert | `hardcoded-color`, Fiche Bouton, `meaning-by-color-alone` (Convocations) | couleurs en dur : 172 en mars, 702 aujourd'hui |
| Graphiques | anneaux, barres multicolores, aires dégradées (Partenaires) | `gradient-or-glow`, `hardcoded-color` | Accueil refait le 4 juin |
| Boutons flottants | « Assistant » ; à 390 px, la discussion de Better Messages | `gradient-or-glow` | Assistant : 25 septembre |
| Tenue à 390 px | en-têtes et Tables qui débordent, libellés sur trois lignes | Fiches En-tête de page et Table | — |

Seule « Couleurs et Écusson », migrée par le Pilote, suit le Socle : Fjalla One, DM Sans, rayons 4 et 8, Avis. C'est l'exemple du rendu « trop plat », au milieu de la Coquille Vuexy.

## L'historique du CSS

Le CSS est celui de `assets/dist/css/dashboard/`, sans `tabler-icons.css`. Mesures de `outils/historique-css.py` :

| Mesure | janv. (`065719c7`) | Vuexy, 9 mars (`81625c38`) | couleur du Club, 7 juin (`92d200bb`) | 1er juil. | 31 oct. | 1.2.50 (`ed8bcadc`) |
|---|---|---|---|---|---|---|
| Lignes | 821 | 4 833 | 10 890 | 12 909 | 21 207 | 21 893 |
| Ombres floues | 2 | 1 | 19 | 20 | 38 | 40 |
| Teintes du Club | 0 | 0 | 43 | 45 | 59 | 59 |
| Emplois de la couleur du Club | 15 | 26 | 164 | 186 | 338 | 346 |
| Dégradés | 1 | 5 | 8 | 9 | 11 | 11 |
| Animations | 0 | 5 | 17 | 18 | 26 | 26 |
| Rayons ≥ 12 px | 0 | 0 | 0 | 2 | 8 | 9 |
| Pilules | 5 | 8 | 22 | 34 | 65 | 66 |
| Textes < 13 px | 3 | 25 | 47 | 57 | 113 | 115 |
| Couleurs en dur | 24 | 172 | 282 | 396 | 689 | 702 |

Les repères :

- Le tableau de bord naît en janvier, déjà avec des Cartes de statistiques à icône sur pastille.
- Il prend le style Vuexy le 9 mars (« Consolidated Vuexy Design System »). Ce style n'a alors presque pas d'ombre floue, et aucune couleur du Club.
- La couleur du Club entre le 7 juin avec `Webisport_Dashboard_Theme`. Les teintes et les ombres floues arrivent avec elle, d'un coup.
- Le CSS double ensuite, de juillet à octobre. Les pilules, les grands rayons, les petits textes et les couleurs en dur suivent cette croissance.
- Les variables `--ws-*` ont été renommées `--wsd-*` le 20/12 (`794fb8e0`). Les mesures comptent les deux noms.

C'est un indice pour repérer la dérive, pas un verdict.

## À effacer après usage

Le snapshot, les médias et les fichiers privés de la démo (`~/webisport-local/webifoot/`) contiennent les comptes réels. On les efface avec `make down` dans `webisport-hosting`, puis `rm -rf ~/webisport-local/webifoot`.
