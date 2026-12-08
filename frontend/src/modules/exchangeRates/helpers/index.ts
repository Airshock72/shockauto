import type { ExchangeRateResponse } from 'src/api/exchangeRates/types.ts'

export const usdCurrencyCode = 'USD'

export const findRate = (rates: Array<ExchangeRateResponse>, currencyCode: string): number | null =>
  rates.find((rate) => rate.currencyCode.toUpperCase() === currencyCode && rate.rate > 0)?.rate ?? null
