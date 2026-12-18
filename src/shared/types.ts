import type { PropsWithChildren } from 'react'

export type ActionProps = PropsWithChildren<{
  href: string
  variant?: 'solid' | 'ghost'
  external?: boolean
  arrow?: boolean
  className?: string
}>

export type IconProps = {
  className?: string
}

export type GirihProps = {
  still?: boolean
  className?: string
}

export type GirihFieldProps = {
  id: string
  scale?: number
  className?: string
}

export type GirihMarkProps = {
  guides?: boolean
  className?: string
}

export type SectionIntroProps = {
  id: string
  eyebrow: string
  heading: string
  aside?: string
  description?: string
}
