# @webisport/design

Le design system Webisport pour le web et Node : les variables `--ws-*` des Gammes Outils (`outils.css`) et Publication (`publication.css`), le pont Tailwind v4 (`tailwind.css`), la règle de dérivation du Thème de Club (`@webisport/design/theme`) et ses vecteurs (`derivation/vecteurs.json`), la commande `webisport-design`, les formats de nombre (`@webisport/design/number-format`), la table des valeurs des E-mails (`email/valeurs.json`) et les polices en woff2 (`polices/`).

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
| `version` | La version de la règle qui l'a calculé (entier). Un Thème d'une autre version se recalcule par `webisport-design deriver`. |
| `color1`, `color2` | Les deux couleurs saisies, en `#rrggbb` minuscule. Elles ne décident d'aucun rôle. |
| `chrome`, `onChrome` | Le chrome en aplat exact (la couleur la plus foncée, ou le neutre foncé du Socle) et son encre. |
| `accent`, `onAccent` | L'accent en aplat exact et son encre. |
| `coloredText` | Le texte coloré, dérivé du chrome et tenu à 4,5:1 sur les fonds clairs du Socle. |
| `chromeIsFallback` | Le chrome a pris le neutre foncé du Socle : aucune couleur ne tient le blanc à 4,5:1. |
| `accentNearWhite` | L'accent est quasi blanc : le filet des E-mails passe au chrome seul. |
| `warnings` | Les avertissements de la saisie, qui ne bloquent jamais : `code` (`near-gray-or-white`, `low-contrast-between`, `near-error-hue`), `colors` (les couleurs saisies en cause) et `message` (en français, pour le formulaire). |

Une couleur qui n'est pas un `#rrggbb` lève une `TypeError`.

## Les vecteurs : `derivation/vecteurs.json`

Le Thème résolu de chaque Thème de référence (des Thèmes de Club fictifs et l'identité Webisport), pour vérifier une autre lecture de la règle sans la refaire. Le contrôle serveur du plugin s'en sert avant d'enregistrer un Thème résolu : il ne dérive pas, il vérifie.

| Champ | Contenu |
|---|---|
| `ruleVersion` | La version courante de la règle. |
| `knownVersions` | Les versions qu'un Thème résolu enregistré peut porter. Une autre est refusée. |
| `pairs` | Les paires déclarées : `foreground` (un rôle), `background` (un rôle, ou un fond du Socle en `#rrggbb`) et `min`, le rapport de contraste WCAG 2 à atteindre sur les hex. |
| `themes` | Pour chaque Thème de référence : `id`, `name`, `input` (`color1`, `color2`) et `theme`, le Thème résolu attendu, tel que ci-dessus. |

Le contrôle serveur refuse un Thème résolu dont la version n'est pas dans `knownVersions`, dont un rôle n'est pas un `#rrggbb`, ou dont une paire de `pairs` n'atteint pas son `min`. La luminance est celle de WCAG 2 (seuil de linéarisation 0,04045).

## La commande `webisport-design deriver`

```sh
webisport-design deriver --couleur-1 '#eec21b' --couleur-2 '#162657' --sortie theme-de-mise-en-service.json
```

Elle écrit le Thème résolu d'un Club, calculé par la même règle : c'est le Thème de mise en service qu'une Application de Club fige au build, et le chemin de tout ce qui écrit les couleurs d'un Club hors du formulaire (import, WP-CLI). Sans `--sortie`, le Thème résolu sort sur stdout. Sur un fichier existant, elle recalcule un Thème d'une autre version de la règle et laisse tel quel un Thème à jour. Les avertissements sortent sur stderr et ne bloquent pas ; une couleur illisible fait sortir en code 1, un appel incomplet en code 2.
