import { Ban, CalendarDays, CircleCheck, Cog, Engine, Gauge, type LucideIcon, MapPin, Palette, PowerOff, ShieldCheck, TimerOff, Trash2, Waypoints } from 'lucide-react'
import SteeringWheelIcon from 'src/assets/media/svgs/steering-wheel.svg?react'
import type { TFunction } from 'i18next'
import type {
  ApplicationListItem,
  ApplicationStatus as ApplicationStatusParam,
  ApplicationStatusCounts,
  ApplicationStatusAction as ApplicationStatusActionParam,
  DriveTrain,
  ExteriorColor,
  Transmission,
  VehicleCategory
} from 'src/api/applications/types.ts'
import type { Language } from 'src/i18n'
import { getLocalizedName } from 'src/core/helpers/localization.ts'
import { formatDisplayDate } from 'src/core/helpers/datePicker.ts'
import {
  ApplicationCategory,
  type ApplicationCardItem,
  type ApplicationCardSpec,
  type ApplicationLifetime,
  ApplicationStatus,
  ApplicationStatusAction,
  Currency,
  type StatusTabOption,
  type VehicleColor
} from 'src/modules/applications/types'
import { convertPrice, currencySymbols, priceFractionDigits, vehicleColorLabels, vehicleColorSwatches } from 'src/modules/applications/helpers'
import { exteriorColorParams } from 'src/modules/applications/helpers/createApplication.ts'

export const skeletonCardCount = 4

export const maxApplicationsCount = 3

export const getApplicationsTotal = (statusCounts: ApplicationStatusCounts): number =>
  Object.values(statusCounts).reduce((total, count) => total + count, 0)

export const isApplicationLimitReached = (statusCounts: ApplicationStatusCounts): boolean =>
  getApplicationsTotal(statusCounts) >= maxApplicationsCount

const cardRevealStepMs = 60

const isoDateLength = 10

const maxStaggeredCards = 12

export const galleryDragStartPx = 6

export const galleryEdgeResistance = 0.3

export const gallerySwipeThresholdRatio = 0.18

export const galleryMaxSwipeThresholdPx = 80

export const galleryMaxDots = 8

export const getCardRevealDelay = (index: number): string =>
  `${Math.min(index, maxStaggeredCards - 1) * cardRevealStepMs}ms`

export const applicationStatuses: Record<ApplicationStatusParam, ApplicationStatus> = {
  Active: ApplicationStatus.Active,
  Expired: ApplicationStatus.Expired,
  Disabled: ApplicationStatus.Disabled,
  Blocked: ApplicationStatus.Blocked
}

export const applicationStatusParams: Record<ApplicationStatus, ApplicationStatusParam> = {
  [ApplicationStatus.Active]: 'Active',
  [ApplicationStatus.Expired]: 'Expired',
  [ApplicationStatus.Disabled]: 'Disabled',
  [ApplicationStatus.Blocked]: 'Blocked'
}

export const statusSearchParam = 'status'

export const defaultApplicationStatus = ApplicationStatus.Active

export const getApplicationStatusFromSearch = (value: string | null): ApplicationStatus =>
  Object.values(ApplicationStatus).find((status) => status === value) ?? defaultApplicationStatus

export const statusActionParams: Record<ApplicationStatusAction, ApplicationStatusActionParam> = {
  [ApplicationStatusAction.Disable]: 'Disable',
  [ApplicationStatusAction.Delete]: 'Delete'
}

export const statusActionResults: Partial<Record<ApplicationStatusAction, ApplicationStatusParam>> = {
  [ApplicationStatusAction.Disable]: 'Disabled'
}

export const statusActionIcons: Record<ApplicationStatusAction, LucideIcon> = {
  [ApplicationStatusAction.Disable]: PowerOff,
  [ApplicationStatusAction.Delete]: Trash2
}

export const statusActionTranslations: Record<ApplicationStatusAction, string> = {
  [ApplicationStatusAction.Disable]: 'applications.myApplications.actions.disable',
  [ApplicationStatusAction.Delete]: 'applications.myApplications.actions.delete'
}

export const statusActionButtonClassNames: Record<ApplicationStatusAction, string> = {
  [ApplicationStatusAction.Disable]: 'border-warning/25 bg-warning/5 text-warning hover:border-warning/50 hover:bg-warning/10 hover:text-warning',
  [ApplicationStatusAction.Delete]: 'border-destructive/25 bg-destructive/5 text-destructive hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive'
}

