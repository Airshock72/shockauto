import { createContext } from 'react'
import type { ExchangeRates } from 'src/modules/exchangeRates/types'

export const ExchangeRatesContext = createContext<ExchangeRates | null>(null)
