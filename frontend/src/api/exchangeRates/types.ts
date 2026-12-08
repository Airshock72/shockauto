import type { ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'

export interface ExchangeRateResponse {
    readonly currencyCode: string
    readonly rate: number
    readonly validFrom: string
}

export interface ExchangeRatesData {
    readonly data: Array<ExchangeRateResponse>
    readonly status: ResponseStatuses
}
