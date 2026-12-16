import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ImageOff, X } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import TruncatedText from 'src/core/components/tooltips/TruncatedText.tsx'
import useFavouriteMiniCard from 'src/modules/favourites/hooks/useFavouriteMiniCard.ts'
import { getMiniCardPrices } from 'src/modules/favourites/helpers'
import { applicationViewPath } from 'src/modules/applications/helpers/applicationView.ts'
import type { FavouriteMiniCardProps } from 'src/modules/favourites/types'

const FavouriteMiniCard = ({ item, currency, disabled, isMenuItem, onNavigate, onRemove }: FavouriteMiniCardProps) => {
  const { t } = useTranslation()
  const { id, title, imageUrl } = item
  const { price, convertedPrice } = getMiniCardPrices(item, currency)
  const { rowRef, handleRemove } = useFavouriteMiniCard(id, onRemove)
  const role = isMenuItem ? 'menuitem' : undefined

  return (
    <div ref={rowRef} data-menu-item className='relative flex shrink-0 items-center overflow-hidden rounded-xl transition-colors duration-150 hover:bg-accent'>
      <Link
        to={applicationViewPath(id)}
        role={role}
        onClick={onNavigate}
        className='flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 pr-10 outline-none focus-visible:bg-accent focus-visible:shadow-[inset_2px_0_0_var(--neon)]'
      >
        <span className='flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted'>
          {imageUrl
            ? <img src={imageUrl} alt={title} loading='lazy' decoding='async' className='size-full object-cover' />
            : <ImageOff aria-hidden='true' className='size-5 text-muted-foreground' />}
        </span>
        <span className='flex min-w-0 flex-col gap-0.5'>
          <TruncatedText text={title} className='text-sm font-semibold' />
          <span key={price} className='animate-fade-in truncate text-sm font-bold text-gradient tabular-nums'>
            {price ?? t('applications.myApplications.negotiable')}
          </span>
          {convertedPrice && (
            <span className='truncate text-2xs text-muted-foreground tabular-nums'>≈ {convertedPrice}</span>
          )}
        </span>
      </Link>

      <button
        type='button'
        role={role}
        aria-label={t('favourites.remove')}
        title={t('favourites.remove')}
        disabled={disabled}
        onClick={handleRemove}
        className={cn(
          'absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground outline-none',
          'transition-[background-color,color,scale,rotate] duration-200 hover:scale-110 hover:rotate-90 hover:bg-destructive/10 hover:text-destructive',
          'focus-visible:bg-destructive/10 focus-visible:text-destructive disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4'
        )}
      >
        <X aria-hidden='true' />
      </button>
    </div>
  )
}

export default FavouriteMiniCard
