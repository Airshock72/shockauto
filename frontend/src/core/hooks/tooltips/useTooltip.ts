import { type CSSProperties, type FocusEvent, type PointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { TooltipPlacement, TooltipState } from 'src/core/types/tooltip.ts'

const viewportMargin = 12
const anchorGap = 10
const arrowInset = 14
const openDelay = 120
const touchHideDelay = 2500

const hiddenStyle: CSSProperties = { visibility: 'hidden' }

const useTooltip = (): TooltipState => {
  const anchorRef = useRef<HTMLSpanElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const openTimerRef = useRef<number | null>(null)
  const hideTimerRef = useRef<number | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [placement, setPlacement] = useState<TooltipPlacement>('top')
  const [tooltipStyle, setTooltipStyle] = useState<CSSProperties>(hiddenStyle)
  const [arrowStyle, setArrowStyle] = useState<CSSProperties>({})

  const clearTimers = () => {
    if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current)
    if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current)
    openTimerRef.current = null
    hideTimerRef.current = null
  }

  const close = useCallback(() => {
    clearTimers()
    setIsOpen(false)
    setTooltipStyle(hiddenStyle)
  }, [])

  const openWithDelay = () => {
    clearTimers()
    openTimerRef.current = window.setTimeout(() => setIsOpen(true), openDelay)
  }

  const onPointerEnter = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === 'mouse') openWithDelay()
  }

  const onPointerLeave = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === 'mouse') close()
  }

  const onPointerUp = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === 'mouse') return
    clearTimers()
    setIsOpen(true)
    hideTimerRef.current = window.setTimeout(close, touchHideDelay)
  }

  const onFocus = (event: FocusEvent<HTMLSpanElement>) => {
    if ((event.target as HTMLElement).matches(':focus-visible')) setIsOpen(true)
  }

  useLayoutEffect(() => {
    const anchor = anchorRef.current
    const tooltip = tooltipRef.current
    if (!isOpen || !anchor || !tooltip) return

    const anchorRect = anchor.getBoundingClientRect()
    const { width, height } = tooltip.getBoundingClientRect()
    const anchorCenter = anchorRect.left + anchorRect.width / 2
    const maxLeft = window.innerWidth - viewportMargin - width
    const left = Math.min(Math.max(anchorCenter - width / 2, viewportMargin), maxLeft)
    const fitsAbove = anchorRect.top - anchorGap - height >= viewportMargin
    const top = fitsAbove ? anchorRect.top - anchorGap - height : anchorRect.bottom + anchorGap
    const arrowLeft = Math.min(Math.max(anchorCenter - left, arrowInset), width - arrowInset)

    setPlacement(fitsAbove ? 'top' : 'bottom')
    setTooltipStyle({ left, top })
    setArrowStyle({ left: arrowLeft })
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleOutsidePointer = (event: Event) => {
      if (!anchorRef.current?.contains(event.target as Node)) close()
    }

    window.addEventListener('scroll', close, { capture: true, passive: true })
    window.addEventListener('resize', close)
    document.addEventListener('pointerdown', handleOutsidePointer)

    return () => {
      window.removeEventListener('scroll', close, { capture: true })
      window.removeEventListener('resize', close)
      document.removeEventListener('pointerdown', handleOutsidePointer)
    }
  }, [isOpen, close])

  useEffect(() => clearTimers, [])

  return {
    anchorRef,
    tooltipRef,
    isOpen,
    placement,
    tooltipStyle,
    arrowStyle,
    onPointerEnter,
    onPointerLeave,
    onPointerUp,
    onFocus,
    onBlur: close
  }
}

export default useTooltip
