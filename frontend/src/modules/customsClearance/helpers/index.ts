import type { CustomsTariffResponse } from 'src/api/customsTariff/types.ts'
import type { SelectOption } from 'src/core/types/select.ts'
import type { SegmentedSwitchOption } from 'src/core/types/switch.ts'
import { categoryOptions } from 'src/modules/applications/helpers'
import { ApplicationCategory, Currency, SteeringSide } from 'src/modules/applications/types'
import {
  CostComponent,
  type CostBreakdown,
  type CustomsCalculatorValues,
  type CustomsTariff,
  RegistrationType,
  type VehicleCost,
  type VehicleCostInput,
  VehicleFuelType
} from 'src/modules/customsClearance/types'

export const toCustomsTariff = ({ excise, importDuty, fees, registrationMultipliers }: CustomsTariffResponse): CustomsTariff => ({
  excise,
  importDuty,
  fees,
  registrationMultipliers: {
    [RegistrationType.Single]: registrationMultipliers.single,
    [RegistrationType.Double]: registrationMultipliers.double
  }
})

export const minProductionYear = 1900

export const ccPerLiter = 1000

const moneyFactor = 100

const moneyGroupSeparator = '\u00a0'

export const roundMoney = (value: number): number => Math.round((value + Number.EPSILON) * moneyFactor) / moneyFactor

export const formatMoney = (value: number): string =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replaceAll(',', moneyGroupSeparator)

export const getCurrentYear = (): number => new Date().getFullYear()

export const toEngineVolumeCc = (liters: number): number => Math.round(liters * ccPerLiter)

export const isElectric = (fuelType: VehicleFuelType): boolean => fuelType === VehicleFuelType.Electric

const isEnumValue = <T extends string>(enumObject: Record<string, T>, value: unknown): value is T =>
  Object.values(enumObject).includes(value as T)

export const isValidCostInput = (input: VehicleCostInput): boolean =>
  isEnumValue(VehicleFuelType, input.fuelType) &&
  isEnumValue(SteeringSide, input.steeringSide) &&
  isEnumValue(RegistrationType, input.registrationType) &&
  Number.isInteger(input.calculationYear) &&
  Number.isInteger(input.productionYear) &&
  input.productionYear >= minProductionYear &&
  input.productionYear <= input.calculationYear &&
  Number.isFinite(input.engineVolumeCc) &&
  (isElectric(input.fuelType) ? input.engineVolumeCc === 0 : input.engineVolumeCc > 0)

export const calculateVehicleAge = (productionYear: number, calculationYear: number): number =>
  calculationYear - productionYear

export const calculateExcise = (
  { fuelType, steeringSide, engineVolumeCc }: VehicleCostInput,
  vehicleAge: number,
  { excise }: CustomsTariff
): number => {
  const isRightHand = steeringSide === SteeringSide.Right

  if (isElectric(fuelType)) return isRightHand ? excise.electricRightHandAmount : 0

  const rate = vehicleAge >= excise.classicMinAge
    ? excise.classicRate
    : vehicleAge <= excise.baseRateMaxAge ? excise.baseRate : excise.agedRate

  if (isRightHand) return engineVolumeCc * rate * excise.rightHandFactor
  if (fuelType === VehicleFuelType.Hybrid && vehicleAge <= excise.hybridMaxAge) return engineVolumeCc * rate * excise.hybridRateFactor
  return engineVolumeCc * rate
}

export const calculateImportDuty = (
  engineVolumeCc: number,
  vehicleAge: number,
  { importDuty }: CustomsTariff
): number => engineVolumeCc * importDuty.baseRate + engineVolumeCc * vehicleAge * importDuty.ageRate

export const calculateRegistrationFee = (
  registrationType: RegistrationType,
  { fees, registrationMultipliers }: CustomsTariff
): number => fees.registration * registrationMultipliers[registrationType]

export const calculateAdministrativeFees = (
  registrationType: RegistrationType,
  tariff: CustomsTariff
): Omit<CostBreakdown, CostComponent.Excise | CostComponent.ImportDuty> => ({
  [CostComponent.CustomsService]: tariff.fees.customsService,
  [CostComponent.Registration]: calculateRegistrationFee(registrationType, tariff),
  [CostComponent.ExpertAssessment]: tariff.fees.expertAssessment,
  [CostComponent.CustomsDeclaration]: tariff.fees.customsDeclaration,
  [CostComponent.InternalTransit]: tariff.fees.internalTransit
})

