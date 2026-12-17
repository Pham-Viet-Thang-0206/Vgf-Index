import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Ticker } from '../components/Ticker'
export function MainLayout(): string {
  return ` 
          ${Header()}
          ${Ticker()}
          <main id="page" class="bg-background py-[37px]"></main>
          ${Footer()}
          `
}
