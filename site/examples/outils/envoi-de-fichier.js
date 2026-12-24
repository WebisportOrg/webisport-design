// L'Envoi de fichier : le Bouton ouvre le sélecteur du système, la zone accepte un dépôt. Un type ou une
// taille refusés ne partent pas ; les autres partent aussitôt, et ne se disent envoyés qu'à la réponse
// du serveur. Ici rien ne part : l'envoi est simulé, en 2 s.
import { announce } from './annonce.js'

const sizeOf = (bytes) => {
  const [value, unit] = bytes < 1e6 ? [bytes / 1e3, 'ko'] : [bytes / 1e6, 'Mo']
  const digits = { maximumFractionDigits: unit === 'ko' ? 0 : 1 }
  return `${value.toLocaleString('fr', digits).replaceAll('\u202f', '\u00a0')}\u00a0${unit}`
}
const accepts = (input, { type }) =>
  input.accept
    .split(',')
    .some((a) => (a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a))

const icon = (name) => `<span class="ws-icon ws-icon--${name}" aria-hidden="true"></span>`

function documents(root, upload) {
  const input = upload.querySelector('input[type="file"]')
  const list = upload.querySelector('.ws-file-upload__files')
  const status = upload.querySelector(':scope > [role="status"]')
  const choose = upload.querySelector('.ws-file-upload__zone .ws-button')

  const wire = (row) => {
    const button = row.querySelector('[data-remove]')
    const name = row.querySelector('.ws-file-upload__name').textContent
    button.addEventListener('click', () => {
      const after = row.nextElementSibling
      const next = after ?? row.previousElementSibling
      row.remove()
      list.hidden = list.children.length === 0
      ;(next?.querySelector('[data-remove]') ?? choose).focus()
      const undo = () => {
        list.insertBefore(row, after)
        list.hidden = false
        button.focus()
        announce(root, { text: `${name} rétabli`, trigger: button })
      }
      announce(root, { text: `${name} retiré`, undo, trigger: next ? undefined : choose })
    })
  }
  for (const row of list.children) wire(row)

  const add = (file) => {
    const row = document.createElement('li')
    row.className = 'ws-file-upload__file'
    row.innerHTML = `${icon(file.type.startsWith('image/') ? 'image' : 'description')}
      <div>
        <p class="ws-file-upload__name"></p>
        <p class="ws-file-upload__detail"><span>${sizeOf(file.size)}</span></p>
      </div>
      <button type="button" class="ws-button ws-button--quiet ws-button--icon ws-button--compact" data-remove>
        ${icon('close')}
      </button>`
    row.querySelector('.ws-file-upload__name').textContent = file.name
    row.querySelector('[data-remove]').ariaLabel = `Retirer ${file.name}`
    list.append(row)
    list.hidden = false
    wire(row)

    const tooBig = file.size > Number(upload.dataset.maxBytes ?? Number.POSITIVE_INFINITY)
    if (tooBig || !accepts(input, file)) {
      const reason = tooBig
        ? `il pèse plus de ${sizeOf(Number(upload.dataset.maxBytes))}. Allégez-le, puis choisissez-le à nouveau.`
        : 'seuls les PDF et les images sont acceptés. Enregistrez-le en PDF.'
      const error = document.createElement('p')
      error.className = 'ws-field__error'
      error.innerHTML = icon('error')
      error.append(`${file.name} n’a pas été envoyé\u00a0: ${reason}`)
      row.classList.add('ws-file-upload__file--refused')
      row.append(error)
      status.textContent = `${file.name} refusé\u00a0: ${reason}`
      return
    }

    row.insertAdjacentHTML(
      'beforeend',
      `<div class="ws-progress">
        <div class="ws-progress__head">
          <span class="ws-progress__label">Envoi</span>
          <span class="ws-progress__value" aria-hidden="true"></span>
        </div>
        <progress class="ws-visually-hidden" max="100"></progress>
        <span class="ws-progress__rail" aria-hidden="true"><span class="ws-progress__fill"></span></span>
      </div>`,
    )
    const bar = row.querySelector('.ws-progress')
    const progress = bar.querySelector('progress')
    progress.ariaLabel = `Envoi de ${file.name}`
    const advance = (value) => {
      if (!row.isConnected) return
      if (value === 100) {
        bar.remove()
        row
          .querySelector('.ws-file-upload__detail')
          .insertAdjacentHTML(
            'beforeend',
            `<span class="ws-file-upload__sent">${icon('check_circle')}Envoyé</span>`,
          )
        status.textContent = `${file.name} envoyé`
        return
      }
      progress.value = value
      bar.style.setProperty('--progress', value)
      bar.querySelector('.ws-progress__value').textContent = `${value}\u00a0%`
      setTimeout(advance, 400, value + 20)
    }
    advance(20)
  }
  return (files) => files.forEach(add)
}

