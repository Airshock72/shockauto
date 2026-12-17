import { useTranslation } from 'react-i18next'
import SegmentedSwitch from 'src/core/components/switchers/SegmentedSwitch.tsx'
import { Skeleton } from 'src/core/components/ui/skeleton.tsx'
import { currencyOptions } from 'src/modules/applications/helpers'
import { costComponentOrder } from 'src/modules/customsClearance/helpers'
import type { CustomsCostCardProps } from 'src/modules/customsClearance/types'
import AnimatedMoney from 'src/modules/customsClearance/views/AnimatedMoney.tsx'

const CustomsCostCard = ({
  currency,
  isUsdAvailable,
  isTariffLoading,
  isTariffAvailable,
  summary,
  onCurrencyChange
}: CustomsCostCardProps) => {
  const { t } = useTranslation()
  const currencySwitchOptions = currencyOptions.map((option) => ({ ...option, title: option.title && t(option.title) }))

  const renderBreakdown = () => {
    if (isTariffLoading) {
      return (
        <div className='flex flex-1 flex-col justify-between gap-4' aria-busy='true'>
          {costComponentOrder.map((key) => (
            <div key={key} className='flex items-center justify-between gap-4 py-2'>
              <Skeleton className='h-5 w-1/2' />
              <Skeleton className='h-5 w-20' />
            </div>
          ))}
        </div>
      )
    }

    if (!isTariffAvailable) return <p role='alert' className='text-sm text-destructive'>{t('customsClearance.costs.unavailable')}</p>

    if (!summary) return <p className='text-sm text-muted-foreground'>{t('customsClearance.costs.incomplete')}</p>

    return (
      <dl className='flex flex-1 flex-col justify-between divide-y divide-border text-base'>
        {summary.rows.map(({ key, label, amount }) => (
          <div key={key} className='flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0'>
            <dt className='text-muted-foreground'>{label}</dt>
            <dd className='shrink-0 font-semibold tabular-nums'><AnimatedMoney value={amount} symbol={summary.symbol} /></dd>
          </div>
        ))}
      </dl>
    )
  }

  return (
    <section
      aria-label={t('customsClearance.costs.total')}
      className='ticket relative isolate flex h-full flex-col animate-fade-up lg:-mr-12 lg:-mt-3 xl:-mr-14'
    >
      <span
        aria-hidden='true'
        className='absolute -inset-3 -z-10 rounded-[2rem] bg-linear-to-br from-primary/40 to-neon/40 blur-2xl animate-glow-pulse'
      />

      <header className='ticket-top relative flex items-start justify-between gap-4 overflow-hidden rounded-t-2xl bg-linear-to-br from-primary to-neon p-6 pb-8 text-primary-foreground sm:p-8 sm:pb-10'>
        <div className='min-w-0 space-y-1'>
          <h2 className='text-base font-medium text-primary-foreground/80'>{t('customsClearance.costs.total')}</h2>
          {isTariffLoading
            ? <Skeleton className='mt-1 h-12 w-48 bg-primary-foreground/25' />
            : (
              <p aria-live='polite' className='text-display-md font-bold tabular-nums drop-shadow-[0_2px_12px_oklch(0_0_0/0.25)]'>
                {summary ? <AnimatedMoney value={summary.total} symbol={summary.symbol} /> : '—'}
              </p>
            )
          }
        </div>
        <SegmentedSwitch
          name='currency'
          label={t('applications.fields.currency')}
          value={currency}
          options={currencySwitchOptions}
          disabled={!isUsdAvailable}
          className='relative z-10 w-24 border-primary-foreground/30 bg-primary-foreground/15 [&_[aria-checked=false]]:text-primary-foreground/80 [&_[aria-checked=false]]:hover:text-primary-foreground'
          onValueChange={onCurrencyChange}
        />
      </header>

      <div className='ticket-bottom relative flex flex-1 flex-col rounded-b-2xl bg-card p-6 pt-8 sm:p-8 sm:pt-10'>
        {renderBreakdown()}
      </div>
    </section>
  )
}

export default CustomsCostCard
