# webisport_design

Le design system Webisport pour Flutter, tiré par git au tag `vX.Y.Z` (ADR 0007) : les constantes générées (`WsTokens`, `WsWebisportTheme`, `WsMuseumDecor`), le `ThemeData` construit depuis un Thème résolu, les formats de nombre et les polices Fjalla One et DM Sans embarquées. Aucun widget.

```dart
// Le Thème résolu lu en cache, ou à défaut le Thème de mise en service figé au build.
final theme = WsResolvedTheme.fromJson(json); // FormatException si un rôle manque
MaterialApp(theme: wsThemeData(theme));
// Une app à l'identité Webisport : wsThemeData(WsResolvedTheme.webisport).
```

`wsThemeData` donne un `ColorScheme` explicite (`primary` = texte coloré, `primaryContainer` = chrome, `secondary` = accent, le reste fixe dans le Socle), une `ThemeExtension` `WsBrand` (chrome, accent et leurs encres, états, Boîtes de chiffres), l'échelle typographique des Outils en Fjalla One et DM Sans, et les rayons du Socle. Le paquet ne dérive aucune couleur : la règle n'existe qu'en TypeScript, dans `@webisport/design` (ADR 0006).

Les fichiers `lib/src/*.g.dart` et `fonts/` sont générés par `pnpm design:tokens` et `pnpm polices` dans le dépôt : ne rien y modifier à la main. `resolved_theme.dart` et `theme_data.dart` sont écrits à la main ; `WsResolvedTheme.webisport` porte la version de la règle à la main, à aligner sur `RULE_VERSION` si elle change.
