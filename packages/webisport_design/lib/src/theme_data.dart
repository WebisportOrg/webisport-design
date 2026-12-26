// Le `ThemeData` des apps Flutter (ADR 0006, récit 79), écrit à la main depuis les constantes
// générées et un Thème résolu : un `ColorScheme` explicite (plus de `fromSeed` ni de surcharges),
// une `ThemeExtension` pour ce que Material n'a pas (chrome, accent et leurs encres, états, Boîtes
// de chiffres), Fjalla One et DM Sans embarquées. Aucun widget : les Composants vivent dans les
// apps. Pas de thème sombre en v1 (ADR 0005).
import 'package:flutter/material.dart';

import 'resolved_theme.dart';
import 'tokens.g.dart';

/// Les rôles hors Material, lus par `Theme.of(context).extension<WsBrand>()`.
@immutable
class WsBrand extends ThemeExtension<WsBrand> {
  const WsBrand({
    required this.chrome,
    required this.onChrome,
    required this.accent,
    required this.onAccent,
    required this.coloredText,
    required this.themeTint,
    required this.themeTintStrong,
    required this.themeMark,
    required this.themeSeries2,
    required this.themeSeries3,
    required this.accentNearWhite,
    required this.success,
    required this.successTint,
    required this.warning,
    required this.warningTint,
    required this.error,
    required this.errorTint,
    required this.numberBoxBackground,
    required this.numberBoxForeground,
    required this.numberBoxShadow,
    required this.numberBoxTextStyle,
  });

  /// Les rôles d'un Thème résolu, et les états et Boîtes de chiffres fixes du Socle.
  factory WsBrand.from(WsResolvedTheme theme) => WsBrand(
    chrome: theme.chrome,
    onChrome: theme.onChrome,
    accent: theme.accent,
    onAccent: theme.onAccent,
    coloredText: theme.coloredText,
    themeTint: theme.themeTint,
    themeTintStrong: theme.themeTintStrong,
    themeMark: theme.themeMark,
    themeSeries2: theme.themeSeries2,
    themeSeries3: theme.themeSeries3,
    accentNearWhite: theme.accentNearWhite,
    success: WsTokens.success,
    successTint: WsTokens.successTint,
    warning: WsTokens.warning,
    warningTint: WsTokens.warningTint,
    error: WsTokens.error,
    errorTint: WsTokens.errorTint,
    numberBoxBackground: WsTokens.surface,
    numberBoxForeground: WsTokens.text,
    numberBoxShadow: WsTokens.shadowHard,
    numberBoxTextStyle: const TextStyle(
      fontFamily: WsTokens.fontDisplay,
      fontSize: WsTokens.fontSizeTitle2,
      height: WsTokens.lineHeightTitle2 / WsTokens.fontSizeTitle2,
      fontFeatures: [FontFeature.tabularFigures()],
    ),
  );

  /// Le chrome, en aplat exact : barre, en-tête, bouton principal, Boîte de chiffres mise en avant.
  final Color chrome;
  final Color onChrome;

  /// L'accent, rare : onglet actif, bandes. Jamais une erreur ni un texte.
  final Color accent;
  final Color onAccent;

  /// Liens, onglet actif et tout texte coloré sur fond clair.
  final Color coloredText;

  /// La Teinte du Thème, et sa version appuyée au survol et à l'appui.
  final Color themeTint;
  final Color themeTintStrong;

  /// Le trait oblique, sur fond clair.
  final Color themeMark;

  /// Les 2ᵉ et 3ᵉ séries d'un graphique ; la 1ʳᵉ est [chrome]. La 3ᵉ n'est jamais une courbe.
  final Color themeSeries2;
  final Color themeSeries3;

  /// L'accent est quasi blanc : il ne se pose pas seul sur un fond clair.
  final bool accentNearWhite;

  /// Les états, fixes dans le Socle : toujours avec une icône et un libellé.
  final Color success;
  final Color successTint;
  final Color warning;
  final Color warningTint;
  final Color error;
  final Color errorTint;

  /// La Boîte de chiffres : fond, chiffre, ombre dure 2/3 sans flou (Signature 2), et Fjalla One
  /// à chiffres tabulaires. La valeur mise en avant passe en aplat de [chrome] sur [onChrome].
  final Color numberBoxBackground;
  final Color numberBoxForeground;
  final BoxShadow numberBoxShadow;
  final TextStyle numberBoxTextStyle;

