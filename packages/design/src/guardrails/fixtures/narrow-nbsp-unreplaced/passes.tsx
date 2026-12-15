import { formatNumber } from '@webisport/design/number-format'

export function Amount({ value }: { value: number }) {
  return <span>{formatNumber(value)}</span>
}
