import { Eye, Star, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from 'src/core/lib/utils'
import usePhotoTile from 'src/core/hooks/inputs/photoTile.ts'
import type { PhotoTileProps } from 'src/core/types/fileDropzone.ts'

const actionClassName = cn(
  'flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white outline-none backdrop-blur-md',
  'transition-[background-color,scale,translate,opacity] duration-300 ease-spring hover:scale-110 active:scale-95',
  'focus-visible:ring-2 focus-visible:ring-white/80 disabled:pointer-events-none [&_svg]:size-4.5'
)

const PhotoTile = ({ file, isCover, disabled, onPreview, onMakeCover, onRemove }: PhotoTileProps) => {
  const { t } = useTranslation()
  const { tileRef, stageRef, hasWebGL, isRemoving, remove } = usePhotoTile({ previewUrl: file.previewUrl, onRemove })
  const isLocked = disabled || isRemoving

  return (
    <li
      ref={tileRef}
      data-photo-tile={file.id}
      className='group/tile relative aspect-4/3 overflow-hidden rounded-xl border bg-muted shadow-soft will-change-transform'
    >
      {hasWebGL
        ? <div ref={stageRef} aria-hidden='true' className='absolute inset-0' />
        : <img src={file.previewUrl} alt='' className='absolute inset-0 size-full object-cover' />}

      <span
        aria-hidden='true'
        className={cn(
          'pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent',
          'opacity-0 transition-opacity duration-300 ease-fluid group-hover/tile:opacity-100 group-focus-within/tile:opacity-100',
          isRemoving && 'opacity-0!'
        )}
      />

      {isCover && (
        <span className='absolute top-2 left-2 rounded-md bg-primary px-1.5 py-0.5 text-2xs font-semibold text-primary-foreground shadow-soft'>
          {t('fileDropzone.cover')}
        </span>
      )}

      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center gap-2',
          'transition-[opacity,translate] duration-300 ease-spring',
          'pointer-fine:translate-y-2 pointer-fine:opacity-0 group-hover/tile:translate-y-0 group-hover/tile:opacity-100 group-focus-within/tile:translate-y-0 group-focus-within/tile:opacity-100',
          isRemoving && 'pointer-events-none opacity-0!'
        )}
      >
        <button type='button' disabled={isLocked} aria-label={t('fileDropzone.view')} onClick={onPreview} className={cn(actionClassName, 'hover:bg-primary')}>
          <Eye aria-hidden='true' />
        </button>
        {!isCover && (
          <button
            type='button'
            disabled={isLocked}
            title={t('fileDropzone.makeCoverHint')}
            aria-label={t('fileDropzone.makeCover')}
            onClick={onMakeCover}
            className={cn(actionClassName, 'hover:bg-amber-500 [&:hover_svg]:fill-current')}
          >
            <Star aria-hidden='true' />
          </button>
        )}
        <button type='button' disabled={isLocked} aria-label={t('fileDropzone.remove')} onClick={remove} className={cn(actionClassName, 'hover:bg-destructive')}>
          <Trash2 aria-hidden='true' />
        </button>
      </div>
    </li>
  )
}

export default PhotoTile
