import type { ID, ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'

export enum CargoLocation {
    OnTheWayToGeorgia = 'OnTheWayToGeorgia',
    Georgia = 'Georgia',
    Abroad = 'Abroad'
}

export interface LocationResponse {
    readonly id: ID
    readonly nameKa: string
    readonly nameEn: string
    readonly type: CargoLocation
}

export interface LocationsData {
    readonly data: Array<LocationResponse>
    readonly status: ResponseStatuses
}