export const editButtonClassName = 'border-primary/25 bg-primary/5 text-primary hover:border-primary/50 hover:bg-primary/10 hover:text-primary'

export const lifetimeWarningDays = 5

const dayMs = 24 * 60 * 60 * 1000

export const getApplicationLifetime = (dateCreated: string, dateExpires: string, now = Date.now()): ApplicationLifetime | null => {
  const createdAt = new Date(dateCreated).getTime()
  const expiresAt = new Date(dateExpires).getTime()
  const total = expiresAt - createdAt
  if (!Number.isFinite(total) || total <= 0) return null

  const remaining = Math.min(Math.max(expiresAt - now, 0), total)

  return {
    daysLeft: Math.ceil(remaining / dayMs),
    ratio: remaining / total
  }
}

export const statusTagClassNames: Partial<Record<ApplicationStatus, string>> = {
  [ApplicationStatus.Expired]: 'bg-warning/90 text-warning-foreground',
  [ApplicationStatus.Disabled]: 'bg-warning/90 text-warning-foreground',
  [ApplicationStatus.Blocked]: 'bg-destructive/90 text-destructive-foreground'
}

export const statusLabels: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Active]: 'applications.statuses.active',
  [ApplicationStatus.Expired]: 'applications.statuses.expired',
  [ApplicationStatus.Disabled]: 'applications.statuses.disabled',
  [ApplicationStatus.Blocked]: 'applications.statuses.blocked'
}

export const statusBadgeClassNames: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Active]: 'border-success/30 bg-success/10 text-success',
  [ApplicationStatus.Expired]: 'border-warning/30 bg-warning/10 text-warning',
  [ApplicationStatus.Disabled]: 'border-border bg-muted text-muted-foreground',
  [ApplicationStatus.Blocked]: 'border-destructive/30 bg-destructive/10 text-destructive'
}

export const statusIcons: Record<ApplicationStatus, LucideIcon> = {
  [ApplicationStatus.Active]: CircleCheck,
  [ApplicationStatus.Expired]: TimerOff,
  [ApplicationStatus.Disabled]: PowerOff,
  [ApplicationStatus.Blocked]: Ban
}

export const statusIconClassNames: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Active]: 'bg-success/15 text-success shadow-[0_0_16px_-4px_var(--success)]',
  [ApplicationStatus.Expired]: 'bg-warning/15 text-warning shadow-[0_0_16px_-4px_var(--warning)]',
  [ApplicationStatus.Disabled]: 'bg-muted-foreground/15 text-foreground shadow-[0_0_16px_-4px_var(--muted-foreground)]',
  [ApplicationStatus.Blocked]: 'bg-destructive/15 text-destructive shadow-[0_0_16px_-4px_var(--destructive)]'
}

export const statusDotClassNames: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Active]: 'bg-success',
  [ApplicationStatus.Expired]: 'bg-warning',
  [ApplicationStatus.Disabled]: 'bg-muted-foreground',
  [ApplicationStatus.Blocked]: 'bg-destructive'
}

const statusOrder: Array<ApplicationStatus> = [
  ApplicationStatus.Active,
  ApplicationStatus.Expired,
  ApplicationStatus.Disabled,
  ApplicationStatus.Blocked
]

export const applicationCategories: Record<VehicleCategory, ApplicationCategory> = {
  Automobile: ApplicationCategory.Car,
  SpecialEquipment: ApplicationCategory.SpecialEquipment,
  Motorcycle: ApplicationCategory.Motorcycle
}

export const transmissionLabels: Record<Transmission, string> = {
  Manual: 'applications.transmissions.manual',
  Automatic: 'applications.transmissions.automatic',
  Tiptronic: 'applications.transmissions.tiptronic',
  Cvt: 'applications.transmissions.variator',
  DualClutch: 'applications.transmissions.automatic'
}

export const driveTrainLabels: Record<DriveTrain, string> = {
  FrontWheelDrive: 'applications.driveTypes.front',
  RearWheelDrive: 'applications.driveTypes.rear',
  FourWheelDrive: 'applications.driveTypes.allWheel'
}

export const currencyCodes: Record<string, Currency> = {
  GEL: Currency.Gel,
  USD: Currency.Usd
}

const exteriorColors = Object.fromEntries(
  Object.entries(exteriorColorParams).map(([color, param]) => [param, color])
) as Record<ExteriorColor, VehicleColor>

