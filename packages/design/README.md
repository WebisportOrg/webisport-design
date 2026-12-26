# @webisport/design

Le design system Webisport pour le web et Node : les variables `--ws-*` des Gammes Outils (`outils.css`) et Publication (`publication.css`), le pont Tailwind v4 (`tailwind.css`), la règle de dérivation du Thème de Club (`@webisport/design/theme`) et ses vecteurs (`derivation/vecteurs.json`), la commande `webisport-design`, les formats de nombre (`@webisport/design/number-format`), la règle des deux lettres (`@webisport/design/initials`) et ses vecteurs (`initiales/vecteurs.json`), l'encre d'un fond venu des données (`@webisport/design/ink`) et ses vecteurs (`encre/vecteurs.json`), la table des valeurs des E-mails (`email/valeurs.json`), les polices en woff2 (`polices/`), les tracés de l'identité (`identite/`), les glyphes métier (`icones/`) et les gabarits de l'Écusson (`@webisport/design/crest-templates`).

Tout ce paquet est généré depuis la source du dépôt [`webisport-design`](https://github.com/WebisportOrg/webisport-design) : ne rien y modifier à la main. Le code est sous licence MIT ; le nom, le logo, l'Emblème et Néo de Webisport sont réservés (`TRADEMARKS.md`) ; les polices sont sous OFL.

```css
@import "@webisport/design/tailwind.css";
```

## La règle de dérivation

Une seule fonction publique (ADR 0004 et 0006) : deux couleurs saisies en entrée, le Thème résolu et ses avertissements en sortie. Le module est en ESM, sans module de Node : il tourne dans le navigateur (le formulaire du Thème du tableau de bord) comme dans Node.

```js
import { deriveTheme } from '@webisport/design/theme'

const theme = deriveTheme('#eec21b', '#162657') // « Couleur principale », « Couleur secondaire »
// theme.chrome === '#162657' : la plus foncée fait le chrome, quel que soit l'ordre de saisie.
```

Le Thème résolu est un objet JSON, enregistré tel quel à côté des deux couleurs :

| Champ | Contenu |
|---|---|
| `version` | La version de la règle qui l'a calculé (entier). Elle vaut 4 aujourd'hui ; un Thème des versions 1 à 3 se recalcule par `webisport-design deriver`. |
| `color1`, `color2` | Les deux couleurs saisies, en `#rrggbb` minuscule. Elles ne décident d'aucun rôle. |
| `chrome`, `onChrome` | Le chrome en aplat exact (la couleur la plus foncée, ou le neutre foncé du Socle) et son encre. |
| `accent`, `onAccent` | L'accent en aplat exact (l'autre couleur ; au repli du chrome, celle des deux qui contraste le plus avec le neutre foncé, depuis la version 2 de la règle) et son encre. |
| `coloredText` | Le texte coloré, dérivé du chrome et tenu à 4,5:1 sur les fonds clairs : `background`, `surface`, `themeTint`, `themeTintStrong` et les cinq lavis des Couleurs de sujet (`success-tint`, `warning-tint`, `error-tint`, `upcoming-tint`, `online-tint`). |
| `themeTint`, `themeTintStrong` | La Teinte du Thème, et sa version appuyée au survol et à l'appui (version 4 de la règle). Elles viennent du chrome ou, s'il est le neutre de repli ou presque gris, de l'autre couleur du Club. |
| `themeMark` | Le trait oblique sur un fond clair : l'accent, ou le chrome si l'accent est quasi blanc (version 4). |
| `themeSeries2`, `themeSeries3` | Les 2ᵉ et 3ᵉ séries d'un graphique, de la même couleur que la teinte ; la 1ʳᵉ est `chrome` (version 4). La 3ᵉ ne tient pas 3:1 sur une Carte : en barre ou en anneau seulement, jamais en courbe. |
| `chromeIsFallback` | Le chrome a pris le neutre foncé du Socle : aucune couleur ne tient le blanc à 4,5:1. |
| `accentNearWhite` | L'accent est quasi blanc : le filet des E-mails passe au chrome seul. |
| `warnings` | Les avertissements de la saisie, qui ne bloquent jamais : `code` (`near-gray-or-white`, `low-contrast-between`, `near-error-hue`), `colors` (les couleurs saisies en cause) et `message` (en français, pour le formulaire). |

