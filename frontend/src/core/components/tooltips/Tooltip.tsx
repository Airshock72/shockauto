import { createPortal } from 'react-dom'
import { cn } from 'src/core/lib/utils'
import useTooltip from 'src/core/hooks/tooltips/useTooltip.ts'
import type { TooltipProps } from 'src/core/types/tooltip.ts'

const Tooltip = ({ content, children, className, contentClassName }: TooltipProps) => {
  const {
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
    onBlur
  } = useTooltip()

  return (
    <>
      <span
        ref={anchorRef}
        className={cn('inline-flex', className)}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerUp={onPointerUp}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        {children}
      </span>

      {isOpen && createPortal(
        <div
          ref={tooltipRef}
          role='tooltip'
          aria-hidden='true'
          style={tooltipStyle}
          className={cn(
            'pointer-events-none fixed z-50 w-max max-w-[min(18rem,calc(100vw-1.5rem))] animate-fade-in rounded-lg border',
            'bg-popover px-3 py-2 text-xs leading-relaxed font-medium text-popover-foreground shadow-elevated',
            contentClassName
          )}
        >
          {content}
          <span
            aria-hidden='true'
            style={arrowStyle}
            className={cn(
              'absolute size-2.5 -translate-x-1/2 rotate-45 border-border bg-popover',
              placement === 'top' ? '-bottom-[5px] border-r border-b' : '-top-[5px] border-t border-l'
            )}
          />
        </div>,
        document.body
      )}
    </>
  )
}

export default Tooltip
