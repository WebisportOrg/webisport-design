// Point de test n° 3 de la spec #15 : la commande `webisport-design`. `init` puis `verifier` sont
// lancés sur des Supports factices (des dépôts Git d'essai) : fichiers écrits et idempotence,
// infractions détectées pour chaque règle lint (une fixture qui échoue et une qui passe par règle
// et par langage, dans `fixtures/<règle>/`), Cliquet, Levées, accord du skill et du paquet, les
// deux hooks, et `sync` sur un Support PHP. Repris de Katalyx (`katalyx-design.test.ts`).
import { execFileSync, spawn, spawnSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { rolldown } from 'rolldown'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const BIN = join(import.meta.dirname, '../cli/bin.ts')
const FIXTURES = join(import.meta.dirname, 'fixtures')
const VERSION = (
  JSON.parse(readFileSync(join(import.meta.dirname, '../../package.json'), 'utf8')) as {
    version: string
  }
).version

/** Le premier lot Floor de l'ADR 0008 (récit 57), les éléments retirés (récit 58) et le Décor. */
const PREMIER_LOT = [
  'accent-as-error',
  'crest-altered',
  'deprecated-element',
  'emblem-on-club-support',
  'emoji-as-icon',
  'foreign-font',
  'foreign-icon-family',
  'gradient-or-glow',
  'hardcoded-color',
  'manual-role-override',
  'museum-decor',
  'narrow-nbsp-unreplaced',
]
/** Les premières règles de Rédaction et d'accessibilité (récits 59 et 60), et les Reflex lint. */
const REDACTION_ET_ACCESSIBILITE = [
  'context-vocabulary',
  'email-spelling',
  'emoji-in-text',
  'empty-words',
  'formal-address',
  'french-typography',
  'icon-button-without-name',
  'middle-dot',
  'missing-alt',
  'outline-none',
  'placeholder-published',
  'uppercase-in-source',
]
const REFLEX = ['hardcoded-radius', 'hardcoded-spacing']
/** Toutes les règles lint, dans l'ordre où `init` les écrit. */
const REGLES_LINT = [...PREMIER_LOT, ...REDACTION_ET_ACCESSIBILITE, ...REFLEX].sort()
/** Celles qu'un Support à l'identité Webisport n'active pas. */
const REGLES_DE_CLUB = ['emblem-on-club-support']
const LANGAGES = ['dart', 'php', 'css', 'tsx', 'js']

const supports: string[] = []
afterAll(() => {
  for (const s of supports) rmSync(s, { recursive: true, force: true })
})

const git = (racine: string, ...args: string[]) =>
  execFileSync('git', args, { cwd: racine, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })

function ecrire(racine: string, chemin: string, contenu: string) {
  mkdirSync(dirname(join(racine, chemin)), { recursive: true })
  writeFileSync(join(racine, chemin), contenu)
}

/** Un Support factice : un dépôt Git sur `main`, avec ces fichiers et, si donné, son package.json. */
function support(fichiers: Record<string, string> = {}, paquet = true): string {
  const racine = mkdtempSync(join(tmpdir(), 'webisport-support-'))
  supports.push(racine)
  git(racine, 'init', '-q', '-b', 'main')
  git(racine, 'config', 'user.email', 'essai@exemple.fr')
  git(racine, 'config', 'user.name', 'Essai')
  if (paquet)
    ecrire(
      racine,
      'package.json',
      `${JSON.stringify({ name: 'support', scripts: { dev: 'vite' } }, null, 2)}\n`,
    )
  for (const [chemin, contenu] of Object.entries(fichiers)) ecrire(racine, chemin, contenu)
  return racine
}

function commiter(racine: string, message = 'essai') {
  git(racine, 'add', '-A')
  git(racine, 'commit', '-q', '-m', message)
}

interface Resultat {
  code: number | null
  sortie: string
  stdout: string
}

const ENV = (racine: string) => ({
  ...process.env,
  CLAUDE_PROJECT_DIR: racine,
  WEBISPORT_DESIGN_BASE: '',
})

function lancer(racine: string, args: string[], entree?: string, bin = BIN): Resultat {
  const r = spawnSync(process.execPath, [bin, ...args], {
    cwd: racine,
    encoding: 'utf8',
    input: entree,
    env: ENV(racine),
  })
  return { code: r.status, sortie: `${r.stdout}${r.stderr}`, stdout: r.stdout }
}

/** Comme `lancer`, sans bloquer le fil : plusieurs commandes peuvent tourner ensemble. */
function lancerEnFond(racine: string, args: string[]): Promise<Resultat> {
  return new Promise((resoudre, rejeter) => {
    const enfant = spawn(process.execPath, [BIN, ...args], { cwd: racine, env: ENV(racine) })
    let stdout = ''
    let stderr = ''
    enfant.stdout.setEncoding('utf8').on('data', (d: string) => {
      stdout += d
    })
    enfant.stderr.setEncoding('utf8').on('data', (d: string) => {
      stderr += d
    })
    enfant.on('error', rejeter)
    enfant.on('close', (code) => resoudre({ code, sortie: `${stdout}${stderr}`, stdout }))
  })
}

/** Un Support initialisé, avec ses fichiers commités sur `main`. */
function supportInitialise(args: string[], fichiers: Record<string, string> = {}): string {
  const racine = support(fichiers)
  const r = lancer(racine, ['init', ...args])
  expect(r.code, r.sortie).toBe(0)
  commiter(racine)
  return racine
}

/** Les infractions d'une sortie de `verifier`, par fichier : « fichier:ligne  règle : message ». */
function infractions(sortie: string): Map<string, string[]> {
  const parFichier = new Map<string, string[]>()
  for (const [, fichier = '', regle = ''] of sortie.matchAll(/^ {2}(\S+):\d+ {2}([a-z0-9-]+) : /gm))
    parFichier.set(fichier, [...(parFichier.get(fichier) ?? []), regle])
  return parFichier
}

const configuration = (racine: string) =>
  JSON.parse(readFileSync(join(racine, 'webisport-design.json'), 'utf8')) as {
    range: string
    identity: string
    assistant?: string[]
    rules: string[]
    ratchet: Record<string, Record<string, number>>
  }

const PAQUET = join(import.meta.dirname, '../..')
/** Une installation isolée du paquet, sans `dist/`, avec cette dépendance de dérivation. */
function paquetInstalle(versionMcu?: string): string {
  const racine = mkdtempSync(join(tmpdir(), 'webisport-paquet-'))
  supports.push(racine)
  cpSync(PAQUET, racine, {
    recursive: true,
    filter: (f) => !/[/\\](node_modules|dist)$/.test(f),
  })
  const modules = join(racine, 'node_modules')
  mkdirSync(join(modules, '@material'), { recursive: true })
  symlinkSync(join(PAQUET, 'node_modules/@ast-grep'), join(modules, '@ast-grep'))
  const mcu = join(modules, '@material/material-color-utilities')
  if (versionMcu === undefined)
    symlinkSync(join(PAQUET, 'node_modules/@material/material-color-utilities'), mcu)
  else {
    ecrire(
      mcu,
      'package.json',
      JSON.stringify({
        name: '@material/material-color-utilities',
        version: versionMcu,
        type: 'module',
        exports: { '.': './index.js' },
      }),
    )
    // `bin.ts` charge la dérivation : la fausse version réexporte la vraie.
    ecrire(
      mcu,
      'index.js',
      `export * from ${JSON.stringify(pathToFileURL(join(PAQUET, 'node_modules/@material/material-color-utilities/index.js')).href)}\n`,
    )
    ecrire(mcu, 'LICENSE', 'Apache License\n')
    // Le paquet construit : seule la version de la dépendance est en cause.
    cpSync(join(PAQUET, 'dist'), join(racine, 'dist'), { recursive: true })
  }
  return join(racine, 'src/cli/bin.ts')
}

describe('webisport-design init', () => {
  it('écrit le script design:check, les deux hooks, le skill et webisport-design.json', () => {
    const racine = support()
    const r = lancer(racine, ['init', '--gamme', 'outils'])
    expect(r.code, r.sortie).toBe(0)
    const paquet = JSON.parse(readFileSync(join(racine, 'package.json'), 'utf8'))
    expect(paquet.scripts).toEqual({ dev: 'vite', 'design:check': 'webisport-design verifier' })
    const settings = JSON.parse(readFileSync(join(racine, '.claude/settings.json'), 'utf8'))
    expect(settings.hooks.PostToolUse).toHaveLength(1)
    expect(settings.hooks.PostToolUse[0].matcher).toBe('Edit|Write|MultiEdit')
    expect(settings.hooks.PostToolUse[0].hooks[0].command).toMatch(
      /node_modules\/@webisport\/design\/dist\/cli\/bin\.js" hook post-tool-use$/,
    )
    expect(settings.hooks.Stop[0].hooks[0].command).toMatch(/bin\.js" hook stop$/)
    const skill = readFileSync(join(racine, '.claude/skills/design-system/SKILL.md'), 'utf8')
    expect(skill).toContain(`version: ${VERSION}`)
    expect(existsSync(join(racine, '.claude/skills/design-system/doc/socle/regles.md'))).toBe(true)
    expect(configuration(racine)).toEqual({
      range: 'outils',
      identity: 'webisport',
      rules: REGLES_LINT.filter((regle) => !REGLES_DE_CLUB.includes(regle)),
      ratchet: {},
    })
  })

  it('active la règle de l’Emblème sur un Support à l’identité d’un Club', () => {
    const racine = support()
    lancer(racine, ['init', '--gamme', 'publication', '--identite', 'club'])
    expect(configuration(racine)).toMatchObject({
      range: 'publication',
      identity: 'club',
      rules: REGLES_LINT,
    })
  })

  it('écrit un package.json minimal, qui épingle le paquet, dans un Support qui n’en a pas', () => {
    const racine = support({ 'lib/main.dart': 'void main() {}\n' }, false)
    expect(lancer(racine, ['init', '--gamme', 'outils', '--identite', 'club']).code).toBe(0)
    expect(JSON.parse(readFileSync(join(racine, 'package.json'), 'utf8'))).toEqual({
      private: true,
      scripts: { 'design:check': 'webisport-design verifier' },
      devDependencies: { '@webisport/design': VERSION },
    })
  })

  it('est idempotent, garde les hooks du Support, son identité et le Cliquet', () => {
    const racine = support({
      '.claude/settings.json': JSON.stringify(
        {
          permissions: { allow: ['Bash(npm test)'] },
          hooks: {
            PostToolUse: [{ matcher: 'Write', hooks: [{ type: 'command', command: 'prettier' }] }],
          },
        },
        null,
        2,
      ),
    })
    lancer(racine, ['init', '--gamme', 'outils', '--identite', 'club'])
    const ratchet = { 'lib/a.dart': { 'hardcoded-color': 2 } }
    writeFileSync(
      join(racine, 'webisport-design.json'),
      JSON.stringify({ ...configuration(racine), ratchet }),
    )
    lancer(racine, ['init', '--gamme', 'outils'])
    const lire = () =>
      ['package.json', '.claude/settings.json', 'webisport-design.json'].map((f) =>
        readFileSync(join(racine, f), 'utf8'),
      )
    const premier = lire()
    expect(lancer(racine, ['init', '--gamme', 'outils']).code).toBe(0)
    expect(lire()).toEqual(premier)
    const settings = JSON.parse(premier[1] ?? '')
    expect(settings.permissions).toEqual({ allow: ['Bash(npm test)'] })
    expect(
      settings.hooks.PostToolUse.map((g: { hooks: { command: string }[] }) => g.hooks[0]?.command),
    ).toEqual(['prettier', expect.stringMatching(/hook post-tool-use$/)])
    expect(configuration(racine)).toMatchObject({ identity: 'club', ratchet })
  })

  const RULES_IN_SKILL = '.claude/skills/design-system/doc'
  /** Réécrit un fichier, en vérifiant que le remplacement a bien eu lieu. */
  function rewrite(path: string, change: (text: string) => string) {
    const before = readFileSync(path, 'utf8')
    const after = change(before)
    expect(after).not.toBe(before)
    writeFileSync(path, after)
  }

  // Trois `init` à la suite, chacun copiant tout le skill : le délai commun est trop court sur une
  // machine chargée.
  it('dit ce qui a changé dans les règles depuis le skill déjà installé, une seule fois', () => {
    const root = support()
    expect(lancer(root, ['init', ...OUTILS]).sortie).not.toContain('Règles changées')
    // Le skill d'une version antérieure : l'ancien niveau, l'ancien énoncé, une règle en moins et
    // une règle de l'autre Gamme, qui ne regarde pas ce Support.
    const age = (sheet: string, change: (text: string) => string) =>
      rewrite(join(root, RULES_IN_SKILL, sheet), change)
    age('socle/regles.md', (t) =>
      t
        .replace(/^\| `card-kit` \| Reflex /m, '| `card-kit` | Floor ')
        .replace(/^(\| `bounce` \| Reflex \| relecture \|)[^|]*/m, '$1 Un ancien énoncé. '),
    )
    age('outils/regles.md', (t) => t.replace(/^\| `status-with-icon` .*\n/m, ''))
    age('publication/regles.md', (t) => t.replace(/^\| `journal-layout` .*\n/m, ''))

    const upgrade = lancer(root, ['init', ...OUTILS]).sortie
    expect(upgrade).toContain('Règles changées depuis le skill installé')
    expect(upgrade).toMatch(/^ {2}card-kit : Floor → Reflex$/m)
    expect(upgrade).toMatch(/^ {2}status-with-icon : nouvelle, Floor, relecture$/m)
    expect(upgrade).toMatch(/^ {2}bounce : énoncé changé, Reflex$/m)
    expect(upgrade).not.toContain('journal-layout')
    expect(upgrade.match(/^ {2}[a-z-]+ : /gm)).toHaveLength(3)
    expect(lancer(root, ['init', ...OUTILS]).sortie).not.toContain('Règles changées')
  }, 60_000)

  it('dit retirée une règle qui garde sa ligne, et tait celle que le Support n’a jamais eue', () => {
    const root = support()
    lancer(root, ['init', ...OUTILS])
    rewrite(join(root, RULES_IN_SKILL, 'outils/regles.md'), (t) =>
      t.replace(/^\| `grey-button` .*\n/m, ''),
    )
    // La version suivante du paquet retire deux règles, comme la Fiche Règles le demande.
    const bin = paquetInstalle()
    const skill = join(dirname(bin), '../../skill/design-system')
    cpSync(join(PAQUET, '../../skills/design-system'), skill, { recursive: true })
    const retire = (id: string) => (t: string) =>
      t.replace(new RegExp(`^(\\| \`${id}\` \\| \\S+ \\| [^|]+ \\| )`, 'm'), '$1Retirée. ')
    rewrite(join(skill, 'doc/socle/regles.md'), retire('bounce'))
    rewrite(join(skill, 'doc/outils/regles.md'), retire('grey-button'))

    const upgrade = lancer(root, ['init', ...OUTILS], undefined, bin).sortie
    expect(upgrade).toMatch(/^ {2}bounce : retirée$/m)
    expect(upgrade).not.toContain('grey-button')
    expect(lancer(root, ['init', ...OUTILS], undefined, bin).sortie).not.toContain(
      'Règles changées',
    )
  }, 60_000)

  it('refuse une Gamme absente ou inconnue, et une identité inconnue', () => {
    const racine = support()
    expect(lancer(racine, ['init']).code).toBe(1)
    expect(lancer(racine, ['init', '--gamme', 'socle']).sortie).toContain(
      'usage : webisport-design init --gamme <outils|publication>',
    )
    expect(lancer(racine, ['init', '--gamme', 'outils', '--identite', 'katalyx']).code).toBe(1)
  })
})

describe('webisport-design verifier : les règles lint, sur un Support factice par langage', () => {
  let parFichier = new Map<string, string[]>()
  let webisport = new Map<string, string[]>()
  let sortie = ''

  // Deux Supports jugés en parallèle, sans bloquer le fil de Vitest : l'un à l'identité d'un Club,
  // où toutes les règles jugent, l'autre à celle de Webisport.
  beforeAll(async () => {
    const juger = async (identite: string) => {
      const racine = support()
      cpSync(FIXTURES, join(racine, 'fixtures'), { recursive: true })
      const init = await lancerEnFond(racine, ['init', '--gamme', 'outils', '--identite', identite])
      expect(init.code, init.sortie).toBe(0)
      return lancerEnFond(racine, ['verifier'])
    }
    const [club, deWebisport] = await Promise.all([juger('club'), juger('webisport')])
    sortie = club.sortie
    parFichier = infractions(club.sortie)
    webisport = infractions(deWebisport.sortie)
  }, 240_000)

  it('lance ast-grep sans autre diagnostic que ceux des règles', () => {
    expect(sortie).not.toContain('ast-grep, hors règles du design system')
  })

  it('a une règle ast-grep pour chaque règle lint, et les cinq langages dans le lot', () => {
    expect(readdirSync(FIXTURES).sort()).toEqual(REGLES_LINT)
    const extensions = new Set(
      readdirSync(FIXTURES, { recursive: true, encoding: 'utf8' }).map((f) => f.split('.').pop()),
    )
    for (const langage of LANGAGES) expect(extensions).toContain(langage)
  })

  for (const regle of REGLES_LINT)
    describe(regle, () => {
      const fichiers = readdirSync(join(FIXTURES, regle), { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map(
          (f) =>
            `fixtures/${regle}/${join(f.parentPath, f.name).slice(join(FIXTURES, regle).length + 1)}`,
        )
      const echoue = fichiers.filter((f) => f.slice(f.lastIndexOf('/') + 1).startsWith('fails'))
      const passe = fichiers.filter((f) => !echoue.includes(f))

      it('a une fixture qui échoue et une qui passe', () => {
        expect(echoue.length).toBeGreaterThan(0)
        expect(passe.length).toBeGreaterThan(0)
      })
      for (const f of echoue)
        it(`refuse ${f} en nommant la règle, et elle seule`, () => {
          const regles = parFichier.get(f) ?? []
          expect(regles).toContain(regle)
          expect(regles.filter((r) => r !== regle)).toEqual([])
        })
      for (const f of passe)
        it(`accepte ${f}`, () => {
          expect(parFichier.get(f) ?? []).toEqual([])
        })
    })

  it('ne juge pas un Support à l’identité de Webisport avec la règle de l’Emblème', () => {
    expect(webisport.get('fixtures/emblem-on-club-support/fails.dart') ?? []).toEqual([])
    expect(new Set(webisport.get('fixtures/hardcoded-color/fails.dart'))).toEqual(
      new Set(['hardcoded-color']),
    )
  })
})

const CARTE = (classes: string[]) =>
  `export const Carte = () => (\n  <>\n${classes.map((c) => `    <div className="${c}">x</div>\n`).join('')}  </>\n)\n`
const OUTILS = ['--gamme', 'outils']

describe('webisport-design verifier : le Cliquet', () => {
  it('passe sur un Support propre, et dit ce qu’il a jugé', () => {
    const racine = supportInitialise(OUTILS, { 'src/a.tsx': CARTE(['bg-surface']) })
    const r = lancer(racine, ['verifier'])
    expect(r.code, r.sortie).toBe(0)
    expect(r.sortie).toContain(
      'webisport-design verifier : ok (1 fichiers, 0 infractions, 0 au Cliquet)',
    )
  })

  it('refuse une paire nouvelle, Floor compris, absorbe l’existant, puis ne fait que baisser', () => {
    // La PR qui installe les garde-fous : à la base, ni configuration ni règle active.
    const racine = support({ 'src/a.tsx': CARTE(['bg-blue-500', 'bg-red-500', 'bg-surface']) })
    commiter(racine)
    git(racine, 'checkout', '-q', '-b', 'garde-fous')
    lancer(racine, ['init', ...OUTILS])
    const nouvelle = lancer(racine, ['verifier'])
    expect(nouvelle.code).toBe(1)
    expect(nouvelle.sortie).toContain('src/a.tsx — hardcoded-color, Floor (paire nouvelle)')

    expect(lancer(racine, ['verifier', '--absorber=hardcoded-color']).code).toBe(0)
    expect(configuration(racine).ratchet).toEqual({ 'src/a.tsx': { 'hardcoded-color': 2 } })

    ecrire(racine, 'src/a.tsx', CARTE(['bg-blue-500', 'bg-red-500', 'bg-pink-500']))
    const monte = lancer(racine, ['verifier'])
    expect(monte.code).toBe(1)
    expect(monte.sortie).toContain('(3 infractions pour 2 au Cliquet)')
    expect(configuration(racine).ratchet).toEqual({ 'src/a.tsx': { 'hardcoded-color': 2 } })

    ecrire(racine, 'src/a.tsx', CARTE(['bg-blue-500', 'bg-surface']))
    const baisse = lancer(racine, ['verifier'])
    expect(baisse.code, baisse.sortie).toBe(0)
    expect(baisse.sortie).toContain('Cliquet à la baisse : src/a.tsx hardcoded-color 2 → 1')
    expect(configuration(racine).ratchet).toEqual({ 'src/a.tsx': { 'hardcoded-color': 1 } })

    // Fusionnée, la règle est active à la base : son existant n'entre plus au Cliquet.
    commiter(racine)
    git(racine, 'checkout', '-q', 'main')
    git(racine, 'merge', '-q', 'garde-fous')
    git(racine, 'checkout', '-q', '-b', 'suite')
    ecrire(racine, 'src/a.tsx', CARTE(['bg-blue-500', 'bg-red-500']))
    const encore = spawnSync(process.execPath, [BIN, 'verifier', '--absorber=hardcoded-color'], {
      cwd: racine,
      encoding: 'utf8',
      env: { ...ENV(racine), WEBISPORT_DESIGN_BASE: 'main' },
    })
    expect(encore.status).toBe(1)
    expect(encore.stdout).toContain('src/a.tsx hardcoded-color : 2 au Cliquet pour 1 à la base')
    // Sept lancements de la commande à la suite, chacun avec ast-grep sur toutes les règles : 3 s
    // seul, mais plus de 15 s mesurés quand toute la suite se partage la machine.
  }, 60_000)

  it('refuse une entrée écrite à la main pour une règle déjà active à la base', () => {
    const racine = supportInitialise(OUTILS, { 'src/a.tsx': CARTE(['bg-surface']) })
    git(racine, 'checkout', '-q', '-b', 'travail')
    ecrire(racine, 'src/a.tsx', CARTE(['bg-blue-500']))
    writeFileSync(
      join(racine, 'webisport-design.json'),
      JSON.stringify({
        ...configuration(racine),
        ratchet: { 'src/a.tsx': { 'hardcoded-color': 1 } },
      }),
    )
    const r = spawnSync(process.execPath, [BIN, 'verifier'], {
      cwd: racine,
      encoding: 'utf8',
      env: { ...ENV(racine), WEBISPORT_DESIGN_BASE: 'main' },
    })
    expect(r.status).toBe(1)
    expect(r.stdout).toContain('src/a.tsx hardcoded-color : 1 au Cliquet pour 0 à la base')
  })

  it('demande de relancer init quand les règles du paquet ont changé', () => {
    const racine = supportInitialise(OUTILS)
    writeFileSync(
      join(racine, 'webisport-design.json'),
      JSON.stringify({ ...configuration(racine), rules: ['hardcoded-color'] }),
    )
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).toContain(
      'relancer « npx webisport-design init --gamme outils --identite webisport »',
    )
  })

  it('refuse un Support sans webisport-design.json', () => {
    const r = lancer(support(), ['verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).toContain('webisport-design.json absent')
  })
})

const RAISON = 'la vignette du profil reste ronde, comme la photo importée'

describe('webisport-design verifier : les Levées', () => {
  it('accepte une Levée Reflex justifiée, qui lève vraiment l’infraction', () => {
    const racine = supportInitialise(OUTILS, {
      'lib/a.dart': `import 'package:flutter/material.dart';\n\n// ast-grep-ignore: hardcoded-radius — ${RAISON}\nfinal shape = BorderRadius.circular(40);\n`,
      'src/b.css': `.b {\n  /* levée: aligned-figures — le compteur de la boutique garde les chiffres du fournisseur */\n  gap: var(--ws-space-4);\n}\n`,
    })
    const r = lancer(racine, ['verifier'])
    expect(r.code, r.sortie).toBe(0)
  })

  it('accepte une Levée sur une règle passée en Reflex, la refuse sur une règle Floor nouvelle', () => {
    const root = supportInitialise(OUTILS, {
      'src/a.tsx': [
        '// levée: hard-shadow-misused — le compte à rebours de la billetterie garde son ombre',
        '// levée: one-color-one-subject — le vert plaît davantage au trésorier de ce Club',
        '// ast-grep-ignore: gradient-or-glow — le fond du lecteur vidéo vient du fournisseur',
        'export const a = 1',
        '',
      ].join('\n'),
    })
    const r = lancer(root, ['verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).not.toContain('hard-shadow-misused')
    expect(r.sortie).toContain('src/a.tsx:2 : Levée refusée sur one-color-one-subject, règle Floor')
    expect(r.sortie).toContain('src/a.tsx:3 : Levée refusée sur gradient-or-glow, règle Floor')
  })

  it('refuse une Levée Floor, inconnue, trop courte, recopiée, nue ou dans la mauvaise syntaxe', () => {
    const racine = supportInitialise(OUTILS, {
      'src/a.php': [
        '<?php',
        `// ast-grep-ignore: hardcoded-color — ${RAISON}`,
        `// ast-grep-ignore: colors — ${RAISON}, ailleurs`,
        '// ast-grep-ignore: hardcoded-radius — trop court',
        `# ast-grep-ignore: hardcoded-spacing — ${RAISON}`,
        `/* ast-grep-ignore: hardcoded-spacing — ${RAISON} */`,
        `// levée: hardcoded-radius — ${RAISON} encore`,
        `// ast-grep-ignore: aligned-figures — ${RAISON} toujours`,
        '// ast-grep-ignore',
        `// ast-grep-ignore: hardcoded-radius/php — ${RAISON} enfin`,
        '$a = 1;',
        '',
      ].join('\n'),
    })
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    const refus = [...r.sortie.matchAll(/^ {2}src\/a\.php:(\d+) : Levée/gm)]
    expect(refus.map((m) => m[1])).toEqual(['2', '3', '4', '6', '7', '8', '9', '10'])
    expect(r.sortie).toContain('src/a.php:2 : Levée refusée sur hardcoded-color, règle Floor')
    expect(r.sortie).toContain('src/a.php:3 : Levée de colors refusée : aucune règle de ce nom')
    expect(r.sortie).toContain(
      'src/a.php:4 : Levée de hardcoded-radius refusée : raison de 10 caractères',
    )
    expect(r.sortie).toContain(
      'src/a.php:6 : Levée de hardcoded-spacing refusée : raison recopiée de src/a.php:5',
    )
    expect(r.sortie).toContain(
      'src/a.php:7 : Levée de hardcoded-radius refusée : règle vérifiée par le lint',
    )
    expect(r.sortie).toContain(
      'src/a.php:8 : Levée de aligned-figures refusée : règle jugée à la relecture',
    )
    expect(r.sortie).toContain('src/a.php:9 : Levée sans identifiant refusée')
    expect(r.sortie).toContain(
      'src/a.php:10 : Levée de hardcoded-radius/php refusée : nommer la règle sans langage',
    )
  })

  it('ne lève jamais un Floor, même sous une Levée Reflex mal placée', () => {
    const racine = supportInitialise(OUTILS, {
      'lib/a.dart': `import 'package:flutter/material.dart';\n\n// ast-grep-ignore: hardcoded-radius — ${RAISON}\nfinal c = Color(0xFF004AAD);\n`,
    })
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).toContain('lib/a.dart — hardcoded-color, Floor (paire nouvelle)')
  })
})

describe('webisport-design verifier : le tutoiement de l’Assistant', () => {
  const ICI = 'assets/assistant.js'
  const AILLEURS = 'assets/accueil.js'
  /** Un Support qui déclare le fichier de son Assistant. */
  const avecAssistant = (fichiers: Record<string, string>, assistant: unknown = [ICI]) => {
    const racine = supportInitialise(OUTILS, { [ICI]: 'export const a = 1\n', ...fichiers })
    writeFileSync(
      join(racine, 'webisport-design.json'),
      JSON.stringify({ ...configuration(racine), assistant }),
    )
    return racine
  }
  const refus = (sortie: string, fichier: string) =>
    [...sortie.matchAll(new RegExp(`^ {2}${fichier}:(\\d+) {2}formal-address`, 'gm'))].map(
      (m) => m[1],
    )

  it('passe dans le code de l’Assistant, sur la ligne repérée ou sous le repère seul', () => {
    const racine = avecAssistant(
      {
        [ICI]: [
          "export const hello = 'Dis-moi ce que tu cherches' // tutoiement: Assistant",
          '// tutoiement: Assistant',
          "export const foot = 'Je ne change rien sans ton accord'",
          '/* tutoiement: Assistant */',
          "export const thanks = 'Merci pour ton retour'",
          '',
        ].join('\n'),
        'include/assistant.php':
          "<?php\n$a = 'Tu n’as plus les droits'; # tutoiement: Assistant\n// tutoiement: Assistant\n$b = 'Je modifie ta fiche';\n",
        'src/Assistant.tsx':
          'export const A = () => (\n  <div>\n    {/* tutoiement: Assistant */}\n    <p>Dis-moi ce que tu cherches</p>\n  </div>\n)\n',
      },
      [ICI, 'include/assistant.php', 'src/Assistant.tsx'],
    )
    const r = lancer(racine, ['verifier'])
    expect(r.code, r.sortie).toBe(0)
    expect(lancer(racine, ['verifier', '--floor', ICI]).code).toBe(0)
  })

  it('échoue sans repère dans ce même code : un message pour un Parent reste au vouvoiement', () => {
    const racine = avecAssistant({
      [ICI]: [
        "export const hello = 'Dis-moi ce que tu cherches' // tutoiement: Assistant",
        "export const parent = 'Ton enfant est convoqué samedi'",
        '// tutoiement: Assistant',
        "export const foot = 'Je ne change rien sans ton accord'",
        "export const other = 'Ta cotisation est en retard'",
        '',
      ].join('\n'),
    })
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(refus(r.sortie, ICI)).toEqual(['2', '5'])
    expect(lancer(racine, ['verifier', '--floor', ICI]).code).toBe(1)
  })

  it('échoue hors de l’Assistant, repère compris', () => {
    const racine = avecAssistant({
      [AILLEURS]:
        "// tutoiement: Assistant\nexport const push = 'Tu es convoqué samedi'\nexport const b = 'Ta fiche est à jour'\n",
    })
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(refus(r.sortie, AILLEURS)).toEqual(['2', '3'])
    expect(r.sortie).toContain(`${AILLEURS}:1 : tutoiement refusé : ce fichier n’est pas déclaré`)
    expect(lancer(racine, ['verifier', '--floor', AILLEURS]).code).toBe(1)
  })

  it('n’ouvre aucune autre règle sur la ligne repérée', () => {
    const racine = avecAssistant({
      [ICI]:
        "export const hello = 'Tu peux souffler 👋 découvrez la suite' // tutoiement: Assistant\n",
    })
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).toContain('— emoji-in-text, Floor')
    expect(r.sortie).toContain('— empty-words, Floor')
    expect(r.sortie).not.toContain('— formal-address')
  })

  it('refuse un autre repère, une Levée à sa place, et un fichier déclaré qui n’en est pas un', () => {
    const racine = avecAssistant(
      {
        [ICI]: [
          "export const a = 'Dis-moi ce que tu cherches' // tutoiement: Accueil",
          `// ast-grep-ignore: formal-address — ${RAISON}`,
          "export const b = 'Je ne change rien sans ton accord'",
          '',
        ].join('\n'),
      },
      [ICI, 'assets', 'assets/disparu.js', '../ailleurs.js'],
    )
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(refus(r.sortie, ICI)).toEqual(['1', '3'])
    expect(r.sortie).toContain(`${ICI}:1 : tutoiement refusé : seul « tutoiement: Assistant »`)
    expect(r.sortie).toContain(`${ICI}:2 : Levée refusée sur formal-address, règle Floor`)
    for (const f of ['assets', 'assets/disparu.js', '../ailleurs.js'])
      expect(r.sortie).toContain(`webisport-design.json : « assistant » nomme ${f}`)
    expect(lancer(avecAssistant({}, 'assets/assistant.js'), ['verifier']).sortie).toContain(
      '« assistant » est une liste de fichiers',
    )
  })

  it('juge chaque ligne d’un texte qui en a plusieurs, et n’y lit aucun repère', () => {
    const racine = avecAssistant(
      {
        [ICI]: [
          'export const a = `Bonjour // tutoiement: Assistant',
          'Ton enfant est convoqué samedi`',
          '// tutoiement: Assistant',
          'export const b = `Dis-moi ce que tu cherches',
          'Ton enfant est convoqué samedi`',
          "export const c = 'Ton enfant attend // tutoiement: Assistant'",
          'export const d = `Ton enfant attend samedi // tutoiement:  Assistant',
          '`',
          '',
        ].join('\n'),
        'include/assistant.php':
          '<?php\n$a = "Bonjour # tutoiement: Assistant\nTon enfant est convoqué samedi";\n',
        'src/Assistant.tsx': [
          'export const A = () => (',
          '  <div>',
          '    <span>',
          '      <i />',
          '      {/* tutoiement: Assistant */}',
          '      En attente de ton accord',
          '    </span>',
          '    <p>Dis-moi ce que tu cherches {/* tutoiement: Assistant */}</p>',
          '  </div>',
          ')',
          '',
        ].join('\n'),
        'include/panneau.php':
          "<?php /* tutoiement: Assistant */\n$a = 'Dis-moi ce que tu cherches'; ?>\n<!-- tutoiement: Assistant -->\n<p>Dis-moi ce que tu cherches</p>\n<p>Ton enfant est convoqué samedi</p>\n<?php /* tutoiement: Assistant */ ?>\n<p>Dis-moi ce que tu cherches</p>\n<p>Dis-moi ce que tu cherches <?php /* tutoiement: Assistant */ ?></p>\n",
      },
      [ICI, 'include/assistant.php', 'include/panneau.php', 'src/Assistant.tsx'],
    )
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(refus(r.sortie, ICI)).toEqual(['1', '4', '6', '7'])
    expect(refus(r.sortie, 'include/assistant.php')).toEqual(['2'])
    expect(refus(r.sortie, 'include/panneau.php')).toEqual(['5'])
    expect(refus(r.sortie, 'src/Assistant.tsx')).toEqual([])
  })

  it('refuse au hook un repère mal placé, et un fichier déclaré par un lien', () => {
    const racine = avecAssistant({ [AILLEURS]: '// tutoiement: Assistant\nexport const a = 1\n' }, [
      'assets/lien.js',
      'alias/assistant.js',
    ])
    symlinkSync(join(racine, ICI), join(racine, 'assets/lien.js'))
    symlinkSync(join(racine, 'assets'), join(racine, 'alias'))
    expect(lancer(racine, ['verifier', '--floor', AILLEURS]).code).toBe(1)
    const { sortie } = lancer(racine, ['verifier'])
    expect(sortie).toContain('« assistant » nomme assets/lien.js')
    expect(sortie).toContain('« assistant » nomme alias/assistant.js')
  })

  it('garde la déclaration quand init est relancé et quand le Cliquet baisse', () => {
    const racine = avecAssistant({ [AILLEURS]: 'export const a = 1\n' })
    writeFileSync(
      join(racine, 'webisport-design.json'),
      JSON.stringify({
        ...configuration(racine),
        ratchet: { [AILLEURS]: { 'formal-address': 1 } },
      }),
    )
    expect(lancer(racine, ['verifier']).sortie).toContain('Cliquet à la baisse')
    expect(configuration(racine).assistant).toEqual([ICI])
    lancer(racine, ['init', ...OUTILS])
    expect(configuration(racine).assistant).toEqual([ICI])
  })
})

describe('webisport-design verifier : l’accord du skill et du paquet', () => {
  it('refuse un skill à une autre version que le paquet', () => {
    const racine = supportInitialise(OUTILS)
    const chemin = join(racine, '.claude/skills/design-system/SKILL.md')
    writeFileSync(chemin, readFileSync(chemin, 'utf8').replace(/^version: .*$/m, 'version: 9.9.9'))
    const r = lancer(racine, ['verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).toContain(
      `le skill design-system est en 9.9.9, @webisport/design en ${VERSION}`,
    )
  })

  it('refuse un Support sans le skill', () => {
    const racine = supportInitialise(OUTILS)
    rmSync(join(racine, '.claude/skills'), { recursive: true })
    expect(lancer(racine, ['verifier']).sortie).toContain('skill design-system absent')
  })
})

describe('webisport-design hook', () => {
  const entree = (racine: string, fichier: string) =>
    JSON.stringify({ tool_name: 'Write', tool_input: { file_path: join(racine, fichier) } })

  it('PostToolUse : bloque le Floor du fichier touché, et lui seul', () => {
    const racine = supportInitialise(OUTILS, {
      'src/floor.tsx': CARTE(['bg-blue-500']),
      'src/reflex.tsx': CARTE(['rounded-xl']),
    })
    const floor = lancer(racine, ['hook', 'post-tool-use'], entree(racine, 'src/floor.tsx'))
    expect(floor.code).toBe(2)
    expect(floor.sortie).toContain('src/floor.tsx:3  hardcoded-color : ')
    const reflex = lancer(racine, ['hook', 'post-tool-use'], entree(racine, 'src/reflex.tsx'))
    expect(reflex.code, reflex.sortie).toBe(0)
    expect(reflex.sortie).toBe('')
  })

  it('Stop : refuse l’arrêt une fois sur les fichiers modifiés, puis laisse passer avec un message', () => {
    const racine = supportInitialise(OUTILS, { 'src/a.tsx': CARTE(['bg-surface']) })
    git(racine, 'checkout', '-q', '-b', 'travail')
    expect(lancer(racine, ['hook', 'stop'], '{}').code).toBe(0)
    ecrire(racine, 'src/a.tsx', CARTE(['rounded-xl']))
    const refus = lancer(racine, ['hook', 'stop'], '{}')
    expect(refus.code).toBe(2)
    expect(refus.sortie).toContain('src/a.tsx:3  hardcoded-radius : ')
    const encore = lancer(racine, ['hook', 'stop'], JSON.stringify({ stop_hook_active: true }))
    expect(encore.code).toBe(0)
    expect(JSON.parse(encore.stdout)).toEqual({
      systemMessage: expect.stringContaining('design:check'),
    })
  })
})

describe('webisport-design sync, sur un Support PHP factice', () => {
  const VENDOR = 'assets/vendor/webisport-design'
  // `sync` copie le module de dérivation tel que le paquet le publie : `dist/`, construit au
  // `prepack` et non versionné, doit exister.
  beforeAll(() => {
    execFileSync(
      process.execPath,
      [
        createRequire(import.meta.url).resolve('typescript/bin/tsc'),
        '-p',
        join(PAQUET, 'tsconfig.build.json'),
      ],
      { stdio: 'inherit' },
    )
  }, 60_000)
  const plugin = () =>
    support(
      {
        'package.json': `${JSON.stringify({ private: true, devDependencies: { '@webisport/design': VERSION } }, null, 2)}\n`,
        'webisport.php': '<?php\n// Plugin Name: Plugin factice\n',
      },
      false,
    )

  it('copie les feuilles, les polices, les vecteurs et la table des E-mails en tableau PHP', () => {
    const racine = plugin()
    const r = lancer(racine, ['sync'])
    expect(r.code, r.sortie).toBe(0)
    for (const f of [
      'outils.css',
      'publication.css',
      'polices/dm-sans.woff2',
      'polices/fjalla-one.woff2',
      'derivation/vecteurs.json',
      'initiales/vecteurs.json',
      'email/valeurs.php',
      'manifest.json',
    ])
      expect(existsSync(join(racine, VENDOR, f)), f).toBe(true)
    const php = readFileSync(join(racine, VENDOR, 'email/valeurs.php'), 'utf8')
    expect(php).toMatch(/^<\?php\n/)
    expect(php).toContain("return array(\n\t'version' => '")
    expect(php).toContain("\t\t'paper' => '#ffffff',")
    expect(php).toContain("\t\t'column' => 600,")
    expect(php).toContain(
      `'font' => '-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',`,
    )
    const manifeste = JSON.parse(readFileSync(join(racine, VENDOR, 'manifest.json'), 'utf8'))
    expect(manifeste).toMatchObject({ package: '@webisport/design', version: VERSION })
    expect(lancer(racine, ['sync', '--verifier']).code).toBe(0)
  })

  it('copie le module de dérivation et sa dépendance, qui dérivent hors de node_modules', async () => {
    const racine = plugin()
    expect(lancer(racine, ['sync']).code).toBe(0)
    const copie = join(racine, VENDOR)
    for (const f of ['index.js', 'derive-theme.js', 'contrast.js', 'socle.g.js'])
      expect(existsSync(join(copie, 'theme', f)), f).toBe(true)
    expect(existsSync(join(copie, 'theme/index.d.ts'))).toBe(false)
    const mcu = join(copie, 'material-color-utilities')
    expect(readFileSync(join(mcu, 'LICENSE'), 'utf8')).toContain('Apache License')
    // En entier : chaque module installé, octet pour octet, pas seulement ceux que la dérivation
    // atteint ; ni ses types, ni ses cartes de sources.
    const installe = dirname(
      createRequire(join(PAQUET, 'package.json')).resolve('@material/material-color-utilities'),
    )
    const js = (dossier: string) =>
      readdirSync(dossier, { recursive: true, encoding: 'utf8' })
        .map((f) => f.split('\\').join('/'))
        .filter((f) => f.endsWith('.js'))
        .sort()
    const modules = js(installe)
    expect(modules).toContain('scheme/scheme_fidelity.js')
    expect(js(mcu)).toEqual(modules)
    for (const f of modules)
      expect(readFileSync(join(mcu, f)).equals(readFileSync(join(installe, f))), f).toBe(true)
    const copies = readdirSync(mcu, { recursive: true, encoding: 'utf8' })
    expect(copies.filter((f) => /\.(d\.ts|map)$|package\.json$/.test(f))).toEqual([])
    // Comme l'import map du plugin : le spécificateur nu pointe sur la copie, rien d'autre n'est lu.
    const paquet = await rolldown({
      input: join(copie, 'theme/index.js'),
      platform: 'browser',
      logLevel: 'silent',
      resolve: { alias: { '@material/material-color-utilities': join(mcu, 'index.js') } },
    })
    const { output } = await paquet.generate({ format: 'esm' })
    const [morceau] = output
    expect(morceau.imports).toEqual([])
    for (const id of morceau.moduleIds) expect(id.startsWith(copie), id).toBe(true)
    const fichier = join(racine, 'theme.mjs')
    writeFileSync(fichier, morceau.code)
    const { deriveTheme } = await import(pathToFileURL(fichier).href)
    expect(deriveTheme('#da1212', '#004aad').chrome).toBe('#004aad')
    const manifeste = JSON.parse(readFileSync(join(copie, 'manifest.json'), 'utf8'))
    expect(manifeste.dependencies).toEqual({ '@material/material-color-utilities': '0.3.0' })
    expect(manifeste.files).toHaveProperty('theme/derive-theme.js')
    expect(manifeste.files).toHaveProperty('material-color-utilities/hct/hct.js')
  })

  it('refuse une dépendance d’une autre version que celle épinglée, sans toucher à la copie', () => {
    const racine = plugin()
    expect(lancer(racine, ['sync']).code).toBe(0)
    const manifeste = readFileSync(join(racine, VENDOR, 'manifest.json'), 'utf8')
    const bin = paquetInstalle('9.9.9')
    for (const args of [['sync'], ['sync', '--verifier']]) {
      const r = lancer(racine, args, undefined, bin)
      expect(r.code, args.join(' ')).toBe(1)
      expect(r.sortie).toContain(
        '@material/material-color-utilities@9.9.9 est installé, @webisport/design@',
      )
      expect(r.sortie).toContain('épingle 0.3.0')
    }
    expect(readFileSync(join(racine, VENDOR, 'manifest.json'), 'utf8')).toBe(manifeste)
  })

  it('refuse un paquet non construit, sans toucher à la copie', () => {
    const racine = plugin()
    expect(lancer(racine, ['sync']).code).toBe(0)
    const manifeste = readFileSync(join(racine, VENDOR, 'manifest.json'), 'utf8')
    const bin = paquetInstalle()
    for (const args of [['sync'], ['sync', '--verifier']]) {
      const r = lancer(racine, args, undefined, bin)
      expect(r.code, args.join(' ')).toBe(1)
      expect(r.sortie).toContain('le paquet n’est pas construit (pnpm build)')
    }
    expect(readFileSync(join(racine, VENDOR, 'manifest.json'), 'utf8')).toBe(manifeste)
  })

  it('n’est pas jugé par design:check', () => {
    const racine = plugin()
    lancer(racine, ['sync'])
    expect(lancer(racine, ['init', '--gamme', 'outils', '--identite', 'club']).code).toBe(0)
    const r = lancer(racine, ['verifier'])
    expect(r.code, r.sortie).toBe(0)
  })

  it('refuse une copie modifiée à la main, un fichier en trop ou manquant', () => {
    const racine = plugin()
    lancer(racine, ['sync'])
    const css = join(racine, VENDOR, 'outils.css')
    writeFileSync(css, `${readFileSync(css, 'utf8')}.x { color: red; }\n`)
    ecrire(racine, `${VENDOR}/ajout.css`, '.y {}\n')
    rmSync(join(racine, VENDOR, 'email/valeurs.php'))
    const r = lancer(racine, ['sync', '--verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).toContain(`${VENDOR}/outils.css modifié à la main`)
    expect(r.sortie).toContain(`${VENDOR}/ajout.css en trop`)
    expect(r.sortie).toContain(`${VENDOR}/email/valeurs.php manquant`)
    expect(lancer(racine, ['sync']).code).toBe(0)
    expect(lancer(racine, ['sync', '--verifier']).code).toBe(0)
  })

  it('refuse une copie d’une autre version, ou un paquet mal épinglé', () => {
    const racine = plugin()
    lancer(racine, ['sync'])
    const manifeste = join(racine, VENDOR, 'manifest.json')
    writeFileSync(
      manifeste,
      readFileSync(manifeste, 'utf8').replace(`"version": "${VERSION}"`, '"version": "9.9.9"'),
    )
    ecrire(
      racine,
      'package.json',
      JSON.stringify({ devDependencies: { '@webisport/design': '^0.1.0' } }),
    )
    const r = lancer(racine, ['sync', '--verifier'])
    expect(r.code).toBe(1)
    expect(r.sortie).toContain(
      `est la copie de @webisport/design@9.9.9, le paquet épinglé est en ${VERSION}`,
    )
    expect(r.sortie).toContain('package.json épingle @webisport/design à « ^0.1.0 »')
  })
})
