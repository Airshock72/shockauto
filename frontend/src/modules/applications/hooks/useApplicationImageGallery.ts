import { type KeyboardEvent, type PointerEvent, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useApplicationImageGalleryReducer } from 'src/modules/applications/store/applicationImageGallery.ts'
import { galleryDragStartPx, galleryEdgeResistance, galleryMaxSwipeThresholdPx, gallerySwipeThresholdRatio } from 'src/modules/applications/helpers/myApplications.ts'
import type { ApplicationImageGallery } from 'src/modules/applications/types'

const useApplicationImageGallery = (count: number): ApplicationImageGallery => {
  const { t } = useTranslation()
  const [state, dispatch] = useApplicationImageGalleryReducer()
  const { dragOffset, isDragging, isViewerOpen } = state
  const containerRef = useRef<HTMLDivElement>(null)
  const pointerIdRef = useRef<number | null>(null)
  const startXRef = useRef(0)
  const startYRef = useRef(0)

  const lastIndex = Math.max(count - 1, 0)
  const activeIndex = Math.min(state.activeIndex, lastIndex)
  const hasMultiple = count > 1
  const isFirst = activeIndex === 0
  const isLast = activeIndex === lastIndex

  const clampIndex = (index: number) => Math.min(Math.max(index, 0), lastIndex)

  const goTo = (index: number) => dispatch({ type: 'SET_ACTIVE_INDEX', payload: clampIndex(index) })

  const goPrevious = () => goTo(activeIndex - 1)

  const goNext = () => goTo(activeIndex + 1)

  const openViewer = () => dispatch({ type: 'OPEN_VIEWER' })

  const closeViewer = () => dispatch({ type: 'CLOSE_VIEWER' })

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || event.button !== 0) return
    if ((event.target as HTMLElement).closest('button')) return

    pointerIdRef.current = event.pointerId
    startXRef.current = event.clientX
    startYRef.current = event.clientY
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return

    const deltaX = event.clientX - startXRef.current
    const deltaY = event.clientY - startYRef.current

    if (!isDragging) {
      if (Math.abs(deltaX) < galleryDragStartPx) return
      if (Math.abs(deltaY) > Math.abs(deltaX)) {
        pointerIdRef.current = null
        return
      }
      event.currentTarget.setPointerCapture(event.pointerId)
      dispatch({ type: 'START_DRAG' })
    }

    const isPastEdge = (isFirst && deltaX > 0) || (isLast && deltaX < 0)
    dispatch({ type: 'SET_DRAG_OFFSET', payload: isPastEdge ? deltaX * galleryEdgeResistance : deltaX })
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return
    pointerIdRef.current = null
    if (!isDragging) return

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    const width = containerRef.current?.clientWidth ?? 0
    const threshold = Math.min(width * gallerySwipeThresholdRatio, galleryMaxSwipeThresholdPx)
    let nextIndex = activeIndex
    if (dragOffset <= -threshold) nextIndex = activeIndex + 1
    if (dragOffset >= threshold) nextIndex = activeIndex - 1

    dispatch({ type: 'END_DRAG', payload: clampIndex(nextIndex) })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrevious()
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    }
  }

  return {
    t,
    containerRef,
    activeIndex,
    dragOffset,
    isDragging,
    isViewerOpen,
    hasMultiple,
    isFirst,
    isLast,
    goTo,
    goPrevious,
    goNext,
    openViewer,
    closeViewer,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown
  }
}

export default useApplicationImageGallery
