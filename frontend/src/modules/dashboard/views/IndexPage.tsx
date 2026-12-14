import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import Button from 'src/core/components/buttons/Button.tsx'
import useCurrentUser from 'src/core/hooks/useCurrentUser.ts'
import useWelcomeHero from 'src/modules/dashboard/hooks/useWelcomeHero.ts'
import Words from 'src/modules/dashboard/views/Words.tsx'
import ParticleOrb from 'src/modules/dashboard/views/ParticleOrb.tsx'
import { nameToken, splitGreeting } from 'src/modules/dashboard/helpers'

const IndexPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const user = useCurrentUser()
  const greeting = t('dashboard.welcome', { name: nameToken })
  const { before, after } = splitGreeting(greeting)
  const { sectionRef, glowRef } = useWelcomeHero(greeting)

  return (
    <main className='container flex flex-1 items-center justify-center py-8 md:py-12'>
      <section ref={sectionRef} className='relative isolate flex w-full max-w-3xl flex-col items-center text-center'>
        <span
          ref={glowRef}
          aria-hidden='true'
          className='pointer-events-none absolute top-0 left-0 -z-10 size-96 rounded-full bg-neon/10 opacity-0 blur-3xl'
        />

        <ParticleOrb className='-my-10 size-[25rem] max-w-full sm:size-[28rem] lg:size-[33rem]' />

        <h1 aria-label={t('dashboard.welcome', { name: user.name })} className='mt-2 text-display-md font-bold'>
          <span aria-hidden='true'>
            <Words text={before} />
            <Words text={user.name} className='text-gradient' />
            <Words text={after} />
          </span>
        </h1>
        <p data-hero-fade className='mt-3 max-w-xl text-sm text-muted-foreground sm:text-base'>
          {t('dashboard.subtitle')}
        </p>

        <div data-hero-fade className='mt-8'>
          <Button
            variant='primary'
            size='lg'
            shimmer
            leftIcon={<Plus />}
            className='rounded-full'
            onClick={() => navigate('/applications/create')}
          >
            {t('dashboard.createApplication')}
          </Button>
        </div>
      </section>
    </main>
  )
}

export default IndexPage
