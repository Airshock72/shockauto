import { useContext } from 'react'
import { CustomsTariffContext } from 'src/providers/customsTariff/customsTariffContext.ts'
import type { CustomsTariffContextValue } from 'src/modules/customsClearance/types'

const useCustomsTariff = (): CustomsTariffContextValue => {
  const context = useContext(CustomsTariffContext)
  if (!context) throw new Error('useCustomsTariff must be used within CustomsTariffProvider')
  return context
}

export default useCustomsTariff
