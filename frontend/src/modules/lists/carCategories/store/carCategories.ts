import { type Dispatch, useReducer } from 'react'
import type { CarCategoryResponse } from 'src/api/lists/carCategories/types.ts'

export interface CarCategoriesStore {
  readonly items: Array<CarCategoryResponse>
  readonly isLoading: boolean
}

export type SET_ITEMS = 'SET_ITEMS'
export type SET_LOADING = 'SET_LOADING'

export type CarCategoriesActions =
  | { type: SET_ITEMS, readonly payload: Array<CarCategoryResponse> }
  | { type: SET_LOADING, readonly payload: boolean }

const initialCarCategoriesStore: CarCategoriesStore = {
  items: [],
  isLoading: true
}

export const useCarCategoriesReducer = (): [CarCategoriesStore, Dispatch<CarCategoriesActions>] => {
  return useReducer(carCategoriesReducer, initialCarCategoriesStore)
}

export const carCategoriesReducer = (
  state: CarCategoriesStore,
  action: CarCategoriesActions
): CarCategoriesStore => {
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
