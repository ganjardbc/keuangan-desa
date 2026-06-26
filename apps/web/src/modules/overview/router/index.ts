import {
  PREFIX_ROUTE_PATH,
  PREFIX_ROUTE_NAME,
} from '@/modules/overview/services/constants.ts'

import { PERMISSIONS } from '@/modules/overview/services/rbac.ts'

export default [
  {
    path: PREFIX_ROUTE_PATH,
    name: PREFIX_ROUTE_NAME,
    component: () => import('@/modules/overview/pages/index.vue'),
    meta: {
      title: 'Overview',
      layout: 'default',
      permission: PERMISSIONS,
      breadcrumbs: [
        {
          label: 'Home',
          route: '/landing',
          isActive: false,
        },
        {
          label: 'Overview',
          route: PREFIX_ROUTE_PATH,
          isActive: true,
        },
      ],
    },
  },
]
