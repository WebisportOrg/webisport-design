// L'en-tête du skill `design-system` (récits 49 et 52, ADR 0007) : il vit au même tag que le paquet.
// Sa ligne `version:` est celle de `@webisport/design`, que `pnpm release` aligne, et que
// `webisport-design verifier` compare dans un Support ; son nom et sa description disent à un agent
// quand le charger. Repris de Katalyx (`coherence/skill.ts`), sans le skill `katalyx-doc`.
import { type Doc, frontMatter, texte } from './doc.ts'
import { SKILL_DESIGN_SYSTEM } from './floor.ts'

const PAQUET = 'packages/design/package.json'
/** Ce que le skill doit nommer : la commande, le relecteur et le rappel du Support d'un Club. */
const ATTENDUS = [
  ['design:check', 'la boucle de vérification (récit 52)'],
  ['relecteur.md', 'le relecteur sans contexte (récit 52)'],
  ['Thème résolu', 'le rappel du Support d’un Club (récit 53)'],
  ['## Quoi charger', 'la table « quoi charger » (récit 50)'],
] as const

export function verifierSkill(doc: Doc): string[] {
  const contenu = doc.lire(SKILL_DESIGN_SYSTEM)
  if (contenu === undefined)
    return doc.fichiers.size === 0 ? [] : [`${SKILL_DESIGN_SYSTEM} : skill absent`]
  const attendue = (JSON.parse(doc.lire(PAQUET) ?? '{}') as { version?: string }).version
  const champs = frontMatter(contenu)?.champs ?? {}
  const fautes: string[] = []
  if (texte(champs, 'name') !== 'design-system')
    fautes.push(
      `${SKILL_DESIGN_SYSTEM} : name « ${texte(champs, 'name') ?? ''} » au lieu de « design-system »`,
    )
  if (!texte(champs, 'description')) fautes.push(`${SKILL_DESIGN_SYSTEM} : description absente`)
  const version = texte(champs, 'version') ?? ''
  if (version !== attendue)
    fautes.push(
      `${SKILL_DESIGN_SYSTEM} : version « ${version} » au lieu de « ${attendue} », celle de @webisport/design (pnpm release les aligne)`,
    )
  for (const [attendu, quoi] of ATTENDUS)
    if (!contenu.includes(attendu))
      fautes.push(`${SKILL_DESIGN_SYSTEM} : ${quoi} absente (« ${attendu} »)`)
  if (doc.lire('skills/design-system/relecteur.md') === undefined)
    fautes.push('skills/design-system/relecteur.md : relecteur sans contexte absent (récit 64)')
  return fautes
}
