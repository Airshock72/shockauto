import { type ChangeEvent, type DragEvent, useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { isAcceptedFile, limitNoticeDuration, toDroppedFile } from 'src/core/helpers/fileDropzone.ts'
import { photoTileSelector } from 'src/core/helpers/photoTile.ts'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'
import { useFileDropzoneReducer } from 'src/core/store/inputs/fileDropzone.ts'
import type { DroppedFile, FileDropzoneHandle } from 'src/core/types/fileDropzone.ts'

gsap.registerPlugin(Flip)

const flipTargetSelector = `${photoTileSelector}, [data-dropzone-tile]`

interface UseFileDropzoneParams {
  readonly value: ReadonlyArray<DroppedFile>
  readonly maxFiles: number
  readonly accept: string
  readonly disabled: boolean
  readonly onValueChange: (files: ReadonlyArray<DroppedFile>) => void
}

const useFileDropzone = ({ value, maxFiles, accept, disabled, onValueChange }: UseFileDropzoneParams): FileDropzoneHandle => {
  const inputRef = useRef<HTMLInputElement>(null)
  const gridRef = useRef<HTMLUListElement>(null)
  const dragDepthRef = useRef(0)
  const limitTimeoutRef = useRef<number | null>(null)
  const flipStateRef = useRef<Flip.FlipState | null>(null)
  const [state, dispatch] = useFileDropzoneReducer()
  const { isDragging, isLimitExceeded, previewIndex, isPreviewOpen } = state
  const remaining = Math.max(maxFiles - value.length, 0)
  const isFull = remaining === 0
  const isBlocked = disabled || isFull

  useEffect(() => () => {
    if (limitTimeoutRef.current !== null) window.clearTimeout(limitTimeoutRef.current)
  }, [])

  useLayoutEffect(() => {
    const flipState = flipStateRef.current
    const grid = gridRef.current
    flipStateRef.current = null
    if (!flipState || !grid) return

    Flip.from(flipState, {
      targets: grid.querySelectorAll(flipTargetSelector),
      duration: 0.55,
      ease: 'power3.inOut',
      onEnter: (elements) => gsap.fromTo(elements, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)' })
    }).then()
  }, [value])

  const flagLimitExceeded = () => {
    if (limitTimeoutRef.current !== null) window.clearTimeout(limitTimeoutRef.current)
    dispatch({ type: 'SET_LIMIT_EXCEEDED', payload: true })
    limitTimeoutRef.current = window.setTimeout(() => dispatch({ type: 'SET_LIMIT_EXCEEDED', payload: false }), limitNoticeDuration)
  }

  const addFiles = (files: FileList | null) => {
    if (!files || disabled) return

    const accepted = Array.from(files).filter((file) => isAcceptedFile(file, accept))
    if (accepted.length > remaining) flagLimitExceeded()

    const added = accepted.slice(0, remaining).map(toDroppedFile)
    if (added.length > 0) onValueChange([...value, ...added])
  }

  const openPicker = () => {
    if (!isBlocked) inputRef.current?.click()
  }

  const removeFile = (id: string) => {
    const removed = value.find((file) => file.id === id)
    if (!removed) return

    const grid = gridRef.current
    if (grid && !prefersReducedMotion()) {
      const survivors = Array.from(grid.querySelectorAll<HTMLElement>(flipTargetSelector))
        .filter((element) => element.dataset.photoTile !== id)
      flipStateRef.current = Flip.getState(survivors)
    }

    URL.revokeObjectURL(removed.previewUrl)
    onValueChange(value.filter((file) => file.id !== id))
  }

  const openPreview = (index: number) => {
    dispatch({ type: 'SET_PREVIEW_INDEX', payload: index })
    dispatch({ type: 'SET_PREVIEW_OPEN', payload: true })
  }

  const closePreview = () => dispatch({ type: 'SET_PREVIEW_OPEN', payload: false })

  const changePreview = (index: number) => dispatch({ type: 'SET_PREVIEW_INDEX', payload: index })

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    addFiles(event.target.files)
    event.target.value = ''
  }

  const handleDragEnter = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    if (isBlocked) return
    dragDepthRef.current += 1
    dispatch({ type: 'SET_DRAGGING', payload: true })
  }

  const handleDragOver = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = isBlocked ? 'none' : 'copy'
  }

  const handleDragLeave = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    dragDepthRef.current = Math.max(dragDepthRef.current - 1, 0)
    if (dragDepthRef.current === 0) dispatch({ type: 'SET_DRAGGING', payload: false })
  }

  const handleDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    dragDepthRef.current = 0
    dispatch({ type: 'SET_DRAGGING', payload: false })
    if (disabled) return
    if (isFull) {
      flagLimitExceeded()
      return
    }
    addFiles(event.dataTransfer.files)
  }

  return {
    inputRef,
    gridRef,
    isDragging,
    isLimitExceeded,
    isFull,
    previewIndex,
    isPreviewOpen,
    openPicker,
    removeFile,
    openPreview,
    closePreview,
    changePreview,
    handleInputChange,
    handleDragEnter,
    handleDragOver,
    handleDragLeave,
    handleDrop
  }
}

export default useFileDropzone
