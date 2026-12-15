import { describe, expect, it } from 'vitest'
import { docOf, rulesMd } from './essai.ts'
import { checkRules, rulesOf } from './regles.ts'

describe('regles : les trois regles.md', () => {
  it('lit les règles du Socle et des deux Gammes, avec leur fichier', () => {
    const doc = docOf({
      'socle/regles.md': rulesMd({ Floor: [['hardcoded-color', 'Floor', 'lint']] }),
      'outils/regles.md': rulesMd({ Floor: [['target-too-small', 'Floor', 'test']] }),
      'publication/regles.md': rulesMd({
        Floor: [['single-poster', 'Floor', 'relecture']],
        Reflex: [['title-says-it', 'Reflex', 'relecture']],
      }),
    })
    expect(checkRules(doc)).toEqual([])
    expect(rulesOf(doc).map((r) => [r.identifiant, r.fichier])).toEqual([
      ['hardcoded-color', 'socle/regles.md'],
      ['target-too-small', 'outils/regles.md'],
      ['single-poster', 'publication/regles.md'],
      ['title-says-it', 'publication/regles.md'],
    ])
  })

  it('refuse un identifiant déjà employé dans un autre regles.md (récit 34)', () => {
    const doc = docOf({
      'socle/regles.md': rulesMd({ Floor: [['hardcoded-color', 'Floor', 'lint']] }),
      'outils/regles.md': rulesMd({ Floor: [['hardcoded-color', 'Floor', 'lint']] }),
    })
    expect(checkRules(doc)).toEqual([
      'outils/regles.md:5 : identifiant « hardcoded-color » déjà employé (socle/regles.md:5)',
    ])
  })

  it('accepte plusieurs vérificateurs, et refuse un vérificateur ou un niveau inconnu', () => {
    const doc = docOf({
      'socle/regles.md': rulesMd({
        Floor: [
          ['french-typography', 'Floor', 'lint, relecture'],
          ['nothing-invented', 'Floor', 'intuition'],
          ['x', 'Bloquant', 'relecture'],
        ],
      }),
    })
    expect(checkRules(doc)).toEqual([
      'socle/regles.md:6 : vérificateur « intuition » inconnu (lint, test, capture, relecture)',
      'socle/regles.md:7 : niveau « Bloquant » inconnu (Floor, Reflex, Finish)',
    ])
  })

  it('exige le Floor en tête, seul dans sa section, et un Finish jamais vérifié par un automate', () => {
    const doc = docOf({
      'socle/regles.md': rulesMd({
        Reflex: [['register', 'Reflex', 'relecture']],
        Floor: [
          ['exclamation', 'Reflex', 'lint'],
          ['widow', 'Finish', 'test'],
        ],
      }),
    })
    expect(checkRules(doc)).toEqual([
      'socle/regles.md : la première section doit être « ## Floor », pas « Reflex »',
      'socle/regles.md:11 : règle Reflex dans la section « Floor »',
      'socle/regles.md:12 : règle Finish dans la section « Floor »',
      'socle/regles.md:12 : une règle Finish n’est jamais vérifiée par lint ni test',
    ])
  })

  it('refuse un identifiant hors de l’anglais ASCII, ou absent', () => {
    const doc = docOf({
      'socle/regles.md': `## Floor\n\n| Identifiant | Niveau | Vérificateur | Énoncé | Source |\n|---|---|---|---|---|\n| \`Hardcoded_Color\` | Floor | lint | É. | S |\n| rien | Floor | lint | É. | S |\n`,
    })
    expect(checkRules(doc)).toEqual([
      'socle/regles.md:5 : identifiant « Hardcoded_Color » hors de l’anglais ASCII (minuscules, chiffres, tirets)',
      'socle/regles.md:6 : identifiant absent (entre accents graves)',
    ])
  })

  it('refuse un regles.md hors des trois dossiers', () => {
    const doc = docOf({ 'regles.md': rulesMd({ Floor: [['x', 'Floor', 'lint']] }) })
    expect(checkRules(doc)).toEqual([
      'regles.md : un fichier de règles vit dans socle/, outils/ ou publication/',
    ])
  })

  it('la Fiche Règles du Socle (socle/fondations/regles.md) n’est pas un fichier de règles', () => {
    const doc = docOf({
      'socle/regles.md': rulesMd({ Floor: [['x', 'Floor', 'lint']] }),
      'socle/fondations/regles.md': '---\nnom: Règles\nstatut: Brouillon\n---\n',
      'outils/fondations/regles.md': '---\nnom: Règles\nstatut: Brouillon\n---\n',
    })
    expect(checkRules(doc)).toEqual([
      'outils/fondations/regles.md : un fichier de règles vit dans socle/, outils/ ou publication/',
    ])
  })
})
