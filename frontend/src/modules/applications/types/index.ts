import type { TFunction } from 'i18next'
import type { SegmentedSwitchOption } from 'src/core/types/switch.ts'
import type { ComponentProps, ComponentType, KeyboardEvent, PointerEvent, ReactNode, RefObject } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { Manufacturers } from 'src/modules/lists/manufacturers/types'
import type { Models } from 'src/modules/lists/models/types'
import type { GasolineTypes } from 'src/modules/lists/gasolineTypes/types'
import type { CarCategories } from 'src/modules/lists/carCategories/types'
import type { Locations } from 'src/modules/lists/locations/types'
import type { ApplicationFormErrors, ApplicationFormValues } from 'src/modules/applications/store/createOrEditApplication.ts'
import type { Group, Vector3 } from 'three'
import type { ContextSafe, ThreeStage } from 'src/core/types/three.ts'

export enum ApplicationCategory {
  Car = 'Car',
  SpecialEquipment = 'SpecialEquipment',
  Motorcycle = 'Motorcycle'
}

export enum ApplicationStep {
  Characteristics = 'Characteristics',
  Location = 'Location',
  Media = 'Media',
  Price = 'Price',
  Contact = 'Contact'
}

export enum ApplicationSpec {
  Year = 'Year',
  GasolineType = 'GasolineType',
  CarCategory = 'CarCategory',
  Engine = 'Engine',
  Mileage = 'Mileage',
  Transmission = 'Transmission',
  SteeringWheel = 'SteeringWheel',
  Color = 'Color'
}

export enum MileageUnit {
  Kilometer = 'Kilometer',
  Mile = 'Mile'
}

export enum Currency {
  Gel = 'Gel',
  Usd = 'Usd'
}

export enum SteeringSide {
  Left = 'Left',
  Right = 'Right'
}

export enum TransmissionType {
  Manual = 'Manual',
  Automatic = 'Automatic',
  Tiptronic = 'Tiptronic',
  Variator = 'Variator'
}

export enum DriveType {
  Front = 'Front',
  Rear = 'Rear',
  AllWheel = 'AllWheel'
}

export enum DoorCount {
  TwoThree = 'TwoThree',
  FourFive = 'FourFive',
  MoreThanFive = 'MoreThanFive'
}

export enum VehicleColor {
  White = 'White',
  Black = 'Black',
  Silver = 'Silver',
  Gray = 'Gray',
  Red = 'Red',
  Blue = 'Blue',
  Yellow = 'Yellow',
  Green = 'Green',
  Orange = 'Orange',
  Gold = 'Gold',
  Purple = 'Purple',
  Pink = 'Pink',
  Beige = 'Beige',
  Burgundy = 'Burgundy',
  SkyBlue = 'SkyBlue',
  Brown = 'Brown'
}

export enum InteriorMaterial {
  Fabric = 'Fabric',
  Leather = 'Leather',
  ArtificialLeather = 'ArtificialLeather',
  Combined = 'Combined',
  Alcantara = 'Alcantara'
}

export enum VehicleFeature {
  PowerSteering = 'PowerSteering',
  OnboardComputer = 'OnboardComputer',
  AirConditioning = 'AirConditioning',
  ParkingControl = 'ParkingControl',
  RearViewCamera = 'RearViewCamera',
  ElectricWindows = 'ElectricWindows',
  ClimateControl = 'ClimateControl',
  CruiseControl = 'CruiseControl',
  StartStop = 'StartStop',
  Sunroof = 'Sunroof',
  HeatedSeats = 'HeatedSeats',
  SeatMemory = 'SeatMemory',
  Abs = 'Abs',
  TractionControl = 'TractionControl',
  CentralLocking = 'CentralLocking',
  Alarm = 'Alarm',
  FogLights = 'FogLights',
  Navigation = 'Navigation',
  Aux = 'Aux',
  Bluetooth = 'Bluetooth',
  MultifunctionSteeringWheel = 'MultifunctionSteeringWheel',
  Rims = 'Rims',
  SpareTire = 'SpareTire',
  DisabilityAdapted = 'DisabilityAdapted'
}

export type SpecIcon = LucideIcon | ComponentType<ComponentProps<'svg'>>

export interface EnteredPrice {
  readonly price: number | null
  readonly currency: Currency
}

export interface ContactPrefill {
  readonly contactName: string | null
  readonly contactPhone: string | null
}

export interface RequiredField {
  readonly step: ApplicationStep
  readonly field: keyof ApplicationFormValues
}

export type ApplicationValueChange = <K extends keyof ApplicationFormValues>(field: K, value: ApplicationFormValues[K]) => void

