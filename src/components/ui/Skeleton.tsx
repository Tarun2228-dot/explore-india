'use client'

import { cn } from '@/lib/utils/cn'

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'card' | 'destination-card'
  lines?: number
}

export function Skeleton({
  className,
  variant = 'text',
  lines = 1,
  ...props
}: SkeletonProps) {
  const variants = {
    text: 'h-4 w-full',
    circular: 'rounded-full',
    rectangular: 'rounded-xl',
    card: 'rounded-2xl',
    'destination-card': 'rounded-2xl',
  }

  if (variant === 'destination-card') {
    return (
      <div className={cn('animate-pulse', className)} {...props}>
        <div className="aspect-4-3 w-full bg-gray-200 rounded-t-2xl" />
        <div className="p-4 space-y-3">
          <div className="h-6 w-3/4 bg-gray-200 rounded" />
          <div className="h-4 w-1/2 bg-gray-200 rounded" />
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-2/3 bg-gray-200 rounded" />
          <div className="flex gap-2 mt-4">
            <div className="h-6 w-20 bg-gray-200 rounded-full" />
            <div className="h-6 w-24 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'card') {
    return (
      <div className={cn('animate-pulse space-y-4', className)} {...props}>
        <div className="aspect-video w-full bg-gray-200 rounded-xl" />
        <div className="px-2 space-y-3">
          <div className="h-6 w-1/3 bg-gray-200 rounded" />
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-3/4 bg-gray-200 rounded" />
        </div>
      </div>
    )
  }

  if (lines > 1) {
    return (
      <div className={cn('space-y-2 animate-pulse', className)} {...props}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'bg-gray-200 rounded',
              i === lines - 1 ? 'w-3/4' : 'w-full',
              'h-4'
            )}
          />
        ))}
      </div>
    )
  }

  return (
    <div
      className={cn('animate-pulse bg-gray-200 rounded', variants[variant], className)}
      {...props}
    />
  )
}

export function DestinationCardSkeleton() {
  return <Skeleton variant="destination-card" />
}

export function StateCardSkeleton() {
  return (
    <Skeleton variant="card" className="aspect-square" />
  )
}

export function PageHeaderSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 w-1/4 bg-gray-200 rounded" />
      <div className="h-4 w-1/2 bg-gray-200 rounded" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} variant="card" className="aspect-square" />
        ))}
      </div>
    </div>
  )
}

export function DestinationDetailSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="aspect-video w-full bg-gray-200 rounded-2xl" />
      <div className="px-2 space-y-4">
        <div className="h-8 w-1/3 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-gray-200 rounded-xl" />
          ))}
        </div>
      </div>
      <div className="h-96 bg-gray-200 rounded-2xl" />
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} variant="card" />
        ))}
      </div>
    </div>
  )
}