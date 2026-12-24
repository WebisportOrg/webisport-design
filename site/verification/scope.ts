// Le périmètre d'une vérification du site : toutes les Fiches et tous les Thèmes, ou ceux que nomment
// les arguments de `pnpm site:verifier` (`scripts/site-verifier.ts`), passés par l'environnement.
//
// Les Fiches limitent les pages ouvertes au navigateur et les exemples ; les Thèmes, ceux sous lesquels
// chaque exemple se vérifie.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readDoc } from '../../coherence/doc.ts'
import { exampleFile, type Option, readFragments, readTags } from '../../coherence/exemples.ts'
import { frameAddress } from '../lib/examples.ts'
import { type Entry, inventory } from '../lib/sheet.ts'

const REPO = join(import.meta.dirname, '../..')

export type WrittenEntry = Entry & { address: string }

const doc = readDoc(REPO)
export const ALL_ENTRIES = inventory(doc)
export const ALL_SHEETS = ALL_ENTRIES.filter((e): e is WrittenEntry => e.address !== undefined)

/** L'identité Webisport puis les Thèmes de référence, tels que les vecteurs du paquet les donnent. */
export const ALL_THEMES: { id: string; name: string }[] = (
  JSON.parse(readFileSync(join(REPO, 'packages/design/derivation/vecteurs.json'), 'utf8')) as {
    themes: { id: string; name: string }[]
  }
).themes

const asked = (variable: string) => process.env[variable]?.split(',').filter(Boolean) ?? []
const askedSheets = asked('SITE_SHEETS')
const askedThemes = asked('SITE_THEMES')

/** Sans argument, tout le site se vérifie. */
export const IS_FULL = askedSheets.length === 0 && askedThemes.length === 0

/** Une Fiche se nomme par son fichier (`bouton`), ou avec sa partie quand il y en a deux. */
export const isNamed = (e: WrittenEntry, name: string) =>
  name === e.slug || name === `${e.part}/${e.slug}`

export const SHEETS =
  askedSheets.length === 0
    ? ALL_SHEETS
    : ALL_SHEETS.filter((e) => askedSheets.some((name) => isNamed(e, name)))
export const THEMES =
  askedThemes.length === 0 ? ALL_THEMES : ALL_THEMES.filter((t) => askedThemes.includes(t.id))

/** Les exemples des Fiches du périmètre, chacun une fois, avec les options de son ouverture. */
export const EXAMPLES: { address: string; options: Option[] }[] = [
  ...new Map(
    SHEETS.flatMap(({ part, slug }) => {
      const file = [...doc.fichiers.keys()].find(
        (path) => path.startsWith(`${part}/`) && path.endsWith(`/${slug}.md`),
      )
      return readTags(doc.fichiers.get(file ?? '') ?? '').map(({ component, example }) => {
        const address = frameAddress(part, component, example)
        const { fragments } = readFragments(doc.lire(exampleFile(part, component, 'html')) ?? '')
        const options = fragments.find((f) => f.name === example)?.options ?? []
        return [address, { address, options }] as const
      })
    }),
  ).values(),
]
