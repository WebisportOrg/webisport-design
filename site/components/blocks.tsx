// Le rendu des blocs d'une Fiche, tels que le module de lecture les donne. Le HTML vient du texte des
// Fiches, converti au build : le site n'en écrit pas d'autre.
//
// Ajouter une sorte de bloc : un `case` de plus dans `RenderBlock`. Le visuel d'une Fondation se choisit
// par la famille de son tableau de jetons (`foundations/index.tsx`).
import type { CSSProperties } from 'react'
import { foundationOf, ruleAddress, term } from '../lib/data.ts'
import type { Block, Level, Part, Rule, Table } from '../lib/sheet.ts'
import { ExampleFigure } from './example.tsx'
import { visualOf } from './foundations/index.tsx'

/** Où la doc explique les trois niveaux. */
export const LEVELS_ADDRESS = '/socle/regles/#les-niveaux'

/** Du HTML tiré d'une Fiche. */
export const Prose = ({ html, as: As = 'div' }: { html: string; as?: 'div' | 'p' }) => (
  <As className="site-prose" dangerouslySetInnerHTML={{ __html: html }} />
)

/** Le niveau d'une règle, en Étiquette : une teinte de classement, sa définition au survol. */
export function LevelTag({ level }: { level: Level }) {
  return (
    <span
      className="site-level"
      data-level={level}
      title={`${level} : ${term(level)?.plain ?? ''}`}
    >
      {level}
    </span>
  )
}

/** Ce que veut dire le niveau, qui vérifie la règle et son identifiant, repliés (récits 19 et 21). */
function RuleDetail({ rule }: { rule: Rule }) {
  const address = rule.identifier && ruleAddress(rule.identifier)
  return (
    <details className="site-rule__detail">
      <summary>Niveau et vérification</summary>
      <p data-pagefind-ignore>
        {rule.level} : {term(rule.level)?.plain} <a href={LEVELS_ADDRESS}>Les niveaux de règle</a>
      </p>
      <p>
        Vérifiée par : {rule.checkers}.
        {rule.identifier && (
          <>
            {' '}
            Identifiant :{' '}
            {address ? (
              <a href={address}>
                <code>{rule.identifier}</code>
              </a>
            ) : (
              <code>{rule.identifier}</code>
            )}
            .
          </>
        )}
      </p>
    </details>
  )
}

export function Rules({
  rules,
  anchored = false,
}: {
  rules: Rule[]
  /** La page des règles : chaque règle a pour ancre son identifiant, montré d'emblée. */
  anchored?: boolean
}) {
  return (
    <ul className="site-rules">
      {rules.map((r) => (
        <li
          key={`${r.identifier}${r.html}`}
          className="site-rule"
          id={anchored ? r.identifier : undefined}
        >
          <p className="site-rule__head">
            <LevelTag level={r.level} />{' '}
            {anchored ? (
              <code>{r.identifier}</code>
            ) : (
              <span className="site-rule__kind">{r.kind}</span>
            )}
          </p>
          <Prose html={r.html} as="p" />
          <RuleDetail rule={r} />
        </li>
      ))}
    </ul>
  )
}

/** L'échantillon d'un jeton, d'après sa valeur et son nom (récit 34) ; rien pour une durée. */
function sampleOf(
  token: string,
  value: string,
): { kind: string; style: CSSProperties } | undefined {
  if (/^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i.test(value))
    return { kind: 'color', style: { backgroundColor: value } }
  // Les deux ombres du Socle se peignent par leur variable (`gradient-or-glow`).
  const shadow = /^shadow[-.](soft|hard)$/.exec(token)?.[1]
  if (shadow) return { kind: `shadow-${shadow}`, style: {} }
  if (/^(font|font-text|font-display)\b/.test(token) && /serif/.test(value))
    return { kind: 'text', style: { fontFamily: value } }
  const pixels = /^(\d+) px$/.exec(value)?.[1]
  if (!pixels) return undefined
  const size = `${pixels}px`
  if (/radius/.test(token)) return { kind: 'radius', style: { borderTopLeftRadius: size } }
  if (/font-size/.test(token)) return { kind: 'text', style: { fontSize: size } }
  if (/space|target|control-height/.test(token)) return { kind: 'length', style: { width: size } }
  return undefined
}

function TableOf({
  table,
  label,
  tokensOf,
}: {
  table: Table
  /** Le nom du tableau, que le clavier et le lecteur d'écran annoncent en le faisant défiler. */
  label: string
  /** La partie dont ce tableau liste les jetons. */
  tokensOf?: Part
}) {
  const value = table.headers.indexOf('Valeur')
  return (
    <div className="site-table" role="group" aria-label={`Tableau, ${label}`} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {table.headers.map((h, i) => (
              <th key={i} scope="col" dangerouslySetInnerHTML={{ __html: h }} />
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => {
            const raw = table.raw[i] ?? []
            const token = raw[0] ?? ''
            const address = tokensOf && foundationOf(tokensOf, token)
            const sample = tokensOf && value >= 0 ? sampleOf(token, raw[value] ?? '') : undefined
            return (
              <tr key={i}>
                {row.map((cell, j) => {
                  if (j === 0 && address)
                    return (
                      <td key={j}>
                        <a href={address} dangerouslySetInnerHTML={{ __html: cell }} />
                      </td>
                    )
                  if (j === value && sample)
                    return (
                      <td key={j}>
                        <span className="site-token">
                          <span
                            aria-hidden="true"
                            className="site-sample"
                            data-kind={sample.kind}
                            style={sample.style}
                          >
                            {sample.kind === 'text' && 'Aa'}
                          </span>
                          <span dangerouslySetInnerHTML={{ __html: cell }} />
                        </span>
                      </td>
                    )
                  return <td key={j} dangerouslySetInnerHTML={{ __html: cell }} />
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** Un bloc de la page. `part` est celle de la Fiche ; `title`, celui de sa rubrique. */
export function RenderBlock({
  block,
  part,
  title,
  anchored = false,
  subtitleLevel: Subtitle = 'h3',
}: {
  block: Block
  part: Part
  title: string
  anchored?: boolean
  /** Avant la première rubrique, un sous-titre suit le titre de la page : c'est un `h2`. */
  subtitleLevel?: 'h2' | 'h3'
}) {
  switch (block.type) {
    case 'html':
      return <Prose html={block.html} />
    case 'subtitle':
      return (
        <Subtitle id={block.anchor} className="site-subtitle">
          {block.title}
        </Subtitle>
      )
    case 'rules':
      return <Rules rules={block.rules} anchored={anchored} />
    case 'tokens': {
      const { Visual, replaces } = visualOf(block) ?? {}
      const props = { table: block.table, part, label: title }
      return (
        <>
          {Visual && <Visual {...props} />}
          {!replaces && <TableOf table={block.table} label={title} tokensOf={part} />}
        </>
      )
    }
    case 'table':
      return <TableOf table={block.table} label={title} />
    case 'code':
      return (
        <pre className="site-code" tabIndex={0}>
          <code>{block.code}</code>
        </pre>
      )
    case 'example':
      return <ExampleFigure part={part} tag={block} />
  }
}
