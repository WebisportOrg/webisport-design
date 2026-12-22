// Les Planches du Socle (spec #15, ticket #18) : des pages HTML statiques, rendues depuis les
// sorties de la chaîne, sous l'identité Webisport et sous chaque Thème de référence. Elles servent
// au conseil d'agents et aux validations de Victor ; elles ne sont jamais comparées par capture.
// Repris de l'idée des Planches de Katalyx (`planches/construire.ts`), sans React ni Tailwind : le
// Socle n'a aucun Composant, une Planche montre des Fondations et des Signatures.
//
// Les valeurs viennent toutes de la chaîne, jamais d'une valeur écrite ici :
// - les variables `--ws-*` de chaque Gamme, `packages/design/outils.css` et `publication.css` ;
// - les jetons du Socle et les rôles du Thème de chaque Club, par `readSource` sur `tokens/`, dont
//   les `club-*.tokens.json` que la règle de dérivation a écrits ;
// - les drapeaux et les avertissements du Thème résolu, `packages/design/derivation/vecteurs.json` ;
// - les polices, `packages/design/polices/` ;
// - les tracés de l'identité et les glyphes métier, `packages/design/identite/` et `icones/`, posés à
//   côté de leurs sources du kit de marque (`../webisport-studio/`, s'il est là) et de Material
//   Symbols Rounded (chargée depuis Google Fonts) ; les gabarits de l'Écusson,
//   `packages/design/src/crest/templates.ts`.
//
// `pnpm planches` écrit le site dans `node_modules/.cache/planches/` ; `pnpm planches --captures`
// en fait aussi une capture PNG par page, entière, avec le Chrome du poste, dans le même dossier ;
// `pnpm planches --captures theme icones` s'en tient à ces pages.
import { execFile, execFileSync } from 'node:child_process'
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { contrastOf } from '../chaine/contrast.ts'
import { type Range, readSource, type Source, type Token } from '../chaine/lire.ts'
import { cssValue } from '../chaine/sorties.ts'
import {
  appIcon,
  lightBadge,
  splashScreen,
  storeFeatureGraphic,
  storeScreenshot,
} from '../packages/design/src/crest/templates.ts'

const REPO = join(import.meta.dirname, '..')
export const OUTPUT = join(REPO, 'node_modules/.cache/planches')
/** Le kit de marque actuel, d'où les tracés de l'identité sont relevés (lecture seule). */
const STUDIO = process.env.WEBISPORT_STUDIO ?? join(REPO, '..', 'webisport-studio')
const MASCOT = 'productions/2026-10-mascotte-presentation/build'
/** Les sources posées à côté des tracés, copiées dans `sources/` du site si le kit est là. */
const KIT_SOURCES: Record<string, string> = {
  'logo.png': 'brand/logos/logo.png',
  'emblem.png': 'brand/logos/emblem.png',
  'mascotte.html': `${MASCOT}/mascotte.html`,
}
/** Les anciens glyphes de l'app (WebisportIcons), posés à côté des nouveaux, s'ils sont là. */
const OLD_ICONS = join(REPO, '..', 'Applications', 'webisport', 'fonts', 'WebisportIcons.ttf')

interface ResolvedThemeEntry {
  id: string
  name: string
  input: { color1: string; color2: string }
  theme: {
    chrome: string
    onChrome: string
    accent: string
    onAccent: string
    coloredText: string
    themeTint: string
    themeTintStrong: string
    themeMark: string
    themeSeries2: string
    themeSeries3: string
    chromeIsFallback: boolean
    accentNearWhite: boolean
    warnings: { code: string; message: string }[]
  }
}

interface Context {
  source: Source
  themes: ResolvedThemeEntry[]
  /** La valeur CSS d'un jeton sous une permutation. */
  css: (name: string, range?: Range, club?: string) => string
  jeton: (name: string, range?: Range, club?: string) => Token
}

async function context(): Promise<Context> {
  const source = await readSource(join(REPO, 'tokens'))
  const vectors = JSON.parse(
    readFileSync(join(REPO, 'packages/design/derivation/vecteurs.json'), 'utf8'),
  ) as { themes: ResolvedThemeEntry[] }
  const token = (name: string, range: Range = 'outils', club = 'webisport') => {
    const j = source.appliquer({ gamme: range, club }).get(name)
    if (!j) throw new Error(`${name} : jeton absent de la source (${range}, ${club})`)
    return j
  }
  const css = (name: string, range: Range = 'outils', club = 'webisport') =>
    cssValue(token(name, range, club))
  return { source, themes: vectors.themes, css, jeton: token }
}

// --- Petits outils ------------------------------------------------------------------------------

const escapeText = (t: string) =>
  t.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const ratio = (before: string, backdrop: string) =>
  `${(Math.floor(contrastOf(before, backdrop) * 100) / 100).toFixed(2).replace('.', ',')}:1`

/** Une longueur de la chaîne (`1.1875rem`, `5px`) en pixels, telle que les Fiches l'écrivent. */
const pixels = (length: string) =>
  `${Number.parseFloat(length) * (length.endsWith('rem') ? 16 : 1)}`.replace('.', ',')

/** Le mélange de deux hex, `t` de la seconde (comme le `mix` des prototypes). */
function mix(a: string, b: string, t: number): string {
  const c = (h: string) => [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16))
  const [x, y] = [c(a), c(b)]
  return `#${x
    .map((v, i) =>
      Math.round(v * (1 - t) + (y[i] ?? 0) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`
}

/** L'encre du Socle qui contraste le plus sur un fond, pour l'Écusson fictif. */
const inkOn = (backdrop: string, lightOne: string, dark: string) =>
  contrastOf(lightOne, backdrop) >= contrastOf(dark, backdrop) ? lightOne : dark

/** Les rôles du Thème d'un Club, injectés comme le fera chaque Support depuis le Thème résolu. */
function injection(t: ResolvedThemeEntry): string {
  const r = t.theme
  return [
    `--ws-chrome:${r.chrome}`,
    `--ws-on-chrome:${r.onChrome}`,
    `--ws-accent:${r.accent}`,
    `--ws-on-accent:${r.onAccent}`,
    `--ws-colored-text:${r.coloredText}`,
    `--ws-theme-tint:${r.themeTint}`,
    `--ws-theme-tint-strong:${r.themeTintStrong}`,
    `--ws-theme-mark:${r.themeMark}`,
    `--ws-theme-series-2:${r.themeSeries2}`,
    `--ws-theme-series-3:${r.themeSeries3}`,
  ].join(';')
}

/** Un Écusson fictif, le bouclier des prototypes, aux deux couleurs saisies. Jamais un vrai. */
function crestOf(t: ResolvedThemeEntry, size: number, c: Context): string {
  const initials = t.name
    .replace(/[^\p{L} ]/gu, ' ')
    .split(/\s+/)
    .filter((m) => m.length > 2 || /^\p{Lu}/u.test(m))
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase())
    .join('')
  const backdrop = t.input.color1
  const ink = inkOn(backdrop, c.css('color.ink.light'), c.css('color.ink.dark'))
  return `<svg class="ecusson" width="${size}" height="${Math.round(size * 1.15)}" viewBox="0 0 40 46" role="img" aria-label="Écusson du club fictif ${escapeText(t.name)}"><path d="M20 1.5 L38 6.5 V22 C38 34 30 41 20 44.5 C10 41 2 34 2 22 V6.5 Z" fill="${backdrop}" stroke="${t.input.color2}" stroke-width="2.6"/><text x="20" y="27" text-anchor="middle" font-family="Fjalla One" font-size="14" fill="${ink}">${escapeText(initials)}</text></svg>`
}

/**
 * Les bandes diagonales (Signature 4), d'après `bands()` des prototypes : traits obliques à bouts
 * ronds, chacun suivi d'un point. La pente vient de `number.band-slope`.
 */
function bands(
  c: Context,
  w: number,
  h: number,
  colors: string[],
  n: number,
  thickness: number,
): string {
  const slope = Number(c.css('number.band-slope'))
  const strokes = Array.from({ length: n }, (_, i) => {
    const y = h * (0.12 + (0.74 * i) / Math.max(n - 1, 1))
    const x1 = w * (0.04 + 0.1 * (i % 2))
    const x2 = w * (0.58 + (0.12 * ((2 * i) % 3)) / 2)
    const y2 = y + (x2 - x1) * slope
    const color = colors[Math.floor((i * colors.length) / n)] ?? colors[0]
    return `<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${thickness}" stroke-linecap="round"/><circle cx="${(x2 + 1.5 * thickness).toFixed(1)}" cy="${(y2 + 0.45 * thickness).toFixed(1)}" r="${(0.55 * thickness).toFixed(1)}" fill="${color}"/>`
  })
  return `<svg class="bandes" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${strokes.join('')}</svg>`
}

