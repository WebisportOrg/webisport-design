// Le tutoiement de l'Assistant (ADR 0009, sa Fiche `outils/composants/assistant.md`, #97) : la seule
// exception à une règle Floor, et à elle seule, `formal-address`. Ce n'est pas une Levée : le motif
// est écrit une fois, dans la Fiche, et l'exception n'est reconnue que si deux choses sont vraies :
// - le fichier est du code de l'Assistant : `webisport-design.json` le nomme dans `assistant` ;
// - le texte porte le repère `tutoiement: Assistant`, dans un commentaire du langage, au bout de sa
//   ligne, ou seul sur la ligne du dessus. Le repère ne vaut que pour cette ligne : le message que
//   l'Assistant prépare pour un Parent, écrit à côté, reste jugé.
import { statSync } from 'node:fs'
import { join } from 'node:path'
import type { Diagnostic } from './ratchet.ts'
import { CONFIGURATION, fromRoot } from './support.ts'

const RULE = 'formal-address'
const MARK = 'tutoiement: Assistant'
const COMMENT = String.raw`(?:\/\/|\/\*|#|<!--)`
const MARKED = new RegExp(String.raw`${COMMENT}\s*tutoiement\s*:\s*(.*?)\s*(?:\*\/\s*\}?|-->)?\s*$`)
/** La ligne ne porte que le repère : il vaut pour la suivante. */
const ALONE = new RegExp(String.raw`^\s*\{?\s*${COMMENT}\s*tutoiement\b`)

export interface AssistantCheck {
  refused: string[]
  /** Les lignes où le tutoiement passe, « fichier:ligne ». */
  accepted: Set<string>
}

/**
 * @param sources le contenu des fichiers, par chemin POSIX depuis la racine du Support
 * @param declared les fichiers de l'Assistant, d'après la configuration du Support
 */
export function checkAssistant(sources: Map<string, string>, declared: string[]): AssistantCheck {
  const refused: string[] = []
  const accepted = new Set<string>()
  for (const [file, content] of sources) {
    if (!content.includes('tutoiement')) continue
    content.split('\n').forEach((text, i) => {
      const mark = MARKED.exec(text)
      if (!mark) return
      const line = i + 1
      if (mark[1] !== 'Assistant')
        refused.push(
          `${file}:${line} : tutoiement refusé : seul « ${MARK} » est reconnu, car seul l’Assistant tutoie`,
        )
      else if (!declared.includes(file))
        refused.push(
          `${file}:${line} : tutoiement refusé : ce fichier n’est pas déclaré comme code de l’Assistant (« assistant » de ${CONFIGURATION}) ; ailleurs, les Supports vouvoient`,
        )
      else accepted.add(`${file}:${ALONE.test(text) ? line + 1 : line}`)
    })
  }
  return { refused, accepted }
}

/** Les fichiers déclarés qui n'en sont pas : un dossier ou un motif ouvrirait plus que l'Assistant. */
export function checkDeclaration(root: string, declared: string[]): string[] {
  return declared
    .filter(
      (f) =>
        fromRoot(root, f) !== f || !statSync(join(root, f), { throwIfNoEntry: false })?.isFile(),
    )
    .map(
      (f) =>
        `${CONFIGURATION} : « assistant » nomme ${f}, qui n’est pas un fichier du Support ; nommer chaque fichier, depuis sa racine`,
    )
}

/** Les diagnostics que l'exception ne couvre pas : toute autre règle, et tout texte sans repère. */
export const withoutAssistant = (diagnostics: Diagnostic[], { accepted }: AssistantCheck) =>
  diagnostics.filter((d) => d.rule !== RULE || !accepted.has(`${d.file}:${d.line}`))
