import { FC } from 'react'

import { CoverProps } from './types'

export const PadinCover: FC<CoverProps> = ({ svgId }) => (
  <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <defs>
      <linearGradient id={`${svgId}-bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#141821" />
        <stop offset="1" stopColor="#263040" />
      </linearGradient>
      <linearGradient id={`${svgId}-shell`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1a202b" />
        <stop offset="1" stopColor="#12161e" />
      </linearGradient>
    </defs>

    <rect width="480" height="360" fill={`url(#${svgId}-bg)`} />
    <g stroke="#93b7f2" strokeOpacity="0.09">
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <path key={n} d={`M0 ${56 + n * 42} H480`} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
        <path key={n} d={`M${40 + n * 44} 0 V360`} />
      ))}
    </g>

    <g>
      <rect x="56" y="66" width="368" height="228" rx="12" fill={`url(#${svgId}-shell)`} stroke="#93b7f2" strokeOpacity="0.22" />
      <rect x="56" y="66" width="368" height="30" rx="12" fill="#1c222d" />
      <rect x="56" y="84" width="368" height="12" fill="#1c222d" />
      <circle cx="74" cy="81" r="3" fill="#93b7f2" opacity="0.6" />
      <circle cx="86" cy="81" r="3" fill="#93b7f2" opacity="0.35" />
      <circle cx="98" cy="81" r="3" fill="#d9932f" opacity="0.8" />
      <text
        x="408"
        y="84"
        fill="#93b7f2"
        fontFamily="ui-monospace, monospace"
        fontSize="7"
        letterSpacing="1.6"
        opacity="0.55"
        textAnchor="end"
      >
        PADIN / ADMIN
      </text>
    </g>

    <g>
      <rect x="56" y="96" width="70" height="198" fill="#161b24" stroke="#93b7f2" strokeOpacity="0.12" />
      {[0, 1, 2, 3, 4].map((n) => (
        <g key={n}>
          <rect x="68" y={116 + n * 30} width="8" height="8" rx="1.5" fill={n === 0 ? '#d9932f' : '#93b7f2'} opacity={n === 0 ? 0.9 : 0.35} />
          <rect x="84" y={118 + n * 30} width={n === 0 ? 28 : 22} height="4" rx="2" fill="#93b7f2" opacity={n === 0 ? 0.55 : 0.22} />
        </g>
      ))}
      <path d="M56 96 V294" stroke="#93b7f2" strokeOpacity="0.18" />
    </g>

    <g>
      {[
        { x: 142, y: 110, w: 126, h: 68, label: 'M-01', active: true },
        { x: 282, y: 110, w: 126, h: 68, label: 'M-02', active: false },
        { x: 142, y: 192, w: 126, h: 68, label: 'M-03', active: false },
        { x: 282, y: 192, w: 126, h: 68, label: 'M-04', active: false },
      ].map((tile) => (
        <g key={tile.label}>
          <rect
            x={tile.x}
            y={tile.y}
            width={tile.w}
            height={tile.h}
            rx="7"
            fill={tile.active ? '#202733' : '#181e29'}
            stroke={tile.active ? '#d9932f' : '#93b7f2'}
            strokeOpacity={tile.active ? 0.55 : 0.16}
          />
          <text
            x={tile.x + 12}
            y={tile.y + 18}
            fill={tile.active ? '#d9932f' : '#93b7f2'}
            fontFamily="ui-monospace, monospace"
            fontSize="7"
            letterSpacing="1.4"
            opacity={tile.active ? 0.9 : 0.4}
          >
            {tile.label}
          </text>
          <rect x={tile.x + 12} y={tile.y + 28} width={tile.w - 34} height="5" rx="2.5" fill="#93b7f2" opacity="0.22" />
          <rect x={tile.x + 12} y={tile.y + 39} width={tile.w - 52} height="5" rx="2.5" fill="#93b7f2" opacity="0.14" />
          <rect x={tile.x + 12} y={tile.y + 50} width={tile.w - 70} height="5" rx="2.5" fill="#d9932f" opacity={tile.active ? 0.55 : 0.2} />
          <circle cx={tile.x + tile.w - 14} cy={tile.y + 14} r="3" fill={tile.active ? '#d9932f' : '#93b7f2'} opacity={tile.active ? 0.9 : 0.3} />
        </g>
      ))}
    </g>

    <g stroke="#93b7f2" strokeOpacity="0.28" fill="none">
      <path d="M424 116 h20 M434 106 v20" />
      <path d="M424 224 h20 M434 214 v20" />
      <path d="M424 154 V202" />
    </g>
    <text
      x="444"
      y="132"
      fill="#93b7f2"
      fontFamily="ui-monospace, monospace"
      fontSize="7"
      letterSpacing="1.2"
      opacity="0.6"
      transform="rotate(90 444 132)"
    >
      MONOREPO
    </text>

    <g stroke="#93b7f2" strokeOpacity="0.3" fill="none">
      <path d="M56 54 h22 M67 43 v22" />
      <path d="M396 310 h22 M407 299 v22" />
    </g>

    <text
      x="54"
      y="34"
      fill="#93b7f2"
      fontFamily="ui-monospace, monospace"
      fontSize="10"
      letterSpacing="2.6"
      opacity="0.75"
    >
      PADIN / B2B MODULES
    </text>
    <text
      x="426"
      y="330"
      fill="#ededed"
      fontFamily="ui-monospace, monospace"
      fontSize="10"
      letterSpacing="2"
      opacity="0.5"
      textAnchor="end"
    >
      C—11
    </text>
  </svg>
)
