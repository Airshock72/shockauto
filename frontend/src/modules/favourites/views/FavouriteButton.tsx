import { Heart } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import useFavouriteButton from 'src/modules/favourites/hooks/useFavouriteButton.ts'
import { gaugeCircumference, gaugeRadius, gaugeSweepLength, speedStreaks } from 'src/modules/favourites/helpers'
import type { FavouriteButtonProps } from 'src/modules/favourites/types'

const FavouriteButton = ({ applicationId, className }: FavouriteButtonProps) => {
  const { buttonRef, isActive, isPending, label, toggle } = useFavouriteButton(applicationId)

  return (
    <button
      ref={buttonRef}
      type='button'
      aria-label={label}
      aria-pressed={isActive}
      title={label}
      disabled={isPending}
      onClick={toggle}
      className={cn(
        'relative flex size-8 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white outline-none backdrop-blur-md',
        'transition-[scale,background-color,box-shadow] duration-300 ease-fluid hover:scale-110 hover:bg-black/60 active:scale-95',
        'focus-visible:ring-2 focus-visible:ring-white/80 disabled:pointer-events-none',
        isActive && 'shadow-[0_0_14px_-2px_var(--primary)]',
        className
      )}
    >
      <svg
        aria-hidden='true'
        viewBox='0 0 40 40'
        className='pointer-events-none absolute -inset-1 size-10 rotate-135 overflow-visible'
      >
        <circle
          data-fav-gauge
          cx='20'
          cy='20'
          r={gaugeRadius}
          fill='none'
          strokeWidth='2.5'
          strokeLinecap='round'
          strokeDasharray={`${gaugeSweepLength} ${gaugeCircumference}`}
          strokeDashoffset={gaugeSweepLength}
          className='stroke-primary opacity-0 drop-shadow-[0_0_4px_var(--primary)]'
        />
      </svg>

      {speedStreaks.map(({ top, width }) => (
        <span
          key={top}
          data-fav-streak
          aria-hidden='true'
          style={{ top }}
          className={cn('pointer-events-none absolute right-1/2 h-0.5 origin-right rounded-full bg-primary/80 opacity-0', width)}
        />
      ))}

      <Heart
        data-fav-heart
        aria-hidden='true'
        className={cn('relative size-4 transition-[fill,color] duration-200', isActive && 'fill-primary text-primary')}
      />
    </button>
  )
}

export default FavouriteButton
