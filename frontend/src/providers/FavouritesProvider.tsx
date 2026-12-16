import type { ReactNode } from 'react'
import { useCallback, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { ApplicationsApi } from 'src/api'
import { type GUID, ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import type { Language } from 'src/i18n'
import type { Currency } from 'src/modules/applications/types'
import useExchangeRates from 'src/modules/exchangeRates/hooks/useExchangeRates.ts'
import { useFavouritesReducer } from 'src/modules/favourites/store/favourites.ts'
import { favouriteToasts, transformFavouriteToMiniCardItem } from 'src/modules/favourites/helpers'
import { FavouritesContext } from 'src/providers/favourites/favouritesContext.ts'
import type { FavouritesContextValue } from 'src/modules/favourites/types'

export const FavouritesProvider = ({ children }: { children: ReactNode }) => {
  const { t, i18n } = useTranslation()
  const [state, dispatch] = useFavouritesReducer()
  const { items, isLoading, pendingIds, currency } = state
  const { usdRate } = useExchangeRates()
  const isConvertible = usdRate !== null
  const language = (i18n.resolvedLanguage ?? 'ka') as Language
  const miniCardItems = useMemo(
    () => items.map((item) => transformFavouriteToMiniCardItem(item, usdRate, language)),
    [items, usdRate, language]
  )

  const loadFavourites = useCallback(async () => {
    const response = await ApplicationsApi.getFavouriteApplications()
    if (response.status === ResponseStatuses.SUCCESS) {
      dispatch({ type: 'SET_ITEMS', payload: response.data })
    }
    dispatch({ type: 'SET_LOADING', payload: false })
  }, [dispatch])

  useEffect(() => {
    loadFavourites().then()
  }, [loadFavourites])

  const setCurrency = useCallback((value: Currency) => dispatch({ type: 'SET_CURRENCY', payload: value }), [dispatch])

  const isFavourite = useCallback((id: GUID) => items.some((item) => item.id === id), [items])

  const isPending = useCallback((id: GUID) => pendingIds.includes(id), [pendingIds])

  const toggleFavourite = useCallback(async (id: GUID) => {
    if (pendingIds.includes(id)) return false

    const shouldAdd = !items.some((item) => item.id === id)
    dispatch({ type: 'ADD_PENDING', payload: id })
    const response = await ApplicationsApi.changeApplicationFavourite({ id, isFavourite: shouldAdd })
    const isSuccess = response.status === ResponseStatuses.SUCCESS

    if (isSuccess) {
      if (shouldAdd) {
        await loadFavourites()
      } else {
        dispatch({ type: 'REMOVE_ITEM', payload: id })
      }
      toast.success(t(shouldAdd ? favouriteToasts.added : favouriteToasts.removed))
    }
    dispatch({ type: 'REMOVE_PENDING', payload: id })
    return isSuccess
  }, [dispatch, items, pendingIds, loadFavourites, t])

  const value = useMemo<FavouritesContextValue>(
    () => ({ items: miniCardItems, isLoading, currency, isConvertible, setCurrency, isFavourite, isPending, toggleFavourite }),
    [miniCardItems, isLoading, currency, isConvertible, setCurrency, isFavourite, isPending, toggleFavourite]
  )

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>
}
