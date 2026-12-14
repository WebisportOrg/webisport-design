// L'accord du skill et du paquet (ADR 0007, 0008) : le skill `design-system` copié dans le Support
// par `init` doit être à la version de `@webisport/design`, sans quoi l'agent lit une doc qui ne dit
// pas ce que le paquet vérifie. La version se lit à la ligne `version:` du `SKILL.md` copié, dans
// `.claude/skills/` (là où `init` l'écrit) ou `.agents/skills/`. Le dépôt du design system étant
// privé, le skill voyage dans le paquet, au même tag : monter l'un sans relancer `init` désaccorde.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PACKAGE_VERSION } from './rules.ts'

export const SKILL = 'design-system'
export const SKILL_DIRS = ['.claude/skills', '.agents/skills']
const REINIT =
  'relancer « npx webisport-design init --gamme <gamme> », qui copie le skill du paquet'

function installedVersion(root: string): string | undefined {
  for (const dir of SKILL_DIRS) {
    const path = join(root, dir, SKILL, 'SKILL.md')
    if (!existsSync(path)) continue
    const header = /^---\n([\s\S]*?)\n---/.exec(readFileSync(path, 'utf8'))?.[1] ?? ''
    return /^\s*version:\s*(\S+)\s*$/m.exec(header)?.[1] ?? ''
  }
  return undefined
}

/** Les désaccords entre le skill du Support et le paquet : vide s'ils sont à la même version. */
export function checkAgreement(root: string, version = PACKAGE_VERSION): string[] {
  const skill = installedVersion(root)
  if (skill === undefined)
    return [`skill ${SKILL} absent de ${SKILL_DIRS.join(' et de ')} : ${REINIT}`]
  if (skill === '') return [`le SKILL.md du skill ${SKILL} n’a pas de ligne version: : ${REINIT}`]
  return skill === version
    ? []
    : [
        `le skill ${SKILL} est en ${skill}, @webisport/design en ${version} : monter les deux ensemble (${REINIT})`,
      ]
}
