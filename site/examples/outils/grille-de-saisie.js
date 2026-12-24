// Ajouter et retirer une ligne. Une ligne se nomme par sa première cellule, ou par son rang ; retirer la
// seule ligne la vide. L'ajout se dit dans la région de la Grille, le retrait par l'Annonce, jamais les
// deux. Tab passe d'une cellule à l'autre, comme dans tout formulaire.
import { announce } from './annonce.js'

let created = 0

export default function (root) {
  for (const grid of root.querySelectorAll('.ws-editable-grid')) {
    const body = grid.querySelector('tbody')
    const status = grid.querySelector('[role="status"]')
    const add = grid.querySelector('[data-add]')
    const max = Number(grid.dataset.max ?? Number.POSITIVE_INFINITY)
    const cells = (row) => [...row.querySelectorAll('input, select')]
    const remover = (row) => row.querySelector('[data-remove]')
    const nameOf = (row) => cells(row)[0].value.trim() || `${[...body.rows].indexOf(row) + 1}`

    const refresh = () => {
      for (const row of body.rows) {
        row.querySelector('[id*="-ligne-"]').textContent = nameOf(row)
        remover(row).ariaLabel = `Retirer la ligne ${nameOf(row)}`
      }
      add.disabled = body.rows.length >= max
    }
    /** Une ligne vide, copiée de la première, avec ses propres identifiants. */
    const blank = () => {
      const row = body.rows[0].cloneNode(true)
      const suffix = `-n${++created}`
      const own = new Set([...row.querySelectorAll('[id]')].map((e) => e.id))
      for (const element of row.querySelectorAll('[id], [for], [aria-labelledby]'))
        for (const name of ['id', 'for', 'aria-labelledby']) {
          const value = element.getAttribute(name)
          if (value)
            element.setAttribute(
              name,
              value.replace(/\S+/g, (id) => (own.has(id) ? id + suffix : id)),
            )
        }
      for (const error of row.querySelectorAll('.ws-field__error')) error.remove()
      for (const cell of cells(row)) {
        cell.removeAttribute('aria-invalid')
        cell.removeAttribute('aria-describedby')
        if (cell.matches('select')) cell.selectedIndex = 0
        else cell.value = ''
      }
      return row
    }

    add.addEventListener('click', () => {
      const row = blank()
      body.append(row)
      refresh()
      cells(row)[0].focus()
      status.textContent = `Ligne ${body.rows.length} ajoutée`
    })
    body.addEventListener('input', refresh)
    body.addEventListener('click', (e) => {
      const button = e.target.closest('[data-remove]')
      if (!button) return
      status.textContent = ''
      const row = button.closest('tr')
      const name = nameOf(row)
      const after = row.nextElementSibling
      const last = body.rows.length === 1
      const filler = last && blank()
      const next = after ?? row.previousElementSibling
      if (filler) row.replaceWith(filler)
      else row.remove()
      refresh()
      if (filler) cells(filler)[0].focus()
      else remover(next).focus()
      const undo = () => {
        if (filler) filler.replaceWith(row)
        else body.insertBefore(row, after)
        refresh()
        button.focus()
        announce(root, { text: `Ligne ${name} rétablie`, trigger: button })
      }
      announce(root, {
        text: `Ligne ${name} retirée`,
        undo,
        trigger: filler ? cells(filler)[0] : remover(next),
      })
    })
  }
}
