import { buildGirihMotif } from '../lib/girih'
import type { GirihMarkProps } from '../types'
import styles from './GirihMark.module.css'

export const GirihMark = ({ guides = false, className }: GirihMarkProps) => {
  const { star, octagon, diamond, ring, axis } = buildGirihMotif()
  const classes = [styles.mark, className].filter(Boolean).join(' ')

  return (
    <svg className={classes} viewBox="-130 -130 260 260" aria-hidden="true" focusable="false">
      {guides ? <path className={styles.guide} d={ring + axis} /> : null}
      <path className={styles.shape} d={octagon} />
      <path className={styles.shape} d={star} />
      <path className={styles.shape} d={diamond} />
    </svg>
  )
}
