---
nom: Pagination
statut: Spécifiée
identifiant: [Pagination]
plateformes: [php, react]
theme: []
resume: La navigation entre les pages d'une Table, avec l'étendue affichée, la page courante, ses voisines et le reste élidé.
---

# Pagination

## Usage

La Pagination fait passer d'une page de lignes à l'autre, sous une [Table](table.md).

- Elle se pose sous la Table, séparée d'elle par `space-12`, dans le Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md).
- Une seule page : elle ne se rend pas, sauf l'étendue (« 146 Clubs »), qui reste.
- Une liste qui se lit d'un trait, du plus récent au plus ancien, sans y revenir (le [Fil daté](fil-date.md) d'une fiche), charge la suite par un [Bouton](bouton.md) « Afficher les notes plus anciennes », pas par une Pagination.
- Elle n'existe pas dans l'app : une liste de l'app charge sa suite au défilement.

## Anatomie

1. **Navigation** : un `<nav>` nommé « Pagination », sur toute la largeur de la Table.
2. **Étendue** : à gauche, ce que montre la page et le total (« 26 à 50 sur 146 Clubs »), en DM Sans, `font-size-body-dense`, `text-muted`.
3. **Nombre de lignes par page** (facultatif) : une [Liste de choix](liste-de-choix.md) compacte, « Lignes par page », entre l'étendue et les pages (arbitrage de Victor, #24 ; la Pagination le garde parce qu'il change ce qu'elle compte).
4. **Précédente**, **Suivante** : aux deux bouts de la liste des pages, une icône (`chevron_left`, `chevron_right`) et leur libellé visible, en DM Sans (`font-text`), `font-weight-semibold`, `font-size-body-dense` et `line-height-body-dense`, en casse normale (le libellé d'un contrôle, arbitrage de Victor, #24) ; le libellé se masque en variante étroite, et reste lu.
5. **Pages** : la première, la dernière, la courante et ses deux voisines, en Fjalla One (`font-display`) avec `tnum`, `font-size-label` et `line-height-label` (le rôle reste aux numéros, arbitrage de Victor, #24), dans des cases carrées de la hauteur compacte du Bouton, `control-height-compact` (32 px, voir [Bouton](bouton.md)), à rayon `radius-control`.
6. **Élision** : « … » à la place des pages omises, en `text-muted`, masquée au lecteur d'écran.

## Variantes

- **Avec pages** : l'étendue, Précédente, les pages et l'élision, Suivante. Le nombre de cases montrées est fixe (sept au plus : la première, une élision, trois pages, une élision, la dernière), pour que la largeur ne saute pas d'une page à l'autre.
- **Étroite** : quand sa largeur passe sous 480 px, mesurée par une requête de conteneur, le seuil de ce qui seulement s'empile, le même que la Barre de filtres (arbitrage de Victor, #24), elle ne garde que Précédente et Suivante en icônes nommées, et entre elles « Page 3 sur 12 » ; l'étendue passe au-dessus, sur sa propre ligne.

<!-- exemple pagination:avec-pages -->

<!-- exemple pagination:lignes-par-page -->

<!-- exemple pagination:etroite -->

<!-- exemple pagination:une-page -->

## États

| Élément | État | Rendu |
|---|---|---|
| Page | repos | texte `text`, sans fond ni contour |
| Page | survol | fond `surface`, qui se détache du fond de l'écran |
| Page courante | — | contour de 1 px `field-border`, fond `surface`, texte `text` ; `aria-current="page"` ; elle n'est pas un lien |
| Précédente, Suivante | repos | icône et libellé `text`, sans fond |
| Précédente, Suivante | survol | fond `surface` |
| Précédente sur la première page, Suivante sur la dernière | désactivé | texte et icône `text-muted`, fond `background`, contour tireté de 1 px `field-border` (le désactivé du Bouton) |
| Page, Précédente, Suivante | focus | anneau double `focus` et `focus-backing`, instantané |

La page courante se distingue par son cadre, pas par la couleur (`meaning-by-color-alone`) : la Pagination ne prend aucun rôle du Thème, et aucun aplat de chrome. Fjalla One n'a qu'une graisse : la graisse ne la distingue pas non plus.

<!-- exemple pagination:etats -->

## Comportement

- **Des liens** : chaque page est un lien vers l'URL de la page (`?paged=4` dans le tableau de bord, le paramètre de page de Webigestion), avec le tri et les filtres. Un retour arrière ramène à la page d'avant, et une page se partage. Avec un script, le lien recharge la Table sans recharger l'écran, et l'URL suit (`history.pushState`).
- **Après un changement de page** : la Table est ramenée en haut si son haut est sorti de l'écran, sans défilement animé sous le mouvement réduit ; le focus va à la légende de la Table (`tabindex="-1"`), et la zone `role="status"` dit « Page 4 sur 12 ». C'est la seule règle du changement de page ; la [Table](table.md) et le Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md) y renvoient. Le focus ne reste pas sur le lien pressé : la page courante cesse d'être un lien, et les liens se recomposent autour d'elle, si bien que le focus se perdrait ; à la légende, la personne repart du début du nouveau contenu, comme après le rechargement d'une page sans script, et le lecteur d'écran lit la Table qu'elle vient d'ouvrir.
- **Lignes par page** : changer le nombre ramène à la première page, et vit dans l'URL.
- **Bornes** : une page demandée au-delà de la dernière (un filtre qui a réduit le total) ramène à la dernière.
- **Mouvement** : aucun.

## Rédaction

- **Règle** · Reflex · relecture : l'étendue dit les lignes montrées, le total et l'objet (« 26 à 50 sur 146 Clubs »), pas « Page 3 sur 12 (146 total) ».
- **Règle** · Reflex · relecture : les liens disent « Précédente » et « Suivante », accordés à « page », et se nomment en entier pour le lecteur d'écran (« Page précédente », « Page 4 »).
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un total formaté (« 1 284 Clubs ») sépare ses milliers par U+00A0, jamais U+202F.
- **Règle** · Reflex · relecture `template-arrow` : pas de flèche typographique collée au libellé (« Suivant → ») ; l'icône `chevron_right` est une icône à part, décorative.

## Accessibilité

**Critères RGAA** (4.1.2) : 6.1 (liens explicites), 12.6 (zones de regroupement), 7.1, 7.3 (scripts et clavier), 7.5 (messages de statut), 10.7 (focus visible), 3.1, 3.2, 3.3 (couleur et contrastes).

- **Repère** : `<nav aria-label="Pagination">`, et dedans une liste `<ul>` de liens ; s'il y a deux Tables paginées dans l'écran, chaque `<nav>` se nomme par sa Table (« Pagination des Clubs »).
- **Noms** : un lien de page se nomme « Page 4 » (`aria-label`), son texte visible n'étant que le chiffre ; Précédente et Suivante se nomment « Page précédente » et « Page suivante », même quand leur libellé est masqué (`icon-button-without-name`).
- **Page courante** : `aria-current="page"` sur la page courante, qui n'est pas un lien ; le cadre la double à l'œil.
- **Désactivé** : Précédente sur la première page n'est pas un lien (`<a>` sans `href`, `aria-disabled="true"`), hors de l'ordre de tabulation, et reste en place pour que la largeur ne saute pas.
- **Élision** : « … » porte `aria-hidden="true"`.
- **Cibles** : chaque case fait `control-height-compact` de côté (32 × 32 px), au-dessus de `target-pointer`.

| Touche | Effet |
|---|---|
| Tab, Maj+Tab | passe d'un lien de page à l'autre, de Précédente à Suivante |
| Entrée | va à la page |

<!-- jetons:debut pagination-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | page, Précédente, Suivante, repos | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | page courante, survol | `surface` | 4,5:1 | 17,33:1 | oui |
| `field-border` | page courante, cadre | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | page courante, cadre, sur le fond de l'écran | `background` | 3:1 | 3,23:1 | oui |
| `text-muted` | étendue, élision | `background` | 4,5:1 | 5,56:1 | oui |
| `text-muted` | désactivé | `background` | 4,5:1 | 5,56:1 | oui |
| `focus` | focus | `background` | 3:1 | 15,57:1 | oui |
<!-- jetons:fin -->

La Pagination se pose sur le `background` du contenu, sous le cadre de la Table. Le désactivé est exempt de contraste (WCAG 1.4.3) ; il tient pourtant 4,5:1, et le tireté le distingue sans la couleur. Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : mettre la page dans l'URL, pour qu'un retour arrière y ramène.
- **À éviter** · Floor · lint `icon-button-without-name` : une flèche sans nom pour la page suivante, en variante étroite.
- **À faire** · Reflex · relecture `aligned-figures` : des numéros de page en Fjalla One avec `tnum`, pour une largeur stable.
- **À éviter** · Reflex · relecture : marquer la page courante par l'aplat de chrome ou la seule couleur ; elle prend son cadre et `aria-current`.
- **À faire** · Reflex · relecture : écrire l'étendue avec l'objet (« 26 à 50 sur 146 Clubs »).
- **À éviter** · Floor · lint `deprecated-element` : garder `.webisport-pagination` et ses boutons `.webisport-btn-small` à la migration d'une section.

## Jetons consommés

<!-- jetons:debut pagination-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le fond sous la Pagination, le désactivé |
| `surface` | `#fcfdfe` | le fond de la page courante, le survol |
| `text` | `#15191e` | les numéros, Précédente et Suivante |
| `text-muted` | `#56616e` | l'étendue, l'élision, le désactivé |
| `field-border` | `#7a8796` | le cadre de la page courante, le tireté du désactivé |
| `font-display` | `"Fjalla One", sans-serif` | les numéros de page, avec `tnum` |
| `font-text` | `"DM Sans", sans-serif` | l'étendue, Précédente et Suivante |
| `font-size-label` | 13 px | les numéros |
| `line-height-label` | 16 px | les numéros |
| `font-weight-semibold` | 600 | Précédente et Suivante |
| `font-size-body-dense` | 14 px | l'étendue, Précédente et Suivante |
| `line-height-body-dense` | 20 px | l'étendue, Précédente et Suivante |
| `space-4` | 4 px | l'écart entre deux cases |
| `space-8` | 8 px | l'écart entre une icône et son libellé |
| `space-12` | 12 px | l'écart avec la Table, l'écart entre l'étendue et les pages |
| `radius-control` | 4 px | les cases |
| `control-height-compact` | 32 px | le côté d'une case |
| `target-pointer` | 24 px | la cible minimale |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Sur quoi il repose |
|---|---|---|---|
| React | `Pagination` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<nav>`, `<ul>` et `<a>` natifs, le lien du routeur de Webigestion ; la Liste de choix du nombre de lignes sur `<select>` (ADR 0013) |
| PHP | `.ws-pagination` | le plugin | le même balisage, des liens `?paged=` ; le script n'ajoute que le chargement sans rechargement de l'écran |

La Pagination n'existe pas dans Flutter.

## Migration

La Pagination remplace `render_pagination`, `WSDashboard.renderPagination` et ses cinq copies locales (`footclub-members.js` et les autres), qui ne proposent que « Précédent » et « Suivant » après « Page 3 sur 12 (146 total) ». Le nombre de lignes par page vient de `renderPagination`.
