'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Calendar, Clock, Star, Share2, Download, ChevronLeft, ChevronRight, Heart, Bookmark, MapPin as MapPinIcon, Building2, Waves, TreePine, Mountain, Sparkles, ArrowRight, Info, AlertTriangle, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils/cn'
import { destinationCategoryLabels } from '@/lib/utils/destination'

interface Destination {
  id: string
  name: string
  slug: string
  category: string
  subCategory: string | null
  shortDescription: string
  fullDescription: string | null
  history: string | null
  significance: string | null
  bestTimeToVisit: string | null
  visitDuration: string | null
  visitingHours: string | null
  entryFee: string | null
  entryFeeVerified: boolean
  howToReachRoad: string | null
  nearestRailway: string | null
  nearestAirport: string | null
  localTransport: string | null
  facilities: string[]
  accessibility: string | null
  accommodation: string | null
  foodOptions: string | null
  images: { id: string; url: string; altText: string; caption: string | null; isPrimary: boolean; sortOrder: number }[]
  state: { name: string; slug: string; code: string }
  district: { name: string; slug: string }
  city: { name: string; slug: string } | null
  nearbyDestinations: Array<{
    distanceKm: number
    travelTimeMinutes: number | null
    transportMode: string | null
    nearbyDestination: {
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
    }
  }>
  isFeatured: boolean
  isHiddenGem: boolean
  verificationStatus: string
  viewCount: number
  saveCount: number
  _count: { favorites: number }
  latitude: number
  longitude: number
}

interface DestinationDetailProps {
  destination: Destination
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
}

export function DestinationDetail({ destination }: { destination: Destination }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const primaryImages = destination.images.filter(img => img.isPrimary)
  const otherImages = destination.images.filter(img => !img.isPrimary)
  const allImages = [...primaryImages, ...otherImages]

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
  }

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
  }

  return (
    <div className="min-h-screen">
      {/* Image Gallery */}
      <section className="relative h-[60vh] sm:h-[70vh]">
        <div className="absolute inset-0">
          <Image
            src={allImages[currentImageIndex]?.url || destination.images[0]?.url || '/placeholder.jpg'}
            alt={allImages[currentImageIndex]?.altText || destination.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>

        {/* Navigation Arrows */}
        {allImages.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentImageIndex((prev) => (prev + 1) % allImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Header Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
          <div className="mx-auto max-w-7xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              {destination.name}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              {destination.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-10">
              <section>
                <h2 className="font-display text-2xl font-bold text-india-navy mb-4">About</h2>
                <div className="prose prose-india text-india-navy">
                  <p className="text-lg text-india-navy-light mb-6">{destination.shortDescription}</p>
                  {destination.fullDescription && (
                    <div className="whitespace-pre-line">{destination.fullDescription}</div>
                  )}
                </div>
              </section>

              {destination.fullDescription && (
                <section>
                  <h2 className="font-display text-2xl font-bold text-india-navy mb-4">Details</h2>
                  <div className="prose prose-india text-india-navy whitespace-pre-line">
                    {destination.fullDescription}
                  </div>
                </section>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
                  <h3 className="font-semibold text-india-navy">Actions</h3>
                  <div className="space-y-3">
                    <Button className="w-full gap-2" variant="outline">
                      <Heart className="w-4 h-4" />
                      Save to Favorites
                    </Button>
                    <Button className="w-full gap-2" variant="outline">
                      <Bookmark className="w-4 h-4" />
                      Add to Trip
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <h3 className="font-semibold text-india-navy mb-4">Quick Info</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">State</span>
                      <span className="font-medium text-india-navy">{destination.state.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">District</span>
                      <span className="font-medium text-india-navy">{destination.district.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Category</span>
                      <span className="font-medium text-india-navy">{destination.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Views</span>
                      <span className="font-medium text-india-navy">{destination.viewCount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}