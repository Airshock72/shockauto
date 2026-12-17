import { createContext } from 'react'
import type { CustomsTariffContextValue } from 'src/modules/customsClearance/types'

export const CustomsTariffContext = createContext<CustomsTariffContextValue | null>(null)
