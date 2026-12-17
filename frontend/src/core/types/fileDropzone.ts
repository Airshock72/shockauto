import type { ChangeEvent, DragEvent, RefObject } from 'react'

export interface DroppedFile {
  readonly id: string
  readonly file: File | null
  readonly previewUrl: string
}

export interface FileDropzoneProps {
  readonly name?: string
  readonly label: string
  readonly value: ReadonlyArray<DroppedFile>
  readonly maxFiles: number
  readonly maxFileSizeMb?: number
  readonly accept?: string
  readonly required?: boolean
  readonly disabled?: boolean
  readonly error?: string
  readonly className?: string
  readonly onValueChange: (files: ReadonlyArray<DroppedFile>) => void
}

export interface FileDropzoneHandle {
  readonly inputRef: RefObject<HTMLInputElement | null>
  readonly gridRef: RefObject<HTMLUListElement | null>
  readonly isDragging: boolean
  readonly isLimitExceeded: boolean
  readonly isFull: boolean
  readonly previewIndex: number
  readonly isPreviewOpen: boolean
  readonly openPicker: () => void
  readonly removeFile: (id: string) => void
  readonly makeCover: (id: string) => void
  readonly openPreview: (index: number) => void
  readonly closePreview: () => void
  readonly changePreview: (index: number) => void
  readonly handleInputChange: (event: ChangeEvent<HTMLInputElement>) => void
  readonly handleDragEnter: (event: DragEvent<HTMLElement>) => void
  readonly handleDragOver: (event: DragEvent<HTMLElement>) => void
  readonly handleDragLeave: (event: DragEvent<HTMLElement>) => void
  readonly handleDrop: (event: DragEvent<HTMLElement>) => void
}

export interface PhotoTileProps {
  readonly file: DroppedFile
  readonly isCover: boolean
  readonly disabled: boolean
  readonly onPreview: () => void
  readonly onMakeCover: () => void
  readonly onRemove: () => void
}

export interface PhotoTileHandle {
  readonly tileRef: RefObject<HTMLLIElement | null>
  readonly stageRef: RefObject<HTMLDivElement | null>
  readonly hasWebGL: boolean
  readonly isRemoving: boolean
  readonly remove: () => void
}

export interface PreviewPhoto {
  readonly id: string
  readonly src: string
  readonly alt: string
}

export interface PhotoPreviewModalProps {
  readonly isOpen: boolean
  readonly photos: ReadonlyArray<PreviewPhoto>
  readonly index: number
  readonly onIndexChange: (index: number) => void
  readonly onClose: () => void
}
