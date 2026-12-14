import { type Dispatch, useReducer } from 'react'
import type { GUID } from 'src/api/types/apiGlobalTypes.ts'
import type { ApplicationListItem } from 'src/api/applications/types.ts'
import { ApplicationStatus, type Currency } from 'src/modules/applications/types'

export interface MyApplicationsStore {
  readonly items: Array<ApplicationListItem>
  readonly isLoading: boolean
  readonly activeStatus: ApplicationStatus
  readonly currencies: Partial<Record<GUID, Currency>>
}

export type SET_ITEMS = 'SET_ITEMS'
export type SET_LOADING = 'SET_LOADING'
export type SET_ACTIVE_STATUS = 'SET_ACTIVE_STATUS'
export type SET_CURRENCY = 'SET_CURRENCY'

export type MyApplicationsActions =
  | { type: SET_ITEMS, readonly payload: Array<ApplicationListItem> }
  | { type: SET_LOADING, readonly payload: boolean }
  | { type: SET_ACTIVE_STATUS, readonly payload: ApplicationStatus }
  | { type: SET_CURRENCY, readonly payload: { readonly id: GUID, readonly currency: Currency } }

const initialMyApplicationsStore: MyApplicationsStore = {
  items: [],
  isLoading: true,
  activeStatus: ApplicationStatus.Active,
  currencies: {}
}

export const useMyApplicationsReducer = (): [MyApplicationsStore, Dispatch<MyApplicationsActions>] => {
  return useReducer(myApplicationsReducer, initialMyApplicationsStore)
}

export const myApplicationsReducer = (
  state: MyApplicationsStore,
  action: MyApplicationsActions
): MyApplicationsStore => {
  switch (action.type) {
  case 'SET_ITEMS':
    return {
      ...state,
      items: action.payload
    }
  case 'SET_LOADING':
    return {
      ...state,
      isLoading: action.payload
    }
  case 'SET_ACTIVE_STATUS':
    return {
      ...state,
      activeStatus: action.payload
    }
  case 'SET_CURRENCY':
    return {
      ...state,
      currencies: { ...state.currencies, [action.payload.id]: action.payload.currency }
    }
  default:
    return state
  }
}
