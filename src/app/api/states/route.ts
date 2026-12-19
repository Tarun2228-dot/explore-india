import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const slug = searchParams.get('slug')
    const withDistricts = searchParams.get('districts') === 'true'
    const withDestinations = searchParams.get('destinations') === 'true'
    
    if (slug) {
      // Get single state
      const state = await prisma.state.findUnique({
        where: { slug },
        include: {
          districts: withDistricts ? {
            include: {
              _count: { select: { destinations: true } },
              destinations: withDestinations ? {
                where: { isPublished: true },
                take: 12,
                orderBy: { viewCount: 'desc' },
                include: {
                  images: { where: { isPrimary: true }, take: 1 },
                },
              } : false,
            },
            orderBy: { name: 'asc' },
          } : false,
          _count: { select: { destinations: true, districts: true } },
        },
      })
      
      if (!state) {
        return NextResponse.json({ error: 'State not found' }, { status: 404 })
      }
      
      return NextResponse.json(state)
    }
    
    // Get all states
    const states = await prisma.state.findMany({
      where: { country: { code: 'IN' } },
      include: {
        _count: { select: { destinations: true, districts: true } },
      },
      orderBy: [{ isLaunched: 'desc' }, { sortOrder: 'asc' }, { name: 'asc' }],
    })
    
    return NextResponse.json(states)
  } catch (error) {
    console.error('Error fetching states:', error)
    return NextResponse.json(
      { error: 'Failed to fetch states' },
      { status: 500 }
    )
  }
}