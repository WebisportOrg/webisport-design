// Les tableaux de jetons des Fiches vivent entre balises (récit 13). Repris de Katalyx
// (`coherence/valeurs.test.ts`, v0.2.1).
import { describe, expect, it } from 'vitest'
import { docDe } from './essai.ts'
import { verifierValeurs } from './valeurs.ts'

describe('valeurs : une valeur de jeton n’est jamais tapée à la main', () => {
  it('accepte un tableau de jetons entre balises, et un tableau rédigé sans colonne Jeton', () => {
    const doc = docDe({
      'socle/fondations/couleur.md':
        '<!-- jetons:debut couleur -->\n| Jeton | Valeur |\n|---|---|\n| `color.neutral.0` | `#fcfdfe` |\n<!-- jetons:fin -->\n\n| Relevé | Provenance |\n|---|---|\n| `#b9c2cc` | O:l.158 |\n',
    })
    expect(verifierValeurs(doc)).toEqual([])
  })

  it('accepte la liste des valeurs à arbitrer, que la chaîne écrit entre ses propres balises', () => {
    const doc = docDe({
      'socle/README.md':
        '<!-- arbitrage:debut -->\n| Jeton | Valeur proposée |\n|---|---|\n| `color.error` | `#b01048` |\n<!-- arbitrage:fin -->\n',
    })
    expect(verifierValeurs(doc)).toEqual([])
  })

  it('refuse un tableau de jetons hors balises', () => {
    const doc = docDe({
      'socle/fondations/couleur.md':
        '# Couleur\n\n| Jeton | Valeur |\n|---|---|\n| `color.neutral.0` | `#fcfdfe` |\n',
    })
    expect(verifierValeurs(doc)).toEqual([
      'socle/fondations/couleur.md:3 : tableau de jetons hors des balises jetons:debut / jetons:fin : ses valeurs ne seraient pas réécrites par pnpm design:tokens',
    ])
  })
})
