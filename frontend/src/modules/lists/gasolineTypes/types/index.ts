import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import type { SelectOption } from 'src/core/types/select.ts'
import type { GasolineTypeResponse } from 'src/api/lists/gasolineTypes/types.ts'

export interface GasolineTypes {
  readonly items: Array<GasolineTypeResponse>
  readonly options: Array<SelectOption<ID>>
  readonly isLoading: boolean
}
