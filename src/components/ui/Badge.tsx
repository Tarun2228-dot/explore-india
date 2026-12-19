'use client'

import { cn } from '@/lib/utils/cn'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  dot?: boolean
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: 'bg-india-navy/10 text-india-navy',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-india-monsoon/10 text-india-monsoon',
    outline: 'border-2 border-gray-200 text-gray-600 hover:border-gray-300',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            variant === 'success' && 'bg-green-500',
            variant === 'warning' && 'bg-yellow-500',
            variant === 'danger' && 'bg-red-500',
            variant === 'info' && 'bg-india-monsoon',
            variant === 'default' && 'bg-india-navy',
            variant === 'outline' && 'bg-gray-400'
          )}
        />
      )}
      {children}
    </span>
  )
}

export function CategoryBadge({ category, className }: { category: string; className?: string }) {
  const categoryColors: Record<string, string> = {
    TEMPLE: 'bg-india-saffron/10 text-india-saffron-dark border-india-saffron/20',
    HISTORICAL_MONUMENT: 'bg-india-terracotta/10 text-india-terracotta border-india-terracotta/20',
    WATERFALL: 'bg-india-monsoon/10 text-india-monsoon border-india-monsoon/20',
    LAKE: 'bg-india-teal/10 text-india-teal border-india-teal/20',
    BEACH: 'bg-india-sunset/10 text-india-sunset border-india-sunset/20',
    MOUNTAIN_HILL: 'bg-india-forest/10 text-india-forest border-india-forest/20',
    FOREST_WILDLIFE: 'bg-india-green/10 text-india-green-dark border-india-green/20',
    CULTURAL_HERITAGE: 'bg-india-gold/10 text-india-gold border-india-gold/20',
    ADVENTURE: 'bg-india-sunset/10 text-india-sunset border-india-sunset/20',
    FOOD_EXPERIENCE: 'bg-india-terracotta-light/10 text-india-terracotta border-india-terracotta-light/20',
    HIDDEN_GEM: 'bg-purple-100 text-purple-700 border-purple/20',
    FORT: 'bg-india-sandstone/10 text-india-sandstone border-india-sandstone/20',
    PALACE: 'bg-india-gold-light/10 text-india-gold border-india-gold-light/20',
  }

  const formatCategory = (cat: string) =>
    cat
      .split('_')
      .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
      .join(' ')

  return (
    <Badge variant="outline" className={cn(categoryColors[category] || 'border-gray-200 text-gray-600', className)}>
      {formatCategory(category)}
    </Badge>
  )
}

export function VerificationBadge({ status, className }: { status: string; className?: string }) {
  const statusConfig: Record<string, { label: string; variant: BadgeProps['variant']; dot: boolean }> = {
    VERIFIED: { label: 'Verified', variant: 'success', dot: true },
    UNVERIFIED: { label: 'Not Verified', variant: 'danger', dot: true },
    OUTDATED: { label: 'Outdated', variant: 'warning', dot: true },
    PENDING: { label: 'Pending', variant: 'default', dot: true },
  }

  const config = statusConfig[status] || statusConfig.PENDING

  return <Badge variant={config.variant} dot={config.dot} className={className}>{config.label}</Badge>
}