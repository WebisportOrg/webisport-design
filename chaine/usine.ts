// L'usine des jetons (ADR 0006, 0007) : lire la source DTCG de `tokens/`, la contrôler, puis
// produire en mémoire tout ce qui en découle. `produce` ne touche pas au disque ; `designTokens`
// (la commande `pnpm design:tokens`) n'écrit que si aucun contrôle n'échoue (récit 9). Le test de
// dérive compare `produce` aux fichiers versionnés (récit 16). Copié de Katalyx
// (`chaine/usine.ts`, v0.2.1) puis adapté.
//
// Ce que l'usine produit, en chemins relatifs à la racine du dépôt :
// - `packages/design/outils.css`, `publication.css` et `tailwind.css` ;
// - `packages/design/email/valeurs.json`, la table des valeurs des E-mails ;
// - `packages/webisport_design/lib/src/tokens.g.dart`, `museum_decor.g.dart` et `glyphs.g.dart` ;
// - `packages/design/LICENSE` et `TRADEMARKS.md`, copiés de la racine ;
// - les Thèmes de référence (`chaine/clubs.ts`) : `tokens/club-<id>.tokens.json`, calculés par la
//   règle de dérivation, `packages/design/src/theme/socle.g.ts` et
//   `packages/design/derivation/vecteurs.json` ;
// - les Fiches de `docs/design-system/`, colonnes de valeurs réécrites entre leurs balises, et la
//   liste des valeurs à arbitrer de `socle/README.md` ;
// - `skills/design-system/doc/`, copie de `docs/design-system/` ;
// - ce que lisent les garde-fous du paquet (`chaine/garde-fous.ts`) : `packages/design/rules/`
//   `levels.json`, `empty-words.yml`, `context-vocabulary.yml` et `gradient-or-glow.yml` ;
// - `packages/design/identite/` et `icones/`, les tracés de `assets/identite/` et `assets/icones/`
//   et les déclinaisons du logo (`chaine/identite.ts`) ; `packages/webisport_design/icones/`, les
//   mêmes glyphes métier pour les apps.
// Les polices ne sont pas produites ici : le script `polices` les écrit, avec un manifeste
// d'empreintes que l'usine lit pour écrire les `@font-face`.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { readDoc } from '../coherence/doc.ts'
import { ARBITRATION_SHEET, rewriteArbitration } from './arbitrage.ts'
import {
  checkContexts,
  clubFile,
  clubTokens,
  deriveReferences,
  foundationTs,
  type ReferenceTheme,
  readReferences,
  resolverWithoutClub,
  ruleFoundation,
  vectors,
} from './clubs.ts'
import { checkContrasts, checkSource } from './controles.ts'
import { decorDart, glyphsDart, tokensDart } from './dart.ts'
import { emailValues } from './email.ts'
import { MARKER, rewriteSheet } from './fondations.ts'
import {
  CONTEXT_VOCABULARY_RULE,
  contextVocabularyRule,
  EMPTY_WORDS_RULE,
  emptyWordsRule,
  GRADIENT_OR_GLOW_RULE,
  LEVELS,
  levelsJson,
} from './garde-fous.ts'
import { ICONS, IDENTITY, identity } from './identite.ts'
import { RESOLVER, readSource } from './lire.ts'
import { gradientOrGlowRule } from './ombres.ts'
import { type DeliveredFont, rangeCss, tailwindCss } from './sorties.ts'
import { AVOID_LIST, type AvoidList } from './vocabulaire.ts'

export const PACKAGE = 'packages/design'
export const DART_PACKAGE = 'packages/webisport_design'
export const DOC = 'docs/design-system'
export const DOC_COPY = 'skills/design-system/doc'
export const EMAIL_VALUES = `${PACKAGE}/email/valeurs.json`
export const FONT_MANIFEST = `${PACKAGE}/polices/manifeste.json`
export const RULE_FOUNDATION = `${PACKAGE}/src/theme/socle.g.ts`
export const VECTORS = `${PACKAGE}/derivation/vecteurs.json`

