import { ArrowLeft, CalendarDays, Copy, Eye, FileText, Hash, ListChecks, MapPin, Pencil, Phone, PhoneCall, SearchX, ShieldCheck, ShieldX, Tag, UserRound } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import Card from 'src/core/components/cards/Card.tsx'
import Button from 'src/core/components/buttons/Button.tsx'
import TruncatedText from 'src/core/components/tooltips/TruncatedText.tsx'
import SegmentedSwitch from 'src/core/components/switchers/SegmentedSwitch.tsx'
import YoutubeIcon from 'src/core/components/icons/YoutubeIcon.tsx'
import useApplicationView from 'src/modules/applications/hooks/useApplicationView.ts'
import {
  getDetailTileClassNames,
  getEvenColSpanClassName,
  getTileRevealDelay,
  getYoutubeEmbedUrl
} from 'src/modules/applications/helpers/applicationView.ts'
import ApplicationViewGallery from 'src/modules/applications/views/ApplicationViewGallery.tsx'
import ApplicationViewTile from 'src/modules/applications/views/ApplicationViewTile.tsx'
import ApplicationViewSkeleton from 'src/modules/applications/views/ApplicationViewSkeleton.tsx'
import ApplicationLifetimeInfo from 'src/modules/applications/views/ApplicationLifetimeInfo.tsx'
import ApplicationStatusBadge from 'src/modules/applications/views/ApplicationStatusBadge.tsx'
import { editButtonClassName } from 'src/modules/applications/helpers/myApplications.ts'

