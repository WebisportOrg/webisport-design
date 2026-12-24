// Repris de Katalyx (`chaine/contraste.ts`, v0.2.1), sans changement de calcul.
// Le contraste WCAG 2 entre deux couleurs de jetons (`#rrggbb` ou `rgba(r, g, b, a)`), un calque
// translucide composé sur son fond : l'adaptateur des calques. La luminance et le rapport viennent
// de la règle de dérivation (`packages/design/src/theme/contrast.ts`), calculés une seule fois.
import { contrastRatio, relativeLuminance } from '../packages/design/src/theme/contrast.ts'

export interface Rgba {
  r: number
  g: number
  b: number
  a: number
}

export function parseColor(value: string): Rgba {
  const h = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})?$/i.exec(value.trim())
  if (h)
    return {
      r: Number.parseInt(h[1] ?? '0', 16),
      g: Number.parseInt(h[2] ?? '0', 16),
      b: Number.parseInt(h[3] ?? '0', 16),
      a: h[4] ? Number.parseInt(h[4], 16) / 255 : 1,
    }
  const m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/.exec(
    value.trim(),
  )
  if (!m) throw new Error(`couleur illisible : « ${value} »`)
  return {
    r: Number(m[1]),
    g: Number(m[2]),
    b: Number(m[3]),
    a: m[4] === undefined ? 1 : Number(m[4]),
  }
}

/** `above` posé sur `below` (opaque), en alpha simple. */
export function composite(below: Rgba, above: Rgba): Rgba {
  const m = (a: number, b: number) => b * above.a + a * (1 - above.a)
  return { r: m(below.r, above.r), g: m(below.g, above.g), b: m(below.b, above.b), a: 1 }
}

/** Le rapport de contraste WCAG 2 ; chaque couche translucide est composée sur la précédente. */
export function contrastOf(foreground: string | string[], backdrop: string | string[]): number {
  const stack = (layers: string | string[]) =>
    (Array.isArray(layers) ? layers : [layers])
      .map(parseColor)
      .reduce((below, above) => composite(below, above))
  const opaqueBackground = stack(backdrop)
  const front = composite(opaqueBackground, stack(foreground))
  return contrastRatio(relativeLuminance(front), relativeLuminance(opaqueBackground))
}

/** Un ratio de contraste comme l'écrit la doc : tronqué au centième, jamais arrondi vers le haut. */
export const writtenRatio = (ratio: number) =>
  `${(Math.floor(ratio * 100) / 100).toFixed(2).replace('.', ',')}:1`
