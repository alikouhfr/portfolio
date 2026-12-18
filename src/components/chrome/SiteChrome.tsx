'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { formatNumber } from '@/lib/format'
import type { SiteChromeProps } from '@/types/props'
import { Star } from '../primitives/Star'
import styles from './SiteChrome.module.css'

export const SiteChrome = ({
  locale,
  locales,
  brand,
  links,
  availability,
  menuLabel,
  indexLabel,
  closeLabel,
  skipLabel,
  primaryLabel,
  mobileLabel,
  languageLabel,
  email,
}: SiteChromeProps) => {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const ids = ['top', ...links.map((link) => link.id)]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [links])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => {
      setOpen(false)
      document.documentElement.classList.remove('menuOpen')
    }
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [])

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    document.documentElement.classList.add('menuOpen')
    dialog.showModal()
    setOpen(true)
  }, [])

  const closeMenu = useCallback(() => {
    document.documentElement.classList.remove('menuOpen')
    dialogRef.current?.close()
  }, [])

  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeMenu()
  }

  return (
    <>
      <a className="skipLink" href="#main">
        {skipLabel}
      </a>

      <nav aria-label={primaryLabel} className={styles.rail}>
        <a className={styles.brand} href="#top" aria-label={brand}>
          <Star className={styles.star} />
          <span className={styles.brandName}>{brand}</span>
        </a>

        <ul className={styles.links}>
          {links.map((link, index) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={styles.railLink}
                aria-current={active === link.id ? 'location' : undefined}
                aria-label={`${formatNumber(index + 1, locale, 2)} — ${link.label}`}
              >
                <span className={styles.num} aria-hidden="true">
                  {formatNumber(index + 1, locale, 2)}
                </span>
                <span className={styles.tip} aria-hidden="true">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.railFoot}>
          <ul className={styles.locales} aria-label={languageLabel}>
            {locales.map((code) => (
              <li key={code}>
                <a
                  href={`/${code}`}
                  hrefLang={code}
                  lang={code}
                  className={styles.locale}
                  aria-current={code === locale ? 'true' : undefined}
                >
                  {code.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            <span className="srOnly">{availability}</span>
          </p>
        </div>
      </nav>

      <header className={styles.bar}>
        <a className={styles.barBrand} href="#top" aria-label={brand}>
          <Star className={styles.barStar} />
          <span className={styles.barName}>{brand}</span>
        </a>
        <button
          type="button"
          className={styles.menuButton}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="site-index"
          aria-label={`${indexLabel} — ${menuLabel}`}
          onClick={openMenu}
        >
          <span>{indexLabel}</span>
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>
      </header>

      <dialog
        id="site-index"
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="site-index-title"
        onClick={onDialogClick}
      >
        <div className={styles.dialogInner}>
          <div className={styles.dialogTop}>
            <p id="site-index-title" className={`label ${styles.dialogTitle}`}>
              {indexLabel}
            </p>
            <button
              type="button"
              className={styles.closeButton}
              onClick={closeMenu}
              aria-label={closeLabel}
            >
              <span>{closeLabel}</span>
              <span className={styles.closeMark} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={mobileLabel} className={styles.dialogNav}>
            {links.map((link, index) => (
              <a key={link.id} href={`#${link.id}`} className={styles.dialogLink} onClick={closeMenu}>
                <span className={styles.dialogNum} aria-hidden="true">
                  {formatNumber(index + 1, locale, 2)}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className={styles.dialogFoot}>
            <ul className={styles.dialogLocales} aria-label={languageLabel}>
              {locales.map((code) => (
                <li key={code}>
                  <a
                    href={`/${code}`}
                    hrefLang={code}
                    lang={code}
                    className={styles.dialogLocale}
                    aria-current={code === locale ? 'true' : undefined}
                  >
                    {code.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.dialogStatus}>
              <span className={styles.dot} aria-hidden="true" />
              {availability}
            </p>
            <a className={styles.dialogEmail} href={`mailto:${email}`} dir="ltr">
              {email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}
