// ast-grep, embarqué et épinglé par le paquet (ADR 0008), lancé sur un Support avec une
// configuration à lui, écrite dans un dossier temporaire : le Support n'a ni `sgconfig.yml` ni rien
// à installer. JS se lit avec la grammaire TSX, pour que les mêmes règles jugent JS, JSX, TS et
// TSX. Les diagnostics des règles sont rapportés à l'identifiant de leur règle (`hardcoded-color`
// pour `hardcoded-color/dart`) ; une sortie illisible est gardée à part, et échoue toujours.
//
// La grammaire PHP d'ast-grep ne lit que le code PHP : le HTML écrit hors des balises `<?php ?>`
// y est une erreur de syntaxe. Un fichier PHP est donc lu deux fois : tel quel par les documents
// `php`, puis, ses blocs PHP blanchis (espaces, sauts de ligne gardés), par les documents `html`
// et, dans ses `<style>`, par les documents `css`. Les lignes restent celles du fichier.
//
// Le binaire est celui du paquet de la plateforme (`@ast-grep/cli-<os>-<arch>`), résolu depuis
// `@ast-grep/cli` : jamais `sg` du PATH (sous Linux, c'est souvent la commande de util-linux), et
// sans dépendre du script `postinstall` d'ast-grep, que pnpm ne lance pas par défaut.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import type { Diagnostic } from './ratchet.ts'
import { RULES_DIR, ruleOf } from './rules.ts'

/** Les fichiers passés à ast-grep en une fois : la ligne de commande a une longueur maximale. */
const BATCH = 400

function platformPackage(): string | undefined {
  const { platform, arch } = process
  if (platform === 'darwin') return `@ast-grep/cli-darwin-${arch}`
  if (platform === 'win32') return `@ast-grep/cli-win32-${arch}-msvc`
  if (platform === 'linux') {
    const glibc = (process.report?.getReport() as { header?: { glibcVersionRuntime?: string } })
      ?.header?.glibcVersionRuntime
    return `@ast-grep/cli-linux-${arch}-${glibc ? 'gnu' : 'musl'}`
  }
  return undefined
}

/** Le chemin du binaire ast-grep du paquet. */
export function astGrepBinary(): string {
  const depuisLaCli = createRequire(
    createRequire(import.meta.url).resolve('@ast-grep/cli/package.json'),
  )
  const nom = process.platform === 'win32' ? 'ast-grep.exe' : 'ast-grep'
  const paquet = platformPackage()
  if (paquet)
    try {
      const binaire = join(dirname(depuisLaCli.resolve(`${paquet}/package.json`)), nom)
      if (existsSync(binaire)) return binaire
    } catch {
      // Paquet de la plateforme absent : le binaire posé par le postinstall d'ast-grep.
    }
  return join(dirname(depuisLaCli.resolve('@ast-grep/cli/package.json')), nom)
}

export interface Scan {
  diagnostics: Diagnostic[]
  others: string[]
}

interface Match {
  ruleId: string
  file: string
  text: string
  message: string
  range: { start: { line: number } }
}

function configuration(globs: string[]): string {
  const dossier = mkdtempSync(join(tmpdir(), 'webisport-design-ast-grep-'))
  writeFileSync(
    join(dossier, 'sgconfig.yml'),
    [`ruleDirs: [${JSON.stringify(RULES_DIR)}]`, 'languageGlobs:', ...globs, ''].join('\n'),
  )
  return dossier
}

const JS_AS_TSX = "  tsx: ['*.ts', '*.mts', '*.cts', '*.js', '*.mjs', '*.cjs', '*.jsx']"
const PHP_AS_HTML = "  html: ['*.php']"

const echapper = (texte: string) => texte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Un bloc PHP : de `<?php` ou `<?=` jusqu'à `?>`, ou jusqu'à la fin du fichier. */
const PHP_BLOCK = /<\?(?:php\b|=)[\s\S]*?(?:\?>|$)/g

/**
 * Le HTML d'un fichier PHP, ses blocs PHP remplacés par des espaces (sauts de ligne gardés) : les
 * lignes et les colonnes restent celles du fichier.
 */
export const inlineHtml = (php: string): string =>
  php.replace(PHP_BLOCK, (block) => block.replace(/[^\n]/g, ' '))

/** Lance ast-grep sur ces fichiers (chemins POSIX depuis la racine), avec ces règles seulement. */
export function scan(root: string, files: string[], rules: string[]): Scan {
  const sortie: Scan = { diagnostics: [], others: [] }
  if (files.length === 0 || rules.length === 0) return sortie
  run(root, files, rules, [JS_AS_TSX], sortie)
  // Le HTML hors des balises PHP, relu dans une copie blanchie, aux mêmes chemins.
  const php = files.filter((f) => f.endsWith('.php'))
  if (php.length > 0) {
    const copie = mkdtempSync(join(tmpdir(), 'webisport-design-html-'))
    try {
      for (const f of php) {
        mkdirSync(dirname(join(copie, f)), { recursive: true })
        writeFileSync(join(copie, f), inlineHtml(readFileSync(join(root, f), 'utf8')))
      }
      run(copie, php, rules, [PHP_AS_HTML], sortie)
    } finally {
      rmSync(copie, { recursive: true, force: true })
    }
  }
  return sortie
}

function run(root: string, files: string[], rules: string[], globs: string[], sortie: Scan) {
  const dossier = configuration(globs)
  const binaire = astGrepBinary()
  try {
    for (let i = 0; i < files.length; i += BATCH) {
      const r = spawnSync(
        binaire,
        [
          'scan',
          '--config',
          join(dossier, 'sgconfig.yml'),
          '--filter',
          `^(?:${rules.map(echapper).join('|')})/`,
          '--json=stream',
          '--no-ignore',
          'hidden',
          '--no-ignore',
          'vcs',
          '--color',
          'never',
          ...files.slice(i, i + BATCH),
        ],
        { cwd: root, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 },
      )
      if (r.error) {
        sortie.others.push(`ast-grep : ${r.error.message}`)
        continue
      }
      for (const ligne of (r.stdout ?? '').split('\n')) {
        if (!ligne.trim()) continue
        let m: Match
        try {
          m = JSON.parse(ligne) as Match
        } catch {
          sortie.others.push(`ast-grep : sortie illisible : ${ligne}`)
          continue
        }
        // Les commentaires `ast-grep-ignore` sont jugés par le contrôle des Levées.
        if (m.ruleId === 'unused-suppression') continue
        sortie.diagnostics.push({
          file: m.file.replace(/^\.\//, ''),
          rule: ruleOf(m.ruleId),
          line: m.range.start.line + 1,
          message: m.message,
          text: m.text,
        })
      }
      // Code 1 : des diagnostics d'erreur, ce qui est attendu. Au-delà, ast-grep a échoué.
      if (r.status !== 0 && r.status !== 1)
        sortie.others.push(`ast-grep : code ${r.status}\n${r.stderr ?? ''}`)
    }
  } finally {
    rmSync(dossier, { recursive: true, force: true })
  }
}
