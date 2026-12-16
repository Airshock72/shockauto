import { cn } from 'src/core/lib/utils'
import type { ApplicationViewTileProps } from 'src/modules/applications/types'

const ApplicationViewTile = ({ icon: Icon, title, aside, className, children, ...props }: ApplicationViewTileProps) => {
  return (
    <section
      className={cn(
        'relative flex min-w-0 animate-fade-up flex-col rounded-2xl border bg-card/70 p-4 shadow-soft backdrop-blur-xl sm:p-5',
        'transition-[border-color,box-shadow] duration-300 ease-fluid hover:border-primary/25 hover:shadow-glow',
        className
      )}
      {...props}
    >
      {title && (
        <header className='mb-3 flex items-center justify-between gap-3'>
          <h2 className='flex min-w-0 items-center gap-2 text-2xs font-semibold tracking-futuristic text-muted-foreground uppercase'>
            {Icon && <Icon aria-hidden='true' className='size-3.5 shrink-0 text-primary' />}
            <span className='truncate'>{title}</span>
          </h2>
          {aside}
        </header>
      )}
      {children}
    </section>
  )
}

export default ApplicationViewTile
