'use client'

import { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, ArrowRight, Building2, Waves, TreePine, Mountain, Sparkles, MapPin as MapPinIcon, Calendar, Users, Star, Share2, Download, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { StateCard } from '@/components/destinations/StateCard'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils/cn'

interface State {
  id: string
  name: string
  slug: string
  code: string
  type: 'STATE' | 'UNION_TERRITORY'
  description: string | null
  shortIntro: string | null
  heroImage: string | null
  destinationCount: number
  isLaunched: boolean
  sortOrder: number
  districts: Array<{
    id: string
    name: string
    slug: string
    heroImage: string | null
    destinationCount: number
    _count: { destinations: number; cities: number }
  }>
  destinations: Array<{
    id: string
    name: string
    slug: string
    category: string
    shortDescription: string
    state: { name: string; slug: string }
    district: { name: string; slug: string }
    images: { url: string; altText: string; isPrimary: boolean }[]
    isFeatured: boolean
    isHiddenGem: boolean
    viewCount: number
    _count: { favorites: number }
  }>
  _count: {
    destinations: number
    districts: number
    travelGuides: number
  }
  heroImage: string | null
}

interface StateDetailProps {
  state: State
}

const categoryIcons: Record<string, React.ReactNode> = {
  TEMPLE: <Building2 className="w-4 h-4" />,
  HISTORICAL_MONUMENT: <Building2 className="w-4 h-4" />,
  FORT: <Building2 className="w-4 h-4" />,
  PALACE: <Building2 className="w-4 h-4" />,
  WATERFALL: <Waves className="w-4 h-4" />,
  LAKE: <Waves className="w-4 h-4" />,
  BEACH: <Waves className="w-4 h-4" />,
  MOUNTAIN_HILL: <Mountain className="w-4 h-4" />,
  FOREST_WILDLIFE: <TreePine className="w-4 h-4" />,
  CULTURAL_HERITAGE: <Building2 className="w-4 h-4" />,
  ADVENTURE: <Mountain className="w-4 h-4" />,
  FOOD_EXPERIENCE: <Sparkles className="w-4 h-4" />,
  HIDDEN_GEM: <Sparkles className="w-4 h-4" />,
  RELIGIOUS_OTHER: <Building2 className="w-4 h-4" />,
  MUSEUM: <Building2 className="w-4 h-4" />,
  CAVE: <Mountain className="w-4 h-4" />,
  ISLAND: <Waves className="w-4 h-4" />,
  RIVER: <Waves className="w-4 h-4" />,
  DAM_RESERVOIR: <Waves className="w-4 h-4" />,
  VIEWPOINT: <Mountain className="w-4 h-4" />,
  PARK_GARDEN: <TreePine className="w-4 h-4" />,
  default: <MapPinIcon className="w-4 h-4" />,
}

export function StateDetail({ state }: StateDetailProps) {
  const categoryCounts = state.destinations.reduce((acc, dest) => {
    acc[dest.category] = (acc[dest.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const topCategories = Object.entries(categoryCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        {state.heroImage && (
          <div className="absolute inset-0 z-0">
            <Image
              src={state.heroImage}
              alt={state.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-india-navy/90 via-india-navy/30 to-transparent" />
          </div>
        )}
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-india-saffron/20 text-india-saffron text-sm font-medium mb-4">
              <MapPin className="w-4 h-4" />
              <span>{state.type === 'UNION_TERRITORY' ? 'Union Territory' : 'State'}</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              {state.name}
            </h1>
            
            {state.shortIntro && (
              <p className="text-xl text-india-navy-light/90 mb-8 max-w-2xl">
                {state.shortIntro}
              </p>
            )}
            
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link href="/explore">
                <Button variant="secondary" className="gap-2">
                  <MapPin className="w-4 h-4" />
                  Explore Destinations
                </Button>
              </Link>
              <Link href={`/explore?state=${state.slug}`}>
                <Button variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10">
                  <MapPin className="w-4 h-4" />
                  View All {state._count.destinations} Destinations
                </Button>
              </Link>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="font-display text-3xl font-bold text-white">{state._count.destinations}</div>
                <div className="text-india-navy-light/70 text-sm mt-1">Destinations</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="font-display text-3xl font-bold text-white">{state._count.districts}</div>
                <div className="text-india-navy-light/70 text-sm mt-1">Districts</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="font-display text-3xl font-bold text-white">{state._count.travelGuides}</div>
                <div className="text-india-navy-light/70 text-sm mt-1">Travel Guides</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="font-display text-3xl font-bold text-white">{state.code}</div>
                <div className="text-india-navy-light/70 text-sm mt-1">State Code</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      {state.description && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-india-navy mb-4">
                About {state.name}
              </h2>
            </div>
            <div className="max-w-3xl mx-auto prose prose-india text-india-navy-light">
              <p className="whitespace-pre-line">{state.description}</p>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {topCategories.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-india-navy mb-4">
                Explore by Category
              </h2>
              <p className="text-india-navy-light/70">
                {state._count.destinations} destinations across {topCategories.length} categories
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {topCategories.map(([category, count]) => (
                <Link
                  key={category}
                  href={`/explore?state=${state.slug}&category=${category}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-white border border-gray-100 hover:border-india-saffron/30 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative p-6 h-full flex flex-col justify-end z-10">
                    <div className="w-12 h-12 rounded-xl bg-india-saffron/10 flex items-center justify-center mb-3 text-india-saffron">
                      {categoryIcons[category] || categoryIcons.default}
                    </div>
                    <h3 className="font-semibold text-india-navy group-hover:text-india-saffron transition-colors">
                      {category.replace(/_/g, ' ')}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">{count} destination{count !== 1 ? 's' : ''}</p>
                    <div className="mt-3 flex items-center gap-1 text-sm text-india-saffron font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Explore</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Link href={`/explore?state=${state.slug}`}>
                <Button variant="outline" className="gap-2">
                  View All Categories
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Destinations */}
      {state.destinations.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-display text-3xl font-bold text-india-navy mb-2">
                  Top Destinations in {state.name}
                </h2>
                <p className="text-india-navy-light/70">
                  {state.destinations.length} curated destinations to discover
                </p>
              </div>
              <Link href={`/explore?state=${state.slug}`}>
                <Button variant="ghost" className="gap-2">
                  View All
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {state.destinations.slice(0, 8).map((dest) => (
                <DestinationCard key={dest.id} destination={dest} variant="default" />
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Link href={`/explore?state=${state.slug}`}>
                <Button variant="outline" className="gap-2">
                  View All {state._count.destinations} Destinations
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Districts */}
      {state.districts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-display text-3xl font-bold text-india-navy mb-2">
                  Districts in {state.name}
                </h2>
                <p className="text-india-navy-light/70">
                  {state._count.districts} districts to explore
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {state.districts.map((district) => (
                <Link
                  key={district.slug}
                  href={`/explore?state=${state.slug}&district=${district.slug}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-white border border-gray-100 hover:border-india-saffron/30 hover:shadow-lg transition-all duration-300"
                >
                  {district.heroImage && (
                    <div className="absolute inset-0 z-0">
                      <Image
                        src={district.heroImage}
                        alt={district.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>
                  )}
                  
                  <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                    <h3 className="font-semibold text-white group-hover:text-india-saffron transition-colors">
                      {district.name}
                    </h3>
                    <p className="text-xs text-gray-300 mt-1">{district._count.destinations} destination{district._count.destinations !== 1 ? 's' : ''}</p>
                    <div className="mt-3 flex items-center gap-1 text-sm text-india-saffron font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Explore</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Link href={`/explore?state=${state.slug}`}>
                <Button variant="outline" className="gap-2">
                  View All Districts
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Travel Planner CTA */}
      <section className="py-16 bg-india-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-india-saffron via-india-terracotta to-india-navy p-8 sm:p-12 md:p-16 text-center">
            <div className="relative z-10 max-w-3xl mx-auto">
              <MapPin className="w-12 h-12 text-white/90 mx-auto mb-6" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Plan Your {state.name} Adventure
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Create a personalized itinerary with destinations, routes, budget tracking, and more.
              </p>
              <Link href="/planner">
                <Button size="lg" variant="secondary" className="gap-2">
                  <MapPin className="w-5 h-5" />
                  Start Planning Free
                </Button>
              </Link>
            </div>
            
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-india-saffron/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}