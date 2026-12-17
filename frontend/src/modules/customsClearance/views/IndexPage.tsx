import { ArrowLeft, Stamp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Card from 'src/core/components/cards/Card.tsx'
import Button from 'src/core/components/buttons/Button.tsx'
import Divider from 'src/core/components/dividers/Divider.tsx'
import { ApplicationCategory } from 'src/modules/applications/types'
import CategoryTabs from 'src/modules/applications/views/CategoryTabs.tsx'
import { customsCategoryOptions } from 'src/modules/customsClearance/helpers'
import useCustomsClearance from 'src/modules/customsClearance/hooks/useCustomsClearance.ts'
import CustomsCalculatorFields from 'src/modules/customsClearance/views/CustomsCalculatorFields.tsx'
import CustomsNotices from 'src/modules/customsClearance/views/CustomsNotices.tsx'
import CustomsCostCard from 'src/modules/customsClearance/views/CustomsCostCard.tsx'

const IndexPage = () => {
  const { t } = useTranslation()
  const {
    values,
    currency,
    isUsdAvailable,
    isTariffLoading,
    isTariffAvailable,
    summary,
    handleValueChange,
    changeCurrency,
    goBack
  } = useCustomsClearance()

  return (
    <main className='container flex-1 py-6 md:py-10'>
      <div className='mx-auto w-full max-w-7xl space-y-5'>
        <Card className='neon-edge relative animate-fade-up'>
          <header className='mb-6 flex items-center gap-4'>
            <span className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-neon text-primary-foreground shadow-[0_0_14px_-3px_var(--neon)]'>
              <Stamp aria-hidden='true' />
            </span>
            <h1 className='min-w-0 flex-1 truncate text-display-sm font-bold'>{t('customsClearance.title')}</h1>
            <Button
              variant='outline'
              size='md'
              leftIcon={<ArrowLeft aria-hidden='true' />}
              className='shrink-0 self-center font-semibold hover:[&_svg]:-translate-x-0.5 [&_svg]:transition-transform'
              onClick={goBack}
            >
              {t('customsClearance.back')}
            </Button>
          </header>

          <CategoryTabs value={ApplicationCategory.Car} disabled={false} options={customsCategoryOptions} onChange={() => undefined} />

          <Divider className='my-6' />

          <div role='tabpanel' className='grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]'>
            <div className='flex flex-col gap-6'>
              <CustomsCalculatorFields values={values} onValueChange={handleValueChange} />
              <CustomsNotices />
            </div>
            <CustomsCostCard
              currency={currency}
              isUsdAvailable={isUsdAvailable}
              isTariffLoading={isTariffLoading}
              isTariffAvailable={isTariffAvailable}
              summary={summary}
              onCurrencyChange={changeCurrency}
            />
          </div>
        </Card>
      </div>
    </main>
  )
}

export default IndexPage
