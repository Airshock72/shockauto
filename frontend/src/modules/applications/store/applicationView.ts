import { type Dispatch, useReducer } from 'react'
import type { ApplicationDetails } from 'src/api/applications/types.ts'
import type { Currency } from 'src/modules/applications/types'

export interface ApplicationViewStore {
  readonly item: ApplicationDetails | null
  readonly isLoading: boolean
  readonly isNotFound: boolean
  readonly currency: Currency | null
  readonly isPhoneVisible: boolean
}

export type START_LOADING = 'START_LOADING'
export type SET_ITEM = 'SET_ITEM'
export type SET_NOT_FOUND = 'SET_NOT_FOUND'
export type SET_CURRENCY = 'SET_CURRENCY'
export type SHOW_PHONE = 'SHOW_PHONE'

export type ApplicationViewActions =
  | { type: START_LOADING }
  | { type: SET_ITEM, readonly payload: ApplicationDetails }
  | { type: SET_NOT_FOUND }
  | { type: SET_CURRENCY, readonly payload: Currency }
  | { type: SHOW_PHONE }

const initialApplicationViewStore: ApplicationViewStore = {
  item: null,
  isLoading: true,
  isNotFound: false,
  currency: null,
  isPhoneVisible: false
}

export const useApplicationViewReducer = (): [ApplicationViewStore, Dispatch<ApplicationViewActions>] => {
  return useReducer(applicationViewReducer, initialApplicationViewStore)
}

export const applicationViewReducer = (
  state: ApplicationViewStore,
  action: ApplicationViewActions
): ApplicationViewStore => {
  switch (action.type) {
  case 'START_LOADING':
    return initialApplicationViewStore
  case 'SET_ITEM':
    return {
      ...state,
      item: action.payload,
      isLoading: false,
      isNotFound: false
    }
  case 'SET_NOT_FOUND':
    return {
      ...state,
      item: null,
      isLoading: false,
      isNotFound: true
    }
  case 'SET_CURRENCY':
    return {
      ...state,
      currency: action.payload
    }
  case 'SHOW_PHONE':
    return {
      ...state,
      isPhoneVisible: true
    }
  default:
    return state
  }
}