export const sumAmounts = (amounts: ReadonlyArray<number>): number =>
  roundMoney(amounts.reduce((total, amount) => total + amount, 0))

export const calculateVehicleCost = (input: VehicleCostInput, tariff: CustomsTariff): VehicleCost | null => {
  if (!isValidCostInput(input)) return null

  const vehicleAge = calculateVehicleAge(input.productionYear, input.calculationYear)
  const fees = calculateAdministrativeFees(input.registrationType, tariff)
  const breakdown: CostBreakdown = {
    [CostComponent.Excise]: roundMoney(calculateExcise(input, vehicleAge, tariff)),
    [CostComponent.CustomsService]: roundMoney(fees[CostComponent.CustomsService]),
    [CostComponent.Registration]: roundMoney(fees[CostComponent.Registration]),
    [CostComponent.ImportDuty]: roundMoney(calculateImportDuty(input.engineVolumeCc, vehicleAge, tariff)),
    [CostComponent.ExpertAssessment]: roundMoney(fees[CostComponent.ExpertAssessment]),
    [CostComponent.CustomsDeclaration]: roundMoney(fees[CostComponent.CustomsDeclaration]),
    [CostComponent.InternalTransit]: roundMoney(fees[CostComponent.InternalTransit])
  }

  return { vehicleAge, breakdown, total: sumAmounts(Object.values(breakdown)) }
}

export const toCostInput = (values: CustomsCalculatorValues, calculationYear: number): VehicleCostInput | null => {
  const usesEngineVolume = !isElectric(values.fuelType)
  if (values.year === null || (usesEngineVolume && values.engineVolume === null)) return null

  return {
    fuelType: values.fuelType,
    steeringSide: values.steeringSide,
    registrationType: values.registrationType,
    productionYear: values.year,
    engineVolumeCc: usesEngineVolume && values.engineVolume !== null ? toEngineVolumeCc(values.engineVolume) : 0,
    calculationYear
  }
}

export const convertFromGel = (amount: number, currency: Currency, usdRate: number | null): number =>
  currency === Currency.Usd && usdRate ? roundMoney(amount / usdRate) : amount

export const costComponentOrder: ReadonlyArray<CostComponent> = [
  CostComponent.Excise,
  CostComponent.CustomsService,
  CostComponent.Registration,
  CostComponent.ImportDuty,
  CostComponent.ExpertAssessment,
  CostComponent.CustomsDeclaration,
  CostComponent.InternalTransit
]

export const customsCategoryOptions = categoryOptions.filter(
  ({ value }) => value === ApplicationCategory.Car || value === ApplicationCategory.Motorcycle
)

export const fuelTypeOptions: ReadonlyArray<SegmentedSwitchOption<VehicleFuelType>> = [
  { label: 'customsClearance.fuelTypes.petrolDiesel', value: VehicleFuelType.PetrolDiesel },
  { label: 'customsClearance.fuelTypes.electric', value: VehicleFuelType.Electric },
  { label: 'customsClearance.fuelTypes.hybrid', value: VehicleFuelType.Hybrid }
]

export const steeringSideOptions: ReadonlyArray<SegmentedSwitchOption<SteeringSide>> = [
  { label: 'applications.steeringSides.left', value: SteeringSide.Left },
  { label: 'applications.steeringSides.right', value: SteeringSide.Right }
]

export const registrationTypeOptions: ReadonlyArray<SegmentedSwitchOption<RegistrationType>> = [
  { label: 'customsClearance.registrationTypes.single', value: RegistrationType.Single },
  { label: 'customsClearance.registrationTypes.double', value: RegistrationType.Double }
]

export const getYearOptions = (currentYear: number): Array<SelectOption<number>> =>
  Array.from({ length: currentYear - minProductionYear + 1 }, (_, index) => {
    const year = currentYear - index
    return { label: String(year), value: year }
  })

export const defaultEngineVolume = 0.1

export const getInitialCalculatorValues = (): CustomsCalculatorValues => ({
  fuelType: VehicleFuelType.PetrolDiesel,
  steeringSide: SteeringSide.Left,
  registrationType: RegistrationType.Single,
  year: getCurrentYear(),
  engineVolume: defaultEngineVolume
})
