// Les formats de nombre du Socle (récit 36, ADR 0005) : DM Sans n'a pas l'espace fine insécable
// U+202F que `Intl` emploie en français ; les formats la remplacent par l'insécable U+00A0.
import { describe, expect, it } from 'vitest'
import { formatAmount, formatNumber, withoutNarrowSpace } from './number-format.ts'

const NBSP = ' '

describe('les formats de nombre du Socle', () => {
  it('séparent les milliers par une espace insécable, jamais par U+202F', () => {
    expect(formatNumber(1234567)).toBe(`1${NBSP}234${NBSP}567`)
  })

  it('gardent la virgule décimale française', () => {
    expect(formatNumber(1234.5, { minimumFractionDigits: 2 })).toBe(`1${NBSP}234,50`)
  })

  it('écrivent un montant en euros avec une insécable avant le symbole', () => {
    expect(formatAmount(1500)).toBe(`1${NBSP}500,00${NBSP}€`)
  })

  it('remplacent U+202F dans un texte déjà formaté', () => {
    expect(withoutNarrowSpace('12 000 €')).toBe(`12${NBSP}000${NBSP}€`)
  })
})
