'use client'

import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
  title?: string
  description?: string
  dismissible?: boolean
  onDismiss?: () => void
  icon?: React.ReactNode
}

export function Alert({
  className,
  variant = 'default',
  title,
  description,
  dismissible = false,
  onDismiss,
  icon,
  children,
  ...props
}: AlertProps) {
  const variants = {
    default: 'bg-india-navy/5 border-india-navy/20 text-india-navy',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    danger: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-india-monsoon/10 border-india-monsoon/20 text-india-monsoon',
  }

  const icons = {
    default: <Info className="w-5 h-5" />,
    success: <CheckCircle className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />,
    danger: <AlertCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
  }

  return (
    <div
      className={cn(
        'relative flex gap-3 p-4 rounded-xl border',
        variants[variant],
        className
      )}
      role="alert"
      {...props}
    >
      <div className="flex-shrink-0 mt-0.5">
        {icon || icons[variant]}
      </div>
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className="font-medium">{title}</h4>
        )}
        {description && (
          <p className={cn('mt-1 text-sm', title && 'opacity-90')}>
            {description}
          </p>
        )}
        {children && (
          <div className={cn('mt-2', title || description ? 'text-sm' : '')}>
            {children}
          </div>
        )}
      </div>
      {dismissible && (
        <button
          onClick={onDismiss}
          className={cn(
            'flex-shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current'
          )}
          aria-label="Dismiss"
        >
          <X className="w-4 h-4 opacity-50 hover:opacity-100" />
        </button>
      )}
    </div>
  )
}

export function InlineAlert({
  variant = 'info',
  children,
  className,
}: {
  variant?: AlertProps['variant']
  children: React.ReactNode
  className?: string
}) {
  const variants = {
    default: 'bg-india-navy/5 text-india-navy border-india-navy/20',
    success: 'bg-green-50 text-green-800 border-green-200',
    warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    danger: 'bg-red-50 text-red-800 border-red-200',
    info: 'bg-india-monsoon/10 text-india-monsoon border-india-monsoon/20',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm',
        variants[variant],
        className
      )}
      role="status"
    >
      {children}
    </div>
  )
}