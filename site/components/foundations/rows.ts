// Les lignes d'un tableau de jetons d'une Fiche, prêtes à montrer. Leurs valeurs sont celles que
// `pnpm design:tokens` écrit depuis la source : un visuel ne peut pas en donner une autre.
import type { Part, Table } from '../../lib/sheet.ts'

/** Un tableau de jetons d'une Fiche, à mettre en image. */
export interface VisualProps {
  table: Table
  /** La partie de la Fiche. */
  part: Part
  /** Le nom du tableau : sa rubrique. */
  label: string
}

export interface TokenRow {
  /** Le jeton, sans accents graves : `color.neutral.0`. */
  token: string
  value: string
  /** Son emploi, en HTML. */
  use: string
  /** Son emploi, en texte. */
  plainUse: string
}

export function rowsOf({ headers, rows, raw }: Table): TokenRow[] {
  const [value, use] = ['Valeur', 'Emploi'].map((h) => headers.indexOf(h)) as [number, number]
  return raw.map((cells, i) => ({
    token: cells[0] ?? '',
    value: cells[value] ?? '',
    use: rows[i]?.[use] ?? '',
    plainUse: cells[use] ?? '',
  }))
}
