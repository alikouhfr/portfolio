import { LocalClock } from '../chrome/LocalClock'
import { Action } from '../primitives/Action'
import { Arrow } from '../primitives/Arrow'
import { Girih } from '../primitives/Girih'
import type { HeroProps } from '@/types/props'
import styles from './Hero.module.css'

export const Hero = ({ dict, locale, timeZone }: HeroProps) => {
  const { hero, approach, nav } = dict

  return (
    <section id="top" data-tone="night" className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`label ${styles.eyebrow}`}>{hero.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>
            <span className="srOnly">
              {hero.name} — {hero.roleLabel}.
            </span>
            <span className={styles.titleLine} aria-hidden="true">
              {hero.title1}
            </span>
            <span className={`${styles.titleLine} ${styles.titleLine2}`} aria-hidden="true">
              {hero.title2}
            </span>
          </h1>
          <p className={styles.voice}>
            <span className={styles.signature}>{approach.signature}</span>
            <span className={`label ${styles.note}`}>{approach.signatureNote}</span>
          </p>
          <p className={styles.lead}>
            {hero.subtitle}
            <em className={styles.mark}>{hero.subtitleHighlight}</em>
            {hero.subtitleEnd}
          </p>
          <div className={styles.actions}>
            <Action href="#work" arrow>
              {hero.cta}
            </Action>
            <Action href="#contact" variant="ghost">
              {hero.contactCta}
            </Action>
          </div>
        </div>
        <div className={styles.figure} aria-hidden="true">
          <Girih />
        </div>
      </div>

      <div className={`wrap ${styles.spec}`}>
        <div className={styles.specTop}>
          <p className={styles.role}>{hero.role}</p>
          <a href="#work" className={`label ${styles.scroll}`}>
            {hero.scrollHint}
            <Arrow className={`${styles.down} flipRtl`} />
          </a>
        </div>
        <dl className={styles.meta}>
          <div className={styles.cell}>
            <dt className="label">{hero.focusLabel}</dt>
            <dd>{hero.focusValue}</dd>
          </div>
          <div className={styles.cell}>
            <dt className="label">{hero.experienceLabel}</dt>
            <dd>{hero.experienceValue}</dd>
          </div>
          <div className={styles.cell}>
            <dt className="label">{nav.availability}</dt>
            <dd>
              <span className={styles.dot} aria-hidden="true" />
              {hero.statusShort}
            </dd>
          </div>
          <div className={styles.cell}>
            <dt className="label">{hero.location}</dt>
            <dd className={styles.coords} dir="ltr">
              {hero.coordinates}
            </dd>
          </div>
          <div className={styles.cell}>
            <dt className="label">{hero.localTime}</dt>
            <dd>
              <LocalClock locale={locale} timeZone={timeZone} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
