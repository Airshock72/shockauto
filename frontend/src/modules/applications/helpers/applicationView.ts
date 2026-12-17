import { Armchair, CalendarDays, CarFront, Cog, Cylinder, DoorOpen, Engine, Fuel, Gauge, Leaf, PaintBucket, Palette, ShieldPlus, Sofa, Sparkles, Wind, Waypoints } from 'lucide-react'
import type { TFunction } from 'i18next'
import SteeringWheelIcon from 'src/assets/media/svgs/steering-wheel.svg?react'
import type { ApplicationDetails, InteriorColor } from 'src/api/applications/types.ts'
import type { Language } from 'src/i18n'
import { getLocalizedName } from 'src/core/helpers/localization.ts'
import {
  type ApplicationCardSpec,
  Currency,
  type DoorCount,
  type InteriorMaterial,
  type ApplicationViewFeature,
  type ApplicationViewItem,
  type ApplicationViewSpec,
  type ApplicationViewSpecGroup,
  type ApplicationViewDetailTiles,
  type VehicleColor
} from 'src/modules/applications/types'
import {
  doorCountOptions,
  findOptionLabel,
  getYoutubeVideoId,
  interiorMaterialOptions,
  vehicleColorLabels,
  vehicleColorSwatches,
  vehicleFeatureOptions
} from 'src/modules/applications/helpers'
import { doorsCountParams, featureParams, interiorColorParams } from 'src/modules/applications/helpers/createApplication.ts'
import {
  applicationCategories,
  applicationStatuses,
  currencyCodes,
  driveTrainLabels,
  exteriorColors,
  formatDate,
  getApplicationLifetime,
  getPrices,
  transmissionLabels
} from 'src/modules/applications/helpers/myApplications.ts'

export const applicationViewPath = (id: string): string => `/applications/view/${encodeURIComponent(id)}`

export const applicationEditPath = (id: string): string => `/applications/edit/${encodeURIComponent(id)}`

export const viewButtonClassName = 'border-info/25 bg-info/5 text-info hover:border-info/50 hover:bg-info/10 hover:text-info'

export const viewHighlightPlaceholderCount = 4

export const viewSpecGroupPlaceholderCount = 3

export const viewSpecRowPlaceholderCount = 5

export const viewThumbnailPlaceholderCount = 5

const highlightToneClassNames = [
  'from-primary/20 to-primary/5 text-primary',
  'from-info/20 to-info/5 text-info',
  'from-neon/20 to-neon/5 text-neon',
  'from-success/20 to-success/5 text-success'
]

const highlightKeys = ['year', 'mileage', 'engine', 'transmission']

const specGroupDefinitions: Array<Omit<ApplicationViewSpecGroup, 'specs'> & { readonly specKeys: Array<string> }> = [
  { key: 'powertrain', title: 'applications.view.specGroups.powertrain', icon: Engine, specKeys: ['fuel', 'turbo', 'cylinders', 'driveTrain'] },
  { key: 'body', title: 'applications.view.specGroups.body', icon: CarFront, specKeys: ['body', 'doors', 'steeringWheel', 'airbags', 'thirdRowSeats', 'catalyst'] },
  { key: 'appearance', title: 'applications.view.specGroups.appearance', icon: Palette, specKeys: ['trim', 'exteriorColor', 'interiorColor', 'interiorMaterial'] }
]

const phoneGroups = [3, 2, 2, 2]

const visiblePhoneDigits = 3

const groupPhone = (digits: string): string => {
  let cursor = 0
  const groups = phoneGroups.map((size) => {
    const group = digits.slice(cursor, cursor + size)
    cursor += size
    return group
  })
  return [...groups, digits.slice(cursor)].filter(Boolean).join(' ')
}

const toPhoneDigits = (phone: string): string => phone.replace(/\D/g, '')

const maskPhone = (digits: string): string =>
  groupPhone(digits.slice(0, visiblePhoneDigits) + digits.slice(visiblePhoneDigits).replace(/\d/g, '•'))

const interiorColors = Object.fromEntries(
  Object.entries(interiorColorParams).map(([color, param]) => [param, color])
) as Record<InteriorColor, VehicleColor>

const doorCounts = Object.fromEntries(
  Object.entries(doorsCountParams).map(([doorCount, count]) => [count, doorCount])
) as Record<number, DoorCount>

