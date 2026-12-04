import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import type { CarCategoryResponse } from 'src/api/lists/carCategories/types.ts'
import type { SelectOption } from 'src/core/types/select.ts'
import type { Language } from 'src/i18n'
import { getLocalizedName } from 'src/core/helpers/localization.ts'

export const transformCarCategoriesToOptions = (carCategories: Array<CarCategoryResponse>, language: Language): Array<SelectOption<ID>> =>
  carCategories.map((carCategory) => ({ label: getLocalizedName(carCategory, language), value: carCategory.id }))
