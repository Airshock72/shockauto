import type { KeyboardEvent, ReactNode } from 'react'

export type SwitchVariant = 'field' | 'plain'

export interface SwitchProps {
  readonly checked: boolean
  readonly label: string
  readonly name?: string
  readonly disabled?: boolean
  readonly variant?: SwitchVariant
  readonly icon?: ReactNode
  readonly className?: string
  readonly onCheckedChange: (checked: boolean) => void
}

export interface SegmentedSwitchOption<T extends string> {
  readonly label: string
  readonly value: T
  readonly title?: string
}

export interface SegmentedSwitchProps<T extends string> {
  readonly name: string
  readonly label: string
  readonly value: T
  readonly options: ReadonlyArray<SegmentedSwitchOption<T>>
  readonly disabled?: boolean
  readonly className?: string
  readonly onValueChange: (value: T) => void
}

export interface UseSegmentedSwitchParams<T extends string> {
  readonly value: T
  readonly options: ReadonlyArray<SegmentedSwitchOption<T>>
  readonly onValueChange: (value: T) => void
}

export interface SegmentedSwitchHandle {
  readonly activeIndex: number
  readonly handleKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void
}
