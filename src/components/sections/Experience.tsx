import type { ExperienceSectionProps } from '@/types/props'
import { Arrow } from '../primitives/Arrow'
import { SectionIntro } from '../primitives/SectionIntro'
import styles from './Experience.module.css'

export const ExperienceSection = ({ dict, companies }: ExperienceSectionProps) => {
  const copy = dict.experience

  return (
    <section
      id="experience"
      data-tone="night"
      className={styles.section}
      aria-labelledby="experience-title"
    >
      <div className="wrap">
        <SectionIntro
          id="experience"
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          aside={copy.count}
          description={copy.desc}
        />

        <ol className={styles.ledger}>
          {companies.map((company) => (
            <li key={company.id} className={styles.job}>
              <div className={styles.when}>
                <p className={`label ${styles.period}`}>{company.period}</p>
                {company.current ? (
                  <p className={`label ${styles.current}`}>
                    <span className={styles.dot} aria-hidden="true" />
                    {copy.labels.current}
                  </p>
                ) : null}
              </div>

              <div className={styles.main}>
                <div className={styles.head}>
                  <p className={`label ${styles.kicker}`}>{copy.labels.organisation}</p>
                  <h3 className={styles.company}>{company.company}</h3>
                  <p className={styles.role}>
                    {company.role}
                    <span className={styles.scope}> — {company.scope}</span>
                  </p>
                </div>

                <div className={styles.work}>
                  <p className={`label ${styles.workLabel}`}>{copy.labels.work}</p>
                  <ul className={styles.projects}>
                    {company.projects.map((project) => (
                      <li key={project.title} className={styles.project}>
                        <div className={styles.projectHead}>
                          <h4 className={styles.projectTitle}>
                            {project.link ? (
                              <a
                                className={styles.projectLink}
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {project.title}
                                <Arrow className="flipRtl" />
                              </a>
                            ) : (
                              project.title
                            )}
                          </h4>
                          {project.status === 'nda' ? (
                            <span className={styles.status}>{copy.labels.underNda}</span>
                          ) : null}
                          {project.status === 'cancelled' ? (
                            <span className={`${styles.status} ${styles.statusOff}`}>
                              {copy.labels.cancelled}
                            </span>
                          ) : null}
                        </div>
                        <p className={styles.note}>{project.note}</p>
                        <p className={styles.stack}>{project.stack.join(' · ')}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles.noteLine}>
          <span>{copy.note}</span>
        </p>
      </div>
    </section>
  )
}
