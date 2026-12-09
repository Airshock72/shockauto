import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import type {
  ApplicationFeatureParams,
  CreateApplicationParams,
  DriveTrain,
  ExteriorColor,
  InteriorColor,
  Transmission,
  VehicleCategory
} from 'src/api/applications/types.ts'
import type { DroppedFile } from 'src/core/types/fileDropzone.ts'
import type { ApplicationFormValues } from 'src/modules/applications/store/createOrEditApplication.ts'
import {
  ApplicationCategory,
  Currency,
  DoorCount,
  DriveType,
  MileageUnit,
  SteeringSide,
  TransmissionType,
  VehicleColor,
  VehicleFeature
} from 'src/modules/applications/types'

export interface CreateApplicationLookups {
  readonly fuelType: string | null
  readonly bodyType: string | null
}

export const vehicleCategoryParams: Record<ApplicationCategory, VehicleCategory> = {
  [ApplicationCategory.Car]: 'Automobile',
  [ApplicationCategory.SpecialEquipment]: 'SpecialEquipment',
  [ApplicationCategory.Motorcycle]: 'Motorcycle'
}

export const transmissionParams: Record<TransmissionType, Transmission> = {
  [TransmissionType.Manual]: 'Manual',
  [TransmissionType.Automatic]: 'Automatic',
  [TransmissionType.Tiptronic]: 'Tiptronic',
  [TransmissionType.Variator]: 'Cvt'
}

export const driveTrainParams: Record<DriveType, DriveTrain> = {
  [DriveType.Front]: 'FrontWheelDrive',
  [DriveType.Rear]: 'RearWheelDrive',
  [DriveType.AllWheel]: 'FourWheelDrive'
}

export const doorsCountParams: Record<DoorCount, number> = {
  [DoorCount.TwoThree]: 2,
  [DoorCount.FourFive]: 4,
  [DoorCount.MoreThanFive]: 6
}

export const exteriorColorParams: Record<VehicleColor, ExteriorColor> = {
  [VehicleColor.White]: 'White',
  [VehicleColor.Black]: 'Black',
  [VehicleColor.Silver]: 'Silver',
  [VehicleColor.Gray]: 'Gray',
  [VehicleColor.Red]: 'Red',
  [VehicleColor.Blue]: 'Blue',
  [VehicleColor.Yellow]: 'Yellow',
  [VehicleColor.Green]: 'Green',
  [VehicleColor.Orange]: 'Orange',
  [VehicleColor.Gold]: 'Gold',
  [VehicleColor.Purple]: 'Purple',
  [VehicleColor.Pink]: 'Pink',
  [VehicleColor.Beige]: 'Straw',
  [VehicleColor.Burgundy]: 'Burgundy',
  [VehicleColor.SkyBlue]: 'LightBlue',
  [VehicleColor.Brown]: 'Brown'
}

export const interiorColorParams: Partial<Record<VehicleColor, InteriorColor>> = {
  [VehicleColor.Black]: 'Black',
  [VehicleColor.White]: 'White',
  [VehicleColor.Gray]: 'Gray',
  [VehicleColor.Brown]: 'Brown',
  [VehicleColor.Beige]: 'Straw',
  [VehicleColor.Red]: 'Red',
  [VehicleColor.Blue]: 'Blue',
  [VehicleColor.Yellow]: 'Yellow',
  [VehicleColor.Orange]: 'Orange',
  [VehicleColor.Burgundy]: 'Burgundy',
  [VehicleColor.Gold]: 'Gold'
}

export const currencyIds: Record<Currency, ID> = {
  [Currency.Gel]: 1,
  [Currency.Usd]: 2
}

