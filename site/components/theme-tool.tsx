'use client'
// L'outil à deux couleurs (récits 42 à 44) : deux couleurs entrent, le Thème résolu sort, calculé dans
// le navigateur par la fonction publique du paquet, la seule règle qui existe (ADR 0006).
//
// Rien de ce qu'on y saisit ne sort de la page : aucun formulaire à envoyer, ni adresse, ni stockage, ni
// requête. Les cadres reçoivent le Thème par message (`FrameTheme`).
import { type ComponentProps, type ReactNode, useId, useMemo, useState } from 'react'
import { writtenRatio } from '../../chaine/contrast.ts'
import { contrast, isHex } from '../../packages/design/src/theme/contrast.ts'
import { deriveTheme, type ResolvedTheme } from '../../packages/design/src/theme/index.ts'
import { type ComputedTheme, themeRoles, themeVariables } from '../lib/theme.ts'
import { typeset } from '../lib/typeset.ts'
import { Copy, Frame } from './example-frame.tsx'
import { PairSample, Swatches } from './foundations/swatches.tsx'

/** Une saisie telle que le Champ couleur la lit : sans espace autour, et avec son dièse. */
const read = (text: string) => {
  const trimmed = text.trim()
  return trimmed === '' || trimmed.startsWith('#') ? trimmed : `#${trimmed}`
}

type Icons = Record<
  'error' | 'warning' | 'info' | 'check' | 'close' | 'chevron' | 'unfold',
  ReactNode
>

