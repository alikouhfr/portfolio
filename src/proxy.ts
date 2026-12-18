import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { DEFAULT_LOCALE, LOCALES, isLocale } from '@/config/site'

export const proxy = (request: NextRequest) => {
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
    // Latin pages never fetch Vazirmatn; the Persian page never fetches Archivo/Literata.
    const persian = pathname === '/fa' || pathname.startsWith('/fa/')
    const fonts = persian
      ? ['vazirmatn-arabic.woff2', 'vazirmatn-latin.woff2']
      : ['archivo-latin.woff2', 'literata-latin.woff2', 'literata-italic-latin.woff2']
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