/**
 * Les dossiers dont l'usine possède tout le contenu : un fichier qu'elle ne produit plus y est
 * retiré, et le test de dérive y refuse un fichier en trop.
 */
export const OUTPUT_FOLDERS = [
  DOC_COPY,
  `${PACKAGE}/${IDENTITY}`,
  `${PACKAGE}/${ICONS}`,
  `${DART_PACKAGE}/${ICONS}`,
]

export type Content = string | Uint8Array

export interface ProductionResult {
  /** Les contrôles en échec : s'il y en a, rien ne doit être écrit. */
  fautes: string[]
  /** Chaque fichier produit, par chemin relatif à la racine. */
  fichiers: Map<string, Content>
}

/** Tous les fichiers d'un dossier, en chemins relatifs à `root`, triés. */
export function filesOf(root: string, folder: string): string[] {
  const absolute = join(root, folder)
  if (!existsSync(absolute)) return []
  return readdirSync(absolute, { recursive: true, encoding: 'utf8' })
    .map((f) => join(folder, f))
    .filter((f) => statSync(join(root, f)).isFile())
    .sort()
}

function deliveredFonts(root: string): DeliveredFont[] {
  const path = join(root, FONT_MANIFEST)
  if (!existsSync(path)) return []
  return (JSON.parse(readFileSync(path, 'utf8')) as { sorties: DeliveredFont[] }).sorties
}

function packageVersion(root: string): string {
  const pkg = join(root, PACKAGE, 'package.json')
  return existsSync(pkg)
    ? (JSON.parse(readFileSync(pkg, 'utf8')) as { version: string }).version
    : '0.0.0'
}

/**
 * Les Thèmes de référence passés par la règle : le Socle est lu d'abord, le modifier `club` retiré,
 * puis chaque Thème devient le contenu de son fichier de contexte.
 */
async function referenceThemes(tokens: string) {
  const resolver = readFileSync(join(tokens, RESOLVER), 'utf8')
  const references = readReferences(tokens)
  const withoutClub = await readSource(tokens, new Map([[RESOLVER, resolverWithoutClub(resolver)]]))
  const { socle: foundation, fautes: faults } = ruleFoundation(withoutClub)
  if (!foundation) return { fautes: faults, fichiers: new Map<string, string>(), references }
  const { themes, fautes: inputs } = deriveReferences(references, foundation, withoutClub)
  const clubs = new Map(
    [...themes].map(([id, t]) => [
      clubFile(id),
      clubTokens(references.get(id) as ReferenceTheme, t),
    ]),
  )
  const files = new Map<string, string>([
    ...[...clubs].map(([name, text]) => [`tokens/${name}`, text] as const),
    [RULE_FOUNDATION, foundationTs(foundation)],
    [VECTORS, vectors(references, themes, foundation)],
  ])
  return {
    fautes: [...inputs, ...checkContexts(resolver, references)],
    fichiers: files,
    clubs,
    references,
  }
}

