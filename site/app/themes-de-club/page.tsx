// Les Thèmes de Club (récits 41 à 44) : ce qu'un Club choisit, ce que la règle de dérivation en fait,
// l'outil qui l'appelle, et les Thèmes de référence. Écrit pour une personne d'après la Fiche Couleur et
// les ADR 0004, 0006 et 0015 ; chaque couleur vient des vecteurs du paquet.
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { frameOf, ThemeStyles } from '../../components/example.tsx'
import { Icon } from '../../components/icon.tsx'
import { PageSection, PageTitle, ReadingPage } from '../../components/reading-page.tsx'
import { ThemeTool } from '../../components/theme-tool.tsx'
import {
  type ReferenceTheme,
  referenceTheme,
  THEME_PAIRS,
  THEME_ROLES,
  THEMES,
} from '../../lib/data.ts'
import { GITHUB } from '../../lib/sheet.ts'
import { WEBISPORT } from '../../lib/theme.ts'

export const metadata: Metadata = { title: 'Thèmes de Club' }

const SECTIONS = {
  choice: { anchor: 'ce-qu-un-club-choisit', title: 'Ce qu’un Club choisit' },
  rule: { anchor: 'de-deux-couleurs-a-un-theme', title: 'De deux couleurs à un Thème' },
  tool: { anchor: 'essayer-deux-couleurs', title: 'Essayer deux couleurs' },
  cases: { anchor: 'les-cas-difficiles', title: 'Les cas difficiles' },
  supports: { anchor: 'dans-chaque-support', title: 'Dans chaque Support' },
}

const CHOSEN = [
  'Une couleur principale et une couleur secondaire. Leur ordre ne change rien.',
  'Son Écusson, posé tel quel.',
]
const GIVEN = [
  'Les polices, les tailles et l’espacement.',
  'Les gris, et les Couleurs de sujet : vert pour l’argent reçu, rose pour un retard.',
  'L’anneau de focus et le désactivé.',
  'La forme des Composants et la place des choses.',
]

/** L'exemple suivi pas à pas, puis celui dont aucune couleur ne fait un chrome. */
const FOLLOWED = 'jaune-bleu-nuit'
const FALLBACK = 'jaune-ciel'

const Chip = ({ color, ink, children }: { color: string; ink?: string; children?: ReactNode }) => (
  <span className="theme-chip" style={{ backgroundColor: color, color: ink }} aria-hidden="true">
    {children}
  </span>
)

/** Un Thème de référence en petit : le chrome et l'Écusson, un titre, un Bouton secondaire, un lien. */
function Miniature({ id }: { id: string }) {
  return (
    <div className="theme-mini" aria-hidden="true">
      <div>
        <span>
          <img
            src={`/exemples/images/${id === WEBISPORT ? 'embleme' : `ecusson-${id}`}.svg`}
            alt=""
            width={24}
          />
        </span>
        <span>Accueil</span>
        <span>Matchs</span>
      </div>
      <div>
        <p className="fd-title fd-title--marked">Samedi</p>
        <span className="theme-mini__button">Modifier</span>
        <span className="theme-mini__link">Voir</span>
      </div>
    </div>
  )
}

const Reference = ({ id, name, case: hardCase, input }: ReferenceTheme) => (
  <li data-theme={id}>
    <Miniature id={id} />
    <h3>{name}</h3>
    <p className="theme-inputs">
      <Chip color={input.color1} /> <span className="fd-value">{input.color1}</span>{' '}
      <Chip color={input.color2} /> <span className="fd-value">{input.color2}</span>
    </p>
    <p>{hardCase}</p>
  </li>
)

const SUPPORTS: [string, string][] = [
  [
    'Le tableau de bord',
    'Le Club saisit ses couleurs dans son formulaire, qui calcule le Thème résolu avec cette même règle et l’enregistre. Les écrans le reçoivent en variables.',
  ],
  [
    'Les apps',
    'Une Application de Club lit le Thème résolu, et garde le dernier lu. Avant la première lecture, elle emploie celui figé à sa construction.',
  ],
  [
    'Les E-mails du club',
    'Un en-tête blanc avec l’Écusson, un filet aux deux couleurs, un bouton au chrome.',
  ],
  [
    'Le Site public',
    'Ses couleurs viennent du Thème résolu ; on n’en choisit aucune en rédigeant.',
  ],
  [
    'Webigestion et ce site',
    'À l’identité Webisport, qui passe par la même règle : le bleu fait le chrome, le rouge l’accent.',
  ],
]

