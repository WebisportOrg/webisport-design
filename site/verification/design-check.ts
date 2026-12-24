// `design:check` du site (récit 66) : la commande du paquet, comme dans tout Support, puis le HTML des
// exemples. Elle ne lit pas un `.html` ; les règles du texte et du balisage (typographie, vocabulaire,
// alternative, nom d'un Bouton d'icône…) sont écrites pour TSX. Chaque fichier d'exemples est donc jugé
// dans une copie TSX, aux mêmes lignes.
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { scan } from '../../packages/design/src/guardrails/engine.ts'
import { activeRules, readLevels } from '../../packages/design/src/guardrails/rules.ts'
import { verify } from '../../packages/design/src/guardrails/verify.ts'

const SITE = join(import.meta.dirname, '..')
const EXAMPLES = join(SITE, 'examples')

const blank = (text: string) => text.replace(/[^\n]/g, ' ')

/** Le HTML d'un fichier en TSX : un fragment, sans commentaire, ses balises vides fermées. */
const asTsx = (html: string) =>
  `export default <>${html
    .replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/\{\{[^}]*\}\}/g, blank)
    // La couleur saisie dans un Champ est une donnée, jamais un rôle.
    .replace(/value="#[0-9a-f]{6}"/g, blank)
    .replace(/<(input|img|br|hr|col)\b([^>]*?)\s*\/?>/g, '<$1$2 />')}</>\n`

const copy = mkdtempSync(join(tmpdir(), 'exemples-'))
let ok = verify(SITE, process.argv.slice(2))
try {
  const files = readdirSync(EXAMPLES, { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('.html'))
    .map((f) => {
      const file = f.replace(/\.html$/, '.tsx')
      mkdirSync(dirname(join(copy, file)), { recursive: true })
      writeFileSync(join(copy, file), asTsx(readFileSync(join(EXAMPLES, f), 'utf8')))
      return file
    })
  const { diagnostics, others } = scan(
    copy,
    files,
    activeRules('outils', 'webisport', readLevels()),
  )
  for (const { file, line, message } of diagnostics)
    console.log(`site/examples/${file.replace(/\.tsx$/, '.html')}:${line}  ${message}`)
  for (const other of others) console.log(other)
  ok = diagnostics.length === 0 && others.length === 0 && ok
  console.log(`exemples : ${files.length} fichiers HTML, ${diagnostics.length} infractions`)
} finally {
  rmSync(copy, { recursive: true, force: true })
}
process.exit(ok ? 0 : 1)