export const formatAmount = (amount: number, currency: Currency, language: Language): string =>
  `${amount.toLocaleString(language, { maximumFractionDigits: priceFractionDigits })} ${currencySymbols[currency]}`

const getPrices = (
  application: ApplicationListItem,
  originalCurrency: Currency,
  usdRate: number | null,
  language: Language
): Record<Currency, string | null> => {
  const toPrice = (currency: Currency): string | null => {
    if (application.price <= 0) return null
    if (currency !== originalCurrency && usdRate === null) return null
    const amount = usdRate === null ? application.price : convertPrice(application.price, originalCurrency, currency, usdRate)
    return amount === null ? null : formatAmount(amount, currency, language)
  }

  return {
    [Currency.Gel]: toPrice(Currency.Gel),
    [Currency.Usd]: toPrice(Currency.Usd)
  }
}

const formatDate = (value: string, t: TFunction): string =>
  formatDisplayDate(value.slice(0, isoDateLength), t('datePicker.monthsShort', { returnObjects: true }) as Array<string>)

const getSpecs = (application: ApplicationListItem, language: Language, t: TFunction): Array<ApplicationCardSpec> => {
  const color = exteriorColors[application.exteriorColor]
  const mileageUnit = t(application.isKm ? 'applications.mileageUnitsShort.kilometer' : 'applications.mileageUnitsShort.mile')
  const specs: Array<ApplicationCardSpec | null> = [
    {
      key: 'location',
      icon: MapPin,
      label: t('applications.myApplications.location'),
      value: getLocalizedName({ nameKa: application.locationNameKa, nameEn: application.locationNameEn }, language)
    },
    { key: 'mileage', icon: Gauge, label: t('applications.specs.mileage'), value: `${application.mileage.toLocaleString(language)} ${mileageUnit}` },
    { key: 'transmission', icon: Cog, label: t('applications.specs.transmission'), value: t(transmissionLabels[application.transmissionType]) },
    application.engineDisplacement === null
      ? null
      : { key: 'engine', icon: Engine, label: t('applications.specs.engine'), value: application.engineDisplacement.toFixed(1) },
    { key: 'driveTrain', icon: Waypoints, label: t('applications.myApplications.driveTrain'), value: t(driveTrainLabels[application.driveTrain]) },
    {
      key: 'steeringWheel',
      icon: SteeringWheelIcon,
      label: t('applications.specs.steeringWheel'),
      value: t(application.isLeftSteeringWheel ? 'applications.steeringSides.left' : 'applications.steeringSides.right')
    },
    color && { key: 'color', icon: Palette, label: t('applications.specs.color'), value: t(vehicleColorLabels[color]), swatch: vehicleColorSwatches[color] },
    application.isCustomsCleared === null
      ? null
      : {
        key: 'customs',
        icon: ShieldCheck,
        label: t('applications.fields.customsCleared'),
        value: t(application.isCustomsCleared ? 'applications.answers.yes' : 'applications.answers.no')
      },
    { key: 'dateCreated', icon: CalendarDays, label: t('applications.myApplications.dateCreated'), value: formatDate(application.dateCreated, t) }
  ]

  return specs.filter((spec): spec is ApplicationCardSpec => Boolean(spec?.value))
}

export const transformApplicationToCardItem = (
  application: ApplicationListItem,
  usdRate: number | null,
  language: Language,
  t: TFunction
): ApplicationCardItem => {
  const originalCurrency = currencyCodes[application.currencyCode] ?? Currency.Gel

  return {
    id: application.id,
    status: applicationStatuses[application.status],
    category: applicationCategories[application.category],
    title: [application.manufacturerName, application.modelName].filter(Boolean).join(' '),
    imageUrls: application.imageUrls,
    year: application.year,
    dealType: t(application.isForSale ? 'applications.myApplications.forSale' : 'applications.myApplications.forRent'),
    specs: getSpecs(application, language, t),
    prices: getPrices(application, originalCurrency, usdRate, language),
    originalCurrency,
    isPriceNegotiable: Boolean(application.isPriceNegotiable),
    lifetime: application.status === 'Active' ? getApplicationLifetime(application.dateCreated, application.dateExpires) : null
  }
}

export const getStatusTabs = (statusCounts: ApplicationStatusCounts): Array<StatusTabOption> =>
  statusOrder.map((status) => ({
    value: status,
    label: statusLabels[status],
    count: statusCounts[applicationStatusParams[status]]
  }))
