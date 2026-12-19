
import Navigo from 'navigo'
import { routers } from './router'
import { MainLayout } from '../layouts/MainLayout'
import { loadTicker } from '../components/Ticker'
import { loadMarketSummary } from '../pages/HomePage'
import { initClock } from '../utils/clock'

const router = new Navigo('/')

function renderPage(page: () => string, layout: string): void {
  const app = document.querySelector<HTMLDivElement>('#app')

  if (!app) return

  if (layout === 'main') {
    let pageContainer = document.querySelector('#page')

    if (!pageContainer) {
      app.innerHTML = MainLayout()

      pageContainer = document.querySelector('#page')

      loadTicker()

      initClock()
    }

    if (pageContainer) {
      pageContainer.innerHTML = page()
    }
    loadMarketSummary()
  } else {
    app.innerHTML = page()
  }

  router.updatePageLinks()
}

export function initRouter(): void {
  routers.forEach((route) => {
    router.on(route.path, () => {
      renderPage(route.page, route.layout)
    })
  })

  router.notFound(() => {
    renderPage(() => '<h1>404 - Page Not Found</h1>', 'none')
  })

  router.resolve()
}

export default router
