// L'usine des jetons (ADR 0006, 0007) : lire la source DTCG de `tokens/`, la contrôler, puis
// produire en mémoire tout ce qui en découle. `produire` ne touche pas au disque ; `designTokens`
// (la commande `pnpm design:tokens`) n'écrit que si aucun contrôle n'échoue (récit 9). Le test de
// dérive compare `produire` aux fichiers versionnés (récit 16). Copié de Katalyx
// (`chaine/usine.ts`, v0.2.1) puis adapté.
//
// Ce que l'usine produit, en chemins relatifs à la racine du dépôt :
// - `packages/design/outils.css`, `publication.css` et `tailwind.css` ;
// - `packages/design/email/valeurs.json`, la table des valeurs des E-mails ;
// - `packages/webisport_design/lib/src/tokens.g.dart` et `museum_decor.g.dart` ;
// - `packages/design/LICENSE` et `TRADEMARKS.md`, copiés de la racine ;
// - les Thèmes de référence (`chaine/clubs.ts`) : `tokens/club-<id>.tokens.json`, calculés par la
//   règle de dérivation, `packages/design/src/theme/socle.g.ts` et
//   `packages/design/derivation/vecteurs.json` ;
// - les Fiches de `docs/design-system/`, colonnes de valeurs réécrites entre leurs balises, et la
//   liste des valeurs à arbitrer de `socle/README.md` ;
// - `skills/design-system/doc/`, copie de `docs/design-system/` ;
// - ce que lisent les garde-fous du paquet (`chaine/garde-fous.ts`) : `packages/design/rules/`
//   `levels.json`, `empty-words.yml` et `context-vocabulary.yml` ;
// - `packages/design/identite/` et `icones/`, les tracés de `assets/identite/` et `assets/icones/`
//   et les déclinaisons du logo (`chaine/identite.ts`).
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
import { lireDoc } from '../coherence/doc.ts'
import { FICHE_ARBITRAGE, reecrireArbitrage } from './arbitrage.ts'
import {
  clubTokens,
  deriverLesReferences,
  fichierDuClub,
  lireReferences,
  resolverSansClub,
  socleDeLaRegle,
  socleTs,
  type ThemeDeReference,
  vecteurs,
  verifierContextes,
} from './clubs.ts'
import { verifierContrastes, verifierSource } from './controles.ts'
import { decorDart, tokensDart } from './dart.ts'
import { valeursEmail } from './email.ts'
import { BALISE, reecrireFiche } from './fondations.ts'
import {
  CONTEXT_VOCABULARY_RULE,
  contextVocabularyRule,
  EMPTY_WORDS_RULE,
  emptyWordsRule,
  LEVELS,
  levelsJson,
} from './garde-fous.ts'
import { ICONES, IDENTITE, identite } from './identite.ts'
import { lireSource, RESOLVER } from './lire.ts'
import { gammeCss, type PoliceLivree, tailwindCss } from './sorties.ts'
import { AVOID_LIST, type AvoidList } from './vocabulaire.ts'

export const PAQUET = 'packages/design'
export const PAQUET_DART = 'packages/webisport_design'
export const DOC = 'docs/design-system'
export const COPIE_DE_LA_DOC = 'skills/design-system/doc'
export const VALEURS_EMAIL = `${PAQUET}/email/valeurs.json`
export const MANIFESTE_DES_POLICES = `${PAQUET}/polices/manifeste.json`
export const SOCLE_DE_LA_REGLE = `${PAQUET}/src/theme/socle.g.ts`
export const VECTEURS = `${PAQUET}/derivation/vecteurs.json`

/**
 * Les dossiers dont l'usine possède tout le contenu : un fichier qu'elle ne produit plus y est
 * retiré, et le test de dérive y refuse un fichier en trop.
 */
export const DOSSIERS_PRODUITS = [COPIE_DE_LA_DOC, `${PAQUET}/${IDENTITE}`, `${PAQUET}/${ICONES}`]

