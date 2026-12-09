import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import type { SelectOption } from 'src/core/types/select.ts'
import type { CarCategoryResponse } from 'src/api/lists/carCategories/types.ts'

export interface CarCategories {
  readonly items: Array<CarCategoryResponse>
  readonly options: Array<SelectOption<ID>>
  readonly isLoading: boolean
}
