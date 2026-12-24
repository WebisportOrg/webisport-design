// La lecture d'une Fiche (couture de test n° 2 de la spec #78) : une Fiche en Markdown entre, un
// modèle de page sort. Les tests passent par des Fiches en mémoire, bâties comme celles de
// `coherence/`, puis sur toutes les vraies Fiches. Repris de Katalyx (`site/lib/fiche.test.ts`).
import { describe, expect, it } from 'vitest'
import { readDoc, sheets } from '../../coherence/doc.ts'
import { docOf, sheetOf } from '../../coherence/essai.ts'
import { readTags } from '../../coherence/exemples.ts'
import {
  type Block,
  inventory,
  readGlossary,
  readRules,
  readSheet,
  type SheetPage,
} from './sheet.ts'

const GITHUB = 'https://github.com/WebisportOrg/webisport-design/blob/v9.9.9/'
const read = (path: string, source: string) => readSheet(path, source, { github: GITHUB })

const BUTTON = 'nom: Bouton\nstatut: Spécifiée\nresume: Déclenche une action.'

/** Une Fiche de Bouton dont une seule rubrique porte `body`. */
const button = (section: string, body: string) =>
  read('outils/composants/bouton.md', sheetOf(BUTTON, [section], { [section]: body }))

const blocks = (page: SheetPage, section = 0): Block[] => page.sections[section]?.blocks ?? []
/** Le HTML du premier bloc de la seule rubrique. */
const html = (body: string) => {
  const [first] = blocks(button('Usage', body))
  return first?.type === 'html' ? first.html.trim() : undefined
}

describe('l’en-tête de la Fiche', () => {
  it('donne sa partie, sa sorte, son statut, ses plateformes, son Thème et sa source', () => {
    const page = read(
      'outils/composants/bouton.md',
      sheetOf(
        'nom: Bouton\nidentifiant: [Button]\nstatut: Spécifiée\nresume: Déclenche une action : enregistrer (#24).\nplateformes: [flutter, php]\ntheme: [chrome, dérivé]',
        ['Usage'],
      ),
    )
    expect(page).toMatchObject({
      part: 'outils',
      kind: 'composant',
      slug: 'bouton',
      address: '/outils/bouton/',
      source: `${GITHUB}docs/design-system/outils/composants/bouton.md`,
      name: 'Bouton',
      status: 'Spécifiée',
      summary: 'Déclenche une action\u00a0: enregistrer.',
      identifiers: ['Button'],
      platforms: ['flutter', 'php'],
      theme: ['chrome', 'dérivé'],
    })
  })

  it('donne la remplaçante d’une Fiche Dépréciée', () => {
    const page = read(
      'outils/composants/bouton.md',
      sheetOf('nom: Bouton\nstatut: Dépréciée\nresume: Un.\nremplacant: Lien', ['Usage']),
    )
    expect(page.replacement).toBe('Lien')
  })
})

describe('les rubriques', () => {
  it('suivent l’ordre de la Fiche, numérotées, avec l’ancre de GitHub', () => {
    const page = read(
      'outils/composants/bouton.md',
      sheetOf(BUTTON, ['Usage', 'À faire / À éviter', 'Jetons consommés']),
    )
    expect(page.sections.map((s) => [s.number, s.title, s.anchor])).toEqual([
      ['01', 'Usage', 'usage'],
      ['02', 'À faire / À éviter', 'à-faire--à-éviter'],
      ['03', 'Jetons consommés', 'jetons-consommés'],
    ])
  })

  it('découpent leur contenu en blocs : texte, sous-titre, tableau, code', () => {
    const page = button(
      'Usage',
      'Un paragraphe.\n\n### Un sous-titre\n\n| A | B |\n|---|---|\n| `a` | b |\n\n```html\n<button>\n```\n',
    )
    expect(blocks(page)).toEqual([
      { type: 'html', html: '<p>Un paragraphe.</p>\n' },
      { type: 'subtitle', title: 'Un sous-titre', anchor: 'un-sous-titre' },
      {
        type: 'table',
        table: { headers: ['A', 'B'], rows: [['<code>a</code>', 'b']], raw: [['a', 'b']] },
      },
      { type: 'code', language: 'html', code: '<button>' },
    ])
  })

  it('« Migration » est isolée des autres, sans numéro', () => {
    const page = read(
      'outils/composants/bouton.md',
      sheetOf(BUTTON, ['Usage', 'Migration'], { Migration: 'Il remplace `WhiteButton`.' }),
    )
    expect(page.sections.map((s) => s.title)).toEqual(['Usage'])
    expect(page.migration).toMatchObject({
      title: 'Migration',
      anchor: 'migration',
      blocks: [{ type: 'html', html: '<p>Il remplace <code>WhiteButton</code>.</p>\n' }],
    })
    expect(button('Usage', 'Texte.').migration).toBeUndefined()
  })
})

