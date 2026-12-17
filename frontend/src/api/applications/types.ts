import type { GUID, ID, ResponseStatuses } from 'src/api/types/apiGlobalTypes.ts'

export type VehicleCategory = 'Automobile' | 'SpecialEquipment' | 'Motorcycle'

export type Transmission = 'Manual' | 'Automatic' | 'Tiptronic' | 'Cvt' | 'DualClutch'

export type DriveTrain = 'FrontWheelDrive' | 'RearWheelDrive' | 'FourWheelDrive'

export type ExteriorColor =
  | 'White'
  | 'Black'
  | 'Silver'
  | 'Gray'
  | 'Red'
  | 'Blue'
  | 'Yellow'
  | 'Green'
  | 'Orange'
  | 'Gold'
  | 'Purple'
  | 'Pink'
  | 'Straw'
  | 'Burgundy'
  | 'LightBlue'
  | 'Brown'

export type InteriorColor = 'Black' | 'White' | 'Gray' | 'Brown' | 'Straw' | 'Red' | 'Blue' | 'Yellow' | 'Orange' | 'Burgundy' | 'Gold'

export type InteriorMaterial = 'Fabric' | 'Leather' | 'ArtificialLeather' | 'Combined' | 'Alcantara'

export interface ApplicationFeatureParams {
    readonly hasPowerSteering: boolean
    readonly hasOnBoardComputer: boolean
    readonly hasAirConditioning: boolean
    readonly hasParkingSensors: boolean
    readonly hasRearViewCamera: boolean
    readonly hasPowerWindows: boolean
    readonly hasClimateControl: boolean
    readonly hasCruiseControl: boolean
    readonly hasStartStopSystem: boolean
    readonly hasSunroof: boolean
    readonly hasHeatedSeats: boolean
    readonly hasSeatMemory: boolean
    readonly hasAbs: boolean
    readonly hasTractionControl: boolean
    readonly hasCentralLocking: boolean
    readonly hasAlarm: boolean
    readonly hasFogLights: boolean
    readonly hasNavigationSystem: boolean
    readonly hasAux: boolean
    readonly hasBluetooth: boolean
    readonly hasMultifunctionSteeringWheel: boolean
    readonly hasAlloyWheels: boolean
    readonly hasSpareTire: boolean
    readonly isAdaptedForPeopleWithDisabilities: boolean
}

export interface CreateApplicationParams extends ApplicationFeatureParams {
    readonly category: VehicleCategory
    readonly isForSale: boolean

    readonly manufacturerId: ID
    readonly modelId: ID
    readonly year: number
    readonly trimLevel: string | null
    readonly fuelType: string
    readonly bodyType: string
    readonly cylinderCount: number
    readonly engineDisplacement: number
    readonly hasTurbo: boolean

    readonly mileage: number
    readonly isKm: boolean
    readonly isLeftSteeringWheel: boolean
    readonly transmissionType: Transmission
    readonly driveTrain: DriveTrain
    readonly doorsCount: number
    readonly hasThirdRowSeats: boolean | null
    readonly hasCatalyticConverter: boolean | null
    readonly hasAirbags: number
    readonly exteriorColor: ExteriorColor
    readonly interiorColor: InteriorColor
    readonly interiorMaterial: InteriorMaterial

    readonly description: string | null

    readonly locationId: ID
    readonly isCustomsCleared: boolean

    readonly images: Array<string>
    readonly youtubeVideoUrl: string | null

    readonly price: number
    readonly currencyId: ID
    readonly isPriceNegotiable: boolean

    readonly mobilePhone: string
}

export interface UpdateApplicationParams extends CreateApplicationParams {
    readonly id: GUID
}

export interface CreatedApplication {
    readonly id: GUID
}

export interface CreateApplicationData {
    readonly data: CreatedApplication | null
    readonly status: ResponseStatuses
}

export type ApplicationStatus = 'Active' | 'Expired' | 'Disabled' | 'Blocked'

export type ApplicationStatusAction = 'Disable' | 'Delete'

export interface ChangeApplicationStatusParams {
    readonly id: GUID
    readonly action: ApplicationStatusAction
}

