import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {
  animateBackdropOrbs,
  backdropOrbs,
  createBackdropParallax,
  createBackdropSpotlight
} from 'src/core/helpers/animatedBackdrop.ts'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'

gsap.registerPlugin(useGSAP)

const useAnimatedBackdrop = () => {
  const backdropRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const backdrop = backdropRef.current
    if (!backdrop || prefersReducedMotion()) return

    animateBackdropOrbs(gsap.utils.toArray<HTMLElement>('[data-backdrop-orb]', backdrop))

    const handlePointerMove = createBackdropParallax(
      gsap.utils.toArray<HTMLElement>('[data-backdrop-layer]', backdrop),
      backdropOrbs.map(({ depth }) => depth)
    )
    const spotlight = createBackdropSpotlight(backdrop)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointermove', spotlight.handlePointerMove)
    document.documentElement.addEventListener('pointerleave', spotlight.handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointermove', spotlight.handlePointerMove)
      document.documentElement.removeEventListener('pointerleave', spotlight.handlePointerLeave)
    }
  }, { scope: backdropRef })

  return backdropRef
}

export default useAnimatedBackdrop
