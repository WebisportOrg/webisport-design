# Écrire les exemples d'une Fiche

La recette pour illustrer un Composant ou un Modèle sur le Site de documentation (ADR 0017). La Fiche fait foi : l'exemple la rend, il ne décide rien. Un manque trouvé en l'illustrant se corrige dans la Fiche ou devient une issue, jamais un arrangement dans l'exemple.

Rien n'est à inscrire dans un registre : tout se découvre par ses fichiers, et deux personnes peuvent illustrer deux Fiches sans toucher les mêmes lignes.

## Les étapes

1. **Lire la Fiche entière**, puis lister ses variantes, ses états, son comportement et ses formes propres à l'app.
2. **Écrire** `site/examples/<partie>/<fiche>.html` et `.css` (et `.js` si le natif ne suffit pas). `<fiche>` est le nom du fichier de la Fiche. À imiter : `bouton` (des états), `champ` (un comportement, d'autres feuilles).
3. **Poser les balises** dans la Fiche, `<!-- exemple <fiche>:<exemple> -->`, seules sur leur ligne, après le texte ou le tableau qu'elles illustrent. La première de la Fiche donne l'aperçu en tête : choisir l'exemple qui fait reconnaître le Composant, d'ordinaire ses variantes.
4. **Remplir « Migration »** : déplacer dans cette rubrique, en dernier, les phrases sur ce que la Fiche remplace et ce qui disparaît. Un déplacement, sans perte de texte ni changement de règle.
5. **Relire** (`pnpm site:exemples`), puis **vérifier** (plus bas), et `pnpm design:tokens` pour la copie de la doc dans le skill.

## Un exemple

Un fichier `.html` porte plusieurs exemples, chacun ouvert par un commentaire en début de ligne :

```html
<!-- exemple etats [ligne] : Chaque état, pour chaque variante -->
<!-- Repos -->
<button type="button" class="ws-button">…</button>

<!-- Survol et appui -->
<button type="button" class="ws-button">…</button>
```

- **Le nom** (`etats`) est celui de la balise, en minuscules et tirets. **Le titre** suit les deux-points.
- **Le HTML montré est exactement celui qui est rendu** : ni classe ni attribut qui ne servirait qu'au site.
- **Un commentaire en début de ligne ouvre un cas**, dont il devient la légende. Une légende qui contient « survol », « appui » ou « focus » **montre cet état** sans pointeur ni clavier : la construction applique `:hover`, `:active` et `:focus-visible` à tout ce que ce cas contient, et axe en mesure les contrastes sous chaque Thème. Écrire donc un seul élément focalisable dans un cas « Focus ».
- **Les textes** suivent la Rédaction : `’`, `&nbsp;` devant `: ; ! ?`, vocabulaire de `webisport-context/GLOSSARY.md`.

Les options, entre crochets et séparées par des virgules :

| Option | Effet |
|---|---|
| aucune | les éléments, ou les cas, l'un sous l'autre, sur toute la largeur |
| `ligne` | les éléments côte à côte, à leur largeur ; avec des cas, à l'intérieur de chacun |
| `grille` | les éléments, ou les cas, dans des colonnes égales : des contrôles étroits |
| `chrome`, `fond` | posé sur le chrome du Thème, ou sur le fond de l'écran ; sinon sur `surface` |
| `bord` | sans marge : une Enveloppe, une Barre latérale |
| `app` | une forme propre à l'app : largeur de téléphone, et la mention que ce n'est pas le widget Flutter ; avec `large`, sa forme sur grand écran |
| `telephone` | la forme web d'un téléphone, à 390 px, sans la mention de l'app |
| `large` | un écran de bureau de 1280 px, réduit à la colonne, avec un lien pour l'ouvrir à sa taille : un Modèle. Sa forme de téléphone est un autre exemple |
| `largeur <px>` | la même chose à une autre largeur : la forme large d'un Composant qui ne tient pas dans la colonne, dont le cadre fait 806 px, soit 758 sans sa marge |
| `texte <pour cent>` | le texte agrandi par le téléphone : `texte 200` pour montrer ce que devient une mise en page |
| `hauteur <px>` | une hauteur minimale : la place d'une Fenêtre ou d'un Panneau, qui ne pousse pas la page |

Ce qui flotte en `position: absolute` (une liste ouverte) agrandit déjà le cadre tout seul. `hauteur` sert à ce qui est `fixed` ou dans la couche du dessus (`<dialog>`, `popover`).

## Sa feuille

- Les classes `.ws-*` de la rubrique « Plateformes », `.ws-<identifiant>` si la Fiche n'a pas de version PHP. Ses valeurs viennent seulement des variables `--ws-*`.
- **Une variable locale** (`--rail`, `--crest-size`) est permise pour trois emplois : une valeur que ses variantes changent, une mesure de la Fiche employée deux fois dans la feuille, ou une donnée que le HTML donne (`--progress`). Elle se déclare sur la classe du Composant ou l'une de ses parties, sans préfixe `--ws-`, réservé aux jetons ; elle prend un jeton, ou une mesure que la Fiche écrit sans jeton.
- Le CSS du plugin (`assets/outils/composants/composants.css`) est un bon départ, relu face à la Fiche et sans `.ws-outils`, sans ce qui lui est propre. Ce dépôt est public et le plugin privé : rien d'autre n'en sort.
- **Réemployer la feuille d'un autre** : `@import "./bouton.css";` en tête de la sienne. Une feuille importée amène les siennes et son JavaScript. Un Composant ne se redessine jamais dans un autre ; un Modèle importe tout ce qu'il assemble, et sa feuille ne porte que la mise en page.
- **Une feuille sans Fiche** sert à plusieurs : `champ-textes.css` (libellé, aide et erreur d'un contrôle), `ecusson.css` (l'Écusson sur sa pastille, et celui d'un Club dans une liste), `compteur-dessin.css` (le Compteur, dans une entrée ou un onglet), `formulaire-en-etapes.css` (les Étapes, la colonne de lecture et le pied d'un formulaire long, avec son résumé des erreurs et son enregistrement).
- **Une forme par largeur** : la vérification refuse un seuil de largeur (`@container`, `@media`) dont les exemples de la Fiche ne montrent pas les deux côtés, au bureau ou au téléphone.
- **L'app** : la section `[data-platform="app"]` en fin de feuille, pour les seules mesures qui changent (`target-touch`, corps de 16 px).
- `base.css` vaut partout : la police, l'anneau de focus, `ws-visually-hidden`, `ws-icon`.

**Une icône** s'écrit `<span class="ws-icon ws-icon--add" aria-hidden="true"></span>`. Son nom est celui d'un fichier de `site/icons/` ([d'où les copier](../../site/icons/SOURCES.md)) ou d'un glyphe métier de `packages/design/icones/`. Dans un pseudo-élément : `mask: url("../icones/check.svg")`.

## Son comportement

Le natif d'abord (ADR 0013) : `<dialog>`, `popover`, `<details>`. Une Fenêtre ou un Panneau modal s'ouvre par `command="show-modal"` et se ferme par `command="close"`, sans script ; écrit `open`, il se montre déjà ouvert, sur son voile, sans prendre le focus à la page (`fenetre.js`). Une Annonce se montre par la fonction `announce` d'`annonce.js`, avec une `.ws-toast-region` dans l'exemple. Le reste va dans `site/examples/<partie>/<fiche>.js`, qui exporte une fonction :

```js
export default function (root) {
  for (const button of root.querySelectorAll('.ws-button[data-loading]')) { … }
}
```

Elle reçoit l'exemple, et se rappelle quand le Thème change l'identité montrée : ne rien chercher hors de `root`, et poser ses écouteurs sur les éléments de l'exemple, jamais sur `root`, qui les garderait en double. Ce qui doit s'écouter ailleurs (un appui hors du Composant, `matchMedia`) prend le `signal` reçu en second (`addEventListener(…, { signal })`), qui s'éteint au remontage. Ce que deux comportements partagent s'importe d'un fichier voisin (`texte.js`). Un Menu dont le déclencheur porte `aria-expanded="true"` s'ouvre au montage : c'est ainsi qu'un exemple le montre ouvert, avec l'option `hauteur`. **L'exemple se lit sans elle** : le HTML ne cache pas un panneau d'Onglet, une vue ou une étape que seul le script montrerait ; c'est le script qui les cache, à son montage. Un état (une erreur, un « Enregistrement… ») et une autre page (la fiche d'une autre ligne) peuvent rester `hidden`. Un lien et un formulaire ne mènent nulle part, le cadre les retient.

## Le contenu

- **Fictif partout** (ADR 0004) : « A.S. Port-Lavande », « V.B.C. Briancelle », « U.S. de Valbourg », « FC Exemple », « Nadia Ferrand », les numéros `06 00 00 00 …`, les adresses `@example.com`. Jamais une donnée, une capture ou une couleur d'un Club réel.
- **L'identité change avec le Thème** : `{{identite.image}}`, `{{identite.alt}}` et `{{identite.nom}}` donnent l'Emblème et « Webisport », ou l'Écusson fictif et « A.S. Port-Lavande » sous un Thème de Club. `{{identite.support}}` est le nom que porte le chrome d'un Outil : « Webigestion », ou le Club. Ne jamais écrire l'un ou l'autre en dur dans un exemple qui montre l'identité de l'écran.
  ```html
  <span class="ws-crest"><img src="{{identite.image}}" alt="" /></span> {{identite.nom}}
  ```
- **Le tutoiement** n'est permis qu'à l'exemple de l'Assistant : chaque ligne qui tutoie y porte `<!-- tutoiement: Assistant -->`, que le site ne rend ni ne montre.
- **Une autre image** se dessine en SVG dans `site/examples/images/`, et s'écrit `src="images/<fichier>"`.

## Relire et vérifier

```sh
pnpm site:exemples bouton champ                      # une planche par Fiche, en quelques secondes
pnpm site:exemples bouton --themes jaune-bleu-nuit   # sous un Thème de référence
pnpm site:exemples bouton --telephone                # à largeur de téléphone
```

La commande donne le chemin de chaque image. La relire face à la Fiche, variante par variante et état par état, puis essayer le comportement avec `pnpm site` : aucun test ne compare un rendu.

Une planche a la largeur de la vraie colonne : `site/lib/widths.ts` la donne à la commande, à la page et à la vérification.

```sh
pnpm exec vitest run coherence/doc.test.ts           # balises, classes et icônes
pnpm site:verifier bouton champ --themes webisport,jaune-bleu-nuit
```

La seconde construit le site, passe `design:check` (les feuilles, les scripts et le HTML des exemples), puis ouvre ces Fiches et leurs exemples. Chacun se charge sans erreur, ne déborde ni de la colonne ni d'un téléphone, et passe axe sous ces Thèmes. Sans argument, elle prend toutes les Fiches et tous les Thèmes : c'est ce que joue la CI. Un exemple coûte environ une demi-seconde de navigateur, un Thème presque rien.
