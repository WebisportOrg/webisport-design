# webisport-design

Le design system de Webisport : l'identité commune, le Thème de chaque Club et leur application aux Supports de Webisport (applications Flutter des Clubs et apps sportives, tableau de bord et sites WordPress des Clubs, site public, contenus de `webisport-studio`). Le design system de Katalyx (`../../Katalyx/katalyx-design/`) sert de référence de méthode ; le Système de design de l'État (DSFR) et Material Design servent de références de rigueur.
Vocabulaire dans `GLOSSARY.md`.

Le vocabulaire partagé de Webisport vit dans `../webisport-context/GLOSSARY.md` ; le kit de marque actuel (logos, polices) dans `../webisport-studio/brand/`.

## L'usine

Un workspace pnpm (ADR 0007) : la racine, privée, porte la source (`tokens/`), la chaîne (`chaine/`), les assets, la doc, le Site de documentation (`site/`, ADR 0017), les skills et la CI ; `packages/design/` (`@webisport/design`, npm) et `packages/webisport_design/` (Dart, tiré par git) sont publiés sous une version unique.

- **Node 24** (`.nvmrc`) et **pnpm 10.34.9** (champ `packageManager`), versions exactes (`save-exact`). Flutter 3.44 pour le paquet Dart, `uv` pour `pnpm polices`, `gitleaks` dans le `PATH`.
- `pnpm verifier` : biome, typecheck, Vitest (chaîne, dérive, doc, lecture d'une Fiche), Dart, le site, gitleaks. **Un ticket est fini quand cette commande est verte.** Le site demande le navigateur de Playwright : `pnpm exec playwright install --only-shell chromium`.
- `pnpm verifier:rapide` : biome, typecheck, Vitest et le `design:check` du site, pendant un ticket. Il ne remplace pas la commande entière.
- `pnpm site` : le site en développement, sur http://localhost:4321 (la recherche n'y a pas d'index).
- `pnpm site:verifier` : `design:check`, la construction, les liens et les ancres, puis Playwright et axe. `pnpm site:verifier bouton socle/elevation --themes webisport,jaune-bleu-nuit` s'en tient à ces Fiches et, pour leurs exemples, à ces Thèmes ; un Thème se nomme par son `id` de `packages/design/derivation/vecteurs.json`.
  Une page écrite à la main se nomme aussi : `pnpm site:verifier themes-de-club bien-demarrer` (`principes`, `contribuer`).
- `pnpm site:exemples bouton champ` : une planche des exemples de ces Fiches, à relire pendant qu'on les écrit (`--themes <ids>`, `--telephone`).
- `pnpm design:tokens` : régénère les sorties depuis `tokens/` (rien n'est écrit si un contrôle échoue). À lancer après toute modification de la source ou d'une Fiche, puis commiter le résultat : le test de dérive refuse sinon.
- `pnpm planches` : écrit les Planches du Socle dans `node_modules/.cache/planches/`, depuis les sorties de la chaîne (`--captures` pour des PNG). Elles ne sont jamais comparées par capture.
- `pnpm polices` : régénère les polices depuis `assets/polices/`, seulement quand une source ou le script change.
- `pnpm release <x.y.z>` : aligne la version, régénère, vérifie, commite et tague. Ne pousse rien.
- `pnpm vocabulaire` : tire la liste des termes « _Avoid_ » de `../webisport-context/GLOSSARY.md` (au commit qu'a en tête ce dépôt voisin, jamais modifié) dans `vocabulaire/avoid.json`, avec sa provenance ; puis `pnpm design:tokens` en écrit la règle `context-vocabulary`. Un test compare la liste à GLOSSARY.md au commit épinglé quand le dépôt voisin est là ; la CI, qui ne l'a pas, juge la règle par le test de dérive.
- Les tracés de l'identité (`assets/identite/` : logo, Emblème, Néo et sa variante) et les glyphes métier (`assets/icones/`) sont des SVG écrits à la main, jamais produits par un modèle d'image ni par un outil de vectorisation (amendement de l'ADR 0010) ; leur provenance est dans `assets/identite/SOURCES.md`. `pnpm design:tokens` les livre dans `packages/design/identite/` et `icones/`, les glyphes aussi dans `packages/webisport_design/icones/`, et décline le logo. Un tracé changé se pose sur sa Planche (Identité, Icônes) à côté de sa source, et n'est validé que par Victor.
- Aucune couleur, capture ni donnée d'un Club réel, nulle part : seulement l'identité Webisport et des Thèmes de référence fictifs (ADR 0004).
- La règle de dérivation du Thème de Club n'existe qu'une fois, dans `packages/design/src/theme/` (ADR 0006). Les Thèmes de référence s'écrivent dans `tokens/themes-de-reference.json` (deux couleurs chacun, plus un contexte du modifier `club` dans le resolver) ; `pnpm design:tokens` en écrit les `tokens/club-*.tokens.json` et les vecteurs du plugin, à ne jamais modifier à la main.
- Les garde-fous (ADR 0008) : la commande `webisport-design` (`packages/design/src/cli/`, `src/guardrails/`) et ses règles ast-grep `packages/design/rules/<règle>.yml`, un document par langage (`dart`, `php`, `css`, `tsx`, qui lit aussi JS, et `html`, qui lit le HTML d'un fichier PHP hors de ses balises), d'identifiant `<règle>/<langage>`. Une règle `lint` d'un `regles.md` a son fichier, et l'inverse (test de la doc). `levels.json`, `empty-words.yml`, `context-vocabulary.yml` et `gradient-or-glow.yml` (`chaine/ombres.ts`) sont écrits par `pnpm design:tokens`, jamais à la main. Chaque règle a ses Supports factices `src/guardrails/fixtures/<règle>/fails.*` et `passes.*`, en code fictif, sans donnée de Club réel. Le tutoiement de l'Assistant, seule exception à une règle Floor, se reconnaît dans `src/guardrails/assistant.ts` (amendement de l'ADR 0009). Appeler le binaire ast-grep du paquet, jamais `sg` du PATH (util-linux).
- Le site ne lit une Fiche que par `site/lib/sheet.ts`, et ne porte aucun texte de Fiche. Une phrase qui raconte d'où vient une valeur se met entre `<!-- provenance:debut -->` et `<!-- provenance:fin -->` : le site la masque, l'agent la lit. En début de ligne, chaque balise est seule sur sa ligne. Ce qu'une Fiche remplace va dans sa rubrique « Migration », facultative et en dernier.
- Les exemples des Composants et des Modèles vivent dans `site/examples/<partie>/<fiche>.{html,css,js}`, et les Fiches les appellent par `<!-- exemple <fiche>:<exemple> -->`. Une Fiche Spécifiée ou Prête naît avec les siens. Pour en écrire : [`docs/agents/exemples.md`](docs/agents/exemples.md).
- Le visuel d'une Fondation (`site/components/foundations/`) se choisit par la famille de son tableau de jetons, dans `index.tsx` ; ses valeurs viennent de ce tableau ou de la source, jamais recopiées. Un rendu commun au site et aux Planches s'écrit dans `planches/rendus.ts`.
- « Bien démarrer » vit dans `site/content/bien-demarrer/*.md`, où `{{version}}` est celle du paquet. Une commande qui change se rejoue avec le paquet, dans un dossier vide.
- Identifiants de code en anglais ; doc, messages et commentaires en français (spec #15).

## Conventions

### Langue

Docs, tickets et ADR en français.

### Commits

Messages de commit au format [gitmoji](https://gitmoji.dev) : un emoji Unicode en tête, puis un résumé court (ex. `✨ Ajoute les jetons de couleur`). Utiliser l'emoji Unicode, pas le shortcode.

## Agent skills

### Exemples du site

Illustrer un Composant ou un Modèle : ses fichiers, sa feuille, son comportement, sa vérification. See `docs/agents/exemples.md`.

### Issue tracker

Issues et specs dans les GitHub Issues de `WebisportOrg/webisport-design` (via le CLI `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

Les cinq labels canoniques par défaut (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context : un `GLOSSARY.md` et `docs/adr/` à la racine. See `docs/agents/domain.md`.
