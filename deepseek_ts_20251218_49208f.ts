import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import * as jose from 'jose'

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value

  // If there's no token and the user is trying to access a protected route, redirect to login
  const protectedRoutes = ['/dashboard', '/admin']
  const isProtectedRoute = protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route))

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // If there's a token, verify it
  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET)
      await jose.jwtVerify(token, secret)
    } catch (error) {
      // If token is invalid, redirect to login
      if (isProtectedRoute) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }
    }
  }

  // For admin routes, check if the user is admin
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (token) {
      try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET)
        const { payload } = await jose.jwtVerify(token, secret)
        if (!payload.isAdmin) {
          return NextResponse.redirect(new URL('/dashboard', request.url))
        }
      } catch (error) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }
    }
  }

  return NextResponse.next()
}