const ICONS = {
  check: 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',
  alerte: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  croix:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5 13.6L15.6 17 12 13.4 8.4 17 7 15.6 10.6 12 7 8.4 8.4 7 12 10.6 15.6 7 17 8.4 13.4 12z',
  calendrier:
    'M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14z',
  mobile: 'M16 1H8a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm0 17H8V5h8z',
  personne: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z',
} as const
const icon = (name: keyof typeof ICONS, size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${ICONS[name]}"/></svg>`

/** Le trait oblique debout (Signature constante), au rôle `theme-mark` ; `section` : celui du Site public. */
const obliqueMark = (c: Context, section = false) => {
  const token = section ? 'dimension.band-marker-section' : 'dimension.band-marker'
  return `<span class="marqueur" aria-hidden="true" style="width:${c.css(`${token}-width`)};height:${c.css(`${token}-height`)};transform:skewX(${c.css('number.band-marker-skew')}deg)"></span>`
}

const arbitration = (j: Token) =>
  j.ext.arbitration ? ' <span class="arbitrer" title="valeur proposée">à arbitrer</span>' : ''

// --- Le gabarit des pages -----------------------------------------------------------------------

function page(title: string, range: Range, body: string): string {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeText(title)} · Planches du Socle</title>
<link rel="stylesheet" href="./${range}.css">
<style>
body { margin: 0; background: var(--ws-background); color: var(--ws-text); font-family: var(--ws-font-text); font-size: var(--ws-font-size-body); line-height: 1.5; }
main { padding: 32px; max-width: 1400px; }
h1, h2, h3, .fj { font-family: var(--ws-font-display); font-weight: 400; text-transform: uppercase; letter-spacing: 0; line-height: 1.1; }
h1 { font-size: var(--ws-font-size-title-1); margin: 0 0 8px; }
h2 { font-size: var(--ws-font-size-title-2); margin: 32px 0 12px; }
h3 { font-size: var(--ws-font-size-title-3); margin: 0 0 8px; }
a { color: var(--ws-colored-text); text-underline-offset: 3px; }
p.note { color: var(--ws-text-muted); max-width: 80ch; margin: 0 0 16px; }
.grille + p.note { margin-top: 16px; }
.grille { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
.grille.large { grid-template-columns: repeat(auto-fill, minmax(600px, 1fr)); gap: 32px 24px; }
.panneau { background: var(--ws-surface); border-radius: var(--ws-radius-card); box-shadow: var(--ws-shadow-soft); padding: 16px; }
.fond { min-width: 0; }
.fond .nom-theme { font-size: var(--ws-font-size-body); }
.bandes { overflow: visible; }
.cartes { display: grid; grid-template-columns: 1fr 1fr; gap: var(--ws-space-24); }
.carte { background: var(--ws-surface); border-radius: var(--ws-radius-card); box-shadow: var(--ws-shadow-soft); padding: var(--ws-space-24); min-width: 0; }
.carte.entiere { grid-column: 1 / -1; }
.carte h3, .titre { display: flex; align-items: center; gap: 9px; }
.nom-theme { font-size: var(--ws-font-size-caption); color: var(--ws-text-muted); margin: 0 0 8px; }
.avert { font-size: var(--ws-font-size-caption); color: var(--ws-text-muted); margin: 8px 0 0; }
.avert > svg { vertical-align: -1px; }
code, .hex { font-family: ui-monospace, monospace; font-size: 12px; text-transform: none; }
table { border-collapse: collapse; font-size: var(--ws-font-size-table); }
th { font-family: var(--ws-font-display); font-weight: 400; text-transform: uppercase; color: var(--ws-text-muted); text-align: left; border-bottom: 2px solid var(--ws-line-strong); padding: 6px 10px; }
td { border-bottom: 1px solid var(--ws-line); padding: 6px 10px; vertical-align: middle; }
table.serree { width: 100%; }
.serree th, .serree td { padding: 6px 4px; }
.serree th:nth-child(n+4) { text-align: right; }
.serree .pastille { width: 28px; }
td.num { font-family: var(--ws-font-display); font-variant-numeric: tabular-nums; text-align: right; }
.pastille { display: inline-block; width: 44px; height: 28px; border-radius: var(--ws-radius-control); border: 1px solid var(--ws-line); vertical-align: middle; }
.arbitrer { display: inline-block; vertical-align: middle; font-family: var(--ws-font-text); line-height: 16px; text-transform: none; font-size: 11px; font-weight: 600; color: var(--ws-warning); background: var(--ws-warning-tint); border: 1px solid currentColor; border-radius: var(--ws-radius-full); padding: 0 6px; }
.statut { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; font-size: var(--ws-font-size-caption); line-height: var(--ws-line-height-caption); padding: 4px 8px; border-radius: var(--ws-radius-control); white-space: nowrap; }
.etiquette { display: inline-block; font-weight: 600; font-size: var(--ws-font-size-caption); line-height: var(--ws-line-height-caption); padding: 4px 8px; border-radius: var(--ws-radius-control); white-space: nowrap; }
.bouton { display: inline-block; font-weight: var(--ws-font-weight-semibold); font-size: var(--ws-font-size-body-dense); line-height: var(--ws-line-height-body-dense); padding: 8px 12px; border-radius: var(--ws-radius-control); white-space: nowrap; }
.numbox { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; background: var(--ws-surface); border-radius: var(--ws-radius-control); font-family: var(--ws-font-display); font-variant-numeric: tabular-nums; text-transform: uppercase; }
.numbox.ombre { border: 1px solid var(--ws-line); box-shadow: var(--ws-shadow-hard); }
.numbox.date { background: var(--ws-background); }
.numbox.on { background: var(--ws-chrome); color: var(--ws-on-chrome); border-color: var(--ws-chrome); }
.marqueur { display: inline-block; flex: none; background: var(--ws-theme-mark); }
</style>
</head>
<body><main>
<h1>${escapeText(title)}</h1>
${body}
</main>
<script>document.fonts.ready.then(() => { document.documentElement.dataset.height = Math.ceil(document.querySelector('main').getBoundingClientRect().bottom) })</script>
</body>
</html>
`
}

/**
 * Un panneau par Thème : l'identité Webisport d'abord, puis chaque Thème de référence. `bare` pose
 * le rendu sur le fond de l'écran, en deux colonnes, quand il porte lui-même des Cartes.
 */
function byTheme(c: Context, render: (t: ResolvedThemeEntry) => string, bare = false): string {
  return `<div class="grille${bare ? ' large' : ''}">${c.themes
    .map(
      (t) => `<section id="${t.id}" class="${bare ? 'fond' : 'panneau'}" style="${injection(t)}">
<p class="nom-theme"><strong>${escapeText(t.name)}</strong> · saisies <span class="hex">${t.input.color1}</span> et <span class="hex">${t.input.color2}</span>${t.theme.chromeIsFallback ? ' · chrome de repli' : ''}${t.theme.accentNearWhite ? ' · accent quasi blanc' : ''}</p>
${render(t)}
${t.theme.warnings.map((a) => `<p class="avert">${icon('alerte', 12)} ${escapeText(a.message)}</p>`).join('')}
</section>`,
    )
    .join('\n')}</div>`
}

// --- Les Planches ---------------------------------------------------------------------------------

/** Les Couleurs de sujet (ADR 0015) : leur rôle, ce qu'elles disent et un exemple, jamais leur valeur. */
const SUBJECTS: {
  role: string
  name: string
  subject: string
  icon: keyof typeof ICONS
  example: string
  /** Aussi dans la Publication. */
  everywhere: boolean
}[] = [
  {
    role: 'success',
    name: 'Vert',
    subject: 'argent reçu, succès, présence',
    icon: 'check',
    example: 'Payé',
    everywhere: true,
  },
  {
    role: 'warning',
    name: 'Orange',
    subject: 'à traiter, reste à encaisser',
    icon: 'alerte',
    example: 'À traiter',
    everywhere: true,
  },
  {
    role: 'error',
    name: 'Rose',
    subject: 'en retard, refusé, erreur',
    icon: 'croix',
    example: 'En retard',
    everywhere: true,
  },
  {
    role: 'upcoming',
    name: 'Cyan',
    subject: 'à venir, programmé',
    icon: 'calendrier',
    example: 'Programmé',
    everywhere: false,
  },
  {
    role: 'online',
    name: 'Violet',
    subject: 'app et paiement en ligne',
    icon: 'mobile',
    example: 'App',
    everywhere: false,
  },
]

const TAGS = [
  { role: 'tag-blue', example: 'Éducateur' },
  { role: 'tag-indigo', example: 'Dirigeant' },
  { role: 'tag-teal', example: 'Arbitre' },
  { role: 'tag-sand', example: 'Bénévole' },
]
const tag = (role: string, text: string) =>
  `<span class="etiquette" style="color:var(--ws-${role});background:var(--ws-${role}-tint)">${text}</span>`
const neutralTag = (text: string) =>
  `<span class="etiquette" style="color:var(--ws-text);background:var(--ws-background)">${text}</span>`

function colorBoard(c: Context): string {
  const colors = [...c.source.appliquer({ gamme: 'outils', club: 'webisport' }).values()].filter(
    (j) => j.type === 'color' && j.nom.startsWith('color.'),
  )
  const lightBackground = c.css('color.neutral.0')
  const screenBackground = c.css('color.neutral.100')
  // Un calque translucide n'a pas de contraste à lui : il dépend de ce qu'il couvre.
  const contrast = (front: string, back: string, translucent: boolean) =>
    `<td class="num">${translucent ? '—' : ratio(front, back)}</td>`
  const lines = colors
    .map((j) => {
      const v = cssValue(j)
      const translucent = v.startsWith('rgba')
      return `<tr><td><span class="pastille" style="background:${v}"></span></td><td><code>${j.nom}</code>${arbitration(j)}</td><td class="hex">${v}</td>${contrast(v, lightBackground, translucent)}${contrast(v, screenBackground, translucent)}${contrast(c.css('color.ink.light'), v, translucent)}${contrast(c.css('color.ink.dark'), v, translucent)}</tr>`
    })
    .join('\n')
  const subjects = SUBJECTS.map(({ role, name, subject, icon: ic, example, everywhere }) => {
    const [ink, tint, solid] = [c.css(role), c.css(`${role}-tint`), c.css(`${role}-solid`)]
    return `<tr><td><strong>${name}</strong><br><code>${role}</code></td><td>${subject}</td>
<td><span class="statut" style="color:var(--ws-${role});background:var(--ws-${role}-tint)">${icon(ic, 14)} ${example}</span></td>
<td><span class="pastille" style="background:${tint}"></span> <span class="hex">${tint}</span></td>
<td><span class="pastille" style="background:${ink}"></span> <span class="hex">${ink}</span></td>
<td><span class="pastille" style="background:${solid}"></span> <span class="hex">${solid}</span></td>
<td class="num">${ratio(ink, tint)}</td><td class="num">${ratio(ink, lightBackground)}</td><td class="num">${ratio(ink, screenBackground)}</td><td class="num">${ratio(solid, lightBackground)}</td><td>${everywhere ? 'les deux' : 'Outils'}</td></tr>`
  }).join('\n')
  const tags = TAGS.map(({ role, example }) => {
    const [ink, tint] = [c.css(role), c.css(`${role}-tint`)]
    return `<tr><td><code>${role}</code></td><td>${tag(role, example)}</td><td><span class="pastille" style="background:${tint}"></span> <span class="hex">${tint}</span></td><td><span class="pastille" style="background:${ink}"></span> <span class="hex">${ink}</span></td><td class="num">${ratio(ink, tint)}</td></tr>`
  }).join('\n')
  const reds = byTheme(
    c,
    (t) => `<p style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0">
<span class="pastille" style="background:var(--ws-error-solid)"></span><span class="pastille" style="background:var(--ws-error)"></span><span class="hex">erreur, aplat et encre</span></p>
<p style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0 0">
<span class="pastille" style="background:${t.input.color1}"></span><span class="pastille" style="background:${t.input.color2}"></span><span class="hex">couleurs du Club</span></p>
<p style="margin:12px 0 0"><span class="statut" style="color:var(--ws-error);background:var(--ws-error-tint)">${icon('croix', 14)} Licence refusée</span></p>`,
  )
  return page(
    'Couleur',
    'outils',
    `<p class="note">Chaque couleur du Socle, avec son contraste sur la carte (<code>color.neutral.0</code>), sur le fond de l'écran (<code>color.neutral.100</code>), et celui des deux encres posées dessus. Les valeurs marquées « à arbitrer » sont des propositions de la source.</p>
<div class="panneau"><table><thead><tr><th></th><th>Jeton</th><th>Hex</th><th>Sur la carte</th><th>Sur le fond</th><th>Encre claire dessus</th><th>Encre foncée dessus</th></tr></thead><tbody>
${lines}
</tbody></table></div>
<h2>Les Couleurs de sujet : une couleur, un sujet</h2>
<p class="note">ADR 0015 : fixes, jamais prises au Club, toujours avec une icône et un mot. Le nom nu est l'encre, <code>-tint</code> le lavis, <code>-solid</code> l'aplat. L'encre tient 4,5:1 sur son lavis et sur les fonds clairs ; l'aplat tient 3:1 sur la Carte et ne porte jamais de texte.</p>
<div class="panneau"><table><thead><tr><th>Couleur</th><th>Sujet</th><th>Emploi</th><th>Lavis</th><th>Encre</th><th>Aplat</th><th>Encre sur lavis</th><th>Sur la Carte</th><th>Sur le fond</th><th>Aplat sur la Carte</th><th>Gammes</th></tr></thead><tbody>
${subjects}
</tbody></table></div>
<h2>Les teintes d'Étiquette</h2>
<p class="note">Quatre teintes de classement, dans les Outils, sans signification et sans icône. La valeur la plus courante d'une liste reste neutre.</p>
<div class="panneau"><table><thead><tr><th>Rôle</th><th>Emploi</th><th>Fond</th><th>Encre</th><th>Encre sur fond</th></tr></thead><tbody>
<tr><td>neutre</td><td>${neutralTag('Joueur')}</td><td><span class="pastille" style="background:${screenBackground}"></span> <span class="hex">${screenBackground}</span></td><td><span class="pastille" style="background:${c.css('text')}"></span> <span class="hex">${c.css('text')}</span></td><td class="num">${ratio(c.css('text'), screenBackground)}</td></tr>
${tags}
</tbody></table></div>
<h2>L'erreur face aux couleurs du Club</h2>
<p class="note">Récit 42 : l'erreur s'écarte du rouge <code>#da1212</code> et des rouges des Clubs. En haut l'erreur du Socle, dessous les deux couleurs saisies du Thème.</p>
${reds}
<h2>Filets et champs</h2>
<div class="panneau" style="display:flex;gap:24px;flex-wrap:wrap;align-items:start">
<label style="display:grid;gap:4px"><span>Champ à sa bordure (<code>field-border</code>, ${ratio(c.css('field-border'), lightBackground)} sur la Carte)</span><input style="font:inherit;padding:8px;border:1px solid var(--ws-field-border);border-radius:var(--ws-radius-control);background:var(--ws-surface)" value="Dupont"></label>
<label style="display:grid;gap:4px"><span>Séparateur (<code>line</code>, ${ratio(c.css('line'), lightBackground)})</span><span style="display:block;height:1px;background:var(--ws-line);width:200px"></span></label>
<label style="display:grid;gap:4px"><span>Texte secondaire (<code>text-muted</code>)</span><span style="color:var(--ws-text-muted)">Mis à jour il y a 3 min</span></label>
</div>`,
  )
}

/**
 * Un anneau : la part `value` (sur 1) de chaque série, l'une après l'autre, sur un rail à la Teinte du
 * Thème ; deux parts qui se touchent sont séparées par `space-2` de `surface` (Fiche Graphiques).
 */
function ring(parts: { color: string; value: number }[], size = 96): string {
  const r = 40
  const turn = 2 * Math.PI * r
  let start = 0
  const separators: string[] = []
  const arcs = parts.map(({ color, value }) => {
    const arc = `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="14" stroke-dasharray="${(value * turn).toFixed(2)} ${turn.toFixed(2)}" stroke-dashoffset="${(-start * turn).toFixed(2)}" transform="rotate(-90 50 50)"/>`
    separators.push(
      `<path d="M${50 + r - 8} 50h16" stroke="var(--ws-surface)" style="stroke-width:calc(var(--ws-space-2) * ${100 / size})" transform="rotate(${(start * 360 - 90).toFixed(2)} 50 50)"/>`,
    )
    start += value
    return arc
  })
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" style="flex:none"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--ws-theme-tint)" stroke-width="14"/>${arcs.join('')}${separators.join('')}</svg>`
}

/** Les Fondations de « Club-house » réunies sous un Thème : rôles, texte, sujets, séries, relief, trait. */
function themePanel(t: ResolvedThemeEntry, c: Context): string {
  const r = t.theme
  const surface = c.css('surface')
  const roles: [string, string, string?][] = [
    ['chrome', r.chrome, r.onChrome],
    ['accent', r.accent, r.onAccent],
    ['colored-text', r.coloredText],
    ['theme-mark', r.themeMark],
    ['theme-tint', r.themeTint, r.coloredText],
    ['theme-tint-strong', r.themeTintStrong, r.coloredText],
    ['theme-series-2', r.themeSeries2],
    ['theme-series-3', r.themeSeries3],
  ]
  const backdrops: [string, string][] = [
    ['surface', surface],
    ['background', c.css('background')],
    ...SUBJECTS.map(({ role }): [string, string] => [`${role}-tint`, c.css(`${role}-tint`)]),
    ['theme-tint', r.themeTint],
    ['theme-tint-strong', r.themeTintStrong],
  ]
  const cell = (tint: string, ink: string, solid: string, ic: keyof typeof ICONS, text: string) =>
    `<span style="display:flex;align-items:center;gap:6px;background:${tint};color:${ink};border-bottom:4px solid ${solid};padding:8px;font-size:var(--ws-font-size-detail);line-height:var(--ws-line-height-detail);font-weight:600">${icon(ic, 16)}${text}</span>`
  const others = c.css('field-border')
  const series = [
    { name: 'Seniors', color: r.chrome, value: 0.45 },
    { name: 'Jeunes', color: r.themeSeries2, value: 0.27 },
    { name: 'Vétérans', color: r.themeSeries3, value: 0.18 },
    { name: 'Autres', color: others, value: 0.1 },
  ]
  const title = (text: string) => `<h3>${obliqueMark(c)}${text}</h3>`
  return `<div class="cartes">
<div class="carte entiere">${title('Les rôles du Thème')}
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${roles
    .map(
      ([name, v, ink]) =>
        `<div style="line-height:16px"><span style="display:flex;align-items:center;margin-bottom:4px;padding:0 10px;height:40px;border-radius:var(--ws-radius-control);background:${v};color:${ink ?? 'transparent'};box-shadow:inset 0 0 0 1px var(--ws-line);font-weight:600">${ink ? 'Aa' : ''}</span><code style="font-size:11px">${name}</code><br><span class="hex" style="font-size:11px;color:var(--ws-text-muted)">${v}</span></div>`,
    )
    .join('')}</div></div>
<div class="carte">${title('Le texte coloré')}
<div style="display:grid;gap:4px">${backdrops
    .map(
      ([name, v]) =>
        `<span style="display:flex;justify-content:space-between;gap:4px;background:${v};color:${r.coloredText};box-shadow:inset 0 0 0 1px var(--ws-line);padding:4px 6px;font-size:11px;line-height:16px;font-weight:600"><span>${name}</span><span>${ratio(r.coloredText, v)}</span></span>`,
    )
    .join('')}</div></div>
<div class="carte">${title('Le Club et les sujets')}
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${cell(r.themeTint, r.coloredText, r.chrome, 'personne', 'Licenciés')}${SUBJECTS.map((s) => cell(`var(--ws-${s.role}-tint)`, `var(--ws-${s.role})`, `var(--ws-${s.role}-solid)`, s.icon, s.example)).join('')}</div>
<p style="display:flex;gap:4px;flex-wrap:wrap;margin:12px 0 0">${neutralTag('Joueur')}${TAGS.map((g) => tag(g.role, g.example)).join('')}</p></div>
<div class="carte entiere">${title('Les séries du Club')}
<div style="display:flex;gap:24px;align-items:center">
${ring(series)}
<div style="flex:1;min-width:0"><span style="display:flex;gap:var(--ws-space-2);height:16px">${series.map((s) => `<span style="flex:${s.value * 100};background:${s.color}"></span>`).join('')}</span>
<div style="display:grid;grid-template-columns:repeat(4,auto);gap:8px;margin-top:8px;font-size:var(--ws-font-size-detail);line-height:var(--ws-line-height-detail)">${series.map((s) => `<span><span style="display:inline-block;width:var(--ws-space-12);height:var(--ws-space-12);border-radius:var(--ws-radius-control);background:${s.color}"></span> ${s.name}<br><span class="fj" style="font-size:var(--ws-font-size-body)">${s.value * 100} %</span></span>`).join('')}</div></div>
<svg width="150" height="80" viewBox="0 0 150 80" aria-hidden="true" style="flex:none"><path d="M2 78h146" stroke="var(--ws-line)" stroke-width="1"/><path d="M4 66 32 52l28 6 28-28 28 6 30-26" fill="none" stroke="${r.chrome}" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 72l28-6 28-4 28-10 28-2 30-14" fill="none" stroke="${r.themeSeries2}" stroke-width="2.5" stroke-linejoin="round"/></svg></div>
<p class="avert">Sur la Carte : 1ʳᵉ série ${ratio(r.chrome, surface)}, 2ᵉ ${ratio(r.themeSeries2, surface)}, 3ᵉ ${ratio(r.themeSeries3, surface)} (barre ou anneau seulement, jamais en courbe).</p></div>
</div>`
}

function themeBoard(c: Context): string {
  return page(
    'Thème de Club',
    'outils',
    `<p class="note">Les Fondations de « Club-house » (ADR 0015 et 0016) sous l'identité Webisport et chaque Thème de référence : les rôles que calcule la règle de dérivation, le texte coloré sur chacun de ses neuf fonds, la Teinte du Thème à côté des Couleurs de sujet et des Étiquettes, et les séries d'un graphique. Chaque Carte est au relief doux, son titre au Titre 3 derrière le trait oblique (<code>theme-mark</code>).</p>
${byTheme(c, (t) => themePanel(t, c), true)}`,
  )
}

function reliefBoard(c: Context): string {
  const box = 'padding:24px;border-radius:var(--ws-radius-card);background:var(--ws-surface)'
  const line = 'display:flex;gap:32px;flex-wrap:wrap;align-items:flex-start'
  return page(
    'Relief',
    'outils',
    `<p class="note">ADR 0016 : un seul relief, neutre, le jeton <code>shadow-soft</code>, le même dans les deux Gammes et sous tout Thème : <span class="hex">${c.css('shadow-soft')}</span>. La Planche « Thème de Club » le montre sous chacun.</p>
<h2>Le relief doux</h2>
<div style="${line}">
<div style="${box};width:280px;box-shadow:var(--ws-shadow-soft)"><h3 class="titre">${obliqueMark(c)}Une Carte</h3>Sur le fond, le relief sans filet.</div>
<div style="${box};width:280px;height:116px;position:relative;box-shadow:var(--ws-shadow-soft)"><h3 class="titre">${obliqueMark(c)}Ce qui flotte</h3>
<div style="position:absolute;left:24px;top:64px;width:200px;background:var(--ws-surface);border:1px solid var(--ws-line);border-radius:var(--ws-radius-card);box-shadow:var(--ws-shadow-soft);padding:8px 16px">Sur une Carte, le même relief et un filet <code>line</code>.</div></div>
<div style="${box};width:280px"><h3 class="titre">${obliqueMark(c)}Sans relief</h3>Le même bloc, pour comparer.</div>
</div>
<h2>L'ombre dure</h2>
<p class="note">Sous les chiffres d'un match, ou le seul chiffre mis en avant d'un écran ; dans l'app, sous le score seulement. Elle ne se cumule pas avec le relief doux : <span class="hex">${c.css('shadow-hard')}</span>.</p>
<div style="${line};align-items:center">
<span class="numbox ombre on" style="width:52px;height:60px;font-size:var(--ws-font-size-title-1)">3</span><span class="fj">–</span><span class="numbox ombre" style="width:52px;height:60px;font-size:var(--ws-font-size-title-1)">1</span>
<span class="numbox" style="width:52px;height:60px"><span style="font-size:var(--ws-font-size-title-2);line-height:var(--ws-line-height-title-2)">12</span><span style="font-size:var(--ws-font-size-label);line-height:var(--ws-line-height-label)">Sam</span></span><span>Un jour, une date : en aplat, sans ombre.</span>
</div>`,
  )
}

function typographyBoard(c: Context): string {
  const scale = (range: Range, roles: string[][]) =>
    roles
      .map(([role, family, lineHeight]) => {
        const size = c.css(`font-size-${role}`, range)
        const lh = lineHeight ? c.css(`line-height-${lineHeight}`, range) : 'normal'
        const fj = family === 'display'
        return `<tr><td><code>font-size-${role}</code></td><td class="hex">${pixels(size)}${lineHeight ? ` / ${pixels(lh)}` : ''} px</td><td><div style="font-family:var(--ws-font-${family});font-size:${size};line-height:${lh};${fj ? 'text-transform:uppercase' : ''}">${fj ? 'US Exemple contre FC Fictif' : 'Les convocations du samedi sont envoyées aux familles.'}</div></td></tr>`
      })
      .join('\n')
  const tools = scale('outils', [
    ['display', 'display', 'display'],
    ['title-1', 'display', 'title-1'],
    ['title-2', 'display', 'title-2'],
    ['title-3', 'display', 'title-3'],
    ['label', 'display', 'label'],
    ['body', 'text', 'body'],
    ['body-dense', 'text', 'body-dense'],
    ['table', 'text', 'table'],
    ['detail', 'text', 'detail'],
    ['caption', 'text', 'caption'],
  ])
  const publication = scale('publication', [
    ['display', 'display', ''],
    ['title-1', 'display', ''],
    ['title-2', 'display', ''],
    ['title-3', 'display', ''],
    ['title-4', 'display', ''],
    ['body', 'text', 'body'],
    ['caption', 'text', ''],
  ])
  const people = [
    ['Lina Castel', 'Licence 25 401 118', 'U13', '200,00 €'],
    ['Gabriel Ferrand', 'Licence 25 401 204', 'Seniors', '1 120,00 €'],
  ]
  const amounts = ['1 280,00 €', '11 111,11 €', '904,50 €']
  return page(
    'Typographie',
    'outils',
    `<p class="note">Fjalla One en capitales par le style (Signature 1) pour les titres, les noms et les chiffres ; DM Sans pour le texte. Les tailles viennent des rôles de chaque Gamme.</p>
<h2>Gamme Outils</h2><div class="panneau"><table><tbody>${tools}</tbody></table></div>
<h2>Une cellule de Table</h2>
<p class="note">Le nom au corps (<code>font-size-body</code>), l'information secondaire au détail (<code>font-size-detail</code>), le reste au texte de Table ; 12 px en haut et en bas.</p>
<div class="panneau"><table style="width:560px;line-height:var(--ws-line-height-table)"><thead><tr><th>Licencié</th><th>Équipe</th><th style="text-align:right">Cotisation</th></tr></thead><tbody>${people
      .map(
        ([name, licence, team, amount]) =>
          `<tr><td style="padding:12px 10px"><span style="font-size:var(--ws-font-size-body);line-height:var(--ws-line-height-body);font-weight:600">${name}</span><br><span style="font-size:var(--ws-font-size-detail);line-height:var(--ws-line-height-detail);color:var(--ws-text-muted)">${licence}</span></td><td>${team}</td><td class="num">${amount}</td></tr>`,
      )
      .join('')}</tbody></table></div>
<h2>Le trait oblique devant un titre</h2>
<p class="note">ADR 0016 : debout, incliné de 18°, le même dans les deux Gammes. ${pixels(c.css('dimension.band-marker-width'))} × ${pixels(c.css('dimension.band-marker-height'))} px dans les Outils, ${pixels(c.css('dimension.band-marker-section-width'))} × ${pixels(c.css('dimension.band-marker-section-height'))} px devant un titre de section du Site public.</p>
<div class="panneau" style="display:flex;gap:48px;align-items:center;flex-wrap:wrap">
<span class="fj titre" style="font-size:var(--ws-font-size-title-3)">${obliqueMark(c)}Recouvrement des cotisations</span>
<span class="fj titre" style="font-size:var(--ws-font-size-title-2)">${obliqueMark(c)}Titre de section des Outils</span>
<span class="fj titre" style="font-size:${c.css('font-size-title-3', 'publication')}">${obliqueMark(c, true)}Le week-end, sur le Site public</span></div>
<h2>Gamme Publication (Site public)</h2>
<p class="note">La source ne porte encore qu'une échelle de Site public. Aucun rôle pour la vidéo 1080p, l'A4 ni la diapositive.</p>
<div class="panneau"><table><tbody>${publication}</tbody></table></div>
<h2>Chiffres qui s'alignent</h2>
<div class="panneau" style="display:flex;gap:48px">
<div><h3>DM Sans (sans <code>tnum</code>)</h3>${amounts.map((m) => `<div style="text-align:right;font-size:20px">${m}</div>`).join('')}</div>
<div><h3>Fjalla One, <code>tnum</code></h3>${amounts.map((m) => `<div style="text-align:right;font-size:20px;font-family:var(--ws-font-display);font-variant-numeric:tabular-nums">${m}</div>`).join('')}</div>
</div>`,
  )
}

/** Les Signatures dans un écran d'app : chrome, bandes, Écusson à cheval, coin de 24, trait, languette, score. */
function appScreen(t: ResolvedThemeEntry, c: Context): string {
  const rule = mix(t.theme.chrome, t.theme.onChrome, 0.28)
  const matches = [
    ['12', 'Sam', '15:00', 'US Exemple'],
    ['19', 'Sam', '10:30', 'AS Modèle'],
  ]
  return `<div style="background:var(--ws-background);border-radius:16px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--ws-line)">
<div style="position:relative;height:118px;background:var(--ws-chrome);color:var(--ws-on-chrome);padding:16px">
<div class="fj" style="font-size:24px">Matchs</div><div style="font-size:12px">Calendrier U13</div>
<div style="position:absolute;right:-6px;top:28px">${bands(c, 96, 70, [t.theme.accent, rule, rule], 3, 8)}</div>
<div style="position:absolute;left:16px;bottom:-26px;z-index:2">${crestOf(t, 48, c)}</div>
</div>
<div style="background:var(--ws-background);border-radius:0 24px 0 0;margin-top:-24px;position:relative;padding:60px 16px 16px">
<h3 class="titre">${obliqueMark(c)}Prochains matchs</h3>
<div style="display:flex;gap:8px;margin:0 0 12px"><span class="bouton" style="background:var(--ws-chrome);color:var(--ws-on-chrome);border-radius:var(--ws-radius-full)">Octobre</span><span class="bouton" style="background:var(--ws-surface);box-shadow:inset 0 0 0 1px var(--ws-line-strong);border-radius:var(--ws-radius-full)">Novembre</span></div>
${matches
  .map(
    (
      [day, sem, hour, adv],
      i,
    ) => `<div style="display:flex;gap:12px;align-items:center;background:var(--ws-surface);border-radius:var(--ws-radius-card);box-shadow:var(--ws-shadow-soft);padding:var(--ws-space-16);margin-bottom:var(--ws-space-16)">
<span class="numbox ${i === 0 ? 'on' : 'date'}" style="width:52px;height:60px"><span style="font-size:var(--ws-font-size-title-2);line-height:var(--ws-line-height-title-2)">${day}</span><span style="font-size:var(--ws-font-size-label);line-height:var(--ws-line-height-label)">${sem}</span></span>
<div><div class="fj" style="font-size:var(--ws-font-size-title-3)">${adv}</div><div style="font-size:var(--ws-font-size-detail);color:var(--ws-text-muted)">${hour} · Stade municipal</div><a href="#" style="color:var(--ws-colored-text);font-weight:600;font-size:var(--ws-font-size-detail);text-underline-offset:3px">Voir la convocation</a></div></div>`,
  )
  .join('')}
<div style="margin-top:12px"><div style="width:fit-content;background:var(--ws-chrome);color:var(--ws-on-chrome);border-radius:8px 8px 0 0;padding:6px 16px 2px" class="fj">J7</div><div style="border-top:4px solid var(--ws-chrome);background:var(--ws-surface);padding:10px;display:flex;justify-content:center;gap:12px;align-items:center"><span class="numbox ombre on" style="width:52px;height:60px;font-size:var(--ws-font-size-title-1)">3</span><span class="fj">–</span><span class="numbox ombre" style="width:52px;height:60px;font-size:var(--ws-font-size-title-1)">1</span></div></div>
</div>
<nav style="display:flex;background:var(--ws-chrome);color:var(--ws-on-chrome);height:56px">${[
    'Accueil',
    'Matchs',
    'Club',
  ]
    .map(
      (o, i) =>
        `<span class="fj" style="flex:1;display:flex;align-items:center;justify-content:center;font-size:12px;${i === 1 ? 'background:var(--ws-accent);color:var(--ws-on-accent)' : ''}">${o}</span>`,
    )
    .join('')}</nav>
</div>`
}

/** Les Signatures dans le tableau de bord : la Barre latérale au chrome, sans bandes, et une Carte. */
function dashboardScreen(t: ResolvedThemeEntry, c: Context): string {
  const entry = 'display:block;font-size:12px;line-height:16px;padding:6px 8px;margin:0 8px'
  return `<div style="display:flex;background:var(--ws-background);border-radius:8px;overflow:hidden;margin-top:12px;box-shadow:inset 0 0 0 1px var(--ws-line)">
<aside style="width:108px;flex:none;background:var(--ws-chrome);color:var(--ws-on-chrome);padding:12px 0">
<div style="padding:0 12px 8px">${crestOf(t, 30, c)}</div>
<span style="${entry}">Licenciés</span>
<span style="display:block;border-left:4px solid var(--ws-accent)"><span style="${entry};margin-left:4px;background:var(--ws-surface);color:var(--ws-colored-text);border-radius:var(--ws-radius-control);font-weight:600">Matchs</span></span>
<span style="${entry}">Boutique</span></aside>
<div style="flex:1;min-width:0;padding:16px"><div class="carte" style="padding:16px;font-size:13px"><h3 class="titre">${obliqueMark(c)}Cotisations</h3>
<a href="#" style="color:var(--ws-colored-text);font-weight:600;text-underline-offset:3px">Voir les paiements</a>
<p style="margin:8px 0 0;color:var(--ws-text-muted)">Texte coloré ${ratio(t.theme.coloredText, c.css('color.neutral.0'))} sur la Carte</p></div></div></div>`
}

function signaturesBoard(c: Context): string {
  const shown = byTheme(
    c,
    (
      t,
    ) => `<div style="position:relative;overflow:hidden;background:var(--ws-chrome);color:var(--ws-on-chrome);border-radius:8px;height:200px;padding:20px">
<div style="position:absolute;right:-116px;top:-10px">${bands(c, 220, 210, [t.theme.accent, t.theme.onChrome], 5, 16)}</div>
<div class="fj" style="position:relative;font-size:14px;margin-bottom:6px">Prochain match</div>
<div class="fj" style="position:relative;font-size:34px;line-height:1;max-width:60%">US Exemple<br>contre<br>FC Fictif</div>
<span class="numbox ombre" style="position:relative;margin-top:10px;padding:4px 10px;font-size:20px;color:var(--ws-text)">Sam. 12 · 15:00</span></div>`,
  )
  return page(
    'Signatures',
    'outils',
    `<p class="note">Les Signatures (ADR 0001, réécrites par l'ADR 0016) sous chaque Thème. Constantes : capitales condensées, chrome foncé et contenu clair, trait oblique devant un titre. De lieu : coin de 24 px sur le chrome, bandes diagonales, ombre dure sous le score. Pente des bandes ${c.css('number.band-slope').replace('.', ',')}, trait incliné de ${c.css('number.band-marker-skew').replace('-', '')}°, ombre dure de ${pixels(c.css('dimension.hard-shadow-x'))} et ${pixels(c.css('dimension.hard-shadow-y'))} px. L'app a son coin et ses bandes ; une page ordinaire du tableau de bord n'a ni l'un ni les autres.</p>
<h2>Direction « Club-house » : app et tableau de bord</h2>
${byTheme(c, (t) => `${appScreen(t, c)}${dashboardScreen(t, c)}`)}
<h2>Grandes bandes : le bloc en Affiche (Publication, écran de démarrage)</h2>
${shown}`,
  )
}

function crestBoard(c: Context): string {
  return page(
    'Écusson',
    'outils',
    `<p class="note">L'Écusson du Club (ici un bouclier fictif aux deux couleurs saisies) posé sur le chrome, à cheval sur le contenu, sur fond clair, et sur une pastille claire quand son fond ne le porte pas. Il n'est jamais recoloré, recadré, ombré ni placé dans les bandes.</p>
${byTheme(
  c,
  (t) => `<div style="display:flex;gap:16px;align-items:flex-end;flex-wrap:wrap">
<div style="background:var(--ws-chrome);padding:12px;border-radius:8px">${crestOf(t, 56, c)}</div>
<div style="background:var(--ws-chrome);padding:12px;border-radius:8px"><span style="display:inline-block;background:${c.css('color.neutral.0')};border-radius:var(--ws-radius-full);padding:6px;box-shadow:0 0 0 1px var(--ws-line)">${crestOf(t, 44, c)}</span></div>
<div style="background:var(--ws-surface);padding:12px;border:1px solid var(--ws-line);border-radius:8px">${crestOf(t, 56, c)}</div>
<div style="display:flex;gap:8px;align-items:flex-end">${[48, 32, 24, 16].map((s) => `<span style="text-align:center;font-size:11px;color:var(--ws-text-muted)">${crestOf(t, s, c)}<br>${s} px</span>`).join('')}</div>
</div>
<p class="avert">Contraste des couleurs saisies sur le chrome : ${ratio(t.input.color1, t.theme.chrome)} et ${ratio(t.input.color2, t.theme.chrome)} (un logotype est exempt de seuil ; la pastille sert quand son bord se perd).</p>`,
)}`,
  )
}

/** L'anneau double de focus (ADR 0009, conseil du ticket #18), dessiné comme dans un Support. */
const FOCUS =
  'outline:var(--ws-focus-width) solid var(--ws-focus);outline-offset:var(--ws-focus-offset);box-shadow:0 0 0 var(--ws-focus-offset) var(--ws-focus-backing)'

function interactionBoard(c: Context): string {
  const backgrounds = (t: ResolvedThemeEntry) => [
    ['carte', c.css('color.neutral.0')],
    ['fond', c.css('color.neutral.100')],
    ['chrome', t.theme.chrome],
    ['accent', t.theme.accent],
    ['teinte', t.theme.themeTint],
    ['teinte appuyée', t.theme.themeTintStrong],
  ]
  return page(
    'Focus et désactivé',
    'outils',
    `<p class="note">ADR 0009 : un anneau de focus de ${pixels(c.css('dimension.focus-width'))} px, décalé de ${pixels(c.css('dimension.focus-offset'))} px, dans un rôle fixe du Socle, jamais pris au Thème du Club : l'anneau <code>focus</code> et, dans le décalage, le contre-anneau <code>focus-backing</code> (conseil du ticket #18). Ci-dessous, les fonds où il se pose sous chaque Thème, un champ à sa bordure <code>field-border</code>, et des éléments focalisés à la Teinte du Thème, sur le chrome et sur l'accent. Les cibles : ${pixels(c.css('dimension.target-touch'))} px dans les apps, ${pixels(c.css('dimension.target-pointer'))} px sur le web. Le désactivé : fond <code>background</code>, texte <code>text-muted</code> et bordure tiretée <code>field-border</code>, jamais d'opacité.</p>
${byTheme(
  c,
  (
    t,
  ) => `<table class="serree"><thead><tr><th>Fond</th><th></th><th>Hex</th><th>Encre claire</th><th>Encre foncée</th></tr></thead><tbody>${backgrounds(
    t,
  )
    .map(
      ([name, v]) =>
        `<tr><td>${name}</td><td><span class="pastille" style="background:${v}"></span></td><td class="hex">${v}</td><td class="num">${ratio(c.css('color.ink.light'), v ?? '')}</td><td class="num">${ratio(c.css('color.ink.dark'), v ?? '')}</td></tr>`,
    )
    .join('')}</tbody></table>
<p style="display:flex;gap:8px;align-items:center;margin:12px 0 0;flex-wrap:wrap"><span class="bouton" style="background:var(--ws-chrome);color:var(--ws-on-chrome)">Principal</span><span class="bouton" style="background:var(--ws-theme-tint);color:var(--ws-colored-text)">Secondaire</span><span class="bouton" style="background:var(--ws-background);color:var(--ws-text-muted);outline:1px dashed var(--ws-field-border);outline-offset:-1px">Désactivé</span><span style="display:inline-flex;align-items:center;justify-content:center;width:${c.css('dimension.target-touch')};height:${c.css('dimension.target-touch')};outline:1px dashed var(--ws-line-strong)">${icon('croix', 24)}</span></p>
<p style="display:flex;gap:16px;margin:16px 0 0;flex-wrap:wrap;align-items:center"><input aria-label="Nom" value="Dupont" style="font:inherit;padding:8px;border:1px solid var(--ws-field-border);border-radius:var(--ws-radius-control);background:var(--ws-surface);width:110px"><span class="bouton" style="${FOCUS};background:var(--ws-theme-tint);color:var(--ws-colored-text)">Sur la teinte</span></p>
<p style="display:flex;gap:16px;margin:12px 0 0;padding:12px;background:var(--ws-chrome);border-radius:8px;flex-wrap:wrap"><span class="bouton" style="${FOCUS};color:var(--ws-on-chrome)">Sur le chrome</span><span class="fj" style="${FOCUS};background:var(--ws-accent);color:var(--ws-on-accent);padding:8px 12px;border-radius:4px;line-height:20px">Onglet d'accent</span></p>`,
)}`,
  )
}

function emailBoard(c: Context): string {
  const email = JSON.parse(
    readFileSync(join(REPO, 'packages/design/email/valeurs.json'), 'utf8'),
  ) as { values: Record<string, string | number> }
  const v = email.values
  return page(
    'E-mails du club',
    'outils',
    `<p class="note">ADR 0010 : en-tête blanc avec l'Écusson et le nom du Club, filet aux deux couleurs (chrome sur quatre cinquièmes, accent sur un cinquième, chrome seul si l'accent est quasi blanc), bouton en aplat de chrome, code au texte coloré, pied « Propulsé par Webisport ». Valeurs de la table des E-mails (<code>packages/design/email/valeurs.json</code>), police du système.</p>
