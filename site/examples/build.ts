// La construction des cadres des exemples (spec #78), avant `next build` : une page statique par
// exemple dans `site/public/exemples/`, que Next recopie telle quelle dans l'export. Une page à part
// isole l'exemple du CSS du site, et lui donne une vraie largeur de téléphone. Elle porte son HTML
// déjà rendu : il se voit sans JavaScript.
//
//   /exemples/<partie>/<composant>/<exemple>/   la page d'un exemple, `?theme=<id>` pour l'ouvrir seul
//   /exemples/<partie>/<composant>.css, .js     sa feuille avec celles qu'elle importe, et son script
//   /exemples/base.css                          les jetons, chaque Thème, les icônes et la base
//
// Une seule page vaut pour tous les Thèmes : ils sont dans la feuille de base, et `frame.js` en change
// sur place. Rien n'est à inscrire ici : un exemple se découvre par ses fichiers.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  watch,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { type Fragment, ICON_FOLDERS, readSheetImports } from '../../coherence/exemples.ts'
import { codeFor, frameAddress, readExamples, showsIdentity } from '../lib/examples.ts'
import { PARTS, type Part } from '../lib/sheet.ts'
import { THEME_KEY, WEBISPORT } from '../lib/theme.ts'

const HERE = import.meta.dirname
const REPO = join(HERE, '../..')
const OUTPUT = join(HERE, '../public/exemples')
const PACKAGE = join(REPO, 'packages/design')

