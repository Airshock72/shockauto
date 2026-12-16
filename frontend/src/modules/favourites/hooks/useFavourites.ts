import { useContext } from 'react'
import { FavouritesContext } from 'src/providers/favourites/favouritesContext.ts'
import type { FavouritesContextValue } from 'src/modules/favourites/types'

const useFavourites = (): FavouritesContextValue => {
  const context = useContext(FavouritesContext)
  if (!context) throw new Error('useFavourites must be used within FavouritesProvider')
  return context
}

export default useFavourites
