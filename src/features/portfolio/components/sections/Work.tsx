import { GLOBE_PROJECT_ID } from '@/shared/config/site'
import { getFeaturedCountries, getGlobeHighlights, getUi } from '../../lib/content'
import { formatNumber } from '@/shared'
import type { WorkProps } from '../../types'
import { Arrow, GirihMark, SectionIntro } from '@/shared'
import { GlobeStudy } from './GlobeStudy'
import styles from './Work.module.css'

export const Work = ({ dict, locale, projects }: WorkProps) => {
  const copy = dict.selectedWork
  const ui = getUi(locale)

  return (
    <section id="work" data-tone="plaster" className={styles.section} aria-labelledby="work-title">
      <div className="wrap">
        <SectionIntro
          id="work"
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          aside={copy.count}
          description={copy.desc}
        />

        <div className={styles.list}>
          {projects.map((project, index) => {
            const number = formatNumber(index + 1, locale, 2)
            const isGlobe = project.id === GLOBE_PROJECT_ID
            const status = project.visibility === 'nda' ? 'nda' : project.link ? 'live' : 'published'
            const statusLabel =
              status === 'nda'
                ? copy.labels.nda
                : status === 'live'
                  ? copy.labels.live
                  : copy.labels.published

            return (
              <article
                key={project.id}
                className={styles.record}
                aria-labelledby={`work-${index + 1}-title`}
              >
                <header className={styles.meta}>
                  <div className={styles.seal} aria-hidden="true">
                    <GirihMark />
                  </div>
                  <div className={styles['index-row']}>
                    <span className={styles.index} aria-hidden="true">
                      {number}
                    </span>
                    <p className={styles['index-meta']}>
                      <span className={`label ${styles['index-label']}`}>{copy.labels.project}</span>
                      <span className={styles.year}>{project.year}</span>
                    </p>
                  </div>
                  <h3 id={`work-${index + 1}-title`} className={styles.title}>
                    {project.title}
                  </h3>
                  <p className={styles.category}>{project.category}</p>
                  <p className={styles.marks}>
                    <span className={styles.scope}>
                      {project.scope === 'client'
                        ? copy.labels.clientProject
                        : copy.labels.personalProject}
                    </span>
                    <span className={styles.badge} data-status={status}>
                      {statusLabel}
                    </span>
                  </p>
                  <div className={styles.stack}>
                    <p className={`label ${styles['stack-label']}`}>{copy.labels.technologies}</p>
                    <ul className={styles['stack-list']}>
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  {project.link ? (
                    <a
                      className={styles.visit}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {copy.labels.visit}
                      <Arrow className="flip-rtl" />
                    </a>
                  ) : null}
                </header>

                <div className={styles.brief}>
                  {[
                    { label: copy.labels.challenge, text: project.challenge },
                    { label: copy.labels.approach, text: project.approach },
                    { label: copy.labels.outcome, text: project.outcome },
                  ].map((beat, beatIndex) => (
                    <div key={beat.label} className={styles.beat}>
                      <div className={styles['beat-head']}>
                        <span className={styles['beat-index']} aria-hidden="true">
                          {formatNumber(beatIndex + 1, locale, 2)}
                        </span>
                        <p className={`label ${styles['beat-label']}`}>{beat.label}</p>
                      </div>
                      <p className={styles['beat-text']}>{beat.text}</p>
                    </div>
                  ))}
                </div>

                {isGlobe ? (
                  <div className={styles.wide}>
                    <GlobeStudy
                      locale={locale}
                      copy={ui.globe}
                      countries={getFeaturedCountries()}
                      highlights={getGlobeHighlights()}
                    />
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>

        <p className={styles.note}>
          <span>{copy.note}</span>
        </p>
      </div>
    </section>
  )
}
