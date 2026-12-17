import { useEffect, useRef, type RefObject } from 'react'
import { useCountUp } from 'react-countup'
import { formatMoney } from 'src/modules/customsClearance/helpers'
import type { AnimatedMoneyProps } from 'src/modules/customsClearance/types'

const countUpDuration = 0.6

const AnimatedMoney = ({ value, symbol }: AnimatedMoneyProps) => {
  const ref = useRef<HTMLSpanElement>(null)

  const { update } = useCountUp({
    ref: ref as RefObject<HTMLElement>,
    end: value,
    decimals: 2,
    duration: countUpDuration,
    formattingFn: formatMoney
  })

  useEffect(() => {
    update(value)
  }, [value, update])

  return (
    <>
      <span ref={ref} /> {symbol}
    </>
  )
}

export default AnimatedMoney
