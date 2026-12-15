// Les formats de nombre du Socle (récit 36, ADR 0005). `Intl` sépare les milliers du français par
// l'espace fine insécable U+202F, que DM Sans n'a pas : le glyphe manquerait. Chaque format la
// remplace par l'insécable U+00A0, sans toucher au fichier de la police. Le paquet Dart
// `webisport_design` fait de même (`lib/src/number_format.dart`).

const NARROW_NBSP = / /g
const NBSP = ' '

/** Un texte déjà formaté, U+202F remplacée par U+00A0. */
export function withoutNarrowSpace(text: string): string {
  return text.replace(NARROW_NBSP, NBSP)
}

/** Un nombre au format français. */
export function formatNumber(value: number, options: Intl.NumberFormatOptions = {}): string {
  return withoutNarrowSpace(new Intl.NumberFormat('fr-FR', options).format(value))
}

/** Un montant en euros, deux décimales. */
export function formatAmount(value: number): string {
  return formatNumber(value, { style: 'currency', currency: 'EUR' })
}
