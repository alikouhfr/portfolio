import { GLOBE_PROJECT_ID } from '@/config/site'
import { getFeaturedCountries, getGlobeHighlights, getUi } from '@/lib/content'
import { formatNumber } from '@/lib/format'
import type { WorkProps } from '@/types/props'
import { Arrow } from '../primitives/Arrow'
import { SectionIntro } from '../primitives/SectionIntro'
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
            const statusLabel =
              project.visibility === 'nda'
                ? copy.labels.nda
                : project.link
                  ? copy.labels.live
                  : copy.labels.published

            return (
              <article
                key={project.id}
                className={styles.record}
                aria-labelledby={`work-${index + 1}-title`}
              >
                <header className={styles.meta}>
                  <p className={`label ${styles.indexLabel}`}>
                    <span className={styles.index} aria-hidden="true">
                      {number}
                    </span>
                    {copy.labels.project} · {project.year}
                  </p>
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
                    <span className={styles.badge}>{statusLabel}</span>
                  </p>
                  <div className={styles.stack}>
                    <p className={`label ${styles.stackLabel}`}>{copy.labels.technologies}</p>
                    <ul className={styles.stackList}>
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
                      <Arrow className="flipRtl" />
                    </a>
                  ) : null}
                </header>

                <div className={styles.brief}>
                  {[
                    { label: copy.labels.challenge, text: project.challenge },
                    { label: copy.labels.approach, text: project.approach },
                    { label: copy.labels.outcome, text: project.outcome },
                  ].map((beat) => (
                    <div key={beat.label} className={styles.beat}>
                      <p className={`label ${styles.beatLabel}`}>{beat.label}</p>
                      <p className={styles.beatText}>{beat.text}</p>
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