${byTheme(
  c,
  (
    t,
  ) => `<div style="font-family:${escapeText(String(v.font)).replaceAll('"', '&quot;')};background:${v.paper};color:${v.ink};border:1px solid ${v.line};font-size:14px;line-height:1.5">
<div style="padding:14px 20px;display:flex;gap:10px;align-items:center">${crestOf(t, 32, c)}<strong style="font-size:16px">${escapeText(t.name)}</strong></div>
<div style="display:flex;height:${v.rule}px"><span style="flex:4;background:${t.theme.chrome}"></span>${t.theme.accentNearWhite ? '' : `<span style="flex:1;background:${t.theme.accent}"></span>`}</div>
<div style="padding:16px 20px">Votre code de connexion :<div style="margin:10px 0;display:inline-block;border:2px solid ${t.theme.coloredText};color:${t.theme.coloredText};border-radius:${v.radius}px;padding:8px 16px;font-size:24px;font-weight:700;letter-spacing:.2em">482 913</div><br>
<span style="display:inline-block;background:${t.theme.chrome};color:${t.theme.onChrome};padding:${v.buttonPaddingY}px ${v.buttonPaddingX}px;border-radius:${v.radius}px;font-weight:${v.fontWeightButton}">Ouvrir la convocation</span></div>
<div style="background:${v.footerBackground};border-top:1px solid ${v.line};color:${v.textMuted};font-size:${v.fontSizeFooter}px;padding:12px 20px">Propulsé par Webisport · pied ${ratio(String(v.textMuted), String(v.footerBackground))}</div></div>`,
)}`,
  )
}

// --- Les tracés de l'identité (ticket #19) --------------------------------------------------------

const TO_VALIDATE =
  '<span class="arbitrer" title="tracé écrit à la main, en attente de la validation de Victor (#21)">à valider</span>'

/** Une source du kit de marque, ou une mention de son absence. */
const source = (file: string, render: string) =>
  existsSync(join(STUDIO, KIT_SOURCES[file] ?? file))
    ? render
    : `<p class="avert">Source introuvable : <code>webisport-studio/${KIT_SOURCES[file]}</code> (variable <code>WEBISPORT_STUDIO</code>).</p>`

/** Néo tel que le Studio le dessine : le SVG de `mascotte.html`, son Emblème en PNG. */
function studioNeo(): string {
  const html = readFileSync(join(STUDIO, KIT_SOURCES['mascotte.html'] as string), 'utf8')
  const svg = /<svg[\s\S]*?<\/svg>/.exec(html)?.[0] ?? ''
  return svg
    .replace('assets/emblem.png', './sources/emblem.png')
    .replace(/width="700" height="640"/, 'width="100%" height="100%"')
}

/**
 * Trois cases : la source, le tracé, et leur différence (noir là où ils coïncident). `frame` place
 * le tracé dans la case quand la source a une marge que le tracé n'a pas.
 */
function confront(
  title: string,
  src: string,
  drawing: string,
  backdrop: string,
  size: number,
  frame = 'inset:0;width:100%;height:100%',
) {
  const box = `width:${size}px;height:${size}px;position:relative;background:${backdrop}`
  const layer = `position:absolute;${frame};object-fit:contain`
  return `<div class="panneau"><h3>${title} ${TO_VALIDATE}</h3><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start">
