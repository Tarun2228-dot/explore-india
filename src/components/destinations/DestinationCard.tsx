'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Clock, Star, Heart, Eye } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Card } from '@/components/ui/Card'
import { Badge, CategoryBadge, VerificationBadge } from '@/components/ui/Badge'
import { formatDistance } from '@/lib/utils/destination'
import type { Destination } from '@/types/destination'

interface DestinationCardProps {
  destination: Pick<Destination, 
    'id' | 'name' | 'slug' | 'category' | 'shortDescription' | 
    'latitude' | 'longitude' | 'images' | 'district' | 'state' | 
    'verificationStatus' | 'isHiddenGem' | 'isFeatured' | 'viewCount' | 'saveCount'
  > & {
    district?: { name: string }
    state?: { name: string }
    images?: { url: string; altText: string }[]
  }
  variant?: 'default' | 'compact' | 'featured'
  showActions?: boolean
  onSave?: (id: string) => void
  onShare?: (id: string) => void
  isSaved?: boolean
}

export function DestinationCard({
  destination,
  variant = 'default',
  showActions = true,
  onSave,
  onShare,
  isSaved = false,
}: DestinationCardProps) {
  const primaryImage = destination.images?.[0]
  const districtName = destination.district?.name || 'Unknown District'
  const stateName = destination.state?.name || 'Unknown State'

  const variants = {
    default: 'group',
    compact: 'group',
    featured: 'group relative overflow-hidden',
  }

  if (variant === 'compact') {
    return (
      <Link
        href={`/destinations/${destination.slug}`}
        className={cn('flex gap-4 bg-white rounded-xl border border-gray-100 hover:shadow-lg hover:border-india-saffron/30 transition-all duration-300', variants.compact)}
        aria-label={`View ${destination.name}`}
      >
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.altText || destination.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="96px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <MapPin className="w-8 h-8" />
            </div>
          )}
          {destination.isHiddenGem && (
            <Badge variant="info" className="absolute top-2 left-2" size="sm">
              Hidden Gem
            </Badge>
          )}
          {destination.isFeatured && (
            <Badge variant="warning" className="absolute top-2 right-2" size="sm">
              Featured
            </Badge>
          )}
        </div>
        <div className="flex-1 min-w-0 p-3 flex flex-col justify-between">
          <div>
            <CategoryBadge category={destination.category} className="mb-2" />
            <h3 className="font-semibold text-india-navy truncate group-hover:text-india-saffron transition-colors">
              {destination.name}
            </h3>
            <p className="text-sm text-gray-500 truncate mt-1">{districtName}, {stateName}</p>
          </div>
          <div className="flex items-center gap-3 mt-2 pt-2 border-t border-gray-100">
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Eye className="w-3 h-3" />
              {(destination.viewCount || 0).toLocaleString()}
            </span>
            {showActions && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onSave?.(destination.id) }}
                className={cn(
                  'flex items-center gap-1 text-xs transition-colors',
                  isSaved ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                )}
                aria-label={isSaved ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart className={cn('w-3 h-3', isSaved ? 'fill-current' : '')} />
                {isSaved ? 'Saved' : 'Save'}
              </button>
            )}
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <Link
        href={`/destinations/${destination.slug}`}
        className={cn('block relative aspect-4-3 rounded-2xl overflow-hidden', variants.featured)}
        aria-label={`View ${destination.name}`}
      >
        <div className="absolute inset-0">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.altText || destination.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-india-saffron/20 to-india-terracotta/20" />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <div className="flex flex-wrap gap-2 mb-3">
            <CategoryBadge category={destination.category} />
            {destination.isHiddenGem && <Badge variant="info" size="sm">Hidden Gem</Badge>}
            {destination.isFeatured && <Badge variant="warning" size="sm">Featured</Badge>}
            <VerificationBadge status={destination.verificationStatus || 'PENDING'} />
          </div>
          <h2 className="font-display text-2xl font-bold text-white mb-2">{destination.name}</h2>
          <p className="text-white/90 text-base line-clamp-2 mb-4">{destination.shortDescription}</p>
          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {districtName}, {stateName}
            </span>
            {showActions && (
              <>
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {(destination.viewCount || 0).toLocaleString()} views
                </span>
                <button
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); onSave?.(destination.id) }}
                  className={cn(
                    'flex items-center gap-1 transition-colors',
                    isSaved ? 'text-red-300' : 'hover:text-red-300'
                  )}
                  aria-label={isSaved ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart className={cn('w-4 h-4', isSaved ? 'fill-current' : '')} />
                </button>
              </>
            )}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Card variant="interactive" className={variants.default}>
      <Link href={`/destinations/${destination.slug}`} className="block" aria-label={`View ${destination.name}`}>
        <div className="relative aspect-4-3 overflow-hidden -mx-6 -mt-6 mb-4 rounded-t-2xl bg-gray-100">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.altText || destination.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <MapPin className="w-12 h-12" />
            </div>
          )}
          <div className="absolute top-3 left-3 right-3 flex justify-between">
            <div className="flex gap-2">
              <CategoryBadge category={destination.category} />
              {destination.isHiddenGem && <Badge variant="info" size="sm">Hidden Gem</Badge>}
              {destination.isFeatured && <Badge variant="warning" size="sm">Featured</Badge>}
            </div>
            <VerificationBadge status={destination.verificationStatus || 'PENDING'} />
          </div>
        </div>
        <div className="space-y-3">
          <h3 className="font-semibold text-india-navy group-hover:text-india-saffron transition-colors line-clamp-1">
            {destination.name}
          </h3>
          <p className="text-gray-600 line-clamp-2 text-sm">{destination.shortDescription}</p>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {districtName}, {stateName}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {(destination.viewCount || 0).toLocaleString()}
            </span>
          </div>
          {showActions && (
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onSave?.(destination.id) }}
                className={cn(
                  'flex items-center gap-1.5 text-sm font-medium transition-colors',
                  isSaved ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                )}
                aria-label={isSaved ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart className={cn('w-4 h-4', isSaved ? 'fill-current' : '')} />
                {isSaved ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onShare?.(destination.id) }}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-india-saffron transition-colors"
                aria-label="Share destination"
              >
                <span className="sr-only">Share</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </Link>
    </Card>
  )
}

export function DestinationCardSkeleton({ variant = 'default' }: { variant?: 'default' | 'compact' | 'featured' }) {
  if (variant === 'compact') {
    return (
      <div className="flex gap-4 bg-white rounded-xl border border-gray-100 animate-pulse">
        <div className="w-24 h-24 flex-shrink-0 rounded-lg bg-gray-200" />
        <div className="flex-1 p-3 space-y-3">
          <div className="h-5 w-24 bg-gray-200 rounded" />
          <div className="h-4 w-3/4 bg-gray-200 rounded" />
          <div className="h-4 w-1/2 bg-gray-200 rounded" />
        </div>
      </div>
    )
  }

  if (variant === 'featured') {
    return (
      <div className="relative aspect-4-3 rounded-2xl overflow-hidden bg-gray-200 animate-pulse" />
    )
  }

  return (
    <Card variant="interactive" className="animate-pulse">
      <div className="aspect-4-3 w-full bg-gray-200 rounded-t-2xl -mx-6 -mt-6 mb-4" />
      <div className="space-y-3 px-2">
        <div className="h-6 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="flex items-center gap-3 text-sm">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-4 w-20 bg-gray-200 rounded" />
        </div>
      </div>
    </Card>
  )
}