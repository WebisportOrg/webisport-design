// Les inventaires des Gammes sont la source de la liste (récit 35, ADR 0012). Chaque en-tête de
// Fiche de Composant ou de Modèle suit sa ligne d'inventaire ; chaque P1 a sa Fiche, sauf celles
// que les tickets n'ont pas encore écrites (`a-venir.ts`) ; aucune Fiche n'existe pour une P2 ou
// une P3. Copié de Katalyx (`coherence/inventaires.ts`, v0.2.1), puis adapté aux colonnes des
// inventaires de Webisport (Rang, Plateformes, Thème).
import {
  codes,
  type Doc,
  fileName,
  frontMatter,
  list,
  namedTables,
  RANGES,
  type Range,
  sheets,
  visibleText,
} from './doc.ts'

/** Les plateformes où une entrée doit exister, par Gamme (en-tête « Comment le lire »). */
const PLATFORMS: Record<Range, string[]> = {
  outils: ['flutter', 'php', 'react'],
  publication: ['php', 'remotion', 'html'],
}
/** Le rôle du Thème de Club employé. Plusieurs se combinent : `chrome, accent`. */
const THEMES = ['chrome', 'accent', 'dérivé', '—']
const LAYERS: Record<string, string> = { Composant: 'composants', Modèle: 'modeles' }
const PRIORITIES = ['P1', 'P2', 'P3']
/** Le Rang n'est que dans le tableau des P1 : il ne se lit pas ici. */
const HEADER = ['Couche', 'Nom', 'Identifiant', 'Plateformes', 'Priorité', 'Thème', 'Remplace']

export interface Entry {
  couche: string
  nom: string
  identifiants: string[]
  plateformes: string[]
  priorite: string
  themes: string[]
  ligne: number
}

const split = (cell: string) =>
  cell
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s !== '' && s !== '—')

const same = (a: string[], b: string[]) => [...a].sort().join('|') === [...b].sort().join('|')

/** Les entrées de l'inventaire d'une Gamme, et ses tableaux illisibles. */
export function readInventory(doc: Doc, g: Range) {
  const content = doc.fichiers.get(`${g}/inventaire.md`)
  const readValues = namedTables(visibleText(content ?? ''), HEADER)
  const entries: Entry[] = readValues.lignes.map(({ cellules: c, ligne: line }) => ({
    couche: c.Couche ?? '',
    nom: c.Nom ?? '',
    identifiants: codes(c.Identifiant ?? ''),
    plateformes: split(c.Plateformes ?? ''),
    priorite: c['Priorité'] ?? '',
    themes: (c['Thème'] ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== ''),
    ligne: line,
  }))
  return { contenu: content, entrees: entries, illisibles: readValues.illisibles }
}

function checkRange(doc: Doc, g: Range, upcoming: readonly string[]): string[] {
  const file = `${g}/inventaire.md`
  const { contenu: content, entrees: entries, illisibles: unreadable } = readInventory(doc, g)
  const faults = unreadable.map(
    ({ ligne: line, absentes: missingOnes }) =>
      `${file}:${line} : tableau d’inventaire illisible, colonnes absentes : ${missingOnes.join(', ')}`,
  )
  const path = (e: Entry) => `${g}/${LAYERS[e.couche] ?? 'composants'}/${fileName(e.nom)}.md`

  const byName = new Map<string, Entry>()
  for (const e of entries) {
    const here = `${file}:${e.ligne}`
    const firstOne = byName.get(e.nom)
    if (firstOne) faults.push(`${here} : « ${e.nom} » déjà inscrit à la ligne ${firstOne.ligne}`)
    else byName.set(e.nom, e)
    if (!(e.couche in LAYERS))
      faults.push(`${here} : couche « ${e.couche} » inconnue (${Object.keys(LAYERS).join(', ')})`)
    if (!PRIORITIES.includes(e.priorite))
      faults.push(`${here} : priorité « ${e.priorite} » inconnue (P1, P2, P3)`)
    for (const p of e.plateformes.filter((p) => !PLATFORMS[g].includes(p)))
      faults.push(`${here} : plateforme « ${p} » inconnue (${PLATFORMS[g].join(', ')})`)
    for (const t of e.themes.filter((t) => !THEMES.includes(t)))
      faults.push(`${here} : thème « ${t} » inconnu (${THEMES.join(', ')})`)
  }

  const writtenOnes = new Set<string>()
  for (const f of sheets(doc).filter((f) => f.partie === g && f.type !== 'fondation')) {
    const fields = frontMatter(f.contenu)?.champs ?? {}
    const name = typeof fields.nom === 'string' ? fields.nom : ''
    const e = byName.get(name)
    if (!e) {
      faults.push(`${f.chemin} : « ${name} » absent de ${file}`)
      continue
    }
    writtenOnes.add(name)
    if (e.priorite !== 'P1') {
      faults.push(
        `${f.chemin} : « ${name} » est ${e.priorite} dans ${file} (ligne ${e.ligne}) : pas de Fiche pour une P2 ou une P3`,
      )
      continue
    }
    if (f.chemin !== path(e)) {
      faults.push(`${f.chemin} : la Fiche « ${name} » doit s’appeler ${path(e)}`)
      continue
    }
    const source = `(${file}:${e.ligne})`
    const compare = (field: string, found: string[], expected: string[]) => {
      if (!same(found, expected))
        faults.push(
          `${f.chemin} : ${field} « ${found.join(', ')} » au lieu de « ${expected.join(', ')} » ${source}`,
        )
    }
    compare('identifiant', list(fields, 'identifiant'), e.identifiants)
    compare('plateformes', list(fields, 'plateformes'), e.plateformes)
    compare(
      'thème',
      list(fields, 'theme'),
      e.themes.filter((t) => t !== '—'),
    )
  }

  for (const e of entries.filter((e) => e.priorite === 'P1' && !writtenOnes.has(e.nom)))
    if (!upcoming.includes(e.nom))
      faults.push(`${file}:${e.ligne} : « ${e.nom} » est P1 mais ${path(e)} n’existe pas`)
  for (const name of content === undefined ? [] : upcoming) {
    const e = byName.get(name)
    if (e && writtenOnes.has(name))
      faults.push(
        `${path(e)} : la Fiche existe, retirer « ${name} » de FICHES_A_VENIR.${g} (coherence/a-venir.ts)`,
      )
    else if (e?.priorite !== 'P1')
      faults.push(`coherence/a-venir.ts : « ${name} » n’est pas une P1 de ${file}`)
  }
  return faults
}

export function checkInventories(
  doc: Doc,
  upcoming: Readonly<Record<Range, readonly string[]>>,
): string[] {
  return RANGES.flatMap((g) => checkRange(doc, g, upcoming[g]))
}
