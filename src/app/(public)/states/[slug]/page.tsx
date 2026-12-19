import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db/prisma'
import { StateDetail } from './StateDetail'

interface Props {
  params: Promise<{ slug: string }>
}

async function getState(slug: string) {
  return prisma.state.findUnique({
    where: { slug },
    include: {
      country: true,
      districts: {
        include: {
          _count: { select: { destinations: true, cities: true } },
        },
        orderBy: { name: 'asc' },
      },
      destinations: {
        where: { isPublished: true },
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          state: { select: { name: true, slug: true } },
          district: { select: { name: true, slug: true } },
        },
        orderBy: { viewCount: 'desc' },
        take: 12,
      },
      _count: {
        select: { destinations: true, districts: true, travelGuides: true },
      },
    },
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const state = await getState(slug)
  
  if (!state) {
    return { title: 'State Not Found' }
  }
  
  return {
    title: `${state.name} - Explore India`,
    description: state.shortIntro || state.description || `Explore ${state.name} - discover destinations, temples, forts, waterfalls, and more in ${state.name}, India.`,
    openGraph: {
      title: `${state.name} - Explore India`,
      description: state.shortIntro || state.description || `Explore ${state.name} - discover destinations, temples, forts, waterfalls, and more.`,
      images: state.heroImage ? [state.heroImage] : [],
    },
  }
}

export default async function StatePage({ params }: Props) {
  const { slug } = await params
  const state = await getState(slug)
  
  if (!state) {
    notFound()
  }
  
  return <StateDetail state={state} />
}