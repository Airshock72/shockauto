import { useTranslation } from 'react-i18next'
import Select from 'src/core/components/inputs/Select.tsx'
import TextInput from 'src/core/components/inputs/TextInput.tsx'
import DatePicker from 'src/core/components/inputs/DatePicker.tsx'
import Switch from 'src/core/components/switchers/Switch.tsx'
import Divider from 'src/core/components/dividers/Divider.tsx'
import InputGroup from 'src/core/components/inputs/InputGroup.tsx'
import RadioGroup from 'src/core/components/inputs/RadioGroup.tsx'
import CheckboxGroup from 'src/core/components/inputs/CheckboxGroup.tsx'
import TextArea from 'src/core/components/inputs/TextArea.tsx'
import type { RadioOption, RadioValue } from 'src/core/types/radioGroup.ts'
import { normalizeDigits } from 'src/core/helpers/normalizers.ts'
import { getTodayIso } from 'src/core/helpers/datePicker.ts'
import {
  airbagOptions,
  commentMaxLength,
  cylinderOptions,
  defaultUpholstery,
  doorCountOptions,
  driveTypeOptions,
  engineVolumeOptions,
  exteriorColorOptions,
  interiorColorOptions,
  interiorMaterialOptions,
  mileageUnitOptions,
  minYearDate,
  steeringSideOptions,
  toMileage,
  toYear,
  transmissionOptions,
  trimMaxLength,
  vehicleColorSwatches,
  vehicleFeatureOptions,
  yesNoOptions
} from 'src/modules/applications/helpers'
import MaterialSwatch from 'src/modules/applications/views/MaterialSwatch.tsx'
import type { CharacteristicsFieldsProps } from 'src/modules/applications/types'

