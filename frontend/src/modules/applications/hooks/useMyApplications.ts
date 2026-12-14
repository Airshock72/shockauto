import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { ApplicationsApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import type { Language } from 'src/i18n'
import useExchangeRates from 'src/modules/exchangeRates/hooks/useExchangeRates.ts'
import { useMyApplicationsReducer } from 'src/modules/applications/store/myApplications.ts'
import {
  getStatusTabs,
  statusActionParams,
  statusActionResults,
  statusActionTranslations,
  transformApplicationToCardItem
} from 'src/modules/applications/helpers/myApplications.ts'
import type {
  ApplicationCardItem,
  ApplicationStatus,
  ApplicationStatusAction,
  Currency,
  MyApplications
} from 'src/modules/applications/types'

const useMyApplications = (): MyApplications => {
  const { t, i18n } = useTranslation()
  const [state, dispatch] = useMyApplicationsReducer()
  const { items, isLoading, activeStatus, currencies, statusChange, isStatusAlertOpen, isChangingStatus } = state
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

  const openStatusAlert = (id: string, action: ApplicationStatusAction) => dispatch({ type: 'OPEN_STATUS_ALERT', payload: { id, action } })

  const closeStatusAlert = () => dispatch({ type: 'CLOSE_STATUS_ALERT' })

  const clearStatusChange = () => dispatch({ type: 'CLEAR_STATUS_CHANGE' })

  const confirmStatusChange = async () => {
    if (!statusChange || isChangingStatus) return

    const { id, action } = statusChange
    dispatch({ type: 'SET_CHANGING_STATUS', payload: true })
    const response = await ApplicationsApi.changeApplicationStatus({ id, action: statusActionParams[action] })
    dispatch({ type: 'SET_CHANGING_STATUS', payload: false })
    if (response.status !== ResponseStatuses.SUCCESS) return

    dispatch({ type: 'SET_ITEM_STATUS', payload: { id, status: statusActionResults[action] } })
    closeStatusAlert()
    toast.success(t(`${statusActionTranslations[action]}.success`))
  }

  return {
    applications,
    isLoading: isLoading || exchangeRates.isLoading,
    statusTabs,
    activeStatus,
    setActiveStatus,
    getCurrency,
    setCurrency,
    statusChange,
    isStatusAlertOpen,
    isChangingStatus,
    openStatusAlert,
    closeStatusAlert,
    clearStatusChange,
    confirmStatusChange
  }
}

export default useMyApplications
