import { Outlet } from 'react-router-dom'
import useRequireAuth from 'src/core/hooks/useRequireAuth.tsx'
import AnimatedBackdrop from 'src/core/components/backgrounds/AnimatedBackdrop.tsx'
import Header from 'src/modules/header/views/Header.tsx'
import ScrollRail from 'src/core/components/scrollbars/ScrollRail.tsx'
import BackToTopButton from 'src/core/components/buttons/BackToTopButton.tsx'
import { ExchangeRatesProvider } from 'src/providers/ExchangeRatesProvider.tsx'
import { FavouritesProvider } from 'src/providers/FavouritesProvider.tsx'
import { CustomsTariffProvider } from 'src/providers/CustomsTariffProvider.tsx'

const PrivateLayout = () => {
  const authRedirect = useRequireAuth()

  if (authRedirect) return authRedirect

  return (
    <ExchangeRatesProvider>
      <CustomsTariffProvider>
        <FavouritesProvider>
          <div className='relative isolate flex min-h-dvh flex-col'>
            <AnimatedBackdrop />
            <Header />
            <Outlet />
            <ScrollRail />
            <BackToTopButton />
          </div>
        </FavouritesProvider>
      </CustomsTariffProvider>
    </ExchangeRatesProvider>
  )
}

export default PrivateLayout
