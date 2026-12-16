import type { GUID } from 'src/api/types/apiGlobalTypes.ts'
import type { Currency } from 'src/modules/applications/types'

export interface FavouriteMiniCardItem {
  readonly id: GUID
  readonly title: string
  readonly imageUrl: string | null
  readonly originalCurrency: Currency
  readonly prices: Record<Currency, string | null>
}

export interface FavouriteMiniCardPrices {
  readonly price: string | null
  readonly convertedPrice: string | null
}

export interface FavouritesContextValue {
  readonly items: Array<FavouriteMiniCardItem>
  readonly isLoading: boolean
  readonly currency: Currency
  readonly isConvertible: boolean
  readonly setCurrency: (currency: Currency) => void
  readonly isFavourite: (id: GUID) => boolean
  readonly isPending: (id: GUID) => boolean
  readonly toggleFavourite: (id: GUID) => Promise<boolean>
}

export interface FavouriteButtonProps {
  readonly applicationId: GUID
  readonly className?: string
}

export interface FavouriteMiniCardProps {
  readonly item: FavouriteMiniCardItem
  readonly currency: Currency
  readonly disabled: boolean
  readonly isMenuItem: boolean
  readonly onNavigate: () => void
  readonly onRemove: (id: GUID) => Promise<boolean>
}

export interface FavouritesCurrencySwitchProps {
  readonly className?: string
}

export interface FavouritesListProps {
  readonly isMenuItem: boolean
  readonly onNavigate: () => void
}