export interface CategoryOption {
  readonly value: ApplicationCategory
  readonly label: string
  readonly icon: LucideIcon
}

export interface StepOption {
  readonly value: ApplicationStep
  readonly title: string
  readonly description: string
  readonly icon: LucideIcon
}

export interface SpecOption {
  readonly value: ApplicationSpec
  readonly label: string
  readonly icon: SpecIcon
}

export interface StepProgress {
  readonly filled: number
  readonly total: number
}

export interface ApplicationPreview {
  readonly imageUrl: string | null
  readonly title: string | null
  readonly price: string | null
  readonly specs: Partial<Record<ApplicationSpec, string>>
  readonly swatches: Partial<Record<ApplicationSpec, string>>
}

export interface UpholsteryFinish {
  readonly roughness: number
  readonly sheen: number
  readonly clearcoat: number
}

export interface CabinProfile {
  readonly outline: ReadonlyArray<readonly [number, number]>
  readonly roof: { readonly from: number, readonly to: number, readonly height: number }
  readonly doorSeams: ReadonlyArray<number>
  readonly rearSeatX: number
  readonly thirdRowX: number
}

export interface ShowroomConfig {
  readonly paint: string
  readonly isMetallic: boolean
  readonly upholstery: string
  readonly interiorMaterial: InteriorMaterial | null
  readonly steeringSide: SteeringSide | null
  readonly doorCount: DoorCount | null
  readonly driveType: DriveType | null
  readonly hasThirdRowSeats: boolean
}

export interface ShowroomController {
  readonly apply: (config: ShowroomConfig, immediate: boolean) => void
  readonly onFrame: (delta: number) => void
  readonly dispose: () => void
}

export interface CreateOrEditApplication {
  readonly category: ApplicationCategory
  readonly activeStep: ApplicationStep
  readonly expandedSteps: ReadonlyArray<ApplicationStep>
  readonly preview: ApplicationPreview
  readonly showroom: ShowroomConfig
  readonly values: ApplicationFormValues
  readonly errors: ApplicationFormErrors
  readonly stepProgress: Record<ApplicationStep, StepProgress>
  readonly isPublishing: boolean
  readonly isEdit: boolean
  readonly isLoading: boolean
  readonly manufacturers: Manufacturers
  readonly models: Models
  readonly gasolineTypes: GasolineTypes
  readonly carCategories: CarCategories
  readonly locations: Locations
  readonly changeCategory: (category: ApplicationCategory) => void
  readonly selectStep: (step: ApplicationStep) => void
  readonly toggleStep: (step: ApplicationStep) => void
  readonly handleValueChange: ApplicationValueChange
  readonly publish: () => Promise<void>
}

export interface CharacteristicsFieldsProps {
  readonly values: ApplicationFormValues
  readonly errors: ApplicationFormErrors
  readonly manufacturers: Manufacturers
  readonly models: Models
  readonly gasolineTypes: GasolineTypes
  readonly carCategories: CarCategories
  readonly disabled: boolean
  readonly onValueChange: ApplicationValueChange
}

export interface LocationFieldsProps {
  readonly values: ApplicationFormValues
  readonly errors: ApplicationFormErrors
  readonly locations: Locations
  readonly disabled: boolean
  readonly onValueChange: ApplicationValueChange
}

export interface MediaFieldsProps {
  readonly values: ApplicationFormValues
  readonly errors: ApplicationFormErrors
  readonly disabled: boolean
  readonly onValueChange: ApplicationValueChange
}

export interface PriceFieldsProps {
  readonly values: ApplicationFormValues
  readonly errors: ApplicationFormErrors
  readonly disabled: boolean
  readonly onValueChange: ApplicationValueChange
}

export interface ContactFieldsProps {
  readonly values: ApplicationFormValues
  readonly errors: ApplicationFormErrors
  readonly disabled: boolean
  readonly onValueChange: ApplicationValueChange
}

export interface ApplicationStepperProps {
  readonly activeStep: ApplicationStep
  readonly stepProgress: Record<ApplicationStep, StepProgress>
  readonly onSelect: (step: ApplicationStep) => void
  readonly isVertical: boolean
}

export interface DockTransition {
  readonly rects: Array<DOMRect>
  readonly height: number
  readonly isDocking: boolean
}

export interface DockPoint {
  readonly x: number
  readonly y: number
}

export interface ApplicationPreviewCardProps {
  readonly category: ApplicationCategory
  readonly preview: ApplicationPreview
  readonly showroom: ShowroomConfig
  readonly isVertical: boolean
}

export type ShowroomFactory = (stage: ThreeStage, contextSafe: ContextSafe, reducedMotion: boolean) => ShowroomController

