// Le Thème résolu d'un Club (ADR 0004 et 0006), tel que la règle de dérivation l'écrit en JSON :
// dans `parametres-club`, exposé par `/v2/club/infos`, ou figé au build comme Thème de mise en
// service par `webisport-design deriver`. Le paquet le lit, il ne dérive rien : toute couleur
// vient de la règle, la seule, en TypeScript.
import 'dart:ui' show Color;

import 'tokens.g.dart';

/// Les rôles de marque d'un Support : ceux d'un Club, ou ceux de l'identité Webisport.
class WsResolvedTheme {
  const WsResolvedTheme({
    required this.version,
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
    required this.chromeIsFallback,
    required this.accentNearWhite,
  });

  /// L'identité Webisport, passée par la même règle (récit 27).
  static const WsResolvedTheme webisport = WsResolvedTheme(
    version: 4,
    chrome: WsWebisportTheme.chrome,
    onChrome: WsWebisportTheme.onChrome,
    accent: WsWebisportTheme.accent,
    onAccent: WsWebisportTheme.onAccent,
    coloredText: WsWebisportTheme.coloredText,
    themeTint: WsWebisportTheme.themeTint,
    themeTintStrong: WsWebisportTheme.themeTintStrong,
    themeMark: WsWebisportTheme.themeMark,
    themeSeries2: WsWebisportTheme.themeSeries2,
    themeSeries3: WsWebisportTheme.themeSeries3,
    chromeIsFallback: false,
    accentNearWhite: false,
  );

  /// Lit le JSON d'un Thème résolu. Lève une [FormatException] si un rôle manque ou n'est pas un
  /// `#rrggbb` : l'Application de Club garde alors son Thème de mise en service. Les rôles entrés à la
  /// version 4 de la règle peuvent manquer d'un Thème plus ancien : ils prennent leur repli, un
  /// neutre ou le chrome (ADR 0015), sans que rien soit calculé.
  factory WsResolvedTheme.fromJson(Map<String, Object?> json) {
    Color color(String role) {
      final value = json[role];
      if (value is! String || !RegExp(r'^#[0-9a-fA-F]{6}$').hasMatch(value)) {
        throw FormatException('Thème résolu : $role absent ou hors #rrggbb', value);
      }
      return Color(0xFF000000 | int.parse(value.substring(1), radix: 16));
    }

    bool flag(String name) {
      final value = json[name];
      if (value is! bool) throw FormatException('Thème résolu : $name absent', value);
      return value;
    }

    Color colorOr(String role, Color fallback) => json.containsKey(role) ? color(role) : fallback;

    final version = json['version'];
    if (version is! int) throw FormatException('Thème résolu : version absente', version);
    final chrome = color('chrome');
    return WsResolvedTheme(
      version: version,
      chrome: chrome,
      onChrome: color('onChrome'),
      accent: color('accent'),
      onAccent: color('onAccent'),
      coloredText: color('coloredText'),
      themeTint: colorOr('themeTint', WsTokens.background),
      themeTintStrong: colorOr('themeTintStrong', WsTokens.background),
      themeMark: colorOr('themeMark', chrome),
      themeSeries2: colorOr('themeSeries2', chrome),
      themeSeries3: colorOr('themeSeries3', chrome),
      chromeIsFallback: flag('chromeIsFallback'),
      accentNearWhite: flag('accentNearWhite'),
    );
  }

  /// La version de la règle qui l'a calculé.
  final int version;

  /// Le chrome, en aplat exact (Signature 3).
  final Color chrome;

  /// L'encre sur le chrome.
  final Color onChrome;

  /// L'accent, en aplat exact, rare.
  final Color accent;

  /// L'encre sur l'accent.
  final Color onAccent;

  /// Le texte coloré, dérivé du chrome et tenu à l'AA sur les fonds clairs, teintes et lavis compris.
  final Color coloredText;

  /// La Teinte du Thème : Boutons secondaires, élément actif ou coché, Portrait, fond des barres.
  final Color themeTint;

  /// La teinte au survol et à l'appui.
  final Color themeTintStrong;

  /// Le trait oblique, sur un fond clair.
  final Color themeMark;

  /// La 2ᵉ série d'un graphique ; la 1ʳᵉ est le chrome.
  final Color themeSeries2;

  /// La 3ᵉ série, en barre ou en anneau seulement, jamais en courbe.
  final Color themeSeries3;

  /// Le chrome a pris le neutre foncé du Socle.
  final bool chromeIsFallback;

  /// L'accent est quasi blanc.
  final bool accentNearWhite;
}
