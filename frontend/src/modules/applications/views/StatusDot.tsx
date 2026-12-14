import { cn } from 'src/core/lib/utils'
import { statusDotClassNames } from 'src/modules/applications/helpers/myApplications.ts'
import type { StatusDotProps } from 'src/modules/applications/types'

const StatusDot = ({ status, isPulsing = true }: StatusDotProps) => {
  return (
    <span aria-hidden='true' className='relative flex size-2 shrink-0'>
      {isPulsing && (
        <>
          <span className={cn('absolute inset-0 animate-ping rounded-full opacity-75', statusDotClassNames[status])} />
          <span className={cn('absolute -inset-1 animate-glow-pulse rounded-full opacity-30 blur-[3px]', statusDotClassNames[status])} />
        </>
      )}
      <span className={cn('relative size-2 rounded-full', statusDotClassNames[status])} />
    </span>
  )
}

export default StatusDot
