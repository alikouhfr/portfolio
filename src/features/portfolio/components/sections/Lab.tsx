import { getUi } from '../../lib/content'
import type { LabProps } from '../../types'
import { GirihField, SectionIntro } from '@/shared'
import { GirihTile } from './GirihTile'
import styles from './Lab.module.css'

export const Lab = ({ dict, locale }: LabProps) => {
  const copy = dict.lab
  const ui = getUi(locale)

  return (
    <section id="lab" data-tone="plaster-2" className={styles.section} aria-labelledby="lab-title">
      <div className={styles.field} aria-hidden="true">
        <GirihField id="girih-field-lab" scale={0.95} />
      </div>
      <div className={`wrap ${styles.inner}`}>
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
              {index === 0 ? <GirihTile copy={ui.tile} /> : null}
              <p className={`label ${styles['stack-label']}`}>{copy.labels.stack}</p>
              <ul className={styles.tags}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className={styles['note-line']}>{copy.note}</p>
      </div>
    </section>
  )
}
