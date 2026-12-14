// Les tableaux de valeurs des Fiches de `docs/design-system/` (récit 13), entre les balises
// `<!-- jetons:debut <famille> -->` et `<!-- jetons:fin -->`, réécrits depuis la source. Seule la
// colonne Valeur est réécrite ; les colonnes rédigées restent telles qu'écrites. Un jeton absent
// de la source est une faute, et rien n'est écrit. Un tableau de paires de contraste porte en plus
// une colonne Sur (le fond, ou une pile de jetons séparés par « + ») et une colonne Seuil
// rédigées : la chaîne calcule Ratio, tronqué au centième, et Tient (« oui » si le ratio atteint
// le seuil). La Gamme se lit dans le chemin de la Fiche : `outils/`, `publication/`, sinon le
// Socle, qui ne nomme que des primitifs. Copié de Katalyx (`chaine/fondations.ts`, v0.2.1) puis
// adapté : pas de colonnes Clair et Sombre.
import { contrastOf } from './contrast.ts'
import { isPrimitive, type Range, type Source, type Token } from './lire.ts'
import { cssValue } from './sorties.ts'

export const MARKER = /<!--\s*jetons:debut\b/

/** Une valeur dans le format des Fiches : les mesures en clair, le reste en code. */
export function writtenValue(j: Token): string {
  switch (j.type) {
    case 'dimension':
    case 'duration': {
      const { value, unit } = j.valeur
      return `${String(value).replace('.', ',')} ${unit}`
    }
    case 'number':
    case 'fontWeight':
      return String(j.valeur).replace('.', ',')
    default:
      return `\`${cssValue(j)}\``
  }
}

const codes = (text: string) => [...text.matchAll(/`([^`]+)`/g)].map((m) => m[1] ?? '')

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim())

const lineOf = (c: string[]) => `|${c.map((x) => (x ? ` ${x} ` : ' ')).join('|')}|`

/** La Gamme d'une Fiche, lue dans son chemin relatif à `docs/design-system/`. */
export const rangeOf = (path: string): Range | undefined =>
  /^(outils|publication)\//.exec(path)?.[1] as Range | undefined

/** Un ratio de contraste comme l'écrit la doc : tronqué au centième, jamais arrondi vers le haut. */
const writtenRatio = (r: number) => `${(Math.floor(r * 100) / 100).toFixed(2).replace('.', ',')}:1`

/** Un seuil rédigé (`4,5:1`, `3:1`), ou `undefined` s'il est illisible. */
function readThreshold(cell: string): number | undefined {
  const m = /^(\d+(?:,\d+)?)\s*:\s*1$/.exec(cell.trim())
  return m ? Number((m[1] ?? '').replace(',', '.')) : undefined
}

export function rewriteSheet(
  text: string,
  path: string,
  source: Source,
): { texte: string; fautes: string[] } {
  const range = rangeOf(path)
  const tokens = source.appliquer({ gamme: range ?? 'outils', club: 'webisport' })
  const faults: string[] = []
  let family: string | undefined
  let header: string[] | undefined
  // Une Fiche du Socle ne nomme que des primitifs, communs à toutes les permutations.
  const known = (name: string) => tokens.has(name) && (range !== undefined || isPrimitive(name))
  const unknown = (name: string) => `${family} : \`${name}\` n’est pas un jeton de la source`

  /** Le ratio d'une ligne de paire, ou `undefined` si la ligne n'en est pas une. */
  function ratio(j: Token, c: string[]): number | undefined {
    const i = header?.indexOf('Sur') ?? -1
    if (i < 0) return undefined
    const backgrounds = codes(c[i] ?? '')
    const missing = backgrounds.filter((f) => !known(f))
    if (backgrounds.length === 0 || missing.length > 0) {
      faults.push(...(backgrounds.length === 0 ? [unknown(c[i] ?? '')] : missing.map(unknown)))
      return undefined
    }
    const css = (name: string) => cssValue(tokens.get(name) as Token)
    return contrastOf(css(j.nom), backgrounds.map(css))
  }

  const lines = text.split('\n').map((line) => {
    const start = /<!--\s*jetons:debut\s+(\S+)\s*-->/.exec(line)
    if (start) {
      family = start[1]
      header = undefined
      return line
    }
    if (/<!--\s*jetons:fin\s*-->/.test(line)) {
      family = undefined
      return line
    }
    if (family === undefined || !line.startsWith('|')) return line
    const c = cells(line)
    if (header === undefined) {
      header = c
      return line
    }
    if (c.every((x) => /^:?-+:?$/.test(x))) return line
    const name = (c[0] ?? '').replace(/`/g, '')
    const j = tokens.get(name)
    if (!j || !known(name)) {
      faults.push(unknown(name))
      return line
    }
    const r = ratio(j, c)
    const thresholdIndex = header.indexOf('Seuil')
    const threshold = thresholdIndex < 0 ? undefined : readThreshold(c[thresholdIndex] ?? '')
    if (r !== undefined && thresholdIndex >= 0 && threshold === undefined)
      faults.push(`${family} : seuil « ${c[thresholdIndex]} » illisible (forme : 4,5:1)`)
    const newOnes = c.map((cell, i) => {
      const title = header?.[i] ?? ''
      if (i === 0) return cell
      if (title === 'Ratio' && r !== undefined) return writtenRatio(r)
      if (title === 'Tient' && r !== undefined && threshold !== undefined)
        return r >= threshold ? 'oui' : 'non'
      if (title === 'Valeur') return writtenValue(j)
      return cell
    })
    return lineOf(newOnes)
  })
  return { texte: lines.join('\n'), fautes: faults }
}
