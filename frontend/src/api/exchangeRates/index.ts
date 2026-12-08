import * as PrivateApi from 'src/api/privateRequest'
import type { ExchangeRatesData } from 'src/api/exchangeRates/types.ts'
import { parseExchangeRates } from 'src/api/exchangeRates/parsers.ts'

export const getExchangeRates = async (): Promise<ExchangeRatesData> => {
  const response = await PrivateApi.get('/ExchangeRate')
  return parseExchangeRates(response)
}
