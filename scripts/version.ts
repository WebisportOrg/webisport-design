// La version unique du design system (ADR 0007) : le paquet npm `@webisport/design`, le paquet Dart
// `webisport_design` et chaque skill qui porte une ligne `version:` ont la même. `pnpm release`
// l'aligne ici ; le test de la doc `coherence/skill.ts` vérifie l'accord du skill et du paquet.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const PAQUET_NPM = 'packages/design/package.json'
const PUBSPEC = 'packages/webisport_design/pubspec.yaml'
const SKILLS = 'skills'

const enTete = (texte: string) => /^---\n[\s\S]*?\n---\n/.exec(texte)?.[0]

function skills(racine: string): string[] {
  const dossier = join(racine, SKILLS)
  if (!existsSync(dossier)) return []
  return readdirSync(dossier).filter((s) => existsSync(join(dossier, s, 'SKILL.md')))
}

/** Les versions lues dans le dépôt : elles sont égales après `alignerVersion`. */
export function versionsDuDepot(racine: string) {
  const npm = (JSON.parse(readFileSync(join(racine, PAQUET_NPM), 'utf8')) as { version: string })
    .version
  const dart = /^version:\s*(\S+)$/m.exec(readFileSync(join(racine, PUBSPEC), 'utf8'))?.[1]
  const versions: Record<string, string | undefined> = {}
  for (const skill of skills(racine)) {
    const entete = enTete(readFileSync(join(racine, SKILLS, skill, 'SKILL.md'), 'utf8')) ?? ''
    versions[skill] = /^\s*version:\s*(\S+)$/m.exec(entete)?.[1]
  }
  return { npm, dart, skills: versions }
}

/** Écrit `version` dans le paquet npm, le paquet Dart et l'en-tête de chaque skill. */
export function alignerVersion(racine: string, version: string): void {
  if (!/^\d+\.\d+\.\d+$/.test(version))
    throw new Error(`version « ${version} » : attendu x.y.z, par exemple 0.1.0`)
  const npm = join(racine, PAQUET_NPM)
  const paquet = JSON.parse(readFileSync(npm, 'utf8')) as { version: string }
  paquet.version = version
  writeFileSync(npm, `${JSON.stringify(paquet, null, 2)}\n`)

  const pubspec = join(racine, PUBSPEC)
  writeFileSync(
    pubspec,
    readFileSync(pubspec, 'utf8').replace(/^version:\s*\S+$/m, `version: ${version}`),
  )

  for (const skill of skills(racine)) {
    const chemin = join(racine, SKILLS, skill, 'SKILL.md')
    const texte = readFileSync(chemin, 'utf8')
    const entete = enTete(texte)
    if (!entete || !/^\s*version:/m.test(entete)) continue
    writeFileSync(
      chemin,
      texte
        .replace(entete, entete.replace(/^(\s*version:\s*).*$/m, `$1${version}`))
        .replace(
          /WebisportOrg\/webisport-design#v\d+\.\d+\.\d+/g,
          `WebisportOrg/webisport-design#v${version}`,
        )
        .replace(/@webisport\/design@\d+\.\d+\.\d+/g, `@webisport/design@${version}`),
    )
  }
}
