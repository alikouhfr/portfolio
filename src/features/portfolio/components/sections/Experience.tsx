import { formatNumber, Arrow, GirihField, SectionIntro } from '@/shared'
import type { ExperienceSectionProps } from '../../types'
import styles from './Experience.module.css'

export const ExperienceSection = ({ dict, locale, companies }: ExperienceSectionProps) => {
  const copy = dict.experience
  const labels = copy.labels

  return (
    <section
      id="experience"
      data-tone="night"
      className={styles.section}
      aria-labelledby="experience-title"
    >
      <div className={styles.field} aria-hidden="true">
        <GirihField id="girih-field-experience" scale={1.6} />
      </div>
      <div className={`wrap ${styles.inner}`}>
        <SectionIntro
          id="experience"
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          aside={copy.count}
          description={copy.desc}
        />

        <ol className={styles.ledger}>
          {companies.map((company, companyIndex) => (
            <li key={company.id} className={styles.job}>
              <div className={styles.when}>
                <p className={styles.index} aria-hidden="true">
                  {formatNumber(companyIndex + 1, locale, 2)}
                </p>
                <p className={`label ${styles.period}`}>{company.period}</p>
                {company.current ? (
                  <p className={styles.current}>
                    <span className={styles.dot} aria-hidden="true" />
                    {labels.current}
                  </p>
                ) : null}
              </div>

              <div className={styles.main}>
                <header className={styles.head}>
                  <p className={`label ${styles.kicker}`}>{labels.organisation}</p>
                  <h3 className={styles.company}>{company.company}</h3>
                  <p className={styles.role}>{company.role}</p>
                  <p className={styles.scope}>{company.scope}</p>
                </header>

                <div className={styles.work}>
                  <p className={`label ${styles['work-label']}`}>{labels.work}</p>
                  <ul className={styles.projects}>
                    {company.projects.map((project, projectIndex) => (
                      <li key={project.title} className={styles.project} data-status={project.status}>
                        <span className={styles['project-index']} aria-hidden="true">
                          {formatNumber(projectIndex + 1, locale, 2)}
                        </span>
                        <div className={styles['project-id']}>
                          <h4 className={styles['project-title']}>
                            {project.link ? (
                              <a
                                className={styles['project-link']}
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {project.title}
                                <Arrow className="flip-rtl" />
                              </a>
                            ) : (
                              project.title
                            )}
                          </h4>
                          {project.status === 'nda' ? (
                            <span className={styles.status}>{labels.underNda}</span>
                          ) : null}
                          {project.status === 'cancelled' ? (
                            <span className={`${styles.status} ${styles['status-off']}`}>
                              {labels.cancelled}
                            </span>
                          ) : null}
                        </div>
                        <div className={styles['project-body']}>
                          <p className={styles.note}>{project.note}</p>
                          <ul className={styles.stack}>
                            {project.stack.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles['note-line']}>
          <span>{copy.note}</span>
        </p>
      </div>
    </section>
  )
}
