import { useTranslation } from 'react-i18next'
import { Layers } from 'lucide-react'
import Alert from 'src/core/components/alerts/Alert.tsx'
import { maxApplicationsCount } from 'src/modules/applications/helpers/myApplications.ts'
import type { ApplicationLimitAlertProps } from 'src/modules/applications/types'

const ApplicationLimitAlert = ({ isOpen, onClose }: ApplicationLimitAlertProps) => {
  const { t } = useTranslation()

  return (
    <Alert
      isOpen={isOpen}
      tone='warning'
      icon={Layers}
      title={t('applications.myApplications.limitAlert.title')}
      description={t('applications.myApplications.limitAlert.description', { max: maxApplicationsCount })}
      confirmText={t('common.understood')}
      onConfirm={onClose}
      onClose={onClose}
    />
  )
}

export default ApplicationLimitAlert
