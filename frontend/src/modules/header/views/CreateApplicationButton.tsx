import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import Button from 'src/core/components/buttons/Button.tsx'
import useApplicationCreateLauncher from 'src/modules/applications/hooks/useApplicationCreateLauncher.ts'
import ApplicationLimitAlert from 'src/modules/applications/views/ApplicationLimitAlert.tsx'
import type { CreateApplicationButtonProps } from 'src/modules/header/types'

const CreateApplicationButton = ({ compact = false }: CreateApplicationButtonProps) => {
  const { t } = useTranslation()
  const { isChecking, isLimitAlertOpen, openCreate, closeLimitAlert } = useApplicationCreateLauncher()

  const label = t('header.createApplication')

  return (
    <>
      {compact
        ? <Button variant='primary' size='icon' loading={isChecking} aria-label={label} title={label} onClick={openCreate}>
          {!isChecking && <Plus aria-hidden='true' />}
        </Button>
        : <Button variant='primary' size='sm' leftIcon={<Plus />} loading={isChecking} onClick={openCreate}>
          {label}
        </Button>
      }

      <ApplicationLimitAlert isOpen={isLimitAlertOpen} onClose={closeLimitAlert} />
    </>
  )
}

export default CreateApplicationButton
