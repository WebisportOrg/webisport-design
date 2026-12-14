// Les hooks de Claude Code (ADR 0008, récit 54), déclarés dans `.claude/settings.json` par `init`.
// Ils lisent l'entrée JSON du hook sur stdin.
//   hook post-tool-use   après Edit ou Write : `verifier --floor` sur le fichier touché ; code 2 et
//                        les dix premières erreurs sur stderr, silence sinon
//   hook stop            à la fin du tour : `verifier --modifies` ; code 2 tant qu'il échoue, sauf
//                        si l'arrêt a déjà été refusé une fois : il laisse alors passer, avec un message
// Repris de Katalyx (`garde-fous/hook.ts`).
import { readFileSync } from 'node:fs'
import { isAbsolute, relative, sep } from 'node:path'
import { isJudged } from './support.ts'
import { verify } from './verify.ts'

interface HookInput {
  tool_input?: { file_path?: string }
  stop_hook_active?: boolean
}

function readInput(): HookInput {
  try {
    return JSON.parse(readFileSync(0, 'utf8') || '{}') as HookInput
  } catch {
    return {}
  }
}

function touchedFile(root: string, input: HookInput): string | undefined {
  const path = input.tool_input?.file_path
  if (!path) return undefined
  const rel = (isAbsolute(path) ? relative(root, path) : path).split(sep).join('/')
  return rel.startsWith('../') || !isJudged(rel) ? undefined : rel
}

export function hook(root: string, event: string | undefined): number {
  const input = readInput()
  const lines: string[] = []
  const keep = (l: string) => lines.push(l)
  if (event === 'post-tool-use') {
    const file = touchedFile(root, input)
    if (!file || verify(root, ['--floor', file], keep)) return 0
    process.stderr.write(`${lines.join('\n')}\n`)
    return 2
  }
  if (event === 'stop') {
    if (verify(root, ['--modifies'], keep)) return 0
    if (input.stop_hook_active) {
      process.stdout.write(
        `${JSON.stringify({ systemMessage: 'design:check échoue encore sur les fichiers modifiés : voir le compte rendu de l’agent.' })}\n`,
      )
      return 0
    }
    process.stderr.write(
      `${lines.join('\n')}\n\nwebisport-design verifier échoue sur les fichiers modifiés depuis la base de la branche. Corriger, ou, si une règle Floor bloque sans rôle ni Fiche pour la tenir, s’arrêter et le signaler (skill design-system, « Quand une règle bloque »).\n`,
    )
    return 2
  }
  process.stderr.write('webisport-design hook : événement attendu, post-tool-use ou stop\n')
  return 1
}
