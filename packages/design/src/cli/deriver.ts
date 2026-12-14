// `webisport-design deriver` (ADR 0006, récits 70 et 71) : le Thème résolu d'un Club depuis ses deux
// couleurs, calculé par la seule règle de dérivation, écrit en JSON. C'est le Thème de mise en
// service qu'une Application de Club fige au build, et le chemin de tout ce qui écrit les couleurs
// d'un Club hors du formulaire (import, WP-CLI) : il reçoit le Thème résolu à enregistrer avec
// elles. Sur un fichier existant, il recalcule un Thème d'une autre version de la règle et laisse
// tel quel un Thème à jour. Les avertissements vont sur stderr et ne bloquent jamais.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { deriveTheme } from '../theme/index.ts'

export const DERIVE_USAGE =
  'webisport-design deriver --couleur-1 <#rrggbb> --couleur-2 <#rrggbb> [--sortie <fichier.json>]'

export interface Outputs {
  out: (text: string) => void
  err: (text: string) => void
}

/** Lance `deriver` depuis `root` ; rend le code de sortie (0, 1 si illisible, 2 si mal appelé). */
export function deriver(root: string, args: string[], { out, err }: Outputs): number {
  let values: { 'couleur-1'?: string; 'couleur-2'?: string; sortie?: string }
  try {
    values = parseArgs({
      args,
      options: {
        'couleur-1': { type: 'string' },
        'couleur-2': { type: 'string' },
        sortie: { type: 'string' },
      },
    }).values
  } catch (e) {
    err(`${(e as Error).message}\nusage : ${DERIVE_USAGE}`)
    return 2
  }
  const { 'couleur-1': color1, 'couleur-2': color2, sortie: output } = values
  if (!color1 || !color2) {
    err(`les deux couleurs du Club sont requises\nusage : ${DERIVE_USAGE}`)
    return 2
  }
  let theme: ReturnType<typeof deriveTheme>
  try {
    theme = deriveTheme(color1, color2)
  } catch (e) {
    err((e as Error).message)
    return 1
  }
  for (const w of theme.warnings) err(`avertissement : ${w.message}`)
  const text = `${JSON.stringify(theme, null, 2)}\n`
  if (!output) {
    out(text)
    return 0
  }
  const path = resolve(root, output)
  const old = existsSync(path) ? readFileSync(path, 'utf8') : undefined
  if (old === text) {
    out(`${output} : Thème résolu à jour (règle v${theme.version})`)
    return 0
  }
  const oldVersion = versionOf(old)
  writeFileSync(path, text)
  out(
    oldVersion !== undefined && oldVersion !== theme.version
      ? `${output} : Thème résolu recalculé (règle v${oldVersion} → v${theme.version})`
      : `${output} : Thème résolu écrit (règle v${theme.version})`,
  )
  return 0
}

function versionOf(text: string | undefined): number | undefined {
  if (text === undefined) return undefined
  try {
    const version = (JSON.parse(text) as { version?: unknown }).version
    return typeof version === 'number' ? version : undefined
  } catch {
    return undefined
  }
}