describe('le texte', () => {
  it('montre un mot entre chevrons, que le HTML prendrait pour une balise', () => {
    expect(html('Il se dit « Écusson du <Club> », à côté de son nom.')).toBe(
      '<p>Il se dit «\u00a0Écusson du &lt;Club&gt;\u00a0», à côté de son nom.</p>',
    )
  })
})

describe('les exemples', () => {
  it('une balise devient un bloc, à sa place dans la rubrique qu’elle illustre', () => {
    const page = button(
      'Variantes',
      'Avant.\n\n<!-- exemple bouton:variantes -->\n<!-- exemple bouton:tailles -->\n\nAprès.',
    )
    expect(blocks(page)).toEqual([
      { type: 'html', html: '<p>Avant.</p>\n' },
      { type: 'example', component: 'bouton', example: 'variantes' },
      { type: 'example', component: 'bouton', example: 'tailles' },
      { type: 'html', html: '<p>Après.</p>\n' },
    ])
  })

  it('la première de la Fiche donne l’aperçu', () => {
    const page = read(
      'outils/composants/bouton.md',
      sheetOf(BUTTON, ['Usage', 'Variantes', 'États'], {
        Variantes: '<!-- exemple bouton:variantes -->',
        États: '<!-- exemple bouton:etats -->',
      }),
    )
    expect(page.preview).toEqual({ component: 'bouton', example: 'variantes' })
    expect(button('Usage', 'Texte.').preview).toBeUndefined()
  })
})

describe('les règles', () => {
  it('sont extraites en données : sorte, niveau, vérificateurs, identifiant, énoncé capitalisé', () => {
    const page = button(
      'À faire / À éviter',
      [
        '- **À faire** · Floor · lint, relecture `icon-button-without-name` : nommer le `button`.',
        '- **À éviter** · Reflex · relecture `grey-button` : un secondaire gris.',
        '- **Règle** · Finish · relecture : une seule action principale.',
      ].join('\n'),
    )
    expect(blocks(page)).toEqual([
      {
        type: 'rules',
        rules: [
          {
            kind: 'À faire',
            level: 'Floor',
            checkers: 'lint, relecture',
            identifier: 'icon-button-without-name',
            html: 'Nommer le <code>button</code>.',
          },
          {
            kind: 'À éviter',
            level: 'Reflex',
            checkers: 'relecture',
            identifier: 'grey-button',
            html: 'Un secondaire gris.',
          },
          {
            kind: 'Règle',
            level: 'Finish',
            checkers: 'relecture',
            html: 'Une seule action principale.',
          },
        ],
      },
    ])
  })

  it('mêlées à des puces ordinaires, elles restent à leur place sans rien perdre', () => {
    const page = button(
      'Usage',
      '- Une puce avant.\n- **Règle** · Reflex · relecture : une règle.\n- Une puce après.',
    )
    expect(blocks(page)).toEqual([
      { type: 'html', html: '<ul>\n<li>Une puce avant.</li>\n</ul>\n' },
      {
        type: 'rules',
        rules: [{ kind: 'Règle', level: 'Reflex', checkers: 'relecture', html: 'Une règle.' }],
      },
      { type: 'html', html: '<ul>\n<li>Une puce après.</li>\n</ul>\n' },
    ])
  })

  it('les Floor de la Fiche sont résumées en À faire et À éviter', () => {
    const page = read(
      'outils/composants/bouton.md',
      sheetOf(BUTTON, ['Rédaction', 'À faire / À éviter'], {
        Rédaction:
          '- **Règle** · Floor · relecture : une règle.\n- **Règle** · Reflex · relecture : un défaut.',
        'À faire / À éviter':
          '- **À faire** · Floor · relecture : faire.\n- **À éviter** · Floor · lint `x` : éviter.\n- **À éviter** · Finish · relecture : soigner.',
      }),
    )
    expect(page.floor.do.map((r) => r.html)).toEqual(['Une règle.', 'Faire.'])
    expect(page.floor.avoid.map((r) => r.html)).toEqual(['Éviter.'])
  })
})

