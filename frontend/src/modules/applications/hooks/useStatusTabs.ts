import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { prefersReducedMotion } from 'src/core/helpers/languageSwitcher.ts'
import { animateStatusPour, setStatusWater } from 'src/modules/applications/helpers/statusTabs.ts'
import type { ApplicationStatus, StatusTabsHandle } from 'src/modules/applications/types'

gsap.registerPlugin(useGSAP)

const useStatusTabs = (value: ApplicationStatus): StatusTabsHandle => {
  const containerRef = useRef<HTMLDivElement>(null)
  const streamRef = useRef<SVGPathElement>(null)
  const valueRef = useRef<ApplicationStatus | null>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  const getOption = (option: ApplicationStatus | null) =>
    option ? containerRef.current?.querySelector<HTMLElement>(`[data-status="${option}"]`) : null

  useGSAP(
    () => {
      const container = containerRef.current
      const stream = streamRef.current
      const from = getOption(valueRef.current)
      const to = getOption(value)
      valueRef.current = value
      if (!container || !stream || !to) return

      timelineRef.current?.progress(1).kill()
      const tabs = Array.from(container.querySelectorAll<HTMLElement>('[data-status]'))

      if (!from || from === to || prefersReducedMotion()) {
        setStatusWater(tabs, to)
        return
      }

      const droplets = Array.from(container.querySelectorAll<SVGCircleElement>('[data-droplet]'))
      timelineRef.current = animateStatusPour({ container, from, to, stream, droplets })
      to.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
    },
    { dependencies: [value], scope: containerRef }
  )

  return { containerRef, streamRef }
}

export default useStatusTabs