export interface TurntableOptions {
  readonly cameraPosition: Vector3
  readonly cameraTarget: Vector3
  readonly radius: number
}

export interface TurntableStage {
  readonly model: Group
  readonly dispose: () => void
}

export interface VehicleShowroomProps {
  readonly category: ApplicationCategory
  readonly config: ShowroomConfig
}

export interface MaterialSwatchProps {
  readonly material: InteriorMaterial
  readonly tint: string
  readonly checked: boolean
}

export interface CategoryTabsProps {
  readonly value: ApplicationCategory
  readonly disabled: boolean
  readonly options?: ReadonlyArray<CategoryOption>
  readonly onChange: (category: ApplicationCategory) => void
}

export interface CategoryTabs {
  readonly containerRef: RefObject<HTMLDivElement | null>
  readonly thumbRef: RefObject<HTMLSpanElement | null>
}

export interface ExpandableSectionProps {
  readonly index: number
  readonly step: StepOption
  readonly progress: StepProgress
  readonly isExpanded: boolean
  readonly isActive: boolean
  readonly onToggle: (step: ApplicationStep) => void
  readonly children?: ReactNode
}

export enum ApplicationStatus {
  Active = 'Active',
  Expired = 'Expired',
  Disabled = 'Disabled',
  Blocked = 'Blocked'
}

export enum ApplicationStatusAction {
  Disable = 'Disable',
  Delete = 'Delete'
}

export interface StatusChange {
  readonly id: string
  readonly action: ApplicationStatusAction
}

export interface ApplicationCardSpec {
  readonly key: string
  readonly icon: SpecIcon
  readonly label: string
  readonly value: string
  readonly swatch?: string
}

export interface ApplicationCardItem {
  readonly id: string
  readonly status: ApplicationStatus
  readonly category: ApplicationCategory
  readonly title: string
  readonly imageUrls: Array<string>
  readonly year: number
  readonly dealType: string
  readonly specs: Array<ApplicationCardSpec>
  readonly prices: Record<Currency, string | null>
  readonly originalCurrency: Currency
  readonly isPriceNegotiable: boolean
  readonly lifetime: ApplicationLifetime | null
}

export interface ApplicationLifetime {
  readonly daysLeft: number
  readonly ratio: number
}

export interface ApplicationLifetimeRingProps {
  readonly lifetime: ApplicationLifetime
  readonly withTooltip?: boolean
}

export interface ApplicationLifetimeInfoProps {
  readonly lifetime: ApplicationLifetime
  readonly expiresAt: string
}

export interface ApplicationCardProps extends ComponentProps<'article'> {
  readonly application: ApplicationCardItem
  readonly currency: Currency
  readonly onCurrencyChange: (id: string, currency: Currency) => void
  readonly onStatusAction: (id: string, action: ApplicationStatusAction) => void
}

export interface ApplicationCardHandle {
  readonly t: TFunction
  readonly id: string
  readonly status: ApplicationStatus
  readonly title: string
  readonly imageUrls: Array<string>
  readonly year: number
  readonly dealType: string
  readonly specs: Array<ApplicationCardSpec>
  readonly isPriceNegotiable: boolean
  readonly PlaceholderIcon: LucideIcon
  readonly price: string | null
  readonly isConvertible: boolean
  readonly hasPrice: boolean
  readonly currencySwitchOptions: Array<SegmentedSwitchOption<Currency>>
  readonly canDisable: boolean
  readonly lifetime: ApplicationLifetime | null
  readonly openView: () => void
  readonly openEdit: () => void
}

export interface ApplicationImageGalleryProps {
  readonly images: Array<string>
  readonly alt: string
  readonly className?: string
}

export interface ApplicationImageGallery {
  readonly t: TFunction
  readonly containerRef: RefObject<HTMLDivElement | null>
  readonly activeIndex: number
  readonly dragOffset: number
  readonly isDragging: boolean
  readonly isViewerOpen: boolean
  readonly hasMultiple: boolean
  readonly isFirst: boolean
  readonly isLast: boolean
  readonly goTo: (index: number) => void
  readonly goPrevious: () => void
  readonly goNext: () => void
  readonly openViewer: () => void
  readonly closeViewer: () => void
  readonly handlePointerDown: (event: PointerEvent<HTMLDivElement>) => void
  readonly handlePointerMove: (event: PointerEvent<HTMLDivElement>) => void
  readonly handlePointerUp: (event: PointerEvent<HTMLDivElement>) => void
  readonly handleKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void
}

export interface ApplicationStatusBadgeProps {
  readonly status: ApplicationStatus
}

export interface StatusDotProps {
  readonly status: ApplicationStatus
  readonly isPulsing?: boolean
}

