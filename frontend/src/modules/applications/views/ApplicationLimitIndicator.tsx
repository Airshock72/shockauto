import { useTranslation } from 'react-i18next'
import { Layers } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import { maxApplicationsCount } from 'src/modules/applications/helpers/myApplications.ts'
import type { ApplicationLimitIndicatorProps } from 'src/modules/applications/types'

const segmentStaggerMs = 110

const ApplicationLimitIndicator = ({ count, loading }: ApplicationLimitIndicatorProps) => {
  const { t } = useTranslation()
  const usedCount = loading ? 0 : Math.min(count, maxApplicationsCount)
  const remainingCount = maxApplicationsCount - usedCount
  const isFull = !loading && remainingCount === 0

  return (
    <div
      role='meter'
      aria-valuemin={0}
      aria-valuemax={maxApplicationsCount}
      aria-valuenow={usedCount}
      aria-busy={loading || undefined}
      aria-label={t('applications.myApplications.limit.ariaLabel', { count: usedCount, max: maxApplicationsCount })}
      className={cn(
        'relative flex w-full animate-fade-in items-center gap-3.5 overflow-hidden rounded-xl border bg-card/60 py-2.5 pr-4 pl-2.5 shadow-soft sm:w-auto',
        'transition-[border-color,box-shadow] duration-500 ease-fluid',
        isFull ? 'border-warning/40 shadow-[0_0_24px_-8px_var(--warning)]' : 'hover:border-primary/30'
      )}
    >
      {isFull && (
        <span aria-hidden='true' className='pointer-events-none absolute -top-10 -left-6 size-24 animate-glow-pulse rounded-full bg-warning/15 blur-2xl' />
      )}

      <span
        aria-hidden='true'
        className={cn(
          'relative flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ease-fluid',
          isFull ? 'bg-warning/15 text-warning' : 'bg-primary/10 text-primary'
        )}
      >
        <Layers className='size-5' />
      </span>

      <div aria-hidden='true' className='relative flex min-w-0 flex-1 flex-col gap-1.5'>
        <div className='flex items-baseline justify-between gap-4'>
          <span className='flex items-baseline font-display font-bold tabular-nums'>
            <span className='relative inline-flex h-7 overflow-hidden text-2xl leading-7'>
              {loading
                ? <span className='animate-pulse text-muted-foreground'>–</span>
                : <span key={usedCount} className={cn('animate-count-pop', isFull ? 'text-warning' : 'text-foreground')}>{usedCount}</span>
              }
            </span>
            <span className='text-base text-muted-foreground'>/{maxApplicationsCount}</span>
          </span>

          <span
            key={loading ? 'loading' : String(isFull)}
            className={cn('animate-fade-in truncate text-xs font-medium', isFull ? 'text-warning' : 'text-muted-foreground')}
          >
            {loading
              ? t('applications.myApplications.limit.label')
              : isFull
                ? t('applications.myApplications.limit.full')
                : t('applications.myApplications.limit.remaining', { count: remainingCount })}
          </span>
        </div>

        <div className='flex gap-1.5'>
          {Array.from({ length: maxApplicationsCount }, (_, index) => {
            const isFilled = index < usedCount

            return (
              <span key={index} className='relative h-1.5 min-w-10 flex-1 overflow-hidden rounded-full bg-muted'>
                <span
                  className={cn(
                    'absolute inset-0 origin-left rounded-full bg-linear-to-r transition-[transform,opacity] duration-600 ease-spring',
                    isFull ? 'from-warning/80 to-warning' : 'from-primary to-neon',
                    isFilled ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  )}
                  style={{ transitionDelay: `${(isFilled ? index : maxApplicationsCount - 1 - index) * segmentStaggerMs}ms` }}
                />
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ApplicationLimitIndicator
