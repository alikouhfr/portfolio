import type { IconProps } from '@/types/props'

export const Star = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M5.4 5.4h21.2v21.2H5.4z" />
    <path fill="currentColor" d="M16 1.06 30.94 16 16 30.94 1.06 16z" />
  </svg>
)
