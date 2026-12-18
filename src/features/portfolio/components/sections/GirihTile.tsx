'use client'

import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { buildGirihMotif } from '@/shared'
import type { TileHandle } from '../../lib/tile'
import type { GirihTileProps, TileStatus } from '../../types'
import styles from './GirihTile.module.css'

export const GirihTile = ({ copy }: GirihTileProps) => {
  const [status, setStatus] = useState<TileStatus>('idle')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<TileHandle | null>(null)
  const motif = buildGirihMotif()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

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
      return
    }

    let cancelled = false

    const start = async () => {
      setStatus('loading')
      try {
        const { mountTile } = await import('../../lib/tile')
        const canvas = canvasRef.current
        if (!canvas || cancelled) return
        const handle = await mountTile(canvas, { reducedMotion })
        if (cancelled) {
          handle.dispose()
          return
        }
        handleRef.current = handle
        setStatus('ready')
      } catch {
        if (!cancelled) setStatus('flat')
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          void start()
        }
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(stage)

    return () => {
      cancelled = true
      observer.disconnect()
      handleRef.current?.dispose()
      handleRef.current = null
    }
  }, [])

  const onCanvasKey = (event: KeyboardEvent<HTMLCanvasElement>) => {
    const handle = handleRef.current
    if (!handle) return

    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-0.18, 0],
      ArrowRight: [0.18, 0],
      ArrowUp: [0, -0.14],
      ArrowDown: [0, 0.14],
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    handle.rotateBy(move[0], move[1])
  }

  return (
    <div className={styles.widget}>
      <div ref={stageRef} className={`${styles.stage} chamfer-frame`} data-status={status}>
        <svg className={styles.poster} viewBox="-120 -120 240 240" aria-hidden="true" focusable="false">
          <path className={styles.plate} d={motif.octagon} />
          <path className={styles.star} d={motif.star} />
          <path className={styles.inlay} d={motif.diamond} />
        </svg>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          role="img"
          aria-label={copy.label}
          tabIndex={status === 'ready' ? 0 : -1}
          onKeyDown={onCanvasKey}
        />
      </div>
      <p className={status === 'flat' ? styles.fallback : `label ${styles.hint}`}>
        {status === 'flat' ? copy.fallback : status === 'ready' ? copy.hint : ''}
      </p>
    </div>
  )
}
