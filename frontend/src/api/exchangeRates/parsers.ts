import type { GlobalResponse } from 'src/api/types/apiGlobalTypes.ts'
import type { ExchangeRateResponse, ExchangeRatesData } from 'src/api/exchangeRates/types.ts'
import { throwException } from 'src/core/helpers'

export const parseExchangeRates = (response: GlobalResponse): ExchangeRatesData => {
  if (!response.content) return { data: [], status: response.status }
  const content = response.content as Array<ExchangeRateResponse>
  try {
    return {
      data: content.map((exchangeRate) => ({
        currencyCode: exchangeRate.currencyCode ?? '',
        rate: exchangeRate.rate ?? 0,
        validFrom: exchangeRate.validFrom ?? ''
      })),
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return { data: [], status: response.status }
  }
}
