import type { LucideIcon } from 'lucide-react'

export interface DashboardService {
  readonly key: string
  readonly path: string
  readonly icon: LucideIcon
  readonly title: string
  readonly description: string
}
