import { type Dispatch, useReducer } from 'react'
import type { CustomsTariff } from 'src/modules/customsClearance/types'

export interface CustomsTariffStore {
  readonly tariff: CustomsTariff | null
  readonly isLoading: boolean
}

export type SET_TARIFF = 'SET_TARIFF'
export type SET_LOADING = 'SET_LOADING'

export type CustomsTariffActions =
  | { type: SET_TARIFF, readonly payload: CustomsTariff | null }
  | { type: SET_LOADING, readonly payload: boolean }

const initialCustomsTariffStore: CustomsTariffStore = {
  tariff: null,
  isLoading: true
}

export const useCustomsTariffReducer = (): [CustomsTariffStore, Dispatch<CustomsTariffActions>] => {
  return useReducer(customsTariffReducer, initialCustomsTariffStore)
}

export const customsTariffReducer = (
  state: CustomsTariffStore,
  action: CustomsTariffActions
): CustomsTariffStore => {
  switch (action.type) {
  case 'SET_TARIFF':
    return {
      ...state,
      tariff: action.payload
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
