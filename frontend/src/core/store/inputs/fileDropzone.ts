import { type Dispatch, useReducer } from 'react'

export interface FileDropzoneStore {
  readonly isDragging: boolean
  readonly isLimitExceeded: boolean
  readonly previewIndex: number
  readonly isPreviewOpen: boolean
}

export type SET_DRAGGING = 'SET_DRAGGING'
export type SET_LIMIT_EXCEEDED = 'SET_LIMIT_EXCEEDED'
export type SET_PREVIEW_INDEX = 'SET_PREVIEW_INDEX'
export type SET_PREVIEW_OPEN = 'SET_PREVIEW_OPEN'

export type FileDropzoneActions =
  | { type: SET_DRAGGING, readonly payload: boolean }
  | { type: SET_LIMIT_EXCEEDED, readonly payload: boolean }
  | { type: SET_PREVIEW_INDEX, readonly payload: number }
  | { type: SET_PREVIEW_OPEN, readonly payload: boolean }

const initialFileDropzoneStore: FileDropzoneStore = {
  isDragging: false,
  isLimitExceeded: false,
  previewIndex: 0,
  isPreviewOpen: false
}

export const useFileDropzoneReducer = (): [FileDropzoneStore, Dispatch<FileDropzoneActions>] => {
  return useReducer(fileDropzoneReducer, initialFileDropzoneStore)
}

export const fileDropzoneReducer = (
  state: FileDropzoneStore,
  action: FileDropzoneActions
): FileDropzoneStore => {
  switch (action.type) {
  case 'SET_DRAGGING':
    return {
      ...state,
      isDragging: action.payload
    }
  case 'SET_LIMIT_EXCEEDED':
    return {
      ...state,
      isLimitExceeded: action.payload
    }
  case 'SET_PREVIEW_INDEX':
    return {
      ...state,
      previewIndex: action.payload
    }
  case 'SET_PREVIEW_OPEN':
    return {
      ...state,
      isPreviewOpen: action.payload
    }
  default:
    return state
  }
}
