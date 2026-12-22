// La lecture d'un Thème résolu (ADR 0006 et 0015) : les Thèmes de référence et les replis de la
// règle, lus dans `packages/design/derivation/vecteurs.json`, que la chaîne écrit.
import 'dart:convert';
import 'dart:io';
import 'dart:ui' show Color;

import 'package:flutter_test/flutter_test.dart';
import 'package:webisport_design/webisport_design.dart';

/// Les rôles entrés à la version 4 de la règle, et comment les lire.
final _newRoles = <String, Color Function(WsResolvedTheme)>{
  'themeTint': (t) => t.themeTint,
  'themeTintStrong': (t) => t.themeTintStrong,
  'themeMark': (t) => t.themeMark,
  'themeSeries2': (t) => t.themeSeries2,
  'themeSeries3': (t) => t.themeSeries3,
};

const _originalRoles = [
  'version',
  'chrome',
  'onChrome',
  'accent',
  'onAccent',
  'coloredText',
  'chromeIsFallback',
  'accentNearWhite',
];

Color _color(String hex) => Color(0xFF000000 | int.parse(hex.substring(1), radix: 16));

void main() {
  final vectors =
      jsonDecode(File('../design/derivation/vecteurs.json').readAsStringSync())
          as Map<String, dynamic>;
  final themes = {
    for (final v in (vectors['themes'] as List).cast<Map<String, dynamic>>())
      v['id'] as String: v['theme'] as Map<String, dynamic>,
  };

  /// Un Thème enregistré avant la version 4 : sans les rôles nouveaux.
  Map<String, dynamic> beforeV4(String id) => {
    for (final e in themes[id]!.entries)
      if (!_newRoles.containsKey(e.key)) e.key: e.value,
    'version': 3,
  };

  test('un Thème v4 est lu en entier', () {
    for (final json in themes.values) {
      final theme = WsResolvedTheme.fromJson(json);
      expect(theme.version, vectors['ruleVersion']);
      expect(theme.coloredText, _color(json['coloredText'] as String));
      for (final MapEntry(key: role, value: read) in _newRoles.entries) {
        expect(read(theme), _color(json[role] as String), reason: role);
      }
    }
  });

  test('un Thème sans les rôles nouveaux garde ses couleurs et prend les replis de la règle', () {
    final theme = WsResolvedTheme.fromJson(beforeV4('vert-blanc'));
    expect(theme.version, 3);
    expect(theme.chrome, const Color(0xFF0E7C3A));
    final fallbacks = vectors['fallbacks'] as Map<String, dynamic>;
    expect(fallbacks.keys, unorderedEquals(_newRoles.keys));
    for (final MapEntry(key: role, value: read) in _newRoles.entries) {
      final fallback = fallbacks[role] as String;
      expect(
        read(theme),
        fallback == 'chrome' ? theme.chrome : _color(fallback),
        reason: role,
      );
    }
  });

  test('un Thème à qui manque un rôle d’origine est refusé, quelle que soit sa version', () {
    for (final json in [themes['vert-blanc']!, beforeV4('vert-blanc')]) {
      for (final role in _originalRoles) {
        expect(
          () => WsResolvedTheme.fromJson({...json}..remove(role)),
          throwsFormatException,
          reason: role,
        );
      }
    }
  });

  test('un rôle nouveau présent mais illisible est refusé, jamais remplacé', () {
    for (final role in _newRoles.keys) {
      for (final value in <Object?>['bleu', null]) {
        expect(
          () => WsResolvedTheme.fromJson({...themes['vert-blanc']!, role: value}),
          throwsFormatException,
          reason: role,
        );
      }
    }
  });

  test('l’identité Webisport est celle de la règle, et l’extension de thème en porte les rôles', () {
    final expected = WsResolvedTheme.fromJson(themes['webisport']!);
    const theme = WsResolvedTheme.webisport;
    expect(theme.version, expected.version);
    final brand = WsBrand.from(theme);
    for (final MapEntry(key: role, value: read) in _newRoles.entries) {
      expect(read(theme), read(expected), reason: role);
    }
    expect(brand.themeTint, theme.themeTint);
    expect(brand.themeTintStrong, theme.themeTintStrong);
    expect(brand.themeMark, theme.themeMark);
    expect(brand.themeSeries2, theme.themeSeries2);
    expect(brand.themeSeries3, theme.themeSeries3);
  });
}