Une couleur qui n'est pas un `#rrggbb` lève une `TypeError`.

## Les vecteurs : `derivation/vecteurs.json`

Le Thème résolu de chaque Thème de référence (des Thèmes de Club fictifs et l'identité Webisport), pour vérifier une autre lecture de la règle sans la refaire. Le contrôle serveur du plugin s'en sert avant d'enregistrer un Thème résolu : il ne dérive pas, il vérifie.

| Champ | Contenu |
|---|---|
| `ruleVersion` | La version courante de la règle. |
| `knownVersions` | Les versions acceptées à l'enregistrement d'un Thème résolu : la 4 seule. Une autre est refusée. |
| `pairs` | Les paires déclarées : `foreground` (un rôle), `background` (un rôle, ou un fond du Socle en `#rrggbb`) et `min`, le rapport de contraste WCAG 2 à atteindre sur les hex. |
| `fallbacks` | Pour chaque rôle entré à la version 4, ce qu'un Support affiche s'il manque : un neutre en `#rrggbb`, ou le nom d'un rôle du même Thème (`chrome`). |
| `fallbackChrome` | Le neutre foncé du Socle, que prend le chrome quand aucune couleur du Club ne tient le blanc à 4,5:1. |
| `themes` | Pour chaque Thème de référence : `id`, `name`, `input` (`color1`, `color2`) et `theme`, le Thème résolu attendu, tel que ci-dessus. |

Le contrôle serveur refuse d'enregistrer un Thème résolu dont la version n'est pas dans `knownVersions`, dont un rôle n'est pas un `#rrggbb`, ou dont une paire de `pairs` n'atteint pas son `min`. La luminance est celle de WCAG 2 (seuil de linéarisation 0,04045).

À l'affichage, un Thème enregistré avant la version 4 reste valable : le Support prend dans `fallbacks` les rôles qui lui manquent, ne calcule rien et ne rejette pas le Thème (ADR 0015). Seul l'enregistrement exige la version 4.

## La commande `webisport-design deriver`

```sh
webisport-design deriver --couleur-1 '#eec21b' --couleur-2 '#162657' --sortie theme-de-mise-en-service.json
```

Elle écrit le Thème résolu d'un Club, calculé par la même règle : c'est le Thème de mise en service qu'une Application de Club fige au build, et le chemin de tout ce qui écrit les couleurs d'un Club hors du formulaire (import, WP-CLI). Sans `--sortie`, le Thème résolu sort sur stdout. Sur un fichier existant, elle recalcule un Thème d'une autre version de la règle et laisse tel quel un Thème à jour. Les avertissements sortent sur stderr et ne bloquent pas ; une couleur illisible fait sortir en code 1, un appel incomplet en code 2.

## Les garde-fous d'un Support

Les garde-fous viennent tous de ce paquet, par la commande `webisport-design`, qui embarque ast-grep à une version épinglée (ADR 0008) : les mêmes règles en YAML (`rules/<règle>.yml`, un document par langage) lisent le Dart, le PHP (et le HTML écrit hors de ses balises), le JS, le CSS et le TSX. Elles montent avec le paquet et avec le skill `design-system`, dans la même PR du Support.

```sh
npx webisport-design init --gamme outils --identite club   # ou --gamme publication, --identite webisport
npm run design:check                                        # webisport-design verifier
```

`init` est idempotent : on le relance à chaque montée du paquet, et il dit alors ce qui a changé dans les règles depuis le skill installé (nouvelles, retirées, reformulées, passées à un autre niveau). Il écrit le script `design:check` dans le `package.json` (un Support qui n'en a pas, comme une app Flutter ou le plugin, en reçoit un minimal qui épingle le paquet), les hooks Claude Code de `.claude/settings.json` (le Floor du fichier modifié, puis les fichiers de la branche à l'arrêt), le skill `design-system` dans `.claude/skills/design-system/`, à la version du paquet, et `webisport-design.json` :

| Champ | Contenu |
|---|---|
| `range` | La Gamme du Support : `outils` ou `publication`. |
| `identity` | `webisport`, ou `club` pour un Support qui porte le Thème d'un Club : la règle `emblem-on-club-support` n'y juge qu'alors. |
| `assistant` | Facultatif : les fichiers du code de l'Assistant, les seuls où un texte repéré tutoie. `init` garde la liste. |
| `rules` | Les règles lint actives à cette version du paquet. |
| `ratchet` | Le Cliquet : par fichier et par règle, les infractions héritées tolérées. Il ne fait que baisser. |

`webisport-design verifier` fait trois choses, et rien d'autre : le lint des règles Floor et Reflex à travers le Cliquet (une infraction nouvelle est refusée, Floor compris ; une baisse est acceptée et réécrite), le contrôle des Levées (refusées sur un Floor, sur un identifiant inconnu, avec une raison de moins de 24 caractères ou recopiée) et l'accord du skill et du paquet. Les options : `--absorber=<règle,…>` fait entrer l'existant d'une règle nouvelle dans le Cliquet, dans la PR qui monte le paquet ; `--modifies` ne juge que les fichiers modifiés depuis la base de la branche ; `--floor <fichier>` ne rend que les échecs Floor d'un fichier.

Une Levée, pour une règle Reflex seulement, s'écrit dans un commentaire, sur la ligne au-dessus du code qu'elle excepte : `ast-grep-ignore: <règle> — <raison>`. Pour une règle jugée à la relecture : `levée: <règle> — <raison>`. Un `ast-grep-ignore` nu, ou suffixé d'un langage, est refusé : il lèverait toutes les règles.

Le tutoiement de l'Assistant est la seule exception à une règle Floor. Il passe dans un fichier nommé par `assistant`, sur une ligne qui porte le repère `tutoiement: Assistant` dans un commentaire, ou sous une ligne qui ne porte que lui. Un texte de plusieurs lignes le porte sur chacune. Il n'ouvre que `formal-address`.

Ne sont jamais jugés : les dépendances (`node_modules/`, `vendor/`), les sorties (`build/`, `dist/`, `.dart_tool/`), le code généré (`*.g.dart`, `*.freezed.dart`), les tests, `.claude/` et la copie du paquet (`assets/vendor/webisport-design/`). Le code de la visite spatiale du Musée vit sous un dossier `museum/` : c'est le seul endroit où les jetons du Décor sont permis. Un fichier PHP est lu deux fois : son code entre `<?php` et `?>` (chaînes, heredocs) par les documents `php`, puis le HTML écrit hors des balises PHP par les documents `html` (attributs, balises) et, dans ses `<style>`, par les documents `css`. Un attribut écrit par PHP au milieu d'une balise (`<img <?php echo $attrs; ?>>`) n'y est pas vu : écrire `alt` et `style` en clair.

### Avant le déploiement de chaque Support

`design:check` est une étape **bloquante** de chaque Support, avant tout déploiement : dans sa CI, ou, pour un Support sans CI, dans le script versionné qui est sa seule voie de déploiement et qui refuse un arbre modifié (ADR 0008, amendement), à côté de ses lints propres (`flutter analyze`, ESLint…), qui restent en place (récit 63). La CI a donc besoin de Node. Les Supports factices du test de la commande (`src/guardrails/fixtures/`) montrent ce que chaque règle refuse et accepte.

```yaml
- uses: actions/setup-node@v5
  with:
    node-version: 24
- run: npm ci
- run: npm run design:check            # bloque : le job de déploiement en dépend (needs:)
- run: npx webisport-design sync --verifier   # Support PHP seulement : la copie du paquet est intacte
```

| Support | Où l'étape bloque |
|---|---|
| Applications (Flutter) | le workflow `store-deploy`, avant la construction des versions des stores |
| `plugin-webisport` | le workflow de release du plugin, avant le paquet FTP ; avec `sync --verifier` |
| Webigestion | son script de déploiement, lancé d'un poste : seule voie vers la production, il refuse un `main` modifié ou non poussé |
| `webisport-studio` | la CI de chaque PR, avant le rendu des productions |

Le relecteur sans contexte (`relecteur.md` du skill) se lance après `design:check`, avant la PR : son avis ne bloque pas.

## La commande `webisport-design sync`

Un Support sans bundler (le plugin, déployé par FTP) reçoit une copie commitée du paquet dans `assets/vendor/webisport-design/` : `outils.css` et `publication.css` avec leurs polices et licences, `derivation/vecteurs.json` (le contrôle serveur du Thème), `initiales/vecteurs.json` (les cas sur lesquels se vérifie le portage PHP des initiales), `email/valeurs.php` (la table des E-mails en tableau PHP), `theme/` (le module de dérivation, tel que le paquet le publie), `material-color-utilities/` (sa dépendance, en entier, à la version épinglée, avec sa licence Apache-2.0), `LICENSE` et `manifest.json` (versions et empreintes).

Le module se charge sans bundler, par une import map (en WordPress ≥ 6.5, `wp_register_script_module`) qui résout les deux identifiants nus vers la copie :

```html
<script type="importmap">{"imports":{
  "@webisport/design/theme": ".../assets/vendor/webisport-design/theme/index.js",
  "@material/material-color-utilities": ".../assets/vendor/webisport-design/material-color-utilities/index.js"}}</script>
```

```sh
npx webisport-design sync              # écrit la copie, à commiter
npx webisport-design sync --verifier   # refuse une copie modifiée, incomplète, ou d'une autre version que celle épinglée
```

## Les tracés de l'identité : `identite/` et `icones/`

Réservés à Webisport (`TRADEMARKS.md`) : à copier tels quels, sans les modifier ni les recolorer. Tous sont validés par Victor (#71).

| Fichier | Usage |
|---|---|
| `identite/logo.svg` | Le logo sur fond clair. |
| `identite/logo-fond-sombre.svg` | Le logo sur fond foncé ou sur une photo : son liseré blanc détache le disque bleu. |
| `identite/logo-mono.svg` | Le logo à une seule encre, les blancs évidés (gravure, tampon, impression à une couleur). |
| `identite/logotype.svg` | « WEBISPORT » seul, en ligne, en bleu. |
| `identite/logo-email.png` | Le logo des E-mails à l'identité Webisport : 320 px de large, à afficher à 160 px, sans transparence. Les E-mails du club n'en ont pas (ADR 0010). |
| `identite/embleme.svg` | L'Emblème : 24 px au moins, zone de protection d'un quart de sa taille, sur fond clair ou sur une pastille blanche (ADR 0010). |
| `identite/neo.svg` | Néo, membres clairs, sur fond foncé. 96 px au moins. |
| `identite/neo-membres-bleu-nuit.svg` | Néo, membres bleu nuit, sur fond clair. 96 px au moins. |
| `icones/*.svg` | Les glyphes métier (score, classement, convocation, maillot, terrain, résultats, cône pour les Entraînements, joueur pour les Stages), sur la grille de Material Symbols Rounded : 24 × 24, trait de 2, `currentColor` ; `<nom>.svg` en contour, `<nom>-plein.svg` pour l'état actif (ADR 0005). |

Ni l'Emblème ni Néo ne se posent sur un Support à l'identité d'un Club.

## La règle des deux lettres : `@webisport/design/initials`

Les initiales qui remplacent la photo d'une personne dans un Portrait, et celles qui remplacent l'Écusson d'un Club sur un écran à l'identité Webisport (Fiche Portrait, Fondation Écusson). Écrite une seule fois, ici et dans `webisport_design` ; un Support ne la recode pas. La casse vient de la règle : n'ajoutez pas de `text-transform`. Une chaîne vide dit qu'aucune lettre n'est trouvée, et le Portrait prend l'icône `person`.

```js
import { clubInitials, personInitials } from '@webisport/design/initials'

personInitials('Jean-Marc Aubry') // « JA » : le premier prénom, puis le dernier mot du nom
personInitials('Sonia de Keller') // « SK » : la particule ne compte pas
personInitials('Nadia') // « Na » : un seul mot donne ses deux premières lettres
clubInitials('Racing Club de la Plaine') // « RC » : les articles et « de » ne comptent pas
```

Les cas de la règle sont dans `initiales/vecteurs.json` (`person` et `club`, chacun `{ name, initials }`) : une autre implémentation, comme celle du plugin, s'y vérifie. Le portage PHP du plugin, qui calcule les initiales côté serveur, est une des deux exceptions nommées de `uppercase-in-source` : il met la première lettre en capitale dans la fonction ou la méthode qui la porte, nommée `initial`, `initials`, `…_initials` ou `…Initials` (#54).

## L'encre d'un fond venu des données : `@webisport/design/ink`

Dans l'app, une valeur dont le Club choisit la couleur (le secteur d'un partenaire, la catégorie d'un article du wiki) garde cette couleur en fond d'Étiquette (Fiche Étiquette). `inkOn` rend l'encre à poser dessus : le blanc s'il tient 4,5:1, sinon l'encre foncée du Socle, sinon le noir pur. Une couleur qui n'est pas un `#rrggbb` lève une `TypeError` : l'Étiquette est alors neutre.

```js
import { inkOn } from '@webisport/design/ink'

inkOn('#e02f2f') // « #ffffff »
inkOn('#7bd63c') // « #15191e »
inkOn('#777777') // « #000000 » : ni le blanc (4,48:1) ni l'encre foncée (3,94:1) ne tiennent
```

La même fonction donne l'encre d'une publication sur le fond que son auteur a choisi (`--ws-post-white`, `-red`, `-black`, `-green`, `-purple`, `-yellow`, `-blue`, Fondation Couleur).

Les cas sont dans `encre/vecteurs.json` (`inkOn`, chacun `{ color, ink, why }`) ; `webisport_design` s'y vérifie aussi.

## Les gabarits de l'Écusson : `@webisport/design/crest-templates`

Pour préparer une nouvelle version d'Application de Club depuis l'Écusson du Club et son Thème résolu, sans rien inventer (récit 48). Chaque fonction rend un SVG, à passer en PNG par l'outil de son choix ; l'Écusson y est posé tel quel, proportions gardées, sur une pastille claire. Les gabarits des fiches des stores se terminent par « Propulsé par Webisport », loin de l'Écusson (ADR 0001, 0010) ; le trait oblique y est debout, à l'accent, devant le nom du Club ou la première ligne de la légende (ADR 0016). Le nom et la légende se passent en casse normale : le gabarit écrit lui-même leurs capitales dans le SVG, puisqu'un moteur de rendu peut ignorer `text-transform`, et garde la casse d'origine en `aria-label`. C'est l'autre exception nommée de `uppercase-in-source` (#65).

```js
import {
  appIcon,
  splashScreen,
  storeFeatureGraphic,
  storeScreenshot,
  lightBadge,
} from '@webisport/design/crest-templates'

const crest = { href: 'data:image/png;base64,…', width: 400, height: 460 }
const icone = appIcon({ crest, theme }) // 1024 × 1024, au chrome, Écusson dans la zone sûre d'Android
const demarrage = splashScreen({ crest, theme, width: 1290, height: 2796 })
const fiche = storeFeatureGraphic({ crest, theme, clubName: 'US Exemple' }) // 1024 × 500, Google Play
// Une capture des fiches : 1320 × 2868 (App Store) ou 1080 × 1920 (Google Play) ; `demo: true`
// ajoute « Données de démonstration ».
const capture = storeScreenshot({ theme, screenshot, caption: 'Les convocations du week-end', store: 'app-store' })
const pastille = lightBadge({ crest, width: 40 }) // marge de 4 px jusqu'à 40 px, 8 au-delà
```
