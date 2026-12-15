import { type Dispatch, useReducer } from 'react'
import type { GUID } from 'src/api/types/apiGlobalTypes.ts'
import type { ApplicationListItem, ApplicationStatus as ApplicationStatusParam, ApplicationStatusCounts } from 'src/api/applications/types.ts'
import { emptyStatusCounts } from 'src/api/applications/parsers.ts'
import type { Currency, StatusChange } from 'src/modules/applications/types'

export interface MyApplicationsStore {
  readonly items: Array<ApplicationListItem>
  readonly statusCounts: ApplicationStatusCounts
  readonly isStatusCountsLoading: boolean
  readonly isLoading: boolean
  readonly currencies: Partial<Record<GUID, Currency>>
  readonly statusChange: StatusChange | null
  readonly isStatusAlertOpen: boolean
  readonly isChangingStatus: boolean
}

export type SET_ITEMS = 'SET_ITEMS'
export type SET_STATUS_COUNTS = 'SET_STATUS_COUNTS'
export type SET_STATUS_COUNTS_LOADING = 'SET_STATUS_COUNTS_LOADING'
export type SET_LOADING = 'SET_LOADING'
export type SET_CURRENCY = 'SET_CURRENCY'
export type SET_ITEM_STATUS = 'SET_ITEM_STATUS'
export type REMOVE_ITEM = 'REMOVE_ITEM'
export type OPEN_STATUS_ALERT = 'OPEN_STATUS_ALERT'
export type CLOSE_STATUS_ALERT = 'CLOSE_STATUS_ALERT'
export type CLEAR_STATUS_CHANGE = 'CLEAR_STATUS_CHANGE'
export type SET_CHANGING_STATUS = 'SET_CHANGING_STATUS'

export type MyApplicationsActions =
  | { type: SET_ITEMS, readonly payload: Array<ApplicationListItem> }
  | { type: SET_STATUS_COUNTS, readonly payload: ApplicationStatusCounts }
  | { type: SET_STATUS_COUNTS_LOADING, readonly payload: boolean }
  | { type: SET_LOADING, readonly payload: boolean }
  | { type: SET_CURRENCY, readonly payload: { readonly id: GUID, readonly currency: Currency } }
  | { type: SET_ITEM_STATUS, readonly payload: { readonly id: GUID, readonly status: ApplicationStatusParam } }
  | { type: REMOVE_ITEM, readonly payload: GUID }
  | { type: OPEN_STATUS_ALERT, readonly payload: StatusChange }
  | { type: CLOSE_STATUS_ALERT }
  | { type: CLEAR_STATUS_CHANGE }
  | { type: SET_CHANGING_STATUS, readonly payload: boolean }

const initialMyApplicationsStore: MyApplicationsStore = {
  items: [],
  statusCounts: emptyStatusCounts,
  isStatusCountsLoading: true,
  isLoading: true,
  currencies: {},
  statusChange: null,
  isStatusAlertOpen: false,
  isChangingStatus: false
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
  case 'SET_STATUS_COUNTS':
    return {
      ...state,
      statusCounts: action.payload,
      isStatusCountsLoading: false
    }
  case 'SET_STATUS_COUNTS_LOADING':
    return {
      ...state,
      isStatusCountsLoading: action.payload
    }
  case 'SET_LOADING':
    return {
      ...state,
      isLoading: action.payload
    }
  case 'SET_CURRENCY':
    return {
      ...state,
      currencies: { ...state.currencies, [action.payload.id]: action.payload.currency }
    }
  case 'SET_ITEM_STATUS': {
    const item = state.items.find(({ id }) => id === action.payload.id)
    if (!item || item.status === action.payload.status) return state

    return {
      ...state,
      items: state.items.filter(({ id }) => id !== action.payload.id),
      statusCounts: {
        ...state.statusCounts,
        [item.status]: Math.max(state.statusCounts[item.status] - 1, 0),
        [action.payload.status]: state.statusCounts[action.payload.status] + 1
      }
    }
  }
  case 'REMOVE_ITEM': {
    const item = state.items.find(({ id }) => id === action.payload)
    if (!item) return state

    return {
      ...state,
      items: state.items.filter(({ id }) => id !== action.payload),
      statusCounts: {
        ...state.statusCounts,
        [item.status]: Math.max(state.statusCounts[item.status] - 1, 0)
      }
    }
  }
  case 'OPEN_STATUS_ALERT':
    return {
      ...state,
      statusChange: action.payload,
      isStatusAlertOpen: true
    }
  case 'CLOSE_STATUS_ALERT':
    return {
      ...state,
      isStatusAlertOpen: false
    }
  case 'CLEAR_STATUS_CHANGE':
    return {
      ...state,
      statusChange: null
    }
  case 'SET_CHANGING_STATUS':
    return {
      ...state,
      isChangingStatus: action.payload
    }
  default:
    return state
  }
}
