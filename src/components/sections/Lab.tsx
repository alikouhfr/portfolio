import type { LabProps } from '@/types/props'
import { SectionIntro } from '../primitives/SectionIntro'
import styles from './Lab.module.css'

export const Lab = ({ dict }: LabProps) => {
  const copy = dict.lab

  return (
    <section id="lab" data-tone="plaster-2" className={styles.section} aria-labelledby="lab-title">
      <div className="wrap">
        <SectionIntro
          id="lab"
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          aside={copy.count}
          description={copy.desc}
        />

        <ol className={styles.notes}>
          {copy.items.map((item, index) => (
            <li key={item.code} className={styles.note} data-order={index}>
              <p className={`label ${styles.code}`}>{item.code}</p>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.description}</p>
              <p className={`label ${styles.stackLabel}`}>{copy.labels.stack}</p>
              <ul className={styles.tags}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className={styles.noteLine}>{copy.note}</p>
      </div>
    </section>
  )
}
