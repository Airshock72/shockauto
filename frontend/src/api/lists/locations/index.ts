import * as PrivateApi from 'src/api/privateRequest'
import type { LocationsData } from 'src/api/lists/locations/types.ts'
import { parseLocations } from 'src/api/lists/locations/parsers.ts'

export const getLocations = async (): Promise<LocationsData> => {
  const response = await PrivateApi.get('/List/Locations')
  return parseLocations(response)
}
