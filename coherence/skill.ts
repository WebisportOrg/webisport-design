// L'en-tête du skill `design-system` (récits 49 et 52, ADR 0007) : il vit au même tag que le paquet.
// Sa ligne `version:` est celle de `@webisport/design`, que `pnpm release` aligne, et que
// `webisport-design verifier` compare dans un Support ; son nom et sa description disent à un agent
// quand le charger. Repris de Katalyx (`coherence/skill.ts`), sans le skill `katalyx-doc`.
import { type Doc, frontMatter, text } from './doc.ts'
import { SKILL_DESIGN_SYSTEM } from './floor.ts'

const PACKAGE = 'packages/design/package.json'
/** Ce que le skill doit nommer : la commande, le relecteur et le rappel du Support d'un Club. */
const EXPECTED = [
  ['design:check', 'la boucle de vérification (récit 52)'],
  ['relecteur.md', 'le relecteur sans contexte (récit 52)'],
  ['Thème résolu', 'le rappel du Support d’un Club (récit 53)'],
  ['## Quoi charger', 'la table « quoi charger » (récit 50)'],
] as const

export function checkSkill(doc: Doc): string[] {
  const content = doc.lire(SKILL_DESIGN_SYSTEM)
  if (content === undefined)
    return doc.fichiers.size === 0 ? [] : [`${SKILL_DESIGN_SYSTEM} : skill absent`]
  const expectedValue = (JSON.parse(doc.lire(PACKAGE) ?? '{}') as { version?: string }).version
  const fields = frontMatter(content)?.champs ?? {}
  const faults: string[] = []
  if (text(fields, 'name') !== 'design-system')
    faults.push(
      `${SKILL_DESIGN_SYSTEM} : name « ${text(fields, 'name') ?? ''} » au lieu de « design-system »`,
    )
  if (!text(fields, 'description')) faults.push(`${SKILL_DESIGN_SYSTEM} : description absente`)
  const version = text(fields, 'version') ?? ''
  if (version !== expectedValue)
    faults.push(
      `${SKILL_DESIGN_SYSTEM} : version « ${version} » au lieu de « ${expectedValue} », celle de @webisport/design (pnpm release les aligne)`,
    )
  for (const [expected, what] of EXPECTED)
    if (!content.includes(expected))
      faults.push(`${SKILL_DESIGN_SYSTEM} : ${what} absente (« ${expected} »)`)
  if (doc.lire('skills/design-system/relecteur.md') === undefined)
    faults.push('skills/design-system/relecteur.md : relecteur sans contexte absent (récit 64)')
  return faults
}
