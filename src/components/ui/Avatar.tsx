'use client'

import { cn } from '@/lib/utils/cn'

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null
  alt?: string
  name?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  shape?: 'circle' | 'square'
  fallback?: React.ReactNode
}

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  fallback,
  className,
  ...props
}: AvatarProps) {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-24 h-24 text-2xl',
  }

  const shapes = {
    circle: 'rounded-full',
    square: 'rounded-xl',
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const bgColors = [
    'bg-india-saffron',
    'bg-india-teal',
    'bg-india-green',
    'bg-india-navy',
    'bg-india-terracotta',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
  ]

  const getColor = (name: string) => {
    let hash = 0
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash)
    }
    return bgColors[Math.abs(hash) % bgColors.length]
  }

  if (src) {
    return (
      <div
        className={cn('inline-flex items-center justify-center overflow-hidden bg-gray-100', sizes[size], shapes[shape], className)}
        {...props}
      >
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className="w-full h-full object-cover"
        />
      </div>
    )
  }

  if (fallback) {
    return (
      <div
        className={cn('inline-flex items-center justify-center', sizes[size], shapes[shape], className)}
        {...props}
      >
        {fallback}
      </div>
    )
  }

  if (name) {
    return (
      <div
        className={cn(
          'inline-flex items-center justify-center font-medium text-white',
          sizes[size],
          shapes[shape],
          getColor(name),
          className
        )}
        {...props}
      >
        {getInitials(name)}
      </div>
    )
  }

  return (
    <div
      className={cn('inline-flex items-center justify-center bg-gray-200 text-gray-500', sizes[size], shapes[shape], className)}
      {...props}
    >
      <svg className="w-1/2 h-1/2" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    </div>
  )
}

export function AvatarGroup({
  avatars,
  max = 5,
  size = 'md',
  className,
}: {
  avatars: { src?: string; name?: string; alt?: string }[]
  max?: number
  size?: AvatarProps['size']
  className?: string
}) {
  const visibleAvatars = avatars.slice(0, max)
  const remaining = avatars.length - max

  return (
    <div className={cn('flex -space-x-2', className)} aria-label={`${avatars.length} people`}>
      {visibleAvatars.map((avatar, index) => (
        <Avatar
          key={index}
          src={avatar.src}
          name={avatar.name}
          alt={avatar.alt}
          size={size}
          className="border-2 border-white ring-1 ring-gray-200"
        />
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            'inline-flex items-center justify-center border-2 border-white ring-1 ring-gray-200 bg-gray-100 text-gray-600 font-medium',
            sizes[size]
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  )
}

const sizes = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-24 h-24 text-2xl',
}