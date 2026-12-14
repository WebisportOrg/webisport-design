// `pnpm release <x.y.z>` (récit 5, ADR 0007) : aligne la version unique du paquet npm, du paquet
// Dart et du skill, régénère, vérifie, commite `🔖 vX.Y.Z` et pose le tag annoté. Rien n'est
// poussé : le mainteneur pousse le commit et le tag, et le tag déclenche le workflow `publier`. Une
// étape qui échoue arrête tout avant le commit : une release n'est jamais faite à moitié. Repris de
// Katalyx (`scripts/release.ts`).
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { alignerVersion } from './version.ts'

const RACINE = join(import.meta.dirname, '..')

function arreter(message: string): never {
  console.error(`release : ${message}`)
  process.exit(1)
}

const lancer = (bin: string, args: string[]) =>
  execFileSync(bin, args, { cwd: RACINE, stdio: 'inherit' })
const lire = (bin: string, args: string[]) =>
  execFileSync(bin, args, { cwd: RACINE, encoding: 'utf8' }).trim()

const version = process.argv[2] ?? ''
if (!/^\d+\.\d+\.\d+$/.test(version)) arreter('usage : pnpm release <x.y.z>, par exemple 0.1.0')
const tag = `v${version}`
if (lire('git', ['status', '--porcelain']) !== '') arreter('l’arbre de travail n’est pas propre')
if (lire('git', ['tag', '--list', tag]) !== '') arreter(`le tag ${tag} existe déjà`)

// 1. La version unique.
alignerVersion(RACINE, version)

// 2. Régénérer (la table des E-mails porte la version), puis vérifier comme la CI.
lancer('pnpm', ['design:tokens'])
lancer('pnpm', ['verifier'])

// 3. Commiter et poser le tag.
lancer('git', ['add', '-A'])
lancer('git', ['commit', '-m', `🔖 ${tag}`])
lancer('git', ['tag', '-a', tag, '-m', tag])
console.log(`release : ${tag} posé. Pousser avec : git push && git push origin ${tag}`)
