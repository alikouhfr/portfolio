import type { SiteFooterProps } from '../../types'
import { Arrow, Star } from '@/shared'
import styles from './SiteFooter.module.css'

export const SiteFooter = ({ dict }: SiteFooterProps) => {
  const { nav, meta, contact } = dict

  return (
    <footer data-tone="deep" className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles['brand-row']}>
            <Star className={styles.star} />
            <p className={styles.name}>{nav.brand}</p>
          </div>
          <p className={`label ${styles.meta}`}>
            {nav.role} · {nav.portfolio}
          </p>
          <p className={styles.tagline}>{meta.tagline}</p>
        </div>

        <div className={styles.legal}>
          <p className={styles.copyright}>
            © 2026 {nav.brand} — {contact.rights}
          </p>
          <a className={`label ${styles.top}`} href="#top">
            {contact.backToTop}
            <Arrow className={`${styles.up} flip-rtl`} />
          </a>
        </div>
      </div>
    </footer>
  )
}
