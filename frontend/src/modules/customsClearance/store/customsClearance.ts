import { type Dispatch, useReducer } from 'react'
import { Currency } from 'src/modules/applications/types'
import { getInitialCalculatorValues } from 'src/modules/customsClearance/helpers'
import type { CustomsCalculatorValues } from 'src/modules/customsClearance/types'

export interface CustomsClearanceStore {
  readonly values: CustomsCalculatorValues
  readonly currency: Currency
}

export type SET_VALUE = 'SET_VALUE'
export type SET_CURRENCY = 'SET_CURRENCY'

export type CustomsClearanceActions =
  | { type: SET_VALUE, readonly payload: Partial<CustomsCalculatorValues> }
  | { type: SET_CURRENCY, readonly payload: Currency }

const createInitialCustomsClearanceStore = (): CustomsClearanceStore => ({
  values: getInitialCalculatorValues(),
  currency: Currency.Gel
})

export const useCustomsClearanceReducer = (): [CustomsClearanceStore, Dispatch<CustomsClearanceActions>] => {
  return useReducer(customsClearanceReducer, undefined, createInitialCustomsClearanceStore)
}

export const customsClearanceReducer = (
  state: CustomsClearanceStore,
  action: CustomsClearanceActions
): CustomsClearanceStore => {
  switch (action.type) {
  case 'SET_VALUE':
    return {
      ...state,
      values: { ...state.values, ...action.payload }
    }
  case 'SET_CURRENCY':
    return {
      ...state,
      currency: action.payload
    }
  default:
    return state
  }
}
