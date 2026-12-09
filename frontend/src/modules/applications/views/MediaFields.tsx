import { Link2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import FileDropzone from 'src/core/components/inputs/FileDropzone.tsx'
import TextInput from 'src/core/components/inputs/TextInput.tsx'
import Divider from 'src/core/components/dividers/Divider.tsx'
import YoutubeIcon from 'src/core/components/icons/YoutubeIcon.tsx'
import { getYoutubeVideoId, maxPhotos, videoUrlMaxLength } from 'src/modules/applications/helpers'
import type { MediaFieldsProps } from 'src/modules/applications/types'

const MediaFields = ({ values, errors, disabled, onValueChange }: MediaFieldsProps) => {
  const { t } = useTranslation()
  const videoUrl = values.videoUrl.trim()
  const videoId = getYoutubeVideoId(videoUrl)
  const isVideoUrlTooLong = values.videoUrl.length > videoUrlMaxLength
  const isVideoUrlInvalid = videoUrl !== '' && videoId === null
  const videoUrlError = isVideoUrlTooLong
    ? t('applications.fields.videoUrlTooLong', { count: videoUrlMaxLength })
    : isVideoUrlInvalid ? t('applications.fields.videoUrlInvalid') : undefined

  return (
    <div className='flex flex-col gap-5'>
      <div className='flex flex-col gap-4 rounded-2xl border bg-card/60 p-4 shadow-soft sm:p-5'>
        <div className='flex items-start gap-3'>
          <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#ff0033]/10 [&_svg]:size-7'>
            <YoutubeIcon />
          </span>
          <div className='space-y-0.5'>
            <label htmlFor='videoUrl' className='text-sm font-semibold text-foreground'>
              {t('applications.fields.videoUrl')}
            </label>
            <p className='text-xs leading-relaxed text-muted-foreground'>{t('applications.fields.videoUrlDescription')}</p>
          </div>
        </div>

        <TextInput
          id='videoUrl'
          name='videoUrl'
          disabled={disabled}
          type='url'
          inputMode='url'
          leftIcon={<Link2 />}
          placeholder={t('applications.fields.videoUrlPlaceholder')}
          value={values.videoUrl}
          maxLength={videoUrlMaxLength}
          error={videoUrlError}
          onChange={(event) => onValueChange('videoUrl', event.target.value)}
          onClear={() => onValueChange('videoUrl', '')}
        />

        {videoId && !isVideoUrlTooLong && (
          <div className='relative aspect-video w-full max-w-md animate-fade-up overflow-hidden rounded-xl border bg-muted shadow-soft'>
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt=''
              loading='lazy'
              className='size-full object-cover'
            />
            <span aria-hidden='true' className='absolute inset-0 flex items-center justify-center bg-black/20 [&_svg]:size-14 [&_svg]:drop-shadow-lg'>
              <YoutubeIcon />
            </span>
          </div>
        )}
      </div>

      <Divider className='my-1' />

      <FileDropzone
        required
        name='photos'
        disabled={disabled}
        error={errors.photos && t(errors.photos)}
        label={t('applications.fields.photos')}
        value={values.photos}
        maxFiles={maxPhotos}
        onValueChange={(photos) => onValueChange('photos', photos)}
      />
    </div>
  )
}

export default MediaFields
