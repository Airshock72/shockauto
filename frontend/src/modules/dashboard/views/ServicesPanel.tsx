import { useTranslation } from 'react-i18next'
import { dashboardServices } from 'src/modules/dashboard/helpers'
import ServiceCard from 'src/modules/dashboard/views/ServiceCard.tsx'

const ServicesPanel = () => {
  const { t } = useTranslation()

  return (
    <section aria-labelledby='dashboard-services-title' className='w-full shrink-0 animate-fade-up'>
      <div className='flex items-center gap-3'>
        <h2
          id='dashboard-services-title'
          className='rounded-full border bg-card/70 px-3 py-1 font-mono text-2xs tracking-futuristic text-muted-foreground uppercase backdrop-blur'
        >
          {t('dashboard.services.title')}
        </h2>
        <span aria-hidden='true' className='h-px flex-1 bg-linear-to-r from-border to-transparent' />
      </div>

      <ul className='-m-2 mt-1 flex snap-x snap-mandatory gap-3 overflow-x-auto p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
        {dashboardServices.map((service) => (
          <li key={service.key} className='max-w-full shrink-0 snap-start'>
            <ServiceCard service={service} className='h-full' />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ServicesPanel
