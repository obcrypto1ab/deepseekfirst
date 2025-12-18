import { NextRequest, NextResponse } from 'next/server'
import { initDatabase } from '@/lib/database/schema'
import { verifyToken } from '@/lib/auth/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const tokenData = verifyToken(token)
    if (!tokenData.valid || !tokenData.data.isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const db = await initDatabase()
    const settings = db.data.settings[0]

    return NextResponse.json(settings)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const tokenData = verifyToken(token)
    if (!tokenData.valid || !tokenData.data.isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const updates = await request.json()
    const db = await initDatabase()

    if (db.data.settings.length === 0) {
      db.data.settings.push({
        ...updates,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
    } else {
      const currentSettings = db.data.settings[0]
      db.data.settings[0] = {
        ...currentSettings,
        ...updates,
        updatedAt: new Date().toISOString()
      }
    }

    await db.write()

    return NextResponse.json({
      success: true,
      settings: db.data.settings[0]
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}