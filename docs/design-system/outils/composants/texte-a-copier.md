---
nom: Texte à copier
statut: Spécifiée
identifiant: [CopyableText]
plateformes: [php, react]
theme: []
resume: Un texte en lecture seule, montré en entier et sélectionnable, à coller ailleurs, avec son Bouton « Copier » qui confirme par une Annonce et dit quoi faire si la copie échoue.
---

# Texte à copier

## Usage

Le Texte à copier montre un texte préparé pour être collé ailleurs : l'invite à coller dans T3 Code, Claude Code ou Codex, dans la Fenêtre des points d'entrée d'un Chantier de Webigestion (« Ouvrir avec un Agent », « Faire avancer par un Agent », « Confier à un Agent », #36) ; le message que l'[Assistant](assistant.md) prépare pour un Parent.

- **Une valeur qu'on modifie** est un [Champ](champ.md). Le Texte à copier n'est jamais un Champ désactivé ou en lecture seule : sa Fiche l'interdit, et un champ grisé se lit comme indisponible.
- **Une valeur qu'on lit sans la copier** s'écrit en texte, dans une [Liste de définitions](liste-de-definitions.md).
- **Un code ou une commande** à chasse fixe n'a pas de variante dans les Outils en v1 : le texte reste en DM Sans.
- Le Composant ne s'appelle pas « Invite » : dans les Outils, l'invite est le texte d'exemple d'un Champ vide. L'invite pour un Agent est un emploi du Texte à copier, que Webigestion libelle « Invite » dans ses écrans.

Dans une [Fenêtre](fenetre.md), le Texte à copier est dans le corps, avec son Bouton ; le pied de la Fenêtre garde ses propres actions (« Annuler », « Ouvrir dans Kather »), et « Copier » n'y va jamais.

## Anatomie

1. **Libellé** : au-dessus du bloc, au style du libellé d'un [Champ](champ.md) (« Invite »). Toujours visible.
2. **Bloc** : le texte, en `text`, DM Sans `font-size-body-dense` et `line-height-body-dense`, sur `background`, au rayon `radius-control`, retrait de `space-12`. Le texte se replie à la ligne, une adresse longue comprise (`overflow-wrap: anywhere`), et garde ses sauts de ligne ; il n'y a jamais de défilement horizontal. Il s'affiche en entier jusqu'à 12 lignes, puis le bloc défile à la verticale.
3. **Pied** : sous le bloc, à `space-8`, une rangée qui porte l'aide à gauche et le Bouton à droite.
4. **Aide** (facultative) : où coller le texte (« Dans T3 Code, Claude Code ou Codex, collez-la dans une nouvelle session. »), en `text-muted`, `font-size-caption`.
5. **Bouton « Copier »** : un [Bouton](bouton.md) secondaire, en taille compacte, précédé de l'icône `content_copy`. Son libellé dit l'objet quand l'appelant le donne (« Copier l'invite », « Copier le message ») ; sinon « Copier ».

En colonne étroite, l'aide passe au-dessus du Bouton, qui reste aligné à droite.

<!-- exemple texte-a-copier:invite -->

## Variantes

Une seule. L'appelant fixe le libellé, l'aide, le libellé du Bouton et le texte de l'Annonce de succès.

## États

| État | Ce qui change |
|---|---|
| Repos | le bloc et son Bouton secondaire |
| Texte sélectionné | la sélection native du navigateur ; le texte reste sélectionnable à la souris et au doigt |
| Long | au-delà de 12 lignes, le bloc défile à la verticale ; il devient atteignable au clavier pour défiler |
| Copie réussie | une [Annonce](annonce.md) au ton neutre (« Invite copiée ») ; le libellé du Bouton ne change pas |
| Copie échouée | tout le texte du bloc est sélectionné, et une Annonce au ton erreur dit quoi faire : « Copie impossible : le texte est sélectionné, copiez-le avec Ctrl + C (⌘ + C sur Mac). » |
| Focus | l'anneau `focus` du Bouton, ou du bloc quand il défile |
| Chargement | un [Squelette](squelette.md) de la hauteur de trois lignes à la place du bloc ; le Bouton paraît avec le texte |

<!-- exemple texte-a-copier:long -->

<!-- exemple texte-a-copier:chargement -->

## Comportement

- **Copier** : le Bouton écrit dans le presse-papiers le texte exact du bloc, tel qu'il est enregistré, sans les replis de l'affichage ni saut de ligne ajouté (API Presse-papiers du navigateur). Le focus reste sur le Bouton.
- **Succès** : l'Annonce de succès ne paraît qu'une fois l'écriture faite, jamais avant (`fake-success`).
- **Échec** : quand le navigateur refuse ou ne connaît pas l'écriture dans le presse-papiers (page hors HTTPS, permission refusée), tout le texte du bloc est sélectionné pour que Ctrl + C suffise, et l'Annonce d'erreur reste jusqu'à ce qu'on la ferme (Fiche Annonce). Aucun repli par `document.execCommand('copy')`, abandonné par les navigateurs.
- **Sélection** : le texte se sélectionne comme un texte de la page, en partie ou en entier ; un double clic sélectionne un mot, un triple clic un paragraphe.
- **Défilement** : au-delà de 12 lignes, la molette, le doigt ou les flèches du clavier (le bloc ayant le focus) font défiler le bloc.
- **Mouvement** : aucun ; le Bouton ne se transforme pas en coche.

