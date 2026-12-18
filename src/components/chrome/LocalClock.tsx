'use client'

import { useEffect, useState } from 'react'
import type { LocalClockProps } from '@/types/props'
import styles from './LocalClock.module.css'

export const LocalClock = ({ locale, timeZone }: LocalClockProps) => {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    })

    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = window.setInterval(tick, 20000)
    return () => window.clearInterval(id)
  }, [locale, timeZone])

  return (
    <span className={styles.clock} dir="ltr">
      {time}
    </span>
  )
}
