import { useEffect, useEffectEvent } from 'react'

interface UsePhotoPreviewParams {
  readonly isOpen: boolean
  readonly index: number
  readonly total: number
  readonly onIndexChange: (index: number) => void
}

const usePhotoPreview = ({ isOpen, index, total, onIndexChange }: UsePhotoPreviewParams) => {
  const canNavigate = total > 1

  const showPrevious = () => onIndexChange((index - 1 + total) % total)
  const showNext = () => onIndexChange((index + 1) % total)

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (!canNavigate) return
    if (event.key === 'ArrowLeft') showPrevious()
    if (event.key === 'ArrowRight') showNext()
  })

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => handleKeyDown(event)
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return { canNavigate, showPrevious, showNext }
}

export default usePhotoPreview
