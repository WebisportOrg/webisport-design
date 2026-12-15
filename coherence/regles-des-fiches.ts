// Les règles écrites dans les Fiches : chacune tient sur une ligne et porte son niveau et ses
// vérificateurs ; une règle automatique cite son identifiant, défini dans l'un des trois
// `regles.md`, au même niveau et avec les mêmes vérificateurs. Forme :
// « - **À éviter** · Floor · lint `icon-button-without-name` : un bouton d'icône sans nom… »
// Copié de Katalyx (`coherence/regles-des-fiches.ts`, v0.2.1).
import {
  type Doc,
  FINISHED_STATUSES,
  frontMatter,
  type SheetType,
  sheetSections,
  sheets,
  text,
} from './doc.ts'
import { AUTOMATIC, CHECKERS, checkersOf, LEVEL_NAMES, type Rule, rulesOf } from './regles.ts'

/** Les rubriques dont chaque puce est une règle. */
const RULE_SECTIONS: Record<SheetType, string[]> = {
  composant: ['Rédaction', 'À faire / À éviter'],
  modele: ['À faire / À éviter'],
  fondation: ['Règles', 'À faire / À éviter'],
}

const SHAPE =
  /^[-*] \*\*(À faire|À éviter|Règle)\*\* · (\S+) · ([a-z-]+(?:, [a-z-]+)*)(?: `([^`]+)`)? : \S/
const LABEL = /^[-*] \*\*(À faire|À éviter|Règle)\*\*/

function checkLine(
  line: string,
  here: string,
  rules: Map<string, Rule>,
  faults: string[],
): string | undefined {
  const shape = SHAPE.exec(line)
  if (!shape) {
    faults.push(
      `${here} : règle mal formée (forme : « - **Règle** · Niveau · vérificateur \`identifiant\` : énoncé »)`,
    )
    return undefined
  }
  const [, label = '', level = '', cell = '', identifier] = shape
  const checkers = checkersOf(cell)
  if (!LEVEL_NAMES.includes(level))
    faults.push(`${here} : niveau « ${level} » inconnu (${LEVEL_NAMES.join(', ')})`)
  for (const v of checkers.filter((v) => !CHECKERS.includes(v)))
    faults.push(`${here} : vérificateur « ${v} » inconnu (${CHECKERS.join(', ')})`)
  if (identifier === undefined) {
    const automatic = checkers.find((v) => AUTOMATIC.includes(v))
    if (automatic)
      faults.push(`${here} : une règle vérifiée par ${automatic} cite son identifiant de regles.md`)
    return label
  }
  const rule = rules.get(identifier)
  if (!rule) faults.push(`${here} : identifiant « ${identifier} » absent des regles.md`)
  else if (rule.niveau !== level)
    faults.push(`${here} : « ${identifier} » est ${rule.niveau} dans ${rule.fichier}, pas ${level}`)
  else if (rule.verificateurs.join(', ') !== checkers.join(', '))
    faults.push(
      `${here} : « ${identifier} » est vérifiée par ${rule.verificateurs.join(', ')} dans ${rule.fichier}, pas ${checkers.join(', ')}`,
    )
  return label
}

export function checkSheetRules(doc: Doc): string[] {
  const rules = new Map(rulesOf(doc).map((r) => [r.identifiant, r]))
  return sheets(doc).flatMap(({ chemin: path, type, contenu: content }) => {
    const header = frontMatter(content)
    if (!header) return []
    const faults: string[] = []
    const count = { 'À faire': 0, 'À éviter': 0 }
    for (const sheetSection of sheetSections(header.corps)) {
      const ofRules = RULE_SECTIONS[type].includes(sheetSection.titre)
      sheetSection.contenu.split('\n').forEach((line, i) => {
        if (!/^[-*] /.test(line) || !(ofRules || LABEL.test(line))) return
        const label = checkLine(line, `${path}:${sheetSection.debut + i}`, rules, faults)
        if (
          sheetSection.titre === 'À faire / À éviter' &&
          (label === 'À faire' || label === 'À éviter')
        )
          count[label]++
      })
    }
    const status = text(header.champs, 'statut') ?? ''
    if (FINISHED_STATUSES.includes(status) && (count['À faire'] < 2 || count['À éviter'] < 2))
      faults.push(
        `${path} : ${count['À faire']} « À faire » et ${count['À éviter']} « À éviter » : une Fiche ${status} en a au moins deux de chaque`,
      )
    return faults
  })
}
