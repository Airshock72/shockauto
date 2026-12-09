import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { GasolineTypesApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { useGasolineTypesReducer } from 'src/modules/lists/gasolineTypes/store/gasolineTypes.ts'
import { transformGasolineTypesToOptions } from 'src/modules/lists/gasolineTypes/helpers'
import type { GasolineTypes } from 'src/modules/lists/gasolineTypes/types'
import type { Language } from 'src/i18n'

const useGasolineTypes = (): GasolineTypes => {
  const [state, dispatch] = useGasolineTypesReducer()
  const { items, isLoading } = state
  const { i18n } = useTranslation()
  const language = (i18n.resolvedLanguage ?? 'ka') as Language
  const options = useMemo(() => transformGasolineTypesToOptions(items, language), [items, language])

  useEffect(() => {
    let isActive = true

    const loadGasolineTypes = async () => {
      const response = await GasolineTypesApi.getGasolineTypes()
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS) {
        dispatch({ type: 'SET_ITEMS', payload: response.data })
      }
      dispatch({ type: 'SET_LOADING', payload: false })
    }

    loadGasolineTypes().then()
    return () => {
      isActive = false
    }
  }, [dispatch])

  return {
    items,
    options,
    isLoading
  }
}

export default useGasolineTypes
