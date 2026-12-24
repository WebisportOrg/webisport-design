// Le cadre d'un exemple, dans son iframe : il porte le Thème que la page lui donne, met l'Écusson
// fictif à la place de l'Emblème sous un Thème de Club, monte le comportement des Composants et
// annonce sa hauteur. Sans lui, l'exemple se lit à l'identité Webisport.

const root = document.documentElement
const example = document.querySelector('.example')
/** Le même exemple à l'identité d'un Club, quand il la montre. */
const club = document.getElementById('example-club')
const webisport = example.innerHTML
const minimum = Number(example.dataset.height ?? 0)

let behaviours = []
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

/** Applique un Thème : l'identité Webisport, ou l'`id` d'un Thème de référence. */
function applyTheme(theme) {
  root.dataset.theme = theme
  if (club && theme !== identity) {
    example.innerHTML =
      theme === 'webisport'
        ? webisport
        : club.innerHTML.replaceAll('/ecusson.svg', `/ecusson-${theme}.svg`)
    mount()
  }
  identity = theme
}

const mount = () => {
  for (const behaviour of behaviours) behaviour(example)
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
    if (typeof e.data?.theme !== 'string') return
    applyTheme(e.data.theme)
    // La page a pu manquer la hauteur, envoyée avant qu'elle n'écoute.
    announced = 0
    announce()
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
