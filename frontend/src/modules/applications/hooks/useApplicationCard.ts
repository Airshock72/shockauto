import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { categoryPlaceholderIcons, currencyOptions } from 'src/modules/applications/helpers'
import { applicationViewPath } from 'src/modules/applications/helpers/applicationView.ts'
import { type ApplicationCardHandle, type ApplicationCardItem, ApplicationStatus, type Currency } from 'src/modules/applications/types'

const useApplicationCard = (application: ApplicationCardItem, currency: Currency): ApplicationCardHandle => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { id, status, category, title, imageUrls, year, dealType, specs, prices, isPriceNegotiable, lifetime } = application
  const PlaceholderIcon = categoryPlaceholderIcons[category]
  const price = prices[currency]
  const isConvertible = Object.values(prices).every(Boolean)
  const hasPrice = Boolean(price)
  const currencySwitchOptions = currencyOptions.map((option) => ({ ...option, title: option.title && t(option.title) }))
  const canDisable = status === ApplicationStatus.Active || status === ApplicationStatus.Expired

  const openView = () => navigate(applicationViewPath(id))

  const showEditUnavailable = () => toast.info(t('applications.myApplications.actions.edit.unavailable'))

  return {
    t,
    id,
    status,
    title,
    imageUrls,
    year,
    dealType,
    specs,
    isPriceNegotiable,
    PlaceholderIcon,
    price,
    isConvertible,
    hasPrice,
    currencySwitchOptions,
    canDisable,
    lifetime,
    openView,
    showEditUnavailable
  }
}

export default useApplicationCard