function ColorField({
  label,
  text,
  swatch,
  onChange,
  icons,
}: {
  label: string
  text: string
  /** La dernière couleur lisible : la pastille y reste pendant une saisie incomplète. */
  swatch: string
  onChange: (text: string) => void
  icons: Icons
}) {
  const id = useId()
  // L'erreur attend la sortie du champ, et disparaît dès que la saisie est corrigée (Fiche Champ).
  const [left, setLeft] = useState(false)
  const invalid = left && !isHex(read(text))
  return (
    <div className="tool-field">
      <label htmlFor={id}>{label}</label>
      <div>
        <input
          type="color"
          aria-label={`Nuancier de ${label}`}
          value={swatch}
          onChange={(e) => onChange(e.target.value)}
        />
        <input
          id={id}
          type="text"
          size={9}
          required
          autoComplete="off"
          spellCheck={false}
          value={text}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-erreur` : undefined}
          onChange={(e) => {
            onChange(e.target.value)
            if (isHex(read(e.target.value))) setLeft(false)
          }}
          onBlur={() => setLeft(true)}
        />
      </div>
      {invalid && (
        <p id={`${id}-erreur`} className="tool-field__error">
          {icons.error}
          Cette couleur n’est pas un code hexadécimal : écrivez-la sous la forme #1a2b3c.
        </p>
      )}
    </div>
  )
}

export interface ThemeToolProps {
  /** Les Thèmes de référence d'où partir ; le premier est celui de départ. */
  references: { id: string; name: string; input: { color1: string; color2: string } }[]
  /** Ce que la source dit de chaque rôle. */
  roles: { role: string; description: string }[]
  /** Les paires déclarées ; `fixed` : la couleur d'un fond du Socle. */
  pairs: { foreground: string; background: string; fixed?: string; min: number }[]
  previews: ComponentProps<typeof Frame>[]
  icons: Icons
}

export function ThemeTool({ references, roles, pairs, previews, icons }: ThemeToolProps) {
  const id = useId()
  const [start] = references
  const [colors, setColors] = useState<[string, string]>([
    start?.input.color1 ?? '',
    start?.input.color2 ?? '',
  ])
  const [color1, color2] = [read(colors[0]), read(colors[1])]
  /** Les deux dernières couleurs lisibles, pour les pastilles. */
  const [readable, setReadable] = useState(colors)
  const change = (i: 0 | 1) => (text: string) => {
    const replaced = (pair: [string, string], value: string): [string, string] =>
      i === 0 ? [value, pair[1]] : [pair[0], value]
    setColors((pair) => replaced(pair, text))
    const value = read(text)
    if (isHex(value)) setReadable((pair) => replaced(pair, value.toLowerCase()))
  }
  const theme = useMemo(
    () => (isHex(color1) && isHex(color2) ? deriveTheme(color1, color2) : undefined),
    [color1, color2],
  )
  const reference = references.find(
    ({ input }) => input.color1 === theme?.color1 && input.color2 === theme.color2,
  )
  return (
    <div className="tool" data-pagefind-ignore>
      <div className="tool__inputs">
        <ColorField
          label="Couleur principale"
          text={colors[0]}
          swatch={readable[0]}
          onChange={change(0)}
          icons={icons}
        />
        <ColorField
          label="Couleur secondaire"
          text={colors[1]}
          swatch={readable[1]}
          onChange={change(1)}
          icons={icons}
        />
        <div className="tool-field">
          <label htmlFor={`${id}-depart`}>Partir d’un Thème de référence</label>
          <span className="site-theme__control">
            <select
              id={`${id}-depart`}
              value={reference?.id ?? ''}
              onChange={(e) => {
                const input = references.find((r) => r.id === e.target.value)?.input
                if (!input) return
                setColors([input.color1, input.color2])
                setReadable([input.color1, input.color2])
              }}
            >
              <option value="" disabled>
                Vos couleurs
              </option>
              {references.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
            {icons.unfold}
          </span>
        </div>
      </div>
      <p className="fd-note">
        Ces couleurs restent dans cette page : elles ne sont ni enregistrées, ni envoyées, ni
        écrites dans son adresse.
      </p>
      <noscript>
        <p className="site-notice" data-tone="warning">
          Le calcul se fait dans votre navigateur : il demande JavaScript.
        </p>
      </noscript>
      <p role="status" className="tool__status">
        {theme
          ? `Thème résolu de ${theme.color1} et ${theme.color2}, ${countOf(theme.warnings.length)}.`
          : 'Le Thème résolu se calcule dès que les deux couleurs sont lisibles.'}
      </p>
      {theme && (
        <Result theme={theme} roles={roles} pairs={pairs} previews={previews} icons={icons} />
      )}
    </div>
  )
}

const countOf = (n: number) =>
  n === 0 ? 'aucun avertissement' : `${n}\u00a0avertissement${n > 1 ? 's' : ''}`

/** Ce que la règle a fait d'un cas limite, sans que ce soit un avertissement. */
const notesOf = ({ chromeIsFallback, accentNearWhite }: ResolvedTheme) => [
  ...(chromeIsFallback
    ? [
        'Aucune des deux couleurs ne tient le blanc à 4,5:1 : le chrome prend le neutre foncé du Socle.',
      ]
    : []),
  ...(accentNearWhite
    ? [
        'L’accent est presque blanc : il ne sert que sur le chrome, et le trait oblique prend la couleur du chrome.',
      ]
    : []),
]

function Result({
  theme,
  roles,
  pairs,
  previews,
  icons,
}: { theme: ResolvedTheme } & Omit<ThemeToolProps, 'references'>) {
  const values = themeRoles(theme)
  const byRole = new Map(values)
  const frameTheme = useMemo<ComputedTheme>(
    () => ({ variables: themeVariables(theme), colors: [theme.color1, theme.color2] }),
    [theme],
  )
  const notes = notesOf(theme)
  return (
    <>
      {theme.warnings.length > 0 && (
        <ul className="tool__notices" aria-label="Avertissements">
          {theme.warnings.map(({ code, message }) => (
            <li key={`${code}${message}`} className="site-notice" data-tone="warning">
              {icons.warning}
              <p>{typeset(message)}</p>
            </li>
          ))}
        </ul>
      )}
      {notes.length > 0 && (
        <ul className="tool__notices" aria-label="Ce que la règle a fait">
          {notes.map((note) => (
            <li key={note} className="site-notice">
              {icons.info}
              <p>{note}</p>
            </li>
          ))}
        </ul>
      )}

      <h3 className="site-subtitle">Des Composants sous ce Thème</h3>
      <div className="tool__previews">
        {previews.map((preview) => (
          <Frame key={preview.address} {...preview} theme={frameTheme} />
        ))}
      </div>

      <h3 className="site-subtitle">Les rôles</h3>
      <Swatches
        label="Les rôles du Thème résolu"
        swatches={roles.map(({ role, description }) => {
          const ink = byRole.get(`on-${role}`)
          return {
            token: role,
            value: byRole.get(role) ?? '',
            use: description,
            ...(ink ? { ink } : {}),
          }
        })}
      />

      <h3 className="site-subtitle">Les contrastes</h3>
      <div className="site-table" role="group" aria-label="Les contrastes" tabIndex={0}>
        <table aria-label="Les paires de contraste">
          <thead>
            <tr>
              <th scope="col">Rendu</th>
              <th scope="col">Rôle</th>
              <th scope="col">Sur</th>
              <th scope="col">Ratio</th>
              <th scope="col">Seuil</th>
              <th scope="col">Tient</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map(({ foreground, background, fixed, min }) => {
              const color = byRole.get(foreground) ?? ''
              const on = fixed ?? byRole.get(background) ?? ''
              const ratio = contrast(color, on)
              const holds = ratio >= min
              return (
                <tr key={`${foreground} ${background}`}>
                  <td>
                    <PairSample color={color} on={[on]} isText={min > 3} />
                  </td>
                  <td>
                    <code>{foreground}</code>
                  </td>
                  <td>
                    <code>{background}</code>
                  </td>
                  <td>{writtenRatio(ratio)}</td>
                  <td>{`${min}`.replace('.', ',')}:1</td>
                  <td>
                    <span className="fd-verdict" data-holds={holds}>
                      {holds ? icons.check : icons.close}
                      {holds ? 'Oui' : 'Ne tient pas'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <details className="site-example__detail" data-copy>
        <summary>
          {icons.chevron}
          Le Thème résolu en JSON
        </summary>
        <div>
          <div className="site-example__bar">
            <p>Tel que chaque Support l’enregistre</p>
            <Copy what="Thème" label="le Thème résolu en JSON" />
          </div>
          <pre className="site-code" tabIndex={0}>
            <code data-resolved-theme>{JSON.stringify(theme, null, 2)}</code>
          </pre>
        </div>
      </details>
    </>
  )
}
