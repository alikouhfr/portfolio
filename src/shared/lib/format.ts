export const formatNumber = (value: number, locale: string, pad = 0): string =>
  new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : locale, {
    minimumIntegerDigits: Math.max(pad, 1),
    useGrouping: pad === 0,
  }).format(value)

export const formatPopulation = (value: number, locale: string): string =>
  new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : locale).format(value)

export const formatArea = (value: number, locale: string): string =>
  `${new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : locale).format(value)} km²`
