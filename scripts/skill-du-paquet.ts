// Le skill dans le paquet (ADR 0007, récit 49) : au `prepack` de `@webisport/design`, le skill
// `design-system` du dépôt est copié dans `packages/design/skill/design-system/`, que `init` copie
// à son tour dans chaque Support. Ainsi le skill voyage au tag de son paquet, sans que le Support
// ait accès au dépôt du design system. La copie n'est pas versionnée : `skills/` en est la source.
import { cpSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const DEPOT = join(import.meta.dirname, '..')
const CIBLE = join(DEPOT, 'packages/design/skill')
rmSync(CIBLE, { recursive: true, force: true })
cpSync(join(DEPOT, 'skills/design-system'), join(CIBLE, 'design-system'), { recursive: true })
console.log('skill-du-paquet : skills/design-system copié dans packages/design/skill/')
