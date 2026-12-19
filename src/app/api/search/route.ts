import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { searchFiltersSchema } from '@/lib/validations/destination'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const filters = searchFiltersSchema.parse(Object.fromEntries(searchParams))
    
    const query = filters.q || ''
    const page = filters.page || 1
    const limit = Math.min(filters.limit || 20, 50)
    const skip = (page - 1) * limit
    
    // Build where clause
    const where: any = {
      isPublished: true,
    }
    
    // Text search using PostgreSQL full-text search
    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { shortDescription: { contains: query, mode: 'insensitive' } },
        { fullDescription: { contains: query, mode: 'insensitive' } },
        { state: { name: { contains: query, mode: 'insensitive' } } },
        { district: { name: { contains: query, mode: 'insensitive' } } },
      ]
    }
    
    // Apply filters
    if (filters.state) {
      where.state = { slug: filters.state }
    }
    if (filters.district) {
      where.district = { slug: filters.district }
    }
    if (filters.category) {
      where.category = filters.category
    }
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
      where.category = { in: ['WATERFALL', 'LAKE', 'BEACH', 'MOUNTAIN_HILL', 'FOREST_WILDLIFE', 'RIVER', 'DAM_RESERVOIR'] }
    }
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
        // Distance sorting would require PostGIS
        orderBy = { viewCount: 'desc' }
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
      query: filters.q,
    })
  } catch (error) {
    console.error('Error searching destinations:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}

// POST /api/search/suggestions - Get autocomplete suggestions
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { q, limit = 10 } = body
    
    if (!q || q.length < 2) {
      return NextResponse.json({ suggestions: [] })
    }
    
    const suggestions = await prisma.destination.findMany({
      where: {
        isPublished: true,
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { state: { name: { contains: q, mode: 'insensitive' } } },
          { district: { name: { contains: q, mode: 'insensitive' } } },
        ],
      },
      select: {
        id: true,
        name: true,
        slug: true,
        category: true,
        state: { select: { name: true, slug: true } },
        district: { select: { name: true, slug: true } },
      },
      take: limit,
      orderBy: { viewCount: 'desc' },
    })
    
    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error('Error fetching suggestions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch suggestions' },
      { status: 500 }
    )
  }
}