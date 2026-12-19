import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { destinationUpdateSchema } from '@/lib/validations/destination'
import { auth } from '@/lib/auth/config'

interface RouteParams {
  params: Promise<{ slug: string }>
}

// GET /api/destinations/[slug] - Get single destination
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params
    
    const destination = await prisma.destination.findUnique({
      where: { slug },
      include: {
        state: { select: { id: true, name: true, slug: true, code: true } },
        district: { select: { id: true, name: true, slug: true } },
        city: { select: { id: true, name: true, slug: true } },
        images: { orderBy: { sortOrder: 'asc' } },
        nearbyDestinations: {
          include: {
            nearbyDestination: {
              include: {
                images: { where: { isPrimary: true }, take: 1 },
                state: { select: { name: true, slug: true } },
                district: { select: { name: true, slug: true } },
              },
            },
          },
          orderBy: { distanceKm: 'asc' },
        },
      },
    })
    
    if (!destination) {
      return NextResponse.json({ error: 'Destination not found' }, { status: 404 })
    }
    
    // Increment view count
    await prisma.destination.update({
      where: { id: destination.id },
      data: { viewCount: { increment: 1 } },
    })
    
    return NextResponse.json(destination)
  } catch (error) {
    console.error('Error fetching destination:', error)
    return NextResponse.json(
      { error: 'Failed to fetch destination' },
      { status: 500 }
    )
  }
}

// PATCH /api/destinations/[slug] - Update destination (admin only)
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth()
    
    if (!session || !['ADMIN', 'EDITOR'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { slug } = await params
    const body = await request.json()
    const data = destinationUpdateSchema.parse(body)
    
    // Check if destination exists
    const existing = await prisma.destination.findUnique({
      where: { slug },
    })
    
    if (!existing) {
      return NextResponse.json({ error: 'Destination not found' }, { status: 404 })
    }
    
    // Check slug uniqueness if changed
    if (data.slug && data.slug !== slug) {
      const slugExists = await prisma.destination.findUnique({
        where: { slug: data.slug },
      })
      if (slugExists) {
        return NextResponse.json(
          { error: 'Destination with this slug already exists' },
          { status: 400 }
        )
      }
    }
    
    const destination = await prisma.destination.update({
      where: { slug },
      data: {
        ...data,
        publishedAt: data.isPublished && !existing.isPublished ? new Date() : existing.publishedAt,
      },
    })
    
    return NextResponse.json(destination)
  } catch (error) {
    console.error('Error updating destination:', error)
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to update destination' },
      { status: 500 }
    )
  }
}

// DELETE /api/destinations/[slug] - Delete destination (admin only)
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth()
    
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const { slug } = await params
    
    const existing = await prisma.destination.findUnique({
      where: { slug },
    })
    
    if (!existing) {
      return NextResponse.json({ error: 'Destination not found' }, { status: 404 })
    }
    
    await prisma.destination.delete({
      where: { slug },
    })
    
    // Update state and district destination counts
    await Promise.all([
      prisma.state.update({
        where: { id: existing.stateId },
        data: { destinationCount: { decrement: 1 } },
      }),
      prisma.district.update({
        where: { id: existing.districtId },
        data: { destinationCount: { decrement: 1 } },
      }),
    ])
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting destination:', error)
    return NextResponse.json(
      { error: 'Failed to delete destination' },
      { status: 500 }
    )
  }
}