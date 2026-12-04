import type { ReactNode } from 'react'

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
