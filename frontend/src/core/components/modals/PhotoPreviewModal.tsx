import { ChevronLeft, ChevronRight, Images } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from 'src/core/lib/utils'
import Modal from 'src/core/components/modals/Modal.tsx'
import usePhotoPreview from 'src/core/hooks/modals/usePhotoPreview.ts'
import type { PhotoPreviewModalProps } from 'src/core/types/fileDropzone.ts'

const navClassName = cn(
  'absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border bg-card/80 text-foreground shadow-soft outline-none backdrop-blur-md',
  'transition-[background-color,color,scale] duration-300 ease-spring hover:scale-110 hover:bg-primary hover:text-primary-foreground active:scale-95',
  'focus-visible:ring-4 focus-visible:ring-primary/20 [&_svg]:size-5'
)

const PhotoPreviewModal = ({ isOpen, files, index, onIndexChange, onClose }: PhotoPreviewModalProps) => {
  const { t } = useTranslation()
  const { canNavigate, showPrevious, showNext } = usePhotoPreview({ isOpen, index, total: files.length, onIndexChange })
  const current = files[index]

  return (
    <Modal
      isOpen={isOpen && Boolean(current)}
      title={t('fileDropzone.preview')}
      description={t('fileDropzone.previewCounter', { index: index + 1, total: files.length })}
      icon={Images}
      onClose={onClose}
      className='h-[calc(100dvh-2rem)] max-h-none max-w-[calc(100vw-2rem)] sm:h-[calc(100dvh-3rem)] sm:max-w-[calc(100vw-3rem)]'
    >
      {current &&
        <div className='flex h-full min-h-0 flex-col gap-4'>
          <div className='relative flex min-h-0 flex-1 items-center justify-center'>
            <img
              key={current.id}
              src={current.previewUrl}
              alt={current.file.name}
              className='max-h-full max-w-full animate-scale-in rounded-xl object-contain shadow-elevated'
            />
            {canNavigate && (
              <>
                <button type='button' aria-label={t('fileDropzone.previous')} onClick={showPrevious} className={cn(navClassName, 'left-0')}>
                  <ChevronLeft aria-hidden='true' />
                </button>
                <button type='button' aria-label={t('fileDropzone.next')} onClick={showNext} className={cn(navClassName, 'right-0')}>
                  <ChevronRight aria-hidden='true' />
                </button>
              </>
            )}
          </div>

          {canNavigate && (
            <ul className='flex shrink-0 justify-center gap-2'>
              {files.map((file, fileIndex) => (
                <li key={file.id}>
                  <button
                    type='button'
                    aria-label={t('fileDropzone.previewCounter', { index: fileIndex + 1, total: files.length })}
                    aria-current={fileIndex === index}
                    onClick={() => onIndexChange(fileIndex)}
                    className={cn(
                      'block size-14 overflow-hidden rounded-lg border-2 outline-none transition-[border-color,opacity,scale] duration-300 ease-spring',
                      'focus-visible:ring-4 focus-visible:ring-primary/20',
                      fileIndex === index ? 'scale-105 border-primary' : 'border-transparent opacity-60 hover:opacity-100'
                    )}
                  >
                    <img src={file.previewUrl} alt='' className='size-full object-cover' />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      }
    </Modal>
  )
}

export default PhotoPreviewModal
