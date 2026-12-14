#!/usr/bin/env node
// La commande `webisport-design` (ADR 0006 à 0008), lancée depuis la racine d'un Support ou de
// l'outillage de l'équipe. Ce ticket livre `deriver` ; `init`, `verifier` et `sync` arrivent avec
// les garde-fous (ticket #20). Repris de Katalyx (`garde-fous/bin.ts`).
//   webisport-design deriver --couleur-1 <#rrggbb> --couleur-2 <#rrggbb> [--sortie <fichier.json>]
import { deriver, USAGE_DERIVER } from './deriver.ts'

const [commande, ...args] = process.argv.slice(2)
const sorties = {
  out: (texte: string) => process.stdout.write(texte.endsWith('\n') ? texte : `${texte}\n`),
  err: (texte: string) => process.stderr.write(`${texte}\n`),
}

if (commande === 'deriver') process.exitCode = deriver(process.cwd(), args, sorties)
else {
  sorties.err(`usage :\n  ${USAGE_DERIVER}`)
  process.exitCode = 2
}
