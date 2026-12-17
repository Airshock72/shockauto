import { useId } from 'react'
import { CloudUpload } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from 'src/core/lib/utils'
import useFileDropzone from 'src/core/hooks/inputs/fileDropzone.ts'
import { defaultMaxFileSizeMb, imageAccept } from 'src/core/helpers/fileDropzone.ts'
import PhotoTile from 'src/core/components/inputs/PhotoTile.tsx'
import PhotoPreviewModal from 'src/core/components/modals/PhotoPreviewModal.tsx'
import type { FileDropzoneProps } from 'src/core/types/fileDropzone.ts'

const FileDropzone = ({
  name,
  label,
  value,
  maxFiles,
  maxFileSizeMb = defaultMaxFileSizeMb,
  accept = imageAccept,
  required = false,
  disabled = false,
  error,
  className,
  onValueChange
}: FileDropzoneProps) => {
  const { t } = useTranslation()
  const labelId = useId()
  const {
    inputRef,
    gridRef,
    isDragging,
    isLimitExceeded,
    isFull,
    previewIndex,
    isPreviewOpen,
    openPicker,
    removeFile,
    makeCover,
    openPreview,
    closePreview,
    changePreview,
    handleInputChange,
    handleDragEnter,
    handleDragOver,
    handleDragLeave,
    handleDrop
  } = useFileDropzone({ value, maxFiles, maxFileSizeMb, accept, disabled, onValueChange })

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className='flex items-center justify-between gap-3'>
        <span id={labelId} className='text-sm font-medium text-foreground short:text-xs'>
          {label}
          {required && <span aria-hidden='true' className='ml-0.5 text-destructive'>*</span>}
        </span>
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums transition-colors duration-300',
            isFull ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          )}
        >
          {value.length}/{maxFiles}
        </span>
      </div>

      <ul
        ref={gridRef}
        aria-labelledby={labelId}
        aria-required={required}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'grid grid-cols-2 gap-3 rounded-2xl p-1 transition-[background-color,box-shadow] duration-300 ease-fluid sm:grid-cols-3 lg:grid-cols-5',
          isDragging && 'bg-primary/5 shadow-[0_0_0_2px_var(--primary)]'
        )}
      >
        {value.map((file, index) => (
          <PhotoTile
            key={file.id}
            file={file}
            isCover={index === 0}
            disabled={disabled}
            onPreview={() => openPreview(index)}
            onMakeCover={() => makeCover(file.id)}
            onRemove={() => removeFile(file.id)}
          />
        ))}

        {!isFull && (
          <li data-dropzone-tile>
            <button
              type='button'
              disabled={disabled}
              onClick={openPicker}
              className={cn(
                'group/dropzone relative flex aspect-4/3 w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed px-3 text-center outline-none',
                'transition-[border-color,background-color,scale,box-shadow] duration-300 ease-fluid',
                'focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15',
                isDragging
                  ? 'scale-[1.03] border-primary bg-primary/10 shadow-glow'
                  : 'border-input bg-card/60 hover:border-primary/50 hover:bg-primary/5',
                'disabled:cursor-not-allowed disabled:opacity-60'
              )}
            >
              <span aria-hidden='true' className='relative flex size-10 items-center justify-center'>
                {isDragging && <span className='absolute inset-0 animate-ping rounded-xl bg-primary/25' />}
                <span
                  className={cn(
                    'relative flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-primary to-neon text-primary-foreground',
                    'shadow-[0_0_14px_-4px_var(--neon)] transition-[translate,rotate,scale] duration-500 ease-spring [&_svg]:size-5',
                    isDragging ? '-translate-y-1 scale-110 -rotate-6' : 'group-hover/dropzone:-translate-y-0.5 group-hover/dropzone:rotate-6'
                  )}
                >
                  <CloudUpload className={cn(isDragging && 'animate-bounce')} />
                </span>
              </span>
              <span className='text-xs font-semibold text-foreground'>
                {isDragging ? t('fileDropzone.dropHere') : t('fileDropzone.add')}
              </span>
              <span className='hidden text-2xs leading-tight text-muted-foreground sm:block'>
                {t('fileDropzone.hint')}
              </span>
            </button>
          </li>
        )}
      </ul>

      {error && <p role='alert' className='animate-fade-in text-xs text-destructive'>{error}</p>}

      <p className={cn('text-xs', isLimitExceeded ? 'animate-shake font-medium text-destructive' : 'text-muted-foreground')} role={isLimitExceeded ? 'alert' : undefined}>
        {isLimitExceeded ? t('fileDropzone.limitExceeded', { count: maxFiles }) : t('fileDropzone.formats', { count: maxFiles, size: maxFileSizeMb })}
      </p>

      <input
        ref={inputRef}
        type='file'
        name={name}
        accept={accept}
        multiple
        hidden
        disabled={disabled || isFull}
        onChange={handleInputChange}
      />

      <PhotoPreviewModal
        isOpen={isPreviewOpen}
        photos={value.map(({ id, file, previewUrl }) => ({ id, src: previewUrl, alt: file?.name ?? '' }))}
        index={Math.min(previewIndex, Math.max(value.length - 1, 0))}
        onIndexChange={changePreview}
        onClose={closePreview}
      />
    </div>
  )
}

export default FileDropzone