  @override
  WsBrand copyWith({
    Color? chrome,
    Color? onChrome,
    Color? accent,
    Color? onAccent,
    Color? coloredText,
    Color? themeTint,
    Color? themeTintStrong,
    Color? themeMark,
    Color? themeSeries2,
    Color? themeSeries3,
    bool? accentNearWhite,
    Color? success,
    Color? successTint,
    Color? warning,
    Color? warningTint,
    Color? error,
    Color? errorTint,
    Color? numberBoxBackground,
    Color? numberBoxForeground,
    BoxShadow? numberBoxShadow,
    TextStyle? numberBoxTextStyle,
  }) => WsBrand(
    chrome: chrome ?? this.chrome,
    onChrome: onChrome ?? this.onChrome,
    accent: accent ?? this.accent,
    onAccent: onAccent ?? this.onAccent,
    coloredText: coloredText ?? this.coloredText,
    themeTint: themeTint ?? this.themeTint,
    themeTintStrong: themeTintStrong ?? this.themeTintStrong,
    themeMark: themeMark ?? this.themeMark,
    themeSeries2: themeSeries2 ?? this.themeSeries2,
    themeSeries3: themeSeries3 ?? this.themeSeries3,
    accentNearWhite: accentNearWhite ?? this.accentNearWhite,
    success: success ?? this.success,
    successTint: successTint ?? this.successTint,
    warning: warning ?? this.warning,
    warningTint: warningTint ?? this.warningTint,
    error: error ?? this.error,
    errorTint: errorTint ?? this.errorTint,
    numberBoxBackground: numberBoxBackground ?? this.numberBoxBackground,
    numberBoxForeground: numberBoxForeground ?? this.numberBoxForeground,
    numberBoxShadow: numberBoxShadow ?? this.numberBoxShadow,
    numberBoxTextStyle: numberBoxTextStyle ?? this.numberBoxTextStyle,
  );

  /// Un nouveau Thème s'applique au lancement suivant, jamais en cours de session (ADR 0006) :
  /// l'interpolation ne sert qu'aux transitions de `Theme`, couleur par couleur.
  @override
  WsBrand lerp(WsBrand? other, double t) {
    if (other == null) return this;
    Color c(Color a, Color b) => Color.lerp(a, b, t)!;
    return WsBrand(
      chrome: c(chrome, other.chrome),
      onChrome: c(onChrome, other.onChrome),
      accent: c(accent, other.accent),
      onAccent: c(onAccent, other.onAccent),
      coloredText: c(coloredText, other.coloredText),
      themeTint: c(themeTint, other.themeTint),
      themeTintStrong: c(themeTintStrong, other.themeTintStrong),
      themeMark: c(themeMark, other.themeMark),
      themeSeries2: c(themeSeries2, other.themeSeries2),
      themeSeries3: c(themeSeries3, other.themeSeries3),
      accentNearWhite: t < 0.5 ? accentNearWhite : other.accentNearWhite,
      success: c(success, other.success),
      successTint: c(successTint, other.successTint),
      warning: c(warning, other.warning),
      warningTint: c(warningTint, other.warningTint),
      error: c(error, other.error),
      errorTint: c(errorTint, other.errorTint),
      numberBoxBackground: c(numberBoxBackground, other.numberBoxBackground),
      numberBoxForeground: c(numberBoxForeground, other.numberBoxForeground),
      numberBoxShadow: BoxShadow.lerp(numberBoxShadow, other.numberBoxShadow, t)!,
      numberBoxTextStyle: TextStyle.lerp(numberBoxTextStyle, other.numberBoxTextStyle, t)!,
    );
  }
}

