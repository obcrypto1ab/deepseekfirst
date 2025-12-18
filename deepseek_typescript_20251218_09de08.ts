import { NextRequest, NextResponse } from 'next/server'
import { authenticateUser } from '@/lib/auth/auth'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const result = await authenticateUser(email, password)

    if (!result.success) {
      return NextResponse.json(
        { error: result.message },
        { status: 401 }
      )
    }

    const response = NextResponse.json({
      success: true,
      user: result.user
    })

    // Set JWT token in cookie
    response.cookies.set('token', result.token || '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    return response
  } catch (error) {
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}