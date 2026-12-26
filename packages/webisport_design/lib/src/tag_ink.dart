// L'encre d'une Étiquette dont le Club choisit la couleur : le secteur d'un partenaire, la catégorie
// d'un article du wiki (Fiche Étiquette, #99). Le paquet npm fait de même
// (`packages/design/src/tag-ink/index.ts`), et les deux se vérifient sur
// `packages/design/etiquette/vecteurs.json`. Ce n'est pas une dérivation : aucune couleur n'est
// calculée, une encre est choisie parmi trois.
import 'dart:math' as math;
import 'dart:ui' show Color;

import 'tokens.g.dart';

const _white = Color(0xFFFFFFFF);
const _black = Color(0xFF000000);

/// La luminance relative WCAG 2 (seuil de linéarisation 0,04045), comme dans le paquet npm.
double _luminance(Color color) {
  double channel(double s) =>
      s <= 0.04045 ? s / 12.92 : math.pow((s + 0.055) / 1.055, 2.4).toDouble();
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}

double _contrast(Color a, Color b) {
  final (la, lb) = (_luminance(a), _luminance(b));
  return (math.max(la, lb) + 0.05) / (math.min(la, lb) + 0.05);
}

/// L'encre à poser sur [color], une couleur opaque : le blanc s'il tient 4,5:1, sinon l'encre foncée
/// du Socle, sinon le noir pur. Une Étiquette sans couleur reste neutre et ne l'appelle pas.
Color tagInk(Color color) {
  for (final ink in [_white, WsTokens.text]) {
    if (_contrast(ink, color) >= 4.5) return ink;
  }
  return _black;
}
