import { createContext } from 'react'
import type { FavouritesContextValue } from 'src/modules/favourites/types'

export const FavouritesContext = createContext<FavouritesContextValue | null>(null)