export const featureParams: Record<VehicleFeature, keyof ApplicationFeatureParams> = {
  [VehicleFeature.PowerSteering]: 'hasPowerSteering',
  [VehicleFeature.OnboardComputer]: 'hasOnBoardComputer',
  [VehicleFeature.AirConditioning]: 'hasAirConditioning',
  [VehicleFeature.ParkingControl]: 'hasParkingSensors',
  [VehicleFeature.RearViewCamera]: 'hasRearViewCamera',
  [VehicleFeature.ElectricWindows]: 'hasPowerWindows',
  [VehicleFeature.ClimateControl]: 'hasClimateControl',
  [VehicleFeature.CruiseControl]: 'hasCruiseControl',
  [VehicleFeature.StartStop]: 'hasStartStopSystem',
  [VehicleFeature.Sunroof]: 'hasSunroof',
  [VehicleFeature.HeatedSeats]: 'hasHeatedSeats',
  [VehicleFeature.SeatMemory]: 'hasSeatMemory',
  [VehicleFeature.Abs]: 'hasAbs',
  [VehicleFeature.TractionControl]: 'hasTractionControl',
  [VehicleFeature.CentralLocking]: 'hasCentralLocking',
  [VehicleFeature.Alarm]: 'hasAlarm',
  [VehicleFeature.FogLights]: 'hasFogLights',
  [VehicleFeature.Navigation]: 'hasNavigationSystem',
  [VehicleFeature.Aux]: 'hasAux',
  [VehicleFeature.Bluetooth]: 'hasBluetooth',
  [VehicleFeature.MultifunctionSteeringWheel]: 'hasMultifunctionSteeringWheel',
  [VehicleFeature.Rims]: 'hasAlloyWheels',
  [VehicleFeature.SpareTire]: 'hasSpareTire',
  [VehicleFeature.DisabilityAdapted]: 'isAdaptedForPeopleWithDisabilities'
}

const requireValue = <T>(value: T | null | undefined, field: string): T => {
  if (value === null || value === undefined) throw new Error(`Application field "${field}" is required`)
  return value
}

const toNullableText = (value: string): string | null => value.trim() || null

const toFeatureParams = (features: ReadonlyArray<VehicleFeature>): ApplicationFeatureParams =>
  Object.fromEntries(
    Object.values(VehicleFeature).map((feature) => [featureParams[feature], features.includes(feature)])
  ) as unknown as ApplicationFeatureParams

// Characters the backend uses as separators in "filename=...;data:...;base64,..."
const toSafeFileName = (name: string): string => name.replace(/[;,]/g, '_')

// Produces "filename=photo.png;data:image/png;base64,iVBORw0KGgo..." (the format IFileStorageService expects).
export const toBase64Image = ({ file }: DroppedFile): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(`filename=${toSafeFileName(file.name)};${reader.result as string}`)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

export const toCreateApplicationParams = async (
  category: ApplicationCategory,
  values: ApplicationFormValues,
  lookups: CreateApplicationLookups
): Promise<CreateApplicationParams> => {
  const interiorColor = requireValue(values.interiorColor, 'interiorColor')

  return {
    category: vehicleCategoryParams[category],
    isForSale: true,

    manufacturerId: requireValue(values.manufacturerId, 'manufacturerId'),
    modelId: requireValue(values.modelId, 'modelId'),
    year: requireValue(values.year, 'year'),
    trimLevel: toNullableText(values.trim),
    fuelType: requireValue(lookups.fuelType, 'gasolineTypeId'),
    bodyType: requireValue(lookups.bodyType, 'carCategoryId'),
    cylinderCount: requireValue(values.cylinders, 'cylinders'),
    engineDisplacement: requireValue(values.engineVolume, 'engineVolume'),
    hasTurbo: values.isTurbo,

    mileage: requireValue(values.mileage, 'mileage'),
    isKm: requireValue(values.mileageUnit, 'mileageUnit') === MileageUnit.Kilometer,
    isLeftSteeringWheel: requireValue(values.steeringSide, 'steeringSide') === SteeringSide.Left,
    transmissionType: transmissionParams[requireValue(values.transmission, 'transmission')],
    driveTrain: driveTrainParams[requireValue(values.driveType, 'driveType')],
    doorsCount: doorsCountParams[requireValue(values.doorCount, 'doorCount')],
    hasThirdRowSeats: values.hasThirdRowSeats,
    hasCatalyticConverter: values.hasCatalyst,
    hasAirbags: requireValue(values.airbags, 'airbags'),
    exteriorColor: exteriorColorParams[requireValue(values.exteriorColor, 'exteriorColor')],
    interiorColor: requireValue(interiorColorParams[interiorColor], 'interiorColor'),
    interiorMaterial: requireValue(values.interiorMaterial, 'interiorMaterial'),
    ...toFeatureParams(values.features),

    description: toNullableText(values.comment),

    locationId: requireValue(values.locationId, 'locationId'),
    isCustomsCleared: values.isCustomsCleared,

    images: await Promise.all(values.photos.map(toBase64Image)),
    youtubeVideoUrl: toNullableText(values.videoUrl),

    price: values.price ? Number(values.price) : 0,
    currencyId: currencyIds[values.currency],
    isPriceNegotiable: values.isPriceNegotiable,

    mobilePhone: requireValue(values.contactPhone, 'contactPhone')
  }
}
