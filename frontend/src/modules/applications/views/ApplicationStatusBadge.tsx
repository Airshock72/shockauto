import { useTranslation } from 'react-i18next'
import { cn } from 'src/core/lib/utils'
import { statusBadgeClassNames, statusLabels } from 'src/modules/applications/helpers/myApplications.ts'
import StatusDot from 'src/modules/applications/views/StatusDot.tsx'
import type { ApplicationStatusBadgeProps } from 'src/modules/applications/types'

const ApplicationStatusBadge = ({ status }: ApplicationStatusBadgeProps) => {
  const { t } = useTranslation()

  return (
    <span className={cn('inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-2xs font-medium', statusBadgeClassNames[status])}>
      <StatusDot status={status} />
      {t(statusLabels[status])}
    </span>
  )
}

export default ApplicationStatusBadge
