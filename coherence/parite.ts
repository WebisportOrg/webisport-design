// L'accord entre les règles vérifiées par le lint et leurs règles ast-grep (ADR 0008, critère du
// ticket #20) : chaque règle `lint` des trois `regles.md` a son fichier
// `packages/design/rules/<identifiant>.yml`, chaque fichier a sa règle `lint`, et chaque document
// d'un fichier porte l'identifiant `<identifiant>/…` et un message qui commence par
// « <identifiant> : », que `webisport-design verifier` montre au Support. Repris de Katalyx
// (`coherence/parite.ts`), des plugins GritQL aux règles ast-grep en YAML.
import type { Doc } from './doc.ts'
import { reglesDe } from './regles.ts'

/** Le dossier des règles ast-grep, dans le paquet : un fichier par règle, un document par langage. */
export const RULES = 'packages/design/rules'
// `html` : le HTML d'un fichier PHP écrit hors de ses balises (`src/guardrails/engine.ts`).
export const LANGAGES_AST_GREP = ['dart', 'php', 'css', 'tsx', 'html']

export function verifierParite(doc: Doc): string[] {
  const regles = new Map(reglesDe(doc).map((r) => [r.identifiant, r]))
  const fichiers = doc
    .lister(RULES)
    .filter((f) => f.endsWith('.yml'))
    .map((f) => ({
      identifiant: f.slice(0, -'.yml'.length),
      source: doc.lire(`${RULES}/${f}`) ?? '',
    }))
  const avecRegle = new Set(fichiers.map((f) => f.identifiant))
  const fautes: string[] = []

  for (const [id, regle] of regles)
    if (regle.verificateurs.includes('lint') && !avecRegle.has(id))
      fautes.push(`${id} : règle lint sans règle ast-grep (${RULES}/${id}.yml)`)

  for (const { identifiant, source } of fichiers) {
    const ici = `${RULES}/${identifiant}.yml`
    const regle = regles.get(identifiant)
    if (!regle) fautes.push(`${ici} : règle ast-grep sans règle dans les regles.md`)
    else if (!regle.verificateurs.includes('lint'))
      fautes.push(
        `${ici} : règle ast-grep d’une règle vérifiée par ${regle.verificateurs.join(', ')}, pas par lint`,
      )
    const documents = source.split(/^---$/m).filter((d) => /^id:/m.test(d))
    if (documents.length === 0) fautes.push(`${ici} : aucun document de règle`)
    for (const d of documents) {
      const id = /^id:\s*(\S+)\s*$/m.exec(d)?.[1] ?? ''
      const langage = /^language:\s*(\S+)\s*$/m.exec(d)?.[1] ?? ''
      const message = /^message:\s*'(.*)'\s*$/m.exec(d)?.[1] ?? ''
      if (!id.startsWith(`${identifiant}/`))
        fautes.push(`${ici} : id « ${id} » au lieu de « ${identifiant}/<langage> »`)
      if (!LANGAGES_AST_GREP.includes(langage))
        fautes.push(`${ici} : langage « ${langage} » hors de ${LANGAGES_AST_GREP.join(', ')}`)
      if (!message.startsWith(`${identifiant} : `))
        fautes.push(`${ici} : le message de ${id} ne commence pas par « ${identifiant} : »`)
    }
  }
  return fautes
}
