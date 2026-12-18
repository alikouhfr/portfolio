import { GirihField, SectionIntro } from '@/shared'
import type { CapabilitiesProps } from '../../types'
import styles from './Capabilities.module.css'

export const Capabilities = ({ dict }: CapabilitiesProps) => {
  const copy = dict.capabilities

  return (
    <section
      id="capabilities"
      data-tone="plaster"
      className={styles.section}
      aria-labelledby="capabilities-title"
    >
      <div className={styles.field} aria-hidden="true">
        <GirihField id="girih-field-capabilities" scale={0.92} />
      </div>
      <div className={`wrap ${styles.inner}`}>
        <SectionIntro
          id="capabilities"
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          description={copy.desc}
          aside={copy.note}
        />
        <p className={`label ${styles['group-label']}`}>{copy.labels.disciplines}</p>
        <ol className={styles.list}>
          {copy.disciplines.map((discipline, index) => (
            <li key={discipline.code} className={styles.item} data-order={index}>
              <p className={`label ${styles.code}`}>{discipline.code}</p>
              <h3 className={styles.title}>{discipline.title}</h3>
              <p className={styles.summary}>{discipline.summary}</p>
              <p className={`label ${styles['skills-label']}`}>{copy.labels.skills}</p>
              <ul className={styles.skills}>
                {discipline.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
