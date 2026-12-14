// Les valeurs encore libres (spec #15, récit 38) : relevées dans les branches `proto/*` et
// `research/*`, elles entrent dans la source marquées « à arbitrer » avec leur provenance, et le
// conseil d'agents les tranche (ticket #18). La chaîne en écrit la liste dans `socle/README.md`,
// entre `<!-- arbitrage:debut -->` et `<!-- arbitrage:fin -->`, pour que le conseil la lise sans
// ouvrir la source ; le texte rédigé autour reste tel quel.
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

/** Le tableau des valeurs à arbitrer. */
export function tableauArbitrage(source: Source): string {
  const lignes = aArbitrer(source).map((j) => {
    const a = j.ext.arbitration
    return `| \`${j.nom}\` | ${valeurEcrite(j)} | ${cellule(a?.source ?? '')} | ${a?.note ? cellule(a.note) : '—'} |`
  })
  return ['| Jeton | Valeur proposée | Provenance | Note |', '|---|---|---|---|', ...lignes].join(
    '\n',
  )
}

/** Le texte de `socle/README.md`, la liste réécrite entre ses balises. */
export function reecrireArbitrage(texte: string, source: Source): string {
  const debut = texte.indexOf(DEBUT)
  const fin = texte.indexOf(FIN)
  if (debut < 0 || fin < debut) return texte
  return `${texte.slice(0, debut + DEBUT.length)}\n${tableauArbitrage(source)}\n${texte.slice(fin)}`
}
