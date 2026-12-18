'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import Image from 'next/image'
import type { GlobeHandle, GlobeCountry } from '../../lib/globe'
import { formatArea, formatPopulation } from '@/shared'
import { GLOBE_MODEL_URL } from '@/shared/config/site'
import type { GlobeMode, GlobeStatus, GlobeStudyProps } from '../../types'
import styles from './GlobeStudy.module.css'

export const GlobeStudy = ({ locale, copy, countries, highlights }: GlobeStudyProps) => {
  const [active, setActive] = useState(countries[0].code)
  const [mode, setMode] = useState<GlobeMode>('globe')
  const [status, setStatus] = useState<GlobeStatus>('idle')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<GlobeHandle | null>(null)

  const activeCountry = useMemo(
    () => countries.find((country) => country.code === active) ?? countries[0],
    [active, countries],
  )

  const toCountry = useCallback(
    (code: string): GlobeCountry => {
      const country = countries.find((item) => item.code === code) ?? countries[0]
      return { code: country.code, centroid: country.centroid }
    },
    [countries],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nav = navigator as Navigator & {
      deviceMemory?: number
      connection?: { saveData?: boolean }
    }
    const lowPower =
      (nav.hardwareConcurrency ?? 8) <= 2 ||
      (nav.deviceMemory ?? 8) <= 2 ||
      nav.connection?.saveData === true

    if (lowPower) {
      setStatus('flat')
      setMode('flat')
      return
    }

    let cancelled = false

    const start = async () => {
      setStatus('loading')
      try {
        const { mountGlobe } = await import('../../lib/globe')
        const canvas = canvasRef.current
        if (!canvas || cancelled) return
        const handle = await mountGlobe(canvas, {
          modelUrl: GLOBE_MODEL_URL,
          initial: toCountry(countries[0].code),
          reducedMotion,
        })
        if (cancelled) {
          handle.dispose()
          return
        }
        handleRef.current = handle
        setStatus('ready')
      } catch {
        if (!cancelled) {
          setStatus('flat')
          setMode('flat')
        }
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          void start()
        }
      },
      { rootMargin: '240px 0px' },
    )
    observer.observe(viewport)

    return () => {
      cancelled = true
      observer.disconnect()
      handleRef.current?.dispose()
      handleRef.current = null
    }
  }, [countries, toCountry])

  useEffect(() => {
    if (status !== 'ready') return
    handleRef.current?.select(toCountry(active))
  }, [active, status, toCountry])

  const onCanvasKey = (event: KeyboardEvent<HTMLCanvasElement>) => {
    const handle = handleRef.current
    if (!handle || mode !== 'globe') return

    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-0.16, 0],
      ArrowRight: [0.16, 0],
      ArrowUp: [0, -0.12],
      ArrowDown: [0, 0.12],
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    handle.rotateBy(move[0], move[1])
  }

  return (
    <figure data-tone="night" className={styles.study} aria-labelledby="globe-study-title">
      <header className={styles.head}>
        <p className={`label ${styles.kicker}`}>{copy.kicker}</p>
        <h4 id="globe-study-title" className={styles.title}>
          {copy.title}
        </h4>
        <p className={styles.body}>{copy.body}</p>
      </header>

      <div className={styles.layout}>
        <div className={styles.stage}>
          <div
            ref={viewportRef}
            className={styles.viewport}
            data-mode={mode}
            data-status={status}
          >
            <div className={styles['globe-layer']}>
              <Image
                className={styles.poster}
                src="/geo/globe-still.svg"
                alt={copy.stillAlt}
                width={600}
                height={600}
                unoptimized
              />
              <canvas
                ref={canvasRef}
                className={styles.canvas}
                tabIndex={status === 'ready' ? 0 : -1}
                role="img"
                aria-label={`${copy.title} — ${copy.drag}`}
                onKeyDown={onCanvasKey}
              />
            </div>

            <div className={styles['flat-layer']}>
              <div className={styles['flat-frame']}>
                <Image
                  className={styles.map}
                  src="/geo/world-2d.svg"
                  alt={copy.mapAlt}
                  width={1000}
                  height={500}
                  unoptimized
                />
                <svg
                  className={styles.overlay}
                  viewBox="0 0 1000 500"
                  aria-hidden="true"
                  focusable="false"
                >
                  {countries.map((country) => (
                    <path
                      key={country.code}
                      d={highlights[country.code].d}
                      className={country.code === active ? styles.hi : styles['hi-off']}
                    />
                  ))}
                  {activeCountry ? (
                    <circle
                      className={styles.marker}
                      cx={((activeCountry.centroid[0] + 180) / 360) * 1000}
                      cy={((90 - activeCountry.centroid[1]) / 180) * 500}
                      r={4.5}
                    />
                  ) : null}
                </svg>
              </div>
            </div>
          </div>

          <div className={styles.toolbar}>
            {status === 'flat' ? (
              <p className={styles['fallback-note']}>{copy.fallback}</p>
            ) : (
              <div className={styles.toggle} role="group" aria-label={copy.viewLabel}>
                <button
                  type="button"
                  className={styles.seg}
                  aria-pressed={mode === 'flat'}
                  onClick={() => setMode('flat')}
                >
                  {copy.viewFlat}
                </button>
                <button
                  type="button"
                  className={styles.seg}
                  aria-pressed={mode === 'globe'}
                  onClick={() => setMode('globe')}
                >
                  {copy.viewGlobe}
                </button>
              </div>
            )}
            {mode === 'globe' && status === 'ready' ? (
              <p className={`label ${styles.hint}`}>{copy.drag}</p>
            ) : null}
          </div>
        </div>

        <div className={styles.panel}>
          <p className={`label ${styles['panel-label']}`}>{copy.countries}</p>
          <ul className={styles['country-list']}>
            {countries.map((country) => (
              <li key={country.code}>
                <button
                  type="button"
                  className={styles.country}
                  aria-pressed={country.code === active}
                  onClick={() => setActive(country.code)}
                >
                  <span className={styles['country-name']}>{country.name[locale]}</span>
                  <span className={styles['country-meta']}>{country.capital[locale]}</span>
                </button>
              </li>
            ))}
          </ul>

          <p className="sr-only" aria-live="polite">
            {copy.selected} — {activeCountry.name[locale]}
          </p>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt className="label">{copy.capital}</dt>
              <dd>{activeCountry.capital[locale]}</dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">{copy.region}</dt>
              <dd>{activeCountry.region[locale]}</dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">{copy.population}</dt>
              <dd>{formatPopulation(activeCountry.population, locale)}</dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">{copy.area}</dt>
              <dd>{formatArea(activeCountry.area, locale)}</dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">{copy.neighbours}</dt>
              <dd>{formatPopulation(activeCountry.borders, locale)}</dd>
            </div>
          </dl>
          <p className={styles.source}>{copy.source}</p>
        </div>
      </div>
    </figure>
  )
}