export type Contenu = string | Uint8Array

export interface Production {
  /** Les contrôles en échec : s'il y en a, rien ne doit être écrit. */
  fautes: string[]
  /** Chaque fichier produit, par chemin relatif à la racine. */
  fichiers: Map<string, Contenu>
}

/** Tous les fichiers d'un dossier, en chemins relatifs à `racine`, triés. */
export function fichiersDe(racine: string, dossier: string): string[] {
  const absolu = join(racine, dossier)
  if (!existsSync(absolu)) return []
  return readdirSync(absolu, { recursive: true, encoding: 'utf8' })
    .map((f) => join(dossier, f))
    .filter((f) => statSync(join(racine, f)).isFile())
    .sort()
}

function policesLivrees(racine: string): PoliceLivree[] {
  const chemin = join(racine, MANIFESTE_DES_POLICES)
  if (!existsSync(chemin)) return []
  return (JSON.parse(readFileSync(chemin, 'utf8')) as { sorties: PoliceLivree[] }).sorties
}

function versionDuPaquet(racine: string): string {
  const paquet = join(racine, PAQUET, 'package.json')
  return existsSync(paquet)
    ? (JSON.parse(readFileSync(paquet, 'utf8')) as { version: string }).version
    : '0.0.0'
}

/**
 * Les Thèmes de référence passés par la règle : le Socle est lu d'abord, le modifier `club` retiré,
 * puis chaque Thème devient le contenu de son fichier de contexte.
 */
async function themesDeReference(tokens: string) {
  const resolver = readFileSync(join(tokens, RESOLVER), 'utf8')
  const references = lireReferences(tokens)
  const sansClub = await lireSource(tokens, new Map([[RESOLVER, resolverSansClub(resolver)]]))
  const { socle, fautes } = socleDeLaRegle(sansClub)
  if (!socle) return { fautes, fichiers: new Map<string, string>(), references }
  const { themes, fautes: saisies } = deriverLesReferences(references, socle, sansClub)
  const clubs = new Map(
    [...themes].map(([id, t]) => [
      fichierDuClub(id),
      clubTokens(references.get(id) as ThemeDeReference, t),
    ]),
  )
  const fichiers = new Map<string, string>([
    ...[...clubs].map(([nom, texte]) => [`tokens/${nom}`, texte] as const),
    [SOCLE_DE_LA_REGLE, socleTs(socle)],
    [VECTEURS, vecteurs(references, themes, socle)],
  ])
  return {
    fautes: [...saisies, ...verifierContextes(resolver, references)],
    fichiers,
    clubs,
    references,
  }
}

