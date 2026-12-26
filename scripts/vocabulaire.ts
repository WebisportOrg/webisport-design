// `pnpm vocabulaire [--source <dossier>]` : tire la liste des termes « _Avoid_ » de
// `webisport-context/GLOSSARY.md`, au commit qu'a en tête le dépôt voisin (`../webisport-context`,
// ou `--source`), et l'écrit dans `vocabulaire/avoid.json` avec sa provenance (récit 60). Ne
// modifie jamais `webisport-context`. Puis `pnpm design:tokens` en écrit la règle
// `context-vocabulary`. À lancer quand GLOSSARY.md change, et à commiter avec la règle.
import { writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import {
  AVOID_LIST,
  avoidJson,
  CONTEXT_CHECKOUT,
  extractAvoid,
  readContext,
} from '../chaine/vocabulaire.ts'

const DEPOT = join(import.meta.dirname, '..')
const { source = CONTEXT_CHECKOUT } = parseArgs({ options: { source: { type: 'string' } } }).values
const dossier = resolve(DEPOT, source)
const contexte = readContext(dossier)
if (!contexte) {
  console.error(`vocabulaire : ${dossier} n’est pas un dépôt Git lisible qui porte GLOSSARY.md`)
  process.exit(1)
}
const liste = extractAvoid(contexte.texte, contexte.commit)
writeFileSync(join(DEPOT, AVOID_LIST), avoidJson(liste))
console.log(
  `vocabulaire : ${AVOID_LIST} écrit depuis GLOSSARY.md@${contexte.commit.slice(0, 7)} (${liste.terms.length} termes, ${liste.terms.filter((t) => t.lint).length} dans la règle) ; lancer pnpm design:tokens`,
)
