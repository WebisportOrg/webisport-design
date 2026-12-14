// La base de la branche : le point où le travail en cours est parti de `main`. Le hook Stop juge
// les fichiers modifiés depuis elle, et `verifier` y compare le Cliquet pour refuser une entrée
// ajoutée à la main. `WEBISPORT_DESIGN_BASE` remplace les branches cherchées (séparées par des
// virgules).
// Repris de Katalyx (`garde-fous/base.ts`).
import { execFileSync } from 'node:child_process'

const BASES = ['main', 'origin/main']

export const gitIn =
  (repository: string) =>
  (...args: string[]) =>
    execFileSync('git', args, {
      cwd: repository,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: 256 * 1024 * 1024,
    })

export interface Base {
  ref: string
  sha: string
}

/** La base la plus récente parmi les branches connues, ou `undefined` (pas de Git, clone court). */
export function branchBase(repository: string): Base | undefined {
  const git = gitIn(repository)
  const env = process.env.WEBISPORT_DESIGN_BASE
  const refs = env ? env.split(',').filter(Boolean) : BASES
  let kept: Base | undefined
  for (const ref of refs) {
    let sha: string
    try {
      sha = git('merge-base', 'HEAD', ref).trim()
    } catch {
      continue
    }
    if (!kept) {
      kept = { ref, sha }
      continue
    }
    try {
      git('merge-base', '--is-ancestor', kept.sha, sha)
      if (sha !== kept.sha) kept = { ref, sha }
    } catch {
      // `sha` est plus ancien que la base retenue, ou sur une autre lignée.
    }
  }
  return kept
}
