import { auth } from '@/lib/auth/config'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isOnAdmin = req.nextUrl.pathname.startsWith('/admin')
  const isOnDashboard = req.nextUrl.pathname.startsWith('/dashboard')
  const isOnAuth = req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/register')
  const isApiAuth = req.nextUrl.pathname.startsWith('/api/auth')
  const isApiAdmin = req.nextUrl.pathname.startsWith('/api/admin')

  if (isApiAuth) return NextResponse.next()

  if (isOnAdmin || isApiAdmin) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL('/login?callbackUrl=/admin', req.nextUrl))
    }
    const role = (req.auth?.user as any)?.role
    if (role !== 'ADMIN' && role !== 'SUPER_ADMIN' && role !== 'EDITOR') {
      return NextResponse.redirect(new URL('/', req.nextUrl))
    }
  }

  if (isOnDashboard) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL('/login?callbackUrl=/dashboard', req.nextUrl))
    }
  }

  if (isOnAuth && isLoggedIn) {
    return NextResponse.redirect(new URL('/', req.nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*', '/login', '/register', '/api/admin/:path*'],
}