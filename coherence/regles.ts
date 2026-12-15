// Les trois `regles.md` (récit 34, ADR 0003) : `socle/regles.md`, `outils/regles.md` et
// `publication/regles.md`. Chaque règle a un identifiant en anglais ASCII, unique dans tout le
// design system (une Levée désigne sa règle sans ambiguïté), un niveau et un ou plusieurs
// vérificateurs. Le Floor est regroupé en tête de chaque fichier, pour être recopié tel quel dans le
// skill. Copié de Katalyx (`coherence/regles.ts`, v0.2.1), puis adapté aux Gammes et aux
// vérificateurs de Webisport.
import { codes, type Doc, namedTables, PARTS, sheetSections, tables, visibleText } from './doc.ts'

export const RULE_FILES = PARTS.map((p) => `${p}/regles.md`)
/** La Fiche de Fondation « Règles » (ADR 0011) : elle explique les règles, sans en définir. */
export const RULES_SHEET = 'socle/fondations/regles.md'
export const RULES_HEADER = ['Identifiant', 'Niveau', 'Vérificateur', 'Énoncé', 'Source']
export const LEVEL_NAMES = ['Floor', 'Reflex', 'Finish']
/**
 * `lint` : une règle ast-grep lancée par `webisport-design verifier` dans un Support (ADR 0008) ;
 * `test` : un test du dépôt ou d'un Support (chaîne, `meetsGuideline`, axe-core) ; `capture` : une
 * Planche ; `relecture` : le relecteur sans contexte, puis Victor.
 */
export const CHECKERS = ['lint', 'test', 'capture', 'relecture']
/** Les vérificateurs automatiques : une règle qui en a un est citée par son identifiant. */
export const AUTOMATIC = ['lint', 'test']

export interface Rule {
  identifiant: string
  niveau: string
  verificateurs: string[]
  fichier: string
  section: string | undefined
  ligne: number
}

/** Les vérificateurs d'une cellule : `lint, relecture` → `['lint', 'relecture']`. */
export const checkersOf = (cell: string) =>
  cell
    .split(',')
    .map((v) => v.trim())
    .filter((v) => v !== '')

interface Section {
  /** Le titre `## ` de la section, ou `undefined` pour ce qui précède le premier titre. */
  titre: string | undefined
  contenu: string
  debut: number
}

/** Les sections d'un `regles.md`, précédées du texte écrit avant le premier titre `## `. */
function sections(content: string): Section[] {
  const titled = sheetSections(content)
  const before = visibleText(content)
    .split('\n')
    .slice(0, (titled[0]?.ligne ?? Number.POSITIVE_INFINITY) - 1)
    .join('\n')
  return [{ titre: undefined, contenu: before, debut: 1 }, ...titled]
}

/** Les règles des trois `regles.md`, dans l'ordre Socle, Outils, Publication. */
export function rulesOf(doc: Doc): Rule[] {
  return RULE_FILES.flatMap((file) => {
    const content = doc.fichiers.get(file)
    if (content === undefined) return []
    return sections(content).flatMap((section) =>
      namedTables(section.contenu, RULES_HEADER, section.debut).lignes.map(
        ({ cellules: cells, ligne: line }) => {
          const identifier = cells.Identifiant ?? ''
          return {
            identifiant: /^\s*`[^`]+`\s*$/.test(identifier) ? (codes(identifier)[0] ?? '') : '',
            niveau: cells.Niveau ?? '',
            verificateurs: checkersOf(cells['Vérificateur'] ?? ''),
            fichier: file,
            section: section.titre,
            ligne: line,
          }
        },
      ),
    )
  })
}

/** Les tableaux mal placés (avant tout titre) ou qui ont perdu une colonne attendue. */
function faultyTables(file: string, content: string): string[] {
  return sections(content).flatMap((section) => [
    ...(section.titre === undefined
      ? tables(section.contenu, section.debut)
          .filter((t) => RULES_HEADER.every((name) => t.entete.includes(name)))
          .map(
            (t) =>
              `${file}:${t.ligne} : tableau de règles hors de toute section : le ranger sous « ## Floor » ou une autre section`,
          )
      : []),
    ...namedTables(section.contenu, RULES_HEADER, section.debut).illisibles.map(
      ({ ligne: line, absentes: missingOnes }) =>
        `${file}:${line} : tableau de règles illisible, colonnes absentes : ${missingOnes.join(', ')}`,
    ),
  ])
}

export function checkRules(doc: Doc): string[] {
  const faults: string[] = [...doc.fichiers.keys()]
    .filter((c) => /(^|\/)regles\.md$/.test(c) && !RULE_FILES.includes(c) && c !== RULES_SHEET)
    .map((c) => `${c} : un fichier de règles vit dans socle/, outils/ ou publication/`)
  for (const file of RULE_FILES) {
    const content = doc.fichiers.get(file)
    if (content === undefined) continue
    faults.push(...faultyTables(file, content))
    const firstOne = sheetSections(content)[0]
    if (firstOne && firstOne.titre !== 'Floor')
      faults.push(`${file} : la première section doit être « ## Floor », pas « ${firstOne.titre} »`)
  }

  const seenOnes = new Map<string, string>()
  for (const r of rulesOf(doc)) {
    const here = `${r.fichier}:${r.ligne}`
    if (r.identifiant === '') faults.push(`${here} : identifiant absent (entre accents graves)`)
    else if (seenOnes.has(r.identifiant))
      faults.push(
        `${here} : identifiant « ${r.identifiant} » déjà employé (${seenOnes.get(r.identifiant)})`,
      )
    else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.identifiant))
      faults.push(
        `${here} : identifiant « ${r.identifiant} » hors de l’anglais ASCII (minuscules, chiffres, tirets)`,
      )
    if (r.identifiant !== '' && !seenOnes.has(r.identifiant)) seenOnes.set(r.identifiant, here)

    if (!LEVEL_NAMES.includes(r.niveau))
      faults.push(`${here} : niveau « ${r.niveau} » inconnu (${LEVEL_NAMES.join(', ')})`)
    const unknowns = r.verificateurs.filter((v) => !CHECKERS.includes(v))
    if (r.verificateurs.length === 0 || unknowns.length > 0)
      faults.push(
        `${here} : vérificateur « ${unknowns.join(', ')} » inconnu (${CHECKERS.join(', ')})`,
      )

    if (r.niveau === 'Floor' && r.section !== undefined && r.section !== 'Floor')
      faults.push(`${here} : règle Floor hors de la section « Floor »`)
    if (r.section === 'Floor' && LEVEL_NAMES.includes(r.niveau) && r.niveau !== 'Floor')
      faults.push(`${here} : règle ${r.niveau} dans la section « Floor »`)
    if (r.niveau === 'Finish' && r.verificateurs.some((v) => AUTOMATIC.includes(v)))
      faults.push(`${here} : une règle Finish n’est jamais vérifiée par lint ni test`)
  }
  return faults
}
