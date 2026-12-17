import type { Currency, SteeringSide } from 'src/modules/applications/types'

export enum VehicleFuelType {
  PetrolDiesel = 'PetrolDiesel',
  Electric = 'Electric',
  Hybrid = 'Hybrid'
}

export enum RegistrationType {
  Single = 'Single',
  Double = 'Double'
}

export interface CustomsCalculatorValues {
  readonly fuelType: VehicleFuelType
  readonly steeringSide: SteeringSide
  readonly registrationType: RegistrationType
  readonly year: number | null
  readonly engineVolume: number | null
}

export type CustomsCalculatorValueChange = <K extends keyof CustomsCalculatorValues>(
  key: K,
  value: CustomsCalculatorValues[K]
) => void

export interface ExciseTariff {
  readonly baseRate: number
  readonly agedRate: number
  readonly baseRateMaxAge: number
  readonly classicMinAge: number
  readonly classicRate: number
  readonly hybridRateFactor: number
  readonly hybridMaxAge: number
  readonly rightHandFactor: number
  readonly electricRightHandAmount: number
}

export interface ImportDutyTariff {
  readonly baseRate: number
  readonly ageRate: number
}

export interface AdministrativeFees {
  readonly customsService: number
  readonly registration: number
  readonly expertAssessment: number
  readonly customsDeclaration: number
  readonly internalTransit: number
}

export interface CustomsTariff {
  readonly excise: ExciseTariff
  readonly importDuty: ImportDutyTariff
  readonly fees: AdministrativeFees
  readonly registrationMultipliers: Record<RegistrationType, number>
}

export interface CustomsTariffContextValue {
  readonly tariff: CustomsTariff | null
  readonly isLoading: boolean
}

export interface VehicleCostInput {
  readonly fuelType: VehicleFuelType
  readonly steeringSide: SteeringSide
  readonly registrationType: RegistrationType
  readonly productionYear: number
  readonly engineVolumeCc: number
  readonly calculationYear: number
}

export enum CostComponent {
  Excise = 'excise',
  CustomsService = 'customsService',
  Registration = 'registration',
  ImportDuty = 'importDuty',
  ExpertAssessment = 'expertAssessment',
  CustomsDeclaration = 'customsDeclaration',
  InternalTransit = 'internalTransit'
}

export type CostBreakdown = Record<CostComponent, number>

export interface VehicleCost {
  readonly vehicleAge: number
  readonly breakdown: CostBreakdown
  readonly total: number
}

export interface CostRow {
  readonly key: CostComponent
  readonly label: string
  readonly amount: number
}

export interface CustomsCostSummary {
  readonly rows: ReadonlyArray<CostRow>
  readonly total: number
  readonly symbol: string
}

export interface AnimatedMoneyProps {
  readonly value: number
  readonly symbol: string
}

export interface CustomsClearance {
  readonly values: CustomsCalculatorValues
  readonly currency: Currency
  readonly isUsdAvailable: boolean
  readonly isTariffLoading: boolean
  readonly isTariffAvailable: boolean
  readonly summary: CustomsCostSummary | null
  readonly handleValueChange: CustomsCalculatorValueChange
  readonly changeCurrency: (currency: Currency) => void
  readonly goBack: () => void
}

export interface CustomsCalculatorFieldsProps {
  readonly values: CustomsCalculatorValues
  readonly onValueChange: CustomsCalculatorValueChange
}

export interface CustomsCostCardProps {
  readonly currency: Currency
  readonly isUsdAvailable: boolean
  readonly isTariffLoading: boolean
  readonly isTariffAvailable: boolean
  readonly summary: CustomsCostSummary | null
  readonly onCurrencyChange: (currency: Currency) => void
}
