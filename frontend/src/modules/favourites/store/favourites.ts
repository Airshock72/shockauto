import { type Dispatch, useReducer } from 'react'
import type { GUID } from 'src/api/types/apiGlobalTypes.ts'
import type { FavouriteApplicationItem } from 'src/api/applications/types.ts'
import { Currency } from 'src/modules/applications/types'

export interface FavouritesStore {
  readonly items: Array<FavouriteApplicationItem>
  readonly isLoading: boolean
  readonly pendingIds: Array<GUID>
  readonly currency: Currency
}

export type SET_ITEMS = 'SET_ITEMS'
export type SET_LOADING = 'SET_LOADING'
export type REMOVE_ITEM = 'REMOVE_ITEM'
export type ADD_PENDING = 'ADD_PENDING'
export type REMOVE_PENDING = 'REMOVE_PENDING'
export type SET_CURRENCY = 'SET_CURRENCY'

export type FavouritesActions =
  | { type: SET_ITEMS, readonly payload: Array<FavouriteApplicationItem> }
  | { type: SET_LOADING, readonly payload: boolean }
  | { type: REMOVE_ITEM, readonly payload: GUID }
  | { type: ADD_PENDING, readonly payload: GUID }
  | { type: REMOVE_PENDING, readonly payload: GUID }
  | { type: SET_CURRENCY, readonly payload: Currency }

const initialFavouritesStore: FavouritesStore = {
  items: [],
  isLoading: true,
  pendingIds: [],
  currency: Currency.Gel
}

export const useFavouritesReducer = (): [FavouritesStore, Dispatch<FavouritesActions>] => {
  return useReducer(favouritesReducer, initialFavouritesStore)
}

export const favouritesReducer = (
  state: FavouritesStore,
  action: FavouritesActions
): FavouritesStore => {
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
  case 'REMOVE_ITEM':
    return {
      ...state,
      items: state.items.filter(({ id }) => id !== action.payload)
    }
  case 'ADD_PENDING':
    return {
      ...state,
      pendingIds: [...state.pendingIds, action.payload]
    }
  case 'REMOVE_PENDING':
    return {
      ...state,
      pendingIds: state.pendingIds.filter((id) => id !== action.payload)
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
