import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import type { GUID } from 'src/api/types/apiGlobalTypes.ts'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'
import { animateMiniCardDriveAway, restoreMiniCard } from 'src/modules/favourites/helpers'

gsap.registerPlugin(useGSAP)

const useFavouriteMiniCard = (id: GUID, onRemove: (id: GUID) => Promise<boolean>) => {
  const rowRef = useRef<HTMLDivElement>(null)
  const { contextSafe } = useGSAP({ scope: rowRef })

  const handleRemove = async () => {
    const row = rowRef.current
    if (!row || prefersReducedMotion()) {
      await onRemove(id)
      return
    }

    await contextSafe(() => animateMiniCardDriveAway(row))()
    const isRemoved = await onRemove(id)
    if (!isRemoved) await contextSafe(() => restoreMiniCard(row).then())()
  }

  return { rowRef, handleRemove }
}

export default useFavouriteMiniCard
