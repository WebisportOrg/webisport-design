// Les visuels des Fondations (récits 45 à 50), et l'endroit de la Fiche où chacun se pose. Une famille
// de jetons (`<!-- jetons:debut <famille> -->`) a son visuel, qui remplace son tableau s'il en dit autant,
// ou le précède ; un visuel sans jeton suit le premier tableau d'un titre. Un visuel qui ne trouve plus
// sa place fait échouer la construction.
import type { ComponentType } from 'react'
import { referenceTheme, THEME_ROLES } from '../../lib/data.ts'
import type { Block, Part, SheetPage, Table } from '../../lib/sheet.ts'
import { themeRoles, WEBISPORT } from '../../lib/theme.ts'
import { Series, SubjectBars } from './charts.tsx'
import { ColorSwatches, Contrasts, Subjects } from './colors.tsx'
import { Crests } from './crest.tsx'
import { Planes } from './elevation.tsx'
import { Radii, Spaces, Targets } from './measures.tsx'
import { Motion } from './motion.tsx'
import type { VisualProps } from './rows.ts'
import { Bands, Corner, HardShadow, ObliqueMark } from './signatures.tsx'
import { roleSwatches, Swatches } from './swatches.tsx'
import { Families, LineHeights, PublicationSizes, ToolSizes } from './typography.tsx'

interface Visual {
  Visual: ComponentType<VisualProps>
  /** Il montre déjà le nom, la valeur et l'emploi de chaque jeton : le tableau serait de trop. */
  replaces?: true
}

const FAMILIES: Record<string, Visual> = {
  'couleur-identite': { Visual: ColorSwatches, replaces: true },
  'couleur-encres': { Visual: ColorSwatches, replaces: true },
  'couleur-neutres': { Visual: ColorSwatches, replaces: true },
  'couleur-repli': { Visual: ColorSwatches, replaces: true },
  'couleur-focus': { Visual: ColorSwatches, replaces: true },
  'couleur-sujets': { Visual: Subjects, replaces: true },
  'couleur-classement': { Visual: ColorSwatches, replaces: true },
  'couleur-liens-partenaire': { Visual: ColorSwatches, replaces: true },
  'typographie-familles': { Visual: Families, replaces: true },
  'typographie-outils': { Visual: ToolSizes, replaces: true },
  'typographie-interlignes': { Visual: LineHeights, replaces: true },
  'typographie-publication': { Visual: PublicationSizes, replaces: true },
  espacement: { Visual: Spaces, replaces: true },
  arrondis: { Visual: Radii },
  mouvement: { Visual: Motion, replaces: true },
  'elevation-plans': { Visual: Planes },
  'elevation-roles': { Visual: Planes },
  accessibilite: { Visual: Targets },
  'signatures-ombre': { Visual: HardShadow },
  'signatures-coin': { Visual: Corner },
  'signatures-trait': { Visual: ObliqueMark },
  'signatures-bandes': { Visual: Bands },
  'graphiques-series': { Visual: Series },
  'graphiques-sujets': { Visual: SubjectBars },
}

/** Le visuel d'un tableau de jetons ; toute paire de contraste se rend, où qu'elle soit déclarée. */
export const visualOf = (block: Extract<Block, { type: 'tokens' }>): Visual | undefined =>
  FAMILIES[block.family] ??
  (block.table.headers.includes('Tient') ? { Visual: Contrasts, replaces: true } : undefined)

const Roles = () => (
  <>
    <Swatches
      label="Les rôles, à l’identité Webisport"
      swatches={roleSwatches(THEME_ROLES, themeRoles(referenceTheme(WEBISPORT).theme))}
    />
    <p className="fd-note">
      Ces valeurs sont celles de l’identité Webisport. La page{' '}
      <a href="/themes-de-club/">Thèmes de Club</a> les montre sous d’autres couleurs, et les
      calcule pour les vôtres.
    </p>
  </>
)

/** Un visuel sans famille de jetons : après le premier tableau qui suit ce titre, dont il lit les valeurs. */
type TableVisual = ComponentType<{ table: Table }>
const AFTER_HEADING: Record<string, TableVisual> = {
  '/socle/couleur/#le-thème-de-club': Roles,
  '/socle/ecusson/#échelle-ou-valeurs': Crests,
}

/** Les visuels sans jeton d'une Fiche, par le bloc qu'ils suivent. */
export function visualsAfter(page: SheetPage): Map<Block, TableVisual> {
  const placed = new Map<Block, TableVisual>()
  const waiting = new Map(
    Object.entries(AFTER_HEADING).filter(([place]) => place.startsWith(`${page.address}#`)),
  )
  for (const section of page.sections) {
    let place = `${page.address}#${section.anchor}`
    for (const block of section.blocks) {
      if (block.type === 'subtitle') place = `${page.address}#${block.anchor}`
      const Visual = block.type === 'table' ? waiting.get(place) : undefined
      if (!Visual) continue
      placed.set(block, Visual)
      waiting.delete(place)
    }
  }
  if (waiting.size > 0)
    throw new Error(`${[...waiting.keys()].join(', ')} : aucune place pour ce visuel`)
  return placed
}

/**
 * Les Fondations dont les visuels suivent un Thème de Club : leur page porte le sélecteur, avec, pour les
 * Signatures, l'écran de l'app qui les réunit.
 */
const STAGES: Record<string, { part: Part; component: string; example: string } | 'picker'> = {
  '/socle/signatures/': { part: 'outils', component: 'enveloppe', example: 'app' },
  '/outils/graphiques/': 'picker',
}
export const stageOf = (address: string) => STAGES[address]