export async function produce(root: string): Promise<ProductionResult> {
  const tokens = join(root, 'tokens')
  const references = await referenceThemes(tokens)
  if (references.fautes.length > 0) return { fautes: references.fautes, fichiers: new Map() }
  const source = await readSource(tokens, references.clubs)
  // Les paires de contraste ne se calculent que sur une source bien formée.
  const shape = checkSource(source)
  const faults = shape.length > 0 ? shape : checkContrasts(source)
  const files = new Map<string, Content>(references.fichiers)
  if (faults.length > 0) return { fautes: faults, fichiers: new Map() }

  const fonts = deliveredFonts(root)
  files.set(`${PACKAGE}/outils.css`, rangeCss(source, 'outils', fonts))
  files.set(`${PACKAGE}/publication.css`, rangeCss(source, 'publication', fonts))
  files.set(`${PACKAGE}/tailwind.css`, tailwindCss(source))
  files.set(`${DART_PACKAGE}/lib/src/tokens.g.dart`, tokensDart(source))
  files.set(`${DART_PACKAGE}/lib/src/museum_decor.g.dart`, decorDart(source))
  const email = emailValues(source, packageVersion(root))
  faults.push(...email.fautes)
  files.set(EMAIL_VALUES, email.json)
  const drawings = identity(root, source)
  faults.push(...drawings.fautes)
  for (const [path, content] of drawings.fichiers) files.set(`${PACKAGE}/${path}`, content)
  // Les glyphes métier sortent aussi pour les apps : les mêmes fichiers, et leurs chemins en Dart.
  const glyphs = [...drawings.fichiers].filter(([path]) => path.startsWith(`${ICONS}/`))
  for (const [path, content] of glyphs) files.set(`${DART_PACKAGE}/${path}`, content)
  files.set(
    `${DART_PACKAGE}/lib/src/glyphs.g.dart`,
    glyphsDart(glyphs.map(([path]) => path.slice(ICONS.length + 1))),
  )
  for (const text of ['LICENSE', 'TRADEMARKS.md'])
    if (existsSync(join(root, text)))
      files.set(`${PACKAGE}/${text}`, readFileSync(join(root, text), 'utf8'))

  // Les garde-fous : niveaux des règles, mots creux et vocabulaire, depuis la doc et la liste tirée
  // de GLOSSARY.md. Un dépôt d'essai sans doc n'en produit pas.
  const doc = readDoc(root)
  const levels = levelsJson(doc)
  if (levels !== undefined) {
    files.set(LEVELS, levels)
    files.set(GRADIENT_OR_GLOW_RULE, gradientOrGlowRule())
  }
  const emptyWordList = emptyWordsRule(doc)
  if (emptyWordList !== undefined) files.set(EMPTY_WORDS_RULE, emptyWordList)
  if (existsSync(join(root, AVOID_LIST)))
    files.set(
      CONTEXT_VOCABULARY_RULE,
      contextVocabularyRule(JSON.parse(readFileSync(join(root, AVOID_LIST), 'utf8')) as AvoidList),
    )

  // La doc : les Fiches réécrites, puis la copie de toute la doc, Fiches réécrites comprises.
  for (const path of filesOf(root, DOC)) {
    const relPath = relative(DOC, path)
    let content: Content = readFileSync(join(root, path))
    if (path.endsWith('.md')) {
      let text = content.toString()
      if (MARKER.test(text)) {
        const sheet = rewriteSheet(text, relPath, source)
        faults.push(...sheet.fautes.map((f) => `${path} : ${f}`))
        text = sheet.texte
      }
      if (relPath === ARBITRATION_SHEET)
        text = rewriteArbitration(text, source, references.references)
      if (text !== content.toString()) {
        content = text
        files.set(path, content)
      }
    }
    files.set(join(DOC_COPY, relPath), content)
  }
  return faults.length > 0
    ? { fautes: faults, fichiers: new Map() }
    : { fautes: faults, fichiers: files }
}

const identical = (root: string, path: string, content: Content) => {
  const absolute = join(root, path)
  return existsSync(absolute) && Buffer.from(content).equals(readFileSync(absolute))
}

/** Les écarts entre une production et le disque : fichiers à écrire, et fichiers en trop. */
export function gaps(root: string, production: ProductionResult) {
  const toWrite = [...production.fichiers].filter(([c, v]) => !identical(root, c, v))
  const extra = OUTPUT_FOLDERS.flatMap((d) => filesOf(root, d)).filter(
    (c) => !production.fichiers.has(c),
  )
  return { aEcrire: toWrite.map(([c]) => c), enTrop: extra }
}

/** `pnpm design:tokens` : contrôle, puis écrit ce qui a changé et retire ce qui n'est plus produit. */
export async function designTokens(root: string): Promise<{ fautes: string[]; ecrits: string[] }> {
  const production = await produce(root)
  if (production.fautes.length > 0) return { fautes: production.fautes, ecrits: [] }
  const { aEcrire: toWrite, enTrop: extra } = gaps(root, production)
  for (const path of toWrite) {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), production.fichiers.get(path) as Content)
  }
  for (const path of extra) rmSync(join(root, path))
  return { fautes: [], ecrits: [...toWrite, ...extra] }
}
