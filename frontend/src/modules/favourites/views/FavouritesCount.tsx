import { cn } from 'src/core/lib/utils'

const FavouritesCount = ({ count, className }: { readonly count: number, readonly className?: string }) => {
  if (count === 0) return null

  return (
    <span
      data-fav-badge
      className={cn(
        'flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-2xs leading-none font-semibold text-primary-foreground tabular-nums',
        className
      )}
    >
      {count}
    </span>
  )
}

export default FavouritesCount
