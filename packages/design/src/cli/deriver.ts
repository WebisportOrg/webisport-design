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

export const USAGE_DERIVER =
  'webisport-design deriver --couleur-1 <#rrggbb> --couleur-2 <#rrggbb> [--sortie <fichier.json>]'

export interface Sorties {
  out: (texte: string) => void
  err: (texte: string) => void
}

/** Lance `deriver` depuis `racine` ; rend le code de sortie (0, 1 si illisible, 2 si mal appelé). */
export function deriver(racine: string, args: string[], { out, err }: Sorties): number {
  let valeurs: { 'couleur-1'?: string; 'couleur-2'?: string; sortie?: string }
  try {
    valeurs = parseArgs({
      args,
      options: {
        'couleur-1': { type: 'string' },
        'couleur-2': { type: 'string' },
        sortie: { type: 'string' },
      },
    }).values
  } catch (e) {
    err(`${(e as Error).message}\nusage : ${USAGE_DERIVER}`)
    return 2
  }
  const { 'couleur-1': couleur1, 'couleur-2': couleur2, sortie } = valeurs
  if (!couleur1 || !couleur2) {
    err(`les deux couleurs du Club sont requises\nusage : ${USAGE_DERIVER}`)
    return 2
  }
  let theme: ReturnType<typeof deriveTheme>
  try {
    theme = deriveTheme(couleur1, couleur2)
  } catch (e) {
    err((e as Error).message)
    return 1
  }
  for (const w of theme.warnings) err(`avertissement : ${w.message}`)
  const texte = `${JSON.stringify(theme, null, 2)}\n`
  if (!sortie) {
    out(texte)
    return 0
  }
  const chemin = resolve(racine, sortie)
  const ancien = existsSync(chemin) ? readFileSync(chemin, 'utf8') : undefined
  if (ancien === texte) {
    out(`${sortie} : Thème résolu à jour (règle v${theme.version})`)
    return 0
  }
  const ancienneVersion = versionDe(ancien)
  writeFileSync(chemin, texte)
  out(
    ancienneVersion !== undefined && ancienneVersion !== theme.version
      ? `${sortie} : Thème résolu recalculé (règle v${ancienneVersion} → v${theme.version})`
      : `${sortie} : Thème résolu écrit (règle v${theme.version})`,
  )
  return 0
}

function versionDe(texte: string | undefined): number | undefined {
  if (texte === undefined) return undefined
  try {
    const version = (JSON.parse(texte) as { version?: unknown }).version
    return typeof version === 'number' ? version : undefined
  } catch {
    return undefined
  }
}
