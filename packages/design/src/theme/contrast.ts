// Le contraste WCAG 2 entre deux couleurs opaques `#rrggbb`, la formule que le contrôle serveur du
// plugin refait en PHP sur les hex du Thème résolu (spec #15). Même calcul que `chaine/contrast.ts`
// (seuil de linéarisation 0,04045), sans les calques translucides dont la règle n'a pas besoin.

const HEX = /^#[0-9a-f]{6}$/i

export const isHex = (value: unknown): value is string =>
  typeof value === 'string' && HEX.test(value)

/** La luminance relative WCAG 2 d'un `#rrggbb`. */
export function luminance(hex: string): number {
  const channel = (i: number) => {
    const s = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
}

/** Le rapport de contraste WCAG 2, de 1 à 21. */
export function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (light + 0.05) / (dark + 0.05)
}
