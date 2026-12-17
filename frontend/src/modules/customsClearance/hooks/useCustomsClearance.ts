import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Currency } from 'src/modules/applications/types'
import { currencySymbols } from 'src/modules/applications/helpers'
import useExchangeRates from 'src/modules/exchangeRates/hooks/useExchangeRates.ts'
import useCustomsTariff from 'src/modules/customsClearance/hooks/useCustomsTariff.ts'
import {
  calculateVehicleCost,
  convertFromGel,
  costComponentOrder,
  formatMoney,
  getCurrentYear,
  sumAmounts,
  toCostInput
} from 'src/modules/customsClearance/helpers'
import { useCustomsClearanceReducer } from 'src/modules/customsClearance/store/customsClearance.ts'
import type { CustomsClearance, CustomsCalculatorValueChange, CustomsCostSummary } from 'src/modules/customsClearance/types'

const useCustomsClearance = (): CustomsClearance => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { usdRate } = useExchangeRates()
  const { tariff, isLoading: isTariffLoading } = useCustomsTariff()
  const [state, dispatch] = useCustomsClearanceReducer()
  const isUsdAvailable = usdRate !== null
  const currency = isUsdAvailable ? state.currency : Currency.Gel

  const summary = useMemo((): CustomsCostSummary | null => {
    if (!tariff) return null

    const input = toCostInput(state.values, getCurrentYear())
    const cost = input && calculateVehicleCost(input, tariff)
    if (!cost) return null

    const amounts = costComponentOrder.map((key) => convertFromGel(cost.breakdown[key], currency, usdRate))

    return {
      rows: costComponentOrder.map((key, index) => ({
        key,
        label: t(`customsClearance.costs.${key}`),
        amount: formatMoney(amounts[index])
      })),
      total: formatMoney(sumAmounts(amounts)),
      symbol: currencySymbols[currency]
    }
  }, [tariff, state.values, currency, usdRate, t])

  const handleValueChange: CustomsCalculatorValueChange = (key, value) =>
    dispatch({ type: 'SET_VALUE', payload: { [key]: value } })

  return {
    values: state.values,
    currency,
    isUsdAvailable,
    isTariffLoading,
    isTariffAvailable: tariff !== null,
    summary,
    handleValueChange,
    changeCurrency: (nextCurrency) => dispatch({ type: 'SET_CURRENCY', payload: nextCurrency }),
    goBack: () => navigate(-1)
  }
}

export default useCustomsClearance
