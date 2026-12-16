import { useContext } from 'react'
import { ExchangeRatesContext } from 'src/providers/exchangeRates/exchangeRatesContext.ts'
import type { ExchangeRates } from 'src/modules/exchangeRates/types'

const useExchangeRates = (): ExchangeRates => {
  const context = useContext(ExchangeRatesContext)
  if (!context) throw new Error('useExchangeRates must be used within ExchangeRatesProvider')
  return context
}

export default useExchangeRates
