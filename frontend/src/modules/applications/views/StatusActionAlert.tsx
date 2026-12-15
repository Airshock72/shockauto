import { useTranslation } from 'react-i18next'
import Alert from 'src/core/components/alerts/Alert.tsx'
import { statusActionIcons, statusActionTranslations } from 'src/modules/applications/helpers/myApplications.ts'
import { ApplicationStatusAction, type StatusActionAlertProps } from 'src/modules/applications/types'

const StatusActionAlert = ({ statusChange, isOpen, loading, onConfirm, onClose, onAfterClose }: StatusActionAlertProps) => {
  const { t } = useTranslation()
  const action = statusChange?.action ?? ApplicationStatusAction.Disable
  const translationKey = statusActionTranslations[action]

  return (
    <Alert
      isOpen={isOpen}
      tone={action === ApplicationStatusAction.Delete ? 'destructive' : 'warning'}
      icon={statusActionIcons[action]}
      title={t(`${translationKey}.alertTitle`)}
      description={t(`${translationKey}.alertDescription`)}
      confirmText={t('common.yes')}
      cancelText={t('common.no')}
      loading={loading}
      onConfirm={onConfirm}
      onClose={onClose}
      onAfterClose={onAfterClose}
    />
  )
}

export default StatusActionAlert
