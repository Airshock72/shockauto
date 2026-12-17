import type { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'

export interface CustomsTariffExciseResponse {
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

export interface CustomsTariffImportDutyResponse {
    readonly baseRate: number
    readonly ageRate: number
}

export interface CustomsTariffFeesResponse {
    readonly customsService: number
    readonly registration: number
    readonly expertAssessment: number
    readonly customsDeclaration: number
    readonly internalTransit: number
}

export interface CustomsTariffRegistrationMultipliersResponse {
    readonly single: number
    readonly double: number
}

export interface CustomsTariffResponse {
    readonly validFrom: string
    readonly excise: CustomsTariffExciseResponse
    readonly importDuty: CustomsTariffImportDutyResponse
    readonly fees: CustomsTariffFeesResponse
    readonly registrationMultipliers: CustomsTariffRegistrationMultipliersResponse
}

export interface CustomsTariffData {
    readonly data: CustomsTariffResponse | null
    readonly status: ResponseStatuses
}
