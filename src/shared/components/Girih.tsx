import { buildGirih } from '../lib/girih'
import type { GirihProps } from '../types'
import type { CSSProperties } from 'react'
import styles from './Girih.module.css'

export const Girih = ({ still = false, className }: GirihProps) => {
  const pattern = buildGirih()
  const rootClass = [styles.svg, still ? '' : styles.anim, className].filter(Boolean).join(' ')

  return (
    <svg
      className={rootClass}
      viewBox={`0 0 ${pattern.view} ${pattern.view}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className={styles.structure}>
        {pattern.groups.map((group) => (
          <path
            key={group.delay}
            className={styles.line}
            pathLength={1}
            d={group.d}
            style={{ '--d': `${group.delay}s` } as CSSProperties}
          />
        ))}
      </g>
      <g className={styles.surface}>
        {pattern.fills.map((fill, index) => (
          <path
            key={index}
            className={`${styles.fill} ${styles[fill.tone]}`}
            d={fill.d}
            style={{ '--f': `${1.15 + fill.delay}s` } as CSSProperties}
          />
        ))}
      </g>
      <circle
        className={styles.ring}
        cx={pattern.center}
        cy={pattern.center}
        r={pattern.disc}
      />
      <circle
        className={styles['ring-inner']}
        cx={pattern.center}
        cy={pattern.center}
        r={pattern.disc - 16}
      />
    </svg>
  )
}