const CharacteristicsFields = ({
  values,
  errors,
  manufacturers,
  models,
  gasolineTypes,
  carCategories,
  disabled,
  onValueChange
}: CharacteristicsFieldsProps) => {
  const { t } = useTranslation()
  const gasolineTypeOptions = gasolineTypes.options.map((option) => ({ ...option, group: option.group && t(option.group) }))
  const mileageUnitSelectOptions = mileageUnitOptions.map((option) => ({ ...option, label: t(option.label) }))
  const translate = <T extends RadioValue>(options: ReadonlyArray<RadioOption<T>>) => options.map((option) => ({ ...option, label: t(option.label) }))
  const upholsteryTint = values.interiorColor ? vehicleColorSwatches[values.interiorColor] : defaultUpholstery

  return (
    <div className='grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2'>
      <Select
        required
        name='manufacturerId'
        error={errors.manufacturerId && t(errors.manufacturerId)}
        label={t('applications.fields.manufacturer')}
        placeholder={t('applications.fields.manufacturerPlaceholder')}
        value={values.manufacturerId}
        topOptions={manufacturers.topOptions}
        options={manufacturers.options}
        loading={manufacturers.isLoading}
        disabled={disabled || manufacturers.isLoading}
        onValueChange={(manufacturerId) => onValueChange('manufacturerId', manufacturerId)}
      />
      <Select
        required
        name='modelId'
        error={errors.modelId && t(errors.modelId)}
        label={t('applications.fields.model')}
        placeholder={t('applications.fields.modelPlaceholder')}
        hint={values.modelId === null ? t('applications.fields.modelHint') : undefined}
        value={values.modelId}
        topOptions={models.topOptions}
        options={models.options}
        loading={models.isLoading}
        disabled={disabled || values.manufacturerId === null}
        onValueChange={(modelId) => onValueChange('modelId', modelId)}
      />
      <DatePicker
        required
        mode='year'
        name='year'
        disabled={disabled}
        error={errors.year && t(errors.year)}
        label={t('applications.fields.year')}
        placeholder={t('applications.fields.yearPlaceholder')}
        min={minYearDate}
        max={getTodayIso()}
        value={values.year?.toString() ?? ''}
        onValueChange={(value) => onValueChange('year', toYear(value))}
      />
      <TextInput
        name='trim'
        disabled={disabled}
        label={t('applications.fields.trim')}
        placeholder={t('applications.fields.trimPlaceholder')}
        maxLength={trimMaxLength}
        value={values.trim}
        onChange={(event) => onValueChange('trim', event.target.value)}
        onClear={() => onValueChange('trim', '')}
      />
      <Select
        required
        name='gasolineTypeId'
        error={errors.gasolineTypeId && t(errors.gasolineTypeId)}
        label={t('applications.fields.gasolineType')}
        placeholder={t('applications.fields.gasolineTypePlaceholder')}
        value={values.gasolineTypeId}
        options={gasolineTypeOptions}
        loading={gasolineTypes.isLoading}
        disabled={disabled || gasolineTypes.isLoading}
        onValueChange={(gasolineTypeId) => onValueChange('gasolineTypeId', gasolineTypeId)}
      />
      <Select
        required
        name='carCategoryId'
        error={errors.carCategoryId && t(errors.carCategoryId)}
        label={t('applications.fields.carCategory')}
        placeholder={t('applications.fields.carCategoryPlaceholder')}
        value={values.carCategoryId}
        options={carCategories.options}
        loading={carCategories.isLoading}
        disabled={disabled || carCategories.isLoading}
        onValueChange={(carCategoryId) => onValueChange('carCategoryId', carCategoryId)}
      />
      <Select
        required
        name='cylinders'
        disabled={disabled}
        error={errors.cylinders && t(errors.cylinders)}
        label={t('applications.fields.cylinders')}
        placeholder={t('applications.fields.cylindersPlaceholder')}
        value={values.cylinders}
        options={cylinderOptions}
        onValueChange={(cylinders) => onValueChange('cylinders', cylinders)}
      />
      <div className='flex items-end gap-3'>
        <Select
          required
          name='engineVolume'
          disabled={disabled}
          error={errors.engineVolume && t(errors.engineVolume)}
          label={t('applications.fields.engineVolume')}
          placeholder={t('applications.fields.engineVolumePlaceholder')}
          value={values.engineVolume}
          options={engineVolumeOptions}
          containerClassName='min-w-0 flex-1'
          onValueChange={(engineVolume) => onValueChange('engineVolume', engineVolume)}
        />
        <Switch
          name='isTurbo'
          disabled={disabled}
          label={t('applications.fields.turbo')}
          checked={values.isTurbo}
          className='shrink-0'
          onCheckedChange={(isTurbo) => onValueChange('isTurbo', isTurbo)}
        />
      </div>
      <Divider className='my-1 sm:col-span-2' />
      <InputGroup required htmlFor='mileage' label={t('applications.fields.mileage')}>
        <TextInput
          required
          id='mileage'
          name='mileage'
          disabled={disabled}
          error={errors.mileage && t(errors.mileage)}
          inputMode='numeric'
          containerClassName='flex-1'
          placeholder={t('applications.fields.mileagePlaceholder')}
          normalizer={normalizeDigits}
          value={values.mileage?.toString() ?? ''}
          onChange={(event) => onValueChange('mileage', toMileage(event.target.value))}
          onClear={() => onValueChange('mileage', null)}
        />
        <Select
          required
          name='mileageUnit'
          disabled={disabled}
          error={errors.mileageUnit && t(errors.mileageUnit)}
          containerClassName='w-40 shrink-0'
          placeholder={t('applications.fields.mileageUnit')}
          value={values.mileageUnit}
          options={mileageUnitSelectOptions}
          onValueChange={(mileageUnit) => onValueChange('mileageUnit', mileageUnit)}
        />
      </InputGroup>
      <Divider className='my-1 sm:col-span-2' />
      <RadioGroup
        required
        name='steeringSide'
        disabled={disabled}
        error={errors.steeringSide && t(errors.steeringSide)}
        label={t('applications.fields.steeringSide')}
        value={values.steeringSide}
        options={translate(steeringSideOptions)}
        onValueChange={(steeringSide) => onValueChange('steeringSide', steeringSide)}
      />
      <RadioGroup
        required
        name='transmission'
        disabled={disabled}
        error={errors.transmission && t(errors.transmission)}
        label={t('applications.fields.transmission')}
        value={values.transmission}
        options={translate(transmissionOptions)}
        onValueChange={(transmission) => onValueChange('transmission', transmission)}
      />
      <RadioGroup
        required
        name='driveType'
        disabled={disabled}
        error={errors.driveType && t(errors.driveType)}
        label={t('applications.fields.driveType')}
        value={values.driveType}
        options={translate(driveTypeOptions)}
        onValueChange={(driveType) => onValueChange('driveType', driveType)}
      />
      <RadioGroup
        required
        name='doorCount'
        disabled={disabled}
        error={errors.doorCount && t(errors.doorCount)}
        label={t('applications.fields.doorCount')}
        value={values.doorCount}
        options={translate(doorCountOptions)}
        onValueChange={(doorCount) => onValueChange('doorCount', doorCount)}
      />
      <RadioGroup
        name='hasThirdRowSeats'
        disabled={disabled}
        label={t('applications.fields.thirdRowSeats')}
        value={values.hasThirdRowSeats}
        options={translate(yesNoOptions)}
        onValueChange={(hasThirdRowSeats) => onValueChange('hasThirdRowSeats', hasThirdRowSeats)}
      />
      <RadioGroup
        name='hasCatalyst'
        disabled={disabled}
        label={t('applications.fields.catalyst')}
        value={values.hasCatalyst}
        options={translate(yesNoOptions)}
        onValueChange={(hasCatalyst) => onValueChange('hasCatalyst', hasCatalyst)}
      />
      <RadioGroup
        required
        name='airbags'
        disabled={disabled}
        error={errors.airbags && t(errors.airbags)}
        label={t('applications.fields.airbags')}
        value={values.airbags}
        options={airbagOptions}
        className='sm:col-span-2'
        hideIndicator
        optionClassName='px-0 tabular-nums'
        onValueChange={(airbags) => onValueChange('airbags', airbags)}
      />
      <RadioGroup
        required
        name='exteriorColor'
        disabled={disabled}
        error={errors.exteriorColor && t(errors.exteriorColor)}
        label={t('applications.fields.exteriorColor')}
        value={values.exteriorColor}
        options={translate(exteriorColorOptions)}
        className='sm:col-span-2'
        onValueChange={(exteriorColor) => onValueChange('exteriorColor', exteriorColor)}
      />
      <RadioGroup
        required
        name='interiorMaterial'
        disabled={disabled}
        error={errors.interiorMaterial && t(errors.interiorMaterial)}
        label={t('applications.fields.interiorMaterial')}
        value={values.interiorMaterial}
        options={translate(interiorMaterialOptions)}
        className='sm:col-span-2'
        optionClassName='pl-2'
        renderIndicator={(option, checked) => <MaterialSwatch material={option.value} tint={upholsteryTint} checked={checked} />}
        onValueChange={(interiorMaterial) => onValueChange('interiorMaterial', interiorMaterial)}
      />
      <RadioGroup
        required
        name='interiorColor'
        disabled={disabled}
        error={errors.interiorColor && t(errors.interiorColor)}
        label={t('applications.fields.interiorColor')}
        value={values.interiorColor}
        options={translate(interiorColorOptions)}
        className='sm:col-span-2'
        onValueChange={(interiorColor) => onValueChange('interiorColor', interiorColor)}
      />
      <CheckboxGroup
        name='features'
        disabled={disabled}
        label={t('applications.fields.features')}
        values={values.features}
        options={vehicleFeatureOptions.map((option) => ({ ...option, label: t(option.label) }))}
        className='sm:col-span-2'
        onValuesChange={(features) => onValueChange('features', features)}
      />
      <Divider className='my-1 sm:col-span-2' />
      <TextArea
        name='comment'
        disabled={disabled}
        label={t('applications.fields.comment')}
        placeholder={t('applications.fields.commentPlaceholder')}
        maxLength={commentMaxLength}
        value={values.comment}
        containerClassName='sm:col-span-2'
        onChange={(event) => onValueChange('comment', event.target.value)}
      />
    </div>
  )
}

export default CharacteristicsFields
