import type { ReactNode } from 'react'
import { useEffect, useMemo } from 'react'
import { ExchangeRatesApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { useExchangeRatesReducer } from 'src/modules/exchangeRates/store/exchangeRates.ts'
import { findRate, usdCurrencyCode } from 'src/modules/exchangeRates/helpers'
import { ExchangeRatesContext } from 'src/providers/exchangeRates/exchangeRatesContext.ts'
import type { ExchangeRates } from 'src/modules/exchangeRates/types'

export const ExchangeRatesProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useExchangeRatesReducer()
  const { items, isLoading } = state
  const usdRate = useMemo(() => findRate(items, usdCurrencyCode), [items])

  useEffect(() => {
    let isActive = true

    const loadExchangeRates = async () => {
      const response = await ExchangeRatesApi.getExchangeRates()
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS) {
        dispatch({ type: 'SET_ITEMS', payload: response.data })
      }
      dispatch({ type: 'SET_LOADING', payload: false })
    }

    loadExchangeRates().then()
    return () => {
      isActive = false
    }
  }, [dispatch])

  const value = useMemo<ExchangeRates>(() => ({ usdRate, isLoading }), [usdRate, isLoading])

  return <ExchangeRatesContext.Provider value={value}>{children}</ExchangeRatesContext.Provider>
}
