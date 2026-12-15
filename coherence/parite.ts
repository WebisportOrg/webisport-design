// L'accord entre les règles vérifiées par le lint et leurs règles ast-grep (ADR 0008, critère du
// ticket #20) : chaque règle `lint` des trois `regles.md` a son fichier
// `packages/design/rules/<identifiant>.yml`, chaque fichier a sa règle `lint`, et chaque document
// d'un fichier porte l'identifiant `<identifiant>/…` et un message qui commence par
// « <identifiant> : », que `webisport-design verifier` montre au Support. Repris de Katalyx
// (`coherence/parite.ts`), des plugins GritQL aux règles ast-grep en YAML.
import type { Doc } from './doc.ts'
import { rulesOf } from './regles.ts'

/** Le dossier des règles ast-grep, dans le paquet : un fichier par règle, un document par langage. */
export const RULES = 'packages/design/rules'
// `html` : le HTML d'un fichier PHP écrit hors de ses balises (`src/guardrails/engine.ts`).
export const AST_GREP_LANGUAGES = ['dart', 'php', 'css', 'tsx', 'html']

export function checkParity(doc: Doc): string[] {
  const rules = new Map(rulesOf(doc).map((r) => [r.identifiant, r]))
  const files = doc
    .lister(RULES)
    .filter((f) => f.endsWith('.yml'))
    .map((f) => ({
      identifiant: f.slice(0, -'.yml'.length),
      source: doc.lire(`${RULES}/${f}`) ?? '',
    }))
  const withRule = new Set(files.map((f) => f.identifiant))
  const faults: string[] = []

  for (const [id, rule] of rules)
    if (rule.verificateurs.includes('lint') && !withRule.has(id))
      faults.push(`${id} : règle lint sans règle ast-grep (${RULES}/${id}.yml)`)

  for (const { identifiant: identifier, source } of files) {
    const here = `${RULES}/${identifier}.yml`
    const rule = rules.get(identifier)
    if (!rule) faults.push(`${here} : règle ast-grep sans règle dans les regles.md`)
    else if (!rule.verificateurs.includes('lint'))
      faults.push(
        `${here} : règle ast-grep d’une règle vérifiée par ${rule.verificateurs.join(', ')}, pas par lint`,
      )
    const documents = source.split(/^---$/m).filter((d) => /^id:/m.test(d))
    if (documents.length === 0) faults.push(`${here} : aucun document de règle`)
    for (const d of documents) {
      const id = /^id:\s*(\S+)\s*$/m.exec(d)?.[1] ?? ''
      const language = /^language:\s*(\S+)\s*$/m.exec(d)?.[1] ?? ''
      const message = /^message:\s*'(.*)'\s*$/m.exec(d)?.[1] ?? ''
      if (!id.startsWith(`${identifier}/`))
        faults.push(`${here} : id « ${id} » au lieu de « ${identifier}/<langage> »`)
      if (!AST_GREP_LANGUAGES.includes(language))
        faults.push(`${here} : langage « ${language} » hors de ${AST_GREP_LANGUAGES.join(', ')}`)
      if (!message.startsWith(`${identifier} : `))
        faults.push(`${here} : le message de ${id} ne commence pas par « ${identifier} : »`)
    }
  }
  return faults
}
