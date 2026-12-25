// Le Cliquet (ADR 0008, récit 61) : les diagnostics des règles sont comptés par paire (fichier,
// règle) et comparés à la clé `ratchet` de `webisport-design.json`. Un compte qui monte ou une
// paire nouvelle échoue, Floor compris ; un compte qui baisse réécrit le Cliquet à la baisse. Seule
// l'option `absorb`, employée par la PR qui active une règle ou monte le paquet, y fait entrer
// l'existant. Ces entrées sont une dette, pas des Levées. Repris de Katalyx (`garde-fous/cliquet.ts`).

/** Un diagnostic d'une règle ast-grep, rapporté à l'identifiant de sa règle. */
export interface Diagnostic {
  /** Chemin POSIX depuis la racine du Support. */
  file: string
  rule: string
  line: number
  message: string
  /** Le texte en cause, qui peut courir sur plusieurs lignes. */
  text: string
}

/** Par fichier, par règle, le nombre d'infractions héritées tolérées. */
export type Ratchet = Record<string, Record<string, number>>

export interface Excess {
  file: string
  rule: string
  count: number
  allowed: number
  diagnostics: Diagnostic[]
}

export interface Verdict {
  failures: Excess[]
  /** Le Cliquet à écrire : jamais plus haut que celui reçu, sauf règle absorbée. */
  ratchet: Ratchet
  /** Les comptes qui ont baissé, « fichier règle avant → après ». */
  decreases: string[]
}

export interface RatchetOptions {
  /** Ne juger que ces fichiers : le Cliquet des autres reste tel quel. */
  files?: string[]
  /** Faire entrer l'existant de ces règles dans le Cliquet. */
  absorb?: string[]
}

const byOrder = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)

/** Trie fichiers et règles, et retire les paires à zéro : le fichier écrit reste stable. */
export function sortRatchet(ratchet: Ratchet): Ratchet {
  const sorted: Ratchet = {}
  for (const file of Object.keys(ratchet).sort(byOrder)) {
    const rules = ratchet[file] ?? {}
    const kept = Object.keys(rules)
      .sort(byOrder)
      .filter((rule) => (rules[rule] ?? 0) > 0)
    if (kept.length > 0) sorted[file] = Object.fromEntries(kept.map((r) => [r, rules[r] ?? 0]))
  }
  return sorted
}

export function applyRatchet(
  diagnostics: Diagnostic[],
  ratchet: Ratchet,
  options: RatchetOptions = {},
): Verdict {
  const judged = options.files ? new Set(options.files) : undefined
  const absorbed = new Set(options.absorb ?? [])

  const byPair = new Map<string, Diagnostic[]>()
  for (const d of diagnostics) {
    const key = `${d.file}\0${d.rule}`
    byPair.set(key, [...(byPair.get(key) ?? []), d])
  }

  const failures: Excess[] = []
  const decreases: string[] = []
  const next: Ratchet = {}
  const set = (file: string, rule: string, count: number) => {
    next[file] = { ...next[file], [rule]: count }
  }

  // Les paires des fichiers non jugés restent ; celles des fichiers jugés ne survivent que par
  // leurs diagnostics.
  for (const [file, rules] of Object.entries(ratchet))
    for (const [rule, allowed] of Object.entries(rules)) {
      if (judged && !judged.has(file)) set(file, rule, allowed)
      else if (!byPair.has(`${file}\0${rule}`) && allowed > 0)
        decreases.push(`${file} ${rule} ${allowed} → 0`)
    }

  for (const list of byPair.values()) {
    const { file, rule } = list[0] as Diagnostic
    const count = list.length
    const allowed = ratchet[file]?.[rule] ?? 0
    if (absorbed.has(rule)) set(file, rule, count)
    else if (count > allowed) {
      failures.push({ file, rule, count, allowed, diagnostics: list })
      if (allowed > 0) set(file, rule, allowed)
    } else {
      if (count < allowed) decreases.push(`${file} ${rule} ${allowed} → ${count}`)
      set(file, rule, count)
    }
  }

  failures.sort((a, b) => byOrder(a.file, b.file) || byOrder(a.rule, b.rule))
  return { failures, ratchet: sortRatchet(next), decreases: decreases.sort(byOrder) }
}

/**
 * Les entrées qui montent par rapport à la base de la branche pour une règle déjà active à la base :
 * une entrée écrite à la main pour faire passer du code. Seule une règle que la branche active (une
 * montée du paquet) peut faire entrer son existant. La comparaison se fait par paire (fichier,
 * règle) ; seul un fichier renommé (`renames` : nouveau chemin → chemin à la base) emporte ses
 * entrées.
 */
export function addedEntries(
  base: Ratchet,
  current: Ratchet,
  activeAtBase: string[],
  renames: ReadonlyMap<string, string> = new Map(),
): string[] {
  const active = new Set(activeAtBase)
  const refused: string[] = []
  for (const [file, rules] of Object.entries(sortRatchet(current)))
    for (const [rule, count] of Object.entries(rules)) {
      const old = renames.get(file)
      const before = base[file]?.[rule] ?? (old ? base[old]?.[rule] : undefined) ?? 0
      if (active.has(rule) && count > before)
        refused.push(`${file} ${rule} : ${count} au Cliquet pour ${before} à la base`)
    }
  return refused
}
