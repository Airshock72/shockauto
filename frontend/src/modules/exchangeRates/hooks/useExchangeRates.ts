import { useEffect, useMemo } from 'react'
import { ExchangeRatesApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { useExchangeRatesReducer } from 'src/modules/exchangeRates/store/exchangeRates.ts'
import { findRate, usdCurrencyCode } from 'src/modules/exchangeRates/helpers'
import type { ExchangeRates } from 'src/modules/exchangeRates/types'

const useExchangeRates = (): ExchangeRates => {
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

  return {
    usdRate,
    isLoading
  }
}

export default useExchangeRates
