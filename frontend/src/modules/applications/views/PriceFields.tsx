import { Info } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import TextInput from 'src/core/components/inputs/TextInput.tsx'
import InputGroup from 'src/core/components/inputs/InputGroup.tsx'
import Switch from 'src/core/components/switchers/Switch.tsx'
import SegmentedSwitch from 'src/core/components/switchers/SegmentedSwitch.tsx'
import WheelIcon from 'src/core/components/icons/WheelIcon.tsx'
import { normalizeDecimal } from 'src/core/helpers/normalizers.ts'
import { currencyOptions, priceFractionDigits, toPrice } from 'src/modules/applications/helpers'
import type { PriceFieldsProps } from 'src/modules/applications/types'

const priceNormalizer = normalizeDecimal(priceFractionDigits)

const PriceFields = ({ values, errors, disabled, onValueChange }: PriceFieldsProps) => {
  const { t } = useTranslation()
  const currencySwitchOptions = currencyOptions.map((option) => ({ ...option, title: option.title && t(option.title) }))

  return (
    <div className='grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2'>
      <InputGroup required={!values.isPriceNegotiable} htmlFor='price' label={t('applications.fields.price')}>
        <TextInput
          required={!values.isPriceNegotiable}
          id='price'
          name='price'
          error={errors.price && t(errors.price)}
          inputMode='decimal'
          containerClassName='flex-1'
          placeholder={t('applications.fields.pricePlaceholder')}
          normalizer={priceNormalizer}
          disabled={disabled || values.isPriceNegotiable}
          value={values.price ?? ''}
          onChange={(event) => onValueChange('price', toPrice(event.target.value))}
          onClear={() => onValueChange('price', null)}
        />
        <SegmentedSwitch
          name='currency'
          label={t('applications.fields.currency')}
          value={values.currency}
          options={currencySwitchOptions}
          disabled={disabled || values.isPriceNegotiable}
          className='rounded-l-none'
          onValueChange={(currency) => onValueChange('currency', currency)}
        />
      </InputGroup>
      <Switch
        name='isPriceNegotiable'
        disabled={disabled}
        label={t('applications.fields.priceNegotiable')}
        checked={values.isPriceNegotiable}
        variant='plain'
        icon={<WheelIcon />}
        className='sm:h-11 sm:self-end short:h-10'
        onCheckedChange={(isPriceNegotiable) => onValueChange('isPriceNegotiable', isPriceNegotiable)}
      />
      <p className='flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:col-span-2'>
        <Info aria-hidden='true' className='mt-0.5 size-4 shrink-0 text-primary' />
        {t('applications.fields.priceDescription')}
      </p>
    </div>
  )
}

export default PriceFields
