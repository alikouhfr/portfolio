import { FC } from 'react'

import { CoverProps } from './types'

export const KeramatCover: FC<CoverProps> = ({ svgId }) => (
  <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <defs>
      <linearGradient id={`${svgId}-bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#151b19" />
        <stop offset="1" stopColor="#2c3934" />
      </linearGradient>
      <linearGradient id={`${svgId}-card`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f5f4f0" />
        <stop offset="1" stopColor="#e6e3dc" />
      </linearGradient>
      <clipPath id={`${svgId}-clip`}>
        <rect width="288" height="168" rx="14" />
      </clipPath>
    </defs>

    <rect width="480" height="360" fill={`url(#${svgId}-bg)`} />

    <g stroke="#93b7f2" strokeOpacity="0.08">
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <path key={n} d={`M0 ${72 + n * 44} H480`} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
        <path key={n} d={`M${36 + n * 46} 0 V360`} />
      ))}
    </g>

    <circle cx="240" cy="184" r="152" fill="none" stroke="#93b7f2" strokeOpacity="0.12" />
    <circle cx="240" cy="184" r="116" fill="none" stroke="#93b7f2" strokeOpacity="0.08" />

    <g transform="translate(88 94) rotate(-4 144 84)">
      <rect x="7" y="11" width="288" height="168" rx="14" fill="#0a0d0b" opacity="0.4" />

      <g clipPath={`url(#${svgId}-clip)`}>
        <rect width="288" height="168" rx="14" fill={`url(#${svgId}-card)`} />
        <rect width="288" height="32" fill="#1c1e22" />
        <rect y="32" width="288" height="3" fill="#d9932f" />
        <text
          x="16"
          y="21"
          fill="#ededed"
          fontFamily="ui-monospace, monospace"
          fontSize="8"
          letterSpacing="1.8"
          opacity="0.85"
        >
          KERAMAT / MEMBER CARD
        </text>

        <circle cx="42" cy="82" r="23" fill="#e6e3dc" stroke="#a8a59e" strokeWidth="1" />
        <circle cx="42" cy="75" r="7" fill="#62605b" />
        <path d="M27 97 C30 86 54 86 57 97 Z" fill="#62605b" />

        <rect x="78" y="66" width="96" height="9" rx="2" fill="#1c1e22" />
        <rect x="78" y="84" width="68" height="6" rx="2" fill="#62605b" />
        <rect x="78" y="98" width="124" height="4" rx="2" fill="#a8a59e" />

        <g>
          <circle cx="246" cy="76" r="21" fill="none" stroke="#d9932f" strokeWidth="1.4" />
          <path
            d="M238 76 L244 82 L255 69"
            fill="none"
            stroke="#d9932f"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <text
          x="16"
          y="126"
          fill="#62605b"
          fontFamily="ui-monospace, monospace"
          fontSize="7"
          letterSpacing="1.6"
        >
          RETIRED / ACTIVE SERVICE
        </text>

        {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
          <rect key={n} x={16 + n * 10} y="138" width={n % 3 === 0 ? 4 : 2} height="14" fill="#1c1e22" opacity="0.55" />
        ))}
        <rect x="220" y="138" width="52" height="14" rx="2" fill="#d9932f" opacity="0.16" />
        <text
          x="246"
          y="148"
          fill="#1c1e22"
          fontFamily="ui-monospace, monospace"
          fontSize="7"
          letterSpacing="1.2"
          textAnchor="middle"
        >
          1404 / NDA
        </text>
      </g>

      <rect width="288" height="168" rx="14" fill="none" stroke="#1c1e22" strokeOpacity="0.12" />
    </g>

    <g stroke="#93b7f2" strokeOpacity="0.3" fill="none">
      <path d="M54 66 h22 M65 55 v22" />
      <path d="M396 290 h22 M407 279 v22" />
    </g>

    <text
      x="54"
      y="42"
      fill="#93b7f2"
      fontFamily="ui-monospace, monospace"
      fontSize="10"
      letterSpacing="2.6"
      opacity="0.75"
    >
      RETIREMENT SERVICES / FA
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
      C—10
    </text>
  </svg>
)
