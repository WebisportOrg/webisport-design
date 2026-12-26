# Inventaire des Outils

La liste des Composants et des Modèles de la Gamme Outils, et leur priorité, écrite à la main : c'est sa source. Elle reprend la forme de l'ADR 0011 et les règles de l'[ADR 0012](https://github.com/WebisportOrg/webisport-design/blob/main/docs/adr/0012-inventaire-de-depart-des-gammes.md), décidées à la Question [Inventaire de départ des Gammes Outils et Publication](https://github.com/WebisportOrg/webisport-design/issues/13).

## Comment le lire

- **Supports** : les apps Flutter (un seul Support, ADR 0011), le tableau de bord et le SaaS de gestion. wp-admin n'est pas un Support.
- **P1** : la Fiche passe Spécifiée avant le code du Pilote qui en a besoin, et Prête à `v1.0.0`. Une entrée est P1 si elle existe déjà dans deux Supports des Outils, ou si un second Support des Outils l'emploiera avant la v1. Le **rang** donne l'ordre des Fiches et de la `0.x` qui les publie : ce dont le SaaS de gestion a besoin d'abord (connexion, suivi des Clubs, tâches en liste). Un Composant dont seul Webigestion a besoin entre aussi en P1, avec les plateformes `react` seules, parce que Webigestion ne code aucun écran sans Fiche Spécifiée (amendement de l'ADR 0012, #36). L'Assistant y entre avec la plateforme `php` seule (#97), le Sélecteur de jours et le Décompte des présences avec `flutter` seule (#99).
- **P2** : listée, sans Fiche. **P3** : candidate.
- **Identifiant** : décliné en `WS<Identifiant>` dans Flutter, `<Identifiant>` dans React, `.ws-<identifiant>` dans le CSS du plugin.
- **Plateformes** : où l'entrée doit exister (`flutter`, `php`, `react`), pas ce que livre le paquet. `webisport_design` ne livre aucun widget, le paquet aucun Composant React (ADR 0011). Un Modèle n'est jamais livré en code.
- **Thème** : le rôle du Thème de Club employé. `chrome` (aplat de la couleur la plus foncée), `accent` (aplat exact de l'autre couleur, avec son encre calculée), `dérivé` (ce que la règle de dérivation calcule : le texte coloré, la Teinte du Thème, le trait oblique), `—` (aucun).

## P1

| Rang | Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |
|---|---|---|---|---|---|---|---|
| 1 | Composant | Bouton | `Button` | flutter, php, react | P1 | chrome, dérivé | `WhiteButton`, `GreenButton`, `WSTheme.filledButton*`, `textButtonLinkStype`, `.webisport-btn*`, `.wsa-btn`, `render_button`, `render_icon_button`, les `FilledButton` bruts. Principal en aplat de chrome, secondaire à la Teinte du Thème, discret en texte dérivé, danger en `error`. Aucun Bouton gris ni à l'accent. Dans l'app, les deux Boutons de réponse et les Boutons ronds (#99). |
| 1 | Composant | Champ | `TextField` | flutter, php, react | P1 | — | `TextFormField` bruts, « Form Elements », `.pr-*`, `.wsa-input`, `.footclub-form-*`, `.webisport-textarea`, `.webisport-color-input`, les `type="date"` et `showDatePicker` bruts. Ses variantes texte long, date, mois et couleur en font partie (#24). Son type recherche remplace `ClubSearchField`, `WikiSearchBar`, `PartnerSearchBar`, `InscriptionsSearchField`, `VendorProductSearch`. |
| 1 | Composant | Liste de choix | `Select` | flutter, php, react | P1 | — | `CountriesDropdown`, `GroupsDropdown`, `GroupDropdown`, les `<select>` bruts. |
| 1 | Composant | Case à cocher | `Checkbox` | flutter, php, react | P1 | dérivé | Les cases brutes. |
| 1 | Composant | Choix unique | `RadioGroup` | flutter, php, react | P1 | dérivé | `CustomRadio`, `LicenceYesNoChoice`. |
| 1 | Composant | Interrupteur | `Switch` | flutter, php, react | P1 | dérivé | `.webisport-switch-*` et ses six copies (`pr-toggle-*`, `club-emails-switch`…). |
| 1 | Composant | Lien | `Link` | flutter, php, react | P1 | dérivé | `.webisport-link`, les liens stylés à la main ; un lien n'est pas un Bouton. Passé de P2 à P1 : le tableau de bord l'emploie, et Webigestion en a besoin dès « Ma journée » (#26). |
| 2 | Composant | Statut | `Status` | flutter, php, react | P1 | — | `ForfaitBadge`, `ProjectStatusBadge`, `MarketOrderStatusBadge`, `PurchaseStatusBadge`, `HouseholdAccountStatusChip`, `ConvocationPresenceBadge` et les privés `_StatusBadge`, `_StatusPill`… ; les 9 `renderStatusBadge`, `getStatusBadgeClass`, la part état de `render_badge`. Couleur de sujet fixe, toujours une icône et un libellé ; cinq tons (succès, attention, erreur, à venir, neutre), « en cours » se dit par une icône sur le neutre (#24, #63). Les tons `info` et `primary` du tableau de bord disparaissent à sa migration : voir la Fiche. |
| 2 | Composant | Étiquette | `Tag` | flutter, php, react | P1 | — | `PartnerSectorBadge`, `WikiCategoryBadge`, `WikiInternalBadge`, `renderScopeBadge`, `getTypeBadgeClass`, la part neutre de `render_badge`, les puces de rôle. Neutre ou à l'une des quatre teintes de classement, sans icône ; dans l'app, à la couleur choisie par le Club, l'encre par `tagInk` (#99). |
| 2 | Composant | Compteur | `Counter` | flutter, php, react | P1 | — | `CartBadge`, le badge d'`AppBarAction`, `nav_badge`, « Count Badge ». |
| 3 | Composant | Barre latérale | `Sidebar` | php, react | P1 | chrome, accent, dérivé | `render_navigation`, la barre latérale Vuexy, la bulle flottante de l'Assistant ; avec l'Écusson ou l'Emblème, sans bandes, un filet d'accent sur l'entrée courante. |
| 3 | Composant | En-tête de page | `PageHeader` | php, react | P1 | chrome, accent, dérivé | `render_header`, « Section Header ». Deux variantes : Page, et au chrome pour un formulaire long. L'identité d'une fiche (`convocation-detail-header`, `museum-dossier-header`) va dans sa Carte de gauche. |
| 3 | Composant | Titre de section | `SectionTitle` | flutter, php, react | P1 | dérivé | `ChapterWidget`, `MuseumHeading` hors de la visite, le filet vertical ; trait oblique debout, à `theme-mark` ; un numéro devant une section de formulaire. |
| 3 | Composant | Onglets | `Tabs` | flutter, php, react | P1 | dérivé | `SocialTopBar` et `TopBarItem`, `render_tabs`, `Webisport_Dashboard_Tabs`, `.webisport-nav-pills`, `match-kind-tabs`, `pub-type-tabs`. |
| 3 | Composant | Menu | `Menu` | php, react | P1 | — | `render_table_actions_menu` et `WSDashboard.renderTableActionsMenu`. |
| 3 | Composant | Portrait | `Avatar` | flutter, php, react | P1 | dérivé | `AvatarImage`, les `CircleAvatar` bruts, les `*-avatar-placeholder`, `renderAvatar`. |
| 4 | Composant | Table | `Table` | php, react | P1 | dérivé | `render_table`, `render_sortable_table`, les 17 `renderTable`, les tables propres à un écran. Chiffres en Fjalla One `tnum`. |
| 4 | Composant | Barre de filtres | `FilterBar` | php, react | P1 | — | `Webisport_Filter_Bar`, `table-toolbar.js`, `filter-multiselect.js`. Dans sa propre Carte, compacte. Elle embarque le Champ de recherche, des Listes de choix et des Puces de filtre. |
| 4 | Composant | Puces de filtre | `FilterChips` | flutter, php, react | P1 | chrome | `LeagueFilter`, `MyLicencesFilterChips`, `PurchaseFilterChips`, `InscriptionStatusFiltersRow`, `PartnerSectorChipBar`, `WikiCategoryFilterBar`, `MuseumChoiceChips`, `pr-chip`. |
| 4 | Composant | Choix multiple | `ChoicePicker` | flutter, php, react | P1 | dérivé | `choice-picker.js`, `filter-multiselect.js` au-delà de six valeurs ou à côté d'un groupe de Puces de filtre, `CategorySelectionPage` de l'app. Passé de P2 à P1 : les Inscriptions du tableau de bord filtrent sur plusieurs valeurs de cinq filtres (plugin-webisport#160, amendement de l'ADR 0012, #53). Un résumé qui ouvre des Cases à cocher ; les personnes parmi des centaines (`group-member-picker.js`, `training-callup-picker.js`) n'en sont pas. |
| 4 | Composant | Pagination | `Pagination` | php, react | P1 | — | `render_pagination`, `WSDashboard.renderPagination` et ses cinq copies locales. |
| 4 | Composant | Liste de définitions | `DefinitionList` | flutter, php, react | P1 | — | `render_spec_panel`, `render_info_grid`, « Info List ». |
| 4 | Composant | Carte | `Card` | flutter, php, react | P1 | dérivé | `WSCard`, les `Card` bruts, `render_card`, `render_card_with_actions`. Un conteneur seul, au relief doux et sans filet ; les cartes métier se bâtissent dessus. |
| 4 | Composant | Boîte de chiffres | `NumberBox` | flutter, php, react | P1 | chrome | `NumberSquare`, `LabelSquare`. Les chiffres d'un match, ou le seul chiffre mis en avant d'un écran ; elle a perdu ses variantes Filtre et Lien, reprises par la Carte de chiffres (#63). |
| 4 | Composant | Carte de chiffres | `NumberCard` | flutter, php, react | P1 | chrome, dérivé | La part Carte de `render_stat_card`, `convocation-detail-stat`. Un chiffre clé d'un écran d'ensemble, avec sa pastille et le filet de la couleur de son sujet ; compacte et sans pastille pour filtrer. Entrée en P1 par l'amendement de l'ADR 0012 (#63). |
| 4 | Composant | Bande de chiffres | `NumberBand` | flutter, php, react | P1 | chrome, dérivé | `PresenceRow`, `render_stat_card` et `.webisport-stat-cards-row`, `memberships-stats-grid`, `partners-kpi-row`, `museum-stat-row`. Une rangée de Cartes de chiffres, qu'on lit, qui filtre ou qui ouvre une page. |
| 4 | Composant | Fil daté | `Timeline` | php, react | P1 | — | Le journal du Musée (`museum-timeline`), les notes d'un membre (`member-tab-notes`), l'historique des variantes de la boutique ; le fil d'une fiche de Webigestion (#26). Hors le fil social et la messagerie des apps. |
| 4 | Composant | Section repliable | `Disclosure` | flutter, php, react | P1 | — | Les `<details>` bruts et `museum-disclosure` du tableau de bord, les `ExpansionTile` bruts de l'app (#26). |
| 5 | Composant | Fenêtre | `Dialog` | flutter, php, react | P1 | — | `ClosableDialog`, `DialogHeader`, `Webisport_Modal`, `openModal`, les modales faites main. |
| 5 | Composant | Confirmation | `ConfirmDialog` | flutter, php, react | P1 | — | `DeleteConfirmationDialog`, `deleteConfirmation`, les `confirm()` et `alert()` natifs. |
| 5 | Composant | Annonce | `Toast` | flutter, php, react | P1 | — | `error_snackbar`, `success_snackbar`, `WSDashboard.showNotification`. |
| 5 | Composant | Avis | `Notice` | flutter, php, react | P1 | — | La part bandeau de `StatusMessage`, `MessagingDisabledNotice`, `ClubUpgradeAlert`, « Info Box », `form-error-banner`, les `*-banner`. Un message posé au-dessus d'un contenu qui existe. |
| 5 | Composant | État vide | `EmptyState` | flutter, php, react | P1 | chrome, dérivé | Les états vides de l'app (`CartEmptyState`, `PurchasesEmptyState`, `_EmptyState`…), les erreurs de chargement dédiées, la part vide et erreur de `StatusMessage`, `render_empty_state`, les `*-empty`. Rien à montrer ou chargement échoué ; une pastille, une action, jamais Néo ; les bandes, dans l'app seulement. |
| 5 | Composant | Squelette | `Skeleton` | flutter, php, react | P1 | — | Les shimmers du core et de la boutique, `loadingHtml`, `.webisport-loading-placeholder`. |
| 6 | Composant | Étapes | `Stepper` | flutter, php, react | P1 | dérivé | `WizardProgressHeader`, l'en-tête de `form-wizard.js`. La liste numérotée d'un Formulaire en sections, toute cliquable, ou d'un Assistant en étapes, dans l'ordre. |
| 6 | Composant | Envoi de fichier | `FileUpload` | flutter, php, react | P1 | dérivé | `MediaUploadButton`, `LicenceProfilePhotoPicker`, `openImagePicker`, `openCroppableMediaPicker`, les appels directs à `wp.media`, les `<input type="file">` bruts. Élargi de l'Envoi d'image aux documents (PDF), pour les documents d'inscription du Portail Club (#30) : une variante image (aperçu, recadrage) et une variante document. |
| 6 | Composant | Barre de progression | `ProgressBar` | flutter, php, react | P1 | chrome, dérivé | `.webisport-progress`. En barre ou en anneau, à la couleur de son sujet. Passée de P2 à P1 : Webigestion dit où en est une Intégration, sur le Portail Club et dans la fiche du Club (#30). |
| 7 | Composant | Grille de saisie | `EditableGrid` | php, react | P1 | dérivé | Les grilles saisies à la main d'un formulaire : la grille des cotisations et les groupes du Portail Club (#30). Une ligne par élément, une cellule par Champ ou Liste de choix, des lignes qu'on ajoute et retire. |
| 7 | Modèle | Enveloppe | — | — | P1 | chrome, accent, dérivé | `WSScaffold`, les deux navigations de l'app, la coquille du tableau de bord. Grand chrome, Écusson et boutons à cheval, six destinations et un Menu en tiroir dans l'app (#99), Barre latérale au chrome sur le web, contenu à coins droits, Assistant dans la Barre latérale ; une variante page seule, sans navigation, pour le Portail Club de Webigestion (#30). |
| 7 | Modèle | Liste et sa fiche | — | — | P1 | — | La liste filtrée puis le détail de l'app, la liste puis la fiche à identité et onglets du tableau de bord, le suivi des Clubs du SaaS. |
| 7 | Modèle | Accueil | — | — | P1 | chrome, dérivé | L'accueil du tableau de bord : l'alerte, les chiffres clés, puis des Cartes. Passé de P2 à P1 par l'amendement de l'ADR 0012 (#63) ; il s'appelait « Accueil à bande de chiffres ». |
| 7 | Modèle | Formulaire en sections | — | — | P1 | chrome, accent | `LicenceSectionCard`, `EventFormSection`, les cartes de réglages, la modale de formulaire. En page, en-tête au chrome, sections numérotées, Étapes à gauche. Enregistré au fil de la saisie, envoyé une fois complet, repris « À corriger » : les formulaires du Portail Club (#30). |
| 7 | Modèle | Écran d'accès | — | — | P1 | chrome | `LicenceAuthShell`, `render_gate_message`, la connexion du SaaS. |
| 7 | Modèle | Assistant en étapes | — | — | P1 | chrome, dérivé | `event-wizard.js`, `form-wizard.js` : les assistants d'événement et de licence du tableau de bord, en page plutôt qu'en Fenêtre. Passé de P2 à P1 : le tableau de bord en a besoin dès ses premières tranches (amendement de l'ADR 0012, #47). Les assistants de licence de l'app gardent leur forme. |
| 8 | Composant | Calendrier mensuel | `Calendar` | php, react | P1 | chrome, dérivé | `Webisport_Calendar_View` et `WSDashboard.Calendar` (`calendar.js`) du tableau de bord. Passé de P3 à P1 : le Calendrier éditorial de Webigestion montre les Publications d'un mois (#33). La grille du mois, et l'agenda par semaine sous 768 px. |
| 8 | Composant | Saisie de texte mis en forme | `RichTextField` | php, react | P1 | dérivé | Les éditeurs TinyMCE du tableau de bord et celui du texte des E-mails du club ; les Pages d'un Chantier de Webigestion (#34). Markdown restreint, saisi avec son aperçu, quand des Agents le lisent ; variante Visuelle, en HTML et sans syntaxe, pour le tableau de bord (#93) ; et sa variante Lecture. |
| 9 | Composant | Choix de la vue | `ViewSwitch` | php, react | P1 | dérivé | `.webisport-view-toggle` et `render_view_toggle` de la Barre de filtres du tableau de bord ; l'onglet Tâches d'un Chantier de Webigestion, de la Table au Graphe des blocages (#36). Des segments accolés, icône et libellé toujours visibles. |
| 9 | Composant | Texte à copier | `CopyableText` | php, react | P1 | — | « Copier le message » d'`assistant.js` dans le tableau de bord ; l'invite pour un Agent des points d'entrée d'un Chantier de Webigestion (#36). Un texte en lecture seule et son Bouton « Copier », jamais un Champ désactivé. |
| 9 | Composant | Graphe des blocages | `BlockingGraph` | react | P1 | dérivé | Les Tâches d'un Chantier de Webigestion par vagues, avec les flèches de leurs blocages (#36). Webigestion seul : entré par l'amendement de l'ADR 0012. Toujours au choix à côté de la Table. |
| 9 | Composant | Liste de lignes | `LineList` | react | P1 | dérivé | Les listes « Pas encore précisé » et « Hors du Chantier » de l'Aperçu d'un Chantier de Webigestion (#36). Webigestion seul : entrée par l'amendement de l'ADR 0012. Des lignes qu'on ajoute et retire une à une, chaque geste pour sa seule ligne. |
| 10 | Composant | Panneau | `Sheet` | flutter, php, react | P1 | — | La Fenêtre large qui sert de fiche dans Webigestion (la Tâche, `TaskDialogs.tsx` ; la Publication, `PublicationDialog.tsx`), les panneaux latéraux faits main du tableau de bord. Non modal, à côté de la liste, avec son adresse ; modal, sur le voile, pour une tâche longue. Passé de P2 à P1 par l'ADR 0014 (#40). |
| 10 | Composant | Assistant | `Assistant` | php | P1 | chrome, dérivé | Le panneau d'`assistant.js` (`.wsa-*`) du tableau de bord. Tableau de bord seul : entré par l'amendement de l'ADR 0012 (#97). Un Panneau de conversation à côté de la page ; le seul écran qui tutoie. |
| 10 | Composant | Sélecteur de jours | `DayPicker` | flutter | P1 | chrome, dérivé | `MonthsSelector`, `MonthButton`, `DaysSelector`, `DayButton`, `EventDaysSelector`. Les apps seules : entré par l'amendement de l'ADR 0012 (#99). Un mois puis un jour, plus discrets que des Puces de filtre, à ombre dure. |
| 10 | Composant | Décompte des présences | `AttendanceCount` | flutter | P1 | — | Les trois cadres d'une carte de convocation (`PresenceRow` dans une carte). Les apps seules : entré par l'amendement de l'ADR 0012 (#99). Trois tuiles de Lavis, présents, en attente, absents. |

## P2

| Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |
|---|---|---|---|---|---|---|
| Composant | Feuille du bas | `BottomSheet` | flutter | P2 | — | Les feuilles du bas de l'app (`ReportSheet`…), séparées du Panneau par l'ADR 0014. |
| Composant | Infobulle | `Tooltip` | php, react | P2 | — | Les `title`. |

## P3

| Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |
|---|---|---|---|---|---|---|
| Composant | Carte de match | `MatchCard` | flutter | P3 | chrome | Seule l'app l'emploie dans les Outils ; elle monte si le tableau de bord en veut une. |
| Composant | Frise d'échéances | `DueTimeline` | php | P3 | chrome, dérivé | Les échéances d'une cotisation, dans la fiche d'un licencié du tableau de bord ; elle monte si les apps les montrent (#63). |

## Hors inventaire

Ces éléments ne servent qu'à un Support : ils y restent, et suivent les Fondations et les Signatures.

- **Les apps** : les écrans de match (en-tête, score, languette de journée, classement), la messagerie, le fil social, le panier et le paiement, les visionneuses, le Décor du Musée.
- **Le SaaS de gestion** : son kanban et le suivi propre au SaaS ; la comparaison avant/après d'une fiche (changement proposé, doublons à fusionner), qui n'existe dans aucun autre Support (#26). Relue face aux Fondations (#31) : composée d'un groupe de [Cases à cocher](composants/case-a-cocher.md) à légende, dont chaque case nomme un champ, et d'une [Liste de définitions](composants/liste-de-definitions.md) par champ, elle est conforme ; le barré et le gras de la valeur reprise ne sont jamais seuls à le dire, la case cochée le dit aussi. Elle monte dans l'inventaire si un second Support en a besoin.
- **Le tableau de bord** : le sélecteur des couleurs du Thème ; ses graphiques, selon la Fondation [Graphiques](fondations/graphiques.md), tant qu'il est seul à en dessiner.
- **wp-admin** : il garde l'interface native de WordPress.

## Retirés

Leur emploi est Floor (élément déprécié), vérifié par les garde-fous de chaque Support.

| Élément | Remplaçant |
|---|---|
| `WhiteButton`, `GreenButton`, `WSTheme.filledButton*` | Bouton |
| `StatusMessage` | Avis, ou État vide |
| L'ancienne navigation `features/navigation/main_page` | Enveloppe |
| `confirm()` et `alert()` natifs | Confirmation, Annonce |
| Toute classe `.webisport-*` du tableau de bord | `.ws-*` |
| Tout « Badge » | Statut, Étiquette ou Compteur |
