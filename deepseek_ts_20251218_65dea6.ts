import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { getToken } from 'next-auth/jwt'

const prisma = new PrismaClient()

export async function GET(request: Request) {
  // We'll get the token from the request and verify the user is admin
  // For simplicity, we are using the middleware to protect the route, so we assume the user is admin
  const settings = await prisma.settings.findFirst()
  return NextResponse.json(settings)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { websiteName, logo, description, aiEnabled, pricingText, homepageContent } = body

    let settings = await prisma.settings.findFirst()
    if (settings) {
      settings = await prisma.settings.update({
        where: { id: settings.id },
        data: { websiteName, logo, description, aiEnabled, pricingText, homepageContent }
      })
    } else {
      settings = await prisma.settings.create({
        data: { websiteName, logo, description, aiEnabled, pricingText, homepageContent }
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}