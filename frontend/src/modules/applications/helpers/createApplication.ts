import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import type {
  ApplicationDetails,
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
  type InteriorMaterial,
  VehicleColor,
  VehicleFeature
} from 'src/modules/applications/types'

export interface CreateApplicationLookups {
  readonly fuelType: string | null
  readonly bodyType: string | null
}

export interface ApplicationFormLookups {
  readonly gasolineTypeId: ID | null
  readonly carCategoryId: ID | null
  readonly currency: Currency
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
export const toImageParam = ({ file, previewUrl }: DroppedFile): Promise<string> =>
  !file ? Promise.resolve(previewUrl) : new Promise((resolve, reject) => {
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

    images: await Promise.all(values.photos.map(toImageParam)),
    youtubeVideoUrl: toNullableText(values.videoUrl),

    price: values.price ? Number(values.price) : 0,
    currencyId: currencyIds[values.currency],
    isPriceNegotiable: values.isPriceNegotiable,

    mobilePhone: requireValue(values.contactPhone, 'contactPhone')
  }
}

const findKey = <K extends string, V>(record: Partial<Record<K, V>>, value: V): K | null =>
  (Object.keys(record) as Array<K>).find((key) => record[key] === value) ?? null

const toDoorCount = (doorsCount: number): DoorCount =>
  doorsCount <= 3 ? DoorCount.TwoThree : doorsCount <= 5 ? DoorCount.FourFive : DoorCount.MoreThanFive

const toFeatures = (application: ApplicationDetails): Array<VehicleFeature> =>
  Object.values(VehicleFeature).filter((feature) => application[featureParams[feature]] === true)

export const toApplicationCategory = (category: VehicleCategory): ApplicationCategory =>
  findKey(vehicleCategoryParams, category) ?? ApplicationCategory.Car

export const toApplicationFormValues = (application: ApplicationDetails, lookups: ApplicationFormLookups): ApplicationFormValues => ({
  manufacturerId: application.manufacturerId || null,
  modelId: application.modelId || null,
  year: application.year || null,
  gasolineTypeId: lookups.gasolineTypeId,
  carCategoryId: lookups.carCategoryId,
  cylinders: application.cylinderCount || null,
  engineVolume: application.engineDisplacement,
  isTurbo: application.hasTurbo === true,
  mileage: application.mileage,
  mileageUnit: application.isKm ? MileageUnit.Kilometer : MileageUnit.Mile,
  steeringSide: application.isLeftSteeringWheel ? SteeringSide.Left : SteeringSide.Right,
  transmission: findKey(transmissionParams, application.transmissionType),
  driveType: findKey(driveTrainParams, application.driveTrain),
  doorCount: toDoorCount(application.doorsCount),
  hasThirdRowSeats: application.hasThirdRowSeats,
  hasCatalyst: application.hasCatalyticConverter,
  airbags: application.hasAirbags,
  exteriorColor: findKey(exteriorColorParams, application.exteriorColor),
  interiorMaterial: application.interiorMaterial as InteriorMaterial,
  interiorColor: findKey(interiorColorParams, application.interiorColor),
  features: toFeatures(application),
  comment: application.description ?? '',
  trim: application.trimLevel ?? '',
  locationId: application.locationId || null,
  isCustomsCleared: application.isCustomsCleared === true,
  photos: application.imageUrls.map((url) => ({ id: url, file: null, previewUrl: url })),
  videoUrl: application.youtubeVideoUrl ?? '',
  price: application.price ? String(application.price) : null,
  currency: lookups.currency,
  isPriceNegotiable: application.isPriceNegotiable === true,
  contactName: application.contactName || null,
  contactPhone: application.mobilePhone || null
})