/// Le `ColorScheme` explicite d'un Thème résolu. Les rôles `primary` portent le texte coloré (liens,
/// boutons à contour et texte, tenus à l'AA sur fond clair) ; les aplats exacts de chrome et
/// d'accent sont `primaryContainer` et `secondary`. Le reste est fixe dans le Socle.
ColorScheme wsColorScheme(WsResolvedTheme theme) => ColorScheme(
  brightness: Brightness.light,
  primary: theme.coloredText,
  onPrimary: WsTokens.surface,
  primaryContainer: theme.chrome,
  onPrimaryContainer: theme.onChrome,
  secondary: theme.accent,
  onSecondary: theme.onAccent,
  secondaryContainer: theme.accent,
  onSecondaryContainer: theme.onAccent,
  // Un Club n'a que deux couleurs (ADR 0004) : pas de troisième.
  tertiary: theme.chrome,
  onTertiary: theme.onChrome,
  tertiaryContainer: theme.chrome,
  onTertiaryContainer: theme.onChrome,
  error: WsTokens.error,
  onError: WsTokens.surface,
  errorContainer: WsTokens.errorTint,
  onErrorContainer: WsTokens.error,
  surface: WsTokens.surface,
  onSurface: WsTokens.text,
  onSurfaceVariant: WsTokens.textMuted,
  surfaceDim: WsTokens.background,
  surfaceBright: WsTokens.surface,
  surfaceContainerLowest: WsTokens.surface,
  surfaceContainerLow: WsTokens.surface,
  surfaceContainer: WsTokens.background,
  surfaceContainerHigh: WsTokens.background,
  surfaceContainerHighest: WsTokens.background,
  outline: WsTokens.lineStrong,
  outlineVariant: WsTokens.line,
  shadow: WsTokens.shadowColor,
  scrim: WsTokens.text,
  inverseSurface: WsTokens.text,
  onInverseSurface: WsTokens.surface,
  inversePrimary: WsTokens.surface,
  // Aucune teinte d'élévation : les surfaces restent plates (ADR 0005).
  surfaceTint: const Color(0x00000000),
);

TextStyle _style(String family, double size, double lineHeight, [FontWeight? weight]) => TextStyle(
  fontFamily: family,
  fontSize: size,
  height: lineHeight / size,
  fontWeight: weight ?? WsTokens.fontWeightRegular,
  color: WsTokens.text,
);

/// L'échelle de la Gamme Outils (ADR 0005) : Fjalla One pour les titres et les petits titres, DM Sans
/// pour le texte et le libellé d'un contrôle (`labelLarge`, Fiche Bouton). Les capitales de la Signature 1 se posent par le style, dans le Composant.
TextTheme wsTextTheme() {
  const display = WsTokens.fontDisplay;
  const text = WsTokens.fontText;
  final title1 = _style(display, WsTokens.fontSizeTitle1, WsTokens.lineHeightTitle1);
  final title2 = _style(display, WsTokens.fontSizeTitle2, WsTokens.lineHeightTitle2);
  final title3 = _style(display, WsTokens.fontSizeTitle3, WsTokens.lineHeightTitle3);
  final label = _style(display, WsTokens.fontSizeLabel, WsTokens.lineHeightLabel);
  return TextTheme(
    displayLarge: _style(display, WsTokens.fontSizeDisplay, WsTokens.lineHeightDisplay),
    displayMedium: title1,
    displaySmall: title2,
    headlineLarge: title1,
    headlineMedium: title2,
    headlineSmall: title3,
    titleLarge: title2,
    titleMedium: title3,
    titleSmall: label,
    labelLarge: _style(
      text,
      WsTokens.fontSizeBodyDense,
      WsTokens.lineHeightBodyDense,
      WsTokens.fontWeightSemibold,
    ),
    labelMedium: label,
    labelSmall: _style(text, WsTokens.fontSizeCaption, WsTokens.lineHeightCaption),
    bodyLarge: _style(text, WsTokens.fontSizeBody, WsTokens.lineHeightBody),
    bodyMedium: _style(text, WsTokens.fontSizeBodyDense, WsTokens.lineHeightBodyDense),
    bodySmall: _style(text, WsTokens.fontSizeCaption, WsTokens.lineHeightCaption),
  );
}

/// Le survol et l'appui, que la Fiche Bouton rend de même.
bool _isActive(Set<WidgetState> states) =>
    !states.contains(WidgetState.disabled) &&
    (states.contains(WidgetState.hovered) || states.contains(WidgetState.pressed));

