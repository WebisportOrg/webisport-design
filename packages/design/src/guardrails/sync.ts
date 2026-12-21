// `webisport-design sync [--dossier <chemin>] [--verifier]` (récits 86 et 87) : un Support sans
// bundler (le plugin PHP, déployé par FTP) reçoit une copie commitée des fichiers du paquet, dans
// `assets/vendor/webisport-design/` :
//   - `outils.css` et `publication.css`, avec leurs polices woff2 et leurs licences OFL ;
//   - `derivation/vecteurs.json`, d'où le contrôle serveur du Thème lit les paires et les versions
//     connues de la règle ;
//   - `initiales/vecteurs.json`, les cas de la règle des deux lettres, sur lesquels le portage PHP
//     des initiales se vérifie (#54) ;
//   - `email/valeurs.php`, la table des valeurs des E-mails transformée en tableau PHP ;
//   - `theme/`, le module de dérivation tel que le paquet le publie (`dist/theme/*.js`), que le
//     formulaire « Couleurs et Écusson » du tableau de bord charge sans bundler, par une import map
//     (#49) ; et `material-color-utilities/`, sa dépendance, en entier (tous ses modules `.js`, à la
//     version que le paquet épingle) avec sa licence Apache-2.0 : aucune cale écrite à la main ;
//   - `LICENSE`, et `manifest.json` : la version du paquet, celle de sa dépendance copiée et
//     l'empreinte de chaque fichier.
// `sync` écrit la copie et retire ce qui n'y est plus produit. `sync --verifier` ne touche à rien :
// il refuse une copie qui n'est pas celle de la version épinglée par le `package.json` du Support,
// ou qu'une main a modifiée. La CI du Support le lance à côté de `design:check`.
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { parseArgs } from 'node:util'
import { PACKAGE_ROOT, PACKAGE_VERSION } from './rules.ts'

export const VENDOR = 'assets/vendor/webisport-design'
export const USAGE_SYNC = 'webisport-design sync [--dossier <chemin>] [--verifier]'
const MANIFEST = 'manifest.json'
const PACKAGE = '@webisport/design'

/** Les fichiers copiés tels quels, par chemin dans le paquet. */
const COPIED = [
  'outils.css',
  'publication.css',
  'derivation/vecteurs.json',
  'initiales/vecteurs.json',
  'LICENSE',
]

/** La dépendance du module de dérivation, copiée en entier à côté de lui. */
const MCU = '@material/material-color-utilities'
const MCU_DIR = 'material-color-utilities'

/** Les fichiers `.js` d'un dossier, récursivement, par chemin relatif trié. */
function jsFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .map((f) => f.split('\\').join('/'))
    .filter((f) => f.endsWith('.js'))
    .sort()
}

/** Le dossier de la dépendance installée à côté du paquet, et sa version, ou ce qui ne va pas. */
function materialColorUtilities(): { dir: string; version: string } {
  const wanted = (
    JSON.parse(readFileSync(join(PACKAGE_ROOT, 'package.json'), 'utf8')) as {
      dependencies: Record<string, string>
    }
  ).dependencies[MCU]
  // Son `exports` n'expose que « . » : on remonte de `index.js` à la racine du paquet.
  const dir = dirname(createRequire(join(PACKAGE_ROOT, 'package.json')).resolve(MCU))
  const { version } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as {
    version: string
  }
  if (version !== wanted)
    throw new Error(
      `${MCU}@${version} est installé, ${PACKAGE}@${PACKAGE_VERSION} épingle ${wanted} : réinstaller sans le forcer (overrides, resolutions)`,
    )
  return { dir, version }
}

/** Une valeur JSON écrite en PHP, avec un retrait de tabulations (WordPress). */
function php(value: unknown, depth = 1): string {
  if (value === null) return 'null'
  if (typeof value === 'string') return `'${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  const tabs = '\t'.repeat(depth)
  const entries = Array.isArray(value)
    ? value.map((v) => `${tabs}${php(v, depth + 1)},`)
    : Object.entries(value as Record<string, unknown>).map(
        ([k, v]) => `${tabs}${php(k)} => ${php(v, depth + 1)},`,
      )
  return `array(\n${entries.join('\n')}\n${'\t'.repeat(depth - 1)})`
}

/** La table des E-mails du paquet, en tableau PHP. */
export function emailValuesPhp(json: string): string {
  const { $comment: _, ...table } = JSON.parse(json) as Record<string, unknown>
  return `<?php\n// Généré par \`webisport-design sync\` depuis ${PACKAGE}@${PACKAGE_VERSION} (email/valeurs.json) : ne pas modifier à la main.\n// La table des valeurs des E-mails du club (ADR 0010) : le gabarit n'inline que ces valeurs et les hex du Thème résolu.\n\ndefined( 'ABSPATH' ) || exit;\n\nreturn ${php(table)};\n`
}

const sha256 = (content: Buffer) => createHash('sha256').update(content).digest('hex')

