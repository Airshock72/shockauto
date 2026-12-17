import { useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { ApplicationsApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import type { Language } from 'src/i18n'
import useExchangeRates from 'src/modules/exchangeRates/hooks/useExchangeRates.ts'
import { useApplicationViewReducer } from 'src/modules/applications/store/applicationView.ts'
import { applicationEditPath, transformApplicationToViewItem } from 'src/modules/applications/helpers/applicationView.ts'
import { categoryPlaceholderIcons, currencyOptions } from 'src/modules/applications/helpers'
import { ApplicationCategory, type ApplicationView, Currency } from 'src/modules/applications/types'

const useApplicationView = (): ApplicationView => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const [state, dispatch] = useApplicationViewReducer()
  const exchangeRates = useExchangeRates()
  const language = (i18n.resolvedLanguage ?? 'ka') as Language
  const item = useMemo(
    () => state.item && transformApplicationToViewItem(state.item, exchangeRates.usdRate, language, t),
    [state.item, exchangeRates.usdRate, language, t]
  )
  const currency = state.currency ?? item?.originalCurrency ?? Currency.Gel
  const price = item?.prices[currency] ?? null
  const isConvertible = item ? Object.values(item.prices).every(Boolean) : false
  const currencySwitchOptions = currencyOptions.map((option) => ({ ...option, title: option.title && t(option.title) }))
  const PlaceholderIcon = categoryPlaceholderIcons[item?.category ?? ApplicationCategory.Car]

  useEffect(() => {
    let isActive = true

    const loadApplication = async () => {
      dispatch({ type: 'START_LOADING' })
      const response = await ApplicationsApi.getApplication(id)
      if (!isActive) return

      if (response.status === ResponseStatuses.SUCCESS && response.data) {
        dispatch({ type: 'SET_ITEM', payload: response.data })
      } else {
        dispatch({ type: 'SET_NOT_FOUND' })
      }
    }

    loadApplication().then()
    return () => {
      isActive = false
    }
  }, [dispatch, id])

  const setCurrency = (value: Currency) => dispatch({ type: 'SET_CURRENCY', payload: value })

  const showPhone = () => dispatch({ type: 'SHOW_PHONE' })

  const copyId = async () => {
    if (!item) return
    try {
      await navigator.clipboard.writeText(item.id)
      toast.success(t('applications.view.idCopied'))
    } catch {
      toast.error(t('applications.view.copyFailed'))
    }
  }

  const goBack = () => {
    if (window.history.length > 1) navigate(-1)
    else navigate('/applications')
  }

  const openMyApplications = () => navigate('/applications')

  const openEdit = () => navigate(applicationEditPath(id))

  return {
    t,
    item,
    isLoading: state.isLoading || exchangeRates.isLoading,
    isNotFound: state.isNotFound,
    PlaceholderIcon,
    currency,
    price,
    hasPrice: Boolean(price),
    isConvertible,
    currencySwitchOptions,
    isPhoneVisible: state.isPhoneVisible,
    setCurrency,
    showPhone,
    copyId,
    goBack,
    openMyApplications,
    openEdit
  }
}

export default useApplicationView