const toAnswer = (value: boolean, t: TFunction): string => t(value ? 'applications.answers.yes' : 'applications.answers.no')

const getColorSpec = (key: string, icon: ApplicationCardSpec['icon'], label: string, color: VehicleColor | undefined, t: TFunction): ApplicationCardSpec | null =>
  color ? { key, icon, label, value: t(vehicleColorLabels[color]), swatch: vehicleColorSwatches[color] } : null

const getSpecs = (application: ApplicationDetails, language: Language, t: TFunction): Array<ApplicationCardSpec> => {
  const mileageUnit = t(application.isKm ? 'applications.mileageUnitsShort.kilometer' : 'applications.mileageUnitsShort.mile')
  const doorCountLabel = findOptionLabel(doorCountOptions, doorCounts[application.doorsCount] ?? null)
  const interiorMaterialLabel = findOptionLabel(interiorMaterialOptions, application.interiorMaterial as InteriorMaterial)
  const bodyTypeName = application.bodyTypeNameKa === null || application.bodyTypeNameEn === null
    ? null
    : getLocalizedName({ nameKa: application.bodyTypeNameKa, nameEn: application.bodyTypeNameEn }, language)

  const specs: Array<ApplicationCardSpec | null> = [
    { key: 'year', icon: CalendarDays, label: t('applications.specs.year'), value: String(application.year) },
    application.trimLevel ? { key: 'trim', icon: Sparkles, label: t('applications.fields.trim'), value: application.trimLevel } : null,
    {
      key: 'fuel',
      icon: Fuel,
      label: t('applications.specs.gasolineType'),
      value: getLocalizedName({ nameKa: application.fuelTypeNameKa, nameEn: application.fuelTypeNameEn }, language)
    },
    bodyTypeName ? { key: 'body', icon: CarFront, label: t('applications.specs.carCategory'), value: bodyTypeName } : null,
    application.engineDisplacement === null
      ? null
      : { key: 'engine', icon: Engine, label: t('applications.fields.engineVolume'), value: application.engineDisplacement.toFixed(1) },
    application.hasTurbo === null ? null : { key: 'turbo', icon: Wind, label: t('applications.fields.turbo'), value: toAnswer(application.hasTurbo, t) },
    application.cylinderCount > 0
      ? { key: 'cylinders', icon: Cylinder, label: t('applications.fields.cylinders'), value: String(application.cylinderCount) }
      : null,
    { key: 'mileage', icon: Gauge, label: t('applications.specs.mileage'), value: `${application.mileage.toLocaleString(language)} ${mileageUnit}` },
    { key: 'transmission', icon: Cog, label: t('applications.specs.transmission'), value: t(transmissionLabels[application.transmissionType]) },
    { key: 'driveTrain', icon: Waypoints, label: t('applications.myApplications.driveTrain'), value: t(driveTrainLabels[application.driveTrain]) },
    {
      key: 'steeringWheel',
      icon: SteeringWheelIcon,
      label: t('applications.specs.steeringWheel'),
      value: t(application.isLeftSteeringWheel ? 'applications.steeringSides.left' : 'applications.steeringSides.right')
    },
    doorCountLabel ? { key: 'doors', icon: DoorOpen, label: t('applications.fields.doorCount'), value: t(doorCountLabel) } : null,
    { key: 'airbags', icon: ShieldPlus, label: t('applications.fields.airbags'), value: String(application.hasAirbags) },
    application.hasThirdRowSeats === null
      ? null
      : { key: 'thirdRowSeats', icon: Armchair, label: t('applications.fields.thirdRowSeats'), value: toAnswer(application.hasThirdRowSeats, t) },
    application.hasCatalyticConverter === null
      ? null
      : { key: 'catalyst', icon: Leaf, label: t('applications.fields.catalyst'), value: toAnswer(application.hasCatalyticConverter, t) },
    getColorSpec('exteriorColor', Palette, t('applications.fields.exteriorColor'), exteriorColors[application.exteriorColor], t),
    getColorSpec('interiorColor', PaintBucket, t('applications.fields.interiorColor'), interiorColors[application.interiorColor], t),
    interiorMaterialLabel ? { key: 'interiorMaterial', icon: Sofa, label: t('applications.fields.interiorMaterial'), value: t(interiorMaterialLabel) } : null
  ]

  return specs.filter((spec): spec is ApplicationCardSpec => Boolean(spec?.value))
}

