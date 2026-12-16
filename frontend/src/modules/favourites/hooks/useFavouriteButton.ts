import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import type { GUID } from 'src/api/types/apiGlobalTypes.ts'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'
import useFavourites from 'src/modules/favourites/hooks/useFavourites.ts'
import { animateFavouriteAppear, animateFavouriteBrake, animateFavouriteIgnite } from 'src/modules/favourites/helpers'

gsap.registerPlugin(useGSAP)

const useFavouriteButton = (applicationId: GUID) => {
  const { t } = useTranslation()
  const { isLoading, isFavourite, isPending, toggleFavourite } = useFavourites()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const previousRef = useRef<{ isActive: boolean, isLoading: boolean } | null>(null)
  const isActive = isFavourite(applicationId)

  useGSAP(() => {
    const button = buttonRef.current
    const previous = previousRef.current
    previousRef.current = { isActive, isLoading }
    if (!button || prefersReducedMotion()) return

    if (!previous) {
      animateFavouriteAppear(button).then()
      return
    }

    if (previous.isLoading || previous.isActive === isActive) return

    if (isActive) {
      animateFavouriteIgnite(button).then()
    } else {
      animateFavouriteBrake(button).then()
    }
  }, { dependencies: [isActive, isLoading], scope: buttonRef })

  return {
    buttonRef,
    isActive,
    isPending: isPending(applicationId),
    label: t(isActive ? 'favourites.remove' : 'favourites.add'),
    toggle: () => toggleFavourite(applicationId)
  }
}

export default useFavouriteButton
