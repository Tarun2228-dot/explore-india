'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { State } from '@/types/destination'

interface StateCardProps {
  state: Pick<State, 'id' | 'name' | 'slug' | 'code' | 'type' | 'description' | 'shortIntro' | 'heroImage' | 'destinationCount' | 'isLaunched' | 'sortOrder'>
  variant?: 'default' | 'compact' | 'featured'
  showLink?: boolean
}

export function StateCard({
  state,
  variant = 'default',
  showLink = true,
}: StateCardProps) {
  const isUT = state.type === 'UNION_TERRITORY'
  const destinationCount = state.destinationCount || 0

  if (variant === 'compact') {
    return (
      <Link
        href={`/states/${state.slug}`}
        className="group flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-lg hover:border-india-saffron/30 transition-all duration-300"
      >
        <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
          {state.heroImage ? (
            <Image
              src={state.heroImage}
              alt={`${state.name} landscape`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="64px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-india-saffron/20 to-india-terracotta/20">
              <MapPin className="w-8 h-8 text-india-saffron" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-india-navy group-hover:text-india-saffron transition-colors truncate">
              {state.name}
            </h3>
            {isUT && (
              <Badge variant="info" size="xs">UT</Badge>
            )}
          </div>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {destinationCount.toLocaleString()} destinations
          </p>
        </div>
        <span className="text-india-saffron group-hover:translate-x-1 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </span>
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <Link
        href={`/states/${state.slug}`}
        className="group relative aspect-4-3 rounded-2xl overflow-hidden"
        aria-label={`Explore ${state.name}`}
      >
        <div className="absolute inset-0">
          {state.heroImage ? (
            <Image
              src={state.heroImage}
              alt={`${state.name} landscape`}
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
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-display text-2xl font-bold text-white">{state.name}</h2>
            {isUT && <Badge variant="info" size="sm">Union Territory</Badge>}
          </div>
          <p className="text-white/90 text-base mb-4 line-clamp-2">
            {state.shortIntro || state.description || `Explore ${destinationCount.toLocaleString()} amazing destinations across ${state.name}.`}
          </p>
          <div className="flex items-center gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {destinationCount.toLocaleString()} destinations
            </span>
            <span className="flex items-center gap-1 group-hover:gap-2 transition-all">
              Explore <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Card variant="interactive" className="h-full flex flex-col">
      <Link href={`/states/${state.slug}`} className="block" aria-label={`Explore ${state.name}`}>
        <div className="relative aspect-4-3 overflow-hidden -mx-6 -mt-6 mb-4 rounded-t-2xl bg-gray-100">
          {state.heroImage ? (
            <Image
              src={state.heroImage}
              alt={`${state.name} landscape`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-india-saffron/20 to-india-terracotta/20">
              <MapPin className="w-12 h-12 text-india-saffron" />
            </div>
          )}
          <div className="absolute top-3 left-3 right-3 flex justify-between">
            <div className="flex gap-2">
              {state.isLaunched && <Badge variant="success" size="sm">Launched</Badge>}
              {isUT && <Badge variant="info" size="sm">UT</Badge>}
            </div>
            {state.isLaunched && (
              <Badge variant="default" size="sm" className="bg-green-500/10 text-green-700">
                Live
              </Badge>
            )}
          </div>
        </div>
        <div className="flex-1 flex flex-col space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-india-navy group-hover:text-india-saffron transition-colors truncate flex-1">
              {state.name}
            </h3>
            {isUT && <Badge variant="info" size="xs">UT</Badge>}
          </div>
          <p className="text-gray-600 line-clamp-2 text-sm flex-1">
            {state.shortIntro || state.description || `Discover ${destinationCount.toLocaleString()} destinations across ${state.name}.`}
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500 pt-2 border-t border-gray-100">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {destinationCount.toLocaleString()} destinations
            </span>
            {state.isLaunched && (
              <span className="flex items-center gap-1 text-india-saffron font-medium">
                Explore <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </div>
        </div>
      </Link>
    </Card>
  )
}

export function StateCardSkeleton({ variant = 'default' }: { variant?: 'default' | 'compact' | 'featured' }) {
  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 animate-pulse">
        <div className="w-16 h-16 flex-shrink-0 rounded-lg bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-5 w-3/4 bg-gray-200 rounded" />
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
    <Card variant="interactive" className="h-full flex flex-col animate-pulse">
      <div className="aspect-4-3 w-full bg-gray-200 rounded-t-2xl -mx-6 -mt-6 mb-4" />
      <div className="flex-1 flex flex-col space-y-3 p-2">
        <div className="h-6 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-4 w-20 bg-gray-200 rounded" />
        </div>
      </div>
    </Card>
  )
}

export function StateGrid({ 
  states, 
  variant = 'default', 
  className,
  skeleton = false,
}: { 
  states: StateCardProps['state'][]
  variant?: 'default' | 'compact' | 'featured'
  className?: string
  skeleton?: boolean
}) {
  if (skeleton) {
    return (
      <div className={cn('grid gap-6', className, {
        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4': variant === 'default',
        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3': variant === 'compact',
        'grid-cols-1 md:grid-cols-2 lg:grid-cols-3': variant === 'featured',
      })}>
        {Array.from({ length: 8 }).map((_, i) => (
          <StateCardSkeleton key={i} variant={variant} />
        ))}
      </div>
    )
  }

  if (states.length === 0) {
    return (
      <div className="text-center py-16">
        <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-500">No states found</h3>
        <p className="text-gray-400 mt-1">Check back later for updates.</p>
      </div>
    )
  }

  return (
    <div className={cn('grid gap-6', className, {
      'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4': variant === 'default',
      'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3': variant === 'compact',
      'grid-cols-1 md:grid-cols-2 lg:grid-cols-3': variant === 'featured',
    })}>
      {states.map((state) => (
        <StateCard key={state.id} state={state} variant={variant} />
      ))}
    </div>
  )
}