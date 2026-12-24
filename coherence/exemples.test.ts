import { describe, expect, it } from 'vitest'
import { SECTIONS } from './doc.ts'
import { docOf, sheetOf } from './essai.ts'
import { checkExamples, readFragments } from './exemples.ts'

const COMPONENT = SECTIONS.outils.composant ?? []
const SPECIFIED = 'nom: Bouton\nstatut: Spécifiée'

/** Une Fiche du Bouton, avec `variants` dans sa rubrique « Variantes ». */
const button = (variants = '<!-- exemple bouton:variantes -->', header = SPECIFIED) => ({
  'outils/composants/bouton.md': sheetOf(header, COMPONENT, { Variantes: `Texte.\n\n${variants}` }),
})

const FRAGMENTS = {
  'site/examples/outils/bouton.html':
    '<!-- exemple variantes : Les variantes -->\n<button class="ws-button">Enregistrer</button>\n',
  'site/examples/outils/bouton.css': '.ws-button {\n  color: var(--ws-text);\n}\n',
}

describe('exemples : les balises des Fiches et leurs fragments', () => {
  it('accepte une Fiche dont la balise cite un exemple qui existe', () => {
    expect(checkExamples(docOf(button(), FRAGMENTS))).toEqual([])
  })

  it('refuse une Fiche Spécifiée ou Prête sans exemple, pas une Brouillon ni une Fondation', () => {
    const doc = docOf({
      ...button('Rien.'),
      'outils/composants/lien.md': sheetOf('nom: Lien\nstatut: Brouillon', COMPONENT),
      'outils/fondations/elevation.md': sheetOf('nom: Élévation\nstatut: Spécifiée', ['Rôle']),
      'publication/modeles/affiche.md': sheetOf('nom: Affiche\nstatut: Prête', ['Exemple']),
    })
    expect(checkExamples(doc)).toEqual([
      'outils/composants/bouton.md : Fiche Spécifiée sans exemple : lui en donner un (docs/agents/exemples.md)',
      'publication/modeles/affiche.md : Fiche Prête sans exemple : lui en donner un (docs/agents/exemples.md)',
    ])
  })

  it('laisse attendre une Fiche de la liste d’attente, qui ne peut que raccourcir', () => {
    const waiting = (part: string, slug: string) => ({
      [`site/examples/waiting/${part}/${slug}`]: '',
    })
    const annonce = {
      'outils/composants/annonce.md': sheetOf('nom: Annonce\nstatut: Spécifiée', COMPONENT),
    }
    expect(checkExamples(docOf(annonce, waiting('outils', 'annonce')))).toEqual([])
    expect(checkExamples(docOf(button('Rien.'), waiting('outils', 'bouton')))).toEqual([
      'site/examples/waiting/outils/bouton : la liste d’attente ne peut que raccourcir : donner son exemple à la Fiche',
    ])
    expect(checkExamples(docOf({}, waiting('outils', 'annonce')))).toEqual([
      'site/examples/waiting/outils/annonce : aucune Fiche de ce nom, supprimer ce fichier',
    ])
    expect(
      checkExamples(
        docOf(
          {
            'outils/composants/annonce.md': sheetOf('nom: Annonce\nstatut: Spécifiée', COMPONENT, {
              Variantes: '<!-- exemple bouton:variantes -->',
            }),
          },
          { ...FRAGMENTS, ...waiting('outils', 'annonce') },
        ),
      ),
    ).toEqual([
      'site/examples/waiting/outils/annonce : la Fiche a son exemple, supprimer ce fichier',
    ])
  })

  it('refuse une balise mal formée ou qui cite un exemple inexistant, avec sa ligne', () => {
    const faults = (tag: string) => checkExamples(docOf(button(tag), FRAGMENTS)).slice(0, 1)
    const line = button('X')['outils/composants/bouton.md'].split('\n').indexOf('X') + 1
    const here = `outils/composants/bouton.md:${line}`
    for (const tag of [
      '<!-- exemple bouton -->',
      '<!-- exemple Bouton:Variantes -->',
      '<!-- exemple bouton:variantes, bouton:tailles -->',
      '<!-- exemples bouton:variantes -->',
    ])
      expect(faults(tag)).toEqual([
        `${here} : balise d’exemple mal formée, attendu <!-- exemple <composant>:<exemple> --> en minuscules : ${tag}`,
      ])
    expect(faults('<!-- exemple champ:variantes -->')).toEqual([
      `${here} : aucun exemple pour « champ » : site/examples/outils/champ.html n’existe pas`,
    ])
    expect(faults('<!-- exemple bouton:tailles -->')).toEqual([
      `${here} : « bouton » n’a pas d’exemple « tailles » (exemples : variantes)`,
    ])
  })

  it('ne lit pas une balise dans un bloc de code', () => {
    const doc = docOf(
      button('<!-- exemple bouton:variantes -->\n\n```md\n<!-- exemple nom:exemple -->\n```'),
      FRAGMENTS,
    )
    expect(checkExamples(doc)).toEqual([])
  })

  it('refuse un exemple que rien ne cite, mal ouvert ou en double', () => {
    const doc = docOf(button(), {
      ...FRAGMENTS,
      'site/examples/outils/bouton.html': [
        '<!-- exemple variantes : Les variantes -->',
        '<p>Un</p>',
        '<!-- exemple tailles : Les tailles -->',
        '<p>Deux</p>',
        '<!-- exemple variantes : Encore -->',
        '<p>Trois</p>',
        '<!-- exemple app [telephone] : Dans l’app -->',
        '<p>Quatre</p>',
        '<!-- exemple sans titre -->',
        '<p>Cinq</p>',
      ].join('\n'),
    })
    expect(checkExamples(doc)).toEqual([
      'site/examples/outils/bouton.html:5 : l’exemple « variantes » est écrit deux fois',
      'site/examples/outils/bouton.html:7 : option « telephone » inconnue (ligne, grille, chrome, fond, bord, app, large, hauteur <px>)',
      'site/examples/outils/bouton.html:9 : ouverture mal formée, attendu <!-- exemple <nom> [options] : <titre> --> : <!-- exemple sans titre -->',
      'site/examples/outils/bouton.html : aucune Fiche ne cite l’exemple « tailles »',
      'site/examples/outils/bouton.html : aucune Fiche ne cite l’exemple « app »',
    ])
  })

  it('refuse un exemple sans feuille, une feuille importée absente, une classe sans style', () => {
    const { 'site/examples/outils/bouton.css': _, ...withoutSheet } = FRAGMENTS
    expect(checkExamples(docOf(button(), withoutSheet))).toEqual([
      'site/examples/outils/bouton.css : absente, chaque fichier d’exemples a sa feuille',
    ])
    expect(
      checkExamples(
        docOf(button(), {
          ...FRAGMENTS,
          'site/examples/outils/bouton.css': '@import "./lien.css";\n.ws-button {\n}\n',
        }),
      ),
    ).toEqual([
      'site/examples/outils/bouton.css : importe site/examples/outils/lien.css, qui n’existe pas',
    ])
    const link = '<!-- exemple variantes : Un lien -->\n<a class="ws-link ws-button">Lien</a>'
    const faults = (imported: string) =>
      checkExamples(
        docOf(button(), {
          ...FRAGMENTS,
          'site/examples/outils/bouton.html': link,
          'site/examples/outils/bouton.css': `${imported}\n.ws-button {\n}\n`,
          'site/examples/outils/champ.css': '@import "./lien.css";\n',
          'site/examples/outils/lien.css': '.ws-link {\n}\n',
        }),
      )
    expect(faults('')).toEqual([
      'site/examples/outils/bouton.html : la classe « ws-link » n’a pas de style : importer la feuille de son Composant',
    ])
    expect(faults('@import "./champ.css";')).toEqual([])
  })

  it('accepte un modificateur que la Fiche nomme sans style propre, refuse une icône absente', () => {
    const faults = (html: string) =>
      checkExamples(
        docOf(button(), {
          ...FRAGMENTS,
          'site/examples/outils/bouton.html': `<!-- exemple variantes : Un -->\n${html}`,
          'site/icons/add.svg': '<svg/>',
          'packages/design/icones/maillot.svg': '<svg/>',
        }),
      )
    expect(faults('<button class="ws-button ws-button--neutral">Un</button>')).toEqual([])
    expect(
      faults('<i class="ws-icon ws-icon--add"></i><i class="ws-icon ws-icon--maillot"></i>'),
    ).toEqual([])
    expect(faults('<i class="ws-icon ws-icon--mail"></i>')).toEqual([
      'site/examples/outils/bouton.html : aucune icône « mail » : la poser dans site/icons/ (site/icons/SOURCES.md)',
    ])
  })
})

describe('la lecture d’un fichier d’exemples', () => {
  it('donne chaque exemple : son nom, son titre, ses options et son HTML, sans marge', () => {
    const { fragments, faults } = readFragments(
      [
        '<!-- exemple variantes [ligne, chrome] : Les cinq',
        '     variantes -->',
        '<button>Un</button>',
        '',
        '<!-- Survol -->',
        '<button>Deux</button>',
        '',
        '<!-- exemple app [app, hauteur 560] : Dans l’app -->',
        '<p>Trois</p>',
        '',
      ].join('\n'),
    )
    expect(faults).toEqual([])
    expect(fragments).toEqual([
      {
        name: 'variantes',
        title: 'Les cinq variantes',
        options: ['ligne', 'chrome'],
        code: '<button>Un</button>\n\n<!-- Survol -->\n<button>Deux</button>',
      },
      { name: 'app', title: 'Dans l’app', options: ['app'], height: 560, code: '<p>Trois</p>' },
    ])
  })
})
