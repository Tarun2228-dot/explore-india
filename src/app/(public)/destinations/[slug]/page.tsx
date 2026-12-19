import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db/prisma'
import { DestinationDetail } from './DestinationDetail'

interface Props {
  params: Promise<{ slug: string }>
}

async function getDestination(slug: string) {
  return prisma.destination.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { sortOrder: 'asc' } },
      state: { select: { name: true, slug: true, code: true } },
      district: { select: { name: true, slug: true } },
      city: { select: { name: true, slug: true } },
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
      },
      _count: { select: { favorites: true } },
    },
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const destination = await getDestination(slug)
  
  if (!destination) {
    return { title: 'Destination Not Found' }
  }
  
  return {
    title: destination.metaTitle || `${destination.name} - Explore India`,
    description: destination.metaDescription || destination.shortDescription,
    keywords: destination.keywords || [],
    openGraph: {
      title: destination.metaTitle || destination.name,
      description: destination.metaDescription || destination.shortDescription,
      images: destination.images[0] ? [destination.images[0].url] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: destination.metaTitle || destination.name,
      description: destination.metaDescription || destination.shortDescription,
      images: destination.images[0] ? [destination.images[0].url] : [],
    },
  }
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params
  const destination = await getDestination(slug)
  
  if (!destination) {
    notFound()
  }
  
  return <DestinationDetail destination={destination} />
}