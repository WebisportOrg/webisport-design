// Le Floor recopié dans le skill `design-system` (récit 51, ADR 0003) : chaque section « ## Floor »
// des trois `regles.md` y est recopiée telle quelle, sous « ## Floor du Socle », « ## Floor de la
// Gamme Outils » et « ## Floor de la Gamme Publication ». Les liens relatifs d'un `regles.md` sont
// comparés une fois écrits depuis le skill, qui embarque la doc dans `doc/` : un agent les suit
// depuis le dossier du skill. Repris de Katalyx (`coherence/floor.ts`), sans le skill `katalyx-doc`.
import { posix } from 'node:path'
import { type Doc, isExternal, PARTS, type Part, sheetSections } from './doc.ts'

export const SKILL_DESIGN_SYSTEM = 'skills/design-system/SKILL.md'

/** Le titre, dans le skill, de la copie du Floor de chaque partie. */
export const FLOOR_TITLES: Record<Part, string> = {
  socle: 'Floor du Socle',
  outils: 'Floor de la Gamme Outils',
  publication: 'Floor de la Gamme Publication',
}

interface FloorLine {
  texte: string
  ligne: number
}

/** Le contenu d'une section, chaque lien relatif récrit par `rewrite`, sans lignes vides autour. */
function section(
  content: string | undefined,
  title: string,
  rewrite: (target: string) => string,
): FloorLine[] | undefined {
  const foundOne =
    content === undefined ? undefined : sheetSections(content).find((r) => r.titre === title)
  if (!foundOne) return undefined
  const lines = foundOne.contenu.split('\n').map((text, i) => ({
    texte: text
      .trimEnd()
      .replace(/\]\(([^)\s]+)\)/g, (link, target: string) =>
        isExternal(target) ? link : `](${rewrite(target)})`,
      ),
    ligne: foundOne.debut + i,
  }))
  while (lines[0]?.texte === '') lines.shift()
  while (lines.at(-1)?.texte === '') lines.pop()
  return lines
}

export function checkFloorCopy(doc: Doc): string[] {
  const skill = doc.lire(SKILL_DESIGN_SYSTEM)
  if (skill === undefined) return []
  return PARTS.flatMap((part) => {
    const title = FLOOR_TITLES[part]
    const rules = `${part}/regles.md`
    const source =
      section(doc.fichiers.get(rules), 'Floor', (target) =>
        target.startsWith('#')
          ? `doc/${rules}${target}`
          : `doc/${posix.normalize(posix.join(part, target))}`,
      ) ?? []
    const copy = section(skill, title, (target) => target)
    if (!copy) return [`${SKILL_DESIGN_SYSTEM} : section « ## ${title} » absente`]
    for (const [i, expectedValue] of source.entries()) {
      const foundOne = copy[i]
      if (!foundOne)
        return [
          `${SKILL_DESIGN_SYSTEM} : le ${title} s’arrête avant la ligne ${rules}:${expectedValue.ligne}`,
        ]
      if (foundOne.texte !== expectedValue.texte)
        return [
          `${SKILL_DESIGN_SYSTEM}:${foundOne.ligne} : le ${title} diffère de ${rules}:${expectedValue.ligne} : « ${foundOne.texte} » au lieu de « ${expectedValue.texte} »`,
        ]
    }
    const extra = copy[source.length]
    return extra ? [`${SKILL_DESIGN_SYSTEM}:${extra.ligne} : ligne en trop dans le ${title}`] : []
  })
}
