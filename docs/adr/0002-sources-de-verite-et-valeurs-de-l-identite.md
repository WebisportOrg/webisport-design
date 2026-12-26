# Sources de vérité et valeurs de l'identité

Le kit de marque `webisport-studio/brand/` se dit lui-même provisoire. Il n'a ni SVG, ni règles d'usage, et seuls l'app de démo, le kit et les vidéos l'appliquent. Le design system le **remplace** et devient la seule source de vérité de l'identité de Webisport. Le README du kit ne garde qu'un renvoi vers le design system.

**Toute valeur brute vit dans le design system** : couleur, police, rayon, espacement. `webisport-studio` le consomme comme n'importe quel Support. Les fichiers source (logo, Emblème, Néo, polices) et leurs règles vivent dans `webisport-design`, et les Supports en reçoivent des copies sans les modifier. La vectorisation et les variantes manquantes (mono, fond sombre, logotype seul) sont du travail d'exécution, après la carte.

Décidé à la Question [Identité de Webisport : personnalité, Signatures, sources de vérité et sport](https://github.com/WebisportOrg/webisport-design/issues/5).

## Valeurs retenues

- **Bleu `#004AAD`** : la couleur d'identité. Il fait le chrome, les aplats et les grandes surfaces, comme dans l'app de démo. Le bleu nuit `#0A286E` des vidéos en est la variante foncée, pas une troisième couleur.
- **Rouge `#DA1212`** : un accent d'action, rare (onglet actif, filet, bouton d'action principal). Il ne signale jamais une erreur : la couleur d'erreur doit s'en écarter, comme des rouges des Clubs.
- Les deux valeurs restent telles quelles : le blanc y tient 8,1:1 et 5,2:1.
- **Polices** : Fjalla One pour les titres, les noms et les chiffres (elle porte la Signature des capitales condensées), DM Sans pour le texte. Public Sans (tableau de bord) et les six familles de webisport.com disparaissent. Les E-mails du club gardent la pile de polices du système.
- **Aucune identité par sport** : Webifootball, Webivolley et l'app `webisport` multisport partagent la même identité Webisport. Le sport se lit par le nom de l'app, ses pictogrammes et son vocabulaire, jamais par une couleur.
- **Ton** : les règles du kit (phrases courtes, concrètes, au présent ; les personnes portent l'émotion, les écrans apportent la preuve ; vocabulaire de `webisport-context/GLOSSARY.md`) sont le point de départ de la Rédaction.

## DM Sans, gardée sous condition

hallmark classe DM Sans parmi les polices saturées. On la garde quand même, pour trois raisons : en couple avec Fjalla One en capitales, elle ne fait pas générique ; elle fait partie de la charte de l'app, qui plaît ; et elle est déjà embarquée. La direction visuelle doit vérifier sa lisibilité en petite taille dans le tableau de bord dense, ainsi que ses chiffres tabulaires. Un échec rouvrirait la question.

**Vérifié (ADR 0005).** DM Sans se lit bien à 13 px, mais le fichier embarqué n'a pas de chiffres tabulaires. Les chiffres qui s'alignent passent donc en Fjalla One, et DM Sans reste la police du texte.

## Pistes écartées

- **Garder le kit comme source** à côté du design system : cela entretiendrait deux vérités.
- **Le bleu en accent et le rouge en couleur principale**, comme le `primary` Material de l'app de démo : c'est le bleu qui porte le chrome et qui fait reconnaître Webisport.
- **Le rouge comme couleur d'erreur** : il se confond avec l'accent et avec les Clubs rouges.
- **Remplacer DM Sans** par une autre police libre, ou par Atkinson Hyperlegible Next : on perdrait une part de ce qui plaît, sans preuve d'un gain.
- **Un accent ou une variante par sport** : une couche de plus à articuler avec le Thème de Club, que celui-ci recouvrirait de toute façon.

## Conséquences

- `webisport-studio/brand/` devient un renvoi, et les `brand.ts` Remotion liront les valeurs du design system.
- Le tableau de bord quitte Public Sans, et webisport.com quitte Poppins et ses autres familles.
- Les fichiers du logo, de l'Emblème et de Néo entrent dans `webisport-design`, et leur vectorisation se fera à l'exécution.
- Les bleus de dégradé hors kit des vidéos (`#0D57C2`, `#1462CF`, `#2F6BFF`) et le fond `#020027` du film v2 disparaissent.
