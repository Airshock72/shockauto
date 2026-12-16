import { useEffect, useRef } from 'react'
import useApplicationImageGallery from 'src/modules/applications/hooks/useApplicationImageGallery.ts'
import type { ApplicationViewGallery } from 'src/modules/applications/types'

const useApplicationViewGallery = (count: number): ApplicationViewGallery => {
  const gallery = useApplicationImageGallery(count)
  const thumbnailsRef = useRef<HTMLDivElement>(null)
  const { activeIndex } = gallery

  useEffect(() => {
    const strip = thumbnailsRef.current
    const thumbnail = strip?.children.item(activeIndex)
    if (!strip || !(thumbnail instanceof HTMLElement)) return

    const left = thumbnail.offsetLeft - (strip.clientWidth - thumbnail.clientWidth) / 2
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.scrollTo({ left, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [activeIndex])

  return { ...gallery, thumbnailsRef }
}

export default useApplicationViewGallery
