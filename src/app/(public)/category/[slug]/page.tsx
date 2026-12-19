'use client'

import { useEffect, useState } from 'react'
import { notFound } from 'next/navigation'
import { CategoryFilter } from '@/components/category/CategoryFilter'

const categoryLabels: Record<string, { name: string; description: string; icon: string }> = {
  TEMPLE: { name: 'Temples', description: 'Ancient & sacred temples across India', icon: '🕉️' },
  HISTORICAL_MONUMENT: { name: 'Historical Monuments', description: 'Forts, monuments & heritage sites', icon: '🏛️' },
  FORT: { name: 'Forts', description: 'Magnificent forts & citadels', icon: '🏰' },
  PALACE: { name: 'Palaces', description: 'Royal palaces & maharaja residences', icon: '🏯' },
  WATERFALL: { name: 'Waterfalls', description: 'Cascading waterfalls & natural pools', icon: '💧' },
  LAKE: { name: 'Lakes', description: 'Serene lakes & reservoirs', icon: '🌊' },
  BEACH: { name: 'Beaches', description: 'Pristine coastal paradises', icon: '🏖️' },
  MOUNTAIN_HILL: { name: 'Mountains & Hills', description: 'Scenic peaks & hill stations', icon: '⛰️' },
  FOREST_WILDLIFE: { name: 'Wildlife & Forests', description: 'National parks & sanctuaries', icon: '🌳' },
  CULTURAL_HERITAGE: { name: 'Cultural Heritage', description: 'UNESCO sites & cultural landmarks', icon: '🏺' },
  ADVENTURE: { name: 'Adventure', description: 'Thrilling activities & adventure sports', icon: '🧗' },
  FOOD_EXPERIENCE: { name: 'Food Experiences', description: 'Culinary journeys & local cuisines', icon: '🍛' },
  HIDDEN_GEM: { name: 'Hidden Gems', description: 'Offbeat & lesser-known destinations', icon: '💎' },
  RELIGIOUS_OTHER: { name: 'Religious Sites', description: 'Churches, gurudwaras, mosques & more', icon: '⛪' },
  MUSEUM: { name: 'Museums', description: 'Museums & cultural institutions', icon: '🖼️' },
  CAVE: { name: 'Caves', description: 'Ancient caves & rock formations', icon: '🕳️' },
  ISLAND: { name: 'Islands', description: 'Beautiful islands & archipelagos', icon: '🏝️' },
  RIVER: { name: 'Rivers', description: 'Sacred & scenic rivers', icon: '🌊' },
  DAM_RESERVOIR: { name: 'Dams & Reservoirs', description: 'Engineering marvels & water bodies', icon: '🚧' },
  VIEWPOINT: { name: 'Viewpoints', description: 'Scenic overlooks & panoramic vistas', icon: '🔭' },
  PARK_GARDEN: { name: 'Parks & Gardens', description: 'Botanical gardens & urban parks', icon: '🌸' },
  OTHER: { name: 'Other', description: 'Other interesting places', icon: '📍' },
}

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

interface Destination {
  id: string
  name: string
  slug: string
  category: string
  shortDescription: string
  state: { name: string; slug: string }
  district: { name: string; slug: string }
  images: { url: string; altText: string }[]
  isFeatured: boolean
  isHiddenGem: boolean
  verificationStatus: string
  viewCount: number
  _count: { favorites: number }
}

interface State {
  slug: string
  name: string
  isLaunched: boolean
  _count: { destinations: number }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = slug.toUpperCase()
  const info = categoryLabels[category as keyof typeof categoryLabels]

  if (!info) {
    notFound()
  }

  return (
    <CategoryPageClient slug={slug} info={info} />
  )
}

function CategoryPageClient({ slug, info }: { slug: string; info: { name: string; description: string; icon: string } }) {
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [states, setStates] = useState<State[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [destRes, statesRes] = await Promise.all([
          fetch(`/api/destinations?category=${slug.toUpperCase()}`),
          fetch('/api/states')
        ])
        const destData = await destRes.json()
        const statesData = await statesRes.json()
        setDestinations(destData.destinations || [])
        setStates(statesData || [])
      } catch (error) {
        console.error('Failed to fetch category data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">{info.icon} {info.name}</h1>
            <p className="text-xl text-india-navy-light/90">{info.description}</p>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                <div className="aspect-4-3 bg-gray-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">{info.icon} {info.name}</h1>
          <p className="text-xl text-india-navy-light/90">{info.description}</p>
        </div>
      </header>

      {/* Filters */}
      <CategoryFilter slug={slug} states={states} />

      {/* Results */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-500">
            {destinations.length} {destinations.length === 1 ? 'destination' : 'destinations'} found
          </p>
        </div>

        {destinations.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">{info.icon}</span>
            <h3 className="text-xl font-semibold text-india-navy mb-2">No destinations yet</h3>
            <p className="text-gray-500 mb-6">
              We&apos;re still adding {info.name.toLowerCase()} to our database. Check back soon!
            </p>
            <a href="/explore" className="text-india-saffron hover:underline">Browse all destinations →</a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((dest) => (
              <article key={dest.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                {dest.images[0] && (
                  <a href={`/destinations/${dest.slug}`} className="block aspect-4-3 relative">
                    <img
                      src={dest.images[0].url}
                      alt={dest.images[0].altText}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex gap-1">
                      <span className="px-2 py-1 text-xs rounded-full bg-white/90 text-india-navy font-medium">
                        {info.icon} {info.name}
                      </span>
                      {dest.isFeatured && (
                        <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-700 font-medium">
                          Featured
                        </span>
                      )}
                      {dest.isHiddenGem && (
                        <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700 font-medium">
                          Hidden Gem
                        </span>
                      )}
                    </div>
                  </a>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <span className="font-medium text-india-navy">{dest.state.name}</span>
                    <span>•</span>
                    <span>{dest.district.name}</span>
                  </div>
                  <a href={`/destinations/${dest.slug}`}>
                    <h3 className="font-semibold text-india-navy mb-1 hover:text-india-saffron transition-colors line-clamp-1">
                      {dest.name}
                    </h3>
                  </a>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{dest.shortDescription}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{dest._count.favorites} saves</span>
                    <span>{dest.viewCount.toLocaleString()} views</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}