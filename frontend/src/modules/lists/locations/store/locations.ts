import { type Dispatch, useReducer } from 'react'
import type { LocationResponse } from 'src/api/lists/locations/types.ts'

export interface LocationsStore {
  readonly items: Array<LocationResponse>
  readonly isLoading: boolean
}

export type SET_ITEMS = 'SET_ITEMS'
export type SET_LOADING = 'SET_LOADING'

export type LocationsActions =
  | { type: SET_ITEMS, readonly payload: Array<LocationResponse> }
  | { type: SET_LOADING, readonly payload: boolean }

const initialLocationsStore: LocationsStore = {
  items: [],
  isLoading: true
}

export const useLocationsReducer = (): [LocationsStore, Dispatch<LocationsActions>] => {
  return useReducer(locationsReducer, initialLocationsStore)
}

export const locationsReducer = (
  state: LocationsStore,
  action: LocationsActions
): LocationsStore => {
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
  default:
    return state
  }
}
