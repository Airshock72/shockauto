import { lazy } from 'react'
import type { RouteType } from 'src/api/core'

const routes: Array<RouteType> = [
  {
    path: '/customs-clearance',
    isPublic: false,
    element: lazy(() => import('src/modules/customsClearance/views/IndexPage.tsx'))
  }
]

export default routes
