import gsap from 'gsap'
import type { FavouriteApplicationItem } from 'src/api/applications/types.ts'
import type { Language } from 'src/i18n'
import { Currency } from 'src/modules/applications/types'
import { convertPrice } from 'src/modules/applications/helpers'
import { currencyCodes, formatAmount } from 'src/modules/applications/helpers/myApplications.ts'
import type { FavouriteMiniCardItem, FavouriteMiniCardPrices } from 'src/modules/favourites/types'

export const favouriteToasts = {
  added: 'favourites.added',
  removed: 'favourites.removed'
}

export const transformFavouriteToMiniCardItem = (
  application: FavouriteApplicationItem,
  usdRate: number | null,
  language: Language
): FavouriteMiniCardItem => {
  const originalCurrency = currencyCodes[application.currencyCode] ?? Currency.Gel

  const toPrice = (currency: Currency): string | null => {
    if (application.price <= 0) return null
    if (currency === originalCurrency) return formatAmount(application.price, currency, language)
    if (usdRate === null) return null
    const amount = convertPrice(application.price, originalCurrency, currency, usdRate)
    return amount === null ? null : formatAmount(amount, currency, language)
  }

  return {
    id: application.id,
    title: [application.manufacturerName, application.modelName].filter(Boolean).join(' '),
    imageUrl: application.imageUrl,
    originalCurrency,
    prices: {
      [Currency.Gel]: toPrice(Currency.Gel),
      [Currency.Usd]: toPrice(Currency.Usd)
    }
  }
}

export const getMiniCardPrices = ({ prices, originalCurrency }: FavouriteMiniCardItem, currency: Currency): FavouriteMiniCardPrices => {
  const shownCurrency = prices[currency] ? currency : originalCurrency
  const otherCurrency = shownCurrency === Currency.Gel ? Currency.Usd : Currency.Gel

  return {
    price: prices[shownCurrency],
    convertedPrice: prices[otherCurrency]
  }
}

export const gaugeRadius = 18

export const gaugeCircumference = 2 * Math.PI * gaugeRadius

export const gaugeSweepLength = gaugeCircumference * 0.75

export const speedStreaks = [
  { top: '30%', width: 'w-3' },
  { top: '50%', width: 'w-4' },
  { top: '70%', width: 'w-2.5' }
]

export const animateFavouriteAppear = (button: HTMLElement) => {
  return gsap.timeline()
    .fromTo(
      button.querySelector('[data-fav-heart]'),
      { x: -10, skewX: -25, opacity: 0 },
      { x: 0, skewX: 0, opacity: 1, duration: 0.55, ease: 'back.out(3)', clearProps: 'transform' }
    )
}

export const animateFavouriteIgnite = (button: HTMLElement) => {
  const heart = button.querySelector('[data-fav-heart]')
  const gauge = button.querySelector('[data-fav-gauge]')
  const streaks = button.querySelectorAll('[data-fav-streak]')

  return gsap.timeline()
    .set(gauge, { opacity: 1, strokeDashoffset: gaugeSweepLength })
    .to(gauge, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.in' })
    .to(heart, { scale: 0.7, duration: 0.12, ease: 'power2.out' }, 0)
    .to(heart, { x: 1, duration: 0.04, repeat: 5, yoyo: true, ease: 'none' }, 0.12)
    .to(heart, { x: 3, scale: 1.35, duration: 0.22, ease: 'back.out(4)' }, 0.4)
    .fromTo(
      streaks,
      { x: 0, scaleX: 0, opacity: 1 },
      { x: -10, scaleX: 1, opacity: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out' },
      0.4
    )
    .to(gauge, { opacity: 0, duration: 0.3 }, 0.45)
    .to(heart, { x: 0, scale: 1, duration: 0.3, ease: 'power2.out', clearProps: 'transform' }, 0.62)
}

export const animateFavouriteBrake = (button: HTMLElement) => {
  return gsap.timeline()
    .fromTo(
      button.querySelector('[data-fav-heart]'),
      { x: 4, skewX: 18, scale: 0.85 },
      { keyframes: [{ x: -3, skewX: -10 }, { x: 2, skewX: 5 }, { x: 0, skewX: 0, scale: 1 }], duration: 0.45, ease: 'power2.out', clearProps: 'transform' }
    )
}

export const animateFavouriteCountChange = (trigger: HTMLElement) => {
  return gsap.timeline()
    .fromTo(trigger.querySelector('[data-fav-heart]'), { scale: 0.7 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1.2, 0.4)', clearProps: 'transform' })
    .fromTo(trigger.querySelector('[data-fav-badge]'), { scale: 0, rotate: -45 }, { scale: 1, rotate: 0, duration: 0.45, ease: 'back.out(3)', clearProps: 'transform' }, 0.05)
}

export const animateMiniCardDriveAway = (row: HTMLElement) => {
  return gsap.timeline()
    .to(row, { x: -8, duration: 0.15, ease: 'power2.out' })
    .to(row, { x: '110%', skewX: -14, opacity: 0, duration: 0.4, ease: 'power3.in' })
    .to(row, { height: 0, marginTop: 0, marginBottom: 0, duration: 0.25, ease: 'power2.inOut' })
}

export const restoreMiniCard = (row: HTMLElement) => {
  return gsap.to(row, { x: 0, skewX: 0, opacity: 1, height: 'auto', duration: 0.35, ease: 'power2.out', clearProps: 'all' })
}
