import { type RefObject, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'
import { animateFavouriteCountChange } from 'src/modules/favourites/helpers'

gsap.registerPlugin(useGSAP)

const useFavouriteCountPulse = (triggerRef: RefObject<HTMLElement | null>, count: number, isLoading: boolean) => {
  const previousCountRef = useRef<number | null>(null)

  useGSAP(() => {
    const trigger = triggerRef.current
    const previousCount = previousCountRef.current
    if (isLoading) return
    previousCountRef.current = count

    if (trigger && previousCount !== null && count > previousCount && !prefersReducedMotion()) {
      animateFavouriteCountChange(trigger).then()
    }
  }, { dependencies: [count, isLoading] })
}

export default useFavouriteCountPulse
