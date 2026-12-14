import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FileText, Plus } from 'lucide-react'
import Card from 'src/core/components/cards/Card.tsx'
import Button from 'src/core/components/buttons/Button.tsx'
import useMyApplications from 'src/modules/applications/hooks/useMyApplications.ts'
import { getCardRevealDelay, skeletonCardCount } from 'src/modules/applications/helpers/myApplications.ts'
import ApplicationCard from 'src/modules/applications/views/ApplicationCard.tsx'
import ApplicationCardSkeleton from 'src/modules/applications/views/ApplicationCardSkeleton.tsx'
import StatusTabs from 'src/modules/applications/views/StatusTabs.tsx'
import StatusActionAlert from 'src/modules/applications/views/StatusActionAlert.tsx'

const MyApplications = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const {
    applications,
    isLoading,
    statusTabs,
    activeStatus,
    setActiveStatus,
    getCurrency,
    setCurrency,
    statusChange,
    isStatusAlertOpen,
    isChangingStatus,
    openStatusAlert,
    closeStatusAlert,
    clearStatusChange,
    confirmStatusChange
  } = useMyApplications()
  const isEmpty = !isLoading && applications.length === 0

  const goToCreate = () => navigate('/applications/create')

  return (
    <main className='container flex-1 py-8 md:py-12'>
      <Card className='neon-edge relative mx-auto w-full max-w-7xl animate-fade-up overflow-hidden p-0 sm:p-0'>
        <div className='bg-muted/30'>
          <header className='flex flex-col gap-4 border-b px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6'>
            <div className='flex min-w-0 items-center gap-3'>
              <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                <FileText aria-hidden='true' className='size-5' />
              </span>
              <div className='min-w-0 space-y-0.5'>
                <h1 className='text-display-sm font-bold'>{t('applications.myApplications.title')}</h1>
                <p className='text-sm text-muted-foreground'>
                  {isLoading
                    ? t('applications.myApplications.subtitle')
                    : t('applications.myApplications.count', { count: applications.length })}
                </p>
              </div>
            </div>
            <Button variant='primary' leftIcon={<Plus />} onClick={goToCreate} className='w-full sm:w-auto'>
              {t('applications.myApplications.create')}
            </Button>
          </header>

          <StatusTabs value={activeStatus} options={statusTabs} onChange={setActiveStatus} />
        </div>

        <div className='p-4 sm:p-8'>
          {isLoading && (
            <div role='status' aria-live='polite' aria-busy='true' className='space-y-4'>
              <span className='sr-only'>{t('common.loading')}</span>
              {Array.from({ length: skeletonCardCount }, (_, index) => <ApplicationCardSkeleton key={index} />)}
            </div>
          )}

          {isEmpty && (
            <div className='flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-16 text-center'>
              <span className='flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary'>
                <FileText aria-hidden='true' className='size-7' />
              </span>
              <div className='space-y-1'>
                <h2 className='text-base font-semibold'>{t('applications.myApplications.empty')}</h2>
                <p className='text-sm text-muted-foreground'>{t('applications.myApplications.emptyDescription')}</p>
              </div>
            </div>
          )}

          {!isLoading && !isEmpty && (
            <ul className='space-y-4'>
              {applications.map((application, index) => (
                <li key={application.id}>
                  <ApplicationCard
                    application={application}
                    currency={getCurrency(application)}
                    onCurrencyChange={setCurrency}
                    onStatusAction={openStatusAlert}
                    style={{ animationDelay: getCardRevealDelay(index) }}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>

      <StatusActionAlert
        statusChange={statusChange}
        isOpen={isStatusAlertOpen}
        loading={isChangingStatus}
        onConfirm={confirmStatusChange}
        onClose={closeStatusAlert}
        onAfterClose={clearStatusChange}
      />
    </main>
  )
}

export default MyApplications
