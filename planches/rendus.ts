// Les rendus que les Planches et le Site de documentation partagent (spec #78, « Les Fondations et les
// Planches ») : chacun n'est écrit qu'ici. Des fonctions sans fichier ni navigateur, qui rendent du
// SVG ou du HTML ; les couleurs et les mesures leur sont données, prises aux jetons par l'appelant.

/** L'Emblème, au plus petit (ADR 0010, `emblem-altered`), en px. */
export const EMBLEM_MIN = 24
/** Sa zone de protection : la part de sa taille, libre tout autour. */
export const EMBLEM_ZONE = 1 / 4
/** Néo, au plus petit : en dessous, le visage se perd (ADR 0010). */
export const NEO_MIN = 96

/**
 * Les bandes diagonales (Signature 4), d'après la Fiche Signatures : traits obliques à bouts ronds,
 * chacun suivi d'un point. `slope` vient de `number.band-slope`.
 */
export function bands({
  width: w,
  height: h,
  colors,
  count: n,
  thickness,
  slope,
}: {
  width: number
  height: number
  colors: string[]
  count: number
  thickness: number
  slope: number
}): string {
  const strokes = Array.from({ length: n }, (_, i) => {
    const y = h * (0.12 + (0.74 * i) / Math.max(n - 1, 1))
    const x1 = w * (0.04 + 0.1 * (i % 2))
    const x2 = w * (0.58 + (0.12 * ((2 * i) % 3)) / 2)
    const y2 = y + (x2 - x1) * slope
    const color = colors[Math.floor((i * colors.length) / n)] ?? colors[0]
    return `<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${thickness}" stroke-linecap="round"/><circle cx="${(x2 + 1.5 * thickness).toFixed(1)}" cy="${(y2 + 0.45 * thickness).toFixed(1)}" r="${(0.55 * thickness).toFixed(1)}" fill="${color}"/>`
  })
  return `<svg class="bandes" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${strokes.join('')}</svg>`
}

/**
 * Un anneau : la part `value` (sur 1) de chaque série, l'une après l'autre, sur un rail à la Teinte du
 * Thème ; deux parts qui se touchent sont séparées par `space-2` de `surface` (Fiche Graphiques).
 */
export function ring(parts: { color: string; value: number }[], size = 96): string {
  const r = 40
  const turn = 2 * Math.PI * r
  let start = 0
  const separators: string[] = []
  const arcs = parts.map(({ color, value }) => {
    const arc = `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="14" stroke-dasharray="${(value * turn).toFixed(2)} ${turn.toFixed(2)}" stroke-dashoffset="${(-start * turn).toFixed(2)}" transform="rotate(-90 50 50)"/>`
    separators.push(
      `<path d="M${50 + r - 8} 50h16" stroke="var(--ws-surface)" style="stroke-width:calc(var(--ws-space-2) * ${100 / size})" transform="rotate(${(start * 360 - 90).toFixed(2)} 50 50)"/>`,
    )
    start += value
    return arc
  })
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" style="flex:none"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--ws-theme-tint)" stroke-width="14"/>${arcs.join('')}${separators.join('')}</svg>`
}

/**
 * L'Emblème à une taille, sa zone de protection en pointillé. `badge` : la couleur de la pastille
 * ronde qui le porte sur un fond foncé ; elle couvre alors toute la zone.
 */
export function emblemWithZone({
  src,
  size,
  line,
  badge,
}: {
  src: string
  size: number
  line: string
  badge?: string
}): string {
  const zone = size * EMBLEM_ZONE
  const pad = badge
    ? `;background:${badge};border-radius:50%;box-shadow:0 0 0 ${zone}px ${badge}`
    : ''
  return `<span style="display:block;margin:${zone}px;outline:1px dashed ${line};outline-offset:${zone}px${pad}"><img src="${src}" width="${size}" alt="" style="display:block;width:${size}px;height:auto"></span>`
}
