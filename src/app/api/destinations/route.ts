import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { destinationCreateSchema, searchFiltersSchema } from '@/lib/validations/destination'
import { auth } from '@/lib/auth/config'

// GET /api/destinations - List destinations with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const filters = searchFiltersSchema.parse(Object.fromEntries(searchParams))
    
    const page = filters.page || 1
    const limit = Math.min(filters.limit || 20, 50)
    const skip = (page - 1) * limit
    
    const where: any = {
      isPublished: true,
    }
    
    // Text search
    if (filters.q) {
      where.OR = [
        { name: { contains: filters.q, mode: 'insensitive' } },
        { shortDescription: { contains: filters.q, mode: 'insensitive' } },
        { fullDescription: { contains: filters.q, mode: 'insensitive' } },
      ]
    }
    
    // State filter
    if (filters.state) {
      where.state = { slug: filters.state }
    }
    
    // District filter
    if (filters.district) {
      where.district = { slug: filters.district }
    }
    
    // Category filter
    if (filters.category) {
      where.category = filters.category
    }
    
    // Sub-category filter
    if (filters.subCategory) {
      where.subCategory = filters.subCategory
    }
    
    // Boolean filters
    if (filters.familyFriendly) {
      where.facilities = { has: 'family_friendly' }
    }
    if (filters.adventure) {
      where.category = 'ADVENTURE'
    }
    if (filters.religious) {
      where.category = { in: ['TEMPLE', 'RELIGIOUS_OTHER'] }
    }
    if (filters.nature) {
      where.category = { in: ['WATERFALL', 'LAKE', 'BEACH', 'MOUNTAIN_HILL', 'FOREST_WILDLIFE', 'RIVER'] }
    }
    
    // Duration filter (would need a duration field mapping)
    // Accessibility filter
    if (filters.accessibility) {
      where.accessibility = { contains: filters.accessibility, mode: 'insensitive' }
    }
    
    // Build orderBy
    let orderBy: any = { viewCount: 'desc' }
    switch (filters.sort) {
      case 'name':
        orderBy = { name: 'asc' }
        break
      case 'recent':
        orderBy = { createdAt: 'desc' }
        break
      case 'distance':
        if (filters.lat && filters.lng) {
          // For distance sorting, we'd need PostGIS or raw query
          // Fallback to popularity for now
          orderBy = { viewCount: 'desc' }
        }
        break
      default:
        orderBy = { viewCount: 'desc' }
    }
    
    const [destinations, total] = await Promise.all([
      prisma.destination.findMany({
        where,
        include: {
          state: { select: { name: true, slug: true } },
          district: { select: { name: true, slug: true } },
          city: { select: { name: true, slug: true } },
          images: {
            where: { isPrimary: true },
            take: 1,
          },
          _count: {
            select: { favorites: true },
          },
        },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.destination.count({ where }),
    ])
    
    return NextResponse.json({
      destinations,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching destinations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch destinations' },
      { status: 500 }
    )
  }
}

// POST /api/destinations - Create destination (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session || !['ADMIN', 'EDITOR'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const body = await request.json()
    const data = destinationCreateSchema.parse(body)
    
    // Check slug uniqueness
    const existing = await prisma.destination.findUnique({
      where: { slug: data.slug },
    })
    
    if (existing) {
      return NextResponse.json(
        { error: 'Destination with this slug already exists' },
        { status: 400 }
      )
    }
    
    const destination = await prisma.destination.create({
      data: {
        ...data,
        publishedAt: data.isPublished ? new Date() : null,
      },
    })
    
    // Update state and district destination counts
    await Promise.all([
      prisma.state.update({
        where: { id: data.stateId },
        data: { destinationCount: { increment: 1 } },
      }),
      prisma.district.update({
        where: { id: data.districtId },
        data: { destinationCount: { increment: 1 } },
      }),
    ])
    
    return NextResponse.json(destination, { status: 201 })
  } catch (error) {
    console.error('Error creating destination:', error)
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create destination' },
      { status: 500 }
    )
  }
}