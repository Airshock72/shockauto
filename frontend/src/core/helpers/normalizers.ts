export type Normalizer = (value: string) => string

export const normalizeEmail: Normalizer = (value) => value.replace(/[^A-Za-z0-9@._+-]/g, '')

export const normalizeDigits: Normalizer = (value) => value.replace(/\D/g, '')

export const normalizeDecimal = (fractionDigits: number): Normalizer => (value) => {
  const [integer = '', ...fraction] = value.replace(/,/g, '.').replace(/[^\d.]/g, '').split('.')
  if (fraction.length === 0) return integer
  return `${integer || '0'}.${fraction.join('').slice(0, fractionDigits)}`
}
