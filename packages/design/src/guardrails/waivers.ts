// La Levée (ADR 0008, Fiche Règles, récit 62) : l'exception assumée à une règle Reflex, écrite à
// côté du code qu'elle excepte, dans un commentaire du langage (`//`, `/* */` ou `#`).
// - `ast-grep-ignore: <règle> — <raison>` pour une règle vérifiée par le lint : elle lève les
//   diagnostics de cette règle sur sa ligne et la suivante. La commande lève elle-même : la forme
//   native d'ast-grep (sans raison, ou suffixée d'un langage) est refusée, car un
//   `ast-grep-ignore` nu lèverait toutes les règles, Floor compris ;
// - `levée: <règle> — <raison>` pour une règle jugée à la relecture : rien n'est levé, le relecteur
//   la lit dans le diff.
// Sont refusées : une Levée sur une règle Floor, sur un identifiant inconnu, une raison de moins de
// 24 caractères, une raison recopiée mot pour mot d'une autre Levée, et une Levée écrite dans la
// syntaxe de l'autre vérificateur. Repris de Katalyx (`garde-fous/levees.ts`), puis adapté à
// ast-grep.
import type { Diagnostic } from './ratchet.ts'
import type { Levels } from './rules.ts'

export const MINIMUM_REASON = 24

const COMMENT = String.raw`(?:\/\/|\/\*|#)`
const LINT_WAIVER = new RegExp(String.raw`${COMMENT}\s*ast-grep-ignore\b(.*)$`)
const REVIEW_WAIVER = new RegExp(String.raw`${COMMENT}\s*levée\s*:(.*)$`)
/** `<règle> — <raison>`, le commentaire fermé ôté. */
const BODY = /^\s*:?\s*([^\s,—–]*)\s*(?:[—–:-]\s*)?(.*?)\s*(?:\*\/\s*\}?)?\s*$/

export interface Waiver {
  file: string
  line: number
  rule: string
}

export interface WaiverCheck {
  refused: string[]
  /** Les Levées acceptées d'une règle lint : elles lèvent ses diagnostics. */
  accepted: Waiver[]
}

/**
 * @param sources le contenu des fichiers, par chemin POSIX depuis la racine du Support
 * @param levels le niveau et les vérificateurs de chaque règle des trois `regles.md`
 */
export function checkWaivers(sources: Map<string, string>, levels: Levels): WaiverCheck {
  const refused: string[] = []
  const accepted: Waiver[] = []
  const reasons = new Map<string, string>()
  for (const [file, content] of sources) {
    if (!content.includes('ast-grep-ignore') && !content.includes('levée')) continue
    content.split('\n').forEach((text, i) => {
      const lint = LINT_WAIVER.exec(text)
      const review = lint ? undefined : REVIEW_WAIVER.exec(text)
      const found = lint ?? review
      if (!found) return
      const here = `${file}:${i + 1}`
      const [, rule = '', raw = ''] = BODY.exec(found[1] ?? '') ?? []
      const reason = raw.trim()
      const level = levels.get(rule)
      const byLint = level?.verificateurs.includes('lint') ?? false
      if (rule === '')
        refused.push(
          `${here} : Levée sans identifiant refusée : elle lèverait toutes les règles, Floor compris ; écrire « ast-grep-ignore: <règle> — <raison> »`,
        )
      else if (lint && rule.includes('/'))
        refused.push(
          `${here} : Levée de ${rule} refusée : nommer la règle sans langage (« ast-grep-ignore: ${rule.split('/')[0]} — <raison> »)`,
        )
      else if (level === undefined)
        refused.push(
          `${here} : Levée de ${rule} refusée : aucune règle de ce nom dans les regles.md`,
        )
      else if (level.niveau === 'Floor')
        refused.push(
          `${here} : Levée refusée sur ${rule}, règle Floor : aucune Levée ne l’autorise, s’arrêter et le signaler`,
        )
      else if (lint && !byLint)
        refused.push(
          `${here} : Levée de ${rule} refusée : règle jugée à la relecture, l’écrire « levée: ${rule} — <raison> »`,
        )
      else if (review && byLint)
        refused.push(
          `${here} : Levée de ${rule} refusée : règle vérifiée par le lint, l’écrire « ast-grep-ignore: ${rule} — <raison> »`,
        )
      else if (reason.length < MINIMUM_REASON)
        refused.push(
          `${here} : Levée de ${rule} refusée : raison de ${reason.length} caractères, il en faut au moins ${MINIMUM_REASON}`,
        )
      else if (reasons.has(reason))
        refused.push(
          `${here} : Levée de ${rule} refusée : raison recopiée de ${reasons.get(reason)}, écrire la raison propre à cet endroit`,
        )
      else {
        reasons.set(reason, here)
        if (lint) accepted.push({ file, line: i + 1, rule })
      }
    })
  }
  return { refused, accepted }
}

/** Les diagnostics que ne lève aucune Levée acceptée (sur sa ligne ou la précédente). */
export function unwaived(diagnostics: Diagnostic[], accepted: Waiver[]): Diagnostic[] {
  const levees = new Set(
    accepted.flatMap((w) => [`${w.file}:${w.line}:${w.rule}`, `${w.file}:${w.line + 1}:${w.rule}`]),
  )
  return diagnostics.filter((d) => !levees.has(`${d.file}:${d.line}:${d.rule}`))
}
