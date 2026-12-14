import { useTranslation } from 'react-i18next'
import { categoryPlaceholderIcons, currencyOptions } from 'src/modules/applications/helpers'
import { type ApplicationCardHandle, type ApplicationCardItem, ApplicationStatus, type Currency } from 'src/modules/applications/types'

const useApplicationCard = (application: ApplicationCardItem, currency: Currency): ApplicationCardHandle => {
  const { t } = useTranslation()
  const { id, status, category, title, imageUrls, year, dealType, specs, prices, isPriceNegotiable } = application
  const PlaceholderIcon = categoryPlaceholderIcons[category]
  const price = prices[currency]
  const isConvertible = Object.values(prices).every(Boolean)
  const hasPrice = Boolean(price)
  const currencySwitchOptions = currencyOptions.map((option) => ({ ...option, title: option.title && t(option.title) }))
  const canDisable = status === ApplicationStatus.Active || status === ApplicationStatus.Expired
  const canBlock = status !== ApplicationStatus.Blocked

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
    canBlock
  }
}

export default useApplicationCard
