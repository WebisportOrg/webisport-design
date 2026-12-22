# Une seule dérivation, calculée à l'enregistrement

Les couleurs d'un Club ne sont connues qu'à l'exécution, dans `parametres-club` (ADR 0004). Il faut pourtant en tirer des rôles sûrs : encres, rôle de texte dérivé du chrome, repli sur le neutre foncé, contrôle des paires AA. Aujourd'hui, la dérivation est écrite en PHP pour le tableau de bord (`Webisport_Dashboard_Theme`), à la main dans chaque `color_scheme.dart`, et nulle part pour les E-mails. Elle repose sur Material (`fidelity`, ADR 0004), dont il existe une implémentation officielle en TS et en Dart, mais aucune en PHP.

**La dérivation n'existe qu'une fois, en TypeScript, dans le design system.** Elle s'exécute à trois endroits :

- dans **la chaîne**, pour l'identité Webisport et les Thèmes des Clubs fictifs ;
- dans **le formulaire des couleurs du tableau de bord**, quand l'équipe ou le Club enregistre son Thème : elle fait l'aperçu, l'avertissement à la saisie et le contrôle des paires, puis enregistre le **Thème résolu** (les rôles en hex et la version de la règle) à côté des deux couleurs ;
- dans **la commande `webisport-design deriver`**, en Node, pour reprendre les Clubs existants et recalculer le parc quand la règle change.

Tous les autres consommateurs (PHP, CSS, E-mails, kit Elementor, Dart) ne font que lire des hex. Aucun ne dérive.

**Amendement (ADR 0015).** La règle passe en version 4 : le Thème résolu gagne la teinte, le trait et les séries de graphique. Un rôle absent d'un ancien Thème résolu prend un neutre fixe ou le chrome, jamais un calcul du Support.

Décidé à la Question [Chaîne de génération, distribution et garde-fous](https://github.com/WebisportOrg/webisport-design/issues/8), sur la recherche [Des jetons aux thèmes de chaque cible](https://github.com/WebisportOrg/webisport-design/issues/3).

## La chaîne

L'outillage est repris de l'ADR 0009 de Katalyx : source DTCG 2025.10, parser Terrazzo épinglé à une version exacte, émetteurs TS maison, Node 24, pnpm, Vitest. On garde aussi le test de dérive et les contrôles avant émission : si l'un échoue, rien n'est écrit. Les sorties sont en hex `srgb`. Seul ajout : un modifier `club`, dont les valeurs sont fournies par le Club et non décidées par le design system.

## Chaque cible

- **Application de Club** : au démarrage, elle lit le Thème résolu en cache, ou à défaut le **Thème de mise en service** figé au build. Elle rafraîchit `/v2/club/infos` en arrière-plan, et le nouveau Thème s'applique au lancement suivant, jamais en cours de session. L'écran de démarrage n'attend jamais le réseau.
- **Paquet Dart** : il livre un `ThemeData` complet, construit depuis le Thème résolu. Il comprend un `ColorScheme` explicite (plus de `fromSeed` ni de surcharges), une `ThemeExtension` pour les rôles hors Material (chrome, accent et son encre, états, Boîtes de chiffres), Fjalla One et DM Sans embarquées (plus de `google_fonts` par le réseau), et les formats de nombre. Les constantes sont générées, le `ThemeData` est écrit à la main dans le paquet.
- **Web** : il n'y a qu'un vocabulaire, `--ws-*`. Le plugin l'injecte depuis le Thème résolu, dans le tableau de bord comme sur le Site public.
- **Kit Elementor** : à chaque enregistrement du Thème, le plugin écrit les quatre `system_colors` du kit (`primary` = chrome, `secondary` = accent, `text` = encre neutre, `accent` = rôle dérivé) et ses typographies. Le garde du Rédacteur les verrouille.
- **E-mails** : le gabarit inline les hex du Thème résolu et la table des valeurs du Socle.
- **Écusson** : sur le web, un nouvel Écusson s'applique tout de suite. Dans l'app, il reste figé au build avec l'icône et l'écran de démarrage, pour qu'ils ne se contredisent jamais. L'équipe publie une version à la demande, et le design system en fournit la Fiche et les gabarits.

## Pistes écartées

- **Une dérivation en PHP et une en Dart**, tenues d'accord par des vecteurs de test : il faudrait porter HCT et `fidelity` en PHP, puis garder trois implémentations d'une même règle.
- **Une dérivation en PHP seul**, servie à l'app par l'API : le même portage, et la chaîne aurait besoin de la règle en TS de toute façon.
- **Une dérivation dans chaque cible, à l'exécution** : chaque Support recalculerait les contrastes, et un écart entre deux implémentations ne se verrait qu'à l'écran.
- **Appliquer un nouveau Thème en cours de session**, ou attendre le réseau au démarrage : l'écran changerait sous les doigts, ou s'ouvrirait lentement hors réseau.
- **Un export JSON du kit Elementor**, ou un CSS qui le surcharge : le premier risque d'écraser d'autres réglages, et le second dédouble la source et fait afficher de fausses couleurs à l'éditeur.
- **L'Écusson de l'app lu à l'exécution** : l'icône et l'écran de démarrage, figés au build, montreraient l'ancien.

## Conséquences

- `Webisport_Dashboard_Theme` disparaît, et `--webisport-*` aussi. Le CSS du plugin ne lit plus `--e-global-*`.
- Les huit `ws_theme.dart` et tous les `color_scheme.dart` disparaissent.
- Une règle de dérivation changée ne s'applique à un Club qu'après `webisport-design deriver` ou un nouvel enregistrement. Entre-temps, ses anciens hex restent conformes à l'AA.
- Tout ce qui écrit les couleurs d'un Club ailleurs que dans le formulaire (import, WP-CLI) doit passer par `webisport-design deriver`.
- On vérifiera à l'exécution, sur la pile de test de `webisport-hosting`, comment Elementor régénère le CSS du kit après une écriture directe.