<figure style="margin:0"><div style="${box}">${src}</div><figcaption class="avert">Source</figcaption></figure>
<figure style="margin:0"><div style="${box}"><img src="${drawing}" style="${layer}" alt=""></div><figcaption class="avert">Tracé</figcaption></figure>
<figure style="margin:0"><div style="${box};isolation:isolate">${src}<img src="${drawing}" style="${layer};mix-blend-mode:difference" alt=""></div><figcaption class="avert">Différence : noir où ils coïncident</figcaption></figure>
</div></div>`
}

/** L'Emblème dans le cadre de 800 px de sa source : son `viewBox` est `17 37 764 724`. */
const EMBLEM_FRAME = `left:${17 / 8}%;top:${37 / 8}%;width:${764 / 8}%;height:${724 / 8}%`

function identityBoard(c: Context): string {
  const night = c.css('color.webisport.night')
  const blue = c.css('color.webisport.blue')
  const light = c.css('color.webisport.light')
  const white = c.css('color.ink.light')
  const img = (f: string, style = '') => `<img src="./identite/${f}" style="${style}" alt="">`
  const layer = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain'
  // L'Emblème à sa taille minimale et au-dessus, sa zone de protection (un quart de sa taille) en pointillé.
  const zoneValue = (t: number, backdrop: string, badge = false) => {
    const z = t / 4
    const emblem = `<span style="display:block;outline:1px dashed ${c.css('color.neutral.500')};outline-offset:${z}px;${badge ? `background:${white};border-radius:50%;box-shadow:0 0 0 ${z}px ${white}` : ''}">${img('embleme.svg', `display:block;width:${t}px`)}</span>`
    return `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:${z + 6}px;padding:${z + 8}px;background:${backdrop}"><span>${emblem}</span><span class="avert" style="margin:0;${backdrop === white ? '' : `color:${white}`}">${t} px</span></span>`
  }
  const neo = (f: string, t: number, backdrop: string) =>
    `<span style="display:inline-flex;flex-direction:column;align-items:center;padding:12px;background:${backdrop}">${img(f, `width:${t}px`)}<span class="avert" style="margin:4px 0 0;color:${backdrop === night ? light : 'inherit'}">${t} px</span></span>`
  return page(
    'Identité',
    'publication',
    `<p class="note">Les tracés de l'identité (ticket #19), écrits à la main en SVG (amendement de l'ADR 0010) et livrés par le paquet (<code>packages/design/identite/</code>). Chacun est posé à côté de sa source du kit de marque, puis superposé à elle. Tous sont <strong>à valider</strong> par Victor (#21) : aucun n'est validé.</p>
<h2>Confrontation aux sources</h2>
<div class="grille" style="grid-template-columns:1fr">
${confront('Logo', source('logo.png', `<img src="./sources/logo.png" style="${layer}" alt="">`), './identite/logo-fond-sombre.svg', white, 420)}
${confront('Emblème', source('emblem.png', `<img src="./sources/emblem.png" style="${layer};padding:0" alt="">`), './identite/embleme.svg', white, 420, EMBLEM_FRAME)}
${confront('Néo, membres clairs', source('mascotte.html', `<div style="${layer}">${existsSync(join(STUDIO, KIT_SOURCES['mascotte.html'] as string)) ? studioNeo() : ''}</div>`), './identite/neo.svg', night, 420)}
</div>
<p class="note">La source de l'Emblème est l'image détourée du kit, de 800 px ; le tracé en garde le cadrage au plus près. Celle de Néo est le SVG du Studio, avec l'Emblème en PNG et l'ombre portée, que le tracé retire.</p>
<h2>Le logo et ses déclinaisons</h2>
<div class="grille">
<div class="panneau"><h3>Fond clair ${TO_VALIDATE}</h3>${img('logo.svg', 'width:200px')}<p class="avert"><code>logo.svg</code> : sans liseré.</p></div>
<div class="panneau" style="background:${night};color:${light}"><h3>Fond sombre ${TO_VALIDATE}</h3>${img('logo-fond-sombre.svg', 'width:200px')}<p class="avert" style="color:${light}"><code>logo-fond-sombre.svg</code> : le liseré blanc détache le disque.</p></div>
<div class="panneau" style="background:${blue};color:${white}"><h3>Sur le bleu ${TO_VALIDATE}</h3>${img('logo-fond-sombre.svg', 'width:200px')}</div>
<div class="panneau"><h3>Mono ${TO_VALIDATE}</h3><div style="display:flex;gap:12px">${img('logo-mono.svg', 'width:130px')}<span style="background:${c.css('color.neutral.100')};padding:8px">${img('logo-mono.svg', 'width:114px')}</span></div><p class="avert"><code>logo-mono.svg</code> : une seule encre, les blancs évidés.</p></div>
<div class="panneau"><h3>Logotype seul ${TO_VALIDATE}</h3>${img('logotype.svg', 'width:280px')}<p class="avert"><code>logotype.svg</code> : les lettres du logo, en ligne.</p></div>
<div class="panneau"><h3>PNG des E-mails ${TO_VALIDATE}</h3><img src="./identite/logo-email.png" width="160" alt=""><p class="avert"><code>logo-email.png</code> : 320 px, affiché à 160 px, sans transparence.</p></div>
</div>
<h2>L'Emblème : taille minimale et zone de protection</h2>
<p class="note">ADR 0010 : 24 px au moins, une zone de protection d'un quart de sa taille (en pointillé), sur fond clair ou sur une pastille blanche posée sur le bleu, le bleu nuit ou une photo.</p>
<div class="panneau" style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end">
${[24, 32, 48, 96].map((t) => zoneValue(t, white)).join('')}
${[24, 48].map((t) => zoneValue(t, blue, true)).join('')}
${[24, 48].map((t) => zoneValue(t, night, true)).join('')}
</div>
<h2>Néo : taille minimale, fonds foncés et fonds clairs</h2>
<p class="note">ADR 0010 : 96 px au moins (en dessous, le visage se perd). Membres clairs sur fond foncé ; membres bleu nuit sur fond clair.</p>
<div class="panneau" style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end">
${[96, 144, 240].map((t) => neo('neo.svg', t, night)).join('')}
${[96, 144, 240].map((t) => neo('neo-membres-bleu-nuit.svg', t, white)).join('')}
${neo('neo-membres-bleu-nuit.svg', 144, c.css('color.neutral.100'))}
</div>`,
  )
}

