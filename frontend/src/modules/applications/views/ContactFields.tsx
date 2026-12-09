import { Smartphone, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import TextInput from 'src/core/components/inputs/TextInput.tsx'
import { normalizeDigits } from 'src/core/helpers/normalizers.ts'
import { contactNameMaxLength, contactPhoneLength } from 'src/modules/applications/helpers'
import type { ContactFieldsProps } from 'src/modules/applications/types'

const ContactFields = ({ values, errors, disabled, onValueChange }: ContactFieldsProps) => {
  const { t } = useTranslation()

  return (
    <div className='grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2'>
      <TextInput
        required
        name='contactName'
        disabled={disabled}
        error={errors.contactName && t(errors.contactName)}
        label={t('applications.fields.contactName')}
        placeholder={t('applications.fields.contactNamePlaceholder')}
        autoComplete='name'
        maxLength={contactNameMaxLength}
        leftIcon={<User />}
        value={values.contactName ?? ''}
        onChange={(event) => onValueChange('contactName', event.target.value || null)}
        onClear={() => onValueChange('contactName', null)}
      />
      <TextInput
        required
        type='tel'
        name='contactPhone'
        disabled={disabled}
        error={errors.contactPhone && t(errors.contactPhone)}
        label={t('applications.fields.contactPhone')}
        placeholder={t('applications.fields.contactPhonePlaceholder')}
        autoComplete='tel-national'
        inputMode='numeric'
        maxLength={contactPhoneLength}
        leftIcon={<Smartphone />}
        normalizer={normalizeDigits}
        value={values.contactPhone ?? ''}
        onChange={(event) => onValueChange('contactPhone', event.target.value || null)}
        onClear={() => onValueChange('contactPhone', null)}
      />
    </div>
  )
}

export default ContactFields
