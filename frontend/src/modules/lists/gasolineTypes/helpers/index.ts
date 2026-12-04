import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import { type GasolineTypeResponse, GasolineTypeKind } from 'src/api/lists/gasolineTypes/types.ts'
import type { SelectOption } from 'src/core/types/select.ts'
import type { Language } from 'src/i18n'
import { getLocalizedName } from 'src/core/helpers/localization.ts'

export const gasolineTypeKindOrder: Array<GasolineTypeKind> = [GasolineTypeKind.Common, GasolineTypeKind.Hybrid, GasolineTypeKind.Gas]

export const gasolineTypeKindGroups: Record<GasolineTypeKind, string | null> = {
  [GasolineTypeKind.Common]: null,
  [GasolineTypeKind.Hybrid]: 'gasolineTypes.hybrid',
  [GasolineTypeKind.Gas]: 'gasolineTypes.gas'
}

export const transformGasolineTypesToOptions = (gasolineTypes: Array<GasolineTypeResponse>, language: Language): Array<SelectOption<ID>> =>
  gasolineTypeKindOrder.flatMap((kind) =>
    gasolineTypes
      .filter(({ type }) => type === kind)
      .map((gasolineType) => ({ label: getLocalizedName(gasolineType, language), value: gasolineType.id, group: gasolineTypeKindGroups[kind] }))
  )
