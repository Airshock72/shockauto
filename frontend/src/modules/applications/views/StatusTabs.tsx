import { useTranslation } from 'react-i18next'
import { cn } from 'src/core/lib/utils'
import { statusIconClassNames, statusIcons } from 'src/modules/applications/helpers/myApplications.ts'
import { statusDropletCount, statusGooId, statusWavePath } from 'src/modules/applications/helpers/statusTabs.ts'
import useStatusTabs from 'src/modules/applications/hooks/useStatusTabs.ts'
import StatusDot from 'src/modules/applications/views/StatusDot.tsx'
import type { StatusTabsProps } from 'src/modules/applications/types'

const StatusTabs = ({ value, options, onChange }: StatusTabsProps) => {
  const { t } = useTranslation()
  const { containerRef, streamRef } = useStatusTabs(value)

  return (
    <div className='border-b md:overflow-x-auto md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden'>
      <div
        ref={containerRef}
        role='tablist'
        aria-label={t('applications.myApplications.statusLabel')}
        className='relative grid grid-cols-2 md:flex md:w-max md:min-w-full md:divide-x'
      >
        {options.map(({ value: status, label, count }) => {
          const isSelected = value === status
          const Icon = statusIcons[status]

          return (
            <button
              key={status}
              type='button'
              role='tab'
              data-status={status}
              aria-selected={isSelected}
              onClick={() => onChange(status)}
              className={cn(
                'group/tab relative flex min-w-0 flex-1 items-center justify-center gap-2 px-3 py-3 text-sm whitespace-nowrap outline-none select-none md:min-w-44 md:gap-3 md:px-4 md:py-4',
                'max-md:odd:border-r max-md:nth-[-n+2]:border-b',
                'transition-colors duration-300 ease-fluid focus-visible:bg-accent/40',
                isSelected ? 'text-foreground' : 'text-muted-foreground hover:bg-accent/30 hover:text-foreground'
              )}
            >
              <span aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
                <span data-water className='absolute inset-0 will-change-transform'>
                  <svg
                    viewBox='0 0 200 12'
                    preserveAspectRatio='none'
                    className='absolute bottom-full left-0 h-2.5 w-[200%] animate-wave text-primary/10'
                  >
                    <path d={statusWavePath} fill='currentColor' />
                    <path d={statusWavePath} fill='currentColor' transform='translate(100 0)' />
                  </svg>
                  <span className='absolute inset-0 bg-linear-to-b from-primary/10 to-primary/25' />
                </span>
              </span>

              <span
                data-status-icon
                className={cn(
                  'relative flex size-9 shrink-0 items-center justify-center rounded-xl transition-[background-color,color,box-shadow] duration-300 [&_svg]:size-4.5',
                  isSelected ? statusIconClassNames[status] : 'bg-muted text-muted-foreground group-hover/tab:text-foreground'
                )}
              >
                <Icon aria-hidden='true' />
                <span className='absolute -top-0.5 -right-0.5'>
                  <StatusDot status={status} isPulsing={isSelected} />
                </span>
              </span>
              <span className='relative grid min-w-0'>
                <span aria-hidden='true' className='invisible col-start-1 row-start-1 truncate font-semibold'>{t(label)}</span>
                <span className={cn('col-start-1 row-start-1 truncate', isSelected && 'font-semibold')}>{t(label)}</span>
              </span>
              <span
                className={cn(
                  'relative min-w-6 rounded-full px-2 text-center text-2xs leading-5 font-semibold tabular-nums transition-colors duration-300',
                  isSelected ? 'bg-primary text-primary-foreground shadow-glow' : 'bg-muted text-muted-foreground'
                )}
              >
                {count}
              </span>
            </button>
          )
        })}

        <svg aria-hidden='true' className='pointer-events-none absolute inset-0 z-20 size-full overflow-visible'>
          <defs>
            <filter id={statusGooId}>
              <feGaussianBlur in='SourceGraphic' stdDeviation='2' result='blur' />
              <feColorMatrix in='blur' values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7' result='goo' />
              <feComposite in='SourceGraphic' in2='goo' operator='atop' />
            </filter>
          </defs>
          <g filter={`url(#${statusGooId})`} className='text-primary'>
            <path ref={streamRef} fill='none' stroke='currentColor' strokeOpacity={0.45} strokeWidth={4} strokeLinecap='round' opacity={0} />
            {Array.from({ length: statusDropletCount }, (_, index) => (
              <circle key={index} data-droplet r={3} fill='currentColor' fillOpacity={0.55} opacity={0} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}

export default StatusTabs
