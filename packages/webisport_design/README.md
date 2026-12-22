# webisport_design

Le design system Webisport pour Flutter, tiré par git au tag `vX.Y.Z` (ADR 0007) : les constantes générées (`WsTokens`, `WsWebisportTheme`, `WsMuseumDecor`), le `ThemeData` construit depuis un Thème résolu, les formats de nombre et les polices Fjalla One et DM Sans embarquées. Aucun widget.

```dart
// Le Thème résolu lu en cache, ou à défaut le Thème de mise en service figé au build.
final theme = WsResolvedTheme.fromJson(json); // FormatException si un rôle d'origine manque
MaterialApp(theme: wsThemeData(theme));
// Une app à l'identité Webisport : wsThemeData(WsResolvedTheme.webisport).
```

Un Thème enregistré avant la version 4 de la règle n'a ni teintes, ni trait, ni séries (`themeTint`, `themeTintStrong`, `themeMark`, `themeSeries2`, `themeSeries3`) : la lecture les remplace par leur repli, le fond d'écran pour les teintes et le chrome pour le reste, et le Club garde ses couleurs (ADR 0015). Un rôle d'origine absent, ou tout rôle présent mais illisible, est refusé.

`wsThemeData` donne un `ColorScheme` explicite (`primary` = texte coloré, `primaryContainer` = chrome, `secondary` = accent, le reste fixe dans le Socle), une `ThemeExtension` `WsBrand` (chrome, accent et leurs encres, texte coloré, teintes, trait oblique et séries du Thème, états, Boîtes de chiffres), l'échelle typographique des Outils en Fjalla One et DM Sans, et les rayons du Socle. Le paquet ne dérive aucune couleur : la règle n'existe qu'en TypeScript, dans `@webisport/design` (ADR 0006).

Le relief doux est `WsTokens.shadowSoft`, une liste de deux `BoxShadow` à donner telle quelle à `BoxDecoration.boxShadow` ; l'ombre dure reste un seul `BoxShadow`, `WsTokens.shadowHard`.

Les fichiers `lib/src/*.g.dart` et `fonts/` sont générés par `pnpm design:tokens` et `pnpm polices` dans le dépôt : ne rien y modifier à la main. `resolved_theme.dart` et `theme_data.dart` sont écrits à la main ; `WsResolvedTheme.webisport` porte la version de la règle à la main, à aligner sur `RULE_VERSION` si elle change (un test le vérifie).
