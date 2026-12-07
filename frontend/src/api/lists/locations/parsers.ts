import type { GlobalResponse } from 'src/api/types/apiGlobalTypes.ts'
import { type LocationResponse, type LocationsData, CargoLocation } from 'src/api/lists/locations/types.ts'
import { throwException } from 'src/core/helpers'

export const parseLocations = (response: GlobalResponse): LocationsData => {
  if (!response.content) return { data: [], status: response.status }
  const content = response.content as Array<LocationResponse>
  try {
    return {
      data: content.map((location) => ({
        id: location.id,
        nameKa: location.nameKa ?? '',
        nameEn: location.nameEn ?? '',
        type: location.type ?? CargoLocation.Georgia
      })),
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return { data: [], status: response.status }
  }
}
