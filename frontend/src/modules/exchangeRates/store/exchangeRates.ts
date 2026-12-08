import { type Dispatch, useReducer } from 'react'
import type { ExchangeRateResponse } from 'src/api/exchangeRates/types.ts'

export interface ExchangeRatesStore {
  readonly items: Array<ExchangeRateResponse>
  readonly isLoading: boolean
}

export type SET_ITEMS = 'SET_ITEMS'
export type SET_LOADING = 'SET_LOADING'

export type ExchangeRatesActions =
  | { type: SET_ITEMS, readonly payload: Array<ExchangeRateResponse> }
  | { type: SET_LOADING, readonly payload: boolean }

const initialExchangeRatesStore: ExchangeRatesStore = {
  items: [],
  isLoading: true
}

export const useExchangeRatesReducer = (): [ExchangeRatesStore, Dispatch<ExchangeRatesActions>] => {
  return useReducer(exchangeRatesReducer, initialExchangeRatesStore)
}

export const exchangeRatesReducer = (
  state: ExchangeRatesStore,
  action: ExchangeRatesActions
): ExchangeRatesStore => {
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