export async function produire(racine: string): Promise<Production> {
  const tokens = join(racine, 'tokens')
  const references = await themesDeReference(tokens)
  if (references.fautes.length > 0) return { fautes: references.fautes, fichiers: new Map() }
  const source = await lireSource(tokens, references.clubs)
  // Les paires de contraste ne se calculent que sur une source bien formée.
  const forme = verifierSource(source)
  const fautes = forme.length > 0 ? forme : verifierContrastes(source)
  const fichiers = new Map<string, Contenu>(references.fichiers)
  if (fautes.length > 0) return { fautes, fichiers: new Map() }

  const polices = policesLivrees(racine)
  fichiers.set(`${PAQUET}/outils.css`, gammeCss(source, 'outils', polices))
  fichiers.set(`${PAQUET}/publication.css`, gammeCss(source, 'publication', polices))
  fichiers.set(`${PAQUET}/tailwind.css`, tailwindCss(source))
  fichiers.set(`${PAQUET_DART}/lib/src/tokens.g.dart`, tokensDart(source))
  fichiers.set(`${PAQUET_DART}/lib/src/museum_decor.g.dart`, decorDart(source))
  const email = valeursEmail(source, versionDuPaquet(racine))
  fautes.push(...email.fautes)
  fichiers.set(VALEURS_EMAIL, email.json)
  const traces = identite(racine, source)
  fautes.push(...traces.fautes)
  for (const [chemin, contenu] of traces.fichiers) fichiers.set(`${PAQUET}/${chemin}`, contenu)
  for (const texte of ['LICENSE', 'TRADEMARKS.md'])
    if (existsSync(join(racine, texte)))
      fichiers.set(`${PAQUET}/${texte}`, readFileSync(join(racine, texte), 'utf8'))

  // Les garde-fous : niveaux des règles, mots creux et vocabulaire, depuis la doc et la liste tirée
  // de CONTEXT.md. Un dépôt d'essai sans doc n'en produit pas.
  const doc = lireDoc(racine)
  const niveaux = levelsJson(doc)
  if (niveaux !== undefined) fichiers.set(LEVELS, niveaux)
  const motsCreux = emptyWordsRule(doc)
  if (motsCreux !== undefined) fichiers.set(EMPTY_WORDS_RULE, motsCreux)
  if (existsSync(join(racine, AVOID_LIST)))
    fichiers.set(
      CONTEXT_VOCABULARY_RULE,
      contextVocabularyRule(
        JSON.parse(readFileSync(join(racine, AVOID_LIST), 'utf8')) as AvoidList,
      ),
    )

  // La doc : les Fiches réécrites, puis la copie de toute la doc, Fiches réécrites comprises.
  for (const chemin of fichiersDe(racine, DOC)) {
    const relatif = relative(DOC, chemin)
    let contenu: Contenu = readFileSync(join(racine, chemin))
    if (chemin.endsWith('.md')) {
      let texte = contenu.toString()
      if (BALISE.test(texte)) {
        const fiche = reecrireFiche(texte, relatif, source)
        fautes.push(...fiche.fautes.map((f) => `${chemin} : ${f}`))
        texte = fiche.texte
      }
      if (relatif === FICHE_ARBITRAGE)
        texte = reecrireArbitrage(texte, source, references.references)
      if (texte !== contenu.toString()) {
        contenu = texte
        fichiers.set(chemin, contenu)
      }
    }
    fichiers.set(join(COPIE_DE_LA_DOC, relatif), contenu)
  }
  return fautes.length > 0 ? { fautes, fichiers: new Map() } : { fautes, fichiers }
}

const identique = (racine: string, chemin: string, contenu: Contenu) => {
  const absolu = join(racine, chemin)
  return existsSync(absolu) && Buffer.from(contenu).equals(readFileSync(absolu))
}

/** Les écarts entre une production et le disque : fichiers à écrire, et fichiers en trop. */
export function ecarts(racine: string, production: Production) {
  const aEcrire = [...production.fichiers].filter(([c, v]) => !identique(racine, c, v))
  const enTrop = DOSSIERS_PRODUITS.flatMap((d) => fichiersDe(racine, d)).filter(
    (c) => !production.fichiers.has(c),
  )
  return { aEcrire: aEcrire.map(([c]) => c), enTrop }
}

/** `pnpm design:tokens` : contrôle, puis écrit ce qui a changé et retire ce qui n'est plus produit. */
export async function designTokens(
  racine: string,
): Promise<{ fautes: string[]; ecrits: string[] }> {
  const production = await produire(racine)
  if (production.fautes.length > 0) return { fautes: production.fautes, ecrits: [] }
  const { aEcrire, enTrop } = ecarts(racine, production)
  for (const chemin of aEcrire) {
    mkdirSync(dirname(join(racine, chemin)), { recursive: true })
    writeFileSync(join(racine, chemin), production.fichiers.get(chemin) as Contenu)
  }
  for (const chemin of enTrop) rmSync(join(racine, chemin))
  return { fautes: [], ecrits: [...aEcrire, ...enTrop] }
}
