import { NextRequest, NextResponse } from 'next/server'

// Runs before the request reaches a route (called middleware.ts before Next.js 16).
export function proxy(request: NextRequest) {
  if (!request.cookies.has('demo-session')) {
    const url = new URL('/login', request.url)
    url.searchParams.set('from', request.nextUrl.pathname)
    return NextResponse.redirect(url)
  }
  const response = NextResponse.next()
  response.headers.set('x-demo-proxy', 'allowed')
  return response
}

export const config = { matcher: '/protected/:path*' }