describe('les jetons', () => {
  it('un tableau entre balises devient un bloc de jetons, avec sa famille et ses valeurs brutes', () => {
    const page = button(
      'Jetons consommés',
      [
        '<!-- jetons:debut bouton-jetons -->',
        '| Jeton | Valeur | Emploi | Provenance |',
        '|---|---|---|---|',
        '| `chrome` | `#004aad` | le fond | ADR 0002 |',
        '<!-- jetons:fin -->',
        '',
        '| Autre |',
        '|---|',
        '| a |',
      ].join('\n'),
    )
    expect(blocks(page)).toEqual([
      {
        type: 'tokens',
        family: 'bouton-jetons',
        table: {
          headers: ['Jeton', 'Valeur', 'Emploi'],
          rows: [['<code>chrome</code>', '<code>#004aad</code>', 'le fond']],
          raw: [['chrome', '#004aad', 'le fond']],
        },
      },
      { type: 'table', table: { headers: ['Autre'], rows: [['a']], raw: [['a']] } },
    ])
  })

  it('les noms du Composant sur chaque plateforme viennent du tableau « Plateformes »', () => {
    const page = button(
      'Plateformes',
      '| Plateforme | Nom | Où vit le code |\n|---|---|---|\n| Flutter | `WSButton` | ici |\n| PHP | `.ws-button`, avec `.ws-button--quiet` | là |\n| React | — | là |',
    )
    expect(page.platformNames).toEqual([
      { platform: 'Flutter', name: 'WSButton' },
      { platform: 'PHP', name: '.ws-button' },
    ])
  })

  it('un nom React perd ses props et ses caractères échappés, une plateforme son Support', () => {
    const page = button(
      'Plateformes',
      `| Plateforme | Nom |\n|---|---|\n| PHP (tableau de bord) | \`.ws-tag\` |\n| React (Webigestion) | \`<Tag tint="blue" note={l'U13}>U13</Tag>\`, avec \`tint\` |`,
    )
    expect(page.platformNames).toEqual([
      { platform: 'PHP', name: '.ws-tag' },
      { platform: 'React', name: '<Tag>' },
    ])
  })
})

