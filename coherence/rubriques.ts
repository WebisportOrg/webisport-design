// Les Fiches et leurs gabarits (récit 29) : chaque Fiche, et chaque gabarit, a les rubriques de sa
// sorte et de sa partie, dans l’ordre, et un statut valide. Une Fiche Spécifiée ou Prête les a
// toutes remplies (définition du fini). « Migration », facultative, vient après elles. Copié de Katalyx (`coherence/rubriques.ts`, v0.2.1).
import {
  type Doc,
  FINISHED_STATUSES,
  frontMatter,
  MIGRATION,
  type Part,
  SECTIONS,
  type SheetType,
  STATUSES,
  sheetSections,
  sheets,
  TEMPLATES,
  tables,
  text,
} from './doc.ts'

export function checkSections(
  doc: Doc,
  { gabaritsExiges: requiredTemplates = false } = {},
): string[] {
  const missing = Object.keys(TEMPLATES)
    .filter((path) => requiredTemplates && !doc.fichiers.has(path))
    .map((path) => `${path} : gabarit absent`)
  const templates = Object.entries(TEMPLATES).flatMap(([path, kind]) => {
    const content = doc.fichiers.get(path)
    return content === undefined ? [] : [{ chemin: path, ...kind, contenu: content }]
  })
  return [...[...sheets(doc), ...templates].flatMap(checkSheet), ...missing]
}

function checkSheet({
  chemin: path,
  partie: part,
  type,
  contenu: content,
}: {
  chemin: string
  partie: Part
  type: SheetType
  contenu: string
}): string[] {
  const header = frontMatter(content)
  if (!header) return [`${path} : front-matter absent`]
  const status = text(header.champs, 'statut') ?? ''
  if (!(STATUSES as readonly string[]).includes(status))
    return [`${path} : statut « ${status} » inconnu (Brouillon, Spécifiée, Prête ou Dépréciée)`]

  // Une sorte de Fiche absente de sa partie (un Composant du Socle) relève de la frontière.
  const fixedOnes = SECTIONS[part][type]
  if (!fixedOnes) return []
  const foundOnes = sheetSections(header.corps)
  const hasMigration = foundOnes[fixedOnes.length]?.titre === MIGRATION
  const expectedValues = hasMigration ? [...fixedOnes, MIGRATION] : fixedOnes
  for (const [i, expectedValue] of expectedValues.entries()) {
    const foundOne = foundOnes[i]
    if (foundOne === undefined) return [`${path} : rubrique « ${expectedValue} » absente`]
    if (foundOne.titre !== expectedValue)
      return [
        `${path} : rubrique n° ${i + 1} « ${foundOne.titre} » au lieu de « ${expectedValue} »`,
      ]
  }
  const extra = foundOnes[expectedValues.length]
  if (extra)
    return [`${path} : rubrique « ${extra.titre} » en trop après « ${expectedValues.at(-1)} »`]

  if (!FINISHED_STATUSES.includes(status)) return []
  const empties = foundOnes
    .filter((r) => r.contenu.trim() === '')
    .map((r) => `${path} : rubrique « ${r.titre} » vide alors que la Fiche est ${status}`)
  return [...empties, ...checkAccessibility(path, type, header.corps)]
}

/**
 * L'onglet Accessibilité d'une Fiche finie (récit 29, ADR 0009) : les critères RGAA concernés, sur
 * une ligne « **Critères RGAA** » qui en cite au moins un ; pour un Composant, en plus, un tableau
 * des contrastes mesurés par état, entre balises jetons pour que la chaîne en calcule les ratios.
 */
function checkAccessibility(path: string, type: SheetType, body: string): string[] {
  const raw = rawSections(body).find((r) => r.titre === 'Accessibilité')?.contenu ?? ''
  const faults: string[] = []
  if (!/^\s*[-*]?\s*\*\*Critères RGAA\*\*.*\b\d+\.\d+/m.test(raw))
    faults.push(
      `${path} : Accessibilité sans ligne « **Critères RGAA** » qui cite au moins un critère (3.2)`,
    )
  const markers = [
    ...raw.matchAll(/<!--\s*jetons:debut\b[^>]*-->([\s\S]*?)<!--\s*jetons:fin\s*-->/g),
  ]
  const byState = markers.some((b) =>
    tables(b[1] ?? '').some((t) =>
      ['Jeton', 'État', 'Sur', 'Seuil'].every((c) => t.entete.includes(c)),
    ),
  )
  if (type === 'composant' && !byState)
    faults.push(
      `${path} : Accessibilité sans tableau de contrastes par état (colonnes Jeton, État, Sur et Seuil, entre balises jetons)`,
    )
  return faults
}

/** Les rubriques d'un texte avec leurs commentaires (les balises jetons en sont), hors code. */
function rawSections(md: string): { titre: string; contenu: string }[] {
  const result: { titre: string; contenu: string }[] = []
  let closing = false
  for (const line of md.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) closing = !closing
    const title = closing ? undefined : /^## (.+?)\s*#*\s*$/.exec(line)?.[1]
    if (title) result.push({ titre: title, contenu: '' })
    else {
      const last = result.at(-1)
      if (last) last.contenu += `${line}\n`
    }
  }
  return result
}
