import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { DEFAULT_LOCALE, LOCALES, isLocale } from '@/shared/config/site'

export const proxy = (request: NextRequest): NextResponse => {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/models') ||
    pathname.startsWith('/geo') ||
    pathname.startsWith('/og') ||
    pathname.startsWith('/icons') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  const acceptLang = request.headers.get('accept-language')
  const preferred = acceptLang?.split(',')[0]?.split('-')[0] ?? ''
  const locale = isLocale(preferred) ? preferred : DEFAULT_LOCALE

  const hasLocale = LOCALES.some((item) => pathname === `/${item}` || pathname.startsWith(`/${item}/`))
  if (hasLocale) {
    const response = NextResponse.next()
    // Fonts are self-hosted: preload only the faces this locale actually renders.
    // Latin pages never fetch Peyda; the Persian page never fetches the Latin faces.
    const persian = pathname === '/fa' || pathname.startsWith('/fa/')
    const fonts = persian
      ? ['peyda-regular.woff2', 'peyda-semibold.woff2', 'peyda-extrabold.woff2']
      : ['archivo-latin.woff2', 'instrument-sans-latin.woff2', 'instrument-serif-italic-latin.woff2']
    for (const font of fonts) {
      response.headers.append(
        'Link',
        `</fonts/${font}>; rel=preload; as=font; type=font/woff2; crossorigin`,
      )
    }
    return response
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!_next).*)'],
}
