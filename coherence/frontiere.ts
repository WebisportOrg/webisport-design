// La frontière entre le Socle et les Gammes, lue dans le chemin (ADR 0003, récit 28). Le Socle n'a
// ni Composant, ni Modèle, ni inventaire ; une valeur brute ne vit que dans le Socle (ADR 0002) ;
// et les liens ne franchissent pas la frontière : le Socle ne lie aucune Gamme, une Gamme ne lie
// pas l'autre. Un agent qui charge le Socle et sa Gamme n'a jamais besoin de l'autre. Copié de
// Katalyx (`coherence/frontiere.ts`, v0.2.1), sans les règles propres à Éditorial.
import { estPrimitif } from '../chaine/lire.ts'
import {
  codes,
  DOSSIERS,
  type Doc,
  estExterne,
  liens,
  NOM_DE_PARTIE,
  partieDe,
  RACINE_DOC,
  resoudre,
  tableaux,
} from './doc.ts'

/** Les fichiers permis à la racine de la doc. */
const A_LA_RACINE = ['README.md']
/** Les fichiers permis à la racine d'une partie. */
const A_LA_RACINE_D_UNE_PARTIE = ['regles.md', 'inventaire.md', 'README.md']

function rangement(chemin: string): string | undefined {
  const partie = partieDe(chemin)
  if (!partie)
    return A_LA_RACINE.includes(chemin)
      ? undefined
      : 'hors de socle/, outils/ et publication/ : la frontière se lit dans le chemin'
  const [, dossier = '', ...reste] = chemin.split('/')
  if (reste.length === 0)
    return partie === 'socle' && dossier === 'inventaire.md'
      ? 'le Socle n’a pas d’inventaire : chaque Gamme a le sien'
      : A_LA_RACINE_D_UNE_PARTIE.includes(dossier)
        ? undefined
        : `fichier inconnu à la racine de ${partie}/ (${A_LA_RACINE_D_UNE_PARTIE.join(', ')})`
  if (partie === 'socle' && (dossier === 'composants' || dossier === 'modeles'))
    return `le Socle n’a aucun ${dossier === 'composants' ? 'Composant' : 'Modèle'} : la Fiche va dans outils/ ou publication/ (une Fiche par Gamme)`
  if (!(dossier in DOSSIERS) && dossier !== '_gabarits')
    return `dossier « ${dossier} » inconnu (${[...Object.keys(DOSSIERS), '_gabarits'].join(', ')})`
  return undefined
}

/** Les tableaux de jetons (entre balises) d'un fichier, avec leurs lignes. */
function tableauxDeJetons(contenu: string) {
  const sansCode = contenu.replace(/```[\s\S]*?```/g, (b) => b.replace(/[^\n]/g, ''))
  const blocs = [
    ...sansCode.matchAll(/<!--\s*jetons:debut\b[^>]*-->([\s\S]*?)<!--\s*jetons:fin\s*-->/g),
  ]
  return blocs.flatMap((bloc) => {
    const debut = sansCode.slice(0, bloc.index).split('\n').length
    return tableaux(bloc[1] ?? '', debut)
  })
}

export function verifierFrontiere(doc: Doc): string[] {
  const fautes: string[] = []
  for (const [chemin, contenu] of [...doc.fichiers].sort(([a], [b]) => a.localeCompare(b))) {
    const faute = rangement(chemin)
    if (faute) {
      fautes.push(`${chemin} : ${faute}`)
      continue
    }
    const partie = partieDe(chemin)
    if (!partie) continue

    if (partie !== 'socle')
      for (const t of tableauxDeJetons(contenu))
        for (const { cellules, ligne } of t.lignes) {
          const nom = codes(cellules[0] ?? '')[0] ?? ''
          if (estPrimitif(nom))
            fautes.push(
              `${chemin}:${ligne} : \`${nom}\` est une valeur brute : elle vit dans le Socle, une Gamme ne nomme que ses rôles`,
            )
        }

    for (const { cible, ligne } of liens(contenu)) {
      if (estExterne(cible) || cible.startsWith('#')) continue
      const vers = resoudre(chemin, cible.split('#')[0] ?? '')
      if (!vers.startsWith(`${RACINE_DOC}/`)) continue
      const autre = partieDe(vers.slice(RACINE_DOC.length + 1))
      if (!autre || autre === partie || autre === 'socle') continue
      fautes.push(
        partie === 'socle'
          ? `${chemin}:${ligne} : lien vers ${autre}/ : le Socle ne lie aucune Gamme`
          : `${chemin}:${ligne} : lien vers ${autre}/ : ${NOM_DE_PARTIE[partie]} ne lie que le Socle et elle-même`,
      )
    }
  }
  return fautes
}