export type Fuel = 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid' | 'PlugInHybrid' | 'Lpg' | 'Cng' | 'Hydrogen'

export interface ApplicationListItem {
    readonly id: GUID
    readonly status: ApplicationStatus
    readonly category: VehicleCategory
    readonly isForSale: boolean

    readonly manufacturerName: string
    readonly modelName: string
    readonly year: number
    readonly fuelType: Fuel
    readonly transmissionType: Transmission
    readonly engineDisplacement: number | null
    readonly driveTrain: DriveTrain
    readonly exteriorColor: ExteriorColor
    readonly isLeftSteeringWheel: boolean
    readonly mileage: number
    readonly isKm: boolean

    readonly locationNameKa: string
    readonly locationNameEn: string
    readonly isCustomsCleared: boolean | null

    readonly imageUrls: Array<string>

    readonly price: number
    readonly currencyCode: string
    readonly isPriceNegotiable: boolean | null

    readonly dateCreated: string
    readonly dateExpires: string
}

export interface GetApplicationsParams {
    readonly status: ApplicationStatus
}

export type ApplicationStatusCounts = Record<ApplicationStatus, number>

export interface ApplicationsData {
    readonly data: Array<ApplicationListItem>
    readonly status: ResponseStatuses
}

export interface ApplicationStatusCountsData {
    readonly data: ApplicationStatusCounts
    readonly status: ResponseStatuses
}

export interface ChangeApplicationFavouriteParams {
    readonly id: GUID
    readonly isFavourite: boolean
}

export interface FavouriteApplicationItem {
    readonly id: GUID
    readonly manufacturerName: string
    readonly modelName: string
    readonly imageUrl: string | null
    readonly price: number
    readonly currencyCode: string
}

export interface FavouriteApplicationsData {
    readonly data: Array<FavouriteApplicationItem>
    readonly status: ResponseStatuses
}

export type VehicleBody =
  | 'Sedan'
  | 'Suv'
  | 'Coupe'
  | 'Hatchback'
  | 'StationWagon'
  | 'Convertible'
  | 'Pickup'
  | 'Minivan'
  | 'Limousine'
  | 'Crossover'

export type ApplicationFeatureFlags = { readonly [K in keyof ApplicationFeatureParams]: boolean | null }

export interface ApplicationDetails extends ApplicationFeatureFlags {
    readonly id: GUID
    readonly status: ApplicationStatus
    readonly category: VehicleCategory
    readonly isForSale: boolean
    readonly isOwner: boolean

    readonly manufacturerId: ID
    readonly manufacturerName: string
    readonly modelId: ID
    readonly modelName: string
    readonly year: number
    readonly trimLevel: string | null
    readonly fuelType: Fuel
    readonly fuelTypeNameKa: string
    readonly fuelTypeNameEn: string
    readonly bodyType: VehicleBody | null
    readonly bodyTypeNameKa: string | null
    readonly bodyTypeNameEn: string | null
    readonly cylinderCount: number
    readonly engineDisplacement: number | null
    readonly hasTurbo: boolean | null

    readonly mileage: number
    readonly isKm: boolean
    readonly isLeftSteeringWheel: boolean
    readonly transmissionType: Transmission
    readonly driveTrain: DriveTrain
    readonly doorsCount: number
    readonly hasThirdRowSeats: boolean | null
    readonly hasCatalyticConverter: boolean | null
    readonly hasAirbags: number
    readonly exteriorColor: ExteriorColor
    readonly interiorColor: InteriorColor
    readonly interiorMaterial: InteriorMaterial

    readonly description: string | null

    readonly locationId: ID
    readonly locationNameKa: string
    readonly locationNameEn: string
    readonly isCustomsCleared: boolean | null

    readonly imageUrls: Array<string>
    readonly youtubeVideoUrl: string | null

    readonly price: number
    readonly currencyCode: string
    readonly isPriceNegotiable: boolean | null

    readonly contactName: string
    readonly mobilePhone: string

    readonly dateCreated: string
    readonly dateExpires: string
}

export interface ApplicationDetailsData {
    readonly data: ApplicationDetails | null
    readonly status: ResponseStatuses
}
