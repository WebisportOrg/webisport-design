// Le `ThemeData` face aux Fiches Bouton et Champ (#28).
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:webisport_design/webisport_design.dart';

void main() {
  const club = WsResolvedTheme.webisport;
  final theme = wsThemeData(club);

  test('un Champ est bordé de field-border, qui tient 3:1', () {
    final input = theme.inputDecorationTheme;
    for (final border in [input.border, input.enabledBorder]) {
      expect(border?.borderSide.color, WsTokens.fieldBorder);
    }
  });

  test('un Bouton a son libellé en DM Sans demi-gras, 14 px', () {
    final styles = {
      'principal': theme.filledButtonTheme.style,
      'secondaire': theme.outlinedButtonTheme.style,
      'discret': theme.textButtonTheme.style,
    };
    for (final MapEntry(key: name, value: style) in styles.entries) {
      final label = style?.textStyle?.resolve({});
      expect(label?.fontFamily, WsTokens.fontText, reason: name);
      expect(label?.fontWeight, WsTokens.fontWeightSemibold, reason: name);
      expect(label?.fontSize, WsTokens.fontSizeBodyDense, reason: name);
    }
  });

  test('le secondaire est à la Teinte du Thème, sans filet, appuyée au survol et à l’appui', () {
    final style = theme.outlinedButtonTheme.style!;
    expect(style.backgroundColor?.resolve({}), club.themeTint);
    for (final state in [WidgetState.hovered, WidgetState.pressed]) {
      expect(style.backgroundColor?.resolve({state}), club.themeTintStrong);
    }
    expect(style.foregroundColor?.resolve({}), club.coloredText);
    expect(style.side?.resolve({}), BorderSide.none);
  });

  test(
    'aucun Bouton ne reçoit le voile de Material ; le principal et le discret se soulignent',
    () {
      for (final style in [
        theme.filledButtonTheme.style!,
        theme.outlinedButtonTheme.style!,
        theme.textButtonTheme.style!,
      ]) {
        for (final state in [WidgetState.hovered, WidgetState.pressed, WidgetState.focused]) {
          expect(style.overlayColor?.resolve({state})?.a, 0);
        }
        expect(style.side?.resolve({WidgetState.focused})?.color, WsTokens.focus);
      }
      for (final style in [theme.filledButtonTheme.style!, theme.textButtonTheme.style!]) {
        expect(
          style.textStyle?.resolve({WidgetState.pressed})?.decoration,
          TextDecoration.underline,
        );
      }
    },
  );

  testWidgets('le fond peint par un secondaire est bien la Teinte du Thème', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: theme,
        home: OutlinedButton(onPressed: () {}, child: const Text('Voir plus')),
      ),
    );
    final material = tester.widget<Material>(
      find.descendant(of: find.byType(OutlinedButton), matching: find.byType(Material)),
    );
    expect(material.color, club.themeTint);
  });

  test('un Bouton désactivé prend le désactivé commun, pas une opacité', () {
    for (final style in [theme.filledButtonTheme.style!, theme.outlinedButtonTheme.style!]) {
      expect(style.backgroundColor?.resolve({WidgetState.disabled}), WsTokens.background);
      expect(style.foregroundColor?.resolve({WidgetState.disabled}), WsTokens.textMuted);
    }
  });
}
