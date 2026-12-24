// Les flèches, tracées d'après la place des Tâches : du bord droit de celle qui bloque au bord gauche de
// celle qu'elle bloque. Celles de la Tâche survolée, ou dont le libellé a le focus, sont mises en avant.
const SVG = 'http://www.w3.org/2000/svg'
const TIP = 6

export default function (root) {
  for (const waves of root.querySelectorAll('.ws-blocking-graph__waves')) {
    const drawing = waves.querySelector('.ws-blocking-graph__arrows')
    if (!drawing) continue
    const tasks = [...waves.querySelectorAll('.ws-blocking-graph__task')]
    let lit = null

    const draw = () => {
      const origin = waves.getBoundingClientRect()
      const arrows = tasks.flatMap((task) =>
        (task.dataset.blockedBy ?? '')
          .split(' ')
          .filter(Boolean)
          .map((id) => {
            const from = tasks.find((t) => t.id === id)
            const [a, b] = [from.getBoundingClientRect(), task.getBoundingClientRect()]
            const [x1, y1] = [a.right - origin.left, a.top + a.height / 2 - origin.top]
            const [x2, y2] = [b.left - origin.left, b.top + b.height / 2 - origin.top]
            // La courbe reste entre les deux dernières vagues, pour ne pas passer sous une Tâche.
            const start = Math.max(x1, x2 - 48)
            const middle = (start + x2) / 2
            const arrow = document.createElementNS(SVG, 'path')
            arrow.setAttribute(
              'd',
              `M${x1} ${y1}H${start}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}m${-TIP} ${-TIP}l${TIP} ${TIP}l${-TIP} ${TIP}`,
            )
            arrow.classList.add('ws-blocking-graph__arrow')
            const closed = from.matches('.ws-blocking-graph__task--closed')
            arrow.classList.toggle('ws-blocking-graph__arrow--closed', closed)
            arrow.classList.toggle('ws-blocking-graph__arrow--lit', lit === from || lit === task)
            return arrow
          }),
      )
      drawing.replaceChildren(...arrows)
    }
    const light = (task) => {
      lit = task
      draw()
    }
    for (const task of tasks) {
      task.addEventListener('pointerenter', () => light(task))
      task.addEventListener('pointerleave', () => light(null))
      task.addEventListener('focusin', () => {
        light(task)
        task.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      })
      task.addEventListener('focusout', () => light(null))
    }
    new ResizeObserver(draw).observe(waves)
  }
}
