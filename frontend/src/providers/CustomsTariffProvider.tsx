import type { ReactNode } from 'react'
import { useEffect, useMemo } from 'react'
import { CustomsTariffApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { toCustomsTariff } from 'src/modules/customsClearance/helpers'
import { useCustomsTariffReducer } from 'src/modules/customsClearance/store/customsTariff.ts'
import { CustomsTariffContext } from 'src/providers/customsTariff/customsTariffContext.ts'
import type { CustomsTariffContextValue } from 'src/modules/customsClearance/types'

export const CustomsTariffProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useCustomsTariffReducer()
  const { tariff, isLoading } = state

  useEffect(() => {
    let isActive = true

    const loadCustomsTariff = async () => {
      const response = await CustomsTariffApi.getCustomsTariff()
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS && response.data) {
        dispatch({ type: 'SET_TARIFF', payload: toCustomsTariff(response.data) })
      }
      dispatch({ type: 'SET_LOADING', payload: false })
    }

    loadCustomsTariff().then()
    return () => {
      isActive = false
    }
  }, [dispatch])

  const value = useMemo<CustomsTariffContextValue>(() => ({ tariff, isLoading }), [tariff, isLoading])

  return <CustomsTariffContext.Provider value={value}>{children}</CustomsTariffContext.Provider>
}
