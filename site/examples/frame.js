// Le cadre d'un exemple, dans son iframe : il porte le Thème que la page lui donne, de référence ou
// calculé, met l'Écusson fictif à la place de l'Emblème sous un Thème de Club, monte le comportement
// des Composants et annonce sa hauteur. Sans lui, l'exemple se lit à l'identité Webisport.

const root = document.documentElement
const example = document.querySelector('.example')
/** Le même exemple à l'identité d'un Club, quand il la montre. */
const club = document.getElementById('example-club')
const webisport = example.innerHTML
const minimum = Number(example.dataset.height ?? 0)

let behaviours = []
/** Ce qu'un comportement écoute hors de l'exemple s'arrête quand il se remonte. */
let mounted
let identity = 'webisport'
let announced = 0

/** Ce qui flotte sous l'exemple, comme une liste ouverte, garde un peu d'air avant le bord du cadre. */
const AIR = 16

function announce() {
  const { scrollHeight, offsetHeight } = document.body
  const height = Math.max(minimum, scrollHeight + (scrollHeight > offsetHeight ? AIR : 0))
  if (height === announced) return
  announced = height
  parent.postMessage({ example: location.pathname, height }, location.origin)
}

// --- Le Thème ---

/** L'Écusson fictif d'un exemple, dont la construction fait un fichier par Thème de référence. */
const CREST = '/exemples/images/ecusson.svg'
/** Les variables posées par un Thème calculé, à retirer avant le suivant. */
let injected = []
/** L'Écusson d'un Thème calculé : une image faite ici, pour que ses couleurs ne soient dans aucune adresse. */
let crest
let crestSource
/** Le numéro du dernier Thème reçu : un plus ancien, dont l'Écusson arrive après, se tait. */
let latest = 0

async function computedCrest([color1, color2]) {
  crestSource ??= fetch(CREST).then((response) => response.text())
  const svg = (await crestSource)
    .replaceAll('{{couleur-1}}', color1)
    .replaceAll('{{couleur-2}}', color2)
  return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
}

/** Met l'exemple à l'identité Webisport, ou à celle d'un Club avec cet Écusson. */
function show(next, image) {
  if (club && next !== identity) {
    example.innerHTML = next === 'webisport' ? webisport : club.innerHTML.replaceAll(CREST, image)
    mount()
  }
  identity = next
}

/**
 * Applique un Thème : l'identité Webisport, l'`id` d'un Thème de référence, ou un Thème calculé par la
 * page (`{ variables, colors }`).
 */
async function applyTheme(theme) {
  const number = ++latest
  const computed = typeof theme === 'object'
  const image = computed && club ? await computedCrest(theme.colors) : undefined
  if (number !== latest) {
    if (image) URL.revokeObjectURL(image)
    return
  }
  for (const variable of injected) root.style.removeProperty(variable)
  injected = computed ? Object.keys(theme.variables) : []
  for (const variable of injected) root.style.setProperty(variable, theme.variables[variable])
  root.dataset.theme = computed ? 'calcule' : theme
  const former = crest
  crest = image
  // D'un Thème calculé à l'autre, seul l'Écusson change : ce que la personne a ouvert reste ouvert.
  if (computed && identity === 'calcule')
    for (const img of example.querySelectorAll('img[src^="blob:"]')) img.src = image
  else show(computed ? 'calcule' : theme, image ?? CREST.replace('.svg', `-${theme}.svg`))
  if (former) URL.revokeObjectURL(former)
}

const mount = () => {
  mounted?.abort()
  mounted = new AbortController()
  for (const behaviour of behaviours) behaviour(example, mounted.signal)
}

/** Lance le cadre, avec le comportement de chaque Composant de l'exemple. */
export function start(list) {
  behaviours = list
  mount()
  applyTheme(root.dataset.theme)
  // Une adresse d'exemple ne mène nulle part, et un formulaire n'envoie rien.
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]')
    if (link && !link.getAttribute('href').startsWith('#')) e.preventDefault()
  })
  document.addEventListener('submit', (e) => e.preventDefault())
  window.addEventListener('message', (e) => {
    if (e.source !== parent || e.origin !== location.origin) return
    if (!e.data?.theme) return
    applyTheme(e.data.theme).then(() => {
      // La page a pu manquer la hauteur, envoyée avant qu'elle n'écoute.
      announced = 0
      announce()
    })
  })
  // Un Menu qui s'ouvre ou un détail qui se déplie change la hauteur sans changer celle du corps.
  new MutationObserver(() => requestAnimationFrame(announce)).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
  })
  new ResizeObserver(announce).observe(document.body)
  announce()
  root.dataset.ready = 'true'
}
