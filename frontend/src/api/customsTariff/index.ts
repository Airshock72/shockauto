import * as PrivateApi from 'src/api/privateRequest'
import type { CustomsTariffData } from 'src/api/customsTariff/types.ts'
import { parseCustomsTariff } from 'src/api/customsTariff/parsers.ts'

export const getCustomsTariff = async (): Promise<CustomsTariffData> => {
  const response = await PrivateApi.get('/CustomsTariff')
  return parseCustomsTariff(response)
}
