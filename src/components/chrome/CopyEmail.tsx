'use client'

import { useEffect, useRef, useState } from 'react'
import type { CopyEmailProps } from '@/types/props'
import styles from './CopyEmail.module.css'

export const CopyEmail = ({ email, copyLabel, copiedLabel }: CopyEmailProps) => {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
    },
    [],
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button type="button" className={styles.button} onClick={copy}>
      <span className={styles.text} aria-live="polite">
        {copied ? copiedLabel : copyLabel}
      </span>
    </button>
  )
}
