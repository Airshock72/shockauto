import type { KeyboardEvent } from 'react'
import type { SegmentedSwitchHandle, UseSegmentedSwitchParams } from 'src/core/types/switch.ts'

const useSegmentedSwitch = <T extends string>({ value, options, onValueChange }: UseSegmentedSwitchParams<T>): SegmentedSwitchHandle => {
  const activeIndex = Math.max(options.findIndex((option) => option.value === value), 0)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = options[(activeIndex + step + options.length) % options.length]
    onValueChange(next.value)
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-value="${next.value}"]`)?.focus()
  }

  return { activeIndex, handleKeyDown }
}

export default useSegmentedSwitch
