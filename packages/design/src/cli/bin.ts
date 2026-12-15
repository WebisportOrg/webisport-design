#!/usr/bin/env node
// La commande `webisport-design` (ADR 0006 à 0008), lancée depuis la racine d'un Support ou de
// l'outillage de l'équipe. Repris de Katalyx (`garde-fous/bin.ts`).
//   webisport-design deriver --couleur-1 <#rrggbb> --couleur-2 <#rrggbb> [--sortie <fichier.json>]
//   webisport-design init --gamme <outils|publication> [--identite <webisport|club>]
//   webisport-design verifier [--modifies | --floor <fichier> | --absorber=<règles> | <fichiers…>]
//   webisport-design sync [--dossier <chemin>] [--verifier]
//   webisport-design hook <post-tool-use|stop>
import { hook } from '../guardrails/hook.ts'
import { init, USAGE_INIT } from '../guardrails/init.ts'
import { sync, USAGE_SYNC } from '../guardrails/sync.ts'
import { verify } from '../guardrails/verify.ts'
import { DERIVE_USAGE, deriver } from './deriver.ts'

const [command, ...args] = process.argv.slice(2)
// Claude Code lance un hook avec la racine du projet dans CLAUDE_PROJECT_DIR.
const root = (command === 'hook' && process.env.CLAUDE_PROJECT_DIR) || process.cwd()
const outputs = {
  out: (text: string) => process.stdout.write(text.endsWith('\n') ? text : `${text}\n`),
  err: (text: string) => process.stderr.write(`${text}\n`),
}

const USAGE = `usage :
  ${DERIVE_USAGE}
  ${USAGE_INIT}
  webisport-design verifier [--modifies | --floor <fichier> | --absorber=<règles> | <fichiers…>]
  ${USAGE_SYNC}
  webisport-design hook <post-tool-use|stop>`

if (command === 'deriver') process.exitCode = deriver(root, args, outputs)
else if (command === 'init') process.exitCode = init(root, args) ? 0 : 1
else if (command === 'verifier') process.exitCode = verify(root, args) ? 0 : 1
else if (command === 'sync') process.exitCode = sync(root, args) ? 0 : 1
else if (command === 'hook') process.exitCode = hook(root, args[0])
else {
  outputs.err(USAGE)
  process.exitCode = 2
}
