import type { ActionProps } from '@/types/props'
import { Arrow } from './Arrow'
import styles from './Action.module.css'

export const Action = ({
  href,
  children,
  variant = 'solid',
  external = false,
  arrow = false,
  className,
}: ActionProps) => {
  const classes = [styles.action, styles[variant], className].filter(Boolean).join(' ')
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <a href={href} className={classes} {...externalProps}>
      <span className={styles.face} aria-hidden="true" />
      <span className={styles.text}>{children}</span>
      {arrow ? <Arrow className={`${styles.arrow} flipRtl`} /> : null}
    </a>
  )
}
