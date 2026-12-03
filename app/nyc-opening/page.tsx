import type { Metadata } from 'next'
import { NYC_LOGO_ALT, NYC_LOGO_HEIGHT, NYC_LOGO_PATH, NYC_LOGO_WIDTH } from '@/lib/nycBrand'
import styles from './opening.module.css'

const description = 'Our Riverdale location in the Bronx is getting ready to open. Reservations are currently closed.'
const title = 'Coming Soon | Friendly Party Rental NYC'
const canonical = 'https://friendlypartyrentalnyc.com/'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, images: ['/images/sc-event-reception.jpg'] },
}

export default function NycOpeningPage() {
  return (
    <div className={styles.page}>
      <header className={styles.masthead}>
        <img className={styles.brand} src={NYC_LOGO_PATH} width={NYC_LOGO_WIDTH} height={NYC_LOGO_HEIGHT} alt={NYC_LOGO_ALT} />
        <p className={styles.location}>Riverdale, Bronx, NY</p>
      </header>
      <main className={styles.hero}>
        <img className={styles.scene} src="/images/sc-event-reception.jpg" alt="" fetchPriority="high" />
        <div className={styles.message}>
          <h1 className={styles.title}>Coming soon.</h1>
          <p className={styles.details}>{description}</p>
        </div>
      </main>
    </div>
  )
}
