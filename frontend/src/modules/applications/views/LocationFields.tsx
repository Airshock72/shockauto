import { useTranslation } from 'react-i18next'
import Select from 'src/core/components/inputs/Select.tsx'
import Switch from 'src/core/components/switchers/Switch.tsx'
import WheelIcon from 'src/core/components/icons/WheelIcon.tsx'
import type { LocationFieldsProps } from 'src/modules/applications/types'

const LocationFields = ({ values, errors, locations, disabled, onValueChange }: LocationFieldsProps) => {
  const { t } = useTranslation()
  const locationOptions = locations.options.map((option) => ({ ...option, group: option.group && t(option.group) }))

  return (
    <div className='grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2'>
      <Select
        required
        name='locationId'
        error={errors.locationId && t(errors.locationId)}
        label={t('applications.fields.location')}
        placeholder={t('applications.fields.locationPlaceholder')}
        value={values.locationId}
        options={locationOptions}
        loading={locations.isLoading}
        disabled={disabled || locations.isLoading}
        onValueChange={(locationId) => onValueChange('locationId', locationId)}
      />
      <Switch
        name='isCustomsCleared'
        disabled={disabled}
        label={t('applications.fields.customsCleared')}
        checked={values.isCustomsCleared}
        variant='plain'
        icon={<WheelIcon />}
        className='sm:h-11 sm:self-end short:h-10'
        onCheckedChange={(isCustomsCleared) => onValueChange('isCustomsCleared', isCustomsCleared)}
      />
    </div>
  )
}

export default LocationFields
