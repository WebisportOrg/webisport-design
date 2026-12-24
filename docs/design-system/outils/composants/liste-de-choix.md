---
nom: Liste de choix
statut: Spécifiée
identifiant: [Select]
plateformes: [flutter, php, react]
theme: []
resume: Fait choisir une seule valeur dans une liste fermée, repliée dans un contrôle de la hauteur d'un Champ.
---

# Liste de choix

## Usage

La Liste de choix fait choisir une valeur dans une liste fermée : un sport, un Équipier, une origine, un pays, un groupe. Elle part du `<select>` natif (ADR 0013), qui tient seul le clavier, la recherche par lettre et le lecteur d'écran.

- **Deux à cinq options qu'on gagne à voir toutes** (Oui ou Non, un mode de paiement) prennent le [Choix unique](choix-unique.md) : une Liste de choix les cache derrière un clic.
- **Plusieurs valeurs** : des [Cases à cocher](case-a-cocher.md) pour quelques options, des [Puces de filtre](puces-de-filtre.md) dans une Barre de filtres, le [Choix multiple](choix-multiple.md) au-delà. La Liste de choix n'a jamais de `multiple`.
- **Une action** (« Changer l'Étape », « Lancer un Agent ») n'est pas un choix : elle va dans un [Menu](menu.md), derrière un Bouton.
- **Une date connue au mois** prend la variante mois du [Champ](champ.md), faite de deux Listes de choix.

## Anatomie

1. **Libellé** : relié, au-dessus, comme celui du [Champ](champ.md) ; toujours visible.
2. **Contrôle** : un `<select>` natif sans apparence du système (`appearance: none`), sur `surface`, au filet de 1 px `field-border`, au rayon `radius-control`, de la même hauteur que le Bouton (`control-height`, 40 px, sur le web ; `control-height-compact`, 32 px, en compact ; `target-touch`, 48 px, dans l'app), avec une marge intérieure de `space-12` à gauche et la place du chevron à droite. La valeur choisie est en `text`, à la taille de la saisie du Champ.
3. **Chevron** : l'icône `expand_more` de 20 px, `text-muted`, à `space-8` du bord droit, décorative.
4. **Invite** (facultative) : une première option qu'on ne peut pas choisir (« Choisir un sport »), en `text-muted` tant qu'elle est affichée.
5. **Liste ouverte** : celle du navigateur ou du système pour la variante simple ; pour la variante à recherche, une liste dessinée (voir Variantes).
6. **Aide** et **erreur** : sous le contrôle, comme celles du Champ.

## Variantes

| Variante | Élément | Emploi |
|---|---|---|
| **simple** (défaut) | `<select>` natif | jusqu'à 15 options, le seuil de Katalyx (au-delà, chercher une option par sa première lettre ne suffit plus) |
| **à recherche** | un champ qui filtre une liste à la frappe (`Combobox` de Base UI en React) | au-delà : un pays, un Club parmi tous, un Membre |
| **compacte** | l'une ou l'autre, à `control-height-compact` (32 px) | la Barre de filtres, une ligne de Table |

<!-- exemple liste-de-choix:simple -->

<!-- exemple liste-de-choix:recherche -->

<!-- exemple liste-de-choix:compacte -->

La **liste ouverte à recherche** se pose sous le contrôle, à sa largeur au moins, sur `surface`, au relief `shadow-soft`, au filet de 1 px `line` et au rayon `radius-card`, comme le [Menu](menu.md) ; elle défile au-delà de huit options visibles. L'option survolée ou atteinte au clavier prend le fond `background` ; l'option choisie porte l'icône `check` à gauche et la graisse `font-weight-semibold`. Quand rien ne correspond, une ligne en `text-muted` le dit (« Aucun pays ne contient « zé » »).

Des options se rangent en groupes nommés (`<optgroup>`) quand la liste a des familles (les groupes d'une saison, par catégorie). Une option visible qu'on ne peut pas choisir (`disabled`) dit pourquoi dans son libellé (« U13 (complet) »).

## États

| État | Rendu |
|---|---|
| Repos | fond `surface`, filet `field-border`, valeur en `text`, ou invite en `text-muted` |
| Survol | le filet passe à `text` |
| Focus | anneau `focus` et contre-anneau `focus-backing`, instantané |
| Ouverte | la liste du système (simple), ou la liste dessinée (à recherche) ; le contrôle garde son focus |
| Erreur | filet `error`, message d'erreur dessous avec son icône, `aria-invalid="true"` |
| Désactivée | fond `background`, bordure tiretée de 1 px `field-border`, valeur en `text-muted` ; `disabled` natif |

<!-- exemple liste-de-choix:etats -->

<!-- exemple liste-de-choix:ouverte -->

## Comportement

- **Choix** : au clavier (flèches, première lettre, Entrée) ou au pointeur, par le navigateur pour la variante simple.
- **À recherche** : la saisie filtre les options qui la contiennent, sans tenir compte des accents ni de la casse (« zelande » trouve « Nouvelle-Zélande ») ; les flèches parcourent la liste filtrée, Entrée choisit, Échap referme et rend la valeur d'avant. Quitter le champ sans choisir garde la valeur d'avant : la saisie n'est jamais une valeur.
- **Contrôlée ou non** : `value` et `onChange`, ou `defaultValue`. Avec une invite et sans valeur, l'invite est affichée au départ ; une fois une valeur choisie, on ne revient à l'invite que si la Liste est facultative, par une option « Aucun » ou « Aucune ».
- **Changement** : choisir une valeur ne lance jamais une action ni ne change d'écran (WCAG 3.2.2) ; dans une Barre de filtres, la liste filtrée se met à jour sur place.
- **Toucher** : dans l'app, la liste s'ouvre en menu sous le contrôle ; chaque option fait au moins `target-touch` de haut.
- **Mouvement** : la liste dessinée paraît et disparaît sans glissement ; au plus un fondu de `duration-fast`, coupé sous le mouvement réduit.

<!-- exemple liste-de-choix:app -->

## Rédaction

- **Règle** · Reflex · relecture : le libellé nomme ce qu'on choisit (« Sport », « Équipier ») ; l'invite commence par un verbe (« Choisir un sport »).
- **Règle** · Reflex · relecture : les options sont courtes, sans article, dans un ordre qui a un sens (le cycle des Étapes, le calendrier, puis l'alphabet).
- **Règle** · Reflex · relecture `error-message` : l'erreur dit ce qui manque, puis quoi faire (« Aucun sport choisi : choisissez-en un. »).
- **Règle** · Reflex · relecture : la ligne « aucun résultat » de la variante à recherche reprend la saisie, pour qu'on voie la faute de frappe.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 7.3, 10.7, 11.1, 11.2, 11.10.

- **Simple** : rôle `combobox` natif du `<select>`, nommé par son libellé ; aide et erreur par `aria-describedby`, `aria-invalid` sur erreur, `id` par `useId`.
- **À recherche** : le motif `combobox` de l'APG, que donne le `Combobox` de Base UI : `aria-expanded`, `aria-controls` vers la liste (`listbox`), `aria-activedescendant` sur l'option atteinte ; le nombre d'options trouvées s'annonce dans une zone `status` après une pause de la frappe.
- **Icônes** : le chevron et la coche sont décoratifs ; l'option choisie porte `aria-selected="true"`.
- **Groupes** : `<optgroup label>` (simple), `role="group"` nommé (à recherche).

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint la Liste, ou la quitte |
| Flèches, première lettre | changent le choix (simple), parcourent la liste filtrée (à recherche) |
| Espace, Alt + Bas | ouvrent la liste (simple) |
| Entrée | choisit l'option atteinte (à recherche) |
| Échap | referme la liste sans changer la valeur |

<!-- jetons:debut liste-de-choix-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, valeur | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | invite, chevron | `surface` | 4,5:1 | 6,19:1 | oui |
| `field-border` | repos, filet | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | repos, filet sur le fond | `background` | 3:1 | 3,23:1 | oui |
| `text` | option atteinte | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | aucun résultat | `surface` | 4,5:1 | 6,19:1 | oui |
| `error` | erreur | `surface` | 4,5:1 | 8,11:1 | oui |
| `text-muted` | désactivée | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivée, bordure tiretée | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Le relief et le filet `line` de la liste ouverte sont décoratifs. La Liste de choix ne porte aucun rôle du Thème : ses paires sont les mêmes sous tout Club. La liste ouverte du système (variante simple) suit les couleurs du navigateur, en thème clair (`color-scheme: light`). Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : garder le `<select>` natif pour un choix fermé de quelques options, plutôt qu'une liste recodée.
- **À éviter** · Reflex · relecture : une Liste de choix pour lancer une action, comme « Changer l'Étape » : c'est un Menu.
- **À faire** · Reflex · relecture : le `Combobox` de Base UI pour une longue liste dans Webigestion, jamais une autre bibliothèque.
- **À faire** · Reflex · relecture `soft-relief-misused` : le relief doux sous la liste ouverte, jamais sous le contrôle fermé.
- **À éviter** · Reflex · relecture : une Liste de choix pour deux options, Oui et Non : c'est un Choix unique.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une option qu'on ne peut pas choisir dite par le seul gris, sans sa raison dans le libellé.

## Jetons consommés

<!-- jetons:debut liste-de-choix-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond du contrôle et de la liste dessinée |
| `background` | `#eef1f4` | l'option atteinte ; le fond du désactivé |
| `text` | `#15191e` | la valeur, les options ; le filet au survol |
| `text-muted` | `#56616e` | l'invite, le chevron, la ligne « aucun résultat » ; le désactivé |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief de la liste ouverte |
| `line` | `#dde2e7` | le filet de la liste ouverte |
| `field-border` | `#7a8796` | le filet du contrôle ; la bordure tiretée du désactivé |
| `error` | `#96184f` | le filet et le message d'erreur |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | la valeur, les options |
| `font-weight-semibold` | 600 | l'option choisie |
| `font-size-body-dense` | 14 px | la valeur et les options sur le web |
| `line-height-body-dense` | 20 px | la valeur et les options sur le web |
| `font-size-body` | 16 px | la valeur et les options dans l'app et sur téléphone |
| `line-height-body` | 24 px | la valeur et les options dans l'app et sur téléphone |
| `radius-control` | 4 px | l'arrondi du contrôle |
| `radius-card` | 8 px | l'arrondi de la liste dessinée |
| `space-8` | 8 px | l'écart du chevron au bord ; la marge d'une option |
| `space-12` | 12 px | la marge intérieure gauche |
| `duration-fast` | 100 ms | le fondu de la liste dessinée |
| `control-height` | 40 px | la hauteur sur le web |
| `control-height-compact` | 32 px | la hauteur en compact |
| `target-touch` | 48 px | la hauteur et les options dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSSelect`, avec `WSSelect.searchable` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011) | `DropdownButtonFormField` habillé par le `ThemeData` (simple) ; `DropdownMenu` avec `enableFilter` (à recherche) |
| PHP | `.ws-select`, avec `--compact` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles | `<select>` natif ; la variante à recherche, quand le tableau de bord en aura besoin, suit le motif `combobox` de l'APG écrit à la main sur un `<input>` (ADR 0013) |
| React | `<Select>`, avec `searchable` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<select>` natif (simple) ; `Combobox` de Base UI (à recherche), stylé par les rôles `--ws-*` (ADR 0013) |

## Migration

La Liste de choix remplace `CountriesDropdown`, `GroupsDropdown`, `GroupDropdown` et les `<select>` bruts. `CountriesDropdown` passe à la variante à recherche.
