import type { SiteFooterProps } from '@/types/props'
import { Arrow } from '../primitives/Arrow'
import { Star } from '../primitives/Star'
import styles from './SiteFooter.module.css'

export const SiteFooter = ({ dict }: SiteFooterProps) => {
  const { nav, meta, contact } = dict

  return (
    <footer data-tone="deep" className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles.brandRow}>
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
            <Arrow className={`${styles.up} flipRtl`} />
          </a>
        </div>
      </div>
    </footer>
  )
}
