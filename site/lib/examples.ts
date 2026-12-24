// Les exemples du site (spec #78) : ce que `site/examples/` donne aux pages et à leurs cadres. La
// grammaire d'un fichier est dans `coherence/exemples.ts` ; ici, les deux identités, les Thèmes et les
// adresses. Le code montré sous un exemple est celui que son cadre rend.
import { type Fragment, readFragments, sheetChain } from '../../coherence/exemples.ts'
import type { Part } from './sheet.ts'

/** L'adresse du cadre d'un exemple. */
export const frameAddress = (part: Part, component: string, example: string) =>
  `/exemples/${part}/${component}/${example}/`

// --- L'identité que porte un exemple --------------------------------------------------------------

/**
 * Ce que `{{identite.*}}` vaut dans un exemple : l'Emblème sous l'identité Webisport, un Écusson et un
 * Club fictifs sous un Thème de Club (récit 40). `support` est le nom que porte le chrome d'un Outil :
 * celui du Support de Webisport, ou du Club (Fiche Barre latérale).
 */
const IDENTITIES = {
  webisport: {
    image: 'images/embleme.svg',
    alt: 'Emblème de Webisport',
    nom: 'Webisport',
    support: 'Webigestion',
  },
  club: {
    image: 'images/ecusson.svg',
    alt: 'Écusson de l’A.S. Port-Lavande',
    nom: 'A.S. Port-Lavande',
    support: 'A.S. Port-Lavande',
  },
}
export type Identity = keyof typeof IDENTITIES

const IDENTITY = /\{\{identite\.(image|alt|nom|support)\}\}/g

/** Vrai si l'exemple montre l'identité : son code change alors avec le Thème. */
export const showsIdentity = (code: string) => code.search(IDENTITY) >= 0

/** Le HTML d'un exemple sous une identité : celui qu'on montre, qu'on copie et qu'on rend. */
export const codeFor = (code: string, identity: Identity) =>
  code.replace(
    IDENTITY,
    (_, field: 'image' | 'alt' | 'nom' | 'support') => IDENTITIES[identity][field],
  )

// --- Les fichiers ---------------------------------------------------------------------------------

export interface ExampleSheet {
  fragments: Fragment[]
  /** Sa feuille et celles qu'elle réemploie, les siennes en dernier ; sans la base. */
  chain: string[]
}

type Read = (repoPath: string) => string | undefined

/** Les exemples d'une Fiche et ses feuilles, lus par `read` depuis la racine du dépôt. */
export function readExamples(part: Part, component: string, read: Read): ExampleSheet {
  const path = `site/examples/${part}/${component}`
  const source = read(`${path}.html`)
  if (source === undefined) throw new Error(`${path}.html n’existe pas`)
  const { fragments, faults } = readFragments(source)
  const { chain, faults: broken } = sheetChain(`${path}.css`, read)
  const messages = [...faults.map((f) => `${path}.html:${f.line} : ${f.message}`), ...broken]
  if (messages.length > 0) throw new Error(messages.join('\n'))
  return { fragments, chain }
}
