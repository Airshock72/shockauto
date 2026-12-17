import { FilePlus2, Send } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Card from 'src/core/components/cards/Card.tsx'
import Divider from 'src/core/components/dividers/Divider.tsx'
import Button from 'src/core/components/buttons/Button.tsx'
import { cn } from 'src/core/lib/utils'
import { dockLiquidBaseFrequency, dockLiquidId, dockedCardClassName, stepOptions } from 'src/modules/applications/helpers'
import useCreateOrEditApplication from 'src/modules/applications/hooks/useCreateOrEditApplication.ts'
import useDockedCards from 'src/modules/applications/hooks/useDockedCards.ts'
import ApplicationStepper from 'src/modules/applications/views/ApplicationStepper.tsx'
import ApplicationPreviewCard from 'src/modules/applications/views/ApplicationPreviewCard.tsx'
import CategoryTabs from 'src/modules/applications/views/CategoryTabs.tsx'
import ExpandableSection from 'src/modules/applications/views/ExpandableSection.tsx'
import CharacteristicsFields from 'src/modules/applications/views/CharacteristicsFields.tsx'
import LocationFields from 'src/modules/applications/views/LocationFields.tsx'
import MediaFields from 'src/modules/applications/views/MediaFields.tsx'
import PriceFields from 'src/modules/applications/views/PriceFields.tsx'
import ContactFields from 'src/modules/applications/views/ContactFields.tsx'
import { ApplicationStep } from 'src/modules/applications/types'

const CreateOrEditApplication = () => {
  const { t } = useTranslation()
  const {
    category,
    activeStep,
    expandedSteps,
    preview,
    showroom,
    values,
    errors,
    stepProgress,
    isPublishing,
    isEdit,
    isLoading,
    manufacturers,
    models,
    gasolineTypes,
    carCategories,
    locations,
    changeCategory,
    selectStep,
    toggleStep,
    handleValueChange,
    publish
  } = useCreateOrEditApplication()
  const { containerRef, asideRef, liquidRef, turbulenceRef, isDocked } = useDockedCards()
  const isDisabled = isPublishing || isLoading

  return (
    <main className='container flex-1 py-8 md:py-12'>
      <div ref={containerRef} className='mx-auto flex w-full max-w-8xl flex-col gap-6'>
        <aside
          ref={asideRef}
          className={cn('grid grid-cols-1 gap-6 lg:grid-cols-2', !isDocked && 'z-10 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]')}
        >
          <svg aria-hidden='true' className='pointer-events-none absolute size-0'>
            <filter id={dockLiquidId} x='-20%' y='-20%' width='140%' height='140%'>
              <feTurbulence ref={turbulenceRef} type='fractalNoise' baseFrequency={dockLiquidBaseFrequency} numOctaves='1' seed='7' result='noise' />
              <feGaussianBlur in='noise' stdDeviation='6' result='softNoise' />
              <feDisplacementMap ref={liquidRef} in='SourceGraphic' in2='softNoise' scale='0' xChannelSelector='R' yChannelSelector='G' />
            </filter>
          </svg>

          <div data-dock-card className={cn(isDocked && dockedCardClassName, isDocked && 'left-4')}>
            <Card className={cn('flex h-full animate-fade-up p-5 sm:p-6', isDocked ? 'items-start' : 'items-center')}>
              <ApplicationStepper
                activeStep={activeStep}
                stepProgress={stepProgress}
                onSelect={selectStep}
                isVertical={isDocked}
              />
            </Card>
          </div>

          <div data-dock-card className={cn(isDocked && dockedCardClassName, isDocked && 'right-4')}>
            <ApplicationPreviewCard category={category} preview={preview} showroom={showroom} isVertical={isDocked} />
          </div>
        </aside>

        <Card className='neon-edge relative animate-fade-up' style={{ animationDelay: '100ms' }}>
          <header className='mb-6 flex items-center gap-4'>
            <span className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-neon text-primary-foreground shadow-[0_0_14px_-3px_var(--neon)]'>
              <FilePlus2 aria-hidden='true' />
            </span>
            <div className='space-y-1'>
              <h1 className='text-display-sm font-bold'>{t(isEdit ? 'applications.editTitle' : 'applications.title')}</h1>
              <p className='text-sm text-muted-foreground'>{t('applications.subtitle')}</p>
            </div>
          </header>

          <CategoryTabs value={category} disabled={isDisabled} onChange={changeCategory} />

          <Divider className='my-6' />

          <div key={category} role='tabpanel' className='flex flex-col gap-4'>
            {stepOptions.map((step, index) => (
              <ExpandableSection
                key={step.value}
                index={index}
                step={step}
                progress={stepProgress[step.value]}
                isActive={step.value === activeStep}
                isExpanded={expandedSteps.includes(step.value)}
                onToggle={toggleStep}
              >
                {step.value === ApplicationStep.Characteristics && (
                  <CharacteristicsFields
                    values={values}
                    errors={errors}
                    manufacturers={manufacturers}
                    models={models}
                    gasolineTypes={gasolineTypes}
                    carCategories={carCategories}
                    disabled={isDisabled}
                    onValueChange={handleValueChange}
                  />
                )}
                {step.value === ApplicationStep.Location && (
                  <LocationFields values={values} errors={errors} locations={locations} disabled={isDisabled} onValueChange={handleValueChange} />
                )}
                {step.value === ApplicationStep.Media && (
                  <MediaFields values={values} errors={errors} disabled={isDisabled} onValueChange={handleValueChange} />
                )}
                {step.value === ApplicationStep.Price && (
                  <PriceFields values={values} errors={errors} disabled={isDisabled} onValueChange={handleValueChange} />
                )}
                {step.value === ApplicationStep.Contact && (
                  <ContactFields values={values} errors={errors} disabled={isDisabled} onValueChange={handleValueChange} />
                )}
              </ExpandableSection>
            ))}
          </div>

          <div className='mt-6 flex justify-end border-t pt-6'>
            <Button
              size='lg'
              shimmer
              leftIcon={<Send />}
              className='w-full sm:w-auto sm:min-w-48'
              disabled={isLoading}
              loading={isPublishing}
              onClick={publish}
            >
              {t(isEdit ? 'applications.edit' : 'applications.publish')}
            </Button>
          </div>
        </Card>
      </div>
    </main>
  )
}

export default CreateOrEditApplication
