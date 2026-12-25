// `design:check` du site (récit 66) : la commande du paquet, comme dans tout Support, puis le HTML des
// exemples. Elle ne lit pas un `.html` ; les règles du texte et du balisage (typographie, vocabulaire,
// alternative, nom d'un Bouton d'icône…) sont écrites pour TSX. Chaque fichier d'exemples est donc jugé
// dans une copie TSX, aux mêmes lignes ; les textes de « Bien démarrer » aussi, tels que le site les
// compose et sans leur code, qui ne se rédige pas.
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { checkAssistant, withoutAssistant } from '../../packages/design/src/guardrails/assistant.ts'
import { scan } from '../../packages/design/src/guardrails/engine.ts'
import { activeRules, readLevels } from '../../packages/design/src/guardrails/rules.ts'
import { readConfiguration } from '../../packages/design/src/guardrails/support.ts'
import { verify } from '../../packages/design/src/guardrails/verify.ts'
import { typeset } from '../lib/typeset.ts'

const SITE = join(import.meta.dirname, '..')

const blank = (text: string) => text.replace(/[^\n]/g, ' ')

/** Le HTML d'un fichier en TSX : un fragment, sans commentaire, ses balises vides fermées. */
const asTsx = (html: string) =>
  `export default <>${html
    .replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/\{\{[^}]*\}\}/g, blank)
    // La couleur saisie dans un Champ est une donnée, jamais un rôle.
    .replace(/value="#[0-9a-f]{6}"/g, blank)
    .replace(/<(input|img|br|hr|col)\b([^>]*?)\s*\/?>/g, '<$1$2 />')}</>\n`

/** Un texte en TSX : sa prose composée, sans les clés de son en-tête, ni code, ni adresse. */
const proseAsTsx = (md: string) =>
  `export default <>${typeset(
    md
      .replace(/^---$|^\w+: /gm, blank)
      .replace(/```[\s\S]*?```|`[^`]*`|\]\([^)]*\)/g, blank)
      .replace(/[{}<>]/g, blank),
  )}</>\n`

const copy = mkdtempSync(join(tmpdir(), 'exemples-'))
let ok = verify(SITE, process.argv.slice(2))
try {
  /** Copie en TSX les fichiers d'un dossier du site ; `<fichier>.tsx` garde son nom entier. */
  const copied = (folder: string, extension: string, convert: (text: string) => string) =>
    readdirSync(join(SITE, folder), { recursive: true, encoding: 'utf8' })
      .filter((f) => f.endsWith(extension))
      .map((f) => {
        const file = `${join(folder, f)}.tsx`
        mkdirSync(dirname(join(copy, file)), { recursive: true })
        writeFileSync(join(copy, file), convert(readFileSync(join(SITE, folder, f), 'utf8')))
        return file
      })
  const files = [...copied('examples', '.html', asTsx), ...copied('content', '.md', proseAsTsx)]
  const found = scan(copy, files, activeRules('outils', 'webisport', readLevels()))
  // Le tutoiement de l'Assistant, repéré dans le HTML d'origine : la copie n'a plus de commentaire.
  const configuration = readConfiguration(SITE)
  const declared = typeof configuration === 'string' ? [] : configuration.assistant
  const sources = new Map(
    files.map((f) => [f, readFileSync(join(SITE, f.replace(/\.tsx$/, '')), 'utf8')]),
  )
  const assistant = checkAssistant(
    sources,
    declared.map((f) => `${f}.tsx`),
  )
  const diagnostics = withoutAssistant(found.diagnostics, assistant)
  const others = [...found.others, ...assistant.refused]
  for (const { file, line, message } of diagnostics)
    console.log(`site/${file.replace(/\.tsx$/, '')}:${line}  ${message}`)
  for (const other of others) console.log(other)
  ok = diagnostics.length === 0 && others.length === 0 && ok
  console.log(`${files.length} fichiers d’exemples et de textes, ${diagnostics.length} infractions`)
} finally {
  rmSync(copy, { recursive: true, force: true })
}
process.exit(ok ? 0 : 1)
