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
// en fait aussi une capture PNG par page, avec le Chrome du poste, dans le même dossier.
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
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
} as const
const icon = (name: keyof typeof ICONS, size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${ICONS[name]}"/></svg>`

const mark = (j: Token) =>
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
p.note { color: var(--ws-text-muted); max-width: 80ch; margin: 0 0 16px; }
.grille { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
.panneau { background: var(--ws-surface); border: 1px solid var(--ws-line); border-radius: var(--ws-radius-card); padding: 16px; }
.nom-theme { font-size: var(--ws-font-size-caption); color: var(--ws-text-muted); margin: 0 0 8px; }
.avert { font-size: var(--ws-font-size-caption); color: var(--ws-text-muted); margin: 8px 0 0; }
code, .hex { font-family: ui-monospace, monospace; font-size: 12px; }
table { border-collapse: collapse; font-size: var(--ws-font-size-table); }
th { font-family: var(--ws-font-display); font-weight: 400; text-transform: uppercase; color: var(--ws-text-muted); text-align: left; border-bottom: 2px solid var(--ws-line-strong); padding: 6px 10px; }
td { border-bottom: 1px solid var(--ws-line); padding: 6px 10px; vertical-align: middle; }
td.num { font-family: var(--ws-font-display); font-variant-numeric: tabular-nums; text-align: right; }
.pastille { display: inline-block; width: 44px; height: 28px; border-radius: var(--ws-radius-control); border: 1px solid var(--ws-line); vertical-align: middle; }
.arbitrer { font-size: 11px; font-weight: 600; color: var(--ws-warning); border: 1px solid currentColor; border-radius: var(--ws-radius-full); padding: 0 6px; }
.statut { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; font-size: var(--ws-font-size-caption); padding: 4px 8px; border-radius: var(--ws-radius-full); }
.numbox { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; background: var(--ws-surface); border: 1px solid var(--ws-line); border-radius: var(--ws-radius-control); box-shadow: var(--ws-shadow-hard); font-family: var(--ws-font-display); font-variant-numeric: tabular-nums; }
.numbox.on { background: var(--ws-chrome); color: var(--ws-on-chrome); border-color: var(--ws-chrome); }
.marqueur { display: inline-block; background: var(--ws-accent); border-radius: 2px; vertical-align: middle; }
</style>
</head>
<body><main>
<h1>${escapeText(title)}</h1>
${body}
</main></body>
</html>
`
}

/** Un panneau par Thème : l'identité Webisport d'abord, puis chaque Thème de référence. */
function byTheme(c: Context, render: (t: ResolvedThemeEntry) => string): string {
  return `<div class="grille">${c.themes
    .map(
      (t) => `<section class="panneau" style="${injection(t)}">
<p class="nom-theme"><strong>${escapeText(t.name)}</strong> · saisies <span class="hex">${t.input.color1}</span> et <span class="hex">${t.input.color2}</span>${t.theme.chromeIsFallback ? ' · chrome de repli' : ''}${t.theme.accentNearWhite ? ' · accent quasi blanc' : ''}</p>
${render(t)}
${t.theme.warnings.map((a) => `<p class="avert">${icon('alerte', 12)} ${escapeText(a.message)}</p>`).join('')}
</section>`,
    )
    .join('\n')}</div>`
}

// --- Les Planches ---------------------------------------------------------------------------------

function colorBoard(c: Context): string {
  const colors = [...c.source.appliquer({ gamme: 'outils', club: 'webisport' }).values()].filter(
    (j) => j.type === 'color' && j.nom.startsWith('color.'),
  )
  const lightBackground = c.css('color.neutral.0')
  const screenBackground = c.css('color.neutral.100')
  const lines = colors
    .map((j) => {
      const v = cssValue(j)
      return `<tr><td><span class="pastille" style="background:${v}"></span></td><td><code>${j.nom}</code>${mark(j)}</td><td class="hex">${v}</td><td class="num">${ratio(v, lightBackground)}</td><td class="num">${ratio(v, screenBackground)}</td><td class="num">${ratio(c.css('color.ink.light'), v)}</td><td class="num">${ratio(c.css('color.ink.dark'), v)}</td></tr>`
    })
    .join('\n')
  const states = (['success', 'warning', 'error'] as const)
    .map((e) => {
      const name = { success: 'Présent', warning: 'En attente', error: 'Absent' }[e]
      const ic = { success: 'check', warning: 'alerte', error: 'croix' }[e] as keyof typeof ICONS
      return `<span class="statut" style="color:var(--ws-${e});background:var(--ws-${e}-tint)">${icon(ic, 14)} ${name}</span>`
    })
    .join(' ')
  const reds = byTheme(
    c,
    (t) => `<p style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0">
<span class="pastille" style="background:var(--ws-error);width:64px"></span><span class="hex">erreur</span>
<span class="pastille" style="background:${t.input.color1};width:64px"></span><span class="pastille" style="background:${t.input.color2};width:64px"></span><span class="hex">couleurs du Club</span></p>
<p style="margin:8px 0 0"><span class="statut" style="color:var(--ws-error);background:var(--ws-error-tint)">${icon('croix', 14)} Licence refusée</span> <span class="statut" style="background:var(--ws-accent);color:var(--ws-on-accent)">Onglet actif</span></p>`,
  )
  return page(
    'Couleur',
    'outils',
    `<p class="note">Chaque couleur du Socle, avec son contraste sur la carte (<code>color.neutral.0</code>), sur le fond de l'écran (<code>color.neutral.100</code>), et celui des deux encres posées dessus. Les valeurs marquées « à arbitrer » sont des propositions de la source.</p>
<div class="panneau"><table><thead><tr><th></th><th>Jeton</th><th>Hex</th><th>Sur la carte</th><th>Sur le fond</th><th>Encre claire dessus</th><th>Encre foncée dessus</th></tr></thead><tbody>
${lines}
</tbody></table></div>
<h2>Couleurs d'état, toujours doublées d'une icône et d'un texte</h2>
<div class="panneau" style="display:flex;gap:16px;flex-wrap:wrap">
<span>${states}</span>
<span style="background:var(--ws-background);padding:8px;border-radius:4px">${states}</span>
</div>
<h2>L'erreur face aux couleurs du Club et au rouge d'accent</h2>
<p class="note">Récit 42 : l'erreur s'écarte du rouge <code>#da1212</code> et des rouges des Clubs. À gauche l'erreur du Socle, à droite les deux couleurs saisies du Thème.</p>
${reds}
<h2>Filets et champs</h2>
<div class="panneau" style="display:flex;gap:24px;flex-wrap:wrap;align-items:center">
<label style="display:grid;gap:4px">Champ au filet appuyé (<code>line-strong</code>, ${ratio(c.css('line-strong'), lightBackground)} sur la carte)<input style="font:inherit;padding:8px;border:1px solid var(--ws-line-strong);border-radius:var(--ws-radius-control);background:var(--ws-surface)" value="Dupont"></label>
<label style="display:grid;gap:4px">Séparateur (<code>line</code>, ${ratio(c.css('line'), lightBackground)})<span style="display:block;height:1px;background:var(--ws-line);width:200px"></span></label>
<label style="display:grid;gap:4px">Texte secondaire (<code>text-muted</code>)<span style="color:var(--ws-text-muted)">Mis à jour il y a 3 min</span></label>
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
        return `<tr><td><code>font-size-${role}</code></td><td class="hex">${size} / ${lh}</td><td><div style="font-family:var(--ws-font-${family});font-size:${size};line-height:${lh};${fj ? 'text-transform:uppercase' : ''}">${fj ? 'US Exemple contre FC Fictif' : 'Les convocations du samedi sont envoyées aux familles.'}</div></td></tr>`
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
  const amounts = ['1 280,00 €', '11 111,11 €', '904,50 €']
  return page(
    'Typographie',
    'outils',
    `<p class="note">Fjalla One en capitales par le style (Signature 1) pour les titres, les noms et les chiffres ; DM Sans pour le texte. Les tailles viennent des rôles de chaque Gamme.</p>
<h2>Gamme Outils</h2><div class="panneau"><table><tbody>${tools}</tbody></table></div>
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

/** Un écran d'app « Programme » : chrome, Écusson à cheval, coin de 24, languette, Boîtes de chiffres. */
function appScreen(t: ResolvedThemeEntry, c: Context): string {
  const rule = mix(t.theme.chrome, t.theme.onChrome, 0.28)
  const matches = [
    ['12', 'SAM', '15:00', 'US Exemple'],
    ['19', 'SAM', '10:30', 'AS Modèle'],
  ]
  return `<div style="width:300px;background:var(--ws-background);border-radius:16px;overflow:hidden;border:1px solid var(--ws-line)">
<div style="position:relative;height:118px;background:var(--ws-chrome);color:var(--ws-on-chrome);padding:16px">
<div class="fj" style="font-size:24px">${escapeText(t.name)}</div><div style="font-size:12px;opacity:1">Calendrier U13</div>
<div style="position:absolute;right:-6px;top:44px">${bands(c, 96, 70, [t.theme.accent, rule], 3, 8)}</div>
<div style="position:absolute;left:16px;bottom:-26px;z-index:2">${crestOf(t, 48, c)}</div>
</div>
<div style="background:var(--ws-background);border-radius:0 24px 0 0;margin-top:-24px;position:relative;padding:40px 12px 12px">
<h3 style="font-size:var(--ws-font-size-title-3)"><span class="marqueur" style="width:${c.css('dimension.band-marker-width')};height:${c.css('dimension.band-marker-height')};transform:skewX(${c.css('number.band-marker-skew')}deg);margin-right:9px"></span>Prochains matchs</h3>
<div style="display:flex;gap:6px;margin:0 0 10px"><span style="background:var(--ws-chrome);color:var(--ws-on-chrome);border-radius:var(--ws-radius-full);padding:2px 10px" class="fj">Oct.</span><span class="fj" style="border:1px solid var(--ws-line-strong);border-radius:var(--ws-radius-full);padding:2px 10px">Nov.</span></div>
${matches
  .map(
    (
      [day, sem, hour, adv],
      i,
    ) => `<div style="display:flex;gap:12px;align-items:center;background:var(--ws-surface);border:1px solid var(--ws-line);border-radius:var(--ws-radius-card);padding:10px;margin-bottom:10px">
<span class="numbox${i === 0 ? ' on' : ''}" style="width:52px;height:60px"><span style="font-size:22px">${day}</span><span style="font-size:11px">${sem}</span></span>
<div><div class="fj" style="font-size:17px">${adv}</div><div style="font-size:13px;color:var(--ws-text-muted)">${hour} · Stade municipal</div><a href="#" style="color:var(--ws-colored-text);font-weight:600;font-size:13px;text-underline-offset:3px">Voir la convocation</a></div></div>`,
  )
  .join('')}
<div style="margin-top:12px"><div style="display:inline-block;background:var(--ws-chrome);color:var(--ws-on-chrome);border-radius:8px 8px 0 0;padding:4px 16px" class="fj">J7</div><div style="border-top:4px solid var(--ws-chrome);background:var(--ws-surface);padding:10px;display:flex;justify-content:center;gap:12px;align-items:center"><span class="numbox on" style="width:44px;height:50px;font-size:28px">3</span><span class="fj">–</span><span class="numbox" style="width:44px;height:50px;font-size:28px">1</span></div></div>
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

/** Un fragment du tableau de bord : barre latérale au chrome et bande de Boîtes de chiffres. */
function dashboardScreen(t: ResolvedThemeEntry, c: Context): string {
  return `<div style="display:flex;border:1px solid var(--ws-line);border-radius:8px;overflow:hidden;margin-top:12px;height:190px">
<aside style="width:120px;background:var(--ws-chrome);color:var(--ws-on-chrome);padding:10px;position:relative;overflow:hidden">${crestOf(t, 30, c)}
<div class="fj" style="font-size:11px;margin:8px 0 4px">Club</div>
<div style="font-size:12px;padding:3px 6px">Licences</div><div style="font-size:12px;padding:3px 6px;background:var(--ws-accent);color:var(--ws-on-accent);border-radius:4px">Matchs</div><div style="font-size:12px;padding:3px 6px">Boutique</div>
<div style="position:absolute;left:-10px;bottom:0">${bands(c, 120, 54, [t.theme.accent, mix(t.theme.chrome, t.theme.onChrome, 0.28)], 3, 7)}</div></aside>
<div style="flex:1;padding:10px;background:var(--ws-background)"><div style="display:flex;border:1px solid var(--ws-line);border-radius:8px;background:var(--ws-surface)">${[
    ['Licences', '214'],
    ['Matchs', '38'],
    ['Buts', '96'],
  ]
    .map(
      ([l, v], i) =>
        `<div style="flex:1;padding:8px;${i ? 'border-left:1px solid var(--ws-line)' : ''}"><div style="font-size:12px;color:var(--ws-text-muted)">${l}</div><span class="numbox" style="padding:4px 8px;font-size:18px">${v}</span></div>`,
    )
    .join('')}</div>
<p style="font-size:13px;margin:10px 0 0"><a href="#" style="color:var(--ws-colored-text);font-weight:600">Exporter les licences</a> · <span style="color:var(--ws-text-muted)">texte coloré ${ratio(t.theme.coloredText, c.css('color.neutral.0'))} sur la carte</span></p></div></div>`
}

function signaturesBoard(c: Context): string {
  const shown = byTheme(
    c,
    (
      t,
    ) => `<div style="position:relative;overflow:hidden;background:var(--ws-chrome);color:var(--ws-on-chrome);border-radius:8px;height:200px;padding:20px">
<div style="position:absolute;right:-70px;top:-10px">${bands(c, 220, 210, [t.theme.accent, t.theme.onChrome], 5, 16)}</div>
<div class="fj" style="position:relative;font-size:14px">Prochain match</div>
<div class="fj" style="position:relative;font-size:34px;line-height:1;max-width:60%">US Exemple<br>contre<br>FC Fictif</div>
<span class="numbox" style="position:relative;margin-top:10px;padding:4px 10px;font-size:20px;color:var(--ws-text)">Sam. 12 · 15:00</span></div>`,
  )
  return page(
    'Signatures',
    'outils',
    `<p class="note">Les cinq Signatures (ADR 0001) sous chaque Thème : capitales condensées, ombre dure décalée sous les Boîtes de chiffres, chrome foncé avec son coin de 24 et la languette de journée, bandes diagonales (un petit groupe dans le chrome, un trait oblique devant un titre), sans aucun des tics interdits. Pente des bandes ${c.css('number.band-slope')}, trait oblique incliné de ${c.css('number.band-marker-skew')}°, ombre ${c.css('dimension.hard-shadow-x')} / ${c.css('dimension.hard-shadow-y')}.</p>
<h2>Direction « Programme » : app et tableau de bord</h2>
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
  ]
  return page(
    'Focus et désactivé',
    'outils',
    `<p class="note">ADR 0009 : un anneau de focus de ${c.css('dimension.focus-width')}, décalé de ${c.css('dimension.focus-offset')}, dans un rôle fixe du Socle, jamais pris au Thème du Club : l'anneau <code>focus</code> et, dans le décalage, le contre-anneau <code>focus-backing</code> (conseil du ticket #18). Ci-dessous, les fonds où il se pose sous chaque Thème, un champ à sa bordure <code>field-border</code>, et des éléments focalisés sur la carte, le chrome et l'accent. Les cibles : ${c.css('dimension.target-touch')} dans les apps, ${c.css('dimension.target-pointer')} sur le web.</p>
${byTheme(
  c,
  (
    t,
  ) => `<table><thead><tr><th>Fond</th><th></th><th>Hex</th><th>Encre claire</th><th>Encre foncée</th></tr></thead><tbody>${backgrounds(
    t,
  )
    .map(
      ([name, v]) =>
        `<tr><td>${name}</td><td><span class="pastille" style="background:${v}"></span></td><td class="hex">${v}</td><td class="num">${ratio(c.css('color.ink.light'), v ?? '')}</td><td class="num">${ratio(c.css('color.ink.dark'), v ?? '')}</td></tr>`,
    )
    .join('')}</tbody></table>
<p style="display:flex;gap:12px;margin:12px 0 0;flex-wrap:wrap"><span style="background:var(--ws-chrome);color:var(--ws-on-chrome);padding:8px 14px;border-radius:4px" class="fj">Bouton plein</span><span class="fj" style="border:2px solid var(--ws-colored-text);color:var(--ws-colored-text);padding:6px 12px;border-radius:4px">Bouton à contour</span><span style="display:inline-flex;align-items:center;justify-content:center;width:${c.css('dimension.target-touch')};height:${c.css('dimension.target-touch')};outline:1px dashed var(--ws-line-strong)">${icon('croix', 24)}</span></p>
<p style="display:flex;gap:16px;margin:16px 0 0;flex-wrap:wrap;align-items:center"><input aria-label="Nom" value="Dupont" style="font:inherit;padding:8px;border:1px solid var(--ws-field-border);border-radius:var(--ws-radius-control);background:var(--ws-surface);width:110px"><span class="fj" style="${FOCUS};border:2px solid var(--ws-colored-text);color:var(--ws-colored-text);padding:6px 12px;border-radius:4px">Sur la carte</span></p>
<p style="display:flex;gap:16px;margin:12px 0 0;padding:12px;background:var(--ws-chrome);border-radius:8px;flex-wrap:wrap"><span class="fj" style="${FOCUS};color:var(--ws-on-chrome);padding:6px 12px">Sur le chrome</span><span class="fj" style="${FOCUS};background:var(--ws-accent);color:var(--ws-on-accent);padding:6px 12px;border-radius:4px">Onglet d'accent</span></p>`,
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
  ) => `<div style="font-family:${v.font};background:${v.paper};color:${v.ink};border:1px solid ${v.line};font-size:14px;line-height:1.5">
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
<div class="panneau"><h3>Mono ${TO_VALIDATE}</h3><div style="display:flex;gap:12px">${img('logo-mono.svg', 'width:160px')}<span style="background:${c.css('color.neutral.100')};padding:8px">${img('logo-mono.svg', 'width:144px')}</span></div><p class="avert"><code>logo-mono.svg</code> : une seule encre, les blancs évidés.</p></div>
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

/** Les glyphes métier, et pour chacun l'ancien glyphe et des voisins de Material Symbols Rounded. */
const GLYPHS: { fichier: string; nom: string; ancien: string; voisins: string[] }[] = [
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
  const glyph = (f: string, t: number) =>
    `<img src="./icones/${f}.svg" width="${t}" height="${t}" alt="" style="display:block">`
  const old = existsSync(OLD_ICONS)
  /** Le glyphe dans la page, pour qu'il prenne la couleur du texte (`currentColor`). */
  const inline = (f: string) =>
    readFileSync(join(REPO, 'packages/design/icones', `${f}.svg`), 'utf8')
      .replace(/<!--[\s\S]*?-->/, '')
      .replace('<svg ', '<svg width="24" height="24" aria-hidden="true" ')
  const lines = GLYPHS.map(
    (
      g,
    ) => `<tr><td><strong>${g.nom}</strong> ${TO_VALIDATE}<br><code>icones/${g.fichier}.svg</code><br><code>icones/${g.fichier}-plein.svg</code></td>
<td>${old ? `<span class="wi">${g.ancien}</span>` : '—'}</td>
<td><span style="display:flex;gap:12px;align-items:center">${glyph(g.fichier, 24)}${g.voisins.map((v) => ms(v, 24)).join('')}${FAMILY.slice(
      0,
      3,
    )
      .map((v) => ms(v, 24))
      .join('')}</span></td>
<td><span style="display:flex;gap:12px;align-items:center">${glyph(g.fichier, 48)}${g.voisins.map((v) => ms(v, 48)).join('')}</span></td>
<td><span style="display:flex;gap:12px;align-items:center">${glyph(`${g.fichier}-plein`, 24)}${g.voisins.map((v) => ms(v, 24, true)).join('')}${glyph(`${g.fichier}-plein`, 48)}${ms(g.voisins[0] as string, 48, true)}</span></td>
<td><span style="display:flex;gap:8px;align-items:center;background:var(--ws-chrome);color:var(--ws-on-chrome);padding:6px 8px;border-radius:4px">${inline(g.fichier)}${inline(`${g.fichier}-plein`)}${ms('home', 24)}${ms('home', 24, true)}${ms(g.voisins[0] as string, 24, true)}</span></td></tr>`,
  ).join('\n')
  // La grille de Material Symbols à 10 px par unité : 24 × 24, zone utile de 20 (cadre), trait de 2.
  const grid = (f: string) =>
    `<span style="position:relative;display:inline-block;width:240px;height:240px;background-image:linear-gradient(${c.css('color.neutral.200')} 1px,transparent 1px),linear-gradient(90deg,${c.css('color.neutral.200')} 1px,transparent 1px);background-size:10px 10px">
<span style="position:absolute;left:20px;top:20px;width:200px;height:200px;outline:1px solid ${c.css('color.error')}"></span>
<img src="./icones/${f}.svg" width="240" height="240" alt="" style="position:absolute;inset:0;opacity:.85"></span>`
  return page(
    'Icônes',
    'outils',
    `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">
<style>.ms{font-family:'Material Symbols Rounded';font-weight:normal;font-style:normal;line-height:1;display:inline-block;white-space:nowrap;-webkit-font-feature-settings:'liga';font-feature-settings:'liga'}
${old ? "@font-face{font-family:'WebisportIcons';src:url(./sources/WebisportIcons.ttf)}.wi{font-family:'WebisportIcons';font-size:32px;line-height:1}" : ''}</style>
<p class="note">ADR 0005 : une seule famille, Material Symbols Rounded (graisse 400, contour, plein pour l'état actif). Les glyphes métier de <code>WebisportIcons</code> sont redessinés à la main sur sa grille et son trait (amendement de l'ADR 0010), chacun en contour et en plein (<code>icones/&lt;nom&gt;-plein.svg</code>), et posés ici à côté de la famille, à 24 et à 48 px. Ils sont <strong>à valider</strong> par Victor (#21). Material Symbols Rounded vient de Google Fonts : sans réseau, ses glyphes s'affichent en toutes lettres.</p>
<div class="panneau"><table><thead><tr><th>Glyphe</th><th>Ancien</th><th>À 24 px, avec la famille</th><th>À 48 px</th><th>Plein (état actif), avec la famille pleine</th><th>Sur le chrome : contour, plein</th></tr></thead><tbody>
${lines}
</tbody></table></div>
<h2>Sur la grille</h2>
<p class="note">Chaque glyphe à 10 px par unité : la grille de 24, la zone utile de 20 (cadre), le trait de 2 et ses bouts ronds.</p>
<div class="panneau" style="display:flex;gap:16px;flex-wrap:wrap">${GLYPHS.flatMap((g) => [`<figure style="margin:0">${grid(g.fichier)}<figcaption class="avert">${g.nom}</figcaption></figure>`, `<figure style="margin:0">${grid(`${g.fichier}-plein`)}<figcaption class="avert">${g.nom}, plein</figcaption></figure>`]).join('')}
<figure style="margin:0"><span style="display:inline-block;width:240px;height:240px;background-image:linear-gradient(${c.css('color.neutral.200')} 1px,transparent 1px),linear-gradient(90deg,${c.css('color.neutral.200')} 1px,transparent 1px);background-size:10px 10px;line-height:0">${ms('sports', 240)}</span><figcaption class="avert">Material : <code>sports</code>, pour le trait</figcaption></figure></div>`,
  )
}

/** Les gabarits de l'Écusson (récit 48), sous chaque Thème de référence, avec l'Écusson fictif. */
function templatesBoard(c: Context): string {
  const dataUri = (svg: string) =>
    `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
  const render = (t: ResolvedThemeEntry) => {
    const crest = {
      href: dataUri(
        crestOf(t, 400, c).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '),
      ),
      width: 400,
      height: 460,
    }
    const theme = t.theme
    // Une capture fictive de l'app, jamais celle d'un Club réel.
    const screenshot = {
      href: dataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1179 2556"><rect width="1179" height="2556" rx="96" fill="${c.css('color.neutral.50')}"/><rect width="1179" height="360" fill="${theme.chrome}"/><text x="589" y="1300" text-anchor="middle" font-family="sans-serif" font-size="72" fill="${c.css('color.neutral.600')}">Capture de l’app</text></svg>`,
      ),
      width: 1179,
      height: 2556,
    }
    const img = (svg: string, width: number, caption: string) =>
      `<figure style="margin:0"><img src="${dataUri(svg)}" width="${width}" alt="" style="display:block;border:1px solid var(--ws-line)"><figcaption class="avert">${caption}</figcaption></figure>`
    return `<div style="display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap">
${img(appIcon({ crest, theme }), 96, 'Icône d’app, 1024 px')}
<figure style="margin:0"><img src="${dataUri(appIcon({ crest, theme }))}" width="96" alt="" style="display:block;border-radius:50%;clip-path:circle(50%)"><figcaption class="avert">Masque rond</figcaption></figure>
${img(splashScreen({ crest, theme, width: 1290, height: 2796 }), 70, 'Démarrage')}
${img(storeFeatureGraphic({ crest, theme, clubName: t.name }), 220, 'Fiche Google Play')}
${img(storeScreenshot({ theme, screenshot: screenshot, caption: 'Les convocations du week-end', store: 'app-store', demo: true }), 90, 'Capture App Store')}
${img(storeScreenshot({ theme, screenshot: screenshot, caption: 'Les convocations du week-end', store: 'google-play', demo: true }), 90, 'Capture Google Play')}
<span style="background:var(--ws-chrome);padding:10px;border-radius:4px;line-height:0"><img src="${dataUri(lightBadge({ crest, width: 40 }))}" alt=""></span>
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
  couleur: colorBoard,
  typographie: typographyBoard,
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
        ...Object.keys(BOARDS),
      ]
        .map((id) => `<li><a href="./${id}.html">${id}</a></li>`)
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
  const chrome = ['google-chrome', 'chromium', 'chromium-browser'].find((b) => {
    try {
      execFileSync('which', [b], { stdio: 'ignore' })
      return true
    } catch {
      return false
    }
  })
  if (!chrome) throw new Error('aucun Chrome dans le PATH pour les captures')
  for (const name of pages.keys()) {
    const png = join(OUTPUT, name.replace(/\.html$/, '.png'))
    const height =
      { 'signatures.html': 5000, 'couleur.html': 2400, 'identite.html': 3700, 'icones.html': 2600 }[
        name
      ] ?? 2000
    execFileSync(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      `--window-size=1400,${height}`,
      `--screenshot=${png}`,
      `file://${join(OUTPUT, name)}`,
    ])
    if (existsSync(png)) console.log(png)
  }
}

if (import.meta.main) await main()
