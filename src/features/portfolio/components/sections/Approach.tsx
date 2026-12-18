import type { ApproachProps } from '../../types'
import { Arrow, GirihMark, SectionIntro } from '@/shared'
import styles from './Approach.module.css'

export const Approach = ({ dict, portraitAlt }: ApproachProps) => {
  const copy = dict.approach

  return (
    <section
      id="approach"
      data-tone="plaster"
      className={styles.section}
      aria-labelledby="approach-title"
    >
      <div className={styles.mark} aria-hidden="true">
        <GirihMark guides />
      </div>
      <div className={`wrap ${styles.inner}`}>
        <SectionIntro id="approach" eyebrow={copy.eyebrow} heading={copy.heading} />

        <div className={styles.layout}>
          <div className={styles.aside}>
            <figure className={styles.portrait}>
              <picture>
                <source
                  type="image/avif"
                  srcSet="/images/portrait/portrait-560.avif 560w, /images/portrait/portrait-880.avif 880w"
                  sizes="(min-width: 980px) 34vw, 92vw"
                />
                <source
                  type="image/webp"
                  srcSet="/images/portrait/portrait-560.webp 560w, /images/portrait/portrait-880.webp 880w"
                  sizes="(min-width: 980px) 34vw, 92vw"
                />
                <img
                  src="/images/portrait/portrait-880.jpg"
                  srcSet="/images/portrait/portrait-560.jpg 560w, /images/portrait/portrait-880.jpg 880w"
                  sizes="(min-width: 980px) 34vw, 92vw"
                  width={880}
                  height={1100}
                  alt={portraitAlt}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
            <p className={styles.lead}>{copy.lead}</p>
          </div>

          <div className={styles.main}>
            <ol className={styles.principles}>
              {copy.principles.map((principle) => (
                <li key={principle.code} className={styles.principle}>
                  <p className={`label ${styles.code}`}>{principle.code}</p>
                  <p className={styles.pair}>
                    <span className={styles.structural}>{principle.structural}</span>
                    <Arrow className={`${styles['pair-arrow']} flip-rtl`} />
                    <span className={styles.applied}>{principle.applied}</span>
                  </p>
                  <p className={styles.desc}>{principle.description}</p>
                </li>
              ))}
            </ol>

            <dl className={styles.facts}>
              {copy.facts.map((fact) => (
                <div key={fact.label} className={styles.fact}>
                  <dt className="label">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p className={styles['section-note']}>
          <span>{copy.sectionNote}</span>
        </p>
      </div>
    </section>
  )
}
