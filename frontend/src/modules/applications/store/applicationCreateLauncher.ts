import { type Dispatch, useReducer } from 'react'

export interface ApplicationCreateLauncherStore {
  readonly isChecking: boolean
  readonly isLimitAlertOpen: boolean
}

export type SET_CHECKING = 'SET_CHECKING'
export type OPEN_LIMIT_ALERT = 'OPEN_LIMIT_ALERT'
export type CLOSE_LIMIT_ALERT = 'CLOSE_LIMIT_ALERT'

export type ApplicationCreateLauncherActions =
  | { type: SET_CHECKING, readonly payload: boolean }
  | { type: OPEN_LIMIT_ALERT }
  | { type: CLOSE_LIMIT_ALERT }

const initialApplicationCreateLauncherStore: ApplicationCreateLauncherStore = {
  isChecking: false,
  isLimitAlertOpen: false
}

export const useApplicationCreateLauncherReducer = (): [ApplicationCreateLauncherStore, Dispatch<ApplicationCreateLauncherActions>] => {
  return useReducer(applicationCreateLauncherReducer, initialApplicationCreateLauncherStore)
}

export const applicationCreateLauncherReducer = (
  state: ApplicationCreateLauncherStore,
  action: ApplicationCreateLauncherActions
): ApplicationCreateLauncherStore => {
  switch (action.type) {
  case 'SET_CHECKING':
    return {
      ...state,
      isChecking: action.payload
    }
  case 'OPEN_LIMIT_ALERT':
    return {
      ...state,
      isLimitAlertOpen: true
    }
  case 'CLOSE_LIMIT_ALERT':
    return {
      ...state,
      isLimitAlertOpen: false
    }
  default:
    return state
  }
}
