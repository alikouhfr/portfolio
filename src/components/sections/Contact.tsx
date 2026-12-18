import { formatNumber } from '@/lib/format'
import type { ContactProps } from '@/types/props'
import { CopyEmail } from '../chrome/CopyEmail'
import { Girih } from '../primitives/Girih'
import { Arrow } from '../primitives/Arrow'
import styles from './Contact.module.css'

export const Contact = ({ dict, locale, email, githubUrl, linkedinUrl, links }: ContactProps) => {
  const copy = dict.contact

  return (
    <section id="contact" data-tone="lapis" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.girih} aria-hidden="true">
        <Girih still />
      </div>
      <div className={`wrap ${styles.inner}`}>
        <header className={styles.head}>
          <p className={`label ${styles.eyebrow}`}>
            <span className={styles.tick} aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 id="contact-title" className={styles.title}>
            {copy.heading}
          </h2>
        </header>

        <div className={styles.grid}>
          <div className={styles.reach}>
            <p className={`label ${styles.prompt}`}>{copy.promptContact}</p>
            <a className={styles.email} href={`mailto:${email}`} dir="ltr">
              {email}
            </a>
            <div className={styles.emailFoot}>
              <CopyEmail email={email} copyLabel={copy.copyEmail} copiedLabel={copy.copied} />
              <p className={styles.hint}>{copy.emailHint}</p>
            </div>

            <p className={`label ${styles.prompt}`}>{copy.promptConnect}</p>
            <ul className={styles.social}>
              <li>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                  <Arrow className="flipRtl" />
                </a>
              </li>
              <li>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <Arrow className="flipRtl" />
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.info}>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt className={`label ${styles.whoami}`}>{copy.whoami}</dt>
                <dd>{copy.whoamiValue}</dd>
              </div>
              <div className={styles.fact}>
                <dt className="label">{copy.statusLabel}</dt>
                <dd>
                  <span className={styles.dot} aria-hidden="true" />
                  {copy.status}
                </dd>
              </div>
              <div className={styles.fact}>
                <dt className="label">{copy.locationLabel}</dt>
                <dd>{copy.location}</dd>
              </div>
              <div className={styles.fact}>
                <dt className="label">{copy.languagesLabel}</dt>
                <dd>{copy.languages}</dd>
              </div>
            </dl>

            <nav className={styles.index} aria-label={copy.navLabel}>
              <p className={`label ${styles.indexLabel}`}>{copy.navLabel}</p>
              <ul>
                {links.map((link, index) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`}>
                      <span className={styles.indexNum}>{formatNumber(index + 1, locale, 2)}</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
