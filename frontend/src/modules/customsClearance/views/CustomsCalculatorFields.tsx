import { useMemo, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from 'src/core/lib/utils'
import Select from 'src/core/components/inputs/Select.tsx'
import SegmentedSwitch from 'src/core/components/switchers/SegmentedSwitch.tsx'
import type { SegmentedSwitchOption } from 'src/core/types/switch.ts'
import { engineVolumeOptions } from 'src/modules/applications/helpers'
import {
  fuelTypeOptions,
  getCurrentYear,
  getYearOptions,
  isElectric,
  registrationTypeOptions,
  steeringSideOptions
} from 'src/modules/customsClearance/helpers'
import type { CustomsCalculatorFieldsProps } from 'src/modules/customsClearance/types'

const SwitchField = ({ label, className, children }: { readonly label: string, readonly className?: string, readonly children: ReactNode }) => (
  <div className={cn('flex flex-col gap-1.5 short:gap-1', className)}>
    <span aria-hidden='true' className='text-sm font-medium text-foreground short:text-xs'>{label}</span>
    {children}
  </div>
)

const CustomsCalculatorFields = ({ values, onValueChange }: CustomsCalculatorFieldsProps) => {
  const { t } = useTranslation()
  const yearOptions = useMemo(() => getYearOptions(getCurrentYear()), [])
  const translate = <T extends string>(options: ReadonlyArray<SegmentedSwitchOption<T>>) =>
    options.map((option) => ({ ...option, label: t(option.label), title: t(option.label) }))

  return (
    <div className='grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2'>
      <SwitchField label={t('customsClearance.fields.fuelType')} className='sm:col-span-2'>
        <SegmentedSwitch
          name='fuelType'
          label={t('customsClearance.fields.fuelType')}
          value={values.fuelType}
          options={translate(fuelTypeOptions)}
          onValueChange={(fuelType) => onValueChange('fuelType', fuelType)}
        />
      </SwitchField>
      <SwitchField label={t('customsClearance.fields.steeringSide')}>
        <SegmentedSwitch
          name='steeringSide'
          label={t('customsClearance.fields.steeringSide')}
          value={values.steeringSide}
          options={translate(steeringSideOptions)}
          onValueChange={(steeringSide) => onValueChange('steeringSide', steeringSide)}
        />
      </SwitchField>
      <SwitchField label={t('customsClearance.fields.registrationType')}>
        <SegmentedSwitch
          name='registrationType'
          label={t('customsClearance.fields.registrationType')}
          value={values.registrationType}
          options={translate(registrationTypeOptions)}
          onValueChange={(registrationType) => onValueChange('registrationType', registrationType)}
        />
      </SwitchField>
      <Select
        required
        name='year'
        label={t('customsClearance.fields.year')}
        placeholder={t('customsClearance.fields.yearPlaceholder')}
        value={values.year}
        options={yearOptions}
        onValueChange={(year) => onValueChange('year', year)}
      />
      {!isElectric(values.fuelType) && (
        <Select
          required
          name='engineVolume'
          label={t('customsClearance.fields.engineVolume')}
          placeholder={t('customsClearance.fields.engineVolumePlaceholder')}
          value={values.engineVolume}
          options={engineVolumeOptions}
          onValueChange={(engineVolume) => onValueChange('engineVolume', engineVolume)}
        />
      )}
    </div>
  )
}

export default CustomsCalculatorFields
