// Les liens du site construit (couture de test n° 3 de la spec #78) : aucun lien interne, ancre
// comprise, ne mène à rien. Lu dans les fichiers, sans navigateur, toujours sur tout le site : une
// Fiche renommée casse les liens des autres.
import { readdirSync, readFileSync } from 'node:fs'
import { join, posix, relative } from 'node:path'
import { fileOf, OUTPUT } from './server.ts'

const pages = readdirSync(OUTPUT, { recursive: true, encoding: 'utf8' }).filter(
  (f) => f.endsWith('.html') && !f.startsWith('_next'),
)
const contents = new Map(pages.map((f) => [join(OUTPUT, f), readFileSync(join(OUTPUT, f), 'utf8')]))
const ids = new Map(
  [...contents].map(([f, html]) => [
    f,
    new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
  ]),
)

const dead = new Set<string>()
let count = 0
for (const [file, html] of contents) {
  const from = relative(OUTPUT, file)
  // Les adresses d'un exemple sont fictives : son cadre ne les suit pas.
  if (from.startsWith('exemples/')) continue
  const folder = `/${posix.dirname(from)}/`
  for (const [, raw = ''] of html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    const href = raw.replace(/&amp;/g, '&')
    if (/^[a-z][a-z+.-]*:/i.test(href)) continue
    count++
    const [path = '', hash = ''] = href.split('#')
    const target = path === '' ? file : fileOf(posix.resolve(folder, path.replace(/\?.*$/, '')))
    if (!target) dead.add(`${from} : ${href} ne mène à aucune page`)
    else if (hash && !ids.get(target)?.has(decodeURIComponent(hash)))
      dead.add(`${from} : ${href}, l’ancre n’existe pas dans ${relative(OUTPUT, target)}`)
  }
}
if (count === 0) dead.add('aucun lien trouvé : le site n’est pas construit')
for (const line of dead) console.error(line)
console.log(`liens : ${count} liens internes sur ${pages.length} pages, ${dead.size} morts`)
process.exit(dead.size === 0 ? 0 : 1)
