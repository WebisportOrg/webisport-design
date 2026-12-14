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
import { deriver, USAGE_DERIVER } from './deriver.ts'

const [commande, ...args] = process.argv.slice(2)
// Claude Code lance un hook avec la racine du projet dans CLAUDE_PROJECT_DIR.
const racine = (commande === 'hook' && process.env.CLAUDE_PROJECT_DIR) || process.cwd()
const sorties = {
  out: (texte: string) => process.stdout.write(texte.endsWith('\n') ? texte : `${texte}\n`),
  err: (texte: string) => process.stderr.write(`${texte}\n`),
}

const USAGE = `usage :
  ${USAGE_DERIVER}
  ${USAGE_INIT}
  webisport-design verifier [--modifies | --floor <fichier> | --absorber=<règles> | <fichiers…>]
  ${USAGE_SYNC}
  webisport-design hook <post-tool-use|stop>`

if (commande === 'deriver') process.exitCode = deriver(racine, args, sorties)
else if (commande === 'init') process.exitCode = init(racine, args) ? 0 : 1
else if (commande === 'verifier') process.exitCode = verify(racine, args) ? 0 : 1
else if (commande === 'sync') process.exitCode = sync(racine, args) ? 0 : 1
else if (commande === 'hook') process.exitCode = hook(racine, args[0])
else {
  sorties.err(USAGE)
  process.exitCode = 2
}
