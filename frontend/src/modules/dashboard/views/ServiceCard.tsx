import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import type { DashboardService } from 'src/modules/dashboard/types'

interface ServiceCardProps {
  readonly service: DashboardService
  readonly className?: string
}

const ServiceCard = ({ service: { path, icon: Icon, title, description }, className }: ServiceCardProps) => {
  const { t } = useTranslation()

  return (
    <Link
      to={path}
      className={cn(
        'group relative flex items-center gap-3 overflow-hidden rounded-2xl border bg-card/60 p-3 text-left shadow-soft outline-none backdrop-blur',
        'transition-[translate,scale,border-color,box-shadow,background-color] duration-300 ease-fluid',
        'hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-glow',
        'focus-visible:ring-4 focus-visible:ring-primary/15 active:translate-y-0 active:scale-[0.98]',
        className
      )}
    >
      <span
        aria-hidden='true'
        className={cn(
          'pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-primary/10 to-transparent',
          'transition-[translate] duration-700 ease-fluid group-hover:translate-x-full'
        )}
      />

      <span
        aria-hidden='true'
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-neon text-primary-foreground shadow-soft',
          'transition-transform duration-300 ease-spring group-hover:scale-110 group-hover:-rotate-6 [&_svg]:size-5'
        )}
      >
        <Icon />
      </span>

      <span className='min-w-0 flex-1'>
        <span className='block text-sm font-semibold'>{t(title)}</span>
        <span className='mt-0.5 block text-xs leading-relaxed text-muted-foreground'>{t(description)}</span>
      </span>

      <ArrowUpRight
        aria-hidden='true'
        className={cn(
          'size-4.5 shrink-0 text-muted-foreground',
          'transition-[translate,color] duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary'
        )}
      />
    </Link>
  )
}

export default ServiceCard