export default function ClubThemes() {
  const { input, theme } = referenceTheme(FOLLOWED)
  const fallback = referenceTheme(FALLBACK)
  return (
    <ReadingPage
      current="/themes-de-club/"
      toc={Object.values(SECTIONS).map((s) => [s.anchor, s.title])}
      head={
        <>
          <PageTitle
            title="Thèmes de Club"
            summary="Un Club donne deux couleurs et son Écusson. Le design system en calcule un Thème résolu, lisible partout, et ses écrans, ses e-mails et son site se reconnaissent comme les siens."
          />
          <p className="home-actions">
            <a className="site-button" data-variant="primary" href={`#${SECTIONS.tool.anchor}`}>
              Essayer deux couleurs
            </a>
          </p>
        </>
      }
    >
      <ThemeStyles />
      <PageSection section={SECTIONS.choice}>
        <div className="site-floor__columns">
          {(
            [
              ['Le Club choisit', 'check', CHOSEN],
              ['Le design system garde', 'lock', GIVEN],
            ] as const
          ).map(([title, icon, items]) => (
            <div key={title}>
              <h3 className="site-floor__title">{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <Icon name={icon} />
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="site-text">
          C’est ce partage qui permet à un Club de changer de couleurs un soir, sans que personne ne
          relise ses écrans.
        </p>
      </PageSection>

      <PageSection section={SECTIONS.rule}>
        <p className="site-text">
          Prenons le Thème de référence « {referenceTheme(FOLLOWED).name} ». Le Club a saisi son
          jaune <Chip color={input.color1} /> en premier, puis son bleu nuit{' '}
          <Chip color={input.color2} />.
        </p>
        <ol className="theme-steps">
          <li>
            <Chip color={theme.chrome} ink={theme.onChrome}>
              Aa
            </Chip>
            <p>
              <strong>La plus foncée fait le chrome</strong> : la navigation, l’en-tête, le Bouton
              principal. Peu importe l’ordre de la saisie. La règle y pose l’encre qui se lit le
              mieux.
            </p>
          </li>
          <li>
            <Chip color={theme.accent} ink={theme.onAccent}>
              Aa
            </Chip>
            <p>
              <strong>L’autre fait l’accent</strong>, par touches : le trait oblique, l’entrée
              active du menu, les bandes. Un jaune en grand fatiguerait l’œil.
            </p>
          </li>
          <li>
            <Chip color={theme.themeTint} ink={theme.coloredText}>
              Aa
            </Chip>
            <p>
              <strong>Un texte coloré et une teinte pâle</strong> en descendent, pour les liens, les
              Boutons secondaires et ce qui est choisi. Le texte fonce jusqu’à tenir 4,5:1 sur
              chacun des fonds clairs où il se pose.
            </p>
          </li>
          <li>
            <span className="theme-chips">
              <Chip color={theme.chrome} />
              <Chip color={theme.themeSeries2} />
              <Chip color={theme.themeSeries3} />
            </span>
            <p>
              <strong>Trois séries</strong> servent aux graphiques, du chrome au plus clair.
            </p>
          </li>
          <li>
            <span className="theme-chips">
              <Chip color={fallback.input.color1} />
              <Chip color={fallback.input.color2} />
              <Chip color={fallback.theme.chrome} ink={fallback.theme.onChrome}>
                Aa
              </Chip>
            </span>
            <p>
              <strong>Un repli quand il le faut.</strong> Un jaune et un ciel ne portent pas de
              texte blanc : le chrome prend le gris foncé du Socle, et les couleurs du Club restent
              dans l’accent et les teintes.
            </p>
          </li>
        </ol>
        <p className="site-text">
          La règle avertit d’une couleur presque grise ou blanche, de deux couleurs trop proches, et
          d’une teinte voisine de celle des erreurs. Elle ne refuse jamais les couleurs d’un Club.
          Le détail est dans la Fiche <a href="/socle/couleur/#le-thème-de-club">Couleur</a> et dans{' '}
          <a href={`${GITHUB}packages/design/src/theme/derive-theme.ts`}>son code</a>.
        </p>
      </PageSection>

      <PageSection section={SECTIONS.tool}>
        <ThemeTool
          references={[
            ...THEMES.filter((t) => t.id === FOLLOWED),
            ...THEMES.filter((t) => t.id !== FOLLOWED && t.id !== WEBISPORT),
            ...THEMES.filter((t) => t.id === WEBISPORT),
          ].map(({ id, name, input: colors }) => ({ id, name, input: colors }))}
          roles={THEME_ROLES}
          pairs={THEME_PAIRS}
          previews={[
            frameOf('outils', { component: 'accueil', example: 'tableau-de-bord' }),
            frameOf('outils', { component: 'bouton', example: 'variantes' }),
            frameOf('outils', { component: 'onglets', example: 'vue' }),
            frameOf('outils', { component: 'puces-de-filtre', example: 'choix-unique' }),
            frameOf('outils', { component: 'etapes', example: 'dans-l-ordre' }),
            frameOf('outils', { component: 'enveloppe', example: 'app' }),
          ]}
          icons={{
            error: <Icon name="error" size={16} />,
            warning: <Icon name="warning" />,
            info: <Icon name="info" />,
            check: <Icon name="check" size={16} />,
            close: <Icon name="close" size={16} />,
            chevron: <Icon name="chevron_right" />,
            unfold: <Icon name="expand_more" />,
          }}
        />
      </PageSection>

      <PageSection section={SECTIONS.cases}>
        <p className="site-text">
          Le design system se vérifie sur des Thèmes de référence, tous inventés : chacun éprouve un
          cas où la règle pourrait casser. Les pages des Composants montrent leurs exemples sous
          chacun.
        </p>
        <ul className="theme-references">
          {THEMES.map((t) => (
            <Reference key={t.id} {...t} />
          ))}
        </ul>
      </PageSection>

      <PageSection section={SECTIONS.supports}>
        <p className="site-text">
          Le Thème résolu se calcule une fois, à l’enregistrement. Un Support le lit et n’en dérive
          rien : ni les couleurs saisies, ni une nuance de plus.
        </p>
        <dl className="site-facts">
          {SUPPORTS.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="site-text">
          Pour brancher un écran : <a href="/bien-demarrer/tableau-de-bord/">le tableau de bord</a>{' '}
          ou <a href="/bien-demarrer/apps/">les apps</a>.
        </p>
      </PageSection>
    </ReadingPage>
  )
}
