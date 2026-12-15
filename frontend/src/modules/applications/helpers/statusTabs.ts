import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

gsap.registerPlugin(MotionPathPlugin)

export const statusGooId = 'status-tabs-goo'

export const statusWavePath = 'M0 6 Q 12.5 0 25 6 T 50 6 T 75 6 T 100 6 V 12 H 0 Z'

export const statusDropletCount = 5

const pourTilt = 8

const tiltDuration = 0.25

const drainDelay = 0.1

const drainDuration = 0.85

const streamDrawDelay = 0.12

const streamDrawDuration = 0.35

const streamRetractDelay = 0.8

const streamRetractDuration = 0.3

const dropletDelay = 0.18

const dropletDuration = 0.45

const dropletStagger = 0.08

const fillDelay = 0.4

const fillDuration = 0.8

const spoutHeightRatio = 0.3

const landingHeightRatio = 0.85

const arcPeak = 4

interface PourElements {
  readonly from: HTMLElement
  readonly to: HTMLElement
  readonly stream: SVGPathElement
  readonly droplets: Array<SVGCircleElement>
}

const getWater = (tab: HTMLElement): Element | null => tab.querySelector('[data-water]')

const getIcon = (tab: HTMLElement): Element | null => tab.querySelector('[data-status-icon]')

const getPourPath = (from: HTMLElement, to: HTMLElement): string => {
  const isForward = to.offsetLeft > from.offsetLeft
  const startX = from.offsetLeft + from.offsetWidth * (isForward ? 0.85 : 0.15)
  const startY = from.offsetTop + from.offsetHeight * spoutHeightRatio
  const endX = to.offsetLeft + to.offsetWidth / 2
  const endY = to.offsetTop + to.offsetHeight * landingHeightRatio
  const controlX = (startX + endX) / 2
  const controlY = Math.min(from.offsetTop, to.offsetTop) + arcPeak

  return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`
}

export const setStatusWater = (tabs: Array<HTMLElement>, selected: HTMLElement) => {
  tabs.forEach((tab) => {
    const water = getWater(tab)
    if (water) gsap.set(water, { yPercent: tab === selected ? 0 : 100, skewY: 0 }).then()
  })
}

export const animateStatusPour = ({ from, to, stream, droplets }: PourElements) => {
  const fromWater = getWater(from)
  const toWater = getWater(to)
  const icon = getIcon(to)
  const isForward = to.offsetLeft > from.offsetLeft
  const timeline = gsap.timeline()

  stream.setAttribute('d', getPourPath(from, to))
  const length = stream.getTotalLength()
  gsap.set(stream, { strokeDasharray: `${length} ${length}`, strokeDashoffset: length, opacity: 1 }).then()

  if (fromWater) {
    timeline
      .to(fromWater, { skewY: isForward ? pourTilt : -pourTilt, transformOrigin: '50% 100%', duration: tiltDuration, ease: 'sine.out' }, 0)
      .to(fromWater, { yPercent: 100, duration: drainDuration, ease: 'power1.in' }, drainDelay)
      .set(fromWater, { skewY: 0 })
  }

  timeline
    .to(stream, { strokeDashoffset: 0, duration: streamDrawDuration, ease: 'power2.in' }, streamDrawDelay)
    .to(stream, { strokeDashoffset: -length, duration: streamRetractDuration, ease: 'power2.in' }, streamRetractDelay)
    .set(stream, { opacity: 0 })

  droplets.forEach((droplet, index) => {
    timeline.fromTo(
      droplet,
      { opacity: 0, scale: 0.5 },
      {
        motionPath: { path: stream, align: stream, alignOrigin: [0.5, 0.5] },
        keyframes: { opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1, 0.6] },
        duration: dropletDuration,
        ease: 'power1.in'
      },
      dropletDelay + index * dropletStagger
    )
  })

  if (toWater) {
    timeline
      .fromTo(toWater, { yPercent: 100, skewY: 0 }, { yPercent: 0, duration: fillDuration, ease: 'power1.inOut' }, fillDelay)
      .to(toWater, {
        keyframes: { skewY: [0, isForward ? -4 : 4, isForward ? 2 : -2, 0] },
        transformOrigin: '50% 100%',
        duration: fillDuration,
        ease: 'sine.inOut'
      }, fillDelay)
  }

  if (icon) {
    timeline.fromTo(icon, { scale: 0.75, y: 3 }, { scale: 1, y: 0, duration: 0.5, ease: 'back.out(3)' }, fillDelay + fillDuration * 0.5)
  }

  return timeline
}
