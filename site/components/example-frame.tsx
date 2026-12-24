'use client'
// Ce qui bouge dans un exemple : le Thème choisi pour la page, l'iframe qui prend la hauteur de son
// contenu, et la copie du code. Sans JavaScript, tout montre l'identité Webisport.
import { type ReactNode, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { type FrameTheme, THEME_KEY, WEBISPORT } from '../lib/theme.ts'
import { NARROW } from '../lib/widths.ts'

// --- Le Thème de la page --------------------------------------------------------------------------

const listeners = new Set<() => void>()
let chosen: string | undefined

/** Le Thème gardé d'une page à l'autre ; aucun si le navigateur refuse de garder. */
function stored(): string | null {
  try {
    return localStorage.getItem(THEME_KEY)
  } catch {
    return null
  }
}

const currentTheme = () => {
  chosen ??= stored() ?? WEBISPORT
  return chosen
}

function chooseTheme(id: string) {
  chosen = id
  try {
    localStorage.setItem(THEME_KEY, id)
  } catch {
    // Le choix vaut alors pour cette page seulement.
  }
  for (const listener of listeners) listener()
}

const useTheme = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    currentTheme,
    () => WEBISPORT,
  )

export interface ThemeChoice {
  id: string
  name: string
  /** Le cas difficile qu'il représente. */
  case: string
}

/** Le sélecteur : il change tous les exemples de la page (récits 38 et 39). */
export function ThemePicker({ themes, chevron }: { themes: ThemeChoice[]; chevron: ReactNode }) {
  const id = useId()
  const theme = useTheme()
  const choice = themes.find((t) => t.id === theme)
  useEffect(() => {
    if (!choice) chooseTheme(WEBISPORT)
  }, [choice])
  const [identity, ...references] = themes
  return (
    <div className="site-theme" data-pagefind-ignore>
      <label htmlFor={id}>Thème des exemples</label>
      <span className="site-theme__control">
        <select
          id={id}
          value={theme}
          onChange={(e) => chooseTheme(e.target.value)}
          aria-describedby={`${id}-cas`}
        >
          {identity && <option value={identity.id}>{identity.name}</option>}
          <optgroup label="Thèmes de référence, fictifs">
            {references.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </optgroup>
        </select>
        {chevron}
      </span>
      <p id={`${id}-cas`}>{choice?.case}</p>
    </div>
  )
}

/** Ce qui dépend de l'identité que porte l'exemple : l'Emblème, ou l'Écusson d'un Club. */
export function ByIdentity({ webisport, club }: { webisport: ReactNode; club: ReactNode }) {
  return useTheme() === WEBISPORT ? webisport : club
}

/** Un visuel de la page sous le Thème choisi : les rôles viennent de `ThemeStyles` (`example.tsx`). */
export const Themed = ({ children }: { children: ReactNode }) => (
  <div className="site-themed" data-theme={useTheme()} data-pagefind-ignore>
    {children}
  </div>
)

// --- Le cadre -------------------------------------------------------------------------------------

/** La hauteur d'un cadre tant que son exemple n'a pas annoncé la sienne. */
const START = 160

export function Frame({
  address,
  title,
  phone = false,
  width: full,
  height: minimum,
  theme: given,
}: {
  address: string
  title: string
  /** À la largeur d'un téléphone. */
  phone?: boolean
  /** Sa vraie largeur, s'il se montre réduit à la colonne : un écran de bureau, une forme large. */
  width?: number | undefined
  height?: number | undefined
  /** Un Thème calculé dans la page, à la place de celui du sélecteur. */
  theme?: FrameTheme
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const chosenTheme = useTheme()
  const theme = given ?? chosenTheme
  const [scale, setScale] = useState(1)
  const reduced = scale < 1
  // La hauteur annoncée ne vaut que pour le cadre qui l'a mesurée. Celle qu'il prenait à l'étroit, avant
  // que la page ne soit active, peut arriver après le passage à sa vraie largeur : elle le garderait trop haut.
  const [measured, setMeasured] = useState<{ reduced: boolean; height: number }>()
  const height = measured?.reduced === reduced ? measured.height : (minimum ?? START)

  const send = () => frame.current?.contentWindow?.postMessage({ theme }, location.origin)
  useEffect(send, [theme])
  useEffect(() => {
    const listen = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.data?.example !== address) return
      if (typeof e.data.height === 'number') setMeasured({ reduced, height: e.data.height })
    }
    window.addEventListener('message', listen)
    return () => window.removeEventListener('message', listen)
  }, [address, reduced])
  useEffect(() => {
    if (!full || !box.current) return
    const observer = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? full
      setScale(width < NARROW ? 1 : Math.min(1, width / full))
    })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [full])

  return (
    <>
      <div
        ref={box}
        className="site-frame"
        data-size={phone ? 'phone' : full ? 'wide' : undefined}
        style={reduced ? { height: height * scale } : undefined}
      >
        <iframe
          // À une autre largeur, un cadre neuf : le précédent mesurait la sienne.
          key={reduced ? 'reduced' : 'full'}
          ref={frame}
          src={address}
          title={title}
          loading="lazy"
          onLoad={send}
          style={reduced ? { height, width: full, transform: `scale(${scale})` } : { height }}
        />
      </div>
      {/* Sans script, le cadre ne connaît pas la hauteur de son exemple : son adresse le montre entier. */}
      <noscript>
        <p className="site-frame__whole">
          Sans JavaScript, ce cadre peut couper l’exemple.{' '}
          <a href={address}>Ouvrir l’exemple entier</a>
        </p>
      </noscript>
    </>
  )
}

// --- La copie -------------------------------------------------------------------------------------

/** Copie le code du bloc qui le porte (`data-copy`). « Copié » attend le navigateur (`fake-success`). */
export function Copy({ label, what }: { label: string; what: 'HTML' | 'Code' | 'Thème' }) {
  const [state, setState] = useState<'ready' | 'copied' | 'refused'>('ready')
  useEffect(() => {
    if (state === 'ready') return
    const timer = setTimeout(() => setState('ready'), 3000)
    return () => clearTimeout(timer)
  }, [state])
  return (
    <>
      <button
        type="button"
        className="site-button"
        aria-label={`Copier ${what} : ${label}`}
        onClick={async (e) => {
          const code = e.currentTarget.closest('[data-copy]')?.querySelector('pre')
          try {
            await navigator.clipboard.writeText(code?.textContent ?? '')
            setState('copied')
          } catch {
            setState('refused')
          }
        }}
      >
        Copier
      </button>
      <span role="status">
        {state === 'copied' && `${what} copié`}
        {state === 'refused' && 'La copie a échoué : sélectionnez le code.'}
      </span>
    </>
  )
}
