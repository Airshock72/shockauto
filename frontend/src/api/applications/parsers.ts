import type { GlobalResponse } from 'src/api/types/apiGlobalTypes.ts'
import type {
  ApplicationListItem,
  ApplicationsData,
  ApplicationStatusCounts,
  ApplicationStatusCountsData,
  CreateApplicationData,
  CreatedApplication,
  FavouriteApplicationItem,
  FavouriteApplicationsData
} from 'src/api/applications/types.ts'
import { errorObject, throwException } from 'src/core/helpers'

export const parseApplications = (response: GlobalResponse): ApplicationsData => {
  if (!response.content) return { data: [], status: response.status }
  const content = response.content as Array<ApplicationListItem>
  try {
    return {
      data: content.map((application) => ({
        id: application.id ?? '',
        status: application.status ?? 'Active',
        category: application.category ?? 'Automobile',
        isForSale: application.isForSale ?? true,
        manufacturerName: application.manufacturerName ?? '',
        modelName: application.modelName ?? '',
        year: application.year ?? 0,
        fuelType: application.fuelType ?? 'Gasoline',
        transmissionType: application.transmissionType ?? 'Manual',
        engineDisplacement: application.engineDisplacement ?? null,
        driveTrain: application.driveTrain ?? 'FrontWheelDrive',
        exteriorColor: application.exteriorColor ?? 'White',
        isLeftSteeringWheel: application.isLeftSteeringWheel ?? true,
        mileage: application.mileage ?? 0,
        isKm: application.isKm ?? true,
        locationNameKa: application.locationNameKa ?? '',
        locationNameEn: application.locationNameEn ?? '',
        isCustomsCleared: application.isCustomsCleared ?? null,
        imageUrls: application.imageUrls ?? [],
        price: application.price ?? 0,
        currencyCode: application.currencyCode ?? '',
        isPriceNegotiable: application.isPriceNegotiable ?? null,
        dateCreated: application.dateCreated ?? '',
        dateExpires: application.dateExpires ?? ''
      })),
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return { data: [], status: response.status }
  }
}

export const emptyStatusCounts: ApplicationStatusCounts = { Active: 0, Expired: 0, Disabled: 0, Blocked: 0 }

export const parseApplicationStatusCounts = (response: GlobalResponse): ApplicationStatusCountsData => {
  if (!response.content) return { data: emptyStatusCounts, status: response.status }
  const content = response.content as Partial<ApplicationStatusCounts>
  try {
    return {
      data: {
        Active: content.Active ?? 0,
        Expired: content.Expired ?? 0,
        Disabled: content.Disabled ?? 0,
        Blocked: content.Blocked ?? 0
      },
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return { data: emptyStatusCounts, status: response.status }
  }
}

export const parseCreateApplication = (response: GlobalResponse): CreateApplicationData => {
  if (response.content === null) return { data: null, status: response.status }
  const application = response.content as CreatedApplication
  try {
    return {
      data: {
        id: application.id ?? ''
      },
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return errorObject
  }
}

export const parseFavouriteApplications = (response: GlobalResponse): FavouriteApplicationsData => {
  if (!response.content) return { data: [], status: response.status }
  const content = response.content as Array<FavouriteApplicationItem>
  try {
    return {
      data: content.map((application) => ({
        id: application.id ?? '',
        manufacturerName: application.manufacturerName ?? '',
        modelName: application.modelName ?? '',
        imageUrl: application.imageUrl ?? null,
        price: application.price ?? 0,
        currencyCode: application.currencyCode ?? ''
      })),
      status: response.status
    }
  } catch (err) {
    throwException(err)
    return { data: [], status: response.status }
  }
}
