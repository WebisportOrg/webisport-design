// Les valeurs encore libres (spec #15, récit 38) : relevées dans les branches `proto/*` et
// `research/*`, elles entrent dans la source marquées « à arbitrer » avec leur provenance, et le
// conseil d'agents les tranche (ticket #18). La chaîne en écrit la liste dans `socle/README.md`,
// entre `<!-- arbitrage:debut -->` et `<!-- arbitrage:fin -->`, pour que le conseil la lise sans
// ouvrir la source ; le texte rédigé autour reste tel quel.
import type { ThemeDeReference } from './clubs.ts'
import { valeurEcrite } from './fondations.ts'
import { GAMMES, type Jeton, type Source } from './lire.ts'

export const FICHE_ARBITRAGE = 'socle/README.md'
const DEBUT = '<!-- arbitrage:debut -->'
const FIN = '<!-- arbitrage:fin -->'

const cellule = (texte: string) => texte.replaceAll('|', '\\|').replaceAll('\n', ' ')

/** Les jetons à arbitrer, de toutes les permutations, une fois chacun, dans l'ordre de la source. */
function aArbitrer(source: Source): Jeton[] {
  const vus = new Map<string, Jeton>()
  for (const gamme of GAMMES)
    for (const j of source.appliquer({ gamme, club: 'webisport' }).values())
      if (j.ext.arbitration && !vus.has(j.nom)) vus.set(j.nom, j)
  return [...vus.values()]
}

/** Le tableau des valeurs à arbitrer : les jetons, puis les Thèmes de référence encore libres. */
export function tableauArbitrage(
  source: Source,
  references: ReadonlyMap<string, ThemeDeReference> = new Map(),
): string {
  const ligne = (nom: string, valeur: string, source: string, note?: string) =>
    `| \`${nom}\` | ${valeur} | ${cellule(source)} | ${note ? cellule(note) : '—'} |`
  const lignes = [
    ...aArbitrer(source).map((j) =>
      ligne(j.nom, valeurEcrite(j), j.ext.arbitration?.source ?? '', j.ext.arbitration?.note),
    ),
    ...[...references]
      .filter(([, r]) => r.arbitration)
      .map(([id, r]) =>
        ligne(
          `club.${id}`,
          `\`${r.color1}\` et \`${r.color2}\``,
          r.arbitration?.source ?? '',
          r.arbitration?.note,
        ),
      ),
  ]
  return ['| Jeton | Valeur proposée | Provenance | Note |', '|---|---|---|---|', ...lignes].join(
    '\n',
  )
}

/** Le texte de `socle/README.md`, la liste réécrite entre ses balises. */
export function reecrireArbitrage(
  texte: string,
  source: Source,
  references?: ReadonlyMap<string, ThemeDeReference>,
): string {
  const debut = texte.indexOf(DEBUT)
  const fin = texte.indexOf(FIN)
  if (debut < 0 || fin < debut) return texte
  return `${texte.slice(0, debut + DEBUT.length)}\n${tableauArbitrage(source, references)}\n${texte.slice(fin)}`
}