function image(upload) {
  const zone = upload.querySelector('.ws-file-upload__zone')
  const preview = upload.querySelector('.ws-file-upload__preview')
  const choose = zone.querySelector('.ws-button')
  const replace = preview.querySelector('[data-replace]')
  const input = upload.querySelector('input[type="file"]')
  const show = (chosen) => {
    zone.hidden = chosen
    preview.hidden = !chosen
    ;(chosen ? replace : choose).focus()
  }
  replace.addEventListener('click', () => input.click())
  preview.querySelector('[data-remove-image]').addEventListener('click', () => show(false))
  return ([file]) => {
    if (!file || !accepts(input, file)) return
    preview.querySelector('img').src = URL.createObjectURL(file)
    show(true)
  }
}

/** Le cadre du recadrage : l'image glisse sous lui, sans jamais découvrir son bord. */
function crop(frame) {
  const picture = frame.querySelector('img')
  let x = 0
  let y = 0
  let zoom = 1
  const place = (nextX, nextY, nextZoom = zoom) => {
    zoom = Math.min(3, Math.max(1, nextZoom))
    const limit = (zoom - 1) * 50
    x = Math.min(limit, Math.max(-limit, nextX))
    y = Math.min(limit, Math.max(-limit, nextY))
    for (const [name, value] of Object.entries({ x, y, zoom }))
      picture.style.setProperty(`--${name}`, value)
  }
  // Un peu agrandie au départ, pour qu'elle se déplace dans les deux sens.
  place(0, 0, 1.4)
  const MOVES = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }
  const ZOOMS = { '+': 0.1, '=': 0.1, '-': -0.1, '−': -0.1 }
  frame.addEventListener('keydown', (e) => {
    const move = MOVES[e.key]
    if (move) place(x + move[0], y + move[1])
    else if (ZOOMS[e.key]) place(x, y, zoom + ZOOMS[e.key])
    else return
    e.preventDefault()
  })
  frame.addEventListener('pointerdown', (e) => frame.setPointerCapture(e.pointerId))
  frame.addEventListener('pointermove', (e) => {
    if (!frame.hasPointerCapture(e.pointerId)) return
    place(x + (e.movementX / frame.clientWidth) * 100, y + (e.movementY / frame.clientHeight) * 100)
  })
  frame.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      place(x, y, zoom - Math.sign(e.deltaY) * 0.1)
    },
    { passive: false },
  )
}

export default function (root) {
  for (const frame of root.querySelectorAll('.ws-file-upload__crop')) crop(frame)
  for (const upload of root.querySelectorAll('.ws-file-upload')) {
    const input = upload.querySelector('input[type="file"]')
    const zone = upload.querySelector('.ws-file-upload__zone')
    const phrase = zone.querySelector('span.ws-file-upload__drop:not(.ws-icon)')
    const choose = zone.querySelector('.ws-button')
    if (choose.disabled) continue
    const list = upload.querySelector('.ws-file-upload__files')
    let receive = () => {}
    if (upload.matches('[data-image]')) receive = image(upload)
    else if (list) receive = documents(root, upload)
    choose.addEventListener('click', () => input.click())
    input.addEventListener('change', () => {
      receive([...input.files])
      input.value = ''
    })
    if (!phrase) continue
    const invitation = phrase.textContent
    const over = (is) => {
      zone.classList.toggle('ws-file-upload__zone--over', is)
      phrase.textContent = is ? 'Déposez pour envoyer' : invitation
    }
    zone.addEventListener('dragover', (e) => {
      e.preventDefault()
      over(true)
    })
    zone.addEventListener('dragleave', (e) => {
      if (!zone.contains(e.relatedTarget)) over(false)
    })
    zone.addEventListener('drop', (e) => {
      e.preventDefault()
      over(false)
      receive([...e.dataTransfer.files])
    })
  }
}
