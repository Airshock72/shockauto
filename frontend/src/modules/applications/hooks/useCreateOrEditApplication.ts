import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { AccountApi, ApplicationsApi } from 'src/api'
import { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'
import { useTranslation } from 'react-i18next'
import useManufacturers from 'src/modules/lists/manufacturers/hooks/useManufacturers.ts'
import useModels from 'src/modules/lists/models/hooks/useModels.ts'
import useGasolineTypes from 'src/modules/lists/gasolineTypes/hooks/useGasolineTypes.ts'
import useCarCategories from 'src/modules/lists/carCategories/hooks/useCarCategories.ts'
import useLocations from 'src/modules/lists/locations/hooks/useLocations.ts'
import useExchangeRates from 'src/modules/exchangeRates/hooks/useExchangeRates.ts'
import { useCreateOrEditApplicationReducer } from 'src/modules/applications/store/createOrEditApplication.ts'
import {
  convertPrice,
  currencySymbols,
  defaultPaint,
  defaultUpholstery,
  engineVolumeOptions,
  findOptionLabel,
  getFieldElement,
  getStepProgress,
  metallicColors,
  parsePrice,
  formatPriceNumber,
  requiredFields,
  sectionExpandDuration,
  mileageUnitShortLabels,
  steeringSideOptions,
  stepOptions,
  toContactPrefill,
  toPriceValue,
  transmissionOptions,
  vehicleColorLabels,
  vehicleColorSwatches,
  validateApplication
} from 'src/modules/applications/helpers'
import { toApplicationCategory, toApplicationFormValues, toCreateApplicationParams } from 'src/modules/applications/helpers/createApplication.ts'
import { applicationViewPath } from 'src/modules/applications/helpers/applicationView.ts'
import { currencyCodes } from 'src/modules/applications/helpers/myApplications.ts'
import {
  type ApplicationCategory,
  ApplicationSpec,
  Currency,
  type ApplicationStep,
  type ApplicationValueChange,
  type CreateOrEditApplication,
  type EnteredPrice,
  type ShowroomConfig,
  type StepProgress
} from 'src/modules/applications/types'

const useCreateOrEditApplication = (): CreateOrEditApplication => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEdit = Boolean(id)
  const [state, dispatch] = useCreateOrEditApplicationReducer(isEdit)
  const {
    category,
    activeStep,
    expandedSteps,
    preview,
    values,
    isSubmitted,
    isPublishing,
    application,
    isLoading
  } = state
  const manufacturers = useManufacturers()
  const models = useModels(values.manufacturerId)
  const gasolineTypes = useGasolineTypes()
  const carCategories = useCarCategories()
  const locations = useLocations()
  const exchangeRates = useExchangeRates()
  const enteredPrice = useRef<EnteredPrice | null>(null)
  const manufacturerLabel = [...manufacturers.topOptions, ...manufacturers.options].find((option) => option.value === values.manufacturerId)?.label ?? null
  const modelLabel = [...models.topOptions, ...models.options].find((option) => option.value === values.modelId)?.label ?? null
  const title = [manufacturerLabel, modelLabel].filter(Boolean).join(' ') || null
  const gasolineTypeLabel = gasolineTypes.options.find((option) => option.value === values.gasolineTypeId)?.label
  const carCategoryLabel = carCategories.options.find((option) => option.value === values.carCategoryId)?.label
  const engineVolumeLabel = engineVolumeOptions.find((option) => option.value === values.engineVolume)?.label
  const engineLabel = engineVolumeLabel && [engineVolumeLabel, values.isTurbo && t('applications.fields.turbo')].filter(Boolean).join(' ')
  const mileageLabel = values.mileage !== null && [values.mileage.toLocaleString(), values.mileageUnit && t(mileageUnitShortLabels[values.mileageUnit])].filter(Boolean).join(' ')
  const transmissionLabel = findOptionLabel(transmissionOptions, values.transmission)
  const steeringSideLabel = findOptionLabel(steeringSideOptions, values.steeringSide)
  const exteriorColorLabel = values.exteriorColor && vehicleColorLabels[values.exteriorColor]
  const priceLabel = values.isPriceNegotiable
    ? t('applications.fields.priceNegotiable')
    : values.price !== null
      ? `${formatPriceNumber(Number(values.price))} ${currencySymbols[values.currency]}`
      : null
  const specs = {
    ...preview.specs,
    ...(values.year !== null && { [ApplicationSpec.Year]: String(values.year) }),
    ...(gasolineTypeLabel && { [ApplicationSpec.GasolineType]: gasolineTypeLabel }),
    ...(carCategoryLabel && { [ApplicationSpec.CarCategory]: carCategoryLabel }),
    ...(engineLabel && { [ApplicationSpec.Engine]: engineLabel }),
    ...(mileageLabel && { [ApplicationSpec.Mileage]: mileageLabel }),
    ...(transmissionLabel && { [ApplicationSpec.Transmission]: t(transmissionLabel) }),
    ...(steeringSideLabel && { [ApplicationSpec.SteeringWheel]: t(steeringSideLabel) }),
    ...(exteriorColorLabel && { [ApplicationSpec.Color]: t(exteriorColorLabel) })
  }
  const swatches = {
    ...preview.swatches,
    ...(values.exteriorColor && { [ApplicationSpec.Color]: vehicleColorSwatches[values.exteriorColor] })
  }
  const showroom: ShowroomConfig = {
    paint: values.exteriorColor ? vehicleColorSwatches[values.exteriorColor] : defaultPaint,
    isMetallic: values.exteriorColor !== null && metallicColors.includes(values.exteriorColor),
    upholstery: values.interiorColor ? vehicleColorSwatches[values.interiorColor] : defaultUpholstery,
    interiorMaterial: values.interiorMaterial,
    steeringSide: values.steeringSide,
    doorCount: values.doorCount,
    driveType: values.driveType,
    hasThirdRowSeats: values.hasThirdRowSeats === true
  }
  useEffect(() => {
    if (!id) return
    let isActive = true

    const loadApplication = async () => {
      const response = await ApplicationsApi.getApplication(id)
      if (!isActive) return

      if (response.status !== ResponseStatuses.SUCCESS || !response.data) {
        navigate('/applications', { replace: true })
        return
      }
      if (!response.data.isOwner) {
        navigate(applicationViewPath(id), { replace: true })
        return
      }
      dispatch({ type: 'SET_APPLICATION', payload: response.data })
    }

    loadApplication().then()
    return () => {
      isActive = false
    }
  }, [id, navigate, dispatch])

  useEffect(() => {
    if (!application || !isLoading || gasolineTypes.isLoading || carCategories.isLoading) return

    dispatch({
      type: 'PREFILL_APPLICATION',
      payload: {
        category: toApplicationCategory(application.category),
        values: toApplicationFormValues(application, {
          gasolineTypeId: gasolineTypes.items.find(({ key }) => key === application.fuelType)?.id ?? null,
          carCategoryId: carCategories.items.find(({ key }) => key === application.bodyType)?.id ?? null,
          currency: currencyCodes[application.currencyCode] ?? Currency.Gel
        })
      }
    })
  }, [application, isLoading, gasolineTypes.isLoading, gasolineTypes.items, carCategories.isLoading, carCategories.items, dispatch])

  useEffect(() => {
    if (isEdit) return
    let isActive = true

    const loadContact = async () => {
      const response = await AccountApi.getProfile()
      if (!isActive || response.status !== ResponseStatuses.SUCCESS || !response.data) return

      dispatch({ type: 'PREFILL_CONTACT', payload: toContactPrefill(response.data) })
    }

    loadContact().then()
    return () => {
      isActive = false
    }
  }, [isEdit, dispatch])

  const errors = isSubmitted ? validateApplication(values) : {}
  const stepProgress = Object.fromEntries(
    stepOptions.map(({ value }) => [value, getStepProgress(value, values)])
  ) as Record<ApplicationStep, StepProgress>

  const changeCategory = (value: ApplicationCategory) => {
    if (value === category) return
    dispatch({ type: 'SET_CATEGORY', payload: value })
  }

  const selectStep = (step: ApplicationStep) => {
    dispatch({ type: 'SET_ACTIVE_STEP', payload: step })
    document.getElementById(`application-step-${step}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toggleStep = (step: ApplicationStep) => {
    dispatch({ type: 'TOGGLE_STEP', payload: step })
  }

  const getConvertedPrice = (currency: Currency): string | null => {
    if (!exchangeRates.usdRate) {
      enteredPrice.current = { price: parsePrice(values.price), currency }
      return values.price
    }
    const source = enteredPrice.current ?? { price: parsePrice(values.price), currency: values.currency }
    return toPriceValue(convertPrice(source.price, source.currency, currency, exchangeRates.usdRate))
  }

  const handleValueChange: ApplicationValueChange = (field, value) => {
    if (values[field] === value) return
    if (field === 'price') enteredPrice.current = { price: parsePrice(value as string | null), currency: values.currency }
    dispatch({
      type: 'SET_VALUES',
      payload: {
        ...values,
        [field]: value,
        ...(field === 'manufacturerId' && { modelId: null }),
        ...(field === 'currency' && { price: getConvertedPrice(value as Currency) })
      }
    })
  }

  const submitApplication = async () => {
    dispatch({ type: 'SET_PUBLISHING', payload: true })
    try {
      const params = await toCreateApplicationParams(category, values, {
        fuelType: gasolineTypes.items.find(({ id }) => id === values.gasolineTypeId)?.key ?? null,
        bodyType: carCategories.items.find(({ id }) => id === values.carCategoryId)?.key ?? null
      })
      if (id) {
        const response = await ApplicationsApi.updateApplication({ ...params, id })
        if (response.status !== ResponseStatuses.SUCCESS) return

        toast.success(t('applications.editSuccess'))
        navigate(applicationViewPath(id))
        return
      }

      const response = await ApplicationsApi.createApplication(params)
      if (response.status !== ResponseStatuses.SUCCESS) return

      toast.success(t('applications.publishSuccess'))
      navigate('/myapplications')
    } finally {
      dispatch({ type: 'SET_PUBLISHING', payload: false })
    }
  }

  const publish = async () => {
    if (isPublishing || isLoading) return
    dispatch({ type: 'SET_SUBMITTED', payload: true })

    const validationErrors = validateApplication(values)
    const firstInvalid = requiredFields.find(({ field }) => validationErrors[field])
    if (!firstInvalid) {
      await submitApplication()
      return
    }

    const isCollapsed = !expandedSteps.includes(firstInvalid.step)
    dispatch({ type: 'SET_ACTIVE_STEP', payload: firstInvalid.step })
    window.setTimeout(() => {
      const element = getFieldElement(firstInvalid)
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      if (element instanceof HTMLInputElement) element.focus({ preventScroll: true })
    }, isCollapsed ? sectionExpandDuration : 0)
  }

  return {
    category,
    activeStep,
    expandedSteps,
    preview: { ...preview, imageUrl: values.photos[0]?.previewUrl ?? preview.imageUrl, title: title ?? preview.title, price: priceLabel ?? preview.price, specs, swatches },
    showroom,
    values,
    errors,
    stepProgress,
    isPublishing,
    isEdit,
    isLoading,
    manufacturers,
    models,
    gasolineTypes,
    carCategories,
    locations,
    changeCategory,
    selectStep,
    toggleStep,
    handleValueChange,
    publish
  }
}

export default useCreateOrEditApplication
