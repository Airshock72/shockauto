import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { LocationsApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { useLocationsReducer } from 'src/modules/lists/locations/store/locations.ts'
import { transformLocationsToOptions } from 'src/modules/lists/locations/helpers'
import type { Locations } from 'src/modules/lists/locations/types'
import type { Language } from 'src/i18n'

const useLocations = (): Locations => {
  const [state, dispatch] = useLocationsReducer()
  const { items, isLoading } = state
  const { i18n } = useTranslation()
  const language = (i18n.resolvedLanguage ?? 'ka') as Language
  const options = useMemo(() => transformLocationsToOptions(items, language), [items, language])

  useEffect(() => {
    let isActive = true

    const loadLocations = async () => {
      const response = await LocationsApi.getLocations()
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS) {
        dispatch({ type: 'SET_ITEMS', payload: response.data })
      }
      dispatch({ type: 'SET_LOADING', payload: false })
    }

    loadLocations().then()
    return () => {
      isActive = false
    }
  }, [dispatch])

  return {
    options,
    isLoading
  }
}

export default useLocations
