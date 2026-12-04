import type { Language } from 'src/i18n'

export interface LocalizedName {
  readonly nameKa: string
  readonly nameEn: string
}

export const getLocalizedName = ({ nameKa, nameEn }: LocalizedName, language: Language): string =>
  language === 'en' ? nameEn : nameKa
