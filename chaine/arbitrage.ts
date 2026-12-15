// Les valeurs encore libres (spec #15, récit 38) : relevées dans les branches `proto/*` et
// `research/*`, elles entrent dans la source marquées « à arbitrer » avec leur provenance, et le
// conseil d'agents les tranche (ticket #18). La chaîne en écrit la liste dans `socle/README.md`,
// entre `<!-- arbitrage:debut -->` et `<!-- arbitrage:fin -->`, pour que le conseil la lise sans
// ouvrir la source ; le texte rédigé autour reste tel quel.
import type { ReferenceTheme } from './clubs.ts'
import { writtenValue } from './fondations.ts'
import { RANGES, type Source, type Token } from './lire.ts'

export const ARBITRATION_SHEET = 'socle/README.md'
const START = '<!-- arbitrage:debut -->'
const END = '<!-- arbitrage:fin -->'

const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ')

/** Les jetons à arbitrer, de toutes les permutations, une fois chacun, dans l'ordre de la source. */
function toArbitrate(source: Source): Token[] {
  const seenOnes = new Map<string, Token>()
  for (const range of RANGES)
    for (const j of source.appliquer({ gamme: range, club: 'webisport' }).values())
      if (j.ext.arbitration && !seenOnes.has(j.nom)) seenOnes.set(j.nom, j)
  return [...seenOnes.values()]
}

/**
 * Le tableau des valeurs à arbitrer : les jetons, puis les Thèmes de référence encore libres ; une
 * phrase qui le dit quand il n'en reste aucune.
 */
export function arbitrationTable(
  source: Source,
  references: ReadonlyMap<string, ReferenceTheme> = new Map(),
): string {
  const line = (name: string, value: string, source: string, note?: string) =>
    `| \`${name}\` | ${value} | ${cell(source)} | ${note ? cell(note) : '—'} |`
  const lines = [
    ...toArbitrate(source).map((j) =>
      line(j.nom, writtenValue(j), j.ext.arbitration?.source ?? '', j.ext.arbitration?.note),
    ),
    ...[...references]
      .filter(([, r]) => r.arbitration)
      .map(([id, r]) =>
        line(
          `club.${id}`,
          `\`${r.color1}\` et \`${r.color2}\``,
          r.arbitration?.source ?? '',
          r.arbitration?.note,
        ),
      ),
  ]
  if (lines.length === 0) return 'Aucune valeur de la source ne reste à arbitrer.'
  return ['| Jeton | Valeur proposée | Provenance | Note |', '|---|---|---|---|', ...lines].join(
    '\n',
  )
}

/** Le texte de `socle/README.md`, la liste réécrite entre ses balises. */
export function rewriteArbitration(
  text: string,
  source: Source,
  references?: ReadonlyMap<string, ReferenceTheme>,
): string {
  const start = text.indexOf(START)
  const end = text.indexOf(END)
  if (start < 0 || end < start) return text
  return `${text.slice(0, start + START.length)}\n${arbitrationTable(source, references)}\n${text.slice(end)}`
}
