// Repris de Katalyx (`coherence/essai.ts`, v0.2.1).
// Fabrique de docs en mémoire pour les tests de cohérence : chaque clé est un chemin relatif à
// `docs/design-system/`, chaque valeur le contenu du fichier. `outsideDoc` donne les fichiers du dépôt
// hors de la doc (skill, paquet, plugins), par chemin depuis la racine.
import type { Doc } from './doc.ts'

export function docOf(files: Record<string, string>, outsideDoc: Record<string, string> = {}): Doc {
  return {
    fichiers: new Map(Object.entries(files)),
    lire: (path) => outsideDoc[path],
    // Comme `readdirSync` : les fichiers du dossier et ses sous-dossiers, une fois chacun.
    lister: (folder) =>
      [
        ...new Set(
          Object.keys(outsideDoc)
            .filter((c) => c.startsWith(`${folder}/`))
            .map((c) => c.slice(folder.length + 1).split('/')[0] ?? ''),
        ),
      ].sort(),
  }
}

const HEADER = '| Identifiant | Niveau | Vérificateur | Énoncé | Source |\n|---|---|---|---|---|'

/** Un `regles.md` : des sections `## Titre`, chacune un tableau de lignes `[id, niveau, vérificateur]`. */
export function rulesMd(sections: Record<string, [string, string, string][]>): string {
  return Object.entries(sections)
    .map(
      ([title, lines]) =>
        `## ${title}\n\n${HEADER}\n${lines.map(([id, n, v]) => `| \`${id}\` | ${n} | ${v} | Énoncé. | ADR 0001 |`).join('\n')}\n`,
    )
    .join('\n')
}

/** Une Fiche minimale : en-tête, puis les rubriques dans l'ordre, chacune avec `body` pour contenu. */
export function sheetOf(
  header: string,
  sheetSections: string[],
  body: Partial<Record<string, string>> = {},
): string {
  const text = sheetSections.map((r) => `## ${r}\n\n${body[r] ?? 'Texte.'}\n`)
  return `---\n${header.trim()}\n---\n\n# Fiche\n\n${text.join('\n')}`
}
