// Un exemple dans sa page (récits 27 à 32 et 36) : son cadre, puis son HTML à copier, et sa feuille
// repliée. Le code montré est celui de `site/examples/`, que le cadre rend.
import type { ReactNode } from 'react'
import type { Tag } from '../../coherence/exemples.ts'
import { type Example, exampleOf, THEMES } from '../lib/data.ts'
import { codeFor, frameAddress, showsIdentity } from '../lib/examples.ts'
import { GITHUB, type Part } from '../lib/sheet.ts'
import { ByIdentity, Copy, Frame, ThemePicker } from './example-frame.tsx'
import { Icon } from './icon.tsx'

const sizeOf = ({ options }: Example) =>
  options.includes('app') || options.includes('telephone')
    ? 'phone'
    : options.includes('large')
      ? 'large'
      : 'column'

function ExampleFrame({ part, tag, example }: { part: Part; tag: Tag; example: Example }) {
  return (
    <Frame
      address={frameAddress(part, tag.component, tag.example)}
      title={`Exemple : ${example.title}`}
      size={sizeOf(example)}
      height={example.height}
    />
  )
}

/** L'aperçu en tête de la page, et le sélecteur de Thème, qui vaut pour tous ses exemples. */
export function Preview({ part, tag }: { part: Part; tag: Tag }) {
  return (
    <>
      <ThemePicker themes={THEMES} chevron={<Icon name="expand_more" />} />
      <section className="site-preview" aria-label="Aperçu" data-pagefind-ignore>
        <ExampleFrame part={part} tag={tag} example={exampleOf(part, tag)} />
      </section>
    </>
  )
}

const Code = ({ code }: { code: string }) => (
  <pre className="site-code" tabIndex={0}>
    <code>{code}</code>
  </pre>
)

function Folded({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="site-example__detail">
      <summary>
        <Icon name="chevron_right" />
        {title}
      </summary>
      <div>{children}</div>
    </details>
  )
}

/** Un exemple, là où sa balise le pose. */
export function ExampleFigure({ part, tag }: { part: Part; tag: Tag }) {
  const example = exampleOf(part, tag)
  const { title, code, css, js, reused, options } = example
  return (
    <figure
      className="site-example"
      data-example={`${tag.component}:${tag.example}`}
      data-pagefind-ignore
    >
      <figcaption>
        <strong>{title}</strong>
        {options.includes('app') && (
          <span>
            La forme de l’app, à largeur de téléphone : une image de la Fiche en HTML, pas le widget
            Flutter.
          </span>
        )}
      </figcaption>
      <ExampleFrame part={part} tag={tag} example={example} />
      <div className="site-example__code">
        <div className="site-example__bar">
          <p>HTML</p>
          <Copy label={title} />
          {options.includes('large') && (
            <a
              href={frameAddress(part, tag.component, tag.example)}
              aria-label={`Ouvrir à sa taille\u00a0: ${title}`}
            >
              Ouvrir à sa taille
            </a>
          )}
        </div>
        {showsIdentity(code) ? (
          <ByIdentity
            webisport={<Code code={codeFor(code, 'webisport')} />}
            club={<Code code={codeFor(code, 'club')} />}
          />
        ) : (
          <Code code={code} />
        )}
      </div>
      <Folded title="Le CSS de cet exemple">
        <p>
          Il s’ajoute aux jetons des Outils et à{' '}
          <a href={`${GITHUB}site/examples/base.css`}>la base des exemples</a>
          {reused.length > 0 && ' ; il réemploie les feuilles de '}
          {reused.map(({ name, address }, i) => (
            <span key={name}>
              {i > 0 && (i === reused.length - 1 ? ' et ' : ', ')}
              <a href={address}>{name}</a>
            </span>
          ))}
          .
        </p>
        <Code code={css} />
      </Folded>
      {js && (
        <Folded title="Son JavaScript, là où le natif ne suffit pas">
          <Code code={js} />
        </Folded>
      )}
      <p className="site-example__note">
        Le paquet ne livre pas ce code : la Fiche fait foi, et chaque Support écrit le sien.
      </p>
    </figure>
  )
}
