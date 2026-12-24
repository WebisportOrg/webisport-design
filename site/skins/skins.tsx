// Les deux variantes d'habillage « Club-house » soumises à Victor (#79, #80), jetables : #85 retire ce
// dossier, `scripts/site-habillages.ts` et les trois appels qui le citent. Elles n'existent que dans
// un build fait avec `SITE_SKINS=1` (`pnpm site:habillages`) : le site publié n'en porte rien.
//
// Une variante est une feuille posée par-dessus `site.css`, sur trois pages seulement ; la structure
// des pages ne change pas. `?habillage=<variante>` la choisit, et le navigateur la garde.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { SKINNED_PAGES, SKINS } from './variants.ts'

export const SKINS_ENABLED = process.env.SITE_SKINS === '1'

const SCRIPT = `(() => {
  const asked = new URLSearchParams(location.search).get('habillage')
  if (asked) localStorage.setItem('habillage', asked)
  const skin = asked ?? localStorage.getItem('habillage') ?? '${SKINS[0][0]}'
  if (${JSON.stringify(SKINNED_PAGES.map(([, address]) => address))}.includes(location.pathname))
    document.documentElement.dataset.skin = skin
})()`

const readSkin = (file: string) => readFileSync(join(process.cwd(), 'skins', `${file}.css`), 'utf8')

export function SkinHead() {
  if (!SKINS_ENABLED) return null
  const css = [...SKINS.map(([skin]) => skin), 'switcher'].map(readSkin).join('\n')
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </>
  )
}

export function SkinSwitcher() {
  if (!SKINS_ENABLED) return null
  return (
    <aside className="skin-switcher" aria-label="Comparer les habillages">
      <p>Habillage</p>
      {SKINS.map(([skin, name]) => (
        <a key={skin} data-for={skin} href={`?habillage=${skin}`}>
          {name}
        </a>
      ))}
      <p>Page</p>
      {SKINNED_PAGES.map(([id, address, name]) => (
        <a key={id} href={address}>
          {name}
        </a>
      ))}
    </aside>
  )
}
