import { type Dispatch, useReducer } from 'react'
import type { GasolineTypeResponse } from 'src/api/lists/gasolineTypes/types.ts'

export interface GasolineTypesStore {
  readonly items: Array<GasolineTypeResponse>
  readonly isLoading: boolean
}

export type SET_ITEMS = 'SET_ITEMS'
export type SET_LOADING = 'SET_LOADING'

export type GasolineTypesActions =
  | { type: SET_ITEMS, readonly payload: Array<GasolineTypeResponse> }
  | { type: SET_LOADING, readonly payload: boolean }

const initialGasolineTypesStore: GasolineTypesStore = {
  items: [],
  isLoading: true
}

export const useGasolineTypesReducer = (): [GasolineTypesStore, Dispatch<GasolineTypesActions>] => {
  return useReducer(gasolineTypesReducer, initialGasolineTypesStore)
}

export const gasolineTypesReducer = (
  state: GasolineTypesStore,
  action: GasolineTypesActions
): GasolineTypesStore => {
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
