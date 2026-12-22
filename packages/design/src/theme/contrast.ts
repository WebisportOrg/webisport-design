// Le contraste WCAG 2, calculé une seule fois ici (seuil de linéarisation 0,04045) : la formule que
// le contrôle serveur du plugin refait en PHP sur les hex du Thème résolu (spec #15). Deux
// adaptateurs la lisent : `contrast` ici, pour deux `#rrggbb` opaques (la règle de dérivation), et
// `chaine/contrast.ts`, pour les calques translucides des jetons.

const HEX = /^#[0-9a-f]{6}$/i

/** Une couleur opaque écrite `#rrggbb`. */
export type Hex = `#${string}`

export const isHex = (value: unknown): value is Hex => typeof value === 'string' && HEX.test(value)

/** Une couleur opaque, canaux de 0 à 255. */
export interface Rgb {
  r: number
  g: number
  b: number
}

/** La luminance relative WCAG 2 d'une couleur opaque. */
export function relativeLuminance({ r, g, b }: Rgb): number {
  const channel = (v: number) => {
    const s = v / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/** Le rapport de contraste WCAG 2 entre deux luminances relatives, de 1 à 21. */
export function contrastRatio(a: number, b: number): number {
  const [light, dark] = [a, b].sort((x, y) => y - x) as [number, number]
  return (light + 0.05) / (dark + 0.05)
}

const rgbOf = (hex: string): Rgb => ({
  r: Number.parseInt(hex.slice(1, 3), 16),
  g: Number.parseInt(hex.slice(3, 5), 16),
  b: Number.parseInt(hex.slice(5, 7), 16),
})

/** La luminance relative WCAG 2 d'un `#rrggbb`. */
export const luminance = (hex: string): number => relativeLuminance(rgbOf(hex))

/** Le rapport de contraste WCAG 2 entre deux `#rrggbb` opaques, de 1 à 21. */
export const contrast = (a: string, b: string): number => contrastRatio(luminance(a), luminance(b))