describe('ce qui est masqué au lecteur', () => {
  it.each([
    ['Le fond est blanc (ADR 0015).', 'Le fond est blanc.'],
    ['Le fond (ADR 0015 et 0016) est blanc.', 'Le fond est blanc.'],
    ['Deux choses (ADR 0004, 0006 et 0015) : l’une.', 'Deux choses\u00a0: l’une.'],
    ['Six secondes (arbitrage de Victor, #24).', 'Six secondes.'],
    ['Le voile (ADR 0016, amendement, #63).', 'Le voile.'],
    ['Le trait (amendement de l’ADR 0016, #63).', 'Le trait.'],
    ['Un lien (arbitrage de Victor, [#45](https://github.com/o/r/issues/45)).', 'Un lien.'],
    ['Le retrait (relevé sur le prototype de Webigestion, capture R1).', 'Le retrait.'],
    ['Les libellés (tranché par Victor, #21 ; conseil #18).', 'Les libellés.'],
    ['Un envoi (décision du propriétaire du produit, plugin-webisport#160).', 'Un envoi.'],
  ])('une parenthèse qui ne contient que des renvois : %s', (source, expected) => {
    expect(html(source)).toBe(`<p>${expected}</p>`)
  })

  it.each([
    'Il se lit (le nom suffit).',
    'Un message (arbitrage de Victor, #24 ; trois lignes montrent qu’on peut écrire long).',
    'Le chrome tient (4,5:1 au moins, ADR 0004).',
    'Une marge (Signature 1, ADR 0005).',
    'Un code (#1a2b3c).',
  ])('une parenthèse qui porte une information reste entière : %s', (source) => {
    expect(html(source)?.replaceAll('\u00a0', ' ')).toBe(`<p>${source}</p>`)
  })

  it('un renvoi écrit dans du code reste', () => {
    expect(html('Écrire `// levée (ADR 0015)` au-dessus.')).toBe(
      '<p>Écrire <code>// levée (ADR 0015)</code> au-dessus.</p>',
    )
  })

  it('un passage entre balises de provenance, dans un paragraphe ou en entier', () => {
    const page = button(
      'Usage',
      [
        'Quatre tailles.<!-- provenance:debut --> Le conseil en voulait cinq.<!-- provenance:fin --> La plus petite fait 24 px.',
        '',
        '<!-- provenance:debut -->',
        '',
        'Relevé dans les prototypes.',
        '',
        '<!-- provenance:fin -->',
        '',
        'La suite.',
      ].join('\n'),
    )
    expect(blocks(page)).toEqual([
      { type: 'html', html: '<p>Quatre tailles. La plus petite fait 24\u00a0px.</p>\n' },
      { type: 'html', html: '<p>La suite.</p>\n' },
    ])
  })

  it('les colonnes « Provenance » et « Source », et les pistes tranchées jusqu’au titre suivant', () => {
    const page = button(
      'Usage',
      [
        '| Convention | Valeur | Source |',
        '|---|---|---|',
        '| rayon | 4 px | ADR 0005 |',
        '',
        '### Tranché',
        '',
        'Histoire.',
        '',
        '### Pistes écartées',
        '',
        'Histoire encore.',
        '',
        '### L’échelle',
        '',
        'Gardé.',
      ].join('\n'),
    )
    expect(blocks(page)).toEqual([
      {
        type: 'table',
        table: {
          headers: ['Convention', 'Valeur'],
          rows: [['rayon', '4\u00a0px']],
          raw: [['rayon', '4 px']],
        },
      },
      { type: 'subtitle', title: 'L’échelle', anchor: 'léchelle' },
      { type: 'html', html: '<p>Gardé.</p>\n' },
    ])
  })
})

describe('la typographie française du texte montré', () => {
  it('pose les insécables et l’apostrophe typographique, sans toucher au code ni aux adresses', () => {
    const page = button(
      'Usage',
      "Il dit « OK » ; l'app l'écrit : `l'id : 1`, à 48 px.\n\n| A |\n|---|\n| Prêt ? 12 € |",
    )
    expect(blocks(page)).toEqual([
      {
        type: 'html',
        html: '<p>Il dit «\u00a0OK\u00a0»\u00a0; l’app l’écrit\u00a0: <code>l&#39;id : 1</code>, à 48\u00a0px.</p>\n',
      },
      {
        type: 'table',
        table: { headers: ['A'], rows: [['Prêt\u00a0? 12\u00a0€']], raw: [['Prêt ? 12 €']] },
      },
    ])
  })

  it('vaut pour le nom, le résumé, les titres et les règles, et l’ancre ne change pas', () => {
    const page = read(
      'outils/modeles/ecran.md',
      sheetOf("nom: Écran d'accès\nstatut: Prête\nresume: L'entrée : un mot.", ["L'état"], {
        "L'état": "- **Règle** · Reflex · relecture : l'état se dit.\n\n### Et l'autre",
      }),
    )
    expect(page).toMatchObject({
      name: 'Écran d’accès',
      summary: 'L’entrée\u00a0: un mot.',
      sections: [
        {
          title: 'L’état',
          anchor: 'létat',
          blocks: [
            { type: 'rules', rules: [{ html: 'L’état se dit.' }] },
            { type: 'subtitle', title: 'Et l’autre' },
          ],
        },
      ],
    })
  })
})

