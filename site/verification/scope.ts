// Le périmètre d'une vérification du site : toutes les Fiches et tous les Thèmes, ou ceux que nomment
// les arguments de `pnpm site:verifier` (`scripts/site-verifier.ts`), passés par l'environnement.
//
// Les Fiches limitent les pages ouvertes au navigateur et les exemples ; les Thèmes, ceux sous lesquels
// chaque exemple et l'outil à deux couleurs se vérifient. Une page écrite à la main a aussi son nom.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readDoc } from '../../coherence/doc.ts'
import { exampleFile, type Fragment, readFragments, readTags } from '../../coherence/exemples.ts'
import type { ResolvedTheme } from '../../packages/design/src/theme/index.ts'
import { frameAddress } from '../lib/examples.ts'
import { type Entry, inventory, type Part } from '../lib/sheet.ts'
import { readTasks } from '../lib/tasks.ts'

const REPO = join(import.meta.dirname, '../..')

export type WrittenEntry = Entry & { address: string }

const doc = readDoc(REPO)
export const ALL_ENTRIES = inventory(doc)
export const ALL_SHEETS = ALL_ENTRIES.filter((e): e is WrittenEntry => e.address !== undefined)

/** Un Thème de référence des vecteurs : ses deux couleurs, et le Thème résolu attendu. */
export interface Vector {
  id: string
  name: string
  input: { color1: string; color2: string }
  theme: ResolvedTheme
}

/** L'identité Webisport puis les Thèmes de référence, tels que les vecteurs du paquet les donnent. */
export const ALL_THEMES = (
  JSON.parse(readFileSync(join(REPO, 'packages/design/derivation/vecteurs.json'), 'utf8')) as {
    themes: Vector[]
  }
).themes

/** Les pages écrites à la main, par le nom que `pnpm site:verifier` leur donne. */
export const HANDWRITTEN = {
  principes: ['/principes/'],
  'themes-de-club': ['/themes-de-club/'],
  'bien-demarrer': ['/bien-demarrer/', ...readTasks(REPO).map((t) => t.address)],
  contribuer: ['/contribuer/'],
}
export type HandwrittenPage = keyof typeof HANDWRITTEN
export const isHandwritten = (name: string): name is HandwrittenPage => name in HANDWRITTEN

const asked = (variable: string) => process.env[variable]?.split(',').filter(Boolean) ?? []
const askedNames = asked('SITE_SHEETS')
const askedSheets = askedNames.filter((name) => !isHandwritten(name))
const askedThemes = asked('SITE_THEMES')

/** Sans argument, tout le site se vérifie. */
export const IS_FULL = askedNames.length === 0 && askedThemes.length === 0
/** Vrai si la vérification porte sur cette page écrite à la main. */
export const asksPage = (name: HandwrittenPage) =>
  askedNames.length === 0 || askedNames.includes(name)

/** Une Fiche se nomme par son fichier (`bouton`), ou avec sa partie quand il y en a deux. */
export const isNamed = (e: WrittenEntry, name: string) =>
  name === e.slug || name === `${e.part}/${e.slug}`

export const SHEETS =
  askedNames.length === 0
    ? ALL_SHEETS
    : ALL_SHEETS.filter((e) => askedSheets.some((name) => isNamed(e, name)))
export const THEMES =
  askedThemes.length === 0 ? ALL_THEMES : ALL_THEMES.filter((t) => askedThemes.includes(t.id))

/** Les exemples des Fiches du périmètre, chacun une fois, avec son ouverture et son fichier. */
export const EXAMPLES: (Fragment & { address: string; part: Part; component: string })[] = [
  ...new Map(
    SHEETS.flatMap(({ part, slug }) => {
      const file = [...doc.fichiers.keys()].find(
        (path) => path.startsWith(`${part}/`) && path.endsWith(`/${slug}.md`),
      )
      return readTags(doc.fichiers.get(file ?? '') ?? '').map(({ component, example }) => {
        const address = frameAddress(part, component, example)
        const { fragments } = readFragments(doc.lire(exampleFile(part, component, 'html')) ?? '')
        const fragment = fragments.find((f) => f.name === example)
        if (!fragment) throw new Error(`${address} : cet exemple n’existe pas`)
        return [address, { ...fragment, address, part, component }] as const
      })
    }),
  ).values(),
]

/** La feuille propre d'une Fiche, sans celles qu'elle réemploie. */
export const sheetOf = (part: Part, component: string) =>
  doc.lire(exampleFile(part, component, 'css')) ?? ''
