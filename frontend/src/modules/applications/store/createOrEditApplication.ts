import { type Dispatch, useReducer } from 'react'
import type { ID } from 'src/api/types/apiGlobalTypes.ts'
import type { ApplicationDetails } from 'src/api/applications/types.ts'
import type { DroppedFile } from 'src/core/types/fileDropzone.ts'
import {
  ApplicationCategory,
  type ApplicationPreview,
  type ContactPrefill,
  ApplicationStep,
  Currency,
  type DoorCount,
  type DriveType,
  type InteriorMaterial,
  type MileageUnit,
  type SteeringSide,
  type TransmissionType,
  type VehicleColor,
  type VehicleFeature
} from 'src/modules/applications/types'

export interface ApplicationFormValues {
  readonly manufacturerId: ID | null
  readonly modelId: ID | null
  readonly year: number | null
  readonly gasolineTypeId: ID | null
  readonly carCategoryId: ID | null
  readonly cylinders: number | null
  readonly engineVolume: number | null
  readonly isTurbo: boolean
  readonly mileage: number | null
  readonly mileageUnit: MileageUnit | null
  readonly steeringSide: SteeringSide | null
  readonly transmission: TransmissionType | null
  readonly driveType: DriveType | null
  readonly doorCount: DoorCount | null
  readonly hasThirdRowSeats: boolean | null
  readonly hasCatalyst: boolean | null
  readonly airbags: number | null
  readonly exteriorColor: VehicleColor | null
  readonly interiorMaterial: InteriorMaterial | null
  readonly interiorColor: VehicleColor | null
  readonly features: ReadonlyArray<VehicleFeature>
  readonly comment: string
  readonly trim: string
  readonly locationId: ID | null
  readonly isCustomsCleared: boolean
  readonly photos: ReadonlyArray<DroppedFile>
  readonly videoUrl: string
  readonly price: string | null
  readonly currency: Currency
  readonly isPriceNegotiable: boolean
  readonly contactName: string | null
  readonly contactPhone: string | null
}

export type ApplicationFormErrors = Partial<Record<keyof ApplicationFormValues, string>>

export interface CreateOrEditApplicationStore {
  readonly category: ApplicationCategory
  readonly activeStep: ApplicationStep
  readonly expandedSteps: ReadonlyArray<ApplicationStep>
  readonly preview: ApplicationPreview
  readonly values: ApplicationFormValues
  readonly isSubmitted: boolean
  readonly isPublishing: boolean
  readonly application: ApplicationDetails | null
  readonly isLoading: boolean
}

export interface ApplicationPrefill {
  readonly category: ApplicationCategory
  readonly values: ApplicationFormValues
}

export type SET_CATEGORY = 'SET_CATEGORY'
export type SET_ACTIVE_STEP = 'SET_ACTIVE_STEP'
export type TOGGLE_STEP = 'TOGGLE_STEP'
export type SET_VALUES = 'SET_VALUES'
export type PREFILL_CONTACT = 'PREFILL_CONTACT'
export type SET_SUBMITTED = 'SET_SUBMITTED'
export type SET_PUBLISHING = 'SET_PUBLISHING'
export type SET_APPLICATION = 'SET_APPLICATION'
export type PREFILL_APPLICATION = 'PREFILL_APPLICATION'

export type CreateOrEditApplicationActions =
  | { type: SET_CATEGORY, readonly payload: ApplicationCategory }
  | { type: SET_ACTIVE_STEP, readonly payload: ApplicationStep }
  | { type: TOGGLE_STEP, readonly payload: ApplicationStep }
  | { type: SET_VALUES, readonly payload: ApplicationFormValues }
  | { type: PREFILL_CONTACT, readonly payload: ContactPrefill }
  | { type: SET_SUBMITTED, readonly payload: boolean }
  | { type: SET_PUBLISHING, readonly payload: boolean }
  | { type: SET_APPLICATION, readonly payload: ApplicationDetails }
  | { type: PREFILL_APPLICATION, readonly payload: ApplicationPrefill }

const initialCreateOrEditApplicationStore: CreateOrEditApplicationStore = {
  category: ApplicationCategory.Car,
  activeStep: ApplicationStep.Characteristics,
  expandedSteps: [ApplicationStep.Characteristics],
  preview: {
    imageUrl: null,
    title: null,
    price: null,
    specs: {},
    swatches: {}
  },
  values: {
    manufacturerId: null,
    modelId: null,
    year: null,
    gasolineTypeId: null,
    carCategoryId: null,
    cylinders: null,
    engineVolume: null,
    isTurbo: false,
    mileage: null,
    mileageUnit: null,
    steeringSide: null,
    transmission: null,
    driveType: null,
    doorCount: null,
    hasThirdRowSeats: null,
    hasCatalyst: null,
    airbags: null,
    exteriorColor: null,
    interiorMaterial: null,
    interiorColor: null,
    features: [],
    comment: '',
    trim: '',
    locationId: null,
    isCustomsCleared: false,
    photos: [],
    videoUrl: '',
    price: null,
    currency: Currency.Gel,
    isPriceNegotiable: false,
    contactName: null,
    contactPhone: null
  },
  isSubmitted: false,
  isPublishing: false,
  application: null,
  isLoading: false
}

export const useCreateOrEditApplicationReducer = (isEdit: boolean): [CreateOrEditApplicationStore, Dispatch<CreateOrEditApplicationActions>] => {
  return useReducer(createOrEditApplicationReducer, { ...initialCreateOrEditApplicationStore, isLoading: isEdit })
}

export const createOrEditApplicationReducer = (
  state: CreateOrEditApplicationStore,
  action: CreateOrEditApplicationActions
): CreateOrEditApplicationStore => {
  switch (action.type) {
  case 'SET_CATEGORY':
    return {
      ...state,
      category: action.payload
    }
  case 'SET_ACTIVE_STEP':
    return {
      ...state,
      activeStep: action.payload,
      expandedSteps: state.expandedSteps.includes(action.payload)
        ? state.expandedSteps
        : [...state.expandedSteps, action.payload]
    }
  case 'TOGGLE_STEP':
    return {
      ...state,
      activeStep: action.payload,
      expandedSteps: state.expandedSteps.includes(action.payload)
        ? state.expandedSteps.filter((step) => step !== action.payload)
        : [...state.expandedSteps, action.payload]
    }
  case 'SET_VALUES':
    return {
      ...state,
      values: action.payload
    }
  case 'PREFILL_CONTACT':
    return {
      ...state,
      values: {
        ...state.values,
        contactName: state.values.contactName ?? action.payload.contactName,
        contactPhone: state.values.contactPhone ?? action.payload.contactPhone
      }
    }
  case 'SET_SUBMITTED':
    return {
      ...state,
      isSubmitted: action.payload
    }
  case 'SET_PUBLISHING':
    return {
      ...state,
      isPublishing: action.payload
    }
  case 'SET_APPLICATION':
    return {
      ...state,
      application: action.payload
    }
  case 'PREFILL_APPLICATION':
    return {
      ...state,
      category: action.payload.category,
      values: action.payload.values,
      isLoading: false
    }
  default:
    return state
  }
}
