import { HomePage } from '../pages/HomePage'
import { GoldPage } from '../pages/GoldPage'
import type { RouteConfig } from '../api/types'

export const routers: RouteConfig[] = [
  {
    path: '/',
    page: HomePage,
    layout: 'main'
  },
  {
    path: '/gold',
    page: GoldPage,
    layout: 'main'
  }
]
