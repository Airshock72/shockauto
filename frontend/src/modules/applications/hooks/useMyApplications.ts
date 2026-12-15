import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { ApplicationsApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import type { Language } from 'src/i18n'
import useExchangeRates from 'src/modules/exchangeRates/hooks/useExchangeRates.ts'
import { useMyApplicationsReducer } from 'src/modules/applications/store/myApplications.ts'
import {
  applicationStatusParams,
  getApplicationsTotal,
  getApplicationStatusFromSearch,
  getStatusTabs,
  statusActionParams,
  statusActionResults,
  statusActionTranslations,
  statusSearchParam,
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
  const [searchParams, setSearchParams] = useSearchParams()
  const { items, statusCounts, isStatusCountsLoading, isLoading, currencies, statusChange, isStatusAlertOpen, isChangingStatus } = state
  const activeStatus = getApplicationStatusFromSearch(searchParams.get(statusSearchParam))
  const exchangeRates = useExchangeRates()
  const language = (i18n.resolvedLanguage ?? 'ka') as Language
  const applications = useMemo(
    () => items.map((item) => transformApplicationToCardItem(item, exchangeRates.usdRate, language, t)),
    [items, exchangeRates.usdRate, language, t]
  )
  const statusTabs = useMemo(() => getStatusTabs(statusCounts), [statusCounts])
  const applicationsCount = getApplicationsTotal(statusCounts)

  useEffect(() => {
    let isActive = true

    const loadApplications = async () => {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await ApplicationsApi.getApplications({ status: applicationStatusParams[activeStatus] })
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
  }, [dispatch, activeStatus])

  useEffect(() => {
    let isActive = true

    const loadStatusCounts = async () => {
      const response = await ApplicationsApi.getApplicationStatusCounts()
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS) {
        dispatch({ type: 'SET_STATUS_COUNTS', payload: response.data })
      } else {
        dispatch({ type: 'SET_STATUS_COUNTS_LOADING', payload: false })
      }
    }

    loadStatusCounts().then()
    return () => {
      isActive = false
    }
  }, [dispatch])

  const setActiveStatus = (status: ApplicationStatus) => setSearchParams(
    (params) => {
      params.set(statusSearchParam, status)
      return params
    },
    { replace: true }
  )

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

    const resultStatus = statusActionResults[action]
    if (resultStatus) {
      dispatch({ type: 'SET_ITEM_STATUS', payload: { id, status: resultStatus } })
    } else {
      dispatch({ type: 'REMOVE_ITEM', payload: id })
    }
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
    confirmStatusChange,
    applicationsCount,
    isCountLoading: isStatusCountsLoading
  }
}

export default useMyApplications
