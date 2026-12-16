import { useTranslation } from 'react-i18next'
import { HeartCrack } from 'lucide-react'
import useFavourites from 'src/modules/favourites/hooks/useFavourites.ts'
import FavouriteMiniCard from 'src/modules/favourites/views/FavouriteMiniCard.tsx'
import type { FavouritesListProps } from 'src/modules/favourites/types'

const FavouritesList = ({ isMenuItem, onNavigate }: FavouritesListProps) => {
  const { t } = useTranslation()
  const { items, isLoading, currency, isPending, toggleFavourite } = useFavourites()

  if (items.length === 0) {
    return (
      <div data-menu-item className='flex flex-col items-center gap-2 px-3 py-6 text-center text-sm text-muted-foreground'>
        {!isLoading && <HeartCrack aria-hidden='true' className='size-6 text-primary/60' />}
        {t(isLoading ? 'common.loading' : 'favourites.empty')}
      </div>
    )
  }

  return (
    <div className='flex max-h-96 flex-col gap-1 overflow-x-hidden overflow-y-auto'>
      {items.map((item) => (
        <FavouriteMiniCard
          key={item.id}
          item={item}
          currency={currency}
          disabled={isPending(item.id)}
          isMenuItem={isMenuItem}
          onNavigate={onNavigate}
          onRemove={toggleFavourite}
        />
      ))}
    </div>
  )
}

export default FavouritesList
