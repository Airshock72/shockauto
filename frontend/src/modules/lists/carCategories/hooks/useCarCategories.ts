import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { CarCategoriesApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { useCarCategoriesReducer } from 'src/modules/lists/carCategories/store/carCategories.ts'
import { transformCarCategoriesToOptions } from 'src/modules/lists/carCategories/helpers'
import type { CarCategories } from 'src/modules/lists/carCategories/types'
import type { Language } from 'src/i18n'

const useCarCategories = (): CarCategories => {
  const [state, dispatch] = useCarCategoriesReducer()
  const { items, isLoading } = state
  const { i18n } = useTranslation()
  const language = (i18n.resolvedLanguage ?? 'ka') as Language
  const options = useMemo(() => transformCarCategoriesToOptions(items, language), [items, language])

  useEffect(() => {
    let isActive = true

    const loadCarCategories = async () => {
      const response = await CarCategoriesApi.getCarCategories()
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS) {
        dispatch({ type: 'SET_ITEMS', payload: response.data })
      }
      dispatch({ type: 'SET_LOADING', payload: false })
    }

    loadCarCategories().then()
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

export default useCarCategories