const readRepo = (path: string) => {
  const file = join(REPO, path)
  return existsSync(file) ? readFileSync(file, 'utf8') : undefined
}
const here = (file: string) => readFileSync(join(HERE, file), 'utf8')
const write = (path: string, content: string) => {
  const file = join(OUTPUT, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}
const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// --- Les Thèmes -----------------------------------------------------------------------------------

interface Vector {
  id: string
  input: { color1: string; color2: string }
  theme: Record<string, unknown>
}

const { themes } = JSON.parse(readFileSync(join(PACKAGE, 'derivation/vecteurs.json'), 'utf8')) as {
  themes: Vector[]
}
const jetons = readFileSync(join(PACKAGE, 'outils.css'), 'utf8')

/** `themeSeries2` : `--ws-theme-series-2`. */
const variableOf = (role: string) =>
  `--ws-${role.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase()}`

/** Les rôles d'un Thème résolu, tels que les vecteurs les donnent : ceux que la feuille connaît. */
const themeCss = ({ id, theme }: Vector) =>
  `[data-theme="${id}"] {\n${Object.entries(theme)
    .filter(([role]) => jetons.includes(`${variableOf(role)}:`))
    .map(([role, value]) => `  ${variableOf(role)}: ${value};\n`)
    .join('')}}\n`

// --- Les feuilles ---------------------------------------------------------------------------------

/**
 * Un cas dont la légende dit « Survol », « Appui » ou « Focus » montre cet état sans pointeur ni
 * clavier : la feuille servie applique aussi sa règle dans ce cas. Le CSS montré garde la sienne.
 */
const STATES = [
  ['hover', /:hover\b/g, /survol/i],
  ['active', /:active\b/g, /appui/i],
  ['focus', /:focus-visible\b/g, /focus/i],
] as const

const withForcedStates = (css: string) =>
  STATES.reduce(
    (text, [state, pseudo]) => text.replace(pseudo, (p) => `:is(${p}, [data-state~="${state}"] *)`),
    css,
  )

const sheetCss = (chain: string[]) =>
  withForcedStates(chain.map((path) => readSheetImports(path, readRepo(path) ?? '').css).join('\n'))

// --- La page d'un exemple -------------------------------------------------------------------------

/** Un commentaire en début de ligne ouvre un cas : il en devient la légende. */
const CASE = /^<!-- ([\s\S]+?) -->\n/gm

function withCases(code: string): string {
  const cases = [...code.matchAll(CASE)]
  if (cases.length === 0) return code
  const before = code.slice(0, cases[0]?.index)
  return (
    before +
    cases
      .map((m, i) => {
        const [comment, caption = ''] = m
        const states = STATES.flatMap(([state, , word]) => (word.test(caption) ? [state] : []))
        const body = code.slice(m.index + comment.length, cases[i + 1]?.index)
        return `<figure class="example-case"${states.length > 0 ? ` data-state="${states.join(' ')}"` : ''}>
<figcaption>${caption}</figcaption>
<div class="example-case__body">
${body.trimEnd()}
</div>
</figure>`
      })
      .join('\n')
  )
}

/** Les images d'un exemple sont celles de `site/examples/images/`. */
const rendered = (code: string) =>
  withCases(code).replace(/(\ssrc=")images\//g, '$1/exemples/images/')

/** Le même exemple à l'identité d'un Club, que `frame.js` met à sa place sous un Thème de Club. */
const clubCopy = (code: string) =>
  // ast-grep-ignore: context-vocabulary — l’élément HTML `template`, pas un mot de l’interface.
  `\n    <template id="example-club">${rendered(codeFor(code, 'club'))}</template>`

const THEME_SCRIPT = `try{document.documentElement.dataset.theme=new URLSearchParams(location.search).get('theme')||localStorage.getItem('${THEME_KEY}')||'${WEBISPORT}'}catch{}`

function framePage(part: Part, component: string, fragment: Fragment, scripts: string[]): string {
  const { name, title, options, height, code } = fragment
  const pick = (...among: string[]) => options.find((o) => among.includes(o))
  const attributes = {
    class: options.includes('bord') ? 'example example--flush' : 'example',
    'data-layout': pick('ligne', 'grille'),
    'data-ground': pick('chrome', 'fond'),
    'data-height': height,
    // Son fond couvre toute la place réservée à ce qui s'y ouvre.
    style: height && `min-height: ${height}px`,
  }
  const club = showsIdentity(code) ? clubCopy(code) : ''
  return `<!doctype html>
<html lang="fr" data-theme="${WEBISPORT}" data-example="${component}:${name}"${options.includes('app') ? ' data-platform="app"' : ''}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>${escape(title)}, exemple – Design system Webisport</title>
    <link rel="stylesheet" href="/exemples/base.css" />
    <link rel="stylesheet" href="/exemples/${part}/${component}.css" />
    <script>${THEME_SCRIPT}</script>
  </head>
  <body>
    <div${Object.entries(attributes)
      .map(([key, value]) => (value === undefined ? '' : ` ${key}="${value}"`))
      .join('')}>
${rendered(codeFor(code, 'webisport'))}
    </div>${club}
    <script type="module">
      import { start } from '/exemples/frame.js'
${scripts.map((path, i) => `      import behaviour${i} from '${path}'\n`).join('')}      start([${scripts.map((_, i) => `behaviour${i}`).join(', ')}])
    </script>
  </body>
</html>
`
}

// --- La construction ------------------------------------------------------------------------------

function build(): number {
  rmSync(OUTPUT, { recursive: true, force: true })
  const icons = ICON_FOLDERS.flatMap((folder) =>
    readdirSync(join(REPO, folder))
      .filter((f) => f.endsWith('.svg'))
      .map((f) => join(REPO, folder, f)),
  )
  mkdirSync(join(OUTPUT, 'icones'), { recursive: true })
  for (const icon of icons) cpSync(icon, join(OUTPUT, 'icones', basename(icon)))
  cpSync(join(PACKAGE, 'polices'), join(OUTPUT, 'polices'), { recursive: true })
  write(
    'base.css',
    [
      jetons,
      ...themes.map(themeCss),
      ...icons.map((f) => {
        const name = basename(f, '.svg')
        return `.ws-icon--${name} { mask-image: url("/exemples/icones/${name}.svg"); }`
      }),
      withForcedStates(here('base.css')),
      here('frame.css'),
    ].join('\n'),
  )
  write('frame.js', here('frame.js'))

  cpSync(join(HERE, 'images'), join(OUTPUT, 'images'), { recursive: true })
  cpSync(join(PACKAGE, 'identite/embleme.svg'), join(OUTPUT, 'images/embleme.svg'))
  rmSync(join(OUTPUT, 'images/ecusson.svg'))
  for (const { id, input } of themes)
    write(
      `images/ecusson-${id}.svg`,
      here('images/ecusson.svg')
        .replaceAll('{{couleur-1}}', input.color1)
        .replaceAll('{{couleur-2}}', input.color2),
    )

  let count = 0
  for (const part of PARTS) {
    const folder = join(HERE, part)
    if (!existsSync(folder)) continue
    for (const file of readdirSync(folder)) {
      if (file.endsWith('.js')) write(`${part}/${file}`, here(`${part}/${file}`))
      if (!file.endsWith('.html')) continue
      const component = basename(file, '.html')
      const { fragments, chain } = readExamples(part, component, readRepo)
      write(`${part}/${component}.css`, sheetCss(chain))
      const scripts = chain
        .map((path) => path.replace(/\.css$/, '.js'))
        .filter((path) => existsSync(join(REPO, path)))
        .map((path) => path.replace(/^site\/examples/, '/exemples'))
      for (const fragment of fragments) {
        const address = frameAddress(part, component, fragment.name).replace('/exemples/', '')
        write(`${address}index.html`, framePage(part, component, fragment, scripts))
        count++
      }
    }
  }
  return count
}

console.log(`exemples : ${build()} cadres`)
// `pnpm site` : chaque exemple enregistré se reconstruit ; recharger la page le montre.
if (process.argv.includes('--watch')) {
  let waiting: NodeJS.Timeout | undefined
  watch(HERE, { recursive: true }, () => {
    clearTimeout(waiting)
    waiting = setTimeout(() => {
      try {
        console.log(`exemples : ${build()} cadres`)
      } catch (e) {
        console.error((e as Error).message)
      }
    }, 100)
  })
}