const getHighlights = (specs: Array<ApplicationCardSpec>): Array<ApplicationViewSpec> =>
  specs
    .filter(({ key }) => highlightKeys.includes(key))
    .map((spec, index) => ({ ...spec, toneClassName: highlightToneClassNames[index % highlightToneClassNames.length] }))

const getSpecGroups = (specs: Array<ApplicationCardSpec>, t: TFunction): Array<ApplicationViewSpecGroup> =>
  specGroupDefinitions
    .map(({ specKeys, title, ...group }) => ({
      ...group,
      title: t(title),
      specs: specKeys.flatMap((specKey) => specs.find(({ key }) => key === specKey) ?? [])
    }))
    .filter(({ specs: groupSpecs }) => groupSpecs.length > 0)

const getFeatures = (application: ApplicationDetails, t: TFunction): Array<ApplicationViewFeature> =>
  vehicleFeatureOptions
    .filter(({ value }) => application[featureParams[value]] === true)
    .map(({ value, label, icon }) => ({ key: value, label: t(label), icon: icon ?? Sparkles }))

export const transformApplicationToViewItem = (
  application: ApplicationDetails,
  usdRate: number | null,
  language: Language,
  t: TFunction
): ApplicationViewItem => {
  const originalCurrency = currencyCodes[application.currencyCode] ?? Currency.Gel
  const phoneDigits = toPhoneDigits(application.mobilePhone)
  const specs = getSpecs(application, language, t)

  return {
    id: application.id,
    status: applicationStatuses[application.status],
    isOwner: application.isOwner,
    category: applicationCategories[application.category],
    title: [application.manufacturerName, application.modelName].filter(Boolean).join(' '),
    year: application.year,
    trimLevel: application.trimLevel,
    dealType: t(application.isForSale ? 'applications.myApplications.forSale' : 'applications.myApplications.forRent'),
    imageUrls: application.imageUrls,
    highlights: getHighlights(specs),
    specGroups: getSpecGroups(specs, t),
    features: getFeatures(application, t),
    description: application.description?.trim() || null,
    location: getLocalizedName({ nameKa: application.locationNameKa, nameEn: application.locationNameEn }, language),
    isCustomsCleared: application.isCustomsCleared,
    youtubeVideoId: application.youtubeVideoUrl ? getYoutubeVideoId(application.youtubeVideoUrl) : null,
    prices: getPrices(application, originalCurrency, usdRate),
    originalCurrency,
    isPriceNegotiable: Boolean(application.isPriceNegotiable),
    contactName: application.contactName,
    phone: groupPhone(phoneDigits),
    maskedPhone: maskPhone(phoneDigits),
    phoneHref: `tel:${phoneDigits}`,
    publishedAt: formatDate(application.dateCreated, t),
    expiresAt: formatDate(application.dateExpires, t),
    lifetime: application.status === 'Active' ? getApplicationLifetime(application.dateCreated, application.dateExpires) : null
  }
}

export const getYoutubeEmbedUrl = (videoId: string): string => `https://www.youtube-nocookie.com/embed/${videoId}`

const lgColSpanClassNames: Record<number, string> = {
  1: 'lg:col-span-12',
  2: 'lg:col-span-6',
  3: 'lg:col-span-4',
  4: 'lg:col-span-3'
}

export const getEvenColSpanClassName = (count: number): string => lgColSpanClassNames[count] ?? lgColSpanClassNames[4]

export const getDetailTileClassNames = (hasDescription: boolean, hasVideo: boolean): ApplicationViewDetailTiles => {
  if (hasDescription && hasVideo) {
    return { features: 'sm:col-span-2 lg:col-span-12', description: 'sm:col-span-2 lg:col-span-6', video: 'sm:col-span-2 lg:col-span-6' }
  }
  if (hasDescription || hasVideo) {
    return { features: 'sm:col-span-2 lg:col-span-7', description: 'sm:col-span-2 lg:col-span-5', video: 'sm:col-span-2 lg:col-span-5' }
  }
  return { features: 'sm:col-span-2 lg:col-span-12', description: '', video: '' }
}

export const tileRevealStepMs = 50

export const getTileRevealDelay = (index: number): string => `${index * tileRevealStepMs}ms`
