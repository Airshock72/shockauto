import { useTranslation } from 'react-i18next'
import { cn } from 'src/core/lib/utils'
import SegmentedSwitch from 'src/core/components/switchers/SegmentedSwitch.tsx'
import { currencyOptions } from 'src/modules/applications/helpers'
import useFavourites from 'src/modules/favourites/hooks/useFavourites.ts'
import type { FavouritesCurrencySwitchProps } from 'src/modules/favourites/types'

const FavouritesCurrencySwitch = ({ className }: FavouritesCurrencySwitchProps) => {
  const { t } = useTranslation()
  const { items, currency, isConvertible, setCurrency } = useFavourites()
  const currencySwitchOptions = currencyOptions.map((option) => ({ ...option, title: option.title && t(option.title) }))

  if (items.length === 0) return null

  return (
    <SegmentedSwitch
      name='favourites-currency'
      label={t('applications.fields.currency')}
      value={currency}
      options={currencySwitchOptions}
      disabled={!isConvertible}
      className={cn('h-7 short:h-7 [&_button]:min-w-8 [&_button]:px-2 [&_button]:text-xs', className)}
      onValueChange={setCurrency}
    />
  )
}

export default FavouritesCurrencySwitch