/** Les glyphes métier, et pour chacun l'ancien glyphe, s'il existait, et des voisins de Material Symbols Rounded. */
const GLYPHS: { fichier: string; nom: string; ancien?: string; voisins: string[] }[] = [
  { fichier: 'cone', nom: 'Cône', voisins: ['sports', 'fitness_center'] },
  { fichier: 'joueur', nom: 'Joueur', voisins: ['directions_run', 'sprint'] },
  { fichier: 'score', nom: 'Score', ancien: '\ue800', voisins: ['scoreboard', 'timer'] },
  {
    fichier: 'classement',
    nom: 'Classement',
    ancien: '\ue807',
    voisins: ['format_list_numbered', 'leaderboard'],
  },
  { fichier: 'convocation', nom: 'Convocation', ancien: '\ue81d', voisins: ['sports', 'campaign'] },
  { fichier: 'maillot', nom: 'Maillot', ancien: '\ue815', voisins: ['apparel', 'checkroom'] },
  { fichier: 'terrain', nom: 'Terrain', ancien: '\ue80f', voisins: ['grass', 'stadium'] },
  { fichier: 'resultats', nom: 'Résultats', ancien: '\ue808', voisins: ['article', 'summarize'] },
]
const FAMILY = [
  'home',
  'calendar_month',
  'groups',
  'sports_soccer',
  'notifications',
  'person',
  'search',
  'location_on',
]

