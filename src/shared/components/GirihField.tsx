import { buildGirihTile } from '../lib/girih'
import type { GirihFieldProps } from '../types'
import styles from './GirihField.module.css'

export const GirihField = ({ id, scale = 1, className }: GirihFieldProps) => {
  const { tile, d } = buildGirihTile()
  const classes = [styles.field, className].filter(Boolean).join(' ')

  return (
    <svg className={classes} aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id={id}
          width={tile}
          height={tile}
          patternUnits="userSpaceOnUse"
          patternTransform={scale === 1 ? undefined : `scale(${scale})`}
        >
          <path d={d} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
