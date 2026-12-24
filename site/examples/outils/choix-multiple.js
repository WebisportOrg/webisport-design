// Ce que `<details>` ne donne pas au Choix multiple : le résumé à jour, dans l'ordre des options, « Tout
// choisir », la recherche, Échap, et la fermeture quand le focus ou un appui le quitte.
import { plain } from './texte.js'

/** « U11, U13 et 2 autres » : deux valeurs au plus, puis le reste en nombre. */
function summaryOf(values) {
  const rest = values.length - 2
  return values.slice(0, 2).join(', ') + (rest > 0 ? ` et ${rest} autre${rest > 1 ? 's' : ''}` : '')
}

export default function (root, signal) {
  for (const picker of root.querySelectorAll('.ws-choice-picker')) {
    const details = picker.querySelector('.ws-choice-picker__details')
    const summary = picker.querySelector('.ws-choice-picker__summary')
    const value = picker.querySelector('.ws-choice-picker__value')
    const options = [...picker.querySelectorAll('.ws-choice-picker__options .ws-checkbox')]
    const search = picker.querySelector('[type="search"]')
    const error = picker.querySelector('.ws-field__error')

    if (!details) continue
    if (summary.ariaDisabled === 'true')
      summary.addEventListener('click', (e) => e.preventDefault())

    details.addEventListener('change', (e) => {
      if (e.target === search) return
      const chosen = options.filter((o) => o.querySelector(':checked:not([data-selects])'))
      value.textContent = summaryOf(chosen.map((o) => o.textContent.trim())) || value.dataset.none
      value.classList.toggle('ws-choice-picker__value--none', chosen.length === 0)
      if (error && chosen.length > 0) {
        error.hidden = true
        summary.ariaInvalid = null
      }
    })
    // En capture : une recherche remplie se vide d'abord, par le Champ.
    details.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'Escape' || !details.open || (e.target === search && search.value)) return
        details.open = false
        summary.focus()
      },
      true,
    )
    picker.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !picker.contains(e.relatedTarget)) details.open = false
    })
    root.ownerDocument.addEventListener(
      'pointerdown',
      (e) => {
        if (!picker.contains(e.target)) details.open = false
      },
      { signal },
    )

    if (!search) continue
    const empty = picker.querySelector('.ws-choice-picker__empty')
    const status = picker.querySelector('[role="status"]')
    let pause
    const filter = () => {
      for (const o of options) o.hidden = !plain(o.textContent).includes(plain(search.value))
      for (const family of picker.querySelectorAll('.ws-choice-picker__family'))
        family.hidden = search.value !== ''
      const count = options.filter((o) => !o.hidden).length
      empty.hidden = count > 0
      empty.textContent = `${empty.dataset.none} ne contient « ${search.value} »`
      clearTimeout(pause)
      pause = setTimeout(() => {
        status.textContent = count === 1 ? '1 option' : `${count} options`
      }, 500)
    }
    search.addEventListener('input', filter)
    // Échap et le Bouton du Champ la vident sans qu'une saisie ait lieu.
    search.parentElement.addEventListener('click', filter)
    search.parentElement.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') filter()
    })
  }
}