<!-- exemple texte-a-copier:echec -->

## Rédaction

- **Règle** · Reflex · relecture `button-label` : le Bouton dit « Copier » et son objet (« Copier l'invite »), jamais une icône seule.
- **Règle** · Reflex · relecture : l'Annonce de succès dit ce qui est copié, au participe (« Invite copiée », « Message copié »).
- **Règle** · Reflex · relecture `error-message` : l'Annonce d'échec dit ce qui s'est passé, puis quoi faire, avec le raccourci de chaque système.
- **Règle** · Reflex · relecture : l'aide dit où coller le texte, quand ce n'est pas évident.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 7.1, 7.3, 7.5, 10.7, 10.11, 10.12, 11.9, 12.8.

- **Bloc** : un texte de la page, nommé par son libellé (`aria-labelledby`) ; quand il défile, il prend `role="region"` et `tabindex="0"`, pour qu'on l'atteigne au clavier et qu'il soit annoncé avec son nom.
- **Bouton** : un `<button>` natif, nommé par son libellé ; l'icône est décorative.
- **Résultat** : annoncé par l'Annonce, dans sa zone `role="status"` (Fiche [Annonce](annonce.md)) ; le focus ne bouge pas.
- **Agrandissement** : à 200 % du texte et à 320 px de large, le texte se replie et le pied passe en colonne, sans défilement horizontal.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteignent le bloc quand il défile, puis le Bouton |
| Entrée, Espace | sur le Bouton, copient le texte |
| Flèches haut et bas | dans le bloc qui défile, le font défiler |

<!-- jetons:debut texte-a-copier-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | texte du bloc | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | libellé | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | aide | `surface` | 4,5:1 | 6,19:1 | oui |
| `focus` | focus du bloc | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les contrastes du Bouton et de l'Annonce sont dans leurs Fiches. Le passage au lecteur d'écran (NVDA, VoiceOver) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : le Bouton « Copier » sous son bloc, dans le Composant ; jamais dans le pied d'une Fenêtre, loin du texte.
- **À éviter** · Reflex · relecture : montrer le texte dans un Champ désactivé ou en lecture seule.
- **À éviter** · Floor · relecture `fake-success` : annoncer la copie avant que le presse-papiers l'ait reçue.
- **À éviter** · Reflex · relecture : changer le libellé du Bouton en « Copié » à la réussite, comme `assistant.js` ; l'Annonce le dit.
- **À éviter** · Floor · relecture `text-scaling-blocked` : un bloc qui défile à l'horizontale, ou qui coupe une adresse longue.
- **À faire** · Reflex · relecture : sélectionner tout le texte du bloc quand la copie échoue, et dire dans l'Annonce comment le copier au clavier.

## Jetons consommés

<!-- jetons:debut texte-a-copier-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le fond du bloc |
| `surface` | `#fcfdfe` | le fond autour, dans une Fenêtre ou une Carte |
| `text` | `#15191e` | le texte du bloc, le libellé |
| `text-muted` | `#56616e` | l'aide |
| `font-text` | `"DM Sans", sans-serif` | le texte, le libellé, l'aide |
| `font-size-body-dense` | 14 px | le texte du bloc |
| `line-height-body-dense` | 20 px | une ligne du bloc ; 12 lignes en font la hauteur maximale |
| `font-size-caption` | 12 px | l'aide |
| `line-height-caption` | 16 px | l'aide |
| `radius-control` | 4 px | le coin du bloc |
| `space-8` | 8 px | l'écart entre le bloc et son pied ; entre l'aide et le Bouton |
| `space-12` | 12 px | le retrait du bloc |
| `focus` | `#15191e` | l'anneau de focus du bloc |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| PHP | `.ws-copyable-text` | le plugin : le rendu dans `include/dashboard/components/`, la copie dans `assets/dist/js/dashboard/components/` ; la feuille du tableau de bord pour les styles | un `<div>` de texte, un `<button>` natif ; `navigator.clipboard.writeText` |
| React | `<CopyableText label="Invite" text={invite} copyLabel="Copier l'invite" copiedMessage="Invite copiée" help="…" />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | un `<div>` de texte, un `<button>` natif (ADR 0013) ; aucune primitive de Base UI ; l'Annonce de Webigestion |

## Migration

Le Texte à copier remplace « Copier le message » d'`assistant.js`, dans le tableau de bord, et sa copie écrite à la main.
