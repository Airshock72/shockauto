import { type Dispatch, useReducer } from 'react'

export interface ApplicationImageGalleryStore {
  readonly activeIndex: number
  readonly dragOffset: number
  readonly isDragging: boolean
  readonly isViewerOpen: boolean
}

export type SET_ACTIVE_INDEX = 'SET_ACTIVE_INDEX'
export type START_DRAG = 'START_DRAG'
export type SET_DRAG_OFFSET = 'SET_DRAG_OFFSET'
export type END_DRAG = 'END_DRAG'
export type OPEN_VIEWER = 'OPEN_VIEWER'
export type CLOSE_VIEWER = 'CLOSE_VIEWER'

export type ApplicationImageGalleryActions =
  | { type: SET_ACTIVE_INDEX, readonly payload: number }
  | { type: START_DRAG }
  | { type: SET_DRAG_OFFSET, readonly payload: number }
  | { type: END_DRAG, readonly payload: number }
  | { type: OPEN_VIEWER }
  | { type: CLOSE_VIEWER }

const initialApplicationImageGalleryStore: ApplicationImageGalleryStore = {
  activeIndex: 0,
  dragOffset: 0,
  isDragging: false,
  isViewerOpen: false
}

export const useApplicationImageGalleryReducer = (): [ApplicationImageGalleryStore, Dispatch<ApplicationImageGalleryActions>] => {
  return useReducer(applicationImageGalleryReducer, initialApplicationImageGalleryStore)
}

export const applicationImageGalleryReducer = (
  state: ApplicationImageGalleryStore,
  action: ApplicationImageGalleryActions
): ApplicationImageGalleryStore => {
  switch (action.type) {
  case 'SET_ACTIVE_INDEX':
    return {
      ...state,
      activeIndex: action.payload
    }
  case 'START_DRAG':
    return {
      ...state,
      isDragging: true
    }
  case 'SET_DRAG_OFFSET':
    return {
      ...state,
      dragOffset: action.payload
    }
  case 'END_DRAG':
    return {
      ...state,
      activeIndex: action.payload,
      dragOffset: 0,
      isDragging: false
    }
  case 'OPEN_VIEWER':
    return {
      ...state,
      isViewerOpen: true
    }
  case 'CLOSE_VIEWER':
    return {
      ...state,
      isViewerOpen: false
    }
  default:
    return state
  }
}
