import type { Metadata } from 'next'
import Link from 'next/link'
import { LOCALES } from '@/config/site'
import { getNotFound } from '@/lib/content'
import { Arrow } from '@/components/primitives/Arrow'
import { Star } from '@/components/primitives/Star'
import styles from './not-found.module.css'
import './globals.css'

export const metadata: Metadata = {
  title: '404 — Page not found · Ali Kouhfar',
}

const english = getNotFound('en')

const NotFound = () => (
  <html lang="en" dir="ltr">
    <body>
      <div data-tone="night" className={styles.page}>
        <header className={`wrap ${styles.top}`}>
          <Link className={styles.brand} href="/en">
            <Star className={styles.star} />
            <span className={styles.brandName}>Ali Kouhfar</span>
          </Link>
          <p className={`label ${styles.topCode}`}>404</p>
        </header>

        <main className={`wrap ${styles.main}`}>
          <p className={`label ${styles.eyebrow}`}>{english.eyebrow}</p>
          <p className={styles.giant} aria-hidden="true">
            404
          </p>
          <div className={styles.copy}>
            <h1 className={styles.title}>{english.heading}</h1>
            <p className={styles.desc}>{english.description}</p>
          </div>

          <ul className={styles.locales}>
            {LOCALES.map((locale) => {
              const copy = getNotFound(locale)
              return (
                <li
                  key={locale}
                  lang={locale}
                  dir={locale === 'fa' ? 'rtl' : 'ltr'}
                  className={styles.locale}
                >
                  <p className={`label ${styles.localeCode}`}>
                    {locale.toUpperCase()} — {copy.eyebrow}
                  </p>
                  <h2 className={styles.localeTitle}>{copy.heading}</h2>
                  <p className={styles.localeDesc}>{copy.description}</p>
                  <Link className={styles.localeLink} href={`/${locale}`}>
                    {copy.home}
                    <Arrow className="flipRtl" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </main>
      </div>
    </body>
  </html>
)

export default NotFound
