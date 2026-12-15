import { Pencil } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import TruncatedText from 'src/core/components/tooltips/TruncatedText.tsx'
import SegmentedSwitch from 'src/core/components/switchers/SegmentedSwitch.tsx'
import Button from 'src/core/components/buttons/Button.tsx'
import useApplicationCard from 'src/modules/applications/hooks/useApplicationCard.ts'
import {
  statusActionButtonClassNames,
  statusActionIcons,
  statusActionTranslations,
  statusLabels,
  statusTagClassNames
} from 'src/modules/applications/helpers/myApplications.ts'
import ApplicationLifetimeRing from 'src/modules/applications/views/ApplicationLifetimeRing.tsx'
import ApplicationImageGallery from 'src/modules/applications/views/ApplicationImageGallery.tsx'
import ApplicationStatusBadge from 'src/modules/applications/views/ApplicationStatusBadge.tsx'
import { type ApplicationCardProps, ApplicationStatusAction } from 'src/modules/applications/types'

const ApplicationCard = ({ application, currency, onCurrencyChange, onStatusAction, className, ...props }: ApplicationCardProps) => {
  const {
    t,
    id,
    status,
    title,
    imageUrls,
    year,
    dealType,
    specs,
    isPriceNegotiable,
    PlaceholderIcon,
    price,
    isConvertible,
    hasPrice,
    currencySwitchOptions,
    canDisable,
    lifetime,
    showEditUnavailable
  } = useApplicationCard(application, currency)
  const statusTagClassName = statusTagClassNames[status]
  const statusActions = [
    { action: ApplicationStatusAction.Disable, icon: statusActionIcons[ApplicationStatusAction.Disable], isEnabled: canDisable },
    { action: ApplicationStatusAction.Delete, icon: statusActionIcons[ApplicationStatusAction.Delete], isEnabled: true }
  ]

  return (
    <article
      className={cn(
        'group flex animate-fade-up flex-col overflow-hidden rounded-xl border bg-card/60 shadow-soft md:flex-row',
        'transition-[border-color,box-shadow] duration-300 ease-fluid hover:border-primary/40 hover:shadow-glow',
        className
      )}
      {...props}
    >
      <div className='relative aspect-video shrink-0 overflow-hidden bg-muted md:aspect-auto md:min-h-52 md:w-72'>
        {imageUrls.length > 0
          ? <ApplicationImageGallery images={imageUrls} alt={title} className='absolute inset-0' />
          : (
            <div className='absolute inset-0 flex items-center justify-center bg-linear-to-br from-primary/15 via-transparent to-neon/15'>
              <PlaceholderIcon aria-hidden='true' strokeWidth={1.25} className='size-16 text-primary/60' />
            </div>
          )}
        <div className='pointer-events-none absolute top-2.5 left-2.5 flex flex-col items-start gap-1.5'>
          <span className='rounded-full bg-primary/90 px-2.5 py-0.5 text-2xs font-medium text-primary-foreground shadow-soft backdrop-blur'>
            {dealType}
          </span>
          {statusTagClassName && (
            <span
              key={status}
              className={cn('animate-fade-in rounded-full px-2.5 py-0.5 text-2xs font-medium shadow-soft backdrop-blur', statusTagClassName)}
            >
              {t(statusLabels[status])}
            </span>
          )}
        </div>
      </div>

      <div className='flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5'>
        <div className='flex items-start justify-between gap-3'>
          <div className='flex min-w-0 items-center gap-2'>
            <h3 className='min-w-0 text-lg font-semibold'><TruncatedText text={title} /></h3>
            <span className='shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums'>{year}</span>
          </div>
          <div className='flex shrink-0 items-center gap-2'>
            {lifetime && <ApplicationLifetimeRing lifetime={lifetime} />}
            <ApplicationStatusBadge status={status} />
          </div>
        </div>

        <dl className='grid grid-cols-1 gap-x-4 gap-y-3 xs:grid-cols-2 lg:grid-cols-3'>
          {specs.map(({ key, icon: Icon, label, value, swatch }) => (
            <div key={key} className='flex min-w-0 items-center gap-2.5'>
              <span className='flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary [&_svg]:size-4'>
                <Icon aria-hidden='true' />
              </span>
              <div className='min-w-0 flex-1'>
                <dt><TruncatedText text={label} className='text-2xs text-muted-foreground' /></dt>
                <dd className='flex items-center gap-1.5 text-sm font-medium'>
                  {swatch && (
                    <span
                      aria-hidden='true'
                      className='size-2.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.2)]'
                      style={{ backgroundColor: swatch }}
                    />
                  )}
                  <TruncatedText text={value} />
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div className='flex shrink-0 flex-col gap-3 border-t bg-muted/20 p-4 sm:p-5 md:w-60 md:justify-between md:border-t-0 md:border-l'>
        <div className='flex items-start justify-between gap-3'>
          <div className='min-w-0 space-y-0.5'>
            <p className='text-2xs font-medium tracking-futuristic text-muted-foreground uppercase'>{t('applications.myApplications.price')}</p>
            <p key={price} className='animate-fade-in truncate text-lg font-bold text-gradient'>
              {price ?? t('applications.myApplications.negotiable')}
            </p>
            {hasPrice && isPriceNegotiable && (
              <p className='text-2xs text-muted-foreground'>{t('applications.myApplications.negotiable')}</p>
            )}
          </div>
          <SegmentedSwitch
            name={`currency-${id}`}
            label={t('applications.fields.currency')}
            value={currency}
            options={currencySwitchOptions}
            disabled={!isConvertible}
            className='h-8 short:h-8'
            onValueChange={(value) => onCurrencyChange(id, value)}
          />
        </div>
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            size='sm'
            leftIcon={<Pencil aria-hidden='true' />}
            className='min-w-0 flex-1 px-3'
            onClick={showEditUnavailable}
          >
            <span className='truncate'>{t('applications.myApplications.actions.edit.label')}</span>
          </Button>
          {statusActions.map(({ action, icon: Icon, isEnabled }) => {
            const label = t(`${statusActionTranslations[action]}.label`)

            return (
              <Button
                key={action}
                variant='ghost'
                size='icon'
                disabled={!isEnabled}
                aria-label={label}
                title={label}
                className={cn('size-9 border [&_svg]:size-4', statusActionButtonClassNames[action])}
                onClick={() => onStatusAction(id, action)}
              >
                <Icon aria-hidden='true' />
              </Button>
            )
          })}
        </div>
      </div>
    </article>
  )
}

export default ApplicationCard