/** Tout ce que la copie doit contenir, par chemin dans le dossier de copie. */
export function vendorFiles(): Map<string, Buffer> {
  const files = new Map<string, Buffer>()
  const read = (path: string) => readFileSync(join(PACKAGE_ROOT, path))
  for (const path of COPIED) files.set(path, read(path))
  for (const f of readdirSync(join(PACKAGE_ROOT, 'polices')).sort())
    if (f.endsWith('.woff2') || f.startsWith('OFL-'))
      files.set(`polices/${f}`, read(`polices/${f}`))
  files.set(
    'email/valeurs.php',
    Buffer.from(emailValuesPhp(read('email/valeurs.json').toString('utf8'))),
  )
  const theme = join(PACKAGE_ROOT, 'dist/theme')
  if (!existsSync(theme))
    throw new Error(`${theme} absent : le paquet n’est pas construit (pnpm build)`)
  for (const f of jsFiles(theme)) files.set(`theme/${f}`, readFileSync(join(theme, f)))
  const mcu = materialColorUtilities()
  for (const f of [...jsFiles(mcu.dir), 'LICENSE'])
    files.set(`${MCU_DIR}/${f}`, readFileSync(join(mcu.dir, f)))
  const manifest = {
    $comment: `Généré par \`webisport-design sync\` : la copie de ${PACKAGE}, vérifiée par \`webisport-design sync --verifier\`. Ne rien modifier à la main.`,
    package: PACKAGE,
    version: PACKAGE_VERSION,
    dependencies: { [MCU]: mcu.version },
    files: Object.fromEntries([...files].map(([path, content]) => [path, sha256(content)])),
  }
  files.set(MANIFEST, Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`))
  return files
}

function filesIn(root: string, dir: string): string[] {
  const absolute = join(root, dir)
  if (!existsSync(absolute)) return []
  return readdirSync(absolute, { recursive: true, encoding: 'utf8' })
    .map((f) => f.split('\\').join('/'))
    .filter((f) => statSync(join(absolute, f)).isFile())
    .sort()
}

/** La version du paquet que le `package.json` du Support épingle, ou ce qui ne va pas. */
function pinned(root: string): string | undefined {
  const path = join(root, 'package.json')
  if (!existsSync(path))
    return `package.json absent : épingler ${PACKAGE}@${PACKAGE_VERSION} (npx webisport-design init en écrit un)`
  const pkg = JSON.parse(readFileSync(path, 'utf8')) as Record<string, Record<string, string>>
  const declared = pkg.dependencies?.[PACKAGE] ?? pkg.devDependencies?.[PACKAGE]
  if (declared === undefined) return `package.json n’épingle pas ${PACKAGE}`
  if (declared !== PACKAGE_VERSION)
    return `package.json épingle ${PACKAGE} à « ${declared} », le paquet installé est en ${PACKAGE_VERSION} : épingler la version exacte, puis npm install`
  return undefined
}

/** Les écarts entre la copie du Support et celle du paquet installé. */
export function checkVendor(root: string, dir = VENDOR): string[] {
  const faults: string[] = []
  const pin = pinned(root)
  if (pin) faults.push(pin)
  const expected = vendorFiles()
  const onDisk = filesIn(root, dir)
  if (onDisk.length === 0)
    return [...faults, `${dir} absent : lancer « npx webisport-design sync »`]
  const manifest = join(root, dir, MANIFEST)
  const version = existsSync(manifest)
    ? (JSON.parse(readFileSync(manifest, 'utf8')) as { version?: string }).version
    : undefined
  if (version !== PACKAGE_VERSION)
    faults.push(
      `${dir} est la copie de ${PACKAGE}@${version ?? '?'}, le paquet épinglé est en ${PACKAGE_VERSION} : lancer « npx webisport-design sync » et commiter`,
    )
  else
    for (const [path, content] of expected) {
      const absolute = join(root, dir, path)
      if (!existsSync(absolute))
        faults.push(`${dir}/${path} manquant : lancer « npx webisport-design sync »`)
      else if (!content.equals(readFileSync(absolute)))
        faults.push(
          `${dir}/${path} modifié à la main : la copie ne se modifie pas, lancer « npx webisport-design sync »`,
        )
    }
  for (const path of onDisk.filter((f) => !expected.has(f)))
    faults.push(`${dir}/${path} en trop : la copie ne porte que les fichiers du paquet`)
  return faults
}

export function sync(
  root: string,
  args: string[],
  write: (line: string) => void = console.log,
): boolean {
  let values: { dossier?: string; verifier?: boolean }
  try {
    values = parseArgs({
      args,
      options: { dossier: { type: 'string' }, verifier: { type: 'boolean' } },
    }).values
  } catch {
    write(`usage : ${USAGE_SYNC}`)
    return false
  }
  try {
    return run(root, values.dossier ?? VENDOR, values.verifier === true, write)
  } catch (error) {
    write(`webisport-design sync : ÉCHEC\n  ${(error as Error).message}`)
    return false
  }
}

function run(root: string, dir: string, verifier: boolean, write: (line: string) => void): boolean {
  if (verifier) {
    const faults = checkVendor(root, dir)
    if (faults.length === 0) {
      write(
        `webisport-design sync --verifier : ok (${dir} est la copie de ${PACKAGE}@${PACKAGE_VERSION})`,
      )
      return true
    }
    write('webisport-design sync --verifier : ÉCHEC')
    for (const f of faults) write(`  ${f}`)
    return false
  }
  const expected = vendorFiles()
  for (const path of filesIn(root, dir).filter((f) => !expected.has(f)))
    rmSync(join(root, dir, path))
  for (const [path, content] of expected) {
    const absolute = join(root, dir, path)
    mkdirSync(dirname(absolute), { recursive: true })
    writeFileSync(absolute, content)
  }
  write(
    `webisport-design sync : ${dir} est la copie de ${PACKAGE}@${PACKAGE_VERSION} (${expected.size} fichiers) ; la commiter`,
  )
  return true
}
