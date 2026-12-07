import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import { type LocationResponse, CargoLocation } from 'src/api/lists/locations/types.ts'
import type { SelectOption } from 'src/core/types/select.ts'
import type { Language } from 'src/i18n'
import { getLocalizedName } from 'src/core/helpers/localization.ts'

export const cargoLocationOrder: Array<CargoLocation> = [CargoLocation.OnTheWayToGeorgia, CargoLocation.Georgia, CargoLocation.Abroad]

export const cargoLocationGroups: Record<CargoLocation, string | null> = {
  [CargoLocation.OnTheWayToGeorgia]: null,
  [CargoLocation.Georgia]: 'locations.georgia',
  [CargoLocation.Abroad]: 'locations.abroad'
}

export const transformLocationsToOptions = (locations: Array<LocationResponse>, language: Language): Array<SelectOption<ID>> =>
  cargoLocationOrder.flatMap((kind) =>
    locations
      .filter(({ type }) => type === kind)
      .map((location) => ({ label: getLocalizedName(location, language), value: location.id, group: cargoLocationGroups[kind] }))
  )
