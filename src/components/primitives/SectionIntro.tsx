import type { SectionIntroProps } from '@/types/props'
import styles from './SectionIntro.module.css'

export const SectionIntro = ({ id, eyebrow, heading, aside, description }: SectionIntroProps) => (
  <header className={styles.head}>
    <div className={styles.top}>
      <p className={`label ${styles.eyebrow}`}>
        <span className={styles.tick} aria-hidden="true" />
        {eyebrow}
      </p>
      {aside ? <p className={`label ${styles.aside}`}>{aside}</p> : null}
    </div>
    <div className={styles.body}>
      {description ? <p className={styles.desc}>{description}</p> : null}
      <h2 id={`${id}-title`} className={styles.title}>
        {heading}
      </h2>
    </div>
  </header>
)
