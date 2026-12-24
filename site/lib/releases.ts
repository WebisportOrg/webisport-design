// Les Nouveautés du site (récit 15) : les Releases du dépôt, lues au build dans l'API de GitHub. Le
// site ne montre que la dernière version : il garde les Releases publiées jusqu'à la sienne, pour
// qu'un même tag donne la même page. Repris de Katalyx (`site/lib/nouveautes.ts`).
//
// Les Releases `0.x` sont marquées préversion sur GitHub et comptent quand même ; un tag à suffixe
// (`-rc.N`) ne compte pas. Les notes sont écrites à la main ou générées par GitHub, en anglais
// (« What's Changed », « by @… in … ») : le site n'en garde que le titre des changements et leur lien.
//
// Hors ligne ou limitée par GitHub, la lecture se replie (`available: false`) et la page renvoie aux
// Releases. Au déploiement, `required` fait échouer le build plutôt que de publier sans Nouveautés.
import { Marked } from 'marked'
import { REPOSITORY, typeset } from './sheet.ts'

export interface Release {
  version: string
  /** La date de publication, `AAAA-MM-JJ`. */
  date: string
  address: string
  /** Les notes, en HTML ; vides quand la Release ne donne que la comparaison. */
  html: string
  /** Les changements par rapport à la version précédente, sur GitHub. */
  comparison?: string
}

export interface Releases {
  available: boolean
  releases: Release[]
}

/** Les champs d'une Release que le site lit, tels que l'API de GitHub les rend. */
interface ApiRelease {
  tag_name: string
  draft: boolean
  published_at: string | null
  html_url: string
  body: string | null
}

const API = 'https://api.github.com/repos/WebisportOrg/webisport-design/releases?per_page=100'
export const RELEASES_ADDRESS = `${REPOSITORY}/releases`

type Numbers = [number, number, number]

/** `0.12.1` en nombres ; `undefined` pour un tag à suffixe ou d'une autre forme. */
function numbersOf(version: string): Numbers | undefined {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(version)
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : undefined
}

const compare = (a: Numbers, b: Numbers) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]

/** Une puce des notes générées : `* ✨ Titre by @auteur in https://…/pull/N`. */
const GENERATED = /^\*\s+(.+?)\s+by\s+@\S+\s+in\s+(https:\/\/\S+)\s*$/
/** Un émoji en tête de titre (le gitmoji du commit) : aucun émoji dans un texte (`emoji-in-text`). */
const EMOJI = /^[\p{Extended_Pictographic}\u{FE0F}\u{200D}\s]+/u
/** La liste des nouveaux contributeurs, que GitHub ajoute en anglais : elle ne dit rien de la version. */
const NEW_CONTRIBUTORS = /^## New Contributors\s*\n(?:\s*\n|\*.*(?:\n|$))*/m
const COMPARISON = /^\*\*Full Changelog\*\*:\s*(https:\/\/\S+)\s*$/

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const md = new Marked({
  gfm: true,
  renderer: {
    // Les titres des notes passent sous celui de leur version, et le HTML brut reste du texte.
    heading({ tokens, depth }) {
      const level = Math.min(depth + 1, 6)
      return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`
    },
    html: ({ text }) => escapeHtml(text),
  },
})

function readNotes(body: string): Pick<Release, 'html' | 'comparison'> {
  let comparison: string | undefined
  const kept = body
    .replace(NEW_CONTRIBUTORS, '')
    .split(/\r?\n/)
    .flatMap((line) => {
      const full = COMPARISON.exec(line.trim())
      if (full) comparison = full[1]
      if (full || /^## What's Changed\s*$/.test(line)) return []
      const change = GENERATED.exec(line.trim())
      return [change ? `* [${(change[1] ?? '').replace(EMOJI, '')}](${change[2]})` : line]
    })
  const html = typeset(md.parse(kept.join('\n')) as string).trim()
  return comparison ? { html, comparison } : { html }
}

interface Options {
  version: string
  token?: string | undefined
  required?: boolean
}

/** Les Nouveautés de `version`, la plus récente d'abord, ou le repli. */
export async function loadReleases({
  version,
  token,
  required = false,
}: Options): Promise<Releases> {
  const fallback = (reason: string): Releases => {
    if (required) throw new Error(`Les Nouveautés n’ont pas pu être lues : ${reason}`)
    return { available: false, releases: [] }
  }
  let raw: ApiRelease[]
  try {
    const response = await fetch(API, {
      headers: {
        accept: 'application/vnd.github+json',
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) return fallback(`GitHub répond ${response.status}`)
    raw = (await response.json()) as ApiRelease[]
  } catch (error) {
    return fallback(error instanceof Error ? error.message : String(error))
  }
  const ceiling = numbersOf(version)
  const releases = raw
    .flatMap((r) => {
      const n = numbersOf(r.tag_name)
      if (r.draft || !n || !r.published_at || !ceiling || compare(n, ceiling) > 0) return []
      return [{ n, r, date: r.published_at.slice(0, 10) }]
    })
    .sort((a, b) => compare(b.n, a.n))
    .map(({ n, r, date }) => ({
      version: n.join('.'),
      date,
      address: r.html_url,
      ...readNotes(r.body ?? ''),
    }))
  if (required && releases[0]?.version !== version)
    return fallback(`aucune Release publiée pour la version ${version}`)
  return { available: true, releases }
}