describe('les liens', () => {
  it('une Fiche mène à sa page, ancre comprise ; les règles à leur page ; le reste à GitHub', () => {
    const text = html(
      [
        '[Menu](menu.md), [Couleur](../../socle/fondations/couleur.md#accessibilité),',
        '[règles](../regles.md#floor), [ADR](../../../adr/0013-widgets.md), [inventaire](../inventaire.md),',
        '[glossaire](https://github.com/WebisportOrg/webisport-design/blob/main/GLOSSARY.md),',
        '[ticket](https://github.com/WebisportOrg/webisport-design/issues/26), [plus bas](#usage).',
      ].join('\n'),
    )
    expect([...(text ?? '').matchAll(/href="([^"]*)"/g)].map((m) => decodeURI(m[1] ?? ''))).toEqual(
      [
        '/outils/menu/',
        '/socle/couleur/#accessibilité',
        '/outils/toutes-les-regles/#floor',
        `${GITHUB}docs/adr/0013-widgets.md`,
        `${GITHUB}docs/design-system/outils/inventaire.md`,
        `${GITHUB}GLOSSARY.md`,
        'https://github.com/WebisportOrg/webisport-design/issues/26',
        '#usage',
      ],
    )
  })

  it('ceux des règles et des tableaux sont réécrits de même', () => {
    const page = button(
      'Usage',
      '- **Règle** · Reflex · relecture : voir le [Menu](menu.md).\n\n| A |\n|---|\n| [Menu](menu.md) |',
    )
    const text = JSON.stringify(blocks(page))
    expect(text).not.toContain('menu.md')
    expect(text.match(/\/outils\/menu\//g)).toHaveLength(2)
  })
})

describe('les règles d’une partie, en page entière', () => {
  it('chaque ligne de `regles.md` devient une règle, sous sa section, avec son introduction', () => {
    const page = readRules(
      'outils/regles.md',
      [
        '# Règles de la Gamme Outils',
        '',
        'Les règles propres aux Outils (ADR 0016).',
        '',
        '## Floor',
        '',
        '| Identifiant | Niveau | Vérificateur | Énoncé | Source |',
        '|---|---|---|---|---|',
        '| `axe-core` | Floor | test | Une page passe axe-core. | ADR 0009 |',
      ].join('\n'),
      { github: GITHUB },
    )
    expect(page).toMatchObject({
      part: 'outils',
      address: '/outils/toutes-les-regles/',
      title: 'Règles de la Gamme Outils',
      introduction: [{ type: 'html', html: '<p>Les règles propres aux Outils.</p>\n' }],
      sections: [
        {
          title: 'Floor',
          blocks: [
            {
              type: 'rules',
              rules: [
                {
                  kind: 'Règle',
                  level: 'Floor',
                  checkers: 'test',
                  identifier: 'axe-core',
                  html: 'Une page passe axe-core.',
                },
              ],
            },
          ],
        },
      ],
    })
  })
})

describe('l’inventaire des Fiches', () => {
  const INVENTORY = [
    '| Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |',
    '|---|---|---|---|---|---|---|',
    '| Composant | Bouton | `Button` | php | P1 | chrome | `WhiteButton` |',
    '| Composant | Infobulle | `Tooltip` | php | P2 | — | `title` |',
    '| Modèle | Affiche | — | — | P1 | — | `band` |',
    '| Composant | Rêve | `Dream` | php | P3 | — | — |',
  ].join('\n')

  it('range les Fiches et ajoute les P1 et P2 sans Fiche, « À venir », sans ce qu’elles remplacent', () => {
    const doc = docOf({
      'outils/inventaire.md': INVENTORY,
      'outils/composants/bouton.md': sheetOf(`${BUTTON}\nidentifiant: [Button]`, ['Usage']),
      'socle/fondations/couleur.md': sheetOf('nom: Couleur\nstatut: Prête\nresume: Les couleurs.', [
        'Rôle',
      ]),
    })
    expect(inventory(doc)).toEqual([
      {
        part: 'socle',
        kind: 'fondation',
        slug: 'couleur',
        name: 'Couleur',
        status: 'Prête',
        summary: 'Les couleurs.',
        address: '/socle/couleur/',
      },
      {
        part: 'outils',
        kind: 'composant',
        slug: 'bouton',
        name: 'Bouton',
        status: 'Spécifiée',
        summary: 'Déclenche une action.',
        address: '/outils/bouton/',
      },
      {
        part: 'outils',
        kind: 'composant',
        slug: 'infobulle',
        name: 'Infobulle',
        status: 'À venir',
        summary: '',
        priority: 'P2',
      },
      {
        part: 'outils',
        kind: 'modele',
        slug: 'affiche',
        name: 'Affiche',
        status: 'À venir',
        summary: '',
        priority: 'P1',
      },
    ])
  })
})

describe('le Glossaire', () => {
  it('lit chaque terme avec sa définition, son « à éviter » et sa section, « Mots exclus » compris', () => {
    const terms = readGlossary(
      '# Titre\n\nIntroduction.\n\n## Structure\n\n**Socle** :\nCe qui vaut pour tout Support (ADR 0003).\n_Avoid_: base, noyau\n\n## Mots exclus\n\n**Badge** : recouvrait trois choses.\n',
      { github: GITHUB },
    )
    expect(terms).toEqual([
      {
        section: 'Structure',
        name: 'Socle',
        anchor: 'socle',
        definition: 'Ce qui vaut pour tout Support.',
        plain: 'Ce qui vaut pour tout Support.',
        avoid: 'base, noyau',
      },
      {
        section: 'Mots exclus',
        name: 'Badge',
        anchor: 'badge',
        definition: 'Recouvrait trois choses.',
        plain: 'Recouvrait trois choses.',
      },
    ])
  })
})

describe('les vraies Fiches de la doc', () => {
  const doc = readDoc()
  const all = sheets(doc)

  it('se lisent toutes, chacune avec ses rubriques', () => {
    expect(all.length).toBeGreaterThanOrEqual(64)
    for (const s of all) {
      const page = read(s.chemin, s.contenu)
      expect(page.name, s.chemin).not.toBe('')
      expect(page.sections.length, s.chemin).toBeGreaterThan(5)
    }
  })

  it('montrent chaque exemple que leurs balises citent', () => {
    for (const s of all) {
      const shown = read(s.chemin, s.contenu).sections.flatMap((x) => x.blocks)
      expect(
        shown.flatMap((b) => (b.type === 'example' ? [`${b.component}:${b.example}`] : [])),
        s.chemin,
      ).toEqual(readTags(s.contenu).map((t) => `${t.component}:${t.example}`))
    }
  })

  /** Ce qu'aucune page ne doit montrer, avec un peu de texte autour pour retrouver le passage. */
  const FORBIDDEN = {
    'une règle en texte brut': /.{0,40}<strong>(?:Règle|À faire|À éviter)<\/strong> ·.{0,60}/g,
    'un arbitrage raconté':
      /.{0,60}(?:conseil d(?:u|&#39;agents du) ticket|proto\/|[OP]:l\.|GPT 6|Gemini).{0,60}/g,
    'une parenthèse de renvois': /.{0,60}\((?:ADR \d{4}|(?:arbitrage|tranché)[^;)]*#\d+)\).{0,30}/g,
    'un lien relatif': /href=\\"(?![a-z]+:|\/|#).{0,60}/g,
  }

  it('ne montrent ni règle en texte brut, ni arbitrage, ni renvoi seul, ni lien relatif', () => {
    const found = all.flatMap((s) => {
      const page = read(s.chemin, s.contenu)
      const shown = JSON.stringify([page.summary, page.sections, page.migration])
      return Object.entries(FORBIDDEN).flatMap(([what, pattern]) =>
        [...shown.matchAll(pattern)].map((m) => `${s.chemin} : ${what} : ${m[0]}`),
      )
    })
    expect(found).toEqual([])
  })

  it('l’inventaire a une entrée par Fiche, plus celles à venir des deux Gammes', () => {
    const entries = inventory(doc)
    expect(entries.filter((e) => e.address)).toHaveLength(all.length)
    const upcoming = entries.filter((e) => !e.address)
    expect(upcoming.some((e) => e.part === 'outils' && e.priority === 'P2')).toBe(true)
    expect(upcoming.some((e) => e.part === 'publication' && e.priority === 'P1')).toBe(true)
  })
})
