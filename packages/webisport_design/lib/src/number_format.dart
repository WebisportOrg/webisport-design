// Les formats de nombre du Socle (récit 36, ADR 0005). `intl` sépare les milliers du français par
// l'espace fine insécable U+202F, que DM Sans n'a pas : chaque format la remplace par l'insécable
// U+00A0. Le paquet npm fait de même (`packages/design/src/number-format.ts`).
import 'package:intl/intl.dart';

const _narrowNbsp = ' ';
const _nbsp = ' ';

/// Un texte déjà formaté, U+202F remplacée par U+00A0.
String withoutNarrowSpace(String text) => text.replaceAll(_narrowNbsp, _nbsp);

/// Un nombre au format français, avec `decimals` chiffres après la virgule.
String formatNumber(num value, {int decimals = 0}) {
  final format = NumberFormat.decimalPatternDigits(locale: 'fr_FR', decimalDigits: decimals);
  return withoutNarrowSpace(format.format(value));
}

/// Un montant en euros, deux décimales.
String formatAmount(num value) =>
    withoutNarrowSpace(NumberFormat.currency(locale: 'fr_FR', symbol: '€').format(value));
