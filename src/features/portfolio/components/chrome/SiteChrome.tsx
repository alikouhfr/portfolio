'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { formatNumber, Star } from '@/shared'
import type { SiteChromeProps } from '../../types'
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
      document.documentElement.classList.remove('menu-open')
    }
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [])

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    document.documentElement.classList.add('menu-open')
    dialog.showModal()
    setOpen(true)
  }, [])

  const closeMenu = useCallback(() => {
    document.documentElement.classList.remove('menu-open')
    dialogRef.current?.close()
  }, [])

  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeMenu()
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {skipLabel}
      </a>

      <nav aria-label={primaryLabel} className={styles.rail}>
        <a className={styles.brand} href="#top" aria-label={brand}>
          <Star className={styles.star} />
          <span className={styles['brand-name']}>{brand}</span>
        </a>

        <ul className={styles.links}>
          {links.map((link, index) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={styles['rail-link']}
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

        <div className={styles['rail-foot']}>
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
            <span className="sr-only">{availability}</span>
          </p>
        </div>
      </nav>

      <header className={styles.bar}>
        <a className={styles['bar-brand']} href="#top" aria-label={brand}>
          <Star className={styles['bar-star']} />
          <span className={styles['bar-name']}>{brand}</span>
        </a>
        <button
          type="button"
          className={styles['menu-button']}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="site-index"
          aria-label={`${indexLabel} — ${menuLabel}`}
          onClick={openMenu}
        >
          <span>{indexLabel}</span>
          <span className={styles['menu-icon']} aria-hidden="true" />
        </button>
      </header>

      <dialog
        id="site-index"
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="site-index-title"
        onClick={onDialogClick}
      >
        <div className={styles['dialog-inner']}>
          <div className={styles['dialog-top']}>
            <p id="site-index-title" className={`label ${styles['dialog-title']}`}>
              {indexLabel}
            </p>
            <button
              type="button"
              className={styles['close-button']}
              onClick={closeMenu}
              aria-label={closeLabel}
            >
              <span>{closeLabel}</span>
              <span className={styles['close-mark']} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={mobileLabel} className={styles['dialog-nav']}>
            {links.map((link, index) => (
              <a key={link.id} href={`#${link.id}`} className={styles['dialog-link']} onClick={closeMenu}>
                <span className={styles['dialog-num']} aria-hidden="true">
                  {formatNumber(index + 1, locale, 2)}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className={styles['dialog-foot']}>
            <ul className={styles['dialog-locales']} aria-label={languageLabel}>
              {locales.map((code) => (
                <li key={code}>
                  <a
                    href={`/${code}`}
                    hrefLang={code}
                    lang={code}
                    className={styles['dialog-locale']}
                    aria-current={code === locale ? 'true' : undefined}
                  >
                    {code.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles['dialog-status']}>
              <span className={styles.dot} aria-hidden="true" />
              {availability}
            </p>
            <a className={styles['dialog-email']} href={`mailto:${email}`} dir="ltr">
              {email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}
