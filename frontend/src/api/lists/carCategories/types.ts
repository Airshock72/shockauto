import type { ID, ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'

export interface CarCategoryResponse {
    readonly id: ID
    readonly key: string
    readonly nameKa: string
    readonly nameEn: string
}

export interface CarCategoriesData {
    readonly data: Array<CarCategoryResponse>
    readonly status: ResponseStatuses
}
