import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { ApplicationsApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import type { Language } from 'src/i18n'
import useExchangeRates from 'src/modules/exchangeRates/hooks/useExchangeRates.ts'
import { useMyApplicationsReducer } from 'src/modules/applications/store/myApplications.ts'
import { getStatusTabs, transformApplicationToCardItem } from 'src/modules/applications/helpers/myApplications.ts'
import type { ApplicationCardItem, ApplicationStatus, Currency, MyApplications } from 'src/modules/applications/types'

const useMyApplications = (): MyApplications => {
  const { t, i18n } = useTranslation()
  const [state, dispatch] = useMyApplicationsReducer()
  const { items, isLoading, activeStatus, currencies } = state
  const exchangeRates = useExchangeRates()
  const language = (i18n.resolvedLanguage ?? 'ka') as Language
  const applications = useMemo(
    () => items.map((item) => transformApplicationToCardItem(item, exchangeRates.usdRate, language, t)),
    [items, exchangeRates.usdRate, language, t]
  )
  const statusTabs = useMemo(() => getStatusTabs(items), [items])

  useEffect(() => {
    let isActive = true

    const loadApplications = async () => {
      const response = await ApplicationsApi.getApplications()
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS) {
        dispatch({ type: 'SET_ITEMS', payload: response.data })
      }
      dispatch({ type: 'SET_LOADING', payload: false })
    }

    loadApplications().then()
    return () => {
      isActive = false
    }
  }, [dispatch])

  const setActiveStatus = (status: ApplicationStatus) => dispatch({ type: 'SET_ACTIVE_STATUS', payload: status })

  const getCurrency = (application: ApplicationCardItem): Currency => currencies[application.id] ?? application.originalCurrency

  const setCurrency = (id: string, currency: Currency) => dispatch({ type: 'SET_CURRENCY', payload: { id, currency } })

  return {
    applications,
    isLoading: isLoading || exchangeRates.isLoading,
    statusTabs,
    activeStatus,
    setActiveStatus,
    getCurrency,
    setCurrency
  }
}

export default useMyApplications