function iconsBoard(c: Context): string {
  const ms = (name: string, t: number, filled = false) =>
    `<span class="ms" style="font-size:${t}px;font-variation-settings:'FILL' ${filled ? 1 : 0},'wght' 400,'GRAD' 0,'opsz' 24">${name}</span>`
  const old = existsSync(OLD_ICONS)
  /** Le glyphe dans la page, pour qu'il prenne la couleur du texte (`currentColor`). */
  const glyph = (f: string, t: number, style = '') =>
    readFileSync(join(REPO, 'packages/design/icones', `${f}.svg`), 'utf8')
      .replace(/<!--[\s\S]*?-->/, '')
      .replace(
        '<svg ',
        `<svg width="${t}" height="${t}" aria-hidden="true" style="flex:none;${style}" `,
      )
  const lines = GLYPHS.map(
    (
      g,
    ) => `<tr><td><strong>${g.nom}</strong> ${TO_VALIDATE}<br><code>icones/${g.fichier}.svg</code><br><code>icones/${g.fichier}-plein.svg</code></td>
<td>${old && g.ancien ? `<span class="wi">${g.ancien}</span>` : '—'}</td>
<td><span style="display:flex;gap:12px;align-items:center">${glyph(g.fichier, 24)}${g.voisins.map((v) => ms(v, 24)).join('')}${FAMILY.slice(
      0,
      3,
    )
      .map((v) => ms(v, 24))
      .join('')}</span></td>
<td><span style="display:flex;gap:12px;align-items:center">${glyph(g.fichier, 48)}${g.voisins.map((v) => ms(v, 48)).join('')}</span></td>
<td><span style="display:flex;gap:12px;align-items:center">${glyph(`${g.fichier}-plein`, 24)}${g.voisins.map((v) => ms(v, 24, true)).join('')}${glyph(`${g.fichier}-plein`, 48)}${ms(g.voisins[0] as string, 48, true)}</span></td>
<td><span style="display:flex;gap:8px;align-items:center;background:var(--ws-chrome);color:var(--ws-on-chrome);padding:6px 8px;border-radius:4px">${glyph(g.fichier, 24)}${glyph(`${g.fichier}-plein`, 24)}${ms('home', 24)}${ms('home', 24, true)}${ms(g.voisins[0] as string, 24, true)}</span></td></tr>`,
  ).join('\n')
  // La grille de Material Symbols à 10 px par unité : 24 × 24, zone utile de 20 (cadre), trait de 2.
  const grid = (f: string) =>
    `<span style="position:relative;display:inline-block;width:240px;height:240px;background-image:linear-gradient(${c.css('color.neutral.200')} 1px,transparent 1px),linear-gradient(90deg,${c.css('color.neutral.200')} 1px,transparent 1px);background-size:10px 10px">
<span style="position:absolute;left:20px;top:20px;width:200px;height:200px;outline:1px solid ${c.css('color.error')}"></span>
${glyph(f, 240, 'position:absolute;inset:0;opacity:.85')}</span>`
  return page(
    'Icônes',
    'outils',
    `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">
<style>.ms{font-family:'Material Symbols Rounded';font-weight:normal;font-style:normal;line-height:1;display:inline-block;white-space:nowrap;-webkit-font-feature-settings:'liga';font-feature-settings:'liga'}
${old ? "@font-face{font-family:'WebisportIcons';src:url(./sources/WebisportIcons.ttf)}.wi{font-family:'WebisportIcons';font-size:32px;line-height:1}" : ''}</style>
<p class="note">ADR 0005 : une seule famille, Material Symbols Rounded (graisse 400, contour, plein pour l'état actif). Les glyphes métier de <code>WebisportIcons</code>, puis le cône (Entraînements) et le joueur (Stages) de « Club-house », sont dessinés à la main sur sa grille et son trait (amendement de l'ADR 0010), chacun en contour et en plein (<code>icones/&lt;nom&gt;-plein.svg</code>), et posés ici à côté de la famille, à 24 et à 48 px. Ils sont <strong>à valider</strong> par Victor (#21 ; le cône et le joueur, #71). Material Symbols Rounded vient de Google Fonts : sans réseau, ses glyphes s'affichent en toutes lettres.</p>
<div class="panneau"><table><thead><tr><th>Glyphe</th><th>Ancien</th><th>À 24 px, avec la famille</th><th>À 48 px</th><th>Plein (état actif), avec la famille pleine</th><th>Sur le chrome : contour, plein</th></tr></thead><tbody>
${lines}
</tbody></table></div>
<h2>Sur la grille</h2>
<p class="note">Chaque glyphe à 10 px par unité : la grille de 24, la zone utile de 20 (cadre), le trait de 2 et ses bouts ronds.</p>
<div class="panneau" style="display:grid;grid-template-columns:repeat(4,240px);gap:16px">${GLYPHS.flatMap((g) => [`<figure style="margin:0">${grid(g.fichier)}<figcaption class="avert">${g.nom}</figcaption></figure>`, `<figure style="margin:0">${grid(`${g.fichier}-plein`)}<figcaption class="avert">${g.nom}, plein</figcaption></figure>`]).join('')}
<figure style="margin:0"><span style="display:inline-block;width:240px;height:240px;background-image:linear-gradient(${c.css('color.neutral.200')} 1px,transparent 1px),linear-gradient(90deg,${c.css('color.neutral.200')} 1px,transparent 1px);background-size:10px 10px;line-height:0">${ms('sports', 240)}</span><figcaption class="avert">Material : <code>sports</code>, pour le trait</figcaption></figure></div>`,
  )
}

