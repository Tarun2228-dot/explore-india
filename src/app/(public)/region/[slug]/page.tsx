import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db/prisma'

const regions = {
  'north-india': {
    name: 'North India',
    description: 'From the Himalayas to the Golden Temple, experience the crown of India',
    icon: '⛰️',
    states: ['Jammu & Kashmir', 'Ladakh', 'Himachal Pradesh', 'Punjab', 'Uttarakhand', 'Haryana', 'Delhi', 'Uttar Pradesh'],
    color: 'bg-blue-500',
  },
  'south-india': {
    name: 'South India',
    description: 'Temples, backwaters, beaches & ancient traditions in the peninsula',
    icon: '🌊',
    states: ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana', 'Puducherry'],
    color: 'bg-emerald-500',
  },
  'east-india': {
    name: 'East India',
    description: 'Rich culture, tribal heritage & the Sundarbans mangroves',
    icon: '🌳',
    states: ['West Bengal', 'Odisha', 'Bihar', 'Jharkhand', 'Sikkim'],
    color: 'bg-green-500',
  },
  'west-india': {
    name: 'West India',
    description: 'Deserts, coastlines, Bollywood & the Western Ghats',
    icon: '🏛️',
    states: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Goa', 'Madhya Pradesh', 'Dadra & Nagar Haveli', 'Daman & Diu'],
    color: 'bg-orange-500',
  },
  'central-india': {
    name: 'Central India',
    description: 'Heart of India with ancient temples, forests & tribal culture',
    icon: '⛰️',
    states: ['Madhya Pradesh', 'Chhattisgarh'],
    color: 'bg-amber-500',
  },
  'northeast-india': {
    name: 'Northeast India',
    description: 'Seven sisters - unexplored paradise of hills, valleys & cultures',
    icon: '💎',
    states: ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Tripura', 'Sikkim'],
    color: 'bg-purple-500',
  },
}

interface RegionPageProps {
  params: Promise<{ slug: string }>
}

async function getStatesInRegion(stateNames: string[]) {
  return prisma.state.findMany({
    where: {
      name: { in: stateNames },
      country: { code: 'IN' },
    },
    include: {
      _count: { select: { destinations: true, districts: true } },
    },
    orderBy: [{ isLaunched: 'desc' }, { sortOrder: 'asc' }, { name: 'asc' }],
  })
}

async function getFeaturedDestinationsInRegion(stateNames: string[]) {
  const states = await prisma.state.findMany({
    where: { name: { in: stateNames }, country: { code: 'IN' } },
    select: { id: true },
  })
  const stateIds = states.map(s => s.id)

  return prisma.destination.findMany({
    where: {
      stateId: { in: stateIds },
      isPublished: true,
      isFeatured: true,
    },
    include: {
      state: { select: { name: true, slug: true } },
      district: { select: { name: true, slug: true } },
      images: { where: { isPrimary: true }, take: 1 },
      _count: { select: { favorites: true } },
    },
    orderBy: { viewCount: 'desc' },
    take: 8,
  })
}

export async function generateMetadata({ params }: RegionPageProps): Promise<Metadata> {
  const { slug } = await params
  const region = regions[slug as keyof typeof regions]
  return {
    title: region ? `${region.name} - Explore India` : 'Region - Explore India',
    description: region ? `Explore ${region.name.toLowerCase()} - ${region.description}` : 'Discover regions of India.',
  }
}

export default async function RegionPage({ params }: RegionPageProps) {
  const { slug } = await params
  const region = regions[slug as keyof typeof regions]

  if (!region) {
    notFound()
  }

  const [states, featuredDestinations] = await Promise.all([
    getStatesInRegion(region.states),
    getFeaturedDestinationsInRegion(region.states),
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-5xl mb-4 block">{region.icon}</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              {region.name}
            </h1>
            <p className="text-xl text-india-navy-light/90 mb-8">{region.description}</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {region.states.map((stateName) => (
                <span key={stateName} className="px-3 py-1 text-sm bg-white/10 rounded-full border border-white/20">
                  {stateName}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Featured Destinations */}
      {featuredDestinations.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="font-display text-3xl font-bold text-india-navy mb-2">
                Featured Destinations
              </h2>
              <p className="text-india-navy-light/70">Must-visit places in {region.name}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDestinations.map((dest) => (
                <article key={dest.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                  {dest.images[0] && (
                    <a href={`/destinations/${dest.slug}`} className="block aspect-4-3 relative">
                      <img
                        src={dest.images[0].url}
                        alt={dest.images[0].altText}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-1 text-xs rounded-full bg-white/90 text-india-navy font-medium">
                          {dest.state.name}
                        </span>
                      </div>
                    </a>
                  )}
                  <div className="p-4">
                    <a href={`/destinations/${dest.slug}`}>
                      <h3 className="font-semibold text-india-navy mb-1 hover:text-india-saffron transition-colors line-clamp-1">
                        {dest.name}
                      </h3>
                    </a>
                    <p className="text-sm text-gray-500 line-clamp-2">{dest.shortDescription}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a href={`/explore?region=${slug}`} className="text-india-saffron hover:underline font-medium">
                View all destinations in {region.name} →
              </a>
            </div>
          </div>
        </section>
      )}

      {/* States in Region */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-bold text-india-navy mb-2">
              States in {region.name}
            </h2>
            <p className="text-india-navy-light/70">{states.length} states & union territories</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {states.map((state) => (
              <a
                key={state.slug}
                href={`/states/${state.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-india-saffron/30 hover:shadow-lg transition-all"
              >
                {state.heroImage && (
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={state.heroImage}
                      alt={state.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span className={state.isLaunched
                        ? 'inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium'
                        : 'inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 font-medium'
                      }>
                        {state.isLaunched ? '🟢 Launched' : '🟡 Coming Soon'}
                      </span>
                    </div>
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-semibold text-india-navy group-hover:text-india-saffron transition-colors mb-2">
                    {state.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                    {state.shortIntro || state.description?.slice(0, 100) || 'Explore this amazing state'}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{state._count.destinations} destinations</span>
                    <span>{state._count.districts} districts</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-india-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">{states.length}</div>
              <div className="text-india-navy-light/70 text-sm mt-1">States & UTs</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">
                {states.filter(s => s.isLaunched).length}
              </div>
              <div className="text-india-navy-light/70 text-sm mt-1">Launched</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">
                {states.filter(s => !s.isLaunched).length}
              </div>
              <div className="text-india-navy-light/70 text-sm mt-1">Coming Soon</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">
                {states.reduce((sum, s) => sum + s._count.destinations, 0)}
              </div>
              <div className="text-india-navy-light/70 text-sm mt-1">Total Destinations</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}