import { lazy } from 'react'
import type { RouteType } from 'src/api/core'

const routes: Array<RouteType> = [
  {
    path: '/applications',
    isPublic: false,
    element: lazy(() => import('src/modules/applications/views/MyApplications.tsx'))
  },
  {
    path: '/applications/create',
    isPublic: false,
    element: lazy(() => import('src/modules/applications/views/CreateOrEditApplication.tsx'))
  },
  {
    path: '/application/:id',
    isPublic: false,
    element: lazy(() => import('src/modules/applications/views/ApplicationView.tsx'))
  },
  {
    path: '/application/view/:id',
    isPublic: false,
    element: lazy(() => import('src/modules/applications/views/ApplicationView.tsx'))
  },
  {
    path: '/applications/:id/edit',
    isPublic: false,
    element: lazy(() => import('src/modules/applications/views/CreateOrEditApplication.tsx'))
  }
]

export default routes
