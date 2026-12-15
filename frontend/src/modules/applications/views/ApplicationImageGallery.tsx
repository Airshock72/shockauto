import { ChevronLeft, ChevronRight, Eye, Images } from 'lucide-react'
import { cn } from 'src/core/lib/utils'
import PhotoPreviewModal from 'src/core/components/modals/PhotoPreviewModal.tsx'
import useApplicationImageGallery from 'src/modules/applications/hooks/useApplicationImageGallery.ts'
import { galleryMaxDots } from 'src/modules/applications/helpers/myApplications.ts'
import type { ApplicationImageGalleryProps } from 'src/modules/applications/types'

const arrowClassName = cn(
  'absolute top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full outline-none',
  'bg-background/80 text-foreground shadow-soft backdrop-blur-md',
  'opacity-0 transition-[opacity,scale,background-color] duration-300 ease-fluid',
  'group-hover/gallery:opacity-100 hover:scale-110 hover:bg-background focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring active:scale-95',
  'pointer-coarse:hidden [&_svg]:size-4'
)

const viewButtonClassName = cn(
  'absolute right-2.5 bottom-2.5 z-10 flex size-8 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white outline-none backdrop-blur-md',
  'transition-[opacity,scale,background-color] duration-300 ease-fluid hover:scale-110 hover:bg-primary active:scale-95',
  'pointer-fine:opacity-0 group-hover/gallery:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white/80 [&_svg]:size-4'
)

const ApplicationImageGallery = ({ images, alt, className }: ApplicationImageGalleryProps) => {
  const {
    t,
    containerRef,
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
  } = useApplicationImageGallery(images.length)

  return (
    <>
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
          'group/gallery overflow-hidden outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
          hasMultiple && 'touch-pan-y',
          hasMultiple && (isDragging ? 'cursor-grabbing' : 'cursor-grab'),
          className
        )}
      >
        <div
          className={cn('flex size-full', !isDragging && 'transition-transform duration-500 ease-fluid')}
          style={{ transform: `translateX(calc(${-activeIndex * 100}% + ${dragOffset}px))` }}
        >
          {images.map((src, index) => (
            <div
              key={src}
              aria-hidden={index !== activeIndex}
              aria-roledescription='slide'
              className='relative size-full shrink-0 overflow-hidden'
            >
              <img
                src={src}
                alt={alt}
                loading='lazy'
                decoding='async'
                draggable={false}
                className={cn(
                  'size-full object-cover transition-transform duration-700 ease-fluid',
                  !isDragging && 'group-hover:scale-105'
                )}
              />
            </div>
          ))}
        </div>

        {hasMultiple && (
          <>
            <div aria-hidden='true' className='pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-black/50 to-transparent' />

            <span className='pointer-events-none absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-2xs font-medium text-white tabular-nums backdrop-blur'>
              <Images aria-hidden='true' className='size-3' />
              {t('applications.myApplications.gallery.counter', { current: activeIndex + 1, total: images.length })}
            </span>

            {!isFirst && (
              <button type='button' onClick={goPrevious} aria-label={t('applications.myApplications.gallery.previous')} className={cn(arrowClassName, 'left-2.5')}>
                <ChevronLeft aria-hidden='true' />
              </button>
            )}
            {!isLast && (
              <button type='button' onClick={goNext} aria-label={t('applications.myApplications.gallery.next')} className={cn(arrowClassName, 'right-2.5')}>
                <ChevronRight aria-hidden='true' />
              </button>
            )}

            {images.length <= galleryMaxDots && (
              <div className='absolute inset-x-0 bottom-2.5 z-10 flex justify-center gap-1.5'>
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
                        'h-1.5 rounded-full outline-none transition-[width,background-color] duration-300 ease-fluid',
                        'focus-visible:ring-2 focus-visible:ring-white/80',
                        isActive ? 'w-5 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/85'
                      )}
                    />
                  )
                })}
              </div>
            )}
          </>
        )}

        <button type='button' onClick={openViewer} aria-label={t('applications.myApplications.gallery.view')} className={viewButtonClassName}>
          <Eye aria-hidden='true' />
        </button>
      </div>

      <PhotoPreviewModal
        isOpen={isViewerOpen}
        photos={images.map(src => ({ id: src, src, alt }))}
        index={activeIndex}
        onIndexChange={goTo}
        onClose={closeViewer}
      />
    </>
  )
}

export default ApplicationImageGallery
