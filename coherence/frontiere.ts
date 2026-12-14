// La frontière entre le Socle et les Gammes, lue dans le chemin (ADR 0003, récit 28). Le Socle n'a
// ni Composant, ni Modèle, ni inventaire ; une valeur brute ne vit que dans le Socle (ADR 0002) ;
// et les liens ne franchissent pas la frontière : le Socle ne lie aucune Gamme, une Gamme ne lie
// pas l'autre. Un agent qui charge le Socle et sa Gamme n'a jamais besoin de l'autre. Copié de
// Katalyx (`coherence/frontiere.ts`, v0.2.1), sans les règles propres à Éditorial.
import { isPrimitive } from '../chaine/lire.ts'
import {
  codes,
  DOC_ROOT,
  type Doc,
  FOLDERS,
  isExternal,
  links,
  PART_NAME,
  partOf,
  resolve,
  tables,
} from './doc.ts'

/** Les fichiers permis à la racine de la doc. */
const AT_ROOT = ['README.md']
/** Les fichiers permis à la racine d'une partie. */
const AT_PART_ROOT = ['regles.md', 'inventaire.md', 'README.md']

function arrangement(path: string): string | undefined {
  const part = partOf(path)
  if (!part)
    return AT_ROOT.includes(path)
      ? undefined
      : 'hors de socle/, outils/ et publication/ : la frontière se lit dans le chemin'
  const [, folder = '', ...rest] = path.split('/')
  if (rest.length === 0)
    return part === 'socle' && folder === 'inventaire.md'
      ? 'le Socle n’a pas d’inventaire : chaque Gamme a le sien'
      : AT_PART_ROOT.includes(folder)
        ? undefined
        : `fichier inconnu à la racine de ${part}/ (${AT_PART_ROOT.join(', ')})`
  if (part === 'socle' && (folder === 'composants' || folder === 'modeles'))
    return `le Socle n’a aucun ${folder === 'composants' ? 'Composant' : 'Modèle'} : la Fiche va dans outils/ ou publication/ (une Fiche par Gamme)`
  if (!(folder in FOLDERS) && folder !== '_gabarits')
    return `dossier « ${folder} » inconnu (${[...Object.keys(FOLDERS), '_gabarits'].join(', ')})`
  return undefined
}

/** Les tableaux de jetons (entre balises) d'un fichier, avec leurs lignes. */
function tokenTables(content: string) {
  const withoutCode = content.replace(/```[\s\S]*?```/g, (b) => b.replace(/[^\n]/g, ''))
  const blocks = [
    ...withoutCode.matchAll(/<!--\s*jetons:debut\b[^>]*-->([\s\S]*?)<!--\s*jetons:fin\s*-->/g),
  ]
  return blocks.flatMap((block) => {
    const start = withoutCode.slice(0, block.index).split('\n').length
    return tables(block[1] ?? '', start)
  })
}

export function checkBoundary(doc: Doc): string[] {
  const faults: string[] = []
  for (const [path, content] of [...doc.fichiers].sort(([a], [b]) => a.localeCompare(b))) {
    const fault = arrangement(path)
    if (fault) {
      faults.push(`${path} : ${fault}`)
      continue
    }
    const part = partOf(path)
    if (!part) continue

    if (part !== 'socle')
      for (const t of tokenTables(content))
        for (const { cellules: cells, ligne: line } of t.lignes) {
          const name = codes(cells[0] ?? '')[0] ?? ''
          if (isPrimitive(name))
            faults.push(
              `${path}:${line} : \`${name}\` est une valeur brute : elle vit dans le Socle, une Gamme ne nomme que ses rôles`,
            )
        }

    for (const { cible: target, ligne: line } of links(content)) {
      if (isExternal(target) || target.startsWith('#')) continue
      const to = resolve(path, target.split('#')[0] ?? '')
      if (!to.startsWith(`${DOC_ROOT}/`)) continue
      const other = partOf(to.slice(DOC_ROOT.length + 1))
      if (!other || other === part || other === 'socle') continue
      faults.push(
        part === 'socle'
          ? `${path}:${line} : lien vers ${other}/ : le Socle ne lie aucune Gamme`
          : `${path}:${line} : lien vers ${other}/ : ${PART_NAME[part]} ne lie que le Socle et elle-même`,
      )
    }
  }
  return faults
}