export interface StatusTabsHandle {
  readonly containerRef: RefObject<HTMLDivElement | null>
  readonly streamRef: RefObject<SVGPathElement | null>
}

export interface StatusTabOption {
  readonly value: ApplicationStatus
  readonly label: string
  readonly count: number
}

export interface StatusTabsProps {
  readonly value: ApplicationStatus
  readonly options: Array<StatusTabOption>
  readonly onChange: (status: ApplicationStatus) => void
}

export interface MyApplications {
  readonly applications: Array<ApplicationCardItem>
  readonly isLoading: boolean
  readonly statusTabs: Array<StatusTabOption>
  readonly activeStatus: ApplicationStatus
  readonly setActiveStatus: (status: ApplicationStatus) => void
  readonly getCurrency: (application: ApplicationCardItem) => Currency
  readonly setCurrency: (id: string, currency: Currency) => void
  readonly statusChange: StatusChange | null
  readonly isStatusAlertOpen: boolean
  readonly isChangingStatus: boolean
  readonly openStatusAlert: (id: string, action: ApplicationStatusAction) => void
  readonly closeStatusAlert: () => void
  readonly clearStatusChange: () => void
  readonly confirmStatusChange: () => Promise<void>
  readonly applicationsCount: number
  readonly isCountLoading: boolean
}

export interface ApplicationLimitIndicatorProps {
  readonly count: number
  readonly loading: boolean
}

export interface ApplicationLimitAlertProps {
  readonly isOpen: boolean
  readonly onClose: () => void
}

export interface ApplicationCreateLauncher {
  readonly isChecking: boolean
  readonly isLimitAlertOpen: boolean
  readonly openCreate: () => Promise<void>
  readonly closeLimitAlert: () => void
}

export interface StatusActionAlertProps {
  readonly statusChange: StatusChange | null
  readonly isOpen: boolean
  readonly loading: boolean
  readonly onConfirm: () => void
  readonly onClose: () => void
  readonly onAfterClose: () => void
}

export interface ApplicationViewSpec extends ApplicationCardSpec {
  readonly toneClassName: string
}

export interface ApplicationViewSpecGroup {
  readonly key: string
  readonly title: string
  readonly icon: SpecIcon
  readonly specs: Array<ApplicationCardSpec>
}

export interface ApplicationViewFeature {
  readonly key: VehicleFeature
  readonly label: string
  readonly icon: SpecIcon
}

export interface ApplicationViewItem {
  readonly id: string
  readonly status: ApplicationStatus
  readonly isOwner: boolean
  readonly category: ApplicationCategory
  readonly title: string
  readonly year: number
  readonly trimLevel: string | null
  readonly dealType: string
  readonly imageUrls: Array<string>
  readonly highlights: Array<ApplicationViewSpec>
  readonly specGroups: Array<ApplicationViewSpecGroup>
  readonly features: Array<ApplicationViewFeature>
  readonly description: string | null
  readonly location: string
  readonly isCustomsCleared: boolean | null
  readonly youtubeVideoId: string | null
  readonly prices: Record<Currency, string | null>
  readonly originalCurrency: Currency
  readonly isPriceNegotiable: boolean
  readonly contactName: string
  readonly phone: string
  readonly maskedPhone: string
  readonly phoneHref: string
  readonly publishedAt: string
  readonly expiresAt: string
  readonly lifetime: ApplicationLifetime | null
}

export interface ApplicationView {
  readonly t: TFunction
  readonly item: ApplicationViewItem | null
  readonly isLoading: boolean
  readonly isNotFound: boolean
  readonly PlaceholderIcon: LucideIcon
  readonly currency: Currency
  readonly price: string | null
  readonly hasPrice: boolean
  readonly isConvertible: boolean
  readonly currencySwitchOptions: Array<SegmentedSwitchOption<Currency>>
  readonly isPhoneVisible: boolean
  readonly setCurrency: (currency: Currency) => void
  readonly showPhone: () => void
  readonly copyId: () => Promise<void>
  readonly goBack: () => void
  readonly openMyApplications: () => void
  readonly openEdit: () => void
}

export interface ApplicationViewGalleryProps {
  readonly applicationId: string
  readonly images: Array<string>
  readonly alt: string
  readonly dealType: string
  readonly PlaceholderIcon: LucideIcon
}

export interface ApplicationViewGallery extends ApplicationImageGallery {
  readonly thumbnailsRef: RefObject<HTMLDivElement | null>
}

export interface ApplicationViewTileProps extends ComponentProps<'section'> {
  readonly icon?: SpecIcon
  readonly title?: string
  readonly aside?: ReactNode
}

export interface ApplicationViewDetailTiles {
  readonly features: string
  readonly description: string
  readonly video: string
}
