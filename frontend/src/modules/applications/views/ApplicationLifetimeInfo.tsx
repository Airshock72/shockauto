import { useTranslation } from 'react-i18next'
import { CalendarClock } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import { lifetimeWarningDays } from 'src/modules/applications/helpers/myApplications.ts'
import ApplicationLifetimeRing from 'src/modules/applications/views/ApplicationLifetimeRing.tsx'
import type { ApplicationLifetimeInfoProps } from 'src/modules/applications/types'

const ApplicationLifetimeInfo = ({ lifetime, expiresAt }: ApplicationLifetimeInfoProps) => {
  const { t } = useTranslation()
  const { daysLeft, ratio } = lifetime
  const isEnding = daysLeft <= lifetimeWarningDays

  return (
    <div
      className={cn(
        'flex min-w-0 animate-fade-in items-center gap-3 rounded-xl border px-3 py-2',
        isEnding ? 'border-warning/25 bg-warning/5' : 'border-success/20 bg-success/5'
      )}
    >
      <ApplicationLifetimeRing lifetime={lifetime} withTooltip={false} />
      <div className='min-w-0 flex-1 space-y-1.5 sm:w-52 sm:flex-none'>
        <p className={cn('truncate text-xs font-semibold', isEnding && 'text-warning')}>
          {t('applications.myApplications.lifetime.label', { count: daysLeft })}
        </p>
        <span aria-hidden='true' className='block h-1 w-full overflow-hidden rounded-full bg-muted'>
          <span
            className={cn('block h-full rounded-full transition-[width] duration-700 ease-fluid', isEnding ? 'bg-warning' : 'bg-success')}
            style={{ width: `${Math.round(ratio * 100)}%` }}
          />
        </span>
        <p className='flex items-center gap-1 text-2xs text-muted-foreground'>
          <CalendarClock aria-hidden='true' className='size-3 shrink-0' />
          <span className='truncate'>{t('applications.view.expiresAt', { date: expiresAt })}</span>
        </p>
      </div>
    </div>
  )
}

export default ApplicationLifetimeInfo
