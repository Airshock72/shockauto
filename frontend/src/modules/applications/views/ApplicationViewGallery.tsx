import { ChevronLeft, ChevronRight, Expand, Images } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import PhotoPreviewModal from 'src/core/components/modals/PhotoPreviewModal.tsx'
import useApplicationViewGallery from 'src/modules/applications/hooks/useApplicationViewGallery.ts'
import FavouriteButton from 'src/modules/favourites/views/FavouriteButton.tsx'
import type { ApplicationViewGalleryProps } from 'src/modules/applications/types'

const arrowClassName = cn(
  'absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full outline-none',
  'border border-white/20 bg-black/40 text-white shadow-soft backdrop-blur-md',
  'transition-[opacity,scale,background-color,translate] duration-300 ease-fluid',
  'pointer-fine:opacity-0 group-hover/gallery:opacity-100 hover:scale-110 hover:bg-primary focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white/80 active:scale-95',
  'disabled:pointer-events-none disabled:opacity-0 [&_svg]:size-5'
)

const badgeClassName = 'flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white tabular-nums shadow-soft backdrop-blur'

const ApplicationViewGallery = ({ applicationId, images, alt, dealType, PlaceholderIcon }: ApplicationViewGalleryProps) => {
  const {
    t,
    containerRef,
    thumbnailsRef,
    activeIndex,
    dragOffset,
    isDragging,
    isViewerOpen,
    hasMultiple,
    isFirst,
    isLast,
    goTo,
    goPrevious,
    goNext,
    openViewer,
    closeViewer,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown
  } = useApplicationViewGallery(images.length)
  const hasImages = images.length > 0

  return (
    <div className='flex flex-col gap-3'>
      <div className='relative aspect-[4/3] overflow-hidden rounded-xl bg-muted sm:aspect-video'>
        {hasImages
          ? (
            <div
              ref={containerRef}
              role='region'
              aria-roledescription='carousel'
              aria-label={t('applications.myApplications.gallery.label')}
              tabIndex={hasMultiple ? 0 : -1}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={cn(
                'group/gallery absolute inset-0 overflow-hidden outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
                hasMultiple && 'touch-pan-y',
                hasMultiple && (isDragging ? 'cursor-grabbing' : 'cursor-grab')
              )}
            >
              <div
                className={cn('flex size-full', !isDragging && 'transition-transform duration-700 ease-fluid')}
                style={{ transform: `translateX(calc(${-activeIndex * 100}% + ${dragOffset}px))` }}
              >
                {images.map((src, index) => {
                  const isActive = index === activeIndex

                  return (
                    <div
                      key={src}
                      aria-hidden={!isActive}
                      aria-roledescription='slide'
                      className='relative size-full shrink-0 overflow-hidden'
                    >
                      <img
                        src={src}
                        alt={alt}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding='async'
                        draggable={false}
                        className={cn(
                          'size-full object-cover transition-[scale,opacity,filter] duration-700 ease-fluid',
                          isActive ? 'scale-100 opacity-100' : 'scale-110 opacity-40 blur-[2px]'
                        )}
                      />
                    </div>
                  )
                })}
              </div>

              <div aria-hidden='true' className='pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-black/45 to-transparent' />
              <div aria-hidden='true' className='pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/50 to-transparent' />

              {hasMultiple && (
                <>
                  <button
                    type='button'
                    disabled={isFirst}
                    onClick={goPrevious}
                    aria-label={t('applications.myApplications.gallery.previous')}
                    className={cn(arrowClassName, 'left-3 pointer-fine:-translate-x-2 group-hover/gallery:translate-x-0')}
                  >
                    <ChevronLeft aria-hidden='true' />
                  </button>
                  <button
                    type='button'
                    disabled={isLast}
                    onClick={goNext}
                    aria-label={t('applications.myApplications.gallery.next')}
                    className={cn(arrowClassName, 'right-3 pointer-fine:translate-x-2 group-hover/gallery:translate-x-0')}
                  >
                    <ChevronRight aria-hidden='true' />
                  </button>
                </>
              )}

              <button
                type='button'
                onClick={openViewer}
                aria-label={t('applications.myApplications.gallery.view')}
                className={cn(
                  'absolute right-3 bottom-3 z-10 flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white outline-none backdrop-blur-md',
                  'transition-[scale,background-color] duration-300 ease-fluid hover:scale-110 hover:bg-primary active:scale-95',
                  'focus-visible:ring-2 focus-visible:ring-white/80 [&_svg]:size-4.5'
                )}
              >
                <Expand aria-hidden='true' />
              </button>
            </div>
          )
          : (
            <div className='absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br from-primary/15 via-transparent to-neon/15'>
              <PlaceholderIcon aria-hidden='true' strokeWidth={1.1} className='size-24 text-primary/60' />
              <p className='text-sm text-muted-foreground'>{t('applications.view.noImages')}</p>
            </div>
          )}

        <span className='pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground shadow-soft backdrop-blur'>
          {dealType}
        </span>
        {hasMultiple && (
          <span key={activeIndex} className={cn(badgeClassName, 'pointer-events-none absolute top-3 right-3 z-10 animate-fade-in')}>
            <Images aria-hidden='true' className='size-3.5' />
            {t('applications.myApplications.gallery.counter', { current: activeIndex + 1, total: images.length })}
          </span>
        )}
        <FavouriteButton
          applicationId={applicationId}
          className='absolute bottom-3 left-3 z-20 border-white/70 bg-white/90 text-neutral-900 shadow-soft hover:bg-white'
        />
      </div>

      {hasMultiple && (
        <div
          ref={thumbnailsRef}
          role='group'
          aria-label={t('applications.view.thumbnails')}
          className='flex snap-x gap-2.5 overflow-x-auto scroll-smooth px-0.5 py-1 [scrollbar-width:thin]'
        >
          {images.map((src, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={src}
                type='button'
                onClick={() => goTo(index)}
                aria-label={t('applications.myApplications.gallery.showImage', { index: index + 1 })}
                aria-current={isActive || undefined}
                className={cn(
                  'group/thumb relative aspect-[4/3] w-24 shrink-0 snap-center overflow-hidden rounded-xl outline-none sm:w-28',
                  'ring-offset-2 ring-offset-background transition-[opacity,box-shadow,scale,translate] duration-300 ease-fluid',
                  'focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
                  isActive
                    ? 'opacity-100 shadow-glow ring-2 ring-primary'
                    : 'opacity-45 hover:-translate-y-0.5 hover:opacity-90 hover:ring-2 hover:ring-primary/40'
                )}
              >
                <img
                  src={src}
                  alt=''
                  loading='lazy'
                  decoding='async'
                  draggable={false}
                  className={cn(
                    'size-full object-cover transition-[scale,filter] duration-500 ease-fluid',
                    isActive ? 'scale-105' : 'grayscale-[35%] group-hover/thumb:scale-110 group-hover/thumb:grayscale-0'
                  )}
                />
                {isActive && (
                  <span aria-hidden='true' className='absolute inset-x-3 bottom-1.5 h-1 animate-scale-in rounded-full bg-primary shadow-[0_0_10px_var(--primary)]' />
                )}
              </button>
            )
          })}
        </div>
      )}

      {hasImages && (
        <PhotoPreviewModal
          isOpen={isViewerOpen}
          photos={images.map((src) => ({ id: src, src, alt }))}
          index={activeIndex}
          onIndexChange={goTo}
          onClose={closeViewer}
        />
      )}
    </div>
  )
}

export default ApplicationViewGallery
