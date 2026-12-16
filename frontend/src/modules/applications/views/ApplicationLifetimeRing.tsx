import { useTranslation } from 'react-i18next'
import { Clock } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import Tooltip from 'src/core/components/tooltips/Tooltip.tsx'
import { lifetimeWarningDays } from 'src/modules/applications/helpers/myApplications.ts'
import type { ApplicationLifetimeRingProps } from 'src/modules/applications/types'

const radius = 15
const circumference = 2 * Math.PI * radius

const ApplicationLifetimeRing = ({ lifetime, withTooltip = true }: ApplicationLifetimeRingProps) => {
  const { t } = useTranslation()
  const { daysLeft, ratio } = lifetime
  const isEnding = daysLeft <= lifetimeWarningDays
  const label = t('applications.myApplications.lifetime.label', { count: daysLeft })

  const tooltipContent = (
    <span className='flex min-w-44 flex-col gap-2'>
      <span className='flex items-center gap-2'>
        <span className={cn('flex size-6 shrink-0 items-center justify-center rounded-md', isEnding ? 'bg-warning/15 text-warning' : 'bg-success/15 text-success')}>
          <Clock aria-hidden='true' className='size-3.5' />
        </span>
        <span className='font-semibold'>{label}</span>
      </span>
      <span className='h-1.5 w-full overflow-hidden rounded-full bg-muted'>
        <span
          className={cn('block h-full rounded-full', isEnding ? 'bg-warning' : 'bg-success')}
          style={{ width: `${Math.round(ratio * 100)}%` }}
        />
      </span>
    </span>
  )

  const ring = (
    <span
      role='img'
      aria-label={label}
      className={cn('relative flex size-9 shrink-0 animate-scale-in items-center justify-center', withTooltip && 'cursor-help')}
    >
      <svg viewBox='0 0 36 36' aria-hidden='true' className='absolute inset-0 size-full -rotate-90'>
        <circle cx='18' cy='18' r={radius} fill='none' strokeWidth='3' className='stroke-border' />
        <circle
          cx='18'
          cy='18'
          r={radius}
          fill='none'
          strokeWidth='3'
          strokeLinecap='round'
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          className={cn(
            'transition-[stroke-dashoffset] duration-700 ease-fluid',
            isEnding ? 'stroke-warning' : 'stroke-success'
          )}
        />
      </svg>
      <span aria-hidden='true' className={cn('relative text-xs font-bold tabular-nums', isEnding ? 'text-warning' : 'text-foreground')}>
        {daysLeft}
      </span>
    </span>
  )

  return withTooltip ? <Tooltip content={tooltipContent}>{ring}</Tooltip> : ring
}

export default ApplicationLifetimeRing
