// `pnpm design:tokens` : régénère depuis la source DTCG de `tokens/` les feuilles du paquet npm, les
// constantes Dart, la table des E-mails, les colonnes de valeurs des Fiches et la copie de la doc
// dans le skill `design-system`. Rien n'est écrit tant qu'un contrôle échoue (ADR 0006). À relancer
// après toute modification de la source ou d'une Fiche, avant de commiter : le test de dérive
// refuse sinon. Repris de Katalyx (`chaine/design-tokens.ts`).
import { join } from 'node:path'
import { designTokens } from './usine.ts'

const { fautes: faults, ecrits: writtenFiles } = await designTokens(join(import.meta.dirname, '..'))
if (faults.length > 0) {
  console.error(`design:tokens : source refusée, rien n'est écrit\n  ${faults.join('\n  ')}`)
  process.exit(1)
}
for (const path of writtenFiles) console.log(`design:tokens : ${path}`)
if (writtenFiles.length === 0) console.log('design:tokens : tout est à jour')