const ApplicationView = () => {
  const {
    t,
    item,
    isLoading,
    isNotFound,
    PlaceholderIcon,
    currency,
    price,
    hasPrice,
    isConvertible,
    currencySwitchOptions,
    isPhoneVisible,
    setCurrency,
    showPhone,
    copyId,
    goBack,
    openMyApplications,
    openEdit
  } = useApplicationView()
  const isLastInfoTileWide = item !== null && (item.highlights.length + (item.isCustomsCleared === null ? 0 : 1)) % 2 === 1
  const detailTiles = item && getDetailTileClassNames(Boolean(item.description), Boolean(item.youtubeVideoId))
  let revealIndex = 0
  const nextReveal = () => ({ animationDelay: getTileRevealDelay(revealIndex++) })

  return (
    <main className='container flex-1 py-6 md:py-10'>
      <div className='mx-auto w-full max-w-7xl space-y-5'>
        <Button
          variant='ghost'
          size='sm'
          leftIcon={<ArrowLeft aria-hidden='true' />}
          className='-ml-2 text-muted-foreground hover:[&_svg]:-translate-x-0.5 [&_svg]:transition-transform'
          onClick={goBack}
        >
          {t('applications.view.back')}
        </Button>

        {isLoading && (
          <div role='status' aria-live='polite' aria-busy='true'>
            <span className='sr-only'>{t('common.loading')}</span>
            <ApplicationViewSkeleton />
          </div>
        )}

        {!isLoading && (isNotFound || !item) && (
          <Card className='neon-edge flex animate-fade-up flex-col items-center gap-4 px-6 py-16 text-center'>
            <span className='flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive'>
              <SearchX aria-hidden='true' className='size-8' />
            </span>
            <div className='space-y-1'>
              <h1 className='text-lg font-semibold'>{t('applications.view.notFound.title')}</h1>
              <p className='text-sm text-muted-foreground'>{t('applications.view.notFound.description')}</p>
            </div>
            <Button variant='primary' leftIcon={<FileText aria-hidden='true' />} onClick={openMyApplications}>
              {t('applications.view.notFound.action')}
            </Button>
          </Card>
        )}

        {!isLoading && item && detailTiles && (
          <>
            <ApplicationViewTile className='flex-col gap-3 sm:flex-row sm:items-center sm:justify-between' style={nextReveal()}>
              <div className='min-w-0 space-y-2'>
                <div className='flex flex-wrap items-center gap-2'>
                  <h1 className='min-w-0 text-display-sm font-bold'><TruncatedText text={item.title} /></h1>
                  <span className='shrink-0 rounded-lg bg-primary/10 px-2.5 py-0.5 text-sm font-semibold text-primary tabular-nums'>{item.year}</span>
                  {item.trimLevel && (
                    <span className='shrink-0 rounded-lg border bg-card/70 px-2.5 py-0.5 text-sm font-medium text-muted-foreground'>{item.trimLevel}</span>
                  )}
                  {item.isOwner && (
                    <Button
                      variant='ghost'
                      size='sm'
                      leftIcon={<Pencil aria-hidden='true' />}
                      className={cn('shrink-0 border px-3 hover:[&_svg]:scale-110 [&_svg]:transition-transform', editButtonClassName)}
                      onClick={openEdit}
                    >
                      {t('applications.myApplications.actions.edit.label')}
                    </Button>
                  )}
                </div>
                <div className='flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground'>
                  <span className='inline-flex min-w-0 items-center gap-1.5'>
                    <Hash aria-hidden='true' className='size-3.5 shrink-0 text-primary' />
                    <span className='sr-only'>{t('applications.view.idLabel')}</span>
                    <span className='truncate font-mono text-foreground/80'>{item.id}</span>
                    <button
                      type='button'
                      onClick={copyId}
                      aria-label={t('applications.view.copyId')}
                      title={t('applications.view.copyId')}
                      className='flex size-6 shrink-0 items-center justify-center rounded-md outline-none transition-[background-color,color,scale] duration-200 ease-fluid hover:bg-primary/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring active:scale-90'
                    >
                      <Copy aria-hidden='true' className='size-3.5' />
                    </button>
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <CalendarDays aria-hidden='true' className='size-3.5 text-primary' />
                    {t('applications.view.published', { date: item.publishedAt })}
                  </span>
                </div>
              </div>
              {item.isOwner && (
                <div className='flex min-w-0 shrink-0 flex-wrap items-center gap-3'>
                  {item.lifetime && <ApplicationLifetimeInfo lifetime={item.lifetime} expiresAt={item.expiresAt} />}
                  <ApplicationStatusBadge status={item.status} />
                </div>
              )}
            </ApplicationViewTile>

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12'>
              <ApplicationViewTile className='p-2 sm:col-span-2 sm:p-2 lg:col-span-8' style={nextReveal()}>
                <ApplicationViewGallery
                  applicationId={item.id}
                  images={item.imageUrls}
                  alt={item.title}
                  dealType={item.dealType}
                  PlaceholderIcon={PlaceholderIcon}
                />
              </ApplicationViewTile>

              <div className='grid content-start gap-3 sm:col-span-2 sm:grid-cols-2 lg:col-span-4 lg:flex lg:flex-col'>
                <ApplicationViewTile
                  icon={Tag}
                  title={t('applications.myApplications.price')}
                  aside={(
                    <SegmentedSwitch
                      name={`currency-${item.id}`}
                      label={t('applications.fields.currency')}
                      value={currency}
                      options={currencySwitchOptions}
                      disabled={!isConvertible}
                      className='h-7 short:h-7 [&_button]:min-w-8 [&_button]:px-2 [&_button]:text-xs'
                      onValueChange={setCurrency}
                    />
                  )}
                  className='group overflow-hidden bg-linear-to-br from-card/70 to-primary/10'
                  style={nextReveal()}
                >
                  <span aria-hidden='true' className='pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-primary/20 opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-100' />
                  <div className='relative flex flex-wrap items-center gap-x-2 gap-y-1'>
                    <p key={price} className='min-w-0 animate-fade-in truncate text-display-sm leading-tight font-bold tracking-tight text-gradient tabular-nums'>
                      {price ?? t('applications.myApplications.negotiable')}
                    </p>
                    {hasPrice && item.isPriceNegotiable && (
                      <span className='inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary'>
                        {t('applications.myApplications.negotiable')}
                      </span>
                    )}
                  </div>
                </ApplicationViewTile>

                <ApplicationViewTile className='gap-3' style={nextReveal()}>
                  <div className='flex items-center gap-3'>
                    <span className='flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-neon text-primary-foreground shadow-glow'>
                      <UserRound aria-hidden='true' className='size-5' />
                    </span>
                    <div className='min-w-0 flex-1'>
                      <p className='text-sm font-semibold'><TruncatedText text={item.contactName} /></p>
                      <p className='flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums'>
                        <Phone aria-hidden='true' className='size-3.5 shrink-0' />
                        <span key={String(isPhoneVisible)} className='animate-fade-in'>{isPhoneVisible ? item.phone : item.maskedPhone}</span>
                      </p>
                    </div>
                  </div>
                  {isPhoneVisible
                    ? (
                      <a
                        href={item.phoneHref}
                        className='inline-flex h-9 w-full animate-fade-in items-center justify-center gap-2 rounded-lg bg-success text-sm font-medium text-success-foreground shadow-soft outline-none transition-[background-color,transform] duration-200 ease-fluid hover:bg-success/90 focus-visible:ring-4 focus-visible:ring-success/30 active:scale-[0.98]'
                      >
                        <PhoneCall aria-hidden='true' className='size-4' />
                        {t('applications.view.call')}
                      </a>
                    )
                    : (
                      <Button variant='primary' size='sm' fullWidth leftIcon={<Eye aria-hidden='true' />} onClick={showPhone}>
                        {t('applications.view.showPhone')}
                      </Button>
                    )}
                </ApplicationViewTile>

                <dl className='grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-4 lg:flex-1 lg:auto-rows-fr lg:grid-cols-2'>
                  <ApplicationViewTile className='col-span-2 flex-row items-center gap-2.5 p-3 sm:p-3' style={nextReveal()}>
                    <span className='flex size-9 shrink-0 items-center justify-center rounded-xl bg-info/10 text-info'>
                      <MapPin aria-hidden='true' className='size-4' />
                    </span>
                    <div className='min-w-0'>
                      <dt><TruncatedText text={t('applications.view.sections.location')} className='text-2xs text-muted-foreground' /></dt>
                      <dd className='text-sm font-semibold'><TruncatedText text={item.location} /></dd>
                    </div>
                  </ApplicationViewTile>

                  {item.isCustomsCleared !== null && (
                    <ApplicationViewTile className='flex-row items-center gap-2.5 p-3 sm:p-3' style={nextReveal()}>
                      <span
                        className={cn(
                          'flex size-9 shrink-0 items-center justify-center rounded-xl',
                          item.isCustomsCleared ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                        )}
                      >
                        {item.isCustomsCleared ? <ShieldCheck aria-hidden='true' className='size-4' /> : <ShieldX aria-hidden='true' className='size-4' />}
                      </span>
                      <div className='min-w-0'>
                        <dt><TruncatedText text={t('applications.fields.customsCleared')} className='text-2xs text-muted-foreground' /></dt>
                        <dd className={cn('text-sm font-semibold', item.isCustomsCleared ? 'text-success' : 'text-warning')}>
                          {t(item.isCustomsCleared ? 'applications.answers.yes' : 'applications.answers.no')}
                        </dd>
                      </div>
                    </ApplicationViewTile>
                  )}

                  {item.highlights.map(({ key, icon: Icon, label, value, toneClassName }, index) => (
                    <ApplicationViewTile
                      key={key}
                      className={cn(
                        'group/highlight flex-row items-center gap-2.5 p-3 sm:p-3',
                        isLastInfoTileWide && index === item.highlights.length - 1 && 'col-span-2 sm:col-span-1 lg:col-span-2'
                      )}
                      style={nextReveal()}
                    >
                      <span
                        className={cn(
                          'flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br [&_svg]:size-4',
                          'transition-[scale,rotate] duration-500 ease-spring group-hover/highlight:scale-110 group-hover/highlight:-rotate-6',
                          toneClassName
                        )}
                      >
                        <Icon aria-hidden='true' />
                      </span>
                      <div className='min-w-0'>
                        <dt><TruncatedText text={label} className='text-2xs text-muted-foreground' /></dt>
                        <dd className='text-sm font-bold tabular-nums'><TruncatedText text={value} /></dd>
                      </div>
                    </ApplicationViewTile>
                  ))}
                </dl>
              </div>

              {item.specGroups.map(({ key, title, icon, specs }) => (
                <ApplicationViewTile
                  key={key}
                  icon={icon}
                  title={title}
                  className={cn('sm:col-span-2', getEvenColSpanClassName(item.specGroups.length))}
                  style={nextReveal()}
                >
                  <dl>
                    {specs.map(({ key: specKey, icon: Icon, label, value, swatch }) => (
                      <div
                        key={specKey}
                        className='group/row -mx-2 flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 transition-colors duration-200 hover:bg-primary/5'
                      >
                        <dt className='flex min-w-0 shrink items-center gap-2 text-sm text-muted-foreground'>
                          <Icon aria-hidden='true' className='size-4 shrink-0 transition-colors duration-200 group-hover/row:text-primary' />
                          <TruncatedText text={label} />
                        </dt>
                        <span aria-hidden='true' className='min-w-4 flex-1 translate-y-1 border-b border-dashed border-border' />
                        <dd className='flex max-w-[55%] shrink-0 items-center gap-1.5 text-sm font-semibold'>
                          {swatch && (
                            <span
                              aria-hidden='true'
                              className='size-3 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.2)]'
                              style={{ backgroundColor: swatch }}
                            />
                          )}
                          <TruncatedText text={value} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </ApplicationViewTile>
              ))}

              <ApplicationViewTile
                icon={ListChecks}
                title={t('applications.view.sections.features')}
                aside={item.features.length > 0 && (
                  <span className='shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-2xs font-medium text-primary tabular-nums'>
                    {t('applications.view.featuresCount', { count: item.features.length })}
                  </span>
                )}
                className={detailTiles.features}
                style={nextReveal()}
              >
                {item.features.length > 0
                  ? (
                    <ul className='flex flex-wrap gap-2'>
                      {item.features.map(({ key, label, icon: Icon }) => (
                        <li
                          key={key}
                          className='inline-flex items-center gap-1.5 rounded-full bg-muted/60 py-1 pr-3 pl-1 text-sm font-medium transition-colors duration-300 ease-fluid hover:bg-success/10 hover:text-success'
                        >
                          <span className='flex size-6 items-center justify-center rounded-full bg-success/15 text-success [&_svg]:size-3.5'>
                            <Icon aria-hidden='true' />
                          </span>
                          {label}
                        </li>
                      ))}
                    </ul>
                  )
                  : <p className='text-sm text-muted-foreground'>{t('applications.view.noFeatures')}</p>}
              </ApplicationViewTile>

              {item.description && (
                <ApplicationViewTile icon={FileText} title={t('applications.view.sections.description')} className={detailTiles.description} style={nextReveal()}>
                  <p className='text-sm leading-relaxed break-words whitespace-pre-line text-foreground/90'>{item.description}</p>
                </ApplicationViewTile>
              )}

              {item.youtubeVideoId && (
                <ApplicationViewTile icon={YoutubeIcon} title={t('applications.view.sections.video')} className={detailTiles.video} style={nextReveal()}>
                  <div className='aspect-video overflow-hidden rounded-xl bg-black'>
                    <iframe
                      src={getYoutubeEmbedUrl(item.youtubeVideoId)}
                      title={t('applications.view.videoTitle')}
                      loading='lazy'
                      allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                      allowFullScreen
                      referrerPolicy='strict-origin-when-cross-origin'
                      className='size-full'
                    />
                  </div>
                </ApplicationViewTile>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default ApplicationView