/// L'habillage commun des Boutons (Fiche Bouton) : une forme, une cible, un libellé, et le désactivé
/// sans opacité. Le tireté du désactivé, que Material ne sait pas tracer, revient au widget.
ButtonStyle _buttonStyle({
  required TextStyle? label,
  required Color foreground,
  Color? background,
  Color? active,
}) => ButtonStyle(
  backgroundColor: WidgetStateProperty.resolveWith(
    (states) => switch (states) {
      _ when states.contains(WidgetState.disabled) => WsTokens.background,
      _ when _isActive(states) => active ?? background,
      _ => background,
    },
  ),
  foregroundColor: WidgetStateProperty.resolveWith(
    (states) => states.contains(WidgetState.disabled) ? WsTokens.textMuted : foreground,
  ),
  // Le voile de Material changerait les fonds de la Fiche.
  overlayColor: const WidgetStatePropertyAll(Color(0x00000000)),
  // Sans ce voile, le focus se voit par un filet ; l'anneau double revient au widget.
  side: WidgetStateProperty.resolveWith(
    (states) => states.contains(WidgetState.focused)
        ? const BorderSide(color: WsTokens.focus, width: WsTokens.focusWidth)
        : BorderSide.none,
  ),
  elevation: const WidgetStatePropertyAll(0),
  shape: const WidgetStatePropertyAll(
    RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(WsTokens.radiusControl))),
  ),
  minimumSize: const WidgetStatePropertyAll(Size(WsTokens.targetTouch, WsTokens.targetTouch)),
  // Un Bouton dont le fond ne change pas souligne son libellé.
  textStyle: WidgetStateProperty.resolveWith(
    (states) => active == null && _isActive(states)
        ? label?.copyWith(decoration: TextDecoration.underline)
        : label,
  ),
);

/// Le `ThemeData` complet d'une app Flutter, sous un Thème résolu ([WsResolvedTheme.webisport] pour
/// les apps à l'identité Webisport).
ThemeData wsThemeData(WsResolvedTheme theme) {
  final scheme = wsColorScheme(theme);
  final textTheme = wsTextTheme();
  return ThemeData(
    useMaterial3: true,
    brightness: Brightness.light,
    colorScheme: scheme,
    scaffoldBackgroundColor: WsTokens.background,
    fontFamily: WsTokens.fontText,
    textTheme: textTheme,
    extensions: [WsBrand.from(theme)],
    appBarTheme: AppBarTheme(
      backgroundColor: theme.chrome,
      foregroundColor: theme.onChrome,
      elevation: 0,
      scrolledUnderElevation: 0,
      titleTextStyle: textTheme.titleLarge?.copyWith(color: theme.onChrome),
    ),
    // Le principal en aplat de chrome, le secondaire à la Teinte du Thème, sans filet, et le discret en
    // texte (Fiche Bouton). `FilledButton.tonal` prendrait le chrome : le secondaire est `OutlinedButton`.
    filledButtonTheme: FilledButtonThemeData(
      style: _buttonStyle(
        label: textTheme.labelLarge,
        background: theme.chrome,
        foreground: theme.onChrome,
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: _buttonStyle(
        label: textTheme.labelLarge,
        background: theme.themeTint,
        active: theme.themeTintStrong,
        foreground: theme.coloredText,
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: _buttonStyle(label: textTheme.labelLarge, foreground: theme.coloredText),
    ),
    cardTheme: const CardThemeData(
      color: WsTokens.surface,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        side: BorderSide(color: WsTokens.line),
        borderRadius: BorderRadius.all(Radius.circular(WsTokens.radiusCard)),
      ),
    ),
    dialogTheme: const DialogThemeData(
      backgroundColor: WsTokens.surface,
      elevation: 0,
      shape: RoundedRectangleBorder(
        side: BorderSide(color: WsTokens.line),
        borderRadius: BorderRadius.all(Radius.circular(WsTokens.radiusCard)),
      ),
    ),
    dividerTheme: const DividerThemeData(color: WsTokens.line, thickness: 1, space: 1),
    inputDecorationTheme: const InputDecorationTheme(
      border: OutlineInputBorder(
        borderRadius: BorderRadius.all(Radius.circular(WsTokens.radiusControl)),
        borderSide: BorderSide(color: WsTokens.fieldBorder),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.all(Radius.circular(WsTokens.radiusControl)),
        borderSide: BorderSide(color: WsTokens.fieldBorder),
      ),
    ),
  );
}