/** Les gabarits de l'Écusson (récit 48), sous chaque Thème de référence, avec l'Écusson fictif. */
function templatesBoard(c: Context): string {
  // Les gabarits entrent dans la page, avec leurs images : un SVG posé en `<img>` n'a pas les polices
  // du paquet, et se jugerait dans une police de repli.
  const render = (t: ResolvedThemeEntry) => {
    const theme = t.theme
    const crest = { href: 'ecusson', width: 400, height: 460 }
    // Une capture fictive de l'app, jamais celle d'un Club réel.
    const screenshot = { href: 'capture', width: 1179, height: 2556 }
    const images: Record<string, string> = {
      ecusson: crestOf(t, 400, c),
      capture: `<svg viewBox="0 0 1179 2556"><rect width="1179" height="2556" rx="96" fill="${c.css('color.neutral.50')}"/><rect width="1179" height="360" fill="${theme.chrome}"/><text x="589" y="1300" text-anchor="middle" font-size="72" fill="${c.css('color.neutral.600')}">Capture de l’app</text></svg>`,
    }
    const inline = (svg: string, width: number, style = '') =>
      svg
        .replace(
          /<image href="(\w+)" (x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*")[^>]*\/>/g,
          (_, id: string, box: string) =>
            (images[id] as string)
              .replace(/ (width|height)="\d+"(?=.*viewBox)/g, '')
              .replace('<svg ', `<svg ${box} `),
        )
        .replace(
          /width="[\d.]+" height="[\d.]+">/,
          `width="${width}" style="display:block;height:auto;${style}">`,
        )
    const img = (svg: string, width: number, caption: string) =>
      `<figure style="margin:0">${inline(svg, width, 'border:1px solid var(--ws-line)')}<figcaption class="avert">${caption}</figcaption></figure>`
    return `<div style="display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap">
${img(appIcon({ crest, theme }), 96, 'Icône d’app, 1024 px')}
<figure style="margin:0">${inline(appIcon({ crest, theme }), 96, 'clip-path:circle(50%)')}<figcaption class="avert">Masque rond</figcaption></figure>
${img(splashScreen({ crest, theme, width: 1290, height: 2796 }), 70, 'Démarrage')}
${img(storeFeatureGraphic({ crest, theme, clubName: t.name }), 220, 'Fiche Google Play')}
${img(storeScreenshot({ theme, screenshot: screenshot, caption: 'Les convocations du week-end', store: 'app-store', demo: true }), 90, 'Capture App Store')}
${img(storeScreenshot({ theme, screenshot: screenshot, caption: 'Les convocations du week-end', store: 'google-play', demo: true }), 90, 'Capture Google Play')}
<span style="background:var(--ws-chrome);padding:10px;border-radius:4px;line-height:0">${inline(lightBadge({ crest, width: 40 }), 48)}</span>
</div>`
  }
  return page(
    'Gabarits de l’Écusson',
    'outils',
    `<p class="note">Récit 48 : <code>@webisport/design/crest-templates</code> rend, depuis l'Écusson et le Thème résolu d'un Club, l'icône d'app, l'écran de démarrage, le visuel de la fiche Google Play, les captures des fiches App Store et Google Play (ici avec une capture fictive et « Données de démonstration ») et la pastille claire. Les gabarits des stores se terminent par « Propulsé par Webisport ». Ici avec l'Écusson fictif des Planches, sous chaque Thème de référence. L'Écusson y est posé tel quel, sur une pastille claire, dans la zone sûre des icônes adaptatives ; ces gabarits sont <strong>à valider</strong> (#21).</p>
${byTheme(c, render)}`,
  )
}

const BOARDS: Record<string, (c: Context) => string> = {
  theme: themeBoard,
  couleur: colorBoard,
  typographie: typographyBoard,
  relief: reliefBoard,
  signatures: signaturesBoard,
  ecusson: crestBoard,
  'focus-et-desactive': interactionBoard,
  'e-mails': emailBoard,
  identite: identityBoard,
  icones: iconsBoard,
  'gabarits-ecusson': templatesBoard,
}

/** Les pages du site : chaque Planche, et le sommaire. */
export async function buildBoards(): Promise<Map<string, string>> {
  const c = await context()
  const pages = new Map(Object.entries(BOARDS).map(([id, render]) => [`${id}.html`, render(c)]))
  pages.set(
    'index.html',
    page(
      'Planches du Socle',
      'outils',
      `<p class="note">Rendues depuis les sorties de la chaîne sous l'identité Webisport et les ${c.themes.length - 1} Thèmes de référence. Aucune couleur d'un Club réel.</p><ul>${[
        ...pages,
      ]
        .map(
          ([name, html]) => `<li><a href="./${name}">${/<title>(.*?) · /.exec(html)?.[1]}</a></li>`,
        )
        .join('')}</ul>`,
    ),
  )
  return pages
}

async function main() {
  const pages = await buildBoards()
  rmSync(OUTPUT, { recursive: true, force: true })
  mkdirSync(join(OUTPUT, 'polices'), { recursive: true })
  for (const [name, html] of pages) writeFileSync(join(OUTPUT, name), html)
  for (const f of ['outils.css', 'publication.css'])
    copyFileSync(join(REPO, 'packages/design', f), join(OUTPUT, f))
  for (const f of ['fjalla-one.woff2', 'dm-sans.woff2'])
    copyFileSync(join(REPO, 'packages/design/polices', f), join(OUTPUT, 'polices', f))
  for (const folder of ['identite', 'icones'])
    cpSync(join(REPO, 'packages/design', folder), join(OUTPUT, folder), { recursive: true })
  mkdirSync(join(OUTPUT, 'sources'), { recursive: true })
  for (const path of Object.values(KIT_SOURCES))
    if (existsSync(join(STUDIO, path)) && path.endsWith('.png'))
      copyFileSync(join(STUDIO, path), join(OUTPUT, 'sources', path.split('/').at(-1) as string))
  if (existsSync(OLD_ICONS)) copyFileSync(OLD_ICONS, join(OUTPUT, 'sources', 'WebisportIcons.ttf'))
  console.log(`${pages.size} pages dans ${OUTPUT}`)

  if (!process.argv.includes('--captures')) return
  // `--captures theme icones` : seulement ces pages-là.
  const chosen = process.argv.slice(process.argv.indexOf('--captures') + 1)
  const unknown = chosen.filter((id) => !pages.has(`${id}.html`))
  if (unknown.length > 0) throw new Error(`Planche inconnue : ${unknown.join(', ')}`)
  const chrome = ['google-chrome', 'chromium', 'chromium-browser'].find((b) => {
    try {
      execFileSync('which', [b], { stdio: 'ignore' })
      return true
    } catch {
      return false
    }
  })
  if (!chrome) throw new Error('aucun Chrome dans le PATH pour les captures')
  // Quatre Chrome au plus à la fois, chacun dans son profil jetable.
  const waiting = [...pages.keys()].filter(
    (name) => chosen.length === 0 || chosen.includes(name.replace(/\.html$/, '')),
  )
  const profiles = mkdtempSync(join(tmpdir(), 'planches-'))
  try {
    await Promise.all(
      Array.from({ length: 4 }, async (_, i) => {
        for (let name = waiting.shift(); name; name = waiting.shift())
          console.log(await capture(chrome, join(profiles, String(i)), name))
      }),
    )
  } finally {
    rmSync(profiles, { recursive: true, force: true })
  }
}

const run = promisify(execFile)

/** Capture une page à sa hauteur entière, mesurée polices chargées : une Planche coupée ne se juge pas. */
async function capture(chrome: string, profile: string, name: string): Promise<string> {
  const png = join(OUTPUT, name.replace(/\.html$/, '.png'))
  const launch = (height: number, ...args: string[]) =>
    run(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        `--user-data-dir=${profile}`,
        '--virtual-time-budget=5000',
        `--window-size=1400,${height}`,
        ...args,
        `file://${join(OUTPUT, name)}`,
      ],
      { maxBuffer: 64 * 1024 * 1024 },
    )
  const { stdout } = await launch(1000, '--dump-dom')
  const height = Number(/<html[^>]* data-height="(\d+)"/.exec(stdout)?.[1])
  if (!height) throw new Error(`${name} : hauteur de la page introuvable`)
  await launch(height, `--screenshot=${png}`)
  if (!existsSync(png)) throw new Error(`${name} : capture non écrite`)
  return png
}

if (import.meta.main) await main()
