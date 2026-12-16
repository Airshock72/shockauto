import { useTranslation } from 'react-i18next'
import { Heart } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import useDropdown from 'src/modules/header/hooks/useDropdown.ts'
import useMenuReveal from 'src/modules/header/hooks/useMenuReveal.ts'
import useFavourites from 'src/modules/favourites/hooks/useFavourites.ts'
import useFavouriteCountPulse from 'src/modules/favourites/hooks/useFavouriteCountPulse.ts'
import FavouritesList from 'src/modules/favourites/views/FavouritesList.tsx'
import FavouritesCount from 'src/modules/favourites/views/FavouritesCount.tsx'
import FavouritesCurrencySwitch from 'src/modules/favourites/views/FavouritesCurrencySwitch.tsx'

const FavouritesMenu = () => {
  const { t } = useTranslation()
  const { items, isLoading } = useFavourites()
  const { isOpen, toggle, close, rootRef, triggerRef, menuRef, handleMenuKeyDown } = useDropdown()
  useMenuReveal(menuRef, isOpen)
  useFavouriteCountPulse(triggerRef, items.length, isLoading)
  const count = items.length

  return (
    <div ref={rootRef} className='relative'>
      <button
        ref={triggerRef}
        type='button'
        aria-haspopup='menu'
        aria-expanded={isOpen}
        aria-controls='favourites-menu'
        aria-label={t('header.favourites')}
        title={t('header.favourites')}
        onClick={toggle}
        className={cn(
          'relative flex size-9 items-center justify-center rounded-full border bg-card/60 shadow-soft outline-none',
          'transition-[background-color,border-color,box-shadow] duration-200',
          'hover:border-neon/40 hover:bg-accent/50 focus-visible:ring-4 focus-visible:ring-ring/40',
          isOpen && 'border-neon/40 bg-accent/50'
        )}
      >
        <Heart data-fav-heart aria-hidden='true' className={cn('size-4.5 transition-[fill,color] duration-300', count > 0 && 'fill-primary text-primary')} />
        <FavouritesCount count={count} className='absolute -top-1 -right-1 ring-2 ring-background' />
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          id='favourites-menu'
          role='menu'
          aria-label={t('header.favourites')}
          onKeyDown={handleMenuKeyDown}
          className='neon-edge absolute top-full right-0 z-50 mt-2 w-80 rounded-2xl border bg-popover/95 p-2 text-popover-foreground shadow-elevated backdrop-blur-xl'
        >
          <div data-menu-item className='relative flex items-center justify-center px-3 pt-2 pb-1'>
            <p className='font-display font-semibold'>{t('header.favourites')}</p>
            <FavouritesCurrencySwitch className='absolute right-1 bottom-0' />
          </div>

          <div className='my-2 h-px bg-linear-to-r from-transparent via-border to-transparent' />

          <FavouritesList isMenuItem onNavigate={() => close()} />
        </div>
      )}
    </div>
  )
}

export default FavouritesMenu
