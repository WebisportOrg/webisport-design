// Les colonnes de valeurs des Fiches sont générées par la chaîne (récit 13) : tout tableau dont la
// première colonne est « Jeton » vit entre les balises `jetons:debut` et `jetons:fin`, que
// `pnpm design:tokens` réécrit. Le test de dérive (`chaine/derive.test.ts`) vérifie ensuite que les
// valeurs écrites sont celles de la source. La liste des valeurs à arbitrer de `socle/README.md`,
// entre ses balises `arbitrage:debut` et `arbitrage:fin`, est elle aussi écrite par la chaîne. Copié de Katalyx (`coherence/valeurs.ts`, v0.2.1).
import { type Doc, tables } from './doc.ts'

export function checkValues(doc: Doc): string[] {
  return [...doc.fichiers]
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([path, content]) => {
      // Le texte hors balises et hors code, aux mêmes numéros de ligne.
      const erase = (block: string) => block.replace(/[^\n]/g, '')
      const outsideMarkers = content
        .replace(/```[\s\S]*?```/g, erase)
        .replace(/<!--\s*jetons:debut\b[\s\S]*?<!--\s*jetons:fin\s*-->/g, erase)
        .replace(/<!--\s*arbitrage:debut\s*-->[\s\S]*?<!--\s*arbitrage:fin\s*-->/g, erase)
      return tables(outsideMarkers)
        .filter((t) => t.entete[0] === 'Jeton')
        .map(
          (t) =>
            `${path}:${t.ligne} : tableau de jetons hors des balises jetons:debut / jetons:fin : ses valeurs ne seraient pas réécrites par pnpm design:tokens`,
        )
    })
}
