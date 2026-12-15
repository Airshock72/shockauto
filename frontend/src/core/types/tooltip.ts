import type { CSSProperties, FocusEventHandler, PointerEventHandler, ReactNode, RefObject } from 'react'

export type TooltipPlacement = 'top' | 'bottom'

export interface TooltipProps {
  readonly content: ReactNode
  readonly children: ReactNode
  readonly className?: string
  readonly contentClassName?: string
}

export interface TooltipState {
  readonly anchorRef: RefObject<HTMLSpanElement | null>
  readonly tooltipRef: RefObject<HTMLDivElement | null>
  readonly isOpen: boolean
  readonly placement: TooltipPlacement
  readonly tooltipStyle: CSSProperties
  readonly arrowStyle: CSSProperties
  readonly onPointerEnter: PointerEventHandler<HTMLSpanElement>
  readonly onPointerLeave: PointerEventHandler<HTMLSpanElement>
  readonly onPointerUp: PointerEventHandler<HTMLSpanElement>
  readonly onFocus: FocusEventHandler<HTMLSpanElement>
  readonly onBlur: FocusEventHandler<HTMLSpanElement>
}
