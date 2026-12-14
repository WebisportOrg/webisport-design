// Les formats de nombre du Socle (récit 36, ADR 0005) : U+202F, absente de DM Sans, est remplacée
// par l'insécable U+00A0. Les mêmes cas que `packages/design/src/number-format.test.ts`.
import 'package:flutter_test/flutter_test.dart';
import 'package:webisport_design/webisport_design.dart';

const nbsp = ' ';

void main() {
  test('les milliers sont séparés par une insécable, jamais par U+202F', () {
    expect(formatNumber(1234567), '1${nbsp}234${nbsp}567');
  });

  test('la virgule décimale française est gardée', () {
    expect(formatNumber(1234.5, decimals: 2), '1${nbsp}234,50');
  });

  test('un montant en euros porte une insécable avant le symbole', () {
    expect(formatAmount(1500), '1${nbsp}500,00$nbsp€');
  });

  test('U+202F est remplacée dans un texte déjà formaté', () {
    expect(withoutNarrowSpace('12 000 €'), '12${nbsp}000$nbsp€');
  });
}
